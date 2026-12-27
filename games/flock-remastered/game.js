(()=>{var by=Object.defineProperty;var Wf=(i,e)=>{for(var t in e)by(i,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var p0=0,Ed=1,m0=2;var ho=1,g0=2,_a=3,Ui=0,Yn=1,Ft=2,uo=0,br=1,ts=2,Rd=3,Cd=4,x0=5;var fo=100,_0=101,y0=102,v0=103,M0=104,b0=200,S0=201,T0=202,A0=203,Id=204,Ld=205,w0=206,E0=207,R0=208,C0=209,I0=210,L0=211,P0=212,N0=213,D0=214,gh=0,xh=1,_h=2,Jo=3,yh=4,vh=5,Mh=6,bh=7,Pd=0,U0=1,O0=2,_s=0,Nd=1,Dd=2,Ud=3,Nl=4,Od=5,Fd=6,Bd=7,_d="attached",F0="detached",kd=300,Zs=301,Sr=302,Dl=303,Ul=304,pr=1e3,Ci=1001,jo=1002,wt=1003,ya=1004;var Ol=1005;var hn=1006,Hh=1007;var ys=1008;var si=1009,zd=1010,Gd=1011,va=1012,Vh=1013,ns=1014,Kn=1015,is=1016,Wh=1017,Xh=1018,po=1020,Hd=35902,Vd=35899,Wd=1021,Xd=1022,Oi=1023,ms=1026,vs=1027,qh=1028,Yh=1029,Tr=1030,Kh=1031;var $h=1033,Fl=33776,Bl=33777,kl=33778,zl=33779,Zh=35840,Jh=35841,jh=35842,Qh=35843,eu=36196,tu=37492,nu=37496,iu=37488,su=37489,Gl=37490,ru=37491,ou=37808,au=37809,lu=37810,cu=37811,hu=37812,uu=37813,fu=37814,du=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,yu=37821,vu=36492,Mu=36494,bu=36495,Su=36283,Tu=36284,Hl=36285,Au=36286,wu=2200,Eu=2201,B0=2202,Qr=2300,eo=2301,ph=2302,yd=2303,Jr=2400,jr=2401,hl=2402,Ru=2500,k0=2501,qd=0,Vl=1,Ma=2,z0=3200;var Cu=0,G0=1,Js="",At="srgb",Hn="srgb-linear",ul="linear",yt="srgb";var mh=7680;var H0=519,V0=512,W0=513,X0=514,Yd=515,q0=516,Y0=517,Kd=518,$d=519,Zd=35044;var Jd="300 es",Ii=2e3,Qo=2001;function Sy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ty={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ty.Float16Array=Float16Array);function Ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){let i=ea("canvas");return i.style.display="block",i}var Sg={},ta=null;function fl(...i){let e="THREE."+i.shift();ta?ta("log",e,...i):console.log(e,...i)}function $0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=$0(i);let e="THREE."+i.shift();if(ta)ta("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=$0(i);let e="THREE."+i.shift();if(ta)ta("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Li(...i){let e=i.join(" ");e in Sg||(Sg[e]=!0,De(...i))}function Z0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var J0={[gh]:gh,[_h]:Mh,[yh]:yh,[Jo]:vh,[xh]:xh,[Mh]:_h,[bh]:bh,[vh]:Jo},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tg=1234567,ll=Math.PI/180,to=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function wy(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ey(i,e,t){return i!==e?(t-i)/(e-i):0}function cl(i,e,t){return(1-t)*i+t*e}function Ry(i,e,t,n){return cl(i,e,1-Math.exp(-t*n))}function Cy(i,e=1){return e-Math.abs(jd(i,e*2)-e)}function Iy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ly(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Py(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ny(i,e){return i+Math.random()*(e-i)}function Dy(i){return i*(.5-Math.random())}function Uy(i){i!==void 0&&(Tg=i);let e=Tg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oy(i){return i*ll}function Fy(i){return i*to}function By(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ky(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zy(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ep(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lu={DEG2RAD:ll,RAD2DEG:to,generateUUID:Ms,clamp:ot,euclideanModulo:jd,mapLinear:wy,inverseLerp:Ey,lerp:cl,damp:Ry,pingpong:Cy,smoothstep:Iy,smootherstep:Ly,randInt:Py,randFloat:Ny,randFloatSpread:Dy,seededRandom:Uy,degToRad:Oy,radToDeg:Fy,isPowerOfTwo:By,ceilPowerOfTwo:ky,floorPowerOfTwo:Wl,setQuaternionFromProperEuler:zy,normalize:ep,denormalize:Qd},rp=class rp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rp.prototype.isVector2=!0;var Fe=rp,nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*y;g<0&&(u=-u,d=-d,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+y*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-a*d,e[t+2]=c*p+h*d+a*u-l*f,e[t+3]=h*p-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},op=class op{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xf.copy(this).projectOnVector(e),this.sub(Xf)}reflect(e){return this.sub(Xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};op.prototype.isVector3=!0;var D=op,Xf=new D,Ag=new nn,ap=class ap{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],E=s[4],w=s[7],C=s[2],T=s[5],x=s[8];return r[0]=o*y+a*v+l*C,r[3]=o*g+a*E+l*T,r[6]=o*m+a*w+l*x,r[1]=c*y+h*v+f*C,r[4]=c*g+h*E+f*T,r[7]=c*m+h*w+f*x,r[2]=u*y+d*v+p*C,r[5]=u*g+d*E+p*T,r[8]=u*m+d*w+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qf.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qf.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ap.prototype.isMatrix3=!0;var Ye=ap,qf=new Ye,wg=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eg=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gy(){let i={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hn]:{primaries:e,whitePoint:n,transfer:ul,toXYZ:wg,fromXYZ:Eg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:wg,fromXYZ:Eg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var it=Gy();function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Po,Sh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Po===void 0&&(Po=ea("canvas")),Po.width=e.width,Po.height=e.height;let s=Po.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Po}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hs(t[n]/255)*255):t[n]=Hs(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hy=0,na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yf(s[o].image)):r.push(Yf(s[o]))}else r=Yf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Vy=0,Kf=new D,un=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=hn,o=ys,a=Oi,l=si,c=i.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Ms(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kf).x}get height(){return this.source.getSize(Kf).y}get depth(){return this.source.getSize(Kf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=kd;un.DEFAULT_ANISOTROPY=1;var lp=class lp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(d+1)/2,C=(m+1)/2,T=(h+u)/4,x=(f+y)/4,A=(p+g)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lp.prototype.isVector4=!0;var gt=lp,Th=class extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dl=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ah=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gh=class Gh{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/No.setFromMatrixColumn(e,0).length(),r=1/No.setFromMatrixColumn(e,1).length(),o=1/No.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;t[0]=u+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,Xy)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),cr.crossVectors(n,fi),cr.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),cr.crossVectors(n,fi)),cr.normalize(),Uc.crossVectors(fi,cr),s[0]=cr.x,s[4]=Uc.x,s[8]=fi.x,s[1]=cr.y,s[5]=Uc.y,s[9]=fi.y,s[2]=cr.z,s[6]=Uc.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],E=n[7],w=n[11],C=n[15],T=s[0],x=s[4],A=s[8],P=s[12],I=s[1],F=s[5],B=s[9],U=s[13],G=s[2],X=s[6],J=s[10],W=s[14],Q=s[3],q=s[7],ee=s[11],be=s[15];return r[0]=o*T+a*I+l*G+c*Q,r[4]=o*x+a*F+l*X+c*q,r[8]=o*A+a*B+l*J+c*ee,r[12]=o*P+a*U+l*W+c*be,r[1]=h*T+f*I+u*G+d*Q,r[5]=h*x+f*F+u*X+d*q,r[9]=h*A+f*B+u*J+d*ee,r[13]=h*P+f*U+u*W+d*be,r[2]=p*T+y*I+g*G+m*Q,r[6]=p*x+y*F+g*X+m*q,r[10]=p*A+y*B+g*J+m*ee,r[14]=p*P+y*U+g*W+m*be,r[3]=v*T+E*I+w*G+C*Q,r[7]=v*x+E*F+w*X+C*q,r[11]=v*A+E*B+w*J+C*ee,r[15]=v*P+E*U+w*W+C*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],v=l*d-c*u,E=a*d-c*f,w=a*u-l*f,C=o*d-c*h,T=o*u-l*h,x=o*f-a*h;return t*(y*v-g*E+m*w)-n*(p*v-g*C+m*T)+s*(p*E-y*C+m*x)-r*(p*w-y*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],v=t*a-n*o,E=t*l-s*o,w=t*c-r*o,C=n*l-s*a,T=n*c-r*a,x=s*c-r*l,A=h*y-f*p,P=h*g-u*p,I=h*m-d*p,F=f*g-u*y,B=f*m-d*y,U=u*m-d*g,G=v*U-E*B+w*F+C*I-T*P+x*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(a*U-l*B+c*F)*X,e[1]=(s*B-n*U-r*F)*X,e[2]=(y*x-g*T+m*C)*X,e[3]=(u*T-f*x-d*C)*X,e[4]=(l*I-o*U-c*P)*X,e[5]=(t*U-s*I+r*P)*X,e[6]=(g*w-p*x-m*E)*X,e[7]=(h*x-u*w+d*E)*X,e[8]=(o*B-a*I+c*A)*X,e[9]=(n*I-t*B-r*A)*X,e[10]=(p*T-y*w+m*v)*X,e[11]=(f*w-h*T-d*v)*X,e[12]=(a*P-o*F-l*A)*X,e[13]=(t*F-n*P+s*A)*X,e[14]=(y*E-p*C-g*v)*X,e[15]=(h*C-f*E+u*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,m=a*f,v=l*c,E=l*h,w=l*f,C=n.x,T=n.y,x=n.z;return s[0]=(1-(y+m))*C,s[1]=(d+w)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(u+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+E)*x,s[9]=(g-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=No.set(s[0],s[1],s[2]).length(),a=No.set(s[4],s[5],s[6]).length(),l=No.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let c=1/o,h=1/a,f=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,t.setFromRotationMatrix($i),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Ii)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ii,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Ii)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Qo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gh.prototype.isMatrix4=!0;var He=Gh,No=new D,$i=new He,Wy=new D(0,0,0),Xy=new D(1,1,1),cr=new D,Uc=new D,fi=new D,Rg=new He,Cg=new nn,Vs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,Ig=new D,Do=new nn,Os=new He,Oc=new D,$a=new D,Yy=new D,Ky=new nn,Lg=new D(1,0,0),Pg=new D(0,1,0),Ng=new D(0,0,1),Dg={type:"added"},$y={type:"removed"},Uo={type:"childadded",child:null},$f={type:"childremoved",child:null},Zf=!0,Jf=!0,Ot=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Vs,n=new nn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Ye}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Zf,this.matrixWorldAutoUpdate=Jf,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Pg,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Ig.copy(e).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Pg,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oc.copy(e):Oc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt($a,Oc,this.up):Os.lookAt(Oc,$a,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(Os),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dg),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($y),$f.child=e,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dg),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,Yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf=e}};Ot.DEFAULT_UP=new D(0,1,0);var Ht=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function jf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=jd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jf(o,r,e+1/3),this.g=jf(o,r,e),this.b=jf(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=j0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return it.workingToColorSpace(Dn.copy(this),e),Math.round(ot(Dn.r*255,0,255))*65536+Math.round(ot(Dn.g*255,0,255))*256+Math.round(ot(Dn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=At){it.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(qr),Zi.s===0&&(Zi.h=qr.h),qr.s===0&&(qr.h=Zi.h);let n=cl(Zi.h,qr.h,t),s=cl(Zi.s,qr.s,t),r=cl(Zi.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Re;Re.NAMES=j0;var ml=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sa=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vs,this.environmentIntensity=1,this.environmentRotation=new Vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new D,Fs=new D,Qf=new D,Bs=new D,Oo=new D,Fo=new D,Ug=new D,ed=new D,td=new D,nd=new D,id=new gt,sd=new gt,rd=new gt,ra=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ji.subVectors(s,t),Fs.subVectors(n,t),Qf.subVectors(e,t);let o=Ji.dot(Ji),a=Ji.dot(Fs),l=Ji.dot(Qf),c=Fs.dot(Fs),h=Fs.dot(Qf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,n),rd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(id,r.x),o.addScaledVector(sd,r.y),o.addScaledVector(rd,r.z),o}static isFrontFacing(e,t,n,s){return Ji.subVectors(n,t),Fs.subVectors(e,t),Ji.cross(Fs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),Ji.cross(Fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Oo.subVectors(s,n),Fo.subVectors(r,n),ed.subVectors(e,n);let l=Oo.dot(ed),c=Fo.dot(ed);if(l<=0&&c<=0)return t.copy(n);td.subVectors(e,s);let h=Oo.dot(td),f=Fo.dot(td);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Oo,o);nd.subVectors(e,r);let d=Oo.dot(nd),p=Fo.dot(nd);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Fo,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Ug.subVectors(r,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Ug,a);let m=1/(g+y+u);return o=y*m,a=u*m,t.copy(n).addScaledVector(Oo,o).addScaledVector(Fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fc.copy(n.boundingBox)),Fc.applyMatrix4(e.matrixWorld),this.union(Fc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Za),Bc.subVectors(this.max,Za),Bo.subVectors(e.a,Za),ko.subVectors(e.b,Za),zo.subVectors(e.c,Za),!od(Jy,Bo,ko,zo,Bc)))return!1;hr.subVectors(ko,Bo),ur.subVectors(zo,ko),Yr.subVectors(Bo,zo);let t=[0,-hr.z,hr.y,0,-ur.z,ur.y,0,-Yr.z,Yr.y,hr.z,0,-hr.x,ur.z,0,-ur.x,Yr.z,0,-Yr.x,-hr.y,hr.x,0,-ur.y,ur.x,0,-Yr.y,Yr.x,0];return od(t,Bo,ko,zo,Bc)?(kc.crossVectors(hr,ur),t=[kc.x,kc.y,kc.z],od(t,Bo,ko,zo,Bc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ks=[new D,new D,new D,new D,new D,new D,new D,new D],ji=new D,Fc=new Rn,Bo=new D,ko=new D,zo=new D,hr=new D,ur=new D,Yr=new D,Za=new D,Bc=new D,kc=new D,Kr=new D,Jy=[1,0,0,0,1,0,0,0,1];function od(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Kr.fromArray(i,r);let a=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=e.dot(Kr),c=t.dot(Kr),h=n.dot(Kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new D,zc=new Fe,jy=0,En=class extends es{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ep(e,this.array)}};var oa=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qy=new Rn,Ja=new D,ad=new D,ni=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);let t=Ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ja,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(ad)),this.expandByPoint(Ja.copy(e.center).sub(ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ev=0,Ri=new He,ld=new Ot,Go=new D,di=new Rn,ja=new Rn,fs=new D,Gc=new D,Hc=new D,_n=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sy(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Gc.addVectors(this.boundingBox.min,di.min),Hc.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Gc),this.boundingBox.expandByPoint(Hc)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ja.setFromBufferAttribute(a),this.morphTargetsRelative?(Gc.addVectors(di.min,ja.min),Hc.addVectors(di.max,ja.max),di.expandByPoint(Gc),di.expandByPoint(Hc)):(di.expandByPoint(ja.min),di.expandByPoint(ja.max))}di.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fs.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fs.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(e,c),fs.add(Go)),s=Math.max(s,n.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let h=new D,f=new D,u=new D,d=new Fe,p=new Fe,y=new Fe,g=new D,m=new D;function v(P,I,F){c[P]=c[I]=c[F]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),y.sub(d);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(B),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(B),a[P].add(g),a[I].add(g),a[F].add(g),l[P].add(m),l[I].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let F=E[P],B=F.start,U=F.count;for(let G=B,X=Math.min(e.count,B+U);G<X;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new D,C=new D,T=new D,x=new D;function A(P){T.fromBufferAttribute(s,P),x.copy(T);let I=a[P];w.copy(I),w.sub(T.multiplyScalar(T.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,I);let B=C.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&A(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new En(u,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Og(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new D,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new En(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ep(e,this.data.array)}},cd=new D,tv=new D,nv=new Ye,Qi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cd.subVectors(n,t).cross(tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nv.getNormalMatrix(e),s=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iv=0,Vn=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=br,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ld,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mh,this.stencilZFail=mh,this.stencilZPass=mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ho,Qa=new D,Vo=new D,Wo=new D,Xo=new Fe,el=new Fe,Q0=new He,Vc=new D,tl=new D,Wc=new D,Fg=new Fe,hd=new Fe,Bg=new Fe,fn=class extends Ot{constructor(e=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",Ho===void 0){Ho=new _n;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new no(t,5);Ho.setIndex([0,1,2,0,2,3]),Ho.setAttribute("position",new mr(n,3,0,!1)),Ho.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ho,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),Q0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Wo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xc(Vc.set(-.5,-.5,0),Wo,o,Vo,s,r),Xc(tl.set(.5,-.5,0),Wo,o,Vo,s,r),Xc(Wc.set(.5,.5,0),Wo,o,Vo,s,r),Fg.set(0,0),hd.set(1,0),Bg.set(1,1);let a=e.ray.intersectTriangle(Vc,tl,Wc,!1,Qa);if(a===null&&(Xc(tl.set(-.5,.5,0),Wo,o,Vo,s,r),hd.set(0,1),a=e.ray.intersectTriangle(Vc,Wc,tl,!1,Qa),a===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:ra.getInterpolation(Qa,Vc,tl,Wc,Fg,hd,Bg,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Xc(i,e,t,n,s,r){Xo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(el.x=r*Xo.x-s*Xo.y,el.y=s*Xo.x+r*Xo.y):el.copy(Xo),i.copy(e),i.x+=el.x,i.y+=el.y,i.applyMatrix4(Q0)}var zs=new D,ud=new D,qc=new D,Yc=new D,io=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ud.copy(e).add(t).multiplyScalar(.5),qc.copy(t).sub(e).normalize(),Yc.copy(this.origin).sub(ud);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qc),a=Yc.dot(this.direction),l=-Yc.dot(qc),c=Yc.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ud).addScaledVector(qc,u),d}intersectSphere(e,t){if(e.radius<0)return null;zs.subVectors(e.center,this.origin);let n=zs.dot(this.direction),s=zs.dot(zs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,w=Math.abs(l),C=Math.abs(c),T=Math.abs(h),x,A,P,I,F,B,U,G,X,J,W,Q;if(w>=C&&w>=T?(P=l,B=f,X=p,Q=m,l>=0?(x=c,A=h,I=u,F=d,U=y,G=g,J=v,W=E):(x=h,A=c,I=d,F=u,U=g,G=y,J=E,W=v)):C>=T?(P=c,B=u,X=y,Q=v,c>=0?(x=h,A=l,I=d,F=f,U=g,G=p,J=E,W=m):(x=l,A=h,I=f,F=d,U=p,G=g,J=m,W=E)):(P=h,B=d,X=g,Q=E,h>=0?(x=l,A=c,I=f,F=u,U=p,G=y,J=m,W=v):(x=c,A=l,I=u,F=f,U=y,G=p,J=v,W=m)),P===0)return null;let q=x/P,ee=A/P,be=1/P,Se=I-q*B,ct=F-ee*B,Z=U-q*X,ye=G-ee*X,Ae=J-q*Q,ke=W-ee*Q,ve=Ae*ye-ke*Z,Ze=Se*ke-ct*Ae,Qt=Z*ct-ye*Se;if(s){if(ve<0||Ze<0||Qt<0)return null}else if((ve<0||Ze<0||Qt<0)&&(ve>0||Ze>0||Qt>0))return null;let Ve=ve+Ze+Qt;if(Ve===0)return null;let vt=be*(ve*B+Ze*X+Qt*Q);return(Ve>0?vt<0:vt>0)?null:this.at(vt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kg=new He,$r=new io,Kc=new ni,zg=new D,$c=new D,Zc=new D,Jc=new D,Gg=new D,Hg=new D,Vg=new D,jc=new Fe,Qc=new Fe,eh=new Fe,fd=new gt,th=new gt,Wg=new D,nh=new D,pt=class extends Ot{constructor(e=new _n,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){th.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(fd.fromBufferAttribute(o[c],t),a?th.addScaledVector(fd,f):th.addScaledVector(fd.sub(n),f))}n.add(th)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),$r.copy(e.ray).recast(e.near),!(Kc.containsPoint($r.origin)===!1&&($r.intersectSphere(Kc,zg)===null||$r.origin.distanceToSquared(zg)>(e.far-e.near)**2))&&(kg.copy(r).invert(),$r.copy(e.ray).applyMatrix4(kg),!(n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,C=E;w<C;w+=3){let T=a.getX(w),x=a.getX(w+1),A=a.getX(w+2);s=ih(this,m,e,n,c,h,f,T,x,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let v=a.getX(g),E=a.getX(g+1),w=a.getX(g+2);s=ih(this,o,e,n,c,h,f,v,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,C=E;w<C;w+=3){let T=w,x=w+1,A=w+2;s=ih(this,m,e,n,c,h,f,T,x,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let v=g,E=g+1,w=g+2;s=ih(this,o,e,n,c,h,f,v,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function sv(i,e,t,n,s,r,o,a){let l;if(e.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ui,a),l===null)return null;nh.copy(a),nh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nh);return c<t.near||c>t.far?null:{distance:c,point:nh.clone(),object:i}}function ih(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,$c),i.getVertexAttribute("position",l,Zc),i.getVertexAttribute("position",c,Jc);let h=sv(i,e,t,n,$c,Zc,Jc,Wg);if(h){let f=new D;ra.getBarycoord(Wg,$c,Zc,Jc,f),s&&(i.getVertexAttribute("uv",a,jc),i.getVertexAttribute("uv",l,Qc),i.getVertexAttribute("uv",c,eh),h.uv=new Fe().addScaledVector(jc,f.x).addScaledVector(Qc,f.y).addScaledVector(eh,f.z)),r&&(i.getVertexAttribute("uv1",a,jc),i.getVertexAttribute("uv1",l,Qc),i.getVertexAttribute("uv1",c,eh),h.uv1=new Fe().addScaledVector(jc,f.x).addScaledVector(Qc,f.y).addScaledVector(eh,f.z)),o&&(i.getVertexAttribute("normal",a,Gg),i.getVertexAttribute("normal",l,Hg),i.getVertexAttribute("normal",c,Vg),h.normal=new D().addScaledVector(Gg,f.x).addScaledVector(Hg,f.y).addScaledVector(Vg,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};ra.getNormal($c,Zc,Jc,u.normal),h.face=u,h.barycoord=f}return h}var nl=new gt,Xg=new gt,qg=new gt,Yg=new gt,il=new gt,sh=new D,dd=new ni,Kg=new He,pd=new io,gl=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_d,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sh),this.boundingBox.expandByPoint(sh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sh),this.boundingSphere.expandByPoint(sh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dd.copy(this.boundingSphere),dd.applyMatrix4(s),e.ray.intersectsSphere(dd)!==!1&&(Kg.copy(s).invert(),pd.copy(e.ray).applyMatrix4(Kg),!(this.boundingBox!==null&&pd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(il.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,il),n.x=il.x,n.y=il.y,n.z=il.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===F0?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xg.fromBufferAttribute(s.attributes.skinIndex,e),qg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(nl.copy(t),t.set(0,0,0,0)):(nl.set(t.x,t.y,t.z,1),t.set(0,0,0)),nl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=qg.getComponent(r);if(o!==0){let a=Xg.getComponent(r);Yg.copy(nl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Yg,o)}}return t.isVector4&&(t.w=nl.w),t.applyMatrix4(this.bindMatrixInverse)}},la=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ca=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wt,h=wt,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$g=new He,rv=new He,xl=class i{constructor(e=[],t=[]){this.uuid=Ms(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:rv;$g.multiplyMatrices(a,t[r]),$g.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ca(t,e,e,Oi,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(De("Skeleton: No bone found with UUID:",r),o=new la),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ni=class extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qo=new He,Zg=new He,rh=[],Jg=new Rn,ov=new He,sl=new pt,rl=new ni,Di=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ov)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qo),Jg.copy(e.boundingBox).applyMatrix4(qo),this.boundingBox.union(Jg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qo),rl.copy(e.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),Zg.multiplyMatrices(n,qo),sl.matrixWorld=Zg,sl.raycast(e,rh);for(let o=0,a=rh.length;o<a;o++){let l=rh[o];l.instanceId=r,l.object=this,t.push(l)}rh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,qh,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zr=new ni,av=new Fe(.5,.5),oh=new D,gr=class{constructor(e=new Qi,t=new Qi,n=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,m-p,C-v).normalize(),s[1].setComponents(c+o,d+h,m+p,C+v).normalize(),s[2].setComponents(c+a,d+f,m+y,C+E).normalize(),s[3].setComponents(c-a,d-f,m-y,C-E).normalize(),n)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,d-u,m-g,C-w).normalize();else if(s[4].setComponents(c-l,d-u,m-g,C-w).normalize(),t===Ii)s[5].setComponents(c+l,d+u,m+g,C+w).normalize();else if(t===Qo)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=av.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oh.x=s.normal.x>0?e.max.x:e.min.x,oh.y=s.normal.y>0?e.max.y:e.min.y,oh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jg=new He,wh=class i{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gr),n[s].setFromProjectionMatrix(jg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ha=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eh=new D,Rh=new D,Qg=new He,ol=new io,ah=new ni,md=new D,e0=new D,so=class extends Ot{constructor(e=new _n,t=new ha){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Eh.fromBufferAttribute(t,s-1),Rh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Eh.distanceTo(Rh);e.setAttribute("lineDistance",new qt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(s),ah.radius+=r,e.ray.intersectsSphere(ah)===!1)return;Qg.copy(s).invert(),ol.copy(e.ray).applyMatrix4(Qg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=h.getX(y),v=h.getX(y+1),E=lh(this,e,ol,l,m,v,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(d),m=lh(this,e,ol,l,y,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=lh(this,e,ol,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=lh(this,e,ol,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lh(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Eh.fromBufferAttribute(a,s),Rh.fromBufferAttribute(a,r),t.distanceSqToSegment(Eh,Rh,md,e0)>n)return;md.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(md);if(!(c<e.near||c>e.far))return{distance:c,point:e0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var t0=new D,n0=new D,_l=class extends so{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)t0.fromBufferAttribute(t,s),n0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+t0.distanceTo(n0);e.setAttribute("lineDistance",new qt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yl=class extends so{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ua=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},i0=new He,vd=new io,ch=new ni,hh=new D,vl=class extends Ot{constructor(e=new _n,t=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(s),ch.radius+=r,e.ray.intersectsSphere(ch)===!1)return;i0.copy(s).invert(),vd.copy(e.ray).applyMatrix4(i0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,y=d;p<y;p++){let g=c.getX(p);hh.fromBufferAttribute(f,g),s0(hh,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,y=d;p<y;p++)hh.fromBufferAttribute(f,p),s0(hh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function s0(i,e,t,n,s,r,o){let a=vd.distanceSqToPoint(i);if(a<t){let l=new D;vd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ml=class extends un{constructor(e=[],t=Zs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xr=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ws=class extends un{constructor(e,t,n=ns,s,r,o,a=wt,l=wt,c,h=ms,f=1){if(h!==ms&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends Ws{constructor(e,t=ns,n=Zs,s,r,o=wt,a=wt,l,c=ms){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fa=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function p(y,g,m,v,E,w,C,T,x,A,P){let I=w/x,F=C/A,B=w/2,U=C/2,G=T/2,X=x+1,J=A+1,W=0,Q=0,q=new D;for(let ee=0;ee<J;ee++){let be=ee*F-U;for(let Se=0;Se<X;Se++){let ct=Se*I-B;q[y]=ct*v,q[g]=be*E,q[m]=G,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=T>0?1:-1,h.push(q.x,q.y,q.z),f.push(Se/x),f.push(1-ee/A),W+=1}}for(let ee=0;ee<A;ee++)for(let be=0;be<x;be++){let Se=u+be+X*ee,ct=u+be+X*(ee+1),Z=u+(be+1)+X*(ee+1),ye=u+(be+1)+X*ee;l.push(Se,ct,ye),l.push(ct,Z,ye),Q+=6}a.addGroup(d,Q,P),d+=Q,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var da=class i extends _n{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,m=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function v(){let w=new D,C=new D,T=0,x=(t-e)/n;for(let A=0;A<=r;A++){let P=[],I=A/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,G=U*l+a,X=Math.sin(G),J=Math.cos(G);C.x=F*X,C.y=-I*n+g,C.z=F*J,f.push(C.x,C.y,C.z),w.set(X,x,J).normalize(),u.push(w.x,w.y,w.z),d.push(U,1-I),P.push(p++)}y.push(P)}for(let A=0;A<s;A++)for(let P=0;P<r;P++){let I=y[P][A],F=y[P+1][A],B=y[P+1][A+1],U=y[P][A+1];(e>0||P!==0)&&(h.push(I,F,U),T+=3),(t>0||P!==r-1)&&(h.push(F,B,U),T+=3)}c.addGroup(m,T,0),m+=T}function E(w){let C=p,T=new Fe,x=new D,A=0,P=w===!0?e:t,I=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*I,0),u.push(0,I,0),d.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let G=B/s*l+a,X=Math.cos(G),J=Math.sin(G);x.x=P*J,x.y=g*I,x.z=P*X,f.push(x.x,x.y,x.z),u.push(0,I,0),T.x=X*.5+.5,T.y=J*.5*I+.5,d.push(T.x,T.y),p++}for(let B=0;B<s;B++){let U=C+B,G=F+B;w===!0?h.push(G,G+1,U):h.push(G+1,G,U),A+=3}c.addGroup(m,A,w===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pa=class i extends da{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class i extends _n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new D,w=new D,C=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],E),d(t[T+1],w),d(t[T+2],C),l(E,w,C,v)}function l(v,E,w,C){let T=C+1,x=[];for(let A=0;A<=T;A++){x[A]=[];let P=v.clone().lerp(w,A/T),I=E.clone().lerp(w,A/T),F=T-A;for(let B=0;B<=F;B++)B===0&&A===T?x[A][B]=P:x[A][B]=P.clone().lerp(I,B/F)}for(let A=0;A<T;A++)for(let P=0;P<2*(T-A)-1;P++){let I=Math.floor(P/2);P%2===0?(u(x[A][I+1]),u(x[A+1][I]),u(x[A][I])):(u(x[A][I+1]),u(x[A+1][I+1]),u(x[A+1][I]))}}function c(v){let E=new D;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(v),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let w=g(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(w,1-C)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let E=o[v+0],w=o[v+2],C=o[v+4],T=Math.max(E,w,C),x=Math.min(E,w,C);T>.9&&x<.1&&(E<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,E){let w=v*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let v=new D,E=new D,w=new D,C=new D,T=new Fe,x=new Fe,A=new Fe;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),T.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),A.set(o[I+4],o[I+5]),C.copy(v).add(E).add(w).divideScalar(3);let F=g(C);y(T,I+0,v,F),y(x,I+2,E,F),y(A,I+4,w,F)}}function y(v,E,w,C){C<0&&v.x===1&&(o[E]=v.x-1),w.x===0&&w.z===0&&(o[E]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Al=class i extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ro=class i extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wn=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let E=0;E<c;E++){let w=E*f-r;p.push(w,-v,0),y.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,w=v+c*(m+1),C=v+1+c*(m+1),T=v+1+c*m;d.push(E,w,T),d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function mo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(r0(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(r0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=mo(i[t]);for(let s in n)e[s]=n[s]}return e}function r0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ex={clone:mo,merge:On},cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cv,this.fragmentShader=hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ch=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ih=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function uv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function o0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function fv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ph=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jr,endingEnd:Jr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jr:r=e,a=2*t-n;break;case hl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jr:o=e,l=2*n-t;break;case hl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,E=(-1-d)*g+(1.5+d)*y+.5*p,w=d*g-d*y;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+v*o[c+C]+E*o[l+C]+w*o[f+C];return r}},wl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Nh=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dh=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*p;return r}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],g=o[l+p],m=d*u+p*2,v=f[m],E=f[m+1],w=e*u+p*2,C=h[w],T=h[w+1],x=pv(n,t,v,C,s);r[p]=tx(x,y,E,T,g)}return r}};function tx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tx(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),al(e.settings)&&(n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case ph:t=this.InterpolantFactoryMethodSmooth;break;case yd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return ph;case this.InterpolantFactoryMethodBezier:return yd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;al(this.settings)&&(a0(this.settings.inTangents,e),a0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;al(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ge("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ay(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ph,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[u+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function a0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function l0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=eo;var Xs=class extends ii{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Qr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="color";var qs=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="number";var Uh=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ys=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Uh(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends ii{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Qr;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};_r.prototype.ValueTypeName="vector";var oo=class{constructor(e="",t=-1,n=[],s=Ru){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ms(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=uv(l);l=o0(l,1,h),c=o0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return _r;case"color":return El;case"quaternion":return Ys;case"bool":case"boolean":return Xs;case"string":return Ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mv(i.type);if(i.times===void 0){let n=[],s=[];fv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),al(i.settings)&&(t.settings={inTangents:dr(i.settings.inTangents,Float32Array),outTangents:dr(i.settings.outTangents,Float32Array)}),t}var ps={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(c0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!c0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function c0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nx=new Oh,xs=class{constructor(e){this.manager=e!==void 0?e:nx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs={},Md=class extends Error{constructor(e,t){super(e),this.response=t}},ma=class extends xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gs[e]!==void 0){Gs[e].push({onLoad:t,onProgress:n,onError:s});return}Gs[e]=[],Gs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gs[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,y=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:E,value:w})=>{if(E)m.close();else{y+=w.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let T=0,x=h.length;T<x;T++){let A=h[T];A.onProgress&&A.onProgress(C)}m.enqueue(w),v()}},E=>{m.error(E)})}}});return new Response(g)}else throw new Md(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ps.add(`file:${e}`,c);let h=Gs[e];delete Gs[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Gs[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gs[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yo=new WeakMap,Fh=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Yo.get(o);f===void 0&&(f=[],Yo.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=ea("img");function l(){h(),t&&t(this);let f=Yo.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Yo.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ps.remove(`image:${e}`);let u=Yo.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Yo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ps.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var yr=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new un,o=new Fh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ao=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rl=class extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gd=new He,h0=new D,u0=new D,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h0.setFromMatrixPosition(e.matrixWorld),t.position.copy(h0),u0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uh=new D,fh=new nn,ds=new D,Cl=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uh,fh,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,fh,ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uh,fh,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,fh,ds.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fr=new D,f0=new Fe,d0=new Fe,cn=class extends Cl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,f0,d0),t.subVectors(d0,f0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bd=class extends ga{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=to*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lo=class extends ao{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sd=class extends ga{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},vr=class extends ao{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},co=class extends Cl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends ga{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Il=class extends _n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xd=new WeakMap,Ll=class extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{xd.has(o)===!0?(s&&s(xd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ps.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),xd.set(l,c),ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ko=-90,$o=1,xa=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ko,$o,e,t);s.layers=this.layers,this.add(s);let r=new cn(Ko,$o,e,t);r.layers=this.layers,this.add(r);let o=new cn(Ko,$o,e,t);o.layers=this.layers,this.add(o);let a=new cn(Ko,$o,e,t);a.layers=this.layers,this.add(a);let l=new cn(Ko,$o,e,t);l.layers=this.layers,this.add(l);let c=new cn(Ko,$o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bh=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){nn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;nn.multiplyQuaternionsFlat(e,o,e,t,e,n),nn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},np="\\[\\]\\.:\\/",xv=new RegExp("["+np+"]","g"),ip="[^"+np+"]",_v="[^"+np.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",ip),vv=/(WCOD+)?/.source.replace("WCOD",_v),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ip),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ip),Sv=new RegExp("^"+yv+vv+Mv+bv+"$"),Tv=["material","materials","bones","map"],dh=["__proto__","constructor","prototype"],Ad=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=Sv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(dh.includes(n)||dh.includes(t.objectIndex)||dh.includes(s)||dh.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Ad;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Jr,endingEnd:Jr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Eu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case k0:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ru:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===B0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===wu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=jr,s.endingEnd=jr):(e?s.endingStart=this.zeroSlopeAtStart?jr:Jr:s.endingStart=hl,t?s.endingEnd=this.zeroSlopeAtEnd?jr:Jr:s.endingEnd=hl),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Av=new Float32Array(1),Pl=class extends es{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;p=new kh(Mt.create(n,d,y),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new wl(new Float32Array(2),new Float32Array(2),1,Av),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?oo.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ru),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new zh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?oo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var cp=class cp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cp.prototype.isMatrix2=!0;var wd=cp;function sp(i,e,t,n){let s=wv(n);switch(t){case Wd:return i*e;case qh:return i*e/s.components*s.byteLength;case Yh:return i*e/s.components*s.byteLength;case Tr:return i*e*2/s.components*s.byteLength;case Kh:return i*e*2/s.components*s.byteLength;case Xd:return i*e*3/s.components*s.byteLength;case Oi:return i*e*4/s.components*s.byteLength;case $h:return i*e*4/s.components*s.byteLength;case Fl:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jh:case Qh:return Math.max(i,16)*Math.max(e,8)/4;case Zh:case jh:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:case iu:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case Gl:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vu:case Mu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Su:case Tu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hl:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wv(i){switch(i){case si:case zd:return{byteLength:1,components:1};case va:case Gd:case is:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case ns:case Vh:case Kn:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rv(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let y=u[d],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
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
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,Qv=`vec3 transformedNormal = objectNormal;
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
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sM="gl_FragColor = linearToOutputTexel( gl_FragColor );",rM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mM=`#ifdef USE_GRADIENTMAP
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
}`,gM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
#endif`,MM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AM=`PhysicalMaterial material;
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
#endif`,wM=`uniform sampler2D dfgLUT;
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
}`,EM=`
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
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
#endif`,CM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,zM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HM=`#if defined( USE_MORPHCOLORS )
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
#endif`,VM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WM=`#ifdef USE_MORPHTARGETS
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
#endif`,XM=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,YM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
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
#endif`,jM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform float backgroundBlurriness;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,eb=`#define TOON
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
}`,tb=`#define TOON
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
}`,nb=`uniform float size;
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
}`,ib=`uniform vec3 diffuse;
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
}`,sb=`#include <common>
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
}`,rb=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,ab=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Cv,alphahash_pars_fragment:Iv,alphamap_fragment:Lv,alphamap_pars_fragment:Pv,alphatest_fragment:Nv,alphatest_pars_fragment:Dv,aomap_fragment:Uv,aomap_pars_fragment:Ov,batching_pars_vertex:Fv,batching_vertex:Bv,begin_vertex:kv,beginnormal_vertex:zv,bsdfs:Gv,iridescence_fragment:Hv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Yv,color_fragment:Kv,color_pars_fragment:$v,color_pars_vertex:Zv,color_vertex:Jv,common:jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:eM,displacementmap_vertex:tM,emissivemap_fragment:nM,emissivemap_pars_fragment:iM,colorspace_fragment:sM,colorspace_pars_fragment:rM,envmap_fragment:oM,envmap_common_pars_fragment:aM,envmap_pars_fragment:lM,envmap_pars_vertex:cM,envmap_physical_pars_fragment:vM,envmap_vertex:hM,fog_vertex:uM,fog_pars_vertex:fM,fog_fragment:dM,fog_pars_fragment:pM,gradientmap_pars_fragment:mM,lightmap_pars_fragment:gM,lights_lambert_fragment:xM,lights_lambert_pars_fragment:_M,lights_pars_begin:yM,lights_toon_fragment:MM,lights_toon_pars_fragment:bM,lights_phong_fragment:SM,lights_phong_pars_fragment:TM,lights_physical_fragment:AM,lights_physical_pars_fragment:wM,lights_fragment_begin:EM,lights_fragment_maps:RM,lights_fragment_end:CM,lightprobes_pars_fragment:IM,logdepthbuf_fragment:LM,logdepthbuf_pars_fragment:PM,logdepthbuf_pars_vertex:NM,logdepthbuf_vertex:DM,map_fragment:UM,map_pars_fragment:OM,map_particle_fragment:FM,map_particle_pars_fragment:BM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:zM,morphinstance_vertex:GM,morphcolor_vertex:HM,morphnormal_vertex:VM,morphtarget_pars_vertex:WM,morphtarget_vertex:XM,normal_fragment_begin:qM,normal_fragment_maps:YM,normal_pars_fragment:KM,normal_pars_vertex:$M,normal_vertex:ZM,normalmap_pars_fragment:JM,clearcoat_normal_fragment_begin:jM,clearcoat_normal_fragment_maps:QM,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:f1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:v1,tonemapping_pars_fragment:M1,transmission_fragment:b1,transmission_pars_fragment:S1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:w1,worldpos_vertex:E1,background_vert:R1,background_frag:C1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:P1,cube_frag:N1,depth_vert:D1,depth_frag:U1,distance_vert:O1,distance_frag:F1,equirect_vert:B1,equirect_frag:k1,linedashed_vert:z1,linedashed_frag:G1,meshbasic_vert:H1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:K1,meshnormal_frag:$1,meshphong_vert:Z1,meshphong_frag:J1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:eb,meshtoon_frag:tb,points_vert:nb,points_frag:ib,shadow_vert:sb,shadow_frag:rb,sprite_vert:ob,sprite_frag:ab},Yl=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ml(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fa(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:uo});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===ys&&(t.minFilter=hn),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Du=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xa(1,10,null),this._boxMesh=new pt(new fa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zs||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ix(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ix(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uu(i,e,t){return new Yl(i,{minFilter:ys,generateMipmaps:e,type:is,colorSpace:Hn,depthBuffer:t})}function Ta(i,e,t){return new Un({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Yn,blending:uo,depthTest:!1,depthWrite:!1})}function ix(i){return Ta(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sx(i){return Ta(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lb=256,rx=256,cb=512,fp=class{constructor(e){this._cubeMapGenerator=new Du(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wl(6/r),16),lb),a=Math.min(2*o,rx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Uu(o,!1,!1),n.texture.minFilter=hn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hb());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zs||e.mapping===Sr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wl(s),rx),cb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hb(){return Ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ss={basic:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:On([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:On([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:On([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:On([_e.points,_e.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:On([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:On([_e.common,_e.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:On([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:On([_e.sprite,_e.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:On([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:On([_e.lights,_e.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ss.physical={uniforms:On([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Pu={r:0,b:0,g:0},ub=new He,Ax=new Ye;Ax.set(-1,0,0,0,1,0,0,0,1);function fb(i,e,t,n,s,r){let o=new Re(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function y(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Zs||x===Sr||x===Dl||x===Ul)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(C):T=e.get(T)}return T}function g(C){let T=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let A=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==A){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new fp(i)),x.renderTarget=p.fromTexture(T,A,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(C){let T=!1,x=y(C);x===null?E(o,a):x&&x.isColor&&(E(x,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,T){let x=y(T);x&&x.isCubeTexture?(c===void 0&&(c=new pt(new fa(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:mo(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ax),c.material.toneMapped=it.getTransfer(x.colorSpace)!==yt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pt(new Wn(2,2),new Un({name:"BackgroundMaterial",uniforms:mo(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,T){C.getRGB(Pu,tp(i)),t.buffers.color.setClear(Pu.r,Pu.g,Pu.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,T=1){o.set(C),a=T,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,E(o,a)},render:m,addToRenderList:v,dispose:w}}function db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,B,U,G,X){let J=!1,W=f(F,G,U,B);r!==W&&(r=W,c(r.object)),J=d(F,G,U,X),J&&p(F,G,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(F,B,U,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,B,U,G){let X=G.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let W=F.isInstancedMesh===!0?F.id:0,Q=J[W];Q===void 0&&(Q={},J[W]=Q);let q=Q[U.id];q===void 0&&(q={},Q[U.id]=q);let ee=q[X];return ee===void 0&&(ee=u(l()),q[X]=ee),ee}function u(F){let B=[],U=[],G=[];for(let X=0;X<t;X++)B[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:G,object:F,attributes:{},index:null}}function d(F,B,U,G){let X=r.attributes,J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let be=X[q],Se=J[q];if(Se===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor)),be===void 0||be.attribute!==Se||Se&&be.data!==Se.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(F,B,U,G){let X={},J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let be=J[q];be===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(be=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(be=F.instanceColor));let Se={};Se.attribute=be,be&&be.data&&(Se.data=be.data),X[q]=Se,W++}r.attributes=X,r.attributesNum=W,r.index=G}function y(){let F=r.newAttributes;for(let B=0,U=F.length;B<U;B++)F[B]=0}function g(F){m(F,0)}function m(F,B){let U=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;U[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),X[F]!==B&&(i.vertexAttribDivisor(F,B),X[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let U=0,G=B.length;U<G;U++)B[U]!==F[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function E(F,B,U,G,X,J,W){W===!0?i.vertexAttribIPointer(F,B,U,X,J):i.vertexAttribPointer(F,B,U,G,X,J)}function w(F,B,U,G){y();let X=G.attributes,J=U.getAttributes(),W=B.defaultAttributeValues;for(let Q in J){let q=J[Q];if(q.location>=0){let ee=X[Q];if(ee===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let be=ee.normalized,Se=ee.itemSize,ct=e.get(ee);if(ct===void 0)continue;let Z=ct.buffer,ye=ct.type,Ae=ct.bytesPerElement,ke=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===Vh;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Qt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)m(q.location+Ve,ve.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<q.locationSize;Ve++)g(q.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ve=0;Ve<q.locationSize;Ve++)E(q.location+Ve,Se/q.locationSize,ye,be,Ze*Ae,(Qt+Se/q.locationSize*Ve)*Ae,ke)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve,ee.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)E(q.location+ve,Se/q.locationSize,ye,be,Se*Ae,Se/q.locationSize*ve*Ae,ke)}}else if(W!==void 0){let be=W[Q];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(q.location,be);break;case 3:i.vertexAttrib3fv(q.location,be);break;case 4:i.vertexAttrib4fv(q.location,be);break;default:i.vertexAttrib1fv(q.location,be)}}}}v()}function C(){P();for(let F in n){let B=n[F];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)h(J[W].object),delete J[W];delete G[X]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)h(J[W].object),delete J[W];delete G[X]}}delete n[F.id]}function x(F){for(let B in n){let U=n[B];for(let G in U){let X=U[G];if(X[F.id]===void 0)continue;let J=X[F.id];for(let W in J)h(J[W].object),delete J[W];delete X[F.id]}}}function A(F){for(let B in n){let U=n[B],G=F.isInstancedMesh===!0?F.id:0,X=U[G];if(X!==void 0){for(let J in X){let W=X[J];for(let Q in W)h(W[Q].object),delete W[Q];delete X[J]}delete U[G],Object.keys(U).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function pb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==si&&x!==Kn&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:T}}function gb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,E=v*4,w=m.clippingState||null;l.value=w,w=h(p,u,E,d);for(let C=0;C!==E;++C)w[C]=t[C];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,w=d;E!==y;++E,w+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ox=256,xb=3,_b=20,wx=256,Ex=16,yb=3,vb=new D,Mb=new Re,Sa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Du(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Mb));let g=new xa(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ox,Wl(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===Sr?this._setSize(e.image.length===0?ox:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uu(e,!1,!1),n=Math.log2(e)-xb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bb(),this._integrationMaterial=Sb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ex);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function bb(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wx}u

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
	`)}function Sb(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ex}},`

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
	`)}function Tb(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_b}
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
	`)}function Ab(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Dl||d===Ul)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Yl(p.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Dl||d===Ul,y=d===Zs||d===Sr;if(p||y){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Sa(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Sa(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Dl?u.mapping=Zs:d===Ul&&(u.mapping=Sr),u}function l(u){let d=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function wb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function Eb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,E=g.count>=65535?aa:oa,w=new E(Math.ceil(v/3)*6,1),C=w.array;if(y!==null){let x=y.array;m=y.version;for(let A=0,P=0;A<v;A+=3){let I=x[A+0],F=x[A+1],B=x[A+2];C[P++]=I,C[P++]=F,C[P++]=F,C[P++]=B,C[P++]=B,C[P++]=I}}else{m=g.version;for(let x=0,A=0;x<v;x+=3){let P=x+0,I=x+1,F=x+2;C[A++]=P,C[A++]=I,C[A++]=I,C[A++]=F,C[A++]=F,C[A++]=P}}w.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,w)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Rb(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ib(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let w=a.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*C*4*f),x=new dl(T,w,C,f);x.type=Kn,x.needsUpdate=!0;let A=E*4;for(let I=0;I<f;I++){let F=g[I],B=m[I],U=v[I],G=w*C*4*I;for(let X=0;X<F.count;X++){let J=X*A;d===!0&&(s.fromBufferAttribute(F,X),T[G+J+0]=s.x,T[G+J+1]=s.y,T[G+J+2]=s.z,T[G+J+3]=0),p===!0&&(s.fromBufferAttribute(B,X),T[G+J+4]=s.x,T[G+J+5]=s.y,T[G+J+6]=s.z,T[G+J+7]=0),y===!0&&(s.fromBufferAttribute(U,X),T[G+J+8]=s.x,T[G+J+9]=s.y,T[G+J+10]=s.z,T[G+J+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Fe(w,C)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Lb(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Pb={[Nd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Ud]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Od]:"CUSTOM_TONE_MAPPING"};function Nb(i,e,t,n,s,r){let o=new pi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _n;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let f=new Ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,f),d=new co(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,v=null,E=[],w=!1,C=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(T,x)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let x=o.width,A=o.height;E.length>0&&a===null&&(a=new pi(x,A,{type:is,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,A,{type:is,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ws(x,A),r===!0&&(c.format=vs,c.type=po)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let F=E[I];F.setSize&&F.setSize(x,A),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===_s&&E.length===0)return!1;if(v=x,x!==null){let A=x.width,P=x.height;(o.width!==A||o.height!==P)&&this.setSize(A,P)}return w===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=_s,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),A=(x-C)/1e3;C=x;let P=o,I=a;for(let F=0;F<E.length;F++){let B=E[F];B.enabled!==!1&&(B.render(T,I,P,A),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,f.defines={},it.getTransfer(p)===yt&&(f.defines.SRGB_TRANSFER="");let F=Pb[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Rx=new un,Cx=new Ws(1,1),Ix=new bl(1),Lx=new dl,Px=new Ah,Nx=new Ml,ax=[],lx=[],cx=new Float32Array(16),hx=new Float32Array(9),ux=new Float32Array(4);function Aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ax[s];if(r===void 0&&(r=new Float32Array(s),ax[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fu(i,e){let t=lx[e];t===void 0&&(t=new Int32Array(e),lx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function Bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;ux.set(n),i.uniformMatrix2fv(this.addr,!1,ux),pn(t,n)}}function kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;hx.set(n),i.uniformMatrix3fv(this.addr,!1,hx),pn(t,n)}}function zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;cx.set(n),i.uniformMatrix4fv(this.addr,!1,cx),pn(t,n)}}function Gb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function Xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Bu(i){return i.version===0&&(i.compareFunction=$d,i.needsUpdate=!0),i}function $b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bu(Cx):r=Rx,t.setTexture2D(e||r,s)}function Zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Px,s)}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bu(Ix):r=Nx,t.setTextureCube(e||r,s)}function jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lx,s)}function Qb(i){switch(i){case 5126:return Db;case 35664:return Ub;case 35665:return Ob;case 35666:return Fb;case 35674:return Bb;case 35675:return kb;case 35676:return zb;case 5124:case 35670:return Gb;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return qb;case 36295:return Yb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return jb}}function eS(i,e){i.uniform1fv(this.addr,e)}function tS(i,e){let t=Aa(e,this.size,2);i.uniform2fv(this.addr,t)}function nS(i,e){let t=Aa(e,this.size,3);i.uniform3fv(this.addr,t)}function iS(i,e){let t=Aa(e,this.size,4);i.uniform4fv(this.addr,t)}function sS(i,e){let t=Aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rS(i,e){let t=Aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oS(i,e){let t=Aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function aS(i,e){i.uniform1iv(this.addr,e)}function lS(i,e){i.uniform2iv(this.addr,e)}function cS(i,e){i.uniform3iv(this.addr,e)}function hS(i,e){i.uniform4iv(this.addr,e)}function uS(i,e){i.uniform1uiv(this.addr,e)}function fS(i,e){i.uniform2uiv(this.addr,e)}function dS(i,e){i.uniform3uiv(this.addr,e)}function pS(i,e){i.uniform4uiv(this.addr,e)}function mS(i,e,t){let n=this.cache,s=e.length,r=Fu(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bu(Cx):o=Rx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function gS(i,e,t){let n=this.cache,s=e.length,r=Fu(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Px,r[o])}function xS(i,e,t){let n=this.cache,s=e.length,r=Fu(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bu(Ix):o=Nx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _S(i,e,t){let n=this.cache,s=e.length,r=Fu(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lx,r[o])}function yS(i){switch(i){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return hS;case 5125:return uS;case 36294:return fS;case 36295:return dS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return _S}}var dp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qb(t.type)}},pp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yS(t.type)}},mp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},hp=/(\w+)(\])?(\[|\.)?/g;function fx(i,e){i.seq.push(e),i.map[e.id]=e}function vS(i,e,t){let n=i.name,s=n.length;for(hp.lastIndex=0;;){let r=hp.exec(n),o=hp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fx(t,c===void 0?new dp(a,i,e):new pp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new mp(a),fx(t,f)),t=f}}}var ba=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var MS=37297,bS=0;function SS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var px=new Ye;function TS(i){it._getMatrix(px,it.workingColorSpace,i);let e=`mat3( ${px.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ul:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+SS(i.getShaderSource(e),a)}else return r}function AS(i,e){let t=TS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wS={[Nd]:"Linear",[Dd]:"Reinhard",[Ud]:"Cineon",[Nl]:"ACESFilmic",[Fd]:"AgX",[Bd]:"Neutral",[Od]:"Custom"};function ES(i,e){let t=wS[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nu=new D;function RS(){it.getLuminanceCoefficients(Nu);let i=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ql).join(`
`)}function IS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ql(i){return i!==""}function gx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(i){return i.replace(PS,NS)}function NS(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gp(t)}var DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(i){return i.replace(DS,US)}function US(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var OS={[ho]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function FS(i){return OS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BS={[Sr]:"ENVMAP_MODE_REFRACTION"};function kS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":BS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zS={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[U0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function GS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zS[i.combine]||"ENVMAP_BLENDING_NONE"}function HS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=FS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kS(t),f=GS(t),u=CS(t),d=IS(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ql).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ql).join(`
`),g.length>0&&(g+=`
`)):(y=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ql).join(`
`),g=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?nt.tonemapping_pars_fragment:"",t.toneMapping!==_s?ES("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,AS("linearToOutputTexel",t.outputColorSpace),RS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ql).join(`
`)),o=gp(o),o=gx(o,t),o=xx(o,t),a=gp(a),a=gx(a,t),a=xx(a,t),o=_x(o),a=_x(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+o,E=m+g+a,w=dx(s,s.VERTEX_SHADER,v),C=dx(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(C)||"",G=F.trim(),X=B.trim(),J=U.trim(),W=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,C);else{let q=mx(s,w,"vertex"),ee=mx(s,C,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+ee)}else G!==""?De("WebGLProgram: Program Info Log:",G):(X===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:g}})}s.deleteShader(w),s.deleteShader(C),x=new ba(s,p),A=LS(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,MS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var VS=0,xp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _p(e),t.set(e,n)),n}},_p=class{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}};function WS(i){return i===Tr||i===Gl||i===Hl}function XS(i,e,t,n,s,r){let o=new pl,a=new xp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,P,I,F,B){let U=I.fog,G=F.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||X,J),Q=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=ee!==void 0?ee.length:0,Se=0;G.morphAttributes.position!==void 0&&(Se=1),G.morphAttributes.normal!==void 0&&(Se=2),G.morphAttributes.color!==void 0&&(Se=3);let ct,Z,ye,Ae;if(Q){let xe=Ss[Q];ct=xe.vertexShader,Z=xe.fragmentShader}else{ct=x.vertexShader,Z=x.fragmentShader;let xe=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,xe,tt),ye=xe.id,Ae=tt.id}let ke=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ze=F.isInstancedMesh===!0,Qt=F.isBatchedMesh===!0,Ve=!!x.map,vt=!!x.matcap,It=!!W,ht=It&&W.isPMREMTexture===!0,An=!!x.aoMap,zt=!!x.lightMap,Ti=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,qi=!!x.displacementMap,wn=!!x.emissiveMap,ui=!!x.metalnessMap,Ai=!!x.roughnessMap,wi=x.anisotropy>0,O=x.clearcoat>0,Ei=x.diffuseRoughness>0,Pt=x.dispersion>0,Nt=x.retroreflectivity>0,ue=x.iridescence>0,an=x.sheen>0,We=x.transmission>0,$e=wi&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,ne=Ei&&!!x.diffuseRoughnessMap,j=ue&&!!x.iridescenceMap,le=ue&&!!x.iridescenceThicknessMap,fe=an&&!!x.sheenColorMap,K=an&&!!x.sheenRoughnessMap,$=!!x.specularMap,ce=!!x.specularColorMap,Te=!!x.specularIntensityMap,L=We&&!!x.transmissionMap,Y=We&&!!x.thicknessMap,ie=!!x.gradientMap,oe=!!x.alphaMap,me=x.alphaTest>0,ge=!!x.alphaHash,Xe=!!x.extensions,se=_s;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(se=i.toneMapping);let Qe=ht?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Pe={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:Z,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Qt,batchingColor:Qt&&F._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&F.instanceColor!==null,instancingMorph:Ze&&F.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:vt,envMap:It,envMapMode:It&&W.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qe.length-1:null,envMapSize:ht?Qe[0].width:null,aoMap:An,lightMap:zt,bumpMap:Ti,normalMap:Lt,displacementMap:qi,emissiveMap:wn,normalMapObjectSpace:Lt&&x.normalMapType===G0,normalMapTangentSpace:Lt&&x.normalMapType===Cu,packedNormalMap:Lt&&x.normalMapType===Cu&&WS(x.normalMap.format),metalnessMap:ui,roughnessMap:Ai,anisotropy:wi,anisotropyMap:$e,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Ei,diffuseRoughnessMap:ne,dispersion:Pt,retroreflection:Nt,iridescence:ue,iridescenceMap:j,iridescenceThicknessMap:le,sheen:an,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:$,specularColorMap:ce,specularIntensityMap:Te,transmission:We,transmissionMap:L,thicknessMap:Y,gradientMap:ie,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ge,combine:x.combine,mapUv:Ve&&d(x.map.channel),aoMapUv:An&&d(x.aoMap.channel),lightMapUv:zt&&d(x.lightMap.channel),bumpMapUv:Ti&&d(x.bumpMap.channel),normalMapUv:Lt&&d(x.normalMap.channel),displacementMapUv:qi&&d(x.displacementMap.channel),emissiveMapUv:wn&&d(x.emissiveMap.channel),metalnessMapUv:ui&&d(x.metalnessMap.channel),roughnessMapUv:Ai&&d(x.roughnessMap.channel),anisotropyMapUv:$e&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:Te&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:oe&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Lt||wi),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ve||oe),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Se,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:wn&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ft,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)A.push(P),A.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function g(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let A=u[x.type],P;if(A){let I=Ss[A];P=ex.clone(I.uniforms)}else P=x.uniforms;return P}function E(x,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new HS(i,A,x,s),c.push(P),h.set(A,P)),P}function w(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:T}}function qS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function YS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,y,g,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,d,p,y,g,m,v){v.reversedDepth===!0&&(g=-g);let E=a(u,d,p,y,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(u,d,p,y,g,m){let v=a(u,d,p,y,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||YS),n.length>1&&n.sort(d||vx),s.length>1&&s.sort(d||vx)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function KS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mx,i.set(n,[o])):s>=r.length?(o=new Mx,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $S(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Re};break;case"SpotLight":t={position:new D,direction:new D,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ZS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var JS=0;function jS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function QS(i){let e=new $S,t=ZS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new He,o=new He;function a(c){let h=0,f=0,u=0,d=0,p=0,y=0,g=0,m=0,v=0,E=0,w=0,C=0,T=0,x=0,A=0,P=0;c.sort(jS);for(let F=0,B=c.length;F<B;F++){let U=c[F],G=U.color,X=U.intensity,J=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Tr?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=W;let be=q.getViewportCount();for(let Se=0;Se<be;Se++)n.sunShadowMatrix[y+Se]=q.getMatrix(Se),n.sunShadowCascade[y+Se]=q._cascadeData[Se];y+=be,p++}n.sun[d]=Q,d++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=U.shadow.matrix,C++}n.directional[g]=Q,g++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(X),Q.distance=J,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[v]=Q;let q=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,q.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=W,x++}v++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(G).multiplyScalar(X),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Q,E++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=U.shadow.matrix,T++}n.point[m]=Q,m++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(X),Q.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[w]=Q,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=A,n.version=JS++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let w=c[v];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function bx(i){let e=new QS(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function eT(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bx(i),e.set(s,[a])):r>=o.length?(a=new bx(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nT=`uniform sampler2D shadow_pass;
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
}`,iT=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],sT=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sx=new He,Xl=new D,up=new D;function rT(i,e,t){let n=new gr,s=new Fe,r=new Fe,o=new gt,a=new Ih,l=new Lh,c={},h=t.maxTextureSize,f={[Ui]:Yn,[Yn]:Ui,[Ft]:Ft},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:tT,fragmentShader:nT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new _n;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let m=this.type;this.render=function(T,x,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===g0&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(uo),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=T.length;G<X;G++){let J=T[G],W=J.shadow;if(W===void 0){De("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();s.multiply(Q),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_a){if(J.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pi(s.x,s.y,{format:Tr,type:is,minFilter:hn,magFilter:hn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Ws(s.x,s.y,Kn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=ms,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt}else J.isPointLight?(W.map=new Yl(s.x),W.map.depthTexture=new bl(s.x,ns)):(W.map=new pi(s.x,s.y),W.map.depthTexture=new Ws(s.x,s.y,ns)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=ms,this.type===ho?(W.map.depthTexture.compareFunction=q?Kd:Yd,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,A);let be=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:A.layers;for(let Se=0;Se<ee;Se++){let ct=W.getCamera(Se);if(J.isPointLight){let Z=W.camera,ye=W.matrix,Ae=J.distance||Z.far;Ae!==Z.far&&(Z.far=Ae,Z.updateProjectionMatrix()),Xl.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Xl),up.copy(Z.position),up.add(iT[Se]),Z.up.copy(sT[Se]),Z.lookAt(up),Z.updateMatrixWorld(),ye.makeTranslation(-Xl.x,-Xl.y,-Xl.z),Sx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sx,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(W.map),i.clear());let Z=W.getViewport(Se);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(o)}n=W.getFrustum(Se),w(x,A,ct,J,be,this.type)}W.isPointLightShadow!==!0&&this.type===_a&&v(W,A),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,F)};function v(T,x){let A=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new pi(s.x,s.y,{format:Tr,type:is}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,A,d,y,null)}function E(T,x,A,P){let I=null,F=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,U=x.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let X=G[U];X===void 0&&(X=I.clone(),G[U]=X,x.addEventListener("dispose",C)),I=X}if(I.visible=x.visible,I.wireframe=x.wireframe,P===_a?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=A}return I}function w(T,x,A,P,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===_a)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let G=e.update(T),X=T.material;if(Array.isArray(X)){let J=G.groups;for(let W=0,Q=J.length;W<Q;W++){let q=J[W],ee=X[q.materialIndex];if(ee&&ee.visible){let be=E(T,ee,P,F);T.onBeforeShadow(i,T,x,A,G,be,q),i.renderBufferDirect(A,null,G,be,T,q),T.onAfterShadow(i,T,x,A,G,be,q)}}}else if(X.visible){let J=E(T,X,P,F);T.onBeforeShadow(i,T,x,A,G,J,null),i.renderBufferDirect(A,null,G,J,T,null),T.onAfterShadow(i,T,x,A,G,J,null)}}let U=T.children;for(let G=0,X=U.length;G<X;G++)w(U[G],x,A,P,I,F)}function C(T){T.target.removeEventListener("dispose",C);for(let A in c){let P=c[A],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function oT(i,e){function t(){let L=!1,Y=new gt,ie=null,oe=new gt(0,0,0,0);return{setMask:function(me){ie!==me&&!L&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){L=me},setClear:function(me,ge,Xe,se,Qe){Qe===!0&&(me*=se,ge*=se,Xe*=se),Y.set(me,ge,Xe,se),oe.equals(Y)===!1&&(i.clearColor(me,ge,Xe,se),oe.copy(Y))},reset:function(){L=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,ie=null,oe=null,me=null;return{setReversed:function(ge){if(Y!==ge){let Xe=e.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Y=ge;let se=me;me=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(ge){ge?ve(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(ge){ie!==ge&&!L&&(i.depthMask(ge),ie=ge)},setFunc:function(ge){if(Y&&(ge=J0[ge]),oe!==ge){switch(ge){case gh:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case _h:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case yh:i.depthFunc(i.EQUAL);break;case vh:i.depthFunc(i.GEQUAL);break;case Mh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ge}},setLocked:function(ge){L=ge},setClear:function(ge){me!==ge&&(me=ge,Y&&(ge=1-ge),i.clearDepth(ge))},reset:function(){L=!1,ie=null,oe=null,me=null,Y=!1}}}function s(){let L=!1,Y=null,ie=null,oe=null,me=null,ge=null,Xe=null,se=null,Qe=null;return{setTest:function(Pe){L||(Pe?ve(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!L&&(i.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,xe,tt){(ie!==Pe||oe!==xe||me!==tt)&&(i.stencilFunc(Pe,xe,tt),ie=Pe,oe=xe,me=tt)},setOp:function(Pe,xe,tt){(ge!==Pe||Xe!==xe||se!==tt)&&(i.stencilOp(Pe,xe,tt),ge=Pe,Xe=xe,se=tt)},setLocked:function(Pe){L=Pe},setClear:function(Pe){Qe!==Pe&&(i.clearStencil(Pe),Qe=Pe)},reset:function(){L=!1,Y=null,ie=null,oe=null,me=null,ge=null,Xe=null,se=null,Qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],y=null,g=!1,m=null,v=null,E=null,w=null,C=null,T=null,x=null,A=new Re(0,0,0),P=0,I=!1,F=null,B=null,U=null,G=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Q>=2);let ee=null,be={},Se=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Z=new gt().fromArray(Se),ye=new gt().fromArray(ct);function Ae(L,Y,ie,oe){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ie;Xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Y+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let ke={};ke[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Jo),Lt(!1),qi(Ed),ve(i.CULL_FACE),zt(uo);function ve(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ze(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Qt(L,Y){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[L]===Y?!1:(i.bindFramebuffer(L,Y),u[L]=Y,!0)}function Ve(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function vt(L,Y){let ie=p,oe=!1;if(L){ie=d.get(Y),ie===void 0&&(ie=[],d.set(Y,ie));let me=L.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Xe=me.length;ge<Xe;ge++)ie[ge]=i.COLOR_ATTACHMENT0+ge;ie.length=me.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function It(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ht={[fo]:i.FUNC_ADD,[_0]:i.FUNC_SUBTRACT,[y0]:i.FUNC_REVERSE_SUBTRACT};ht[v0]=i.MIN,ht[M0]=i.MAX;let An={[b0]:i.ZERO,[S0]:i.ONE,[T0]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[I0]:i.SRC_ALPHA_SATURATE,[R0]:i.DST_COLOR,[w0]:i.DST_ALPHA,[A0]:i.ONE_MINUS_SRC_COLOR,[Ld]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[L0]:i.CONSTANT_COLOR,[P0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[D0]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(L,Y,ie,oe,me,ge,Xe,se,Qe,Pe){if(L===uo){g===!0&&(Ze(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),L!==x0){if(L!==m||Pe!==I){if((v!==fo||C!==fo)&&(i.blendEquation(i.FUNC_ADD),v=fo,C=fo),Pe)switch(L){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",L);break}else switch(L){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rd:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",L);break}E=null,w=null,T=null,x=null,A.set(0,0,0),P=0,m=L,I=Pe}return}me=me||Y,ge=ge||ie,Xe=Xe||oe,(Y!==v||me!==C)&&(i.blendEquationSeparate(ht[Y],ht[me]),v=Y,C=me),(ie!==E||oe!==w||ge!==T||Xe!==x)&&(i.blendFuncSeparate(An[ie],An[oe],An[ge],An[Xe]),E=ie,w=oe,T=ge,x=Xe),(se.equals(A)===!1||Qe!==P)&&(i.blendColor(se.r,se.g,se.b,Qe),A.copy(se),P=Qe),m=L,I=!1}function Ti(L,Y){L.side===Ft?Ze(i.CULL_FACE):ve(i.CULL_FACE);let ie=L.side===Yn;Y&&(ie=!ie),Lt(ie),L.blending===br&&L.transparent===!1?zt(uo):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let oe=L.stencilWrite;a.setTest(oe),oe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ui(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function qi(L){L!==p0?(ve(i.CULL_FACE),L!==B&&(L===Ed?i.cullFace(i.BACK):L===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),B=L}function wn(L){L!==U&&(W&&i.lineWidth(L),U=L)}function ui(L,Y,ie){L?(ve(i.POLYGON_OFFSET_FILL),(G!==Y||X!==ie)&&(G=Y,X=ie,o.getReversed()&&(Y=-Y,ie=-ie),i.polygonOffset(Y,ie))):Ze(i.POLYGON_OFFSET_FILL)}function Ai(L){L?ve(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function wi(L){L===void 0&&(L=i.TEXTURE0+J-1),ee!==L&&(i.activeTexture(L),ee=L)}function O(L,Y,ie){ie===void 0&&(ee===null?ie=i.TEXTURE0+J-1:ie=ee);let oe=be[ie];oe===void 0&&(oe={type:void 0,texture:void 0},be[ie]=oe),(oe.type!==L||oe.texture!==Y)&&(ee!==ie&&(i.activeTexture(ie),ee=ie),i.bindTexture(L,Y||ke[L]),oe.type=L,oe.texture=Y)}function Ei(){let L=be[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function ue(){try{i.texSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function an(){try{i.texSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function le(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function fe(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function K(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function $(L,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let oe=ie.get(L);oe===void 0&&(oe=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,oe,oe),ie.set(L,oe))}function ce(L,Y,ie){let me=c.get(Y).get(L);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,be={},u={},l={},d=new WeakMap,p=[],y=null,g=!1,m=null,v=null,E=null,w=null,C=null,T=null,x=null,A=new Re(0,0,0),P=0,I=!1,F=null,B=null,U=null,G=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ze,bindFramebuffer:Qt,getBoundFramebuffer:Ve,drawBuffers:vt,useProgram:It,setBlending:zt,setMaterial:Ti,setFlipSided:Lt,setCullFace:qi,setLineWidth:wn,setPolygonOffset:ui,setScissorTest:Ai,activeTexture:wi,bindTexture:O,unbindTexture:Ei,compressedTexImage2D:Pt,compressedTexImage3D:Nt,texImage2D:k,texImage3D:ne,pixelStorei:le,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:M,texSubImage2D:ue,texSubImage3D:an,compressedTexSubImage2D:We,compressedTexSubImage3D:$e,scissor:fe,viewport:K,reset:Te}}function aT(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):ea("canvas")}function v(R,M,k){let ne=1,j=$e(R);if((j.width>k||j.height>k)&&(ne=k/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ne*j.width),fe=Math.floor(ne*j.height);u===void 0&&(u=m(le,fe));let K=M?m(le,fe):u;return K.width=le,K.height=fe,K.getContext("2d").drawImage(R,0,0,le,fe),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+fe+")."),K}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,M,k,ne,j,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let $=le?ul:it.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=$===yt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,M){let k;return R?M===null||M===ns||M===po?k=i.DEPTH24_STENCIL8:M===Kn?k=i.DEPTH32F_STENCIL8:M===va&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ns||M===po?k=i.DEPTH_COMPONENT24:M===Kn?k=i.DEPTH_COMPONENT32F:M===va&&(k=i.DEPTH_COMPONENT16),k}function A(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),y.register(R,M,M)}function I(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function F(R){U(R.target)}function B(R){G(R.target)}function U(R){R.removeEventListener("dispose",F),I(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",B),I(R),Q(R)}function X(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):U(M))}p.clear(),f.clear()}function J(R){let M=n.get(R);if(M.__webglInit===void 0)return;let k=R.source,ne=d.get(k);if(ne){let j=ne[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(R),Object.keys(ne).length===0&&d.delete(k)}n.remove(R)}function W(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let k=R.source,ne=d.get(k);delete ne[M.__cacheKey],o.memory.textures--}function Q(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&U(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let le=0;le<M.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[j][le]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=R.textures;for(let j=0,le=ne.length;j<le;j++){let fe=n.get(ne[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ne[j])}n.remove(R)}let q=0;function ee(){q=0}function be(){return q}function Se(R){q=R}function ct(){let R=q;return R>=s.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ye(R,M){let k=n.get(R);if(R.isVideoTexture&&an(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ne=R.image;if(ne===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Ae(R,M){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){zt(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function ke(R,M){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){zt(k,R,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ve(R,M){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Ti(k,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Ze={[pr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},Qt={[wt]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Hh]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},Ve={[V0]:i.NEVER,[$d]:i.ALWAYS,[W0]:i.LESS,[Yd]:i.LEQUAL,[X0]:i.EQUAL,[Kd]:i.GEQUAL,[q0]:i.GREATER,[Y0]:i.NOTEQUAL};function vt(R,M){let k=M.magFilter,ne=M.minFilter;if(M.type===Kn&&M.format!==ms&&M.format!==vs&&e.has("OES_texture_float_linear")===!1&&((k!==wt||ne!==wt&&ne!==ya)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=wt,ne=ne!==wt&&ne!==hn&&M.mipmaps.length>0?ya:wt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ze[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ze[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ze[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Qt[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Qt[ne]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==Ol&&M.minFilter!==ys||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function It(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",F),P(M));let ne=M.source,j=d.get(ne);j===void 0&&(j={},d.set(ne,j));let le=Z(M);if(le!==R.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[le].usedTimes++;let fe=j[R.__cacheKey];fe!==void 0&&(j[R.__cacheKey].usedTimes--,fe.usedTimes===0&&W(M)),R.__cacheKey=le,R.__webglTexture=j[le].texture}return k}function ht(R,M,k){return Math.floor(Math.floor(R/k)/M)}function An(R,M,k,ne){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,ne,M.data);else{le.sort((Te,L)=>Te.start-L.start);let fe=0;for(let Te=1;Te<le.length;Te++){let L=le[fe],Y=le[Te],ie=L.start+L.count,oe=ht(Y.start,M.width,4),me=ht(L.start,M.width,4);Y.start<=ie+1&&oe===me&&ht(Y.start+Y.count-1,M.width,4)===oe?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++fe,le[fe]=Y)}le.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,L=le.length;Te<L;Te++){let Y=le[Te],ie=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),me=ie%M.width,ge=Math.floor(ie/M.width),Xe=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Xe,se,k,ne,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function zt(R,M,k){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let j=It(R,M),le=M.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+k);let fe=n.get(le);if(le.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),Qe=M.colorSpace===Js?null:it.getPrimaries(M.colorSpace),Pe=M.colorSpace===Js||se===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let $=v(M.image,!1,s.maxTextureSize);$=We(M,$);let ce=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),L=T(M.internalFormat,ce,Te,M.normalized,M.colorSpace,M.isVideoTexture);vt(ne,M);let Y,ie=M.mipmaps,oe=M.isVideoTexture!==!0,me=fe.__version===void 0||j===!0,ge=le.dataReady,Xe=A(M,$);if(M.isDepthTexture)L=x(M.format===vs,M.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Te,null));else if(M.isDataTexture)if(ie.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,ie[0].width,ie[0].height);for(let se=0,Qe=ie.length;se<Qe;se++)Y=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Te,Y.data):t.texImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,ce,Te,Y.data);M.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height),ge&&An(M,$,ce,Te)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Te,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,ie[0].width,ie[0].height,$.depth);for(let se=0,Qe=ie.length;se<Qe;se++)if(Y=ie[se],M.format!==Oi)if(ce!==null)if(oe){if(ge)if(M.layerUpdates.size>0){let Pe=sp(Y.width,Y.height,M.format,M.type);for(let xe of M.layerUpdates){let tt=Y.data.subarray(xe*Pe/Y.data.BYTES_PER_ELEMENT,(xe+1)*Pe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,xe,Y.width,Y.height,1,ce,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,ce,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,L,Y.width,Y.height,$.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,ce,Te,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,L,Y.width,Y.height,$.depth,0,ce,Te,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,ie[0].width,ie[0].height);for(let se=0,Qe=ie.length;se<Qe;se++)Y=ie[se],M.format!==Oi?ce!==null?oe?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Te,Y.data):t.texImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,ce,Te,Y.data)}else if(M.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,$.width,$.height,$.depth),ge)if(M.layerUpdates.size>0){let se=sp($.width,$.height,M.format,M.type);for(let Qe of M.layerUpdates){let Pe=$.data.subarray(Qe*se/$.data.BYTES_PER_ELEMENT,(Qe+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,$.width,$.height,1,ce,Te,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ce,Te,$.data);else if(M.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,Xe,L,$.width,$.height,$.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ce,Te,$.data);else if(M.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height);else{let se=$.width,Qe=$.height;for(let Pe=0;Pe<Xe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,L,se,Qe,0,ce,Te,null),se>>=1,Qe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==se){se.appendChild($),f.add(M),se.onpaint=tt=>{let en=tt.changedElements;for(let Yi of f)en.includes(Yi.image)&&(Yi.needsUpdate=!0)},se.requestPaint();return}let Qe;try{Qe=se.getElementImageDefaultSize($)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;se.requestPaint();return}let Pe=Math.ceil(Qe.width),xe=Math.ceil(Qe.height);if(Pe===0||xe===0)return;(me||R.__width!==Pe||R.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pe,R.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Pe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&me){let se=$e(ie[0]);t.texStorage2D(i.TEXTURE_2D,Xe,L,se.width,se.height)}for(let se=0,Qe=ie.length;se<Qe;se++)Y=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Te,Y):t.texImage2D(i.TEXTURE_2D,se,L,ce,Te,Y);M.generateMipmaps=!1}else if(oe){if(me){let se=$e($);t.texStorage2D(i.TEXTURE_2D,Xe,L,se.width,se.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Te,$)}else t.texImage2D(i.TEXTURE_2D,0,L,ce,Te,$);E(M)&&M.mipmapsAutoUpdate===!0&&w(ne),fe.__version=le.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ti(R,M,k){if(M.image.length!==6)return;let ne=It(R,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let le=n.get(j);if(j.version!==le.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let fe=it.getPrimaries(it.workingColorSpace),K=M.colorSpace===Js?null:it.getPrimaries(M.colorSpace),$=M.colorSpace===Js||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!ce&&!Te?L[xe]=v(M.image[xe],!0,s.maxCubemapSize):L[xe]=Te?M.image[xe].image:M.image[xe],L[xe]=We(M,L[xe]);let Y=L[0],ie=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),me=T(M.internalFormat,ie,oe,M.normalized,M.colorSpace),ge=M.isVideoTexture!==!0,Xe=le.__version===void 0||ne===!0,se=j.dataReady,Qe=A(M,Y);vt(i.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(me=x(M.format===vs,M.type),Xe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Y.width,Y.height,0,ie,oe,null)}else if(ce){ge&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,me,Y.width,Y.height);for(let xe=0;xe<6;xe++){Pe=L[xe].mipmaps;for(let tt=0;tt<Pe.length;tt++){let en=Pe[tt];M.format!==Oi?ie!==null?ge?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,en.width,en.height,ie,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,me,en.width,en.height,0,en.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,en.width,en.height,ie,oe,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,me,en.width,en.height,0,ie,oe,en.data)}}}else{if(Pe=M.mipmaps,ge&&Xe){Pe.length>0&&Qe++;let xe=$e(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,ie,oe,L[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,L[xe].width,L[xe].height,0,ie,oe,L[xe].data);for(let tt=0;tt<Pe.length;tt++){let Yi=Pe[tt].image[xe].image;ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,Yi.width,Yi.height,ie,oe,Yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,me,Yi.width,Yi.height,0,ie,oe,Yi.data)}}else{ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,oe,L[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ie,oe,L[xe]);for(let tt=0;tt<Pe.length;tt++){let en=Pe[tt];ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,ie,oe,en.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,me,ie,oe,en.image[xe])}}}E(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),le.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Lt(R,M,k,ne,j,le){let fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),$=T(k.internalFormat,fe,K,k.normalized,k.colorSpace),ce=n.get(M),Te=n.get(k);if(Te.__renderTarget=M,!ce.__hasExternalTextures){let L=Math.max(1,M.width>>le),Y=Math.max(1,M.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,$,L,Y,M.depth,0,fe,K,null):t.texImage2D(j,le,$,L,Y,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,Te.__webglTexture,0,Nt(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,Te.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qi(R,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ne=M.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,le=x(M.stencilBuffer,j),fe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(M),le,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let ne=M.textures;for(let j=0;j<ne.length;j++){let le=ne[j],fe=r.convert(le.format,le.colorSpace),K=r.convert(le.type),$=T(le.internalFormat,fe,K,le.normalized,le.colorSpace);ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(M),$,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(M),$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wn(R,M,k){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let le=ne?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),ne?ve(M.depthTexture,0):ye(M.depthTexture,0);let fe=j.__webglTexture,K=Nt(M),$=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=M.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ms)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else if(M.depthTexture.format===vs)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ui(R){let M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=ne}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)wn(M.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?wn(M.__webglFramebuffer[0],R,0):wn(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),qi(M.__webglDepthbuffer[ne],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),qi(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ai(R,M,k){let ne=n.get(R);M!==void 0&&Lt(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ui(R)}function wi(R){let M=R.texture,k=n.get(R),ne=n.get(M);R.addEventListener("dispose",B),P(R);let j=R.textures,le=R.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,o.memory.textures++),le){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[K][$]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,$=j.length;K<$;K++){let ce=n.get(j[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ue(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ce=r.convert($.format,$.colorSpace),Te=r.convert($.type),L=T($.internalFormat,ce,Te,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=Nt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),qi(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),vt(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Lt(k.__webglFramebuffer[K][$],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Lt(k.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,$=j.length;K<$;K++){let ce=j[K],Te=n.get(ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Te.__webglTexture),vt(L,ce),Lt(k.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+K,L,0),E(ce)&&w(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),vt(K,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Lt(k.__webglFramebuffer[$],R,M,i.COLOR_ATTACHMENT0,K,$);else Lt(k.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,K,0);E(M)?w(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ui(R)}function O(R){let M=R.textures;for(let k=0,ne=M.length;k<ne;k++){let j=M[k];if(E(j)&&j.mipmapsAutoUpdate===!0){let le=C(R),fe=n.get(j).__webglTexture;t.bindTexture(le,fe),w(le),t.unbindTexture()}}}let Ei=[];function Pt(R){if(R.samples>0){if(ue(R)===!1){let M=R.textures,k=R.width,ne=R.height,j=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),K=M.length>1;if(K)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Te=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,j,i.NEAREST),l===!0&&(Ei.length=0,Ei.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ei.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ei))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Te=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Nt(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function an(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function We(R,M){let k=R.colorSpace,ne=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Hn&&k!==Js&&(it.getTransfer(k)===yt?(ne!==Oi||j!==si)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",k)),M}function $e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=ee,this.getTextureUnits=be,this.setTextureUnits=Se,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=ke,this.setTextureCube=ve,this.rebindTextures=Ai,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=ui,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=ue,this.dispose=X}function lT(i,e){function t(n,s=Js){let r,o=it.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===Wd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===Oi)return i.RGBA;if(n===ms)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Yh)return i.RED_INTEGER;if(n===Tr)return i.RG;if(n===Kh)return i.RG_INTEGER;if(n===$h)return i.RGBA_INTEGER;if(n===Fl||n===Bl||n===kl||n===zl)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zh||n===Jh||n===jh||n===Qh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu||n===iu||n===su||n===Gl||n===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===tu)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===iu)return r.COMPRESSED_R11_EAC;if(n===su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gl)return r.COMPRESSED_RG11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ou)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===au)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===du)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vu||n===Mu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vu)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===Tu||n===Hl||n===Au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hT=`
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

}`,yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:cT,fragmentShader:hT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vp=class extends es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new yp,m={},v=t.getContextAttributes(),E=null,w=null,C=[],T=[],x=new Fe,A=null,P=null,I=new cn;I.viewport=new gt;let F=new cn;F.viewport=new gt;let B=[I,F],U=new Bh,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ia,C[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ia,C[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ia,C[Z]=ye),ye.getHandSpace()};function J(Z){let ye=T.indexOf(Z.inputSource);if(ye===-1)return;let Ae=C[ye];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,c||o),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<C.length;Z++){let ye=T[Z];ye!==null&&(T[Z]=null,C[Z].disconnect(ye))}G=null,X=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,w=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ke=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?vs:ms,ke=v.stencil?po:ns);let Ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new pi(u.textureWidth,u.textureHeight,{format:Oi,type:si,depthTexture:new Ws(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new pi(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let ye=0;ye<Z.removed.length;ye++){let Ae=Z.removed[ye],ke=T.indexOf(Ae);ke>=0&&(T[ke]=null,C[ke].disconnect(Ae))}for(let ye=0;ye<Z.added.length;ye++){let Ae=Z.added[ye],ke=T.indexOf(Ae);if(ke===-1){for(let Ze=0;Ze<C.length;Ze++)if(Ze>=T.length){T.push(Ae),ke=Ze;break}else if(T[Ze]===null){T[Ze]=Ae,ke=Ze;break}if(ke===-1)break}let ve=C[ke];ve&&ve.connect(Ae)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Ae=Z.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),U.near=F.near=I.near=ye,U.far=F.far=I.far=Ae,(G!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,X=U.far),U.layers.mask=Z.layers.mask|6,I.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let ke=Z.parent,ve=U.cameras;q(U,ke);for(let Ze=0;Ze<ve.length;Ze++)q(ve[Ze],ke);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,U,ke)};function ee(Z,ye,Ae){Ae===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=to*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let be=null;function Se(Z,ye){if(h=ye.getViewerPose(c||o),p=ye,h!==null){let Ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ke=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,ke=!0);for(let Ve=0;Ve<Ae.length;Ve++){let vt=Ae[Ve],It=null;if(d!==null)It=d.getViewport(vt);else{let An=f.getViewSubImage(u,vt);It=An.viewport,Ve===0&&(e.setRenderTargetTextures(w,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(w))}let ht=B[Ve];ht===void 0&&(ht=new cn,ht.layers.enable(Ve),ht.viewport=new gt,B[Ve]=ht),ht.matrix.fromArray(vt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(vt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(It.x,It.y,It.width,It.height),Ve===0&&(U.matrix.copy(ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ke===!0&&U.cameras.push(ht)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ve=f.getDepthInformation(Ae[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Ae.length;Ve++){let vt=Ae[Ve].camera;if(vt){let It=m[vt];It||(It=new Sl,m[vt]=It);let ht=f.getCameraImage(vt);It.sourceTexture=ht}}}}for(let Ae=0;Ae<C.length;Ae++){let ke=T[Ae],ve=C[Ae];ke!==null&&ve!==void 0&&ve.update(ke,ye,c||o)}be&&be(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let ct=new Tx;ct.setAnimationLoop(Se),this.setAnimationLoop=function(Z){be=Z},this.dispose=function(){}}},uT=new He,Dx=new Ye;Dx.set(-1,0,0,0,1,0,0,0,1);function fT(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tp(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,E,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,w=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(uT.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dT(i,e,t,n){let s={},r={};function o(v,E){let w=E.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,E){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(v,C);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let E=i.createBuffer(),w=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],w=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=w.length;T<x;T++){let A=w[T];if(Array.isArray(A))for(let P=0,I=A.length;P<I;P++)h(A[P],T,P,C);else h(A,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,w,C){if(u(v,E,w,C)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let A=0;for(let P=0;P<x.length;P++){let I=x[P],F=y(I,!0);f(I,v.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,E,w){typeof v=="number"||typeof v=="boolean"?E[w]=v:v.isMatrix3?(E[w]=v.elements[0],E[w+1]=v.elements[1],E[w+2]=v.elements[2],E[w+3]=0,E[w+4]=v.elements[3],E[w+5]=v.elements[4],E[w+6]=v.elements[5],E[w+7]=0,E[w+8]=v.elements[6],E[w+9]=v.elements[7],E[w+10]=v.elements[8],E[w+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-w),w):v.toArray(E,w)}function u(v,E,w,C){let T=v.value,x=E+"_"+w;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let A=C[x],P=!1;for(let I=0;I<T.length;I++)d(T[I],A,I)===!0&&(P=!0);return P}return d(T,C,x)}function d(v,E,w){if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{let C=E[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let E=v.uniforms,w=0,C=16;for(let x=0,A=E.length;x<A;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,F=P.length;I<F;I++){let B=P[I],U=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(E[x])||Array.isArray(B.value),X=w;for(let W=0,Q=U.length;W<Q;W++){let q=U[W],ee=y(q,G),be=w%C,Se=be%ee.boundary,ct=be+Se;w+=Se,ct!==0&&C-ct<ee.storage&&(w+=C-ct),W===0&&(X=w),w+=ee.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((w-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let T=w%C;return T>0&&(w+=C-T),v.__size=w,v.__cache={},this}function y(v,E){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var pT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;function mT(){return bs===null&&(bs=new ca(pT,16,16,Tr,is),bs.name="DFG_LUT",bs.minFilter=hn,bs.magFilter=hn,bs.wrapS=Ci,bs.wrapT=Ci,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Ou=class{constructor(e={}){let{canvas:t=K0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([$h,Kh,Yh]),m=new Set([si,ns,va,po,Wh,Xh]),v=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],A=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,U=null,G=null,X=null;this._outputColorSpace=At;let J=0,W=0,Q=null,q=-1,ee=null,be=new gt,Se=new gt,ct=null,Z=new Re(0),ye=0,Ae=t.width,ke=t.height,ve=1,Ze=null,Qt=null,Ve=new gt(0,0,Ae,ke),vt=new gt(0,0,Ae,ke),It=!1,ht=new gr,An=new wh,zt=!1,Ti=!1,Lt=new He,qi=new D,wn=new gt,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ai=!1;function wi(){return Q===null?ve:1}let O=n;function Ei(S,N){return t.getContext(S,N)}let Pt,Nt,ue,an,We,$e,R,M,k,ne,j,le,fe,K,$,ce,Te,L,Y,ie,oe,me,ge;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),O===null){let N="webgl2";if(O=Ei(N,S),O===null)throw Ei(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ge("WebGLRenderer: "+S.message),S}function Xe(){Pt=new wb(O),Pt.init(),oe=new lT(O,Pt),Nt=new mb(O,Pt,e,oe),ue=new oT(O,Pt),Nt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),U=O.createFramebuffer(),G=O.createFramebuffer(),X=O.createFramebuffer(),an=new Cb(O),We=new qS,$e=new aT(O,Pt,ue,We,Nt,oe,an),R=new Ab(I),M=new Rv(O),me=new db(O,M),k=new Eb(O,M,an,me),ne=new Lb(O,k,M,me,an),L=new Ib(O,Nt,$e),$=new gb(We),j=new XS(I,R,Pt,Nt,me,$),le=new fT(I,We),fe=new KS,K=new eT(Pt),Te=new fb(I,R,ue,ne,p,l),ce=new rT(I,ne,Nt),ge=new dT(O,an,Nt,ue),Y=new pb(O,Pt,an),ie=new Rb(O,Pt,an),an.programs=j.programs,I.capabilities=Nt,I.extensions=Pt,I.properties=We,I.renderLists=fe,I.shadowMap=ce,I.state=ue,I.info=an}y!==si&&(P=new Nb(y,t.width,t.height,a,s,r));let se=new vp(I,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(Ae,ke,!1))},this.getSize=function(S){return S.set(Ae,ke)},this.setSize=function(S,N,V=!0){if(se.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=S,ke=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Ae*ve,ke*ve).floor()},this.setDrawingBufferSize=function(S,N,V){Ae=S,ke=N,ve=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===si){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(be)},this.getViewport=function(S){return S.copy(Ve)},this.setViewport=function(S,N,V,z){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,N,V,z),ue.viewport(be.copy(Ve).multiplyScalar(wi()).round())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,N,V,z){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,N,V,z),ue.scissor(Se.copy(vt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(S){ue.setScissorTest(It=S)},this.setOpaqueSort=function(S){Ze=S},this.setTransparentSort=function(S){Qt=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let z=0;if(S){let H=!1;if(Q!==null){let de=Q.texture.format;H=g.has(de)}if(H){let de=Q.texture.type,we=m.has(de),pe=Te.getClearColor(),Me=Te.getClearAlpha(),Oe=pe.r,qe=pe.g,ut=pe.b;we?(v[0]=Oe,v[1]=qe,v[2]=ut,v[3]=Me,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=Oe,E[1]=qe,E[2]=ut,E[3]=Me,O.clearBufferiv(O.COLOR,0,E))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Te.dispose(),fe.dispose(),K.dispose(),$e.dispose(),We.dispose(),R.dispose(),ne.dispose(),k.dispose(),me.dispose(),ge.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",dg),se.removeEventListener("sessionend",pg),Vr.stop()};function Qe(S){S.preventDefault(),fl("WebGLRenderer: Context Lost."),F=!0}function Pe(){fl("WebGLRenderer: Context Restored."),F=!1;let S=an.autoReset,N=ce.enabled,V=ce.autoUpdate,z=ce.needsUpdate,H=ce.type;Xe(),an.autoReset=S,ce.enabled=N,ce.autoUpdate=V,ce.needsUpdate=z,ce.type=H}function xe(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function tt(S){let N=S.target;N.removeEventListener("dispose",tt),en(N)}function en(S){Yi(S),We.remove(S)}function Yi(S){let N=We.get(S).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,z,H,de){N===null&&(N=ui);let we=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=yy(S,N,V,z,H);ue.setMaterial(z,we);let Me=V.index,Oe=1;if(z.wireframe===!0){if(Me=k.getWireframeAttribute(V),Me===void 0)return;Oe=2}let qe=V.drawRange,ut=V.attributes.position,Le=qe.start*Oe,rt=(qe.start+qe.count)*Oe;de!==null&&(Le=Math.max(Le,de.start*Oe),rt=Math.min(rt,(de.start+de.count)*Oe)),Me!==null?(Le=Math.max(Le,0),rt=Math.min(rt,Me.count)):ut!=null&&(Le=Math.max(Le,0),rt=Math.min(rt,ut.count));let Gt=rt-Le;if(Gt<0||Gt===1/0)return;me.setup(H,z,pe,V,Me);let Tt,St=Y;if(Me!==null&&(Tt=M.get(Me),St=ie,St.setIndex(Tt)),H.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*wi()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(H.isLine){let Ln=z.linewidth;Ln===void 0&&(Ln=1),ue.setLineWidth(Ln*wi()),H.isLineSegments?St.setMode(O.LINES):H.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else H.isPoints?St.setMode(O.POINTS):H.isSprite&&St.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))St.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ln=H._multiDrawStarts,Ee=H._multiDrawCounts,zn=H._multiDrawCount,_t=Me?M.get(Me).bytesPerElement:1,Wr=We.get(z).currentProgram.getUniforms();for(let Pn=0;Pn<zn;Pn++)Wr.setValue(O,"_gl_DrawID",Pn),St.render(Ln[Pn]/_t,Ee[Pn])}else if(H.isInstancedMesh)St.renderInstances(Le,Gt,H.count);else if(V.isInstancedBufferGeometry){let Ln=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Ln);St.renderInstances(Le,Gt,Ee)}else St.render(Le,Gt)};function fg(S,N,V,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),zt===!0&&$.setState(S,V,!1),S.transparent===!0&&S.side===Ft&&S.forceSinglePass===!1?(S.side=Yn,S.needsUpdate=!0,Ka(S,N,z),S.side=Ui,S.needsUpdate=!0,Ka(S,N,z),S.side=Ft):Ka(S,N,z)}this.compile=function(S,N,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,N,V),T=K.get(V),T.init(N),A.push(T),V.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),Ti=this.localClippingEnabled,zt=$.init(this.clippingPlanes,Ti),zt===!0&&$.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(T.state.shadowsArray,V,N);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){let pe=de[we];fg(pe,V,N,H),z.add(pe)}else fg(de,V,N,H),z.add(de)}),T=A.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,N,V=null){let z=this.compile(S,N,V);return new Promise(H=>{function de(){if(z.forEach(function(we){let Me=We.get(we).currentProgram;(Me===void 0||Me.isReady())&&z.delete(we)}),z.size===0){H(S);return}setTimeout(de,10)}Pt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Hf=null;function xy(S){Hf&&Hf(S)}function dg(){Vr.stop()}function pg(){Vr.start()}let Vr=new Tx;Vr.setAnimationLoop(xy),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(S){Hf=S,se.setAnimationLoop(S),S===null?Vr.stop():Vr.start()},se.addEventListener("sessionstart",dg),se.addEventListener("sessionend",pg),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(S,N);let V=se.enabled===!0&&se.isPresenting===!0,z=P!==null&&(Q===null||V)&&P.begin(I,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,Q),T=K.get(S,A.length),T.init(N),T.state.textureUnits=$e.getTextureUnits(),A.push(T),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?An.setFromArrayCamera(N):ht.setFromProjectionMatrix(Lt,Ii,N.reversedDepth),Ti=this.localClippingEnabled,zt=$.init(this.clippingPlanes,Ti),C=fe.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let we=I.xr.getDepthSensingMesh();we!==null&&Vf(we,N,-1/0,I.sortObjects)}Vf(S,N,0,I.sortObjects),C.finish(),B!==null&&B.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(Ze,Qt),Ai=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ai&&Te.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),zt===!0&&$.beginShadows();let H=T.state.shadowsArray;if(ce.render(H,S,N),zt===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let we=C.opaque,pe=C.transmissive;if(T.setupLights(),N.isArrayCamera){let Me=N.cameras;if(pe.length>0)for(let Oe=0,qe=Me.length;Oe<qe;Oe++){let ut=Me[Oe];gg(we,pe,S,ut)}Ai&&Te.render(S);for(let Oe=0,qe=Me.length;Oe<qe;Oe++){let ut=Me[Oe];mg(C,S,ut,ut.viewport)}}else pe.length>0&&gg(we,pe,S,N),Ai&&Te.render(S),mg(C,S,N)}Q!==null&&W===0&&($e.updateMultisampleRenderTarget(Q),$e.updateRenderTargetMipmap(Q)),z&&P.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),me.resetDefaultState(),q=-1,ee=null,A.pop(),A.length>0?(T=A[A.length-1],$e.setTextureUnits(T.state.textureUnits),zt===!0&&$.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,B!==null&&B.renderEnd()};function Vf(S,N,V,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let we=N.isArrayCamera?An:ht;if(!S.frustumCulled||S.intersectsFrustum(we)){z&&wn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Lt);let pe=ne.update(S),Me=S.material;Me.visible&&C.push(S,pe,Me,V,wn.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let we=N.isArrayCamera?An:ht;if(!S.frustumCulled||S.intersectsFrustum(we)){let pe=ne.update(S),Me=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),wn.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),wn.copy(pe.boundingSphere.center)),wn.applyMatrix4(S.matrixWorld).applyMatrix4(Lt)),Array.isArray(Me)){let Oe=pe.groups;for(let qe=0,ut=Oe.length;qe<ut;qe++){let Le=Oe[qe],rt=Me[Le.materialIndex];rt&&rt.visible&&C.push(S,pe,rt,V,wn.z,Le,N)}}else Me.visible&&C.push(S,pe,Me,V,wn.z,null,N)}}}let de=S.children;for(let we=0,pe=de.length;we<pe;we++)Vf(de[we],N,V,z)}function mg(S,N,V,z){let{opaque:H,transmissive:de,transparent:we}=S;T.setupLightsView(V),zt===!0&&$.setGlobalState(I.clippingPlanes,V),z&&ue.viewport(be.copy(z)),H.length>0&&Nc(H,N,V),de.length>0&&Nc(de,N,V),we.length>0&&Nc(we,N,V),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function gg(S,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Le=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new pi(1,1,{generateMipmaps:!0,type:Le?is:si,minFilter:ys,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let de=T.state.transmissionRenderTarget[z.id],we=z.viewport||be;de.setSize(we.z*I.transmissionResolutionScale,we.w*I.transmissionResolutionScale);let pe=I.getRenderTarget(),Me=I.getActiveCubeFace(),Oe=I.getActiveMipmapLevel();I.setRenderTarget(de),I.getClearColor(Z),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),Ai&&Te.render(V);let qe=I.toneMapping;I.toneMapping=_s;let ut=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),zt===!0&&$.setGlobalState(I.clippingPlanes,z),Nc(S,V,z),$e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let rt=0,Gt=N.length;rt<Gt;rt++){let Tt=N[rt],{object:St,geometry:Ln,material:Ee,group:zn}=Tt;if(Ee.side===Ft&&St.layers.test(z.layers)){let _t=Ee.side;Ee.side=Yn,Ee.needsUpdate=!0,xg(St,V,z,Ln,Ee,zn),Ee.side=_t,Ee.needsUpdate=!0,Le=!0}}Le===!0&&($e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de))}I.setRenderTarget(pe,Me,Oe),I.setClearColor(Z,ye),ut!==void 0&&(z.viewport=ut),I.toneMapping=qe}function Nc(S,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,de=S.length;H<de;H++){let we=S[H],{object:pe,geometry:Me,group:Oe}=we,qe=we.material;qe.allowOverride===!0&&z!==null&&(qe=z),pe.layers.test(V.layers)&&xg(pe,N,V,Me,qe,Oe)}}function xg(S,N,V,z,H,de){B!==null&&H.isNodeMaterial&&B.setObject(S,H),S.onBeforeRender(I,N,V,z,H,de),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,N,V,z,S,de),H.transparent===!0&&H.side===Ft&&H.forceSinglePass===!1?(H.side=Yn,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Ui,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Ft):I.renderBufferDirect(V,N,z,H,S,de),S.onAfterRender(I,N,V,z,H,de)}function _g(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function Ka(S,N,V){N.isScene!==!0&&(N=ui);let z=We.get(S),H=T.state.lights,de=T.state.shadowsArray,we=H.state.version,pe=j.getParameters(S,H.state,de,N,V,T.state.lightProbeGridArray),Me=j.getProgramCacheKey(pe),Oe=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",tt),Oe=new Map,z.programs=Oe,z.programVariants=new Map);let ut=Oe.get(Me);if(ut!==void 0){if(z.currentProgram===ut&&z.lightsStateVersion===we)return vg(S,pe),ut}else pe.uniforms=j.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,pe),S.onBeforeCompile(pe,I),ut=j.acquireProgram(pe,Me),Oe.set(Me,ut),z.uniforms=pe.uniforms;let Le=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=$.uniform),vg(S,pe),z.needsLights=My(S),z.lightsStateVersion=we,z.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=_g(T.state.lightProbeGridArray),z.currentProgram=ut,z.uniformsList=null,ut}function _y(S,N,V,z,H){let de=We.get(S),we=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(we);return pe===void 0?(pe=Ka(S,N,V),de.programVariants.set(we,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function yg(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ba.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function vg(S,N){let V=We.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function yy(S,N,V,z,H){N.isScene!==!0&&(N=ui),$e.resetTextureUnits();let de=N.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,pe=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Oe=R.get(z.envMap||we,Me),qe=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ut=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,Gt=!!V.morphAttributes.color,Tt=_s;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let St=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ln=St!==void 0?St.length:0,Ee=We.get(z),zn=T.state.lights;if(zt===!0&&(Ti===!0||S!==ee)){let Rt=S===ee&&z.id===q;$.setState(z,S,Rt)}let _t=!1,Wr=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==zn.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==Oe||z.fog===!0&&Ee.fog!==de||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==$.numPlanes||Ee.numIntersection!==$.numIntersection)||Ee.vertexAlphas!==qe||Ee.vertexTangents!==ut||Ee.morphTargets!==Le||Ee.morphNormals!==rt||Ee.morphColors!==Gt||Ee.morphTargetsCount!==Ln||Ee.numLightProbeGrids!==_g(T.state.lightProbeGridArray)?_t=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==Tt)&&(Wr=!0):(_t=!0,Ee.__version=z.version);let Pn=Ee.currentProgram;(_t===!0||Wr===!0)&&(Pn=Wr===!0?_y(z,N,H,pe,Tt):Ka(z,N,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Pn,Ee));let Dc=!1,lr=!1,Xr=!1,mt=Pn.getUniforms(),xn=Ee.uniforms;if(ue.useProgram(Pn.program)&&(Dc=!0,lr=!0,Xr=!0),z.id!==q&&(q=z.id,lr=!0),Dc||ee!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",S.projectionMatrix),mt.setValue(O,"viewMatrix",S.matrixWorldInverse);let ln=mt.map.cameraPosition;ln!==void 0&&ln.setValue(O,qi.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,lr=!0,Xr=!0)}if(Ee.needsLights&&(zn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",zn.state.sunShadowMap,$e),zn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",zn.state.directionalShadowMap,$e),zn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",zn.state.spotShadowMap,$e),zn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",zn.state.pointShadowMap,$e)),H.isSkinnedMesh){mt.setOptional(O,H,"bindMatrix"),mt.setOptional(O,H,"bindMatrixInverse");let Rt=H.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),mt.setValue(O,"boneTexture",Rt.boneTexture,$e))}H.isBatchedMesh&&(mt.setOptional(O,H,"batchingTexture"),mt.setValue(O,"batchingTexture",H._matricesTexture,$e),mt.setOptional(O,H,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",H._indirectTexture,$e),mt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",H._colorsTexture,$e));let Ki=V.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&L.update(H,V,Pn),(lr||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,mt.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(xn.envMapIntensity.value=N.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=mT()),lr){if(mt.setValue(O,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights&&vy(xn,Xr),de&&z.fog===!0&&le.refreshFogUniforms(xn,de),le.refreshMaterialUniforms(xn,z,ve,ke,T.state.transmissionRenderTarget[S.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Rt=w,ln=0;for(let us of T.state.lightProbeGridArray)us.texture!==null&&(Rt.textures[ln]=us.texture,Rt.min[ln]=us.boundingBox.min,Rt.max[ln]=us.boundingBox.max,Rt.resolution[ln]=us.resolution,Rt.intensity[ln]=us.intensity,ln++);for(let us in Rt)Rt[us].length=ln;xn.probesSH.value=Rt.textures,xn.probesMin.value=Rt.min,xn.probesMax.value=Rt.max,xn.probesResolution.value=Rt.resolution,xn.probesIntensity.value=Rt.intensity}ba.upload(O,yg(Ee),xn,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ba.upload(O,yg(Ee),xn,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(O,"center",H.center),mt.setValue(O,"modelViewMatrix",H.modelViewMatrix),mt.setValue(O,"normalMatrix",H.normalMatrix),mt.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Rt=z.uniformsGroups;for(let ln=0,us=Rt.length;ln<us;ln++){let bg=Rt[ln];ge.update(bg,Pn),ge.bind(bg,Pn)}}return Pn}function vy(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function My(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,V){let z=We.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(S.texture).__webglTexture=N,We.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=We.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){Q=S,J=N,W=V;let z=null,H=!1,de=!1;if(S){let pe=We.get(S);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),be.copy(S.viewport),Se.copy(S.scissor),ct=S.scissorTest,ue.viewport(be),ue.scissor(Se),ue.setScissorTest(ct),q=-1;return}else if(pe.__webglFramebuffer===void 0)$e.setupRenderTarget(S);else if(pe.__hasExternalTextures)$e.rebindTextures(S,We.get(S.texture).__webglTexture,We.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(pe.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Oe=We.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?z=Oe[N][V]:z=Oe[N],H=!0):S.samples>0&&$e.useMultisampledRTT(S)===!1?z=We.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[V]:z=Oe,be.copy(S.viewport),Se.copy(S.scissor),ct=S.scissorTest}else be.copy(Ve).multiplyScalar(ve).round(),Se.copy(vt).multiplyScalar(ve).round(),ct=It;if(V!==0&&(z=U),ue.bindFramebuffer(O.FRAMEBUFFER,z)&&ue.drawBuffers(S,z),ue.viewport(be),ue.scissor(Se),ue.setScissorTest(ct),H){let pe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,V)}else if(de){let pe=N;for(let Me=0;Me<S.textures.length;Me++){let Oe=We.get(S.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,Oe.__webglTexture,V,pe)}}else if(S!==null&&V!==0){let pe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,V)}q=-1};function Mg(S){let N=We.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Nt.textureFormatReadable(S.format),N.__typeReadable=Nt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,z,H,de,we,pe=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me){let Oe=ue.getBoundFramebuffer(O.READ_FRAMEBUFFER);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Me);try{let qe=S.textures[pe],ut=qe.format,Le=qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let rt=Mg(qe);if(rt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H&&O.readPixels(N,V,z,H,oe.convert(ut),oe.convert(Le),de)}finally{ue.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,z,H,de,we,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H){let Oe=ue.getBoundFramebuffer(O.READ_FRAMEBUFFER);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Me);let qe=S.textures[pe],ut=qe.format,Le=qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let rt=Mg(qe);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Gt),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(N,V,z,H,oe.convert(ut),oe.convert(Le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Z0(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Gt),O.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),de=Math.floor(S.image.height*z),we=N!==null?N.x:0,pe=N!==null?N.y:0;$e.setTexture2D(S,0),ue.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,we,pe,H,de),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,z=null,H=0,de=0){let we,pe,Me,Oe,qe,ut,Le,rt,Gt,Tt=S.isCompressedTexture?S.mipmaps[de]:S.image;if(V!==null)we=V.max.x-V.min.x,pe=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,qe=V.min.y,ut=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-H);we=Math.floor(S.width*mt),pe=Math.floor(S.height*mt),S.isDataArrayTexture?Me=Tt.depth:S.isData3DTexture?Me=Math.floor(Tt.depth*mt):Me=1,Oe=0,qe=0,ut=0}z!==null?(Le=z.x,rt=z.y,Gt=z.z):(Le=0,rt=0,Gt=0);let St=oe.convert(N.format),Ln=oe.convert(N.type),Ee;N.isData3DTexture?($e.setTexture3D(N,0),Ee=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),Ee=O.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),Ee=O.TEXTURE_2D),ue.activeTexture(O.TEXTURE0),ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let zn=ue.getParameter(O.UNPACK_ROW_LENGTH),_t=ue.getParameter(O.UNPACK_IMAGE_HEIGHT),Wr=ue.getParameter(O.UNPACK_SKIP_PIXELS),Pn=ue.getParameter(O.UNPACK_SKIP_ROWS),Dc=ue.getParameter(O.UNPACK_SKIP_IMAGES);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),ue.pixelStorei(O.UNPACK_SKIP_ROWS,qe),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,ut);let lr=S.isDataArrayTexture||S.isData3DTexture,Xr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let mt=We.get(S),xn=We.get(N),Ki=We.get(mt.__renderTarget),Rt=We.get(xn.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Ki.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let ln=0;ln<Me;ln++)lr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(S).__webglTexture,H,ut+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(N).__webglTexture,de,Gt+ln)),O.blitFramebuffer(Oe,qe,Oe+we,qe+pe,Le,rt,Le+we,rt+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||We.has(S)){let mt=We.get(S),xn=We.get(N);ue.bindFramebuffer(O.READ_FRAMEBUFFER,G),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Ki=0;Ki<Me;Ki++)lr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,H,ut+Ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,H),Xr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,de,Gt+Ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,de),H!==0?O.blitFramebuffer(Oe,qe,Oe+we,qe+pe,Le,rt,Le+we,rt+pe,O.COLOR_BUFFER_BIT,O.NEAREST):Xr?O.copyTexSubImage3D(Ee,de,Le,rt,Gt+Ki,Oe,qe,we,pe):O.copyTexSubImage2D(Ee,de,Le,rt,Oe,qe,we,pe);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xr?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Ee,de,Le,rt,Gt,we,pe,Me,St,Ln,Tt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,de,Le,rt,Gt,Tt.width,Tt.height,Me,St,Tt.data):O.texSubImage3D(Ee,de,Le,rt,Gt,we,pe,Me,St,Ln,Tt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,de,Le,rt,we,pe,St,Ln,Tt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,de,Le,rt,Tt.width,Tt.height,St,Tt.data):O.texSubImage2D(O.TEXTURE_2D,de,Le,rt,we,pe,St,Ln,Tt);ue.pixelStorei(O.UNPACK_ROW_LENGTH,zn),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Wr),ue.pixelStorei(O.UNPACK_SKIP_ROWS,Pn),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,Dc),de===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(S){We.get(S).__webglFramebuffer===void 0&&$e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$e.setTextureCube(S,0):S.isData3DTexture?$e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$e.setTexture2DArray(S,0):$e.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){J=0,W=0,Q=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var gT=new Float64Array(1),lR=new Int32Array(gT.buffer);function Mp(i,e){if(e===qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ma||e===Vl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ma)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ku(i){let e=new Map,t=new Map,n=i.clone();return Ox(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ox(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ox(i.children[n],e.children[n],t)}var Ea=class extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new zu(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zu(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$s.extractUrlBase(e);o=$s.resolveURL(c,this.path)}else o=$s.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ma(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gx){try{o[st.KHR_BINARY_GLTF]=new Vp(e)}catch(f){s&&s(f);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:o[f]=new wp;break;case st.KHR_DRACO_MESH_COMPRESSION:o[f]=new Wp(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[f]=new Xp;break;case st.KHR_MESH_QUANTIZATION:o[f]=new qp;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function xT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ap=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Hn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vr(h),c.distance=f;break;case"spot":c=new lo(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ts(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},wp=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},Cp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ip=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Lp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,At)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Np=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Dp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],Hn),Promise.all(s)}},Up=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Op=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],Hn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,At)),Promise.all(s)}},Fp=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Bp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},kp=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Gp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},zu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Hp=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Fi.TRIANGLES&&c.mode!==Fi.TRIANGLE_STRIP&&c.mode!==Fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let y=new He,g=new D,m=new nn,v=new D(1,1,1),E=new Di(p.geometry,p.material,u);for(let C=0;C<u;C++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,C),l.SCALE&&v.fromBufferAttribute(l.SCALE,C),E.setMatrixAt(C,y.compose(g,m,v));let w=null;for(let C in l)if(C==="_COLOR_0"){let T=l[C];E.instanceColor=new Ni(T.array,T.itemSize,T.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(w===null){let x=E.geometry;w=new _n,w.name=x.name;for(let A in x.attributes)w.setAttribute(A,x.attributes[A]);for(let A in x.morphAttributes)w.morphAttributes[A]=x.morphAttributes[A];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let A of x.groups)w.addGroup(A.start,A.count,A.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),E.geometry=w}let T=l[C];w.setAttribute(C,new Ni(T.array,T.itemSize,T.normalized))}Ot.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Gx="glTF",Kl=12,Fx={JSON:1313821514,BIN:5130562},Vp=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Kl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Kl,r=new DataView(e,Kl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Fx.JSON){let c=new Uint8Array(e,Kl+o,a);this.content=n.decode(c)}else if(l===Fx.BIN){let c=Kl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Kp[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Kp[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=wa[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}f(d)},a,c,Hn,u)})})}},Xp=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qp=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Gu=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,y=p-c,g=-2*d+3*u,m=d-u,v=1-g,E=m-u+f;for(let w=0;w!==a;w++){let C=o[y+w+a],T=o[y+w+l]*h,x=o[p+w+a],A=o[p+w]*h;r[w]=v*C+E*T+g*x+m*A}return r}},_T=new nn,Yp=class extends Gu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _T.fromArray(r).normalize().toArray(r),r}},Fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bx={9728:wt,9729:hn,9984:ya,9985:Hh,9986:Ol,9987:ys},kx={33071:Ci,33648:jo,10497:pr},bp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yT={CUBICSPLINE:void 0,LINEAR:eo,STEP:Qr},Sp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vT(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),i.DefaultMaterial}function go(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MT(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function bT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ST(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tp(t.attributes):e=i.indices+":"+Tp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tp(i.targets[n]);return e}function Tp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $p(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var AT=new He,Zp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new yr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ll(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return go(r,a,s),Ts(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bp[s.type],a=wa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new En(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=bp[s.type],c=wa[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==f){let m=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=t.cache.get(v);E||(y=new c(a,m*d,s.count*d/h),E=new no(y,d/h),t.cache.add(v,E)),g=new mr(E,l,u%d/h,p)}else a===null?y=new c(s.count*l):y=new c(a,u,s.count*l),g=new En(y,l,p);if(s.sparse!==void 0){let m=bp.SCALAR,v=wa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,C=new v(o[1],E,s.sparse.count*m),T=new c(o[2],w,s.sparse.count*l);a!==null&&(g=new En(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,A=C.length;x<A;x++){let P=C[x];if(g.setX(P,T[x*l]),l>=2&&g.setY(P,T[x*l+1]),l>=3&&g.setZ(P,T[x*l+2]),l>=4&&g.setW(P,T[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Bx[u.magFilter]||hn,h.minFilter=Bx[u.minFilter]||ys,h.wrapS=kx[u.wrapS]||pr,h.wrapT=kx[u.wrapT]||pr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==hn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(g){let m=new un(g);m.needsUpdate=!0,d(m)}),t.load($s.resolveURL(u,r.path),y,void 0,p)})})}let f=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Ts(u,o),u.userData.mimeType=o.mimeType||TT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ua,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ha,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let f=s[st.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Hn),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,At)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Sp.OPAQUE;if(h===Sp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Yt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){let f=r.emissiveFactor;a.emissive=new Re().setRGB(f[0],f[1],f[2],Hn)}return r.emissiveTexture!==void 0&&o!==Yt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Ts(f,r),t.associations.set(f,{materials:e}),r.extensions&&go(s,f,r),f})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return zx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=ST(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=zx(new _n,c,t),c.mode===Fi.TRIANGLE_STRIP?u=u.then(d=>Mp(d,Vl)):c.mode===Fi.TRIANGLE_FAN&&(u=u.then(d=>Mp(d,Ma))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?vT(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],g=o[d],m,v=c[d];if(g.mode===Fi.TRIANGLES||g.mode===Fi.TRIANGLE_STRIP||g.mode===Fi.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&w?new gl(y,v):new pt(y,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Fi.LINES)m=new _l(y,v);else if(g.mode===Fi.LINE_STRIP)m=new so(y,v);else if(g.mode===Fi.LINE_LOOP)m=new yl(y,v);else if(g.mode===Fi.POINTS)m=new vl(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&bT(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ts(m,r),g.extensions&&go(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&go(s,f[0],r),f[0];let u=new Ht;r.extensions&&go(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Lu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new co(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new He;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],y=d.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],y=f[3],g=f[4],m=[];for(let E=0,w=u.length;E<w;E++){let C=u[E],T=d[E],x=p[E],A=y[E],P=g[E];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,T,x,A,P);if(I)for(let F=0;F<I.length;F++)m.push(I[F])}let v=new oo(r,void 0,m);return Ts(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,AT)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new la:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Ts(h,r),r.extensions&&go(n,h,r),r.matrix!==void 0){let f=new He;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),Ts(r,n),n.extensions&&go(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(ku(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Vn||u instanceof un)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ar[r.path]===Ar.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ar[r.path]){case Ar.weights:h=qs;break;case Ar.rotation:h=Ys;break;case Ar.translation:case Ar.scale:h=_r;break;default:n.itemSize===1?h=qs:h=_r;break}let f=s.interpolation!==void 0?yT[s.interpolation]:eo,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new h(l[d]+"."+Ar[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$p(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ys?Yp:Gu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wT(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=$p(wa[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let y=$p(wa[u.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ni;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function zx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==Hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ts(i,e),wT(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MT(i,e.targets,t):i})}var hm={};Wf(hm,{ALL:()=>Cr,BUS_IN:()=>ki,BUS_RUN:()=>om,DIFF:()=>Ql,FOLK:()=>at,FULL:()=>Ra,INTRO:()=>IT,KOL:()=>ET,LOOT:()=>Kx,NIGHT:()=>$x,S:()=>_,SCALE:()=>RT,STOPS:()=>Rr,STREET:()=>CT,ammo:()=>Bi,busZ:()=>qu,depthZ:()=>Er,flytt:()=>La,liv:()=>Ia,mPerTick:()=>em,onEvent:()=>im,refill:()=>Wu,reset:()=>xo,restore:()=>nm,setCrew:()=>Vu,setSolid:()=>sm,setSpare:()=>tm,special:()=>Xu,tick:()=>cm,zDepth:()=>qx});var ET=5,RT=20,CT=.35,Ra=18,IT=2100;var As=.8181818181818181,Qp=Math.log(1+.034*.55*.35),em=20*Qp,Er=i=>20*Math.log(Math.max(.06,i+As)/(1+As)),qx=i=>(1+As)*Math.exp(i/20)-As,LT=(i,e,t)=>(i+As)*Math.pow(1+.034*(t||1)*.55,e)-As,Zl=.86,wr=1.1,PT=.4,Hx=650,jl=1.16,NT=.2,DT=.93,UT=1.04,Yx={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Rr=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],Kx={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:25,flare:17,rifle:15,kaffe:18,spray:15,kniv:10},"THE BRIDGE":{hagle:25,flare:20,rifle:12,kaffe:8,spray:20,kniv:15},SUBURBIA:{hagle:25,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8},"THE DEPOT":{hagle:25,flare:25,rifle:10,spray:15,kniv:15,stopp:10},"NIGHT BUS":{hagle:28,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6}},$x={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},Zx=["city","tunnel","bridge","suburb","depot"],Cr=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter"],at=["oldman","raincoat","nurse"],Vu=i=>at.splice(0,3,...i),Jx=()=>null,tm=i=>{Jx=i},Ca=i=>_.folk[i]==="ok";function Wu(i){let e=at.findIndex(n=>i[n]==="lost");if(e<0)return null;let t=Jx()||at[e];return delete i[at[e]],at[e]=t,i[t]="ok",t}var Ql=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],_=null,nm=i=>{_=i},Ne=()=>{},jx=0,im=i=>{Ne=i},Qx=()=>!1,sm=i=>{Qx=i},Qs=(i,e,t)=>{for(let n=e;;n+=.4){if(Qx(i,Math.min(n,t)))return!0;if(n>=t)return!1}},Hu=(i,e,t,n)=>_.lanes.filter(s=>s!==i&&!Qs(s,e,t)&&!(n&&n(s))).sort((s,r)=>Math.abs(s-i)-Math.abs(r-i)||Math.abs(s-2)-Math.abs(r-2))[0];function OT(){if(!(_.over||_.done)){if(Qs(_.kol,-1.1,.55)){let i=Hu(_.kol,-1.1,.55);i!==void 0&&(_.kol=i,Ne("bump"),am())}for(let i of _.z){let e=Er(i.d);if(i.d\u00F8d||e>1.2||!Qs(i.kol,e-.3,e+2.2))continue;let t=Hu(i.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-i.kol)<=2&&(i.home??=i.kol,i.kol=t)}for(let i of _.z){if(i.d\u00F8d||i.home===void 0)continue;if(i.home===i.kol){i.home=void 0;continue}let e=Er(i.d),t=i.kol+Math.sign(i.home-i.kol);e>-5||!_.lanes.includes(t)||Qs(t,e-1.6,e+4.6)||_.z.some(n=>n!==i&&!n.d\u00F8d&&n.kol===t&&Math.abs(n.d-i.d)<.1)||(i.kol=t)}for(let i of _.drop){let e=Er(i.d);if(e<-4&&Qs(i.kol,e-.7,e+.7)){let t=Hu(i.kol,e-.7,e+.7);t!==void 0&&(i.kol=t)}}}}var Kt=Math.random,er=i=>i[Math.floor(Kt()*i.length)];function xo(i,e,t=0,n=0){let s=Ql[n],r=i==="night"?$x:Rr[i],o={...r,len:r.len*s.sp**.8,iv:r.iv.map(a=>a/s.sp)};return _={lv:i,L:o,diff:n,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:o.theme||Zx[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,berserk:0,intro:4,pressure:0,interval:o.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(at.map(a=>[a,"ok"])),copT:7e3,copShot:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+Kt()*2e4},_.lanes=o.lanes,Ca("butcher")&&(_.pass=!0),_}var Ia=()=>at.filter(i=>_.folk[i]!=="lost").length,e_=(i,e,t)=>{let n={id:++jx,type:i,kol:t,d:(1+As)*Math.exp(-e*Qp)-As};_.drop.push(n),Ne("drop",n)};function Vx(){let i=_.L.mix,e=Math.min(1,_.elapsed/6e4)*.25,t=Kt();for(let n in i){let s=i[n]*(1+e);if(t<s)return n;t-=s}return"walker"}function Jl(i,e,t,n){let s=Er(t);home=e,i!=="tyre"&&Qs(e,s-.5,s+2.6)&&(e=Hu(e,s-.5,s+2.6)??e);let[r,o,a]=Yx[i],l={id:++jx,type:i,kol:e,d:t,hp:a,maks:a,fart:(r+Kt()*o)*(_.L.night?1+Math.min(.7,_.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...n};return i==="guard"&&(l.shield=!0),i==="inspector"&&(l.swap=.4+Kt()*.18),_.z.push(l),Ne("spawn",l),l}function FT(){let i=new Set(_.z.filter(c=>c.d<.4).map(c=>c.kol)),e=_.lanes.filter(c=>!i.has(c));if(e.length<2)return;let t=er(e);Kt()<.38+_.pressure*.25&&e.includes(_.kol)&&(t=_.kol);let n=e.filter(c=>c!==t),s=n.filter(c=>Math.abs(c-t)>1),r=n.filter(c=>Math.abs(c-t)===1),o=Vx();if(o==="couple"){if(r.length){let c=-.08-Kt()*.06,h=Jl("groom",t,c),f=Jl("bride",er(r),c);f.fart=h.fart,h.mate=f.id,f.mate=h.id;return}o="walker"}s.length&&Kt()<.65&&(n=s);let a=Vx();(a==="couple"||a===o&&o!=="walker")&&(a="walker");let l=(c,h,f)=>{let u=_.L.side||{suburb:.42,bridge:.24}[_.theme]||0;Kt()<u&&c!=="courier"?Jl(c,h,.1+Kt()*.16,{side:h<2?-1:h>2?1:Kt()<.5?-1:1,d0:0}):Jl(c,h,f)};l(o,t,-.04-Kt()*.06),_.phase!=="boss"&&l(a,er(n),-.15-Kt()*.1)}function rm(i){let e=_.charge;Ca("punk")&&(i*=1.5),_.charge=Math.min(18,_.charge+i),e<18&&_.charge>=18&&Ne("charged")}function ss(i,e){if(i.d\u00F8d)return;i.d\u00F8d=!0,_.killTimes=_.killTimes.filter(s=>_.elapsed-s<=5e3);let t=_.boss&&_.boss.hp<=0;t||_.killTimes.push(_.elapsed);let n=!t&&_.killTimes.length>=4;if(n&&(_.goreUntil<=_.elapsed&&Ne("gorefeast"),_.goreUntil=_.elapsed+3e3),_.score+=e==="shotgun"?5:e==="rifle"?3:Yx[i.type][3],e!=="bus"&&i.type!=="tyre"&&rm(e==="perfect"?2:1),i.type==="tyre"&&_.boss&&(e==="bat"||e==="perfect")&&(_.back={t:420,n:e==="perfect"?3:2}),Ne("kill",i,e,n),i.type!=="tyre"){if(_.kills++,_.combo++,_.bestCombo=Math.max(_.bestCombo,_.combo),_.combo>=100&&_.combo%50===0){_.berserk=_.combo===100?8e3:1e4;for(let s of _.z)!s.d\u00F8d&&s!==i&&s.type!=="tyre"&&js(s,.34,11)}([5,10,20,30,50,75].includes(_.combo)||_.combo>=100&&_.combo%50===0)&&Ne("combo",_.combo),_.quick=_.quick.filter(s=>_.elapsed-s<420),_.quick.push(_.elapsed),e!=="bus"&&_.quick.length===4&&Ne("multi",4),e!=="bus"&&_.quick.length===5&&Ne("multi",5),e==="bus"&&_.bus&&++_.bus.n===6&&Ne("multi",6),e==="perfect"?(_.perfRow++,[3,5,8,12].includes(_.perfRow)&&Ne("perfects",_.perfRow)):e==="bat"&&(_.perfRow=0)}if(i.mate){let s=_.z.find(r=>r.id===i.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,Ne("mad",s))}if(i.type==="gasser"&&e!=="knife"){Ne("boom",i);for(let s of _.z)!s.d\u00F8d&&Math.abs(s.kol-i.kol)<=1&&Math.abs(s.d-i.d)<.3&&ss(s,"blast");_.boss&&Math.abs(_.boss.kol-i.kol)<=1&&Math.abs(_.boss.d-i.d)<.3&&tr(4,"blast")}}var js=(i,e=NT,t=7)=>{i.d=Math.max(-.06,i.d-e),i.sl\u00E5tt=t,Ne("push",i)},Wx=i=>at.indexOf(i)+1,t_=i=>at.filter(e=>_.folk[e]==="ok").sort((e,t)=>Math.abs(Wx(e)-i.kol)-Math.abs(Wx(t)-i.kol))[0],BT=2600,n_=i=>_.knifeT>0&&t_(i)===_.knifeF;function i_(i){if(_.over||_.done)return;let e=t_(i);if(e&&n_(i))return Ne("slip",i);let t=e==="bouncer"&&Kt()<.2;if((_.pass||t)&&e){t||(_.pass=!1),_.knifeT=BT,_.knifeF=e,_.hitStop=110,Ne("stab",i,e,t),i.type==="boss"?tr(4,"knife"):ss(i,"knife");return}if(_.combo=0,_.killTimes=[],_.goreUntil=0,!e)return Ne("slip",i);_.folk[e]="lost",_.hitStop=90,Ia()||(_.over=!0),Ne("lost",i,e)}var Bi=()=>Ca("hunter")?{rifle:20,hagle:3,flare:3,max:6}:{rifle:14,hagle:2,flare:2,max:4},kT=[104,128,146];function zT(){let i=Object.entries(Kx[_.L.name]).filter(([n])=>n!==_.lastLoot&&!(n==="rifle"&&_.rifled===_.leg+1)&&!(n==="kniv"&&_.pass)&&!(n==="stopp"&&_.charge>=18)),e=Kt()*i.reduce((n,[,s])=>n+s,0),t=i[0][0];for(let[n,s]of i)if(t=n,(e-=s)<0)break;return _.lastLoot=t,t==="rifle"&&(_.rifled=_.leg+1),t}function GT(i){let e=i.type;if(e==="rifle")_.rifleAmmo=Bi().rifle,_.rifleCd=0;else if(e==="hagle")_.shells=Math.min(Bi().max,_.shells+Bi().hagle);else if(e==="flare")_.flares=Bi().flare;else if(e==="liv"){let t=at.find(n=>_.folk[n]==="lost");t&&(_.folk[t]="ok",Ne("back",t))}else if(e==="kaffe")_.slow=6500;else if(e==="spray"){for(let t of _.z)t.type==="tyre"?ss(t,"spray"):js(t,.34,11);_.boss&&_.boss.state==="charge"&&s_(),KT()}else e==="kniv"?_.pass=!0:e==="stopp"&&rm(18);_.score+=2,Ne("pickup",i)}function Xu(){return!_||_.charge<18||_.over||_.paused||_.done?!1:_.bus||_.intro>0?(_.want=!0,!0):(_.want=!1,_.charge=0,_.bus={t:0,boss:!1,n:0},Ne("bus"),!0)}var ki=480,om=950,qu=i=>1.5-34*Math.min(1,Math.max(0,(i-ki)/om));function HT(i){let e=_.bus;if(e){if(e.t+=i,e.t>ki){let t=qx(qu(e.t));for(let n of _.z)!n.d\u00F8d&&n.d>=t&&n.d<jl&&ss(n,"bus");_.boss&&!e.boss&&_.boss.d>=t&&(e.boss=!0,tr(9,"bus"))}e.t>ki+om+250&&(_.bus=null)}}function s_(){_.boss.state="stun",_.boss.t=0}function tr(i,e){let t=_.boss;if(!(!t||t.hp<=0)&&(t.hp-=i,rm(1),Ne("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&s_(),t.hp<=0)){t.hp=0;for(let n of _.z)ss(n,"bus");_.boss=null,_.score+=100,_.phase="dawn",_.holdT=0,_.lanes=_.lanes.filter(n=>n>1),_.kol<2&&(_.kol=2),Ne("bossdead",t)}}function VT(i){let e=_.boss;if(!e)return;e.t+=i;let t=e.hp<e.max/2,n=(r,o)=>{e.d+=(r-e.d)*(1-Math.exp(-i/o))},s=r=>{e.state=r,e.t=0,Ne("boss",e,r)};if(e.state==="enter")n(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")n(.32,500),e.pick||(e.pick=!0,e.kol=Kt()<.5?_.kol:er(_.lanes),Ne("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,Jl("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=Kt()<.35?_.kol:er(_.lanes),Ne("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=i*(t?8e-4:66e-5),e.d>=Zl&&e.d<=wr&&e.kol===_.kol&&_.hugg<=0){let r=_.elapsed-_.movedAt<=380&&_.usedMove!==_.moveSerial;r&&(_.usedMove=_.moveSerial,_.perfects++),_.hugg=7,_.hitStop=r?120:80,Ne("swing",e,r),tr(r?6:4,r?"perfect":"bat")}else e.d>=jl&&(i_({id:-1,type:"boss",kol:e.kol,d:e.d}),_.boss&&s("retreat"));else e.state==="stun"?(n(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(n(.32,420),e.t>1500&&s("aim"))}function WT(){if(_.tick++,_.meter++,_.pressure=_.elapsed/(_.elapsed+(_.L.night?15e4:6e4)),_.interval=_.L.iv[0]-(_.L.iv[0]-_.L.iv[1])*_.pressure*(_.L.night?1:1.4),_.meter%6===0&&_.phase!=="dawn"&&_.score++,!(_.intro>0||_.phase==="dawn")){if(_.tick>=_.nesteDrop&&_.phase==="walk"&&_.L.len-_.road>16){let i=Ia()<3&&_.folk.nurse==="ok"&&!_.healed&&Kt()<.5?(_.healed=_.lv!=="night","liv"):zT(),e=new Set([..._.z.filter(n=>n.d<.1),..._.drop.filter(n=>n.d<.15)].map(n=>n.kol)),t=_.lanes.filter(n=>!e.has(n));t.length&&e_(i,123,er(t)),_.nesteDrop=_.tick+kT[_.diff]+Math.floor(Kt()*48)}if(_.tick>=_.nesteZ){FT();let[i,e]=_.L.next,t=Math.floor(_.pressure*(_.L.night?7:5)),n=_.phase==="boss"?2.1:_.phase==="hold"?.82:1;_.nesteZ=_.tick+Math.max(9,Math.round((i-t+Math.floor(Kt()*(e-i)))*n*_.gap))}}}function XT(i){if(_.phase!=="walk")return _.walk=0,0;let e=_.L.len-_.road;_.walk=_.L.night?1:Math.min(1,.12+e/2.2);let t=em*i*_.walk;if(_.road+=t,e<=.02||_.road>=_.L.len)if(_.L.night){_.road=0,_.leg++,_.theme=Zx[_.leg%5];let n=Wu(_.folk);Ca("butcher")&&(_.pass=!0),_.score+=25,_.z=[],_.drop=[],_.nesteZ=_.tick+8,Ne("leg",_.theme,n)}else _.L.boss?(_.phase="boss",_.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},Ne("boss",_.boss,"enter")):(_.phase="hold",_.holdT=0,Ne("hold"));return t}function qT(i){if(_.phase!=="hold"&&_.phase!=="dawn")return;_.holdT+=i;let[e,t]=_.phase==="dawn"?[4500,1100]:[3800,3800],n=at.filter(Ca),s=at.filter(r=>_.folk[r]==="aboard").length;if(n.length&&_.holdT>=e+t*s){let r=n.shift();_.folk[r]="aboard",Ne("board",r)}n.length!==_.waiting&&(_.waiting=n.length,_.lastT=_.holdT),!n.length&&_.holdT>=_.lastT+1500&&(_.done=!0,_.score+=20+15*Ia(),Ne("cleared"))}function am(){_.drop=_.drop.filter(i=>i.d>=DT&&i.d<=UT&&i.kol===_.kol?(GT(i),!1):i.d<jl&&!(i.life<=0)?!0:(Ne("dropgone",i),!1))}var $l=(i,e)=>_.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===_.kol&&t.d>=i&&t.d<=e).sort((t,n)=>n.d-t.d)[0],Jp=i=>_.boss&&_.boss.kol===_.kol&&_.boss.d>=i&&_.boss.d<=wr&&!["enter","roar","retreat"].includes(_.boss.state)?_.boss:null,r_=.36,YT=240,o_=.115,jp=[420,560];function KT(){let i=t=>_.z.filter(n=>!n.d\u00F8d&&Math.abs(n.kol-t.kol)<=1&&Math.abs(n.d-t.d)<o_).length,e=_.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,n)=>i(n)-i(t)||n.d-t.d)[0];_.can={can:!0,t:0,z:e||null,kol:_.kol,d:.3},Ne("can",_.can,jp)}function Xx(i){let e=i.z?i.z.kol:i.kol,t=i.z?i.z.d:_.boss?_.boss.d:i.d;_.hitStop=i.can?45:70,Ne(i.can?"canboom":"flareboom",{kol:e,d:t});let n=i.can?o_:r_;for(let s of[..._.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<n&&ss(s,"blast");_.boss&&Math.abs(_.boss.kol-e)<=1&&Math.abs(_.boss.d-t)<n&&tr(i.can?2:5,"blast"),_.z=_.z.filter(s=>!s.d\u00F8d)}function lm(){if(_.paused||_.over||_.intro>0||_.hitStop>0||_.done)return;if(_.flares>0&&!_.shot&&_.flareCd<=0){let t=$l(.3,wr),n=t?_.z.filter(r=>!r.d\u00F8d&&Math.abs(r.kol-t.kol)<=1&&Math.abs(r.d-t.d)<r_).length:0,s=Jp(.3);if(t&&(n>=2||t.d>.8||t.hp>1)||s){let r=t||s;_.flares--,_.flareCd=900,_.shot={ms:YT,z:t||null,kol:r.kol,d:r.d},Ne("flare",r);return}}if(_.rifleAmmo>0){if(_.rifleCd===0){let t=$l(0,wr),n=!t&&Jp(0);if(t||n){_.rifleAmmo--,_.rifleCd=160,Ne("rifle",t||n),n?tr(1,"rifle"):t.shield&&t.d>=.72?(t.shield=!1,Ne("unshield",t),js(t)):t.shield?Ne("clang",t):--t.hp<=0?ss(t,"rifle"):(t.sl\u00E5tt=1,Ne("hurt",t)),_.z=_.z.filter(s=>!s.d\u00F8d);return}}if($l(Zl,wr))return}else if(_.shells>0){let t=$l(Zl,wr);if(_.shotCd>(t?Hx-220:0)){if(t)return}else{let n=$l(PT,wr),s=!n&&Jp(.3);if(n||s){_.shells--,_.shotCd=Hx,_.hitStop=45,Ne("shotgun",n||s),s?tr(3,"shotgun"):(n.shield&&(n.shield=!1,Ne("unshield",n)),--n.hp<=0?ss(n,"shotgun"):js(n)),_.z=_.z.filter(r=>!r.d\u00F8d);return}}}if(_.hugg>0)return;let i=_.z.filter(t=>!t.d\u00F8d&&t.sl\u00E5tt<=0&&t.kol===_.kol&&t.d>=Zl&&t.d<=wr).sort((t,n)=>n.d-t.d)[0];if(!i)return;let e=_.elapsed-_.movedAt<=320&&_.usedMove!==_.moveSerial&&i.d<=.99;if(e&&(_.usedMove=_.moveSerial,_.perfects++,_.score+=2),_.hugg=7,_.hitStop=e?60:32,Ne("swing",i,e),i.shield&&!e?(i.shield=!1,Ne("unshield",i),js(i)):(i.shield&&(i.shield=!1,Ne("unshield",i)),i.hp-=e?2:1,i.hp<=0?ss(i,e?"perfect":"bat"):js(i)),_.berserk>0){_.hugg=4;for(let t of[..._.z])!t.d\u00F8d&&t.type!=="tyre"&&Math.abs(t.kol-_.kol)===1&&t.d>=Zl-.16&&t.d<=jl&&(t.shield=!1,t.hp-=2,t.hp<=0?ss(t,"bat"):js(t))}_.z=_.z.filter(t=>!t.d\u00F8d)}function $T(i,e){if(_.hitStop>0)return;let t=Math.min(i,250);for(;t>0&&!_.over&&_.hitStop===0;){let n=Math.min(t,8.333333333333334),s=n/_.interval,r=s*(_.slow>0?.48:1);t-=n,e(XT(s));for(let o of _.drop)o.d=(o.d+As)*Math.exp(Qp*s*_.walk)-As,o.life!==void 0&&(o.life-=n);am();for(let o of _.z){if(o.sl\u00E5tt>0){o.sl\u00E5tt=Math.max(0,o.sl\u00E5tt-r);continue}if(o.d=LT(o.d,r,o.fart),o.swap&&o.d>o.swap){o.swap=0;let a=Er(o.d),l=[o.kol-1,o.kol+1].filter(f=>_.lanes.includes(f)&&!Qs(f,a-.3,a+2.2)&&!_.z.some(u=>u!==o&&u.kol===f&&Math.abs(u.d-o.d)<.14)),c=l.filter(f=>f!==_.kol),h=er(c.length?c:l);h!==void 0&&(o.kol=h,o.home=void 0,Ne("swap",o))}}lm(),_.z=_.z.filter(o=>o.d\u00F8d?!1:o.d>=jl?o.type!=="tyre"&&n_(o)?(js(o,.3,11),!0):(i_(o),!1):!0)}}function La(i){if(!_||_.over||_.paused||_.done)return;let e=_.lanes.indexOf(_.kol),t=_.lanes[Math.max(0,Math.min(_.lanes.length-1,e+i))];if(t!==_.kol&&Qs(t,-.5,.5))return Ne("bump");t!==_.kol&&(_.kol=t,_.movedAt=_.elapsed,_.moveSerial++,Ne("move",i),am(),lm())}function cm(i,e){if(_.over||_.paused||_.done)return;_.elapsed+=i;let t=Math.min(i,_.hitStop);_.hitStop=Math.max(0,_.hitStop-i);let n=i-t;for(_.acc+=Math.min(1e3,n);_.acc>=_.interval&&!_.over&&_.hitStop===0;)_.acc-=_.interval,WT();if($T(n,e),OT(),_.over)return;if(_.want&&!_.bus&&_.intro===0&&Xu(),HT(i),_.back&&(_.back.t-=n)<=0){let r=_.back.n;if(_.back=null,tr(r,"tyre"),_.over)return}if(_.hitStop===0&&VT(Math.min(n,100)*(_.slow>0?.6:1)*_.sp**.6),_.over)return;if(qT(n),_.z=_.z.filter(r=>!r.d\u00F8d),_.can&&!_.hitStop&&(_.can.t+=Math.min(i,100))>=jp[0]+jp[1]){let r=_.can;if(_.can=null,Xx(r),_.over)return}let s=Math.min(i,100);if(_.rifleCd=Math.max(0,_.rifleCd-s),_.shotCd=Math.max(0,_.shotCd-s),_.flareCd=Math.max(0,_.flareCd-s),_.knifeT>0&&(_.knifeT-=s),_.berserk>0&&(_.berserk-=s)<=0&&(_.berserk=0,Ne("calm")),_.shot&&!_.hitStop&&(_.shot.ms-=s)<=0){let r=_.shot;if(_.shot=null,Xx(r),_.over)return}if(_.hugg=Math.max(0,_.hugg-s/23),_.slow>0&&(_.slow=Math.max(0,_.slow-s),_.slow||Ne("slowend")),_.intro>0&&_.elapsed>=2100&&(_.intro=0,Ne("go")),_.folk.raincoat==="ok"&&_.intro===0&&_.phase!=="dawn"&&(_.tossT-=s)<=0&&(_.tossT=_.phase==="boss"?24e3:52e3,!_.rifleAmmo&&!_.shells&&!_.flares&&!_.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=_.phase==="walk",o=r?-6:0,a=_.lanes.filter(l=>l!==_.kol&&Math.abs(l-_.kol)<=2&&!Qs(l,o-.7,o+.7));a.length&&(e_("hagle",r?6/em:0,er(a)),Ne("toss",_.drop[_.drop.length-1]))}if(_.copShot){if(!_.hitStop&&(_.copShot.ms-=s)<=0){let r=_.copShot.z;if(_.copShot=null,r.type===void 0?_.boss&&tr(1,"rifle"):!r.d\u00F8d&&_.z.includes(r)&&(Ne("copshot",r),r.shield?(r.shield=!1,Ne("unshield",r)):--r.hp<=0?(ss(r,"cop"),_.z=_.z.filter(o=>!o.d\u00F8d)):(js(r,.06,3),Ne("hurt",r))),_.over)return}}else if(Ca("cop")&&_.intro===0&&_.phase!=="dawn"&&!_.hitStop&&(_.copT-=s)<=0){let r=_.z.filter(a=>!a.d\u00F8d&&a.type!=="tyre"&&a.d>.18&&a.d<1),o=!r.length&&_.boss&&_.boss.state!=="enter"?_.boss:null;r.length||o?(_.copT=6500,_.copShot={z:o||er(r),ms:480},Ne("cop",_.copShot.z)):_.copT=700}_.elapsed>_.nextLightning&&(_.nextLightning=_.elapsed+26e3+Kt()*24e3,Ne("lightning")),lm()}var _m={};Wf(_m,{ambience:()=>xm,cutFilm:()=>nc,film:()=>ef,load:()=>gm,play:()=>te,prepare:()=>ju,readyReel:()=>Qu,scene:()=>Cn,setHeat:()=>tf,unlock:()=>os});var c_="?v=11";var a_={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Je,tc,Na,Pa,Yu=null,Ku=null,um=null,$u=-1,ec=null,h_={},zi={},Fn={},dm=()=>window.BASound?BASound.mode():"all",rs=(i,e,t)=>i.gain.setTargetAtTime(e,Je.currentTime,t),ZT=i=>a_[i]||a_[i.slice(0,2)],Ir=i=>zi[i]&&zi[i]!=="loading",Ju=i=>h_[i]||=fetch("assets/"+i+".mp3"+(i==="sfx"?c_:"")).then(e=>{if(!e.ok)throw new Error(i);return e.arrayBuffer()}),pm=null;function gm(){try{pm=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(yo)}catch{pm=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Ju),fetch("assets/sfx.json"+c_).then(i=>i.json()).then(i=>{Yu=i})}function ju(i){[i+"_base",i+"_heat"].forEach(e=>{Ju(e),Je&&yo(e)})}function yo(i){zi[i]||(zi[i]="loading",Ju(i).then(e=>new Promise((t,n)=>(Je||pm).decodeAudioData(e.slice(0),t,n))).then(e=>{zi[i]=e,Ku&&Je&&Cn(Ku.s,Ku.song,!0)}).catch(()=>{delete zi[i],delete h_[i]}))}function os(){if(!Je){Je=new(window.AudioContext||window.webkitAudioContext);let i=Je.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=5,i.release.value=.18,i.connect(Je.destination),tc=Je.createGain(),tc.connect(i),Na=Je.createGain(),Na.connect(tc),Pa=Je.createGain(),Pa.gain.value=.85,Pa.connect(tc),l_(),window.BASound&&BASound.onChange(l_),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(yo)}Je.state!=="running"&&!document.hidden&&Je.resume()}function l_(){Je&&(rs(tc,dm()==="off"?0:1,.04),rs(Na,dm()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend():Je.resume())});function Zu(i,e,t,n){let s=Je.createBufferSource(),r=Je.createGain();return s.buffer=zi[i],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+ZT(i),r.gain.value=0,s.connect(r).connect(n||Na),s.start(t||Je.currentTime,.15),rs(r,e,.25),Fn[i]={s,g:r}}function u_(i,e){let t=Fn[i];t&&(rs(t.g,0,e),t.s.stop(Je.currentTime+e*6),delete Fn[i])}var fm=i=>{for(let e of Object.keys(Fn))/^s\d/.test(e)&&e.slice(0,2)!==i&&u_(e,.25)};function Cn(i,e,t){if(Ku={s:i,song:e},!Je)return;let n=i+(e||"");if(n===um&&!t)return;let s=n!==um;if(um=n,s&&ec&&i!=="quiet"&&(ec(),ec=null),i==="menu"?(fm(),Ir("music_menu")&&!Fn.music_menu&&Zu("music_menu",.9)):u_("music_menu",.3),i==="game"){fm(e);let o=e+"_base",a=e+"_heat";for(let l of Object.keys(zi))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Fn[l]&&delete zi[l];if(yo(o),yo(a),Ir(o)&&Ir(a)&&!Fn[o]){let l=Je.currentTime+.06;Zu(o,.85,l),Zu(a,0,l),$u=-1}Fn[o]&&rs(Fn[o].g,.85,.15)}if(i==="pause")for(let o in Fn)/^s\d/.test(o)&&rs(Fn[o].g,o.endsWith("base")?.25:0,.15);(i==="quiet"||i==="over"||i==="stop"||i==="dawn")&&fm();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[i];r&&(Ir(r)?ec||(ec=JT(r,.9)):yo(r))}function JT(i,e){let t=Je.createBufferSource(),n=Je.createGain();return t.buffer=zi[i],n.gain.value=e,t.connect(n).connect(Na),t.start(),()=>{try{rs(n,0,.2),t.stop(Je.currentTime+1.4)}catch{}}}var _o=null,mm={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},Qu=i=>{mm[i].forEach(Ju),Je&&mm[i].forEach(e=>yo(e))};function ef(i,e="in"){let[t,n]=mm[e];if(!Je||Je.state!=="running"||!Ir(t)||!Ir(n)||_o&&Math.abs(Je.currentTime-_o.t0-i)<.3)return;_o&&nc(.05);let s=[t,n].map((r,o)=>{let a=Je.createBufferSource(),l=Je.createGain();return a.buffer=zi[r],l.gain.value=0,a.connect(l).connect(o?Pa:Na),a.start(0,Math.min(i,a.buffer.duration-.05)),rs(l,o?.62:.72,.04),{s:a,g:l}});_o={t0:Je.currentTime-i,src:s}}function nc(i=.5){if(_o){for(let{s:e,g:t}of _o.src){rs(t,0,i/3);try{e.stop(Je.currentTime+i*2)}catch{}}_o=null}}function xm(i,e){if(Je)for(let[t,n]of[["rain",i],["wind",e]])n>0&&!Fn[t]&&Ir(t)?Zu(t,n,0,Pa):Fn[t]&&rs(Fn[t].g,n,.5)}function tf(i){let e=Object.keys(Fn).find(t=>t.endsWith("_heat"));!Je||!e||Math.abs(i-$u)<.02||(rs(Fn[e].g,i*.85,i>$u?.5:1.1),$u=i)}function te(i,e={}){if(!Je||!Ir("sfx")||!Yu||!Yu[i]||dm()==="off")return;let[t,n]=Yu[i],s=Je.createBufferSource(),r=Je.createGain();s.buffer=zi.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let o=r;if(e.pan&&Je.createStereoPanner){let a=Je.createStereoPanner();a.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(a),o=a}s.connect(r),o.connect(Pa),s.start(Je.currentTime+(e.delay||0),t,n+.05)}var jT={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},vo=i=>i.length*6-1;function ri(i,e,t,n,s){e=String(e).toUpperCase();for(let r of e){let o=jT[r];if(o)for(let a=0;a<5;a++){let l=parseInt(o.substr(a*2,2),16);for(let c=0;c<8;c++)l>>c&1&&i(t+a,n+c,s)}t+=6}}function ic(i,e,t,n,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),o=i.clientWidth;if(!o)return;let a=Math.max(1,Math.floor(o*r/e));(i.width!==a*e||i.height!==a*t)&&(i.width=a*e,i.height=a*t);let l=i.getContext("2d");l.clearRect(0,0,i.width,i.height);let c=Math.max(1,a*.8),h=(a-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let u=0;u<e;u++)l.fillRect(u*a+h,f*a+h,c,c);n((f,u,d)=>{f>=0&&f<e&&u>=0&&u<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*a+h,u*a+h,c,c))})}var Rm={};Wf(Rm,{alive:()=>sf,bump:()=>wm,burst:()=>af,clock:()=>eA,setup:()=>Tm,start:()=>of,tick:()=>Em,warm:()=>rf});var ft=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),nf=(i,e,t)=>Math.min(t,Math.max(e,i)),d_='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',bm={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},ws=1.15,Mo=2.05,sc=bm.meat,rc={},rn,xt,as=null,ym=0,sn=9,Da=0,Lr=[],Sm=[],vm=0,Mm=()=>{};function Tm(i,e){rn=i,Mm=e}var sf=()=>sn<Mo,eA=()=>sn;function tA(i,e,t){let n=document.createElement("canvas").getContext("2d");n.font=`900 ${e}px ${d_}`;let s=Math.ceil(n.measureText(i).width),r=Math.ceil(e*.2),o=s+r*2,a=Math.ceil(e*1.05)+r*2,l=()=>{let T=document.createElement("canvas");return T.width=o,T.height=a,T},c=l(),h=c.getContext("2d",{willReadFrequently:!0});h.font=n.font,h.textBaseline="alphabetic",h.fillStyle="#fff",h.fillText(i,r,r+e*.9);let f=h.getImageData(0,0,o,a).data,u=(T,x)=>T>=0&&x>=0&&T<o&&x<a&&f[(x*o+T)*4+3]>120,d=[],p=[];for(let T=1;T<a-1;T+=2)for(let x=1;x<o-1;x+=2)u(x,T)&&(!u(x-2,T)||!u(x+2,T)||!u(x,T-2)||!u(x,T+2))&&(d.push([x,T]),!u(x,T+3)&&T>r+e*.5&&p.push([x,T]));for(let T=0;T<54;T++){let[x,A]=d[Math.random()*d.length|0];h.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",h.beginPath(),h.ellipse(x,A,ft(e*.008,e*.026),ft(e*.008,e*.022),ft(3),0,7),h.fill()}h.globalCompositeOperation="source-atop";let y=h.createLinearGradient(0,r,0,r+e);y.addColorStop(0,t.grad[0]),y.addColorStop(.3,t.grad[1]),y.addColorStop(.75,t.grad[2]),y.addColorStop(1,t.grad[3]),h.fillStyle=y,h.fillRect(0,0,o,a);for(let T=0;T<46;T++){h.strokeStyle=T%3?`rgba(${t.dark},${ft(.18,.5)})`:`rgba(${t.lite},${ft(.12,.4)})`,h.lineWidth=ft(e*.006,e*.022);let x=ft(o),A=ft(a),P=ft(e*.12,e*.4);h.beginPath(),h.moveTo(x,A),h.quadraticCurveTo(x+ft(-P,P)*.4,A+P*.5,x+ft(-P,P)*.5,A+P),h.stroke()}for(let T=0;T<16;T++)h.fillStyle=`rgba(${t.wet},${ft(.35,.9)})`,h.beginPath(),h.ellipse(ft(o),r+ft(e*.75),ft(e*.01,e*.04),ft(e*.006,e*.016),ft(-.6,.1),0,7),h.fill();let g=l(),m=g.getContext("2d"),v=l(),E=v.getContext("2d");E.drawImage(c,0,0),E.globalCompositeOperation="source-in",E.fillStyle=t.edge,E.fillRect(0,0,o,a);let w=e*.034;for(let T=0;T<14;T++)m.drawImage(v,Math.cos(T*.449)*w,Math.sin(T*.449)*w+w*.35);m.drawImage(c,0,0);let C=[];for(let T=0;T<4&&p.length;T++){let[x,A]=p[Math.random()*p.length|0];C.push({x:x-o/2,y:A-a/2-e*.02,w:ft(e*.022,e*.05),l:ft(e*.25,e*.95),s:ft(.05,.4)})}return{c:g,w:s,W:o,H:a,drips:C}}function p_(i,e){let t=rn.clientWidth,n=Math.min(2,window.devicePixelRatio||1);(ym!==t||rn.height!==Math.round(rn.clientHeight*n))&&(rc={},rn.width=Math.round(t*n),rn.height=Math.round(rn.clientHeight*n),ym=t,xt=rn.getContext("2d"));let s=i+e;if(rc[s])return rc[s];let r=Math.min(rn.width*.94,620*n),o=document.createElement("canvas").getContext("2d"),a=[];o.font=`900 100px ${d_}`;let l=i.split("|"),c=rn.height*(l.length>1?.3:.4);return l.forEach((h,f)=>{let u=Math.min(rn.height*(f?.24:.42),r/([...h].reduce((g,m)=>g+o.measureText(m).width,0)*1.02)*100),d=[...h].map(g=>g===" "?{gap:u*.26}:tA(g,u,bm[e])),p=d.reduce((g,m)=>g+(m.gap||m.w*1.02),0),y=(rn.width-p)/2;f&&(c+=a[0].h*.52+u*.62);for(let g of d){if(g.gap){y+=g.gap;continue}g.x=y+g.w*.51,g.y=c,g.h=u,y+=g.w*1.02,a.push(g)}}),rc[s]=a}function rf(i="GOREFEAST",e="meat"){sn<Mo||!rn.clientWidth||(!rc[i+e]||ym!==rn.clientWidth)&&p_(i,e)}function Am(i,e,t,n){let s=as[0].h;for(let r=0;r<t;r++){let o=ft(6.3),a=ft(.4,1)*n*s;Lr.push({x:i,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*1.2,r:ft(s*.012,s*.05),l:ft(.5,1.1)})}Lr.length>260&&Lr.splice(0,Lr.length-260)}function of(i="GOREFEAST",e="meat",t=1.15){if(rn.clientWidth){sn=Mo,as=p_(i,e),sc=bm[e],ws=Math.max(t,as.length*.055+.75),Mo=ws+.9,sn=0,vm=0,Da=0,Lr=[],Sm=[];for(let n of as)n.a=ft(-.1,.1),n.dy=ft(-.07,.07)*n.h,n.from=ft(-.9,.9),n.beat=ft(6.3);rn.style.visibility="visible"}}function wm(){if(sn>ws)return;Da=1;let i=as[Math.random()*as.length|0];Am(i.x,i.y,18,7)}function af(){sn<ws&&(sn=ws)}function nA(){for(let i of as){let n=i.W/3,s=i.H/4;for(let r=0;r<3;r++)for(let o=0;o<4;o++){let a=(r-1)*n,l=(o-1.5)*s,c=ft(3,9)*i.h;Sm.push({c:i.c,sx:r*n,sy:o*s,w:n,h:s,x:i.x+a,y:i.y+i.dy+l,vx:a*ft(3,9)+ft(-1,1)*c*.5,vy:l*ft(2,7)-ft(.2,1)*c*.7,a:i.a,va:ft(-14,14)})}Am(i.x,i.y,12,10)}}function Em(i){if(sn>=Mo||!as)return;let e=sn;sn+=i;let t=as[0].h;if(xt.clearRect(0,0,rn.width,rn.height),sn>=Mo){rn.style.visibility="hidden";return}Da=Math.max(0,Da-i*5),as.forEach((s,r)=>{vm<=r&&sn>=r*.055+.1&&(vm=r+1,Am(s.x,s.y,16,8),Mm(r))}),e<ws&&sn>=ws&&(nA(),Mm(-1));let n=nf((sn-ws)/(Mo-ws),0,1);sn<ws&&as.forEach((s,r)=>{let o=(sn-r*.055)/.1;if(o<=0)return;let a=1-nf(o,0,1),l=Math.max(0,sn-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,h=Math.max(0,Math.sin(sn*15+r*.35))**6*.1,f=1+a*a*3.4+h+Da*.14,u=(Math.exp(-l*9)+Da)*t*.05;if(xt.save(),xt.globalAlpha=nf(o*1.5,0,1),xt.translate(s.x+s.from*t*2*a+ft(-1,1)*u,s.y+s.dy+ft(-1,1)*u-a*t*.8),xt.rotate(s.a+s.from*a*1.2+Math.sin(sn*9+s.beat)*.018),xt.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let p=d.l*nf((l-d.s)*1.25,0,1)**1.4;p<=0||(xt.fillStyle=sc.edge,f_(d.x,d.y,d.w*1.5,p+d.w*.5),xt.fillStyle=sc.drip,f_(d.x,d.y,d.w,p),xt.fillStyle="rgba(255,170,150,.7)",xt.fillRect(d.x-d.w*.35,d.y+p*.35,d.w*.22,p*.45))}xt.drawImage(s.c,-s.W/2,-s.H/2),xt.restore()});for(let s of Sm)s.vy+=26*t*i,s.x+=s.vx*i,s.y+=s.vy*i,s.a+=s.va*i,xt.save(),xt.globalAlpha=1-n*n,xt.translate(s.x,s.y),xt.rotate(s.a),xt.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),xt.restore();for(let s=Lr.length-1;s>=0;s--){let r=Lr[s];if(r.l-=i,r.vy+=24*t*i,r.x+=r.vx*i,r.y+=r.vy*i,r.l<=0||r.y>rn.height+20){Lr.splice(s,1);continue}let o=Math.hypot(r.vx,r.vy),a=Math.min(3.2,1+o/(t*9));xt.save(),xt.translate(r.x,r.y),xt.rotate(Math.atan2(r.vy,r.vx)),xt.fillStyle=s%3?sc.drops[0]:sc.drops[1],xt.beginPath(),xt.ellipse(0,0,r.r*a,r.r/Math.sqrt(a),0,0,7),xt.fill(),xt.restore()}}function f_(i,e,t,n){xt.beginPath(),xt.moveTo(i-t,e-t),xt.quadraticCurveTo(i-t*.45,e+n*.5,i-t*.6,e+n),xt.arc(i,e+n,t*.72,Math.PI,0,!0),xt.quadraticCurveTo(i+t*.45,e+n*.5,i+t,e-t),xt.fill()}var b=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),mi=30,iA=new D(0,1,0),m_=new He,g_=new nn,sA=new D,rA=new D;function Es(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new xr(s);return n&&(r.colorSpace=At),r}var gi=Es(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),cf=Es(64,256,(i,e,t)=>{let n=i.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let o=Math.abs(r/e-.5)*2,a=s/t,l=Math.pow(1-o,1.7)*Math.sin(Math.PI*Math.pow(a,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));n.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}i.putImageData(n,0,0)}),Oa=(i,e,t=1)=>new Yt({map:i,color:e,transparent:!0,opacity:t,blending:ts,depthWrite:!1}),Rs=(i,e,t=1)=>new Pi({map:i,color:e,transparent:!0,opacity:t,blending:ts,depthWrite:!1}),nr=new Wn(1,1);nr.rotateX(-Math.PI/2);var x_=(i,e)=>new Un({transparent:!0,depthWrite:!1,side:Ft,blending:ts,uniforms:{c:{value:new Re(i)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),oc=(i,e,t,n,s,r,o)=>{for(let a=0;a<t;a++){let l=b(e),c=b(n,s),h=b(50,170),f=i.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,b()<.5?r:o),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.setTransform(1,0,0,.38,0,c*.62),i.fillRect(0,-200,e,1600)}i.setTransform(1,0,0,1,0,0)},Ua=(i,e,t,n)=>{let s=i.createLinearGradient(0,0,0,t);n.forEach(([r,o])=>s.addColorStop(r,o)),i.fillStyle=s,i.fillRect(0,0,e,t)},__=(i,e,t,n,s,r=1)=>{let o=i.createRadialGradient(n,s,0,n,s,240);o.addColorStop(0,`rgba(214,226,240,${.95*r})`),o.addColorStop(.12,`rgba(200,216,236,${.85*r})`),o.addColorStop(.135,`rgba(150,176,210,${.28*r})`),o.addColorStop(1,"rgba(90,120,160,0)"),i.fillStyle=o,i.fillRect(0,0,e,t)},ac=(i,e,t,n,s,r,o)=>{i.fillStyle=r,i.fillRect(t,s,n,e-s);for(let a=s+14;a<e;a+=17)for(let l=t+7;l<t+n-9;l+=13)Math.random()<o&&(i.fillStyle=Math.random()<.8?`rgba(255,${180+b(40)|0},110,${b(.25,.8)})`:"rgba(150,200,255,.5)",i.fillRect(l,a,6,8))},oA={city:(i,e,t)=>{Ua(i,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),__(i,e,t,715,250),oc(i,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let n=0;n<20;n++)ac(i,t,n*54-20,b(40,72),b(600,760),"#141b28",.07);for(let n=0;n<16;n++)ac(i,t,n*68-20,b(48,80),b(690,820),"#0f1520",.11);ac(i,t,405,214,452,"#111724",.3),i.fillStyle="#0d121d",i.fillRect(440,424,144,30),i.fillRect(508,330,6,96),i.fillStyle="#ff4a3a",i.beginPath(),i.arc(511,330,5,0,7),i.fill()},tunnel:(i,e,t)=>{Ua(i,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(i,e,t)=>{Ua(i,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),__(i,e,t,330,330,.9),oc(i,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let n=0;n<30;n++)ac(i,824,n*36-20,b(18,40),b(760,806),"#0c1622",.1);for(let n=0;n<240;n++)i.fillStyle=`rgba(150,190,215,${b(.03,.16)})`,i.fillRect(b(e),b(828,t),b(10,70),1.5)},suburb:(i,e,t)=>{Ua(i,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let n=0;n<130;n++)i.fillStyle=`rgba(255,255,255,${b(.1,.7)})`,i.fillRect(b(e),b(480),2,2);oc(i,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let n=0;n<3;n++){i.fillStyle=["#2c2c4a","#20223c","#15182c"][n],i.beginPath(),i.moveTo(0,t);for(let s=0;s<=e;s+=8)i.lineTo(s,780+n*48-34*Math.sin(s/140+n*2)-15*Math.sin(s/47+n)-(n?b(9):0));i.lineTo(e,t),i.fill()}},base:(i,e,t)=>{Ua(i,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let n=i.createRadialGradient(560,830,0,560,830,420);n.addColorStop(0,"rgba(255,255,236,1)"),n.addColorStop(.1,"rgba(255,248,206,1)"),n.addColorStop(.13,"rgba(255,228,160,.65)"),n.addColorStop(1,"rgba(255,190,110,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),oc(i,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){i.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r+=6)i.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?b(12):0));i.lineTo(e,t),i.fill()}},depot:(i,e,t)=>{Ua(i,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let n=i.createRadialGradient(512,800,0,512,800,300);n.addColorStop(0,"rgba(255,252,226,1)"),n.addColorStop(.16,"rgba(255,240,180,1)"),n.addColorStop(.2,"rgba(255,214,130,.6)"),n.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),oc(i,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)ac(i,t,s*36-20,b(20,44),b(850,930),"#3c2a3c",0)}},Cm={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",17],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},y_={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},aA={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function lA(i,e,t){return Es(512,224,(n,s,r)=>{n.fillStyle="#0b0a0d",n.fillRect(0,0,s,r),n.strokeStyle="#2b2830",n.lineWidth=10,n.strokeRect(5,5,s-10,r-10);let o=e.split("|"),a=s-70,c=o.length>1?94:118,h=u=>aA[i].replace("$",u);n.font=h(c);let f=Math.max(...o.map(u=>n.measureText(u).width));if(f>a&&(c=Math.floor(c*a/f)),n.font=h(c),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",i==="h_kino")for(let u=0;u<22;u++)for(let d of[22,r-22])n.fillStyle=u%7===3?"#4a3a20":"#ffe2a0",n.beginPath(),n.arc(26+u*(s-52)/21,d,6,0,7),n.fill();else n.strokeStyle=t,n.lineWidth=4,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(20,20,s-40,r-40);o.forEach((u,d)=>{let p=r/2+(d-(o.length-1)/2)*c*.98+c*.04;n.shadowColor=t,n.shadowBlur=22,n.strokeStyle=t,n.lineWidth=c*.1,n.strokeText(u,s/2,p),n.shadowBlur=12,n.fillStyle="#fff6ea",n.fillText(u,s/2,p)}),n.shadowBlur=0})}var lf={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},cA=/^(car_|bus_|barrier|drum|tyres|pump|bin|postbox|trash)/;function Im(i,e,t,n,s,r,o){let a=s-e,l=r-t;if(a*a+l*l>90)return!1;let c=Math.cos(n),h=Math.sin(n),f=a*c-l*h,u=a*h+l*c;return f>i.min.x-o&&f<i.max.x+o&&u>i.min.z-o&&u<i.max.z+o}function v_(i,e){class t{constructor(f,u,d){this.items=[],this.meshes=[],this.box=new Rn,i[f].updateMatrixWorld(!0);let p=new He().copy(i[f].matrixWorld).invert();i[f].traverse(y=>{if(!y.isMesh)return;let g=y.geometry.clone();g.applyMatrix4(new He().multiplyMatrices(p,y.matrixWorld));let m=new Di(g,y.material,u);m.frustumCulled=!1,m.receiveShadow=!0,m.count=0,d.add(m),g.computeBoundingBox(),this.box.union(g.boundingBox),this.meshes.push(m)})}flush(){let f=0;for(let u of this.items)if(!u.off){g_.setFromAxisAngle(iA,u.ry),m_.compose(sA.set(u.x,u.y,u.z),g_,rA.setScalar(u.s||1));for(let d of this.meshes)d.setMatrixAt(f,m_);f++}for(let u of this.meshes)u.count=f,u.instanceMatrix.needsUpdate=!0}}class n{constructor(f){this.name=f,this.root=new Ht,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Es(1024,1024,oA[f]),l[f](this),this.root.visible=!1}put(f,u,d,p={}){let y=this.inst[f]||=new t(f,40,this.root);for(let[g,m,v,E]of u){let w={x:g,z:m,y:p.y??(p.flat?.002:Math.abs(g)>1.9?.13:.002),ry:v||0,s:E||1,big:p.big};y.items.push(w),this.scroll.push({it:w,span:d,parts:p.parts?p.parts(g):null}),cA.test(f)&&this.solids.push({it:w,box:y.box})}}hit(f,u,d){return this.solids.some(p=>!p.it.off&&Im(p.box,p.it.x,p.it.z,p.it.ry,f,u,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,u,d,p=0){this.lamps.push({it:f,x:u,y:d,dz:p})}move(f,u,d){for(let p of this.scroll){let y=p.it;if(y.z+=f,y.z>mi&&p.span<1e8&&(y.z-=p.span),d||(y.off=y.big&&u!==null&&y.x<0&&Math.abs(y.z-u)<y.big),p.parts)for(let[g,m,v,E]of p.parts)g.position.set(m,v,y.z+E),g.visible=!y.off}for(let p in this.inst)this.inst[p].flush()}}let s=(h,f,u,d,p)=>{let y=new pt(nr,Oa(gi,f,p));return y.scale.set(u,1,d),h.fx(y)},r=(h,f,u,d,p)=>{let y=new pt(nr,Oa(cf,f,p));return y.scale.set(u,1,d),h.fx(y)},o=(h,f,u,d)=>{let p=new fn(Rs(gi,f,d));return p.scale.set(u,u,1),h.fx(p)},a=(h,f,u,d,p,y=.13)=>{let g=x_(p,.17);h.inst.lamp=new t("lamp",12,h.root);for(let m=0;m<d;m++){let v=m%2?1:-1,E={x:v*f,y,z:20-m*u,ry:v<0?Math.PI/2:-Math.PI/2,s:1},w=v*(f-1.15),C=h.fx(new pt(new pa(1.9,4.1,20,1,!0),g));h.inst.lamp.items.push(E),h.lamp(E,w,3.9),h.scroll.push({it:E,span:u*d,parts:[[s(h,p,5.2,5.2,.3),w,.16,0],[r(h,p,1,7.5,.4),w*.8,.17,2.2],[o(h,p,2.3,.75),w,4.2,0],[C,w,2.15,0]]})}},l={city(h){h.put("street",Array.from({length:8},(y,g)=>[0,mi-6-12*g]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],u=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,p={};[-1,1].forEach((y,g)=>{for(let m=0;m<9;m++){let v=f[u[g][m]],E=mi-2-m*d-(g?3.5:0);h.put(v,[[y*5.2,E,y<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!lf[v])return null;let w=y<0?-3.5:3.5,C=o(h,lf[v],4.6,.3),T=p[v]=(p[v]??-1)+1,x=h.fx(new pt(new Wn(2.5,1.09),new Yt({map:lA(v,y_[v][T%y_[v].length],lf[v]),side:Ft}))),A=(T+g)%3===0;x.renderOrder=0;let P=h.fx(new pt(x.geometry,x.material));return P.renderOrder=0,P.rotation.y=Math.PI,x.material.side=Ui,x.onBeforeRender=P.onBeforeRender=()=>{let I=performance.now()/1e3+T*3.1;x.material.color.setScalar(A&&Math.sin(I*2.3)+Math.sin(I*5.1)>1.2&&Math.sin(I*61)>-.2?.22:1.08)},[[r(h,lf[v],1.5,8,.32),y*3,.15,w+1.4],[C,y*4,5.5,w],[x,y*4.02,5.4,w+.14],[P,y*4.02,5.4,w-.14]]}})}}),a(h,3.75,10.5,8,"#ffb45e"),h.put("car_red",[[4.05,-27,.12],[-4,-61,3.3]],92),h.put("car_blue",[[-4.05,-12,3.02],[4,-49,.2]],92),h.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),h.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),h.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),h.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),h.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(h){let f=Array.from({length:8},(u,d)=>[0,mi-6-12*d]);h.put("tunnel",f,96,{y:0});for(let u of h.scroll)for(let d of[-1,1]){let p=d*-3,y=d*4.5;u.parts=[...u.parts||[],[s(h,"#ff7a38",4.6,5,.34),y*.82,.05,p],[r(h,"#ff8a48",.9,7,.34),y*.6,.06,p+1.6],[o(h,"#ff8a50",2,.8),d*4.55,3.7,p]],h.lamp(u.it,d*4,3.5,p)}h.put("car_blue",[[-3.95,-16,3],[4,-55,.15]],92,{y:.002}),h.put("car_red",[[4,-33,-.2]],92,{y:.002}),h.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),h.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),h.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(h){h.put("bridge",Array.from({length:8},(d,p)=>[0,mi-6-12*p]),96,{y:0}),h.put("tower",[[0,-8],[0,-56]],96,{y:0}),h.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let d=0;d<13;d++)for(let p of[-1,1])f.push([p*(4.28+b(-.05,.05)),mi-3-d*7.1-(p>0?3:0),(p<0?Math.PI:0)+b(-.05,.05)]);let u=[[-3.1,-15.5,.07],[3.1,-50,-.07]];h.put("car_red",f.filter((d,p)=>p%3===0),92.3,{y:.002,big:6.6}),h.put("car_blue",f.filter((d,p)=>p%3===1),92.3,{y:.002,big:6.6}),h.put("barrier",f.filter((d,p)=>p%9===5).map(([d,p])=>[d,p,1.4]),92.3,{y:.002,big:6.6});for(let d of h.scroll)if(d.it.big&&b()<.45){let p=d.it.ry>1?-1:1;d.parts=[[o(h,"#ff3a24",1.1,.8),d.it.x,.85,p>0?-2.2:2.2],[r(h,"#ff4a30",1.2,4,.28),d.it.x*.8,.03,3]]}a(h,5,12,8,"#ffd9a0",.4),h.sea=new pt(new Wn(260,260).rotateX(-Math.PI/2),new Xn({color:"#0d2030",roughness:.28,metalness:.1})),h.sea.position.y=-14,h.root.add(h.sea)},suburb(h){h.put("lawn",Array.from({length:8},(g,m)=>[0,mi-6-12*m]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((g,m)=>{for(let v=0;v<7;v++)h.put(f[(v*2+m)%3],[[g*8.2,mi-6-v*13.7-(m?6:0),g<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let u=[],d=[],p=[],y=[];for(let g=0;g<24;g++)for(let m of[-1,1]){let v=mi-2-g*4;(g+(m>0?1:0))%7!==3&&(((g>>2)+(m>0?1:0))%3===2?d.push([m*3.75,v,Math.PI/2]):u.push([m*3.7,v,Math.PI/2]))}h.put("fence",u,96,{y:.12,big:6}),h.put("hedge",d,96,{y:.1,big:6});for(let g=0;g<7;g++)p.push([(g%2?1:-1)*b(5.2,6.2),mi-9-g*13.7,b(6),b(.8,1.1)]),y.push([(g%2?-1:1)*b(5.4,6.4),mi-3-g*13.7,b(6),b(.8,1.15)]);h.put("tree",p,95.9,{big:5}),h.put("tree2",y,95.9,{big:5}),h.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),h.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),h.put("car_red",[[-1.95,-46,.12]],96,{y:.002}),h.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),a(h,3.2,16,6,"#ffc07a")},base(h){let f=(m,v,E=0)=>h.put(m,v,1e9,{y:E});f("b_field",Array.from({length:14},(m,v)=>[0,-18+12*v])),f("b_yard",[0,1,2,3,4].flatMap(m=>[-18,0,18].map(v=>[v,-30-12*m])),-.01);let u=[];for(let m=0;m<7;m++)for(let v of[-1,1])u.push([v*(6.2+4*m),-24]);f("b_wall",u),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),h.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([m,v])=>{let E=i[m].clone();return E.position.set(v,0,-24),h.root.add(E),E});let d=new pt(new Wn(6,1.3),new Xn({roughness:.7,map:Es(1024,222,(m,v,E)=>{m.fillStyle="#e9e4d2",m.fillRect(0,0,v,E),m.strokeStyle="#2c3322",m.lineWidth=12,m.strokeRect(12,12,v-24,E-24),m.fillStyle="#2c3322",m.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillText("SAFE ZONE",v/2,92),m.font='700 42px "Arial Narrow",Arial,sans-serif',m.fillText("SURVIVORS THIS WAY",v/2,176);for(let w=0;w<60;w++)m.fillStyle=`rgba(90,60,34,${b(.04,.2)})`,m.fillRect(b(v),b(E),b(2,8),b(8,60))})}));d.position.set(0,7.55,-23.66),h.root.add(d);let p=new pt(new Wn(2.4,1.5,14,4),new Xn({side:Ft,roughness:.9,map:Es(352,256,(m,v,E)=>{m.fillStyle="#ba1f2e",m.fillRect(0,0,v,E),m.fillStyle="#f4f1ea",m.fillRect(96,0,64,E),m.fillRect(0,96,v,64),m.fillStyle="#1c2d5a",m.fillRect(112,0,32,E),m.fillRect(0,112,v,32)})}));p.position.set(4.85,7.4,-61),h.root.add(p);let y=p.geometry.attributes.position,g=y.array.slice();h.wave=m=>{for(let v=0;v<y.count;v++){let E=g[v*3]+1.2;y.setZ(v,Math.sin(E*3.1-m*5.5)*.12*E),y.setY(v,g[v*3+1]-.05*E*E+.03*Math.sin(E*2-m*4))}y.needsUpdate=!0},h.halos=[-1,1].map(m=>{let v=o(h,"#ffe9c0",2,.8);return v.position.set(m*7.4,8.75,-26.1),v})},depot(h){h.put("hall",Array.from({length:8},(d,p)=>[0,mi-6-12*p]),96,{y:0});for(let d of h.scroll)for(let p of[-1,1]){let y=h.fx(new pt(new pa(3.2,8.4,20,1,!0),h.cm||=x_("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(h,"#ffe6c0",7,7,.16),p*4.5,.02,0],[y,p*4.5,4.3,0]],h.lamp(d.it,p*4,6.5)}let f=[],u=[];for(let d=0;d<8;d++)for(let p of[-1,1])((d+(p>0))%2?f:u).push([p*6,mi-6-d*11.6-(p>0?4:0),p<0?.12:Math.PI-.12]);h.put("bus_blue",f,92.8,{y:0,big:8}),h.put("bus_green",u,92.8,{y:0,big:8}),h.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),h.put("tyres",[[3.7,-9,.4],[-3.7,-31,2],[3.6,-34],[-3.7,-60,1]],92,{y:0}),h.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),h.gate=i.gate.clone(),h.gate.position.set(0,0,-60),h.root.add(h.gate)}},c={};return h=>c[h]||=new n(h)}var re=i=>document.getElementById(i),Dt=(i,e,t)=>Math.min(t,Math.max(e,i)),Ke=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),je=(i,e,t)=>i+(e-i)*t,on=i=>(i=Dt(i,0,1),i*i*(3-2*i)),hA=1.25,yn=i=>(i-2)*hA,ls=Er,kn=matchMedia("(pointer: coarse)").matches,Co=.1,O_=re("view"),Sn=new Ou({canvas:O_,antialias:!0,powerPreference:"high-performance"});Sn.toneMapping=Nl;Sn.shadowMap.enabled=!0;Sn.shadowMap.type=ho;var Be=new sa,Et=new cn(50,1,.3,190);Be.fog=new ml("#141d2a",12,58);Be.background=new Re("#141d2a");var Tf=new Rl("#fff","#222",1),ci=new Mr("#fff",2);ci.target.position.set(0,0,-4);ci.castShadow=!0;ci.shadow.mapSize.set(kn?1024:2048,kn?1024:2048);Object.assign(ci.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});ci.shadow.bias=-.0012;ci.shadow.normalBias=.03;var Af=new Mr("#fff",1),In=new vr("#ffcf86",0,14,1.6),hs=new lo("#ffe9c4",0,34,.42,.6,1.3),jm=[0,1].map(()=>{let i=new vr("#ffb866",16,12,1.7);return Be.add(i),i});hs.position.set(0,1.7,0);Be.add(Tf,ci,ci.target,Af,In,hs,hs.target);var F_=Es(256,256,(i,e)=>{for(let t=0;t<46;t++){let n=b(6.3),s=b(70),r=b(22,54),o=e/2+Math.cos(n)*s,a=e/2+Math.sin(n)*s,l=i.createRadialGradient(o,a,0,o,a,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}}),uA=Es(1024,512,i=>{i.fillStyle="#fff";let e=(s,r,o,a=b(.75,1.2),l=b(3))=>{i.beginPath(),i.ellipse(s,r,Math.max(.4,o),Math.max(.4,o*a),l,0,7),i.fill()},t=(s,r)=>{i.save(),i.beginPath(),i.rect(s%4*256+2,(s>>2)*256+2,252,252),i.clip(),i.translate(s%4*256+128,(s>>2)*256+128),r(),i.restore()},n=(s,r,o,a)=>{for(let l=0;l<s;l++){let c=b(6.3),h=b(34);e(Math.cos(c)*h,Math.sin(c)*h,b(12,34))}for(let l=0;l<r;l++){let c=b(6.3),h=b(45,o);e(Math.cos(c)*h,Math.sin(c)*h,b(1.5,a)*(1.25-h/150))}};t(0,()=>n(13,46,118,8)),t(1,()=>{n(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+b(.3),o=b(58,112);i.lineWidth=b(3,8),i.strokeStyle="#fff",i.lineCap="round",i.beginPath(),i.moveTo(Math.cos(r)*22,Math.sin(r)*22),i.lineTo(Math.cos(r)*o,Math.sin(r)*o),i.stroke(),e(Math.cos(r)*o,Math.sin(r)*o,b(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=b(-62,62),o=b(-62,62);for(let a=0;a<5;a++)e(r+b(-15,15),o+b(-15,15),b(8,22))}for(let s=0;s<34;s++)e(b(-112,112),b(-112,112),b(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(b(-12,12),104+b(-10,8),b(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,o=b(-.42,.42),a=b(1.4,8.5)*(1.1-r/300);e(Math.sin(o)*r,104-Math.cos(o)*r,a*b(1.2,2.6),b(.3,.6),o-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=b(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*b(.6,1.2))),Math.random()<.5&&e(s+b(-26,26),r+b(-8,8),b(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,o=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*o,Math.sin(r)*o*.86,b(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=b(6.3),o=Math.random()**.7*120;e(Math.cos(r)*o,Math.sin(r)*o,b(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+b(-4,4),o=b(70,112),a=b(-112,-40);i.strokeStyle=`rgba(255,255,255,${b(.45,1)})`,i.lineWidth=b(4,13),i.lineCap="round",i.beginPath(),i.moveTo(r,o);for(let l=o;l>a;l-=16)r+=b(-4,4),i.lineTo(r,l);i.stroke()}for(let s=0;s<7;s++)e(b(-34,34),88+b(-18,18),b(12,24))})},!1),Ps=new pt(new Wn(170,124),new Yt({fog:!1,depthWrite:!1}));Ps.position.set(0,30,-112);Ps.renderOrder=-10;Be.add(Ps);var Ls=new pt(Ps.geometry,new Yt({fog:!1,depthWrite:!1,color:"#5a6473"}));Ls.position.set(0,30,96);Ls.rotation.y=Math.PI;Ls.renderOrder=-10;Be.add(Ls);{let i=new sa;i.background=new Re("#0c1220");let e=(t,n,s,r,o,a,l)=>{let c=new pt(new Wn(a,l),new Yt({color:new Re(t).multiplyScalar(n),side:Ft}));c.position.set(s,r,o),c.lookAt(0,0,0),i.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Be.environment=new Sa(Sn).fromScene(i,.03).texture}var gf=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],Jn={},Ao={},vi={},Fm={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},M_=null,B_=!1;function k_(){return M_||=(async()=>{let i=new Ea,[e,t,n]=await Promise.all([i.loadAsync("assets/base.glb"),i.loadAsync("assets/soldier.glb"),new yr().loadAsync("assets/soldier_1.webp")]);Jn.base=e,Jn.soldier=t;for(let a of[...e.scene.children])Ao[a.name]=a;let s=Math.min(8,Sn.capabilities.getMaxAnisotropy());e.scene.traverse(a=>{if(!a.isMesh)return;a.receiveShadow=!0;let l=a.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=Ft)});for(let a of Object.keys(Ao))a.startsWith("b_")&&Ao[a].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=Ft)});n.flipY=!1,n.colorSpace=At,n.anisotropy=s;let r;t.scene.traverse(a=>{a.isMesh&&(r=a.material,r.color.setScalar(.86),a.castShadow=a.receiveShadow=!0)}),r.envMapIntensity=1.15;let o=r.clone();o.map=n,vi.soldier=[r,o],B_=!0})().catch(i=>{M_=null,console.warn(i)})}var fA=["oldman","raincoat","nurse"],z_=i=>{let e=[...i],t=[];for(;t.length<3&&e.length;)t.push(e.splice(Math.random()*e.length|0,1)[0]);return t},G_=async i=>{let e=new Ea;[Jn[i],X_[i]]=await Promise.all([e.loadAsync(`assets/${i}.glb`),fA.includes(i)?e.loadAsync(`assets/stab_${i}.glb`).then(t=>t.animations):[]])},H_=i=>Jn[i].scene.traverse(e=>{e.isMesh&&e.material.color.setScalar(i==="boss"?1.15:gf.includes(i)&&i!=="hero"?1.02:.86)});async function b_(){for(let i of Cr)if(!Jn[i])try{await G_(i),Jn[i].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,Sn.capabilities.getMaxAnisotropy()))}}),H_(i),Y_(i)}catch(e){delete Jn[i],console.warn(e)}}var Uf=()=>{let i=z_(Cr.filter(e=>lt[e]));i.length===3&&Vu(i)};async function dA(){let i=new Ea,e=new yr,t={walker:3,runner:3,brute:1,crawler:1},n=0,s=gf.length+2+8+3,r=z_(Cr);Vu(r);let o=()=>{re("bar").style.width=100*++n/s+"%"};await Promise.all([...["world","extra",...gf].map(async c=>{Jn[c]=await i.loadAsync(`assets/${c}.glb`),o()}),...Object.entries(t).flatMap(([c,h])=>Array.from({length:h},async(f,u)=>{let d=await e.loadAsync(`assets/${c}_${u+1}.webp`);d.flipY=!1,d.colorSpace=At,(vi[c]||=[])[u]=d,o()})),...r.map(async c=>{await G_(c),o()})]);for(let c of Cr)new Image().src=`assets/card_${c}.webp`;for(let c of[...Jn.world.scene.children,...Jn.extra.scene.children])Ao[c.name]=c;let a=Math.min(8,Sn.capabilities.getMaxAnisotropy()),l=new Set;for(let c in Jn)Jn[c].scene.traverse(h=>{if(!h.isMesh)return;let f=h.material;if(h.frustumCulled=!1,h.castShadow=c!=="world",h.receiveShadow=!0,l.has(f))return;l.add(f);for(let d of["map","normalMap","roughnessMap","emissiveMap"])f[d]&&(f[d].anisotropy=a);c!=="world"&&(f.envMapIntensity=Fm[c]?1.7:1.15,Fm[c]&&f.color.setScalar(c==="boss"?1.9:1.35),f.emissiveMap&&(f.emissiveIntensity=c==="hero"?.8:c==="boss"?3.2:2.6));let u={windows:.85,signs:2.1}[f.name];u&&(f.emissiveIntensity=u),f.name==="asphalt"&&(f.normalScale.set(.8,.8),f.color.set("#c8d2de")),f.name==="paving"&&f.color.set("#b9c2cc"),f.name==="glassd"&&(f.envMapIntensity=1.6),(f.name==="leaf"||f.name==="roof")&&(f.side=Ft)});for(let c of[...gf,...r])H_(c);for(let c in vi){let h;Jn[c].scene.traverse(f=>{f.isMesh&&(h=f.material)}),vi[c]=vi[c].map(f=>{let u=h.clone();return u.map=f,f.anisotropy=a,u}),vi[c].unshift(h)}}var ti=(i,e=!0)=>{let t=Ao[i].clone();return t.position.set(0,0,0),t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.frustumCulled=!1)}),t},Xt=null,V_,$n=Cm.city;var Fr=new He,ka=new nn,Bm=new D(0,1,0),Mi=new D,Io=new D;function Lo(i){let e=V_(i);Xt&&Xt!==e&&(Xt.root.visible=!1),Xt=e,e.root.visible=!0,$n=Cm[i];let t=$n;Be.fog.color.set(t.fog),Be.background.set(t.fog),Be.fog.near=t.near,Be.fog.far=t.far,Tf.color.set(t.hemi[0]),Tf.groundColor.set(t.hemi[1]),ci.color.set(t.moon[0]),ci.position.set(...t.moon[2]),Af.color.set(t.back[0]),Af.position.set(...t.back[2]),Be.environmentIntensity=t.env,Sn.toneMappingExposure=t.exp,Ps.material.map=Ls.material.map=e.sky,Ps.material.needsUpdate=Ls.material.needsUpdate=!0,Ls.scale.set(i==="base"?3.4:1,i==="base"?1.25:1,1),Ls.material.color.set(i==="base"?"#b4aab2":"#5a6473"),Ps.visible=i!=="tunnel",Ls.visible=i!=="tunnel",Ps.position.y=i==="bridge"?24:30,jm.forEach(n=>n.color.set(t.lamp[0])),Wm.uniforms.o.value=t.rain,Wm.uniforms.w.value=t.wind,ny.uniforms.o.value=t.leaves?1:0,iy.forEach(n=>{n.material.color.set(t.fog).lerp(new Re("#c8d4e4"),.42),n.material.opacity=i==="tunnel"?.1:i==="depot"?.08:.19}),Cs=0,xm(t.rain?.3:0,t.wind*.6)}var Cs=0,qa=!1;function W_(i){Xt.move(i,Ce.o.visible&&Ce.o.position.x<-1&&!(Xt.name==="depot"&&!Ce.wreck)?Ce.o.position.z:null,qa);let e=Xt.lamps.slice().sort((t,n)=>Math.abs(t.it.z+t.dz+4)-Math.abs(n.it.z+n.dz+4));jm.forEach((t,n)=>{let s=e[n];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=$n.lamp[1]*Dt(1.5-Math.abs(r+4)/14,0,1)*(Xt.name==="tunnel"?.82+.18*Math.sin(Tn.value*31+n*2)*Math.sin(Tn.value*7):1)})}function S_(){let i=new Ht,e=ti("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let n=new xr(t);n.flipY=!1,n.colorSpace=At;let s=new Yt({map:n,side:Ft}),r=new Yt({color:"#ff9a2a"});e.traverse(h=>{h.isMesh&&h.material.name==="blind"&&(h.material=s),h.isMesh&&h.material.name==="blinkl"&&(h.material=r)}),i.add(e);let o=[-.86,.86].map(h=>{let f=new fn(Rs(gi,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(h,.72,4.95),i.add(f),f}),a=new pt(nr,Oa(cf,"#ffe6b8",.5));a.scale.set(4.6,1,15),a.position.set(0,.05,12),a.renderOrder=3,i.add(a);let l=[-1.04,1.04].map(h=>{let f=new fn(Rs(gi,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(h,1,-4.85),i.add(f),f});Be.add(i),i.visible=!1;let c="";return{o:i,blind(h){if(h===c)return;c=h;let f=t.getContext("2d"),u=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let p=Math.round((u-vo(h))/2);f.fillStyle="rgba(255,180,60,.09)";for(let y=0;y<18;y++)for(let g=0;g<u;g++)f.fillRect(g*d,y*d,3,3);ri((y,g,m)=>{f.fillStyle="#ffc04a",f.fillRect(y*d,g*d,3.4,3.4)},h,p,5),n.needsUpdate=!0},lights(h,f){o.forEach(u=>u.visible=h),a.visible=h,r.color.set(f&&Math.sin(Tn.value*8)>0?"#ffb040":"#5a3410")}}}var Ce,Ut,Us,Tc=class{constructor(e){this.name=e,this.o=ku(Jn[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new Pl(this.o),this.c={};for(let t of[...Jn[e].animations,...X_[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},Be.add(this.o)}go(e,{fade:t=.12,once:n=!1,rate:s=1,from:r=0}={}){let o=this.c[e];if(o)return this.cur===o&&!n?(o.timeScale=s,o):(o.reset(),o.time=r,o.timeScale=s,o.setLoop(n?wu:Eu),o.clampWhenFinished=n,this.cur&&this.cur!==o&&o.crossFadeFrom(this.cur,t,!1),o.play(),this.cur=o,o)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT"])delete this[e]}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},X_={},q_={},Ha=i=>{let e=(q_[i]||=[]).pop()||new Tc(i);return e.reset(),e},hi=i=>{i.o.visible=!1,i.mx.stopAllAction(),(q_[i.name]||=[]).push(i)},pA={groom:"walker",gasser:"walker",courier:"runner"},mA={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ae,Qm,dc,pc,mc,et=null,lt={},gA=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],bt=new Map,mn=new Map,Vi=new Map,Si=[],km=(i,e=1.35,t=.06,n=0)=>s=>{let r=new Ht;return r.add(ti(i)),r.position.set(0,t,0),r.rotation.y=n,r.scale.setScalar(e),s.b.handR.add(r),r};function eg(i){i.name==="bouncer"&&i.wear("bat",km("bat",1.05,.075)),i.name==="cop"&&i.wear("pistol",km("pistol",1.5,.05,Math.PI)),i.name==="hunter"&&i.wear("sling",e=>{let t=new Ht,n=ti("rifle");return t.add(n),n.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t})}function Y_(i){let e=lt[i]=new Tc(i);return e.state="gone",e.o.visible=!1,eg(e),e}function Of(){for(let i in lt)at.includes(i)||(lt[i].state="gone",lt[i].o.visible=!1,lt[i].mx.stopAllAction());at.forEach((i,e)=>{[lt[i].slot,lt[i].z0]=gA[e]})}tm(()=>{let i=Cr.filter(e=>lt[e]&&!at.includes(e));return i[Math.random()*i.length|0]||null});function xA(){ae=new Tc("hero");let i=(e,t)=>{let n=new Ht;return n.add(ti(e)),n.position.set(0,.075,0),n.rotation.y=t,n.scale.setScalar(1.12),ae.b.handR.add(n),n};Qm=i("bat",0),dc=i("shotgun",Math.PI),pc=i("rifle",Math.PI),mc=i("flaregun",Math.PI),mc.scale.setScalar(2.1),dc.scale.setScalar(1.7),pc.scale.setScalar(1.7),dc.visible=pc.visible=mc.visible=!1;for(let e of at)Y_(e);Of(),Ce=S_(),Ut=S_(),Us=ti("stop"),Us.visible=!1,Be.add(Us)}function _A(i,e){let t=vi[i.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:i.name==="walker"?[0,0,1,3][Math.random()*4|0]:i.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;i.mesh.material=t[r]}e.shield&&i.wear("shield",r=>{let o=ti("shield");return o.position.set(.12,1.16,.5),r.o.add(o),o}),e.type==="courier"&&i.wear("bike",r=>{let o=ti("bike");return r.o.add(o),o}),e.type==="gasser"&&i.wear("jerry",r=>{let o=ti("jerry");o.position.set(0,.16,-.2),r.b.chest.add(o);let a=new fn(Rs(gi,"#ff7a2a",.55));return a.scale.set(1.1,1.1,1),a.position.set(0,.2,-.2),o.add(a),o});let[n,s]=mA[i.name];i.size=b(n,s),i.o.scale.setScalar(i.size),i.clip=e.type==="courier"?"ride":"walk"}function Ic(){for(let i of bt.values())hi(i);bt.clear();for(let i of mn.values())Be.remove(i.o);mn.clear();for(let i of Si)hi(i);Si.length=0;for(let i of Vi.values())Be.remove(i.o);Vi.clear();for(let i of wo)i.life=0;Bf(),et&&(hi(et),et=null),Xi.length=0,ae.reset(),ae.o.rotation.y=Math.PI,ae.o.position.set(0,0,Co),ae.go("walk"),ae.busy=0,ae.gun="bat",Ct=0,ir=null,Ut.o.visible=Ce.o.visible=Us.visible=!1,Of(),at.forEach((i,e)=>{let t=lt[i],n=_.folk[i];t.reset(),eg(t),t.o.rotation.y=Math.PI,t.state=n==="lost"?"gone":"ok",t.o.visible=n!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var Ct=0,hf=0,ir=null,tg=kn?560:1e3,gc=new Di(new ro(1,1),new Xn({color:"#780b11",roughness:.36,envMapIntensity:.9}),tg),bi=[];gc.frustumCulled=!1;Be.add(gc);var Ff=kn?100:170,Qn=new Di(nr,new Xn({color:"#6a060b",alphaMap:uA,transparent:!0,roughness:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.5}),Ff),Wi=[];Qn.frustumCulled=!1;Qn.receiveShadow=!0;Qn.renderOrder=2;Be.add(Qn);var zm=new Ni(new Float32Array(Ff),1);Qn.geometry=nr.clone();Qn.geometry.setAttribute("aKind",zm);Qn.setColorAt(0,new Re(1,1,1));var T_=new Re;Qn.material.onBeforeCompile=i=>{i.vertexShader=`attribute float aKind;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`)};var yA=new He().makeScale(0,0,0);function Bf(){Wi.length=bi.length=0;for(let i=0;i<Ff;i++)Qn.setMatrixAt(i,yA);Qn.instanceMatrix.needsUpdate=!0}var K_=()=>Xt&&(Xt.name==="city"||Xt.name==="suburb"),Gi=i=>K_()&&Math.abs(i)>1.96?.135:.008,Gm=3,$_=4,kf=5,Z_=6,J_=7,xc=(i,e)=>Math.atan2(-i,-e)+b(-.35,.35);function Mn(i,e,t,n=0,s=[0,0,1,1,2,2,Z_,kf][Math.random()*8|0],r=b(6.3)){Wi.push({x:i,z:e,s:t*b(.8,1.3),r,g:-n*7,kind:s,c:b(.72,1.3)}),Wi.length>Ff&&Wi.shift()}function li(i,e,t,n,s,r=[0,.5,-1],o=1){for(let a=0;a<n;a++){let l=b(6.3),c=b(-.4,1),h=s*b(.25,1);bi.push({x:i+b(-.1,.1),y:e+b(-.12,.12),z:t+b(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*h,vy:(c*.9+r[1])*h+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*h,s:b(.012,.042)*o,l:1.4}),bi.length>tg&&bi.shift()}}var lc=(i,e,t,n,s,r,o,a)=>{bi.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,s:o,l:1.5,g:a}),bi.length>tg&&bi.shift()},ng={arc(i,e,t){let n=44*t,s=b(.25,.7);for(let r=0;r<n;r++){let o=Math.random();lc(i.x+b(-.05,.05),i.y+o*.25,i.z,e*(1.6+6.2*o)+b(-s,s),4.6-2.8*o*o+b(-s,s),-1.2-1.4*o+b(-s,s),b(.014,.042)*(1.25-o*.5))}Mn(i.x+e*1.1,i.z-.9,b(1.3,2.4)*t**.4,.16,$_,xc(e,-.5))},spit(i,e,t){li(i.x,i.y,i.z,20*t,6,[e*.8,.35,-.8],1.15);for(let n=0;n<2;n++)Mn(i.x+e*b(.2,1.2),i.z-b(.3,1.4),b(.3,.7),.12)},jet(i,e,t,n){li(i.x,i.y,i.z,14*t,4,[e*.5,.6,-.3],1),n&&(n.spray=b(.6,1.5),n.jet=b(2.2,4.6)),Mn(i.x+e*.3,i.z-.6,b(1.2,2)*t**.3,.5,kf)},clot(i,e,t){for(let n=0;n<8*t;n++)lc(i.x+b(-.12,.12),i.y+b(-.1,.2),i.z,e*b(1,4)+b(-1.4,1.4),b(1.2,4.4),b(-4,.4),b(.03,.066),1.15);li(i.x,i.y,i.z,18*t,4.5,[e*.6,.5,-.5],1);for(let n=0;n<3;n++)Mn(i.x+e*b(0,1.3)+b(-.4,.4),i.z-b(.1,1.3),b(.5,1.2),.2,n%3)},sheet(i,e,t){for(let n=0;n<62*t;n++){let s=b(-.95,.95)+e*.5,r=b(3,8.5);lc(i.x,i.y+b(-.2,.2),i.z,Math.sin(s)*r,b(.2,2.6),-Math.cos(s)*r,b(.014,.036))}Mn(i.x+e*.6,i.z-1.3,b(2,3)*t**.35,.1,Gm,xc(e*.6,-1))},mist(i,e,t){for(let n=0;n<38*t;n++)lc(i.x+b(-.15,.15),i.y+b(-.2,.3),i.z,e*b(0,4)+b(-2.6,2.6),b(-.8,3),b(-5,1),b(.007,.018),.3);for(let n=0;n<3;n++)jt(i.x+e*.25*n,i.y+b(-.1,.3),i.z-.25*n,b(.8,1.7)*t**.3,b(.35,.7),.55,n%2?"#a3141e":"#7c0a12",e*.8,-1.2);Mn(i.x+e*.5,i.z-.7,b(1.3,2.1),.25,Z_)},pop(i,e,t){li(i.x,i.y,i.z,74*t,6.4,[e*.3,.6,0],1.3),jt(i.x,i.y,i.z,1.2,.4,.5,"#a01820");for(let n=0;n<4;n++){let s=n*1.57+b(1),r=b(.6,1.6);Mn(i.x+Math.cos(s)*r,i.z+Math.sin(s)*r,b(.5,1.4),.08+r*.09,n%2?Gm:void 0,n%2?xc(Math.cos(s),Math.sin(s)):void 0)}},drip(i,e,t){for(let n=0;n<16*t;n++)lc(i.x+b(-.16,.16),i.y+b(-.3,.1),i.z+.1,b(-.5,.5)+e*.5,b(-.5,1),b(-.5,.5),b(.024,.044));Mn(i.x+b(-.2,.2),i.z-.2,b(.7,1.4),.3,2)}},A_={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},vA={brute:1.35,guard:1.1,crawler:.65,courier:.9},w_="";function hc(i,e,t,n,s,r,o){let a,l=(A_[s]||A_.bat).split(" ");do a=l[Math.random()*l.length|0];while(a===w_&&l.some(c=>c!==a));return w_=a,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(n=n||b(-.7,.7)),ng[a]({x:i,y:e,z:t},n*b(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(vA[r]||1)*(kn?.65:1),o),a}var MA=(i,e)=>{i.b[e]?.scale.setScalar(.001)};function bA(i,e,t){li(i,e,t,kn?95:160,8,[0,.8,0],2.3),li(i,e+.3,t,kn?30:52,8.5,[0,.55,1.1],2.2),t<-2&&li(i,1.5,-1.6,kn?24:42,6.5,[0,.8,0],1.9);for(let n=0;n<10;n++){let s=b(6.3),r=b(.4,3.6);Mn(Dt(i+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,b(.6,1.7),.08+r*.09,n%3===0?Gm:n%3===1?$_:void 0,n%3<2?xc(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(n=>{let s=b(6.3),r=b(3,7);xi(n,i,e+b(-.2,.5),t,Math.cos(s)*r,b(4,8.5),Math.sin(s)*r)});for(let n=0;n<3;n++)jt(i+b(-.6,.6),e+b(-.3,.8),t+b(-.5,.5),b(2,3.6),b(.45,.9),.75,n%2?"#a0101a":"#6a0810")}var E_=re("gore"),R_=18,SA=0,Lm=null;function Hm(i){if(!Lm){Lm=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let n=t.getContext("2d"),s=(r,o,a,l=1)=>{n.beginPath(),n.ellipse(r,o,a,a*l,b(3),0,7),n.fill()};if(n.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let o=b(6.3),a=Math.random()**.7*106;s(110+Math.cos(o)*a,110+Math.sin(o)*a,b(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let o=b(190),a=-.75+b(-.22,.22);s(34+Math.cos(a)*o,190+Math.sin(a)*o,b(2,9)*(1.1-o/260),.45)}else if(e===6)for(let r=0;r<4;r++)n.lineCap="round",n.strokeStyle=`rgba(125,10,16,${b(.5,1)})`,n.lineWidth=b(9,17),n.beginPath(),n.moveTo(62+r*26,70+b(16)),n.quadraticCurveTo(70+r*25,130,56+r*27+b(16),196+b(50)),n.stroke(),s(62+r*26,66+b(12),b(9,14));else for(let r=0;r<12;r++){let o=b(6.3),a=b(30);s(110+Math.cos(o)*a,110+Math.sin(o)*a,b(12,34),b(.7,1.2))}for(let r=0;r<40;r++){let o=b(6.3),a=b(44,104);s(110+Math.cos(o)*a,110+Math.sin(o)*a,b(1.5,9))}for(let r=0;r<4;r++){let o=110+b(-42,42),a=b(3,7),l=b(70,185);n.beginPath(),n.moveTo(o-a,110),n.lineTo(o-a*.45,110+l),n.arc(o,110+l,a*.95,Math.PI,0,!0),n.lineTo(o+a,110),n.fill()}n.globalCompositeOperation="source-atop",n.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+b(-46,46),100+b(-46,40),b(2,7),.5);return t.toDataURL()});for(let e=0;e<R_;e++)E_.appendChild(document.createElement("i"))}for(let e=0;e<i;e++){let t=E_.children[SA++%R_],n=Math.random()<.7,s=n?Math.random()<.5?b(-8,20):b(80,108):b(20,80),r=n?b(110,230):b(46,96);t.style.cssText=`left:${s}%;top:${b(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${Lm[Math.random()*7|0]});--r:${b(-24,24)}deg;--t:${b(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var TA={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},j_=i=>`${i}!!|${TA[i]||"MEGA BERSERKER"}`;function Q_(i){of(j_(i),"gold",1.7),re("slam").classList.remove("on"),wf=Tn.value,xf=3,Br=620,ai=11,Ns=2.6,_c=12,ze=7,Mc=1,$t([40,30,40,30,160]),document.body.classList.add("rage"),te("slam2",{vol:1.1}),te("roar",{vol:.75,rate:1.25}),te("thunder",{vol:.7,delay:.1}),te("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;Hi.push({x:t*b(.6,3.8),y:b(0,.6),z:b(-10,2),vx:-t*b(0,1.6),vy:b(3,9),l:b(.8,1.9)})}for(let e=0;e<12;e++)jt((e%2?1:-1)*b(1.6,3.8),b(.1,.8),b(-9,1),b(1.8,3.4),b(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var Br=0,ai=0,Ns=0,wf=-9,xf=0,_c=0;function Pm(i,e,t){let n=Tn.value-wf;if(!(xf===3&&n<3)&&!(n<(i>xf?1:[8,5,1.5][i]))){wf=Tn.value,xf=i,Br=[160,260,420][i],ai=[3.5,6,9][i],Ns=[.7,1.1,1.7][i],_c=[3,6,10][i],ze=Math.max(ze,2.5+i*2),$t([25,20,40+i*40]),te("slam"+i,{vol:[.7,.85,1][i],rate:1}),af(),re("slam").className="shout t"+i,oi("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+i*8;s++){let r=s%2?1:-1;Hi.push({x:r*b(2.1,3.6),y:b(0,.5),z:b(-9,2),vx:-r*b(.1,1.4),vy:b(2.5,6.5),l:b(.7,1.5)})}for(let s=0;s<4+i*3;s++)jt((s%2?1:-1)*b(2.2,3.6),b(.2,.9),b(-7,1),b(1.4,2.8),b(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var Zt={t:9,z:null,from:new D,o:new Ht};{let i=new fn(Rs(gi,"#ff4a2a",1)),e=new fn(Rs(gi,"#fff2d8",1));i.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),Zt.o.add(i,e),Zt.o.visible=!1,Be.add(Zt.o)}var yc=[],sr=null,Ef=()=>{sr&&(Be.remove(sr.o),sr=null)};function AA(i){if(!sr)return;if(!_?.can){(sr.late+=i)>.4&&Ef();return}let e=sr,t=e.o,n=_.can.t,[s,r]=e.at;if(n<s){let p=n/s;t.position.set(e.x+Math.sin(n*.09)*.05,.25+Math.abs(Math.sin(p*9))*.3,Co-.75),t.rotation.set(-p*1.45,n*.012,Math.sin(n*.07)*.35);for(let y=0;y<2;y++)jt(t.position.x+b(-.3,.3),t.position.y+.3,t.position.z-b(.2,1),b(.8,1.5),.5,.9,"#ffffff",b(-1.5,1.5),-3);return}e.gone||(e.gone=!0,te("flare",{vol:.8,rate:.8}),ze=Math.max(ze,3));let o=Math.min(1,(n-s)/r),a=o*o*(1.6-.6*o),l=_.can.z,c=l&&bt.get(l.id)?.o.position||!l&&et?.o.position||Mi.set(e.x,0,-9),h=.55*Math.sin(Math.PI*o);o<.97&&(e.to=[c.x,c.z]);let f=t.position.x,u=t.position.y,d=t.position.z;t.position.set(je(e.x,e.to[0],a)+Math.cos(o*21)*h*.6,je(.55,.9,o)+Math.sin(o*21)*h*.6+Math.sin(Math.PI*o)*.9,je(Co-.75,e.to[1],a)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors(Bm,Io.set(t.position.x-f,t.position.y-u,t.position.z-d).normalize()),t.rotateY(o*26);for(let p=0;p<3;p++)jt(je(f,t.position.x,p/3),je(u,t.position.y,p/3),je(d,t.position.z,p/3),b(.6,1.15),b(.6,1),1,p%2?"#ffffff":"#e8eff6",b(-.6,.6),1.2)}function wA(i,e){if(AA(i),RA(i,e),Zt.o.visible){Zt.t+=i/.24;let t=Zt.z&&(bt.get(Zt.z.id)?.o.position||Zt.z.hp!==void 0&&!Zt.z.type&&et?.o.position)||Mi.set(Zt.from.x,0,-9),n=Math.min(1,Zt.t),s=Zt.o.position;s.set(je(Zt.from.x,t.x,n),je(1.55,1.1,n)+Math.sin(Math.PI*n)*.35,je(Zt.from.z,t.z,n)),In.position.copy(s),In.intensity=Math.max(In.intensity,90),jt(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),Zt.t>1.6&&(Zt.o.visible=!1)}for(let t=yc.length-1;t>=0;t--){let n=yc[t];if(n.l-=i,n.z+=e,n.l<=0||n.z>8){yc.splice(t,1);continue}Math.random()<i*26&&jt(n.x+b(-1.1,1.1),b(.1,.5),n.z+b(-.8,.8),b(.7,1.5)*Dt(n.l,.3,1),b(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(_&&_.berserk>0&&he==="play"){let t=ae.b.handR.getWorldPosition(Io);for(let n=0;n<2;n++)Hi.push({x:t.x+b(-.2,.2),y:t.y+b(0,.7),z:t.z+b(-.2,.2),vx:b(-.6,.6),vy:b(.5,2.4),l:b(.25,.6)});Math.random()<i*22&&jt(Ct+b(-.5,.5),b(.1,1.7),Co+.25,b(.7,1.4),b(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var Hi=[],za=new Di(new ro(1,0),new Yt({color:"#ffb347"}),150);za.frustumCulled=!1;za.count=0;Be.add(za);function EA(i){for(;Hi.length>150;)Hi.shift();for(let e=Hi.length-1;e>=0;e--){let t=Hi[e];t.l-=i,t.vy-=5*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=(t.vz||0)*i+(t.z<3?1.5*i:0),(t.l<=0||t.y<0)&&Hi.splice(e,1)}Hi.forEach((e,t)=>{let n=.03*Dt(e.l*2,0,1);Fr.compose(Mi.set(e.x,e.y,e.z),ka.identity(),Io.set(n,n*(1+Math.abs(e.vy)*.45),n)),za.setMatrixAt(t,Fr)}),za.count=Hi.length,za.instanceMatrix.needsUpdate=!0}var wo=[];function xi(i,e,t,n,s,r,o,a){let l=wo.find(c=>c.life<=0&&c.n===i);if(!l){if(wo.length>(kn?60:90))return;let c=ti(i);Be.add(c),l={o:c,n:i},wo.push(l)}l.o.visible=!0,l.o.position.set(e,t,n),l.o.rotation.set(b(6),b(6),b(6)),Object.assign(l,{v:new D(s,r,o),w:new D(b(-11,11),b(-8,8),b(-11,11)),life:5,rest:!1,hits:0,dry:a})}var vc=[];function C_(){let i=vc.find(e=>e.life<=0);if(!i){if(vc.length>14)return;i={o:ti("casing")},Be.add(i.o),vc.push(i)}i.o.visible=!0,i.o.position.set(Ct+.22,1.3,-.35),i.v=new D(b(1.2,2.2),b(1.6,2.6),b(.1,.8)),i.life=1.6}var yi=new fn(Rs(gi,"#ffd68a",0));Be.add(yi);var zr=new pt(new da(.012,.012,1,5).rotateX(Math.PI/2),new Yt({color:"#ffe9a8",transparent:!0,opacity:0,blending:ts,depthWrite:!1}));Be.add(zr);var kr=zr.clone();kr.material=zr.material.clone();Be.add(kr);var ey=Array.from({length:40},()=>{let i=new fn(new Pi({map:F_,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return i.life=0,Be.add(i),i});function jt(i,e,t,n,s,r,o="#9aa6b4",a=0,l=0,c){let h=ey.reduce((f,u)=>f.life<u.life?f:u);h.position.set(i,e,t),Object.assign(h,{s:n,life:s,max:s,k:r,vx:a,vz:l}),h.material.color.set(o),h.material.rotation=b(6),h.material.blending=c?ts:br}var I_="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",Xi=[],uc=(i,e,t=1)=>{t*=1+Dt((-e-5)/20,0,.7),In.position.set(i,1.8,e),In.intensity=170*t;let n=Vm.find(s=>s.t>=1)||Vm[0];n.t=0,n.k=t,n.o.position.set(i,.9*t,e),n.o.rotation.set(b(6),b(6),b(6)),n.o.visible=!0,n.m.uniforms.s.value=b(50),Zn.position.set(i,1.2*t,e),Zn.life=1,Zn.k=t,_f.push({x:i,z:e,k:t,t:0});for(let s=0;s<(kn?16:30)*t;s++){let r=b(6.3),o=b(2,9)*t;Hi.push({x:i,y:b(.3,1.4),z:e,vx:Math.cos(r)*o,vy:b(3,10),vz:Math.sin(r)*o,l:b(.5,1.5)})}for(let s=0;s<(kn?10:22)*t;s++){let r=b(6.3),o=b(1.5,7);Nr.push({x:i+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*o,vy:b(4,11)*t**.5,vz:Math.sin(r)*o+1.5,s:b(.03,.11),r:b(6),w:b(-12,12),l:2.2})}Wi.push({x:i,z:e,s:3.4*t,r:b(6.3),g:0,kind:1,c:1,soot:!0},{x:i+b(-.4,.4),z:e+b(-.4,.4),s:2.2*t,r:b(6.3),g:0,kind:5,c:1,soot:!0}),ze=Math.max(ze,8.5*t),ai=Math.max(ai,5.5*t),Ns=Math.max(Ns,.75*t)},Vm=Array.from({length:4},()=>{let i=new Un({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${I_} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${I_} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new pt(new ro(1,kn?4:6),i);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,Be.add(e),{o:e,m:i,t:1,k:1}}),_f=[],Zn=new fn(new Pi({map:gi,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:ts,fog:!1}));Zn.life=0;Zn.renderOrder=7;Be.add(Zn);var Nr=[],Ga=new Di(new Al(1,0),new Xn({color:"#34302e",roughness:.95}),70);Ga.frustumCulled=!1;Ga.count=0;Be.add(Ga);function RA(i,e){for(let t of Vm)if(t.t<1){t.t+=i/.62;let n=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=i*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*n)),t.t>=1&&(t.o.visible=!1)}Zn.life=Math.max(0,Zn.life-i/.09),Zn.material.opacity=Zn.life,Zn.scale.setScalar(Zn.k*(3.5+5*(1-Zn.life))||1),Zn.visible=Zn.life>0;for(let t=_f.length-1;t>=0;t--){let n=_f[t],s=n.t;if(n.t+=i,n.z+=e,n.t>.85){_f.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(n.t*22)){let r=n.t/.85;jt(n.x+b(-.5,.5)*n.k,.8+3.1*r*n.k,n.z+b(-.4,.4),b(1.9,3.1)*n.k*(1-.35*r),b(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",b(-.5,.5),b(0,.7))}}for(;Nr.length>70;)Nr.shift();for(let t=Nr.length-1;t>=0;t--){let n=Nr[t];n.l-=i,n.vy-=17*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i+e,n.y<n.s*.6&&(n.y=n.s*.6,n.vy*=-.32,n.vx*=.55,n.vz*=.55,n.w*=.4),n.r+=n.w*i,(n.l<=0||n.z>9)&&Nr.splice(t,1)}Nr.forEach((t,n)=>{Fr.compose(Mi.set(t.x,t.y,t.z),ka.setFromAxisAngle(Io.set(.6,.3,.74),t.r),Io.set(t.s*1.3,t.s,t.s*.9)),Ga.setMatrixAt(n,Fr)}),Ga.count=Nr.length,Ga.instanceMatrix.needsUpdate=!0}function CA(i){for(let e=bi.length-1;e>=0;e--){let t=bi[e];if(t.vy-=13*(t.g??1)*i,t.g<1){let n=Math.exp(-3.5*i);t.vx*=n,t.vy*=n,t.vz*=n}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.l-=i,he!=="load"&&(t.x-Et.position.x)**2+(t.y-Et.position.y)**2+(t.z-Et.position.z)**2<22&&(t.l=0),t.y<Gi(t.x)&&(t.l=0,Math.random()<.13&&Mn(t.x,t.z,.22+t.s*7)),t.l<=0&&bi.splice(e,1)}bi.forEach((e,t)=>{Mi.set(e.vx,e.vy,e.vz);let n=Mi.length();ka.setFromUnitVectors(Bm,Mi.normalize());let s=e.s>.045;Fr.compose(Mi.set(e.x,e.y,e.z),ka,Io.set(e.s*(s?.7+.4*Math.sin(t*2.4):1),e.s*(1+Math.min(n,s?3:9)*.28),e.s*(s?.75+.35*Math.cos(t*1.7):1))),gc.setMatrixAt(t,Fr)}),gc.count=bi.length,gc.instanceMatrix.needsUpdate=!0,Wi.forEach((e,t)=>{e.g=Math.min(1,e.g+i*7),ka.setFromAxisAngle(Bm,e.r);let n=e.g<0?0:e.s*(.5+.5*e.g);Fr.compose(Mi.set(e.x,Gi(e.x)+.004+t*25e-5,e.z),ka,Io.set(n,1,n)),Qn.setMatrixAt(t,Fr),zm.array[t]=e.kind,Qn.setColorAt(t,e.soot?T_.setRGB(.1,.62,.55):T_.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),Qn.count=Wi.length,Qn.instanceMatrix.needsUpdate=zm.needsUpdate=Qn.instanceColor.needsUpdate=!0;for(let e of wo){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=i,e.rest)continue;e.v.y-=12*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=e.w.x*i,e.o.rotation.y+=e.w.y*i,e.o.rotation.z+=e.w.z*i;let t=Gi(e.o.position.x)+.08;!e.dry&&Math.random()<i*20&&li(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||Mn(e.o.position.x,e.o.position.z,.7),te(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of vc){if(e.life<=0){e.o.visible=!1;continue}e.life-=i,e.v.y-=11*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=18*i,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}he==="menu"?(In.position.set(Dr.x-.9,2.3,Dr.z+1.1),In.intensity=22):In.intensity=Ke(In.intensity,0,In.intensity>120?9:15,i),yi.material.opacity=Ke(yi.material.opacity,0,20,i),zr.material.opacity=Ke(zr.material.opacity,0,22,i),kr.material.opacity=Ke(kr.material.opacity,0,13,i);for(let e of ey){e.life>0&&(e.life-=i);let t=Dt(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=i*.6,e.position.x+=(e.vx||0)*i,e.position.z+=(e.vz||0)*i,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of Xi)Math.random()<i*9&&jt(e.o.position.x+b(-.5,.5),b(1.6,2.6),e.o.position.z+e.dz,b(1.2,2),b(1,1.8),.5,"#26221f",b(-.2,.5))}var Tn={value:0},ty=(i,e,t,n,s)=>{let r=new Il,o=new Wn(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=new Float32Array(i*4);for(let c=0;c<i;c++)a.set([Math.random(),Math.random(),Math.random(),b(e,t)],c*4);r.setAttribute("s",new Ni(a,4)),r.instanceCount=i;let l=new pt(r,n);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Be.add(l),l},Wm=new Un({transparent:!0,depthWrite:!1,uniforms:{t:Tn,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.72,.82,.95,a*o); }"}),IA=ty(kn?520:900,.9,1.35,Wm,8),ny=new Un({transparent:!0,depthWrite:!1,side:Ft,uniforms:{t:Tn,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c; void main(){ float f = fract(s.y - t*.07*s.w); vec3 p = vec3((s.x-.5)*16.+sin(t*1.3+s.z*30.)*.7+f*2., f*7., -s.z*24.+6.); float a = t*3.*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.17; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 u; varying float c; uniform float o; void main(){ vec2 q = u*2.-1.; if (abs(q.x) > 1.-q.y*q.y) discard; gl_FragColor = vec4(mix(vec3(.62,.32,.10),vec3(.74,.52,.16),c),.9*o); }"}),LA=ty(kn?50:90,.7,1.4,ny,8),iy=Array.from({length:7},(i,e)=>{let t=new fn(new Pi({map:F_,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(b(-6,6),1.4,-15-e*5),t.renderOrder=5,Be.add(t),t}),PA=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new xr(i);return t.colorSpace=At,t})(),NA=Array.from({length:5},()=>{let i=new fn(new Pi({map:PA,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return i.renderOrder=9,i.visible=!1,Be.add(i),i}),DA={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},Ur=new pt(nr,Oa(cf,"#ff4a30",0));Ur.scale.set(1.15,1,17);Ur.renderOrder=5;Be.add(Ur);var sy=-1,Ac=0,ze=0,Rf=0,he="load",ei=0,Gr=!0,yf=1,vf=9,wc=50,Fa=new D(0,1,0),Dr=new D(0,3,-5),bn=new D,gn=new D;function ig(){let i=innerWidth,e=innerHeight,t=i/e;Sn.setPixelRatio(Math.min(devicePixelRatio||1,kn?1.75:2)*yf),Sn.setSize(i,e,!1),Ps.scale.x=Ls.scale.x=t>1.2?1.6:1,Et.aspect=t,wc=t<.8?58:46,vf=Math.max(3.25/(Math.tan(wc*Math.PI/360)*t),8.6),Et.updateProjectionMatrix(),Zm(),Lf=""}addEventListener("resize",ig);var Mf=i=>{let e=Et.aspect>1;return gn.set(Rf+Ct*.6*i,vf*((e?.55:.6)-.18*i)+(_?.bus&&e?1.5:0),vf*(.8-.22*i)),bn.set(Rf*.7+Ct*.6*i,.3+.3*i+(et?.5:0),-(e?4.6:vf*.17)*(1-i)),wc};function UA(i){let e=Et.aspect<.8,t=wc,n=4.5;if(Rf=Ke(Rf,Ct*.16,5,i),he==="intro")t=YA(),Dr.copy(gn),Fa.copy(bn),Et.fov=t;else if(he==="menu"){let r=Math.sin(ei*.16)*.42-.18,o=e?5:4.6;gn.set(Math.sin(r)*o+(e?0:-1.1),1.2+.12*Math.sin(ei*.3),.1-Math.cos(r)*o),bn.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,n=3}else if(he==="leave"){Mf(0);let r=on(ei/3.2);gn.x-=1.6*r,gn.y-=1.2*r,gn.z-=1.2*r,bn.x-=1.6*r,bn.z-=7*r,n=2.4}else if(he==="title"){t=Mf(0);let r=1-on(ei/1.9);gn.lerp(Mi.set(2.2,.9,-3.6),r*.9),bn.lerp(Mi.set(0,1.35,2),r*.9),n=30}else t=Mf(he==="over"?on(ei/2.2):0);Gr&&he!=="intro"&&(Dr.copy(gn),Fa.copy(bn),Et.fov=t,Gr=!1),he!=="intro"&&(Dr.lerp(gn,1-Math.exp(-n*i)),Fa.lerp(bn,1-Math.exp(-n*i)),Et.fov=Ke(Et.fov,t,5,i)),ze=Ke(ze,0,8,i);let s=$n.wind*.025*Math.sin(Tn.value*2.1);Et.position.set(Dr.x+b(-1,1)*ze*.05+s,Dr.y+b(-1,1)*ze*.05,Dr.z),ai=Ke(ai,0,5,i),he==="play"&&(Et.fov-=ai*.9),Et.lookAt(Fa.x+b(-1,1)*ze*.02+s,Fa.y,Fa.z),Et.rotation.z+=$n.wind*.006*Math.sin(Tn.value*1.3),Et.updateProjectionMatrix(),he==="play"&&(Et.fov+=ai*.9)}var Is=[],kt=(i,e="#ffb52e",t=1500)=>{Is.push({t:i,c:e,l:t,m:t}),Is.length>3&&Is.shift()},$t=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},Pr=i=>(i-2)*.35,oi=(i,e)=>{let t=re(i);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},zf={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e"},OA={runner:"runner",brute:"brute",courier:"bikebell",guard:"brute",bride:"scream2"},Va={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER"},ry={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"Hits back one time in five",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun"},FA=i=>i.map(e=>`<span><b style="color:${zf[e]}">${e==="raincoat"?"RAINCOAT GIRL":Va[e]}</b> ${ry[e]}</span>`).join(""),L_={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},P_=new Set,oy=()=>oy.b||=new Rn().setFromObject(Ao.bus),Or=(i,e,t)=>Xt.hit(i,e,t)||Ce.o.visible&&Im(oy(),Ce.o.position.x,Ce.o.position.z,Ce.o.rotation.y,i,e,t);sm((i,e)=>Or(yn(i),e+Co,.4));var Ba={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},BA={},kA=i=>BA[i]||=Es(384,84,(e,t,n)=>{let[s,,r]=Ba[i];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let o=Math.min(t-40,e.measureText(s).width),a=(t-o)/2-18;e.fillStyle="rgba(12,9,7,.9)",e.beginPath(),e.roundRect?e.roundRect(a,4,o+36,n-8,12):e.rect(a,4,o+36,n-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+3,t-40)});function zA(i){for(let e of Si)if(e.grab===i){delete e.grab;let t=e.o.position;e.dead=0,e.vx=(t.x<0?-1:1)*b(2.5,4),e.vz=b(1,3),e.vy=0,e.spin=b(-2,2),e.go("die",{once:!0,fade:.08,rate:1.3}),t.z<9&&li(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var cc={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]]},GA={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7},ay=(i,e)=>{delete i.held,i.dead=0;let t=i.o.position;i.vx=(t.x-e.o.position.x)*1.6,i.vz=-b(1.6,2.6),i.vy=0,i.spin=b(-1,1),i.go("die",{once:!0,fade:.08})};function HA(i,e,t,n){let s=i.o.position,r=i.prey,o=i.side,a=cc[i.name].at(-1)[0];for(i.t+=e,s.x=Ke(s.x,t-o*.12,8,e),s.z=Ke(s.z,n,8,e),i.o.rotation.y=Ke(i.o.rotation.y,Math.PI-o*(i.t<a+.3?.72:0),14,e);i.cut<cc[i.name].length&&i.t>=cc[i.name][i.cut][0];){let[,l,c]=cc[i.name][i.cut++],h=r?r.o.position:i.tyre||et?.o.position||s,f=i.low?.45:1.25;te(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:Dt(s.x*.3,-1,1)}),ze=Math.max(ze,2.2),$t(20),!i.tyre&&l&&ng[l]({x:h.x-o*.1,y:f,z:h.z+.15},o*.8,b(.7,1.5)*(kn?.65:1),r?.held===i?r:null),r&&r.held===i&&(i.cut===cc[i.name].length?(ay(r,i),l==="jet"&&(r.spray=1.1,r.jet=3.6),te("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}i.t>=GA[i.name]&&(i.state="ok",i.o.rotation.y=Math.PI,i.prey=null)}var N_=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],D_="",VA=()=>{let i;do i=N_[Math.random()*N_.length|0];while(i===D_);return D_=i},Wa={spawn(i){if(pf(i.type),i.type==="tyre"){let n=ti("tyre"),s=_.boss;n.position.set(yn(i.kol),.6,ls(i.d)),Be.add(n),mn.set(i.id,{o:n,z:i,x0:et?et.o.position.x:0,t:0}),te("bounce",{pan:Pr(i.kol)});return}let e=Ha(pA[i.type]||i.type);e.z=i,e.off=b(-.1,.1),_A(e,i),e.x=yn(i.kol)+e.off,e.d0=i.d,e.o.position.set(e.x+(i.side||0)*4.4,0,ls(i.d)),e.wz=e.o.position.z,e.go(e.clip,{from:b(.8)}),bt.set(i.id,e);let t=OA[i.type]||"moan"+(Math.random()*4|0);(i.type==="courier"||i.type==="runner"||Math.random()<.5)&&te(t,{vol:i.type==="walker"?.2:i.type==="courier"?.7:.36,pan:Pr(i.kol),delay:b(.3)}),L_[i.type]&&!P_.has(i.type)&&_.intro===0&&(P_.add(i.type),kt(L_[i.type],"#ff8a6a",2600))},push(i){let e=bt.get(i.id);e&&(e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(i){let e=bt.get(i.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;hc(t.x,1.3,t.z+.2,0,"rifle","crawler"),te("hit1",{vol:.4})}},clang(i){let e=bt.get(i.id);te("clang",{vol:.5,rate:b(1.1,1.4)}),e&&jt(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(i){let e=bt.get(i.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;xi("shield",t.x,1.2,t.z+.5,b(-3,3),b(3,5),b(-3,1),!0),te("clang",{vol:.9}),ze=Math.max(ze,2.6),kt("SHIELD BROKEN")},swap(i){bt.get(i.id)&&te("whistle",{vol:.45,pan:Pr(i.kol)})},mad(i){te("scream",{vol:.6,pan:Pr(i.kol)}),kt("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(i,e){ae.melee=!0,ae.gun="bat",ae.go("swing",{once:!0,fade:.03,from:.055}),ae.busy=.37;let t=bt.get(i.id)?.o.position||mn.get(i.id)?.o.position||et?.o.position||ae.o.position,n=i.type!=="tyre"&&!i.shield;if(te("swing",{vol:.4}),n){let s={pan:Pr(i.kol),rate:i.type==="brute"||!i.type?.78:void 0};te(VA(),{...s,rate:(s.rate||1)*b(.9,1.12),vol:e?1.25:1.05}),te("hit"+(Math.random()*3|0),{...s,vol:.5})}else te("bounce",{vol:.8,pan:Pr(i.kol)});(i.type==="brute"||!i.type)&&te("thud",{vol:.7}),ze=Math.max(ze,e?3.6:1.8),n&&li(t.x,i.type==="crawler"?.45:1.5,t.z+.2,b(5,e?34:20),5,[-.7,.45,-.1],1.1),e?(te("perfect",{vol:.55,rate:1}),kt("PERFECT","#8ff0dc",900),$t(25)):$t(14)},flare(i){ae.melee=!1,ae.gun="flare",ae.go("fire",{once:!0,fade:.03,rate:.9}),ae.busy=.42;let e=yn(_.kol);Ct=e,Zt.t=0,Zt.z=i,Zt.from.set(e+.28,1.55,-1.1),Zt.o.visible=!0,In.position.set(e+.2,1.6,-1.3),In.intensity=120,yi.position.set(e+.3,1.55,-1.1),yi.material.opacity=1,yi.scale.setScalar(2.4),jt(e+.3,1.55,-1.3,1.2,1,.5),te("flare",{vol:1}),ze=Math.max(ze,3),$t(30)},can(i,e){Ef();let t=ti("p_spray");t.scale.setScalar(1.15),Be.add(t),sr={o:t,at:e,x:yn(_.kol)+.42,to:[0,-9],late:0}},canboom({kol:i,d:e}){let t=sr?.to[0]??yn(i),n=sr?.to[1]??ls(e);Ef(),uc(t,n,.85);for(let s=0;s<7;s++){let r=s*.9;jt(t+Math.cos(r)*.7,b(.4,1.6),n+Math.sin(r)*.7,b(1.7,3),b(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}xi("g_arm",t,1,n,b(-3,3),b(4,6),b(-2,2)),te("boom",{vol:1.05,rate:1.18}),te("clang",{vol:.6,rate:.7,delay:.03}),$t([35,20,45]),kt("KABLAM","#ff6a5a",900),ze=Math.max(ze,5.5),ai=Math.max(ai,3),Mn(t,n,1.8)},flareboom({kol:i,d:e}){let t=yn(i),n=ls(e);Zt.o.visible=!1,uc(t,n,1.45),In.color.set("#ff7a4a"),te("bigboom",{vol:1.25}),$t([50,30,90]),kt("KABOOM","#ff7a3a",1100),Ns=Math.max(Ns,1.5),ai=Math.max(ai,6),Br=Math.max(Br,130),ze=Math.max(ze,12),Mn(t,n,2.4);for(let s=0;s<14;s++){let r=b(6.3),o=b(2,7);Hi.push({x:t,y:b(.3,1.2),z:n,vx:Math.cos(r)*o,vy:b(2,8),vz:Math.sin(r)*o,l:b(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,o=b(.6,1.5);jt(t+Math.cos(r)*o,b(.2,.9),n+Math.sin(r)*o,b(1.4,2.4),b(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}yc.push({x:t,z:n,l:2.6})},calm(){document.body.classList.remove("rage"),kt("BACK TO WORK","#e0b080",900)},shotgun(i){ae.melee=!1,ae.gun="shotgun",ae.go("fire",{once:!0,fade:.03}),ae.busy=.3,U_(i,1),te("shotgun"),te("pump",{vol:.55,delay:.26}),setTimeout(C_,330),ze=4.6,$t([20,20,35])},rifle(i){ae.melee=!1,ae.gun="rifle",ae.go("fire",{once:!0,fade:.02,rate:2.2}),ae.busy=.14,U_(i,.55),te("rifle",{vol:.62}),C_(),ze=Math.max(ze,1.3),$t(8)},kill(i,e,t){if(i.type!=="tyre"&&pf(i.type,1),i.type==="tyre"){let c=mn.get(i.id);if(c&&et&&(e==="bat"||e==="perfect")){mn.delete(i.id),mn.set("b"+i.id,c),c.back=0,c.from=c.o.position.clone();return}c&&(mn.delete(i.id),Be.remove(c.o),xi("tyre",c.o.position.x,.8,c.o.position.z,b(-5,5),b(4,7),b(-9,-4),!0));return}let n=bt.get(i.id);if(!n)return;bt.delete(i.id);let s=n.o.position,r=i.type==="crawler",o=r?.4:i.type==="brute"?1.5:1.25,a=e==="bat"||e==="perfect"?-1:0;if(e==="knife")return;if((t||Math.random()<.6)&&Mn(s.x,s.z-.3,t?2.2:b(.7,1.8)),(e==="shotgun"||e==="rifle")&&te("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:Pr(i.kol)}),t&&(Sf++,sf()&&wm(),bA(s.x,o,s.z),Sf%2&&Hm(1),te("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:Pr(i.kol)}),ze=Math.max(ze,3.4)),n.ex.bike?.visible&&(n.ex.bike.visible=!1,xi("bike",s.x,.7,s.z,b(-3,3),b(3,6),b(-5,-1),!0)),n.ex.shield?.visible&&(n.ex.shield.visible=!1,xi("shield",s.x,1.2,s.z,b(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||i.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let c=e==="bus"?2.1:e==="blast"||i.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((h,f)=>{r&&h==="g_leg"||xi(h,s.x+b(-.2,.2),o+[.45,.15,.1,-.6,-.6,0][f]*(r?.2:1),s.z,(b(-2.6,2.6)+a*2)*c,b(2,5.2)*c,b(-5.5,-1)*c)}),t&&li(s.x,o,s.z,60,6,[a*.6,.6,-.7],1.35),hc(s.x,o,s.z,a,e,i.type),hi(n);return}n.go("die",{once:!0,fade:.05,rate:e==="rifle"?1.2:1.05}),n.dead=0;let l=e==="bus"?4:1;if(n.vx=(a||(e==="bus"?b(-1,1):0))*b(1.2,2.2)*(i.type==="brute"?.4:1)*l,n.vz=-b(1.4,2.4)*l,n.vy=e==="bus"?b(3,6):0,n.spin=(a||b(-1,1))*b(.6,1.5)*l,Si.push(n),e==="perfect"||e==="bat"&&Math.random()<.3)n.b.head.scale.setScalar(.001),xi("g_head",s.x,r?.5:o+.4,s.z,a*b(3,5),b(3,5),b(-3.5,-1)),n.spray=b(.5,1);else if(Math.random()<.28){let c=Math.random()<.5?"L":"R";MA(n,"uarm"+c),xi("g_arm",s.x,o+.2,s.z,a*b(1,4)+b(-1,1),b(2,5),b(-4,-1))}hc(s.x,o+.2,s.z,a,e,i.type,n),Mn(s.x+n.vx*.34,s.z+n.vz*.3,b(.8,1.7),.34,Math.random()<.5?J_:kf,xc(n.vx,n.vz))},boom(i){uc(yn(i.kol),ls(i.d),1.1),te("boom",{vol:1.15,rate:b(.92,1.06)}),Br=Math.max(Br,90),yc.push({x:yn(i.kol),z:ls(i.d),l:1.8}),$t([40,30,60]),kt("BOOM","#ff8a4a",900)},gorefeast(){Sf=0,Tn.value-wf>.9&&!sf()&&(of(),ai=Math.max(ai,5)),te("thunder",{vol:.35,rate:1.5}),te("gore0",{vol:1.1,rate:.8}),Hm(4),$t([30,20,60])},combo(i){if(kt(i+" IN A ROW","#8ff0dc"),i>=100)return Q_(i);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[i];e&&Pm(i>=50?2:i>=20?1:0,e,i+" in a row")},multi(i){Pm(i===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[i],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[i])},perfects(i){Pm(i>=8?2:i>=5?1:0,"PERFECT x"+i,"Dead on time")},lost(i,e){let t=lt[e],n=bt.get(i.id);bt.delete(i.id);let s=mn.get(i.id);s&&(mn.delete(i.id),s.z={d:9},s.gone=1,mn.set("x"+i.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),n&&(n.grab=t,n.dead=0,Si.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.go(n.c.grab?"grab":"walk",{fade:.1})),te(e==="oldman"?"scream2":"scream",{vol:.95}),te("hit2",{vol:.7,delay:.25}),ze=6,oi("hurt"),$t([80,40,120,40,80]),oi("scream",Ia()?`<b>${Va[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${_.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),_.over&&rw()},slip(i){let e=bt.get(i.id);e&&(bt.delete(i.id),e.grab=null,e.dead=0,Si.push(e))},stab(i,e,t){let n=lt[e],s=bt.get(i.id),r=mn.get(i.id),o=n.slot>.5?-1:1;if(bt.delete(i.id),Object.assign(n,{state:"stab",t:0,cut:0,side:o,prey:s||null,low:i.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&n.wear("knife",km(e==="butcher"?"cleaver":"knife")),n.go(n.low?"stablow":"stab",{once:!0,fade:.08}),r&&(mn.delete(i.id),n.tyre={x:r.o.position.x,z:r.o.position.z},Be.remove(r.o),xi("tyre",r.o.position.x,.5,r.o.position.z,b(-1,1),1.5,-1,!0),te("hiss",{vol:.7,delay:.3})),s){if(s.held=n,s.dead=0,Si.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let a=s.o.position;xi("shield",a.x,1.2,a.z,o*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?te("swing",{vol:.8,delay:.2}):te("shing",{vol:.85}),kt(t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),oi("scream",`<b style="color:#9ff0c0">${Va[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":"stabbed it"} and survived</i>`),ze=Math.max(ze,2.5),$t([15,30,30])},cop(i){let e=lt.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=i.id!==void 0?bt.get(i.id)||null:et,e.go("shoot",{once:!0,fade:.1}))},copshot(i){let e=lt.cop,t=bt.get(i.id);if(!e?.ex.pistol||!t)return;let n=e.ex.pistol.getWorldPosition(new D),s=t.o.position,r=i.type==="crawler"?.4:1.35;te("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:Dt(n.x*.3,-1,1)}),kr.position.set((n.x+s.x)/2,(n.y+r)/2,(n.z+s.z)/2),kr.lookAt(s.x,r,s.z),kr.scale.set(1,1,Math.hypot(s.x-n.x,r-n.y,s.z-n.z)),kr.material.opacity=.95,yi.position.copy(n),yi.position.z-=.3,yi.material.opacity=1,yi.scale.setScalar(.9),jt(n.x,n.y,n.z-.35,.4,.5,.4),ze=Math.max(ze,.8)},back(i){let e=lt[i];zA(e),e.reset(),eg(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(i){let e=new Ht,t=ti(i.type==="flare"?"p_hagle":"p_"+i.type),n={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a"}[i.type];e.add(t);let s=new pt(nr,Oa(gi,n,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new fn(Rs(gi,n,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare"].includes(i.type)){let a=i.type==="flare",l=ti(a?"flaregun":i.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(a?1.75:1.02),l.rotation.set(a?1.2:.35,0,Math.PI/2),l.position.set(a?.3:.4,a?.5:.47,.1),t.add(l)}let o=new fn(new Pi({map:kA(i.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));o.renderOrder=8,o.position.y=1.25,e.add(o),e.scale.setScalar(1.12),t.rotation.y=b(-.5,.5),e.position.set(yn(i.kol),Gi(yn(i.kol)),ls(i.d)),Be.add(e),Vi.set(i.id,{o:e,d:i,tag:o})},pickup(i){let e=Vi.get(i.id);e&&(Be.remove(e.o),Vi.delete(i.id));let t=i.type,n=[Ba[t][0],Ba[t][2]],s={hagle:`+${Bi().hagle} shells`,rifle:`${Bi().rifle} rounds`,flare:`${Bi().flare} shots. Takes everyone around it`}[t];if(kt(...n),$t([10,15,10]),oi("got",`${["hagle","rifle","flare","kniv"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${Ba[t][2]}">${Ba[t][0]}</b><i>${s||Ba[t][1]}</i>`),t==="liv")te("heal",{rate:1});else if(t==="kaffe")te("slurp");else if(t==="spray"){te("spray");for(let r=0;r<9;r++)jt(Ct+b(-2.4,2.4),b(.4,1.4),b(-3,-.4),b(1.4,2.4),b(.7,1.2),.8,"#eef6fc",b(-1,1),b(-7,-3))}else t==="kniv"?te("shing",{vol:.7}):te("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&te("pump",{vol:.7,delay:.1}),t==="stopp"&&te("pling",{delay:.1})},dropgone(i){let e=Vi.get(i.id);e&&(e.gone=1)},toss(i){let e=Vi.get(i.id);e&&(e.fly=0,e.from=lt.raincoat.o.position.clone()),kt("SHOTGUN INCOMING","#ffb45a",2e3),te("swing",{vol:.5}),te("thud",{vol:.35,delay:.6,rate:1.5})},move(){te("step"+(Math.random()*2|0),{vol:.6})},lightning(){$n.rain&&(Mc=1,te("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){kt("BACK TO WORK","#e0b080",900)},charged(){kt("BACKUP READY","#ff8a6a",2200),Eo("ram",0)||oi("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),te("pling",{rate:1.25})},bus(){rr("ram",1),te("backup",{vol:1.15,rate:1}),Ut.blind("EXPRESS"),$t([30,60,200])},bump(){te("thud",{vol:.3,rate:1.3}),ze=Math.max(ze,1.2),$t(12)},hold(){kt("HOLD THE DOORS","#8ff0dc",3e3),te("pling"),te("hiss",{delay:.3})},board(i){let e=lt[i];e.state="board",e.t=0,kt("ONE ABOARD","#8ff0dc",1200)},cleared(){iw()},boss(i,e){if(e==="enter")pf("boss"),et=Ha("boss"),et.o.scale.setScalar(1.12),et.x=0,et.o.position.set(0,0,-30),et.go("walk"),kt("THE DISPATCHER","#ff6a5a",3600),oi("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),te("roar",{vol:.7}),re("bossbar").hidden=!1;else if(et){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?et.go(t[0],{once:!0,rate:e==="throw"&&i.hp<i.max/2?1.25:e==="windup"?1.6:1}):et.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&te(e==="roar"?"roar":"roar2")}},aim(i,e){sy=i,Ac=e?1.5:1.1,e?kt("HIT HIM!","#ff6a5a",1300):_.told||(_.told=!0,kt("HIT THE TYRES","#ffb52e",3e3),oi("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(i,e){if(!et)return;let t=et.o.position;e==="rifle"?li(t.x,1.9,t.z+.6,b(6,16),5,[0,.4,-.6],1.3):hc(t.x,1.9,t.z+.6,b(-.8,.8),e,"brute"),e!=="rifle"?(et.go("hit",{once:!0,fade:.04,rate:.8}),te("roar2",{vol:.8}),ze=Math.max(ze,4)):te("hit1",{vol:.35})},bossdead(){pf("boss",1),et&&(et.go("die",{once:!0,rate:.7}),et.dead=1,uc(et.o.position.x,et.o.position.z,1.3)),te("roar",{rate:.7}),te("boom",{delay:.5}),re("bossbar").hidden=!0,Cs=.001,kt("SUNRISE","#ffe08a",4e3),Cn("dawn"),Ac=0},leg(i,e){re("fade").classList.add("on"),te("hiss"),bo={n:i,f:e,t:.42}},go(){}},Mc=0,bo=null;function U_(i,e){In.color.set("#ffcf86");let t=(bt.get(i.id)||mn.get(i.id)||et)?.o.position||ae.o.position,n=yn(_.kol);Ct=n,In.position.set(n+.1,1.6,-1.2),In.intensity=95*e,yi.position.set(n+.3,1.5,-1),yi.material.opacity=1,yi.scale.setScalar(e>.8?2.1:1.2),e>.8&&jt(n,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);zr.position.set(n,1.38,-1.1-s/2),zr.scale.set(1,1,s),zr.material.opacity=e>.8?.5:.95}im((i,...e)=>Wa[i]&&Wa[i](...e));var So=.8,_i=0,uf=0,WA=(i,e)=>{let t=n=>Or(n,e+.3,.36)||Or(n,e-.5,.36)||Or(n,e-1.3,.36)||Or(n,e-2.4,.36)||Or(n,e-3.5,.36);if(!t(i))return i;for(let n=1;n<14;n++)for(let s of i>0?[-1,1]:[1,-1]){let r=i+s*n*.3;if(Math.abs(r)<2.8&&!t(r))return r}return i};function XA(i,e,t){let n=ir?ir.x:e&&!["menu","intro"].includes(he)?yn(e.kol):0,s=Ct;he!=="intro"&&(Ct=ir?Ct+Dt(n-Ct,-3.4*i,3.4*i):Ke(Ct,n,26,i),hf=Ke(hf,(Ct-s)/Math.max(i,.001),14,i),ae.o.position.x=Ct,ae.o.position.y=Ke(ae.o.position.y,Gi(Ct)-.008,22,i),ae.o.rotation.set(0,Math.PI-Dt(hf*(ir?.4:.05),-1.3,1.3),Dt(hf*.022,-.22,.22)*-1),ir&&Math.abs(Ct-n)<.05&&(ae.o.visible=!1));let r=e&&he==="play"?e.flares>0||e.shot?"flare":e.rifleAmmo>0?"rifle":e.shells>0?"shotgun":"bat":ae.gun||"bat",o=So<.12&&he!=="menu"&&!ir;r!=="bat"&&!(ae.melee&&ae.busy>0)&&(ae.gun=r),ae.busy>0?ae.busy-=i:he!=="intro"&&(ae.gun=r,he!=="over"&&ae.go(r==="bat"?o?"idle":"walk":"gunwalk",{fade:.16,rate:ir?2:he==="menu"?.8:r!=="bat"&&o?.25:1.1})),Qm.visible=ae.gun==="bat",dc.visible=ae.gun==="shotgun",pc.visible=ae.gun==="rifle",mc.visible=ae.gun==="flare",ae.mx.update(i);{let f=ae.gun!=="bat",u=ae.busy>0;uf=Ke(uf,f?u?-.42:-.68:0,u?26:9,i),Math.abs(uf)>.01&&ae.b.chest.rotateY(uf)}let a=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(he!=="intro")for(let f of at){let u=lt[f];if(u.state==="gone")continue;let d=u.o.position;if(u.state==="ok"){let p=he==="menu",y=p?u.slot*1.35:WA(u.slot+Ct*.22,d.z),g=p?1.35+(u.z0-2.6)*1.2:u.z0;if(d.x=Ke(d.x,y,Or(d.x,d.z-.8,.36)?9:2.4,i),d.z=Ke(d.z,g,2.2,i),u.shootT>0){u.shootT-=i;let m=u.mark?.o.position;if(m){let v=Math.atan2(m.x-d.x,m.z-d.z);v<0&&(v+=2*Math.PI),u.o.rotation.y=Ke(u.o.rotation.y,u.shootT>.3?v:Math.PI,12,i)}u.shootT<=0&&(u.o.rotation.y=Math.PI)}else u.go(a&&u.name!=="cop"?"scared":o?"idle":"walk",{fade:.25,rate:d.z>g+.5?2:1})}else if(u.state==="stab")HA(u,i,u.slot+Ct*.22,u.z0);else if(u.state==="board"){u.t+=i;let p=Ce.o.position.x+1.35,y=Ce.o.position.z+.3,g=p-d.x,m=y-d.z,v=Math.hypot(g,m);u.o.rotation.y=Math.atan2(g,m),u.go("walk",{rate:2.1}),v<.15||u.t>4?(u.state="gone",u.o.visible=!1,te("pling",{vol:.6})):(d.x+=g/v*Math.min(v,2.6*i),d.z+=m/v*Math.min(v,2.6*i))}else u.t+=i;u.ex.knife&&(u.ex.knife.visible=u.state==="stab"),u.ex.pistol&&(u.ex.pistol.visible=u.state!=="stab"),d.y=Gi(d.x)-.008,d.z>11&&(u.o.visible=!1),u.mx.update(i)}let l=e&&e.slow>0?.5:1;for(let f of bt.values()){let u=f.z,d=ls(u.d),p=f.o.position;f.push>0?(f.push-=i,p.z=Ke(p.z,d,14,i)):p.z=d,f.x=Ke(f.x,yn(u.kol)+f.off,7,i);let y=u.side?1-on((u.d-f.d0)/.2):0;if(p.x=f.x+(u.side||0)*4.4*y,p.y=Gi(p.x)-.008,y>0&&Xt.name==="bridge"){let g=(Math.abs(p.x)-5.3)/.85;p.y+=g>0?1.42-g*1.5:1.42*Math.exp(-g*g*2.2),f.o.rotation.x=.55*Math.exp(-g*g*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=i;else if(t){let g=Math.max(.15,(d-f.wz)/Math.max(i,.001)-So);f.v=Ke(f.v??g,g,6,i),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:Dt(f.v/Fm[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=y>.02?-u.side*1.2*y:Dt((Ct-p.x)*.1,-.35,.35)*Dt(u.d,0,1),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(Tn.value*7)),(t||he==="leave")&&f.mx.update(i)}for(let[f,u]of mn){if(u.back!==void 0){u.back+=i/.42;let p=Math.min(1,u.back),y=et?.o.position;if(!y||p>=1){xi("tyre",u.o.position.x,1.2,u.o.position.z,b(-4,4),b(3,6),b(-2,3),!0),te("bounce",{vol:.8}),Be.remove(u.o),mn.delete(f);continue}u.o.position.set(je(u.from.x,y.x,p),.8+Math.sin(Math.PI*p)*1.6+p*.6,je(u.from.z,y.z,p)),u.o.rotation.x-=22*i;continue}u.t+=i;let d=u.o.position;u.gone?d.z+=9*i:d.z=ls(u.z.d),d.x=je(u.x0,yn(u.z.kol??2),on(u.t/.35)),u.gone&&(d.x=u.lx??(u.lx=d.x)),d.y=.6+Math.abs(Math.sin(u.t*5.2))*.7*Math.exp(-u.t*1.3),u.o.rotation.x+=9*i*l,d.z>12&&(Be.remove(u.o),mn.delete(f))}for(let f=Si.length-1;f>=0;f--){let u=Si[f];u.dead+=i;let d=u.o.position;if(u.held&&u.held.state!=="stab"&&ay(u,u.held),u.held){let p=u.held;d.x=Ke(d.x,p.slot+Ct*.22+p.side*.5,11,i),d.z=Ke(d.z,p.z0-.72,11,i),u.o.rotation.y=Ke(u.o.rotation.y,-p.side*.72,12,i),d.y=Gi(d.x)-.008}else if(u.grab!==void 0){let p=u.grab;p?(d.x=Ke(d.x,p.o.position.x+.1,7,i),d.z=Ke(d.z,p.o.position.z-.55,7,i),u.dead>.3&&u.dead<2.4&&Math.random()<i*26&&li(p.o.position.x,.6,p.o.position.z,3,2.6,[0,.6,0]),Math.random()<i*2.5&&Mn(p.o.position.x+b(-.4,.4),p.o.position.z+b(-.4,.4),1.2,0,Math.random()<.6?kf:J_)):d.z+=2*i,u.o.rotation.y=Ke(u.o.rotation.y,0,5,i),d.y=Gi(d.x)-.008}else{let p=Math.exp(-u.dead*4.2);d.x+=u.vx*p*i,d.z+=u.vz*p*i,u.o.rotation.y+=u.spin*p*i,d.y=Gi(d.x)-.008+(u.vy?Math.max(0,u.vy*u.dead-7*u.dead*u.dead):0),u.spray>0&&(u.spray-=i,Math.sin(u.dead*21)>-.35&&li(d.x,Dt(1.5-u.dead*2.2,.2,1.5),d.z-u.dead*.8,u.jet?3:2,u.jet||2.6,[0,1,0]))}u.mx.update(i),(d.z>11||u.dead>14)&&(Si.splice(f,1),hi(u))}for(let[f,u]of Vi){if(u.o.position.x=yn(u.d.kol),u.o.position.z=u.gone?u.o.position.z+_i:ls(u.d.d),u.o.position.y=Gi(u.o.position.x),u.fly<1){u.fly=Math.min(1,u.fly+i/.6);let d=u.fly;u.o.position.x=je(u.from.x,u.o.position.x,d),u.o.position.z=je(u.from.z,u.o.position.z,d),u.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=Dt(1-u.o.position.z*.075,1,2.6);u.tag.scale.set(1.5*d,.328*d,1),u.tag.position.y=1.05+.2*d,u.tag.material.opacity=u.gone?0:1}u.o.position.z>9&&(Be.remove(u.o),Vi.delete(f))}if(et){let f=e&&e.boss;f&&(et.x=Ke(et.x,yn(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,i),et.o.position.set(et.x,0,Math.min(1.2,ls(f.d)-.5)),et.o.rotation.y=Dt((Ct-et.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<i*14&&(ze=Math.max(ze,1.8),te("thud",{vol:.4}))),et.mx.update(i)}Ac-=i,Ur.material.opacity=Ke(Ur.material.opacity,Ac>0?.55+.35*Math.sin(Tn.value*22):0,14,i),Ur.visible=Ur.material.opacity>.02,Ur.position.set(yn(Math.max(0,sy)),.06,-6.5);let c=e&&e.bus,h=Ut.o;if(c&&t){let f=c.t,u=Dt(f/ki,0,1),d=f<ki?je(17,1.5,u):qu(f);h.visible=!0;let p=f<ki?2.35*(u<.62?1:1-on((u-.62)/.38)):0;h.position.set(0,p,d-3.2),h.rotation.set(0,Math.PI+(f<ki?0:1.32*on((f-ki)/330)),0),Ut.lights(!0,!0),f>ki&&!Ut.hit&&(Ut.hit=!0,ze=11,uc(0,-2,.7)),f>ki&&(ze=Math.max(ze,4),Math.random()<.8&&jt(b(-3,3),.4,d-2,b(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&jt(b(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else he!=="intro"&&(h.visible=!1,Ut.hit=!1)}function qA(i){for(let e of Wi)e.z+=i;for(let e=Wi.length-1;e>=0;e--)Wi[e].z>12&&Wi.splice(e,1);for(let e of Si)e.o.position.z+=i;for(let e of at)lt[e].state==="taken"&&(lt[e].o.position.z+=i);for(let e of wo)e.life>0&&(e.o.position.z+=i);for(let e of vc)e.life>0&&(e.o.position.z+=i);if(he!=="intro")for(let e of Xi)e.o.position.z+=i;et?.dead&&(et.o.position.z+=i),Us.visible&&!(_&&he!=="intro"&&!_.done&&Ce.stop)&&(Us.position.z+=i)}var Ya="in",Ue=0,Ds=0,jn=null,Hr=[],Cf={},dt=(i,e,t)=>{!Cf[i]&&Ue>=e&&(Cf[i]=1,t())},Vt=(i,e)=>{re("cap").innerHTML=i||"",re("cap").className=i?"on"+(e?" big":""):""},Jt={hit:8.35,out:9.25,up:14.4,end:17.6};function ly(){qa=!1,Ya="in",he!=="menu"&&Uf(),xo(0),Lo("city"),Ic(),he="intro",Ue=0,Ds=11,Cf={},Hr.forEach(hi),Hr=[],["title2","scream","hurt"].forEach(i=>re(i).classList.remove("on")),re("bossbar").hidden=!0,Pc(),document.body.classList.remove("playing"),document.body.classList.add("film"),os(),Cn("quiet");for(let i of at)lt[i].o.visible=!1;ae.o.visible=!1,Ut.o.visible=!0,Ut.o.position.set(0,0,0),Ut.o.rotation.set(0,Math.PI,0),Ut.blind("13 CENTRUM"),Gr=!0,jn&&hi(jn),jn=Ha("walker"),jn.mesh.material=vi.walker[2],jn.o.position.set(.2,0,-92),jn.go("idle"),Xi.length=0,W_(b(30))}function YA(){if(Ya==="out")return JA();let i=Et.aspect<.8,e=Ue;if(e<5.4){let n=on(e/5.4);return gn.set(je(3.9,2,n),je(3.4,1.15,n),je(-15,-9.6,n)),bn.set(0,1.9,-2.5),i?52:38}if(e<Jt.hit)return gn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),bn.set(.05,1.45,-16),i?62:48;if(e<Jt.up){let n=on((e-Jt.out)/5);return gn.set(je(2.5,1.7,n)*(i?1:1.2),je(.5,.95,n),je(-6,i?-5.7:-5,n)),bn.set(i?-.02:-.5,je(1.7,1.42,n),-.6),i?je(50,55,n):42}let t=on((e-Jt.up-.7)/(Jt.end-Jt.up-.7));return Mf(0),gn.lerp(Mi.set(.95,1.75,2),1-t),bn.lerp(Mi.set(-.1,1.15,-9),1-t),je(i?56:44,wc,t)}var cy=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],KA=["butcher","bouncer","cop","hunter","punk"];function $A(i){Ue<Jt.out||Ue>=Jt.up||at.forEach((e,t)=>{let n=lt[e],s=n.o.position,[,r,o]=cy[t],a=t===0&&Et.aspect>=.8?[2.25,0,.2]:r;if(Ue<o+(t===1&&Et.aspect>=.8?.75:0))return;let l=a[0]-s.x,c=a[2]-s.z,h=Math.hypot(l,c),f=2.95;if(h>.06){let u=Math.min(h,1.75*i);s.x+=l/h*u,s.z+=c/h*u,h>.3&&(f=Math.atan2(l,c)),n.go("walk",{fade:.2,rate:1.5})}else n.go(KA.includes(e)?"idle":"scared",{fade:.35});f<0&&(f+=2*Math.PI),n.o.rotation.y=Ke(n.o.rotation.y,f,7,i)})}function ZA(i){if(Ya==="out")return jA(i);Ue+=i,ef(Ue),$A(i);let e=Ut.o;if(dt("c1",.7,()=>Vt("<i>23:47</i>Line 13. Last departure.")),dt("c2",5,()=>Vt()),dt("c3",5.7,()=>Vt("Someone is standing in the road.")),dt("br",7.15,()=>{Vt(),te("brake"),te("horn",{vol:.7})}),Ue>7.15&&Ue<Jt.hit&&(Ds=Ke(Ds,6.5,1.6,i)),dt("hit",Jt.hit,()=>{te("crash"),te("hit0"),re("black").classList.add("cut"),$t([60,40,200]),Ds=0,hi(jn),jn=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),Xi.push({o:e,dz:-3.6}),Bf(),Mn(.4,-3.6,2.6),Mn(-.3,-5,1.8)}),dt("sc",Jt.out,()=>{re("black").classList.remove("cut"),ae.o.visible=!0,ae.o.position.set(.55,0,-1.7),ae.o.rotation.y=-.05+Math.PI,ae.o.rotation.y=.25+Math.PI,ae.o.rotation.y=Math.PI*0+.18+Math.PI,ae.o.rotation.y=2.85,ae.go("ready",{once:!0,rate:1e-4}),te("hiss",{vol:.8}),at.forEach((t,n)=>{let s=lt[t];s.o.visible=!0,s.o.position.set(...cy[n][0]),s.go("idle",{from:n*.3})})}),dt("bl",10.3,()=>{Ut.blind("LAST BUS"),te("pling")}),dt("c4",10.9,()=>Vt("Everybody off.",1)),dt("bat",11.5,()=>{ae.go("ready",{once:!0,rate:.75}),te("swing",{vol:.4,delay:.9,rate:.8})}),dt("c5",12.7,()=>Vt("Stay behind me.",1)),dt("c7",Jt.up+.7,()=>Vt("Hold the line!",1)),dt("c6",Jt.up,()=>{Vt(),ae.go("idle",{fade:.4}),ae.o.position.set(.1,0,Co-.5),ae.o.rotation.y=Math.PI,at.forEach(t=>lt[t].o.position.set(lt[t].slot*1.5,0,lt[t].z0+.8)),Hr=[[-1.6,-13,"walker"],[.7,-15.5,"walker"],[2.2,-19,"runner"],[-.5,-21,"brute"],[-2.6,-23,"walker"],[1.4,-26,"walker"]].map(([t,n,s],r)=>{let o=Ha(s);return o.o.position.set(t,Gi(t),n),vi[s]&&(o.mesh.material=vi[s][r%vi[s].length]),o.go(s==="runner"?"idle":"walk",{from:r*.17}),o}),te("moan1",{vol:.5}),te("moan2",{vol:.4,delay:.7})}),Ue<Jt.hit)_i=Ds*i,e.position.y=.012*Math.sin(Ue*23),e.rotation.x=Ue>7.15?.018:0,jn&&(jn.o.position.z+=_i,Ue>5.4&&Ue<5.5&&(jn.o.position.z=-34),jn.mx.update(i)),hs.position.set(0,1.1,-4.8),hs.target.position.set(0,.7,-20),hs.intensity=150;else{_i=0,hs.intensity=0,ae.c.ready.timeScale<.01&&(ae.c.ready.time=0);let t=on((Ue-Jt.up)/2.4);Ue>Jt.up&&(ae.o.position.x=Ke(ae.o.position.x,0,3,i),ae.o.position.z=Ke(ae.o.position.z,Co,3,i),at.forEach(n=>{let s=lt[n];s.o.position.x=Ke(s.o.position.x,s.slot,3,i),s.o.position.z=Ke(s.o.position.z,s.z0,3,i),s.o.rotation.y=Ke(s.o.rotation.y,Math.PI,5,i),s.go("walk",{fade:.3})}),ae.o.rotation.y=Ke(ae.o.rotation.y,Math.PI,5,i));for(let n of Hr)n.mx.update(i),n.o.position.z+=.5*i;at.forEach(n=>lt[n].mx.update(i));for(let n of at)lt[n].o.position.y=0}Ut.lights(Ue<Jt.hit||Math.sin(Ue*13)>-.2,Ue>Jt.hit),Ue>=Jt.end&&sg()}var Ie={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},Bn=[],Xm=null;function hy(i){if(!B_)return i();Ya="out",Xm=i,qa=!1;let e=_?{..._.folk}:{};xo(0),Lo("base"),Ic(),he="intro",Ue=0,Ds=12.4,Cf={},Hr.forEach(hi),Hr=[],Ce.o.visible=!1,Us.visible=!1,Xi.length=0,Bf(),["title2","scream","hurt","slam","got"].forEach(t=>re(t).classList.remove("on")),re("bossbar").hidden=!0,Pc(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),os(),Qu("out"),Cn("quiet");for(let t of at)lt[t].o.visible=!1,lt[t].here=e[t]!=="lost";ae.o.visible=!1,ae.gun="bat",Qm.visible=!0,dc.visible=pc.visible=mc.visible=!1,Ut.o.visible=!0,Ut.o.position.set(0,0,0),Ut.o.rotation.set(0,Math.PI,0),Ut.blind("SAFE ZONE"),Xt.root.position.z=-62,Xt.leaf[0].position.x=-3.3,Xt.leaf[1].position.x=3.3,Gr=!0,re("black").classList.remove("cut"),Bn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,n,s],r)=>{let o=Ha("soldier");return o.mesh.material=vi.soldier[0],o.o.position.set(t,0,n),o.o.rotation.y=s,o.o.visible=!1,o.home=[t,n,s],o.wear("rifle",a=>{let l=new Ht,c=ti("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),a.b.chest.add(l),l}),o.eyes=o.wear("eyes",a=>{let l=new Ht;for(let c of[-1,1]){let h=new fn(Rs(gi,"#ffd24a",1));h.scale.set(.046,.046,1),h.position.set(c*.0345,.106,.09),l.add(h)}return a.b.head.add(l),l}),o.eyes.visible=!1,o.go("idle",{from:r*.41}),o})}function JA(){let i=Et.aspect<.8,e=Ue,t=Xt.root.position.z;if(e<Ie.road){let s=on(e/Ie.road);return gn.set(je(4.4,2.7,s),je(.9,1.9,s),je(-17,-11.5,s)),bn.set(-.2,1.7,-2),i?54:40}if(e<Ie.gate){let s=on((e-Ie.road)/(Ie.gate-Ie.road));return gn.set(je(i?1.2:3.4,.5,s),je(3.6,5.4,s),je(12.5,9.5,s)),bn.set(0,je(3.4,3,s),-16),i?60:44}if(e<Ie.yard){let s=on((e-Ie.gate)/(Ie.yard-Ie.gate));return gn.set(je(1.1,.35,s),je(2.3,1.75,s),je(-13.2,-10.9,s)),bn.set(.2,1.3,-2),i?54:40}if(e<Ie.shut){let s=on((e-Ie.yard)/(Ie.shut-Ie.yard));return gn.set(je(1.9,1.6,s),je(2.1,1.95,s),je(-7.4,-6.6,s)),bn.set(i?.5:.9,2.3,16),i?58:44}if(e<Ie.face){let s=Bn[1].o.position,r=on((e-Ie.shut)/(Ie.face-Ie.shut));return gn.set(s.x-.55,1.58,s.z-je(1.55,.92,r)),bn.set(s.x+.02,1.69,s.z),i?40:30}let n=on((e-Ie.face)/(Ie.all-Ie.face));return gn.set(je(-.6,.2,n),je(3.3,2.6,n),je(-15.5,-12.2,n)),bn.set(.3,1,-3),i?62:46}function jA(i){Sn.toneMappingExposure=Ke(Sn.toneMappingExposure,Ue<Ie.gate?1.16:Ue<Ie.yard+1.5?1.75:Ue<Ie.shut?1.15:1.05,Ue<Ie.gate+.1?40:1.6,i),Ue>Ie.gate&&Ue<Ie.gate+.1&&(Sn.toneMappingExposure=1.75),Ue+=i,ef(Ue,"out");let e=Ut.o,t=Xt,n=Ue>=Ie.gate,s=at.filter(o=>lt[o].here),r=(o,a,l,c)=>{let h=Math.atan2(a-o.position.x,l-o.position.z)-o.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),o.rotation.y+=h*(1-Math.exp(-c*i))};if(_i=0,hs.intensity=0,t.wave(Tn.value),dt("o1",.8,()=>Vt("<i>06:12</i>One bus made it out of Oslo.")),dt("o2",4.7,()=>Vt()),dt("o3",Ie.road+.5,()=>Vt("The army base. They say it is safe.")),dt("o4",Ie.gate-.3,()=>Vt()),!n){let o=Ue<5.6?12.4:Math.max(0,12.4-(Ue-5.6)*7.8);Ds=Ue>9?Ke(Ds,4.2,2.2,i):o,t.root.position.z+=Ds*i,e.position.y=Ds>1?.012*Math.sin(Ue*23):0,e.rotation.x=Ue>5.6&&Ue<7.3?.012:0;let a=on((Ue-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a}if(dt("o5",6,()=>te("brake",{vol:.35,rate:.8})),dt("o6",7.2,()=>te("metalgate",{vol:.8})),dt("gu",Ie.road,()=>Bn.slice(0,2).forEach((o,a)=>{o.o.visible=!0,o.o.position.set(a?4.6:-4.6,0,-13.6),o.o.rotation.y=a?-.25:.25})),dt("yard",Ie.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),te("hiss"),ae.o.visible=!0,ae.o.position.set(.55,0,-2.2),ae.o.rotation.y=Math.PI,ae.go("idle"),s.forEach((o,a)=>{let l=lt[o];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][a],0,[-1.4,-1.1,.2][a]),l.o.rotation.y=Math.PI,l.go("idle",{from:a*.7})}),Bn.forEach(o=>{o.o.visible=!0,o.o.position.set(o.home[0],0,o.home[1]),o.o.rotation.y=o.home[2]})}),dt("sa",Ie.gate+.9,()=>Bn.slice(0,4).forEach((o,a)=>o.go("salute",{once:!0,rate:.92+.05*a}))),dt("o7",Ie.gate+1.3,()=>Vt(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),dt("id",Ie.gate+4,()=>Bn.slice(0,4).forEach(o=>o.go("idle",{fade:.3}))),dt("o8",Ie.gate+3.4,()=>Vt("You are safe now.",1)),dt("o9",Ie.yard,()=>{Vt(),Bn.forEach((o,a)=>{o.o.visible=a>4})}),Ue>Ie.yard&&Ue<Ie.shut){let o=(1-on((Ue-Ie.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o,ae.o.position.set(.55,0,-4.1);for(let a of[ae.o,...s.map(l=>lt[l].o)])Ue>Ie.yard+.5&&r(a,0,24,3.2)}if(dt("g2",Ie.yard+.25,()=>te("metalgate",{vol:1})),dt("g3",Ie.yard+2.75,()=>{te("clang",{vol:.9,rate:.6}),te("thud",{vol:1,rate:.6}),ze=2.5,$t(60)}),dt("o10",Ie.yard+1.4,()=>Vt("Who shut the gate?")),dt("o11",Ie.shut-.15,()=>Vt()),dt("turn",Ie.shut,()=>{Bn.forEach((o,a)=>{o.o.visible=!0,o.mesh.material=vi.soldier[1],o.eyes.visible=!0,a%3!==1&&(o.ex.rifle.visible=!1)}),Bn[1].o.rotation.y=-.35}),Ue>Ie.shut&&Ue<Ie.face){let o=Bn[1],a=on((Ue-Ie.shut-.35)/1.25);o.o.rotation.y=je(-.35,-2.75,a)}if(dt("mo",Ie.shut+.9,()=>te("moan1",{vol:.8,rate:.75})),dt("all",Ie.face,()=>{te("roar",{vol:.5}),ae.o.position.set(.45,0,-3.6),ae.o.rotation.y=Math.PI,ae.go("ready",{once:!0,rate:.9}),s.forEach((o,a)=>{let l=lt[o];l.o.position.set([1.55,-.55,.75][a],0,[-2.2,-2,-1.3][a]),l.o.rotation.y=Math.PI+[.4,-.4,0][a],l.go("scared",{from:a*.3})}),Bn.forEach((o,a)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][a];o.o.position.set(l,0,c),o.o.rotation.y=Math.atan2(.4-o.o.position.x,-2.6-o.o.position.z),o.ex.rifle.visible=!1,o.go("walk",{from:a*.23,rate:.9})}),te("moan2",{vol:.6})}),Ue>Ie.face)for(let o of Bn){let a=o.o.position,l=Math.hypot(.4-a.x,-2.6-a.z);l>1.7&&(a.x+=(.4-a.x)/l*.62*i,a.z+=(-2.6-a.z)/l*.62*i)}dt("o12",Ie.face+.9,()=>Vt("Everybody back on the bus.",1)),dt("ho",Ie.all-.5,()=>{te("horn",{vol:.8})}),dt("bl",Ie.all,()=>{Vt(),re("black").classList.add("cut"),te("engine",{vol:.7,rate:1.1}),te("slam1",{vol:.8})}),dt("o13",Ie.all+.5,()=>Vt("<i>Now running</i>NIGHT BUS",1)),ae.mx.update(i),s.forEach(o=>lt[o].mx.update(i)),Bn.forEach(o=>{o.o.visible&&o.mx.update(i)}),Ut.lights(Ue<Ie.gate||Ue>Ie.face,Ue>Ie.gate),Ue>=Ie.end&&sg()}function QA(){nc(.4),re("black").classList.remove("cut"),Vt(),Bn.forEach(hi),Bn=[],Ut.o.visible=!1;for(let e of at)lt[e].o.visible=!0;document.body.classList.remove("film"),Ya="in";let i=Xm;Xm=null,he="leave",i()}function sg(){if(he!=="intro")return;if(Ya==="out")return QA();nc(Ue<Jt.end?.3:.9),re("black").classList.remove("cut"),Vt(),jn&&(hi(jn),jn=null),Hr.forEach(hi),Hr=[],document.body.classList.remove("film");try{localStorage.setItem(rg+"intro","1")}catch{}let i=Ue<Jt.end;Ec(0,null,0,!i),Rc(at,"On board tonight")}var rg="nis-",Eo=(i,e)=>{try{let t=localStorage.getItem(rg+i);return t===null?e:JSON.parse(t)}catch{return e}},rr=(i,e)=>{try{localStorage.setItem(rg+i,JSON.stringify(e))}catch{}},Wt={run:Eo("run",{})||{},done:!!Eo("done",!1),diff:Dt(Eo("diff",1)|0,0,2)};Eo("pace",0)!==3&&(Wt.run={},rr("run",{}),rr("pace",3));var ff=Eo("lvl",{})||{},bc=0,ew=null,og=!1,df=null,tw=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function Ec(i,e,t,n){os(),ew=e,bc=t,xo(i,e?{...e}:null,t,Wt.diff),qa=!1,Lo(_.theme),Ic(),document.body.classList.remove("film"),Xi.length=0,Ce.stop=!1,Ce.come=0,Ef(),Is.length=0,re("bossbar").hidden=!0,re("fade").classList.remove("on"),["scream","hurt"].forEach(s=>re(s).classList.remove("on")),bf="",fc=0,ze=0,bo=null,Ac=0,Pc(),Cn("game",_.L.song),tf(0),Xa=0,he="play",Ut.o.visible=!1,i!=="night"?(Ce.o.visible=!0,Ce.o.position.set(n?-4:-3.5,0,n?3.5:8.5),Ce.o.rotation.set(0,Math.PI-.2,0),Ce.blind("LAST BUS"),Ce.lights(!1,!0),Ce.wreck=!0,Xi.push({o:Ce.o,dz:-3.6}),n?(Gr=!1,oi("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(he="play",Ym=0,re("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${tw[i]||"Nothing gets past."}</i>`,qm(`${i+1} ${_.L.name}`),oi("title2"),Gr=!0)):(Ym=0,re("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',qm("NIGHT BUS"),oi("title2"),Gr=!0),ju(_.L.song)}var qm=i=>ic(re("t2"),Math.max(70,vo(i)+6),11,e=>ri(e,i,3,2)),Ym=9;function nw(){let i=_;if(!i||i.lv==="night")return;let e=-(i.L.len-i.road)-.4;if(i.L.boss){Xt.gate&&(Xt.gate.position.z=Math.min(-26,e-26)),i.phase==="dawn"&&!Ce.stop&&(Ce.stop=!0,Ce.wreck=!1,Xi.length=0,Ce.o.visible=!0,Ce.o.position.set(-2.8,0,34),Ce.o.rotation.set(0,Math.PI,0),Ce.blind("13 HOME"),Ce.come=1,te("horn",{delay:1.2})),Ce.come&&(Ce.o.position.z=Ke(Ce.o.position.z,-.6,1.25,.016),Ce.lights(!0,!1));return}!Ce.stop&&e>-52&&(!Ce.wreck||Ce.o.position.z>11)&&(Ce.stop=!0,Ce.wreck=!1,Xi.length=0,Ce.o.visible=!0,Ce.o.rotation.set(0,Math.PI,0),Ce.come=0,Ce.blind(i.lv+2+" "+Rr[i.lv+1].name),Us.visible=K_(),Us.rotation.y=Math.PI/2),Ce.stop&&(Ce.o.position.set(Xt.name==="bridge"?-4.15:-4.3,0,e),Us.position.set(-6.4,.13,e+5.8),Ce.lights(!0,!0))}function iw(){he="leave",qa=!0,document.body.classList.remove("feasting","rage"),af(),ei=0,ae.busy=0,ae.gun="bat",ir={x:Ce.o.position.x+1.5},document.body.classList.remove("playing");let i=_;i.rec=!1,te("hiss",{delay:1.2}),te("engine",{delay:1.3,rate:1.1}),i.L.boss?Cn("dawn"):Cn("stop")}function sw(i){if(ei+=i,ei>1.5){let e=Ce.o,t=Math.min(17,(ei-1.5)*7.5);e.position.z-=t*i,e.position.x=Ke(e.position.x,-.9,1.1,i),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Ce.lights(!0,!1);let n=e.position.z-5;for(let[s,r]of[...bt])r.o.position.z>n&&Math.abs(r.o.position.x-e.position.x)<1.9&&(Wa.kill(r.z,"bus",!1),te("hit1",{vol:.6}),ze=Math.max(ze,2.5))}if(ei>(_.L.boss?5.4:4.3)){if(!_.L.boss)return Km(!0);let e=_;Wt.done=!0,rr("done",!0),hy(()=>{nm(e),Km(!0)})}}function rw(){he="over",document.body.classList.remove("feasting","rage"),ei=0,ae.busy=9,ae.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Cn("over")}function Km(i){let e=_,t=e.lv,n=t==="night",s=(n?"night":"trip")+e.diff,r=Wt.run[s]?.p||0;i&&((t===2||t===3)&&(k_(),Qu("out")),t<4?ju(Rr[t+1].song):(Wt.done=!0,rr("done",!0))),bc+=e.score;let o=n?e.score:bc;e.rec=o>r,e.rec&&(Wt.run[s]={p:o,s:n?e.leg:Math.min(5,t+1+(i?1:0)),w:i&&t===4},rr("run",Wt.run));let a=at.filter(m=>e.folk[m]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,h=ff[c],f=i||n;f&&(ff[c]={b:Math.max(h?.b||0,e.score),n:(h?.n||0)+1,t:(h?.t||0)+e.score},rr("lvl",ff));let u=ff[c],d=f&&h&&e.score>h.b,p=n?"NIGHT":"LEVEL",y=e.rec&&r>0,g=[n?["PLACES",e.leg]:["PASSENGERS",a+"/3"],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...n?[["TIME",l]]:[],...u?[d?[`NEW ${p} BEST`,u.b,"new","gap"]:[`BEST ${p} RUN`,u.b,"","gap"],[`AVG ${p} RUN`,Math.round(u.t/u.n)]]:[],...n?[]:[["TRIP TOTAL",bc,"","gap"],[y?"NEW BEST TRIP":"BEST TRIP",Math.max(r,o),y?"new":""]]];vn={at:0,shown:0,place:n?"NIGHT BUS":`${t+1} ${e.L.name}`,word:i?t===4?"SHIFT OVER":"ALL ABOARD":n?"END OF SHIFT":"LINE LOST",won:i,score:e.score,rows:g,rec:g.some(m=>m[2]==="new")},re("board").setAttribute("aria-label",[vn.place,vn.word,"Score "+vn.score,...vn.rows.map(m=>m.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(vn.shown=vn.rows.length),he=i?"ticket":"overmenu",ei=0,To=i,cs=t,Lc("ticket"),$m(),requestAnimationFrame($m)}var vn=null;function $m(){let i=re("board"),e=vn;if(!e||!i.clientWidth)return;let t=121,n=e.rows.filter(a=>a[3]).length,s=56+e.rows.length*9+n*5+1,r=a=>(l,c,h)=>{for(let f=0;f<9;f++)a(l*3+f%3,c*3+(f/3|0),h)},o=47;ic(i,t,s,a=>{ri(a,e.place,3,3,"#ffb52e"),ri(a,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),ri(r(a),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,h,f],u)=>{if(o+=f?14:9,u>=e.shown)return;let d=h==="new";ri(a,l,3,o,d?"#8ff0dc":"#b9812a"),ri(a,c,t-3-vo(String(c)),o,d?"#8ff0dc":"#ffe2a0")})})}function ow(i){!vn||vn.shown>=vn.rows.length||(vn.at+=i,vn.at>.3+vn.shown*.13&&(vn.shown++,te("click",{vol:.35}),$m(),vn.shown===vn.rows.length&&vn.rec&&te("pling",{vol:.7})))}var To=!1,cs=0,aw={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"One time in five he hits back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 3 shells, 3 flares."},uy=0,If=null;function Rc(i,e){he==="play"&&(Df(16),he="cards",_.paused=!0,uy=performance.now(),Cn("pause"),If=["title2","scream"].filter(t=>re(t).classList.contains("on")),If.forEach(t=>re(t).classList.remove("on")),re("deck").className="n"+i.length,re("deck").innerHTML=i.map((t,n)=>`<li style="--c:${zf[t]};--i:${n};--r:${i.length>1?(n-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><b>${Va[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${aw[t]}</p></div></li>`).join(""),re("dealt").textContent=e,re("cards").className="on",document.body.classList.add("dealing"),i.forEach((t,n)=>{te("swing",{vol:.8,rate:.8+.1*n,delay:.08+.13*n}),te("thud",{vol:.3,rate:1.7,delay:.42+.13*n})}),$t([12,120,12,120,12]))}function ag(){if(!(he!=="cards"||performance.now()-uy<650)){os(),te("swing",{vol:.6,rate:1.2}),re("cards").className="off",setTimeout(()=>{he!=="cards"&&(re("cards").className="")},320),document.body.classList.remove("dealing"),he="play",_.paused=!1,Xa=0,Pc(),Cn("game",_.L.song);for(let i of If||[])oi(i);If?.includes("title2")&&qm(_.lv==="night"?"NIGHT BUS":`${_.lv+1} ${_.L.name}`)}}function lw(){let i=_;if(To&&cs!=="night"){if(cs>=4)return Nf();let e={};for(let s of at)e[s]=i.folk[s]==="lost"?"lost":"ok";df=Wu(e);let{charge:t,combo:n}=i;Ec(cs+1,e,bc,!1),df&&Rc([df],"New on board"),df=null,_.charge=t,_.combo=_.bestCombo=n,n>=5&&kt(n+" IN A ROW","#8ff0dc",2200)}else Uf(),Ec(cs==="night"?"night":0,null,0,!1),Rc(at,"On board tonight")}var Lf="",Nm=0;function cw(i,e){for(let g of Is)g.l-=e*1e3;for(;Is.length&&Is[0].l<=0;)Is.shift();if(!re("sign").clientWidth)return;let t=re("sign"),n=Dt(Math.round(t.clientWidth/2.3),110,210),s=String(i.score).padStart(4,"0"),r=i.combo>1?"X"+i.combo:"",o=Is[Is.length-1],a=i.goreUntil>i.elapsed,l=a?"GOREFEAST "+Sf:i.lv==="night"?Rr.find(g=>g.theme===i.theme).name:i.phase==="hold"?"HOLD THE DOORS":i.phase==="boss"?"THE DISPATCHER":i.phase==="dawn"?"SUNRISE":i.lv===4?"END OF THE LINE":"NEXT: "+Rr[i.lv+1].name,c=o?o.t:l,h=o?o.c:a?Math.sin(Tn.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,u=n-f-(r?vo(r)+5:1),d=vo(c),p=Math.max(0,Math.floor((u-d)/2));d>u?(Nm+=e*34,p=-Math.floor(Nm%(d+18))):Nm=0;let y=[n,s,r,c,h,p,Math.floor(t.clientWidth)].join("|");y!==Lf&&(Lf=y,ic(t,n,11,g=>{ri((m,v,E)=>m>=f&&m<f+u&&g(m,v,E),c,f+p,2,h),d>u&&ri((m,v,E)=>m>=f&&m<f+u&&g(m,v,E),c,f+p+d+18,2,h),ri(g,s,2,2,"#ffe2a0"),r&&ri(g,r,n-vo(r)-2,2,i.combo>=10?"#8ff0dc":"#ffb52e")}))}var Pf={},Dm=(i,e)=>{Pf[i]!==e&&(Pf[i]=e,re(i).innerHTML=e)},bf="",Sf=0;Tm(re("feast"),i=>{i<0?(te("gore1",{vol:.9}),ze=Math.max(ze,4),$t(40),Hm(2)):(ze=Math.max(ze,2.2),i%2===0&&te("splat"+(i/2%3|0),{vol:.55,rate:.8+i*.04,pan:(i-4)*.12}))});function hw(i,e){i.killTimes.length>1&&rf(),i.combo>=88&&i.combo%50>=38&&rf(j_((Math.floor(i.combo/50)+1)*50),"gold"),cw(i,e),re("prog").style.transform=`scaleX(${Dt(i.phase==="walk"?i.road/i.L.len:1,0,1)})`,re("dot").style.left=100*Dt(i.phase==="walk"?i.road/i.L.len:1,0,1)+"%",Dm("folk",at.map(s=>`<svg viewBox="0 0 20 30" class="${i.folk[s]}" style="--c:${zf[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),Dm("ammo",(i.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(i.slow>0?`<em class="kaffe">${Math.ceil(i.slow/1e3)}s</em>`:""));let t=i.flares>0?"flare":i.rifleAmmo>0?"rifle":i.shells>0?"shotgun":"bat",n=t==="flare"?i.flares:t==="rifle"?i.rifleAmmo:t==="shotgun"?i.shells:0;t!==bf&&(t==="bat"&&bf&&!i.over&&he==="play"&&(kt("OUT OF AMMO","#ff6a5a",1100),te("click",{vol:.8,rate:.7})),bf=t,oi("gun")),re("gun").className=re("gun").className.replace(/\b(rifle|shotgun|flare|bat|last)\b/g,"").trim()+" "+t+(n&&t!=="flare"&&n<=(t==="rifle"?4:1)?" last":""),Dm("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat"}[t]}">`+(n?`<div><strong>${n}</strong><span>${Array.from({length:t==="rifle"?Bi().rifle:t==="flare"?Bi().flare:Bi().max},(s,r)=>`<i class="${r<n?"on":""}"></i>`).join("")}</span></div>`:"")),re("fill").style.transform=`scaleY(${i.charge/18})`,re("busBtn").classList.toggle("full",i.charge>=18),i.boss&&(re("bosshp").style.transform=`scaleX(${i.boss.hp/i.boss.max})`),document.body.classList.toggle("slow",i.slow>0),document.body.classList.toggle("feasting",i.goreUntil>i.elapsed)}function Zm(){let i=re("logo");i&&i.clientWidth&&ic(i,65,28,e=>{ri((t,n,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,n*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),ri(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var Sc=!1,uw={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},Ro=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],or=Eo("met",{})||{},fw=i=>i==="bride"||i==="groom"?"couple":i,Jm=!1,pf=(i,e=0)=>{i=fw(i),!(!Ro.some(t=>t[0]===i)||e===0&&or[i]!==void 0)&&(or[i]=(or[i]||0)+e,Jm=!0)},dw=()=>{Jm&&(Jm=!1,rr("met",or))};function fy(){re("lib").hidden=!1,re("lib").scrollTop=0,re("libN").textContent=`${Ro.filter(i=>or[i[0]]!==void 0).length} of ${Ro.length} met`,re("shelf").innerHTML=Ro.map(([i,e,t,n,s,r,o,a])=>{let l=or[i]!==void 0;return`<li class="${l?"":"un"}${t==="LEGENDARY"?" leg":""}" style="--c:${uw[t]}"><div class="ph" style="background-image:url(assets/bg_${i}.webp)"><img src="assets/mon_${i}.webp" alt="" loading="lazy">${l?"":"<u>?</u>"}</div><div class="tx"><em>${t}</em><b>${l?e:"NOT MET YET"}</b>${l?`<dl><dt>Speed</dt><dd><s style="--n:${s}"></s></dd><dt>Hits to kill</dt><dd>${r}</dd><dt>Points</dt><dd>${o}</dd><dt>Killed</dt><dd>${or[i]}</dd></dl><p>${a}</p><i>${n}</i>`:`<p>Look out for it here:</p><i>${n}</i>`}</div></li>`}).join("")}var lg=()=>{re("lib").hidden=!0};function Lc(i){dw(),cg.forEach(s=>s()),og=!0,i==="ticket"&&["slam","got"].forEach(s=>re(s).classList.remove("on"));let e=i==="ticket",t=i==="pause",n=i==="menu";re("board").hidden=!e,re("head").hidden=e,re("best").hidden=!n,re("nightB").hidden=!n||!Wt.done,re("libB").hidden=!n,re("libB").querySelector("span").textContent=`${Ro.filter(s=>or[s[0]]!==void 0).length} of ${Ro.length} met`,re("hint").hidden=!t&&!(n&&Sc),re("crew").hidden=re("hint").hidden,document.body.classList.toggle("helping",n&&Sc),re("crew").innerHTML=(t?"<em>On board</em>":"<em>Three of these get on. If you lose someone, one new face joins at the next stop.</em>")+FA(t?at.filter(s=>_.folk[s]!=="lost"):Cr),re("help").hidden=!n,re("help").textContent=Sc?"Close":"How to play",re("resume").hidden=!t,re("toMenu").hidden=n,re("go").hidden=t,re("go").querySelector("b").textContent=n?"NEW GAME":To?cs===4?"BACK TO MENU":"NEXT STOP":cs==="night"?"TRY AGAIN":"NEW GAME",re("go").querySelector("span").textContent=n?"From stop 1":To&&cs<4?Rr[cs+1].name:!To&&cs!=="night"?"From stop 1":"",e&&To&&cs===4&&(re("toMenu").hidden=!0),re("toMenu").querySelector("span").textContent=t||e&&To?"Ends this trip":"";{let s=Wt.run["trip"+Wt.diff];re("best").textContent=s?`Best trip on ${Ql[Wt.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${Ql[Wt.diff].name} yet`}re("diff").hidden=!n;for(let s of re("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===Wt.diff);re("nightB").disabled=!Wt.done,re("nightB").querySelector("span").textContent=Wt.done?Wt.run["night"+Wt.diff]?"Best "+Wt.run["night"+Wt.diff].p:"Endless":"Finish the line first",re("menu").className="on"+(n?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),Zm(),requestAnimationFrame(Zm)}function Pc(){re("menu").className="",document.body.classList.add("playing"),og=!1,document.activeElement&&document.activeElement.blur();for(let i in Pf)delete Pf[i];Lf=""}function Nf(){qa=!1,Uf(),xo(0),Lo("city"),Ic(),he="menu",ei=0,Gr=!0,Xi.length=0,Ce.stop=Ce.wreck=!1,Ut.o.visible=!1,Ce.o.visible=!0,Ce.o.position.set(-1.6,0,9.5),Ce.o.rotation.set(0,Math.PI,0),Ce.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),re("bossbar").hidden=!0,re("title2").classList.remove("on"),Lc("menu"),Cn("menu")}function Gf(){he!=="intro"&&(he!=="play"||_.over||(he="pause",_.paused=!0,Lc("pause"),Cn("pause")))}function Cc(){he==="pause"&&(he="play",_.paused=!1,Pc(),Cn("game",_.L.song),Xa=0)}var Xa=0,Um=0,Om=0,fc=0;function dy(i){if(requestAnimationFrame(dy),document.hidden)return;let e=Math.min(250,Math.max(0,i-(Xa||i)));Xa=i,Df(e),Sn.render(Be,Et),Om++,Om>40&&e>0&&(Um=Um*.96+e*.04,Om%90===0&&Um>27&&yf>.55&&(yf*=.84,ig(),yf<.75&&(ci.shadow.mapSize.set(512,512),ci.shadow.map?.dispose(),ci.shadow.map=null)))}function Df(i){if(he==="pause"||he==="load"||he==="cards")return;Br>0&&he==="play"&&(Br-=i,i*=.42);let e=_,t=he==="play"&&!e.over,n=Math.min(i,100)/1e3;_i=0,Tn.value+=n;let s=n;if(he!=="leave"&&(ei+=n),Ym+=n,bo&&(bo.t-=n)<=0){let l=bo;bo=null;for(let c of bt.values())hi(c);bt.clear();for(let c of Vi.values())Be.remove(c.o);Vi.clear();for(let c of e.drop)Wa.drop(c);Lo(l.n),Bf(),l.f&&(Of(),Wa.back(l.f),kt("ONE MORE ABOARD","#9ff0c0"),oi("scream",`<b style="color:${zf[l.f]}">${Va[l.f]}</b><i>got on. ${ry[l.f]}</i>`)),re("fade").classList.remove("on")}if(he==="intro"?ZA(n):t?(bo||cm(i,l=>{_i+=l}),e.hitStop>0&&(n*=.12),So=Ke(So,_i/Math.max(i/1e3,.001),6,n),nw()):he==="menu"?(_i=.62*n,So=.62):he==="leave"?(So=0,sw(n)):he==="over"&&(So=0,ei>2.6&&Km(!1)),he==="pause")return;W_(_i),he!=="intro"&&(Ce.wreck&&(Ce.o.position.z+=_i,Ce.lights(!1,!0),Ce.o.position.z>16&&(Ce.o.visible=!1,Xi.length=0)),he==="menu"&&Ce.lights(!0,!0)),Em(s),qA(_i),wA(n,_i),EA(n),XA(n,e,t),CA(n),Cs>0&&(Cs=Math.min(1,Cs+s*.2)),Mc=Ke(Mc,0,7,n);let r=Mc*(.6+.4*Math.sin(Tn.value*70)),o=e&&e.slow>0&&t?.8:1;Tf.intensity=$n.hemi[2]*(1+Cs*.9)+r*5,ci.intensity=$n.moon[1]*o+r*5,Ns=Ke(Ns,0,2.6,s),_c=Math.max(0,_c-s),Af.intensity=$n.back[1]*(1+Cs*1.6)+Ns*5;for(let l of jm)l.intensity*=1+Ns*2.2;Ps.material.color.setScalar(1+r*1.6+Cs*.5),Cs&&Be.fog.color.set($n.fog).lerp(pw.set("#d09a72"),Cs*.7),he!=="intro"&&(hs.intensity=$n.torch*(["play","over","title"].includes(he)?1:0),hs.position.set(Ct+.2,1.75,.3),hs.target.position.set(Ct*.8,.5,-9)),IA.visible=$n.rain>0,LA.visible=!!$n.leaves,iy.forEach((l,c)=>{l.position.x+=n*(.18+.05*c+$n.wind*2)*(c%2&&!$n.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let a=e&&e.folk.oldman==="ok";if(NA.forEach((l,c)=>{let h=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(a&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=h&&(h.d>.85||h.type==="courier"),u=h&&(bt.get(h.id)||mn.get(h.id))?.o.position;if(u){let d=f?1.15:.95;l.position.set(u.x,u.y+(DA[h.type]||1.95)+d*.55+.05*Math.sin(Tn.value*11),u.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=u?1:Ke(l.material.opacity,0,22,n),l.visible=l.material.opacity>.02}),(he==="ticket"||he==="overmenu")&&ow(s),UA(s),(t||he==="over"||he==="leave")&&hw(e,s),t){let l=Dt((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(_c>0?.5:0),0,1);fc=Ke(fc,l,1,s),tf(fc<.05?0:fc)}}var pw=new Re,cg=[],mf={},hg=()=>{he==="play"&&!Xu()&&_.charge<18&&te("click",{vol:.5})};function py(i,e){let t=re(i),n,s,r=()=>{t.classList.remove("ned"),mf[i]=!1,clearTimeout(n),clearInterval(s)};cg.push(r),t.addEventListener("pointerdown",o=>{o.preventDefault(),r();try{t.setPointerCapture(o.pointerId)}catch{}if(t.classList.add("ned"),mf[i]=!0,os(),he==="play"){if(mf.left&&mf.rightBtn&&_.charge>=18){hg();return}La(e),n=setTimeout(()=>s=setInterval(()=>La(e),110),260)}});for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,r)}py("left",-1);py("rightBtn",1);re("busBtn").addEventListener("pointerdown",i=>{i.preventDefault(),os(),hg()});O_.addEventListener("pointerdown",i=>{i.preventDefault(),he==="play"&&La(i.clientX<innerWidth/2?-1:1)});var ug=()=>{he==="intro"&&Ue>.5&&sg()};re("skip").addEventListener("click",ug);function ar(i,e){let t=-1e9;i.addEventListener("click",n=>{let s=performance.now();i.disabled||s-t<400||he==="load"||(t=s,n.preventDefault(),os(),te("click",{vol:.6}),e())})}var my=()=>{he==="menu"?ly():lw()};ar(re("go"),my);ar(re("libB"),fy);ar(re("libX"),lg);re("cards").addEventListener("click",i=>{i.preventDefault(),ag()});for(let i of re("diff").children)ar(i,()=>{Wt.diff=+i.dataset.diff,rr("diff",Wt.diff),Lc("menu")});ar(re("resume"),Cc);ar(re("toMenu"),Nf);ar(re("help"),()=>{Sc=!Sc,Lc("menu")});ar(re("nightB"),()=>{Ec("night",null,0,!1),Rc(at,"On board tonight")});ar(re("btnMeny"),()=>he==="play"?Gf():he==="pause"?Cc():ug());re("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});addEventListener("pointerdown",()=>{os(),he==="menu"&&Cn("menu")},{capture:!0});addEventListener("keydown",i=>{os(),he==="menu"&&Cn("menu");let e=i.key;if(!re("lib").hidden){(e==="Escape"||e==="Backspace")&&(i.preventDefault(),lg());return}if(he==="intro"&&["Enter"," ","Escape"].includes(e))return i.preventDefault(),ug();if(he==="cards"&&["Enter"," "].includes(e)){i.preventDefault(),i.repeat||ag();return}if(e==="Enter"&&!i.repeat&&og&&!(document.activeElement instanceof HTMLButtonElement))return i.preventDefault(),he==="pause"?Cc():my();if(e==="Escape"&&!i.repeat)return i.preventDefault(),he==="play"?Gf():Cc();he==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(i.preventDefault(),La(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(i.preventDefault(),i.repeat||hg()))});var gy=()=>{cg.forEach(i=>i()),Gf()};addEventListener("blur",gy);document.addEventListener("visibilitychange",()=>{document.hidden&&gy(),Xa=0});(async()=>{try{gm(),await dA(),V_=v_(Ao,Be),xA(),xo(0),Lo("city"),ig(),Ic();let i=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(Ha);for(let e of["g_head","g_arm","g_leg","g_chest"])xi(e,0,-9,30,0,0,0);Nf(),Df(16),Sn.compile(Be,Et),Sn.render(Be,Et),i.forEach(hi);for(let e of wo)e.life=0;re("loading").remove(),setTimeout(b_,1200),requestAnimationFrame(dy),window.NIS={met:or,openLib:fy,closeLib:lg,MON:Ro,deal:Rc,startNow:ag,newCrew:Uf,seats:Of,theOthers:b_,LOST:Va,dying:Si,decs:Wi,bl:bi,splash:hc,SPLASH:ng,dyingNear:e=>Si.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:Q_,loadBase:k_,playOutro:hy,EN:Ie,get men(){return Bn},on:Wa,FEAST:Rm,hitAny:Or,get world(){return Xt},tyres:mn,drops:Vi,L:hm,begin:Ec,pause:Gf,resume:Cc,toMenu:Nf,playIntro:ly,get mode(){return he},get it(){return Ue},step:Df,render:()=>Sn.render(Be,Et),R:Sn,scene:Be,cam:Et,hero:ae,flock:lt,zs:bt,A:_m,save:Wt,setPlace:Lo,get boss(){return et}}}catch(i){console.error(i),re("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',re("loading").querySelector("small").textContent=String(i&&i.message||i)}})();})();
