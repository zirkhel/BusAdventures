(()=>{var Dy=Object.defineProperty;var id=(i,e)=>{for(var t in e)Dy(i,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Rg=0,zd=1,Cg=2;var mo=1,Ig=2,Sa=3,Hi=0,Jn=1,Ut=2,go=0,Ir=1,ss=2,Gd=3,Hd=4,Ju=5;var xo=100,Lg=101,Pg=102,Ng=103,Dg=104,Ug=200,ju=201,Og=202,Fg=203,Vd=204,Bl=205,Bg=206,kg=207,zg=208,Gg=209,Hg=210,Vg=211,Wg=212,Xg=213,qg=214,Au=0,wu=1,Eu=2,na=3,Ru=4,Cu=5,Iu=6,Lu=7,Wd=0,Yg=1,Kg=2,Ms=0,Xd=1,qd=2,Yd=3,kl=4,Kd=5,$d=6,Zd=7,Ld="attached",$g="detached",Jd=300,nr=301,Lr=302,zl=303,Gl=304,br=1e3,Bi=1001,ia=1002,wt=1003,Ta=1004;var Hl=1005;var pn=1006,Qu=1007;var bs=1008;var li=1009,jd=1010,Qd=1011,Aa=1012,eh=1013,rs=1014,jn=1015,os=1016,th=1017,nh=1018,_o=1020,ep=35902,tp=35899,np=1021,ip=1022,Vi=1023,_s=1026,Ss=1027,ih=1028,sh=1029,Pr=1030,rh=1031;var oh=1033,Vl=33776,Wl=33777,Xl=33778,ql=33779,ah=35840,lh=35841,ch=35842,uh=35843,hh=36196,fh=37492,dh=37496,ph=37488,mh=37489,Yl=37490,gh=37491,xh=37808,_h=37809,yh=37810,vh=37811,Mh=37812,bh=37813,Sh=37814,Th=37815,Ah=37816,wh=37817,Eh=37818,Rh=37819,Ch=37820,Ih=37821,Lh=36492,Ph=36494,Nh=36495,Dh=36283,Uh=36284,Kl=36285,Oh=36286,Fh=2200,Bh=2201,Zg=2202,io=2300,so=2301,Su=2302,Pd=2303,to=2400,no=2401,ml=2402,kh=2500,Jg=2501,sp=0,$l=1,wa=2,jg=3200;var zh=0,Qg=1,ir="",At="srgb",Yn="srgb-linear",gl="linear",yt="srgb";var Tu=7680;var ex=519,tx=512,nx=513,ix=514,rp=515,sx=516,rx=517,op=518,ap=519,lp=35044;var cp="300 es",ki=2e3,sa=2001;function Uy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Oy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Oy.Float16Array=Float16Array);function Fy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ox(){let i=ra("canvas");return i.style.display="block",i}var F0={},oa=null;function xl(...i){let e="THREE."+i.shift();oa?oa("log",e,...i):console.log(e,...i)}function ax(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=ax(i);let e="THREE."+i.shift();if(oa)oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=ax(i);let e="THREE."+i.shift();if(oa)oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zi(...i){let e=i.join(" ");e in F0||(F0[e]=!0,De(...i))}function lx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cx={[Au]:Au,[Eu]:Iu,[Ru]:Ru,[na]:Cu,[wu]:wu,[Iu]:Eu,[Lu]:Lu,[Cu]:na},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],B0=1234567,dl=Math.PI/180,ro=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function up(i,e){return(i%e+e)%e}function By(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ky(i,e,t){return i!==e?(t-i)/(e-i):0}function pl(i,e,t){return(1-t)*i+t*e}function zy(i,e,t,n){return pl(i,e,1-Math.exp(-t*n))}function Gy(i,e=1){return e-Math.abs(up(i,e*2)-e)}function Hy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xy(i,e){return i+Math.random()*(e-i)}function qy(i){return i*(.5-Math.random())}function Yy(i){i!==void 0&&(B0=i);let e=B0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ky(i){return i*dl}function $y(i){return i*ro}function Zy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jy(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jy(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hh={DEG2RAD:dl,RAD2DEG:ro,generateUUID:Ts,clamp:at,euclideanModulo:up,mapLinear:By,inverseLerp:ky,lerp:pl,damp:zy,pingpong:Gy,smoothstep:Hy,smootherstep:Vy,randInt:Wy,randFloat:Xy,randFloatSpread:qy,seededRandom:Yy,degToRad:Ky,radToDeg:$y,isPowerOfTwo:Zy,ceilPowerOfTwo:Jy,floorPowerOfTwo:Zl,setQuaternionFromProperEuler:jy,normalize:fp,denormalize:hp},xp=class xp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xp.prototype.isVector2=!0;var Be=xp,zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*y;m<0&&(h=-h,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_p=class _p{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(k0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(k0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_p.prototype.isVector3=!0;var D=_p,sd=new D,k0=new zt,yp=class yp{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],E=s[4],w=s[7],C=s[2],T=s[5],_=s[8];return r[0]=o*y+a*v+l*C,r[3]=o*m+a*E+l*T,r[6]=o*g+a*w+l*_,r[1]=c*y+u*v+f*C,r[4]=c*m+u*E+f*T,r[7]=c*g+u*w+f*_,r[2]=h*y+d*v+p*C,r[5]=h*m+d*E+p*T,r[8]=h*g+d*w+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yp.prototype.isMatrix3=!0;var Ke=yp,rd=new Ke,z0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qy(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ir?gl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:gl,toXYZ:z0,fromXYZ:G0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:z0,fromXYZ:G0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var st=Qy();function Ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fo,Pu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fo===void 0&&(Fo=ra("canvas")),Fo.width=e.width,Fo.height=e.height;let s=Fo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ks(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ev=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(od(s[o].image)):r.push(od(s[o]))}else r=od(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function od(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var tv=0,ad=new D,mn=class i extends is{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=pn,o=bs,a=Vi,l=li,c=i.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ts(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ad).x}get height(){return this.source.getSize(ad).y}get depth(){return this.source.getSize(ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Jd;mn.DEFAULT_ANISOTROPY=1;var vp=class vp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(d+1)/2,C=(g+1)/2,T=(u+h)/4,_=(f+y)/4,A=(p+m)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vp.prototype.isVector4=!0;var gt=vp,Nu=class extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_l=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Du=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zu=class Zu{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bo.setFromMatrixColumn(e,0).length(),r=1/Bo.setFromMatrixColumn(e,1).length(),o=1/Bo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nv,e,iv)}lookAt(e,t,n){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),xr.crossVectors(n,_i),xr.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),xr.crossVectors(n,_i)),xr.normalize(),Wc.crossVectors(_i,xr),s[0]=xr.x,s[4]=Wc.x,s[8]=_i.x,s[1]=xr.y,s[5]=Wc.y,s[9]=_i.y,s[2]=xr.z,s[6]=Wc.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],E=n[7],w=n[11],C=n[15],T=s[0],_=s[4],A=s[8],P=s[12],I=s[1],F=s[5],B=s[9],U=s[13],G=s[2],X=s[6],J=s[10],W=s[14],Q=s[3],q=s[7],ee=s[11],be=s[15];return r[0]=o*T+a*I+l*G+c*Q,r[4]=o*_+a*F+l*X+c*q,r[8]=o*A+a*B+l*J+c*ee,r[12]=o*P+a*U+l*W+c*be,r[1]=u*T+f*I+h*G+d*Q,r[5]=u*_+f*F+h*X+d*q,r[9]=u*A+f*B+h*J+d*ee,r[13]=u*P+f*U+h*W+d*be,r[2]=p*T+y*I+m*G+g*Q,r[6]=p*_+y*F+m*X+g*q,r[10]=p*A+y*B+m*J+g*ee,r[14]=p*P+y*U+m*W+g*be,r[3]=v*T+E*I+w*G+C*Q,r[7]=v*_+E*F+w*X+C*q,r[11]=v*A+E*B+w*J+C*ee,r[15]=v*P+E*U+w*W+C*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*d-c*h,E=a*d-c*f,w=a*h-l*f,C=o*d-c*u,T=o*h-l*u,_=o*f-a*u;return t*(y*v-m*E+g*w)-n*(p*v-m*C+g*T)+s*(p*E-y*C+g*_)-r*(p*w-y*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*a-n*o,E=t*l-s*o,w=t*c-r*o,C=n*l-s*a,T=n*c-r*a,_=s*c-r*l,A=u*y-f*p,P=u*m-h*p,I=u*g-d*p,F=f*m-h*y,B=f*g-d*y,U=h*g-d*m,G=v*U-E*B+w*F+C*I-T*P+_*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(a*U-l*B+c*F)*X,e[1]=(s*B-n*U-r*F)*X,e[2]=(y*_-m*T+g*C)*X,e[3]=(h*T-f*_-d*C)*X,e[4]=(l*I-o*U-c*P)*X,e[5]=(t*U-s*I+r*P)*X,e[6]=(m*w-p*_-g*E)*X,e[7]=(u*_-h*w+d*E)*X,e[8]=(o*B-a*I+c*A)*X,e[9]=(n*I-t*B-r*A)*X,e[10]=(p*T-y*w+g*v)*X,e[11]=(f*w-u*T-d*v)*X,e[12]=(a*P-o*F-l*A)*X,e[13]=(t*F-n*P+s*A)*X,e[14]=(y*E-p*C-m*v)*X,e[15]=(u*C-f*E+h*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,y=o*u,m=o*f,g=a*f,v=l*c,E=l*u,w=l*f,C=n.x,T=n.y,_=n.z;return s[0]=(1-(y+g))*C,s[1]=(d+w)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(h+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+E)*_,s[9]=(m-v)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Bo.set(s[0],s[1],s[2]).length(),a=Bo.set(s[4],s[5],s[6]).length(),l=Bo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,u=1/a,f=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=u,ji.elements[5]*=u,ji.elements[6]*=u,ji.elements[8]*=f,ji.elements[9]*=f,ji.elements[10]*=f,t.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ki,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===ki)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===sa)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ki,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===ki)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===sa)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zu.prototype.isMatrix4=!0;var He=Zu,Bo=new D,ji=new He,nv=new D(0,0,0),iv=new D(1,1,1),xr=new D,Wc=new D,_i=new D,H0=new He,V0=new zt,$s=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return V0.setFromEuler(this),this.setFromQuaternion(V0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var yl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sv=0,W0=new D,ko=new zt,Hs=new He,Xc=new D,el=new D,rv=new D,ov=new zt,X0=new D(1,0,0),q0=new D(0,1,0),Y0=new D(0,0,1),K0={type:"added"},av={type:"removed"},zo={type:"childadded",child:null},ld={type:"childremoved",child:null},cd=!0,ud=!0,Gt=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new $s,n=new zt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Ke}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=cd,this.matrixWorldAutoUpdate=ud,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.multiply(ko),this}rotateOnWorldAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.premultiply(ko),this}rotateX(e){return this.rotateOnAxis(X0,e)}rotateY(e){return this.rotateOnAxis(q0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,t){return W0.copy(e).applyQuaternion(this.quaternion),this.position.add(W0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(X0,e)}translateY(e){return this.translateOnAxis(q0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xc.copy(e):Xc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(el,Xc,this.up):Hs.lookAt(Xc,el,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),ko.setFromRotationMatrix(Hs),this.quaternion.premultiply(ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(K0),zo.child=e,this.dispatchEvent(zo),zo.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(av),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(K0),zo.child=e,this.dispatchEvent(zo),zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,e,rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ud=e}};Gt.DEFAULT_UP=new D(0,1,0);var kt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ux={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function hd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=up(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hd(o,r,e+1/3),this.g=hd(o,r,e),this.b=hd(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=ux[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return st.workingToColorSpace(kn.copy(this),e),Math.round(at(kn.r*255,0,255))*65536+Math.round(at(kn.g*255,0,255))*256+Math.round(at(kn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=At){st.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Zr),Qi.s===0&&(Qi.h=Zr.h),Zr.s===0&&(Zr.h=Qi.h);let n=pl(Qi.h,Zr.h,t),s=pl(Qi.s,Zr.s,t),r=pl(Qi.l,Zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ce;Ce.NAMES=ux;var vl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ca=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new D,Vs=new D,fd=new D,Ws=new D,Go=new D,Ho=new D,$0=new D,dd=new D,pd=new D,md=new D,gd=new gt,xd=new gt,_d=new gt,ua=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),es.subVectors(e,t),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){es.subVectors(s,t),Vs.subVectors(n,t),fd.subVectors(e,t);let o=es.dot(es),a=es.dot(Vs),l=es.dot(fd),c=Vs.dot(Vs),u=Vs.dot(fd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(o,Ws.y),l.addScaledVector(a,Ws.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return gd.setScalar(0),xd.setScalar(0),_d.setScalar(0),gd.fromBufferAttribute(e,t),xd.fromBufferAttribute(e,n),_d.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gd,r.x),o.addScaledVector(xd,r.y),o.addScaledVector(_d,r.z),o}static isFrontFacing(e,t,n,s){return es.subVectors(n,t),Vs.subVectors(e,t),es.cross(Vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),es.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Go.subVectors(s,n),Ho.subVectors(r,n),dd.subVectors(e,n);let l=Go.dot(dd),c=Ho.dot(dd);if(l<=0&&c<=0)return t.copy(n);pd.subVectors(e,s);let u=Go.dot(pd),f=Ho.dot(pd);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Go,o);md.subVectors(e,r);let d=Go.dot(md),p=Ho.dot(md);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ho,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return $0.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector($0,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(n).addScaledVector(Go,o).addScaledVector(Ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ts):ts.fromBufferAttribute(r,o),ts.applyMatrix4(e.matrixWorld),this.expandByPoint(ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ts),ts.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tl),Yc.subVectors(this.max,tl),Vo.subVectors(e.a,tl),Wo.subVectors(e.b,tl),Xo.subVectors(e.c,tl),!yd(cv,Vo,Wo,Xo,Yc)))return!1;_r.subVectors(Wo,Vo),yr.subVectors(Xo,Wo),Jr.subVectors(Vo,Xo);let t=[0,-_r.z,_r.y,0,-yr.z,yr.y,0,-Jr.z,Jr.y,_r.z,0,-_r.x,yr.z,0,-yr.x,Jr.z,0,-Jr.x,-_r.y,_r.x,0,-yr.y,yr.x,0,-Jr.y,Jr.x,0];return yd(t,Vo,Wo,Xo,Yc)?(Kc.crossVectors(_r,yr),t=[Kc.x,Kc.y,Kc.z],yd(t,Vo,Wo,Xo,Yc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new D,new D,new D,new D,new D,new D,new D,new D],ts=new D,qc=new In,Vo=new D,Wo=new D,Xo=new D,_r=new D,yr=new D,Jr=new D,tl=new D,Yc=new D,Kc=new D,jr=new D,cv=[1,0,0,0,1,0,0,0,1];function yd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jr.fromArray(i,r);let a=s.x*Math.abs(jr.x)+s.y*Math.abs(jr.y)+s.z*Math.abs(jr.z),l=e.dot(jr),c=t.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sn=new D,$c=new Be,uv=0,Cn=class extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lp,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.array)}};var ha=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Jt=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hv=new In,nl=new D,vd=new D,oi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(vd)),this.expandByPoint(nl.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fv=0,Fi=new He,Md=new Gt,qo=new D,yi=new In,il=new In,ms=new D,Zc=new D,Jc=new D,bn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uy(e)?fa:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Md.lookAt(e),Md.updateMatrix(),this.applyMatrix4(Md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Zc.addVectors(this.boundingBox.min,yi.min),Jc.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Zc),this.boundingBox.expandByPoint(Jc)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];il.setFromBufferAttribute(a),this.morphTargetsRelative?(Zc.addVectors(yi.min,il.min),Jc.addVectors(yi.max,il.max),yi.expandByPoint(Zc),yi.expandByPoint(Jc)):(yi.expandByPoint(il.min),yi.expandByPoint(il.max))}yi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ms.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ms));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ms.fromBufferAttribute(a,c),l&&(qo.fromBufferAttribute(e,c),ms.add(qo)),s=Math.max(s,n.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let u=new D,f=new D,h=new D,d=new Be,p=new Be,y=new Be,m=new D,g=new D;function v(P,I,F){c[P]=c[I]=c[F]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,F),f.sub(u),h.sub(u),p.sub(d),y.sub(d);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(B),a[P].add(m),a[I].add(m),a[F].add(m),l[P].add(g),l[I].add(g),l[F].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let F=E[P],B=F.start,U=F.count;for(let G=B,X=Math.min(e.count,B+U);G<X;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new D,C=new D,T=new D,_=new D;function A(P){T.fromBufferAttribute(s,P),_.copy(T);let I=a[P];w.copy(I),w.sub(T.multiplyScalar(T.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),C.crossVectors(_,I);let B=C.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&A(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ms.fromBufferAttribute(e,t),ms.normalize(),e.setXYZ(t,ms.x,ms.y,ms.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Cn(h,u,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lp,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Z0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new D,Sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.data.array)}},bd=new D,dv=new D,pv=new Ke,ns=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bd.subVectors(n,t).cross(dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pv.getNormalMatrix(e),s=this.coplanarPoint(bd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mv=0,Kn=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Ir,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Bl,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ex,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tu,this.stencilZFail=Tu,this.stencilZPass=Tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ns().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gi=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yo,sl=new D,Ko=new D,$o=new D,Zo=new Be,rl=new Be,hx=new He,jc=new D,ol=new D,Qc=new D,J0=new Be,Sd=new Be,j0=new Be,gn=class extends Gt{constructor(e=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",Yo===void 0){Yo=new bn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oo(t,5);Yo.setIndex([0,1,2,0,2,3]),Yo.setAttribute("position",new Sr(n,3,0,!1)),Yo.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=Yo,this.material=e,this.center=new Be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ko.setFromMatrixScale(this.matrixWorld),hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ko.multiplyScalar(-$o.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;eu(jc.set(-.5,-.5,0),$o,o,Ko,s,r),eu(ol.set(.5,-.5,0),$o,o,Ko,s,r),eu(Qc.set(.5,.5,0),$o,o,Ko,s,r),J0.set(0,0),Sd.set(1,0),j0.set(1,1);let a=e.ray.intersectTriangle(jc,ol,Qc,!1,sl);if(a===null&&(eu(ol.set(-.5,.5,0),$o,o,Ko,s,r),Sd.set(0,1),a=e.ray.intersectTriangle(jc,Qc,ol,!1,sl),a===null))return;let l=e.ray.origin.distanceTo(sl);l<e.near||l>e.far||t.push({distance:l,point:sl.clone(),uv:ua.getInterpolation(sl,jc,ol,Qc,J0,Sd,j0,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function eu(i,e,t,n,s,r){Zo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(rl.x=r*Zo.x-s*Zo.y,rl.y=s*Zo.x+r*Zo.y):rl.copy(Zo),i.copy(e),i.x+=rl.x,i.y+=rl.y,i.applyMatrix4(hx)}var qs=new D,Td=new D,tu=new D,nu=new D,ao=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qs.copy(this.origin).addScaledVector(this.direction,t),qs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Td.copy(e).add(t).multiplyScalar(.5),tu.copy(t).sub(e).normalize(),nu.copy(this.origin).sub(Td);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tu),a=nu.dot(this.direction),l=-nu.dot(tu),c=nu.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Td).addScaledVector(tu,h),d}intersectSphere(e,t){if(e.radius<0)return null;qs.subVectors(e.center,this.origin);let n=qs.dot(this.direction),s=qs.dot(qs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,E=n.z-o.z,w=Math.abs(l),C=Math.abs(c),T=Math.abs(u),_,A,P,I,F,B,U,G,X,J,W,Q;if(w>=C&&w>=T?(P=l,B=f,X=p,Q=g,l>=0?(_=c,A=u,I=h,F=d,U=y,G=m,J=v,W=E):(_=u,A=c,I=d,F=h,U=m,G=y,J=E,W=v)):C>=T?(P=c,B=h,X=y,Q=v,c>=0?(_=u,A=l,I=d,F=f,U=m,G=p,J=E,W=g):(_=l,A=u,I=f,F=d,U=p,G=m,J=g,W=E)):(P=u,B=d,X=m,Q=E,u>=0?(_=l,A=c,I=f,F=h,U=p,G=y,J=g,W=v):(_=c,A=l,I=h,F=f,U=y,G=p,J=v,W=g)),P===0)return null;let q=_/P,ee=A/P,be=1/P,Se=I-q*B,ct=F-ee*B,Z=U-q*X,ye=G-ee*X,we=J-q*Q,ze=W-ee*Q,ve=we*ye-ze*Z,Je=Se*ze-ct*we,tn=Z*ct-ye*Se;if(s){if(ve<0||Je<0||tn<0)return null}else if((ve<0||Je<0||tn<0)&&(ve>0||Je>0||tn>0))return null;let Ve=ve+Je+tn;if(Ve===0)return null;let Mt=be*(ve*B+Je*X+tn*Q);return(Ve>0?Mt<0:Mt>0)?null:this.at(Mt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Q0=new He,Qr=new ao,iu=new oi,eg=new D,su=new D,ru=new D,ou=new D,tg=new D,ng=new D,ig=new D,au=new Be,lu=new Be,cu=new Be,Ad=new gt,uu=new gt,sg=new D,hu=new D,pt=class extends Gt{constructor(e=new bn,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){uu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Ad.fromBufferAttribute(o[c],t),a?uu.addScaledVector(Ad,f):uu.addScaledVector(Ad.sub(n),f))}n.add(uu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),Qr.copy(e.ray).recast(e.near),!(iu.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(iu,eg)===null||Qr.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&(Q0.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(Q0),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let w=v,C=E;w<C;w+=3){let T=a.getX(w),_=a.getX(w+1),A=a.getX(w+2);s=fu(this,g,e,n,c,u,f,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);s=fu(this,o,e,n,c,u,f,v,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=v,C=E;w<C;w+=3){let T=w,_=w+1,A=w+2;s=fu(this,g,e,n,c,u,f,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=m,E=m+1,w=m+2;s=fu(this,o,e,n,c,u,f,v,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gv(i,e,t,n,s,r,o,a){let l;if(e.side===Jn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;hu.copy(a),hu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hu);return c<t.near||c>t.far?null:{distance:c,point:hu.clone(),object:i}}function fu(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,su),i.getVertexAttribute("position",l,ru),i.getVertexAttribute("position",c,ou);let u=gv(i,e,t,n,su,ru,ou,sg);if(u){let f=new D;ua.getBarycoord(sg,su,ru,ou,f),s&&(i.getVertexAttribute("uv",a,au),i.getVertexAttribute("uv",l,lu),i.getVertexAttribute("uv",c,cu),u.uv=new Be().addScaledVector(au,f.x).addScaledVector(lu,f.y).addScaledVector(cu,f.z)),r&&(i.getVertexAttribute("uv1",a,au),i.getVertexAttribute("uv1",l,lu),i.getVertexAttribute("uv1",c,cu),u.uv1=new Be().addScaledVector(au,f.x).addScaledVector(lu,f.y).addScaledVector(cu,f.z)),o&&(i.getVertexAttribute("normal",a,tg),i.getVertexAttribute("normal",l,ng),i.getVertexAttribute("normal",c,ig),u.normal=new D().addScaledVector(tg,f.x).addScaledVector(ng,f.y).addScaledVector(ig,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};ua.getNormal(su,ru,ou,h.normal),u.face=h,u.barycoord=f}return u}var al=new gt,rg=new gt,og=new gt,ag=new gt,ll=new gt,du=new D,wd=new oi,lg=new He,Ed=new ao,Ml=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ld,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,du),this.boundingBox.expandByPoint(du)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,du),this.boundingSphere.expandByPoint(du)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wd.copy(this.boundingSphere),wd.applyMatrix4(s),e.ray.intersectsSphere(wd)!==!1&&(lg.copy(s).invert(),Ed.copy(e.ray).applyMatrix4(lg),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ed)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ll.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ll),n.x=ll.x,n.y=ll.y,n.z=ll.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$g?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rg.fromBufferAttribute(s.attributes.skinIndex,e),og.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(al.copy(t),t.set(0,0,0,0)):(al.set(t.x,t.y,t.z,1),t.set(0,0,0)),al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=og.getComponent(r);if(o!==0){let a=rg.getComponent(r);ag.copy(al).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ag,o)}}return t.isVector4&&(t.w=al.w),t.applyMatrix4(this.bindMatrixInverse)}},da=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pa=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wt,u=wt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cg=new He,xv=new He,bl=class i{constructor(e=[],t=[]){this.uuid=Ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:xv;cg.multiplyMatrices(a,t[r]),cg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pa(t,e,e,Vi,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(De("Skeleton: No bone found with UUID:",r),o=new da),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Mi=class extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jo=new He,ug=new He,pu=[],hg=new In,_v=new He,cl=new pt,ul=new oi,bi=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_v)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jo),hg.copy(e.boundingBox).applyMatrix4(Jo),this.boundingBox.union(hg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jo),ul.copy(e.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jo),ug.multiplyMatrices(n,Jo),cl.matrixWorld=ug,cl.raycast(e,pu);for(let o=0,a=pu.length;o<a;o++){let l=pu[o];l.instanceId=r,l.object=this,t.push(l)}pu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,ih,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eo=new oi,yv=new Be(.5,.5),mu=new D,Tr=class{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,d-u,g-p,C-v).normalize(),s[1].setComponents(c+o,d+u,g+p,C+v).normalize(),s[2].setComponents(c+a,d+f,g+y,C+E).normalize(),s[3].setComponents(c-a,d-f,g-y,C-E).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,d-h,g-m,C-w).normalize();else if(s[4].setComponents(c-l,d-h,g-m,C-w).normalize(),t===ki)s[5].setComponents(c+l,d+h,g+m,C+w).normalize();else if(t===sa)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){eo.center.set(0,0,0);let t=yv.distanceTo(e.center);return eo.radius=.7071067811865476+t,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mu.x=s.normal.x>0?e.max.x:e.min.x,mu.y=s.normal.y>0?e.max.y:e.min.y,mu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fg=new He,Uu=class i{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Tr),n[s].setFromProjectionMatrix(fg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Tr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ou=new D,Fu=new D,dg=new He,hl=new ao,gu=new oi,Rd=new D,pg=new D,lo=class extends Gt{constructor(e=new bn,t=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ou.fromBufferAttribute(t,s-1),Fu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ou.distanceTo(Fu);e.setAttribute("lineDistance",new Jt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(s),gu.radius+=r,e.ray.intersectsSphere(gu)===!1)return;dg.copy(s).invert(),hl.copy(e.ray).applyMatrix4(dg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=u.getX(y),v=u.getX(y+1),E=xu(this,e,hl,l,g,v,y);E&&t.push(E)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(d),g=xu(this,e,hl,l,y,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=xu(this,e,hl,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=xu(this,e,hl,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xu(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ou.fromBufferAttribute(a,s),Fu.fromBufferAttribute(a,r),t.distanceSqToSegment(Ou,Fu,Rd,pg)>n)return;Rd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rd);if(!(c<e.near||c>e.far))return{distance:c,point:pg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var mg=new D,gg=new D,Sl=class extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mg.fromBufferAttribute(t,s),gg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mg.distanceTo(gg);e.setAttribute("lineDistance",new Jt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tl=class extends lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ga=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xg=new He,Nd=new ao,_u=new oi,yu=new D,Al=class extends Gt{constructor(e=new bn,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_u.copy(n.boundingSphere),_u.applyMatrix4(s),_u.radius+=r,e.ray.intersectsSphere(_u)===!1)return;xg.copy(s).invert(),Nd.copy(e.ray).applyMatrix4(xg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,y=d;p<y;p++){let m=c.getX(p);yu.fromBufferAttribute(f,m),_g(yu,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,y=d;p<y;p++)yu.fromBufferAttribute(f,p),_g(yu,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _g(i,e,t,n,s,r,o){let a=Nd.distanceSqToPoint(i);if(a<t){let l=new D;Nd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends mn{constructor(e=[],t=nr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ar=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends mn{constructor(e,t,n=rs,s,r,o,a=wt,l=wt,c,u=_s,f=1){if(u!==_s&&u!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},El=class extends Zs{constructor(e,t=rs,n=nr,s,r,o=wt,a=wt,l,c=_s){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rl=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xa=class i extends bn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function p(y,m,g,v,E,w,C,T,_,A,P){let I=w/_,F=C/A,B=w/2,U=C/2,G=T/2,X=_+1,J=A+1,W=0,Q=0,q=new D;for(let ee=0;ee<J;ee++){let be=ee*F-U;for(let Se=0;Se<X;Se++){let ct=Se*I-B;q[y]=ct*v,q[m]=be*E,q[g]=G,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=T>0?1:-1,u.push(q.x,q.y,q.z),f.push(Se/_),f.push(1-ee/A),W+=1}}for(let ee=0;ee<A;ee++)for(let be=0;be<_;be++){let Se=h+be+X*ee,ct=h+be+X*(ee+1),Z=h+(be+1)+X*(ee+1),ye=h+(be+1)+X*ee;l.push(Se,ct,ye),l.push(ct,Z,ye),Q+=6}a.addGroup(d,Q,P),d+=Q,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class i extends bn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function v(){let w=new D,C=new D,T=0,_=(t-e)/n;for(let A=0;A<=r;A++){let P=[],I=A/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,G=U*l+a,X=Math.sin(G),J=Math.cos(G);C.x=F*X,C.y=-I*n+m,C.z=F*J,f.push(C.x,C.y,C.z),w.set(X,_,J).normalize(),h.push(w.x,w.y,w.z),d.push(U,1-I),P.push(p++)}y.push(P)}for(let A=0;A<s;A++)for(let P=0;P<r;P++){let I=y[P][A],F=y[P+1][A],B=y[P+1][A+1],U=y[P][A+1];(e>0||P!==0)&&(u.push(I,F,U),T+=3),(t>0||P!==r-1)&&(u.push(F,B,U),T+=3)}c.addGroup(g,T,0),g+=T}function E(w){let C=p,T=new Be,_=new D,A=0,P=w===!0?e:t,I=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let G=B/s*l+a,X=Math.cos(G),J=Math.sin(G);_.x=P*J,_.y=m*I,_.z=P*X,f.push(_.x,_.y,_.z),h.push(0,I,0),T.x=X*.5+.5,T.y=J*.5*I+.5,d.push(T.x,T.y),p++}for(let B=0;B<s;B++){let U=C+B,G=F+B;w===!0?u.push(G,G+1,U):u.push(G+1,G,U),A+=3}c.addGroup(g,A,w===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class i extends _a{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class i extends bn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new D,w=new D,C=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],E),d(t[T+1],w),d(t[T+2],C),l(E,w,C,v)}function l(v,E,w,C){let T=C+1,_=[];for(let A=0;A<=T;A++){_[A]=[];let P=v.clone().lerp(w,A/T),I=E.clone().lerp(w,A/T),F=T-A;for(let B=0;B<=F;B++)B===0&&A===T?_[A][B]=P:_[A][B]=P.clone().lerp(I,B/F)}for(let A=0;A<T;A++)for(let P=0;P<2*(T-A)-1;P++){let I=Math.floor(P/2);P%2===0?(h(_[A][I+1]),h(_[A+1][I]),h(_[A][I])):(h(_[A][I+1]),h(_[A+1][I+1]),h(_[A+1][I]))}}function c(v){let E=new D;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(v),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function u(){let v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let w=m(v)/2/Math.PI+.5,C=g(v)/Math.PI+.5;o.push(w,1-C)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let E=o[v+0],w=o[v+2],C=o[v+4],T=Math.max(E,w,C),_=Math.min(E,w,C);T>.9&&_<.1&&(E<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,E){let w=v*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let v=new D,E=new D,w=new D,C=new D,T=new Be,_=new Be,A=new Be;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),A.set(o[I+4],o[I+5]),C.copy(v).add(E).add(w).divideScalar(3);let F=m(C);y(T,I+0,v,F),y(_,I+2,E,F),y(A,I+4,w,F)}}function y(v,E,w,C){C<0&&v.x===1&&(o[E]=v.x-1),w.x===0&&w.z===0&&(o[E]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Il=class i extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var co=class i extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zn=class i extends bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let E=0;E<c;E++){let w=E*f-r;p.push(w,-v,0),y.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let E=v+c*g,w=v+c*(g+1),C=v+1+c*(g+1),T=v+1+c*g;d.push(E,w,T),d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yg(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let s in n)e[s]=n[s]}return e}function yg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var fx={clone:yo,merge:Gn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bu=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ku=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zu=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vg(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Tv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gu=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:to,endingEnd:to}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case no:r=e,a=2*t-n;break;case ml:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case no:o=e,l=2*n-t;break;case ml:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,E=(-1-d)*m+(1.5+d)*y+.5*p,w=d*m-d*y;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+v*o[c+C]+E*o[l+C]+w*o[f+C];return r}},Ll=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Hu=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vu=class extends ys{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],E=f[g+1],w=e*h+p*2,C=u[w],T=u[w+1],_=wv(n,t,v,C,s);r[p]=dx(_,y,E,T,m)}return r}};function dx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Av(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=dx(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Av(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fl(e.settings)&&(n.settings={inTangents:Mr(e.settings.inTangents,Array),outTangents:Mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case Su:t=this.InterpolantFactoryMethodSmooth;break;case Pd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Su;case this.InterpolantFactoryMethodBezier:return Pd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fl(this.settings)&&(Mg(this.settings.inTangents,e),Mg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fl(this.settings)&&(bg(this.settings.inTangents,e),bg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ge("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Su,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[h+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=so;var Js=class extends ai{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=io;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Pl.prototype.ValueTypeName="color";var js=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};js.prototype.ValueTypeName="number";var Wu=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qs=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends ai{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=io;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};wr.prototype.ValueTypeName="vector";var uo=class{constructor(e="",t=-1,n=[],s=kh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ts(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Sv(l);l=vg(l,1,u),c=vg(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ev(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return js;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return Pl;case"quaternion":return Qs;case"bool":case"boolean":return Js;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ev(i.type);if(i.times===void 0){let n=[],s=[];Tv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),fl(i.settings)&&(t.settings={inTangents:Mr(i.settings.inTangents,Float32Array),outTangents:Mr(i.settings.outTangents,Float32Array)}),t}var xs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},px=new Xu,vs=class{constructor(e){this.manager=e!==void 0?e:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys={},Dd=class extends Error{constructor(e,t){super(e),this.response=t}},va=class extends vs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ys[e]!==void 0){Ys[e].push({onLoad:t,onProgress:n,onError:s});return}Ys[e]=[],Ys[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ys[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,y=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:E,value:w})=>{if(E)g.close();else{y+=w.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let T=0,_=u.length;T<_;T++){let A=u[T];A.onProgress&&A.onProgress(C)}g.enqueue(w),v()}},E=>{g.error(E)})}}});return new Response(m)}else throw new Dd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{xs.add(`file:${e}`,c);let u=Ys[e];delete Ys[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ys[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ys[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jo=new WeakMap,qu=class extends vs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=jo.get(o);f===void 0&&(f=[],jo.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=ra("img");function l(){u(),t&&t(this);let f=jo.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}jo.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),xs.remove(`image:${e}`);let h=jo.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}jo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Er=class extends vs{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new qu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ho=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Nl=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cd=new He,Tg=new D,Ag=new D,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ag),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===sa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vu=new D,Mu=new zt,gs=new D,Dl=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vu,Mu,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,Mu,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vu,Mu,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,Mu,gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vr=new D,wg=new Be,Eg=new Be,dn=class extends Dl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,wg,Eg),t.subVectors(Eg,wg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ud=class extends Ma{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ro*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fo=class extends ho{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ud}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Od=class extends Ma{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends ho{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Od}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},po=class extends Dl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends Ma{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ul=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Id=new WeakMap,Ol=class extends vs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Id.has(o)===!0?(s&&s(Id.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Id.set(l,c),xs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qo=-90,ea=1,ba=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Qo,ea,e,t);s.layers=this.layers,this.add(s);let r=new dn(Qo,ea,e,t);r.layers=this.layers,this.add(r);let o=new dn(Qo,ea,e,t);o.layers=this.layers,this.add(o);let a=new dn(Qo,ea,e,t);a.layers=this.layers,this.add(a);let l=new dn(Qo,ea,e,t);l.layers=this.layers,this.add(l);let c=new dn(Qo,ea,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yu=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ku=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){zt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;zt.multiplyQuaternionsFlat(e,o,e,t,e,n),zt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},pp="\\[\\]\\.:\\/",Cv=new RegExp("["+pp+"]","g"),mp="[^"+pp+"]",Iv="[^"+pp.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",mp),Pv=/(WCOD+)?/.source.replace("WCOD",Iv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mp),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mp),Uv=new RegExp("^"+Lv+Pv+Nv+Dv+"$"),Ov=["material","materials","bones","map"],bu=["__proto__","constructor","prototype"],Bd=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Uv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(bu.includes(n)||bu.includes(t.objectIndex)||bu.includes(s)||bu.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Bd;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $u=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:to,endingEnd:to};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jg:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case kh:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Zg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Fh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=no,s.endingEnd=no):(e?s.endingStart=this.zeroSlopeAtStart?no:to:s.endingStart=ml,t?s.endingEnd=this.zeroSlopeAtEnd?no:to:s.endingEnd=ml),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Fv=new Float32Array(1),Fl=class extends is{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;p=new Ku(bt.create(n,d,y),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ll(new Float32Array(2),new Float32Array(2),1,Fv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?uo.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=kh),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new $u(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?uo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Mp=class Mp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mp.prototype.isMatrix2=!0;var kd=Mp;function gp(i,e,t,n){let s=Bv(n);switch(t){case np:return i*e;case ih:return i*e/s.components*s.byteLength;case sh:return i*e/s.components*s.byteLength;case Pr:return i*e*2/s.components*s.byteLength;case rh:return i*e*2/s.components*s.byteLength;case ip:return i*e*3/s.components*s.byteLength;case Vi:return i*e*4/s.components*s.byteLength;case oh:return i*e*4/s.components*s.byteLength;case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:case uh:return Math.max(i,16)*Math.max(e,8)/4;case ah:case ch:return Math.max(i,8)*Math.max(e,8)/2;case hh:case fh:case ph:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dh:case Yl:case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lh:case Ph:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kl:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bv(i){switch(i){case li:case jd:return{byteLength:1,components:1};case Aa:case Qd:case os:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case rs:case eh:case jn:return{byteLength:4,components:1};case ep:case tp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ox(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zv(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let y=h[d],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yv=`#ifdef USE_AOMAP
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
#endif`,Kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eM=`#ifdef USE_IRIDESCENCE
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
#endif`,tM=`#ifdef USE_BUMPMAP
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
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uM=`#define PI 3.141592653589793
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
} // validated`,hM=`vec3 transformedNormal = objectNormal;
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
#endif`,fM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gM="gl_FragColor = linearToOutputTexel( gl_FragColor );",xM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_M=`#ifdef USE_ENVMAP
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
#endif`,yM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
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
#endif`,MM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bM=`#ifdef USE_ENVMAP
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
#endif`,SM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EM=`#ifdef USE_GRADIENTMAP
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
}`,RM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PM=`#ifdef USE_ANISOTROPY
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
#endif`,NM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FM=`PhysicalMaterial material;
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
#endif`,BM=`uniform sampler2D dfgLUT;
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
}`,kM=`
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
#endif`,zM=`#if defined( RE_IndirectDiffuse )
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
#endif`,GM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,VM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$M=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZM=`#if defined( USE_POINTS_UV )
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
#endif`,JM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,I1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,K1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define LAMBERT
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
}`,sb=`#define MATCAP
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
}`,rb=`#define MATCAP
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
}`,ob=`#define NORMAL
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
}`,ab=`#define NORMAL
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
}`,lb=`#define PHONG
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
}`,cb=`#define PHONG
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
}`,ub=`#define STANDARD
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
}`,hb=`#define STANDARD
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
}`,fb=`#define TOON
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
}`,db=`#define TOON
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
}`,pb=`uniform float size;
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#include <common>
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
}`,xb=`uniform vec3 color;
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
}`,_b=`uniform float rotation;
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
}`,yb=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Gv,alphahash_pars_fragment:Hv,alphamap_fragment:Vv,alphamap_pars_fragment:Wv,alphatest_fragment:Xv,alphatest_pars_fragment:qv,aomap_fragment:Yv,aomap_pars_fragment:Kv,batching_pars_vertex:$v,batching_vertex:Zv,begin_vertex:Jv,beginnormal_vertex:jv,bsdfs:Qv,iridescence_fragment:eM,bumpmap_pars_fragment:tM,clipping_planes_fragment:nM,clipping_planes_pars_fragment:iM,clipping_planes_pars_vertex:sM,clipping_planes_vertex:rM,color_fragment:oM,color_pars_fragment:aM,color_pars_vertex:lM,color_vertex:cM,common:uM,defaultnormal_vertex:hM,displacementmap_pars_vertex:fM,displacementmap_vertex:dM,emissivemap_fragment:pM,emissivemap_pars_fragment:mM,colorspace_fragment:gM,colorspace_pars_fragment:xM,envmap_fragment:_M,envmap_common_pars_fragment:yM,envmap_pars_fragment:vM,envmap_pars_vertex:MM,envmap_physical_pars_fragment:PM,envmap_vertex:bM,fog_vertex:SM,fog_pars_vertex:TM,fog_fragment:AM,fog_pars_fragment:wM,gradientmap_pars_fragment:EM,lightmap_pars_fragment:RM,lights_lambert_fragment:CM,lights_lambert_pars_fragment:IM,lights_pars_begin:LM,lights_toon_fragment:NM,lights_toon_pars_fragment:DM,lights_phong_fragment:UM,lights_phong_pars_fragment:OM,lights_physical_fragment:FM,lights_physical_pars_fragment:BM,lights_fragment_begin:kM,lights_fragment_maps:zM,lights_fragment_end:GM,lightprobes_pars_fragment:HM,logdepthbuf_fragment:VM,logdepthbuf_pars_fragment:WM,logdepthbuf_pars_vertex:XM,logdepthbuf_vertex:qM,map_fragment:YM,map_pars_fragment:KM,map_particle_fragment:$M,map_particle_pars_fragment:ZM,metalnessmap_fragment:JM,metalnessmap_pars_fragment:jM,morphinstance_vertex:QM,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:a1,normal_vertex:l1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:d1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:_1,dithering_pars_fragment:y1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:S1,shadowmap_vertex:T1,shadowmask_pars_fragment:A1,skinbase_vertex:w1,skinning_pars_vertex:E1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:I1,specularmap_pars_fragment:L1,tonemapping_fragment:P1,tonemapping_pars_fragment:N1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:O1,uv_pars_vertex:F1,uv_vertex:B1,worldpos_vertex:k1,background_vert:z1,background_frag:G1,backgroundCube_vert:H1,backgroundCube_frag:V1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:K1,distance_frag:$1,equirect_vert:Z1,equirect_frag:J1,linedashed_vert:j1,linedashed_frag:Q1,meshbasic_vert:eb,meshbasic_frag:tb,meshlambert_vert:nb,meshlambert_frag:ib,meshmatcap_vert:sb,meshmatcap_frag:rb,meshnormal_vert:ob,meshnormal_frag:ab,meshphong_vert:lb,meshphong_frag:cb,meshphysical_vert:ub,meshphysical_frag:hb,meshtoon_vert:fb,meshtoon_frag:db,points_vert:pb,points_frag:mb,shadow_vert:gb,shadow_frag:xb,sprite_vert:_b,sprite_frag:yb},Ql=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xa(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:go});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=pn),new ba(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ba(1,10,null),this._boxMesh=new pt(new xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===nr||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(i,e,t){return new Ql(i,{minFilter:bs,generateMipmaps:e,type:os,colorSpace:Yn,depthBuffer:t})}function Ca(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Jn,blending:go,depthTest:!1,depthWrite:!1})}function mx(i){return Ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gx(i){return Ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vb=256,xx=256,Mb=512,Tp=class{constructor(e){this._cubeMapGenerator=new Xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),vb),a=Math.min(2*o,xx),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=qh(o,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bb());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===nr||e.mapping===Lr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zl(s),xx),Mb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bb(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ws={basic:{uniforms:Gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Gn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Gn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Gn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Gn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Gn([_e.points,_e.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Gn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Gn([_e.common,_e.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Gn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Gn([_e.sprite,_e.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Gn([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Gn([_e.lights,_e.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ws.physical={uniforms:Gn([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Vh={r:0,b:0,g:0},Sb=new He,Fx=new Ke;Fx.set(-1,0,0,0,1,0,0,0,1);function Tb(i,e,t,n,s,r){let o=new Ce(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function y(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let _=T.mapping;(_===nr||_===Lr||_===zl||_===Gl)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(C):T=e.get(T)}return T}function m(C){let T=C.background,_=d.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(C,_));let A=C.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==A){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Tp(i)),_.renderTarget=p.fromTexture(T,A,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function g(C){let T=!1,_=y(C);_===null?E(o,a):_&&_.isColor&&(E(_,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,T){let _=y(T);_&&_.isCubeTexture?(c===void 0&&(c=new pt(new xa(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:yo(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fx),c.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pt(new zn(2,2),new Ln({name:"BackgroundMaterial",uniforms:yo(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,T){C.getRGB(Vh,dp(i)),t.buffers.color.setClear(Vh.r,Vh.g,Vh.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,T=1){o.set(C),a=T,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,E(o,a)},render:g,addToRenderList:v,dispose:w}}function Ab(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(F,B,U,G,X){let J=!1,W=f(F,G,U,B);r!==W&&(r=W,c(r.object)),J=d(F,G,U,X),J&&p(F,G,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(F,B,U,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,B,U,G){let X=G.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let W=F.isInstancedMesh===!0?F.id:0,Q=J[W];Q===void 0&&(Q={},J[W]=Q);let q=Q[U.id];q===void 0&&(q={},Q[U.id]=q);let ee=q[X];return ee===void 0&&(ee=h(l()),q[X]=ee),ee}function h(F){let B=[],U=[],G=[];for(let X=0;X<t;X++)B[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:G,object:F,attributes:{},index:null}}function d(F,B,U,G){let X=r.attributes,J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let be=X[q],Se=J[q];if(Se===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor)),be===void 0||be.attribute!==Se||Se&&be.data!==Se.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(F,B,U,G){let X={},J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let be=J[q];be===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(be=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(be=F.instanceColor));let Se={};Se.attribute=be,be&&be.data&&(Se.data=be.data),X[q]=Se,W++}r.attributes=X,r.attributesNum=W,r.index=G}function y(){let F=r.newAttributes;for(let B=0,U=F.length;B<U;B++)F[B]=0}function m(F){g(F,0)}function g(F,B){let U=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;U[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),X[F]!==B&&(i.vertexAttribDivisor(F,B),X[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let U=0,G=B.length;U<G;U++)B[U]!==F[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function E(F,B,U,G,X,J,W){W===!0?i.vertexAttribIPointer(F,B,U,X,J):i.vertexAttribPointer(F,B,U,G,X,J)}function w(F,B,U,G){y();let X=G.attributes,J=U.getAttributes(),W=B.defaultAttributeValues;for(let Q in J){let q=J[Q];if(q.location>=0){let ee=X[Q];if(ee===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let be=ee.normalized,Se=ee.itemSize,ct=e.get(ee);if(ct===void 0)continue;let Z=ct.buffer,ye=ct.type,we=ct.bytesPerElement,ze=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===eh;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Je=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,tn=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)g(q.location+Ve,ve.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<q.locationSize;Ve++)m(q.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ve=0;Ve<q.locationSize;Ve++)E(q.location+Ve,Se/q.locationSize,ye,be,Je*we,(tn+Se/q.locationSize*Ve)*we,ze)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve,ee.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)E(q.location+ve,Se/q.locationSize,ye,be,Se*we,Se/q.locationSize*ve*we,ze)}}else if(W!==void 0){let be=W[Q];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(q.location,be);break;case 3:i.vertexAttrib3fv(q.location,be);break;case 4:i.vertexAttrib4fv(q.location,be);break;default:i.vertexAttrib1fv(q.location,be)}}}}v()}function C(){P();for(let F in n){let B=n[F];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)u(J[W].object),delete J[W];delete G[X]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)u(J[W].object),delete J[W];delete G[X]}}delete n[F.id]}function _(F){for(let B in n){let U=n[B];for(let G in U){let X=U[G];if(X[F.id]===void 0)continue;let J=X[F.id];for(let W in J)u(J[W].object),delete J[W];delete X[F.id]}}}function A(F){for(let B in n){let U=n[B],G=F.isInstancedMesh===!0?F.id:0,X=U[G];if(X!==void 0){for(let J in X){let W=X[J];for(let Q in W)u(W[Q].object),delete W[Q];delete X[J]}delete U[G],Object.keys(U).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function wb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Eb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==li&&_!==jn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:T}}function Rb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ns,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,E=v*4,w=g.clippingState||null;l.value=w,w=u(p,h,E,d);for(let C=0;C!==E;++C)w[C]=t[C];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,w=d;E!==y;++E,w+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var _x=256,Cb=3,Ib=20,Bx=256,kx=16,Lb=3,Pb=new D,Nb=new Ce,Ra=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Pb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Nb));let m=new ba(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_x,Zl(e))}_fromTexture(e,t){e.mapping===nr||e.mapping===Lr?this._setSize(e.image.length===0?_x:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qh(e,!1,!1),n=Math.log2(e)-Cb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Db(),this._integrationMaterial=Ub());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kx);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Bx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ob());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Db(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bx}u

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
	`)}function Ub(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kx}},`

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
	`)}function Ob(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ib}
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
	`)}function Fb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===zl||d===Gl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new Ql(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===zl||d===Gl,y=d===nr||d===Lr;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===zl?h.mapping=nr:d===Gl&&(h.mapping=Lr),h}function l(h){let d=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zi("WebGLRenderer: "+n+" extension not supported."),s}}}function kb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,E=m.count>=65535?fa:ha,w=new E(Math.ceil(v/3)*6,1),C=w.array;if(y!==null){let _=y.array;g=y.version;for(let A=0,P=0;A<v;A+=3){let I=_[A+0],F=_[A+1],B=_[A+2];C[P++]=I,C[P++]=F,C[P++]=F,C[P++]=B,C[P++]=B,C[P++]=I}}else{g=m.version;for(let _=0,A=0;_<v;_+=3){let P=_+0,I=_+1,F=_+2;C[A++]=P,C[A++]=I,C[A++]=I,C[A++]=F,C[A++]=F,C[A++]=P}}w.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,w)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function zb(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hb(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let w=a.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*C*4*f),_=new _l(T,w,C,f);_.type=jn,_.needsUpdate=!0;let A=E*4;for(let I=0;I<f;I++){let F=m[I],B=g[I],U=v[I],G=w*C*4*I;for(let X=0;X<F.count;X++){let J=X*A;d===!0&&(s.fromBufferAttribute(F,X),T[G+J+0]=s.x,T[G+J+1]=s.y,T[G+J+2]=s.z,T[G+J+3]=0),p===!0&&(s.fromBufferAttribute(B,X),T[G+J+4]=s.x,T[G+J+5]=s.y,T[G+J+6]=s.z,T[G+J+7]=0),y===!0&&(s.fromBufferAttribute(U,X),T[G+J+8]=s.x,T[G+J+9]=s.y,T[G+J+10]=s.z,T[G+J+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new Be(w,C)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Vb(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Wb={[Xd]:"LINEAR_TONE_MAPPING",[qd]:"REINHARD_TONE_MAPPING",[Yd]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[$d]:"AGX_TONE_MAPPING",[Zd]:"NEUTRAL_TONE_MAPPING",[Kd]:"CUSTOM_TONE_MAPPING"};function Xb(i,e,t,n,s,r){let o=new vi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new bn;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new Bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pt(u,f),d=new po(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,E=[],w=!1,C=performance.now();this.setSize=function(T,_){o.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(T,_)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new vi(_,A,{type:os,depthBuffer:!1,stencilBuffer:!1}),l=new vi(_,A,{type:os,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Zs(_,A),r===!0&&(c.format=Ss,c.type=_o)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let F=E[I];F.setSize&&F.setSize(_,A),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===Ms&&E.length===0)return!1;if(v=_,_!==null){let A=_.width,P=_.height;(o.width!==A||o.height!==P)&&this.setSize(A,P)}return w===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ms,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,m=!0;let _=performance.now(),A=(_-C)/1e3;C=_;let P=o,I=a;for(let F=0;F<E.length;F++){let B=E[F];B.enabled!==!1&&(B.render(T,I,P,A),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,f.defines={},st.getTransfer(p)===yt&&(f.defines.SRGB_TRANSFER="");let F=Wb[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var zx=new mn,Gx=new Zs(1,1),Hx=new El(1),Vx=new _l,Wx=new Du,Xx=new wl,yx=[],vx=[],Mx=new Float32Array(16),bx=new Float32Array(9),Sx=new Float32Array(4);function Ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yx[s];if(r===void 0&&(r=new Float32Array(s),yx[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kh(i,e){let t=vx[e];t===void 0&&(t=new Int32Array(e),vx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Sx.set(n),i.uniformMatrix2fv(this.addr,!1,Sx),_n(t,n)}}function Jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;bx.set(n),i.uniformMatrix3fv(this.addr,!1,bx),_n(t,n)}}function jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Mx.set(n),i.uniformMatrix4fv(this.addr,!1,Mx),_n(t,n)}}function Qb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function tS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function nS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function iS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function oS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function $h(i){return i.version===0&&(i.compareFunction=ap,i.needsUpdate=!0),i}function aS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$h(Gx):r=zx,t.setTexture2D(e||r,s)}function lS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wx,s)}function cS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$h(Hx):r=Xx,t.setTextureCube(e||r,s)}function uS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vx,s)}function hS(i){switch(i){case 5126:return qb;case 35664:return Yb;case 35665:return Kb;case 35666:return $b;case 35674:return Zb;case 35675:return Jb;case 35676:return jb;case 5124:case 35670:return Qb;case 35667:case 35671:return eS;case 35668:case 35672:return tS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return sS;case 36295:return rS;case 36296:return oS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return uS}}function fS(i,e){i.uniform1fv(this.addr,e)}function dS(i,e){let t=Ia(e,this.size,2);i.uniform2fv(this.addr,t)}function pS(i,e){let t=Ia(e,this.size,3);i.uniform3fv(this.addr,t)}function mS(i,e){let t=Ia(e,this.size,4);i.uniform4fv(this.addr,t)}function gS(i,e){let t=Ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xS(i,e){let t=Ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _S(i,e){let t=Ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yS(i,e){i.uniform1iv(this.addr,e)}function vS(i,e){i.uniform2iv(this.addr,e)}function MS(i,e){i.uniform3iv(this.addr,e)}function bS(i,e){i.uniform4iv(this.addr,e)}function SS(i,e){i.uniform1uiv(this.addr,e)}function TS(i,e){i.uniform2uiv(this.addr,e)}function AS(i,e){i.uniform3uiv(this.addr,e)}function wS(i,e){i.uniform4uiv(this.addr,e)}function ES(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$h(Gx):o=zx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function RS(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wx,r[o])}function CS(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$h(Hx):o=Xx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function IS(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vx,r[o])}function LS(i){switch(i){case 5126:return fS;case 35664:return dS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return xS;case 35676:return _S;case 5124:case 35670:return yS;case 35667:case 35671:return vS;case 35668:case 35672:return MS;case 35669:case 35673:return bS;case 5125:return SS;case 36294:return TS;case 36295:return AS;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return ES;case 35679:case 36299:case 36307:return RS;case 35680:case 36300:case 36308:case 36293:return CS;case 36289:case 36303:case 36311:case 36292:return IS}}var Ap=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hS(t.type)}},wp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LS(t.type)}},Ep=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bp=/(\w+)(\])?(\[|\.)?/g;function Tx(i,e){i.seq.push(e),i.map[e.id]=e}function PS(i,e,t){let n=i.name,s=n.length;for(bp.lastIndex=0;;){let r=bp.exec(n),o=bp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tx(t,c===void 0?new Ap(a,i,e):new wp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ep(a),Tx(t,f)),t=f}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);PS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ax(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var NS=37297,DS=0;function US(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wx=new Ke;function OS(i){st._getMatrix(wx,st.workingColorSpace,i);let e=`mat3( ${wx.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case gl:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ex(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+US(i.getShaderSource(e),a)}else return r}function FS(i,e){let t=OS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BS={[Xd]:"Linear",[qd]:"Reinhard",[Yd]:"Cineon",[kl]:"ACESFilmic",[$d]:"AgX",[Zd]:"Neutral",[Kd]:"Custom"};function kS(i,e){let t=BS[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new D;function zS(){st.getLuminanceCoefficients(Wh);let i=Wh.x.toFixed(4),e=Wh.y.toFixed(4),t=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jl).join(`
`)}function HS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jl(i){return i!==""}function Rx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(i){return i.replace(WS,XS)}function XS(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rp(t)}var qS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ix(i){return i.replace(qS,YS)}function YS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var KS={[mo]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};function $S(i){return KS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZS={[Lr]:"ENVMAP_MODE_REFRACTION"};function JS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jS={[Wd]:"ENVMAP_BLENDING_MULTIPLY",[Yg]:"ENVMAP_BLENDING_MIX",[Kg]:"ENVMAP_BLENDING_ADD"};function QS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jS[i.combine]||"ENVMAP_BLENDING_NONE"}function eT(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$S(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=JS(t),f=QS(t),h=GS(t),d=HS(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jl).join(`
`),m.length>0&&(m+=`
`)):(y=[Lx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jl).join(`
`),m=[Lx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?kS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,FS("linearToOutputTexel",t.outputColorSpace),zS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jl).join(`
`)),o=Rp(o),o=Rx(o,t),o=Cx(o,t),a=Rp(a),a=Rx(a,t),a=Cx(a,t),o=Ix(o),a=Ix(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,E=g+m+a,w=Ax(s,s.VERTEX_SHADER,v),C=Ax(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(C)||"",G=F.trim(),X=B.trim(),J=U.trim(),W=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,C);else{let q=Ex(s,w,"vertex"),ee=Ex(s,C,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+ee)}else G!==""?De("WebGLProgram: Program Info Log:",G):(X===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(w),s.deleteShader(C),_=new Ea(s,p),A=VS(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,NS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var tT=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ip(e),t.set(e,n)),n}},Ip=class{constructor(e){this.id=tT++,this.code=e,this.usedTimes=0}};function nT(i){return i===Pr||i===Yl||i===Kl}function iT(i,e,t,n,s,r){let o=new yl,a=new Cp,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,P,I,F,B){let U=I.fog,G=F.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||X,J),Q=h[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=ee!==void 0?ee.length:0,Se=0;G.morphAttributes.position!==void 0&&(Se=1),G.morphAttributes.normal!==void 0&&(Se=2),G.morphAttributes.color!==void 0&&(Se=3);let ct,Z,ye,we;if(Q){let xe=ws[Q];ct=xe.vertexShader,Z=xe.fragmentShader}else{ct=_.vertexShader,Z=_.fragmentShader;let xe=a.getVertexShaderStage(_),tt=a.getFragmentShaderStage(_);a.update(_,xe,tt),ye=xe.id,we=tt.id}let ze=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Je=F.isInstancedMesh===!0,tn=F.isBatchedMesh===!0,Ve=!!_.map,Mt=!!_.matcap,Lt=!!W,ut=Lt&&W.isPMREMTexture===!0,En=!!_.aoMap,Wt=!!_.lightMap,Ni=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,$i=!!_.displacementMap,Rn=!!_.emissiveMap,xi=!!_.metalnessMap,Di=!!_.roughnessMap,Ui=_.anisotropy>0,O=_.clearcoat>0,Oi=_.diffuseRoughness>0,Nt=_.dispersion>0,Dt=_.retroreflectivity>0,he=_.iridescence>0,hn=_.sheen>0,We=_.transmission>0,$e=Ui&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,b=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,ne=Oi&&!!_.diffuseRoughnessMap,j=he&&!!_.iridescenceMap,le=he&&!!_.iridescenceThicknessMap,fe=hn&&!!_.sheenColorMap,K=hn&&!!_.sheenRoughnessMap,$=!!_.specularMap,ce=!!_.specularColorMap,Te=!!_.specularIntensityMap,L=We&&!!_.transmissionMap,Y=We&&!!_.thicknessMap,ie=!!_.gradientMap,oe=!!_.alphaMap,me=_.alphaTest>0,ge=!!_.alphaHash,Xe=!!_.extensions,se=Ms;_.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(se=i.toneMapping);let et=ut?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ne={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:Z,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:tn,batchingColor:tn&&F._colorsTexture!==null,instancing:Je,instancingColor:Je&&F.instanceColor!==null,instancingMorph:Je&&F.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:Mt,envMap:Lt,envMapMode:Lt&&W.mapping,envMapPMREM:ut,envMapMaxLod:ut?et.length-1:null,envMapSize:ut?et[0].width:null,aoMap:En,lightMap:Wt,bumpMap:Ni,normalMap:Pt,displacementMap:$i,emissiveMap:Rn,normalMapObjectSpace:Pt&&_.normalMapType===Qg,normalMapTangentSpace:Pt&&_.normalMapType===zh,packedNormalMap:Pt&&_.normalMapType===zh&&nT(_.normalMap.format),metalnessMap:xi,roughnessMap:Di,anisotropy:Ui,anisotropyMap:$e,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Oi,diffuseRoughnessMap:ne,dispersion:Nt,retroreflection:Dt,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:le,sheen:hn,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:$,specularColorMap:ce,specularIntensityMap:Te,transmission:We,transmissionMap:L,thicknessMap:Y,gradientMap:ie,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ge,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:En&&d(_.aoMap.channel),lightMapUv:Wt&&d(_.lightMap.channel),bumpMapUv:Ni&&d(_.bumpMap.channel),normalMapUv:Pt&&d(_.normalMap.channel),displacementMapUv:$i&&d(_.displacementMap.channel),emissiveMapUv:Rn&&d(_.emissiveMap.channel),metalnessMapUv:xi&&d(_.metalnessMap.channel),roughnessMapUv:Di&&d(_.roughnessMap.channel),anisotropyMapUv:$e&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:ce&&d(_.specularColorMap.channel),specularIntensityMapUv:Te&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:oe&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pt||Ui),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ve||oe),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Se,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Rn&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===Jn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||tn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let A=h[_.type],P;if(A){let I=ws[A];P=fx.clone(I.uniforms)}else P=_.uniforms;return P}function E(_,A){let P=u.get(A);return P!==void 0?++P.usedTimes:(P=new eT(i,A,_,s),c.push(P),u.set(A,P)),P}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:T}}function sT(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Px(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,y,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let E=a(h,d,p,y,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(h,d,p,y,m,g){let v=a(h,d,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||rT),n.length>1&&n.sort(d||Px),s.length>1&&s.sort(d||Px)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function oT(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nx,i.set(n,[o])):s>=r.length?(o=new Nx,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function aT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function lT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cT=0;function uT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hT(i){let e=new aT,t=lT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new He,o=new He;function a(c){let u=0,f=0,h=0,d=0,p=0,y=0,m=0,g=0,v=0,E=0,w=0,C=0,T=0,_=0,A=0,P=0;c.sort(uT);for(let F=0,B=c.length;F<B;F++){let U=c[F],G=U.color,X=U.intensity,J=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Pr?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*X,f+=G.g*X,h+=G.b*X;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=W;let be=q.getViewportCount();for(let Se=0;Se<be;Se++)n.sunShadowMatrix[y+Se]=q.getMatrix(Se),n.sunShadowCascade[y+Se]=q._cascadeData[Se];y+=be,p++}n.sun[d]=Q,d++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=U.shadow.matrix,C++}n.directional[m]=Q,m++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(X),Q.distance=J,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[v]=Q;let q=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,q.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=W,_++}v++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(G).multiplyScalar(X),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Q,E++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(X),Q.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[w]=Q,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=A,n.version=cT++)}function l(c,u){let f=0,h=0,d=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let w=c[v];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Dx(i){let e=new hT(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fT(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dx(i),e.set(s,[a])):r>=o.length?(a=new Dx(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pT=`uniform sampler2D shadow_pass;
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
}`,mT=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],gT=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ux=new He,Jl=new D,Sp=new D;function xT(i,e,t){let n=new Tr,s=new Be,r=new Be,o=new gt,a=new ku,l=new zu,c={},u=t.maxTextureSize,f={[Hi]:Jn,[Jn]:Hi,[Ut]:Ut},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:dT,fragmentShader:pT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new bn;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(T,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ig&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(go),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=T.length;G<X;G++){let J=T[G],W=J.shadow;if(W===void 0){De("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();s.multiply(Q),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Sa){if(J.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new vi(s.x,s.y,{format:Pr,type:os,minFilter:pn,magFilter:pn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Zs(s.x,s.y,jn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=_s,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt}else J.isPointLight?(W.map=new Ql(s.x),W.map.depthTexture=new El(s.x,rs)):(W.map=new vi(s.x,s.y),W.map.depthTexture=new Zs(s.x,s.y,rs)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=_s,this.type===mo?(W.map.depthTexture.compareFunction=q?op:rp,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,A);let be=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:A.layers;for(let Se=0;Se<ee;Se++){let ct=W.getCamera(Se);if(J.isPointLight){let Z=W.camera,ye=W.matrix,we=J.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),Jl.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Jl),Sp.copy(Z.position),Sp.add(mT[Se]),Z.up.copy(gT[Se]),Z.lookAt(Sp),Z.updateMatrixWorld(),ye.makeTranslation(-Jl.x,-Jl.y,-Jl.z),Ux.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ux,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(W.map),i.clear());let Z=W.getViewport(Se);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(o)}n=W.getFrustum(Se),w(_,A,ct,J,be,this.type)}W.isPointLightShadow!==!0&&this.type===Sa&&v(W,A),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,F)};function v(T,_){let A=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new vi(s.x,s.y,{format:Pr,type:os}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,A,h,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,A,d,y,null)}function E(T,_,A,P){let I=null,F=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,U=_.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let X=G[U];X===void 0&&(X=I.clone(),G[U]=X,_.addEventListener("dispose",C)),I=X}if(I.visible=_.visible,I.wireframe=_.wireframe,P===Sa?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=A}return I}function w(T,_,A,P,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Sa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let G=e.update(T),X=T.material;if(Array.isArray(X)){let J=G.groups;for(let W=0,Q=J.length;W<Q;W++){let q=J[W],ee=X[q.materialIndex];if(ee&&ee.visible){let be=E(T,ee,P,F);T.onBeforeShadow(i,T,_,A,G,be,q),i.renderBufferDirect(A,null,G,be,T,q),T.onAfterShadow(i,T,_,A,G,be,q)}}}else if(X.visible){let J=E(T,X,P,F);T.onBeforeShadow(i,T,_,A,G,J,null),i.renderBufferDirect(A,null,G,J,T,null),T.onAfterShadow(i,T,_,A,G,J,null)}}let U=T.children;for(let G=0,X=U.length;G<X;G++)w(U[G],_,A,P,I,F)}function C(T){T.target.removeEventListener("dispose",C);for(let A in c){let P=c[A],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function _T(i,e){function t(){let L=!1,Y=new gt,ie=null,oe=new gt(0,0,0,0);return{setMask:function(me){ie!==me&&!L&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){L=me},setClear:function(me,ge,Xe,se,et){et===!0&&(me*=se,ge*=se,Xe*=se),Y.set(me,ge,Xe,se),oe.equals(Y)===!1&&(i.clearColor(me,ge,Xe,se),oe.copy(Y))},reset:function(){L=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,ie=null,oe=null,me=null;return{setReversed:function(ge){if(Y!==ge){let Xe=e.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Y=ge;let se=me;me=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(ge){ge?ve(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(ge){ie!==ge&&!L&&(i.depthMask(ge),ie=ge)},setFunc:function(ge){if(Y&&(ge=cx[ge]),oe!==ge){switch(ge){case Au:i.depthFunc(i.NEVER);break;case wu:i.depthFunc(i.ALWAYS);break;case Eu:i.depthFunc(i.LESS);break;case na:i.depthFunc(i.LEQUAL);break;case Ru:i.depthFunc(i.EQUAL);break;case Cu:i.depthFunc(i.GEQUAL);break;case Iu:i.depthFunc(i.GREATER);break;case Lu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ge}},setLocked:function(ge){L=ge},setClear:function(ge){me!==ge&&(me=ge,Y&&(ge=1-ge),i.clearDepth(ge))},reset:function(){L=!1,ie=null,oe=null,me=null,Y=!1}}}function s(){let L=!1,Y=null,ie=null,oe=null,me=null,ge=null,Xe=null,se=null,et=null;return{setTest:function(Ne){L||(Ne?ve(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Ne){Y!==Ne&&!L&&(i.stencilMask(Ne),Y=Ne)},setFunc:function(Ne,xe,tt){(ie!==Ne||oe!==xe||me!==tt)&&(i.stencilFunc(Ne,xe,tt),ie=Ne,oe=xe,me=tt)},setOp:function(Ne,xe,tt){(ge!==Ne||Xe!==xe||se!==tt)&&(i.stencilOp(Ne,xe,tt),ge=Ne,Xe=xe,se=tt)},setLocked:function(Ne){L=Ne},setClear:function(Ne){et!==Ne&&(i.clearStencil(Ne),et=Ne)},reset:function(){L=!1,Y=null,ie=null,oe=null,me=null,ge=null,Xe=null,se=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,E=null,w=null,C=null,T=null,_=null,A=new Ce(0,0,0),P=0,I=!1,F=null,B=null,U=null,G=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Q>=2);let ee=null,be={},Se=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Z=new gt().fromArray(Se),ye=new gt().fromArray(ct);function we(L,Y,ie,oe){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ie;Xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Y+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let ze={};ze[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(na),Pt(!1),$i(zd),ve(i.CULL_FACE),Wt(go);function ve(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Je(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function tn(L,Y){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Y&&h[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),h[i.DRAW_FRAMEBUFFER]=Y,h[i.READ_FRAMEBUFFER]=Y,!0):h[L]===Y?!1:(i.bindFramebuffer(L,Y),h[L]=Y,!0)}function Ve(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Mt(L,Y){let ie=p,oe=!1;if(L){ie=d.get(Y),ie===void 0&&(ie=[],d.set(Y,ie));let me=L.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Xe=me.length;ge<Xe;ge++)ie[ge]=i.COLOR_ATTACHMENT0+ge;ie.length=me.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function Lt(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ut={[xo]:i.FUNC_ADD,[Lg]:i.FUNC_SUBTRACT,[Pg]:i.FUNC_REVERSE_SUBTRACT};ut[Ng]=i.MIN,ut[Dg]=i.MAX;let En={[Ug]:i.ZERO,[ju]:i.ONE,[Og]:i.SRC_COLOR,[Vd]:i.SRC_ALPHA,[Hg]:i.SRC_ALPHA_SATURATE,[zg]:i.DST_COLOR,[Bg]:i.DST_ALPHA,[Fg]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Gg]:i.ONE_MINUS_DST_COLOR,[kg]:i.ONE_MINUS_DST_ALPHA,[Vg]:i.CONSTANT_COLOR,[Wg]:i.ONE_MINUS_CONSTANT_COLOR,[Xg]:i.CONSTANT_ALPHA,[qg]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(L,Y,ie,oe,me,ge,Xe,se,et,Ne){if(L===go){m===!0&&(Je(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),L!==Ju){if(L!==g||Ne!==I){if((v!==xo||C!==xo)&&(i.blendEquation(i.FUNC_ADD),v=xo,C=xo),Ne)switch(L){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",L);break}else switch(L){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gd:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",L);break}E=null,w=null,T=null,_=null,A.set(0,0,0),P=0,g=L,I=Ne}return}me=me||Y,ge=ge||ie,Xe=Xe||oe,(Y!==v||me!==C)&&(i.blendEquationSeparate(ut[Y],ut[me]),v=Y,C=me),(ie!==E||oe!==w||ge!==T||Xe!==_)&&(i.blendFuncSeparate(En[ie],En[oe],En[ge],En[Xe]),E=ie,w=oe,T=ge,_=Xe),(se.equals(A)===!1||et!==P)&&(i.blendColor(se.r,se.g,se.b,et),A.copy(se),P=et),g=L,I=!1}function Ni(L,Y){L.side===Ut?Je(i.CULL_FACE):ve(i.CULL_FACE);let ie=L.side===Jn;Y&&(ie=!ie),Pt(ie),L.blending===Ir&&L.transparent===!1?Wt(go):Wt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let oe=L.stencilWrite;a.setTest(oe),oe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function $i(L){L!==Rg?(ve(i.CULL_FACE),L!==B&&(L===zd?i.cullFace(i.BACK):L===Cg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),B=L}function Rn(L){L!==U&&(W&&i.lineWidth(L),U=L)}function xi(L,Y,ie){L?(ve(i.POLYGON_OFFSET_FILL),(G!==Y||X!==ie)&&(G=Y,X=ie,o.getReversed()&&(Y=-Y,ie=-ie),i.polygonOffset(Y,ie))):Je(i.POLYGON_OFFSET_FILL)}function Di(L){L?ve(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function Ui(L){L===void 0&&(L=i.TEXTURE0+J-1),ee!==L&&(i.activeTexture(L),ee=L)}function O(L,Y,ie){ie===void 0&&(ee===null?ie=i.TEXTURE0+J-1:ie=ee);let oe=be[ie];oe===void 0&&(oe={type:void 0,texture:void 0},be[ie]=oe),(oe.type!==L||oe.texture!==Y)&&(ee!==ie&&(i.activeTexture(ie),ee=ie),i.bindTexture(L,Y||ze[L]),oe.type=L,oe.texture=Y)}function Oi(){let L=be[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function he(){try{i.texSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function hn(){try{i.texSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function le(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function fe(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function K(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function $(L,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let oe=ie.get(L);oe===void 0&&(oe=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,oe,oe),ie.set(L,oe))}function ce(L,Y,ie){let me=c.get(Y).get(L);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ee=null,be={},h={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,E=null,w=null,C=null,T=null,_=null,A=new Ce(0,0,0),P=0,I=!1,F=null,B=null,U=null,G=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Je,bindFramebuffer:tn,getBoundFramebuffer:Ve,drawBuffers:Mt,useProgram:Lt,setBlending:Wt,setMaterial:Ni,setFlipSided:Pt,setCullFace:$i,setLineWidth:Rn,setPolygonOffset:xi,setScissorTest:Di,activeTexture:Ui,bindTexture:O,unbindTexture:Oi,compressedTexImage2D:Nt,compressedTexImage3D:Dt,texImage2D:k,texImage3D:ne,pixelStorei:le,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:b,texSubImage2D:he,texSubImage3D:hn,compressedTexSubImage2D:We,compressedTexSubImage3D:$e,scissor:fe,viewport:K,reset:Te}}function yT(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):ra("canvas")}function v(R,b,k){let ne=1,j=$e(R);if((j.width>k||j.height>k)&&(ne=k/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ne*j.width),fe=Math.floor(ne*j.height);h===void 0&&(h=g(le,fe));let K=b?g(le,fe):h;return K.width=le,K.height=fe,K.getContext("2d").drawImage(R,0,0,le,fe),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+fe+")."),K}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,k,ne,j,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),b===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let $=le?gl:st.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=$===yt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,b){let k;return R?b===null||b===rs||b===_o?k=i.DEPTH24_STENCIL8:b===jn?k=i.DEPTH32F_STENCIL8:b===Aa&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rs||b===_o?k=i.DEPTH_COMPONENT24:b===jn?k=i.DEPTH_COMPONENT32F:b===Aa&&(k=i.DEPTH_COMPONENT16),k}function A(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),y.register(R,b,b)}function I(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function F(R){U(R.target)}function B(R){G(R.target)}function U(R){R.removeEventListener("dispose",F),I(R),J(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",B),I(R),Q(R)}function X(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):U(b))}p.clear(),f.clear()}function J(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,ne=d.get(k);if(ne){let j=ne[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(R),Object.keys(ne).length===0&&d.delete(k)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,ne=d.get(k);delete ne[b.__cacheKey],o.memory.textures--}function Q(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&U(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let le=0;le<b.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[j][le]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ne=R.textures;for(let j=0,le=ne.length;j<le;j++){let fe=n.get(ne[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ne[j])}n.remove(R)}let q=0;function ee(){q=0}function be(){return q}function Se(R){q=R}function ct(){let R=q;return R>=s.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ye(R,b){let k=n.get(R);if(R.isVideoTexture&&hn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ne=R.image;if(ne===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function we(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Wt(k,R,b);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function ze(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Wt(k,R,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function ve(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Ni(k,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Je={[br]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},tn={[wt]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Qu]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},Ve={[tx]:i.NEVER,[ap]:i.ALWAYS,[nx]:i.LESS,[rp]:i.LEQUAL,[ix]:i.EQUAL,[op]:i.GEQUAL,[sx]:i.GREATER,[rx]:i.NOTEQUAL};function Mt(R,b){let k=b.magFilter,ne=b.minFilter;if(b.type===jn&&b.format!==_s&&b.format!==Ss&&e.has("OES_texture_float_linear")===!1&&((k!==wt||ne!==wt&&ne!==Ta)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=wt,ne=ne!==wt&&ne!==pn&&b.mipmaps.length>0?Ta:wt),i.texParameteri(R,i.TEXTURE_WRAP_S,Je[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Je[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Je[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,tn[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,tn[ne]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wt||b.minFilter!==Hl&&b.minFilter!==bs||b.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Lt(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let ne=b.source,j=d.get(ne);j===void 0&&(j={},d.set(ne,j));let le=Z(b);if(le!==R.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[le].usedTimes++;let fe=j[R.__cacheKey];fe!==void 0&&(j[R.__cacheKey].usedTimes--,fe.usedTimes===0&&W(b)),R.__cacheKey=le,R.__webglTexture=j[le].texture}return k}function ut(R,b,k){return Math.floor(Math.floor(R/k)/b)}function En(R,b,k,ne){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,ne,b.data);else{le.sort((Te,L)=>Te.start-L.start);let fe=0;for(let Te=1;Te<le.length;Te++){let L=le[fe],Y=le[Te],ie=L.start+L.count,oe=ut(Y.start,b.width,4),me=ut(L.start,b.width,4);Y.start<=ie+1&&oe===me&&ut(Y.start+Y.count-1,b.width,4)===oe?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++fe,le[fe]=Y)}le.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Te=0,L=le.length;Te<L;Te++){let Y=le[Te],ie=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),me=ie%b.width,ge=Math.floor(ie/b.width),Xe=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Xe,se,k,ne,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Wt(R,b,k){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);let j=Lt(R,b),le=b.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+k);let fe=n.get(le);if(le.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),et=b.colorSpace===ir?null:st.getPrimaries(b.colorSpace),Ne=b.colorSpace===ir||se===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=v(b.image,!1,s.maxTextureSize);$=We(b,$);let ce=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),L=T(b.internalFormat,ce,Te,b.normalized,b.colorSpace,b.isVideoTexture);Mt(ne,b);let Y,ie=b.mipmaps,oe=b.isVideoTexture!==!0,me=fe.__version===void 0||j===!0,ge=le.dataReady,Xe=A(b,$);if(b.isDepthTexture)L=_(b.format===Ss,b.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Te,null));else if(b.isDataTexture)if(ie.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,ie[0].width,ie[0].height);for(let se=0,et=ie.length;se<et;se++)Y=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Te,Y.data):t.texImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,ce,Te,Y.data);b.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height),ge&&En(b,$,ce,Te)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Te,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,ie[0].width,ie[0].height,$.depth);for(let se=0,et=ie.length;se<et;se++)if(Y=ie[se],b.format!==Vi)if(ce!==null)if(oe){if(ge)if(b.layerUpdates.size>0){let Ne=gp(Y.width,Y.height,b.format,b.type);for(let xe of b.layerUpdates){let tt=Y.data.subarray(xe*Ne/Y.data.BYTES_PER_ELEMENT,(xe+1)*Ne/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,xe,Y.width,Y.height,1,ce,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,ce,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,L,Y.width,Y.height,$.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,ce,Te,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,L,Y.width,Y.height,$.depth,0,ce,Te,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,Xe,L,ie[0].width,ie[0].height);for(let se=0,et=ie.length;se<et;se++)Y=ie[se],b.format!==Vi?ce!==null?oe?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Te,Y.data):t.texImage2D(i.TEXTURE_2D,se,L,Y.width,Y.height,0,ce,Te,Y.data)}else if(b.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,L,$.width,$.height,$.depth),ge)if(b.layerUpdates.size>0){let se=gp($.width,$.height,b.format,b.type);for(let et of b.layerUpdates){let Ne=$.data.subarray(et*se/$.data.BYTES_PER_ELEMENT,(et+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,$.width,$.height,1,ce,Te,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ce,Te,$.data);else if(b.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,Xe,L,$.width,$.height,$.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ce,Te,$.data);else if(b.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,Xe,L,$.width,$.height);else{let se=$.width,et=$.height;for(let Ne=0;Ne<Xe;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,L,se,et,0,ce,Te,null),se>>=1,et>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==se){se.appendChild($),f.add(b),se.onpaint=tt=>{let nn=tt.changedElements;for(let Zi of f)nn.includes(Zi.image)&&(Zi.needsUpdate=!0)},se.requestPaint();return}let et;try{et=se.getElementImageDefaultSize($)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;se.requestPaint();return}let Ne=Math.ceil(et.width),xe=Math.ceil(et.height);if(Ne===0||xe===0)return;(me||R.__width!==Ne||R.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ne,R.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ne,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&me){let se=$e(ie[0]);t.texStorage2D(i.TEXTURE_2D,Xe,L,se.width,se.height)}for(let se=0,et=ie.length;se<et;se++)Y=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Te,Y):t.texImage2D(i.TEXTURE_2D,se,L,ce,Te,Y);b.generateMipmaps=!1}else if(oe){if(me){let se=$e($);t.texStorage2D(i.TEXTURE_2D,Xe,L,se.width,se.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Te,$)}else t.texImage2D(i.TEXTURE_2D,0,L,ce,Te,$);E(b)&&b.mipmapsAutoUpdate===!0&&w(ne),fe.__version=le.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ni(R,b,k){if(b.image.length!==6)return;let ne=Lt(R,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let le=n.get(j);if(j.version!==le.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let fe=st.getPrimaries(st.workingColorSpace),K=b.colorSpace===ir?null:st.getPrimaries(b.colorSpace),$=b.colorSpace===ir||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!ce&&!Te?L[xe]=v(b.image[xe],!0,s.maxCubemapSize):L[xe]=Te?b.image[xe].image:b.image[xe],L[xe]=We(b,L[xe]);let Y=L[0],ie=r.convert(b.format,b.colorSpace),oe=r.convert(b.type),me=T(b.internalFormat,ie,oe,b.normalized,b.colorSpace),ge=b.isVideoTexture!==!0,Xe=le.__version===void 0||ne===!0,se=j.dataReady,et=A(b,Y);Mt(i.TEXTURE_CUBE_MAP,b);let Ne;if(b.isDepthTexture){if(me=_(b.format===Ss,b.type),Xe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Y.width,Y.height,0,ie,oe,null)}else if(ce){ge&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,me,Y.width,Y.height);for(let xe=0;xe<6;xe++){Ne=L[xe].mipmaps;for(let tt=0;tt<Ne.length;tt++){let nn=Ne[tt];b.format!==Vi?ie!==null?ge?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,nn.width,nn.height,ie,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,me,nn.width,nn.height,0,nn.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,nn.width,nn.height,ie,oe,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,me,nn.width,nn.height,0,ie,oe,nn.data)}}}else{if(Ne=b.mipmaps,ge&&Xe){Ne.length>0&&et++;let xe=$e(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,ie,oe,L[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,L[xe].width,L[xe].height,0,ie,oe,L[xe].data);for(let tt=0;tt<Ne.length;tt++){let Zi=Ne[tt].image[xe].image;ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,Zi.width,Zi.height,ie,oe,Zi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,me,Zi.width,Zi.height,0,ie,oe,Zi.data)}}else{ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,oe,L[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ie,oe,L[xe]);for(let tt=0;tt<Ne.length;tt++){let nn=Ne[tt];ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,ie,oe,nn.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,me,ie,oe,nn.image[xe])}}}E(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),le.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,k,ne,j,le){let fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),$=T(k.internalFormat,fe,K,k.normalized,k.colorSpace),ce=n.get(b),Te=n.get(k);if(Te.__renderTarget=b,!ce.__hasExternalTextures){let L=Math.max(1,b.width>>le),Y=Math.max(1,b.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,$,L,Y,b.depth,0,fe,K,null):t.texImage2D(j,le,$,L,Y,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,Te.__webglTexture,0,Dt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,Te.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $i(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ne=b.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,le=_(b.stencilBuffer,j),fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(b),le,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let ne=b.textures;for(let j=0;j<ne.length;j++){let le=ne[j],fe=r.convert(le.format,le.colorSpace),K=r.convert(le.type),$=T(le.internalFormat,fe,K,le.normalized,le.colorSpace);he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(b),$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rn(R,b,k){let ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let le=ne?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ne?ve(b.depthTexture,0):ye(b.depthTexture,0);let fe=j.__webglTexture,K=Dt(b),$=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=b.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===_s)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else if(b.depthTexture.format===Ss)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xi(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=ne}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)Rn(b.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Rn(b.__webglFramebuffer[0],R,0):Rn(b.__webglFramebuffer,R,0);else if(k){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=i.createRenderbuffer(),$i(b.__webglDepthbuffer[ne],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),$i(b.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Di(R,b,k){let ne=n.get(R);b!==void 0&&Pt(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&xi(R)}function Ui(R){let b=R.texture,k=n.get(R),ne=n.get(b);R.addEventListener("dispose",B),P(R);let j=R.textures,le=R.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,o.memory.textures++),le){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let $=0;$<b.mipmaps.length;$++)k.__webglFramebuffer[K][$]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,$=j.length;K<$;K++){let ce=n.get(j[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&he(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ce=r.convert($.format,$.colorSpace),Te=r.convert($.type),L=T($.internalFormat,ce,Te,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=Dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$i(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Pt(k.__webglFramebuffer[K][$],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Pt(k.__webglFramebuffer[K],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,$=j.length;K<$;K++){let ce=j[K],Te=n.get(ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Te.__webglTexture),Mt(L,ce),Pt(k.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+K,L,0),E(ce)&&w(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),Mt(K,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Pt(k.__webglFramebuffer[$],R,b,i.COLOR_ATTACHMENT0,K,$);else Pt(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,K,0);E(b)?w(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&xi(R)}function O(R){let b=R.textures;for(let k=0,ne=b.length;k<ne;k++){let j=b[k];if(E(j)&&j.mipmapsAutoUpdate===!0){let le=C(R),fe=n.get(j).__webglTexture;t.bindTexture(le,fe),w(le),t.unbindTexture()}}}let Oi=[];function Nt(R){if(R.samples>0){if(he(R)===!1){let b=R.textures,k=R.width,ne=R.height,j=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),K=b.length>1;if(K)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Te=n.get(b[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,j,i.NEAREST),l===!0&&(Oi.length=0,Oi.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Oi.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Te=n.get(b[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Dt(R){return Math.min(s.maxSamples,R.samples)}function he(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function hn(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function We(R,b){let k=R.colorSpace,ne=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Yn&&k!==ir&&(st.getTransfer(k)===yt?(ne!==Vi||j!==li)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",k)),b}function $e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=ee,this.getTextureUnits=be,this.setTextureUnits=Se,this.setTexture2D=ye,this.setTexture2DArray=we,this.setTexture3D=ze,this.setTextureCube=ve,this.rebindTextures=Di,this.setupRenderTarget=Ui,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=xi,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=he,this.dispose=X}function vT(i,e){function t(n,s=ir){let r,o=st.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return i.BYTE;if(n===Qd)return i.SHORT;if(n===Aa)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===np)return i.ALPHA;if(n===ip)return i.RGB;if(n===Vi)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===sh)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===rh)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===Vl||n===Wl||n===Xl||n===ql)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ah||n===lh||n===ch||n===uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===fh||n===dh||n===ph||n===mh||n===Yl||n===gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===fh)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ph)return r.COMPRESSED_R11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yl)return r.COMPRESSED_RG11_EAC;if(n===gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh||n===Th||n===Ah||n===wh||n===Eh||n===Rh||n===Ch||n===Ih)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_h)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ch)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lh||n===Ph||n===Nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lh)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Uh||n===Kl||n===Oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var MT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bT=`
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

}`,Lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:MT,fragmentShader:bT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pp=class extends is{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Lp,g={},v=t.getContextAttributes(),E=null,w=null,C=[],T=[],_=new Be,A=null,P=null,I=new dn;I.viewport=new gt;let F=new dn;F.viewport=new gt;let B=[I,F],U=new Yu,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=C[Z];return ye===void 0&&(ye=new la,C[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=C[Z];return ye===void 0&&(ye=new la,C[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=C[Z];return ye===void 0&&(ye=new la,C[Z]=ye),ye.getHandSpace()};function J(Z){let ye=T.indexOf(Z.inputSource);if(ye===-1)return;let we=C[ye];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||o),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<C.length;Z++){let ye=T[Z];ye!==null&&(T[Z]=null,C[Z].disconnect(ye))}G=null,X=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,w=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ze=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Ss:_s,ze=v.stencil?_o:rs);let Je={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new vi(h.textureWidth,h.textureHeight,{format:Vi,type:li,depthTexture:new Zs(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new vi(d.framebufferWidth,d.framebufferHeight,{format:Vi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let ye=0;ye<Z.removed.length;ye++){let we=Z.removed[ye],ze=T.indexOf(we);ze>=0&&(T[ze]=null,C[ze].disconnect(we))}for(let ye=0;ye<Z.added.length;ye++){let we=Z.added[ye],ze=T.indexOf(we);if(ze===-1){for(let Je=0;Je<C.length;Je++)if(Je>=T.length){T.push(we),ze=Je;break}else if(T[Je]===null){T[Je]=we,ze=Je;break}if(ze===-1)break}let ve=C[ze];ve&&ve.connect(we)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,we=Z.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(we=m.depthFar)),U.near=F.near=I.near=ye,U.far=F.far=I.far=we,(G!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,X=U.far),U.layers.mask=Z.layers.mask|6,I.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let ze=Z.parent,ve=U.cameras;q(U,ze);for(let Je=0;Je<ve.length;Je++)q(ve[Je],ze);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,U,ze)};function ee(Z,ye,we){we===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ro*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let be=null;function Se(Z,ye){if(u=ye.getViewerPose(c||o),p=ye,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ze=!1;we.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let Ve=0;Ve<we.length;Ve++){let Mt=we[Ve],Lt=null;if(d!==null)Lt=d.getViewport(Mt);else{let En=f.getViewSubImage(h,Mt);Lt=En.viewport,Ve===0&&(e.setRenderTargetTextures(w,En.colorTexture,En.depthStencilTexture),e.setRenderTarget(w))}let ut=B[Ve];ut===void 0&&(ut=new dn,ut.layers.enable(Ve),ut.viewport=new gt,B[Ve]=ut),ut.matrix.fromArray(Mt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Ve===0&&(U.matrix.copy(ut.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(ut)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ve=f.getDepthInformation(we[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<we.length;Ve++){let Mt=we[Ve].camera;if(Mt){let Lt=g[Mt];Lt||(Lt=new Rl,g[Mt]=Lt);let ut=f.getCameraImage(Mt);Lt.sourceTexture=ut}}}}for(let we=0;we<C.length;we++){let ze=T[we],ve=C[we];ze!==null&&ve!==void 0&&ve.update(ze,ye,c||o)}be&&be(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let ct=new Ox;ct.setAnimationLoop(Se),this.setAnimationLoop=function(Z){be=Z},this.dispose=function(){}}},ST=new He,qx=new Ke;qx.set(-1,0,0,0,1,0,0,0,1);function TT(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,dp(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Jn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Jn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,w=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(ST.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AT(i,e,t,n){let s={},r={};function o(v,E){let w=E.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,E){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",m));let C=E.program;n.updateUBOMapping(v,C);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let E=i.createBuffer(),w=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],w=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=w.length;T<_;T++){let A=w[T];if(Array.isArray(A))for(let P=0,I=A.length;P<I;P++)u(A[P],T,P,C);else u(A,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,w,C){if(h(v,E,w,C)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let P=0;P<_.length;P++){let I=_[P],F=y(I,!0);f(I,v.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,E,w){typeof v=="number"||typeof v=="boolean"?E[w]=v:v.isMatrix3?(E[w]=v.elements[0],E[w+1]=v.elements[1],E[w+2]=v.elements[2],E[w+3]=0,E[w+4]=v.elements[3],E[w+5]=v.elements[4],E[w+6]=v.elements[5],E[w+7]=0,E[w+8]=v.elements[6],E[w+9]=v.elements[7],E[w+10]=v.elements[8],E[w+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-w),w):v.toArray(E,w)}function h(v,E,w,C){let T=v.value,_=E+"_"+w;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);let A=C[_],P=!1;for(let I=0;I<T.length;I++)d(T[I],A,I)===!0&&(P=!0);return P}return d(T,C,_)}function d(v,E,w){if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{let C=E[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let E=v.uniforms,w=0,C=16;for(let _=0,A=E.length;_<A;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let I=0,F=P.length;I<F;I++){let B=P[I],U=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(E[_])||Array.isArray(B.value),X=w;for(let W=0,Q=U.length;W<Q;W++){let q=U[W],ee=y(q,G),be=w%C,Se=be%ee.boundary,ct=be+Se;w+=Se,ct!==0&&C-ct<ee.storage&&(w+=C-ct),W===0&&(X=w),w+=ee.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((w-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let T=w%C;return T>0&&(w+=C-T),v.__size=w,v.__cache={},this}function y(v,E){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var wT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function ET(){return As===null&&(As=new pa(wT,16,16,Pr,os),As.name="DFG_LUT",As.minFilter=pn,As.magFilter=pn,As.wrapS=Bi,As.wrapT=Bi,As.generateMipmaps=!1,As.needsUpdate=!0),As}var Yh=class{constructor(e={}){let{canvas:t=ox(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([oh,rh,sh]),g=new Set([li,rs,Aa,_o,th,nh]),v=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,_=[],A=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,U=null,G=null,X=null;this._outputColorSpace=At;let J=0,W=0,Q=null,q=-1,ee=null,be=new gt,Se=new gt,ct=null,Z=new Ce(0),ye=0,we=t.width,ze=t.height,ve=1,Je=null,tn=null,Ve=new gt(0,0,we,ze),Mt=new gt(0,0,we,ze),Lt=!1,ut=new Tr,En=new Uu,Wt=!1,Ni=!1,Pt=new He,$i=new D,Rn=new gt,xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Di=!1;function Ui(){return Q===null?ve:1}let O=n;function Oi(S,N){return t.getContext(S,N)}let Nt,Dt,he,hn,We,$e,R,b,k,ne,j,le,fe,K,$,ce,Te,L,Y,ie,oe,me,ge;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",xe,!1),O===null){let N="webgl2";if(O=Oi(N,S),O===null)throw Oi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ge("WebGLRenderer: "+S.message),S}function Xe(){Nt=new Bb(O),Nt.init(),oe=new vT(O,Nt),Dt=new Eb(O,Nt,e,oe),he=new _T(O,Nt),Dt.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),U=O.createFramebuffer(),G=O.createFramebuffer(),X=O.createFramebuffer(),hn=new Gb(O),We=new sT,$e=new yT(O,Nt,he,We,Dt,oe,hn),R=new Fb(I),b=new zv(O),me=new Ab(O,b),k=new kb(O,b,hn,me),ne=new Vb(O,k,b,me,hn),L=new Hb(O,Dt,$e),$=new Rb(We),j=new iT(I,R,Nt,Dt,me,$),le=new TT(I,We),fe=new oT,K=new fT(Nt),Te=new Tb(I,R,he,ne,p,l),ce=new xT(I,ne,Dt),ge=new AT(O,hn,Dt,he),Y=new wb(O,Nt,hn),ie=new zb(O,Nt,hn),hn.programs=j.programs,I.capabilities=Dt,I.extensions=Nt,I.properties=We,I.renderLists=fe,I.shadowMap=ce,I.state=he,I.info=hn}y!==li&&(P=new Xb(y,t.width,t.height,a,s,r));let se=new Pp(I,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Nt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Nt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(we,ze,!1))},this.getSize=function(S){return S.set(we,ze)},this.setSize=function(S,N,V=!0){if(se.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,ze=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(we*ve,ze*ve).floor()},this.setDrawingBufferSize=function(S,N,V){we=S,ze=N,ve=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===li){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(be)},this.getViewport=function(S){return S.copy(Ve)},this.setViewport=function(S,N,V,z){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,N,V,z),he.viewport(be.copy(Ve).multiplyScalar(Ui()).round())},this.getScissor=function(S){return S.copy(Mt)},this.setScissor=function(S,N,V,z){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,N,V,z),he.scissor(Se.copy(Mt).multiplyScalar(Ui()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){he.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){Je=S},this.setTransparentSort=function(S){tn=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let z=0;if(S){let H=!1;if(Q!==null){let de=Q.texture.format;H=m.has(de)}if(H){let de=Q.texture.type,Ee=g.has(de),pe=Te.getClearColor(),Me=Te.getClearAlpha(),Oe=pe.r,qe=pe.g,ht=pe.b;Ee?(v[0]=Oe,v[1]=qe,v[2]=ht,v[3]=Me,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=Oe,E[1]=qe,E[2]=ht,E[3]=Me,O.clearBufferiv(O.COLOR,0,E))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Te.dispose(),fe.dispose(),K.dispose(),$e.dispose(),We.dispose(),R.dispose(),ne.dispose(),k.dispose(),me.dispose(),ge.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",E0),se.removeEventListener("sessionend",R0),Yr.stop()};function et(S){S.preventDefault(),xl("WebGLRenderer: Context Lost."),F=!0}function Ne(){xl("WebGLRenderer: Context Restored."),F=!1;let S=hn.autoReset,N=ce.enabled,V=ce.autoUpdate,z=ce.needsUpdate,H=ce.type;Xe(),hn.autoReset=S,ce.enabled=N,ce.autoUpdate=V,ce.needsUpdate=z,ce.type=H}function xe(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function tt(S){let N=S.target;N.removeEventListener("dispose",tt),nn(N)}function nn(S){Zi(S),We.remove(S)}function Zi(S){let N=We.get(S).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,z,H,de){N===null&&(N=xi);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=Ly(S,N,V,z,H);he.setMaterial(z,Ee);let Me=V.index,Oe=1;if(z.wireframe===!0){if(Me=k.getWireframeAttribute(V),Me===void 0)return;Oe=2}let qe=V.drawRange,ht=V.attributes.position,Pe=qe.start*Oe,ot=(qe.start+qe.count)*Oe;de!==null&&(Pe=Math.max(Pe,de.start*Oe),ot=Math.min(ot,(de.start+de.count)*Oe)),Me!==null?(Pe=Math.max(Pe,0),ot=Math.min(ot,Me.count)):ht!=null&&(Pe=Math.max(Pe,0),ot=Math.min(ot,ht.count));let Xt=ot-Pe;if(Xt<0||Xt===1/0)return;me.setup(H,z,pe,V,Me);let Tt,St=Y;if(Me!==null&&(Tt=b.get(Me),St=ie,St.setIndex(Tt)),H.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*Ui()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(H.isLine){let On=z.linewidth;On===void 0&&(On=1),he.setLineWidth(On*Ui()),H.isLineSegments?St.setMode(O.LINES):H.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else H.isPoints?St.setMode(O.POINTS):H.isSprite&&St.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))St.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let On=H._multiDrawStarts,Re=H._multiDrawCounts,Xn=H._multiDrawCount,_t=Me?b.get(Me).bytesPerElement:1,Kr=We.get(z).currentProgram.getUniforms();for(let Fn=0;Fn<Xn;Fn++)Kr.setValue(O,"_gl_DrawID",Fn),St.render(On[Fn]/_t,Re[Fn])}else if(H.isInstancedMesh)St.renderInstances(Pe,Xt,H.count);else if(V.isInstancedBufferGeometry){let On=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Re=Math.min(V.instanceCount,On);St.renderInstances(Pe,Xt,Re)}else St.render(Pe,Xt)};function w0(S,N,V,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),Wt===!0&&$.setState(S,V,!1),S.transparent===!0&&S.side===Ut&&S.forceSinglePass===!1?(S.side=Jn,S.needsUpdate=!0,Qa(S,N,z),S.side=Hi,S.needsUpdate=!0,Qa(S,N,z),S.side=Ut):Qa(S,N,z)}this.compile=function(S,N,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,N,V),T=K.get(V),T.init(N),A.push(T),V.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),Ni=this.localClippingEnabled,Wt=$.init(this.clippingPlanes,Ni),Wt===!0&&$.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(T.state.shadowsArray,V,N);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let pe=de[Ee];w0(pe,V,N,H),z.add(pe)}else w0(de,V,N,H),z.add(de)}),T=A.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,N,V=null){let z=this.compile(S,N,V);return new Promise(H=>{function de(){if(z.forEach(function(Ee){let Me=We.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&z.delete(Ee)}),z.size===0){H(S);return}setTimeout(de,10)}Nt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let td=null;function Cy(S){td&&td(S)}function E0(){Yr.stop()}function R0(){Yr.start()}let Yr=new Ox;Yr.setAnimationLoop(Cy),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(S){td=S,se.setAnimationLoop(S),S===null?Yr.stop():Yr.start()},se.addEventListener("sessionstart",E0),se.addEventListener("sessionend",R0),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(S,N);let V=se.enabled===!0&&se.isPresenting===!0,z=P!==null&&(Q===null||V)&&P.begin(I,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,Q),T=K.get(S,A.length),T.init(N),T.state.textureUnits=$e.getTextureUnits(),A.push(T),Pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?En.setFromArrayCamera(N):ut.setFromProjectionMatrix(Pt,ki,N.reversedDepth),Ni=this.localClippingEnabled,Wt=$.init(this.clippingPlanes,Ni),C=fe.get(S,_.length),C.init(),_.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ee=I.xr.getDepthSensingMesh();Ee!==null&&nd(Ee,N,-1/0,I.sortObjects)}nd(S,N,0,I.sortObjects),C.finish(),B!==null&&B.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(Je,tn),Di=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Di&&Te.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&$.beginShadows();let H=T.state.shadowsArray;if(ce.render(H,S,N),Wt===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let Ee=C.opaque,pe=C.transmissive;if(T.setupLights(),N.isArrayCamera){let Me=N.cameras;if(pe.length>0)for(let Oe=0,qe=Me.length;Oe<qe;Oe++){let ht=Me[Oe];I0(Ee,pe,S,ht)}Di&&Te.render(S);for(let Oe=0,qe=Me.length;Oe<qe;Oe++){let ht=Me[Oe];C0(C,S,ht,ht.viewport)}}else pe.length>0&&I0(Ee,pe,S,N),Di&&Te.render(S),C0(C,S,N)}Q!==null&&W===0&&($e.updateMultisampleRenderTarget(Q),$e.updateRenderTargetMipmap(Q)),z&&P.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),me.resetDefaultState(),q=-1,ee=null,A.pop(),A.length>0?(T=A[A.length-1],$e.setTextureUnits(T.state.textureUnits),Wt===!0&&$.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,B!==null&&B.renderEnd()};function nd(S,N,V,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ee=N.isArrayCamera?En:ut;if(!S.frustumCulled||S.intersectsFrustum(Ee)){z&&Rn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pt);let pe=ne.update(S),Me=S.material;Me.visible&&C.push(S,pe,Me,V,Rn.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ee=N.isArrayCamera?En:ut;if(!S.frustumCulled||S.intersectsFrustum(Ee)){let pe=ne.update(S),Me=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Rn.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Rn.copy(pe.boundingSphere.center)),Rn.applyMatrix4(S.matrixWorld).applyMatrix4(Pt)),Array.isArray(Me)){let Oe=pe.groups;for(let qe=0,ht=Oe.length;qe<ht;qe++){let Pe=Oe[qe],ot=Me[Pe.materialIndex];ot&&ot.visible&&C.push(S,pe,ot,V,Rn.z,Pe,N)}}else Me.visible&&C.push(S,pe,Me,V,Rn.z,null,N)}}}let de=S.children;for(let Ee=0,pe=de.length;Ee<pe;Ee++)nd(de[Ee],N,V,z)}function C0(S,N,V,z){let{opaque:H,transmissive:de,transparent:Ee}=S;T.setupLightsView(V),Wt===!0&&$.setGlobalState(I.clippingPlanes,V),z&&he.viewport(be.copy(z)),H.length>0&&Hc(H,N,V),de.length>0&&Hc(de,N,V),Ee.length>0&&Hc(Ee,N,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function I0(S,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Pe=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new vi(1,1,{generateMipmaps:!0,type:Pe?os:li,minFilter:bs,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let de=T.state.transmissionRenderTarget[z.id],Ee=z.viewport||be;de.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);let pe=I.getRenderTarget(),Me=I.getActiveCubeFace(),Oe=I.getActiveMipmapLevel();I.setRenderTarget(de),I.getClearColor(Z),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),Di&&Te.render(V);let qe=I.toneMapping;I.toneMapping=Ms;let ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Wt===!0&&$.setGlobalState(I.clippingPlanes,z),Hc(S,V,z),$e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ot=0,Xt=N.length;ot<Xt;ot++){let Tt=N[ot],{object:St,geometry:On,material:Re,group:Xn}=Tt;if(Re.side===Ut&&St.layers.test(z.layers)){let _t=Re.side;Re.side=Jn,Re.needsUpdate=!0,L0(St,V,z,On,Re,Xn),Re.side=_t,Re.needsUpdate=!0,Pe=!0}}Pe===!0&&($e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de))}I.setRenderTarget(pe,Me,Oe),I.setClearColor(Z,ye),ht!==void 0&&(z.viewport=ht),I.toneMapping=qe}function Hc(S,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,de=S.length;H<de;H++){let Ee=S[H],{object:pe,geometry:Me,group:Oe}=Ee,qe=Ee.material;qe.allowOverride===!0&&z!==null&&(qe=z),pe.layers.test(V.layers)&&L0(pe,N,V,Me,qe,Oe)}}function L0(S,N,V,z,H,de){B!==null&&H.isNodeMaterial&&B.setObject(S,H),S.onBeforeRender(I,N,V,z,H,de),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,N,V,z,S,de),H.transparent===!0&&H.side===Ut&&H.forceSinglePass===!1?(H.side=Jn,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Hi,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Ut):I.renderBufferDirect(V,N,z,H,S,de),S.onAfterRender(I,N,V,z,H,de)}function P0(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function Qa(S,N,V){N.isScene!==!0&&(N=xi);let z=We.get(S),H=T.state.lights,de=T.state.shadowsArray,Ee=H.state.version,pe=j.getParameters(S,H.state,de,N,V,T.state.lightProbeGridArray),Me=j.getProgramCacheKey(pe),Oe=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",tt),Oe=new Map,z.programs=Oe,z.programVariants=new Map);let ht=Oe.get(Me);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===Ee)return D0(S,pe),ht}else pe.uniforms=j.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,pe),S.onBeforeCompile(pe,I),ht=j.acquireProgram(pe,Me),Oe.set(Me,ht),z.uniforms=pe.uniforms;let Pe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=$.uniform),D0(S,pe),z.needsLights=Ny(S),z.lightsStateVersion=Ee,z.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=P0(T.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function Iy(S,N,V,z,H){let de=We.get(S),Ee=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(Ee);return pe===void 0?(pe=Qa(S,N,V),de.programVariants.set(Ee,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function N0(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ea.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function D0(S,N){let V=We.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Ly(S,N,V,z,H){N.isScene!==!0&&(N=xi),$e.resetTextureUnits();let de=N.fog,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,pe=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:st.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Oe=R.get(z.envMap||Ee,Me),qe=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ht=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,Xt=!!V.morphAttributes.color,Tt=Ms;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let St=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,On=St!==void 0?St.length:0,Re=We.get(z),Xn=T.state.lights;if(Wt===!0&&(Ni===!0||S!==ee)){let Ct=S===ee&&z.id===q;$.setState(z,S,Ct)}let _t=!1,Kr=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Xn.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Oe||z.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==qe||Re.vertexTangents!==ht||Re.morphTargets!==Pe||Re.morphNormals!==ot||Re.morphColors!==Xt||Re.morphTargetsCount!==On||Re.numLightProbeGrids!==P0(T.state.lightProbeGridArray)?_t=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==Tt)&&(Kr=!0):(_t=!0,Re.__version=z.version);let Fn=Re.currentProgram;(_t===!0||Kr===!0)&&(Fn=Kr===!0?Iy(z,N,H,pe,Tt):Qa(z,N,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Fn,Re));let Vc=!1,gr=!1,$r=!1,mt=Fn.getUniforms(),Mn=Re.uniforms;if(he.useProgram(Fn.program)&&(Vc=!0,gr=!0,$r=!0),z.id!==q&&(q=z.id,gr=!0),Vc||ee!==S){he.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",S.projectionMatrix),mt.setValue(O,"viewMatrix",S.matrixWorldInverse);let fn=mt.map.cameraPosition;fn!==void 0&&fn.setValue(O,$i.setFromMatrixPosition(S.matrixWorld)),Dt.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,gr=!0,$r=!0)}if(Re.needsLights&&(Xn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",Xn.state.sunShadowMap,$e),Xn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",Xn.state.directionalShadowMap,$e),Xn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",Xn.state.spotShadowMap,$e),Xn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",Xn.state.pointShadowMap,$e)),H.isSkinnedMesh){mt.setOptional(O,H,"bindMatrix"),mt.setOptional(O,H,"bindMatrixInverse");let Ct=H.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(O,"boneTexture",Ct.boneTexture,$e))}H.isBatchedMesh&&(mt.setOptional(O,H,"batchingTexture"),mt.setValue(O,"batchingTexture",H._matricesTexture,$e),mt.setOptional(O,H,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",H._indirectTexture,$e),mt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",H._colorsTexture,$e));let Ji=V.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&L.update(H,V,Fn),(gr||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,mt.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Mn.envMapIntensity.value=N.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=ET()),gr){if(mt.setValue(O,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&Py(Mn,$r),de&&z.fog===!0&&le.refreshFogUniforms(Mn,de),le.refreshMaterialUniforms(Mn,z,ve,ze,T.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Ct=w,fn=0;for(let ps of T.state.lightProbeGridArray)ps.texture!==null&&(Ct.textures[fn]=ps.texture,Ct.min[fn]=ps.boundingBox.min,Ct.max[fn]=ps.boundingBox.max,Ct.resolution[fn]=ps.resolution,Ct.intensity[fn]=ps.intensity,fn++);for(let ps in Ct)Ct[ps].length=fn;Mn.probesSH.value=Ct.textures,Mn.probesMin.value=Ct.min,Mn.probesMax.value=Ct.max,Mn.probesResolution.value=Ct.resolution,Mn.probesIntensity.value=Ct.intensity}Ea.upload(O,N0(Re),Mn,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ea.upload(O,N0(Re),Mn,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(O,"center",H.center),mt.setValue(O,"modelViewMatrix",H.modelViewMatrix),mt.setValue(O,"normalMatrix",H.normalMatrix),mt.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ct=z.uniformsGroups;for(let fn=0,ps=Ct.length;fn<ps;fn++){let O0=Ct[fn];ge.update(O0,Fn),ge.bind(O0,Fn)}}return Fn}function Py(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Ny(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,V){let z=We.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(S.texture).__webglTexture=N,We.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=We.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){Q=S,J=N,W=V;let z=null,H=!1,de=!1;if(S){let pe=We.get(S);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),be.copy(S.viewport),Se.copy(S.scissor),ct=S.scissorTest,he.viewport(be),he.scissor(Se),he.setScissorTest(ct),q=-1;return}else if(pe.__webglFramebuffer===void 0)$e.setupRenderTarget(S);else if(pe.__hasExternalTextures)$e.rebindTextures(S,We.get(S.texture).__webglTexture,We.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(pe.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Oe=We.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?z=Oe[N][V]:z=Oe[N],H=!0):S.samples>0&&$e.useMultisampledRTT(S)===!1?z=We.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[V]:z=Oe,be.copy(S.viewport),Se.copy(S.scissor),ct=S.scissorTest}else be.copy(Ve).multiplyScalar(ve).round(),Se.copy(Mt).multiplyScalar(ve).round(),ct=Lt;if(V!==0&&(z=U),he.bindFramebuffer(O.FRAMEBUFFER,z)&&he.drawBuffers(S,z),he.viewport(be),he.scissor(Se),he.setScissorTest(ct),H){let pe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,V)}else if(de){let pe=N;for(let Me=0;Me<S.textures.length;Me++){let Oe=We.get(S.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,Oe.__webglTexture,V,pe)}}else if(S!==null&&V!==0){let pe=We.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,V)}q=-1};function U0(S){let N=We.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Dt.textureFormatReadable(S.format),N.__typeReadable=Dt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,z,H,de,Ee,pe=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me){let Oe=he.getBoundFramebuffer(O.READ_FRAMEBUFFER);he.bindFramebuffer(O.READ_FRAMEBUFFER,Me);try{let qe=S.textures[pe],ht=qe.format,Pe=qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let ot=U0(qe);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H&&O.readPixels(N,V,z,H,oe.convert(ht),oe.convert(Pe),de)}finally{he.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,z,H,de,Ee,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H){let Oe=he.getBoundFramebuffer(O.READ_FRAMEBUFFER);he.bindFramebuffer(O.READ_FRAMEBUFFER,Me);let qe=S.textures[pe],ht=qe.format,Pe=qe.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let ot=U0(qe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(N,V,z,H,oe.convert(ht),oe.convert(Pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lx(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Xt),O.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),de=Math.floor(S.image.height*z),Ee=N!==null?N.x:0,pe=N!==null?N.y:0;$e.setTexture2D(S,0),he.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Ee,pe,H,de),he.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,z=null,H=0,de=0){let Ee,pe,Me,Oe,qe,ht,Pe,ot,Xt,Tt=S.isCompressedTexture?S.mipmaps[de]:S.image;if(V!==null)Ee=V.max.x-V.min.x,pe=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,qe=V.min.y,ht=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-H);Ee=Math.floor(S.width*mt),pe=Math.floor(S.height*mt),S.isDataArrayTexture?Me=Tt.depth:S.isData3DTexture?Me=Math.floor(Tt.depth*mt):Me=1,Oe=0,qe=0,ht=0}z!==null?(Pe=z.x,ot=z.y,Xt=z.z):(Pe=0,ot=0,Xt=0);let St=oe.convert(N.format),On=oe.convert(N.type),Re;N.isData3DTexture?($e.setTexture3D(N,0),Re=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),Re=O.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),Re=O.TEXTURE_2D),he.activeTexture(O.TEXTURE0),he.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Xn=he.getParameter(O.UNPACK_ROW_LENGTH),_t=he.getParameter(O.UNPACK_IMAGE_HEIGHT),Kr=he.getParameter(O.UNPACK_SKIP_PIXELS),Fn=he.getParameter(O.UNPACK_SKIP_ROWS),Vc=he.getParameter(O.UNPACK_SKIP_IMAGES);he.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),he.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),he.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),he.pixelStorei(O.UNPACK_SKIP_ROWS,qe),he.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let gr=S.isDataArrayTexture||S.isData3DTexture,$r=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let mt=We.get(S),Mn=We.get(N),Ji=We.get(mt.__renderTarget),Ct=We.get(Mn.__renderTarget);he.bindFramebuffer(O.READ_FRAMEBUFFER,Ji.__webglFramebuffer),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let fn=0;fn<Me;fn++)gr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(S).__webglTexture,H,ht+fn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(N).__webglTexture,de,Xt+fn)),O.blitFramebuffer(Oe,qe,Oe+Ee,qe+pe,Pe,ot,Pe+Ee,ot+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);he.bindFramebuffer(O.READ_FRAMEBUFFER,null),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||We.has(S)){let mt=We.get(S),Mn=We.get(N);he.bindFramebuffer(O.READ_FRAMEBUFFER,G),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Ji=0;Ji<Me;Ji++)gr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,H,ht+Ji):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,H),$r?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,de,Xt+Ji):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,de),H!==0?O.blitFramebuffer(Oe,qe,Oe+Ee,qe+pe,Pe,ot,Pe+Ee,ot+pe,O.COLOR_BUFFER_BIT,O.NEAREST):$r?O.copyTexSubImage3D(Re,de,Pe,ot,Xt+Ji,Oe,qe,Ee,pe):O.copyTexSubImage2D(Re,de,Pe,ot,Oe,qe,Ee,pe);he.bindFramebuffer(O.READ_FRAMEBUFFER,null),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $r?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Re,de,Pe,ot,Xt,Ee,pe,Me,St,On,Tt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,de,Pe,ot,Xt,Tt.width,Tt.height,Me,St,Tt.data):O.texSubImage3D(Re,de,Pe,ot,Xt,Ee,pe,Me,St,On,Tt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,de,Pe,ot,Ee,pe,St,On,Tt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,de,Pe,ot,Tt.width,Tt.height,St,Tt.data):O.texSubImage2D(O.TEXTURE_2D,de,Pe,ot,Ee,pe,St,On,Tt);he.pixelStorei(O.UNPACK_ROW_LENGTH,Xn),he.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),he.pixelStorei(O.UNPACK_SKIP_PIXELS,Kr),he.pixelStorei(O.UNPACK_SKIP_ROWS,Fn),he.pixelStorei(O.UNPACK_SKIP_IMAGES,Vc),de===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Re),he.unbindTexture()},this.initRenderTarget=function(S){We.get(S).__webglFramebuffer===void 0&&$e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$e.setTextureCube(S,0):S.isData3DTexture?$e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$e.setTexture2DArray(S,0):$e.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){J=0,W=0,Q=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var RT=new Float64Array(1),bR=new Int32Array(RT.buffer);function Np(i,e){if(e===sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===wa||e===$l){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===wa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Zh(i){let e=new Map,t=new Map,n=i.clone();return Kx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Kx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Kx(i.children[n],e.children[n],t)}var Pa=class extends vs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Jh(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jh(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new em(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=tr.extractUrlBase(e);o=tr.resolveURL(c,this.path)}else o=tr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new va(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qx){try{o[rt.KHR_BINARY_GLTF]=new tm(e)}catch(f){s&&s(f);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case rt.KHR_MATERIALS_UNLIT:o[f]=new Bp;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[f]=new nm(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[f]=new im;break;case rt.KHR_MESH_QUANTIZATION:o[f]=new sm;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function CT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ht(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fp=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Yn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Rr(u),c.distance=f;break;case"spot":c=new fo(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Es(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Bp=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},kp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(s)}},Gp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,At)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Yn),Promise.all(s)}},Yp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,At)),Promise.all(s)}},$p=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Jp=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Jh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},em=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Wi.TRIANGLES&&c.mode!==Wi.TRIANGLE_STRIP&&c.mode!==Wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let y=new He,m=new D,g=new zt,v=new D(1,1,1),E=new bi(p.geometry,p.material,h);for(let C=0;C<h;C++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&v.fromBufferAttribute(l.SCALE,C),E.setMatrixAt(C,y.compose(m,g,v));let w=null;for(let C in l)if(C==="_COLOR_0"){let T=l[C];E.instanceColor=new Mi(T.array,T.itemSize,T.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(w===null){let _=E.geometry;w=new bn,w.name=_.name;for(let A in _.attributes)w.setAttribute(A,_.attributes[A]);for(let A in _.morphAttributes)w.morphAttributes[A]=_.morphAttributes[A];_.index!==null&&w.setIndex(_.index),w.morphTargetsRelative=_.morphTargetsRelative;for(let A of _.groups)w.addGroup(A.start,A.count,A.materialIndex);_.boundingBox!==null&&(w.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(w.boundingSphere=_.boundingSphere.clone()),w.drawRange.start=_.drawRange.start,w.drawRange.count=_.drawRange.count,w.userData=Object.assign({},_.userData),E.geometry=w}let T=l[C];w.setAttribute(C,new Mi(T.array,T.itemSize,T.normalized))}Gt.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Qx="glTF",ec=12,$x={JSON:1313821514,BIN:5130562},tm=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ec,r=new DataView(e,ec),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===$x.JSON){let c=new Uint8Array(e,ec+o,a);this.content=n.decode(c)}else if(l===$x.BIN){let c=ec+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=om[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=om[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=La[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}f(d)},a,c,Yn,h)})})}},im=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sm=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},jh=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,y=p-c,m=-2*d+3*h,g=d-h,v=1-m,E=g-h+f;for(let w=0;w!==a;w++){let C=o[y+w+a],T=o[y+w+l]*u,_=o[p+w+a],A=o[p+w]*u;r[w]=v*C+E*T+m*_+g*A}return r}},IT=new zt,rm=class extends jh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return IT.fromArray(r).normalize().toArray(r),r}},Wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},La={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zx={9728:wt,9729:pn,9984:Ta,9985:Qu,9986:Hl,9987:bs},Jx={33071:Bi,33648:ia,10497:br},Dp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},om={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LT={CUBICSPLINE:void 0,LINEAR:so,STEP:io},Up={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function PT(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),i.DefaultMaterial}function vo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NT(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function DT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function UT(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Op(t.attributes):e=i.indices+":"+Op(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Op(i.targets[n]);return e}function Op(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function am(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var FT=new He,lm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Er(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new va(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return vo(r,a,s),Es(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(tr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Dp[s.type],a=La[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Cn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Dp[s.type],c=La[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(d&&d!==f){let g=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=t.cache.get(v);E||(y=new c(a,g*d,s.count*d/u),E=new oo(y,d/u),t.cache.add(v,E)),m=new Sr(E,l,h%d/u,p)}else a===null?y=new c(s.count*l):y=new c(a,h,s.count*l),m=new Cn(y,l,p);if(s.sparse!==void 0){let g=Dp.SCALAR,v=La[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,C=new v(o[1],E,s.sparse.count*g),T=new c(o[2],w,s.sparse.count*l);a!==null&&(m=new Cn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,A=C.length;_<A;_++){let P=C[_];if(m.setX(P,T[_*l]),l>=2&&m.setY(P,T[_*l+1]),l>=3&&m.setZ(P,T[_*l+2]),l>=4&&m.setW(P,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Zx[h.magFilter]||pn,u.minFilter=Zx[h.minFilter]||bs,u.wrapS=Jx[h.wrapS]||br,u.wrapT=Jx[h.wrapT]||br,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wt&&u.minFilter!==pn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(m){let g=new mn(m);g.needsUpdate=!0,d(g)}),t.load(tr.resolveURL(h,r.path),y,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Es(h,o),h.userData.mimeType=o.mimeType||OT(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ga,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ma,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let f=s[rt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Yn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,At)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);let u=r.alphaMode||Up.OPAQUE;if(u===Up.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Up.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let f=r.emissiveFactor;a.emissive=new Ce().setRGB(f[0],f[1],f[2],Yn)}return r.emissiveTexture!==void 0&&o!==jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Es(f,r),t.associations.set(f,{materials:e}),r.extensions&&vo(s,f,r),f})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=UT(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=jx(new bn,c,t),c.mode===Wi.TRIANGLE_STRIP?h=h.then(d=>Np(d,$l)):c.mode===Wi.TRIANGLE_FAN&&(h=h.then(d=>Np(d,wa))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?PT(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],m=o[d],g,v=c[d];if(m.mode===Wi.TRIANGLES||m.mode===Wi.TRIANGLE_STRIP||m.mode===Wi.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&w?new Ml(y,v):new pt(y,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Wi.LINES)g=new Sl(y,v);else if(m.mode===Wi.LINE_STRIP)g=new lo(y,v);else if(m.mode===Wi.LINE_LOOP)g=new Tl(y,v);else if(m.mode===Wi.POINTS)g=new Al(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&DT(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Es(g,r),m.extensions&&vo(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&vo(s,f[0],r),f[0];let h=new kt;r.extensions&&vo(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(Hh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new po(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new He;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],y=f[3],m=f[4],g=[];for(let E=0,w=h.length;E<w;E++){let C=h[E],T=d[E],_=p[E],A=y[E],P=m[E];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,T,_,A,P);if(I)for(let F=0;F<I.length;F++)g.push(I[F])}let v=new uo(r,void 0,g);return Es(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,FT)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new da:c.length>1?u=new kt:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Es(u,r),r.extensions&&vo(n,u,r),r.matrix!==void 0){let f=new He;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new kt;n.name&&(r.name=s.createUniqueName(n.name)),Es(r,n),n.extensions&&vo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Zh(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Kn||h instanceof mn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Nr[r.path]===Nr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Nr[r.path]){case Nr.weights:u=js;break;case Nr.rotation:u=Qs;break;case Nr.translation:case Nr.scale:u=wr;break;default:n.itemSize===1?u=js:u=wr;break}let f=s.interpolation!==void 0?LT[s.interpolation]:so,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new u(l[d]+"."+Nr[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=am(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qs?rm:jh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BT(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=am(La[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let y=am(La[h.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new oi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=om[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Es(i,e),BT(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?NT(i,e.targets,t):i})}var Tm={};id(Tm,{ALL:()=>ar,BUS_IN:()=>Xi,BUS_RUN:()=>vm,DIFF:()=>oc,FOLK:()=>lt,FULL:()=>Na,INTRO:()=>HT,KOL:()=>kT,LOOT:()=>o_,MOL:()=>rr,NIGHT:()=>a_,ODDS:()=>Qh,RANK:()=>as,S:()=>x,SCALE:()=>zT,STOPS:()=>Ur,STREET:()=>GT,ammo:()=>ci,busZ:()=>rf,crew3:()=>pm,depthZ:()=>Pn,draw:()=>ef,flytt:()=>Ua,gun:()=>lc,guns:()=>ac,liv:()=>Da,mPerTick:()=>dm,onEvent:()=>xm,refill:()=>nf,reset:()=>bo,restore:()=>gm,setCrew:()=>tf,setSolid:()=>_m,setSpare:()=>mm,special:()=>sf,tick:()=>Sm,zDepth:()=>s_});var kT=5,zT=20,GT=.35,Na=18,HT=2100;var Cs=.8181818181818181,fm=Math.log(1+.034*.55*.35),dm=20*fm,Pn=i=>20*Math.log(Math.max(.06,i+Cs)/(1+Cs)),s_=i=>(1+Cs)*Math.exp(i/20)-Cs,VT=(i,e,t)=>(i+Cs)*Math.pow(1+.034*(t||1)*.55,e)-Cs,nc=.86,Dr=1.1,WT=.4,e_=650,rc=1.16,XT=.2,qT=.93,YT=1.04,r_={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Ur=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],o_={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:25,flare:17,rifle:15,kaffe:18,spray:15,kniv:10},"THE BRIDGE":{hagle:25,flare:20,rifle:12,kaffe:8,spray:20,kniv:15},SUBURBIA:{hagle:25,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8},"THE DEPOT":{hagle:25,flare:25,rifle:10,spray:15,kniv:15,stopp:10},"NIGHT BUS":{hagle:28,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6}},a_={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},l_=["city","tunnel","bridge","suburb","depot"],ar=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter","ronin","prepper"],lt=["oldman","raincoat","nurse"],as={oldman:"COMMON",raincoat:"COMMON",nurse:"COMMON",butcher:"RARE",bouncer:"RARE",cop:"RARE",punk:"RARE",hunter:"RARE",ronin:"LEGENDARY",prepper:"LEGENDARY"},Qh={COMMON:55,RARE:37,LEGENDARY:8};function ef(i,e=[]){let t=i.filter(a=>!e.includes(a)&&!(as[a]==="LEGENDARY"&&e.some(l=>as[l]==="LEGENDARY"))),n=Object.keys(Qh).filter(a=>t.some(l=>as[l]===a)),s=Math.random()*n.reduce((a,l)=>a+Qh[l],0),r=n[0];for(let a of n)if(r=a,(s-=Qh[a])<0)break;let o=t.filter(a=>as[a]===r);return o[Math.random()*o.length|0]||null}var pm=i=>{let e=[];for(let t=0;t<3;t++){let n=ef(i,e);n&&e.push(n)}return e.sort(()=>Math.random()-.5)},tf=i=>lt.splice(0,3,...i),c_=()=>null,mm=i=>{c_=i},Mo=i=>x.folk[i]==="ok";function nf(i){let e=lt.findIndex(n=>i[n]==="lost");if(e<0)return null;let t=c_()||lt[e];return delete i[lt[e]],lt[e]=t,i[t]="ok",t}var oc=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],x=null,gm=i=>{x=i},Ae=()=>{},u_=0,xm=i=>{Ae=i},h_=()=>!1,_m=i=>{h_=i},Rs=(i,e,t)=>{for(let n=e;;n+=.4){if(h_(i,Math.min(n,t)))return!0;if(n>=t)return!1}},ic=(i,e,t,n)=>x.lanes.filter(s=>s!==i&&!Rs(s,e,t)&&!(n&&n(s))).sort((s,r)=>Math.abs(s-i)-Math.abs(r-i)||Math.abs(s-2)-Math.abs(r-2))[0];function KT(){if(!(x.over||x.done)){if(Rs(x.kol,-1.1,.55)){let i=ic(x.kol,-1.1,.55);i!==void 0&&(x.kol=i,Ae("bump"),Mm())}for(let i of x.z){let e=Pn(i.d);if(i.d\u00F8d||e>1.2||!Rs(i.kol,e-.3,e+2.2))continue;let t=ic(i.kol,e-.3,e+2.2,n=>x.z.some(s=>s!==i&&!s.d\u00F8d&&s.kol===n&&Math.abs(s.d-i.d)<.1))??ic(i.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-i.kol)<=2&&(i.home??=i.kol,i.kol=t)}for(let i of x.z){if(i.d\u00F8d||i.home===void 0)continue;if(i.home===i.kol){i.home=void 0;continue}let e=Pn(i.d),t=i.kol+Math.sign(i.home-i.kol);e>-5||!x.lanes.includes(t)||Rs(t,e-1.6,e+4.6)||x.z.some(n=>n!==i&&!n.d\u00F8d&&n.kol===t&&Math.abs(n.d-i.d)<.1)||(i.kol=t)}for(let i of x.z)if(i.type==="bride"&&!i.d\u00F8d){let e=x.z.find(t=>t.id===i.mate&&!t.d\u00F8d);e&&e.kol===i.kol&&Math.abs(e.d-i.d)<.13&&(i.d=Math.max(-.2,e.d-.13))}for(let i of x.drop){let e=Pn(i.d);if(e<-4&&Rs(i.kol,e-.7,e+.7)){let t=ic(i.kol,e-.7,e+.7);t!==void 0&&(i.kol=t)}}}}var qt=Math.random,or=i=>i[Math.floor(qt()*i.length)];function bo(i,e,t=0,n=0){let s=oc[n],r=i==="night"?a_:Ur[i],o={...r,len:r.len*s.sp**.8,iv:r.iv.map(a=>a/s.sp)};return x={lv:i,L:o,diff:n,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:o.theme||l_[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,guns:[],berserk:0,intro:4,pressure:0,interval:o.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(lt.map(a=>[a,"ok"])),copT:7e3,copShot:null,molT:5e3,mol:null,fire:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+qt()*2e4},x.lanes=o.lanes,Mo("butcher")&&(x.pass=!0),x}var Da=()=>lt.filter(i=>x.folk[i]!=="lost").length,f_=(i,e,t)=>{let n={id:++u_,type:i,kol:t,d:(1+Cs)*Math.exp(-e*fm)-Cs};x.drop.push(n),Ae("drop",n)};function t_(){let i=x.L.mix,e=Math.min(1,x.elapsed/6e4)*.25,t=qt();for(let n in i){let s=i[n]*(1+e);if(t<s)return n;t-=s}return"walker"}function sc(i,e,t,n){let s=Pn(t);home=e,i!=="tyre"&&Rs(e,s-.5,s+2.6)&&(e=ic(e,s-.5,s+2.6)??e);let[r,o,a]=r_[i],l={id:++u_,type:i,kol:e,d:t,hp:a,maks:a,fart:(r+qt()*o)*(x.L.night?1+Math.min(.7,x.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...n};return i==="guard"&&(l.shield=!0),i==="inspector"&&(l.swap=.4+qt()*.18),x.z.push(l),Ae("spawn",l),l}function $T(){let i=new Set(x.z.filter(c=>c.d<.4).map(c=>c.kol)),e=x.lanes.filter(c=>!i.has(c));if(e.length<2)return;let t=or(e);qt()<.38+x.pressure*.25&&e.includes(x.kol)&&(t=x.kol);let n=e.filter(c=>c!==t),s=n.filter(c=>Math.abs(c-t)>1),r=n.filter(c=>Math.abs(c-t)===1),o=t_();if(o==="couple"){let c=-.08-qt()*.06,u=Pn(c),f=p=>e.includes(p)&&!Rs(p,u-.5,u+2.6),h=[0,1,2,3].filter(p=>f(p)&&f(p+1)),d=h.includes(t)?t:h.includes(t-1)?t-1:or(h);if(h.length){let p=qt()<.5?1:0,y=sc("groom",d+p,c),m=sc("bride",d+1-p,c);m.fart=y.fart,y.mate=m.id,m.mate=y.id;return}o="walker"}s.length&&qt()<.65&&(n=s);let a=t_();(a==="couple"||a===o&&o!=="walker")&&(a="walker");let l=(c,u,f)=>{let h=x.L.side||{suburb:.42,bridge:.24}[x.theme]||0;qt()<h&&c!=="courier"?sc(c,u,.1+qt()*.16,{side:u<2?-1:u>2?1:qt()<.5?-1:1,d0:0}):sc(c,u,f)};l(o,t,-.04-qt()*.06),x.phase!=="boss"&&l(a,or(n),-.15-qt()*.1)}function ym(i){let e=x.charge;Mo("punk")&&(i*=1.5),x.charge=Math.min(18,x.charge+i),e<18&&x.charge>=18&&Ae("charged")}function Si(i,e){if(i.d\u00F8d)return;i.d\u00F8d=!0,x.killTimes=x.killTimes.filter(s=>x.elapsed-s<=5e3);let t=x.boss&&x.boss.hp<=0;t||x.killTimes.push(x.elapsed);let n=!t&&x.killTimes.length>=4;if(n&&(x.goreUntil<=x.elapsed&&Ae("gorefeast"),x.goreUntil=x.elapsed+3e3),x.score+=e==="shotgun"?5:e==="rifle"?3:r_[i.type][3],e!=="bus"&&i.type!=="tyre"&&ym(e==="perfect"?2:1),i.type==="tyre"&&x.boss&&(e==="bat"||e==="perfect")&&(x.back={t:420,n:e==="perfect"?3:2}),Ae("kill",i,e,n),i.type!=="tyre"){if(x.kills++,x.combo++,x.bestCombo=Math.max(x.bestCombo,x.combo),x.combo>=100&&x.combo%50===0){x.berserk=x.combo===100?8e3:1e4;for(let s of x.z)!s.d\u00F8d&&s!==i&&s.type!=="tyre"&&sr(s,.34,11)}([5,10,20,30,50,75].includes(x.combo)||x.combo>=100&&x.combo%50===0)&&Ae("combo",x.combo),x.quick=x.quick.filter(s=>x.elapsed-s<420),x.quick.push(x.elapsed),e!=="bus"&&x.quick.length===4&&Ae("multi",4),e!=="bus"&&x.quick.length===5&&Ae("multi",5),e==="bus"&&x.bus&&++x.bus.n===6&&Ae("multi",6),e==="perfect"?(x.perfRow++,[3,5,8,12].includes(x.perfRow)&&Ae("perfects",x.perfRow)):e==="bat"&&(x.perfRow=0)}if(i.mate){let s=x.z.find(r=>r.id===i.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,Ae("mad",s))}if(i.type==="gasser"&&e!=="knife"&&e!=="bus"){Ae("boom",i);for(let s of x.z)!s.d\u00F8d&&Math.abs(s.kol-i.kol)<=1&&Math.abs(s.d-i.d)<.3&&Si(s,"blast");x.boss&&Math.abs(x.boss.kol-i.kol)<=1&&Math.abs(x.boss.d-i.d)<.3&&Is(4,"blast")}}var sr=(i,e=XT,t=7)=>{i.d=Math.max(-.06,i.d-e),i.sl\u00E5tt=t,Ae("push",i)},n_=i=>lt.indexOf(i)+1,d_=i=>lt.filter(e=>x.folk[e]==="ok").sort((e,t)=>Math.abs(n_(e)-i.kol)-Math.abs(n_(t)-i.kol))[0],ZT=2600,p_=i=>x.knifeT>0&&d_(i)===x.knifeF;function m_(i){if(x.over||x.done)return;let e=d_(i);if(e&&p_(i))return Ae("slip",i);let t=qt()<(e==="bouncer"?.2:e==="ronin"?.6:0);if((x.pass||t)&&e){t||(x.pass=!1),x.knifeT=ZT,x.knifeF=e,x.hitStop=110,Ae("stab",i,e,t),i.type==="boss"?Is(4,"knife"):Si(i,"knife");return}if(x.combo=0,x.killTimes=[],x.goreUntil=0,!e)return Ae("slip",i);x.folk[e]="lost",x.hitStop=90,Da()||(x.over=!0),Ae("lost",i,e)}var ci=()=>Mo("hunter")?{rifle:20,hagle:3,flare:3,max:6}:{rifle:14,hagle:2,flare:2,max:4},JT=[104,128,146];function jT(){let i=Object.entries(o_[x.L.name]).filter(([n])=>n!==x.lastLoot&&!(n==="rifle"&&x.rifled===x.leg+1)&&!(n==="kniv"&&x.pass)&&!(n==="stopp"&&x.charge>=18)),e=qt()*i.reduce((n,[,s])=>n+s,0),t=i[0][0];for(let[n,s]of i)if(t=n,(e-=s)<0)break;return x.lastLoot=t,t==="rifle"&&(x.rifled=x.leg+1),t}var QT=i=>i==="rifle"?x.rifleAmmo:i==="shotgun"?x.shells:x.flares,ac=()=>x.guns.filter(i=>QT(i)>0),lc=()=>ac()[0]||null,cm={rifle:"rifle",hagle:"shotgun",flare:"flare"};function eA(i){let e=i.type;if(cm[e]&&(x.guns=ac(),x.guns.includes(cm[e])||x.guns.push(cm[e])),e==="rifle")x.rifleAmmo=Math.min(2*ci().rifle,x.rifleAmmo+ci().rifle),x.rifleCd=0;else if(e==="hagle")x.shells=Math.min(ci().max,x.shells+ci().hagle);else if(e==="flare")x.flares=Math.min(2*ci().flare,x.flares+ci().flare);else if(e==="liv"){let t=lt.find(n=>x.folk[n]==="lost");t&&(x.folk[t]="ok",Ae("back",t))}else if(e==="kaffe")x.slow=6500;else if(e==="spray"){for(let t of x.z)t.type==="tyre"?Si(t,"spray"):sr(t,.34,11);x.boss&&x.boss.state==="charge"&&g_(),aA()}else e==="kniv"?x.pass=!0:e==="stopp"&&ym(18);x.score+=2,Ae("pickup",i)}function sf(){return!x||x.charge<18||x.over||x.paused||x.done?!1:x.bus||x.intro>0?(x.want=!0,!0):(x.want=!1,x.charge=0,x.bus={t:0,boss:!1,n:0},Ae("bus"),!0)}var Xi=480,vm=950,rf=i=>1.5-34*Math.min(1,Math.max(0,(i-Xi)/vm));function tA(i){let e=x.bus;if(e){if(e.t+=i,e.t>Xi){let t=s_(rf(e.t));for(let n of x.z)!n.d\u00F8d&&n.d>=t&&n.d<rc&&Si(n,"bus");x.boss&&!e.boss&&x.boss.d>=t&&(e.boss=!0,Is(9,"bus"))}e.t>Xi+vm+250&&(x.bus=null)}}function g_(){x.boss.state="stun",x.boss.t=0}function Is(i,e){let t=x.boss;if(!(!t||t.hp<=0)&&(t.hp-=i,ym(1),Ae("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&g_(),t.hp<=0)){t.hp=0;for(let n of x.z)Si(n,"bus");x.boss=null,x.score+=100,x.phase="dawn",x.holdT=0,x.lanes=x.lanes.filter(n=>n>1),x.kol<2&&(x.kol=2),Ae("bossdead",t)}}function nA(i){let e=x.boss;if(!e)return;e.t+=i;let t=e.hp<e.max/2,n=(r,o)=>{e.d+=(r-e.d)*(1-Math.exp(-i/o))},s=r=>{e.state=r,e.t=0,Ae("boss",e,r)};if(e.state==="enter")n(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")n(.32,500),e.pick||(e.pick=!0,e.kol=qt()<.5?x.kol:or(x.lanes),Ae("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,sc("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=qt()<.35?x.kol:or(x.lanes),Ae("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=i*(t?8e-4:66e-5),e.d>=nc&&e.d<=Dr&&e.kol===x.kol&&x.hugg<=0){let r=x.elapsed-x.movedAt<=380&&x.usedMove!==x.moveSerial;r&&(x.usedMove=x.moveSerial,x.perfects++),x.hugg=7,x.hitStop=r?120:80,Ae("swing",e,r),Is(r?6:4,r?"perfect":"bat")}else e.d>=rc&&(m_({id:-1,type:"boss",kol:e.kol,d:e.d}),x.boss&&s("retreat"));else e.state==="stun"?(n(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(n(.32,420),e.t>1500&&s("aim"))}function iA(){if(x.tick++,x.meter++,x.pressure=x.elapsed/(x.elapsed+(x.L.night?15e4:6e4)),x.interval=x.L.iv[0]-(x.L.iv[0]-x.L.iv[1])*x.pressure*(x.L.night?1:1.4),x.meter%6===0&&x.phase!=="dawn"&&x.score++,!(x.intro>0||x.phase==="dawn")){if(x.tick>=x.nesteDrop&&x.phase==="walk"&&x.L.len-x.road>16){let i=Da()<3&&x.folk.nurse==="ok"&&!x.healed&&qt()<.5?(x.healed=x.lv!=="night","liv"):jT(),e=new Set([...x.z.filter(n=>n.d<.1),...x.drop.filter(n=>n.d<.15)].map(n=>n.kol)),t=x.lanes.filter(n=>!e.has(n));t.length&&f_(i,123,or(t)),x.nesteDrop=x.tick+JT[x.diff]+Math.floor(qt()*48)}if(x.tick>=x.nesteZ){$T();let[i,e]=x.L.next,t=Math.floor(x.pressure*(x.L.night?7:5)),n=x.phase==="boss"?2.1:x.phase==="hold"?.82:1;x.nesteZ=x.tick+Math.max(9,Math.round((i-t+Math.floor(qt()*(e-i)))*n*x.gap))}}}function sA(i){if(x.phase!=="walk")return x.walk=0,0;let e=x.L.len-x.road;x.walk=x.L.night?1:Math.min(1,.12+e/2.2);let t=dm*i*x.walk;if(x.road+=t,e<=.02||x.road>=x.L.len)if(x.L.night){x.road=0,x.leg++,x.theme=l_[x.leg%5];let n=nf(x.folk);Mo("butcher")&&(x.pass=!0),x.score+=25,x.z=[],x.drop=[],x.nesteZ=x.tick+8,Ae("leg",x.theme,n)}else x.L.boss?(x.phase="boss",x.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},Ae("boss",x.boss,"enter")):(x.phase="hold",x.holdT=0,Ae("hold"));return t}function rA(i){if(x.phase!=="hold"&&x.phase!=="dawn")return;x.holdT+=i;let[e,t]=x.phase==="dawn"?[4500,1100]:[3800,3800],n=lt.filter(Mo),s=lt.filter(r=>x.folk[r]==="aboard").length;if(n.length&&x.holdT>=e+t*s){let r=n.shift();x.folk[r]="aboard",Ae("board",r)}n.length!==x.waiting&&(x.waiting=n.length,x.lastT=x.holdT),!n.length&&x.holdT>=x.lastT+1500&&(x.done=!0,x.score+=20+15*Da(),Ae("cleared"))}function Mm(){x.drop=x.drop.filter(i=>i.d>=qT&&i.d<=YT&&i.kol===x.kol?(eA(i),!1):i.d<rc&&!(i.life<=0)?!0:(Ae("dropgone",i),!1))}var tc=(i,e)=>x.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===x.kol&&t.d>=i&&t.d<=e).sort((t,n)=>n.d-t.d)[0],um=i=>x.boss&&x.boss.kol===x.kol&&x.boss.d>=i&&x.boss.d<=Dr&&!["enter","roar","retreat"].includes(x.boss.state)?x.boss:null,x_=.36,oA=240,__=.115,hm=[420,560];function aA(){let i=t=>x.z.filter(n=>!n.d\u00F8d&&Math.abs(n.kol-t.kol)<=1&&Math.abs(n.d-t.d)<__).length,e=x.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,n)=>i(n)-i(t)||n.d-t.d)[0];x.can={can:!0,t:0,z:e||null,kol:x.kol,d:.3},Ae("can",x.can,hm)}function i_(i){let e=i.z?i.z.kol:i.kol,t=i.z?i.z.d:x.boss?x.boss.d:i.d;x.hitStop=i.can?45:70,Ae(i.can?"canboom":"flareboom",{kol:e,d:t});let n=i.can?__:x_;for(let s of[...x.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<n&&Si(s,"blast");x.boss&&Math.abs(x.boss.kol-e)<=1&&Math.abs(x.boss.d-t)<n&&Is(i.can?2:5,"blast"),x.z=x.z.filter(s=>!s.d\u00F8d)}function bm(){if(x.paused||x.over||x.intro>0||x.hitStop>0||x.done)return;let i=lc();if(i==="flare"&&!x.shot&&x.flareCd<=0){let n=tc(.3,Dr),s=n?x.z.filter(o=>!o.d\u00F8d&&Math.abs(o.kol-n.kol)<=1&&Math.abs(o.d-n.d)<x_).length:0,r=um(.3);if(n&&(s>=2||n.d>.8||n.hp>1)||r){let o=n||r;x.flares--,x.flareCd=900,x.shot={ms:oA,z:n||null,kol:o.kol,d:o.d},Ae("flare",o);return}}if(i==="rifle"){if(x.rifleCd===0){let n=tc(0,Dr),s=!n&&um(0);if(n||s){x.rifleAmmo--,x.rifleCd=160,Ae("rifle",n||s),s?Is(1,"rifle"):n.shield&&n.d>=.72?(n.shield=!1,Ae("unshield",n),sr(n)):n.shield?Ae("clang",n):--n.hp<=0?Si(n,"rifle"):(n.sl\u00E5tt=1,Ae("hurt",n)),x.z=x.z.filter(r=>!r.d\u00F8d);return}}if(tc(nc,Dr))return}else if(i==="shotgun"){let n=tc(nc,Dr);if(x.shotCd>(n?e_-220:0)){if(n)return}else{let s=tc(WT,Dr),r=!s&&um(.3);if(s||r){x.shells--,x.shotCd=e_,x.hitStop=45,Ae("shotgun",s||r),r?Is(3,"shotgun"):(s.shield&&(s.shield=!1,Ae("unshield",s)),--s.hp<=0?Si(s,"shotgun"):sr(s)),x.z=x.z.filter(o=>!o.d\u00F8d);return}}}if(x.hugg>0)return;let e=x.z.filter(n=>!n.d\u00F8d&&n.sl\u00E5tt<=0&&n.kol===x.kol&&n.d>=nc&&n.d<=Dr).sort((n,s)=>s.d-n.d)[0];if(!e)return;let t=x.elapsed-x.movedAt<=320&&x.usedMove!==x.moveSerial&&e.d<=.99;if(t&&(x.usedMove=x.moveSerial,x.perfects++,x.score+=2),x.hugg=7,x.hitStop=t?60:32,Ae("swing",e,t),e.shield&&!t?(e.shield=!1,Ae("unshield",e),sr(e)):(e.shield&&(e.shield=!1,Ae("unshield",e)),e.hp-=t?2:1,e.hp<=0?Si(e,t?"perfect":"bat"):sr(e)),x.berserk>0){x.hugg=4;for(let n of[...x.z])!n.d\u00F8d&&n.type!=="tyre"&&Math.abs(n.kol-x.kol)===1&&n.d>=nc-.16&&n.d<=rc&&(n.shield=!1,n.hp-=2,n.hp<=0?Si(n,"bat"):sr(n))}x.z=x.z.filter(n=>!n.d\u00F8d)}function lA(i,e){if(x.hitStop>0)return;let t=Math.min(i,250);for(;t>0&&!x.over&&x.hitStop===0;){let n=Math.min(t,8.333333333333334),s=n/x.interval,r=s*(x.slow>0?.48:1);t-=n,e(sA(s));for(let o of x.drop)o.d=(o.d+Cs)*Math.exp(fm*s*x.walk)-Cs,o.life!==void 0&&(o.life-=n);Mm();for(let o of x.z){if(o.sl\u00E5tt>0){o.sl\u00E5tt=Math.max(0,o.sl\u00E5tt-r);continue}if(o.d=VT(o.d,r,o.fart),o.swap&&o.d>o.swap){o.swap=0;let a=Pn(o.d),l=[o.kol-1,o.kol+1].filter(f=>x.lanes.includes(f)&&!Rs(f,a-.3,a+2.2)&&!x.z.some(h=>h!==o&&h.kol===f&&Math.abs(h.d-o.d)<.14)),c=l.filter(f=>f!==x.kol),u=or(c.length?c:l);u!==void 0&&(o.kol=u,o.home=void 0,Ae("swap",o))}}bm(),x.z=x.z.filter(o=>o.d\u00F8d?!1:o.d>=rc?o.type!=="tyre"&&p_(o)?(sr(o,.3,11),!0):(m_(o),!1):!0)}}function Ua(i){if(!x||x.over||x.paused||x.done)return;let e=x.lanes.indexOf(x.kol),t=x.lanes[Math.max(0,Math.min(x.lanes.length-1,e+i))];if(t!==x.kol&&Rs(t,-.5,.5))return Ae("bump");t!==x.kol&&(x.kol=t,x.movedAt=x.elapsed,x.moveSerial++,Ae("move",i),Mm(),bm())}var rr={every:8e3,wind:740,fly:520,burn:5600,reach:1.7};function cA(i){if(x.fire){let r=x.fire;if(r.ms-=i,r.z+=Math.max(0,x.road-r.road),r.road=x.road,r.ms<=0||r.z>-.6||r.theme!==x.theme)x.fire=null,Ae("fireout");else for(let o of[...x.z])if(!o.d\u00F8d&&o.type!=="tyre"&&o.kol===r.kol&&Math.abs(Pn(o.d)-r.z)<rr.reach&&!(o.burnt>x.elapsed)&&(o.burnt=x.elapsed+420,o.shield&&(o.shield=!1,Ae("unshield",o)),--o.hp<=0?Si(o,"fire"):Ae("hurt",o),x.over))return;x.z=x.z.filter(o=>!o.d\u00F8d)}if(x.mol){let r=x.mol;if(x.hitStop||(r.ms+=i)<rr.wind+rr.fly)return;x.mol=null;let o=r.t,a=o&&!o.d\u00F8d&&x.z.includes(o),l=a?o.kol:x.boss&&r.boss?x.boss.kol:r.kol,c=a?Pn(o.d):x.boss&&r.boss?Pn(x.boss.d):r.z;x.fire={kol:l,z:Math.min(c,-1.8),ms:rr.burn,road:x.road,theme:x.theme},Ae("molhit",x.fire);for(let u of[...x.z])if(!u.d\u00F8d&&u.type!=="tyre"&&Math.abs(u.kol-l)<=1&&Math.abs(Pn(u.d)-c)<3&&(u.shield=!1,u.burnt=x.elapsed+420,--u.hp<=0?Si(u,"fire"):Ae("hurt",u),x.over))return;x.z=x.z.filter(u=>!u.d\u00F8d),x.boss&&x.boss.kol===l&&Math.abs(Pn(x.boss.d)-c)<2.2&&Is(3,"blast");return}if(!Mo("prepper")||x.intro>0||x.phase==="dawn"||x.fire||x.hitStop||(x.molT-=i)>0)return;let e=x.z.filter(r=>!r.d\u00F8d&&r.type!=="tyre"&&r.d>.3&&r.d<.84),t=r=>e.filter(o=>Math.abs(o.kol-r.kol)<=1&&Math.abs(Pn(o.d)-Pn(r.d))<3).length*2+r.hp+3*r.d-(r.kol===x.kol?2:0),n=e.sort((r,o)=>t(o)-t(r)||o.d-r.d)[0],s=!n&&x.boss&&x.boss.state!=="enter";if(!n&&!s){x.molT=700;return}x.molT=rr.every,x.mol={ms:0,t:n,boss:!!s,kol:n?n.kol:x.boss.kol,z:Pn(n?n.d:x.boss.d)},Ae("molotov",x.mol)}function Sm(i,e){if(x.over||x.paused||x.done)return;x.elapsed+=i;let t=Math.min(i,x.hitStop);x.hitStop=Math.max(0,x.hitStop-i);let n=i-t;for(x.acc+=Math.min(1e3,n);x.acc>=x.interval&&!x.over&&x.hitStop===0;)x.acc-=x.interval,iA();if(lA(n,e),KT(),x.over)return;if(x.want&&!x.bus&&x.intro===0&&sf(),tA(i),x.back&&(x.back.t-=n)<=0){let r=x.back.n;if(x.back=null,Is(r,"tyre"),x.over)return}if(x.hitStop===0&&nA(Math.min(n,100)*(x.slow>0?.6:1)*x.sp**.6),x.over)return;if(rA(n),x.z=x.z.filter(r=>!r.d\u00F8d),x.can&&!x.hitStop&&(x.can.t+=Math.min(i,100))>=hm[0]+hm[1]){let r=x.can;if(x.can=null,i_(r),x.over)return}let s=Math.min(i,100);if(x.rifleCd=Math.max(0,x.rifleCd-s),x.shotCd=Math.max(0,x.shotCd-s),x.flareCd=Math.max(0,x.flareCd-s),x.knifeT>0&&(x.knifeT-=s),x.berserk>0&&(x.berserk-=s)<=0&&(x.berserk=0,Ae("calm")),x.shot&&!x.hitStop&&(x.shot.ms-=s)<=0){let r=x.shot;if(x.shot=null,i_(r),x.over)return}if(x.hugg=Math.max(0,x.hugg-s/23),x.slow>0&&(x.slow=Math.max(0,x.slow-s),x.slow||Ae("slowend")),x.intro>0&&x.elapsed>=2100&&(x.intro=0,Ae("go")),x.folk.raincoat==="ok"&&x.intro===0&&x.phase!=="dawn"&&(x.tossT-=s)<=0&&(x.tossT=x.phase==="boss"?24e3:52e3,!x.rifleAmmo&&!x.shells&&!x.flares&&!x.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=x.phase==="walk",o=r?-6:0,a=x.lanes.filter(l=>l!==x.kol&&Math.abs(l-x.kol)<=2&&!Rs(l,o-.7,o+.7));a.length&&(f_("hagle",r?6/dm:0,or(a)),Ae("toss",x.drop[x.drop.length-1]))}if(x.copShot){if(!x.hitStop&&(x.copShot.ms-=s)<=0){let r=x.copShot.z;if(x.copShot=null,r.type===void 0?x.boss&&Is(1,"rifle"):!r.d\u00F8d&&x.z.includes(r)&&(Ae("copshot",r),r.shield?(r.shield=!1,Ae("unshield",r)):--r.hp<=0?(Si(r,"cop"),x.z=x.z.filter(o=>!o.d\u00F8d)):(sr(r,.06,3),Ae("hurt",r))),x.over)return}}else if(Mo("cop")&&x.intro===0&&x.phase!=="dawn"&&!x.hitStop&&(x.copT-=s)<=0){let r=x.z.filter(a=>!a.d\u00F8d&&a.type!=="tyre"&&a.d>.18&&a.d<1),o=!r.length&&x.boss&&x.boss.state!=="enter"?x.boss:null;r.length||o?(x.copT=6500,x.copShot={z:o||or(r),ms:480},Ae("cop",x.copShot.z)):x.copT=700}cA(s),!x.over&&(x.elapsed>x.nextLightning&&(x.nextLightning=x.elapsed+26e3+qt()*24e3,Ae("lightning")),bm())}var Pm={};id(Pm,{ambience:()=>Lm,cutFilm:()=>hc,film:()=>df,load:()=>Im,play:()=>te,prepare:()=>hf,readyReel:()=>ff,scene:()=>Nn,setHeat:()=>pf,unlock:()=>cs});var M_="?v=12";var y_={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Qe,uc,Fa,Oa,of=null,af=null,Am=null,lf=-1,cc=null,b_={},qi={},Hn={},Em=()=>window.BASound?BASound.mode():"all",ls=(i,e,t)=>i.gain.setTargetAtTime(e,Qe.currentTime,t),uA=i=>y_[i]||y_[i.slice(0,2)],Or=i=>qi[i]&&qi[i]!=="loading",uf=i=>b_[i]||=fetch("assets/"+i+".mp3"+(i==="sfx"?M_:"")).then(e=>{if(!e.ok)throw new Error(i);return e.arrayBuffer()}),Rm=null;function Im(){try{Rm=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(To)}catch{Rm=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(uf),fetch("assets/sfx.json"+M_).then(i=>i.json()).then(i=>{of=i})}function hf(i){[i+"_base",i+"_heat"].forEach(e=>{uf(e),Qe&&To(e)})}function To(i){qi[i]||(qi[i]="loading",uf(i).then(e=>new Promise((t,n)=>(Qe||Rm).decodeAudioData(e.slice(0),t,n))).then(e=>{qi[i]=e,af&&Qe&&Nn(af.s,af.song,!0)}).catch(()=>{delete qi[i],delete b_[i]}))}function cs(){if(!Qe){Qe=new(window.AudioContext||window.webkitAudioContext);let i=Qe.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=5,i.release.value=.18,i.connect(Qe.destination),uc=Qe.createGain(),uc.connect(i),Fa=Qe.createGain(),Fa.connect(uc),Oa=Qe.createGain(),Oa.gain.value=.85,Oa.connect(uc),v_(),window.BASound&&BASound.onChange(v_),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(To)}Qe.state!=="running"&&!document.hidden&&Qe.resume()}function v_(){Qe&&(ls(uc,Em()==="off"?0:1,.04),ls(Fa,Em()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Qe&&(document.hidden?Qe.suspend():Qe.resume())});function cf(i,e,t,n){let s=Qe.createBufferSource(),r=Qe.createGain();return s.buffer=qi[i],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+uA(i),r.gain.value=0,s.connect(r).connect(n||Fa),s.start(t||Qe.currentTime,.15),ls(r,e,.25),Hn[i]={s,g:r}}function S_(i,e){let t=Hn[i];t&&(ls(t.g,0,e),t.s.stop(Qe.currentTime+e*6),delete Hn[i])}var wm=i=>{for(let e of Object.keys(Hn))/^s\d/.test(e)&&e.slice(0,2)!==i&&S_(e,.25)};function Nn(i,e,t){if(af={s:i,song:e},!Qe)return;let n=i+(e||"");if(n===Am&&!t)return;let s=n!==Am;if(Am=n,s&&cc&&i!=="quiet"&&(cc(),cc=null),i==="menu"?(wm(),Or("music_menu")&&!Hn.music_menu&&cf("music_menu",.9)):S_("music_menu",.3),i==="game"){wm(e);let o=e+"_base",a=e+"_heat";for(let l of Object.keys(qi))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Hn[l]&&delete qi[l];if(To(o),To(a),Or(o)&&Or(a)&&!Hn[o]){let l=Qe.currentTime+.06;cf(o,.85,l),cf(a,0,l),lf=-1}Hn[o]&&ls(Hn[o].g,.85,.15)}if(i==="pause")for(let o in Hn)/^s\d/.test(o)&&ls(Hn[o].g,o.endsWith("base")?.25:0,.15);(i==="quiet"||i==="over"||i==="stop"||i==="dawn")&&wm();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[i];r&&(Or(r)?cc||(cc=hA(r,.9)):To(r))}function hA(i,e){let t=Qe.createBufferSource(),n=Qe.createGain();return t.buffer=qi[i],n.gain.value=e,t.connect(n).connect(Fa),t.start(),()=>{try{ls(n,0,.2),t.stop(Qe.currentTime+1.4)}catch{}}}var So=null,Cm={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},ff=i=>{Cm[i].forEach(uf),Qe&&Cm[i].forEach(e=>To(e))};function df(i,e="in"){let[t,n]=Cm[e];if(!Qe||Qe.state!=="running"||!Or(t)||!Or(n)||So&&Math.abs(Qe.currentTime-So.t0-i)<.3)return;So&&hc(.05);let s=[t,n].map((r,o)=>{let a=Qe.createBufferSource(),l=Qe.createGain();return a.buffer=qi[r],l.gain.value=0,a.connect(l).connect(o?Oa:Fa),a.start(0,Math.min(i,a.buffer.duration-.05)),ls(l,o?.62:.72,.04),{s:a,g:l}});So={t0:Qe.currentTime-i,src:s}}function hc(i=.5){if(So){for(let{s:e,g:t}of So.src){ls(t,0,i/3);try{e.stop(Qe.currentTime+i*2)}catch{}}So=null}}function Lm(i,e){if(Qe)for(let[t,n]of[["rain",i],["wind",e]])n>0&&!Hn[t]&&Or(t)?cf(t,n,0,Oa):Hn[t]&&ls(Hn[t].g,n,.5)}function pf(i){let e=Object.keys(Hn).find(t=>t.endsWith("_heat"));!Qe||!e||Math.abs(i-lf)<.02||(ls(Hn[e].g,i*.85,i>lf?.5:1.1),lf=i)}function te(i,e={}){if(!Qe||!Or("sfx")||!of||!of[i]||Em()==="off")return;let[t,n]=of[i],s=Qe.createBufferSource(),r=Qe.createGain();s.buffer=qi.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let o=r;if(e.pan&&Qe.createStereoPanner){let a=Qe.createStereoPanner();a.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(a),o=a}s.connect(r),o.connect(Oa),s.start(Qe.currentTime+(e.delay||0),t,n+.05)}var fA={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},Ao=i=>i.length*6-1;function ui(i,e,t,n,s){e=String(e).toUpperCase();for(let r of e){let o=fA[r];if(o)for(let a=0;a<5;a++){let l=parseInt(o.substr(a*2,2),16);for(let c=0;c<8;c++)l>>c&1&&i(t+a,n+c,s)}t+=6}}function fc(i,e,t,n,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),o=i.clientWidth;if(!o)return;let a=Math.max(1,Math.floor(o*r/e));(i.width!==a*e||i.height!==a*t)&&(i.width=a*e,i.height=a*t);let l=i.getContext("2d");l.clearRect(0,0,i.width,i.height);let c=Math.max(1,a*.8),u=(a-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let h=0;h<e;h++)l.fillRect(h*a+u,f*a+u,c,c);n((f,h,d)=>{f>=0&&f<e&&h>=0&&h<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*a+u,h*a+u,c,c))})}var Hm={};id(Hm,{alive:()=>gf,bump:()=>zm,burst:()=>yf,clock:()=>pA,setup:()=>Bm,start:()=>_f,tick:()=>Gm,warm:()=>xf});var ft=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),mf=(i,e,t)=>Math.min(t,Math.max(e,i)),A_='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',Om={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},Ls=1.15,wo=2.05,dc=Om.meat,pc={},on,xt,us=null,Nm=0,rn=9,Ba=0,Fr=[],Fm=[],Dm=0,Um=()=>{};function Bm(i,e){on=i,Um=e}var gf=()=>rn<wo,pA=()=>rn;function mA(i,e,t){let n=document.createElement("canvas").getContext("2d");n.font=`900 ${e}px ${A_}`;let s=Math.ceil(n.measureText(i).width),r=Math.ceil(e*.2),o=s+r*2,a=Math.ceil(e*1.05)+r*2,l=()=>{let T=document.createElement("canvas");return T.width=o,T.height=a,T},c=l(),u=c.getContext("2d",{willReadFrequently:!0});u.font=n.font,u.textBaseline="alphabetic",u.fillStyle="#fff",u.fillText(i,r,r+e*.9);let f=u.getImageData(0,0,o,a).data,h=(T,_)=>T>=0&&_>=0&&T<o&&_<a&&f[(_*o+T)*4+3]>120,d=[],p=[];for(let T=1;T<a-1;T+=2)for(let _=1;_<o-1;_+=2)h(_,T)&&(!h(_-2,T)||!h(_+2,T)||!h(_,T-2)||!h(_,T+2))&&(d.push([_,T]),!h(_,T+3)&&T>r+e*.5&&p.push([_,T]));for(let T=0;T<54;T++){let[_,A]=d[Math.random()*d.length|0];u.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",u.beginPath(),u.ellipse(_,A,ft(e*.008,e*.026),ft(e*.008,e*.022),ft(3),0,7),u.fill()}u.globalCompositeOperation="source-atop";let y=u.createLinearGradient(0,r,0,r+e);y.addColorStop(0,t.grad[0]),y.addColorStop(.3,t.grad[1]),y.addColorStop(.75,t.grad[2]),y.addColorStop(1,t.grad[3]),u.fillStyle=y,u.fillRect(0,0,o,a);for(let T=0;T<46;T++){u.strokeStyle=T%3?`rgba(${t.dark},${ft(.18,.5)})`:`rgba(${t.lite},${ft(.12,.4)})`,u.lineWidth=ft(e*.006,e*.022);let _=ft(o),A=ft(a),P=ft(e*.12,e*.4);u.beginPath(),u.moveTo(_,A),u.quadraticCurveTo(_+ft(-P,P)*.4,A+P*.5,_+ft(-P,P)*.5,A+P),u.stroke()}for(let T=0;T<16;T++)u.fillStyle=`rgba(${t.wet},${ft(.35,.9)})`,u.beginPath(),u.ellipse(ft(o),r+ft(e*.75),ft(e*.01,e*.04),ft(e*.006,e*.016),ft(-.6,.1),0,7),u.fill();let m=l(),g=m.getContext("2d"),v=l(),E=v.getContext("2d");E.drawImage(c,0,0),E.globalCompositeOperation="source-in",E.fillStyle=t.edge,E.fillRect(0,0,o,a);let w=e*.034;for(let T=0;T<14;T++)g.drawImage(v,Math.cos(T*.449)*w,Math.sin(T*.449)*w+w*.35);g.drawImage(c,0,0);let C=[];for(let T=0;T<4&&p.length;T++){let[_,A]=p[Math.random()*p.length|0];C.push({x:_-o/2,y:A-a/2-e*.02,w:ft(e*.022,e*.05),l:ft(e*.25,e*.95),s:ft(.05,.4)})}return{c:m,w:s,W:o,H:a,drips:C}}function w_(i,e){let t=on.clientWidth,n=Math.min(2,window.devicePixelRatio||1);(Nm!==t||on.height!==Math.round(on.clientHeight*n))&&(pc={},on.width=Math.round(t*n),on.height=Math.round(on.clientHeight*n),Nm=t,xt=on.getContext("2d"));let s=i+e;if(pc[s])return pc[s];let r=Math.min(on.width*.94,620*n),o=document.createElement("canvas").getContext("2d"),a=[];o.font=`900 100px ${A_}`;let l=i.split("|"),c=on.height*(l.length>1?.3:.4);return l.forEach((u,f)=>{let h=Math.min(on.height*(f?.24:.42),r/([...u].reduce((m,g)=>m+o.measureText(g).width,0)*1.02)*100),d=[...u].map(m=>m===" "?{gap:h*.26}:mA(m,h,Om[e])),p=d.reduce((m,g)=>m+(g.gap||g.w*1.02),0),y=(on.width-p)/2;f&&(c+=a[0].h*.52+h*.62);for(let m of d){if(m.gap){y+=m.gap;continue}m.x=y+m.w*.51,m.y=c,m.h=h,y+=m.w*1.02,a.push(m)}}),pc[s]=a}function xf(i="GOREFEAST",e="meat"){rn<wo||!on.clientWidth||(!pc[i+e]||Nm!==on.clientWidth)&&w_(i,e)}function km(i,e,t,n){let s=us[0].h;for(let r=0;r<t;r++){let o=ft(6.3),a=ft(.4,1)*n*s;Fr.push({x:i,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*1.2,r:ft(s*.012,s*.05),l:ft(.5,1.1)})}Fr.length>260&&Fr.splice(0,Fr.length-260)}function _f(i="GOREFEAST",e="meat",t=1.15){if(on.clientWidth){rn=wo,us=w_(i,e),dc=Om[e],Ls=Math.max(t,us.length*.055+.75),wo=Ls+.9,rn=0,Dm=0,Ba=0,Fr=[],Fm=[];for(let n of us)n.a=ft(-.1,.1),n.dy=ft(-.07,.07)*n.h,n.from=ft(-.9,.9),n.beat=ft(6.3);on.style.visibility="visible"}}function zm(){if(rn>Ls)return;Ba=1;let i=us[Math.random()*us.length|0];km(i.x,i.y,18,7)}function yf(){rn<Ls&&(rn=Ls)}function gA(){for(let i of us){let n=i.W/3,s=i.H/4;for(let r=0;r<3;r++)for(let o=0;o<4;o++){let a=(r-1)*n,l=(o-1.5)*s,c=ft(3,9)*i.h;Fm.push({c:i.c,sx:r*n,sy:o*s,w:n,h:s,x:i.x+a,y:i.y+i.dy+l,vx:a*ft(3,9)+ft(-1,1)*c*.5,vy:l*ft(2,7)-ft(.2,1)*c*.7,a:i.a,va:ft(-14,14)})}km(i.x,i.y,12,10)}}function Gm(i){if(rn>=wo||!us)return;let e=rn;rn+=i;let t=us[0].h;if(xt.clearRect(0,0,on.width,on.height),rn>=wo){on.style.visibility="hidden";return}Ba=Math.max(0,Ba-i*5),us.forEach((s,r)=>{Dm<=r&&rn>=r*.055+.1&&(Dm=r+1,km(s.x,s.y,16,8),Um(r))}),e<Ls&&rn>=Ls&&(gA(),Um(-1));let n=mf((rn-Ls)/(wo-Ls),0,1);rn<Ls&&us.forEach((s,r)=>{let o=(rn-r*.055)/.1;if(o<=0)return;let a=1-mf(o,0,1),l=Math.max(0,rn-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,u=Math.max(0,Math.sin(rn*15+r*.35))**6*.1,f=1+a*a*3.4+u+Ba*.14,h=(Math.exp(-l*9)+Ba)*t*.05;if(xt.save(),xt.globalAlpha=mf(o*1.5,0,1),xt.translate(s.x+s.from*t*2*a+ft(-1,1)*h,s.y+s.dy+ft(-1,1)*h-a*t*.8),xt.rotate(s.a+s.from*a*1.2+Math.sin(rn*9+s.beat)*.018),xt.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let p=d.l*mf((l-d.s)*1.25,0,1)**1.4;p<=0||(xt.fillStyle=dc.edge,T_(d.x,d.y,d.w*1.5,p+d.w*.5),xt.fillStyle=dc.drip,T_(d.x,d.y,d.w,p),xt.fillStyle="rgba(255,170,150,.7)",xt.fillRect(d.x-d.w*.35,d.y+p*.35,d.w*.22,p*.45))}xt.drawImage(s.c,-s.W/2,-s.H/2),xt.restore()});for(let s of Fm)s.vy+=26*t*i,s.x+=s.vx*i,s.y+=s.vy*i,s.a+=s.va*i,xt.save(),xt.globalAlpha=1-n*n,xt.translate(s.x,s.y),xt.rotate(s.a),xt.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),xt.restore();for(let s=Fr.length-1;s>=0;s--){let r=Fr[s];if(r.l-=i,r.vy+=24*t*i,r.x+=r.vx*i,r.y+=r.vy*i,r.l<=0||r.y>on.height+20){Fr.splice(s,1);continue}let o=Math.hypot(r.vx,r.vy),a=Math.min(3.2,1+o/(t*9));xt.save(),xt.translate(r.x,r.y),xt.rotate(Math.atan2(r.vy,r.vx)),xt.fillStyle=s%3?dc.drops[0]:dc.drops[1],xt.beginPath(),xt.ellipse(0,0,r.r*a,r.r/Math.sqrt(a),0,0,7),xt.fill(),xt.restore()}}function T_(i,e,t,n){xt.beginPath(),xt.moveTo(i-t,e-t),xt.quadraticCurveTo(i-t*.45,e+n*.5,i-t*.6,e+n),xt.arc(i,e+n,t*.72,Math.PI,0,!0),xt.quadraticCurveTo(i+t*.45,e+n*.5,i+t,e-t),xt.fill()}var M=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Ti=30,xA=new D(0,1,0),E_=new He,R_=new zt,_A=new D,yA=new D;function Ps(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ar(s);return n&&(r.colorSpace=At),r}var Ai=Ps(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Mf=Ps(64,256,(i,e,t)=>{let n=i.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let o=Math.abs(r/e-.5)*2,a=s/t,l=Math.pow(1-o,1.7)*Math.sin(Math.PI*Math.pow(a,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));n.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}i.putImageData(n,0,0)}),za=(i,e,t=1)=>new jt({map:i,color:e,transparent:!0,opacity:t,blending:ss,depthWrite:!1}),Ns=(i,e,t=1)=>new Gi({map:i,color:e,transparent:!0,opacity:t,blending:ss,depthWrite:!1}),lr=new zn(1,1);lr.rotateX(-Math.PI/2);var C_=(i,e)=>new Ln({transparent:!0,depthWrite:!1,side:Ut,blending:ss,uniforms:{c:{value:new Ce(i)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),mc=(i,e,t,n,s,r,o)=>{for(let a=0;a<t;a++){let l=M(e),c=M(n,s),u=M(50,170),f=i.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,M()<.5?r:o),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.setTransform(1,0,0,.38,0,c*.62),i.fillRect(0,-200,e,1600)}i.setTransform(1,0,0,1,0,0)},ka=(i,e,t,n)=>{let s=i.createLinearGradient(0,0,0,t);n.forEach(([r,o])=>s.addColorStop(r,o)),i.fillStyle=s,i.fillRect(0,0,e,t)},I_=(i,e,t,n,s,r=1)=>{let o=i.createRadialGradient(n,s,0,n,s,240);o.addColorStop(0,`rgba(214,226,240,${.95*r})`),o.addColorStop(.12,`rgba(200,216,236,${.85*r})`),o.addColorStop(.135,`rgba(150,176,210,${.28*r})`),o.addColorStop(1,"rgba(90,120,160,0)"),i.fillStyle=o,i.fillRect(0,0,e,t)},gc=(i,e,t,n,s,r,o)=>{i.fillStyle=r,i.fillRect(t,s,n,e-s);for(let a=s+14;a<e;a+=17)for(let l=t+7;l<t+n-9;l+=13)Math.random()<o&&(i.fillStyle=Math.random()<.8?`rgba(255,${180+M(40)|0},110,${M(.25,.8)})`:"rgba(150,200,255,.5)",i.fillRect(l,a,6,8))},vA={city:(i,e,t)=>{ka(i,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),I_(i,e,t,715,250),mc(i,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let n=0;n<20;n++)gc(i,t,n*54-20,M(40,72),M(600,760),"#141b28",.07);for(let n=0;n<16;n++)gc(i,t,n*68-20,M(48,80),M(690,820),"#0f1520",.11);gc(i,t,405,214,452,"#111724",.3),i.fillStyle="#0d121d",i.fillRect(440,424,144,30),i.fillRect(508,330,6,96),i.fillStyle="#ff4a3a",i.beginPath(),i.arc(511,330,5,0,7),i.fill()},tunnel:(i,e,t)=>{ka(i,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(i,e,t)=>{ka(i,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),I_(i,e,t,330,330,.9),mc(i,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let n=0;n<30;n++)gc(i,824,n*36-20,M(18,40),M(760,806),"#0c1622",.1);for(let n=0;n<240;n++)i.fillStyle=`rgba(150,190,215,${M(.03,.16)})`,i.fillRect(M(e),M(828,t),M(10,70),1.5)},suburb:(i,e,t)=>{ka(i,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let n=0;n<130;n++)i.fillStyle=`rgba(255,255,255,${M(.1,.7)})`,i.fillRect(M(e),M(480),2,2);mc(i,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let n=0;n<3;n++){i.fillStyle=["#2c2c4a","#20223c","#15182c"][n],i.beginPath(),i.moveTo(0,t);for(let s=0;s<=e;s+=8)i.lineTo(s,780+n*48-34*Math.sin(s/140+n*2)-15*Math.sin(s/47+n)-(n?M(9):0));i.lineTo(e,t),i.fill()}},base:(i,e,t)=>{ka(i,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let n=i.createRadialGradient(560,830,0,560,830,420);n.addColorStop(0,"rgba(255,255,236,1)"),n.addColorStop(.1,"rgba(255,248,206,1)"),n.addColorStop(.13,"rgba(255,228,160,.65)"),n.addColorStop(1,"rgba(255,190,110,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),mc(i,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){i.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r+=6)i.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?M(12):0));i.lineTo(e,t),i.fill()}},depot:(i,e,t)=>{ka(i,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let n=i.createRadialGradient(512,800,0,512,800,300);n.addColorStop(0,"rgba(255,252,226,1)"),n.addColorStop(.16,"rgba(255,240,180,1)"),n.addColorStop(.2,"rgba(255,214,130,.6)"),n.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),mc(i,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)gc(i,t,s*36-20,M(20,44),M(850,930),"#3c2a3c",0)}},Vm={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",17],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},L_={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},MA={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function bA(i,e,t){return Ps(512,224,(n,s,r)=>{n.fillStyle="#0b0a0d",n.fillRect(0,0,s,r),n.strokeStyle="#2b2830",n.lineWidth=10,n.strokeRect(5,5,s-10,r-10);let o=e.split("|"),a=s-70,c=o.length>1?94:118,u=h=>MA[i].replace("$",h);n.font=u(c);let f=Math.max(...o.map(h=>n.measureText(h).width));if(f>a&&(c=Math.floor(c*a/f)),n.font=u(c),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",i==="h_kino")for(let h=0;h<22;h++)for(let d of[22,r-22])n.fillStyle=h%7===3?"#4a3a20":"#ffe2a0",n.beginPath(),n.arc(26+h*(s-52)/21,d,6,0,7),n.fill();else n.strokeStyle=t,n.lineWidth=4,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(20,20,s-40,r-40);o.forEach((h,d)=>{let p=r/2+(d-(o.length-1)/2)*c*.98+c*.04;n.shadowColor=t,n.shadowBlur=22,n.strokeStyle=t,n.lineWidth=c*.1,n.strokeText(h,s/2,p),n.shadowBlur=12,n.fillStyle="#fff6ea",n.fillText(h,s/2,p)}),n.shadowBlur=0})}var vf={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},SA=/^(car_|bus_|barrier|drum|tyres|pump|bin|postbox|trash)/;function Wm(i,e,t,n,s,r,o){let a=s-e,l=r-t;if(a*a+l*l>90)return!1;let c=Math.cos(n),u=Math.sin(n),f=a*c-l*u,h=a*u+l*c;return f>i.min.x-o&&f<i.max.x+o&&h>i.min.z-o&&h<i.max.z+o}function P_(i,e){class t{constructor(f,h,d){this.items=[],this.meshes=[],this.box=new In,i[f].updateMatrixWorld(!0);let p=new He().copy(i[f].matrixWorld).invert();i[f].traverse(y=>{if(!y.isMesh)return;let m=y.geometry.clone();m.applyMatrix4(new He().multiplyMatrices(p,y.matrixWorld));let g=new bi(m,y.material,h);g.frustumCulled=!1,g.receiveShadow=!0,g.count=0,d.add(g),m.computeBoundingBox(),this.box.union(m.boundingBox),this.meshes.push(g)})}flush(){let f=0;for(let h of this.items)if(!h.off){R_.setFromAxisAngle(xA,h.ry),E_.compose(_A.set(h.x,h.y,h.z),R_,yA.setScalar(h.s||1));for(let d of this.meshes)d.setMatrixAt(f,E_);f++}for(let h of this.meshes)h.count=f,h.instanceMatrix.needsUpdate=!0}}class n{constructor(f){this.name=f,this.root=new kt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Ps(1024,1024,vA[f]),l[f](this),this.root.visible=!1}put(f,h,d,p={}){let y=this.inst[f]||=new t(f,40,this.root);for(let[m,g,v,E]of h){let w={x:m,z:g,y:p.y??(p.flat?.002:Math.abs(m)>1.9?.13:.002),ry:v||0,s:E||1,big:p.big};y.items.push(w),this.scroll.push({it:w,span:d,parts:p.parts?p.parts(m):null}),SA.test(f)&&this.solids.push({it:w,box:y.box})}}hit(f,h,d){return this.solids.some(p=>!p.it.off&&Wm(p.box,p.it.x,p.it.z,p.it.ry,f,h,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,h,d,p=0){this.lamps.push({it:f,x:h,y:d,dz:p})}move(f,h,d){for(let p of this.scroll){let y=p.it;if(y.z+=f,y.z>Ti&&p.span<1e8&&(y.z-=p.span),d||(y.off=y.big&&h!==null&&y.x<0&&Math.abs(y.z-h)<y.big),p.parts)for(let[m,g,v,E]of p.parts)m.position.set(g,v,y.z+E),m.visible=!y.off}for(let p in this.inst)this.inst[p].flush()}}let s=(u,f,h,d,p)=>{let y=new pt(lr,za(Ai,f,p));return y.scale.set(h,1,d),u.fx(y)},r=(u,f,h,d,p)=>{let y=new pt(lr,za(Mf,f,p));return y.scale.set(h,1,d),u.fx(y)},o=(u,f,h,d)=>{let p=new gn(Ns(Ai,f,d));return p.scale.set(h,h,1),u.fx(p)},a=(u,f,h,d,p,y=.13)=>{let m=C_(p,.17);u.inst.lamp=new t("lamp",12,u.root);for(let g=0;g<d;g++){let v=g%2?1:-1,E={x:v*f,y,z:20-g*h,ry:v<0?Math.PI/2:-Math.PI/2,s:1},w=v*(f-1.15),C=u.fx(new pt(new ya(1.9,4.1,20,1,!0),m));u.inst.lamp.items.push(E),u.lamp(E,w,3.9),u.scroll.push({it:E,span:h*d,parts:[[s(u,p,5.2,5.2,.3),w,.16,0],[r(u,p,1,7.5,.4),w*.8,.17,2.2],[o(u,p,2.3,.75),w,4.2,0],[C,w,2.15,0]]})}},l={city(u){u.put("street",Array.from({length:8},(y,m)=>[0,Ti-6-12*m]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],h=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,p={};[-1,1].forEach((y,m)=>{for(let g=0;g<9;g++){let v=f[h[m][g]],E=Ti-2-g*d-(m?3.5:0);u.put(v,[[y*5.2,E,y<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!vf[v])return null;let w=y<0?-3.5:3.5,C=o(u,vf[v],4.6,.3),T=p[v]=(p[v]??-1)+1,_=u.fx(new pt(new zn(2.5,1.09),new jt({map:bA(v,L_[v][T%L_[v].length],vf[v]),side:Ut}))),A=(T+m)%3===0;_.renderOrder=0;let P=u.fx(new pt(_.geometry,_.material));return P.renderOrder=0,P.rotation.y=Math.PI,_.material.side=Hi,_.onBeforeRender=P.onBeforeRender=()=>{let I=performance.now()/1e3+T*3.1;_.material.color.setScalar(A&&Math.sin(I*2.3)+Math.sin(I*5.1)>1.2&&Math.sin(I*61)>-.2?.22:1.08)},[[r(u,vf[v],1.5,8,.32),y*3,.15,w+1.4],[C,y*4,5.5,w],[_,y*4.02,5.4,w+.14],[P,y*4.02,5.4,w-.14]]}})}}),a(u,3.75,10.5,8,"#ffb45e"),u.put("car_red",[[4.05,-27,.12],[-4,-61,3.3]],92),u.put("car_blue",[[-4.05,-12,3.02],[4,-49,.2]],92),u.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),u.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),u.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),u.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),u.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(u){let f=Array.from({length:8},(h,d)=>[0,Ti-6-12*d]);u.put("tunnel",f,96,{y:0});for(let h of u.scroll)for(let d of[-1,1]){let p=d*-3,y=d*4.5;h.parts=[...h.parts||[],[s(u,"#ff7a38",4.6,5,.34),y*.82,.05,p],[r(u,"#ff8a48",.9,7,.34),y*.6,.06,p+1.6],[o(u,"#ff8a50",2,.8),d*4.55,3.7,p]],u.lamp(h.it,d*4,3.5,p)}u.put("car_blue",[[-3.95,-16,3],[4,-55,.15]],92,{y:.002}),u.put("car_red",[[4,-33,-.2]],92,{y:.002}),u.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),u.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),u.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(u){u.put("bridge",Array.from({length:8},(d,p)=>[0,Ti-6-12*p]),96,{y:0}),u.put("tower",[[0,-8],[0,-56]],96,{y:0}),u.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let d=0;d<13;d++)for(let p of[-1,1])f.push([p*(4.28+M(-.05,.05)),Ti-3-d*7.1-(p>0?3:0),(p<0?Math.PI:0)+M(-.05,.05)]);let h=[[-3.1,-15.5,.07],[3.1,-50,-.07]];u.put("car_red",f.filter((d,p)=>p%3===0),92.3,{y:.002,big:6.6}),u.put("car_blue",f.filter((d,p)=>p%3===1),92.3,{y:.002,big:6.6}),u.put("barrier",f.filter((d,p)=>p%9===5).map(([d,p])=>[d,p,1.4]),92.3,{y:.002,big:6.6});for(let d of u.scroll)if(d.it.big&&M()<.45){let p=d.it.ry>1?-1:1;d.parts=[[o(u,"#ff3a24",1.1,.8),d.it.x,.85,p>0?-2.2:2.2],[r(u,"#ff4a30",1.2,4,.28),d.it.x*.8,.03,3]]}a(u,5,12,8,"#ffd9a0",.4),u.sea=new pt(new zn(260,260).rotateX(-Math.PI/2),new $n({color:"#0d2030",roughness:.28,metalness:.1})),u.sea.position.y=-14,u.root.add(u.sea)},suburb(u){u.put("lawn",Array.from({length:8},(m,g)=>[0,Ti-6-12*g]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((m,g)=>{for(let v=0;v<7;v++)u.put(f[(v*2+g)%3],[[m*8.2,Ti-6-v*13.7-(g?6:0),m<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let h=[],d=[],p=[],y=[];for(let m=0;m<24;m++)for(let g of[-1,1]){let v=Ti-2-m*4;(m+(g>0?1:0))%7!==3&&(((m>>2)+(g>0?1:0))%3===2?d.push([g*3.75,v,Math.PI/2]):h.push([g*3.7,v,Math.PI/2]))}u.put("fence",h,96,{y:.12,big:6}),u.put("hedge",d,96,{y:.1,big:6});for(let m=0;m<7;m++)p.push([(m%2?1:-1)*M(5.2,6.2),Ti-9-m*13.7,M(6),M(.8,1.1)]),y.push([(m%2?-1:1)*M(5.4,6.4),Ti-3-m*13.7,M(6),M(.8,1.15)]);u.put("tree",p,95.9,{big:5}),u.put("tree2",y,95.9,{big:5}),u.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),u.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),u.put("car_red",[[-1.95,-46,.12]],96,{y:.002}),u.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),a(u,3.2,16,6,"#ffc07a")},base(u){let f=(g,v,E=0)=>u.put(g,v,1e9,{y:E});f("b_field",Array.from({length:14},(g,v)=>[0,-18+12*v])),f("b_yard",[0,1,2,3,4].flatMap(g=>[-18,0,18].map(v=>[v,-30-12*g])),-.01);let h=[];for(let g=0;g<7;g++)for(let v of[-1,1])h.push([v*(6.2+4*g),-24]);f("b_wall",h),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),u.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([g,v])=>{let E=i[g].clone();return E.position.set(v,0,-24),u.root.add(E),E});let d=new pt(new zn(6,1.3),new $n({roughness:.7,map:Ps(1024,222,(g,v,E)=>{g.fillStyle="#e9e4d2",g.fillRect(0,0,v,E),g.strokeStyle="#2c3322",g.lineWidth=12,g.strokeRect(12,12,v-24,E-24),g.fillStyle="#2c3322",g.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText("SAFE ZONE",v/2,92),g.font='700 42px "Arial Narrow",Arial,sans-serif',g.fillText("SURVIVORS THIS WAY",v/2,176);for(let w=0;w<60;w++)g.fillStyle=`rgba(90,60,34,${M(.04,.2)})`,g.fillRect(M(v),M(E),M(2,8),M(8,60))})}));d.position.set(0,7.55,-23.66),u.root.add(d);let p=new pt(new zn(2.4,1.5,14,4),new $n({side:Ut,roughness:.9,map:Ps(352,256,(g,v,E)=>{g.fillStyle="#ba1f2e",g.fillRect(0,0,v,E),g.fillStyle="#f4f1ea",g.fillRect(96,0,64,E),g.fillRect(0,96,v,64),g.fillStyle="#1c2d5a",g.fillRect(112,0,32,E),g.fillRect(0,112,v,32)})}));p.position.set(4.85,7.4,-61),u.root.add(p);let y=p.geometry.attributes.position,m=y.array.slice();u.wave=g=>{for(let v=0;v<y.count;v++){let E=m[v*3]+1.2;y.setZ(v,Math.sin(E*3.1-g*5.5)*.12*E),y.setY(v,m[v*3+1]-.05*E*E+.03*Math.sin(E*2-g*4))}y.needsUpdate=!0},u.halos=[-1,1].map(g=>{let v=o(u,"#ffe9c0",2,.8);return v.position.set(g*7.4,8.75,-26.1),v})},depot(u){u.put("hall",Array.from({length:8},(d,p)=>[0,Ti-6-12*p]),96,{y:0});for(let d of u.scroll)for(let p of[-1,1]){let y=u.fx(new pt(new ya(3.2,8.4,20,1,!0),u.cm||=C_("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(u,"#ffe6c0",7,7,.16),p*4.5,.02,0],[y,p*4.5,4.3,0]],u.lamp(d.it,p*4,6.5)}let f=[],h=[];for(let d=0;d<8;d++)for(let p of[-1,1])((d+(p>0))%2?f:h).push([p*6,Ti-6-d*11.6-(p>0?4:0),p<0?.12:Math.PI-.12]);u.put("bus_blue",f,92.8,{y:0,big:8}),u.put("bus_green",h,92.8,{y:0,big:8}),u.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),u.put("tyres",[[3.7,-9,.4],[-3.7,-31,2],[3.6,-34],[-3.7,-60,1]],92,{y:0}),u.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),u.gate=i.gate.clone(),u.gate.position.set(0,0,-60),u.root.add(u.gate)}},c={};return u=>c[u]||=new n(u)}var re=i=>document.getElementById(i),Rt=(i,e,t)=>Math.min(t,Math.max(e,i)),Ye=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Ze=(i,e,t)=>i+(e-i)*t,cn=i=>(i=Rt(i,0,1),i*i*(3-2*i)),TA=1.25,ln=i=>(i-2)*TA,hs=Pn,Wn=matchMedia("(pointer: coarse)").matches,Uo=.1,Y_=re("view"),wn=new Yh({canvas:Y_,antialias:!0,powerPreference:"high-performance"});wn.toneMapping=kl;wn.shadowMap.enabled=!0;wn.shadowMap.type=mo;var Fe=new ca,Et=new dn(50,1,.3,190);Fe.fog=new vl("#141d2a",12,58);Fe.background=new Ce("#141d2a");var Ff=new Nl("#fff","#222",1),mi=new Cr("#fff",2);mi.target.position.set(0,0,-4);mi.castShadow=!0;mi.shadow.mapSize.set(Wn?1024:2048,Wn?1024:2048);Object.assign(mi.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});mi.shadow.bias=-.0012;mi.shadow.normalBias=.03;var Bf=new Cr("#fff",1),$t=new Rr("#ffcf86",0,14,1.6),ds=new fo("#ffe9c4",0,34,.42,.6,1.3),f0=[0,1].map(()=>{let i=new Rr("#ffb866",16,12,1.7);return Fe.add(i),i});ds.position.set(0,1.7,0);Fe.add(Ff,mi,mi.target,Bf,$t,ds,ds.target);var K_=Ps(256,256,(i,e)=>{for(let t=0;t<46;t++){let n=M(6.3),s=M(70),r=M(22,54),o=e/2+Math.cos(n)*s,a=e/2+Math.sin(n)*s,l=i.createRadialGradient(o,a,0,o,a,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}}),AA=Ps(1024,512,i=>{i.fillStyle="#fff";let e=(s,r,o,a=M(.75,1.2),l=M(3))=>{i.beginPath(),i.ellipse(s,r,Math.max(.4,o),Math.max(.4,o*a),l,0,7),i.fill()},t=(s,r)=>{i.save(),i.beginPath(),i.rect(s%4*256+2,(s>>2)*256+2,252,252),i.clip(),i.translate(s%4*256+128,(s>>2)*256+128),r(),i.restore()},n=(s,r,o,a)=>{for(let l=0;l<s;l++){let c=M(6.3),u=M(34);e(Math.cos(c)*u,Math.sin(c)*u,M(12,34))}for(let l=0;l<r;l++){let c=M(6.3),u=M(45,o);e(Math.cos(c)*u,Math.sin(c)*u,M(1.5,a)*(1.25-u/150))}};t(0,()=>n(13,46,118,8)),t(1,()=>{n(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+M(.3),o=M(58,112);i.lineWidth=M(3,8),i.strokeStyle="#fff",i.lineCap="round",i.beginPath(),i.moveTo(Math.cos(r)*22,Math.sin(r)*22),i.lineTo(Math.cos(r)*o,Math.sin(r)*o),i.stroke(),e(Math.cos(r)*o,Math.sin(r)*o,M(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=M(-62,62),o=M(-62,62);for(let a=0;a<5;a++)e(r+M(-15,15),o+M(-15,15),M(8,22))}for(let s=0;s<34;s++)e(M(-112,112),M(-112,112),M(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(M(-12,12),104+M(-10,8),M(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,o=M(-.42,.42),a=M(1.4,8.5)*(1.1-r/300);e(Math.sin(o)*r,104-Math.cos(o)*r,a*M(1.2,2.6),M(.3,.6),o-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=M(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*M(.6,1.2))),Math.random()<.5&&e(s+M(-26,26),r+M(-8,8),M(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,o=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*o,Math.sin(r)*o*.86,M(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=M(6.3),o=Math.random()**.7*120;e(Math.cos(r)*o,Math.sin(r)*o,M(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+M(-4,4),o=M(70,112),a=M(-112,-40);i.strokeStyle=`rgba(255,255,255,${M(.45,1)})`,i.lineWidth=M(4,13),i.lineCap="round",i.beginPath(),i.moveTo(r,o);for(let l=o;l>a;l-=16)r+=M(-4,4),i.lineTo(r,l);i.stroke()}for(let s=0;s<7;s++)e(M(-34,34),88+M(-18,18),M(12,24))})},!1),Fs=new pt(new zn(170,124),new jt({fog:!1,depthWrite:!1}));Fs.position.set(0,30,-112);Fs.renderOrder=-10;Fe.add(Fs);var Os=new pt(Fs.geometry,new jt({fog:!1,depthWrite:!1,color:"#5a6473"}));Os.position.set(0,30,96);Os.rotation.y=Math.PI;Os.renderOrder=-10;Fe.add(Os);{let i=new ca;i.background=new Ce("#0c1220");let e=(t,n,s,r,o,a,l)=>{let c=new pt(new zn(a,l),new jt({color:new Ce(t).multiplyScalar(n),side:Ut}));c.position.set(s,r,o),c.lookAt(0,0,0),i.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Fe.environment=new Ra(wn).fromScene(i,.03).texture}var Cf=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],ni={},Lo={},Ci={},Jm={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},N_=null,$_=!1;function Z_(){return N_||=(async()=>{let i=new Pa,[e,t,n]=await Promise.all([i.loadAsync("assets/base.glb"),i.loadAsync("assets/soldier.glb"),new Er().loadAsync("assets/soldier_1.webp")]);ni.base=e,ni.soldier=t;for(let a of[...e.scene.children])Lo[a.name]=a;let s=Math.min(8,wn.capabilities.getMaxAnisotropy());e.scene.traverse(a=>{if(!a.isMesh)return;a.receiveShadow=!0;let l=a.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=Ut)});for(let a of Object.keys(Lo))a.startsWith("b_")&&Lo[a].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=Ut)});n.flipY=!1,n.colorSpace=At,n.anisotropy=s;let r;t.scene.traverse(a=>{a.isMesh&&(r=a.material,r.color.setScalar(.86),a.castShadow=a.receiveShadow=!0)}),r.envMapIntensity=1.15;let o=r.clone();o.map=n,Ci.soldier=[r,o],$_=!0})().catch(i=>{N_=null,console.warn(i)})}var wA=["oldman","raincoat","nurse"],EA=(new URLSearchParams(location.search).get("crew")||"").split(",").filter(i=>ar.includes(i)).slice(0,3),J_=i=>{let e=EA.filter(t=>i.includes(t));return[...e,...pm(i.filter(t=>!e.includes(t)))].slice(0,3)},j_=async i=>{let e=new Pa;[ni[i],ny[i]]=await Promise.all([e.loadAsync(`assets/${i}.glb`),wA.includes(i)?e.loadAsync(`assets/stab_${i}.glb`).then(t=>t.animations):[]])},Q_=i=>ni[i].scene.traverse(e=>{e.isMesh&&e.material.color.setScalar(i==="boss"?1.15:Cf.includes(i)&&i!=="hero"?1.02:.86)});async function D_(){for(let i of ar)if(!ni[i])try{await j_(i),ni[i].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,wn.capabilities.getMaxAnisotropy()))}}),Q_(i),sy(i)}catch(e){delete ni[i],console.warn(e)}}var Kf=()=>{let i=J_(ar.filter(e=>it[e]));i.length===3&&tf(i)};async function RA(){let i=new Pa,e=new Er,t={walker:3,runner:3,brute:1,crawler:1},n=0,s=Cf.length+2+8+3,r=J_(ar);tf(r);let o=()=>{re("bar").style.width=100*++n/s+"%"};await Promise.all([...["world","extra",...Cf].map(async c=>{ni[c]=await i.loadAsync(`assets/${c}.glb`),o()}),...Object.entries(t).flatMap(([c,u])=>Array.from({length:u},async(f,h)=>{let d=await e.loadAsync(`assets/${c}_${h+1}.webp`);d.flipY=!1,d.colorSpace=At,(Ci[c]||=[])[h]=d,o()})),...r.map(async c=>{await j_(c),o()})]);for(let c of ar)new Image().src=`assets/card_${c}.webp`;for(let c of[...ni.world.scene.children,...ni.extra.scene.children])Lo[c.name]=c;let a=Math.min(8,wn.capabilities.getMaxAnisotropy()),l=new Set;for(let c in ni)ni[c].scene.traverse(u=>{if(!u.isMesh)return;let f=u.material;if(u.frustumCulled=!1,u.castShadow=c!=="world",u.receiveShadow=!0,l.has(f))return;l.add(f);for(let d of["map","normalMap","roughnessMap","emissiveMap"])f[d]&&(f[d].anisotropy=a);c!=="world"&&(f.envMapIntensity=Jm[c]?1.7:1.15,Jm[c]&&f.color.setScalar(c==="boss"?1.9:1.35),f.emissiveMap&&(f.emissiveIntensity=c==="hero"?.8:c==="boss"?3.2:2.6));let h={windows:.85,signs:2.1}[f.name];h&&(f.emissiveIntensity=h),f.name==="asphalt"&&(f.normalScale.set(.8,.8),f.color.set("#c8d2de")),f.name==="paving"&&f.color.set("#b9c2cc"),f.name==="glassd"&&(f.envMapIntensity=1.6),(f.name==="leaf"||f.name==="roof")&&(f.side=Ut)});for(let c of[...Cf,...r])Q_(c);for(let c in Ci){let u;ni[c].scene.traverse(f=>{f.isMesh&&(u=f.material)}),Ci[c]=Ci[c].map(f=>{let h=u.clone();return h.map=f,f.anisotropy=a,h}),Ci[c].unshift(u)}}var Un=(i,e=!0)=>{let t=Lo[i].clone();return t.position.set(0,0,0),t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.frustumCulled=!1)}),t},Zt=null,ey,ei=Vm.city;var Bs=new He,Io=new zt,Pc=new D(0,1,0),Dn=new D,pr=new D;function Oo(i){let e=ey(i);Zt&&Zt!==e&&(Zt.root.visible=!1),Zt=e,e.root.visible=!0,ei=Vm[i];let t=ei;Fe.fog.color.set(t.fog),Fe.background.set(t.fog),Fe.fog.near=t.near,Fe.fog.far=t.far,Ff.color.set(t.hemi[0]),Ff.groundColor.set(t.hemi[1]),mi.color.set(t.moon[0]),mi.position.set(...t.moon[2]),Bf.color.set(t.back[0]),Bf.position.set(...t.back[2]),Fe.environmentIntensity=t.env,wn.toneMappingExposure=t.exp,Fs.material.map=Os.material.map=e.sky,Fs.material.needsUpdate=Os.material.needsUpdate=!0,Os.scale.set(i==="base"?3.4:1,i==="base"?1.25:1,1),Os.material.color.set(i==="base"?"#b4aab2":"#5a6473"),Fs.visible=i!=="tunnel",Os.visible=i!=="tunnel",Fs.position.y=i==="bridge"?24:30,f0.forEach(n=>n.color.set(t.lamp[0])),i0.uniforms.o.value=t.rain,i0.uniforms.w.value=t.wind,py.uniforms.o.value=t.leaves?1:0,my.forEach(n=>{n.material.color.set(t.fog).lerp(new Ce("#c8d4e4"),.42),n.material.opacity=i==="tunnel"?.1:i==="depot"?.08:.19}),Ds=0,Lm(t.rain?.3:0,t.wind*.6)}var Ds=0,Ja=!1;function ty(i){Zt.move(i,Ie.o.visible&&Ie.o.position.x<-1&&!(Zt.name==="depot"&&!Ie.wreck)?Ie.o.position.z:null,Ja);let e=Zt.lamps.slice().sort((t,n)=>Math.abs(t.it.z+t.dz+4)-Math.abs(n.it.z+n.dz+4));f0.forEach((t,n)=>{let s=e[n];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=ei.lamp[1]*Rt(1.5-Math.abs(r+4)/14,0,1)*(Zt.name==="tunnel"?.82+.18*Math.sin(un.value*31+n*2)*Math.sin(un.value*7):1)})}function U_(){let i=new kt,e=Un("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let n=new Ar(t);n.flipY=!1,n.colorSpace=At;let s=new jt({map:n,side:Ut}),r=new jt({color:"#ff9a2a"});e.traverse(u=>{u.isMesh&&u.material.name==="blind"&&(u.material=s),u.isMesh&&u.material.name==="blinkl"&&(u.material=r)}),i.add(e);let o=[-.86,.86].map(u=>{let f=new gn(Ns(Ai,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(u,.72,4.95),i.add(f),f}),a=new pt(lr,za(Mf,"#ffe6b8",.5));a.scale.set(4.6,1,15),a.position.set(0,.05,12),a.renderOrder=3,i.add(a);let l=[-1.04,1.04].map(u=>{let f=new gn(Ns(Ai,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(u,1,-4.85),i.add(f),f});Fe.add(i),i.visible=!1;let c="";return{o:i,blind(u){if(u===c)return;c=u;let f=t.getContext("2d"),h=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let p=Math.round((h-Ao(u))/2);f.fillStyle="rgba(255,180,60,.09)";for(let y=0;y<18;y++)for(let m=0;m<h;m++)f.fillRect(m*d,y*d,3,3);ui((y,m,g)=>{f.fillStyle="#ffc04a",f.fillRect(y*d,m*d,3.4,3.4)},u,p,5),n.needsUpdate=!0},lights(u,f){o.forEach(h=>h.visible=u),a.visible=u,r.color.set(f&&Math.sin(un.value*8)>0?"#ffb040":"#5a3410")}}}var Ie,Bt,Gs,Nc=class{constructor(e){this.name=e,this.o=Zh(ni[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new Fl(this.o),this.c={};for(let t of[...ni[e].animations,...ny[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},Fe.add(this.o)}go(e,{fade:t=.12,once:n=!1,rate:s=1,from:r=0}={}){let o=this.c[e];if(o)return this.cur===o&&!n?(o.timeScale=s,o):(o.reset(),o.time=r,o.timeScale=s,o.setLoop(n?Fh:Bh),o.clampWhenFinished=n,this.cur&&this.cur!==o&&o.crossFadeFrom(this.cur,t,!1),o.play(),this.cur=o,o)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT"])delete this[e]}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},ny={},iy={},Ya=i=>{let e=(iy[i]||=[]).pop()||new Nc(i);return e.reset(),e},gi=i=>{i.o.visible=!1,i.mx.stopAllAction(),(iy[i.name]||=[]).push(i)},CA={groom:"walker",gasser:"walker",courier:"runner"},IA={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ae,d0,Mc,bc,Sc,je=null,it={},LA=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],vt=new Map,yn=new Map,Yi=new Map,Li=[],Tc=(i,e=1.35,t=.06,n=0)=>s=>{let r=new kt;return r.add(Un(i)),r.position.set(0,t,0),r.rotation.y=n,r.scale.setScalar(e),s.b.handR.add(r),r};function p0(i){if(i.name==="bouncer"&&i.wear("bat",Tc("bat",1.05,.075)),i.name==="cop"&&i.wear("pistol",Tc("pistol",1.5,.05,Math.PI)),i.name==="hunter"&&i.wear("sling",e=>{let t=new kt,n=Un("rifle");return t.add(n),n.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t}),i.name==="ronin"){let e=(...t)=>n=>{let s=new kt;for(let a of t)s.add(Un(a));n.b.hips.add(s),n.o.updateMatrixWorld(!0);let r=n.b.hips.getWorldQuaternion(new zt).invert(),o=n.o.getWorldQuaternion(new zt);return s.quaternion.copy(r).multiply(o).multiply(new zt().setFromUnitVectors(Pc,pr.set(.1,-.46,-1).normalize())),Dn.set(.185,.1,.13).applyQuaternion(o),s.position.copy(Dn.applyQuaternion(r)),s.scale.setScalar(1.12),s};i.wear("saya",e("saya")),i.wear("hilt",e("katana_in"))}i.name==="prepper"&&(i.wear("bottle",Tc("molotov",1.55,.06)),i.ex.bottle.visible=!1)}function sy(i){let e=it[i]=new Nc(i);return e.state="gone",e.o.visible=!1,p0(e),e}function $f(){for(let i in it)lt.includes(i)||(it[i].state="gone",it[i].o.visible=!1,it[i].mx.stopAllAction());lt.forEach((i,e)=>{[it[i].slot,it[i].z0]=LA[e]})}mm(()=>ef(ar.filter(i=>it[i]),lt));function PA(){ae=new Nc("hero");let i=(e,t)=>{let n=new kt;return n.add(Un(e)),n.position.set(0,.075,0),n.rotation.y=t,n.scale.setScalar(1.12),ae.b.handR.add(n),n};d0=i("bat",0),Mc=i("shotgun",Math.PI),bc=i("rifle",Math.PI),Sc=i("flaregun",Math.PI),Sc.scale.setScalar(2.1),Mc.scale.setScalar(1.7),bc.scale.setScalar(1.7),Mc.visible=bc.visible=Sc.visible=!1;for(let e of lt)sy(e);$f(),Ie=U_(),Bt=U_(),Gs=Un("stop"),Gs.visible=!1,Fe.add(Gs)}function NA(i,e){let t=Ci[i.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:i.name==="walker"?[0,0,1,3][Math.random()*4|0]:i.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;i.mesh.material=t[r]}e.shield&&i.wear("shield",r=>{let o=Un("shield");return o.position.set(.12,1.16,.5),r.o.add(o),o}),e.type==="courier"&&i.wear("bike",r=>{let o=Un("bike");return r.o.add(o),o}),e.type==="gasser"&&i.wear("jerry",r=>{let o=Un("jerry");o.position.set(0,.16,-.2),r.b.chest.add(o);let a=new gn(Ns(Ai,"#ff7a2a",.55));return a.scale.set(1.1,1.1,1),a.position.set(0,.2,-.2),o.add(a),o});let[n,s]=IA[i.name];i.size=M(n,s),i.o.scale.setScalar(i.size),i.clip=e.type==="courier"?"ride":"walk"}function kc(){for(let i of vt.values())gi(i);vt.clear();for(let i of yn.values())Fe.remove(i.o);yn.clear();for(let i of Li)gi(i);Li.length=0;for(let i of Yi.values())Fe.remove(i.o);Yi.clear();for(let i of Po)i.life=0;Jf(),je&&(gi(je),je=null),Ki.length=0,ae.reset(),ae.o.rotation.y=Math.PI,ae.o.position.set(0,0,Uo),ae.go("walk"),ae.busy=0,ae.gun="bat",It=0,ur=null,Bt.o.visible=Ie.o.visible=Gs.visible=!1,$f(),lt.forEach((i,e)=>{let t=it[i],n=x.folk[i];t.reset(),p0(t),t.o.rotation.y=Math.PI,t.state=n==="lost"?"gone":"ok",t.o.visible=n!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var It=0,bf=0,ur=null,m0=Wn?560:1e3,Ac=new bi(new co(1,1),new $n({color:"#780b11",roughness:.36,envMapIntensity:.9}),m0),Ii=[];Ac.frustumCulled=!1;Fe.add(Ac);var Zf=Wn?100:170,si=new bi(lr,new $n({color:"#6a060b",alphaMap:AA,transparent:!0,roughness:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.5}),Zf),Pi=[];si.frustumCulled=!1;si.receiveShadow=!0;si.renderOrder=2;Fe.add(si);var jm=new Mi(new Float32Array(Zf),1);si.geometry=lr.clone();si.geometry.setAttribute("aKind",jm);si.setColorAt(0,new Ce(1,1,1));var O_=new Ce;si.material.onBeforeCompile=i=>{i.vertexShader=`attribute float aKind;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`)};var DA=new He().makeScale(0,0,0);function Jf(){Pi.length=Ii.length=0;for(let i=0;i<Zf;i++)si.setMatrixAt(i,DA);si.instanceMatrix.needsUpdate=!0}var ry=()=>Zt&&(Zt.name==="city"||Zt.name==="suburb"),Ei=i=>ry()&&Math.abs(i)>1.96?.135:.008,Qm=3,oy=4,jf=5,ay=6,ly=7,wc=(i,e)=>Math.atan2(-i,-e)+M(-.35,.35);function Tn(i,e,t,n=0,s=[0,0,1,1,2,2,ay,jf][Math.random()*8|0],r=M(6.3)){Pi.push({x:i,z:e,s:t*M(.8,1.3),r,g:-n*7,kind:s,c:M(.72,1.3)}),Pi.length>Zf&&Pi.shift()}function pi(i,e,t,n,s,r=[0,.5,-1],o=1){for(let a=0;a<n;a++){let l=M(6.3),c=M(-.4,1),u=s*M(.25,1);Ii.push({x:i+M(-.1,.1),y:e+M(-.12,.12),z:t+M(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*u,vy:(c*.9+r[1])*u+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*u,s:M(.012,.042)*o,l:1.4}),Ii.length>m0&&Ii.shift()}}var xc=(i,e,t,n,s,r,o,a)=>{Ii.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,s:o,l:1.5,g:a}),Ii.length>m0&&Ii.shift()},g0={arc(i,e,t){let n=44*t,s=M(.25,.7);for(let r=0;r<n;r++){let o=Math.random();xc(i.x+M(-.05,.05),i.y+o*.25,i.z,e*(1.6+6.2*o)+M(-s,s),4.6-2.8*o*o+M(-s,s),-1.2-1.4*o+M(-s,s),M(.014,.042)*(1.25-o*.5))}Tn(i.x+e*1.1,i.z-.9,M(1.3,2.4)*t**.4,.16,oy,wc(e,-.5))},spit(i,e,t){pi(i.x,i.y,i.z,20*t,6,[e*.8,.35,-.8],1.15);for(let n=0;n<2;n++)Tn(i.x+e*M(.2,1.2),i.z-M(.3,1.4),M(.3,.7),.12)},jet(i,e,t,n){pi(i.x,i.y,i.z,14*t,4,[e*.5,.6,-.3],1),n&&(n.spray=M(.6,1.5),n.jet=M(2.2,4.6)),Tn(i.x+e*.3,i.z-.6,M(1.2,2)*t**.3,.5,jf)},clot(i,e,t){for(let n=0;n<8*t;n++)xc(i.x+M(-.12,.12),i.y+M(-.1,.2),i.z,e*M(1,4)+M(-1.4,1.4),M(1.2,4.4),M(-4,.4),M(.03,.066),1.15);pi(i.x,i.y,i.z,18*t,4.5,[e*.6,.5,-.5],1);for(let n=0;n<3;n++)Tn(i.x+e*M(0,1.3)+M(-.4,.4),i.z-M(.1,1.3),M(.5,1.2),.2,n%3)},sheet(i,e,t){for(let n=0;n<62*t;n++){let s=M(-.95,.95)+e*.5,r=M(3,8.5);xc(i.x,i.y+M(-.2,.2),i.z,Math.sin(s)*r,M(.2,2.6),-Math.cos(s)*r,M(.014,.036))}Tn(i.x+e*.6,i.z-1.3,M(2,3)*t**.35,.1,Qm,wc(e*.6,-1))},mist(i,e,t){for(let n=0;n<38*t;n++)xc(i.x+M(-.15,.15),i.y+M(-.2,.3),i.z,e*M(0,4)+M(-2.6,2.6),M(-.8,3),M(-5,1),M(.007,.018),.3);for(let n=0;n<3;n++)Ft(i.x+e*.25*n,i.y+M(-.1,.3),i.z-.25*n,M(.8,1.7)*t**.3,M(.35,.7),.55,n%2?"#a3141e":"#7c0a12",e*.8,-1.2);Tn(i.x+e*.5,i.z-.7,M(1.3,2.1),.25,ay)},pop(i,e,t){pi(i.x,i.y,i.z,74*t,6.4,[e*.3,.6,0],1.3),Ft(i.x,i.y,i.z,1.2,.4,.5,"#a01820");for(let n=0;n<4;n++){let s=n*1.57+M(1),r=M(.6,1.6);Tn(i.x+Math.cos(s)*r,i.z+Math.sin(s)*r,M(.5,1.4),.08+r*.09,n%2?Qm:void 0,n%2?wc(Math.cos(s),Math.sin(s)):void 0)}},drip(i,e,t){for(let n=0;n<16*t;n++)xc(i.x+M(-.16,.16),i.y+M(-.3,.1),i.z+.1,M(-.5,.5)+e*.5,M(-.5,1),M(-.5,.5),M(.024,.044));Tn(i.x+M(-.2,.2),i.z-.2,M(.7,1.4),.3,2)}},F_={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",fire:"mist drip pop",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},UA={brute:1.35,guard:1.1,crawler:.65,courier:.9},B_="";function yc(i,e,t,n,s,r,o){let a,l=(F_[s]||F_.bat).split(" ");do a=l[Math.random()*l.length|0];while(a===B_&&l.some(c=>c!==a));return B_=a,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(n=n||M(-.7,.7)),g0[a]({x:i,y:e,z:t},n*M(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(UA[r]||1)*(Wn?.65:1),o),a}var OA=(i,e)=>{i.b[e]?.scale.setScalar(.001)};function FA(i,e,t){pi(i,e,t,Wn?95:160,8,[0,.8,0],2.3),pi(i,e+.3,t,Wn?30:52,8.5,[0,.55,1.1],2.2),t<-2&&pi(i,1.5,-1.6,Wn?24:42,6.5,[0,.8,0],1.9);for(let n=0;n<10;n++){let s=M(6.3),r=M(.4,3.6);Tn(Rt(i+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,M(.6,1.7),.08+r*.09,n%3===0?Qm:n%3===1?oy:void 0,n%3<2?wc(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(n=>{let s=M(6.3),r=M(3,7);Qn(n,i,e+M(-.2,.5),t,Math.cos(s)*r,M(4,8.5),Math.sin(s)*r)});for(let n=0;n<3;n++)Ft(i+M(-.6,.6),e+M(-.3,.8),t+M(-.5,.5),M(2,3.6),M(.45,.9),.75,n%2?"#a0101a":"#6a0810")}var k_=re("gore"),z_=18,BA=0,Xm=null;function e0(i){if(!Xm){Xm=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let n=t.getContext("2d"),s=(r,o,a,l=1)=>{n.beginPath(),n.ellipse(r,o,a,a*l,M(3),0,7),n.fill()};if(n.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let o=M(6.3),a=Math.random()**.7*106;s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let o=M(190),a=-.75+M(-.22,.22);s(34+Math.cos(a)*o,190+Math.sin(a)*o,M(2,9)*(1.1-o/260),.45)}else if(e===6)for(let r=0;r<4;r++)n.lineCap="round",n.strokeStyle=`rgba(125,10,16,${M(.5,1)})`,n.lineWidth=M(9,17),n.beginPath(),n.moveTo(62+r*26,70+M(16)),n.quadraticCurveTo(70+r*25,130,56+r*27+M(16),196+M(50)),n.stroke(),s(62+r*26,66+M(12),M(9,14));else for(let r=0;r<12;r++){let o=M(6.3),a=M(30);s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(12,34),M(.7,1.2))}for(let r=0;r<40;r++){let o=M(6.3),a=M(44,104);s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(1.5,9))}for(let r=0;r<4;r++){let o=110+M(-42,42),a=M(3,7),l=M(70,185);n.beginPath(),n.moveTo(o-a,110),n.lineTo(o-a*.45,110+l),n.arc(o,110+l,a*.95,Math.PI,0,!0),n.lineTo(o+a,110),n.fill()}n.globalCompositeOperation="source-atop",n.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+M(-46,46),100+M(-46,40),M(2,7),.5);return t.toDataURL()});for(let e=0;e<z_;e++)k_.appendChild(document.createElement("i"))}for(let e=0;e<i;e++){let t=k_.children[BA++%z_],n=Math.random()<.7,s=n?Math.random()<.5?M(-8,20):M(80,108):M(20,80),r=n?M(110,230):M(46,96);t.style.cssText=`left:${s}%;top:${M(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${Xm[Math.random()*7|0]});--r:${M(-24,24)}deg;--t:${M(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var kA={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},cy=i=>`${i}!!|${kA[i]||"MEGA BERSERKER"}`;function uy(i){_f(cy(i),"gold",1.7),re("slam").classList.remove("on"),kf=un.value,If=3,Hr=620,di=11,ks=2.6,Ec=12,ke=7,Cc=1,Vt([40,30,40,30,160]),document.body.classList.add("rage"),te("slam2",{vol:1.1}),te("roar",{vol:.75,rate:1.25}),te("thunder",{vol:.7,delay:.1}),te("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;hi.push({x:t*M(.6,3.8),y:M(0,.6),z:M(-10,2),vx:-t*M(0,1.6),vy:M(3,9),l:M(.8,1.9)})}for(let e=0;e<12;e++)Ft((e%2?1:-1)*M(1.6,3.8),M(.1,.8),M(-9,1),M(1.8,3.4),M(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var Hr=0,di=0,ks=0,kf=-9,If=0,Ec=0;function qm(i,e,t){let n=un.value-kf;if(!(If===3&&n<3)&&!(n<(i>If?1:[8,5,1.5][i]))){kf=un.value,If=i,Hr=[160,260,420][i],di=[3.5,6,9][i],ks=[.7,1.1,1.7][i],Ec=[3,6,10][i],ke=Math.max(ke,2.5+i*2),Vt([25,20,40+i*40]),te("slam"+i,{vol:[.7,.85,1][i],rate:1}),yf(),re("slam").className="shout t"+i,fi("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+i*8;s++){let r=s%2?1:-1;hi.push({x:r*M(2.1,3.6),y:M(0,.5),z:M(-9,2),vx:-r*M(.1,1.4),vy:M(2.5,6.5),l:M(.7,1.5)})}for(let s=0;s<4+i*3;s++)Ft((s%2?1:-1)*M(2.2,3.6),M(.2,.9),M(-7,1),M(1.4,2.8),M(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var Qt={t:9,z:null,from:new D,o:new kt};{let i=new gn(Ns(Ai,"#ff4a2a",1)),e=new gn(Ns(Ai,"#fff2d8",1));i.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),Qt.o.add(i,e),Qt.o.visible=!1,Fe.add(Qt.o)}var Wa=[],hr=null,zf=()=>{hr&&(Fe.remove(hr.o),hr=null)};function zA(i){if(!hr)return;if(!x?.can){(hr.late+=i)>.4&&zf();return}let e=hr,t=e.o,n=x.can.t,[s,r]=e.at;if(n<s){let p=n/s;t.position.set(e.x+Math.sin(n*.09)*.05,.25+Math.abs(Math.sin(p*9))*.3,Uo-.75),t.rotation.set(-p*1.45,n*.012,Math.sin(n*.07)*.35);for(let y=0;y<2;y++)Ft(t.position.x+M(-.3,.3),t.position.y+.3,t.position.z-M(.2,1),M(.8,1.5),.5,.9,"#ffffff",M(-1.5,1.5),-3);return}e.gone||(e.gone=!0,te("flare",{vol:.8,rate:.8}),ke=Math.max(ke,3));let o=Math.min(1,(n-s)/r),a=o*o*(1.6-.6*o),l=x.can.z,c=l&&vt.get(l.id)?.o.position||!l&&je?.o.position||Dn.set(e.x,0,-9),u=.55*Math.sin(Math.PI*o);o<.97&&(e.to=[c.x,c.z]);let f=t.position.x,h=t.position.y,d=t.position.z;t.position.set(Ze(e.x,e.to[0],a)+Math.cos(o*21)*u*.6,Ze(.55,.9,o)+Math.sin(o*21)*u*.6+Math.sin(Math.PI*o)*.9,Ze(Uo-.75,e.to[1],a)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors(Pc,pr.set(t.position.x-f,t.position.y-h,t.position.z-d).normalize()),t.rotateY(o*26);for(let p=0;p<3;p++)Ft(Ze(f,t.position.x,p/3),Ze(h,t.position.y,p/3),Ze(d,t.position.z,p/3),M(.6,1.15),M(.6,1),1,p%2?"#ffffff":"#e8eff6",M(-.6,.6),1.2)}function hy(i,e){if(an){let r=it.prepper,o=an.m,a=Rt((o.ms-rr.wind)/rr.fly,0,1);if(!x?.mol||x.mol!==o)an.o&&(an.o.visible=!1),r&&(r.ex.bottle.visible=!1),an=null;else if(a>0){an.out||(an.out=!0,r.ex.bottle.visible=!1,an.o=hy.o||=(()=>{let f=Un("molotov");return f.scale.setScalar(1.7),Fe.add(f),f})(),an.o.visible=!0,an.from=r.b.handR.getWorldPosition(new D),te("swing",{vol:.55,rate:.9}));let l=o.t&&vt.get(o.t.id)?.o.position||o.boss&&je?.o.position,c=an.o;l&&(an.to=[l.x,l.z]);let u=an.to||[ln(o.kol),o.z];c.position.set(Ze(an.from.x,u[0],a),Ze(an.from.y,.15,a)+Math.sin(Math.PI*a)*2.1,Ze(an.from.z,u[1],a)),c.rotation.set(-a*15,a*3,0),Ft(c.position.x,c.position.y+.1,c.position.z,.5,.3,.9,"#ff9a3a",0,0,!0)}else if(r?.ex.bottle.visible&&Math.random()<i*30){let l=r.b.handR.getWorldPosition(Dn);Ft(l.x,l.y+.3,l.z,.32,.22,.7,"#ffb04a",0,0,!0)}}let t=Ha;if(!t.o.visible)return;t.t+=i;let n=t.q,s=n&&ue!=="menu"?Math.min(1,t.t*5)*Rt(n.ms/700,0,1):0;if(t.k=n?s:Ye(t.k,0,9,i),n?t.z=n.z:t.z+=e,t.m.uniforms.t.value=un.value,t.m.uniforms.k.value=t.k*(1+.35*Math.exp(-t.t*5)),t.o.position.set(t.x,Ei(t.x),t.z),t.k<.02&&!n){t.o.visible=!1;return}$t.intensity<34*t.k&&($t.position.set(t.x,1.1,t.z),$t.intensity=(30+8*Math.sin(un.value*23))*t.k),Math.random()<i*9&&Ft(t.x+M(-.4,.4),M(1.3,1.9),t.z+M(-.6,.6),M(.9,1.6),M(.8,1.3),.38,"#241f1c",M(-.2,.3)),Math.random()<i*12&&hi.push({x:t.x+M(-.5,.5),y:M(.2,1),z:t.z+M(-.9,.9),vx:M(-.5,.5),vy:M(1.5,3.6),l:M(.4,.9)})}function GA(i,e){if(zA(i),hy(i,e),VA(i,e),Qt.o.visible){Qt.t+=i/.24;let t=Qt.z&&(vt.get(Qt.z.id)?.o.position||Qt.z.hp!==void 0&&!Qt.z.type&&je?.o.position)||Dn.set(Qt.from.x,0,-9),n=Math.min(1,Qt.t),s=Qt.o.position;s.set(Ze(Qt.from.x,t.x,n),Ze(1.55,1.1,n)+Math.sin(Math.PI*n)*.35,Ze(Qt.from.z,t.z,n)),$t.position.copy(s),$t.intensity=Math.max($t.intensity,90),Ft(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),Qt.t>1.6&&(Qt.o.visible=!1)}for(let t=Wa.length-1;t>=0;t--){let n=Wa[t];if(n.l-=i,n.z+=e,n.l<=0||n.z>8){Wa.splice(t,1);continue}Math.random()<i*26&&Ft(n.x+M(-1.1,1.1),M(.1,.5),n.z+M(-.8,.8),M(.7,1.5)*Rt(n.l,.3,1),M(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(x&&x.berserk>0&&ue==="play"){let t=ae.b.handR.getWorldPosition(pr);for(let n=0;n<2;n++)hi.push({x:t.x+M(-.2,.2),y:t.y+M(0,.7),z:t.z+M(-.2,.2),vx:M(-.6,.6),vy:M(.5,2.4),l:M(.25,.6)});Math.random()<i*22&&Ft(It+M(-.5,.5),M(.1,1.7),Uo+.25,M(.7,1.4),M(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var hi=[],Xa=new bi(new co(1,0),new jt({color:"#ffb347"}),150);Xa.frustumCulled=!1;Xa.count=0;Fe.add(Xa);function HA(i){for(;hi.length>150;)hi.shift();for(let e=hi.length-1;e>=0;e--){let t=hi[e];t.l-=i,t.vy-=5*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=(t.vz||0)*i+(t.z<3?1.5*i:0),(t.l<=0||t.y<0)&&hi.splice(e,1)}hi.forEach((e,t)=>{let n=.03*Rt(e.l*2,0,1);Bs.compose(Dn.set(e.x,e.y,e.z),Io.identity(),pr.set(n,n*(1+Math.abs(e.vy)*.45),n)),Xa.setMatrixAt(t,Bs)}),Xa.count=hi.length,Xa.instanceMatrix.needsUpdate=!0}var Po=[];function Qn(i,e,t,n,s,r,o,a){let l=Po.find(c=>c.life<=0&&c.n===i);if(!l){if(Po.length>(Wn?60:90))return;let c=Un(i);Fe.add(c),l={o:c,n:i},Po.push(l)}l.o.visible=!0,l.o.position.set(e,t,n),l.o.rotation.set(M(6),M(6),M(6)),Object.assign(l,{v:new D(s,r,o),w:new D(M(-11,11),M(-8,8),M(-11,11)),life:5,rest:!1,hits:0,dry:a})}var Rc=[];function G_(){let i=Rc.find(e=>e.life<=0);if(!i){if(Rc.length>14)return;i={o:Un("casing")},Fe.add(i.o),Rc.push(i)}i.o.visible=!0,i.o.position.set(It+.22,1.3,-.35),i.v=new D(M(1.2,2.2),M(1.6,2.6),M(.1,.8)),i.life=1.6}var Ri=new gn(Ns(Ai,"#ffd68a",0));Fe.add(Ri);var Wr=new pt(new _a(.012,.012,1,5).rotateX(Math.PI/2),new jt({color:"#ffe9a8",transparent:!0,opacity:0,blending:ss,depthWrite:!1}));Fe.add(Wr);var Vr=Wr.clone();Vr.material=Wr.material.clone();Fe.add(Vr);var fy=Array.from({length:40},()=>{let i=new gn(new Gi({map:K_,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return i.life=0,Fe.add(i),i});function Ft(i,e,t,n,s,r,o="#9aa6b4",a=0,l=0,c){let u=fy.reduce((f,h)=>f.life<h.life?f:h);u.position.set(i,e,t),Object.assign(u,{s:n,life:s,max:s,k:r,vx:a,vz:l}),u.material.color.set(o),u.material.rotation=M(6),u.material.blending=c?ss:Ir}var t0="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",an=null,Ha=(()=>{let i=new Ln({transparent:!0,depthWrite:!1,side:Ut,blending:Ju,blendSrc:ju,blendDst:Bl,uniforms:{t:{value:0},k:{value:0}},vertexShader:"attribute float seed; uniform float t; varying vec2 v; varying float sd; void main(){ v = uv; sd = seed; vec4 p = instanceMatrix*vec4(position,1.); p.x += sin(t*3.1+seed*9.)*.09*uv.y; gl_Position = projectionMatrix*modelViewMatrix*p; }",fragmentShader:`uniform float t,k; varying vec2 v; varying float sd; ${t0} void main(){ vec2 p = vec2(v.x*2.-1., v.y); float n = fb(vec3(p.x*1.9+sd*7., p.y*2.3-t*2.6, t*.7+sd*3.)); float w = (1.-p.y)*.86*k; float a = smoothstep(0.,.34, w-abs(p.x)*(.55+.9*p.y)-(1.-n)*.62+.26)*smoothstep(0.,.10+.22*n,p.y+.02-abs(p.x)*.05); float h = a*(1.15-p.y)+(n-.5)*.5; vec3 c = mix(vec3(.75,.10,.01), vec3(1.6,.50,.05), smoothstep(.2,.55,h)); c = mix(c, vec3(1.7,1.12,.36), smoothstep(.70,1.15,h)); a *= .92; if (a < .01) discard; gl_FragColor = vec4(c*a*.72, a*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new zn(1,1).translate(0,.5,0),t=9,n=new bi(e,i,t),s=new Float32Array(t);for(let r=0;r<t;r++){s[r]=r*.618%1;let o=Math.floor(r/3),a=r%3;Bs.compose(Dn.set((a-1)*.34+(o-1)*.07,-.02,(o-1)*.92+a%2*.22),Io.setFromAxisAngle(Pc,(a-1)*.22),pr.set(.95+s[r]*.35,1.15+s[r]*.75,1)),n.setMatrixAt(r,Bs)}return e.setAttribute("seed",new Mi(s,1)),n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,Fe.add(n),{o:n,m:i,q:null,t:0,x:0,k:0}})(),Ki=[],Sf=(i,e,t=1)=>{t*=1+Rt((-e-5)/20,0,.7),$t.position.set(i,1.8,e),$t.intensity=170*t;let n=n0.find(s=>s.t>=1)||n0[0];n.t=0,n.k=t,n.o.position.set(i,.9*t,e),n.o.rotation.set(M(6),M(6),M(6)),n.o.visible=!0,n.m.uniforms.s.value=M(50),ti.position.set(i,1.2*t,e),ti.life=1,ti.k=t,Lf.push({x:i,z:e,k:t,t:0});for(let s=0;s<(Wn?16:30)*t;s++){let r=M(6.3),o=M(2,9)*t;hi.push({x:i,y:M(.3,1.4),z:e,vx:Math.cos(r)*o,vy:M(3,10),vz:Math.sin(r)*o,l:M(.5,1.5)})}for(let s=0;s<(Wn?10:22)*t;s++){let r=M(6.3),o=M(1.5,7);Br.push({x:i+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*o,vy:M(4,11)*t**.5,vz:Math.sin(r)*o+1.5,s:M(.03,.11),r:M(6),w:M(-12,12),l:2.2})}Pi.push({x:i,z:e,s:3.4*t,r:M(6.3),g:0,kind:1,c:1,soot:!0},{x:i+M(-.4,.4),z:e+M(-.4,.4),s:2.2*t,r:M(6.3),g:0,kind:5,c:1,soot:!0}),ke=Math.max(ke,8.5*t),di=Math.max(di,5.5*t),ks=Math.max(ks,.75*t)},n0=Array.from({length:4},()=>{let i=new Ln({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${t0} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${t0} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new pt(new co(1,Wn?4:6),i);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,Fe.add(e),{o:e,m:i,t:1,k:1}}),Lf=[],ti=new gn(new Gi({map:Ai,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:ss,fog:!1}));ti.life=0;ti.renderOrder=7;Fe.add(ti);var Br=[],qa=new bi(new Il(1,0),new $n({color:"#34302e",roughness:.95}),70);qa.frustumCulled=!1;qa.count=0;Fe.add(qa);function VA(i,e){for(let t of n0)if(t.t<1){t.t+=i/.62;let n=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=i*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*n)),t.t>=1&&(t.o.visible=!1)}ti.life=Math.max(0,ti.life-i/.09),ti.material.opacity=ti.life,ti.scale.setScalar(ti.k*(3.5+5*(1-ti.life))||1),ti.visible=ti.life>0;for(let t=Lf.length-1;t>=0;t--){let n=Lf[t],s=n.t;if(n.t+=i,n.z+=e,n.t>.85){Lf.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(n.t*22)){let r=n.t/.85;Ft(n.x+M(-.5,.5)*n.k,.8+3.1*r*n.k,n.z+M(-.4,.4),M(1.9,3.1)*n.k*(1-.35*r),M(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",M(-.5,.5),M(0,.7))}}for(;Br.length>70;)Br.shift();for(let t=Br.length-1;t>=0;t--){let n=Br[t];n.l-=i,n.vy-=17*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i+e,n.y<n.s*.6&&(n.y=n.s*.6,n.vy*=-.32,n.vx*=.55,n.vz*=.55,n.w*=.4),n.r+=n.w*i,(n.l<=0||n.z>9)&&Br.splice(t,1)}Br.forEach((t,n)=>{Bs.compose(Dn.set(t.x,t.y,t.z),Io.setFromAxisAngle(pr.set(.6,.3,.74),t.r),pr.set(t.s*1.3,t.s,t.s*.9)),qa.setMatrixAt(n,Bs)}),qa.count=Br.length,qa.instanceMatrix.needsUpdate=!0}function WA(i){for(let e=Ii.length-1;e>=0;e--){let t=Ii[e];if(t.vy-=13*(t.g??1)*i,t.g<1){let n=Math.exp(-3.5*i);t.vx*=n,t.vy*=n,t.vz*=n}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.l-=i,ue!=="load"&&(t.x-Et.position.x)**2+(t.y-Et.position.y)**2+(t.z-Et.position.z)**2<22&&(t.l=0),t.y<Ei(t.x)&&(t.l=0,Math.random()<.13&&Tn(t.x,t.z,.22+t.s*7)),t.l<=0&&Ii.splice(e,1)}Ii.forEach((e,t)=>{Dn.set(e.vx,e.vy,e.vz);let n=Dn.length();Io.setFromUnitVectors(Pc,Dn.normalize());let s=e.s>.045;Bs.compose(Dn.set(e.x,e.y,e.z),Io,pr.set(e.s*(s?.7+.4*Math.sin(t*2.4):1),e.s*(1+Math.min(n,s?3:9)*.28),e.s*(s?.75+.35*Math.cos(t*1.7):1))),Ac.setMatrixAt(t,Bs)}),Ac.count=Ii.length,Ac.instanceMatrix.needsUpdate=!0,Pi.forEach((e,t)=>{e.g=Math.min(1,e.g+i*7),Io.setFromAxisAngle(Pc,e.r);let n=e.g<0?0:e.s*(.5+.5*e.g);Bs.compose(Dn.set(e.x,Ei(e.x)+.004+t*25e-5,e.z),Io,pr.set(n,1,n)),si.setMatrixAt(t,Bs),jm.array[t]=e.kind,si.setColorAt(t,e.soot?O_.setRGB(.1,.62,.55):O_.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),si.count=Pi.length,si.instanceMatrix.needsUpdate=jm.needsUpdate=si.instanceColor.needsUpdate=!0;for(let e of Po){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=i,e.rest)continue;e.v.y-=12*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=e.w.x*i,e.o.rotation.y+=e.w.y*i,e.o.rotation.z+=e.w.z*i;let t=Ei(e.o.position.x)+.08;!e.dry&&Math.random()<i*20&&pi(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||Tn(e.o.position.x,e.o.position.z,.7),te(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of Rc){if(e.life<=0){e.o.visible=!1;continue}e.life-=i,e.v.y-=11*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=18*i,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}ue==="menu"?($t.position.set(kr.x-.9,2.3,kr.z+1.1),$t.intensity=22):$t.intensity=Ye($t.intensity,0,$t.intensity>120?9:15,i),Ri.material.opacity=Ye(Ri.material.opacity,0,20,i),Wr.material.opacity=Ye(Wr.material.opacity,0,22,i),Vr.material.opacity=Ye(Vr.material.opacity,0,13,i);for(let e of fy){e.life>0&&(e.life-=i);let t=Rt(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=i*.6,e.position.x+=(e.vx||0)*i,e.position.z+=(e.vz||0)*i,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of Ki)Math.random()<i*9&&Ft(e.o.position.x+M(-.5,.5),M(1.6,2.6),e.o.position.z+e.dz,M(1.2,2),M(1,1.8),.5,"#26221f",M(-.2,.5))}var un={value:0},dy=(i,e,t,n,s)=>{let r=new Ul,o=new zn(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=new Float32Array(i*4);for(let c=0;c<i;c++)a.set([Math.random(),Math.random(),Math.random(),M(e,t)],c*4);r.setAttribute("s",new Mi(a,4)),r.instanceCount=i;let l=new pt(r,n);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Fe.add(l),l},i0=new Ln({transparent:!0,depthWrite:!1,uniforms:{t:un,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.72,.82,.95,a*o); }"}),XA=dy(Wn?520:900,.9,1.35,i0,8),py=new Ln({transparent:!0,depthWrite:!1,side:Ut,uniforms:{t:un,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c; void main(){ float f = fract(s.y - t*.07*s.w); vec3 p = vec3((s.x-.5)*16.+sin(t*1.3+s.z*30.)*.7+f*2., f*7., -s.z*24.+6.); float a = t*3.*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.17; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 u; varying float c; uniform float o; void main(){ vec2 q = u*2.-1.; if (abs(q.x) > 1.-q.y*q.y) discard; gl_FragColor = vec4(mix(vec3(.62,.32,.10),vec3(.74,.52,.16),c),.9*o); }"}),qA=dy(Wn?50:90,.7,1.4,py,8),my=Array.from({length:7},(i,e)=>{let t=new gn(new Gi({map:K_,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(M(-6,6),1.4,-15-e*5),t.renderOrder=5,Fe.add(t),t}),YA=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new Ar(i);return t.colorSpace=At,t})(),KA=Array.from({length:5},()=>{let i=new gn(new Gi({map:YA,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return i.renderOrder=9,i.visible=!1,Fe.add(i),i}),$A={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},zr=new pt(lr,za(Mf,"#ff4a30",0));zr.scale.set(1.15,1,17);zr.renderOrder=5;Fe.add(zr);var gy=-1,Dc=0,ke=0,Gf=0,ue="load",ri=0,Xr=!0,Pf=1,Nf=9,Uc=50,Ga=new D(0,1,0),kr=new D(0,3,-5),An=new D,vn=new D;function x0(){let i=innerWidth,e=innerHeight,t=i/e;wn.setPixelRatio(Math.min(devicePixelRatio||1,Wn?1.75:2)*Pf),wn.setSize(i,e,!1),Fs.scale.x=Os.scale.x=t>1.2?1.6:1,Et.aspect=t,Uc=t<.8?58:46,Nf=Math.max(3.25/(Math.tan(Uc*Math.PI/360)*t),8.6),Et.updateProjectionMatrix(),c0(),Wf=""}addEventListener("resize",x0);var Df=i=>{let e=Et.aspect>1;return vn.set(Gf+It*.6*i,Nf*((e?.55:.6)-.18*i)+(x?.bus&&e?1.5:0),Nf*(.8-.22*i)),An.set(Gf*.7+It*.6*i,.3+.3*i+(je?.5:0),-(e?4.6:Nf*.17)*(1-i)),Uc};function ZA(i){let e=Et.aspect<.8,t=Uc,n=4.5;if(Gf=Ye(Gf,It*.16,5,i),ue==="intro")t=lw(),kr.copy(vn),Ga.copy(An),Et.fov=t;else if(ue==="menu"){let r=Math.sin(ri*.16)*.42-.18,o=e?5:4.6;vn.set(Math.sin(r)*o+(e?0:-1.1),1.2+.12*Math.sin(ri*.3),.1-Math.cos(r)*o),An.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,n=3}else if(ue==="leave"){Df(0);let r=cn(ri/3.2);vn.x-=1.6*r,vn.y-=1.2*r,vn.z-=1.2*r,An.x-=1.6*r,An.z-=7*r,n=2.4}else if(ue==="title"){t=Df(0);let r=1-cn(ri/1.9);vn.lerp(Dn.set(2.2,.9,-3.6),r*.9),An.lerp(Dn.set(0,1.35,2),r*.9),n=30}else t=Df(ue==="over"?cn(ri/2.2):0);Xr&&ue!=="intro"&&(kr.copy(vn),Ga.copy(An),Et.fov=t,Xr=!1),ue!=="intro"&&(kr.lerp(vn,1-Math.exp(-n*i)),Ga.lerp(An,1-Math.exp(-n*i)),Et.fov=Ye(Et.fov,t,5,i)),ke=Ye(ke,0,8,i);let s=ei.wind*.025*Math.sin(un.value*2.1);Et.position.set(kr.x+M(-1,1)*ke*.05+s,kr.y+M(-1,1)*ke*.05,kr.z),di=Ye(di,0,5,i),ue==="play"&&(Et.fov-=di*.9),Et.lookAt(Ga.x+M(-1,1)*ke*.02+s,Ga.y,Ga.z),Et.rotation.z+=ei.wind*.006*Math.sin(un.value*1.3),Et.updateProjectionMatrix(),ue==="play"&&(Et.fov+=di*.9)}var Us=[],Ot=(i,e="#ffb52e",t=1500)=>{Us.push({t:i,c:e,l:t,m:t}),Us.length>3&&Us.shift()},Vt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},cr=i=>(i-2)*.35,fi=(i,e)=>{let t=re(i);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},Qf={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e",ronin:"#b98cff",prepper:"#c9a56a"},JA={runner:"runner",brute:"brute",courier:"bikebell",guard:"brute",bride:"scream2"},Ka={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER",ronin:"THE RONIN",prepper:"THE PREPPER"},xy={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"Hits back one time in five",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun",ronin:"Cuts back six times in ten",prepper:"Sets a lane on fire now and then"},jA=i=>i.map(e=>`<span><b style="color:${Qf[e]}">${e==="raincoat"?"RAINCOAT GIRL":Ka[e]}</b> ${xy[e]}</span>`).join(""),H_={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},V_=new Set,_y=()=>_y.b||=new In().setFromObject(Lo.bus),Gr=(i,e,t)=>Zt.hit(i,e,t)||Ie.o.visible&&Wm(_y(),Ie.o.position.x,Ie.o.position.z,Ie.o.rotation.y,i,e,t);_m((i,e)=>Gr(ln(i),e+Uo,.4));var Va={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},QA={},ew=i=>QA[i]||=Ps(384,84,(e,t,n)=>{let[s,,r]=Va[i];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let o=Math.min(t-40,e.measureText(s).width),a=(t-o)/2-18;e.fillStyle="rgba(12,9,7,.9)",e.beginPath(),e.roundRect?e.roundRect(a,4,o+36,n-8,12):e.rect(a,4,o+36,n-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+3,t-40)});function tw(i){for(let e of Li)if(e.grab===i){delete e.grab;let t=e.o.position;e.dead=0,e.vx=(t.x<0?-1:1)*M(2.5,4),e.vz=M(1,3),e.vy=0,e.spin=M(-2,2),e.go("die",{once:!0,fade:.08,rate:1.3}),t.z<9&&pi(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var _c={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]],ronin:[[.31,"arc","slice"],[.82,"sheet","slice"]],prepper:[[.35,"spit"],[.65,"arc"],[.96,"jet"]]},nw={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7,ronin:1.55,prepper:1.5},yy=(i,e)=>{delete i.held,i.dead=0;let t=i.o.position;i.vx=(t.x-e.o.position.x)*1.6,i.vz=-M(1.6,2.6),i.vy=0,i.spin=M(-1,1),i.go("die",{once:!0,fade:.08})};function iw(i,e,t,n){let s=i.o.position,r=i.prey,o=i.side,a=_c[i.name].at(-1)[0];for(i.t+=e,s.x=Ye(s.x,t-o*.12,8,e),s.z=Ye(s.z,n,8,e),i.o.rotation.y=Ye(i.o.rotation.y,Math.PI-o*(i.t<a+.3?.72:0),14,e);i.cut<_c[i.name].length&&i.t>=_c[i.name][i.cut][0];){let[,l,c]=_c[i.name][i.cut++],u=r?r.o.position:i.tyre||je?.o.position||s,f=i.low?.45:1.25;te(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:Rt(s.x*.3,-1,1)}),ke=Math.max(ke,2.2),Vt(20),!i.tyre&&l&&g0[l]({x:u.x-o*.1,y:f,z:u.z+.15},o*.8,M(.7,1.5)*(Wn?.65:1),r?.held===i?r:null),r&&r.held===i&&(i.cut===_c[i.name].length?(yy(r,i),i.name==="ronin"&&!i.low&&(r.b.head.scale.setScalar(.001),Qn("g_head",u.x,1.7,u.z,-o*2.2,4.6,-1.4),r.spray=1.2,r.jet=3.4),l==="jet"&&(r.spray=1.1,r.jet=3.6),te("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}i.t>=nw[i.name]&&(i.state="ok",i.o.rotation.y=Math.PI,i.prey=null)}var W_=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],X_="",sw=()=>{let i;do i=W_[Math.random()*W_.length|0];while(i===X_);return X_=i},$a={spawn(i){if(Ef(i.type),i.type==="tyre"){let n=Un("tyre"),s=x.boss;n.position.set(ln(i.kol),.6,hs(i.d)),Fe.add(n),yn.set(i.id,{o:n,z:i,x0:je?je.o.position.x:0,t:0}),te("bounce",{pan:cr(i.kol)});return}let e=Ya(CA[i.type]||i.type);e.z=i,e.off=M(-.1,.1),NA(e,i),e.x=ln(i.kol)+e.off,e.d0=i.d,e.o.position.set(e.x+(i.side||0)*4.4,0,hs(i.d)),e.wz=e.o.position.z,e.go(e.clip,{from:M(.8)}),vt.set(i.id,e);let t=JA[i.type]||"moan"+(Math.random()*4|0);(i.type==="courier"||i.type==="runner"||Math.random()<.5)&&te(t,{vol:i.type==="walker"?.2:i.type==="courier"?.7:.36,pan:cr(i.kol),delay:M(.3)}),H_[i.type]&&!V_.has(i.type)&&x.intro===0&&(V_.add(i.type),Ot(H_[i.type],"#ff8a6a",2600))},push(i){let e=vt.get(i.id);e&&(e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(i){let e=vt.get(i.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;yc(t.x,1.3,t.z+.2,0,"rifle","crawler"),te("hit1",{vol:.4})}},clang(i){let e=vt.get(i.id);te("clang",{vol:.5,rate:M(1.1,1.4)}),e&&Ft(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(i){let e=vt.get(i.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;Qn("shield",t.x,1.2,t.z+.5,M(-3,3),M(3,5),M(-3,1),!0),te("clang",{vol:.9}),ke=Math.max(ke,2.6),Ot("SHIELD BROKEN")},swap(i){vt.get(i.id)&&te("whistle",{vol:.45,pan:cr(i.kol)})},mad(i){te("scream",{vol:.6,pan:cr(i.kol)}),Ot("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(i,e){ae.melee=!0,ae.gun="bat",ae.go("swing",{once:!0,fade:.03,from:.055}),ae.busy=.37;let t=vt.get(i.id)?.o.position||yn.get(i.id)?.o.position||je?.o.position||ae.o.position,n=i.type!=="tyre"&&!i.shield;if(te("swing",{vol:.4}),n){let s={pan:cr(i.kol),rate:i.type==="brute"||!i.type?.78:void 0};te(sw(),{...s,rate:(s.rate||1)*M(.9,1.12),vol:e?1.25:1.05}),te("hit"+(Math.random()*3|0),{...s,vol:.5})}else te("bounce",{vol:.8,pan:cr(i.kol)});(i.type==="brute"||!i.type)&&te("thud",{vol:.7}),ke=Math.max(ke,e?3.6:1.8),n&&pi(t.x,i.type==="crawler"?.45:1.5,t.z+.2,M(5,e?34:20),5,[-.7,.45,-.1],1.1),e?(te("perfect",{vol:.55,rate:1}),Ot("PERFECT","#8ff0dc",900),Vt(25)):Vt(14)},flare(i){ae.melee=!1,ae.gun="flare",ae.go("fire",{once:!0,fade:.03,rate:.9}),ae.busy=.42;let e=ln(x.kol);It=e,Qt.t=0,Qt.z=i,Qt.from.set(e+.28,1.55,-1.1),Qt.o.visible=!0,$t.position.set(e+.2,1.6,-1.3),$t.intensity=120,Ri.position.set(e+.3,1.55,-1.1),Ri.material.opacity=1,Ri.scale.setScalar(2.4),Ft(e+.3,1.55,-1.3,1.2,1,.5),te("flare",{vol:1}),ke=Math.max(ke,3),Vt(30)},can(i,e){zf();let t=Un("p_spray");t.scale.setScalar(1.15),Fe.add(t),hr={o:t,at:e,x:ln(x.kol)+.42,to:[0,-9],late:0}},canboom({kol:i,d:e}){let t=hr?.to[0]??ln(i),n=hr?.to[1]??hs(e);zf(),Sf(t,n,.85);for(let s=0;s<7;s++){let r=s*.9;Ft(t+Math.cos(r)*.7,M(.4,1.6),n+Math.sin(r)*.7,M(1.7,3),M(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}Qn("g_arm",t,1,n,M(-3,3),M(4,6),M(-2,2)),te("boom",{vol:1.05,rate:1.18}),te("clang",{vol:.6,rate:.7,delay:.03}),Vt([35,20,45]),Ot("KABLAM","#ff6a5a",900),ke=Math.max(ke,5.5),di=Math.max(di,3),Tn(t,n,1.8)},flareboom({kol:i,d:e}){let t=ln(i),n=hs(e);Qt.o.visible=!1,Sf(t,n,1.45),$t.color.set("#ff7a4a"),te("bigboom",{vol:1.25}),Vt([50,30,90]),Ot("KABOOM","#ff7a3a",1100),ks=Math.max(ks,1.5),di=Math.max(di,6),Hr=Math.max(Hr,130),ke=Math.max(ke,12),Tn(t,n,2.4);for(let s=0;s<14;s++){let r=M(6.3),o=M(2,7);hi.push({x:t,y:M(.3,1.2),z:n,vx:Math.cos(r)*o,vy:M(2,8),vz:Math.sin(r)*o,l:M(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,o=M(.6,1.5);Ft(t+Math.cos(r)*o,M(.2,.9),n+Math.sin(r)*o,M(1.4,2.4),M(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}Wa.push({x:t,z:n,l:2.6})},calm(){document.body.classList.remove("rage"),Ot("BACK TO WORK","#e0b080",900)},shotgun(i){ae.melee=!1,ae.gun="shotgun",ae.go("fire",{once:!0,fade:.03}),ae.busy=.3,q_(i,1),te("shotgun"),te("pump",{vol:.55,delay:.26}),setTimeout(G_,330),ke=4.6,Vt([20,20,35])},rifle(i){ae.melee=!1,ae.gun="rifle",ae.go("fire",{once:!0,fade:.02,rate:2.2}),ae.busy=.14,q_(i,.55),te("rifle",{vol:.62}),G_(),ke=Math.max(ke,1.3),Vt(8)},kill(i,e,t){if(i.type!=="tyre"&&Ef(i.type,1),i.type==="tyre"){let c=yn.get(i.id);if(c&&je&&(e==="bat"||e==="perfect")){yn.delete(i.id),yn.set("b"+i.id,c),c.back=0,c.from=c.o.position.clone();return}c&&(yn.delete(i.id),Fe.remove(c.o),Qn("tyre",c.o.position.x,.8,c.o.position.z,M(-5,5),M(4,7),M(-9,-4),!0));return}let n=vt.get(i.id);if(!n)return;vt.delete(i.id);let s=n.o.position,r=i.type==="crawler",o=r?.4:i.type==="brute"?1.5:1.25,a=e==="bat"||e==="perfect"?-1:0;if(e==="knife")return;if((t||Math.random()<.6)&&Tn(s.x,s.z-.3,t?2.2:M(.7,1.8)),(e==="shotgun"||e==="rifle")&&te("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:cr(i.kol)}),t&&(Of++,gf()&&zm(),FA(s.x,o,s.z),Of%2&&e0(1),te("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:cr(i.kol)}),ke=Math.max(ke,3.4)),n.ex.bike?.visible&&(n.ex.bike.visible=!1,Qn("bike",s.x,.7,s.z,M(-3,3),M(3,6),M(-5,-1),!0)),n.ex.shield?.visible&&(n.ex.shield.visible=!1,Qn("shield",s.x,1.2,s.z,M(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||i.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let c=e==="bus"?2.1:e==="blast"||i.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((u,f)=>{r&&u==="g_leg"||Qn(u,s.x+M(-.2,.2),o+[.45,.15,.1,-.6,-.6,0][f]*(r?.2:1),s.z,(M(-2.6,2.6)+a*2)*c,M(2,5.2)*c,M(-5.5,-1)*c)}),t&&pi(s.x,o,s.z,60,6,[a*.6,.6,-.7],1.35),yc(s.x,o,s.z,a,e,i.type),gi(n);return}n.go("die",{once:!0,fade:.05,rate:e==="rifle"?1.2:1.05}),n.dead=0;let l=e==="bus"?4:1;if(n.vx=(a||(e==="bus"?M(-1,1):0))*M(1.2,2.2)*(i.type==="brute"?.4:1)*l,n.vz=-M(1.4,2.4)*l,n.vy=e==="bus"?M(3,6):0,n.spin=(a||M(-1,1))*M(.6,1.5)*l,Li.push(n),e==="perfect"||e==="bat"&&Math.random()<.3)n.b.head.scale.setScalar(.001),Qn("g_head",s.x,r?.5:o+.4,s.z,a*M(3,5),M(3,5),M(-3.5,-1)),n.spray=M(.5,1);else if(Math.random()<.28){let c=Math.random()<.5?"L":"R";OA(n,"uarm"+c),Qn("g_arm",s.x,o+.2,s.z,a*M(1,4)+M(-1,1),M(2,5),M(-4,-1))}yc(s.x,o+.2,s.z,a,e,i.type,n),Tn(s.x+n.vx*.34,s.z+n.vz*.3,M(.8,1.7),.34,Math.random()<.5?ly:jf,wc(n.vx,n.vz))},boom(i){Sf(ln(i.kol),hs(i.d),1.1),te("boom",{vol:1.15,rate:M(.92,1.06)}),Hr=Math.max(Hr,90),Wa.push({x:ln(i.kol),z:hs(i.d),l:1.8}),Vt([40,30,60]),Ot("BOOM","#ff8a4a",900)},gorefeast(){Of=0,un.value-kf>.9&&!gf()&&(_f(),di=Math.max(di,5)),te("thunder",{vol:.35,rate:1.5}),te("gore0",{vol:1.1,rate:.8}),e0(4),Vt([30,20,60])},combo(i){if(Ot(i+" IN A ROW","#8ff0dc"),i>=100)return uy(i);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[i];e&&qm(i>=50?2:i>=20?1:0,e,i+" in a row")},multi(i){qm(i===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[i],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[i])},perfects(i){qm(i>=8?2:i>=5?1:0,"PERFECT x"+i,"Dead on time")},lost(i,e){let t=it[e],n=vt.get(i.id);vt.delete(i.id);let s=yn.get(i.id);if(s&&(yn.delete(i.id),s.z={d:9},s.gone=1,yn.set("x"+i.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),n){if(n.grab=t,n.dead=0,Li.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.ex.shield?.visible){n.ex.shield.visible=!1;let r=n.o.position;Qn("shield",r.x,1.1,r.z,(r.x<0?-1:1)*2.6,3.4,-1.5,!0)}n.go(n.c.grab?"grab":"walk",{fade:.1})}te(e==="oldman"?"scream2":"scream",{vol:.95}),te("hit2",{vol:.7,delay:.25}),ke=6,fi("hurt"),Vt([80,40,120,40,80]),fi("scream",Da()?`<b>${Ka[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${x.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),x.over&&vw()},slip(i){let e=vt.get(i.id);e&&(vt.delete(i.id),e.grab=null,e.dead=0,Li.push(e))},stab(i,e,t){let n=it[e],s=vt.get(i.id),r=yn.get(i.id),o=n.slot>.5?-1:1;if(vt.delete(i.id),Object.assign(n,{state:"stab",t:0,cut:0,side:o,prey:s||null,low:i.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&n.wear("knife",e==="ronin"?Tc("katana",1.12,.06):Tc(e==="butcher"?"cleaver":"knife")),n.go(n.low?"stablow":"stab",{once:!0,fade:.08}),r&&(yn.delete(i.id),n.tyre={x:r.o.position.x,z:r.o.position.z},Fe.remove(r.o),Qn("tyre",r.o.position.x,.5,r.o.position.z,M(-1,1),1.5,-1,!0),te("hiss",{vol:.7,delay:.3})),s){if(s.held=n,s.dead=0,Li.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let a=s.o.position;Qn("shield",a.x,1.2,a.z,o*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?te("swing",{vol:.8,delay:.2}):e==="ronin"?te("katana",{vol:.95,rate:1}):te("shing",{vol:.85}),Ot(e==="ronin"?"CUT DOWN":t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),fi("scream",`<b style="color:#9ff0c0">${Ka[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":e==="ronin"?"cut it down":"stabbed it"} and survived</i>`),ke=Math.max(ke,2.5),Vt([15,30,30])},cop(i){let e=it.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=i.id!==void 0?vt.get(i.id)||null:je,e.go("shoot",{once:!0,fade:.1}))},copshot(i){let e=it.cop,t=vt.get(i.id);if(!e?.ex.pistol||!t)return;let n=e.ex.pistol.getWorldPosition(new D),s=t.o.position,r=i.type==="crawler"?.4:1.35;te("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:Rt(n.x*.3,-1,1)}),Vr.position.set((n.x+s.x)/2,(n.y+r)/2,(n.z+s.z)/2),Vr.lookAt(s.x,r,s.z),Vr.scale.set(1,1,Math.hypot(s.x-n.x,r-n.y,s.z-n.z)),Vr.material.opacity=.95,Ri.position.copy(n),Ri.position.z-=.3,Ri.material.opacity=1,Ri.scale.setScalar(.9),Ft(n.x,n.y,n.z-.35,.4,.5,.4),ke=Math.max(ke,.8)},molotov(i){let e=it.prepper;!e||e.state!=="ok"||(e.shootT=1.2,e.mark=i.t?vt.get(i.t.id)||null:je,e.ex.bottle.visible=!0,e.go("throw",{once:!0,fade:.1}),an={m:i,t:0,out:!1},te("lighter",{vol:.8,delay:.12}))},molhit(i){an&&(an.o.visible=!1),an=null;let e=ln(i.kol);Ha.q=i,Ha.t=0,Ha.x=e,Ha.o.visible=!0,$t.position.set(e,1.4,i.z),$t.intensity=120,Wa.push({x:e-1.1,z:i.z,l:.9},{x:e+1.1,z:i.z,l:.9}),te("molotov",{vol:1.05,pan:cr(i.kol)}),ke=Math.max(ke,3.5),Vt([30,20,30]),Ot("MOLOTOV","#ffb04a",1100);for(let t=0;t<14;t++){let n=M(6.3),s=M(1,4);hi.push({x:e,y:.4,z:i.z,vx:Math.cos(n)*s,vy:M(2,6),vz:Math.sin(n)*s,l:M(.4,1.1)})}Pi.push({x:e,z:i.z,s:2.3,r:M(6.3),g:0,kind:1,c:1,soot:!0})},fireout(){Ha.q=null},back(i){let e=it[i];tw(e),e.reset(),p0(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(i){let e=new kt,t=Un(i.type==="flare"?"p_hagle":"p_"+i.type),n={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a"}[i.type];e.add(t);let s=new pt(lr,za(Ai,n,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new gn(Ns(Ai,n,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare"].includes(i.type)){let a=i.type==="flare",l=Un(a?"flaregun":i.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(a?1.75:1.02),l.rotation.set(a?1.2:.35,0,Math.PI/2),l.position.set(a?.3:.4,a?.5:.47,.1),t.add(l)}let o=new gn(new Gi({map:ew(i.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));o.renderOrder=8,o.position.y=1.25,e.add(o),e.scale.setScalar(1.12),t.rotation.y=M(-.5,.5),e.position.set(ln(i.kol),Ei(ln(i.kol)),hs(i.d)),Fe.add(e),Yi.set(i.id,{o:e,d:i,tag:o})},pickup(i){let e=Yi.get(i.id);e&&(Fe.remove(e.o),Yi.delete(i.id));let t=i.type,n=[Va[t][0],Va[t][2]],s={hagle:`+${ci().hagle} shells`,rifle:`${ci().rifle} rounds`,flare:`${ci().flare} shots. Takes everyone around it`}[t];if(Ot(...n),Vt([10,15,10]),fi("got",`${["hagle","rifle","flare","kniv"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${Va[t][2]}">${Va[t][0]}</b><i>${s||Va[t][1]}</i>`),t==="liv")te("heal",{rate:1});else if(t==="kaffe")te("slurp");else if(t==="spray"){te("spray");for(let r=0;r<9;r++)Ft(It+M(-2.4,2.4),M(.4,1.4),M(-3,-.4),M(1.4,2.4),M(.7,1.2),.8,"#eef6fc",M(-1,1),M(-7,-3))}else t==="kniv"?te("shing",{vol:.7}):te("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&te("pump",{vol:.7,delay:.1}),t==="stopp"&&te("pling",{delay:.1})},dropgone(i){let e=Yi.get(i.id);e&&(e.gone=1)},toss(i){let e=Yi.get(i.id);e&&(e.fly=0,e.from=it.raincoat.o.position.clone()),Ot("SHOTGUN INCOMING","#ffb45a",2e3),te("swing",{vol:.5}),te("thud",{vol:.35,delay:.6,rate:1.5})},move(){te("step"+(Math.random()*2|0),{vol:.6})},lightning(){ei.rain&&(Cc=1,te("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){Ot("BACK TO WORK","#e0b080",900)},charged(){Ot("BACKUP READY","#ff8a6a",2200),No("ram",0)||fi("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),te("pling",{rate:1.25})},bus(){fr("ram",1),te("backup",{vol:1.15,rate:1}),Bt.blind("EXPRESS"),Vt([30,60,200])},bump(){te("thud",{vol:.3,rate:1.3}),ke=Math.max(ke,1.2),Vt(12)},hold(){Ot("HOLD THE DOORS","#8ff0dc",3e3),te("pling"),te("hiss",{delay:.3})},board(i){let e=it[i];e.state="board",e.t=0,Ot("ONE ABOARD","#8ff0dc",1200)},cleared(){_w()},boss(i,e){if(e==="enter")Ef("boss"),je=Ya("boss"),je.o.scale.setScalar(1.12),je.x=0,je.o.position.set(0,0,-30),je.go("walk"),Ot("THE DISPATCHER","#ff6a5a",3600),fi("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),te("roar",{vol:.7}),re("bossbar").hidden=!1;else if(je){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?je.go(t[0],{once:!0,rate:e==="throw"&&i.hp<i.max/2?1.25:e==="windup"?1.6:1}):je.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&te(e==="roar"?"roar":"roar2")}},aim(i,e){gy=i,Dc=e?1.5:1.1,e?Ot("HIT HIM!","#ff6a5a",1300):x.told||(x.told=!0,Ot("HIT THE TYRES","#ffb52e",3e3),fi("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(i,e){if(!je)return;let t=je.o.position;e==="rifle"?pi(t.x,1.9,t.z+.6,M(6,16),5,[0,.4,-.6],1.3):yc(t.x,1.9,t.z+.6,M(-.8,.8),e,"brute"),e!=="rifle"?(je.go("hit",{once:!0,fade:.04,rate:.8}),te("roar2",{vol:.8}),ke=Math.max(ke,4)):te("hit1",{vol:.35})},bossdead(){Ef("boss",1),je&&(je.go("die",{once:!0,rate:.7}),je.dead=1,Sf(je.o.position.x,je.o.position.z,1.3)),te("roar",{rate:.7}),te("boom",{delay:.5}),re("bossbar").hidden=!0,Ds=.001,Ot("SUNRISE","#ffe08a",4e3),Nn("dawn"),Dc=0},leg(i,e){re("fade").classList.add("on"),te("hiss"),Eo={n:i,f:e,t:.42}},go(){}},Cc=0,Eo=null;function q_(i,e){$t.color.set("#ffcf86");let t=(vt.get(i.id)||yn.get(i.id)||je)?.o.position||ae.o.position,n=ln(x.kol);It=n,$t.position.set(n+.1,1.6,-1.2),$t.intensity=95*e,Ri.position.set(n+.3,1.5,-1),Ri.material.opacity=1,Ri.scale.setScalar(e>.8?2.1:1.2),e>.8&&Ft(n,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);Wr.position.set(n,1.38,-1.1-s/2),Wr.scale.set(1,1,s),Wr.material.opacity=e>.8?.5:.95}xm((i,...e)=>$a[i]&&$a[i](...e));var Ro=.8,wi=0,Tf=0,rw=(i,e)=>{let t=n=>Gr(n,e+.3,.36)||Gr(n,e-.5,.36)||Gr(n,e-1.3,.36)||Gr(n,e-2.4,.36)||Gr(n,e-3.5,.36);if(!t(i))return i;for(let n=1;n<14;n++)for(let s of i>0?[-1,1]:[1,-1]){let r=i+s*n*.3;if(Math.abs(r)<2.8&&!t(r))return r}return i};function ow(i,e,t){let n=ur?ur.x:e&&!["menu","intro"].includes(ue)?ln(e.kol):0,s=It;ue!=="intro"&&(It=ur?It+Rt(n-It,-3.4*i,3.4*i):Ye(It,n,26,i),bf=Ye(bf,(It-s)/Math.max(i,.001),14,i),ae.o.position.x=It,ae.o.position.y=Ye(ae.o.position.y,Ei(It)-.008,22,i),ae.o.rotation.set(0,Math.PI-Rt(bf*(ur?.4:.05),-1.3,1.3),Rt(bf*.022,-.22,.22)*-1),ur&&Math.abs(It-n)<.05&&(ae.o.visible=!1));let r=e&&ue==="play"?e.shot?"flare":lc()||"bat":ae.gun||"bat",o=Ro<.12&&ue!=="menu"&&!ur;r!=="bat"&&!(ae.melee&&ae.busy>0)&&(ae.gun=r),ae.busy>0?ae.busy-=i:ue!=="intro"&&(ae.gun=r,ue!=="over"&&ae.go(r==="bat"?o?"idle":"walk":"gunwalk",{fade:.16,rate:ur?2:ue==="menu"?.8:r!=="bat"&&o?.25:1.1})),d0.visible=ae.gun==="bat",Mc.visible=ae.gun==="shotgun",bc.visible=ae.gun==="rifle",Sc.visible=ae.gun==="flare",ae.mx.update(i);{let f=ae.gun!=="bat",h=ae.busy>0;Tf=Ye(Tf,f?h?-.42:-.68:0,h?26:9,i),Math.abs(Tf)>.01&&ae.b.chest.rotateY(Tf)}let a=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(ue!=="intro")for(let f of lt){let h=it[f];if(h.state==="gone")continue;let d=h.o.position;if(h.state==="ok"){let p=ue==="menu",y=p?h.slot*1.35:rw(h.slot+It*.22,d.z),m=p?1.35+(h.z0-2.6)*1.2:h.z0;if(d.x=Ye(d.x,y,Gr(d.x,d.z-.8,.36)?9:2.4,i),d.z=Ye(d.z,m,2.2,i),h.shootT>0){h.shootT-=i;let g=h.mark?.o.position;if(g){let v=Math.atan2(g.x-d.x,g.z-d.z);v<0&&(v+=2*Math.PI),h.o.rotation.y=Ye(h.o.rotation.y,h.shootT>.3?v:Math.PI,12,i)}h.shootT<=0&&(h.o.rotation.y=Math.PI)}else h.go(a&&h.name!=="cop"&&h.name!=="ronin"?"scared":o?"idle":"walk",{fade:.25,rate:d.z>m+.5?2:1})}else if(h.state==="stab")iw(h,i,h.slot+It*.22,h.z0);else if(h.state==="board"){h.t+=i;let p=Ie.o.position.x+1.35,y=Ie.o.position.z+.3,m=p-d.x,g=y-d.z,v=Math.hypot(m,g);h.o.rotation.y=Math.atan2(m,g),h.go("walk",{rate:2.1}),v<.15||h.t>4?(h.state="gone",h.o.visible=!1,te("pling",{vol:.6})):(d.x+=m/v*Math.min(v,2.6*i),d.z+=g/v*Math.min(v,2.6*i))}else h.t+=i;h.ex.knife&&(h.ex.knife.visible=h.state==="stab"),h.ex.hilt&&(h.ex.hilt.visible=h.state!=="stab"),h.ex.bottle&&h.state!=="ok"&&(h.ex.bottle.visible=!1),h.ex.pistol&&(h.ex.pistol.visible=h.state!=="stab"),d.y=Ei(d.x)-.008,d.z>11&&(h.o.visible=!1),h.mx.update(i)}let l=e&&e.slow>0?.5:1;for(let f of vt.values()){let h=f.z,d=hs(h.d),p=f.o.position;f.push>0?(f.push-=i,p.z=Ye(p.z,d,14,i)):p.z=d,f.x=Ye(f.x,ln(h.kol)+f.off,7,i);let y=h.side?1-cn((h.d-f.d0)/.2):0;if(p.x=f.x+(h.side||0)*4.4*y,p.y=Ei(p.x)-.008,y>0&&Zt.name==="bridge"){let m=(Math.abs(p.x)-5.3)/.85;p.y+=m>0?1.42-m*1.5:1.42*Math.exp(-m*m*2.2),f.o.rotation.x=.55*Math.exp(-m*m*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=i;else if(t){let m=Math.max(.15,(d-f.wz)/Math.max(i,.001)-Ro);f.v=Ye(f.v??m,m,6,i),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:Rt(f.v/Jm[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=y>.02?-h.side*1.2*y:Rt((It-p.x)*.1,-.35,.35)*Rt(h.d,0,1),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(un.value*7)),(t||ue==="leave")&&f.mx.update(i)}for(let[f,h]of yn){if(h.back!==void 0){h.back+=i/.42;let p=Math.min(1,h.back),y=je?.o.position;if(!y||p>=1){Qn("tyre",h.o.position.x,1.2,h.o.position.z,M(-4,4),M(3,6),M(-2,3),!0),te("bounce",{vol:.8}),Fe.remove(h.o),yn.delete(f);continue}h.o.position.set(Ze(h.from.x,y.x,p),.8+Math.sin(Math.PI*p)*1.6+p*.6,Ze(h.from.z,y.z,p)),h.o.rotation.x-=22*i;continue}h.t+=i;let d=h.o.position;h.gone?d.z+=9*i:d.z=hs(h.z.d),d.x=Ze(h.x0,ln(h.z.kol??2),cn(h.t/.35)),h.gone&&(d.x=h.lx??(h.lx=d.x)),d.y=.6+Math.abs(Math.sin(h.t*5.2))*.7*Math.exp(-h.t*1.3),h.o.rotation.x+=9*i*l,d.z>12&&(Fe.remove(h.o),yn.delete(f))}for(let f=Li.length-1;f>=0;f--){let h=Li[f];h.dead+=i;let d=h.o.position;if(h.held&&h.held.state!=="stab"&&yy(h,h.held),h.held){let p=h.held;d.x=Ye(d.x,p.slot+It*.22+p.side*.5,11,i),d.z=Ye(d.z,p.z0-.72,11,i),h.o.rotation.y=Ye(h.o.rotation.y,-p.side*.72,12,i),d.y=Ei(d.x)-.008}else if(h.grab!==void 0){let p=h.grab;p?(d.x=Ye(d.x,p.o.position.x+.1,7,i),d.z=Ye(d.z,p.o.position.z-.55,7,i),h.dead>.3&&h.dead<2.4&&Math.random()<i*26&&pi(p.o.position.x,.6,p.o.position.z,3,2.6,[0,.6,0]),Math.random()<i*2.5&&Tn(p.o.position.x+M(-.4,.4),p.o.position.z+M(-.4,.4),1.2,0,Math.random()<.6?jf:ly)):d.z+=2*i,h.o.rotation.y=Ye(h.o.rotation.y,0,5,i),d.y=Ei(d.x)-.008}else{let p=Math.exp(-h.dead*4.2);d.x+=h.vx*p*i,d.z+=h.vz*p*i,h.o.rotation.y+=h.spin*p*i,d.y=Ei(d.x)-.008+(h.vy?Math.max(0,h.vy*h.dead-7*h.dead*h.dead):0),h.spray>0&&(h.spray-=i,Math.sin(h.dead*21)>-.35&&pi(d.x,Rt(1.5-h.dead*2.2,.2,1.5),d.z-h.dead*.8,h.jet?3:2,h.jet||2.6,[0,1,0]))}h.mx.update(i),(d.z>11||h.dead>14)&&(Li.splice(f,1),gi(h))}for(let[f,h]of Yi){if(h.o.position.x=ln(h.d.kol),h.o.position.z=h.gone?h.o.position.z+wi:hs(h.d.d),h.o.position.y=Ei(h.o.position.x),h.fly<1){h.fly=Math.min(1,h.fly+i/.6);let d=h.fly;h.o.position.x=Ze(h.from.x,h.o.position.x,d),h.o.position.z=Ze(h.from.z,h.o.position.z,d),h.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=Rt(1-h.o.position.z*.075,1,2.6);h.tag.scale.set(1.5*d,.328*d,1),h.tag.position.y=1.05+.2*d,h.tag.material.opacity=h.gone?0:1}h.o.position.z>9&&(Fe.remove(h.o),Yi.delete(f))}if(je){let f=e&&e.boss;f&&(je.x=Ye(je.x,ln(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,i),je.o.position.set(je.x,0,Math.min(1.2,hs(f.d)-.5)),je.o.rotation.y=Rt((It-je.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<i*14&&(ke=Math.max(ke,1.8),te("thud",{vol:.4}))),je.mx.update(i)}Dc-=i,zr.material.opacity=Ye(zr.material.opacity,Dc>0?.55+.35*Math.sin(un.value*22):0,14,i),zr.visible=zr.material.opacity>.02,zr.position.set(ln(Math.max(0,gy)),.06,-6.5);let c=e&&e.bus,u=Bt.o;if(c&&t){let f=c.t,h=Rt(f/Xi,0,1),d=f<Xi?Ze(17,1.5,h):rf(f);u.visible=!0;let p=f<Xi?2.35*(h<.62?1:1-cn((h-.62)/.38)):0;u.position.set(0,p,d-3.2),u.rotation.set(0,Math.PI+(f<Xi?0:1.32*cn((f-Xi)/330)),0),Bt.lights(!0,!0),f>Xi&&!Bt.hit&&(Bt.hit=!0,ke=11),f>Xi&&(ke=Math.max(ke,4),Math.random()<.8&&Ft(M(-3,3),.4,d-2,M(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&Ft(M(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else ue!=="intro"&&(u.visible=!1,Bt.hit=!1)}function aw(i){for(let e of Pi)e.z+=i;for(let e=Pi.length-1;e>=0;e--)Pi[e].z>12&&Pi.splice(e,1);for(let e of Li)e.o.position.z+=i;for(let e of lt)it[e].state==="taken"&&(it[e].o.position.z+=i);for(let e of Po)e.life>0&&(e.o.position.z+=i);for(let e of Rc)e.life>0&&(e.o.position.z+=i);if(ue!=="intro")for(let e of Ki)e.o.position.z+=i;je?.dead&&(je.o.position.z+=i),Gs.visible&&!(x&&ue!=="intro"&&!x.done&&Ie.stop)&&(Gs.position.z+=i)}var ja="in",Ue=0,zs=0,ii=null,qr=[],Hf={},dt=(i,e,t)=>{!Hf[i]&&Ue>=e&&(Hf[i]=1,t())},Yt=(i,e)=>{re("cap").innerHTML=i||"",re("cap").className=i?"on"+(e?" big":""):""},en={hit:8.35,out:9.25,up:14.4,end:17.6};function vy(){Ja=!1,ja="in",ue!=="menu"&&Kf(),bo(0),Oo("city"),kc(),ue="intro",Ue=0,zs=11,Hf={},qr.forEach(gi),qr=[],["title2","scream","hurt"].forEach(i=>re(i).classList.remove("on")),re("bossbar").hidden=!0,Gc(),document.body.classList.remove("playing"),document.body.classList.add("film"),cs(),Nn("quiet");for(let i of lt)it[i].o.visible=!1;ae.o.visible=!1,Bt.o.visible=!0,Bt.o.position.set(0,0,0),Bt.o.rotation.set(0,Math.PI,0),Bt.blind("13 CENTRUM"),Xr=!0,ii&&gi(ii),ii=Ya("walker"),ii.mesh.material=Ci.walker[2],ii.o.position.set(.2,0,-92),ii.go("idle"),Ki.length=0,ty(M(30))}function lw(){if(ja==="out")return fw();let i=Et.aspect<.8,e=Ue;if(e<5.4){let n=cn(e/5.4);return vn.set(Ze(3.9,2,n),Ze(3.4,1.15,n),Ze(-15,-9.6,n)),An.set(0,1.9,-2.5),i?52:38}if(e<en.hit)return vn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),An.set(.05,1.45,-16),i?62:48;if(e<en.up){let n=cn((e-en.out)/5);return vn.set(Ze(2.5,1.7,n)*(i?1:1.2),Ze(.5,.95,n),Ze(-6,i?-5.7:-5,n)),An.set(i?-.02:-.5,Ze(1.7,1.42,n),-.6),i?Ze(50,55,n):42}let t=cn((e-en.up-.7)/(en.end-en.up-.7));return Df(0),vn.lerp(Dn.set(.95,1.75,2),1-t),An.lerp(Dn.set(-.1,1.15,-9),1-t),Ze(i?56:44,Uc,t)}var My=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],cw=["butcher","bouncer","cop","hunter","punk","ronin","prepper"];function uw(i){Ue<en.out||Ue>=en.up||lt.forEach((e,t)=>{let n=it[e],s=n.o.position,[,r,o]=My[t],a=t===0&&Et.aspect>=.8?[2.25,0,.2]:r;if(Ue<o+(t===1&&Et.aspect>=.8?.75:0))return;let l=a[0]-s.x,c=a[2]-s.z,u=Math.hypot(l,c),f=2.95;if(u>.06){let h=Math.min(u,1.75*i);s.x+=l/u*h,s.z+=c/u*h,u>.3&&(f=Math.atan2(l,c)),n.go("walk",{fade:.2,rate:1.5})}else n.go(cw.includes(e)?"idle":"scared",{fade:.35});f<0&&(f+=2*Math.PI),n.o.rotation.y=Ye(n.o.rotation.y,f,7,i)})}function hw(i){if(ja==="out")return dw(i);Ue+=i,df(Ue),uw(i);let e=Bt.o;if(dt("c1",.7,()=>Yt("<i>23:47</i>Line 13. Last departure.")),dt("c2",5,()=>Yt()),dt("c3",5.7,()=>Yt("Someone is standing in the road.")),dt("br",7.15,()=>{Yt(),te("brake"),te("horn",{vol:.7})}),Ue>7.15&&Ue<en.hit&&(zs=Ye(zs,6.5,1.6,i)),dt("hit",en.hit,()=>{te("crash"),te("hit0"),re("black").classList.add("cut"),Vt([60,40,200]),zs=0,gi(ii),ii=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),Ki.push({o:e,dz:-3.6}),Jf(),Tn(.4,-3.6,2.6),Tn(-.3,-5,1.8)}),dt("sc",en.out,()=>{re("black").classList.remove("cut"),ae.o.visible=!0,ae.o.position.set(.55,0,-1.7),ae.o.rotation.y=-.05+Math.PI,ae.o.rotation.y=.25+Math.PI,ae.o.rotation.y=Math.PI*0+.18+Math.PI,ae.o.rotation.y=2.85,ae.go("ready",{once:!0,rate:1e-4}),te("hiss",{vol:.8}),lt.forEach((t,n)=>{let s=it[t];s.o.visible=!0,s.o.position.set(...My[n][0]),s.go("idle",{from:n*.3})})}),dt("bl",10.3,()=>{Bt.blind("LAST BUS"),te("pling")}),dt("c4",10.9,()=>Yt("Everybody off.",1)),dt("bat",11.5,()=>{ae.go("ready",{once:!0,rate:.75}),te("swing",{vol:.4,delay:.9,rate:.8})}),dt("c5",12.7,()=>Yt("Stay behind me.",1)),dt("c7",en.up+.7,()=>Yt("Hold the line!",1)),dt("c6",en.up,()=>{Yt(),ae.go("idle",{fade:.4}),ae.o.position.set(.1,0,Uo-.5),ae.o.rotation.y=Math.PI,lt.forEach(t=>it[t].o.position.set(it[t].slot*1.5,0,it[t].z0+.8)),qr=[[-1.6,-13,"walker"],[.7,-15.5,"walker"],[2.2,-19,"runner"],[-.5,-21,"brute"],[-2.6,-23,"walker"],[1.4,-26,"walker"]].map(([t,n,s],r)=>{let o=Ya(s);return o.o.position.set(t,Ei(t),n),Ci[s]&&(o.mesh.material=Ci[s][r%Ci[s].length]),o.go(s==="runner"?"idle":"walk",{from:r*.17}),o}),te("moan1",{vol:.5}),te("moan2",{vol:.4,delay:.7})}),Ue<en.hit)wi=zs*i,e.position.y=.012*Math.sin(Ue*23),e.rotation.x=Ue>7.15?.018:0,ii&&(ii.o.position.z+=wi,Ue>5.4&&Ue<5.5&&(ii.o.position.z=-34),ii.mx.update(i)),ds.position.set(0,1.1,-4.8),ds.target.position.set(0,.7,-20),ds.intensity=150;else{wi=0,ds.intensity=0,ae.c.ready.timeScale<.01&&(ae.c.ready.time=0);let t=cn((Ue-en.up)/2.4);Ue>en.up&&(ae.o.position.x=Ye(ae.o.position.x,0,3,i),ae.o.position.z=Ye(ae.o.position.z,Uo,3,i),lt.forEach(n=>{let s=it[n];s.o.position.x=Ye(s.o.position.x,s.slot,3,i),s.o.position.z=Ye(s.o.position.z,s.z0,3,i),s.o.rotation.y=Ye(s.o.rotation.y,Math.PI,5,i),s.go("walk",{fade:.3})}),ae.o.rotation.y=Ye(ae.o.rotation.y,Math.PI,5,i));for(let n of qr)n.mx.update(i),n.o.position.z+=.5*i;lt.forEach(n=>it[n].mx.update(i));for(let n of lt)it[n].o.position.y=0}Bt.lights(Ue<en.hit||Math.sin(Ue*13)>-.2,Ue>en.hit),Ue>=en.end&&_0()}var Le={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},Vn=[],s0=null;function by(i){if(!$_)return i();ja="out",s0=i,Ja=!1;let e=x?{...x.folk}:{};bo(0),Oo("base"),kc(),ue="intro",Ue=0,zs=12.4,Hf={},qr.forEach(gi),qr=[],Ie.o.visible=!1,Gs.visible=!1,Ki.length=0,Jf(),["title2","scream","hurt","slam","got"].forEach(t=>re(t).classList.remove("on")),re("bossbar").hidden=!0,Gc(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),cs(),ff("out"),Nn("quiet");for(let t of lt)it[t].o.visible=!1,it[t].here=e[t]!=="lost";ae.o.visible=!1,ae.gun="bat",d0.visible=!0,Mc.visible=bc.visible=Sc.visible=!1,Bt.o.visible=!0,Bt.o.position.set(0,0,0),Bt.o.rotation.set(0,Math.PI,0),Bt.blind("SAFE ZONE"),Zt.root.position.z=-62,Zt.leaf[0].position.x=-3.3,Zt.leaf[1].position.x=3.3,Xr=!0,re("black").classList.remove("cut"),Vn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,n,s],r)=>{let o=Ya("soldier");return o.mesh.material=Ci.soldier[0],o.o.position.set(t,0,n),o.o.rotation.y=s,o.o.visible=!1,o.home=[t,n,s],o.wear("rifle",a=>{let l=new kt,c=Un("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),a.b.chest.add(l),l}),o.eyes=o.wear("eyes",a=>{let l=new kt;for(let c of[-1,1]){let u=new gn(Ns(Ai,"#ffd24a",1));u.scale.set(.046,.046,1),u.position.set(c*.0345,.106,.09),l.add(u)}return a.b.head.add(l),l}),o.eyes.visible=!1,o.go("idle",{from:r*.41}),o})}function fw(){let i=Et.aspect<.8,e=Ue,t=Zt.root.position.z;if(e<Le.road){let s=cn(e/Le.road);return vn.set(Ze(4.4,2.7,s),Ze(.9,1.9,s),Ze(-17,-11.5,s)),An.set(-.2,1.7,-2),i?54:40}if(e<Le.gate){let s=cn((e-Le.road)/(Le.gate-Le.road));return vn.set(Ze(i?1.2:3.4,.5,s),Ze(3.6,5.4,s),Ze(12.5,9.5,s)),An.set(0,Ze(3.4,3,s),-16),i?60:44}if(e<Le.yard){let s=cn((e-Le.gate)/(Le.yard-Le.gate));return vn.set(Ze(1.1,.35,s),Ze(2.3,1.75,s),Ze(-13.2,-10.9,s)),An.set(.2,1.3,-2),i?54:40}if(e<Le.shut){let s=cn((e-Le.yard)/(Le.shut-Le.yard));return vn.set(Ze(1.9,1.6,s),Ze(2.1,1.95,s),Ze(-7.4,-6.6,s)),An.set(i?.5:.9,2.3,16),i?58:44}if(e<Le.face){let s=Vn[1].o.position,r=cn((e-Le.shut)/(Le.face-Le.shut));return vn.set(s.x-.55,1.58,s.z-Ze(1.55,.92,r)),An.set(s.x+.02,1.69,s.z),i?40:30}let n=cn((e-Le.face)/(Le.all-Le.face));return vn.set(Ze(-.6,.2,n),Ze(3.3,2.6,n),Ze(-15.5,-12.2,n)),An.set(.3,1,-3),i?62:46}function dw(i){wn.toneMappingExposure=Ye(wn.toneMappingExposure,Ue<Le.gate?1.16:Ue<Le.yard+1.5?1.75:Ue<Le.shut?1.15:1.05,Ue<Le.gate+.1?40:1.6,i),Ue>Le.gate&&Ue<Le.gate+.1&&(wn.toneMappingExposure=1.75),Ue+=i,df(Ue,"out");let e=Bt.o,t=Zt,n=Ue>=Le.gate,s=lt.filter(o=>it[o].here),r=(o,a,l,c)=>{let u=Math.atan2(a-o.position.x,l-o.position.z)-o.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),o.rotation.y+=u*(1-Math.exp(-c*i))};if(wi=0,ds.intensity=0,t.wave(un.value),dt("o1",.8,()=>Yt("<i>06:12</i>One bus made it out of Oslo.")),dt("o2",4.7,()=>Yt()),dt("o3",Le.road+.5,()=>Yt("The army base. They say it is safe.")),dt("o4",Le.gate-.3,()=>Yt()),!n){let o=Ue<5.6?12.4:Math.max(0,12.4-(Ue-5.6)*7.8);zs=Ue>9?Ye(zs,4.2,2.2,i):o,t.root.position.z+=zs*i,e.position.y=zs>1?.012*Math.sin(Ue*23):0,e.rotation.x=Ue>5.6&&Ue<7.3?.012:0;let a=cn((Ue-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a}if(dt("o5",6,()=>te("brake",{vol:.35,rate:.8})),dt("o6",7.2,()=>te("metalgate",{vol:.8})),dt("gu",Le.road,()=>Vn.slice(0,2).forEach((o,a)=>{o.o.visible=!0,o.o.position.set(a?4.6:-4.6,0,-13.6),o.o.rotation.y=a?-.25:.25})),dt("yard",Le.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),te("hiss"),ae.o.visible=!0,ae.o.position.set(.55,0,-2.2),ae.o.rotation.y=Math.PI,ae.go("idle"),s.forEach((o,a)=>{let l=it[o];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][a],0,[-1.4,-1.1,.2][a]),l.o.rotation.y=Math.PI,l.go("idle",{from:a*.7})}),Vn.forEach(o=>{o.o.visible=!0,o.o.position.set(o.home[0],0,o.home[1]),o.o.rotation.y=o.home[2]})}),dt("sa",Le.gate+.9,()=>Vn.slice(0,4).forEach((o,a)=>o.go("salute",{once:!0,rate:.92+.05*a}))),dt("o7",Le.gate+1.3,()=>Yt(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),dt("id",Le.gate+4,()=>Vn.slice(0,4).forEach(o=>o.go("idle",{fade:.3}))),dt("o8",Le.gate+3.4,()=>Yt("You are safe now.",1)),dt("o9",Le.yard,()=>{Yt(),Vn.forEach((o,a)=>{o.o.visible=a>4})}),Ue>Le.yard&&Ue<Le.shut){let o=(1-cn((Ue-Le.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o,ae.o.position.set(.55,0,-4.1);for(let a of[ae.o,...s.map(l=>it[l].o)])Ue>Le.yard+.5&&r(a,0,24,3.2)}if(dt("g2",Le.yard+.25,()=>te("metalgate",{vol:1})),dt("g3",Le.yard+2.75,()=>{te("clang",{vol:.9,rate:.6}),te("thud",{vol:1,rate:.6}),ke=2.5,Vt(60)}),dt("o10",Le.yard+1.4,()=>Yt("Who shut the gate?")),dt("o11",Le.shut-.15,()=>Yt()),dt("turn",Le.shut,()=>{Vn.forEach((o,a)=>{o.o.visible=!0,o.mesh.material=Ci.soldier[1],o.eyes.visible=!0,a%3!==1&&(o.ex.rifle.visible=!1)}),Vn[1].o.rotation.y=-.35}),Ue>Le.shut&&Ue<Le.face){let o=Vn[1],a=cn((Ue-Le.shut-.35)/1.25);o.o.rotation.y=Ze(-.35,-2.75,a)}if(dt("mo",Le.shut+.9,()=>te("moan1",{vol:.8,rate:.75})),dt("all",Le.face,()=>{te("roar",{vol:.5}),ae.o.position.set(.45,0,-3.6),ae.o.rotation.y=Math.PI,ae.go("ready",{once:!0,rate:.9}),s.forEach((o,a)=>{let l=it[o];l.o.position.set([1.55,-.55,.75][a],0,[-2.2,-2,-1.3][a]),l.o.rotation.y=Math.PI+[.4,-.4,0][a],l.go("scared",{from:a*.3})}),Vn.forEach((o,a)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][a];o.o.position.set(l,0,c),o.o.rotation.y=Math.atan2(.4-o.o.position.x,-2.6-o.o.position.z),o.ex.rifle.visible=!1,o.go("walk",{from:a*.23,rate:.9})}),te("moan2",{vol:.6})}),Ue>Le.face)for(let o of Vn){let a=o.o.position,l=Math.hypot(.4-a.x,-2.6-a.z);l>1.7&&(a.x+=(.4-a.x)/l*.62*i,a.z+=(-2.6-a.z)/l*.62*i)}dt("o12",Le.face+.9,()=>Yt("Everybody back on the bus.",1)),dt("ho",Le.all-.5,()=>{te("horn",{vol:.8})}),dt("bl",Le.all,()=>{Yt(),re("black").classList.add("cut"),te("engine",{vol:.7,rate:1.1}),te("slam1",{vol:.8})}),dt("o13",Le.all+.5,()=>Yt("<i>Now running</i>NIGHT BUS",1)),ae.mx.update(i),s.forEach(o=>it[o].mx.update(i)),Vn.forEach(o=>{o.o.visible&&o.mx.update(i)}),Bt.lights(Ue<Le.gate||Ue>Le.face,Ue>Le.gate),Ue>=Le.end&&_0()}function pw(){hc(.4),re("black").classList.remove("cut"),Yt(),Vn.forEach(gi),Vn=[],Bt.o.visible=!1;for(let e of lt)it[e].o.visible=!0;document.body.classList.remove("film"),ja="in";let i=s0;s0=null,ue="leave",i()}function _0(){if(ue!=="intro")return;if(ja==="out")return pw();hc(Ue<en.end?.3:.9),re("black").classList.remove("cut"),Yt(),ii&&(gi(ii),ii=null),qr.forEach(gi),qr=[],document.body.classList.remove("film");try{localStorage.setItem(y0+"intro","1")}catch{}let i=Ue<en.end;Oc(0,null,0,!i),Fc(lt,"On board tonight")}var y0="nis-",No=(i,e)=>{try{let t=localStorage.getItem(y0+i);return t===null?e:JSON.parse(t)}catch{return e}},fr=(i,e)=>{try{localStorage.setItem(y0+i,JSON.stringify(e))}catch{}},Kt={run:No("run",{})||{},done:!!No("done",!1),diff:Rt(No("diff",1)|0,0,2)};No("pace",0)!==3&&(Kt.run={},fr("run",{}),fr("pace",3));var Af=No("lvl",{})||{},Ic=0,mw=null,v0=!1,wf=null,gw=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function Oc(i,e,t,n){cs(),mw=e,Ic=t,bo(i,e?{...e}:null,t,Kt.diff),Ja=!1,Oo(x.theme),kc(),document.body.classList.remove("film"),Ki.length=0,Ie.stop=!1,Ie.come=0,zf(),Us.length=0,re("bossbar").hidden=!0,re("fade").classList.remove("on"),["scream","hurt"].forEach(s=>re(s).classList.remove("on")),Uf="",vc=0,ke=0,Eo=null,Dc=0,Gc(),Nn("game",x.L.song),pf(0),Za=0,ue="play",Bt.o.visible=!1,i!=="night"?(Ie.o.visible=!0,Ie.o.position.set(n?-4:-3.5,0,n?3.5:8.5),Ie.o.rotation.set(0,Math.PI-.2,0),Ie.blind("LAST BUS"),Ie.lights(!1,!0),Ie.wreck=!0,Ki.push({o:Ie.o,dz:-3.6}),n?(Xr=!1,fi("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(ue="play",o0=0,re("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${gw[i]||"Nothing gets past."}</i>`,r0(`${i+1} ${x.L.name}`),fi("title2"),Xr=!0)):(o0=0,re("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',r0("NIGHT BUS"),fi("title2"),Xr=!0),hf(x.L.song)}var r0=i=>fc(re("t2"),Math.max(70,Ao(i)+6),11,e=>ui(e,i,3,2)),o0=9;function xw(){let i=x;if(!i||i.lv==="night")return;let e=-(i.L.len-i.road)-.4;if(i.L.boss){Zt.gate&&(Zt.gate.position.z=Math.min(-26,e-26)),i.phase==="dawn"&&!Ie.stop&&(Ie.stop=!0,Ie.wreck=!1,Ki.length=0,Ie.o.visible=!0,Ie.o.position.set(-2.8,0,34),Ie.o.rotation.set(0,Math.PI,0),Ie.blind("13 HOME"),Ie.come=1,te("horn",{delay:1.2})),Ie.come&&(Ie.o.position.z=Ye(Ie.o.position.z,-.6,1.25,.016),Ie.lights(!0,!1));return}!Ie.stop&&e>-52&&(!Ie.wreck||Ie.o.position.z>11)&&(Ie.stop=!0,Ie.wreck=!1,Ki.length=0,Ie.o.visible=!0,Ie.o.rotation.set(0,Math.PI,0),Ie.come=0,Ie.blind(i.lv+2+" "+Ur[i.lv+1].name),Gs.visible=ry(),Gs.rotation.y=Math.PI/2),Ie.stop&&(Ie.o.position.set(Zt.name==="bridge"?-4.15:-4.3,0,e),Gs.position.set(-6.4,.13,e+5.8),Ie.lights(!0,!0))}function _w(){ue="leave",Ja=!0,document.body.classList.remove("feasting","rage"),yf(),ri=0,ae.busy=0,ae.gun="bat",ur={x:Ie.o.position.x+1.5},document.body.classList.remove("playing");let i=x;i.rec=!1,te("hiss",{delay:1.2}),te("engine",{delay:1.3,rate:1.1}),i.L.boss?Nn("dawn"):Nn("stop")}function yw(i){if(ri+=i,ri>1.5){let e=Ie.o,t=Math.min(17,(ri-1.5)*7.5);e.position.z-=t*i,e.position.x=Ye(e.position.x,-.9,1.1,i),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Ie.lights(!0,!1);let n=e.position.z-5;for(let[s,r]of[...vt])r.o.position.z>n&&Math.abs(r.o.position.x-e.position.x)<1.9&&($a.kill(r.z,"bus",!1),te("hit1",{vol:.6}),ke=Math.max(ke,2.5))}if(ri>(x.L.boss?5.4:4.3)){if(!x.L.boss)return a0(!0);let e=x;Kt.done=!0,fr("done",!0),by(()=>{gm(e),a0(!0)})}}function vw(){ue="over",document.body.classList.remove("feasting","rage"),ri=0,ae.busy=9,ae.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Nn("over")}function a0(i){let e=x,t=e.lv,n=t==="night",s=(n?"night":"trip")+e.diff,r=Kt.run[s]?.p||0;i&&((t===2||t===3)&&(Z_(),ff("out")),t<4?hf(Ur[t+1].song):(Kt.done=!0,fr("done",!0))),Ic+=e.score;let o=n?e.score:Ic;e.rec=o>r,e.rec&&(Kt.run[s]={p:o,s:n?e.leg:Math.min(5,t+1+(i?1:0)),w:i&&t===4},fr("run",Kt.run));let a=lt.filter(g=>e.folk[g]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,u=Af[c],f=i||n;f&&(Af[c]={b:Math.max(u?.b||0,e.score),n:(u?.n||0)+1,t:(u?.t||0)+e.score},fr("lvl",Af));let h=Af[c],d=f&&u&&e.score>u.b,p=n?"NIGHT":"LEVEL",y=e.rec&&r>0,m=[n?["PLACES",e.leg]:["PASSENGERS",a+"/3"],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...n?[["TIME",l]]:[],...h?[d?[`NEW ${p} BEST`,h.b,"new","gap"]:[`BEST ${p} RUN`,h.b,"","gap"],[`AVG ${p} RUN`,Math.round(h.t/h.n)]]:[],...n?[]:[["TRIP TOTAL",Ic,"","gap"],[y?"NEW BEST TRIP":"BEST TRIP",Math.max(r,o),y?"new":""]]];Sn={at:0,shown:0,place:n?"NIGHT BUS":`${t+1} ${e.L.name}`,word:i?t===4?"SHIFT OVER":"ALL ABOARD":n?"END OF SHIFT":"LINE LOST",won:i,score:e.score,rows:m,rec:m.some(g=>g[2]==="new")},re("board").setAttribute("aria-label",[Sn.place,Sn.word,"Score "+Sn.score,...Sn.rows.map(g=>g.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(Sn.shown=Sn.rows.length),ue=i?"ticket":"overmenu",ri=0,Co=i,fs=t,zc("ticket"),l0(),requestAnimationFrame(l0)}var Sn=null;function l0(){let i=re("board"),e=Sn;if(!e||!i.clientWidth)return;let t=121,n=e.rows.filter(a=>a[3]).length,s=56+e.rows.length*9+n*5+1,r=a=>(l,c,u)=>{for(let f=0;f<9;f++)a(l*3+f%3,c*3+(f/3|0),u)},o=47;fc(i,t,s,a=>{ui(a,e.place,3,3,"#ffb52e"),ui(a,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),ui(r(a),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,u,f],h)=>{if(o+=f?14:9,h>=e.shown)return;let d=u==="new";ui(a,l,3,o,d?"#8ff0dc":"#b9812a"),ui(a,c,t-3-Ao(String(c)),o,d?"#8ff0dc":"#ffe2a0")})})}function Mw(i){!Sn||Sn.shown>=Sn.rows.length||(Sn.at+=i,Sn.at>.3+Sn.shown*.13&&(Sn.shown++,te("click",{vol:.35}),l0(),Sn.shown===Sn.rows.length&&Sn.rec&&te("pling",{vol:.7})))}var Co=!1,fs=0,bw={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"One time in five he hits back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 3 shells, 3 flares.",ronin:"Six times in ten she cuts down whoever tries to eat her.",prepper:"Every 8 seconds he throws a molotov where it is worst."},Sy=0,Vf=null;function Fc(i,e){ue==="play"&&(Yf(16),ue="cards",x.paused=!0,Sy=performance.now(),Nn("pause"),Vf=["title2","scream"].filter(t=>re(t).classList.contains("on")),Vf.forEach(t=>re(t).classList.remove("on")),re("deck").className="n"+i.length,re("deck").innerHTML=i.map((t,n)=>`<li class="${as[t]==="LEGENDARY"?"leg":""}" style="--c:${as[t]==="LEGENDARY"?u0.LEGENDARY:Qf[t]};--k:${u0[as[t]]};--i:${n};--r:${i.length>1?(n-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><em>${as[t]}</em><b>${Ka[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${bw[t]}</p></div></li>`).join(""),re("dealt").textContent=e,re("cards").className="on",document.body.classList.add("dealing"),i.some(t=>as[t]==="LEGENDARY")&&(te("legend",{vol:.9,delay:.3}),setTimeout(()=>Vt([30,40,30,40,120]),420)),i.forEach((t,n)=>{te("swing",{vol:.8,rate:.8+.1*n,delay:.08+.13*n}),te("thud",{vol:.3,rate:1.7,delay:.42+.13*n})}),Vt([12,120,12,120,12]))}function M0(){if(!(ue!=="cards"||performance.now()-Sy<650)){cs(),te("swing",{vol:.6,rate:1.2}),re("cards").className="off",setTimeout(()=>{ue!=="cards"&&(re("cards").className="")},320),document.body.classList.remove("dealing"),ue="play",x.paused=!1,Za=0,Gc(),Nn("game",x.L.song);for(let i of Vf||[])fi(i);Vf?.includes("title2")&&r0(x.lv==="night"?"NIGHT BUS":`${x.lv+1} ${x.L.name}`)}}function Sw(){let i=x;if(Co&&fs!=="night"){if(fs>=4)return qf();let e={};for(let s of lt)e[s]=i.folk[s]==="lost"?"lost":"ok";wf=nf(e);let{charge:t,combo:n}=i;Oc(fs+1,e,Ic,!1),wf&&Fc([wf],"New on board"),wf=null,x.charge=t,x.combo=x.bestCombo=n,n>=5&&Ot(n+" IN A ROW","#8ff0dc",2200)}else Kf(),Oc(fs==="night"?"night":0,null,0,!1),Fc(lt,"On board tonight")}var Wf="",Ym=0;function Tw(i,e){for(let m of Us)m.l-=e*1e3;for(;Us.length&&Us[0].l<=0;)Us.shift();if(!re("sign").clientWidth)return;let t=re("sign"),n=Rt(Math.round(t.clientWidth/2.3),110,210),s=String(i.score).padStart(4,"0"),r=i.combo>1?"X"+i.combo:"",o=Us[Us.length-1],a=i.goreUntil>i.elapsed,l=a?"GOREFEAST "+Of:i.lv==="night"?Ur.find(m=>m.theme===i.theme).name:i.phase==="hold"?"HOLD THE DOORS":i.phase==="boss"?"THE DISPATCHER":i.phase==="dawn"?"SUNRISE":i.lv===4?"END OF THE LINE":"NEXT: "+Ur[i.lv+1].name,c=o?o.t:l,u=o?o.c:a?Math.sin(un.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,h=n-f-(r?Ao(r)+5:1),d=Ao(c),p=Math.max(0,Math.floor((h-d)/2));d>h?(Ym+=e*34,p=-Math.floor(Ym%(d+18))):Ym=0;let y=[n,s,r,c,u,p,Math.floor(t.clientWidth)].join("|");y!==Wf&&(Wf=y,fc(t,n,11,m=>{ui((g,v,E)=>g>=f&&g<f+h&&m(g,v,E),c,f+p,2,u),d>h&&ui((g,v,E)=>g>=f&&g<f+h&&m(g,v,E),c,f+p+d+18,2,u),ui(m,s,2,2,"#ffe2a0"),r&&ui(m,r,n-Ao(r)-2,2,i.combo>=10?"#8ff0dc":"#ffb52e")}))}var Xf={},Km=(i,e)=>{Xf[i]!==e&&(Xf[i]=e,re(i).innerHTML=e)},Uf="",Of=0;Bm(re("feast"),i=>{i<0?(te("gore1",{vol:.9}),ke=Math.max(ke,4),Vt(40),e0(2)):(ke=Math.max(ke,2.2),i%2===0&&te("splat"+(i/2%3|0),{vol:.55,rate:.8+i*.04,pan:(i-4)*.12}))});function Aw(i,e){i.killTimes.length>1&&xf(),i.combo>=88&&i.combo%50>=38&&xf(cy((Math.floor(i.combo/50)+1)*50),"gold"),Tw(i,e),re("prog").style.transform=`scaleX(${Rt(i.phase==="walk"?i.road/i.L.len:1,0,1)})`,re("dot").style.left=100*Rt(i.phase==="walk"?i.road/i.L.len:1,0,1)+"%",Km("folk",lt.map(s=>`<svg viewBox="0 0 20 30" class="${i.folk[s]}" style="--c:${Qf[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),Km("ammo",ac().slice(1).map(s=>`<em class="kniv"><img src="assets/w_${s}.webp" alt="Next: ${s}"><b>${s==="rifle"?i.rifleAmmo:s==="flare"?i.flares:i.shells}</b></em>`).join("")+(i.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(i.slow>0?`<em class="kaffe">${Math.ceil(i.slow/1e3)}s</em>`:""));let t=lc()||"bat",n=t==="flare"?i.flares:t==="rifle"?i.rifleAmmo:t==="shotgun"?i.shells:0;t!==Uf&&(t==="bat"&&Uf&&!i.over&&ue==="play"&&(Ot("OUT OF AMMO","#ff6a5a",1100),te("click",{vol:.8,rate:.7})),Uf=t,fi("gun")),re("gun").className=re("gun").className.replace(/\b(rifle|shotgun|flare|bat|last)\b/g,"").trim()+" "+t+(n&&t!=="flare"&&n<=(t==="rifle"?4:1)?" last":""),Km("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat"}[t]}">`+(n?`<div><strong>${n}</strong><span>${Array.from({length:t==="rifle"?ci().rifle:t==="flare"?ci().flare:ci().max},(s,r)=>`<i class="${r<n?"on":""}"></i>`).join("")}</span></div>`:"")),re("fill").style.transform=`scaleY(${i.charge/18})`,re("busBtn").classList.toggle("full",i.charge>=18),i.boss&&(re("bosshp").style.transform=`scaleX(${i.boss.hp/i.boss.max})`),document.body.classList.toggle("slow",i.slow>0),document.body.classList.toggle("feasting",i.goreUntil>i.elapsed)}function c0(){let i=re("logo");i&&i.clientWidth&&fc(i,65,28,e=>{ui((t,n,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,n*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),ui(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var Lc=!1,u0={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},Do=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],dr=No("met",{})||{},ww=i=>i==="bride"||i==="groom"?"couple":i,h0=!1,Ef=(i,e=0)=>{i=ww(i),!(!Do.some(t=>t[0]===i)||e===0&&dr[i]!==void 0)&&(dr[i]=(dr[i]||0)+e,h0=!0)},Ew=()=>{h0&&(h0=!1,fr("met",dr))};function Ty(){re("lib").hidden=!1,re("lib").scrollTop=0,re("libN").textContent=`${Do.filter(i=>dr[i[0]]!==void 0).length} of ${Do.length} met`,re("shelf").innerHTML=Do.map(([i,e,t,n,s,r,o,a])=>{let l=dr[i]!==void 0;return`<li class="${l?"":"un"}${t==="LEGENDARY"?" leg":""}" style="--c:${u0[t]}"><div class="ph" style="background-image:url(assets/bg_${i}.webp)"><img src="assets/mon_${i}.webp" alt="" loading="lazy">${l?"":"<u>?</u>"}</div><div class="tx"><em>${t}</em><b>${l?e:"NOT MET YET"}</b>${l?`<dl><dt>Speed</dt><dd><s style="--n:${s}"></s></dd><dt>Hits to kill</dt><dd>${r}</dd><dt>Points</dt><dd>${o}</dd><dt>Killed</dt><dd>${dr[i]}</dd></dl><p>${a}</p><i>${n}</i>`:`<p>Look out for it here:</p><i>${n}</i>`}</div></li>`}).join("")}var b0=()=>{re("lib").hidden=!0};function zc(i){Ew(),S0.forEach(s=>s()),v0=!0,i==="ticket"&&["slam","got"].forEach(s=>re(s).classList.remove("on"));let e=i==="ticket",t=i==="pause",n=i==="menu";re("board").hidden=!e,re("head").hidden=e,re("best").hidden=!n,re("nightB").hidden=!n||!Kt.done,re("libB").hidden=!n,re("libB").querySelector("span").textContent=`${Do.filter(s=>dr[s[0]]!==void 0).length} of ${Do.length} met`,re("hint").hidden=!t&&!(n&&Lc),re("crew").hidden=re("hint").hidden,document.body.classList.toggle("helping",n&&Lc),re("crew").innerHTML=(t?"<em>On board</em>":"<em>Three of these get on. If you lose someone, one new face joins at the next stop.</em>")+jA(t?lt.filter(s=>x.folk[s]!=="lost"):ar),re("help").hidden=!n,re("help").textContent=Lc?"Close":"How to play",re("resume").hidden=!t,re("toMenu").hidden=n,re("go").hidden=t,re("go").querySelector("b").textContent=n?"NEW GAME":Co?fs===4?"BACK TO MENU":"NEXT STOP":fs==="night"?"TRY AGAIN":"NEW GAME",re("go").querySelector("span").textContent=n?"From stop 1":Co&&fs<4?Ur[fs+1].name:!Co&&fs!=="night"?"From stop 1":"",e&&Co&&fs===4&&(re("toMenu").hidden=!0),re("toMenu").querySelector("span").textContent=t||e&&Co?"Ends this trip":"";{let s=Kt.run["trip"+Kt.diff];re("best").textContent=s?`Best trip on ${oc[Kt.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${oc[Kt.diff].name} yet`}re("diff").hidden=!n;for(let s of re("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===Kt.diff);re("nightB").disabled=!Kt.done,re("nightB").querySelector("span").textContent=Kt.done?Kt.run["night"+Kt.diff]?"Best "+Kt.run["night"+Kt.diff].p:"Endless":"Finish the line first",re("menu").className="on"+(n?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),c0(),requestAnimationFrame(c0)}function Gc(){re("menu").className="",document.body.classList.add("playing"),v0=!1,document.activeElement&&document.activeElement.blur();for(let i in Xf)delete Xf[i];Wf=""}function qf(){Ja=!1,Kf(),bo(0),Oo("city"),kc(),ue="menu",ri=0,Xr=!0,Ki.length=0,Ie.stop=Ie.wreck=!1,Bt.o.visible=!1,Ie.o.visible=!0,Ie.o.position.set(-1.6,0,9.5),Ie.o.rotation.set(0,Math.PI,0),Ie.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),re("bossbar").hidden=!0,re("title2").classList.remove("on"),zc("menu"),Nn("menu")}function ed(){ue!=="intro"&&(ue!=="play"||x.over||(ue="pause",x.paused=!0,zc("pause"),Nn("pause")))}function Bc(){ue==="pause"&&(ue="play",x.paused=!1,Gc(),Nn("game",x.L.song),Za=0)}var Za=0,$m=0,Zm=0,vc=0;function Ay(i){if(requestAnimationFrame(Ay),document.hidden)return;let e=Math.min(250,Math.max(0,i-(Za||i)));Za=i,Yf(e),wn.render(Fe,Et),Zm++,Zm>40&&e>0&&($m=$m*.96+e*.04,Zm%90===0&&$m>27&&Pf>.55&&(Pf*=.84,x0(),Pf<.75&&(mi.shadow.mapSize.set(512,512),mi.shadow.map?.dispose(),mi.shadow.map=null)))}function Yf(i){if(ue==="pause"||ue==="load"||ue==="cards")return;Hr>0&&ue==="play"&&(Hr-=i,i*=.42);let e=x,t=ue==="play"&&!e.over,n=Math.min(i,100)/1e3;wi=0,un.value+=n;let s=n;if(ue!=="leave"&&(ri+=n),o0+=n,Eo&&(Eo.t-=n)<=0){let l=Eo;Eo=null;for(let c of vt.values())gi(c);vt.clear();for(let c of Yi.values())Fe.remove(c.o);Yi.clear();for(let c of e.drop)$a.drop(c);Oo(l.n),Jf(),l.f&&($f(),$a.back(l.f),Ot("ONE MORE ABOARD","#9ff0c0"),fi("scream",`<b style="color:${Qf[l.f]}">${Ka[l.f]}</b><i>got on. ${xy[l.f]}</i>`)),re("fade").classList.remove("on")}if(ue==="intro"?hw(n):t?(Eo||Sm(i,l=>{wi+=l}),e.hitStop>0&&(n*=.12),Ro=Ye(Ro,wi/Math.max(i/1e3,.001),6,n),xw()):ue==="menu"?(wi=.62*n,Ro=.62):ue==="leave"?(Ro=0,yw(n)):ue==="over"&&(Ro=0,ri>2.6&&a0(!1)),ue==="pause")return;ty(wi),ue!=="intro"&&(Ie.wreck&&(Ie.o.position.z+=wi,Ie.lights(!1,!0),Ie.o.position.z>16&&(Ie.o.visible=!1,Ki.length=0)),ue==="menu"&&Ie.lights(!0,!0)),Gm(s),aw(wi),GA(n,wi),HA(n),ow(n,e,t),WA(n),Ds>0&&(Ds=Math.min(1,Ds+s*.2)),Cc=Ye(Cc,0,7,n);let r=Cc*(.6+.4*Math.sin(un.value*70)),o=e&&e.slow>0&&t?.8:1;Ff.intensity=ei.hemi[2]*(1+Ds*.9)+r*5,mi.intensity=ei.moon[1]*o+r*5,ks=Ye(ks,0,2.6,s),Ec=Math.max(0,Ec-s),Bf.intensity=ei.back[1]*(1+Ds*1.6)+ks*5;for(let l of f0)l.intensity*=1+ks*2.2;Fs.material.color.setScalar(1+r*1.6+Ds*.5),Ds&&Fe.fog.color.set(ei.fog).lerp(Rw.set("#d09a72"),Ds*.7),ue!=="intro"&&(ds.intensity=ei.torch*(["play","over","title"].includes(ue)?1:0),ds.position.set(It+.2,1.75,.3),ds.target.position.set(It*.8,.5,-9)),XA.visible=ei.rain>0,qA.visible=!!ei.leaves,my.forEach((l,c)=>{l.position.x+=n*(.18+.05*c+ei.wind*2)*(c%2&&!ei.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let a=e&&e.folk.oldman==="ok";if(KA.forEach((l,c)=>{let u=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(a&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=u&&(u.d>.85||u.type==="courier"),h=u&&(vt.get(u.id)||yn.get(u.id))?.o.position;if(h){let d=f?1.15:.95;l.position.set(h.x,h.y+($A[u.type]||1.95)+d*.55+.05*Math.sin(un.value*11),h.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=h?1:Ye(l.material.opacity,0,22,n),l.visible=l.material.opacity>.02}),(ue==="ticket"||ue==="overmenu")&&Mw(s),ZA(s),(t||ue==="over"||ue==="leave")&&Aw(e,s),t){let l=Rt((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(Ec>0?.5:0),0,1);vc=Ye(vc,l,1,s),pf(vc<.05?0:vc)}}var Rw=new Ce,S0=[],Rf={},T0=()=>{ue==="play"&&!sf()&&x.charge<18&&te("click",{vol:.5})};function wy(i,e){let t=re(i),n,s,r=()=>{t.classList.remove("ned"),Rf[i]=!1,clearTimeout(n),clearInterval(s)};S0.push(r),t.addEventListener("pointerdown",o=>{o.preventDefault(),r();try{t.setPointerCapture(o.pointerId)}catch{}if(t.classList.add("ned"),Rf[i]=!0,cs(),ue==="play"){if(Rf.left&&Rf.rightBtn&&x.charge>=18){T0();return}Ua(e),n=setTimeout(()=>s=setInterval(()=>Ua(e),110),260)}});for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,r)}wy("left",-1);wy("rightBtn",1);re("busBtn").addEventListener("pointerdown",i=>{i.preventDefault(),cs(),T0()});Y_.addEventListener("pointerdown",i=>{i.preventDefault(),ue==="play"&&Ua(i.clientX<innerWidth/2?-1:1)});var A0=()=>{ue==="intro"&&Ue>.5&&_0()};re("skip").addEventListener("click",A0);function mr(i,e){let t=-1e9;i.addEventListener("click",n=>{let s=performance.now();i.disabled||s-t<400||ue==="load"||(t=s,n.preventDefault(),cs(),te("click",{vol:.6}),e())})}var Ey=()=>{ue==="menu"?vy():Sw()};mr(re("go"),Ey);mr(re("libB"),Ty);mr(re("libX"),b0);re("cards").addEventListener("click",i=>{i.preventDefault(),M0()});for(let i of re("diff").children)mr(i,()=>{Kt.diff=+i.dataset.diff,fr("diff",Kt.diff),zc("menu")});mr(re("resume"),Bc);mr(re("toMenu"),qf);mr(re("help"),()=>{Lc=!Lc,zc("menu")});mr(re("nightB"),()=>{Oc("night",null,0,!1),Fc(lt,"On board tonight")});mr(re("btnMeny"),()=>ue==="play"?ed():ue==="pause"?Bc():A0());re("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});addEventListener("pointerdown",()=>{cs(),ue==="menu"&&Nn("menu")},{capture:!0});addEventListener("keydown",i=>{cs(),ue==="menu"&&Nn("menu");let e=i.key;if(!re("lib").hidden){(e==="Escape"||e==="Backspace")&&(i.preventDefault(),b0());return}if(ue==="intro"&&["Enter"," ","Escape"].includes(e))return i.preventDefault(),A0();if(ue==="cards"&&["Enter"," "].includes(e)){i.preventDefault(),i.repeat||M0();return}if(e==="Enter"&&!i.repeat&&v0&&!(document.activeElement instanceof HTMLButtonElement))return i.preventDefault(),ue==="pause"?Bc():Ey();if(e==="Escape"&&!i.repeat)return i.preventDefault(),ue==="play"?ed():Bc();ue==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(i.preventDefault(),Ua(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(i.preventDefault(),i.repeat||T0()))});var Ry=()=>{S0.forEach(i=>i()),ed()};addEventListener("blur",Ry);document.addEventListener("visibilitychange",()=>{document.hidden&&Ry(),Za=0});(async()=>{try{Im(),await RA(),ey=P_(Lo,Fe),PA(),bo(0),Oo("city"),x0(),kc();let i=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(Ya);for(let e of["g_head","g_arm","g_leg","g_chest"])Qn(e,0,-9,30,0,0,0);qf(),Yf(16),wn.compile(Fe,Et),wn.render(Fe,Et),i.forEach(gi);for(let e of Po)e.life=0;re("loading").remove(),setTimeout(D_,1200),requestAnimationFrame(Ay),window.NIS={met:dr,openLib:Ty,closeLib:b0,MON:Do,deal:Fc,startNow:M0,newCrew:Kf,seats:$f,theOthers:D_,LOST:Ka,dying:Li,decs:Pi,bl:Ii,splash:yc,SPLASH:g0,dyingNear:e=>Li.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:uy,loadBase:Z_,playOutro:by,EN:Le,get men(){return Vn},on:$a,FEAST:Hm,hitAny:Gr,get world(){return Zt},tyres:yn,drops:Yi,L:Tm,begin:Oc,pause:ed,resume:Bc,toMenu:qf,playIntro:vy,get mode(){return ue},get it(){return Ue},step:Yf,render:()=>wn.render(Fe,Et),R:wn,scene:Fe,cam:Et,hero:ae,flock:it,zs:vt,A:Pm,save:Kt,setPlace:Oo,get boss(){return je}}}catch(i){console.error(i),re("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',re("loading").querySelector("small").textContent=String(i&&i.message||i)}})();})();
