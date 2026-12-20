(()=>{var Km=Object.defineProperty;var Qm=(n,t)=>{for(var e in t)Km(n,e,{get:t[e],enumerable:!0})};var gf=0,cu=1,xf=2;var Fs=1,_f=2,Ir=3,hs=0,si=1,Le=2,Gn=0,Lr=1,wi=2,hu=3,uu=4,vf=5;var Os=100,yf=101,bf=102,Mf=103,Sf=104,wf=200,Tf=201,Ef=202,Af=203,du=204,fu=205,Rf=206,Cf=207,Pf=208,If=209,Lf=210,Df=211,Nf=212,Uf=213,Ff=214,el=0,il=1,nl=2,gr=3,sl=4,rl=5,al=6,ol=7,pu=0,Of=1,zf=2,Mn=0,Wa=1,Xa=2,qa=3,zs=4,$a=5,Ya=6,Za=7;var mu=300,ks=301,Dr=302,Ol=303,zl=304,On=1e3,gn=1001,ll=1002,ti=1003,kf=1004;var ja=1005;var ni=1006,kl=1007;var Vn=1008;var pi=1009,gu=1010,xu=1011,Nr=1012,Bl=1013,sn=1014,Wi=1015,Xe=1016,Hl=1017,Gl=1018,Bs=1020,_u=35902,vu=35899,yu=1021,bu=1022,rn=1023,zn=1026,Wn=1027,Ur=1028,Vl=1029,us=1030,Wl=1031;var Xl=1033,Ja=33776,Ka=33777,Qa=33778,to=33779,ql=35840,$l=35841,Yl=35842,Zl=35843,jl=36196,Jl=37492,Kl=37496,Ql=37488,tc=37489,eo=37490,ec=37491,ic=37808,nc=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,io=36285,bc=36286;var ha=2300,cl=2301,Qo=2302,Jh=2303,Kh=2400,Qh=2401,tu=2402;var Bf=3200;var Mc=0,Hf=1,Xn="",ke="srgb",ua="srgb-linear",da="linear",le="srgb";var tl=7680;var Gf=519,Vf=512,Wf=513,Xf=514,Mu=515,qf=516,$f=517,Su=518,wu=519,Tu=35044,Eu=35048;var Au="300 es",Vi=2e3,xr=2001;function t0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function e0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=fa("canvas");return n.style.display="block",n}var Ad={},_r=null;function pa(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function Zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Lt(...n){n=Zf(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ot(...n){n=Zf(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ra(...n){let t=n.join(" ");t in Ad||(Ad[t]=!0,Lt(...n))}function jf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jf={[el]:el,[nl]:al,[sl]:sl,[gr]:rl,[il]:il,[al]:nl,[ol]:ol,[rl]:gr},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,aa=Math.PI/180,vr=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Ru(n,t){return(n%t+t)%t}function i0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function n0(n,t,e){return n!==t?(e-n)/(t-n):0}function oa(n,t,e){return(1-e)*n+e*t}function s0(n,t,e,i){return oa(n,t,1-Math.exp(-e*i))}function r0(n,t=1){return t-Math.abs(Ru(n,t*2)-t)}function a0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function o0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function l0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function c0(n,t){return n+Math.random()*(t-n)}function h0(n){return n*(.5-Math.random())}function u0(n){n!==void 0&&(Rd=n);let t=Rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(n){return n*aa}function f0(n){return n*vr}function p0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function m0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(n,t){if(t.constructor===Float32Array)return n;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Iu(n,t){if(t.constructor===Float32Array)return n;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var wc={DEG2RAD:aa,RAD2DEG:vr,generateUUID:qn,clamp:jt,euclideanModulo:Ru,mapLinear:i0,inverseLerp:n0,lerp:oa,damp:s0,pingpong:r0,smoothstep:a0,smootherstep:o0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:d0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:g0,normalize:Iu,denormalize:Pu},Ou=class Ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var st=Ou,di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var P=zu,Eh=new P,Cd=new di,ku=class ku{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*m+o*b+l*T,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*E,r[4]=c*m+h*b+u*T,r[7]=c*g+h*y+u*v,r[2]=d*x+f*_+p*E,r[5]=d*m+f*b+p*T,r[8]=d*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var zt=ku,Ah=new zt,Pd=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:t,whitePoint:i,transfer:da,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var Zt=x0();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=fa("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fn(e[i]/255)*255):e[i]=Fn(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_0=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var v0=0,Ch=new P,Mi=class n extends xn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gn,s=gn,r=ni,a=Vn,o=rn,l=pi,c=n.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=qn(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case On:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case On:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=mu;Mi.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,E=(g+1)/2,T=(h+d)/4,v=(u+x)/4,M=(p+m)/4;return b>y&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=v/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var ye=Bu,ul=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fl=class Fl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,b0)}lookAt(t,e,i){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Qn.crossVectors(i,Li),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Qn.crossVectors(i,Li)),Qn.normalize(),So.crossVectors(Li,Qn),s[0]=Qn.x,s[4]=So.x,s[8]=Li.x,s[1]=Qn.y,s[5]=So.y,s[9]=Li.y,s[2]=Qn.z,s[6]=So.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],b=i[7],y=i[11],E=i[15],T=s[0],v=s[4],M=s[8],A=s[12],R=s[1],L=s[5],U=s[9],B=s[13],D=s[2],V=s[6],q=s[10],G=s[14],it=s[3],X=s[7],K=s[11],tt=s[15];return r[0]=a*T+o*R+l*D+c*it,r[4]=a*v+o*L+l*V+c*X,r[8]=a*M+o*U+l*q+c*K,r[12]=a*A+o*B+l*G+c*tt,r[1]=h*T+u*R+d*D+f*it,r[5]=h*v+u*L+d*V+f*X,r[9]=h*M+u*U+d*q+f*K,r[13]=h*A+u*B+d*G+f*tt,r[2]=p*T+x*R+m*D+g*it,r[6]=p*v+x*L+m*V+g*X,r[10]=p*M+x*U+m*q+g*K,r[14]=p*A+x*B+m*G+g*tt,r[3]=_*T+b*R+y*D+E*it,r[7]=_*v+b*L+y*V+E*X,r[11]=_*M+b*U+y*q+E*K,r[15]=_*A+b*B+y*G+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,b=o*f-c*u,y=o*d-l*u,E=a*f-c*h,T=a*d-l*h,v=a*u-o*h;return e*(x*_-m*b+g*y)-i*(p*_-m*E+g*T)+s*(p*b-x*E+g*v)-r*(p*y-x*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,b=e*l-s*a,y=e*c-r*a,E=i*l-s*o,T=i*c-r*o,v=s*c-r*l,M=h*x-u*p,A=h*m-d*p,R=h*g-f*p,L=u*m-d*x,U=u*g-f*x,B=d*g-f*m,D=_*B-b*U+y*L+E*R-T*A+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*B-l*U+c*L)*V,t[1]=(s*U-i*B-r*L)*V,t[2]=(x*v-m*T+g*E)*V,t[3]=(d*T-u*v-f*E)*V,t[4]=(l*R-a*B-c*A)*V,t[5]=(e*B-s*R+r*A)*V,t[6]=(m*y-p*v-g*b)*V,t[7]=(h*v-d*y+f*b)*V,t[8]=(a*U-o*R+c*M)*V,t[9]=(i*R-e*U-r*M)*V,t[10]=(p*T-x*y+g*_)*V,t[11]=(u*y-h*T-f*_)*V,t[12]=(o*A-a*L-l*M)*V,t[13]=(e*L-i*A+s*M)*V,t[14]=(x*b-p*E-m*_)*V,t[15]=(h*E-u*b+d*_)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=l*c,b=l*h,y=l*u,E=i.x,T=i.y,v=i.z;return s[0]=(1-(x+g))*E,s[1]=(f+y)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(p+b)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ji.copy(this);let c=1/a,h=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Vi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Vi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===xr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Fl.prototype.isMatrix4=!0;var Kt=Fl,Js=new P,Ji=new Kt,y0=new P(0,0,0),b0=new P(1,1,1),Qn=new P,So=new P,Li=new P,Ld=new Kt,Dd=new di,Si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,Nd=new P,Ks=new di,Pn=new Kt,wo=new P,Yr=new P,S0=new P,w0=new di,Ud=new P(1,0,0),Fd=new P(0,1,0),Od=new P(0,0,1),zd={type:"added"},T0={type:"removed"},Qs={type:"childadded",child:null},Ph={type:"childremoved",child:null},Ge=class n extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Si,i=new di,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new zt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Fd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Fd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Yr,wo,this.up):Pn.lookAt(wo,Yr,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(T0),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,w0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new P(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},To={h:0,s:0,l:0};function Ih(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var at=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=Ru(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Zt.workingToColorSpace(hi.copy(this),t),Math.round(jt(hi.r*255,0,255))*65536+Math.round(jt(hi.g*255,0,255))*256+Math.round(jt(hi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(hi.copy(this),e);let i=hi.r,s=hi.g,r=hi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=ke){Zt.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,s=hi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(To);let i=oa(ts.h,To.h,e),s=oa(ts.s,To.s,e),r=oa(ts.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new at;at.NAMES=Kf;var xa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new at(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_a=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new P,In=new P,Lh=new P,Ln=new P,tr=new P,er=new P,kd=new P,Dh=new P,Nh=new P,Uh=new P,Fh=new ye,Oh=new ye,zh=new ye,Un=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ki.subVectors(t,e),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ki.subVectors(s,e),In.subVectors(i,e),Lh.subVectors(t,e);let a=Ki.dot(Ki),o=Ki.dot(In),l=Ki.dot(Lh),c=In.dot(In),h=In.dot(Lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(t,e,i,s){return Ki.subVectors(i,e),In.subVectors(t,e),Ki.cross(In).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Ki.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),er.subVectors(r,i),Dh.subVectors(t,i);let l=tr.dot(Dh),c=er.dot(Dh);if(l<=0&&c<=0)return e.copy(i);Nh.subVectors(t,s);let h=tr.dot(Nh),u=er.dot(Nh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(tr,a);Uh.subVectors(t,r);let f=tr.dot(Uh),p=er.dot(Uh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(er,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return kd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(kd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Ao.subVectors(this.max,Zr),ir.subVectors(t.a,Zr),nr.subVectors(t.b,Zr),sr.subVectors(t.c,Zr),es.subVectors(nr,ir),is.subVectors(sr,nr),ws.subVectors(ir,sr);let e=[0,-es.z,es.y,0,-is.z,is.y,0,-ws.z,ws.y,es.z,0,-es.x,is.z,0,-is.x,ws.z,0,-ws.x,-es.y,es.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!kh(e,ir,nr,sr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,ir,nr,sr,Ao))?!1:(Ro.crossVectors(es,is),e=[Ro.x,Ro.y,Ro.z],kh(e,ir,nr,sr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new P,new P,new P,new P,new P,new P,new P,new P],Qi=new P,Eo=new _n,ir=new P,nr=new P,sr=new P,es=new P,is=new P,ws=new P,Zr=new P,Ao=new P,Ro=new P,Ts=new P;function kh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new P,Co=new st,A0=0,ve=class extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var va=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ya=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},R0=new _n,jr=new P,Bh=new P,vn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):R0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Bh)),this.expandByPoint(jr.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C0=0,Gi=new Kt,Hh=new Ge,rr=new P,Di=new _n,Jr=new _n,Qe=new P,ue=class n extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t0(t)?ya:va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Di.min,Jr.min),Di.expandByPoint(Qe),Qe.addVectors(Di.max,Jr.max),Di.expandByPoint(Qe)):(Di.expandByPoint(Jr.min),Di.expandByPoint(Jr.max))}Di.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(t,c),Qe.add(rr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new P,l[A]=new P;let h=new P,u=new P,d=new P,f=new st,p=new st,x=new st,m=new P,g=new P;function _(A,R,L){c[A]=c[R]=c[L]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[A].add(m),o[R].add(m),o[L].add(m),l[A].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,R=b.length;A<R;++A){let L=b[A],U=L.start,B=L.count;for(let D=U,V=U+B;D<V;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new P,E=new P,T=new P,v=new P;function M(A){T.fromBufferAttribute(s,A),v.copy(T);let R=o[A];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);let U=E.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,U)}for(let A=0,R=i.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Bd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bi=new P,Mr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Sc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}},Gh=new P,P0=new P,I0=new zt,tn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gh.subVectors(i,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||I0.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L0=0,en=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Lr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new at().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new tn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends en{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,Kr=new P,or=new P,lr=new P,cr=new st,Qr=new st,Qf=new Kt,Po=new P,ta=new P,Io=new P,Hd=new st,Vh=new st,Gd=new st,yn=class extends Ge{constructor(t=new nn){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ba(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Mr(i,3,0,!1)),ar.setAttribute("uv",new Mr(i,2,3,!1))}this.geometry=ar,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Lo(Po.set(-.5,-.5,0),lr,a,or,s,r),Lo(ta.set(.5,-.5,0),lr,a,or,s,r),Lo(Io.set(.5,.5,0),lr,a,or,s,r),Hd.set(0,0),Vh.set(1,0),Gd.set(1,1);let o=t.ray.intersectTriangle(Po,ta,Io,!1,Kr);if(o===null&&(Lo(ta.set(-.5,.5,0),lr,a,or,s,r),Vh.set(0,1),o=t.ray.intersectTriangle(Po,Io,ta,!1,Kr),o===null))return;let l=t.ray.origin.distanceTo(Kr);l<t.near||l>t.far||e.push({distance:l,point:Kr.clone(),uv:Un.getInterpolation(Kr,Po,ta,Io,Hd,Vh,Gd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Lo(n,t,e,i,s,r){cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Qr.x=r*cr.x-s*cr.y,Qr.y=s*cr.x+r*cr.y):Qr.copy(cr),n.copy(t),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(Qf)}var Nn=new P,Wh=new P,Do=new P,No=new P,Sr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wh.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),No.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),o=No.dot(this.direction),l=-No.dot(Do),c=No.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(Do,d),f}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(h),v,M,A,R,L,U,B,D,V,q,G,it;if(y>=E&&y>=T?(A=l,U=u,V=p,it=g,l>=0?(v=c,M=h,R=d,L=f,B=x,D=m,q=_,G=b):(v=h,M=c,R=f,L=d,B=m,D=x,q=b,G=_)):E>=T?(A=c,U=d,V=x,it=_,c>=0?(v=h,M=l,R=f,L=u,B=m,D=p,q=b,G=g):(v=l,M=h,R=u,L=f,B=p,D=m,q=g,G=b)):(A=h,U=f,V=m,it=b,h>=0?(v=l,M=c,R=u,L=d,B=p,D=x,q=g,G=_):(v=c,M=l,R=d,L=u,B=x,D=p,q=_,G=g)),A===0)return null;let X=v/A,K=M/A,tt=1/A,Rt=R-X*U,Bt=L-K*U,Z=B-X*V,vt=D-K*V,St=q-X*it,Nt=G-K*it,yt=St*vt-Nt*Z,Gt=Rt*Nt-Bt*St,Fe=Z*Bt-vt*Rt;if(s){if(yt<0||Gt<0||Fe<0)return null}else if((yt<0||Gt<0||Fe<0)&&(yt>0||Gt>0||Fe>0))return null;let Ft=yt+Gt+Fe;if(Ft===0)return null;let de=tt*(yt*U+Gt*V+Fe*it);return(Ft>0?de<0:de>0)?null:this.at(de/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vd=new Kt,Es=new Sr,Uo=new vn,Wd=new P,Fo=new P,Oo=new P,zo=new P,Xh=new P,ko=new P,Xd=new P,Bo=new P,Xt=class extends Ge{constructor(t=new ue,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xh.fromBufferAttribute(u,t),a?ko.addScaledVector(Xh,h):ko.addScaledVector(Xh.sub(e),h))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Uo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Uo,Wd)===null||Es.origin.distanceToSquared(Wd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=b;y<E;y+=3){let T=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);s=Ho(this,g,t,i,c,h,u,T,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Ho(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=b;y<E;y+=3){let T=y,v=y+1,M=y+2;s=Ho(this,g,t,i,c,h,u,T,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,b=m+1,y=m+2;s=Ho(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function D0(n,t,e,i,s,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:n}}function Ho(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Fo),n.getVertexPosition(l,Oo),n.getVertexPosition(c,zo);let h=D0(n,t,e,i,Fo,Oo,zo,Xd);if(h){let u=new P;Un.getBarycoord(Xd,Fo,Oo,zo,u),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Un.getNormal(Fo,Oo,zo,d.normal),h.face=d,h.barycoord=u}return h}var Rs=class extends Mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ti,h=ti,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Kt,qd=new Kt,Go=[],$d=new _n,N0=new Kt,ea=new Xt,ia=new vn,Cs=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),$d.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),ia.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),qd.multiplyMatrices(i,hr),ea.matrixWorld=qd,ea.raycast(t,Go);for(let a=0,o=Go.length;a<o;a++){let l=Go[a];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Ur,Wi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new vn,U0=new st(.5,.5),Vo=new P,ss=class{constructor(t=new tn,e=new tn,i=new tn,s=new tn,r=new tn,a=new tn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-_).normalize(),s[1].setComponents(c+a,f+h,g+p,E+_).normalize(),s[2].setComponents(c+o,f+u,g+x,E+b).normalize(),s[3].setComponents(c-o,f-u,g-x,E-b).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,E-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-y).normalize(),e===Vi)s[5].setComponents(c+l,f+d,g+m,E+y).normalize();else if(e===xr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=U0.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new Kt,fl=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var rs=class extends en{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pl=new P,ml=new P,Zd=new Kt,na=new Sr,Wo=new vn,qh=new P,jd=new P,gl=class extends Ge{constructor(t=new ue,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)pl.fromBufferAttribute(e,s-1),ml.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new Wt(i,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Zd.copy(s).invert(),na.copy(t.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),b=Xo(this,t,na,l,g,_,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Xo(this,t,na,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Xo(this,t,na,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Xo(this,t,na,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,r),e.distanceSqToSegment(pl,ml,qh,jd)>i)return;qh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qh);if(!(c<t.near||c>t.far))return{distance:c,point:jd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Jd=new P,Kd=new P,Ps=class extends gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jd.distanceTo(Kd);t.setAttribute("lineDistance",new Wt(i,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xl=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qd=new Kt,eu=new Sr,qo=new vn,$o=new P,Ma=class extends Ge{constructor(t=new ue,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Qd.copy(s).invert(),eu.copy(t.ray).applyMatrix4(Qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);$o.fromBufferAttribute(u,m),tf($o,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)$o.fromBufferAttribute(u,p),tf($o,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tf(n,t,e,i,s,r,a){let o=eu.distanceSqToPoint(n);if(o<e){let l=new P;eu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Sa=class extends Mi{constructor(t=[],e=ks,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kn=class extends Mi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Mi{constructor(t,e,i=sn,s,r,a,o=ti,l=ti,c,h=zn,u=1){if(h!==zn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends Bn{constructor(t,e=sn,i=ks,s,r,a=ti,o=ti,l,c=zn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Se=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(x,m,g,_,b,y,E,T,v,M,A){let R=y/v,L=E/M,U=y/2,B=E/2,D=T/2,V=v+1,q=M+1,G=0,it=0,X=new P;for(let K=0;K<q;K++){let tt=K*L-B;for(let Rt=0;Rt<V;Rt++){let Bt=Rt*R-U;X[x]=Bt*_,X[m]=tt*b,X[g]=D,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Rt/v),u.push(1-K/M),G+=1}}for(let K=0;K<M;K++)for(let tt=0;tt<v;tt++){let Rt=d+tt+V*K,Bt=d+tt+V*(K+1),Z=d+(tt+1)+V*(K+1),vt=d+(tt+1)+V*K;l.push(Rt,Bt,vt),l.push(Bt,Z,vt),it+=6}o.addGroup(f,it,A),f+=it,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hn=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ve=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){let y=new P,E=new P,T=0,v=(e-t)/i;for(let M=0;M<=r;M++){let A=[],R=M/r,L=R*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,D=B*l+o,V=Math.sin(D),q=Math.cos(D);E.x=L*V,E.y=-R*i+m,E.z=L*q,u.push(E.x,E.y,E.z),y.set(V,v,q).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-R),A.push(p++)}x.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let R=x[A][M],L=x[A+1][M],U=x[A+1][M+1],B=x[A][M+1];(t>0||A!==0)&&(h.push(R,L,B),T+=3),(e>0||A!==r-1)&&(h.push(L,U,B),T+=3)}c.addGroup(g,T,0),g+=T}function b(y){let E=p,T=new st,v=new P,M=0,A=y===!0?t:e,R=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let D=U/s*l+o,V=Math.cos(D),q=Math.sin(D);v.x=A*q,v.y=m*R,v.z=A*V,u.push(v.x,v.y,v.z),d.push(0,R,0),T.x=V*.5+.5,T.y=q*.5*R+.5,f.push(T.x,T.y),p++}for(let U=0;U<s;U++){let B=E+U,D=L+U;y===!0?h.push(D,D+1,B):h.push(D+1,D,B),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},We=class n extends Ve{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new P,y=new P,E=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],y),f(e[T+2],E),l(b,y,E,_)}function l(_,b,y,E){let T=E+1,v=[];for(let M=0;M<=T;M++){v[M]=[];let A=_.clone().lerp(y,M/T),R=b.clone().lerp(y,M/T),L=T-M;for(let U=0;U<=L;U++)U===0&&M===T?v[M][U]=A:v[M][U]=A.clone().lerp(R,U/L)}for(let M=0;M<T;M++)for(let A=0;A<2*(T-M)-1;A++){let R=Math.floor(A/2);A%2===0?(d(v[M][R+1]),d(v[M+1][R]),d(v[M][R])):(d(v[M][R+1]),d(v[M+1][R+1]),d(v[M+1][R]))}}function c(_){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(y,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],E=a[_+4],T=Math.max(b,y,E),v=Math.min(b,y,E);T>.9&&v<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new P,b=new P,y=new P,E=new P,T=new st,v=new st,M=new st;for(let A=0,R=0;A<r.length;A+=9,R+=6){_.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(_).add(b).add(y).divideScalar(3);let L=m(E);x(T,R+0,_,L),x(v,R+2,b,L),x(M,R+4,y,L)}}function x(_,b,y,E){E<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Aa=class n extends Ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Ni{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends Tr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ef=new P,nf=new P,$h=new Lu,Yh=new Lu,Zh=new Lu,Er=class extends Ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(nf.subVectors(s[0],s[1]).add(s[0]),c=nf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),$h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Yh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Zh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($h.calc(l),Yh.calc(l),Zh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function F0(n,t){let e=1-n;return e*e*t}function O0(n,t){return 2*(1-n)*n*t}function z0(n,t){return n*n*t}function la(n,t,e,i){return F0(n,t)+O0(n,e)+z0(n,i)}function k0(n,t){let e=1-n;return e*e*e*t}function B0(n,t){let e=1-n;return 3*e*e*n*t}function H0(n,t){return 3*(1-n)*n*n*t}function G0(n,t){return n*n*n*t}function ca(n,t,e,i,s){return k0(n,t)+B0(n,e)+H0(n,i)+G0(n,s)}var Ra=class extends Ni{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends Ni{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y),ca(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Ni{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Ni{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Ni{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Ni{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y),la(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(sf(o,l.x,c.x,h.x,u.x),sf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:Er,CubicBezierCurve:Ra,CubicBezierCurve3:vl,EllipseCurve:Tr,LineCurve:Ca,LineCurve3:yl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:bl,SplineCurve:Ia}),Ml=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new rf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},La=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ca(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Pa(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ra(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Tr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},as=class extends La{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new La().fromJSON(s))}return this}};function V0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=tp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Y0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,e,o,l,c,0),a}function tp(n,t,e,i,s){let r;if(s===rg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=af(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=af(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(Ua(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Q0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?X0(n,i,s,r):W0(n)){t.push(l.i,n.i,c.i),Ua(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=q0(Is(n),t),Da(n,t,e,i,s,r,2)):a===2&&$0(n,t,e,i,s,r):Da(Is(n),t,e,i,s,r,1);break}}}function W0(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&sa(s,o,r,l,a,c,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=iu(f,p,t,e,i),_=iu(x,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&sa(o,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&sa(o,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&sa(o,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&sa(o,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&ip(i,e,e.next,s)&&Na(i,s)&&Na(s,i)&&(t.push(i.i,e.i,s.i),Ua(e),Ua(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function $0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ig(a,o)){let l=np(a,o);a=Is(a,a.next),l=Is(l,l.next),Da(a,t,e,i,s,r,0),Da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Y0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=tp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort(Z0);for(let r=0;r<s.length;r++)e=j0(s[r],e);return e}function Z0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function j0(n,t){let e=J0(n,t);if(!e)return t;let i=np(e,n);return Is(i,i.next),Is(e,e.next)}function J0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ep(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Na(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&K0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function K0(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Q0(n,t,e,i){let s=n;do s.z===0&&(s.z=iu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function iu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function eg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ep(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function sa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&ep(n,t,e,i,s,r,a,o)}function ig(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ng(n,t)&&(Na(n,t)&&Na(t,n)&&sg(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Ar(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function ip(n,t,e,i){let s=Zo(Ie(n,t,e)),r=Zo(Ie(n,t,i)),a=Zo(Ie(e,i,n)),o=Zo(Ie(e,i,t));return!!(s!==r&&a!==o||s===0&&Yo(n,e,t)||r===0&&Yo(n,i,t)||a===0&&Yo(e,n,i)||o===0&&Yo(e,t,i))}function Yo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zo(n){return n>0?1:n<0?-1:0}function ng(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Na(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function np(n,t){let e=nu(n.i,n.x,n.y),i=nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function af(n,t,e,i){let s=nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var su=class{static triangulate(t,e,i=2){return V0(t,e,i)}},mr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];of(t),lf(i,t);let a=t.length;e.forEach(of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,lf(i,e[l]);let o=su.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function of(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function lf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fa=class n extends Ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ci=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),T=_+1+c*g;f.push(b,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ls=class n extends ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,p=new st;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,b=_,y=_+i+1,E=_+i+2,T=_+1;o.push(b,y,T),o.push(y,E,T)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ds=class n extends ue{constructor(t=new as([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;mr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];mr.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=mr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],b=_[0]+u,y=_[1]+u,E=_[2]+u;i.push(b,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ag(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function ag(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var bn=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],b=g/i,y=a+b*o,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let A=M/e,R=s+A*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+v,1-b),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],E=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(b,y,T),(g!==i-1||l<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cf(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function mi(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function og(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var $n={clone:Hs,merge:mi},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rr=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Te=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sl=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,o=2*e-i;break;case tu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,l=2*i-e;break;case tu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+b*a[l+E]+y*a[u+E];return r}},El=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Al=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends os{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],b=u[g+1],y=t*d+p*2,E=h[y],T=h[y+1],v=ug(i,e,_,E,s);r[p]=sp(v,x,b,T,m)}return r}};function sp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function hg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=hg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),jo(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;jo(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;jo(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&e0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function uf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=cl;var ls=class extends Ui{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ha;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(r,0,a,c-o,a,c,l);return r}},za=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Ui{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ha;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new Kt,df=new P,ff=new P,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new P,Ko=new di,mn=new P,Ha=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Ko,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jo,Ko,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new P,pf=new st,mf=new st,ui=class extends Ha{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ru=class extends Ba{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends Cr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Us=class extends Ha{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends Ba{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=-90,fr=1,Pr=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(dr,fr,t,e);s.layers=this.layers,this.add(s);let r=new ui(dr,fr,t,e);r.layers=this.layers,this.add(r);let a=new ui(dr,fr,t,e);a.layers=this.layers,this.add(a);let o=new ui(dr,fr,t,e);o.layers=this.layers,this.add(o);let l=new ui(dr,fr,t,e);l.layers=this.layers,this.add(l);let c=new ui(dr,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ul=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=dg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dg(){this._document.hidden===!1&&this.reset()}var Nu="\\[\\]\\.:\\/",fg=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",pg="[^"+Nu.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),vg=new RegExp("^"+mg+gg+xg+_g+"$"),yg=["material","materials","bones","map"],ou=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=ou;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Hu=class Hu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Hu.prototype.isMatrix2=!0;var lu=Hu;function Fu(n,t,e,i){let s=bg(i);switch(e){case yu:return n*t;case Ur:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case us:return n*t*2/s.components*s.byteLength;case Wl:return n*t*2/s.components*s.byteLength;case bu:return n*t*3/s.components*s.byteLength;case rn:return n*t*4/s.components*s.byteLength;case Xl:return n*t*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case ql:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Jl:case Ql:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case eo:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case io:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case pi:case gu:return{byteLength:1,components:1};case Nr:case xu:case Xe:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case sn:case Bl:case Wi:return{byteLength:4,components:1};case _u:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ap(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Eg(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,w1=`uniform sampler2D dfgLUT;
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
}`,T1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,t2=`uniform float size;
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
}`,e2=`uniform vec3 diffuse;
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
}`,i2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,s2=`uniform float rotation;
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
}`,r2=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:zg,bsdfs:kg,iridescence_fragment:Bg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:$g,color_pars_vertex:Yg,color_vertex:Zg,common:jg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:t1,emissivemap_pars_fragment:e1,colorspace_fragment:i1,colorspace_pars_fragment:n1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:a1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:_1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:h1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:x1,lights_toon_fragment:v1,lights_toon_pars_fragment:y1,lights_phong_fragment:b1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:w1,lights_fragment_begin:T1,lights_fragment_maps:E1,lights_fragment_end:A1,lightprobes_pars_fragment:R1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:I1,logdepthbuf_vertex:L1,map_fragment:D1,map_pars_fragment:N1,map_particle_fragment:U1,map_particle_pars_fragment:F1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:z1,morphinstance_vertex:k1,morphcolor_vertex:B1,morphnormal_vertex:H1,morphtarget_pars_vertex:G1,morphtarget_vertex:V1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:$1,normal_vertex:Y1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Q1,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:ix,project_vertex:nx,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:_x,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:bx,uv_pars_fragment:Mx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ex,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:zx,linedashed_frag:kx,meshbasic_vert:Bx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:$x,meshphong_vert:Yx,meshphong_frag:Zx,meshphysical_vert:jx,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:Qx,points_vert:t2,points_frag:e2,shadow_vert:i2,shadow_frag:n2,sprite_vert:s2,sprite_frag:r2},_t={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},wn={basic:{uniforms:mi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:mi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:mi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:mi([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:mi([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new at(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:mi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:mi([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:mi([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:mi([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:mi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:mi([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:mi([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:mi([_t.lights,_t.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};wn.physical={uniforms:mi([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Tc={r:0,b:0,g:0},a2=new Kt,Rp=new zt;Rp.set(-1,0,0,0,1,0,0,0,1);function o2(n,t,e,i,s,r){let a=new at(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(_){let b=!1,y=f(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,b){let y=f(b);y&&y.isCubeTexture?(c===void 0&&(c=new Xt(new Se(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Hs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==le,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xt(new Ci(2,2),new we({name:"BackgroundMaterial",uniforms:Hs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(Tc,Du(n)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function l2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,U,B,D,V){let q=!1,G=u(L,D,B,U);r!==G&&(r=G,c(r.object)),q=f(L,D,B,V),q&&p(L,D,B,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,U,B,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,U,B,D){let V=D.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let G=L.isInstancedMesh===!0?L.id:0,it=q[G];it===void 0&&(it={},q[G]=it);let X=it[B.id];X===void 0&&(X={},it[B.id]=X);let K=X[V];return K===void 0&&(K=d(l()),X[V]=K),K}function d(L){let U=[],B=[],D=[];for(let V=0;V<e;V++)U[V]=0,B[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,U,B,D){let V=r.attributes,q=U.attributes,G=0,it=B.getAttributes();for(let X in it)if(it[X].location>=0){let tt=V[X],Rt=q[X];if(Rt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),tt===void 0||tt.attribute!==Rt||Rt&&tt.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function p(L,U,B,D){let V={},q=U.attributes,G=0,it=B.getAttributes();for(let X in it)if(it[X].location>=0){let tt=q[X];tt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let Rt={};Rt.attribute=tt,tt&&tt.data&&(Rt.data=tt.data),V[X]=Rt,G++}r.attributes=V,r.attributesNum=G,r.index=D}function x(){let L=r.newAttributes;for(let U=0,B=L.length;U<B;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let B=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;B[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),V[L]!==U&&(n.vertexAttribDivisor(L,U),V[L]=U)}function _(){let L=r.newAttributes,U=r.enabledAttributes;for(let B=0,D=U.length;B<D;B++)U[B]!==L[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function b(L,U,B,D,V,q,G){G===!0?n.vertexAttribIPointer(L,U,B,V,q):n.vertexAttribPointer(L,U,B,D,V,q)}function y(L,U,B,D){x();let V=D.attributes,q=B.getAttributes(),G=U.defaultAttributeValues;for(let it in q){let X=q[it];if(X.location>=0){let K=V[it];if(K===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let tt=K.normalized,Rt=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let Z=Bt.buffer,vt=Bt.type,St=Bt.bytesPerElement,Nt=vt===n.INT||vt===n.UNSIGNED_INT||K.gpuType===Bl;if(K.isInterleavedBufferAttribute){let yt=K.data,Gt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Fe=K.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)g(X.location+Ft,yt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ft=0;Ft<X.locationSize;Ft++)b(X.location+Ft,Rt/X.locationSize,vt,tt,Gt*St,(Fe+Rt/X.locationSize*Ft)*St,Nt)}else{if(K.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt,K.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let yt=0;yt<X.locationSize;yt++)b(X.location+yt,Rt/X.locationSize,vt,tt,Rt*St,Rt/X.locationSize*yt*St,Nt)}}else if(G!==void 0){let tt=G[it];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(X.location,tt);break;case 3:n.vertexAttrib3fv(X.location,tt);break;case 4:n.vertexAttrib4fv(X.location,tt);break;default:n.vertexAttrib1fv(X.location,tt)}}}}_()}function E(){A();for(let L in i){let U=i[L];for(let B in U){let D=U[B];for(let V in D){let q=D[V];for(let G in q)h(q[G].object),delete q[G];delete D[V]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let B in U){let D=U[B];for(let V in D){let q=D[V];for(let G in q)h(q[G].object),delete q[G];delete D[V]}}delete i[L.id]}function v(L){for(let U in i){let B=i[U];for(let D in B){let V=B[D];if(V[L.id]===void 0)continue;let q=V[L.id];for(let G in q)h(q[G].object),delete q[G];delete V[L.id]}}}function M(L){for(let U in i){let B=i[U],D=L.isInstancedMesh===!0?L.id:0,V=B[D];if(V!==void 0){for(let q in V){let G=V[q];for(let it in G)h(G[it].object),delete G[it];delete V[q]}delete B[D],Object.keys(B).length===0&&delete i[U]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function c2(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==rn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==pi&&v!==Wi&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:T}}function u2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new tn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,b=_*4,y=g.clippingState||null;l.value=y,y=h(p,d,b,f);for(let E=0;E!==b;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ro=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Gn});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=ni),new Pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ap=256,d2=3,f2=20,Cp=256,Pp=16,p2=3,m2=new P,g2=new at,Ac=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Xt(new Se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=m2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(g2));let m=new Pr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,Cu(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===Dr?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=op(t,!1,!1),i=Math.log2(t)-d2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=op(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ks||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x2(),this._integrationMaterial=_2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-p2)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function op(n,t,e){return new ro(n,{minFilter:Vn,generateMipmaps:t,type:Xe,colorSpace:ua,depthBuffer:e})}function ao(n,t,e){return new we({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:si,blending:Gn,depthTest:!1,depthWrite:!1})}function x2(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function _2(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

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
	`)}function v2(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f2}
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
	`)}function lp(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ol||f===zl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ro(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ol||f===zl,x=f===ks||f===Dr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ac(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Ac(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ol?d.mapping=ks:f===zl&&(d.mapping=Dr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function b2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ra("WebGLRenderer: "+i+" extension not supported."),s}}}function M2(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?ya:va,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,A=0;M<_;M+=3){let R=v[M+0],L=v[M+1],U=v[M+2];E[A++]=R,E[A++]=L,E[A++]=L,E[A++]=U,E[A++]=U,E[A++]=R}}else{g=m.version;for(let v=0,M=0;v<_;v+=3){let A=v+0,R=v+1,L=v+2;E[M++]=A,E[M++]=R,E[M++]=R,E[M++]=L,E[M++]=L,E[M++]=A}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function S2(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T2(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*u),v=new ma(T,y,E,u);v.type=Wi,v.needsUpdate=!0;let M=b*4;for(let R=0;R<u;R++){let L=m[R],U=g[R],B=_[R],D=y*E*4*R;for(let V=0;V<L.count;V++){let q=V*M;f===!0&&(s.fromBufferAttribute(L,V),T[D+q+0]=s.x,T[D+q+1]=s.y,T[D+q+2]=s.z,T[D+q+3]=0),p===!0&&(s.fromBufferAttribute(U,V),T[D+q+4]=s.x,T[D+q+5]=s.y,T[D+q+6]=s.z,T[D+q+7]=0),x===!0&&(s.fromBufferAttribute(B,V),T[D+q+8]=s.x,T[D+q+9]=s.y,T[D+q+10]=s.z,T[D+q+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new st(y,E)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function E2(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var A2={[Wa]:"LINEAR_TONE_MAPPING",[Xa]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Ya]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[$a]:"CUSTOM_TONE_MAPPING"};function R2(n,t,e,i,s,r){let a=new Ue(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ue;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(h,u),f=new Us(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,b=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,v=a.height;b.length>0&&o===null&&(o=new Ue(T,v,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(T,v,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(A=>A.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Bn(T,v),r===!0&&(c.format=Wn,c.type=Bs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let A=0;A<b.length;A++){let R=b[A];R.setSize&&R.setSize(T,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Mn&&b.length===0)return!1;if(_=T,T!==null){let v=T.width,M=T.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Mn,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=g,m=!0;let v=a,M=o;for(let A=0;A<b.length;A++){let R=b[A];R.enabled!==!1&&(R.render(E,M,v,T),R.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},Zt.getTransfer(p)===le&&(u.defines.SRGB_TRANSFER="");let A=A2[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ip=new Mi,Lp=new Bn(1,1),Dp=new wa(1),Np=new ma,Up=new dl,Fp=new Sa,hp=[],up=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cc(n,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function P2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function L2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function D2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;pp.set(i),n.uniformMatrix2fv(this.addr,!1,pp),$e(e,i)}}function N2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),$e(e,i)}}function U2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),$e(e,i)}}function F2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function B2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function H2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function G2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function V2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Pc(n){return n.version===0&&(n.compareFunction=wu,n.needsUpdate=!0),n}function W2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pc(Lp):r=Ip,e.setTexture2D(t||r,s)}function X2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Up,s)}function q2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pc(Dp):r=Fp,e.setTextureCube(t||r,s)}function $2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Np,s)}function Y2(n){switch(n){case 5126:return C2;case 35664:return P2;case 35665:return I2;case 35666:return L2;case 35674:return D2;case 35675:return N2;case 35676:return U2;case 5124:case 35670:return F2;case 35667:case 35671:return O2;case 35668:case 35672:return z2;case 35669:case 35673:return k2;case 5125:return B2;case 36294:return H2;case 36295:return G2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return $2}}function Z2(n,t){n.uniform1fv(this.addr,t)}function j2(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function J2(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function K2(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function Q2(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function t_(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function e_(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function i_(n,t){n.uniform1iv(this.addr,t)}function n_(n,t){n.uniform2iv(this.addr,t)}function s_(n,t){n.uniform3iv(this.addr,t)}function r_(n,t){n.uniform4iv(this.addr,t)}function a_(n,t){n.uniform1uiv(this.addr,t)}function o_(n,t){n.uniform2uiv(this.addr,t)}function l_(n,t){n.uniform3uiv(this.addr,t)}function c_(n,t){n.uniform4uiv(this.addr,t)}function h_(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pc(Lp):a=Ip;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function u_(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Up,r[a])}function d_(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Pc(Dp):a=Fp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function f_(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Np,r[a])}function p_(n){switch(n){case 5126:return Z2;case 35664:return j2;case 35665:return J2;case 35666:return K2;case 35674:return Q2;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return i_;case 35667:case 35671:return n_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y2(e.type)}},Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function mp(n,t){n.seq.push(t),n.map[t.id]=t}function m_(n,t,e){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mp(e,c===void 0?new Wu(o,n,t):new Xu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new qu(o),mp(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);m_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var g_=37297,x_=0;function __(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xp=new zt;function v_(n){Zt._getMatrix(xp,Zt.workingColorSpace,n);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+__(n.getShaderSource(t),o)}else return r}function y_(n,t){let e=v_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[Wa]:"Linear",[Xa]:"Reinhard",[qa]:"Cineon",[zs]:"ACESFilmic",[Ya]:"AgX",[Za]:"Neutral",[$a]:"Custom"};function M_(n,t){let e=b_[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new P;function S_(){Zt.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function T_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function so(n){return n!==""}function vp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(n){return n.replace(A_,R_)}function R_(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(C_,P_)}function P_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var I_={[Fs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function L_(n){return I_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Dr]:"ENVMAP_MODE_REFRACTION"};function N_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[pu]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function F_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":U_[n.combine]||"ENVMAP_BLENDING_NONE"}function O_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=L_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(e),u=F_(e),d=w_(e),f=T_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),m.length>0&&(m+=`
`)):(x=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Mn?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=$u(a),a=vp(a,e),a=yp(a,e),o=$u(o),o=vp(o,e),o=yp(o,e),a=bp(a),o=bp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,b=g+m+o,y=gp(s,s.VERTEX_SHADER,_),E=gp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(E)||"",D=L.trim(),V=U.trim(),q=B.trim(),G=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,E);else{let X=_p(s,y,"vertex"),K=_p(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+K)}else D!==""?Lt("WebGLProgram: Program Info Log:",D):(V===""||q==="")&&(it=!1);it&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(E),v=new Fr(s,p),M=E_(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,g_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var z_=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zu(t),e.set(t,i)),i}},Zu=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function k_(n){return n===us||n===eo||n===io}function B_(n,t,e,i,s,r){let a=new ga,o=new Yu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,A,R,L,U){let B=R.fog,D=L.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,q),it=d[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Lt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=K!==void 0?K.length:0,Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let Bt,Z,vt,St;if(it){let xt=wn[it];Bt=xt.vertexShader,Z=xt.fragmentShader}else{Bt=v.vertexShader,Z=v.fragmentShader;let xt=o.getVertexShaderStage(v),fe=o.getFragmentShaderStage(v);o.update(v,xt,fe),vt=xt.id,St=fe.id}let Nt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,Ft=!!v.map,de=!!v.matcap,ge=!!G,te=ge&&G.isPMREMTexture===!0,ei=!!v.aoMap,Be=!!v.lightMap,Ri=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,pn=!!v.displacementMap,je=!!v.emissiveMap,zi=!!v.metalnessMap,ki=!!v.roughnessMap,Bi=v.anisotropy>0,F=v.clearcoat>0,Hi=v.diffuseRoughness>0,Ae=v.dispersion>0,Re=v.retroreflectivity>0,mt=v.iridescence>0,He=v.sheen>0,Ut=v.transmission>0,kt=Bi&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,S=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,et=Hi&&!!v.diffuseRoughnessMap,J=mt&&!!v.iridescenceMap,ot=mt&&!!v.iridescenceThicknessMap,dt=He&&!!v.sheenColorMap,$=He&&!!v.sheenRoughnessMap,Y=!!v.specularMap,ct=!!v.specularColorMap,I=!!v.specularIntensityMap,j=Ut&&!!v.transmissionMap,W=Ut&&!!v.thicknessMap,ht=!!v.gradientMap,rt=!!v.alphaMap,lt=v.alphaTest>0,Pt=!!v.alphaHash,qt=!!v.extensions,nt=Mn;v.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let It=te?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Vt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Bt,fragmentShader:Z,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:de,envMap:ge,envMapMode:ge&&G.mapping,envMapPMREM:te,envMapMaxLod:te?It.length-1:null,envMapSize:te?It[0].width:null,aoMap:ei,lightMap:Be,bumpMap:Ri,normalMap:Ce,displacementMap:pn,emissiveMap:je,normalMapObjectSpace:Ce&&v.normalMapType===Hf,normalMapTangentSpace:Ce&&v.normalMapType===Mc,packedNormalMap:Ce&&v.normalMapType===Mc&&k_(v.normalMap.format),metalnessMap:zi,roughnessMap:ki,anisotropy:Bi,anisotropyMap:kt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Hi,diffuseRoughnessMap:et,dispersion:Ae,retroreflection:Re,iridescence:mt,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:He,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:Y,specularColorMap:ct,specularIntensityMap:I,transmission:Ut,transmissionMap:j,thicknessMap:W,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:Pt,combine:v.combine,mapUv:Ft&&f(v.map.channel),aoMapUv:ei&&f(v.aoMap.channel),lightMapUv:Be&&f(v.lightMap.channel),bumpMapUv:Ri&&f(v.bumpMap.channel),normalMapUv:Ce&&f(v.normalMap.channel),displacementMapUv:pn&&f(v.displacementMap.channel),emissiveMapUv:je&&f(v.emissiveMap.channel),metalnessMapUv:zi&&f(v.metalnessMap.channel),roughnessMapUv:ki&&f(v.roughnessMap.channel),anisotropyMapUv:kt&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:Y&&f(v.specularMap.channel),specularColorMapUv:ct&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:W&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ce||Bi),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ft||rt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:je&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Le,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)M.push(A),M.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let M=d[v.type],A;if(M){let R=wn[M];A=$n.clone(R.uniforms)}else A=v.uniforms;return A}function b(v,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new O_(n,M,v,s),c.push(A),h.set(M,A)),A}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function H_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(d,f,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||G_),i.length>1&&i.sort(f||Sp),s.length>1&&s.sort(f||Sp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wp,n.set(i,[a])):s>=r.length?(a=new wp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function W_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new at};break;case"SpotLight":e={position:new P,direction:new P,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function X_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var q_=0;function $_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y_(n){let t=new W_,e=X_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Kt,a=new Kt;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,b=0,y=0,E=0,T=0,v=0,M=0,A=0,R=0;c.sort($_);for(let U=0,B=c.length;U<B;U++){let D=c[U],V=D.color,q=D.intensity,G=D.distance,it=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===us?it=D.shadow.map.texture:it=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*q,u+=V.g*q,d+=V.b*q;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],q);R++}else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,tt=e.get(D);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=it;let Rt=K.getViewportCount();for(let Bt=0;Bt<Rt;Bt++)i.sunShadowMatrix[x+Bt]=K.getMatrix(Bt),i.sunShadowCascade[x+Bt]=K._cascadeData[Bt];x+=Rt,p++}i.sun[f]=X,f++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,tt=e.get(D);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(V).multiplyScalar(q),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[_]=X;let K=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,K.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[_]=K.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=it,v++}_++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(V).multiplyScalar(q),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=X,b++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let K=D.shadow,tt=e.get(D);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=D.shadow.matrix,T++}i.point[g]=X,g++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(q),X.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=R,i.version=q_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Tp(n){let t=new Y_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tp(n),t.set(s,[o])):r>=a.length?(o=new Tp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`,K_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Q_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ep=new Kt,no=new P,Vu=new P;function tv(n,t,e){let i=new ss,s=new st,r=new st,a=new ye,o=new Sl,l=new wl,c={},h=e.maxTextureSize,u={[hs]:si,[si]:hs,[Le]:Le},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:j_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(T,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===_f&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Gn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=g!==this.type;B&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=T.length;D<V;D++){let q=T[D],G=q.shadow;if(G===void 0){Lt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ir){if(q.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ue(s.x,s.y,{format:us,type:Xe,minFilter:ni,magFilter:ni,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Bn(s.x,s.y,Wi),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=zn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ti,G.map.depthTexture.magFilter=ti}else q.isPointLight?(G.map=new ro(s.x),G.map.depthTexture=new wa(s.x,sn)):(G.map=new Ue(s.x,s.y),G.map.depthTexture=new Bn(s.x,s.y,sn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=zn,this.type===Fs?(G.map.depthTexture.compareFunction=X?Su:Mu,G.map.depthTexture.minFilter=ni,G.map.depthTexture.magFilter=ni):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ti,G.map.depthTexture.magFilter=ti);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,M);let tt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Rt=0;Rt<K;Rt++){let Bt=G.getCamera(Rt);if(q.isPointLight){let Z=G.camera,vt=G.matrix,St=q.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),no.setFromMatrixPosition(q.matrixWorld),Z.position.copy(no),Vu.copy(Z.position),Vu.add(K_[Rt]),Z.up.copy(Q_[Rt]),Z.lookAt(Vu),Z.updateMatrixWorld(),vt.makeTranslation(-no.x,-no.y,-no.z),Ep.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ep,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(Rt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=G.getFrustum(Rt),y(v,M,Bt,q,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Ir&&_(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,R,L)};function _(T,v){let M=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ue(s.x,s.y,{format:us,type:Xe}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,M,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,M,f,x,null)}function b(T,v,M,A){let R=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,B=v.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let V=D[B];V===void 0&&(V=R.clone(),D[B]=V,v.addEventListener("dispose",E)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,A===Ir?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=M}return R}function y(T,v,M,A,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let D=t.update(T),V=T.material;if(Array.isArray(V)){let q=D.groups;for(let G=0,it=q.length;G<it;G++){let X=q[G],K=V[X.materialIndex];if(K&&K.visible){let tt=b(T,K,A,L);T.onBeforeShadow(n,T,v,M,D,tt,X),n.renderBufferDirect(M,null,D,tt,T,X),T.onAfterShadow(n,T,v,M,D,tt,X)}}}else if(V.visible){let q=b(T,V,A,L);T.onBeforeShadow(n,T,v,M,D,q,null),n.renderBufferDirect(M,null,D,q,T,null),T.onAfterShadow(n,T,v,M,D,q,null)}}let B=T.children;for(let D=0,V=B.length;D<V;D++)y(B[D],v,M,A,R,L)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let A=c[M],R=T.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function ev(n,t){function e(){let I=!1,j=new ye,W=null,ht=new ye(0,0,0,0);return{setMask:function(rt){W!==rt&&!I&&(n.colorMask(rt,rt,rt,rt),W=rt)},setLocked:function(rt){I=rt},setClear:function(rt,lt,Pt,qt,nt){nt===!0&&(rt*=qt,lt*=qt,Pt*=qt),j.set(rt,lt,Pt,qt),ht.equals(j)===!1&&(n.clearColor(rt,lt,Pt,qt),ht.copy(j))},reset:function(){I=!1,W=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,W=null,ht=null,rt=null;return{setReversed:function(lt){if(j!==lt){let Pt=t.get("EXT_clip_control");lt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),j=lt;let qt=rt;rt=null,this.setClear(qt)}},getReversed:function(){return j},setTest:function(lt){lt?yt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(lt){W!==lt&&!I&&(n.depthMask(lt),W=lt)},setFunc:function(lt){if(j&&(lt=Jf[lt]),ht!==lt){switch(lt){case el:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case rl:n.depthFunc(n.GEQUAL);break;case al:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=lt}},setLocked:function(lt){I=lt},setClear:function(lt){rt!==lt&&(rt=lt,j&&(lt=1-lt),n.clearDepth(lt))},reset:function(){I=!1,W=null,ht=null,rt=null,j=!1}}}function s(){let I=!1,j=null,W=null,ht=null,rt=null,lt=null,Pt=null,qt=null,nt=null;return{setTest:function(It){I||(It?yt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(It){j!==It&&!I&&(n.stencilMask(It),j=It)},setFunc:function(It,Vt,xt){(W!==It||ht!==Vt||rt!==xt)&&(n.stencilFunc(It,Vt,xt),W=It,ht=Vt,rt=xt)},setOp:function(It,Vt,xt){(lt!==It||Pt!==Vt||qt!==xt)&&(n.stencilOp(It,Vt,xt),lt=It,Pt=Vt,qt=xt)},setLocked:function(It){I=It},setClear:function(It){nt!==It&&(n.clearStencil(It),nt=It)},reset:function(){I=!1,j=null,W=null,ht=null,rt=null,lt=null,Pt=null,qt=null,nt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,y=null,E=null,T=null,v=null,M=new at(0,0,0),A=0,R=!1,L=null,U=null,B=null,D=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=it>=2);let K=null,tt={},Rt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),Z=new ye().fromArray(Rt),vt=new ye().fromArray(Bt);function St(I,j,W,ht){let rt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(I,lt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<W;Pt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(j+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return lt}let Nt={};Nt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(gr),Ri(!1),Ce(cu),yt(n.CULL_FACE),ei(Gn);function yt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Fe(I,j){return d[I]!==j?(n.bindFramebuffer(I,j),d[I]=j,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ft(I,j){let W=p,ht=!1;if(I){W=f.get(j),W===void 0&&(W=[],f.set(j,W));let rt=I.textures;if(W.length!==rt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Pt=rt.length;lt<Pt;lt++)W[lt]=n.COLOR_ATTACHMENT0+lt;W.length=rt.length,ht=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,ht=!0);ht&&n.drawBuffers(W)}function de(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let ge={[Os]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[bf]:n.FUNC_REVERSE_SUBTRACT};ge[Mf]=n.MIN,ge[Sf]=n.MAX;let te={[wf]:n.ZERO,[Tf]:n.ONE,[Ef]:n.SRC_COLOR,[du]:n.SRC_ALPHA,[Lf]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[Rf]:n.DST_ALPHA,[Af]:n.ONE_MINUS_SRC_COLOR,[fu]:n.ONE_MINUS_SRC_ALPHA,[If]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function ei(I,j,W,ht,rt,lt,Pt,qt,nt,It){if(I===Gn){m===!0&&(Gt(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),I!==vf){if(I!==g||It!==R){if((_!==Os||E!==Os)&&(n.blendEquation(n.FUNC_ADD),_=Os,E=Os),It)switch(I){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hu:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}b=null,y=null,T=null,v=null,M.set(0,0,0),A=0,g=I,R=It}return}rt=rt||j,lt=lt||W,Pt=Pt||ht,(j!==_||rt!==E)&&(n.blendEquationSeparate(ge[j],ge[rt]),_=j,E=rt),(W!==b||ht!==y||lt!==T||Pt!==v)&&(n.blendFuncSeparate(te[W],te[ht],te[lt],te[Pt]),b=W,y=ht,T=lt,v=Pt),(qt.equals(M)===!1||nt!==A)&&(n.blendColor(qt.r,qt.g,qt.b,nt),M.copy(qt),A=nt),g=I,R=!1}function Be(I,j){I.side===Le?Gt(n.CULL_FACE):yt(n.CULL_FACE);let W=I.side===si;j&&(W=!W),Ri(W),I.blending===Lr&&I.transparent===!1?ei(Gn):ei(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ri(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function Ce(I){I!==gf?(yt(n.CULL_FACE),I!==U&&(I===cu?n.cullFace(n.BACK):I===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),U=I}function pn(I){I!==B&&(G&&n.lineWidth(I),B=I)}function je(I,j,W){I?(yt(n.POLYGON_OFFSET_FILL),(D!==j||V!==W)&&(D=j,V=W,a.getReversed()&&(j=-j,W=-W),n.polygonOffset(j,W))):Gt(n.POLYGON_OFFSET_FILL)}function zi(I){I?yt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ki(I){I===void 0&&(I=n.TEXTURE0+q-1),K!==I&&(n.activeTexture(I),K=I)}function Bi(I,j,W){W===void 0&&(K===null?W=n.TEXTURE0+q-1:W=K);let ht=tt[W];ht===void 0&&(ht={type:void 0,texture:void 0},tt[W]=ht),(ht.type!==I||ht.texture!==j)&&(K!==W&&(n.activeTexture(W),K=W),n.bindTexture(I,j||Nt[I]),ht.type=I,ht.texture=j)}function F(){let I=tt[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Hi(){try{n.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Re(){try{n.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function mt(){try{n.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function kt(){try{n.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function z(){try{n.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function et(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function J(I,j){u[I]!==j&&(n.pixelStorei(I,j),u[I]=j)}function ot(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function dt(I){vt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function $(I,j){let W=c.get(j);W===void 0&&(W=new WeakMap,c.set(j,W));let ht=W.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ht,ht),W.set(I,ht))}function Y(I,j,W){let rt=c.get(j).get(I);l[rt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,W),l[rt]=W)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,y=null,E=null,T=null,v=null,M=new at(0,0,0),A=0,R=!1,L=null,U=null,B=null,D=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Gt,bindFramebuffer:Fe,drawBuffers:Ft,useProgram:de,setBlending:ei,setMaterial:Be,setFlipSided:Ri,setCullFace:Ce,setLineWidth:pn,setPolygonOffset:je,setScissorTest:zi,activeTexture:ki,bindTexture:Bi,unbindTexture:F,compressedTexImage2D:Hi,compressedTexImage3D:Ae,texImage2D:S,texImage3D:z,pixelStorei:J,getParameter:et,updateUBOMapping:$,uniformBlockBinding:Y,texStorage2D:kt,texStorage3D:C,texSubImage2D:Re,texSubImage3D:mt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ut,scissor:ot,viewport:dt,reset:ct}}function iv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):fa("canvas")}function _(C,S,z){let et=1,J=kt(C);if((J.width>z||J.height>z)&&(et=z/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(et*J.width),dt=Math.floor(et*J.height);d===void 0&&(d=g(ot,dt));let $=S?g(ot,dt):d;return $.width=ot,$.height=dt,$.getContext("2d").drawImage(C,0,0,ot,dt),Lt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+dt+")."),$}else return"data"in C&&Lt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function b(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,z,et,J,ot=!1){if(C!==null){if(n[C]!==void 0)return n[C];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8),z===n.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),z===n.SHORT&&dt&&($=dt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),S===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8),z===n.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),z===n.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),z===n.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Y=ot?da:Zt.getTransfer(J);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Y===le?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),z===n.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,S){let z;return C?S===null||S===sn||S===Bs?z=n.DEPTH24_STENCIL8:S===Wi?z=n.DEPTH32F_STENCIL8:S===Nr&&(z=n.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===sn||S===Bs?z=n.DEPTH_COMPONENT24:S===Wi?z=n.DEPTH_COMPONENT32F:S===Nr&&(z=n.DEPTH_COMPONENT16),z}function M(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==ti&&C.minFilter!==ni?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function L(C){B(C.target)}function U(C){D(C.target)}function B(C){C.removeEventListener("dispose",L),R(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",U),R(C),it(C)}function V(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):B(S))}p.clear(),u.clear()}function q(C){let S=i.get(C);if(S.__webglInit===void 0)return;let z=C.source,et=f.get(z);if(et){let J=et[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(C),Object.keys(et).length===0&&f.delete(z)}i.remove(C)}function G(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let z=C.source,et=f.get(z);delete et[S.__cacheKey],a.memory.textures--}function it(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&B(z),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ot=0;ot<S.__webglFramebuffer[J].length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[J][ot]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=C.textures;for(let J=0,ot=et.length;J<ot;J++){let dt=i.get(et[J]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[J])}i.remove(C)}let X=0;function K(){X=0}function tt(){return X}function Rt(C){X=C}function Bt(){let C=X;return C>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function vt(C,S){let z=i.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let et=C.image;if(et===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function St(C,S){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Be(z,C,S);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Nt(C,S){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Be(z,C,S);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function yt(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Ri(z,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let Gt={[On]:n.REPEAT,[gn]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},Fe={[ti]:n.NEAREST,[kf]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},Ft={[Vf]:n.NEVER,[wu]:n.ALWAYS,[Wf]:n.LESS,[Mu]:n.LEQUAL,[Xf]:n.EQUAL,[Su]:n.GEQUAL,[qf]:n.GREATER,[$f]:n.NOTEQUAL};function de(C,S){if(S.type===Wi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ni||S.magFilter===kl||S.magFilter===ja||S.magFilter===Vn||S.minFilter===ni||S.minFilter===kl||S.minFilter===ja||S.minFilter===Vn)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Gt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Gt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Gt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Fe[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Fe[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ti||S.minFilter!==ja&&S.minFilter!==Vn||S.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ge(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),A(S));let et=S.source,J=f.get(et);J===void 0&&(J={},f.set(et,J));let ot=Z(S);if(ot!==C.__cacheKey){J[ot]===void 0&&(J[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[ot].usedTimes++;let dt=J[C.__cacheKey];dt!==void 0&&(J[C.__cacheKey].usedTimes--,dt.usedTimes===0&&G(S)),C.__cacheKey=ot,C.__webglTexture=J[ot].texture}return z}function te(C,S,z){return Math.floor(Math.floor(C/z)/S)}function ei(C,S,z,et){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,et,S.data);else{ot.sort((I,j)=>I.start-j.start);let dt=0;for(let I=1;I<ot.length;I++){let j=ot[dt],W=ot[I],ht=j.start+j.count,rt=te(W.start,S.width,4),lt=te(j.start,S.width,4);W.start<=ht+1&&rt===lt&&te(W.start+W.count-1,S.width,4)===rt?j.count=Math.max(j.count,W.start+W.count-j.start):(++dt,ot[dt]=W)}ot.length=dt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,j=ot.length;I<j;I++){let W=ot[I],ht=Math.floor(W.start/4),rt=Math.ceil(W.count/4),lt=ht%S.width,Pt=Math.floor(ht/S.width),qt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,lt,Pt,qt,nt,z,et,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Be(C,S,z){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);let J=ge(C,S),ot=S.source;e.bindTexture(et,C.__webglTexture,n.TEXTURE0+z);let dt=i.get(ot);if(ot.version!==dt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let nt=Zt.getPrimaries(Zt.workingColorSpace),It=S.colorSpace===Xn?null:Zt.getPrimaries(S.colorSpace),Vt=S.colorSpace===Xn||nt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=_(S.image,!1,s.maxTextureSize);Y=Ut(S,Y);let ct=r.convert(S.format,S.colorSpace),I=r.convert(S.type),j=T(S.internalFormat,ct,I,S.normalized,S.colorSpace,S.isVideoTexture);de(et,S);let W,ht=S.mipmaps,rt=S.isVideoTexture!==!0,lt=dt.__version===void 0||J===!0,Pt=ot.dataReady,qt=M(S,Y);if(S.isDepthTexture)j=v(S.format===Wn,S.type),lt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,j,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,j,Y.width,Y.height,0,ct,I,null));else if(S.isDataTexture)if(ht.length>0){rt&&lt&&e.texStorage2D(n.TEXTURE_2D,qt,j,ht[0].width,ht[0].height);for(let nt=0,It=ht.length;nt<It;nt++)W=ht[nt],rt?Pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,I,W.data):e.texImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,ct,I,W.data);S.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(n.TEXTURE_2D,qt,j,Y.width,Y.height),Pt&&ei(S,Y,ct,I)):e.texImage2D(n.TEXTURE_2D,0,j,Y.width,Y.height,0,ct,I,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,j,ht[0].width,ht[0].height,Y.depth);for(let nt=0,It=ht.length;nt<It;nt++)if(W=ht[nt],S.format!==rn)if(ct!==null)if(rt){if(Pt)if(S.layerUpdates.size>0){let Vt=Fu(W.width,W.height,S.format,S.type);for(let xt of S.layerUpdates){let fe=W.data.subarray(xt*Vt/W.data.BYTES_PER_ELEMENT,(xt+1)*Vt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,xt,W.width,W.height,1,ct,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,j,W.width,W.height,Y.depth,0,W.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,I,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,j,W.width,W.height,Y.depth,0,ct,I,W.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(n.TEXTURE_2D,qt,j,ht[0].width,ht[0].height);for(let nt=0,It=ht.length;nt<It;nt++)W=ht[nt],S.format!==rn?ct!==null?rt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,W.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,W.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,I,W.data):e.texImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,ct,I,W.data)}else if(S.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,j,Y.width,Y.height,Y.depth),Pt)if(S.layerUpdates.size>0){let nt=Fu(Y.width,Y.height,S.format,S.type);for(let It of S.layerUpdates){let Vt=Y.data.subarray(It*nt/Y.data.BYTES_PER_ELEMENT,(It+1)*nt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,Y.width,Y.height,1,ct,I,Vt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ct,I,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Y.width,Y.height,Y.depth,0,ct,I,Y.data);else if(S.isData3DTexture)rt?(lt&&e.texStorage3D(n.TEXTURE_3D,qt,j,Y.width,Y.height,Y.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ct,I,Y.data)):e.texImage3D(n.TEXTURE_3D,0,j,Y.width,Y.height,Y.depth,0,ct,I,Y.data);else if(S.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(n.TEXTURE_2D,qt,j,Y.width,Y.height);else{let nt=Y.width,It=Y.height;for(let Vt=0;Vt<qt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,j,nt,It,0,ct,I,null),nt>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Y.parentNode!==nt){nt.appendChild(Y),u.add(S),nt.onpaint=It=>{let Vt=It.changedElements;for(let xt of u)Vt.includes(xt.image)&&(xt.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let Vt=n.RGBA,xt=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Vt,xt,fe,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&lt){let nt=kt(ht[0]);e.texStorage2D(n.TEXTURE_2D,qt,j,nt.width,nt.height)}for(let nt=0,It=ht.length;nt<It;nt++)W=ht[nt],rt?Pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ct,I,W):e.texImage2D(n.TEXTURE_2D,nt,j,ct,I,W);S.generateMipmaps=!1}else if(rt){if(lt){let nt=kt(Y);e.texStorage2D(n.TEXTURE_2D,qt,j,nt.width,nt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,I,Y)}else e.texImage2D(n.TEXTURE_2D,0,j,ct,I,Y);b(S)&&S.mipmapsAutoUpdate===!0&&y(et),dt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ri(C,S,z){if(S.image.length!==6)return;let et=ge(C,S),J=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let ot=i.get(J);if(J.version!==ot.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let dt=Zt.getPrimaries(Zt.workingColorSpace),$=S.colorSpace===Xn?null:Zt.getPrimaries(S.colorSpace),Y=S.colorSpace===Xn||dt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ct=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,j=[];for(let xt=0;xt<6;xt++)!ct&&!I?j[xt]=_(S.image[xt],!0,s.maxCubemapSize):j[xt]=I?S.image[xt].image:S.image[xt],j[xt]=Ut(S,j[xt]);let W=j[0],ht=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),lt=T(S.internalFormat,ht,rt,S.normalized,S.colorSpace),Pt=S.isVideoTexture!==!0,qt=ot.__version===void 0||et===!0,nt=J.dataReady,It=M(S,W);de(n.TEXTURE_CUBE_MAP,S);let Vt;if(S.isDepthTexture){if(lt=v(S.format===Wn,S.type),qt)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,W.width,W.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,W.width,W.height,0,ht,rt,null)}else if(ct){Pt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,lt,W.width,W.height);for(let xt=0;xt<6;xt++){Vt=j[xt].mipmaps;for(let fe=0;fe<Vt.length;fe++){let Je=Vt[fe];S.format!==rn?ht!==null?Pt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe,0,0,Je.width,Je.height,ht,Je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe,lt,Je.width,Je.height,0,Je.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe,0,0,Je.width,Je.height,ht,rt,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe,lt,Je.width,Je.height,0,ht,rt,Je.data)}}}else{if(Vt=S.mipmaps,Pt&&qt){Vt.length>0&&It++;let xt=kt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,lt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(I){Pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,j[xt].width,j[xt].height,ht,rt,j[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,j[xt].width,j[xt].height,0,ht,rt,j[xt].data);for(let fe=0;fe<Vt.length;fe++){let Jn=Vt[fe].image[xt].image;Pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe+1,0,0,Jn.width,Jn.height,ht,rt,Jn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe+1,lt,Jn.width,Jn.height,0,ht,rt,Jn.data)}}else{Pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,rt,j[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,ht,rt,j[xt]);for(let fe=0;fe<Vt.length;fe++){let Je=Vt[fe];Pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe+1,0,0,ht,rt,Je.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,fe+1,lt,ht,rt,Je.image[xt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ot.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ce(C,S,z,et,J,ot){let dt=r.convert(z.format,z.colorSpace),$=r.convert(z.type),Y=T(z.internalFormat,dt,$,z.normalized,z.colorSpace),ct=i.get(S),I=i.get(z);if(I.__renderTarget=S,!ct.__hasExternalTextures){let j=Math.max(1,S.width>>ot),W=Math.max(1,S.height>>ot);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Y,j,W,S.depth,0,dt,$,null):e.texImage2D(J,ot,Y,j,W,0,dt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,J,I.__webglTexture,0,Re(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,J,I.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(C,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let et=S.depthTexture,J=et&&et.isDepthTexture?et.type:null,ot=v(S.stencilBuffer,J),dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),ot,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),ot,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ot,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,C)}else{let et=S.textures;for(let J=0;J<et.length;J++){let ot=et[J],dt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Y=T(ot.internalFormat,dt,$,ot.normalized,ot.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),Y,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(C,S,z){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);J.__renderTarget=S;let ot=et?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||ot.width!==S.width||ot.height!==S.height)&&(ot.width=S.width,ot.height=S.height,S.depthTexture.needsUpdate=!0),et?yt(S.depthTexture,0):vt(S.depthTexture,0);let dt=J.__webglTexture,$=Re(S),Y=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ct=S.depthTexture.format===Wn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===zn)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Y,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Y,dt,0);else if(S.depthTexture.format===Wn)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Y,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Y,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zi(C){let S=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=et}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)je(S.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?je(S.__webglFramebuffer[0],C,0):je(S.__webglFramebuffer,C,0);else if(z){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=n.createRenderbuffer(),pn(S.__webglDepthbuffer[et],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),pn(S.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ki(C,S,z){let et=i.get(C);S!==void 0&&Ce(et.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&zi(C)}function Bi(C){let S=C.texture,z=i.get(C),et=i.get(S);C.addEventListener("dispose",U),A(C);let J=C.textures,ot=C.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,a.memory.textures++),ot){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let Y=0;Y<S.mipmaps.length;Y++)z.__webglFramebuffer[$][Y]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let $=0,Y=J.length;$<Y;$++){let ct=i.get(J[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Y=J[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ct=r.convert(Y.format,Y.colorSpace),I=r.convert(Y.type),j=T(Y.internalFormat,ct,I,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),W=Re(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),pn(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),de(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ce(z.__webglFramebuffer[$][Y],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else Ce(z.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,Y=J.length;$<Y;$++){let ct=J[$],I=i.get(ct),j=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),de(j,ct),Ce(z.__webglFramebuffer,C,ct,n.COLOR_ATTACHMENT0+$,j,0),b(ct)&&y(j)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),de($,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ce(z.__webglFramebuffer[Y],C,S,n.COLOR_ATTACHMENT0,$,Y);else Ce(z.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,$,0);b(S)?y($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&zi(C)}function F(C){let S=C.textures;for(let z=0,et=S.length;z<et;z++){let J=S[z];if(b(J)&&J.mipmapsAutoUpdate===!0){let ot=E(C),dt=i.get(J).__webglTexture;e.bindTexture(ot,dt),y(ot),e.unbindTexture()}}}let Hi=[];function Ae(C){if(C.samples>0){if(mt(C)===!1){let S=C.textures,z=C.width,et=C.height,J=n.COLOR_BUFFER_BIT,ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),$=S.length>1;if($)for(let ct=0;ct<S.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<S.length;ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let I=i.get(S[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,z,et,0,0,z,et,J,n.NEAREST),l===!0&&(Hi.length=0,Hi.push(n.COLOR_ATTACHMENT0+ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hi.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Hi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<S.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let I=i.get(S[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Re(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ut(C,S){let z=C.colorSpace,et=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==ua&&z!==Xn&&(Zt.getTransfer(z)===le?(et!==rn||J!==pi)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",z)),S}function kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=Rt,this.setTexture2D=vt,this.setTexture2DArray=St,this.setTexture3D=Nt,this.setTextureCube=yt,this.rebindTextures=ki,this.setupRenderTarget=Bi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=zi,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=mt,this.dispose=V}function nv(n,t){function e(i,s=Xn){let r,a=Zt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gu)return n.BYTE;if(i===xu)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===sn)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Xe)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===bu)return n.RGB;if(i===rn)return n.RGBA;if(i===zn)return n.DEPTH_COMPONENT;if(i===Wn)return n.DEPTH_STENCIL;if(i===Ur)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===us)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===Ja||i===Ka||i===Qa||i===to)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===$l||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Jl||i===Kl||i===Ql||i===tc||i===eo||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Jl)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ql)return r.COMPRESSED_R11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eo)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===yc||i===io||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends xn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new ju,g={},_=e.getContextAttributes(),b=null,y=null,E=[],T=[],v=new st,M=null,A=null,R=new ui;R.viewport=new ye;let L=new ui;L.viewport=new ye;let U=[R,L],B=new Ul,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let vt=E[Z];return vt===void 0&&(vt=new br,E[Z]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Z){let vt=E[Z];return vt===void 0&&(vt=new br,E[Z]=vt),vt.getGripSpace()},this.getHand=function(Z){let vt=E[Z];return vt===void 0&&(vt=new br,E[Z]=vt),vt.getHandSpace()};function q(Z){let vt=T.indexOf(Z.inputSource);if(vt===-1)return;let St=E[vt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<E.length;Z++){let vt=T[Z];vt!==null&&(T[Z]=null,E[Z].disconnect(vt))}D=null,V=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Wn:zn,Nt=_.stencil?Bs:sn);let Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ue(d.textureWidth,d.textureHeight,{format:rn,type:pi,depthTexture:new Bn(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ue(f.framebufferWidth,f.framebufferHeight,{format:rn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let vt=0;vt<Z.removed.length;vt++){let St=Z.removed[vt],Nt=T.indexOf(St);Nt>=0&&(T[Nt]=null,E[Nt].disconnect(St))}for(let vt=0;vt<Z.added.length;vt++){let St=Z.added[vt],Nt=T.indexOf(St);if(Nt===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(St),Nt=Gt;break}else if(T[Gt]===null){T[Gt]=St,Nt=Gt;break}if(Nt===-1)break}let yt=E[Nt];yt&&yt.connect(St)}}function X(Z,vt){vt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(vt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let vt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),B.near=L.near=R.near=vt,B.far=L.far=R.far=St,(D!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,V=B.far),B.layers.mask=Z.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let Nt=Z.parent,yt=B.cameras;X(B,Nt);for(let Gt=0;Gt<yt.length;Gt++)X(yt[Gt],Nt);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,B,Nt)};function K(Z,vt,St){St===null?Z.matrix.copy(vt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(vt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(vt.projectionMatrix),Z.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return g[Z]};let tt=null;function Rt(Z,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;St.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let Ft=0;Ft<St.length;Ft++){let de=St[Ft],ge=null;if(f!==null)ge=f.getViewport(de);else{let ei=u.getViewSubImage(d,de);ge=ei.viewport,Ft===0&&(t.setRenderTargetTextures(y,ei.colorTexture,ei.depthStencilTexture),t.setRenderTarget(y))}let te=U[Ft];te===void 0&&(te=new ui,te.layers.enable(Ft),te.viewport=new ye,U[Ft]=te),te.matrix.fromArray(de.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(de.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ge.x,ge.y,ge.width,ge.height),Ft===0&&(B.matrix.copy(te.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(te)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ft=u.getDepthInformation(St[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ft=0;Ft<St.length;Ft++){let de=St[Ft].camera;if(de){let ge=g[de];ge||(ge=new Ta,g[de]=ge);let te=u.getCameraImage(de);ge.sourceTexture=te}}}}for(let St=0;St<E.length;St++){let Nt=T[St],yt=E[St];Nt!==null&&yt!==void 0&&yt.update(Nt,vt,c||a)}tt&&tt(Z,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Bt=new Ap;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},av=new Kt,Op=new zt;Op.set(-1,0,0,0,1,0,0,0,1);function ov(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Du(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===si&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===si&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Op),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,t,e,i){let s={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let b=n.createBuffer(),y=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,v=y.length;T<v;T++){let M=y[T];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],T,A,E);else h(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,E){if(d(_,b,y,E)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let A=0;A<v.length;A++){let R=v[A],L=x(R,!0);u(R,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function d(_,b,y,E){let T=_.value,v=b+"_"+y;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let M=E[v],A=!1;for(let R=0;R<T.length;R++)f(T[R],M,R)===!0&&(A=!0);return A}return f(T,E,v)}function f(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,E=16;for(let v=0,M=b.length;v<M;v++){let A=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,L=A.length;R<L;R++){let U=A[R],B=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(b[v])||Array.isArray(U.value),V=y;for(let G=0,it=B.length;G<it;G++){let X=B[G],K=x(X,D),tt=y%E,Rt=tt%K.boundary,Bt=tt+Rt;y+=Rt,Bt!==0&&E-Bt<K.storage&&(y+=E-Bt),G===0&&(V=y),y+=K.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let T=y%E;return T>0&&(y+=E-T),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function hv(){return Sn===null&&(Sn=new Rs(cv,16,16,us,Xe),Sn.name="DFG_LUT",Sn.minFilter=ni,Sn.magFilter=ni,Sn.wrapS=gn,Sn.wrapT=gn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Rc=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Xl,Wl,Vl]),g=new Set([pi,sn,Nr,Bs,Hl,Gl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,B=null,D=null,V=null;this._outputColorSpace=ke;let q=0,G=0,it=null,X=-1,K=null,tt=new ye,Rt=new ye,Bt=null,Z=new at(0),vt=0,St=e.width,Nt=e.height,yt=1,Gt=null,Fe=null,Ft=new ye(0,0,St,Nt),de=new ye(0,0,St,Nt),ge=!1,te=new ss,ei=new fl,Be=!1,Ri=!1,Ce=new Kt,pn=new P,je=new ye,zi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ki=!1;function Bi(){return it===null?yt:1}let F=i;function Hi(w,N){return e.getContext(w,N)}let Ae,Re,mt,He,Ut,kt,C,S,z,et,J,ot,dt,$,Y,ct,I,j,W,ht,rt,lt,Pt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let N="webgl2";if(F=Hi(N,w),F===null)throw Hi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(w){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+w.message),w}function qt(){Ae=new b2(F),Ae.init(),rt=new nv(F,Ae),Re=new h2(F,Ae,t,rt),mt=new ev(F,Ae),Re.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),B=F.createFramebuffer(),D=F.createFramebuffer(),V=F.createFramebuffer(),He=new w2(F),Ut=new H_,kt=new iv(F,Ae,mt,Ut,Re,rt,He),C=new y2(R),S=new Eg(F),lt=new l2(F,S),z=new M2(F,S,He,lt),et=new E2(F,z,S,lt,He),j=new T2(F,Re,kt),Y=new u2(Ut),J=new B_(R,C,Ae,Re,lt,Y),ot=new ov(R,Ut),dt=new V_,$=new Z_(Ae),I=new o2(R,C,mt,et,p,l),ct=new tv(R,et,Re),Pt=new lv(F,He,Re,mt),W=new c2(F,Ae,He),ht=new S2(F,Ae,He),He.programs=J.programs,R.capabilities=Re,R.extensions=Ae,R.properties=Ut,R.renderLists=dt,R.shadowMap=ct,R.state=mt,R.info=He}x!==pi&&(A=new R2(x,e.width,e.height,o,s,r));let nt=new Ju(R,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(w){w!==void 0&&(yt=w,this.setSize(St,Nt,!1))},this.getSize=function(w){return w.set(St,Nt)},this.setSize=function(w,N,H=!0){if(nt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=w,Nt=N,e.width=Math.floor(w*yt),e.height=Math.floor(N*yt),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(St*yt,Nt*yt).floor()},this.setDrawingBufferSize=function(w,N,H){St=w,Nt=N,yt=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===pi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(Ft)},this.setViewport=function(w,N,H,O){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,N,H,O),mt.viewport(tt.copy(Ft).multiplyScalar(Bi()).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,N,H,O){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,N,H,O),mt.scissor(Rt.copy(de).multiplyScalar(Bi()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){mt.setScissorTest(ge=w)},this.setOpaqueSort=function(w){Gt=w},this.setTransparentSort=function(w){Fe=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let O=0;if(w){let k=!1;if(it!==null){let ft=it.texture.format;k=m.has(ft)}if(k){let ft=it.texture.type,Mt=g.has(ft),ut=I.getClearColor(),bt=I.getClearAlpha(),Ct=ut.r,Ht=ut.g,ee=ut.b;Mt?(_[0]=Ct,_[1]=Ht,_[2]=ee,_[3]=bt,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=Ct,b[1]=Ht,b[2]=ee,b[3]=bt,F.clearBufferiv(F.COLOR,0,b))}else O|=F.COLOR_BUFFER_BIT}N&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I.dispose(),dt.dispose(),$.dispose(),kt.dispose(),Ut.dispose(),C.dispose(),et.dispose(),z.dispose(),lt.dispose(),Pt.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",xd),nt.removeEventListener("sessionend",_d),bs.stop()};function It(w){w.preventDefault(),pa("WebGLRenderer: Context Lost."),L=!0}function Vt(){pa("WebGLRenderer: Context Restored."),L=!1;let w=He.autoReset,N=ct.enabled,H=ct.autoUpdate,O=ct.needsUpdate,k=ct.type;qt(),He.autoReset=w,ct.enabled=N,ct.autoUpdate=H,ct.needsUpdate=O,ct.type=k}function xt(w){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){let N=w.target;N.removeEventListener("dispose",fe),Je(N)}function Je(w){Jn(w),Ut.remove(w)}function Jn(w){let N=Ut.get(w).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,O,k,ft){N===null&&(N=zi);let Mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ut=Zm(w,N,H,O,k);mt.setMaterial(O,Mt);let bt=H.index,Ct=1;if(O.wireframe===!0){if(bt=z.getWireframeAttribute(H),bt===void 0)return;Ct=2}let Ht=H.drawRange,ee=H.attributes.position,wt=Ht.start*Ct,ie=(Ht.start+Ht.count)*Ct;ft!==null&&(wt=Math.max(wt,ft.start*Ct),ie=Math.min(ie,(ft.start+ft.count)*Ct)),bt!==null?(wt=Math.max(wt,0),ie=Math.min(ie,bt.count)):ee!=null&&(wt=Math.max(wt,0),ie=Math.min(ie,ee.count));let Oe=ie-wt;if(Oe<0||Oe===1/0)return;lt.setup(k,O,ut,H,bt);let _e,xe=W;if(bt!==null&&(_e=S.get(bt),xe=ht,xe.setIndex(_e)),k.isMesh)O.wireframe===!0?(mt.setLineWidth(O.wireframeLinewidth*Bi()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(k.isLine){let oi=O.linewidth;oi===void 0&&(oi=1),mt.setLineWidth(oi*Bi()),k.isLineSegments?xe.setMode(F.LINES):k.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else k.isPoints?xe.setMode(F.POINTS):k.isSprite&&xe.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))xe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let oi=k._multiDrawStarts,Tt=k._multiDrawCounts,yi=k._multiDrawCount,ce=bt?S.get(bt).bytesPerElement:1,Ms=Ut.get(O).currentProgram.getUniforms();for(let li=0;li<yi;li++)Ms.setValue(F,"_gl_DrawID",li),xe.render(oi[li]/ce,Tt[li])}else if(k.isInstancedMesh)xe.renderInstances(wt,Oe,k.count);else if(H.isInstancedBufferGeometry){let oi=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Tt=Math.min(H.instanceCount,oi);xe.renderInstances(wt,Oe,Tt)}else xe.render(wt,Oe)};function gd(w,N,H,O){U!==null&&w.isNodeMaterial&&U.setObject(O,w),Be===!0&&Y.setState(w,H,!1),w.transparent===!0&&w.side===Le&&w.forceSinglePass===!1?(w.side=si,w.needsUpdate=!0,$r(w,N,O),w.side=hs,w.needsUpdate=!0,$r(w,N,O),w.side=Le):$r(w,N,O)}this.compile=function(w,N,H=null){H===null&&(H=w),U!==null&&U.renderStart(w,N,H),T=$.get(H),T.init(N),M.push(T),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ri=this.localClippingEnabled,Be=Y.init(this.clippingPlanes,Ri),Be===!0&&Y.setGlobalState(this.clippingPlanes,N),U!==null&&ct.render(T.state.shadowsArray,H,N);let O=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ut=ft[Mt];gd(ut,H,N,k),O.add(ut)}else gd(ft,H,N,k),O.add(ft)}),T=M.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(w,N,H=null){let O=this.compile(w,N,H);return new Promise(k=>{function ft(){if(O.forEach(function(Mt){let bt=Ut.get(Mt).currentProgram;(bt===void 0||bt.isReady())&&O.delete(Mt)}),O.size===0){k(w);return}setTimeout(ft,10)}Ae.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let wh=null;function $m(w){wh&&wh(w)}function xd(){bs.stop()}function _d(){bs.start()}let bs=new Ap;bs.setAnimationLoop($m),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(w){wh=w,nt.setAnimationLoop(w),w===null?bs.stop():bs.start()},nt.addEventListener("sessionstart",xd),nt.addEventListener("sessionend",_d),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,N);let H=nt.enabled===!0&&nt.isPresenting===!0,O=A!==null&&(it===null||H)&&A.begin(R,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,it),T=$.get(w,M.length),T.init(N),T.state.textureUnits=kt.getTextureUnits(),M.push(T),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ei.setFromArrayCamera(N):te.setFromProjectionMatrix(Ce,Vi,N.reversedDepth),Ri=this.localClippingEnabled,Be=Y.init(this.clippingPlanes,Ri),E=dt.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=R.xr.getDepthSensingMesh();Mt!==null&&Th(Mt,N,-1/0,R.sortObjects)}Th(w,N,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Gt,Fe),ki=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ki&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Y.beginShadows();let k=T.state.shadowsArray;if(ct.render(k,w,N),Be===!0&&Y.endShadows(),(O&&A.hasRenderPass())===!1){let Mt=E.opaque,ut=E.transmissive;if(T.setupLights(),N.isArrayCamera){let bt=N.cameras;if(ut.length>0)for(let Ct=0,Ht=bt.length;Ct<Ht;Ct++){let ee=bt[Ct];yd(Mt,ut,w,ee)}ki&&I.render(w);for(let Ct=0,Ht=bt.length;Ct<Ht;Ct++){let ee=bt[Ct];vd(E,w,ee,ee.viewport)}}else ut.length>0&&yd(Mt,ut,w,N),ki&&I.render(w),vd(E,w,N)}it!==null&&G===0&&(kt.updateMultisampleRenderTarget(it),kt.updateRenderTargetMipmap(it)),O&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),lt.resetDefaultState(),X=-1,K=null,M.pop(),M.length>0?(T=M[M.length-1],kt.setTextureUnits(T.state.textureUnits),Be===!0&&Y.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function Th(w,N,H,O){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Mt=N.isArrayCamera?ei:te;if(!w.frustumCulled||w.intersectsFrustum(Mt)){O&&je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let ut=et.update(w),bt=w.material;bt.visible&&E.push(w,ut,bt,H,je.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Mt=N.isArrayCamera?ei:te;if(!w.frustumCulled||w.intersectsFrustum(Mt)){let ut=et.update(w),bt=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),je.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),je.copy(ut.boundingSphere.center)),je.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(bt)){let Ct=ut.groups;for(let Ht=0,ee=Ct.length;Ht<ee;Ht++){let wt=Ct[Ht],ie=bt[wt.materialIndex];ie&&ie.visible&&E.push(w,ut,ie,H,je.z,wt,N)}}else bt.visible&&E.push(w,ut,bt,H,je.z,null,N)}}}let ft=w.children;for(let Mt=0,ut=ft.length;Mt<ut;Mt++)Th(ft[Mt],N,H,O)}function vd(w,N,H,O){let{opaque:k,transmissive:ft,transparent:Mt}=w;T.setupLightsView(H),Be===!0&&Y.setGlobalState(R.clippingPlanes,H),O&&mt.viewport(tt.copy(O)),k.length>0&&bo(k,N,H),ft.length>0&&bo(ft,N,H),Mt.length>0&&bo(Mt,N,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function yd(w,N,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let wt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new Ue(1,1,{generateMipmaps:!0,type:wt?Xe:pi,minFilter:Vn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ft=T.state.transmissionRenderTarget[O.id],Mt=O.viewport||tt;ft.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),bt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(Z),vt=R.getClearAlpha(),vt<1&&R.setClearColor(16777215,.5),R.clear(),ki&&I.render(H);let Ht=R.toneMapping;R.toneMapping=Mn;let ee=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Be===!0&&Y.setGlobalState(R.clippingPlanes,O),bo(w,H,O),kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ie=0,Oe=N.length;ie<Oe;ie++){let _e=N[ie],{object:xe,geometry:oi,material:Tt,group:yi}=_e;if(Tt.side===Le&&xe.layers.test(O.layers)){let ce=Tt.side;Tt.side=si,Tt.needsUpdate=!0,bd(xe,H,O,oi,Tt,yi),Tt.side=ce,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft))}R.setRenderTarget(ut,bt,Ct),R.setClearColor(Z,vt),ee!==void 0&&(O.viewport=ee),R.toneMapping=Ht}function bo(w,N,H){let O=N.isScene===!0?N.overrideMaterial:null;for(let k=0,ft=w.length;k<ft;k++){let Mt=w[k],{object:ut,geometry:bt,group:Ct}=Mt,Ht=Mt.material;Ht.allowOverride===!0&&O!==null&&(Ht=O),ut.layers.test(H.layers)&&bd(ut,N,H,bt,Ht,Ct)}}function bd(w,N,H,O,k,ft){U!==null&&k.isNodeMaterial&&U.setObject(w,k),w.onBeforeRender(R,N,H,O,k,ft),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(R,N,H,O,w,ft),k.transparent===!0&&k.side===Le&&k.forceSinglePass===!1?(k.side=si,k.needsUpdate=!0,R.renderBufferDirect(H,N,O,k,w,ft),k.side=hs,k.needsUpdate=!0,R.renderBufferDirect(H,N,O,k,w,ft),k.side=Le):R.renderBufferDirect(H,N,O,k,w,ft),w.onAfterRender(R,N,H,O,k,ft)}function Md(w){let N=0;for(let H of w)H.texture!==null&&N++;return N}function $r(w,N,H){N.isScene!==!0&&(N=zi);let O=Ut.get(w),k=T.state.lights,ft=T.state.shadowsArray,Mt=k.state.version,ut=J.getParameters(w,k.state,ft,N,H,T.state.lightProbeGridArray),bt=J.getProgramCacheKey(ut),Ct=O.programs;O.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,O.fog=N.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;O.envMap=C.get(w.envMap||O.environment,Ht),O.envMapRotation=O.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",fe),Ct=new Map,O.programs=Ct,O.programVariants=new Map);let ee=Ct.get(bt);if(ee!==void 0){if(O.currentProgram===ee&&O.lightsStateVersion===Mt)return wd(w,ut),ee}else ut.uniforms=J.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,H,ut),w.onBeforeCompile(ut,R),ee=J.acquireProgram(ut,bt),Ct.set(bt,ee),O.uniforms=ut.uniforms;let wt=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=Y.uniform),wd(w,ut),O.needsLights=Jm(w),O.lightsStateVersion=Mt,O.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.sunLights.value=k.state.sun,wt.sunLightShadows.value=k.state.sunShadow,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.sunShadowMatrix.value=k.state.sunShadowMatrix,wt.sunShadowCascade.value=k.state.sunShadowCascade,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=Md(T.state.lightProbeGridArray),O.currentProgram=ee,O.uniformsList=null,ee}function Ym(w,N,H,O,k){let ft=Ut.get(w),Mt=ft.currentProgram.id+","+O+","+k,ut=ft.programVariants.get(Mt);return ut===void 0?(ut=$r(w,N,H),ft.programVariants.set(Mt,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=O,ft.toneMapping=k),ut}function Sd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function wd(w,N){let H=Ut.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Zm(w,N,H,O,k){N.isScene!==!0&&(N=zi),kt.resetTextureUnits();let ft=N.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?N.environment:null,ut=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Zt.workingColorSpace,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ct=C.get(O.envMap||Mt,bt),Ht=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ee=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),wt=!!H.morphAttributes.position,ie=!!H.morphAttributes.normal,Oe=!!H.morphAttributes.color,_e=Mn;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(_e=R.toneMapping);let xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oi=xe!==void 0?xe.length:0,Tt=Ut.get(O),yi=T.state.lights;if(Be===!0&&(Ri===!0||w!==K)){let Pe=w===K&&O.id===X;Y.setState(O,w,Pe)}let ce=!1,Ms=!1;O.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==yi.state.version||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==Ct||O.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Y.numPlanes||Tt.numIntersection!==Y.numIntersection)||Tt.vertexAlphas!==Ht||Tt.vertexTangents!==ee||Tt.morphTargets!==wt||Tt.morphNormals!==ie||Tt.morphColors!==Oe||Tt.morphTargetsCount!==oi||Tt.numLightProbeGrids!==Md(T.state.lightProbeGridArray)?ce=!0:(Tt.outputColorSpace!==ut||Tt.toneMapping!==_e)&&(Ms=!0):(ce=!0,Tt.__version=O.version);let li=Tt.currentProgram;(ce===!0||Ms===!0)&&(li=Ms===!0?Ym(O,N,k,ut,_e):$r(O,N,k),U&&O.isNodeMaterial&&U.onUpdateProgram(O,li,Tt));let Mo=!1,Kn=!1,Ss=!1,re=li.getUniforms(),ii=Tt.uniforms;if(mt.useProgram(li.program)&&(Mo=!0,Kn=!0,Ss=!0),O.id!==X&&(X=O.id,Kn=!0),Mo||K!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",w.projectionMatrix),re.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ke=re.map.cameraPosition;Ke!==void 0&&Ke.setValue(F,pn.setFromMatrixPosition(w.matrixWorld)),Re.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&re.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Kn=!0,Ss=!0)}if(Tt.needsLights&&(yi.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",yi.state.sunShadowMap,kt),yi.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",yi.state.directionalShadowMap,kt),yi.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",yi.state.spotShadowMap,kt),yi.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",yi.state.pointShadowMap,kt)),k.isSkinnedMesh){re.setOptional(F,k,"bindMatrix"),re.setOptional(F,k,"bindMatrixInverse");let Pe=k.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),re.setValue(F,"boneTexture",Pe.boneTexture,kt))}k.isBatchedMesh&&(re.setOptional(F,k,"batchingTexture"),re.setValue(F,"batchingTexture",k._matricesTexture,kt),re.setOptional(F,k,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",k._indirectTexture,kt),re.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",k._colorsTexture,kt));let ji=H.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&j.update(k,H,li),(Kn||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,re.setValue(F,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=hv()),Kn){if(re.setValue(F,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&jm(ii,Ss),ft&&O.fog===!0&&ot.refreshFogUniforms(ii,ft),ot.refreshMaterialUniforms(ii,O,yt,Nt,T.state.transmissionRenderTarget[w.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Pe=y,Ke=0;for(let Cn of T.state.lightProbeGridArray)Cn.texture!==null&&(Pe.textures[Ke]=Cn.texture,Pe.min[Ke]=Cn.boundingBox.min,Pe.max[Ke]=Cn.boundingBox.max,Pe.resolution[Ke]=Cn.resolution,Ke++);for(let Cn in Pe)Pe[Cn].length=Ke;ii.probesSH.value=Pe.textures,ii.probesMin.value=Pe.min,ii.probesMax.value=Pe.max,ii.probesResolution.value=Pe.resolution}Fr.upload(F,Sd(Tt),ii,kt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Fr.upload(F,Sd(Tt),ii,kt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&re.setValue(F,"center",k.center),re.setValue(F,"modelViewMatrix",k.modelViewMatrix),re.setValue(F,"normalMatrix",k.normalMatrix),re.setValue(F,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){let Pe=O.uniformsGroups;for(let Ke=0,Cn=Pe.length;Ke<Cn;Ke++){let Ed=Pe[Ke];Pt.update(Ed,li),Pt.bind(Ed,li)}}return li}function jm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Jm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,N,H){let O=Ut.get(w);O.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=N,Ut.get(w.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let H=Ut.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){it=w,q=N,G=H;let O=null,k=!1,ft=!1;if(w){let ut=Ut.get(w);if(ut.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),tt.copy(w.viewport),Rt.copy(w.scissor),Bt=w.scissorTest,mt.viewport(tt),mt.scissor(Rt),mt.setScissorTest(Bt),X=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(ut.__hasExternalTextures)kt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Ut.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let bt=w.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Ct=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?O=Ct[N][H]:O=Ct[N],k=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?O=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?O=Ct[H]:O=Ct,tt.copy(w.viewport),Rt.copy(w.scissor),Bt=w.scissorTest}else tt.copy(Ft).multiplyScalar(yt).floor(),Rt.copy(de).multiplyScalar(yt).floor(),Bt=ge;if(H!==0&&(O=B),mt.bindFramebuffer(F.FRAMEBUFFER,O)&&mt.drawBuffers(w,O),mt.viewport(tt),mt.scissor(Rt),mt.setScissorTest(Bt),k){let ut=Ut.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,H)}else if(ft){let ut=N;for(let bt=0;bt<w.textures.length;bt++){let Ct=Ut.get(w.textures[bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+bt,Ct.__webglTexture,H,ut)}}else if(w!==null&&H!==0){let ut=Ut.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,H)}X=-1};function Td(w){let N=Ut.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Re.textureFormatReadable(w.format),N.__typeReadable=Re.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,H,O,k,ft,Mt,ut=0){if(!(w&&w.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt],Array.isArray(bt)&&(bt=bt[0])),bt){mt.bindFramebuffer(F.FRAMEBUFFER,bt);try{let Ct=w.textures[ut],Ht=Ct.format,ee=Ct.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let wt=Td(Ct);if(wt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-O&&H>=0&&H<=w.height-k&&F.readPixels(N,H,O,k,rt.convert(Ht),rt.convert(ee),ft)}finally{let Ct=it!==null?Ut.get(it).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,O,k,ft,Mt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt],Array.isArray(bt)&&(bt=bt[0])),bt)if(N>=0&&N<=w.width-O&&H>=0&&H<=w.height-k){mt.bindFramebuffer(F.FRAMEBUFFER,bt);let Ct=w.textures[ut],Ht=Ct.format,ee=Ct.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let wt=Td(Ct);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(N,H,O,k,rt.convert(Ht),rt.convert(ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Oe=it!==null?Ut.get(it).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Oe);let _e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jf(F,_e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ie),F.deleteSync(_e),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){let O=Math.pow(2,-H),k=Math.floor(w.image.width*O),ft=Math.floor(w.image.height*O),Mt=N!==null?N.x:0,ut=N!==null?N.y:0;kt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,Mt,ut,k,ft),mt.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,O=null,k=0,ft=0){let Mt,ut,bt,Ct,Ht,ee,wt,ie,Oe,_e=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(H!==null)Mt=H.max.x-H.min.x,ut=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Ht=H.min.y,ee=H.isBox3?H.min.z:0;else{let re=Math.pow(2,-k);Mt=Math.floor(_e.width*re),ut=Math.floor(_e.height*re),w.isDataArrayTexture?bt=_e.depth:w.isData3DTexture?bt=Math.floor(_e.depth*re):bt=1,Ct=0,Ht=0,ee=0}O!==null?(wt=O.x,ie=O.y,Oe=O.z):(wt=0,ie=0,Oe=0);let xe=rt.convert(N.format),oi=rt.convert(N.type),Tt;N.isData3DTexture?(kt.setTexture3D(N,0),Tt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Tt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Tt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let yi=mt.getParameter(F.UNPACK_ROW_LENGTH),ce=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ms=mt.getParameter(F.UNPACK_SKIP_PIXELS),li=mt.getParameter(F.UNPACK_SKIP_ROWS),Mo=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let Kn=w.isDataArrayTexture||w.isData3DTexture,Ss=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let re=Ut.get(w),ii=Ut.get(N),ji=Ut.get(re.__renderTarget),Pe=Ut.get(ii.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,ji.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ke=0;Ke<bt;Ke++)Kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,k,ee+Ke),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,ft,Oe+Ke)),F.blitFramebuffer(Ct,Ht,Ct+Mt,Ht+ut,wt,ie,wt+Mt,ie+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Ut.has(w)){let re=Ut.get(w),ii=Ut.get(N);mt.bindFramebuffer(F.READ_FRAMEBUFFER,D),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let ji=0;ji<bt;ji++)Kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,k,ee+ji):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,k),Ss?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ii.__webglTexture,ft,Oe+ji):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ii.__webglTexture,ft),k!==0?F.blitFramebuffer(Ct,Ht,Ct+Mt,Ht+ut,wt,ie,wt+Mt,ie+ut,F.COLOR_BUFFER_BIT,F.NEAREST):Ss?F.copyTexSubImage3D(Tt,ft,wt,ie,Oe+ji,Ct,Ht,Mt,ut):F.copyTexSubImage2D(Tt,ft,wt,ie,Ct,Ht,Mt,ut);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ss?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Tt,ft,wt,ie,Oe,Mt,ut,bt,xe,oi,_e.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,ft,wt,ie,Oe,Mt,ut,bt,xe,_e.data):F.texSubImage3D(Tt,ft,wt,ie,Oe,Mt,ut,bt,xe,oi,_e):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,wt,ie,Mt,ut,xe,oi,_e.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,wt,ie,_e.width,_e.height,xe,_e.data):F.texSubImage2D(F.TEXTURE_2D,ft,wt,ie,Mt,ut,xe,oi,_e);mt.pixelStorei(F.UNPACK_ROW_LENGTH,yi),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ms),mt.pixelStorei(F.UNPACK_SKIP_ROWS,li),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Mo),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){q=0,G=0,it=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uv=new Us(-1,1,1,-1,0,1),Ku=class extends ue{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},dv=new Ku,ds=class{constructor(t){this._mesh=new Xt(dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ic=class extends Fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oo=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lc=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ic(zr),this.copyPass.material.blending=Gn,this.timer=new Va}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oo!==void 0&&(a instanceof oo?i=!0:a instanceof Lc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nc=class extends Fi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new at}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var kr=class n extends Fi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new at(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,a,{type:Xe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ue(r,a,{type:Xe,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ue(r,a,{type:Xe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=zp;this.highPassUniforms=$n.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$n.clone(zr.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,premultipliedAlpha:!0,blending:wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new at,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new we({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};kr.BlurDirectionX=new st(1,0);kr.BlurDirectionY=new st(0,1);var lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Uc=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=$n.clone(lo.uniforms),this.material=new Rr({name:lo.name,uniforms:this.uniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var{lerp:Gs}=wc,gi=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let n=0;n<256;n++)gi[256+n]=gi[n];function Qu(n){return n*n*n*(n*(n*6-15)+10)}function fs(n,t,e,i){let s=n&15,r=s<8?t:e,a=s<4?e:s==12||s==14?t:i;return((s&1)==0?r:-r)+((s&2)==0?a:-a)}var Fc=class{noise(t,e,i){let s=Math.floor(t),r=Math.floor(e),a=Math.floor(i),o=s&255,l=r&255,c=a&255;t-=s,e-=r,i-=a;let h=t-1,u=e-1,d=i-1,f=Qu(t),p=Qu(e),x=Qu(i),m=gi[o]+l,g=gi[m]+c,_=gi[m+1]+c,b=gi[o+1]+l,y=gi[b]+c,E=gi[b+1]+c;return Gs(Gs(Gs(fs(gi[g],t,e,i),fs(gi[y],h,e,i),f),Gs(fs(gi[_],t,u,i),fs(gi[E],h,u,i),f),p),Gs(Gs(fs(gi[g+1],t,e,d),fs(gi[y+1],h,e,d),f),Gs(fs(gi[_+1],t,u,d),fs(gi[E+1],h,u,d),f),p),x)}};function xi(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Jt=(n,t,e)=>Math.min(e,Math.max(t,n)),Xi=(n,t,e)=>n+(t-n)*e,Ee=(n,t,e)=>{let i=Jt((e-n)/(t-n),0,1);return i*i*(3-2*i)},qi=(n,t,e,i)=>Xi(n,t,1-Math.exp(-e*i));function Br(n,t){return((t-n+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}function td(n,t,e){return n+Br(n,t)*e}var fv=new Fc;function pv(n,t,e=0){return fv.noise(n,e*17.13+3.7,t)}function co(n,t,e=4,i=0){let s=1,r=1,a=0,o=0;for(let l=0;l<e;l++)a+=s*pv(n*r,t*r,i+l),o+=s,s*=.5,r*=2;return a/o}var mv="٠١٢٣٤٥٦٧٨٩",pt=n=>String(n).replace(/\d/g,t=>mv[t]);function De(n,t=Math.random){let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}var gv=[[0,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24],[4.6,529722,1979240,11123967,.55,6651844,3748947,.9,1385806,1,.24],[5.5,1915512,15305308,16756858,.15,7571128,2894904,.9,8088192,.4,.42],[6,3828408,16757628,16757370,0,10137816,4866616,.95,13214862,.1,.6],[6.3,4554956,16763284,16761998,.7,11059428,5590080,1,13808796,0,.72],[7.4,4164576,16769720,16769200,2,12375807,7037520,1.05,14078660,0,.9],[9.5,2916326,12181759,16772820,2.7,13624575,8025184,1.1,12115190,0,1],[13,2586595,12904191,16775143,2.9,13953279,8288356,1.1,12574968,0,1],[16,3506652,13952754,16772556,2.7,13623542,8024156,1.05,13163754,0,.96],[17.3,4876968,16757611,16753246,1.6,12628160,6969928,1,14198148,0,.82],[18,3753866,15758922,16747088,0,9472180,3945528,.92,11563112,.15,.56],[18.5,1976934,12078930,11123967,.2,6449828,2368562,.9,5454940,.6,.36],[19.4,661048,2305122,11123967,.55,6651844,3748947,.9,1385806,1,.24],[24,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24]],Oc=gv.map(n=>({t:n[0],zen:new at(n[1]),hor:new at(n[2]),sun:new at(n[3]),li:n[4],hs:new at(n[5]),hg:new at(n[6]),hi:n[7],fog:new at(n[8]),stars:n[9],day:n[10]})),kp=new at(9081244),zc=1400,kc=class{constructor(t){this.scene=t,this.time=9.2,this.speed=.02,this.overcast=0,this.rain=0,this._overT=0,this._rainT=0,this._anim=null,this.sunDir=new P(0,1,0),this.moonDir=new P(0,-1,0),this.lightDir=new P(0,1,0),this.night=0,this.U={uTime:{value:0},uSunDir:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLightDir:{value:this.lightDir},uSunColor:{value:new at},uSunWarm:{value:new at(16769704)},uZenith:{value:new at},uHorizon:{value:new at},uFogColor:{value:new at},uFog:{value:new st(160,1e3)},uDay:{value:1},uStars:{value:0},uCloud:{value:.35},uOvercast:{value:0}};let e=new Xt(new bn(1500,40,20),new we({side:si,depthWrite:!1,fog:!1,uniforms:this.U,vertexShader:`
          varying vec3 vDir;
          void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
          uniform vec3 uZenith, uHorizon, uSunDir, uMoonDir, uSunWarm;
          uniform float uTime, uStars, uCloud, uOvercast, uDay;
          varying vec3 vDir;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float vnoise(vec2 p){
            vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
          }
          float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
          float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          void main(){
            vec3 d = normalize(vDir);
            float h = clamp(d.y, 0.0, 1.0);
            vec3 col = mix(uHorizon, uZenith, pow(h, 0.33));
            col = mix(col, uHorizon * 0.8, smoothstep(0.0, 0.3, -d.y));
            vec3 grey = vec3(0.46, 0.49, 0.55) * (0.3 + 0.7 * uDay);
            col = mix(col, grey, uOvercast * 0.75);

            float sunVis = smoothstep(-0.12, 0.02, uSunDir.y) * (1.0 - uOvercast * 0.85);
            float sd = max(dot(d, uSunDir), 0.0);
            col += uSunWarm * (pow(sd, 6.0) * 0.16 + pow(sd, 70.0) * 0.4) * sunVis;
            col += uSunWarm * smoothstep(0.9990, 0.9996, sd) * 7.0 * sunVis;

            float moonVis = smoothstep(-0.05, 0.1, uMoonDir.y) * (1.0 - smoothstep(-0.1, 0.05, uSunDir.y)) * (1.0 - uOvercast * 0.8);
            float md = dot(d, uMoonDir);
            float disc = smoothstep(0.9980, 0.9986, md);
            vec3 off = normalize(uMoonDir + vec3(0.04, 0.022, 0.0));
            float cut = smoothstep(0.9976, 0.9985, dot(d, off));
            float cres = clamp(disc - cut, 0.0, 1.0);
            col += vec3(1.0, 0.96, 0.82) * cres * 4.0 * moonVis;
            col += vec3(0.55, 0.65, 1.0) * pow(max(md, 0.0), 80.0) * 0.3 * moonVis;

            if (uStars > 0.01 && d.y > -0.05) {
              vec3 p = d * 170.0; vec3 ip = floor(p); vec3 fp = fract(p) - 0.5;
              float hs = hash3(ip);
              float st = step(0.986, hs) * (1.0 - smoothstep(0.04, 0.42, length(fp)));
              float tw = 0.65 + 0.35 * sin(uTime * 2.5 + hs * 300.0);
              col += vec3(1.0, 0.97, 0.9) * st * tw * uStars * 2.4 * smoothstep(-0.05, 0.2, d.y) * (1.0 - uOvercast);
            }

            if (d.y > 0.0) {
              vec2 uv = d.xz / (d.y + 0.14);
              uv = uv * 0.55 + vec2(uTime * 0.006, uTime * 0.003);
              float n = fbm(uv * 2.1);
              float cov = mix(0.64, 0.28, clamp(uCloud + uOvercast * 0.8, 0.0, 1.0));
              float c = smoothstep(cov, cov + 0.13, n) * smoothstep(0.0, 0.12, d.y);
              // Cooler shaded cores and a sunlit edge on the cloud bank.
              float edge = 1.0 - smoothstep(cov + 0.06, cov + 0.19, n);
              vec3 lit = mix(uHorizon, vec3(1.0), 0.42) * (0.76 + edge * 0.37);
              lit = mix(uHorizon * 0.53, lit, smoothstep(0.27, 0.92, uDay));
              lit += edge * uSunWarm * 0.28 * sunVis;
              lit += uSunWarm * pow(sd, 4.0) * 0.5 * sunVis;
              lit = mix(lit, grey * 0.85, uOvercast);
              col = mix(col, lit, c * 0.92);
            }
            gl_FragColor = vec4(col, 1.0);
          }`}));e.frustumCulled=!1,e.renderOrder=-10,this.dome=e,t.add(e),this.sun=new Ga(16777215,3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.left=-75,i.camera.right=75,i.camera.top=75,i.camera.bottom=-75,i.camera.near=1,i.camera.far=520,i.bias=-18e-5,i.normalBias=.13,i.radius=2.2,t.add(this.sun,this.sun.target),this.hemi=new ka(16777215,7829367,1),t.add(this.hemi),this.fog=new xa(12377333,160,1e3),t.fog=this.fog;let s=new Float32Array(zc*6);this._rainSeed=new Float32Array(zc*3);for(let a=0;a<zc;a++)this._rainSeed[a*3]=(Math.random()-.5)*70,this._rainSeed[a*3+1]=Math.random()*40,this._rainSeed[a*3+2]=(Math.random()-.5)*70;let r=new ue;r.setAttribute("position",new ve(s,3)),this.rainMesh=new Ps(r,new rs({color:12572415,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,t.add(this.rainMesh),this._s={zen:new at,hor:new at,sun:new at,hs:new at,hg:new at,fog:new at,li:1,hi:1,stars:0,day:1}}sample(t){let e=0;for(;e<Oc.length-2&&t>=Oc[e+1].t;)e++;let i=Oc[e],s=Oc[e+1],r=Jt((t-i.t)/(s.t-i.t),0,1),a=this._s;return a.zen.lerpColors(i.zen,s.zen,r),a.hor.lerpColors(i.hor,s.hor,r),a.sun.lerpColors(i.sun,s.sun,r),a.hs.lerpColors(i.hs,s.hs,r),a.hg.lerpColors(i.hg,s.hg,r),a.fog.lerpColors(i.fog,s.fog,r),a.li=Xi(i.li,s.li,r),a.hi=Xi(i.hi,s.hi,r),a.stars=Xi(i.stars,s.stars,r),a.day=Xi(i.day,s.day,r),a}setTime(t){this.time=(t%24+24)%24,this._anim=null}animateTo(t,e=2.5){return new Promise(i=>{let s=((t-this.time)%24+24)%24;if(s<.01){i();return}this._anim&&this._anim.res(),this._anim={from:this.time,delta:s,dur:e,e:0,res:i}})}setWeather(t){this._overT=t==="rain"?1:t==="cloudy"?.55:0,this._rainT=t==="rain"?1:0}update(t,e,i){if(this.U.uTime.value+=t,this._anim){let c=this._anim;c.e+=t;let h=Jt(c.e/c.dur,0,1),u=h*h*(3-2*h);this.time=(c.from+c.delta*u)%24,h>=1&&(this._anim=null,c.res())}else if(this.speed){let c=this.time>19.4||this.time<4.8?3:1;this.time=(this.time+this.speed*c*t)%24}this.overcast=Xi(this.overcast,this._overT,1-Math.exp(-.9*t)),this.rain=Xi(this.rain,this._rainT,1-Math.exp(-.9*t));let s=this.sample(this.time),r=(this.time-6)/12*Math.PI;this.sunDir.set(Math.cos(r),Math.sin(r)*.9,Math.sin(r)*.38+.14).normalize(),this.moonDir.set(Math.cos(r+Math.PI)*.8,Math.sin(r+Math.PI)*.9,Math.sin(r+Math.PI)*.3-.3).normalize(),this.lightDir.copy(this.sunDir.y>0?this.sunDir:this.moonDir),this.lightDir.y<.16&&(this.lightDir.y=.16,this.lightDir.normalize()),this.night=1-Ee(.25,.7,s.day);let a=this.U,o=this.overcast;a.uZenith.value.copy(s.zen).multiplyScalar(.68),a.uHorizon.value.copy(s.hor),a.uSunColor.value.copy(s.sun).multiplyScalar(1-o*.8),a.uDay.value=s.day*(1-o*.25),a.uStars.value=s.stars,a.uOvercast.value=o,a.uFogColor.value.copy(s.fog).lerp(kp,o*.6).multiplyScalar(1-o*.15*(1-s.day));let l=1+Math.max(0,(e?e.position.y:0)-30)/110;if(a.uFog.value.set(Xi(26,12,o)*l,Xi(475,245,o)*l),this.fog.color.copy(a.uFogColor.value),this.fog.near=a.uFog.value.x,this.fog.far=a.uFog.value.y,this.sun.color.copy(s.sun),this.sun.intensity=s.li*(1-o*.7),this.sun.position.copy(i).addScaledVector(this.lightDir,240),this.sun.target.position.copy(i),this.hemi.color.copy(s.hs).lerp(kp,o*.5),this.hemi.groundColor.copy(s.hg).multiplyScalar(1.28),this.hemi.intensity=s.hi*(1.4+.65*this.night)*(1-o*.12),this.dome.position.copy(e.position),this.rain>.02){this.rainMesh.visible=!0,this.rainMesh.material.opacity=.55*this.rain;let c=this.rainMesh.geometry.attributes.position.array,h=this._rainSeed,u=e.position.x,d=e.position.y,f=e.position.z,p=this.U.uTime.value;for(let x=0;x<zc;x++){let m=u+h[x*3],g=f+h[x*3+2],_=d+22-(h[x*3+1]+p*34)%40,b=x*6;c[b]=m,c[b+1]=_,c[b+2]=g,c[b+3]=m+.12,c[b+4]=_-.9,c[b+5]=g}this.rainMesh.geometry.attributes.position.needsUpdate=!0}else this.rainMesh.visible=!1}};function Bc(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Bp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ve(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Hc=new Kt,Gc=new di,Vc=new Si,Hp=new P,Gp=new P,Wc=new at,ed={value:0},At=class{constructor(){this.parts=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let d=t.index?t.toNonIndexed():t.clone();t.dispose(),Vc.set(a,o,l),Gc.setFromEuler(Vc),Hc.compose(Hp.set(i,s,r),Gc,Gp.set(c,h,u)),d.applyMatrix4(Hc),Wc.set(e);let f=d.attributes.position.count,p=new Float32Array(f*3);for(let x=0;x<f;x++)p[x*3]=Wc.r,p[x*3+1]=Wc.g,p[x*3+2]=Wc.b;d.setAttribute("color",new ve(p,3));for(let x of Object.keys(d.attributes))x!=="position"&&x!=="normal"&&x!=="color"&&d.deleteAttribute(x);return d.attributes.normal||d.computeVertexNormals(),this.parts.push(d),this}box(t,e,i,s,r=0,a=0,o=0,l=0){return this.add(new Se(t,e,i),s,r,a,o,0,l,0)}cyl(t,e,i,s,r=0,a=0,o=0,l=10,c=!1){return this.add(new Ve(t,e,i,l,1,c),s,r,a,o)}sphere(t,e,i=0,s=0,r=0,a=1,o=1,l=1,c=12,h=8){return this.add(new bn(t,c,h),e,i,s,r,0,0,0,a,o,l)}dome(t,e,i=0,s=0,r=0,a=1,o=18){return this.add(new bn(t,o,9,0,Math.PI*2,0,Math.PI/2),e,i,s,r,0,0,0,1,a,1)}cone(t,e,i,s=0,r=0,a=0,o=10){return this.add(new We(t,e,o),i,s,r,a)}torus(t,e,i,s=0,r=0,a=0,o=Math.PI/2,l=24,c=Math.PI*2,h=0,u=0){return this.add(new Oa(t,e,6,l,c),i,s,r,a,o,h,u)}archTop(t,e,i,s,r,a,o=0){let l=new Ve(t/2,t/2,e,14,1,!1,0,Math.PI);return l.rotateX(Math.PI/2),l.rotateZ(Math.PI/2),this.add(l,i,s,r,a,0,o,0)}arch(t,e,i,s,r,a,o=0,l=.12){return this.add(new Se(t,e,l),i,s,r+e/2,a,0,o,0),this.archTop(t,l,i,s,r+e,a,o)}merge(t,e=0,i=0,s=0,r=0,a=1){let o=t.clone();return Vc.set(0,r,0),Gc.setFromEuler(Vc),Hc.compose(Hp.set(e,i,s),Gc,Gp.set(a,a,a)),o.applyMatrix4(Hc),this.parts.push(o),this}get empty(){return this.parts.length===0}geometry(){let t=Bc(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t.computeBoundingSphere(),t}mesh(t,e=!0){let i=new Xt(this.geometry(),t);return i.castShadow=e,i.receiveShadow=e,i}},ae={flat:new Te({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),smooth:new Te({vertexColors:!0,roughness:.7,metalness:0}),double:new Te({vertexColors:!0,roughness:.9,flatShading:!0,side:Le}),gold:new Te({color:15251530,roughness:.35,metalness:.35,emissive:4862464,emissiveIntensity:.6})};function qc(n=1){let t=new fi({vertexColors:!0,toneMapped:!1});return t.color.setScalar(n),t}function Vp(n,t=0,e=.02){return n.customProgramCacheKey=()=>`wind:${t}:${e}`,n.onBeforeCompile=i=>{i.uniforms.uWind=ed,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       #ifdef USE_INSTANCING
         float wph = instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17;
       #else
         float wph = 0.0;
       #endif
       float wamt = max(position.y - ${t.toFixed(2)}, 0.0) * ${e.toFixed(4)};
       transformed.x += sin(uWind * 1.3 + wph + position.y * 0.35) * wamt;
       transformed.z += cos(uWind * 1.1 + wph * 1.3) * wamt * 0.7;`)},n}function Yn(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,n,t);let a=new kn(s);return a.colorSpace=ke,a.anisotropy=8,i.repeat&&(a.wrapS=a.wrapT=On,a.repeat.set(i.repeat[0],i.repeat[1])),a}function Wp(n=[160,160]){return Yn(256,256,(t,e,i)=>{let s=t.createImageData(e,i);for(let r=0;r<e*i;r++){let a=205+Math.random()*50;s.data[r*4]=a,s.data[r*4+1]=a,s.data[r*4+2]=a,s.data[r*4+3]=255}t.putImageData(s,0,0);for(let r=0;r<260;r++){let a=Math.random()<.5?255:170;t.fillStyle=`rgba(${a},${a},${a},.22)`,t.beginPath(),t.arc(Math.random()*e,Math.random()*i,1+Math.random()*3.5,0,7),t.fill()}},{repeat:n})}function Xp(n=!1){return Yn(512,512,(t,e,i)=>{t.fillStyle="#0b0b0e",t.fillRect(0,0,e,i),t.strokeStyle="rgba(60,60,70,.35)",t.lineWidth=1;for(let a=0;a<e;a+=6)t.beginPath(),t.moveTo(a,0),t.lineTo(a,i),t.stroke();let s=i*.24,r=i*.13;t.fillStyle="#17130a",t.fillRect(0,s,e,r),t.fillStyle="#d9a93a",t.fillRect(0,s,e,5),t.fillRect(0,s+r-5,e,5),t.strokeStyle="#e8bd55",t.lineWidth=3;for(let a=0;a<4;a++){let o=a*(e/4)+14,l=e/4-28,c=s+14,h=r-28;t.beginPath(),t.roundRect(o,c,l,h,h/2),t.stroke(),t.fillStyle="#e8bd55";for(let u=0;u<5;u++)t.beginPath(),t.ellipse(o+l*(.14+u*.18),c+h/2,8,h*.28,u%2?.5:-.5,0,7),t.fill()}t.fillStyle="#c99a30";for(let a=0;a<4;a++){let o=(a+.5)*(e/4),l=s+r+44;t.save(),t.translate(o,l),t.rotate(Math.PI/4),t.fillRect(-15,-15,30,30),t.restore(),t.fillStyle="#0b0b0e",t.beginPath(),t.arc(o,l,8,0,7),t.fill(),t.fillStyle="#c99a30"}if(n){let a=e*.1,o=e*.2,l=i*.58,c=i*.27;t.fillStyle="#e2b246",t.fillRect(a-6,l-6,o+12,c+12),t.fillStyle="#f3d27a",t.fillRect(a,l,o,c),t.strokeStyle="#a97a1c",t.lineWidth=3,t.strokeRect(a+6,l+6,o/2-9,c-12),t.strokeRect(a+o/2+3,l+6,o/2-9,c-12);for(let h=0;h<4;h++)t.strokeRect(a+14,l+16+h*(c/4.4),o/2-25,c/6),t.strokeRect(a+o/2+11,l+16+h*(c/4.4),o/2-25,c/6)}})}var Xc=null;function Vs(){return Xc||(Xc=Yn(128,128,(n,t,e)=>{let i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.55)"),i.addColorStop(.6,"rgba(255,255,255,.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),Xc)}var id={value:0},xv='"Cairo","Segoe UI",Tahoma,sans-serif',_v='"Amiri","Cairo","Segoe UI",serif';function vv(n,t,e){let i=[];for(let s of String(t).split(`
`)){let r=s.split(" "),a="";for(let o of r){let l=a?a+" "+o:o;n.measureText(l).width>e&&a?(i.push(a),a=o):a=l}i.push(a)}return i}function yv(n,t,e){let i=e.size||44,s=e.pad??20,r=`${e.weight||800} ${i}px ${e.quran?_v:xv}`,a=n.getContext("2d",{willReadFrequently:!0});a.font=r;let o=vv(a,t,e.maxWidth||680),l=0;for(let h of o)l=Math.max(l,a.measureText(h).width);let c=i*1.5;return n.width=Math.ceil(l+s*2+8),n.height=Math.ceil(o.length*c+s*2),a.font=r,a.direction="rtl",a.textAlign="center",a.textBaseline="middle",e.plain?(a.shadowColor=e.shadow||"rgba(0,0,0,.85)",a.shadowBlur=12):(a.fillStyle=e.bg||"rgba(8,20,48,.84)",a.beginPath(),a.roundRect(3,3,n.width-6,n.height-6,e.radius??26),a.fill(),a.lineWidth=4,a.strokeStyle=e.border||"#e9b949",a.stroke()),a.fillStyle=e.color||"#ffffff",o.forEach((h,u)=>a.fillText(h,n.width/2,s+c*(u+.5))),{w:n.width,h:n.height}}function qp(n){return Ee(2.5,6,n)}function ps(n,t={}){let e=document.createElement("canvas"),i=new kn(e);i.colorSpace=ke;let s=new nn({map:i,transparent:!0,depthWrite:!1,fog:!1}),r=new yn(s);return r.setText=(a,o)=>{o&&Object.assign(t,o),r.userData.text=a;let{w:l,h:c}=yv(e,a,t);i.dispose(),i.needsUpdate=!0;let h=(t.scale||1)/100;r.scale.set(l*h,c*h,1)},r.setText(n),r.renderOrder=20,r}var Tn=3500,$c=class{constructor(t){this.n=0,this.pos=new Float32Array(Tn*3),this.col=new Float32Array(Tn*3),this.siz=new Float32Array(Tn),this.vel=new Float32Array(Tn*3),this.base=new Float32Array(Tn*3),this.life=new Float32Array(Tn),this.max=new Float32Array(Tn),this.grav=new Float32Array(Tn),this.bsize=new Float32Array(Tn);let e=new ue;e.setAttribute("position",new ve(this.pos,3)),e.setAttribute("aColor",new ve(this.col,3)),e.setAttribute("aSize",new ve(this.siz,1)),this.scale={value:600};let i=new we({transparent:!0,depthWrite:!1,blending:wi,uniforms:{uScale:this.scale},vertexShader:`
        attribute vec3 aColor; attribute float aSize; uniform float uScale; varying vec3 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying vec3 vC;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * a * 1.6, a); }`});this.points=new Ma(e,i),this.points.frustumCulled=!1,this.points.renderOrder=30,e.setDrawRange(0,0),t.add(this.points),this._c=new at}emit(t,e,i,s,r,a,o,l=1,c=.3,h=0){if(this.n>=Tn)return;let u=this.n++;this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=s,this.vel[u*3+1]=r,this.vel[u*3+2]=a,this._c.set(o),this.base[u*3]=this._c.r,this.base[u*3+1]=this._c.g,this.base[u*3+2]=this._c.b,this.life[u]=l,this.max[u]=l,this.grav[u]=h,this.bsize[u]=c}burst(t,e,i=30,s=4,r=1,a=.35,o=4){for(let l=0;l<i;l++){let c=Math.random()*Math.PI*2,h=Math.acos(Math.random()*2-1),u=s*(.4+Math.random()*.8);this.emit(t.x,t.y,t.z,Math.sin(h)*Math.cos(c)*u,Math.abs(Math.cos(h))*u*1.1,Math.sin(h)*Math.sin(c)*u,e,r*(.6+Math.random()*.7),a*(.6+Math.random()*.8),o)}}fountain(t,e,i=120,s=14){for(let r=0;r<i;r++){let a=Math.random()*Math.PI*2,o=Math.random()*2.2;this.emit(t.x+Math.cos(a)*o,t.y+Math.random()*1.5,t.z+Math.sin(a)*o,Math.cos(a)*(1+Math.random()*2.5),s*(.5+Math.random()*.7),Math.sin(a)*(1+Math.random()*2.5),e[r%e.length],1.6+Math.random()*1.4,.35+Math.random()*.45,9)}}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){let a=--this.n;if(e!==a){for(let o=0;o<3;o++)this.pos[e*3+o]=this.pos[a*3+o],this.vel[e*3+o]=this.vel[a*3+o],this.base[e*3+o]=this.base[a*3+o];this.life[e]=this.life[a],this.max[e]=this.max[a],this.grav[e]=this.grav[a],this.bsize[e]=this.bsize[a]}continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.max[e],r=Math.min(1,s*2.2);this.col[e*3]=this.base[e*3]*r,this.col[e*3+1]=this.base[e*3+1]*r,this.col[e*3+2]=this.base[e*3+2]*r,this.siz[e]=this.bsize[e]*(.5+.5*s),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=!0,i.attributes.aColor.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0}};function Yc(n,t=70,e=1.1){let i=new Ve(e*.55,e,t,16,1,!0);i.translate(0,t/2,0);let s=new we({transparent:!0,depthWrite:!1,blending:wi,side:Le,uniforms:{uColor:{value:new at(n)},uTime:id,uAlpha:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uAlpha; varying vec2 vUv;
      void main(){
        float a = pow(1.0 - vUv.y, 1.7);
        a *= 0.6 + 0.22 * sin(vUv.y * 34.0 - uTime * 2.6);
        gl_FragColor = vec4(uColor * 1.5, a * uAlpha * 0.7);
      }`}),r=new Xt(i,s);return r.renderOrder=25,r}function Zc(n=16766042,t=2.4,e=40){let i=new Me,s=new Ls(t*.78,t,48);s.rotateX(-Math.PI/2);let r=new fi({color:n,transparent:!0,opacity:.9,blending:wi,depthWrite:!1,side:Le,toneMapped:!1}),a=new Xt(s,r);a.position.y=.12;let o=new Hn(t*.78,40);o.rotateX(-Math.PI/2);let l=new Xt(o,new fi({color:n,transparent:!0,opacity:.16,blending:wi,depthWrite:!1,toneMapped:!1}));l.position.y=.1;let c=Yc(n,e,t*.42),h=new Xt(new We(.5,1.1,4),new fi({color:n,toneMapped:!1}));return h.rotation.x=Math.PI,i.add(a,l,c,h),i.userData.setColor=u=>{r.color.set(u),l.material.color.set(u),c.material.uniforms.uColor.value.set(u),h.material.color.set(u)},i.userData.update=u=>{let d=1+Math.sin(u*3)*.07;a.scale.set(d,1,d),h.position.y=3.6+Math.sin(u*2.4)*.35,h.rotation.y=u*1.5},i.userData.update(0),i}function $p(n=16766042,t=.45,e=null,i={}){let s=new Me,r=new at(n),a=new Xt(new Fa(t,2),new fi({color:r.clone().multiplyScalar(1.7),toneMapped:!1})),o=new yn(new nn({map:Vs(),color:r,transparent:!0,blending:wi,depthWrite:!1,fog:!1}));if(o.scale.setScalar(t*6),s.add(a,o),s.userData.core=a,s.userData.halo=o,e){let l=ps(e,{scale:.85,...i});l.position.y=t+.35+l.scale.y/2,s.add(l),s.userData.label=l}return s}var bv=new Set(Object.values(ae));function Yp(n){n.traverse(t=>{if(t.userData.shared)return;t.geometry&&t.geometry.dispose();let e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(i=>{bv.has(i)||(i.map&&i.map.isCanvasTexture&&i.map!==Vs()&&i.map.dispose(),i.dispose())})})}var od={};Qm(od,{COUNTRY_KEYS:()=>_s,T:()=>Yt,buildHeights:()=>sd,buildMapCanvas:()=>Jc,buildTerrainMesh:()=>rd,buildWater:()=>ad,coastPoint:()=>Nv,countryAt:()=>Gr,drawRose:()=>nm,heightAt:()=>hn,labelSpot:()=>im,seaPoint:()=>Dv,slopeAt:()=>tm,worldToMap:()=>Pi});var Qt={countries:[{key:"sa",name:"المملكة العربية السعودية",rings:[[293.8,285.5,169.2,305,132.4,324.8,107.3,357.9,101.5,373.7,88.8,381.4,81.6,381.2,71.1,366.5,53.4,368.2,20.5,364.8,15,364,4,359,-38,360.3,-48,363.8,-56.7,361.8,-61.6,356.9,-69.3,354.8,-78.9,362.2,-76.9,366.5,-80.4,369.4,-82.1,381.7,-79.2,387.7,-80,393.5,-82.5,394.7,-85.6,400,-95.5,408.4,-99.8,391.2,-105.9,385.1,-106.4,380.8,-113.1,373.2,-116.9,358.6,-127.1,347.6,-140,337.5,-150.3,320.2,-153.6,311,-162.1,300.4,-166.8,281.5,-175.5,262.4,-180.7,255.1,-182.1,250,-188.1,246.9,-193.9,238.8,-210.8,226.1,-219.2,224.9,-225.8,220.3,-230.7,214.3,-235.9,204.1,-245,193,-252.7,177.2,-250.2,171.5,-250.4,167.5,-257.2,150.5,-252.7,126.5,-254,117.2,-256.6,112.2,-256.3,108.9,-261.7,103.6,-259.2,103.7,-265.3,95.9,-269.1,83.9,-279.4,64.8,-286.9,55.5,-302.4,42.7,-306.7,42.5,-311.3,38.5,-318.5,37.7,-333.9,13,-330.2,6.4,-335.1,-9.1,-344.9,-25.5,-351.6,-30.6,-355.3,-44.1,-362,-47.2,-373.3,-70.1,-390.2,-92.3,-393.9,-101.2,-401.7,-109.3,-408.4,-123.4,-418.6,-137.5,-423.1,-139.9,-438.2,-142,-442.3,-138.9,-442.6,-142.8,-435.7,-159.6,-434.8,-169.6,-428.4,-199.2,-381.1,-192,-363.7,-205.8,-351.9,-223.2,-321.5,-229.2,-314.6,-244.1,-300,-252.9,-313.7,-268.2,-343.2,-299.3,-258.3,-322.8,-250.5,-328.9,-198.6,-320.2,-126.2,-280,-15.4,-192.1,55.3,-185.6,62.8,-187.1,101,-182.2,104.8,-175,107.4,-165.2,111.1,-160.8,143.9,-161.2,151.7,-142.1,159.3,-131,160.4,-126.5,158.9,-123,163.4,-118.5,177.5,-112.1,174.9,-109.6,184.7,-97.5,190.3,-96.1,198,-87,209.3,-81,216.3,-73.2,211.1,-74.9,210.3,-74,211.1,-66.9,217.8,-61.2,219,-56.7,216.4,-46.9,211.2,-47.4,220.1,-24.6,229.3,-15.3,233.5,.5,249.3,23.5,256.3,24.9,263.6,23,266.7,24.9,269.7,24.7,270,26.5,265.4,35.4,276.4,38,277.5,47.7,318.3,101.3,426.4,115.9,429.9,112,449.1,144.9,421,238.7]],capital:{name:"الرياض",x:70.8,z:19.1}},{key:"ye",name:"اليمن",rings:[[346.4,461.4,326,469.4,315.8,477.4,312.1,482.8,309.5,492.4,311.3,505.9,292.3,515.5,286.5,520.1,262.5,528.9,242.8,533.5,228.2,541.9,217.6,542.9,195.1,551.3,182.9,559.5,178,568,167.4,577.7,151.6,580,140,577.7,125.5,586.2,116.3,595.1,98.8,600.2,91.2,603.8,79.7,606.1,56.1,607,45.4,609.5,34.8,621.6,25.4,624.7,20.3,632.9,8.8,635.2,3.2,632.8,-7.3,639.4,-21.6,642.2,-36.6,636,-42.6,638.1,-43,631.9,-52.9,612.7,-50.9,593.7,-52.8,586.2,-58.6,579.5,-58.5,570.8,-62,558.3,-61.4,555.1,-65.5,543.4,-64.9,537.9,-68.1,529.2,-76.1,524.8,-74.5,520.6,-70.9,523.3,-70.4,520.6,-73.8,505.9,-68.8,489,-70.4,473.9,-61,465.9,-58,460.7,-55.6,459.7,-54.7,456,-57.6,448.3,-56,436.6,-52.6,433.8,-54.5,429.7,-45.3,422.6,-38.1,424.6,-33.4,429.4,-25.1,431.2,-15.4,427.9,24.7,426.7,35.2,431.5,40.4,432.3,71.8,435.4,88.7,433.9,98.8,447.9,105.7,448.1,117.8,440.7,123.3,425.7,147.4,394,182.6,375,301.6,356.5,332,432.3,334.9,433.7]],capital:{name:"صنعاء",x:-13.3,z:519.5}},{key:"om",name:"عُمان",rings:[[430.8,423.7,419.3,396,416.4,394.6,386,318.7,507.5,274,534.4,184.3,516,152.9,516.6,138.1,529,107.2,530,103,527.4,97.5,530.6,95.3,548.4,92.1,546.1,85.3,539.2,84.1,541.1,79.3,539.6,73,541.1,64.4,540.7,56.1,545.6,51.5,549,52.3,549.7,54.4,547.8,56.5,551.6,61.9,564.7,51.1,568.8,62.9,575,73.9,585.9,88.2,598.4,98.4,614.2,103.7,634.9,107.6,643.2,111.7,653.5,110.9,661.3,116.6,671.8,133.8,688,154.8,692.3,158.5,703.9,161.6,702.9,174.5,685.6,206.8,673.3,216.2,666.3,224.1,649.2,255.6,644.1,256.5,638.6,254.8,640,247,637,247.4,634.2,248.3,624.4,262.9,618.4,288.2,622.4,317.8,616.8,320.4,596.7,322.9,582.4,329.6,575.5,337,571.3,355.8,564.5,363.8,559.9,365.4,533.4,368.3,527.8,370.3,518.8,381.7,518.1,385.4,520.4,390.9,519.7,393.6,511,406.2,499.2,409.5,490.9,406.6,470.6,407.8,466.1,411.6,452.1,418.7,439.4,420.3]],capital:{name:"مسقط",x:646.6,z:113.3}},{key:"ae",name:"الإمارات العربية المتحدة",rings:[[562.5,-37.8,565.6,-33.7,566.7,-3,551.5,9.6,547.1,3.4,549.3,.8,548.4,-1.6,544.5,-2.5,542.3,-1.5,538.8,2.8,539.3,12.5,537.6,22.5,539.3,29.8,537.1,35.4,545,36.9,547.7,44.7,527,48.4,523.3,51,525.7,53.9,526.4,57.4,510.8,98.2,510.1,115.4,506.9,119.5,394.9,104.6,386.1,103.5,340.8,43.9,339.6,33.1,341.3,30.4,344.2,35,348.9,34.8,350.1,44.1,352.5,47.4,355.5,48.8,365.5,49.5,371.6,48.2,390.5,39.9,449.2,44,472.9,33.5,479.4,20.4,483.6,15.7,485.1,10.8,489.4,5.9,505.8,-6.1,525.9,-29.9,545.7,-45.3,552.2,-59.3,556.2,-58.5,555.2,-39.9,560.1,-36.5]],capital:{name:"أبوظبي",x:471.6,z:23.6}},{key:"qa",name:"قطر",rings:[[312.3,21.5,302.1,24.2,294.7,23.7,288.1,16.8,285.1,9.7,287.5,3.3,283.4,-15.6,282.6,-33,289,-43.8,296.8,-67.8,303,-74.3,312.1,-79,319.5,-69.7,328.6,-62.6,330.3,-54.7,325.2,-38.2,332,-13.7,331.2,-1.7,321.8,17.6]],capital:{name:"الدوحة",x:327.8,z:-22.9}},{key:"bh",name:"البحرين",rings:[[273.2,-44.7,269.2,-34.3,265.2,-38.1,256,-55.9,258.6,-68.4,254.2,-86.2,256.4,-91.4,267.9,-94,270.5,-93,267,-87.4,273.6,-77.3,274.5,-60.9]],capital:{name:"المنامة",x:269.8,z:-91.6}},{key:"kw",name:"الكويت",rings:[[190.5,-204.2,148.6,-203.6,143.9,-209.2,140.6,-221.8,135.7,-230.9,86.9,-237.3,99.8,-252.3,107.2,-263.6,120.3,-291.4,130.2,-296.1,148.8,-297.1,165.4,-290.3,166.7,-281.5,174.3,-265.7,164.8,-268.4,151.5,-256.5,151.5,-255,158.1,-253.4,166.3,-254.6,169.3,-252.7,176.5,-230.3,184.9,-217.3],[181.4,-268.8,176.3,-268.1,174.1,-271.3,170.8,-279.3,173,-284.5,176.5,-290.1,185.3,-278.4,184.9,-273.1]],capital:{name:"مدينة الكويت",x:165.4,z:-253.7}},{key:"iq",name:"العراق",rings:[[-97.3,-640.1,-93.4,-640.9,-80.5,-651.8,-74,-649.7,-67.5,-651.6,-50.5,-646.1,-43.9,-645.3,-37.5,-645.2,-30.3,-649.2,-26.2,-648.7,-23,-646.4,-22.6,-637.5,-19.4,-634.2,-6.2,-643,-1.1,-642.5,1.5,-638,4.8,-626.2,10.5,-621.7,11.8,-611.6,14.3,-608.8,18.1,-608.2,19.4,-606.4,24.4,-591.2,32.4,-589.4,41.2,-582.5,57.1,-582.5,61.3,-580.3,60.9,-579,51.8,-575.9,50.1,-572.9,49.2,-567.1,54.7,-560.1,56.5,-554.5,55.6,-551.4,47,-547,37.2,-536.7,35.5,-526.6,29.9,-527,27.5,-519.6,31.7,-510.6,25.9,-499.7,28.9,-497.7,39.6,-483.2,45.4,-483.6,45.1,-478.3,49.5,-477.3,51.1,-474.9,56.2,-466.6,53.6,-460.2,54.7,-454.4,65.5,-453.1,95.7,-432.5,104.2,-431.9,111.5,-418.3,124.3,-402.3,118.4,-384.7,118.4,-366.9,131.8,-366.4,131.9,-343,137.3,-340.8,138.6,-338,144.8,-334.9,147.5,-330.5,148.9,-323.8,153.4,-320.4,149.7,-319.4,134.3,-324.1,130.6,-322.6,130.5,-321.4,118.1,-326.4,104.2,-325.7,99.8,-324,94.9,-319.4,87,-301.4,78.4,-289,71.8,-281.7,64.7,-280.2,-2.9,-286.4,-108.8,-370.4,-178,-408.9,-227.6,-417.2,-221.6,-422.5,-223.5,-427.3,-231.8,-425.2,-234.2,-432.7,-231.1,-433.6,-242.6,-472.9,-165,-515.8,-155.1,-518.3,-152.9,-520.2,-144.6,-535.4,-143.7,-558.6,-138,-574.4,-138.2,-581.9,-142.5,-593.7,-140.5,-607.6,-135.5,-613.4,-120.5,-617.2,-97.7,-637.9]],capital:{name:"بغداد",x:-16.2,z:-470.2}},{key:"sy",name:"سوريا",rings:[[-419.9,-619.2,-409.4,-615.5,-407.5,-620.1,-401.5,-623.1,-400.3,-630.6,-396.3,-632.8,-389.8,-633.4,-393.8,-643.3,-391.4,-654.3,-389,-658.8,-377.4,-656.8,-372.3,-652.1,-357.4,-651.6,-326.8,-663.2,-316.6,-661.5,-303.5,-653.9,-279.5,-653.4,-252.8,-659.9,-224.8,-672,-214.6,-672.5,-202.2,-670.7,-192.1,-671.6,-177,-674.6,-170,-676.9,-165.6,-680.5,-162.4,-680.3,-159.7,-677.9,-158.3,-670.3,-181,-649.6,-196.1,-645.9,-201,-640.1,-203.1,-626.2,-198.7,-614.4,-198.6,-606.8,-204.2,-591.1,-205.1,-567.9,-215.6,-550.8,-225.5,-548.3,-291.8,-511.7,-382.4,-458.2,-400.5,-461.4,-406.8,-466.2,-413.2,-467.9,-419.9,-475.9,-424.3,-476.9,-419.2,-486.5,-420.9,-492.7,-419.5,-494.8,-422.2,-503.5,-420.9,-508.1,-414.2,-514.9,-418,-518.6,-416.8,-521.5,-411.9,-525.9,-400.8,-526.3,-404.1,-528.7,-403.6,-531.6,-397.1,-536,-391.9,-543.3,-395.1,-552.8,-402.2,-555.8,-398,-560.9,-400.1,-562.9,-403.6,-563.8,-404.9,-561.7,-416.5,-561.6,-420.2,-575.9,-417.9,-588.2,-419.6,-597,-425.1,-603.7,-422.1,-616.2]],capital:{name:"دمشق",x:-403.9,z:-511.6}},{key:"lb",name:"لبنان",rings:[[-475.6,-573.5,-457.3,-573.8,-455.3,-577.1,-449.8,-575.6,-446.6,-572.4,-453.2,-564.5,-442,-559.8,-436.9,-544.9,-440.1,-538.8,-445.2,-533.4,-451.6,-530.2,-455.3,-526.5,-456.2,-522,-450.9,-518.1,-468.3,-517.6,-476.1,-510.7,-477.9,-506,-475.9,-503,-472.4,-501.2,-472.7,-498.7,-499.5,-476,-500.8,-478.2,-503.8,-476.8,-506.3,-467.6,-511.6,-464.5,-530.8,-465.1,-521.9,-486.8,-516.4,-494.6,-505.2,-521,-498.8,-531.6,-496.5,-546.9,-486.6,-560.1,-479.1,-564,-475.6,-567.8]],capital:{name:"بيروت",x:-506,z:-521.7}},{key:"jo",name:"الأردن",rings:[[-434.7,-422.9,-430.2,-422,-423.3,-413.7,-416.7,-412,-410.3,-407,-391.8,-403.8,-310.7,-452.1,-298.9,-411.9,-302.1,-410.9,-299.7,-403.3,-291.2,-405.4,-289.2,-400.4,-303,-389.1,-386,-366,-343.7,-320.7,-358.1,-312.1,-364,-298.3,-394.5,-291.7,-406,-274.7,-423,-261.2,-469.3,-268.2,-466.3,-288,-461.4,-304.2,-461.4,-317,-449,-349.6,-450.6,-354.1,-446.6,-374.3,-444.1,-378.6,-445.3,-388.6,-443.5,-400.2,-443.5,-418.6,-442,-420.5]],capital:{name:"عمّان",x:-428.7,z:-387}},{key:"ps",name:"فلسطين",rings:[[-497.1,-346.3,-499.9,-331.4,-497.7,-325.5,-512.2,-289.2,-513.9,-283,-513.9,-266.3,-517.8,-256.5,-523.1,-231.2,-526.8,-226.6,-540.1,-269.3,-547.1,-284.5,-565,-336.9,-549.6,-353,-539.1,-371.2,-532.3,-389.2,-525.8,-414.2,-517.4,-435.3,-515.7,-442.2,-499.3,-441.7,-494.8,-444.4,-492.7,-452.2,-490.1,-453.4,-489,-451.6,-474.5,-463.1,-476.3,-453.8,-472.6,-445.3,-474.5,-442.5,-472.2,-434.2,-479,-421.3,-488.6,-418.2,-490.5,-415.7,-491.7,-401.1,-490.5,-391.7,-492.9,-376.5,-491.3,-363.4,-494.6,-357.8]],capital:{name:"القدس",x:-509.1,z:-364.3}},{key:"eg",name:"مصر",rings:[[-491.4,117.4,-711.7,117.5,-709.5,110.6,-710.6,108.7,-713,108.2,-714.8,108.8,-718.7,117.1,-720.8,117.5,-973.3,117.5,-973.3,-203.9,-984.6,-249.5,-977.4,-260.9,-973.5,-275.2,-977.4,-287.9,-978.4,-300.2,-966.3,-314.5,-963.3,-309.1,-957,-308.1,-936.3,-312.9,-881.4,-302.1,-869.6,-294.7,-857.8,-293.9,-852.2,-289.6,-830.1,-287.5,-807.4,-277.6,-793,-282,-772.7,-295.4,-767.9,-297.1,-760.8,-296.8,-753.7,-305.6,-732.4,-310.5,-734,-308.6,-747,-303.9,-741.5,-303.2,-735.8,-304.9,-729.2,-305.9,-727.2,-311.7,-725.9,-312.2,-708.1,-305.7,-704.7,-305.6,-693.3,-309.5,-683.3,-300.4,-685.8,-300.6,-693.2,-306.8,-693.8,-303.7,-698,-298.3,-688.4,-295.1,-684.6,-289.3,-680.4,-290.5,-677.3,-294.2,-680.1,-298.3,-678.6,-298.4,-664.3,-288.3,-643,-292.8,-640.4,-289,-632.9,-291.1,-621.3,-291.1,-611.6,-293.3,-599.7,-299.7,-586.2,-260.5,-581,-249.1,-571.1,-217.1,-577.9,-207.9,-582.7,-184.9,-589.6,-167,-591.5,-151.8,-598.8,-140.5,-605.9,-143.4,-617.5,-153.2,-624.2,-162.5,-638.2,-176.5,-643,-194.8,-653.5,-208.6,-659.5,-219.1,-665.9,-239.3,-669.6,-237.2,-669,-233.8,-674.2,-224,-672.6,-219.6,-664.5,-210.2,-662.1,-192.5,-657,-186.2,-652.3,-176.3,-640.1,-160.4,-628.1,-149.9,-626.1,-146.5,-625.9,-133.5,-619.9,-121.6,-615.7,-118.3,-613.8,-114.6,-609.4,-90.6,-605.6,-86.3,-594.4,-62.7,-584.8,-47.8,-559.2,6.6,-547.9,20.9,-535.5,30.6,-541.6,30,-545.2,31.4,-546.7,37.7,-546,52.8,-539,75,-530.2,84.2,-517.4,89.1,-509.8,99.7,-493,112.9]],capital:{name:"القاهرة",x:-719.6,z:-242.3}}],regions:[{name:"المنطقة الشرقية",seat:"الدمام",x:216.1,z:101.8,rings:[[244.2,16.4,247.3,21.6,251.4,24.8,256.4,25.1,261.4,22.1,263.7,22.1,265.3,22.8,265.1,27.1,269.1,21.8,273.5,24,266.6,30.4,264.1,36.9,267,37.4,269.8,36.2,276.5,39.4,277.5,47.7,318.4,101,426.4,115.9,429.9,112,449,145.9,421.1,238.8,293.8,285.6,173,303.5,169,305,131.9,325.2,107.6,357.3,100.8,374.6,137.8,67.5,137.4,51.4,131.1,38.7,120.3,27.9,105.3,17,103.7,14.4,102.4,-50.4,100.9,-54.5,85.3,-61.4,75.5,-71.4,65.2,-70.8,50,-80.6,36.5,-82.6,27.2,-91.5,20.2,-93.1,8.2,-99.9,6.2,-102.1,4,-108.5,-3.1,-114.6,-4.8,-118.9,-2.4,-125.2,6.8,-136.6,21.8,-164,27.6,-171.3,37.7,-178.3,62.8,-187.1,101.1,-182.4,106,-171.9,107.3,-165.4,111,-160.8,143.4,-161.1,146.2,-158.9,146.6,-155.3,145,-154,147.8,-154.9,147.2,-150.8,151.3,-146,150.6,-142.8,152.7,-138,158.7,-136.2,156.6,-134,162.5,-127.7,161,-123.7,161.2,-127.3,159.2,-124.5,159.5,-127.8,158.2,-122.5,159.5,-123.8,159.7,-121.2,160.7,-122.2,161.5,-120.1,162.4,-121.2,162.1,-117.7,160.4,-117.7,162,-117.4,163.3,-118.7,163.1,-115.8,164.2,-116.1,163.9,-117.5,166.2,-118.1,169.8,-115.6,170,-114.2,170.5,-115.2,175.5,-115.1,180.2,-112,180.8,-110,179.6,-111.3,178.7,-110.2,172.6,-109.7,176.3,-107.5,177.7,-109,178.7,-108.4,177,-104.6,179.3,-105.8,180.8,-105.2,181.2,-98.7,182.1,-97.6,183.2,-99.3,185,-98.6,183.4,-96,184.8,-95.3,185.9,-96.9,185.8,-95.7,189.7,-95.3,188.2,-97.2,191.8,-98.1,191.7,-93.9,197.2,-87.1,204.5,-82.6,208.8,-81.7,216.6,-73.4,216.8,-72.2,213.8,-74.5,210.9,-75,210.2,-77.2,209.2,-75.4,211.2,-65.4,218,-61.1,219.1,-57.4,218.9,-51.2,216.5,-50,215.9,-43.9,211.3,-51.7,208.9,-48.8,210.3,-45.8,209.5,-42.3,210.8,-42.5,210.9,-43.9,214.2,-41.8,215.3,-39.5,214.9,-36.1,220.8,-25,216.7,-29.7,216.2,-28.2,217.6,-26.9,218.2,-27.6,224.7,-18,225.8,-17,226.1,-19.5,227.3,-17.2,229.9,-15.9,232,-10.2,233.7,2,235.6,2.6,240.7,10.1,242.2,16.9]]},{name:"منطقة الحدود الشمالية",seat:"عرعر",x:-126.3,z:-226.5,rings:[[-250,-328.7,-196.3,-319.3,-126.2,-280,-93,-252.6,-15.2,-192.1,55.4,-185.6,58.4,-186.2,31.8,-175.1,24.3,-167.7,6.8,-136.6,-3.3,-123.7,-4.8,-118,-2.6,-114,-6.3,-110.5,-9,-111.6,-12.4,-116,-22.3,-123.9,-36.9,-126.4,-40.6,-128.4,-55.5,-154.9,-58.1,-155.2,-66,-150.7,-75.3,-153.9,-83.3,-154.1,-85.7,-156.1,-87.1,-163,-88.4,-163.9,-96.9,-160.8,-101.1,-160.6,-105.9,-163.3,-112.9,-170.7,-129.4,-174.7,-142.4,-173.1,-157.3,-176.8,-182.9,-171.4,-191.2,-174,-184.1,-181.7,-182.8,-198.3,-180.9,-202.2,-139.8,-227.8,-134.4,-232.3,-133.8,-235.2,-142.9,-242.6,-149.3,-252.9,-152.1,-254.2,-164.3,-255.7,-176.9,-263.7,-206.8,-263.9,-212.2,-265.3,-219.9,-270.1,-248.5,-274.3,-286.1,-270.8,-291.9,-272.2,-298.4,-281.8,-304.5,-287.7,-304.8,-293.7,-299.7,-311.5,-258.2,-322.8]]},{name:"منطقة الجوف",seat:"سكاكا",x:-267.6,z:-214.4,rings:[[-383.2,-191.5,-381,-192,-363.7,-205.8,-353,-222.6,-321.6,-229.2,-314,-244.9,-299.9,-252.8,-343.2,-299.2,-299.7,-311.5,-304.8,-293.7,-304.5,-287.7,-298.4,-281.8,-293.6,-273.8,-291,-271.7,-286.1,-270.8,-248.5,-274.3,-219.9,-270.1,-212.2,-265.3,-206.8,-263.9,-176.9,-263.7,-164.3,-255.7,-152.1,-254.2,-149.3,-252.9,-142.9,-242.6,-133.8,-235.2,-134.4,-232.3,-139.8,-227.8,-180.9,-202.2,-182.8,-198.3,-184.5,-180.8,-191.2,-174,-194.8,-174.6,-210.8,-168.2,-226.6,-159.4,-234,-157.4,-250,-150,-256.7,-143.7,-260.7,-145.6,-270,-142.2,-272.6,-143.7,-273.8,-146.5,-279.7,-147.9,-283.6,-146.6,-293.6,-147.4,-300.9,-149.5,-305.7,-152.8,-308.7,-159.3,-308.9,-174.7,-311.1,-176.4,-318.4,-171.1,-323.4,-162.7,-331.9,-162.9,-341.9,-165.7,-347.7,-166,-363.2,-162.1,-366.5,-163.1,-378.8,-178.2,-390.1,-181.9,-410.5,-179.3,-417,-176.2,-433,-177.2,-432.6,-184.8,-430.2,-193.4,-428.8,-194.4,-428.5,-199.1]]},{name:"منطقة نجران",seat:"نجران",x:33.1,z:318.7,rings:[[100.8,374.6,89.5,381.4,81.9,381.3,70.4,366.1,53.9,368.5,16.1,364.3,4.8,358.9,-38.3,360,-41,362.9,-44.4,361.7,-48.2,364.8,-49.4,362.4,-56,362.5,-59.9,358.4,-58.3,332.2,-59.5,321.8,-44.6,305.2,-41.1,298.7,-32.3,295.2,-29,292.2,-27.7,285.5,-29.4,276.3,-28,273.4,-23.2,269.8,-22.7,261.4,-5.6,271.5,9.4,273.3,108.7,262.1,114.3,260.5]]},{name:"منطقة عسير",seat:"أبها",x:-87.2,z:272.7,rings:[[-59.9,358.4,-66.3,354.7,-69.5,354.6,-72.5,356.4,-76.7,349.8,-81.7,347.1,-84.2,342.3,-88.6,338.4,-90.2,332.5,-92.2,332.2,-96.7,335.6,-100.5,347,-102.7,348,-108.7,342.6,-111.6,337.5,-121.4,336.2,-125.1,330.7,-132.5,329.1,-132.3,318.3,-134.4,317.1,-139.1,317.5,-137.5,309,-141.2,297.4,-145.4,295.5,-152.7,295.1,-154.7,293,-155.6,289.1,-154.8,276.9,-151.7,278.3,-145.9,274.7,-138.8,275,-136,273.1,-134.1,266.3,-136.4,261,-135.1,251.6,-136.5,248,-138.5,247.1,-142.2,248,-137.9,238.4,-136.1,230.2,-128.3,223.3,-130.1,216.5,-128.1,209.3,-122.9,219.9,-120.5,222.1,-118.4,222.3,-113.3,219.5,-102.5,209.3,-90.2,201.2,-77.6,198.1,-71.3,199.2,-58.7,192.9,-52.5,198.6,-42.8,211.2,-41.9,215.3,-45.9,222.9,-47.3,233.5,-40.1,244.8,-22.7,261.4,-22.8,268.8,-29.1,275.1,-27.6,287.1,-29,292.2,-32.3,295.2,-41.1,298.7,-44.6,305.2,-59.5,321.8,-58.3,332.2]]},{name:"منطقة جازان",seat:"جازان",x:-103.1,z:359.9,rings:[[-79.1,393.7,-80.1,394.8,-83.4,394.3,-85.5,400.7,-91,403.3,-91.3,406.1,-95.9,408.4,-95.7,404.6,-98.7,399.2,-98.1,394.3,-99.5,391.1,-106.4,384.7,-106.3,378.7,-110.4,376.7,-112,371.7,-114.3,370.4,-113.1,373.3,-114,377.8,-116.6,357.7,-135,340.6,-138.4,339.9,-143.1,334,-143.3,331.7,-146.7,327.7,-145.7,324.5,-141.2,320.8,-139.1,317.5,-134.4,317.1,-132.1,319.1,-132.5,329.1,-125.1,330.7,-121.4,336.2,-111.6,337.5,-108.7,342.6,-102.7,348,-100.5,347,-96.7,335.6,-92.2,332.2,-90.2,332.5,-88.6,338.4,-84.2,342.3,-81.7,347.1,-76.7,349.8,-72.5,356.4,-80,363.7,-76.3,366.2,-80.4,369.1,-82,374.9,-81.2,378.5,-82.2,383.2,-80.8,386.7,-78,388.5,-79.9,391.2]]},{name:"منطقة تبوك",seat:"تبوك",x:-329,z:-107.2,rings:[[-325.3,26.1,-331.8,16.8,-331.9,13.9,-333.9,13.9,-335.2,11.5,-332.2,11.7,-330.6,10.6,-329.6,6.2,-331.2,-3.7,-337,-10.5,-339,-15.1,-338.2,-15.6,-344.2,-25.7,-346.5,-26.9,-349.2,-30.9,-350.2,-31,-350.3,-29.2,-354.4,-32.4,-355.8,-36.6,-354,-39.6,-354.4,-43.3,-362.2,-47.4,-370.8,-65.6,-374.2,-71.5,-379.8,-77.5,-382.6,-84.7,-387.6,-89,-392.3,-95.7,-391.8,-98,-393.1,-100.1,-402.6,-110.4,-405.1,-118,-411.4,-126.6,-412.6,-130.1,-419.4,-136.3,-416.7,-137.4,-417.1,-138.4,-424.1,-141.4,-432.8,-139.2,-432,-141.1,-433.2,-141.3,-434.6,-139.2,-434,-141.1,-436,-140.2,-438.7,-142.4,-441.3,-140.5,-440.4,-139.2,-442.7,-137.3,-443,-140.3,-444.4,-141.1,-442.1,-144.1,-440.8,-143.8,-439.9,-148.6,-434.6,-160.5,-435.7,-166.9,-433,-177.2,-417,-176.2,-410.5,-179.3,-390.1,-181.9,-378.8,-178.2,-366.5,-163.1,-363.2,-162.1,-347.7,-166,-341.9,-165.7,-331.9,-162.9,-323.4,-162.7,-318.4,-171.1,-311.1,-176.4,-308.7,-173.6,-308.3,-157.3,-302.9,-150.5,-293.6,-147.4,-283.6,-146.6,-279.7,-147.9,-273.8,-146.5,-272.6,-143.7,-270,-142.2,-259.7,-145.5,-254.2,-141.9,-238.2,-137.8,-223.3,-126.3,-217.2,-105,-209.1,-99.7,-207,-96.8,-208.2,-94,-216.2,-86.1,-222,-73,-226.1,-76.4,-243.8,-73.7,-250.1,-73.9,-256.9,-78.4,-263.7,-81,-266.9,-85.6,-268.2,-85.1,-268.1,-81.7,-269.2,-81.3,-276.8,-83.6,-283.2,-79.5,-285.4,-79.4,-285.9,-83.8,-290,-87,-290.8,-90.6,-299.4,-92.1,-301.6,-93.5,-307.2,-105.7,-309.7,-107.5,-320.3,-102.8,-332.2,-106.9,-350.6,-99.2,-350,-97.1,-345,-97.5,-342.1,-94.7,-342.3,-79.7,-340.8,-75.6,-338.3,-73.2,-330.7,-70,-330.4,-66.8,-334.4,-57.9,-329.9,-45.9,-325.9,-47.5,-317.6,-42.7,-315.7,-37.7,-308.1,-30.4,-304.3,-18.9,-299.6,-18.2,-298.2,-16.5,-299.6,-4.9,-299.6,12.1,-302.5,14.5,-309.4,14.4,-315.4,19.5,-323.2,20.6]]},{name:"منطقة المدينة المنورة",seat:"المدينة المنورة",x:-234.8,z:9.7,rings:[[-271.8,78.5,-273.6,71.6,-275.3,71.8,-273.8,73.7,-276.2,72.7,-280.5,60.6,-295.7,48.1,-301.8,44.8,-299.8,43.6,-301.6,43.8,-301.3,41.7,-302.8,42.4,-302.6,44.4,-304.8,44.3,-312.8,37.7,-314.9,38.2,-314.8,39.7,-319.3,38.8,-323.3,34.2,-323.3,31.6,-321.8,31.6,-325.3,26.1,-323.2,20.6,-315.4,19.5,-309.4,14.4,-302.5,14.5,-299.6,12.1,-299.6,-4.9,-298.2,-16.5,-299.6,-18.2,-304.3,-18.9,-308.1,-30.4,-315.7,-37.7,-317.6,-42.7,-325.9,-47.5,-329.9,-45.9,-334.4,-57.9,-330.4,-66.8,-330.7,-70,-338.3,-73.2,-341.4,-76.6,-342.4,-81.6,-341.4,-90.6,-342.8,-96,-345.5,-97.6,-350,-97.1,-350.9,-98.3,-349,-100.3,-332.2,-106.9,-320.3,-102.8,-309.7,-107.5,-307.2,-105.7,-301.6,-93.5,-299.4,-92.1,-291.5,-91.1,-290.3,-88.9,-290,-87,-285.9,-83.8,-285.8,-80.1,-284.5,-79.2,-276.8,-83.6,-269.2,-81.3,-268.1,-81.7,-267.7,-85.7,-263.7,-81,-256.9,-78.4,-250.1,-73.9,-243.8,-73.7,-226.1,-76.4,-224.2,-75.7,-221,-68.9,-223.6,-60.3,-222.3,-58.5,-217.4,-58.5,-216.1,-56.8,-218.3,-38.6,-216.1,-27.6,-216.5,-15.2,-214.5,-11.2,-210.4,-10.1,-198.9,-14,-188.2,-14.8,-181.1,-21.6,-177.3,-23.1,-170,-23.4,-158.1,-21.6,-146,-18.2,-144,-14.5,-144.3,-.2,-141.5,2.4,-134.8,4.6,-130.3,18.4,-125.3,22.7,-125.8,26.4,-129.4,32.4,-130,53.7,-135.5,52.9,-140,54.1,-140.8,55.9,-139.4,64,-141.4,68.1,-156.5,76.5,-160.1,80.4,-152.9,86.2,-153.1,88.6,-162.2,93.7,-180.2,109.5,-187.1,118,-195.6,115.9,-204.1,121.6,-210,121.5,-211.5,119.3,-211.4,111.5,-219.1,106.5,-216.2,95.9,-218,91.3,-223.7,91.5,-236,95,-239,89.7,-246.5,90.6,-248.9,89.7,-259.8,77.5]]},{name:"منطقة مكة المكرمة",seat:"مكة المكرمة",x:-163.2,z:162.4,rings:[[-146.5,326.5,-148,323.3,-150.9,321.7,-150.4,319.4,-151.8,319.1,-153.5,310,-156.7,305.5,-160.2,304.4,-162.9,299.5,-161.3,293.1,-164.6,291.4,-166,288.3,-164.3,282.2,-168.9,279.5,-170.3,273,-173.7,269.3,-174.2,261.7,-178.8,259.8,-182,256.9,-180.6,257.2,-180.4,253,-182.7,249,-186.5,248.2,-186.4,249.8,-191.9,242.7,-191.6,240.3,-201,234.3,-204.1,230.2,-207.3,229.2,-210.7,225.5,-214.6,226.1,-218.4,224.1,-216.8,226.4,-224.4,222.1,-232.6,212,-231.4,211,-233.6,209.6,-235.8,205.5,-235.2,203.6,-238.7,202.4,-238.7,200.5,-237.3,201.4,-237.6,199.8,-241.4,198.2,-241.7,195.5,-244.1,195.3,-246.6,188.8,-249.3,186.7,-249.4,182.8,-253.2,177,-249.4,172.8,-249.9,168,-250.6,166.4,-251.6,167.6,-252.7,164.8,-253.4,159.4,-252,156.8,-253.8,157.8,-258.8,148.6,-259.6,144.7,-258.4,143.3,-256.4,144.9,-254.8,138.8,-254.7,137.9,-255.8,138.8,-255,133.9,-250.6,126.1,-251.8,125.4,-253.7,127.8,-253.5,118.1,-257.3,111.1,-256.1,109.1,-259,106.1,-257.9,110,-263,101.4,-261.7,101.5,-259.6,104.9,-258.2,104.2,-261.2,99.8,-265.2,98.2,-266,96.2,-265.2,91.2,-266.1,91.6,-268.9,87.1,-271.8,78.5,-260.9,77.1,-248.9,89.7,-246.5,90.6,-239,89.7,-236,95,-223.7,91.5,-218.8,91,-217.2,91.9,-216.5,98.2,-219.1,106.5,-211.4,111.5,-211.5,119.3,-210,121.5,-204.1,121.6,-195.6,115.9,-187.1,118,-180.2,109.5,-162.2,93.7,-153.1,88.6,-152.9,86.2,-159.1,82.2,-159.7,79.3,-141.4,68.1,-139.4,64,-140.6,54.9,-138.2,53,-135.5,52.9,-130,53.7,-130,62,-124.9,67.1,-119.9,84.8,-113.4,99.5,-108.3,101.8,-89.6,103.2,-86.7,105.7,-87.6,115.5,-85.5,119.3,-81.7,120.6,-73.8,119,-66.4,121.5,-67.6,130.5,-65.5,147,-68.9,154.3,-68.5,163.1,-70.5,173.9,-58.7,192.9,-71.3,199.2,-77.6,198.1,-90.2,201.2,-102.5,209.3,-113.3,219.5,-118.4,222.3,-122.2,220.8,-128.1,209.3,-130.4,207.2,-132.3,206.7,-139,209.9,-150.3,211.7,-154.6,204.4,-158.8,203,-161.9,206,-160.9,215.3,-165.9,226.2,-175.5,229.5,-180.2,234.6,-179.4,237.1,-175.4,238.5,-173.9,240.7,-172.7,259.1,-162.7,268,-159.6,268.1,-157,266.7,-152.5,252.4,-150.4,249.4,-138.5,247.1,-135.4,249.7,-136.5,259.8,-134.1,267.4,-136,273.1,-138.1,274.9,-145.9,274.7,-151.7,278.3,-154.8,276.9,-155.3,278.2,-155.6,289.1,-154.2,293.9,-151.9,295.4,-141.9,296.6,-137.5,309,-139.9,319.3,-144.6,322.9]]},{name:"منطقة الرياض",seat:"الرياض",x:21.1,z:94.7,rings:[[-16.1,-22.1,-13.9,-23.2,-13.3,-26.4,-16.3,-37.1,-15.8,-42.1,-28.4,-59.3,-28.1,-71.5,-27.2,-73.6,-22.3,-75.8,-15.8,-83.7,-10.6,-86.2,-8.9,-88.4,-10,-93.7,-18,-99.5,-18.7,-101.7,-16.3,-109.4,-10.7,-113.4,-6.3,-110.5,-2.2,-113.7,4,-108.5,6.2,-102.1,8.2,-99.9,20.2,-93.1,27.2,-91.5,36.5,-82.6,50,-80.6,65.2,-70.8,75.5,-71.4,85.3,-61.4,100.9,-54.5,102.4,-50.4,103.7,14.4,105.3,17,120.3,27.9,131.1,38.7,136.3,48,138,57.1,137.8,67.5,125.7,168.3,114.3,260.5,108.7,262.1,9.4,273.3,-1.6,272.5,-10.9,269.1,-23.4,260.8,-40.1,244.8,-47.3,233.5,-45.9,222.9,-42.2,216.2,-42.2,212.3,-52.5,198.6,-58.7,192.9,-70.5,173.9,-68.5,163.1,-68.9,154.3,-65.5,147,-67.6,130.5,-66.4,121.5,-73.8,119,-81.7,120.6,-85.5,119.3,-87.6,115.5,-86.7,105.7,-89.6,103.2,-109.8,101.5,-114,98.8,-119.9,84.8,-124.9,67.1,-130.3,61.1,-129.4,32.4,-126.4,27.8,-124.5,20.9,-119,14.7,-107.7,18.5,-83.9,18.7,-81.3,14.9,-83.1,7.6,-74.4,-3.2,-56.5,-8.6,-49.2,-14.4,-45.7,-20.4,-42.9,-22.4]]},{name:"منطقة القصيم",seat:"بريدة",x:-77.7,z:-39.7,rings:[[-18,-99.5,-10.7,-94.6,-8.9,-88.4,-17.7,-82,-23.1,-75.1,-28,-72.6,-28.6,-60.3,-15.9,-42.3,-16.3,-37.1,-13.4,-28.1,-14.4,-22.5,-30,-21.7,-41,-22.9,-43.8,-22,-49.2,-14.4,-56.5,-8.6,-74.4,-3.2,-82.5,6.3,-83.3,8.8,-81.3,14.9,-84.9,19.2,-107.7,18.5,-118,14.6,-121.1,16.1,-125.3,22.7,-129.8,19.3,-134.8,4.6,-141.5,2.4,-144.3,-.2,-144.5,-16.7,-146,-18.2,-154.5,-20.6,-138.7,-27.7,-131.5,-29.4,-133.8,-38.3,-131.2,-41,-123.4,-39.6,-123.6,-48,-121.1,-53.6,-114.5,-54.9,-111.7,-60.5,-106.7,-66.1,-90.5,-78.3,-79.3,-83.5,-74.5,-91.2,-69.3,-95.2,-50.1,-104.3,-46.3,-103.4,-33.3,-93.1,-24.3,-92.5]]},{name:"منطقة حائل",seat:"حائل",x:-146,z:-105.3,rings:[[-25.2,-92.3,-34.4,-93.4,-47.2,-103.9,-53.2,-103.3,-72.5,-93.2,-79.3,-83.5,-90.5,-78.3,-106.7,-66.1,-111.7,-60.5,-114.5,-54.9,-121.1,-53.6,-123.6,-48,-123.4,-39.6,-131.2,-41,-133.8,-38.3,-131.3,-30.2,-132.3,-28.8,-138.7,-27.7,-154.5,-20.6,-170,-23.4,-178.5,-22.9,-188.2,-14.8,-198.9,-14,-210.4,-10.1,-214.5,-11.2,-216.5,-15.2,-216.1,-27.6,-218.3,-38.6,-216.1,-56.8,-217.4,-58.5,-222.3,-58.5,-223.6,-60.3,-221,-67.9,-222,-73,-219.9,-75.9,-216.2,-86.1,-208.2,-94,-207.2,-97.8,-217.2,-105,-222.3,-124.3,-225.8,-128.7,-238.2,-137.8,-254.2,-141.9,-256.7,-143.7,-250,-150,-234,-157.4,-226.6,-159.4,-210.8,-168.2,-193.9,-174.7,-182.9,-171.4,-157.3,-176.8,-142.4,-173.1,-129.4,-174.7,-112.9,-170.7,-105.9,-163.3,-101.1,-160.6,-96.9,-160.8,-88.4,-163.9,-87.1,-163,-85.7,-156.1,-82.1,-153.8,-75.3,-153.9,-66.9,-150.6,-58.1,-155.2,-55.5,-154.9,-40.6,-128.4,-36.9,-126.4,-22.3,-123.9,-11.3,-114.8,-10.7,-113.4,-15.2,-110.8,-18.1,-106,-18,-99.5]]},{name:"منطقة الباحة",seat:"الباحة",x:-154.2,z:233.6,rings:[[-128.1,209.3,-130.1,216.5,-128.3,223.3,-136.1,230.2,-137.9,238.4,-142.2,248,-149.7,249,-151.3,250.4,-157.8,267.4,-160.6,268.3,-163.7,267.5,-168.3,262.1,-172.7,259.1,-173.7,241.7,-175.2,238.7,-179.4,237.1,-180.2,234.6,-175.5,229.5,-165.9,226.2,-161.2,216.6,-162.1,206.8,-159.7,203.4,-156.8,203,-154.6,204.4,-150.3,211.7,-139,209.9,-132.3,206.7]]}],cities:[{name:"الرياض",kind:"capital",x:70.8,z:19.1},{name:"مكة المكرمة",kind:"holy",x:-212.1,z:172.1},{name:"المدينة المنورة",kind:"holy",x:-230.8,z:29.4},{name:"جدة",kind:"major",x:-249.5,z:166.5},{name:"الدمام",kind:"major",x:214.1,z:-62.4},{name:"الطائف",kind:"city",x:-187.1,z:182.4},{name:"تبوك",kind:"city",x:-359.7,z:-153.6},{name:"أبها",kind:"city",x:-108.2,z:321.9},{name:"حائل",kind:"city",x:-142.6,z:-113.4},{name:"بريدة",kind:"city",x:-45.9,z:-57.7},{name:"جازان",kind:"city",x:-106.1,z:384.1},{name:"نجران",kind:"city",x:-39.1,z:356},{name:"الباحة",kind:"city",x:-151.9,z:238.1},{name:"سكاكا",kind:"city",x:-205.3,z:-228},{name:"عرعر",kind:"city",x:-170.1,z:-275.3},{name:"الأحساء",kind:"city",x:192.5,z:-13.2},{name:"ينبع",kind:"city",x:-296.5,z:47.1},{name:"العُلا",kind:"city",x:-302.5,z:-70.8},{name:"الجبيل",kind:"city",x:195.5,z:-89.5}],features:[{c:"sa",type:"ridge",h:22,w:17,pts:[-400.9,-163.9,-358.5,-107.8,-307.6,-23.5,-248.2,70.1,-201.5,163.7,-163.4,238.6,-116.7,304.1,-78.5,364.9]},{c:"sa",type:"ridge",h:6,w:6,pts:[36,-70.3,53,-4.8,57.2,42,36,116.9,10.6,191.8]},{c:"sa",type:"dunes",h:0,w:150,pts:[231.1,238.6]},{c:"sa",type:"dunes",h:0,w:60,pts:[-171.8,-154.6]},{c:"sa",type:"band",h:0,w:10,pts:[-10.7,-145.2,57.2,-51.6,103.9,42,120.8,135.6]},{c:"sa",type:"green",h:0,w:13,pts:[-48.8,-56.3]},{c:"sa",type:"green",h:0,w:10,pts:[192.9,-14.2]},{c:"sa",type:"green",h:0,w:7,pts:[-231.2,28]},{c:"sa",type:"green",h:0,w:5,pts:[-303.3,-70.3]},{c:"sa",type:"green",h:0,w:6,pts:[-358.5,-154.6]},{c:"sa",type:"green",h:0,w:6,pts:[-142.1,-112.4]},{c:"sa",type:"green",h:0,w:12,pts:[-108.2,318.1]},{c:"sa",type:"green",h:0,w:5,pts:[65.7,18.6]},{c:"ye",type:"ridge",h:20,w:14,pts:[-46.1,615.7,-21.8,557.5,-13.7,512.8,-29.9,454.7]},{c:"om",type:"ridge",h:16,w:8,pts:[561.1,32.3,565.2,72.6,601.7,121.8,650.3,139.7,682.7,157.5]},{c:"ae",type:"ridge",h:9,w:4,pts:[553.1,-35.2,557.8,11.6]},{c:"lb",type:"ridge",h:13,w:4,pts:[-499.6,-487.3,-474.2,-536.4,-455.1,-571.5]},{c:"lb",type:"green",h:0,w:14,pts:[-493.3,-515.4]},{c:"sy",type:"ridge",h:9,w:5,pts:[-419.7,-506.6,-399.4,-533.5]},{c:"sy",type:"ridge",h:8,w:4,pts:[-415.6,-578.2,-407.5,-618.4]},{c:"sy",type:"green",h:0,w:10,pts:[-415.6,-587.1]},{c:"ps",type:"ridge",h:6,w:4,pts:[-521.6,-335.6,-510.8,-377.4,-505.4,-413.3]},{c:"ps",type:"green",h:0,w:12,pts:[-516.2,-395.4]},{c:"jo",type:"ridge",h:10,w:5,pts:[-446.5,-284,-438.2,-343.5,-434.1,-403]},{c:"eg",type:"ridge",h:11,w:7,pts:[-664.5,-213.7,-628,-128.7,-583.4,5.5,-546.9,72.6]},{c:"eg",type:"ridge",h:13,w:5,pts:[-615.8,-168.9,-603.7,-191.3]},{c:"eg",type:"river",h:0,w:5,pts:[-713.1,-303.1,-721.2,-245,-729.3,-195.8,-737.4,-133.2,-705,-75,-664.5,-48.2,-652.3,23.4,-713.1,117.3]},{c:"eg",type:"green",h:0,w:32,pts:[-729.3,-276.3]},{c:"iq",type:"ridge",h:13,w:10,pts:[-79.5,-639.6,-10.6,-630.7,42.1,-572.6,50.2,-545.7]},{c:"iq",type:"river",h:0,w:4,pts:[-87.6,-635.2,-67.3,-603.9,-43,-527.8,-14.6,-469.7,42.1,-429.5,107,-366.8,131.3,-340]},{c:"iq",type:"river",h:0,w:4,pts:[-152.4,-518.9,-95.7,-487.6,-38.9,-438.4,17.8,-393.7,62.4,-366.8,102.9,-366.8]},{c:"sy",type:"river",h:0,w:4,pts:[-322.4,-636.3,-294,-622.9,-249.4,-591.6,-217,-555.8]}],poi:{riyadh:{x:70.8,z:19.1},diriyah:{x:59.3,z:13.9},qassim:{x:-45.9,z:-57.7},tuwaiq:{x:48.7,z:32.6},dahna:{x:108.1,z:23.3},makkah:{x:-212.1,z:172.1},madinah:{x:-230.8,z:29.4},jeddah:{x:-249.5,z:166.5},dammam:{x:214.1,z:-62.4},nafud:{x:-171.8,z:-154.6},rub:{x:231.1,z:238.6},abha:{x:-108.2,z:321.9}},bounds:{minX:-984.6,maxX:703.9,minZ:-680.5,maxZ:642.2}};var jc=Qt.poi.jeddah,Dt={x:jc.x+2,z:jc.z-20,yardR:22,h:2.2,rot:Math.PI/2,pierLen:40};Dt.dock={x:Dt.x-(Dt.yardR+Dt.pierLen+6),z:Dt.z};var $i=Object.fromEntries(Qt.countries.map(n=>[n.key,n.capital])),Mv=[["sa",Qt.poi.makkah,25,9],["sa",Qt.poi.madinah,20,5.6],["ps",$i.ps,16,5],["sy",$i.sy,13,3],["ae",$i.ae,14,1.6],["eg",$i.eg,14,2.4],["iq",$i.iq,10,2.4],["qa",$i.qa,9,1.6],["bh",$i.bh,8,1.5],["kw",$i.kw,10,1.6],["lb",$i.lb,8,1.8],["om",$i.om,10,1.8],["jo",$i.jo,10,5.5],["ye",$i.ye,11,21]],uo=Mv.map(([n,t,e,i])=>({key:n,x:t.x,z:t.z,r:e,h:i})),Sv={sa:"🕋",ye:"🏔️",om:"🏰",ae:"🏙️",qa:"🏟️",bh:"🌊",kw:"🗼",iq:"🌴",sy:"🕌",lb:"🌲",jo:"🏛️",ps:"🕌",eg:"🔺"},Ti=Qt.countries.map(n=>{let t=n.rings[0],e=0,i=0,s=0;for(let r=0,a=t.length-2;r<t.length;a=r,r+=2)e+=(t[a]+t[r])*(t[a+1]-t[r+1]);for(let r=0;r<t.length;r+=2)i+=t[r],s+=t[r+1];return{id:n.key,name:n.name,short:n.name.replace("المملكة العربية ","").replace(" العربية المتحدة",""),capital:n.capital,x:i/(t.length/2),z:s/(t.length/2),r:Math.sqrt(Math.abs(e/2)/Math.PI),open:n.key==="sa",icon:Sv[n.key]||"🏝️",light:null}}),on=Object.fromEntries(Ti.map(n=>[n.id,n])),ho=Qt.poi.riyadh,ln={riyadh:ho,masmak:{x:ho.x-13,z:ho.z+9},diriyah:{x:ho.x-24,z:ho.z-10},tuwaiq:Qt.poi.tuwaiq,qassim:Qt.poi.qassim,dahna:Qt.poi.dahna},ri=Qt.poi,_i={},he={x:0,z:0,cell:12,n:7},ai={x:Dt.dock.x-6,z:Dt.dock.z,yaw:-Math.PI/2},wv={wasat_compass:{x:jc.x-120,z:jc.z-160,clear:66},wasat_capital:{x:Qt.poi.dammam.x+40,z:Qt.poi.dammam.z-20,clear:14},wasat_najd:{x:Qt.poi.madinah.x-70,z:Qt.poi.madinah.z+10,clear:16},wasat_test:{x:Dt.dock.x-30,z:Dt.dock.z+46,clear:16}};function Zp({seaPoint:n,coastPoint:t}){for(let[i,s]of Object.entries(wv)){let r=n(s.x,s.z,s.clear);_i[i]={x:r.x,z:r.z}}let e=_i.wasat_compass;he.x=e.x,he.z=e.z;for(let i of Ti){let s=i.id==="sa"?{x:Dt.x+10,z:Dt.z+40}:i.capital;i.light=t(i.id,s.x,s.z,6,i.id==="sa"?0:Math.min(26,i.r*.7))}}var ne={id:"watani",title:"سفينة الدول",subtitle:"رحلة بحرية بين المملكة والدول العربية",menuTop:"هيا نُبحر!",menuSubtitle:"لعبة ثلاثية الأبعاد في الدراسات الاجتماعية والمواطنة: أبحر بسفينتك بين الدول بأشكالها الحقيقية، وتعرّف على المملكة ومناطقها ومدنها وعواصم جيرانها",islandName:"جزر الدول",plazaName:"ميناء جدة الإسلامي",companionName:"بوصلة",companionHelp:"رفيقتك «بوصلة» تدلّك على الطريق: اتبع السهم الذهبي إلى الشعاع المضيء على الماء، ثم اضغط زر البدء لتبدأ المهمة.",heroName:"ربّان الدول",saveKey:"safinat-watani-v1",exportPrefix:"WATANI1.",appId:"safinat-watani",progressUnit:"مهام",progressGroups:[{kind:"wasat",label:"المملكة",heading:"المملكة العربية السعودية — الاتجاهات والرياض ونجد"}],islandsSoon:"مهام مصر وفلسطين والأردن وسوريا ولبنان والعراق والكويت والبحرين وقطر والإمارات وعُمان واليمن — تُفتح قريبًا بإذن الله",certificate:{title:"شهادة ربّان سفينة الدول",closing:["{أحسنتَ يا ربّان الدول|أحسنتِ يا ربّانة الدول}! {واصل|واصلي} الإبحار بين الدول وتعلّم المزيد."]},palette:{flag:748346,sand:15126426,sea:1925002,gold:13214011,coral:15299419,wood:8016432,woodDark:5585442,sail:16050898,rope:12163683,stone:13482126,mud:13214067,terrain:{sandWet:12166526,sand:15390628,dune:14860156,desert:14266998,plateau:13147240,rock:10123868,rockHigh:12035210,grassA:9417562,grassB:5212732,path:14206097}},ui:{vars:{"--gold":"#d9b04a","--gold2":"#fbeec8","--navy":"#10324a","--navy2":"#174a63","--teal":"#0b6b3a","--txt":"#fdf6e3","--flag":"#0b6b3a","--sand":"#e6cf9a","--sea":"#1d5f8a","--coral":"#e9735b","--ink":"#3b2a14"}}};var ms=Qt.bounds,Tv=80,jp=Math.ceil(Math.max(ms.maxX-ms.minX,ms.maxZ-ms.minZ)+Tv*2),Yt={size:jp,cx:(ms.minX+ms.maxX)/2,cz:(ms.minZ+ms.maxZ)/2,seg:Math.round(jp/4)},Et=Yt.seg+1,pe=Yt.size/Yt.seg,Ei=Yt.cx-Yt.size/2,vi=Yt.cz-Yt.size/2,_s=Qt.countries.map(n=>n.key),gs=null,xs=null,Hr=null;function Ev(){let n=new Int8Array(Et*Et).fill(-1),t=[];Qt.countries.forEach((a,o)=>{for(let l of a.rings){let c=l.length/2,h=1/0,u=-1/0;for(let p=1;p<l.length;p+=2)h=Math.min(h,l[p]),u=Math.max(u,l[p]);let d=Math.max(0,Math.ceil((h-vi)/pe)),f=Math.min(Et-1,Math.floor((u-vi)/pe));for(let p=d;p<=f;p++){let x=vi+p*pe;t.length=0;for(let m=0,g=c-1;m<c;g=m++){let _=l[m*2+1],b=l[g*2+1];_>x!=b>x&&t.push(l[m*2]+(x-_)/(b-_)*(l[g*2]-l[m*2]))}t.sort((m,g)=>m-g);for(let m=0;m+1<t.length;m+=2){let g=Math.max(0,Math.ceil((t[m]-Ei)/pe)),_=Math.min(Et-1,Math.floor((t[m+1]-Ei)/pe));for(let b=g;b<=_;b++)n[p*Et+b]=o}}}});let e=_s.indexOf("sa"),i=Math.ceil(Dt.yardR/pe),s=Math.round((Dt.x-Ei)/pe),r=Math.round((Dt.z-vi)/pe);for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++)o*o+a*a<=i*i&&(n[(r+a)*Et+s+o]=e);for(let a of uo){let o=_s.indexOf(a.key),l=Math.ceil((a.r+5)/pe),c=Math.round((a.x-Ei)/pe),h=Math.round((a.z-vi)/pe);for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++)d*d+u*u<=l*l&&(n[(h+u)*Et+c+d]=o)}return n}function Av(n){let e=new Float32Array(Et*Et),i=new Float32Array(Et*Et),s=new Int8Array(n);for(let l=0;l<Et*Et;l++)e[l]=n[l]>=0?1e9:0,i[l]=n[l]>=0?0:1e9;let r=1.4142,a=(l,c)=>{for(let h=0;h<Et;h++)for(let u=0;u<Et;u++){let d=h*Et+u,f=l[d];if(f===0)continue;let p=(x,m)=>{l[x]+m<f&&(f=l[x]+m,c&&(s[d]=s[x]))};u>0&&p(d-1,1),h>0&&(p(d-Et,1),u>0&&p(d-Et-1,r),u<Et-1&&p(d-Et+1,r)),l[d]=f}for(let h=Et-1;h>=0;h--)for(let u=Et-1;u>=0;u--){let d=h*Et+u,f=l[d];if(f===0)continue;let p=(x,m)=>{l[x]+m<f&&(f=l[x]+m,c&&(s[d]=s[x]))};u<Et-1&&p(d+1,1),h<Et-1&&(p(d+Et,1),u<Et-1&&p(d+Et+1,r),u>0&&p(d+Et-1,r)),l[d]=f}};a(e,!1),a(i,!0);let o=new Float32Array(Et*Et);for(let l=0;l<Et*Et;l++)o[l]=n[l]>=0?e[l]*pe:-i[l]*pe;return{dist:o,near:s}}var Rv=Qt.features.map(n=>{let t=n.pts,e=1/0,i=-1/0,s=1/0,r=-1/0;for(let o=0;o<t.length;o+=2)e=Math.min(e,t[o]),i=Math.max(i,t[o]),s=Math.min(s,t[o+1]),r=Math.max(r,t[o+1]);let a=n.w*(n.type==="ridge"?2.8:2.2);return{...n,ci:_s.indexOf(n.c),bb:[e-a,i+a,s-a,r+a]}});function Cv(n,t,e){if(n.length===2)return Math.hypot(t-n[0],e-n[1]);let i=1/0;for(let s=0;s+3<n.length;s+=2){let r=n[s],a=n[s+1],o=n[s+2]-r,l=n[s+3]-a,c=Jt(((t-r)*o+(e-a)*l)/(o*o+l*l||1),0,1);i=Math.min(i,Math.hypot(t-r-c*o,e-a-c*l))}return i}function Kp(n,t,e,i){i.ridge=0,i.dune=0,i.green=0,i.river=0;for(let s of Rv){if(s.ci!==e||n<s.bb[0]||n>s.bb[1]||t<s.bb[2]||t>s.bb[3])continue;let r=Cv(s.pts,n,t);switch(s.type){case"ridge":i.ridge+=s.h*(1-Ee(0,s.w*2.6,r))**1.6;break;case"dunes":case"band":i.dune=Math.max(i.dune,1-Ee(s.w*.55,s.w,r));break;case"green":i.green=Math.max(i.green,1-Ee(s.w*.5,s.w,r));break;case"river":i.river=Math.max(i.river,1-Ee(s.w*.3,s.w*1.6,r));break}}return i}var Yi={},Pv={sa:7,ye:5,om:3,ae:1.5,qa:1,bh:.6,kw:1,iq:2.5,sy:5,lb:5,jo:6,ps:4,eg:3};function Iv(n,t,e){let i=Hr[e];if(i<=0)return-1.1-Ee(0,18,-i)*9.5;let s=xs[e],r=_s[s],a=.35+2.4*Ee(0,24,i);a+=(Pv[r]||2)*Ee(10,160,i),a+=co(n*.02,t*.02,3,5)*.9*Ee(4,20,i),Kp(n,t,s,Yi),Yi.ridge>0&&(a+=Yi.ridge*(.7+.55*Math.max(0,co(n*.035,t*.035,4,11)+.3))*Ee(1,9,i)),Yi.dune>0&&(a+=Yi.dune*2.2*Math.abs(Math.sin(n*.16+Math.sin(t*.045)*2.2))*Ee(3,14,i)),Yi.river>0&&(a=Math.max(.3,a-Yi.river*1.6));let o=Math.hypot(n-Dt.x,t-Dt.z),l=1-Ee(Dt.yardR-4,Dt.yardR+10,o);l>0&&(a=a+(Dt.h-a)*l);for(let c of uo){let h=Math.hypot(n-c.x,t-c.z);if(h<c.r+12){let u=1-Ee(c.r*.8,c.r+12,h);a=a+(c.h-a)*u}}return a}function sd(){xs=Ev();let n=Av(xs);Hr=n.dist,Qp=n.near,gs=new Float32Array(Et*Et);for(let t=0;t<Et;t++)for(let e=0;e<Et;e++)gs[t*Et+e]=Iv(Ei+e*pe,vi+t*pe,t*Et+e)}var Qp=null;function hn(n,t){let e=(n-Ei)/pe,i=(t-vi)/pe;if(e<0||i<0||e>=Et-1||i>=Et-1)return-12;let s=Math.floor(e),r=Math.floor(i),a=e-s,o=i-r,l=gs[r*Et+s],c=gs[r*Et+s+1],h=gs[(r+1)*Et+s],u=gs[(r+1)*Et+s+1];return(l+(c-l)*a)*(1-o)+(h+(u-h)*a)*o}function tm(n,t){return Math.hypot(hn(n+2,t)-hn(n-2,t),hn(n,t+2)-hn(n,t-2))/4}function Gr(n,t){let e=Math.round((n-Ei)/pe),i=Math.round((t-vi)/pe);if(e<0||i<0||e>=Et||i>=Et)return null;let s=i*Et+e,r=xs[s]>=0?xs[s]:Qp[s];return r<0?null:{key:_s[r],land:xs[s]>=0,coast:Hr[s]}}var cn=Object.fromEntries(Object.entries(ne.palette.terrain).map(([n,t])=>[n,new at(t)])),Jp=new at,Lv=new Set(["lb","sy","ps"]);function em(n,t,e,i,s,r){let a=xs[s];if(a<0)return r.copy(cn.sandWet),r;let o=_s[a],l=Jt(co(n*.02,t*.02,2,7)*.9+.5,0,1);Kp(n,t,a,Yi),r.copy(cn.desert).lerp(cn.plateau,l*.6),o==="sa"&&r.lerp(cn.plateau,Ee(40,160,Hr[s])*.5),Yi.dune>0&&r.lerp(cn.dune,Yi.dune*.85),Jp.copy(cn.grassA).lerp(cn.grassB,l);let c=Math.max(Yi.green*.85,Yi.river);return Lv.has(o)&&(c=Math.max(c,.55*Ee(1,4,e)*(.6+.4*l))),(o==="ye"||o==="sa")&&(c=Math.max(c,.5*Ee(14,22,e)*(1-Ee(28,36,e))*l)),r.lerp(Jp,c),r.lerp(cn.rock,Ee(12,26,e)*.55),r.lerp(cn.sand,1-Ee(.8,2.4,e)),e<.5&&r.lerp(cn.sandWet,1-Ee(-.8,.5,e)),r.lerp(cn.rock,Ee(.55,.95,i)*.85),r.multiplyScalar(.94+.28*co(n*.12,t*.12,2,3)),r}function rd(){let n=new Ci(Yt.size,Yt.size,Yt.seg,Yt.seg);n.rotateX(-Math.PI/2),n.translate(Yt.cx,0,Yt.cz);let t=n.attributes.position,e=new Int32Array(t.count);for(let l=0;l<t.count;l++){let c=Math.round((t.getX(l)-Ei)/pe),h=Math.round((t.getZ(l)-vi)/pe);e[l]=h*Et+c,t.setY(l,gs[e[l]])}n.computeVertexNormals();let i=n.attributes.normal,s=new Float32Array(t.count*3),r=new at;for(let l=0;l<t.count;l++){let c=Math.max(i.getY(l),.05),h=Math.sqrt(Math.max(0,1-c*c))/c;em(t.getX(l),t.getZ(l),t.getY(l),h,e[l],r),s[l*3]=r.r,s[l*3+1]=r.g,s[l*3+2]=r.b}n.setAttribute("color",new ve(s,3));let a=new Te({vertexColors:!0,roughness:1,metalness:0,map:Wp()}),o=new Xt(n,a);return o.receiveShadow=!0,o.name="terrain",o}function ad(n){let t=new Uint8Array(Et*Et);for(let a=0;a<Et*Et;a++)t[a]=Jt((gs[a]+10)/20,0,1)*255;let e=new Rs(t,Et,Et,Ur,pi);e.minFilter=e.magFilter=ni,e.needsUpdate=!0;let i=new we({transparent:!0,depthWrite:!1,uniforms:{uTime:n.uTime,uDepth:{value:e},uMap:{value:new ye(Ei,vi,pe,Et)},uSunDir:n.uLightDir,uSunColor:n.uSunColor,uZenith:n.uZenith,uHorizon:n.uHorizon,uFogColor:n.uFogColor,uFog:n.uFog,uDay:n.uDay},vertexShader:`
      varying vec3 vWorld;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`
      uniform float uTime; uniform sampler2D uDepth; uniform vec4 uMap;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uZenith; uniform vec3 uHorizon;
      uniform vec3 uFogColor; uniform vec2 uFog; uniform float uDay;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y); }
      float waveH(vec2 p){ float t = uTime;
        return vnoise(p*0.08 + vec2(t*0.20, t*0.13))*0.55 + vnoise(p*0.23 - vec2(t*0.26, -t*0.18))*0.30 + vnoise(p*0.7 + vec2(-t*0.5, t*0.4))*0.15; }
      void main(){
        vec2 p = vWorld.xz;
        vec2 uv = ((p - uMap.xy) / uMap.z + 0.5) / uMap.w;
        float th = texture2D(uDepth, uv).r * 20.0 - 10.0;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) th = -10.0;
        float depth = max(-th, 0.0);
        float dcam = distance(cameraPosition, vWorld);
        float e = 0.7; float h0 = waveH(p);
        float hx = waveH(p + vec2(e, 0.0)) - h0; float hz = waveH(p + vec2(0.0, e)) - h0;
        float att = 1.0 - smoothstep(25.0, 220.0, dcam) * 0.86;
        vec3 N = normalize(vec3(-hx * 1.2 * att, 1.0, -hz * 1.2 * att));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = 0.045 + 0.7 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
        vec3 shallow = vec3(0.08, 0.66, 0.64);
        vec3 deep = vec3(0.02, 0.16, 0.33);
        vec3 body = mix(shallow, deep, smoothstep(0.0, 9.0, depth + h0 - 0.5)) * uDay * uDay;
        vec3 col = mix(body, sky, fres);
        col += uSunColor * pow(max(dot(R, uSunDir), 0.0), 220.0) * 2.5;
        float fn = vnoise(p * 0.9 + uTime * 0.3);
        float surge = depth + (fn - 0.5) * 0.52 + sin(uTime * 1.75 + h0 * 5.0) * 0.19;
        float foam = 1.0 - smoothstep(0.1, 0.57, surge);
        float band = smoothstep(0.78, 1.0, sin(depth * 5.0 + uTime * 1.6 + h0 * 7.0 + fn)) * (1.0 - smoothstep(0.5, 2.6, depth));
        float f = clamp(foam * 0.85 + band * 0.4, 0.0, 1.0);
        col = mix(col, vec3(0.9, 1.0, 0.97) * uDay * uDay, f);
        float alpha = max(mix(0.62, 0.96, smoothstep(0.0, 2.4, depth)), f);
        col = mix(col, uFogColor, smoothstep(uFog.x, uFog.y, dcam));
        gl_FragColor = vec4(col, alpha);
      }`}),s=new Ci(9e3,9e3,1,1);s.rotateX(-Math.PI/2);let r=new Xt(s,i);return r.position.set(Yt.cx,0,Yt.cz),r.renderOrder=2,r.name="water",r}function Pi(n,t){return[(n-Ei)/Yt.size,(t-vi)/Yt.size]}var nd=(n,t,e)=>{n.beginPath();for(let i=0;i<t.length;i+=2){let s=(t[i]-Ei)/Yt.size*e,r=(t[i+1]-vi)/Yt.size*e;i?n.lineTo(s,r):n.moveTo(s,r)}n.closePath()},fo=(n,t,e,i,s,r,a)=>{n.font=`900 ${Math.round(r)}px Cairo, sans-serif`,n.lineWidth=Math.max(2,r/4.5),n.strokeStyle="rgba(253,246,227,.92)",n.strokeText(t,e,i),n.fillStyle=a,n.fillText(t,e,i)};function Jc(n=512,{labels:t=!0,rose:e=!0,regions:i=!0,cities:s=!0}={}){let r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d",{willReadFrequently:!0}),o=a.createImageData(n,n),l=new at(9419204),c=new at(5211808),h=new at,u=new at;for(let d=0;d<n;d++)for(let f=0;f<n;f++){let p=Ei+(f+.5)/n*Yt.size,x=vi+(d+.5)/n*Yt.size,m=hn(p,x);if(m<0)u.copy(l).lerp(c,Jt(-m/11,0,1)),m>-1.6&&u.lerp(new at(3890539),.55);else{let _=Math.round((p-Ei)/pe),b=Math.round((x-vi)/pe);em(p,x,m,tm(p,x),b*Et+_,h),u.copy(h).lerp(new at(15325098),.35),u.multiplyScalar(Jt(1+(hn(p-3,x-3)-hn(p+3,x+3))*.05,.75,1.25))}u.convertLinearToSRGB();let g=(d*n+f)*4;o.data[g]=Jt(u.r,0,1)*255,o.data[g+1]=Jt(u.g,0,1)*255,o.data[g+2]=Jt(u.b,0,1)*255,o.data[g+3]=255}a.putImageData(o,0,0),a.strokeStyle="rgba(59,42,20,.16)",a.lineWidth=Math.max(1,n/512);for(let d=1;d<10;d++){let f=d/10*n;a.beginPath(),a.moveTo(f,0),a.lineTo(f,n),a.moveTo(0,f),a.lineTo(n,f),a.stroke()}if(i){a.save();let d=Qt.countries.find(f=>f.key==="sa");a.beginPath();for(let f of d.rings)nd(a,f,n);a.clip(),a.strokeStyle="rgba(150,70,40,.75)",a.lineWidth=Math.max(1,n/700),a.setLineDash([n/160,n/260]);for(let f of Qt.regions)for(let p of f.rings)nd(a,p,n),a.stroke();a.restore()}a.strokeStyle="rgba(59,42,20,.8)",a.lineWidth=Math.max(1,n/600);for(let d of Qt.countries)for(let f of d.rings)nd(a,f,n),a.stroke();if(e&&nm(a,n*.9,n*.1,n*.06),t){a.textAlign="center",a.direction="rtl",a.textBaseline="middle";let d=n/46;if(s){for(let x of Qt.cities){let[m,g]=Pi(x.x,x.z),_=x.kind==="city"?n/420:n/300;a.beginPath(),a.arc(m*n,g*n,_,0,7),a.fillStyle=x.kind==="holy"?"#0b6b3a":"#7a3a1c",a.fill(),(n>=900||x.kind!=="city")&&fo(a,x.name,m*n,g*n-d*.8,n,d*(x.kind==="city"?.6:.78),x.kind==="holy"?"#0b5a31":"#4a2a14")}if(n>=900)for(let x of Qt.regions){let[m,g]=Pi(x.x,x.z);fo(a,x.name.replace("منطقة ",""),m*n,g*n+d*.7,n,d*.55,"rgba(150,70,40,.9)")}}for(let x of Qt.countries){let[m,g]=Pi(x.capital.x,x.capital.z);x.key!=="sa"&&(a.beginPath(),a.arc(m*n,g*n,n/260,0,7),a.fillStyle="#b54a36",a.fill(),fo(a,x.capital.name,m*n,g*n-d*.75,n,d*.62,"#7a3a1c"));let _=im(x),[b,y]=Pi(_.x,_.z);fo(a,x.name,b*n,y*n,n,x.key==="sa"?d*1.25:d*.85,x.key==="sa"?"#0b6b3a":"#3b2a14")}let[f,p]=Pi(Dt.x,Dt.z);fo(a,"⚓",f*n-d*1.2,p*n,n,d,"#7a3a1c")}return a.strokeStyle="#3b2a14",a.lineWidth=n/90,a.strokeRect(0,0,n,n),r}function im(n){let t=n.rings[0],e=0,i=0;for(let r=0;r<t.length;r+=2)e+=t[r],i+=t[r+1];e/=t.length/2,i/=t.length/2;let s={bh:[0,-22],qa:[10,30],lb:[-30,-4],ps:[-34,10],kw:[12,-18],ae:[0,30],sa:[20,60]}[n.key];return s?{x:e+s[0],z:i+s[1]}:{x:e,z:i}}function nm(n,t,e,i){n.save(),n.translate(t,e),n.fillStyle="rgba(253,246,227,.85)",n.beginPath(),n.arc(0,0,i*1.05,0,7),n.fill(),n.strokeStyle="#3b2a14",n.lineWidth=i*.04,n.stroke();for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=s%2?i*.55:i*.95;n.save(),n.rotate(r),n.beginPath(),n.moveTo(0,-a),n.lineTo(i*.12,0),n.lineTo(0,0),n.closePath(),n.fillStyle=s===0?"#e9735b":"#0b6b3a",n.fill(),n.beginPath(),n.moveTo(0,-a),n.lineTo(-i*.12,0),n.lineTo(0,0),n.closePath(),n.fillStyle=s===0?"#b54a36":"#c9a13b",n.fill(),n.restore()}n.fillStyle="#3b2a14",n.font=`900 ${Math.round(i*.34)}px Cairo, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("ش",0,-i*1.3),n.restore()}function Dv(n,t,e){let i=null,s=1/0;for(let r=0;r<Et;r++)for(let a=0;a<Et;a++){let o=r*Et+a;if(Hr[o]>-e)continue;let l=Ei+a*pe,c=vi+r*pe,h=(l-n)**2+(c-t)**2;h<s&&(s=h,i={x:l,z:c})}return i||{x:n,z:t}}function Nv(n,t,e,i=6,s=0){let r=_s.indexOf(n),a=null,o=1/0;for(let l=0;l<Et;l++)for(let c=0;c<Et;c++){let h=l*Et+c;if(xs[h]!==r||Math.abs(Hr[h]-i)>pe*.75)continue;let u=Ei+c*pe,d=vi+l*pe,f=(u-t)**2+(d-e)**2;f<s*s||f<o&&(o=f,a={x:u,z:d})}return a||{x:t,z:e}}var sm=(n,t,e=.55,i=.3)=>new Te({vertexColors:!0,color:n,metalness:e,roughness:i,emissive:t,emissiveIntensity:.55}),Kc=null;function Zi(){return Kc||(Kc={gold:sm(16777215,4862464,.6,.28),lead:sm(16777215,1053720,.35,.45),glaze:new Te({vertexColors:!0,roughness:.35,metalness:.1}),rock:rm(Uv(),8),rockDrum:rm(Fv(),1),stone:Vr(Ov("#e4d3ad","#cdb88e"),6,3),haram:Vr(Qc("#f1ece0","#d9cfb9","#9a8a6a",3),10,4),nabawi:Vr(Qc("#efe3c8","#d8c7a4","#7c6a4c",2),10,4),zayed:Vr(Qc("#fbfbf8","#e9e9e4","#c9b47a",2),8,3.2),umayyad:Vr(zv(),8,4),qibli:Vr(Qc("#d9ccb0","#c4b48f","#5c5040",1),6,4)},Kc)}function rm(n,t){return n.wrapS=On,n.repeat.set(t,1),new Te({map:n,roughness:.6})}function Vr(n,t,e){n.wrapS=n.wrapT=On;let i=new Te({map:n,roughness:.8});return i.userData.unit=[t,e],i}function am(n,t,e,i,s,r,a,o,l=16){n.fillStyle=r,n.fillRect(t,e,i,s);for(let c=e;c<e+s;c+=l)for(let h=t;h<t+i;h+=l)n.fillStyle=a,n.beginPath(),n.moveTo(h+l/2,c+2),n.lineTo(h+l-2,c+l/2),n.lineTo(h+l/2,c+l-2),n.lineTo(h+2,c+l/2),n.fill(),n.fillStyle=o,n.fillRect(h+l/2-1.5,c+l/2-1.5,3,3)}function eh(n,t,e,i,s,r,a){n.fillStyle=a,n.beginPath(),n.moveTo(t-i/2-3,e+s),n.lineTo(t-i/2-3,e+i/2),n.arc(t,e+i/2,i/2+3,Math.PI,0),n.lineTo(t+i/2+3,e+s),n.fill(),n.fillStyle=r,n.beginPath(),n.moveTo(t-i/2,e+s),n.lineTo(t-i/2,e+i/2),n.arc(t,e+i/2,i/2,Math.PI,0),n.lineTo(t+i/2,e+s),n.fill()}function Uv(){return Yn(512,256,(n,t,e)=>{n.fillStyle="#ece8e0",n.fillRect(0,0,t,e);let i=xi(5);for(let s=0;s<40;s++){n.strokeStyle=`rgba(150,150,160,${.15+i()*.2})`,n.lineWidth=1,n.beginPath();let r=150+i()*100;n.moveTo(i()*t,r),n.bezierCurveTo(i()*t,r+20,i()*t,r-20,i()*t,r+i()*20),n.stroke()}for(let s=0;s<7;s++)n.strokeStyle="#c9c3b6",n.lineWidth=2,n.strokeRect(10+s*72,150,62,98);am(n,0,18,t,128,"#1f5ea8","#2f7fc8","#f2d67a",16);for(let s=0;s<7;s++)eh(n,37+s*73,48,38,92,"#0e2d5c","#f1e6c4");for(let s=0;s<7;s++){n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=1.5;for(let r=1;r<4;r++)n.beginPath(),n.moveTo(37+s*73-19,70+r*18),n.lineTo(37+s*73+19,70+r*18),n.stroke()}n.fillStyle="#132e66",n.fillRect(0,0,t,20),n.strokeStyle="#f2e6c2",n.lineWidth=2,n.beginPath();for(let s=0;s<t;s+=4)n.lineTo(s,10+Math.sin(s*.35)*4*Math.sin(s*.05));n.stroke(),n.fillStyle="#d8d1c0",n.fillRect(0,144,t,6),n.fillStyle="#0f2552",n.fillRect(0,0,4,e),n.fillRect(t-4,0,4,e)})}function Fv(){return Yn(1024,128,(n,t,e)=>{am(n,0,0,t,e,"#1d58a0","#3384cc","#f4dc8a",14);for(let i=0;i<16;i++)eh(n,32+i*64,26,26,80,"#0b2550","#efe2bd");n.fillStyle="#132e66",n.fillRect(0,0,t,14),n.fillRect(0,e-10,t,10)})}function Ov(n,t){return Yn(256,128,(e,i,s)=>{let r=xi(9);e.fillStyle=t,e.fillRect(0,0,i,s);for(let a=0;a<s;a+=16)for(let o=a/16%2?-16:0;o<i;o+=32){let l=r()*18-9;e.fillStyle=kv(n,l),e.fillRect(o+1,a+1,30,14)}})}function Qc(n,t,e,i){return Yn(256,128,(s,r,a)=>{s.fillStyle=n,s.fillRect(0,0,r,a),s.fillStyle=t,s.fillRect(0,0,r,8),s.fillRect(0,a-6,r,6);let o=(a-14)/i;for(let l=0;l<i;l++)for(let c=0;c<4;c++)eh(s,32+c*64,10+l*o+4,34,o-8,e,t)})}function zv(){return Yn(256,128,(n,t,e)=>{n.fillStyle="#c9a54a",n.fillRect(0,0,t,70);let i=xi(3);for(let s=0;s<9;s++){let r=i()*t,a=12+i()*40;n.fillStyle="#3f7a4a",n.beginPath(),n.ellipse(r,a,10+i()*10,14,0,0,6.28),n.fill(),n.fillStyle="#6b4a2a",n.fillRect(r-1.5,a+8,3,18)}n.fillStyle="#e8dcc0",n.fillRect(0,70,t,e-70);for(let s=0;s<4;s++)eh(n,32+s*64,76,40,50,"#5a4a36","#b39a6a");n.fillStyle="#8a6a3a",n.fillRect(0,66,t,4)})}function kv(n,t){let e=parseInt(n.slice(1),16),i=s=>Math.max(0,Math.min(255,s+t));return`rgb(${i(e>>16)},${i(e>>8&255)},${i(e&255)})`}var Xs=class{constructor(){this.parts=new Map}box(t,e,i,s,r,a,o,l=0){let c=new Se(e,i,s),[h,u]=t.userData.unit||[e,i],d=c.attributes.uv;for(let f=0;f<6;f++){let p=f<2?s:(f<4,e),x=f<2?i:f<4?s:i;for(let m=0;m<4;m++){let g=f*4+m;d.setXY(g,d.getX(g)*p/h,d.getY(g)*x/u)}}return this.add(t,c,r,a,o,l)}add(t,e,i,s,r,a=0,o=0){return e.rotateX(o),e.rotateY(a),e.translate(i,s,r),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(e.index?e.toNonIndexed():e),this}flush(t){for(let[e,i]of this.parts){let s=new Xt(Bc(i,!1),e);s.castShadow=s.receiveShadow=!0,t.add(s)}this.parts.clear()}};function Oi(n,t,e,i,s=1,r=0){n.cyl(.05*s,.07*s,.9*s,15254362,t,e+.45*s,i,6),n.sphere(.13*s,15254362,t,e+.55*s,i,1,1,1,8,6),n.sphere(.1*s,15254362,t,e+.82*s,i,1,1,1,8,6),n.torus(.26*s,.05*s,15254362,t,e+1.18*s,i,0,14,Math.PI*1.35,r,Math.PI*.32)}function om(n,t,e,i,s,r=16,a=.45,o=15854816,l=9410204){n.cyl(a*1.35,a*1.5,r*.12,o,e,i+r*.06,s,12),n.cyl(a,a*1.05,r*.88,o,e,i+r*.12+r*.44,s,12);for(let c of[.55,.8])n.cyl(a*1.9,a*1.2,.45,o,e,i+r*c,s,14),n.torus(a*1.85,.06,14208952,e,i+r*c+.45,s,Math.PI/2,18);t.lead.add(new We(a*1.1,r*.26,12),l,e,i+r+r*.13,s),Oi(t.gold,e,i+r+r*.26,s,.7*(r/16))}function ih(n,t,e,i,s,r=18,a=1,o=15854816,l=14274489){let c=a;n.box(1.9*c,r*.3,1.9*c,o,e,i+r*.15,s),n.box(2.2*c,.35*c,2.2*c,l,e,i+r*.3,s),n.cyl(.85*c,.9*c,r*.32,o,e,i+r*.3+r*.16,s,8),n.cyl(1.35*c,.9*c,.4*c,l,e,i+r*.62,s,8),n.torus(1.3*c,.07*c,l,e,i+r*.62+.3*c,s,Math.PI/2,16),n.cyl(.68*c,.72*c,r*.2,o,e,i+r*.62+r*.1,s,12),n.cyl(1.1*c,.72*c,.35*c,l,e,i+r*.82,s,12),n.torus(1.05*c,.06*c,l,e,i+r*.82+.25*c,s,Math.PI/2,16);for(let h=0;h<8;h++){let u=h*Math.PI/4;n.cyl(.07*c,.07*c,r*.08,o,e+Math.cos(u)*.5*c,i+r*.86,s+Math.sin(u)*.5*c,5)}n.cyl(.62*c,.62*c,.2*c,l,e,i+r*.9+.1*c,s,12),t.gold.sphere(.58*c,15254362,e,i+r*.9+.4*c,s,1,1.35,1,14,10),Oi(t.gold,e,i+r*.9+1.1*c,s,1*c)}function Ws(n,t,e,i,s,r=13,a=1,o=14272931,l=9410204,c=!1){let h=a;n.box(1.8*h,r*.72,1.8*h,o,e,i+r*.36,s);for(let d of[.3,.55])for(let[f,p,x]of[[0,.91,0],[0,-.91,0],[.91,0,Math.PI/2],[-.91,0,Math.PI/2]])n.arch(.45*h,.8*h,5983288,e+f*h,i+r*d,s+p*h,x,.06);n.box(2.4*h,.35*h,2.4*h,o,e,i+r*.72+.17*h,s);for(let d=-2;d<=2;d++)for(let[f,p]of[[d*.5,1.15],[d*.5,-1.15],[1.15,d*.5],[-1.15,d*.5]])n.box(.22*h,.4*h,.22*h,o,e+f*h,i+r*.72+.55*h,s+p*h);c?n.cyl(.75*h,.8*h,r*.16,o,e,i+r*.72+r*.08+.35*h,s,8):n.box(1.2*h,r*.16,1.2*h,o,e,i+r*.72+r*.08+.35*h,s);let u=i+r*.88+.35*h;t.lead.dome(.75*h,l,e,u,s,1.25,12),Oi(t.gold,e,u+.85*h,s,.8*h)}function th(n,t,e,i,s,r,a,o=14267738,l=15854816,c=1.1,h="gold"){n.cyl(r*1.02,r*1.05,a,l,e,i+a/2,s,20);let u=Math.max(8,Math.round(r*5));for(let d=0;d<u;d++){let f=d/u*Math.PI*2;n.arch(r*.22,a*.45,4866102,e+Math.sin(f)*r*1.04,i+a*.2,s+Math.cos(f)*r*1.04,f,.05)}t[h].dome(r,o,e,i+a,s,c,22),Oi(t.gold,e,i+a+r*c-.05,s,Math.max(.6,r*.35))}function Zn(n,t,e,i,s,r,a,o,l=15854816,c=1.6){let h=Math.hypot(i-t,s-e),u=Math.atan2(i-t,s-e)+Math.PI/2,d=(i-t)/h,f=(s-e)/h,p=h/o,x=Math.min(.5,p*.22);for(let m=0;m<=o;m++){let g=t+d*p*m,_=e+f*p*m;n.box(x,a*.62,x,l,g,r+a*.31,_,u)}for(let m=0;m<o;m++){let g=t+d*p*(m+.5),_=e+f*p*(m+.5);n.archTop(p-x,.25,l,g,r+a*.62,_,u)}n.add(new Se(h,a*.38-p*.25,.3),l,(t+i)/2,r+a*.62+p*.25+(a*.38-p*.25)/2,(e+s)/2,0,u,0),n.add(new Se(h+.2,.25,c),l,(t+i)/2,r+a+.1,(e+s)/2,0,u,0)}function Bv(n,t,e,i,s,r){n.cyl(.14*s,.22*s,1.4*s,7034424,t,e+.7*s,i,6);for(let a=0;a<3;a++)n.sphere(.9*s,a?8361064:7177306,t+(r()-.5)*s,e+1.8*s+r()*.4*s,i+(r()-.5)*s,1.1,.75,1.1,8,6)}function lm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=Zi(),o=new Xs,l=22,c=30;s.box(l,.4,c,15260864,t,i+.2,e);for(let v=-4;v<=4;v++)s.box(.08,.02,c-1,13812898,t+v*2.4,i+.41,e);let h=2.6;o.box(a.stone,l+1,h+3,.8,t,i-3+(h+3)/2,e-c/2),o.box(a.stone,l+1,h+3,.8,t,i-3+(h+3)/2,e+c/2),o.box(a.stone,.8,h+3,c,t-l/2,i-3+(h+3)/2,e),o.box(a.stone,.8,h+3,c,t+l/2,i-3+(h+3)/2,e);for(let v=0;v<22;v++)for(let[M,A,R]of[[-l/2,-c/2,"x"],[-l/2,c/2,"x"],[-l/2,-c/2,"z"],[l/2,-c/2,"z"]]){let L=(v+.5)/22;R==="x"?s.box(.35,.45,.85,14272931,t+M+L*l,i+h+.2,e+A):s.box(.85,.45,.35,14272931,t+M,i+h+.2,e+A+L*c)}s.box(1.2,3.2,3.6,13811866,t+l/2+.4,i+1.6,e-3),r.lead.dome(.7,9410204,t+l/2+.4,i+3.2,e-3.8,1,12),r.lead.dome(.7,9410204,t+l/2+.4,i+3.2,e-2.2,1,12);let u=t-.6,d=e-3.5,f=i+1.2;s.box(12.5,1,12.5,14866108,u,i+.9,d);for(let[v,M,A]of[[0,6.6,0],[0,-6.6,0],[6.6,0,Math.PI/2],[-6.6,0,Math.PI/2]]){for(let U=0;U<4;U++)s.add(new Se(3.2,.25,.35),14273711,u+v+(A?Math.sign(v)*U*.3:0),i+.35+U*.25,d+M+(A?0:Math.sign(M)*U*.3),0,A,0);let R=u+v*.92,L=d+M*.92;for(let U=-2;U<=2;U++){let B=R+(A?0:U*.75),D=L+(A?U*.75:0);s.cyl(.09,.1,1.8,15656658,B,f+.9,D,6)}for(let U=-2;U<2;U++)s.archTop(.7,.15,15656658,R+(A?0:(U+.5)*.75),f+1.8,L+(A?(U+.5)*.75:0),A?Math.PI/2:0);s.add(new Se(3.3,.3,.25),15656658,R,f+2.35,L,0,A,0)}let p=3.9,x=3.4;{let v=new Ve(p,p,x,8,1,!0,Math.PI/8);o.add(a.rock,v,u,f+x/2,d),s.cyl(p*1.01,p*1.01,.3,1257062,u,f+x+.15,d,8),s.cyl(p*.98,p*.98,.1,15788248,u,f+.05,d,8),s.add(new Ve(2.25,p*.98,.7,8,1,!1,Math.PI/8),10134443,u,f+x+.65,d);for(let[A,R,L]of[[0,1,0],[0,-1,0],[1,0,Math.PI/2],[-1,0,Math.PI/2]]){let U=u+A*p*.93,B=d+R*p*.93;s.add(new Se(1.7,1.9,.6),15327954,U+A*.25,f+.95,B+R*.25,0,L,0),s.arch(.9,1.1,5914146,U+A*.56,f,B+R*.56,L,.05),s.add(new Se(1.8,.18,.9),10134443,U+A*.35,f+1.95,B+R*.35,0,L,0)}let M=new Ve(2.2,2.2,1.7,32,1,!0);o.add(a.rockDrum,M,u,f+x+1+.85,d),s.cyl(2.28,2.28,.2,1257062,u,f+x+2.75,d,32),r.gold.dome(2.3,15909434,u,f+x+2.8,d,1.12,32),r.gold.cyl(.12,.25,.5,15909434,u,f+x+2.8+2.55,d,10),Oi(r.gold,u,f+x+2.8+2.75,d,1)}{let v=u+5.3,M=d+.4;for(let A=0;A<11;A++){let R=A/11*6.28;s.cyl(.07,.07,1.6,15656658,v+Math.cos(R)*1.1,f+.8,M+Math.sin(R)*1.1,5)}s.cyl(1.25,1.25,.3,3104666,v,f+1.75,M,11),s.cyl(.6,.65,.6,3104666,v,f+2.2,M,6),r.lead.dome(.62,9410204,v,f+2.5,M,1.1,14),Oi(r.gold,v,f+3.15,M,.45)}let m=t-1.2,g=e+c/2-5.2,_=8,b=9,y=3.6;o.box(a.qibli,_,y,b,m,i+y/2+.4,g),s.add(new Ve(.01,_*.62,1.4,4,1,!1,Math.PI/4),9410204,m,i+y+.4+.7,g,0,0,0,1,1,b/_*1);for(let v of[-1,1])s.box(_*.35,y*.8,b*.9,13812898,m+v*(_*.5+_*.17),i+y*.4+.4,g);s.cyl(1.55,1.6,1.3,14273712,m,i+y+1+.65,g+b/2-2,16),r.lead.dome(1.6,9081240,m,i+y+2.3,g+b/2-2,1.25,22),Oi(r.gold,m,i+y+2.3+2,g+b/2-2,.75);let E=g-b/2-.9;s.box(_,2.6,1.6,14734520,m,i+1.7,E);for(let v=0;v<7;v++)s.arch(.75,1.4,4865582,m-_/2+.57+v*(_-1.14)/6,i+.4,E-.82,0,.05);s.box(_+.2,.25,1.8,13352347,m,i+3.1,E),Ws(s,r,t+l/2-1.2,i,e-c/2+4,11,.95,14272931,9410204,!0),Ws(s,r,t-l/2+1.2,i,e-c/2+1.2,12,1,14272931,9410204,!1),Ws(s,r,t-l/2+1,i,e+1,11,.9,14272931,9410204,!1),Ws(s,r,t-l/2+1.4,i,e+c/2-1.4,10,.85,14272931,9410204,!0);let T=xi(17);for(let v=0;v<26;v++){let M=(T()-.5)*(l-3),A=(T()-.5)*(c-3);Math.abs(M+.6)<7.6&&Math.abs(A+3.5)<7.6||Math.abs(M+1.2)<5.5&&A>c/2-12||Bv(s,t+M,i+.4,e+A,.75+T()*.35,T)}return s.cyl(.7,.8,.6,15260864,t+4,i+.7,e+5,12),r.lead.dome(.55,9410204,t+4,i+1,e+5,1,10),n.scene.add(s.mesh(ae.flat),r.gold.mesh(a.gold),r.lead.mesh(a.lead)),o.flush(n.scene),n.platforms.push({x:t,z:e,r:Math.min(l,c)/2,y:i+.4}),n.colliders.push({x:u,z:d,r:p+.6},{x:m,z:g-.5,hw:_/2,hd:b/2+1.3}),{r:Math.hypot(l,c)/2,dome:{x:u,z:d,y:f+x+6},qibli:{x:m,z:g}}}function cm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=Zi(),o=new Xs;s.cyl(12.4,12.7,.4,16250351,t,i+.2,e,48);let l=13.6,c=34;for(let f=0;f<c;f++){let p=f/c*Math.PI*2,x=(f+1)/c*Math.PI*2,m=t+Math.cos(p)*l,g=e+Math.sin(p)*l,_=t+Math.cos(x)*l,b=e+Math.sin(x)*l,y=(m+_)/2,E=(g+b)/2,T=Math.atan2(_-m,b-g)+Math.PI/2;s.box(.45,2.4,.45,15327952,m,i+1.2,g,T),s.archTop(Math.hypot(_-m,b-g)-.45,.3,15327952,y,i+2.4,E,T),s.add(new Se(Math.hypot(_-m,b-g)+.1,.9,.3),15327952,y,i+3.45,E,0,T,0),r.lead.dome(.95,12173252,t+Math.cos((p+x)/2)*(l+1.3),i+3.9,e+Math.sin((p+x)/2)*(l+1.3),.9,12)}s.torus(l+1.2,1.25,14867400,t,i+3.85,e,Math.PI/2,48),s.cyl(l+2.6,l+2.6,.2,14143420,t,i+.1,e,48);let h=19,u=3.4,d=7;for(let[f,p,x,m]of[[0,-h,2*h+u,u],[0,h,2*h+u,u],[-h,0,u,2*h-u],[h,0,u,2*h-u]])o.box(a.haram,x,d,m,t+f,i+d/2,e+p),s.box(x+.3,.35,m+.3,14274489,t+f,i+d+.15,e+p);for(let[f,p]of[[-8,-h-u/2-1.2],[8,-h-u/2-1.2],[-h-u/2-1.2,-6],[-h-u/2-1.2,6],[h+u/2+1.2,-6],[h+u/2+1.2,6],[-5,h+u/2+1.2],[5,h+u/2+1.2],[h,-h],[-h,h],[h,h]])ih(s,r,t+f,i,e+p,22,1);s.torus(2.3,.28,16052714,t-1,i+.75,e-1.6,Math.PI/2,20,Math.PI,0,-Math.PI/4*3),s.torus(2.3,.3,15262418,t-1,i+.95,e-1.6,Math.PI/2,20,Math.PI,0,-Math.PI/4*3),r.gold.cyl(.35,.45,.9,15254362,t+2.9,i+.85,e-1.2,8),r.gold.dome(.4,15254362,t+2.9,i+1.3,e-1.2,1.4,10),s.cyl(.55,.6,.3,16052714,t+2.9,i+.5,e-1.2,10),n.scene.add(s.mesh(ae.flat),r.gold.mesh(a.gold),r.lead.mesh(a.lead)),o.flush(n.scene),n.platforms.push({x:t,z:e,r:12.5,y:i+.4});for(let[f,p,x,m]of[[0,-h,2*h+u,u],[0,h,2*h+u,u],[-h,0,u,2*h-u],[h,0,u,2*h-u]])n.colliders.push({x:t+f,z:e+p,hw:x/2,hd:m/2});return{r:h+u}}function hm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=Zi(),o=new Xs,l=22,c=26,h=4.4;s.box(l+16,.35,c+14,16184300,t,i+.17,e);for(let f=-8;f<=8;f++)s.box(.06,.02,c+13,14275268,t+f*2.2,i+.36,e);o.box(a.nabawi,l,h,c,t,i+h/2+.35,e),s.box(l+.4,.4,c+.4,14206884,t,i+h+.55,e),s.box(6,.06,7,16052195,t-4,i+h+.78,e+5),s.box(6,.06,7,16052195,t+4,i+h+.78,e+5);for(let f=-3;f<=3;f++)for(let p=-4;p<=4;p++){let x=t+f*2.8,m=e+p*2.8;Math.abs(x-(t-4))<3.4&&Math.abs(m-(e+5))<3.8||Math.abs(x-(t+4))<3.4&&Math.abs(m-(e+5))<3.8||Math.hypot(x-(t-6),m-(e-9))<3||(s.box(2.3,.35,2.3,14206884,x,i+h+.9,m),r.glaze.dome(1.05,13221282,x,i+h+1.05,m,.6,12))}let u=t-6,d=e-9;s.cyl(1.75,1.85,1.2,3116878,u,i+h+1.2,d,8),r.glaze.cyl(1.45,1.5,1.4,3054162,u,i+h+2.4,d,24),r.glaze.dome(1.6,3122264,u,i+h+3.1,d,1.45,26),r.gold.cyl(.08,.14,.6,15254362,u,i+h+3.1+2.5,d,8),Oi(r.gold,u,i+h+3.1+2.6,d,.9);for(let[f,p]of[[-l/2,-c/2],[l/2,-c/2],[-l/2,c/2],[l/2,c/2],[-l/2,0],[l/2,0],[-3,c/2],[3,c/2],[-5,-c/2],[2,-c/2]])ih(s,r,t+f,i+.35,e+p,20,.95);for(let f=-3;f<=3;f++)for(let p of[-c/2-4.5,c/2+4.5]){let x=t+f*4.6,m=e+p;s.cyl(.1,.14,3.2,15525594,x,i+1.95,m,8),s.add(new We(2.1,.8,8,1,!0),16513782,x,i+3.5,m,Math.PI,Math.PI/8,0)}for(let f=-2;f<=2;f++)for(let p of[-l/2-4.5,l/2+4.5]){let x=t+p,m=e+f*5.2;s.cyl(.1,.14,3.2,15525594,x,i+1.95,m,8),s.add(new We(2.1,.8,8,1,!0),16513782,x,i+3.5,m,Math.PI,Math.PI/8,0)}return n.scene.add(s.mesh(ae.double),r.gold.mesh(a.gold),r.glaze.mesh(a.glaze)),o.flush(n.scene),n.colliders.push({x:t,z:e,hw:l/2+.5,hd:c/2+.5}),{r:Math.hypot(l+16,c+14)/2}}function um(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=Zi(),o=new Xs,l=18,c=12;s.box(l,.35,c,15129798,t,i+.17,e);let h=e+c/2-2.6,u=3.8;o.box(a.umayyad,l,u,5.2,t,i+u/2+.35,h),s.add(new Ve(.01,3.25,1.2,4,1,!1,Math.PI/4),8028808,t,i+u+.95,h,0,0,0,l/2/2.3,1,2.6/2.3),o.box(a.umayyad,3.4,u+1.6,5.4,t,i+(u+1.6)/2+.35,h),s.add(new Ve(.01,2.7,1.3,4,1,!1,Math.PI/4),8028808,t,i+u+2.6,h,0,0,0,.9,1,1.4),th(s,r,t,i+u+1.95,h,1.6,1.1,8357773,14208176,1.15,"lead"),Zn(s,t-l/2,e-c/2,t+l/2,e-c/2,i+.35,2.6,12,14866109),Zn(s,t-l/2,e-c/2,t-l/2,h-2.6,i+.35,2.6,6,14866109),Zn(s,t+l/2,e-c/2,t+l/2,h-2.6,i+.35,2.6,6,14866109);for(let d=0;d<8;d++){let f=d*Math.PI/4;s.cyl(.09,.1,1.5,15524556,t-4+Math.cos(f)*.7,i+1.1,e-1+Math.sin(f)*.7,6)}return s.cyl(.95,.95,1,6261346,t-4,i+2.3,e-1,8),r.lead.dome(.65,8357773,t-4,i+2.8,e-1,1,10),Ws(s,r,t,i,e-c/2-.6,12,1,14866109,8357773,!0),Ws(s,r,t+l/2-.4,i,h+2,15,1,14866109,8357773,!1),r.lead.add(new We(.8,3.2,8),8357773,t+l/2-.4,i+15*.88+.35+1.4,h+2),Ws(s,r,t-l/2+.4,i,h+2,14,.9,14272931,8357773,!0),n.scene.add(s.mesh(ae.flat),r.gold.mesh(a.gold),r.lead.mesh(a.lead)),o.flush(n.scene),n.colliders.push({x:t,z:e,hw:l/2+.3,hd:c/2+.3}),{r:Math.hypot(l,c)/2+1}}function dm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=Zi(),o=new Xs,l=20,c=22;s.box(l+6,.5,c+6,16052972,t,i+.25,e);for(let[d,f,p,x]of[[-(l/2+1.8),0,2.2,c+2],[l/2+1.8,0,2.2,c+2]])s.box(p,.06,x,3112872,t+d,i+.52,e+f);s.box(l-4,.05,c*.45,16514039,t,i+.53,e-c*.16);let h=xi(21);for(let d=0;d<30;d++)s.cyl(.35+h()*.3,.35,.02,[14263361,6986330,12605514][d%3],t+(h()-.5)*(l-6),i+.57,e-c*.16+(h()-.5)*c*.4,8);let u=e+c/2-4.5;o.box(a.zayed,l,4.2,9,t,i+2.6,u),th(s,r,t,i+4.7,u,3.1,1.2,16777215,16777215,1.18,"glaze");for(let d of[-5.2,5.2])th(s,r,t+d,i+4.7,u,1.7,.7,16777215,16777215,1.15,"glaze");for(let d of[-8.2,8.2])for(let f of[-2.6,2.6])r.glaze.dome(.9,16777215,t+d,i+4.7,u+f,1.1,14),Oi(r.gold,t+d,i+5.65,u+f,.4);for(let d of[-1,1]){Zn(s,t+d*l/2,e-c/2,t+d*l/2,u-4.5,i+.5,3,7,16777215,1.8,15328472);for(let f=0;f<6;f++)r.glaze.dome(.75,16777215,t+d*(l/2-.9),i+3.7,e-c/2+1.2+f*2.1,1.1,12),Oi(r.gold,t+d*(l/2-.9),i+4.5,e-c/2+1.2+f*2.1,.32)}Zn(s,t-l/2,e-c/2,t+l/2,e-c/2,i+.5,3,10,16777215,1.8,15328472);for(let d=0;d<10;d++)r.gold.cone(.35,.5,15254362,t-l/2+1+d*2,i+2.4,e-c/2,6);for(let[d,f]of[[-l/2-.6,-c/2-.6],[l/2+.6,-c/2-.6],[-l/2-.6,c/2+.6],[l/2+.6,c/2+.6]])ih(s,r,t+d,i+.5,e+f,21,.95,16777215,15789540);return n.scene.add(s.mesh(ae.flat),r.gold.mesh(a.gold),r.glaze.mesh(a.glaze)),o.flush(n.scene),n.colliders.push({x:t,z:u,hw:l/2,hd:4.5}),{r:Math.hypot(l+6,c+6)/2}}function fm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=15129798,o=9081240;s.box(18,1.6,20,13218956,t,i+.8,e);let l=i+1.6;s.box(9,4.2,9,a,t,l+2.1,e+4),r.lead.dome(2.4,o,t,l+6.4,e+4,1.05,24),s.cyl(2.5,2.6,2.1,a,t,l+5.3,e+4,24),Oi(r.gold,t,l+6.4+2.5,e+4,.9);for(let[c,h,u]of[[3,0,Math.PI/2],[-3,0,-Math.PI/2],[0,3,0],[0,-3,Math.PI]])r.lead.add(new bn(1.7,16,8,0,Math.PI,0,Math.PI/2),o,t+c,l+4.2,e+4+h,0,u,0);for(let[c,h]of[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])s.cyl(.9,.9,.6,a,t+c,l+4.5,e+4+h,12),r.lead.dome(.9,o,t+c,l+4.8,e+4+h,1.05,12);for(let c=-3;c<=3;c++)for(let h of[-4.2,-9.6])r.lead.dome(.62,o,t+c*1.35,l+2.5,e+h,1,10);Zn(s,t-4.5,e-.6,t-4.5,e-9.8,l,2.4,6,a),Zn(s,t+4.5,e-.6,t+4.5,e-9.8,l,2.4,6,a),Zn(s,t-4.5,e-9.8,t+4.5,e-9.8,l,2.4,6,a),s.box(1.2,4,1.2,13218956,t,l+2,e-10.6),r.lead.dome(.6,o,t,l+4,e-10.6,1.3,10);for(let c of[-5.1,5.1])om(s,r,t+c,l,e-.3,19,.38,a,o);return n.scene.add(s.mesh(ae.flat),r.gold.mesh(Zi().gold),r.lead.mesh(Zi().lead)),n.colliders.push({x:t,z:e,hw:9,hd:10}),{r:14}}function pm(n,t,e,i){let s=new At,r={gold:new At,lead:new At,glaze:new At},a=13281146,o=3114676;s.box(14,.35,12,15129798,t,i+.17,e),s.box(8,3.8,6,a,t,i+2.25,e+2);for(let l=0;l<4;l++)s.arch(1,1.8,2776960,t-2.7+l*1.8,i+.4,e-1.02,0,.06);s.cyl(2.2,2.3,1.4,o,t,i+4.85,e+2,20),r.glaze.dome(2.3,3645640,t,i+5.55,e+2,1.2,22),Oi(r.gold,t,i+5.55+2.75,e+2,.8),s.cyl(.6,.75,13,a,t+5,i+6.5,e+3,10),s.cyl(1,.7,.5,o,t+5,i+11,e+3,12),r.glaze.dome(.6,3645640,t+5,i+13,e+3,1.3,12),Oi(r.gold,t+5,i+13.8,e+3,.5),s.box(1.8,9,1.8,a,t-5,i+4.5,e-3);for(let[l,c,h]of[[0,-.92,0],[0,.92,Math.PI],[.92,0,Math.PI/2],[-.92,0,-Math.PI/2]])s.add(new Hn(.65,20),16184038,t-5+l,i+7.8,e-3+c,0,h,0);return r.glaze.cone(1.25,1.8,3645640,t-5,i+9.9,e-3,4),n.scene.add(s.mesh(ae.flat),r.gold.mesh(Zi().gold),r.glaze.mesh(Zi().glaze)),n.colliders.push({x:t,z:e+2,hw:4,hd:3}),{r:9}}function En(n,t,e,i,s=1,r="gulf"){let a=new At,o={gold:new At,lead:new At,glaze:new At},l=r==="najd"?13148270:r==="ottoman"?15129798:16118248,c=8*s,h=7*s,u=3.4*s;a.box(c+4*s,.3,h+5*s,15261900,t,i+.15,e),a.box(c,u,h,l,t,i+u/2+.3,e+s);for(let d=0;d<4;d++)a.arch(.9*s,1.6*s,5917240,t-c/2+c*(d+.5)/4,i+.5,e+s-h/2-.02,0,.06);if(Zn(a,t-c/2,e+s-h/2-1.6*s,t+c/2,e+s-h/2-1.6*s,i+.3,2.4*s,5,l,1.6*s),r==="najd"){for(let d=-3;d<=3;d++)a.box(.5*s,.5*s,.3*s,10976332,t+d*c/7,i+u+.55,e+s-h/2);a.box(1.8*s,9*s,1.8*s,l,t+c/2+.6*s,i+4.5*s,e-h/2+s),a.add(new Ve(.2*s,1.1*s,2.4*s,4,1,!1,Math.PI/4),l,t+c/2+.6*s,i+10.2*s,e-h/2+s)}else{let d=r==="ottoman"?"lead":r==="gold"?"gold":"glaze",f={gulf:16316660,ottoman:9081240,blue:3114676,gold:15909434}[r]||16316660;if(th(a,o,t,i+u+.3,e+s,2.3*s,1*s,f,l,r==="ottoman"?1:1.15,d),r==="ottoman")for(let p of[-1,1])om(a,o,t+p*(c/2+.5*s),i+.3,e-h/2+s,14*s,.35*s,l);else for(let p of r==="gulf"?[-1,1]:[1])ih(a,o,t+p*(c/2+.8*s),i+.3,e-h/2,13*s,.75*s,l,14735556)}return n.scene.add(a.mesh(ae.flat)),o.gold.empty||n.scene.add(o.gold.mesh(Zi().gold)),o.lead.empty||n.scene.add(o.lead.mesh(Zi().lead)),o.glaze.empty||n.scene.add(o.glaze.mesh(Zi().glaze)),n.colliders.push({x:t,z:e+s,hw:c/2,hd:h/2}),{r:Math.max(c,h)*.75+2*s}}var Ne=ne.palette;function oe(n,t,e,i,s,r={}){let{far:a,...o}=r,l=ps(t,{scale:o.scale||2.2,size:46,bg:"rgba(253,246,227,.92)",border:"#7a5230",color:"#3b2a14",...o});return l.position.set(e,i,s),l.userData.far=a||260,n.scene.add(l),n.labels.push(l),l}function Hv(){let n=new At;for(let e=0;e<6;e++)n.cyl(.32-e*.025,.36-e*.025,1.1,9069110,Math.sin(e*.5)*.08*e,.55+e*1.05,0,7);let t=6.6;for(let e=0;e<9;e++){let i=e/9*Math.PI*2,s=new Se(.5,.06,3.2);s.translate(0,0,1.6),n.add(s,e%2?4164154:3044147,0,t,0,.45+e%3*.12,i,0)}return n.sphere(.32,9063196,.2,t-.35,.1),n.sphere(.3,10115618,-.2,t-.4,-.05),n.geometry()}function Gv(){let n=new At;n.cyl(.25,.32,1.6,7031338,0,.8,0,7);for(let t=0;t<3;t++)n.cone(2.2-t*.55,2.2,t%2?3107642:2645555,0,2.2+t*1.3,0,8);return n.geometry()}var ld=(n,t,e)=>n.keepout.some(i=>Math.hypot(i.x-t,i.z-e)<i.r);function qs(n,t,e="palm"){if(t=t.filter(h=>!ld(n,h.x,h.z)),!t.length)return;let i=Vp(ae.flat.clone(),3,.03),s=new Cs(e==="palm"?Hv():Gv(),i,t.length),r=new Kt,a=new di,o=new Si,l=new P,c=new P;t.forEach((h,u)=>{o.set(0,h.r||0,h.lean||0),a.setFromEuler(o),r.compose(c.set(h.x,n.groundAt(h.x,h.z)-.1,h.z),a,l.setScalar(h.s||1)),s.setMatrixAt(u,r)}),s.castShadow=!0,s.receiveShadow=!0,n.scene.add(s)}function vs(n,t,e,i,s,r,a=1,o=40,l=3.2){let c=xi(r),h=[];for(let u=0;u<s*12&&h.length<s;u++){let d=c()*Math.PI*2,f=Math.sqrt(c())*i,p=t+Math.cos(d)*f,x=e+Math.sin(d)*f,m=n.heightAt(p,x);m<a||m>o||h.some(g=>Math.hypot(g.x-p,g.z-x)<l)||h.push({x:p,z:x,r:c()*6.3,s:.8+c()*.45,lean:(c()-.5)*.14})}return h}function gm(n,t){let e=new Me,i=n.groundAt(t.light.x,t.light.z);e.position.set(t.light.x,i,t.light.z);let s=new At;s.cyl(3.4,3.8,1.2,Ne.stone,0,.6,0,12);for(let g=0;g<6;g++)s.cyl(2.2-g*.16,2.36-g*.16,2.4,g%2?Ne.coral:16183264,0,1.2+1.2+g*2.4,0,14);let r=1.2+6*2.4;s.cyl(1.9,1.9,.35,3877396,0,r+.17,0,14),s.torus(1.85,.07,3877396,0,r+1.2,0);for(let g=0;g<8;g++){let _=g/8*Math.PI*2;s.box(.12,2.2,.12,3877396,Math.cos(_)*1.25,r+1.45,Math.sin(_)*1.25)}s.cone(1.6,1.4,Ne.flag,0,r+3.25,0,14),s.sphere(.25,Ne.gold,0,r+4.05,0),e.add(s.mesh(ae.flat));let a=new At;a.cyl(1.05,1.05,1.9,16777215,0,r+1.45,0,12);let o=new Te({color:6056562,roughness:.3,metalness:.4,transparent:!0,opacity:.85}),l=qc(2.6);l.color.set(16769952).multiplyScalar(2.6);let c=a.mesh(o,!1);e.add(c);let h=new yn(new nn({map:Vs(),color:16765818,transparent:!0,blending:wi,depthWrite:!1,fog:!1}));h.position.y=r+1.45,h.scale.setScalar(14),h.visible=!1,e.add(h);let u=new Me;u.position.y=r+1.45;let d=Yc(16769184,46,2.2);d.rotation.z=Math.PI/2;let f=Yc(16769184,46,2.2);f.rotation.z=-Math.PI/2,u.add(d,f),u.visible=!1,e.add(u);let p=new Ns(16766362,0,70,1.4);p.position.y=r+1.5,e.add(p),n.scene.add(e);let x=oe(n,`منارة ${t.short}${t.open?"":`
قريبًا`}`,t.light.x,i+r+7.5,t.light.z,{scale:1.9,color:t.open?"#0b5a31":"#5a4a32",far:200});n.colliders.push({x:t.light.x,z:t.light.z,r:4});let m=!1;return{group:e,label:x,top:i+r,setLit(g){m=g,c.material=g?l:o,h.visible=g,u.visible=g,p.intensity=g?160:0},get lit(){return m},update(g,_){m&&(u.rotation.y=_*.8,h.material.opacity=.75+Math.sin(_*3)*.15)}}}function xm(n){let t=new Me;t.position.set(Dt.x,0,Dt.z),t.rotation.y=Dt.rot,n.scene.add(t);let e=Math.cos(Dt.rot),i=Math.sin(Dt.rot),s=(A,R)=>({x:Dt.x+A*e+R*i,z:Dt.z-A*i+R*e}),r=(A,R,L)=>{let U=s(A,R);n.colliders.push({...L,x:U.x,z:U.z,rot:(L.rot||0)+Dt.rot})},a=(A,R)=>{let L=s(A,R);return n.groundAt(L.x,L.z)},o=new At,l=Dt.h,c=-(Dt.yardR-4),h=-(Dt.yardR+Dt.pierLen),u=c-h,d=(c+h)/2;o.box(7,.45,u,Ne.wood,0,l+.2,d),r(0,d,{hw:3.8,hd:u/2+.5});for(let A=h;A<=c;A+=1.4)o.box(7.2,.1,.12,Ne.woodDark,0,l+.47,A);for(let A=h;A<=c;A+=6)for(let R of[-3.4,3.4])o.cyl(.32,.32,l+5,Ne.woodDark,R,(l-5)/2+.6,A,8);for(let A of[-3.4,3.4])o.cyl(.36,.42,1.2,3877396,A,l+1,h+1,8);o.cyl(20,21,.6,Ne.stone,0,l+.05,0,28);for(let[A,R,L,U,B]of[[-14,8,10,8,.15],[14,10,10,8,-.2],[-9,26,9,8,.1],[12,27,8,8,-.1]]){let D=Math.max(l,a(A,R));o.box(L,7,U,15327177,A,D+3.5,R,B),o.box(L+.4,.5,U+.4,12167562,A,D+7.2,R,B);let V=Math.sin(B)*(U/2+.3),q=Math.cos(B)*(U/2+.3);for(let G of[-1,1])o.box(L*.3,2.4,.6,8015658,A-V+Math.cos(B)*G*L*.25,D+4.6,R-q-Math.sin(B)*G*L*.25,B);o.box(2,3.4,.3,Ne.woodDark,A-V,D+1.7,R-q,B),r(A,R,{hw:L/2+.5,hd:U/2+.5,rot:B})}let f=xi(9);for(let A=0;A<14;A++){let R=-15+f()*30,L=-16+f()*6;Math.abs(R)<6||(f()<.5?o.box(1.4,1.4,1.4,10119994,R,l+.7,L,f()*3):o.cyl(.6,.6,1.3,Ne.flag,R,l+.65,L,10))}for(let A of[-12,12])o.box(1,15,1,Ne.coral,A,l+7.5,-17),o.box(1,1,12,Ne.coral,A,l+15,-21);o.cyl(.18,.22,16,14606046,0,l+8,12),o.sphere(.35,Ne.gold,0,l+16.2,12);let p=-4;o.box(12,1,12,Ne.woodDark,0,l+1.6,p);for(let[A,R]of[[-5,-5],[5,-5],[-5,5],[5,5]])o.box(.8,1.4,.8,Ne.wood,A,l+.9,p+R),o.cyl(.35,.35,8,Ne.wood,A*1.5,l+4,p+R*1.5,8);o.box(18,.3,18,Ne.sail,0,l+8.2,p),o.box(18.4,.6,.4,Ne.coral,0,l+8,p-9),o.box(18.4,.6,.4,Ne.coral,0,l+8,p+9),t.add(o.mesh(ae.flat)),r(0,p,{hw:6.5,hd:6.5});let x=new Ci(5,3.2,10,4);x.translate(2.5,0,0);let m=new Xt(x,new Te({color:Ne.flag,side:Le,roughness:.8}));m.position.set(.2,l+14.4,12),t.add(m);let g=x.attributes.position,_=Float32Array.from(g.array);n.updaters.push((A,R)=>{for(let L=0;L<g.count;L++){let U=_[L*3];g.setZ(L,Math.sin(U*1.3-R*4)*.25*(U/5))}g.needsUpdate=!0,x.computeVertexNormals()});let b=new kn(n.mapCanvas);b.colorSpace=ke;let y=new Xt(new Ci(10.6,10.6),new Te({map:b,roughness:.9}));y.rotation.x=-Math.PI/2,y.rotation.z=-Dt.rot,y.position.set(0,l+2.12,p),t.add(y);let E=s(0,p);n.mapTable={x:E.x,z:E.z,y:l+2.12};let T=s(0,12);oe(n,"طاولة خريطة الدول",E.x,l+10.6,E.z,{scale:2}),oe(n,"ميناء جدة الإسلامي",T.x,l+18.6,T.z,{scale:2.6,color:"#7a3a1c",far:320});let v=Dt.dock.x+4,M=Dt.dock.z+30;if(n.heightAt(v,M)<-2){let A=new Xt(new Ve(.35,1.1,26,10,1,!0),new fi({color:15661311,transparent:!0,opacity:.55,depthWrite:!1}));A.position.set(v,13,M),n.scene.add(A),n.updaters.push((R,L)=>{A.scale.x=A.scale.z=1+Math.sin(L*9)*.06}),n.colliders.push({x:v,z:M,r:2}),oe(n,"نافورة الملك فهد",v,30,M,{scale:1.6,far:220})}for(let A=0;A<14;A++){let R=-14+A%7*4.5,L=A<7?-11:17,U=s(R,L);n.people.add({x:U.x,z:U.z,kind:A%3?"man":"woman",r:1.5+A%4*.7,w:A%2?.4:-.35})}qs(n,vs(n,Dt.x+20,Dt.z,30,16,31,1.2,14).filter(A=>Math.hypot(A.x-Dt.x,A.z-Dt.z)>22))}function po(n,t,e,i,s,r,a,o="white",l=[]){let c=xi(a),h={najd:[13148270,13807228,12160862],white:[15920610,15196111,14274749],modern:[13622756,12176856,15131092]}[o];for(let u=0,d=0;u<r&&d<r*8;d++){let f=c()*6.28,p=3+Math.sqrt(c())*s,x=e+Math.cos(f)*p,m=i+Math.sin(f)*p;if(l.some(A=>Math.hypot(A.x-x,A.z-m)<A.r)||ld(n,x,m))continue;let g=o==="modern"&&c()<.35,_=g?2.6+c()*1.8:2.4+c()*2.6,b=g?9+c()*14:2.4+c()*3.2,y=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]].map(([A,R])=>n.heightAt(x+A*_*.55,m+R*_*.55)),E=Math.min(...y),T=Math.max(...y);if(E<.6||T-E>1.6)continue;let v=T,M=h[Math.floor(c()*h.length)];t.box(_,b+(T-E)+.4,_*(.8+c()*.4),M,x,(E-.4+v+b)/2,m,c()*.4),t.box(_+.2,.3,_+.2,11045980,x,v+b-.2+.15,m,0),g&&t.box(_*.8,b*.06,_*.8,7311264,x,v+b*.7,m,0),n.colliders.push({x,z:m,r:_*.6}),u++}}function _m(n,t,e,i,s=1,r=Ne.mud){n.box(10*s,6*s,10*s,r,t,e+3*s,i);for(let[a,o]of[[-5,-5],[5,-5],[-5,5],[5,5]])n.cyl(1.6*s,1.9*s,8.5*s,12950120,t+a*s,e+4.25*s,i+o*s,12),n.cyl(1.7*s,1.7*s,.5*s,10976332,t+a*s,e+8.6*s,i+o*s,12);for(let a=-3;a<=3;a++)n.box(.7*s,.9*s,.3*s,10976332,t+a*1.3*s,e+6.4*s,i-5*s),n.box(.7*s,.9*s,.3*s,10976332,t+a*1.3*s,e+6.4*s,i+5*s);n.box(2.2*s,3.6*s,.4*s,Ne.woodDark,t,e+1.8*s,i+5.1*s)}function mm(n,t,e,i,s){let r=7*i;if(ld(n,t,e))return null;let a=1/0,o=-1/0;for(let h=0;h<6.28;h+=.5)for(let u of[0,r*.5,r]){let d=n.heightAt(t+Math.cos(h)*u,e+Math.sin(h)*u);a=Math.min(a,d),o=Math.max(o,d)}if(a<.6||o-a>2.2)return null;let l=new At;l.box(r*2,o-a+.6,r*2,14208176,t,(a-.6+o)/2,e),n.scene.add(l.mesh(ae.flat));let c=En(n,t,e,o,i,s).r;return{x:t,z:e,r:c}}function vm(n){let t=new At,e=(h,u)=>n.groundAt(h,u),{riyadh:i,masmak:s,diriyah:r,qassim:a}=ln;{let h=i.x+6,u=i.z-2,d=e(h,u),f=34;for(let g of[-1,1]){let _=new Se(2.2,f,5),b=_.attributes.position;for(let y=0;y<b.count;y++){let T=(b.getY(y)+f/2)/f;b.setX(y,b.getX(y)*(1-T*.35)+g*(2.4-1.5*T*T))}t.add(_,12571613,h,d+f/2,u)}t.box(1.3,.8,5,10467268,h,d+f-7,u),t.box(8,1.2,7,9085614,h,d+.6,u),n.colliders.push({x:h,z:u,r:5}),oe(n,"برج المملكة",h,d+f+4,u,{scale:1.6});let p=mm(n,s.x+10,s.z+2,.85,"najd");p&&oe(n,"جامع الإمام تركي بن عبدالله",p.x,e(p.x,p.z)+14,p.z,{scale:1.2,far:160}),po(n,t,i.x+4,i.z+4,22,34,101,"modern",[{x:h,z:u,r:6},{x:s.x,z:s.z,r:9},{x:r.x,z:r.z,r:9},...p?[p]:[]]);let x=e(s.x,s.z);_m(t,s.x,x,s.z,.8),n.colliders.push({x:s.x,z:s.z,hw:5.5,hd:5.5}),oe(n,"قصر المصمك",s.x,x+10,s.z,{scale:1.4});let m=xi(44);for(let g=0;g<9;g++){let _=r.x-6+m()*12,b=r.z-7+m()*14,y=e(_,b),E=3+m()*2.5,T=3+m()*3.5;t.box(E,T,E*(.8+m()*.4),13148270,_,y+T/2,b,m()*.3),t.box(E+.2,.35,E+.2,10976332,_,y+T+.1,b,0)}oe(n,"الدرعية — حي الطريف",r.x,e(r.x,r.z)+10,r.z,{scale:1.4}),n.people.crowd(i.x,i.z+6,20,30,5)}{let{x:h,z:u}=ri.makkah,d=e(h,u),f=cm(n,h,u,d),p=h,x=u+31,m=e(p,x);t.box(9,14,9,14208959,p,m+7,x),t.box(5,30,5,14866888,p,m+15,x),t.box(5.6,5.6,5.6,13616302,p,m+30,x);for(let[E,T,v]of[[0,-2.82,Math.PI],[0,2.82,0],[2.82,0,Math.PI/2],[-2.82,0,-Math.PI/2]])t.add(new Hn(2.3,24),16184038,p+E,m+30,x+T,0,v,0),t.add(new Ls(2,2.3,24),3112266,p+E*1.005,m+30,x+T*1.005,0,v,0);t.cyl(1.4,2.4,4,14267738,p,m+34.8,x,10),t.cyl(.25,.4,6,14267738,p,m+39.8,x,8),t.torus(.9,.18,15254362,p,m+43.6,x,0,20,Math.PI*1.4,0,Math.PI*.3),n.colliders.push({x:p,z:x,hw:5,hd:5}),oe(n,"برج الساعة",p,m+47,x,{scale:1.4}),po(n,t,h,u,30,28,103,"white",[{x:h,z:u,r:f.r+2},{x:p,z:x,r:8},{x:Dt.x,z:Dt.z,r:26}]);let g=Xp(!0);g.colorSpace=ke;let _=new Te({map:g,roughness:.85}),b=new Te({color:723726,roughness:.9}),y=new Xt(new Se(3.6,4.2,3.2),[_,_,b,b,_,_]);y.position.set(h,d+2.45,u),y.castShadow=!0,n.scene.add(y),n.colliders.push({x:h,z:u,hw:2.2,hd:2}),oe(n,"المسجد الحرام — الكعبة المشرفة",h,d+30,u,{scale:1.8,color:"#0b5a31",far:320});for(let E=0;E<70;E++){let T=3.6+E%7*1.25;n.people.add({x:h,z:u,y:d+.35,kind:"pilgrim",r:T,w:.38/(1+T*.06),a0:E/70*6.28*3.1})}}{let{x:h,z:u}=ri.madinah,d=e(h,u),f=hm(n,h,u,d);oe(n,"المسجد النبوي — المدينة المنورة",h,d+28,u,{scale:1.8,color:"#0b5a31",far:320}),po(n,t,h,u,30,30,104,"white",[{x:h,z:u,r:f.r+1}]),n.people.crowd(h,u+19,12,30,6),n.people.crowd(h,u-19,10,20,16),qs(n,vs(n,h-14,u+30,12,18,71,1,40))}let o={الدمام:"modern",الجبيل:"modern",جدة:"modern",الأحساء:"najd",بريدة:"najd",حائل:"najd",سكاكا:"najd",عرعر:"najd",نجران:"najd"};for(let h of Qt.cities){if(["الرياض","مكة المكرمة","المدينة المنورة"].includes(h.name))continue;let u=h.name==="جدة",d=u?h.x+12:h.x,f=u?h.z+22:h.z,p=[{x:Dt.x,z:Dt.z,r:24},{x:ri.makkah.x,z:ri.makkah.z,r:27}];if(u){oe(n,h.name,Dt.x+6,Dt.h+15,Dt.z+14,{scale:1.6,color:"#4a2a14",far:240});continue}let x=mm(n,d+3,f-3,.6,o[h.name]==="najd"?"najd":"gulf");x&&p.push(x),po(n,t,d,f,h.kind==="major"?14:9,h.kind==="major"?18:9,200+Math.round(h.x),o[h.name]||"white",p),oe(n,h.name,d,e(d,f)+12,f,{scale:1.6,color:"#4a2a14",far:240}),n.people.crowd(d,f,10,h.kind==="major"?12:6,Math.round(h.z))}for(let h=0;h<6;h++){let u=ri.abha.x-8+h*3,d=ri.abha.z+6,f=e(u,d);t.box(2.4,6,2.4,10123866,u,f+3,d);for(let p=0;p<4;p++)t.box(2.5,.25,2.5,15920610,u,f+1.2+p*1.4,d)}n.scene.add(t.mesh(ae.flat));let l=Qt.cities.find(h=>h.name==="الأحساء");qs(n,[...vs(n,a.x,a.z,14,40,7,1.2,30),...vs(n,l.x,l.z,12,30,8,1,30),...vs(n,i.x-20,i.z,8,10,9,1,30)]),qs(n,vs(n,ri.abha.x,ri.abha.z,18,26,33,8,40),"cone");for(let h of Qt.regions)oe(n,h.name,h.x,e(h.x,h.z)+26,h.z,{scale:2.1,color:"#8a3a22",bg:"rgba(253,246,227,.82)",far:380});Vv(n);let c=(h,u,d,f=9)=>oe(n,h,u,e(u,d)+f,d,{scale:1.5,far:220});c("جبال طويق",ln.tuwaiq.x,ln.tuwaiq.z,10),c("القصيم — نخيل وتمور",a.x,a.z,13),c("صحراء الدهناء",ln.dahna.x,ln.dahna.z,8),c("الربع الخالي",ri.rub.x,ri.rub.z,10),c("صحراء النفود",ri.nafud.x,ri.nafud.z,10),c("جبال السروات",ri.abha.x-30,ri.abha.z-60,30)}function Vv(n){let t=[],e=new Set;for(let a of Qt.regions)for(let o of a.rings)for(let l=0;l<o.length;l+=2){let c=(l+2)%o.length,h=o[l],u=o[l+1],d=o[c],f=o[c+1],p=[`${Math.round(h)},${Math.round(u)}`,`${Math.round(d)},${Math.round(f)}`].sort().join("|");if(e.has(p))continue;e.add(p);let x=Math.hypot(d-h,f-u),m=Math.max(1,Math.ceil(x/2.5));for(let g=0;g<m;g++){if(g%3===2)continue;let _=h+(d-h)*g/m,b=u+(f-u)*g/m,y=h+(d-h)*(g+1)/m,E=u+(f-u)*(g+1)/m,T=Gr(_,b),v=Gr(y,E);!T||!v||!T.land||!v.land||T.key!=="sa"||v.key!=="sa"||T.coast<2||v.coast<2||t.push([_,b,y,E])}}let i=new Float32Array(t.length*18),s=.45;t.forEach(([a,o,l,c],h)=>{let u=l-a,d=c-o,f=Math.hypot(u,d)||1,p=-d/f*s,x=u/f*s,m=n.heightAt(a,o)+.35,g=n.heightAt(l,c)+.35;i.set([a-p,m,o-x,l-p,g,c-x,l+p,g,c+x,a-p,m,o-x,l+p,g,c+x,a+p,m,o+x],h*18)});let r=new ue;r.setAttribute("position",new ve(i,3)),n.scene.add(new Xt(r,new fi({color:11552042,side:Le,polygonOffset:!0,polygonOffsetFactor:-2})))}function ym(n){let t=new At,e=(r,a)=>n.groundAt(r,a);for(let r of Qt.countries){if(r.key==="sa")continue;let{x:a,z:o,name:l}=r.capital,c=Math.max(.6,e(a,o)),h={ye:"najd",ae:"modern",qa:"modern",bh:"modern",kw:"modern"}[r.key]||"white",u=["bh","qa","lb","kw"].includes(r.key),d=[];switch(r.key){case"eg":{for(let[p,x,m]of[[-17,6,1],[-23,11,.85],[-28,15,.55]]){let g=a+p,_=o+x,b=e(g,_);t.add(new We(7*m,9*m,4),14268282,g,b+4.5*m,_,0,Math.PI/4,0),n.colliders.push({x:g,z:_,r:5*m})}oe(n,"أهرامات الجيزة",a-22,e(a-22,o+10)+14,o+10,{scale:1.5,far:260});let f=fm(n,a+2,o-1,c);oe(n,"جامع محمد علي — قلعة صلاح الدين",a+2,c+25,o-1,{scale:1.3,color:"#0b5a31",far:240}),d.push({x:a-22,z:o+10,r:14},{x:a+2,z:o-1,r:f.r});break}case"ps":{let f=lm(n,a,o,c);oe(n,"المسجد الأقصى المبارك",a,c+21,o+2,{scale:1.7,color:"#0b5a31",far:300}),oe(n,"قبة الصخرة",f.dome.x,f.dome.y+4,f.dome.z,{scale:1.2,far:150}),oe(n,"المصلى القبلي",f.qibli.x,c+10,f.qibli.z,{scale:1.1,far:120}),d.push({x:a,z:o,r:f.r});break}case"kw":{for(let[p,x,m]of[[0,18,2.2],[3.2,13,1.6],[-2.6,9,0]])t.cyl(.25,.7,x,15132390,a+p,c+x/2,o+6,10),m&&t.sphere(m,2850726,a+p,c+x*.62,o+6,1,1,1,16,12);n.colliders.push({x:a,z:o+6,r:4}),oe(n,"أبراج الكويت",a,c+22,o+6,{scale:1.4,far:220});let f=En(n,a-3,o-4,c,.7,"gulf");d.push({x:a,z:o+6,r:5},{x:a-3,z:o-4,r:f.r});break}case"ae":{let f=dm(n,a,o,c);oe(n,"جامع الشيخ زايد الكبير",a,c+26,o,{scale:1.5,color:"#0b5a31",far:260}),d.push({x:a,z:o,r:f.r});break}case"om":{let f=e(a+7,o);_m(t,a+7,f,o,.7),n.colliders.push({x:a+7,z:o,hw:4.5,hd:4.5});let p=En(n,a-3,o+2,c,.75,"gold");oe(n,"جامع السلطان قابوس",a-3,c+16,o+2,{scale:1.2,far:200}),d.push({x:a+7,z:o,r:8},{x:a-3,z:o+2,r:p.r});break}case"ye":{for(let p=0;p<7;p++){let x=a-9+p%4*4,m=o+4+Math.floor(p/4)*5,g=e(x,m),_=6+p%3*2;t.box(3,_,3,9067066,x,g+_/2,m);for(let b=1;b<_/1.6;b++)t.box(3.1,.18,3.1,16052195,x,g+b*1.6,m);n.colliders.push({x,z:m,r:2.2})}let f=En(n,a+3,o-4,c,.7,"najd");oe(n,"الجامع الكبير بصنعاء",a+3,c+14,o-4,{scale:1.1,far:180}),d.push({x:a,z:o+6,r:9},{x:a+3,z:o-4,r:f.r});break}case"sy":{let f=um(n,a,o,c);oe(n,"الجامع الأموي",a,c+20,o,{scale:1.4,color:"#0b5a31",far:240}),d.push({x:a,z:o,r:f.r});break}case"jo":{for(let p=0;p<6;p++)t.cyl(.45,.5,6,14140575,a-5+p*1.8,e(a-5+p*1.8,o+7)+3,o+7,10);oe(n,"جبل القلعة",a,c+10,o+7,{scale:1.2,far:180});let f=En(n,a+1,o-4,c,.7,"blue");oe(n,"مسجد الملك عبدالله الأول",a+1,c+15,o-4,{scale:1.1,far:180}),d.push({x:a,z:o+7,r:7},{x:a+1,z:o-4,r:f.r});break}case"iq":{let f=pm(n,a,o,c);oe(n,"جامع الإمام الأعظم",a,c+17,o,{scale:1.2,far:200}),d.push({x:a,z:o,r:f.r});break}case"lb":{let f=En(n,a,o,c,.65,"ottoman");oe(n,"جامع محمد الأمين",a,c+15,o,{scale:1.1,far:180}),d.push({x:a,z:o,r:f.r});break}case"bh":{let f=En(n,a,o,c,.65,"gulf");oe(n,"جامع الفاتح",a,c+15,o,{scale:1.1,far:180}),d.push({x:a,z:o,r:f.r});break}case"qa":{let f=En(n,a,o,c,.65,"najd");oe(n,"جامع الإمام محمد بن عبدالوهاب",a,c+15,o,{scale:1.1,far:180}),d.push({x:a,z:o,r:f.r});break}default:{let f=En(n,a,o,c,u?.6:.8,"gulf");d.push({x:a,z:o,r:f.r})}}po(n,t,a,o,u?10:16,u?12:20,500+Math.round(a),h,d),oe(n,`${l}
عاصمة ${r.name}`,a,c+24,o,{scale:2.1,color:"#7a3a1c",far:330}),n.people.crowd(a,o,u?9:14,u?12:20,Math.round(o)),qs(n,vs(n,a,o,u?10:16,u?6:10,Math.round(a*3),.8,20,4).filter(f=>!d.some(p=>Math.hypot(p.x-f.x,p.z-f.z)<p.r)))}n.scene.add(t.mesh(ae.flat));let i=[];for(let r of Qt.features){if(r.type!=="river")continue;let a=r.pts;for(let o=0;o+3<a.length;o+=2)for(let l=0;l<1;l+=.12){let c=a[o]+(a[o+2]-a[o])*l,h=a[o+1]+(a[o+3]-a[o+1])*l;for(let u of[-1,1]){let d=c+u*3.5,f=h+u*2;n.heightAt(d,f)>.5&&i.push({x:d,z:f,r:c,s:.8})}}}qs(n,i);let s=Qt.countries.find(r=>r.key==="lb").capital;qs(n,vs(n,s.x+10,s.z,16,22,61,3,40,3),"cone")}function bm(n){for(let t of Ti){let e=n.groundAt(t.x,t.z);oe(n,`${t.icon} ${t.name}${t.open?"":" — قريبًا"}`,t.x,Math.max(e,2)+(t.id==="sa"?70:42),t.z,{scale:t.id==="sa"?4.2:3.2,color:t.open?"#0b5a31":"#3b2a14",far:900})}}var Mm=[13212274,11566421,9330493,14200972];function Wv(){let n=new At;return n.cyl(.2,.32,1.12,16777215,0,.56,0,10),n.cyl(.16,.2,.2,16777215,0,1.2,0,10),n.sphere(.16,13212274,0,1.4,0,1,1.1,1,10,8),n.cone(.24,.44,16052714,0,1.42,-.03,10),n.torus(.15,.03,1776411,0,1.5,0,Math.PI/2,14),n.geometry()}function Xv(){let n=new At;return n.cyl(.18,.34,1.12,16777215,0,.56,0,10),n.cyl(.15,.19,.2,16777215,0,1.2,0,10),n.sphere(.18,16777215,0,1.39,0,1,1.12,1,10,8),n.geometry()}function qv(){let n=new At;return n.cyl(.22,.3,.7,16777215,0,.35,0,10),n.cyl(.2,.22,.5,16777215,0,.95,0,10),n.sphere(.15,12093280,0,1.33,0,1,1.1,1,10,8),n.cyl(.07,.07,.5,12093280,.2,.95,.05,6),n.geometry()}var nh=class{constructor(t){this.world=t,this.list={man:[],woman:[],pilgrim:[]},this.rnd=xi(77)}add(t){this.list[t.kind||"man"].push({r:0,w:0,a0:this.rnd()*6.28,...t})}crowd(t,e,i,s,r=1,a=.4){let o=xi(r);for(let l=0,c=0;l<s&&c<s*10;c++){let h=o()*6.28,u=Math.sqrt(o())*i,d=t+Math.cos(h)*u,f=e+Math.sin(h)*u;if(this.world.heightAt(d,f)<a)continue;let p=o()<.7;this.add({x:d,z:f,kind:o()<.55?"man":"woman",r:p?1.5+o()*3.5:0,w:p?(.25+o()*.35)*(o()<.5?1:-1):0,a0:o()*6.28}),l++}}build(){let t={man:Wv(),woman:Xv(),pilgrim:qv()},e={man:()=>16777215,woman:()=>[1710622,2301994,2893346][Math.floor(this.rnd()*3)],pilgrim:()=>16777215};this.meshes=[];for(let i of Object.keys(t)){let s=this.list[i];if(!s.length)continue;let r=new Cs(t[i],ae.smooth,s.length);r.instanceMatrix.setUsage(Eu);let a=new at;s.forEach((o,l)=>{r.setColorAt(l,a.set(e[i]())),o.skin=Mm[l%Mm.length]}),r.castShadow=!0,r.frustumCulled=!1,this.world.scene.add(r),this.meshes.push({mesh:r,L:s})}this.update(0,0,!0)}update(t,e,i=!1){let s=new Kt,r=new di,a=new Si,o=new P(1,1,1),l=new P,c=this.world.focus;for(let{mesh:h,L:u}of this.meshes){for(let d=0;d<u.length;d++){let f=u[d];if(!i&&(Math.abs(f.x-c.x)>220||Math.abs(f.z-c.z)>220))continue;let p=f.x,x=f.z,m=f.a0,g=0;if(f.r>0){let b=f.a0+e*f.w;p=f.x+Math.cos(b)*f.r,x=f.z-Math.sin(b)*f.r,m=Math.atan2(-Math.sin(b),-Math.cos(b))+(f.w>0?0:Math.PI),g=Math.abs(Math.sin(e*7+d))*.06}let _=(f.y??this.world.groundAt(p,x))+g;a.set(0,m,0),r.setFromEuler(a),s.compose(l.set(p,_,x),r,o),h.setMatrixAt(d,s)}h.instanceMatrix.needsUpdate=!0}}};var sh=class{constructor(t,e,i,s,r=()=>{}){this.scene=t,this.sky=e,this.particles=i,this.colliders=[],this.platforms=[],this.updaters=[],this.labels=[],this.focus=new P,this.heightAt=hn,this.countryAt=Gr,this.people=new nh(this),this.keepout=uo.filter((a,o)=>o<6).map(a=>({x:a.x,z:a.z,r:a.r+1}));{let a=Yt.size/2-30;this.bounds={x0:Yt.cx-a,x1:Yt.cx+a,z0:Yt.cz-a,z1:Yt.cz+a}}sd(),Zp(od),r(.25),this.terrain=rd(),t.add(this.terrain),r(.45),this.water=ad(e.U),t.add(this.water),this.mapCanvas=Jc(1024),this.mapBig=null,r(.6),xm(this),r(.7),vm(this),r(.8),ym(this),bm(this),r(.88),this.people.build(),this.lighthouses={};for(let a of Ti)this.lighthouses[a.id]=gm(this,a);for(let a of this.colliders)a.br=a.hw!==void 0?Math.hypot(a.hw,a.hd):a.r;r(.95)}bigMap(){return this.mapBig||(this.mapBig=Jc(1400)),this.mapBig}groundAt(t,e){let i=hn(t,e);for(let s of this.platforms)s.y>i&&Math.hypot(t-s.x,e-s.z)<s.r&&(i=s.y);return i}resolve(t,e,i,s=null){for(let r=0;r<2;r++){let a=s?[this.colliders,s]:[this.colliders];for(let o of a)for(let l of o){let c=t-l.x,h=e-l.z,u=(l.br??l.r??3)+i;if(!(c>u||c<-u||h>u||h<-u))if(l.hw===void 0){let d=Math.hypot(c,h),f=l.r+i;d<f&&d>1e-4&&(t=l.x+c/d*f,e=l.z+h/d*f)}else{let d=Math.cos(l.rot||0),f=Math.sin(l.rot||0),p=c*d-h*f,x=c*f+h*d,m=Jt(p,-l.hw,l.hw),g=Jt(x,-l.hd,l.hd),_=p-m,b=x-g,y=Math.hypot(_,b);if(y<i){if(y>1e-4)p=m+_/y*i,x=g+b/y*i;else{let E=l.hw-Math.abs(p),T=l.hd-Math.abs(x);E<T?p=Math.sign(p||1)*(l.hw+i):x=Math.sign(x||1)*(l.hd+i)}t=l.x+p*d+x*f,e=l.z-p*f+x*d}}}}return[t,e]}updateLabels(t,e){for(let i of this.labels){let s=t.distanceTo(i.position),r=i.userData.far||260;i.material.opacity=qp(s)*(1-Jt((s-r)/(r*.45),0,1)),i.visible=e&&i.material.opacity>.01}}update(t,e){for(let i of this.updaters)i(t,e);for(let i in this.lighthouses)this.lighthouses[i].update(t,e);this.people.update(t,e)}};var rh={fwd:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},Sm={jump:["Space"],interact:["KeyE","Enter","NumpadEnter"],map:["KeyM"],pause:["Escape","KeyP"],journal:["KeyJ"],fly:["KeyF"],descend:["KeyC"]},ah=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.held=new Set,this.padHeld=new Set,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.zoom=0,this.sprint=!1,this.sprintToggle=!1,this.lastLook=-10,this.time=0,this.isTouch=!1,this.joy={id:null,ox:0,oy:0,x:0,y:0},this.look={id:null,lx:0,ly:0},this.mouseDown=!1,this.onTouchMode=null,this.onJoy=null,window.addEventListener("keydown",i=>{let s=i.target&&i.target.tagName;s==="INPUT"||s==="TEXTAREA"||(this.keys.has(i.code)||this.pressed.add(i.code),this.keys.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.pressed.clear(),this.virtual.clear(),this.held.clear(),this.joy.id!==null&&this.onJoy?.(!1),this.joy.id=null,this.joy.x=0,this.joy.y=0,this.look.id=null,this.mouseDown=!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode()),i.clientX<window.innerWidth*.42&&this.joy.id===null?(this.joy.id=i.pointerId,this.joy.ox=i.clientX,this.joy.oy=i.clientY,this.joy.x=0,this.joy.y=0,this.onJoy&&this.onJoy(!0,i.clientX,i.clientY,0,0)):this.look.id===null&&(this.look.id=i.pointerId,this.look.lx=i.clientX,this.look.ly=i.clientY)):(this.mouseDown=!0,this.look.lx=i.clientX,this.look.ly=i.clientY);try{t.setPointerCapture(i.pointerId)}catch{}}),t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")if(i.pointerId===this.joy.id){let s=Jt((i.clientX-this.joy.ox)/55,-1,1),r=Jt((this.joy.oy-i.clientY)/55,-1,1);this.joy.x=s,this.joy.y=r,this.onJoy&&this.onJoy(!0,this.joy.ox,this.joy.oy,s,r)}else i.pointerId===this.look.id&&(this.lookX+=(i.clientX-this.look.lx)*.006,this.lookY+=(i.clientY-this.look.ly)*.0045,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time);else this.mouseDown&&(this.lookX+=(i.clientX-this.look.lx)*.0048,this.lookY+=(i.clientY-this.look.ly)*.0036,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time)});let e=i=>{i.pointerId===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.onJoy&&this.onJoy(!1)),i.pointerId===this.look.id&&(this.look.id=null),i.pointerType!=="touch"&&(this.mouseDown=!1)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{this.zoom+=Math.sign(i.deltaY),i.preventDefault()},{passive:!1})}press(t){this.virtual.add(t)}isHeld(t){return this.held.has(t)||this.padHeld.has(t)||Sm[t]?.some(e=>this.keys.has(e))}take(t){if(this.virtual.has(t))return!0;for(let e of Sm[t]||[])if(this.pressed.has(e))return!0;return!1}frame(t){this.time+=t;let e=this.keys,i=l=>l.some(c=>e.has(c)),s=(i(rh.right)?1:0)-(i(rh.left)?1:0),r=(i(rh.fwd)?1:0)-(i(rh.back)?1:0);s+=this.joy.x,r+=this.joy.y,this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")||this.sprintToggle||Math.hypot(this.joy.x,this.joy.y)>.93;let a=navigator.getGamepads?navigator.getGamepads():[];this.padHeld.clear();for(let l of a){if(!l)continue;let c=f=>Math.abs(f)<.18?0:f;s+=c(l.axes[0]||0),r-=c(l.axes[1]||0);let h=c(l.axes[2]||0),u=c(l.axes[3]||0);(h||u)&&(this.lookX+=h*t*2.4,this.lookY+=u*t*1.6,this.lastLook=this.time);let d=f=>l.buttons[f]&&l.buttons[f].pressed;this._pad=this._pad||{};for(let[f,p]of[[0,"jump"],[2,"interact"],[1,"interact"],[9,"pause"],[3,"map"],[10,"fly"]])d(f)&&!this._pad[f]&&this.virtual.add(p),this._pad[f]=d(f);d(0)&&this.padHeld.add("jump"),d(4)&&this.padHeld.add("descend"),(d(7)||d(5))&&(this.sprint=!0);break}let o=Math.hypot(s,r);o>1&&(s/=o,r/=o),this.moveX=s,this.moveY=r}endFrame(){this.pressed.clear(),this.virtual.clear(),this.lookX=0,this.lookY=0,this.zoom=0}};var oh=class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.7,this._bird=2,this._cricket=0;let t=e=>(...i)=>{this.ctx&&this.enabled&&e(...i)};this.sfx={ui:t(()=>this.tone(540,.05,"triangle",.1)),collect:t(()=>{this.tone(820,.1,"sine",.16,1250),this.noise(.12,{freq:6500,q:2,vol:.05})}),correct:t(()=>{this.tone(620,.1,"sine",.16),this.tone(930,.18,"sine",.16,null,.09),this.noise(.25,{freq:7e3,q:1.5,vol:.04,delay:.08})}),wrong:t(()=>this.tone(210,.24,"triangle",.16,150)),step:t(e=>this.noise(.055,{freq:e?1400:380+Math.random()*240,q:.8,vol:e?.07:.05,type:e?"bandpass":"lowpass"})),jump:t(()=>this.tone(300,.14,"sine",.09,520)),land:t(()=>this.noise(.09,{freq:180,q:.7,vol:.14,type:"lowpass"})),whoosh:t(()=>this.noise(.6,{freq:500,q:1.2,vol:.09,sweep:2600})),throw:t(()=>this.noise(.22,{freq:900,q:1.4,vol:.09,sweep:2400})),hit:t(()=>{this.noise(.1,{freq:300,q:1,vol:.2,type:"lowpass"}),this.tone(140,.12,"sine",.14,90)}),win:t(()=>{for(let e=0;e<7;e++)this.noise(.22,{freq:3e3+e*900,q:6,vol:.06,delay:e*.09});this.tone(520,.14,"sine",.12),this.tone(780,.14,"sine",.12,null,.14),this.tone(1040,.3,"sine",.12,null,.28)}),pop:t(()=>this.tone(700,.06,"sine",.1,420)),tick:t(()=>this.tone(1e3,.03,"square",.03))}}init(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?this.volume:0,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.nbuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.nbuf.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;this.wind=this._loop(320,.5,"lowpass"),this.sea=this._loop(520,.6,"lowpass"),this.rainN=this._loop(3200,.7,"bandpass")}_loop(t,e,i){let s=this.ctx.createBufferSource();s.buffer=this.nbuf,s.loop=!0;let r=this.ctx.createBiquadFilter();r.type=i,r.frequency.value=t,r.Q.value=e;let a=this.ctx.createGain();return a.gain.value=0,s.connect(r).connect(a).connect(this.master),s.start(),{g:a,f:r}}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.05)}tone(t,e,i="sine",s=.15,r=null,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.03)}noise(t,{freq:e=1e3,q:i=1,vol:s=.1,type:r="bandpass",delay:a=0,sweep:o=null}={}){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.nbuf,h.loop=!0;let u=l.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(e,c),u.Q.value=i,o&&u.frequency.exponentialRampToValueAtTime(o,c+t);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(s,c+.01),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.master),h.start(c,Math.random()),h.stop(c+t+.03)}update(t,e){if(!this.ctx||!this.enabled)return;let i=this.ctx.currentTime;if(this.wind.g.gain.setTargetAtTime(.02+.015*Math.sin(i*.3)+e.high*.03,i,.5),this.sea.g.gain.setTargetAtTime(e.coast*(.05+.03*Math.sin(i*.7)),i,.4),this.rainN.g.gain.setTargetAtTime(e.rain*.09,i,.4),e.rain<.3){if(e.night<.5){if(this._bird-=t,this._bird<=0){this._bird=2.5+Math.random()*6;let s=2400+Math.random()*1600,r=2+Math.floor(Math.random()*3);for(let a=0;a<r;a++)this.tone(s+Math.random()*300,.07,"sine",.025,s*(1.15+Math.random()*.3),a*.11)}}else if(this._cricket-=t,this._cricket<=0){this._cricket=.9+Math.random()*1.6;for(let s=0;s<4;s++)this.tone(4300,.03,"sine",.012,null,s*.055)}}}};var Ai=ne.palette,un=new P,mo=new P;function $v(n){let t=new Me,e=new At,i=n==="girl",s=i?2772316:16052714;return e.cyl(.32,.46,1.3,s,0,.65,0,12),e.sphere(.27,14201996,0,1.55,0,1,1.05,1,14,10),i?(e.sphere(.31,1914690,0,1.6,-.02,1,1.08,1,14,10),e.cyl(.33,.4,.4,1914690,0,1.3,0,12)):(e.cyl(.3,.42,.42,15328474,0,1.6,0,12),e.add(new Se(.7,.55,.06),15328474,0,1.4,-.24),e.torus(.25,.05,1776411,0,1.78,0)),e.box(.16,.6,.16,s,-.4,.95,.12),e.box(.16,.6,.16,s,.4,.95,.12),t.add(e.mesh(ae.smooth)),t}function Yv(){let n=new Me,t=new At,e=9,i=9;for(let d=0;d<i;d++){let f=d/(i-1),p=-e/2+f*e,x=1+1.5*Math.sin(Math.PI*Math.min(1,f*1.15)),m=1.4+(f>.85?(f-.85)*6:0)+(f<.1?(.1-f)*8:0);t.box(x*2,m,e/i+.05,d%2?Ai.wood:8806458,0,.1+m/2-.6,p)}t.box(2.6,.18,6.4,13081442,0,.62,.2),t.box(.3,.5,6.6,Ai.woodDark,1.45,.95,.2),t.box(.3,.5,6.6,Ai.woodDark,-1.45,.95,.2),t.box(2.2,1.1,1.6,Ai.woodDark,0,1.2,-3.1),t.box(2.6,.2,2,11569756,0,1.8,-3.1),t.box(2.2,.16,.16,Ai.flag,0,1.1,3.9),t.box(2.6,.16,.16,Ai.flag,0,.75,-4.1),t.cyl(.07,.07,3.6,Ai.woodDark,0,1.3,5.3,6),t.cyl(.16,.2,9,Ai.woodDark,0,5.1,.9,8),t.torus(.6,.06,Ai.rope,0,1.1,.9),t.box(.15,1.8,.9,Ai.woodDark,0,.2,-4.9),n.add(t.mesh(ae.flat));let s=new as;s.moveTo(0,0),s.lineTo(7.2,.5),s.lineTo(1,6.8),s.closePath();let r=new Ds(s,1),a=new Xt(r,new Te({color:Ai.sail,side:Le,roughness:.85}));a.rotation.y=-Math.PI/2,a.position.set(.05,2,-2.4),a.castShadow=!0;let o=new At;o.box(.12,.12,9.5,Ai.woodDark,0,0,0);let l=o.mesh(ae.flat);l.position.set(0,5.4,.9),l.rotation.x=-.62;let c=new Xt(new Ci(5.6,.5),new Te({color:Ai.flag,side:Le}));c.rotation.y=-Math.PI/2,c.position.set(.08,3.1,.6),c.rotation.x=.04;let h=new Me;h.add(a,l,c),n.add(h);let u=new Xt(new Ci(1.6,.6),new Te({color:Ai.flag,side:Le}));return u.geometry.translate(.8,0,0),u.position.set(0,9.4,.9),u.rotation.y=Math.PI/2,n.add(u),n.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),{group:n,sail:h,pennant:u}}function Zv(){let n=new Me,t=new Me;n.add(t);let e=new At,i=7227948,s=3876630,r=15655620,a=14853690;e.sphere(.5,i,0,0,0,.9,.8,1.9,14,10),e.sphere(.42,r,0,-.12,.35,.85,.75,1.2,14,10);for(let h=0;h<14;h++){let u=h%5/4-.5,d=Math.floor(h/5);e.sphere(.05,8018490,u*.5,-.34-d*.08,.5+d*.18,1,.5,1.4,6,4)}e.sphere(.36,i,0,.28,.95,1,.95,1.05,14,10),e.sphere(.3,s,0,.36,.9,1.04,.8,1.06,12,8),e.sphere(.2,r,0,.16,1.12,1.1,.8,.9,10,8);for(let h of[-1,1])e.sphere(.075,15911244,h*.2,.33,1.13,1,1,1,8,6),e.sphere(.045,1118481,h*.215,.33,1.17,1,1,1,8,6);e.add(new We(.1,.32,8),a,0,.18,1.34,Math.PI/2+.5,0,0),e.add(new We(.06,.14,6),s,0,.08,1.44,Math.PI/2+1.1,0,0);for(let h of[-1,1])e.cyl(.05,.05,.4,a,h*.18,-.42,-.15,6),e.sphere(.09,s,h*.18,-.6,-.12,1.2,.6,1.4,6,4);for(let h=-3;h<=3;h++)e.add(new Se(.2,.05,1.1),h%2?i:9069632,h*.1,.02,-1.25,0,h*.09,0);e.box(.75,.06,.12,s,0,.03,-1.78),t.add(e.mesh(ae.smooth));let o=h=>{let u=new as;u.moveTo(0,.35),u.lineTo(.9,.42),u.lineTo(1.9,.2),u.lineTo(2.65,-.25),u.lineTo(2.2,-.42),u.lineTo(1.7,-.58),u.lineTo(1.2,-.62),u.lineTo(.6,-.7),u.lineTo(0,-.45);let d=new Ds(u,2);d.rotateX(-Math.PI/2),h<0&&d.scale(-1,1,1);let f=new At;f.add(d,i);let p=new as;p.moveTo(1.7,.27),p.lineTo(2.65,-.25),p.lineTo(2.2,-.42),p.lineTo(1.6,-.3);let x=new Ds(p,1);x.rotateX(-Math.PI/2),h<0&&x.scale(-1,1,1),x.translate(0,.012,0),f.add(x,s);for(let _=0;_<4;_++)f.box(.06,.02,.5,r,h*(.5+_*.38),-.012,-.35-_*.03);let m=f.mesh(ae.double),g=new Me;return g.position.set(h*.32,.12,.25),g.add(m),g},l=o(-1),c=o(1);return t.add(l,c),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),n.scale.setScalar(1.15),{group:n,body:t,wl:l,wr:c}}function wm(){let n=new Me,t=new At;t.cyl(.55,.55,.16,Ai.gold,0,0,0,20),t.torus(.55,.06,12092970,0,0,0,0,24,Math.PI*2,0,0),t.torus(.14,.04,12092970,0,.62,0,0,12),n.add(t.mesh(ae.gold,!1));let e=new At;e.cyl(.48,.48,.03,16643811,0,.09,0,20),n.add(e.mesh(ae.smooth,!1));let i=new At;i.add(new We(.1,.4,4),15299419,0,.12,-.2,-Math.PI/2,0,0),i.add(new We(.1,.4,4),748346,0,.12,.2,Math.PI/2,0,0);let s=i.mesh(qc(1.4),!1);n.add(s),n.rotation.x=.9;let r=new yn(new nn({map:Vs(),color:16765818,transparent:!0,blending:wi,depthWrite:!1,fog:!1}));r.scale.setScalar(2.6);let a=new Ns(16767392,0,18,1.6),o=new Me;return o.add(n,r,a),o.userData={needle:s,halo:r,light:a,disc:n},o}var lh=class{constructor(t,e="boy"){this.game=t,this.pos=new P,this.yaw=Math.PI,this.speed=0,this.turnRate=0,this.camYaw=0,this.camPitch=.32,this.camDist=26,this._distK=1,this.camTarget=new P,this.frozen=!1,this.speedMul=1,this.extraColliders=null,this.onGround=!0,this.flying=!1,this.anim=null,this.t=0,this.bump=0;let i=Yv();this.model=i,this.group=i.group,t.scene.add(this.group),this.setKind(e),this.form="ship",this.falcon=Zv(),this.falcon.group.visible=!1,t.scene.add(this.falcon.group),this.anchor={x:0,z:0,yaw:0},this.vy=0,this.pitch=0,this.flap=0}get isFalcon(){return this.form==="falcon"}toFalcon(){this.isFalcon||(this.anchor={x:this.pos.x,z:this.pos.z,yaw:this.yaw},this.form="falcon",this.pos.y=5,this.vy=9,this.speed=6,this.anim=null,this.falcon.group.visible=!0,this.captain.visible=!1,this.camDist=16)}toShip(){this.isFalcon&&(this.form="ship",this.pos.set(this.anchor.x,.6,this.anchor.z),this.yaw=this.anchor.yaw,this.speed=0,this.vy=0,this.falcon.group.visible=!1,this.captain.visible=!0,this.camDist=26,this.camPitch=.32,this.updateCamera(0,this.game.camera,!0))}get char(){return{scale:1}}setKind(t){this.captain&&this.group.remove(this.captain),this.kind=t,this.captain=$v(t),this.captain.position.set(0,1.9,-3.1),this.group.add(this.captain)}setFlying(){}teleport(t,e,i){this.isFalcon&&(this.form="ship",this.falcon.group.visible=!1,this.captain.visible=!0,this.camDist=26,this.vy=0,this.game.ui?.setForm?.(!1)),this.pos.set(t,0,e),this.speed=0,this.anim=null,i!==void 0&&(this.yaw=i,this.camYaw=i+Math.PI),this.updateCamera(0,this.game.camera,!0),this.syncVisual(0)}glideTo(t,e,i,s=.8){return new Promise(r=>{this.anim={x0:this.pos.x,z0:this.pos.z,y0:this.yaw,x:t,z:e,yaw:i??this.yaw,t:0,dur:s,res:r}})}shake(){this.bump=.5}blockedAt(t,e){return this.game.world.heightAt(t,e)>-1.3}update(t,e,i){if(this.t+=t,this.isFalcon){this.updateFalcon(t,e,i);return}if(this.anim){let M=this.anim;M.t+=t;let A=Jt(M.t/M.dur,0,1),R=A*A*(3-2*A);this.pos.x=M.x0+(M.x-M.x0)*R,this.pos.z=M.z0+(M.z-M.z0)*R,this.yaw=td(M.y0,M.yaw,Math.min(1,R*1.6)),this.speed=A<1?6:0,A>=1&&(this.anim=null,M.res()),i&&this.look(e,t),this.syncVisual(t);return}let s=0,r=0,a=!1;i&&!this.frozen&&(s=e.moveX,r=e.moveY,a=e.sprint,this.look(e,t));let o=-Math.sin(this.camYaw),l=-Math.cos(this.camYaw),c=Math.cos(this.camYaw),h=-Math.sin(this.camYaw),u=o*r+c*s,d=l*r+h*s,f=Math.min(1,Math.hypot(u,d)),p=this.yaw,x=0;if(f>.08){let M=Math.atan2(u,d),A=Br(this.yaw,M),R=1.5+.6*(1-Math.min(1,Math.abs(this.speed)/16));this.yaw+=Jt(A,-R*t,R*t),x=f*Math.max(.15,Math.cos(A)*.5+.5)}let m=(a?28:15)*this.speedMul;this.speed=qi(this.speed,x*m,x>this.speed/m?1.4:1.1,t);let g=Br(p,this.yaw);this.turnRate=qi(this.turnRate,t>0?g/t:0,5,t);let _=Math.sin(this.yaw),b=Math.cos(this.yaw),y=this.pos.x+_*this.speed*t,E=this.pos.z+b*this.speed*t,T=y+_*4.2,v=E+b*4.2;(this.blockedAt(T,v)||this.blockedAt(y,E))&&(Math.abs(this.speed)>4&&(this.game.audio.sfx.hit(),this.bump=.6),this.speed=-Math.sign(this.speed)*Math.min(2,Math.abs(this.speed)*.3),y=this.pos.x,E=this.pos.z),[y,E]=this.game.world.resolve(y,E,2.6,this.extraColliders),this.blockedAt(y,E)&&(y=this.pos.x,E=this.pos.z),this.pos.x=y,this.pos.z=E,this.syncVisual(t)}updateFalcon(t,e,i){let s=this.game.world,r=0,a=0,o=!1,l=0;i&&!this.frozen&&(r=e.moveX,a=e.moveY,o=e.sprint,this.look(e,t),l=(e.isHeld("jump")?1:0)-(e.isHeld("descend")?1:0));let c=-Math.sin(this.camYaw),h=-Math.cos(this.camYaw),u=Math.cos(this.camYaw),d=-Math.sin(this.camYaw),f=c*a+u*r,p=h*a+d*r,x=Math.min(1,Math.hypot(f,p)),m=this.yaw,g=0;if(x>.08){let L=Br(this.yaw,Math.atan2(f,p)),U=o?1.6:2.4;this.yaw+=Jt(L,-U*t,U*t),g=x*Math.max(.25,Math.cos(L)*.5+.5)}let _=o?85:26;this.speed=qi(this.speed,g*_,o?1.6:2,t),this.turnRate=qi(this.turnRate,t>0?Br(m,this.yaw)/t:0,5,t),this.vy=qi(this.vy,l*(o?30:14),4,t);let b=Math.sin(this.yaw),y=Math.cos(this.yaw),E=this.pos.x+b*this.speed*t,T=this.pos.z+y*this.speed*t,v=s.bounds;v&&(E=Jt(E,v.x0,v.x1),T=Jt(T,v.z0,v.z1));let M=this.pos.y+this.vy*t,A=Math.max(s.groundAt(E,T),0);M-A<14&&([E,T]=s.resolve(E,T,1.3));let R=Math.max(s.groundAt(E,T),0)+2.2;M<R&&(M=R,this.vy<0&&(this.vy=0)),M=Math.min(M,330),this.pos.set(E,M,T),this.syncFalcon(t,l,o),this.syncAnchoredShip(t)}syncFalcon(t,e,i){let s=this.falcon,r=this.t,a=Jt(this.vy/20,-1,1);this.pitch=qi(this.pitch,-a*.5+(i&&this.speed>40?.12:0),4,t),s.group.position.copy(this.pos),s.group.rotation.set(this.pitch,this.yaw,Jt(-this.turnRate*.35,-.8,.8),"YXZ");let o=Jt(.35+Math.max(0,e)*.65+(this.speed<8?.4:0)-(i&&this.speed>40?.6:0)-Math.max(0,-e)*.5,0,1);this.flap+=t*(7+o*7);let l=Math.sin(this.flap)*(.12+o*.55),c=i&&this.speed>40?.45:0;s.wl.rotation.set(0,-c,-l+.08),s.wr.rotation.set(0,c,l-.08),s.body.position.y=Math.sin(this.flap)*.06*o}syncAnchoredShip(t){let e=this.group,i=this.t,s=this.anchor;e.position.set(s.x,Math.sin(i*1.3)*.18-.35,s.z),e.rotation.set(Math.sin(i*1.1)*.03,s.yaw,Math.sin(i*.9)*.04),this.model.pennant.rotation.y=Math.PI/2+Math.sin(i*5)*.25}look(t,e){this.camYaw-=t.lookX,this.camPitch=Jt(this.camPitch+t.lookY,this.isFalcon?-.5:.05,1.3),this.camDist=Jt(this.camDist+t.zoom*2,this.isFalcon?7:12,this.isFalcon?50:60),t.time-t.lastLook>1.2&&Math.abs(this.speed)>1&&(this.camYaw=td(this.camYaw,this.yaw+Math.PI,1-Math.exp(-1.2*e)))}syncVisual(t){if(this.isFalcon){this.syncFalcon(t,0,!1),this.syncAnchoredShip(t);return}let e=this.group,i=this.t;this.bump=Math.max(0,this.bump-t);let s=Math.sin(i*1.3)*.18+Math.sin(i*2.1+1)*.08;e.position.set(this.pos.x,s-.35,this.pos.z),e.rotation.set(Math.sin(i*1.1)*.03+Math.sin(this.bump*30)*this.bump*.06,this.yaw,-this.turnRate*.12+Math.sin(i*.9)*.04),this.model.sail.rotation.y=.55+Jt(-this.turnRate*.25,-.35,.35),this.model.pennant.rotation.y=Math.PI/2+Math.sin(i*5)*.25,this.pos.y=.6}updateCamera(t,e,i=!1){let s=this.game.world;this.isFalcon?un.set(this.pos.x,this.pos.y+1.2,this.pos.z):un.set(this.pos.x,3.2,this.pos.z),i?this.camTarget.copy(un):this.camTarget.lerp(un,1-Math.exp(-10*t));let r=Math.cos(this.camPitch);mo.set(Math.sin(this.camYaw)*r,Math.sin(this.camPitch),Math.cos(this.camYaw)*r);let a=1;for(let l of[.3,.55,.8,1]){let c=this.camTarget.x+mo.x*this.camDist*l,h=this.camTarget.z+mo.z*this.camDist*l;if(this.camTarget.y+mo.y*this.camDist*l<Math.max(s.groundAt(c,h),0)+1){a=Math.max(.3,l-.2);break}}this._distK=i?a:qi(this._distK,a,a<this._distK?12:3,t),un.copy(this.camTarget).addScaledVector(mo,this.camDist*this._distK);let o=Math.max(s.groundAt(un.x,un.z),0)+1.2;un.y<o&&(un.y=o),i?e.position.copy(un):e.position.lerp(un,1-Math.exp(-10*t)),e.lookAt(this.camTarget)}};var se=["wasat_compass","wasat_capital","wasat_najd","wasat_test"],me={wasat_compass:{kind:"wasat",island:"sa",title:"البوصلة والاتجاهات",full:"البوصلة والاتجاهات",place:"البحر الأحمر شمال غرب جدة",icon:"🧭",thr:[1,4]},wasat_capital:{kind:"wasat",island:"sa",title:"الرياض العاصمة",full:"الرياض العاصمة: المعالم والمدن والمواطنة",place:"الخليج العربي قبالة الدمام",icon:"🏙️",thr:[1,4]},wasat_najd:{kind:"wasat",island:"sa",title:"نجد: التضاريس والمناخ والنخيل",full:"نجد: التضاريس والمناخ والنخيل",place:"البحر الأحمر قبالة ينبع والمدينة المنورة",icon:"🌴",thr:[1,4]},wasat_test:{kind:"wasat",island:"sa",title:"اختبار المملكة",full:"اختبار المملكة العربية السعودية",place:"منارة المملكة قرب ميناء جدة",icon:"📜",thr:[1,3],test:!0}},cd={wasat_compass:["الاتجاهات الأصلية أربعة: الشمال والجنوب والشرق والغرب.","الاتجاهات الفرعية أربعة: الشمال الشرقي، والشمال الغربي، والجنوب الشرقي، والجنوب الغربي.","تشير إبرة البوصلة إلى الشمال، ومنه نعرف بقية الاتجاهات.","تشرق الشمس من الشرق وتغرب في الغرب."],wasat_capital:["الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها.","من معالم الرياض: قصر المصمك وبرج المملكة، ومن معالم الدرعية: حي الطريف.","من مدن منطقة الرياض: الخرج والدرعية والمجمعة، ومن مدن القصيم: بريدة وعنيزة والرس.","المواطن الصالح يحافظ على المرافق العامة ويحترم الأنظمة."],wasat_najd:["نجد هضبة واسعة في وسط المملكة.","من تضاريسها: جبال طويق، ووادي حنيفة، والكثبان الرملية.","مناخ نجد حار جاف صيفًا، بارد شتاءً، وأمطاره قليلة.","تشتهر القصيم بالنخيل والتمور، وتعتمد المزارع على المياه الجوفية."],wasat_test:["أتممتَ مهام المملكة: الاتجاهات، والرياض العاصمة، ونجد وتضاريسها ومناخها وزراعتها.","أضاءت منارة المملكة العربية السعودية!"]},Ye={welcome:{s:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك في الرحلة.","هذا ميناء جدة الإسلامي على البحر الأحمر. على الطاولة خريطة الدول.","كل جزيرة في البحر دولة بشكلها الحقيقي، وأكبرها المملكة العربية السعودية!","هيا {اركب|اركبي} السفينة {واتبع|واتبعي} السهم الذهبي!"],m:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك الناطقة في رحلتنا بين الدول.","نحن في ميناء جدة الإسلامي. على الطاولة خريطة كبيرة: كل جزيرة فيها دولة بشكلها الحقيقي وعاصمتها وناسها.","أكبرها المملكة العربية السعودية بمناطقها الإدارية الثلاث عشرة. ولكل دولة منارة تضيء حين {تُتمّ|تُتمّين} مهامها.","{أبحر|أبحري} قرب أي ساحل {واضغط|واضغطي} «زيارة» لترى مدنه وعاصمته.","{اتبع|اتبعي} السهم الذهبي، وهيا نُبحر!"],l:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك الناطقة في رحلتنا بين الدول.","نحن في ميناء جدة الإسلامي على البحر الأحمر. على الطاولة خريطة الدول: المملكة العربية السعودية وجيرانها من الدول العربية.","كل جزيرة دولة بشكلها الحقيقي وعاصمتها وناسها، وفي المملكة مناطقها الإدارية الثلاث عشرة ومدنها الرئيسة: مكة المكرمة والمدينة المنورة والرياض وغيرها.","نبدأ بمهام المملكة: ثلاث مهام ثم اختبار عند منارتها. وفي أي وقت {اقترب|اقتربي} من ساحل دولة {واضغط|واضغطي} «زيارة» لتتعرف على مدنها.","{اتبع|اتبعي} السهم الذهبي، وهيا نُبحر!"]},controls:"أبحر بالأسهم أو WASD • Shift للإسراع • اسحب الفأرة لتدير الكاميرا • E لبدء المهمة أو زيارة المدينة",controlsTouch:"حرّك العصا يسار الشاشة لتوجيه السفينة • اسحب يمين الشاشة لتدير الكاميرا • زر ✋ لبدء المهمة أو زيارة المدينة",compass:{intro:{s:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","{وجّه|وجّهي} السفينة كما أقول لك. {اضغط|اضغطي} على الاتجاه الصحيح في الوردة!"],m:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال، فإذا عرفنا الشمال عرفنا بقية الاتجاهات.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","وبين كل اتجاهين أصليين اتجاه فرعي، مثل الشمال الشرقي بين الشمال والشرق.","{وجّه|وجّهي} السفينة كما أقول لك، {واضغط|واضغطي} على الاتجاه الصحيح في وردة البوصلة."],l:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال، فإذا عرفنا الشمال عرفنا بقية الاتجاهات.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","والاتجاهات الفرعية أربعة: الشمال الشرقي، والشمال الغربي، والجنوب الشرقي، والجنوب الغربي.","وتذكّر{|ي}: تشرق الشمس من الشرق وتغرب في الغرب.","في هذا المستوى لا تُكتب الاتجاهات على الوردة إلا الشمال، {فاعرف|فاعرفي} بقيتها بنفسك!"]},nav:{s:["أحسنت{|ِ}! الآن {أوصل|أوصلي} السفينة إلى الراية الذهبية.","{احذر|احذري} الصخور في الطريق!"],m:["أحسنت{|ِ}! الآن {أوصل|أوصلي} السفينة إلى الرايات الذهبية واحدة بعد الأخرى.","قبل الإبحار {أخبرني|أخبريني}: في أي اتجاه تقع الراية من سفينتك؟ ثم {تجنّب|تجنّبي} الصخور."],l:["ممتاز! الآن {أوصل|أوصلي} السفينة إلى الرايات الذهبية واحدة بعد الأخرى.","قبل كل إبحار {حدّد|حدّدي} الاتجاه الذي تقع فيه الراية من سفينتك، ثم {خطّط|خطّطي} طريقًا قصيرًا يتجنّب الصخور."]},after:["ما شاء الله! {أصبحت|أصبحتِ} {ربّانًا ماهرًا|ربّانةً ماهرة} في الاتجاهات.","والآن اختبار قصير قبل أن نُكمل الرحلة."]},capital:{intro:{s:["هذه المملكة العربية السعودية! وفي وسطها مدينة الرياض.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها.","{أبحر|أبحري} في الخليج العربي {واجمع|واجمعي} بطاقات المعالم الذهبية فوق الماء!"],m:["في وسط المملكة منطقتا الرياض والقصيم.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها، وفيها مقر الحكومة والوزارات ومجلس الشورى.","{أبحر|أبحري} قرب الساحل {واجمع|واجمعي} بطاقات المعالم الذهبية العائمة."],l:["في وسط المملكة منطقتان إداريتان: منطقة الرياض ومنطقة القصيم، وترى حدودهما على الخريطة.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها، وفيها مقر الحكومة والوزارات ومجلس الشورى.","لكل منطقة مدن ومعالم. {أبحر|أبحري} قرب الساحل {واجمع|واجمعي} بطاقات المعالم، {واقرأ|واقرئي} ما فيها جيدًا."]},sort:{s:["جمعت{|ِ} البطاقات! الآن {ضع|ضعي} كل مدينة في منطقتها."],m:["أحسنت{|ِ}! الآن {ضع|ضعي} كل مدينة في منطقتها الإدارية: الرياض أو القصيم."],l:["أحسنت{|ِ}! لكل منطقة إدارية مدن تتبعها. {ضع|ضعي} كل مدينة في منطقتها: الرياض أو القصيم."]},citizen:{s:["المواطن الصالح يحافظ على وطنه.","{اختر|اختاري} التصرف الصحيح في كل موقف."],m:["في العاصمة والمدن مرافق عامة يستفيد منها الجميع: حدائق، وطرق، ومكتبات.","المواطن الصالح يحافظ عليها ويحترم الأنظمة. {اختر|اختاري} التصرف الصحيح."],l:["المرافق العامة كالحدائق والطرق والمكتبات ملك للجميع، والمحافظة عليها من حب الوطن.","واحترام الأنظمة يحفظ سلامة الناس. {اختر|اختاري} التصرف الصحيح في كل موقف."]},after:["رائع! {عرفت|عرفتِ} العاصمة ومعالمها ومدنها، وكيف يكون المواطن الصالح.","والآن اختبار قصير."]},najd:{intro:{s:["وسط المملكة اسمه نجد، وهو أرض مرتفعة.","فيها جبال وأودية ورمال. هيا نتعرف عليها!"],m:["نجد هضبة واسعة في وسط المملكة، فيها الرياض والقصيم.","من تضاريسها: جبال طويق في الغرب، ووادي حنيفة، والكثبان الرملية في الشرق.","{انظر|انظري} إليها من السماء، ثم {طابق|طابقي} كل صورة باسمها."],l:["نجد هضبة واسعة في وسط المملكة، فيها الرياض والقصيم.","من تضاريسها: جبال طويق الممتدة في وسط المملكة، ووادي حنيفة الذي يمر بالدرعية والرياض، والكثبان الرملية.","{انظر|انظري} إليها من السماء، ثم {طابق|طابقي} كل نوع من التضاريس بوصفه."]},climate:{s:["الجو في نجد حار في الصيف، وبارد في الشتاء، والمطر قليل.","{جهّز|جهّزي} حقيبة الرحلة بما يناسب الجو!"],m:["مناخ نجد حار جاف صيفًا، بارد شتاءً، وأمطاره قليلة.","{جهّز|جهّزي} حقيبة الرحلة بما يناسب مناخ المنطقة."],l:["مناخ نجد حار جاف صيفًا، بارد شتاءً خاصة في الليل، وأمطاره قليلة.","سنجهّز حقيبتين: واحدة لرحلة صيفية، وأخرى لرحلة شتوية."]},farm:{s:["في القصيم مزارع نخيل كثيرة!","{أبحر|أبحري} {واجمع|واجمعي} ما تنتجه المزارع، {واترك|واتركي} ما ليس منها."],m:["تشتهر القصيم بالنخيل والتمور، وتعتمد مزارعها على المياه الجوفية لقلة الأمطار.","{اجمع|اجمعي} بالسفينة ما تنتجه مزارع القصيم، {وتجنّب|وتجنّبي} ما ليس من إنتاجها."],l:["تشتهر القصيم بالنخيل والتمور، ويقام في بريدة مهرجان سنوي للتمور، وتعتمد المزارع على المياه الجوفية لقلة الأمطار.","{اجمع|اجمعي} بالسفينة ما تنتجه مزارع القصيم، {وتجنّب|وتجنّبي} ما يأتي من بيئات أخرى."]},after:["أحسنت{|ِ}! {عرفت|عرفتِ} تضاريس نجد ومناخها وزراعتها.","والآن اختبار قصير."]},test:{intro:{s:["هذه منارة المملكة!","{أجب|أجيبي} عن الأسئلة لتضيء المنارة."],m:["وصلنا إلى منارة المملكة قرب جدة!","هذا اختبار المملكة. {أجب|أجيبي} عن الأسئلة، وتُحفظ لك أفضل محاولة."],l:["وصلنا إلى منارة المملكة قرب جدة!","هذا الاختبار الشامل: الاتجاهات، والعاصمة، ونجد. {أجب|أجيبي} بتمعّن، وتُحفظ لك أفضل محاولة."]}},finale:["ما شاء الله! أضاءت منارة المملكة العربية السعودية!","مهام الدول الأخرى تُفتح قريبًا بإذن الله.","حتى ذلك الحين: {أبحر|أبحري} بين الدول {وزر|وزوري} عواصمها، {واجمع|واجمعي} رسائل الزجاجات العائمة، {وأعد|وأعيدي} المهام لتجمع{|ي} كل النجوم."]},Ze={n:{name:"الشمال",short:"ش",dx:0,dz:-1,main:!0},s:{name:"الجنوب",short:"ج",dx:0,dz:1,main:!0},e:{name:"الشرق",short:"شر",dx:1,dz:0,main:!0},w:{name:"الغرب",short:"غ",dx:-1,dz:0,main:!0},ne:{name:"الشمال الشرقي",short:"ش.شر",dx:1,dz:-1},nw:{name:"الشمال الغربي",short:"ش.غ",dx:-1,dz:-1},se:{name:"الجنوب الشرقي",short:"ج.شر",dx:1,dz:1},sw:{name:"الجنوب الغربي",short:"ج.غ",dx:-1,dz:1}},Wr={commands:[["n","e","s","w"],["n","ne","e","se","s","sw"],["ne","w","se","n","sw","e","nw","s"]],clues:{e:"جهة شروق الشمس",w:"جهة غروب الشمس"},targets:[1,2,3],rocks:[3,5,7]},Em=[{t:"قصر المصمك",f:"حصن تاريخي من الطين في الرياض، ارتبط باسترداد الملك عبدالعزيز للرياض."},{t:"برج المملكة",f:"من أشهر الأبراج الحديثة في مدينة الرياض."},{t:"حي الطريف بالدرعية",f:"كان مقر حكم الدولة السعودية الأولى، وهو مسجل في قائمة التراث العالمي."},{t:"وادي حنيفة",f:"وادٍ يمر بالدرعية ومدينة الرياض."},{t:"جبال طويق",f:"سلسلة جبلية طويلة تمتد في وسط المملكة."},{t:"نخيل القصيم",f:"تشتهر منطقة القصيم بزراعة النخيل وإنتاج التمور."}],Am=[4,5,6],ch={bins:["منطقة الرياض","منطقة القصيم"],items:[["الرياض",0],["بريدة",1],["الخرج",0],["عنيزة",1],["الدرعية",0],["الرس",1],["المجمعة",0],["البكيرية",1],["الزلفي",0],["المذنب",1]],count:[4,6,8]},Rm=[{l:0,q:"انتهيت{|ِ} من الطعام في الحديقة العامة. ماذا {تفعل|تفعلين}؟",a:["أضع النفايات في الحاوية المخصصة لها","أتركها على العشب","أرميها في الشارع"],e:"نظافة المرافق العامة مسؤولية الجميع."},{l:0,q:"إشارة المشاة حمراء والشارع خالٍ. ماذا {تفعل|تفعلين}؟",a:["أنتظر حتى تصبح الإشارة خضراء","أعبر مسرعًا","أعبر لأنه لا توجد سيارات"],e:"احترام أنظمة المرور يحفظ سلامتنا."},{l:0,q:"{رأيت صديقك|رأيتِ صديقتك} {يكتب|تكتب} على جدار الحديقة العامة. ماذا {تفعل|تفعلين}؟",a:["{أنصحه|أنصحها} بلطف أن الحديقة ملك للجميع","أكتب معه{|ا} على الجدار","أضحك وأمشي"],e:"المرافق العامة ملك للجميع، والنصيحة باللطف."},{l:1,q:"رأيت{|ِ} صنبور ماء يتسرب في مرفق عام. ماذا {تفعل|تفعلين}؟",a:["أغلقه أو أبلغ المسؤول عنه","أتركه مفتوحًا","أبتعد ولا أهتم"],e:"المحافظة على الماء وعلى المرافق من المواطنة."},{l:1,q:"كيف {تتصرف|تتصرفين} في المكتبة العامة؟",a:["أتحدث بهدوء وأحافظ على الكتب","أرفع صوتي وألعب","أكتب على صفحات الكتب"],e:"احترام المكان يساعد الجميع على الاستفادة منه."},{l:2,q:"رُفع العلم وعُزف النشيد الوطني في طابور المدرسة. ماذا {تفعل|تفعلين}؟",a:["أقف باحترام","أكمل حديثي مع زملائي","أجلس على الأرض"],e:"احترام العلم والنشيد الوطني من حب الوطن."}],Cm=[3,4,5],go=n=>`<svg viewBox="0 0 120 70" class="terrsvg" aria-hidden="true"><rect width="120" height="70" rx="8" fill="#cfe6ee"/>${n}</svg>`,Pm=[{name:"جبل",def:"مرتفع عالٍ من الأرض له قمة",svg:go('<path d="M0 70 L48 14 L62 30 L74 20 L120 70Z" fill="#9a7a5c"/><path d="M48 14 L56 24 L44 26Z" fill="#fdf6e3"/>')},{name:"هضبة",def:"أرض مرتفعة سطحها مستوٍ تقريبًا",svg:go('<path d="M0 70 L22 30 L98 30 L120 70Z" fill="#c89c68"/><path d="M22 30 L98 30 L94 36 L26 36Z" fill="#b5895a"/>')},{name:"سهل",def:"أرض منبسطة منخفضة",svg:go('<path d="M0 50 Q60 44 120 50 L120 70 L0 70Z" fill="#8fb35a"/><path d="M0 58 Q60 54 120 58" stroke="#6f9a46" stroke-width="2" fill="none"/>')},{name:"وادٍ",def:"مجرى منخفض بين المرتفعات تجري فيه السيول",svg:go('<path d="M0 22 L44 60 L76 60 L120 22 L120 70 L0 70Z" fill="#b5895a"/><path d="M44 60 L76 60 L70 66 L50 66Z" fill="#3f7fa8"/>')},{name:"كثبان رملية",def:"تلال من الرمال تكوّنها الرياح",svg:go('<path d="M0 70 Q20 36 40 56 Q60 30 82 54 Q100 38 120 52 L120 70Z" fill="#e2bf7c"/>')}],Im=[3,4,5],hd=[{title:"حقيبة رحلة صيفية إلى نجد",hint:"الصيف في نجد حار جاف",good:["قبعة تحمي من الشمس","ماء كافٍ للشرب","ملابس قطنية خفيفة","نظارة شمسية"],bad:["زلاجات للثلج","معطف صوفي ثقيل","عوامة سباحة","مظلة لمطر كل يوم"]},{title:"حقيبة رحلة شتوية إلى نجد",hint:"الشتاء في نجد بارد خاصة في الليل",good:["معطف دافئ","غطاء للرأس من البرد","ماء للشرب"],bad:["ملابس صيفية خفيفة فقط","مروحة يدوية","عوامة سباحة"]}],hh={good:["تمور","قمح","خضروات"],bad:["نفط","لؤلؤ","أسماك البحر"],counts:[[2,1],[3,2],[3,3]]},Tm={wasat_compass:[{l:0,q:"كم عدد الاتجاهات الأصلية؟",a:["أربعة","اثنان","ثمانية"],e:"الشمال والجنوب والشرق والغرب."},{l:0,q:"من أي جهة تشرق الشمس؟",a:["الشرق","الغرب","الشمال"],e:"تشرق الشمس من الشرق."},{l:0,q:"إلى أي اتجاه تشير إبرة البوصلة؟",a:["الشمال","الجنوب","الغرب"],e:"إبرة البوصلة تشير إلى الشمال."},{l:1,q:"ما الاتجاه الذي يقع بين الشمال والشرق؟",a:["الشمال الشرقي","الجنوب الغربي","الشمال الغربي"],e:"الشمال الشرقي اتجاه فرعي بين الشمال والشرق."},{l:1,q:"إذا {وقفت|وقفتِ} ووجهك نحو الشمال، فإن الجنوب يكون:",a:["خلفك","أمامك","عن يمينك"],e:"الجنوب عكس الشمال."},{l:1,q:"كم عدد الاتجاهات الفرعية؟",a:["أربعة","اثنان","ستة"],e:"الشمال الشرقي والشمال الغربي والجنوب الشرقي والجنوب الغربي."},{l:2,q:"إذا {اتجهت|اتجهتِ} نحو الشمال، فإن الشرق يكون:",a:["عن يمينك","عن يسارك","خلفك"],e:"عند مواجهة الشمال يكون الشرق يمينًا والغرب يسارًا."},{l:2,q:"ما عكس اتجاه الشمال الغربي؟",a:["الجنوب الشرقي","الجنوب الغربي","الشمال الشرقي"],e:"العكس يقابله تمامًا في الوردة."},{l:2,q:"تقع المنطقة الشرقية من منطقة الرياض في جهة:",a:["الشرق","الغرب","الجنوب"],e:"المنطقة الشرقية شرق الرياض، وتطل على الخليج العربي."}],wasat_capital:[{l:0,q:"ما عاصمة المملكة العربية السعودية؟",a:["الرياض","بريدة","الخرج"],e:"الرياض عاصمة المملكة."},{l:0,q:"تقع مدينة الرياض في ... المملكة.",a:["وسط","شمال","غرب"],e:"الرياض في وسط المملكة."},{l:0,q:"أين نضع النفايات في الحديقة العامة؟",a:["في الحاوية المخصصة لها","على العشب","في الشارع"],e:"نحافظ على نظافة المرافق العامة."},{l:1,q:"أي هذه المدن من مدن منطقة القصيم؟",a:["بريدة","الخرج","الدرعية"],e:"بريدة من مدن القصيم."},{l:1,q:"قصر المصمك معلم تاريخي يقع في مدينة:",a:["الرياض","عنيزة","الرس"],e:"قصر المصمك في الرياض."},{l:1,q:"ماذا {تفعل|تفعلين} عندما تكون إشارة المشاة حمراء؟",a:["أنتظر حتى تصبح خضراء","أعبر مسرعًا","أعبر إذا لم أرَ سيارات"],e:"احترام الأنظمة يحفظ السلامة."},{l:2,q:"كان حي الطريف في الدرعية مقرًّا لحكم:",a:["الدولة السعودية الأولى","الدولة السعودية الثالثة","إمارة القصيم"],e:"حي الطريف مقر حكم الدولة السعودية الأولى."},{l:2,q:"لماذا نحافظ على المرافق العامة؟",a:["لأنها ملك للجميع ويستفيد منها كل الناس","لأنها ملك لشخص واحد","لا داعي للمحافظة عليها"],e:"المرافق العامة ملك للجميع."},{l:2,q:"في مدينة الرياض مقر:",a:["الحكومة والوزارات ومجلس الشورى","ميناء على البحر الأحمر","حقول النفط في الخليج العربي"],e:"الرياض عاصمة الدولة ومقر الحكومة."}],wasat_najd:[{l:0,q:"بماذا تشتهر منطقة القصيم؟",a:["النخيل والتمور","صيد اللؤلؤ","الثلوج"],e:"القصيم مشهورة بالتمور."},{l:0,q:"الجبل هو:",a:["مرتفع عالٍ من الأرض له قمة","أرض منبسطة منخفضة","مجرى تجري فيه السيول"],e:"للجبل قمة عالية."},{l:0,q:"ماذا {تحمل|تحملين} في رحلة صيفية إلى نجد؟",a:["قبعة وماء","زلاجات الثلج","عوامة سباحة"],e:"الصيف في نجد حار."},{l:1,q:"مناخ نجد في الصيف:",a:["حار جاف","بارد ممطر","ماطر طوال العام"],e:"نجد حارة جافة صيفًا."},{l:1,q:"الهضبة أرض:",a:["مرتفعة سطحها مستوٍ تقريبًا","منخفضة بجوار البحر","تجري فيها الأنهار دائمًا"],e:"نجد مثال على الهضبة."},{l:1,q:"ما اسم الوادي الذي يمر بالرياض والدرعية؟",a:["وادي حنيفة","وادي الدواسر","وادي فاطمة"],e:"وادي حنيفة يمر بالدرعية والرياض."},{l:2,q:"جبال طويق سلسلة جبلية تمتد في:",a:["وسط المملكة","ساحل البحر الأحمر","شمال الخليج العربي"],e:"تمتد جبال طويق في وسط المملكة."},{l:2,q:"كيف تتكوّن الكثبان الرملية؟",a:["تجمع الرياح الرمال على شكل تلال","تبنيها الأمطار","من ذوبان الثلوج"],e:"الرياح تكوّن الكثبان."},{l:2,q:"لماذا تعتمد مزارع نجد على المياه الجوفية؟",a:["لأن الأمطار فيها قليلة","لأن البحر قريب منها","لأن الثلوج تغطيها"],e:"قلة الأمطار تجعل المياه الجوفية مصدرًا مهمًا."}],wasat_test:[{l:0,q:"ما المنطقتان الإداريتان في وسط المملكة؟",a:["الرياض والقصيم","مكة المكرمة والمدينة المنورة","تبوك وحائل"],e:"منطقتا الرياض والقصيم في وسط المملكة (نجد)."},{l:0,q:"تقع الرياض من جدة في جهة:",a:["الشرق","الغرب","الجنوب"],e:"جدة على البحر الأحمر في الغرب، والرياض في وسط المملكة شرقها."},{l:1,q:"أي هذه المدن من مدن منطقة الرياض؟",a:["الخرج","بريدة","عنيزة"],e:"الخرج من مدن منطقة الرياض."},{l:1,q:"المحافظة على نظافة الحي والمدرسة من صفات:",a:["المواطن الصالح","الشخص المهمل","الزائر فقط"],e:"المواطن الصالح يحافظ على وطنه."},{l:2,q:"مناخ نجد في الشتاء:",a:["بارد خاصة في الليل","حار جدًا","ثلجي طوال الشتاء"],e:"الشتاء في نجد بارد."},{l:2,q:"ما الاتجاه الذي يقع بين الجنوب والغرب؟",a:["الجنوب الغربي","الشمال الشرقي","الجنوب الشرقي"],e:"الجنوب الغربي اتجاه فرعي."}]};function Lm(n,t){if(me[n].test){let a=Object.values(Tm).flat(),o=[8,10,12][t],l=h=>De(a.filter(u=>u.l===h)),c=t===0?[...l(0),...l(1)]:t===1?[...l(1),...l(0),...l(2)]:[...l(2),...l(1),...l(0)];return De(c.slice(0,o))}let e=Tm[n],i=[3,4,5][t],s=a=>De(e.filter(o=>o.l===a)),r=t===0?[...s(0),...s(1)]:t===1?[...s(1),...s(0),...s(2)]:[...s(2),...s(1),...s(0)];return De(r.slice(0,i))}var Dm={"مكة المكرمة":"أطهر بقاع الأرض، فيها المسجد الحرام والكعبة المشرفة قبلة المسلمين، ويقصدها الحجاج والمعتمرون من كل مكان.","المدينة المنورة":"مدينة رسول الله ﷺ، هاجر إليها، وفيها المسجد النبوي الشريف.",الرياض:"عاصمة المملكة العربية السعودية، في وسطها بمنطقة نجد، ومن معالمها قصر المصمك وبرج المملكة والدرعية.",جدة:"عروس البحر الأحمر وبوابة الحرمين الشريفين، فيها ميناء جدة الإسلامي ونافورة الملك فهد وجدة التاريخية.",الدمام:"حاضرة المنطقة الشرقية على ساحل الخليج العربي، وقريب منها كثير من حقول النفط.",الطائف:"مدينة جبلية في منطقة مكة المكرمة، معتدلة الجو صيفًا، ومشهورة بالورد.",تبوك:"حاضرة منطقة تبوك في شمال غرب المملكة، ومشهورة بمزارعها.",أبها:"حاضرة منطقة عسير في جبال السروات، معتدلة الجو كثيرة الخضرة.",حائل:"حاضرة منطقة حائل في شمال المملكة، قريبة من جبلي أجا وسلمى.",بريدة:"حاضرة منطقة القصيم، مشهورة بالنخيل والتمور ومهرجانها السنوي.",جازان:"حاضرة منطقة جازان على ساحل البحر الأحمر في جنوب المملكة، ومشهورة بالزراعة.",نجران:"حاضرة منطقة نجران في جنوب المملكة، ومشهورة بالنخيل والمباني الطينية.",الباحة:"حاضرة منطقة الباحة في جبال السروات، كثيرة الغابات والمزارع.",سكاكا:"حاضرة منطقة الجوف في شمال المملكة، مشهورة بالزيتون والنخيل.",عرعر:"حاضرة منطقة الحدود الشمالية في أقصى شمال المملكة.",الأحساء:"في المنطقة الشرقية، من أكبر واحات النخيل في العالم.",ينبع:"مدينة وميناء على البحر الأحمر، فيها مصانع كثيرة.",العُلا:"في منطقة المدينة المنورة، فيها آثار الحِجر ومناظر صخرية عجيبة.",الجبيل:"مدينة صناعية كبيرة على ساحل الخليج العربي.",القاهرة:"عاصمة جمهورية مصر العربية، يجري فيها نهر النيل، وبقربها أهرامات الجيزة.",القدس:"عاصمة فلسطين، فيها المسجد الأقصى أولى القبلتين وثالث المساجد التي تُشد إليها الرحال.",عمّان:"عاصمة المملكة الأردنية الهاشمية، ومن معالمها جبل القلعة.",دمشق:"عاصمة الجمهورية العربية السورية، من أقدم المدن في العالم، وفيها الجامع الأموي.",بيروت:"عاصمة لبنان على ساحل البحر الأبيض المتوسط، ولبنان مشهور بشجر الأرز.",بغداد:"عاصمة جمهورية العراق، يجري فيها نهر دجلة، والعراق أرض الرافدين: دجلة والفرات.","مدينة الكويت":"عاصمة دولة الكويت على الخليج العربي، ومن معالمها أبراج الكويت.",المنامة:"عاصمة مملكة البحرين، والبحرين جزر في الخليج العربي يربطها بالمملكة جسر الملك فهد.",الدوحة:"عاصمة دولة قطر على ساحل الخليج العربي.",أبوظبي:"عاصمة دولة الإمارات العربية المتحدة، ومن معالمها جامع الشيخ زايد.",مسقط:"عاصمة سلطنة عُمان، تطل على بحر عُمان، وتحيط بها الجبال والقلاع.",صنعاء:"عاصمة الجمهورية اليمنية، مدينة جبلية مشهورة ببيوتها البرجية القديمة."},An=["اليوم الوطني للمملكة العربية السعودية في ٢٣ سبتمبر من كل عام.","لون علم المملكة العربية السعودية أخضر.","تتكون المملكة العربية السعودية من ثلاث عشرة منطقة إدارية.","يطل غرب المملكة على البحر الأحمر، وشرقها على الخليج العربي.","الرياض أكبر مدن المملكة من حيث عدد السكان.","العملة الوطنية للمملكة هي الريال السعودي.","الربع الخالي في جنوب شرق المملكة من أكبر الصحاري الرملية في العالم.","تمتد جبال السروات في غرب المملكة وجنوبها.","يقام في بريدة مهرجان سنوي للتمور.","البوصلة أداة تساعد البحّارة على معرفة الاتجاهات.","أُعلن توحيد المملكة باسم المملكة العربية السعودية عام ١٣٥١هـ على يد الملك عبدالعزيز.","المحافظة على المرافق العامة واجب على كل مواطن.","جيران المملكة: الأردن والعراق والكويت شمالًا، وقطر والإمارات وعُمان شرقًا، واليمن جنوبًا، والبحرين جزر في الخليج العربي.","القدس عاصمة فلسطين، وفيها المسجد الأقصى.","يجري نهر النيل في مصر، ونهرا دجلة والفرات في العراق."];function ys(n,t){let e=t==="girl";return String(n).replace(/\{([^{}|]*)\|([^{}]*)\}/g,(i,s,r)=>e?r:s)}function xo(n,t){return n&&!Array.isArray(n)&&typeof n=="object"&&("s"in n||"m"in n||"l"in n)?n[["s","m","l"][t]]||n.m||n.s:n}var _o={curriculum:"الدراسات الاجتماعية والمواطنة",grade:"",school:"",principal:"",teacher:"",teacherTitle:"الأستاذ",studentKind:"boy"},dn=(n,t=80)=>String(n??"").trim().slice(0,t);function Ii(n={}){let t={..._o,...n||{}};return{curriculum:dn(t.curriculum)||_o.curriculum,grade:dn(t.grade),school:dn(t.school),principal:dn(t.principal,60),teacher:dn(t.teacher,60),teacherTitle:t.teacherTitle==="الأستاذة"?"الأستاذة":"الأستاذ",studentKind:t.studentKind==="girl"?"girl":"boy"}}function uh(n){let t=Ii(n);return t.principal?`مدير المدرسة: ${t.principal}`:"مدير المدرسة"}function Nm(n){return String(n??"").trim()==="1122"}function yo(n){let t=Ii(n);return t.teacher?`${t.teacherTitle} ${t.teacher}`:t.teacherTitle}function Xr(n){return n==="girl"?"ربّانة الدول":"ربّان الدول"}function Um(n){return n==="girl"?"أحسنتِ":"أحسنتَ"}function Fm(n){let t=new URLSearchParams(String(n||"").replace(/^\?/,""));return[...t.keys()].some(e=>["curriculum","grade","school","principal","teacher","tt","kind"].includes(e))?Ii({curriculum:t.get("curriculum")||_o.curriculum,grade:t.get("grade")||"",school:t.get("school")||"",principal:t.get("principal")||"",teacher:t.get("teacher")||"",teacherTitle:t.get("tt")==="f"?"الأستاذة":"الأستاذ",studentKind:t.get("kind")==="girl"?"girl":"boy"}):null}function ud(n,t){let e=Ii(t),i=new URL(n);i.search="",i.hash="";let s=new URLSearchParams({curriculum:e.curriculum,grade:e.grade,school:e.school,principal:e.principal,teacher:e.teacher,tt:e.teacherTitle==="الأستاذة"?"f":"m",kind:e.studentKind});for(let[r,a]of[...s.entries()])a||s.delete(r);return i.search=s.toString(),i.toString()}function $s(){return{attempts:0,completions:0,stars:0,mistakes:0,bestMistakes:null,quizCorrect:0,quizTotal:0,bestQuizCorrect:0,bestQuizTotal:0,seconds:0,startedAt:null,completedAt:null,lastPlayedAt:null}}function jv(n){return!n||!n.attempts?"not-started":n.completions>0?"completed":"in-progress"}var dd={"not-started":"لم تبدأ","in-progress":"قيد التنفيذ",completed:"مكتملة"};function Om(n){if(!n||!n.completions)return 0;let t=n.bestQuizTotal?n.bestQuizCorrect/n.bestQuizTotal:0;return Math.round(t*60+Math.min(3,n.stars||0)/3*40)}function Jv(n){if(!n||!n.completions)return"—";let t=Om(n);return t>=85?"متقن":t>=60?"جيد":"يحتاج إلى دعم"}function Kv(n){return n>=90?"ممتاز":n>=80?"جيد جدًا":n>=65?"جيد":n>=50?"مقبول":"يحتاج إلى دعم"}function dh(n,t={}){let e=n.map(s=>{let r={...$s(),...t[s]||{}};return{id:s,rec:r,status:jv(r),score:Om(r),level:Jv(r)}}),i=e.length?Math.round(e.reduce((s,r)=>s+r.score,0)/e.length):0;return{rows:e,pct:i,grade:Kv(i),completed:e.filter(s=>s.status==="completed").length,strengths:e.filter(s=>s.level==="متقن"||s.level==="جيد"),support:e.filter(s=>s.status!=="completed"||s.level==="يحتاج إلى دعم"),seconds:e.reduce((s,r)=>s+(r.rec.seconds||0),0),attempts:e.reduce((s,r)=>s+(r.rec.attempts||0),0),mistakes:e.reduce((s,r)=>s+(r.rec.mistakes||0),0)}}function fh(n){let t=Math.max(0,Math.round(n||0));if(t<60)return`${t} ث`;let e=Math.floor(t/60),i=t%60;return e<60?i?`${e} د ${i} ث`:`${e} د`:`${Math.floor(e/60)} س ${e%60} د`}function qr(n){if(!n)return"—";try{return new Date(n).toLocaleDateString("ar-SA-u-ca-gregory",{year:"numeric",month:"long",day:"numeric"})}catch{return new Date(n).toISOString().slice(0,10)}}var Qv=n=>{let t=new TextEncoder().encode(n),e="";return t.forEach(i=>e+=String.fromCharCode(i)),btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},ty=n=>{let t=atob(String(n).trim().replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))};function ph(n){let t={v:1,app:ne.appId,name:n.name||"",kind:n.kind||"boy",diff:n.diff??0,setup:Ii(n.setup),stars:n.stars||{},pearls:n.pearls||[],missions:n.missions||{},seenIntro:!!n.seenIntro,finale:!!n.finale,students:(n.students||[]).map(mh).filter(Boolean),activeStudentId:n.activeStudentId||null};return ne.exportPrefix+Qv(JSON.stringify(t))}function zm(n){let t=String(n||"").trim();if(!t.startsWith(ne.exportPrefix))throw new Error("رمز غير صالح");let e=JSON.parse(ty(t.slice(ne.exportPrefix.length)));if(!e||e.app!==ne.appId||e.v!==1)throw new Error("رمز غير صالح");let i={};for(let[s,r]of Object.entries(e.missions||{}))/^[a-z0-9_-]+$/i.test(s)&&(i[s]={...$s(),...r});return{name:dn(e.name,60),kind:e.kind==="girl"?"girl":"boy",diff:[0,1,2].includes(e.diff)?e.diff:0,setup:Ii(e.setup),stars:e.stars&&typeof e.stars=="object"?e.stars:{},pearls:Array.isArray(e.pearls)?e.pearls.filter(s=>Number.isInteger(s)):[],missions:i,seenIntro:!!e.seenIntro,finale:!!e.finale,students:(Array.isArray(e.students)?e.students:[]).map(mh).filter(Boolean),activeStudentId:e.activeStudentId||null}}function km(n="",t="boy",e="",i=!0){return{id:"s"+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4),name:dn(n,60),kind:t==="girl"?"girl":"boy",grade:dn(e,40),registered:i!==!1,diff:0,stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}}function mh(n){if(!n||typeof n!="object"||!dn(n.name,60))return null;let t={};for(let[e,i]of Object.entries(n.missions||{}))/^[a-z0-9_-]+$/i.test(e)&&(t[e]={...$s(),...i});return{id:/^[a-z0-9_-]+$/i.test(n.id||"")?n.id:km().id,name:dn(n.name,60),kind:n.kind==="girl"?"girl":"boy",grade:dn(n.grade,40),registered:n.registered!==!1,diff:[0,1,2].includes(n.diff)?n.diff:0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},pearls:Array.isArray(n.pearls)?n.pearls.filter(e=>Number.isInteger(e)):[],missions:t,seenIntro:!!n.seenIntro,finale:!!n.finale,pos:n.pos&&Number.isFinite(n.pos.x)&&Number.isFinite(n.pos.z)?n.pos:null}}function vo(n){return String(n??"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim().toLowerCase()}function fd(n){return String(n??"").replace(/\s+/g," ").trim().slice(0,60)}function Bm(n){let t=vo(n).split(" ").filter(Boolean);return t.length>=3&&t.every(e=>e.length>=2)}function Hm(n,t){let e=vo(t);if(!e)return null;let i=(n||[]).filter(s=>vo(s.name)===e);return i.find(s=>s.registered!==!1)||i[0]||null}function ey(n,t){n.stars={...t.stars||{},...n.stars||{}};for(let[e,i]of Object.entries(t.stars||{}))n.stars[e]=Math.max(n.stars[e]||0,i||0);n.pearls=[...new Set([...n.pearls||[],...t.pearls||[]])],n.missions=n.missions||{};for(let[e,i]of Object.entries(t.missions||{})){let s={...$s(),...n.missions[e]||{}},r={...$s(),...i};n.missions[e]={attempts:s.attempts+r.attempts,completions:s.completions+r.completions,stars:Math.max(s.stars,r.stars),mistakes:s.mistakes+r.mistakes,bestMistakes:[s.bestMistakes,r.bestMistakes].filter(a=>a!=null).sort((a,o)=>a-o)[0]??null,quizCorrect:s.quizCorrect+r.quizCorrect,quizTotal:s.quizTotal+r.quizTotal,bestQuizCorrect:Math.max(s.bestQuizCorrect,r.bestQuizCorrect),bestQuizTotal:Math.max(s.bestQuizTotal,r.bestQuizTotal),seconds:s.seconds+r.seconds,startedAt:[s.startedAt,r.startedAt].filter(Boolean).sort((a,o)=>a-o)[0]??null,completedAt:Math.max(s.completedAt||0,r.completedAt||0)||null,lastPlayedAt:Math.max(s.lastPlayedAt||0,r.lastPlayedAt||0)||null}}n.seenIntro=!!(n.seenIntro||t.seenIntro),n.finale=!!(n.finale||t.finale),!n.pos&&t.pos&&(n.pos=t.pos)}function Gm(n,t,{kind:e="boy",grade:i=""}={}){let s=fd(t),r=vo(s),a=(n||[]).filter(c=>vo(c.name)===r),o=a.find(c=>c.registered!==!1);if(o){for(let c of a.filter(h=>h!==o))ey(o,c),n.splice(n.indexOf(c),1);return{student:o,registered:!0,created:!1}}if(a[0])return{student:a[0],registered:!0,created:!1};let l=km(s,e,i,!0);return n.push(l),{student:l,registered:!1,created:!0}}function Vm(n,t){let e=(n||[]).map(i=>{let s=dh(t,i.missions||{}),r=t.reduce((o,l)=>o+(i.stars?.[l]||0),0),a=Math.max(0,...s.rows.map(o=>o.rec.lastPlayedAt||0));return{student:i,...s,stars:r,lastActivity:a||null,done:t.length>0&&s.completed===t.length}});return{rows:e,doneCount:e.filter(i=>i.done).length,notDone:e.filter(i=>!i.done),total:e.length}}var Q=(n,t=document)=>t.querySelector(n),gt=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),iy=`<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="36" fill="#d9b04a" stroke="#8a6a1e" stroke-width="4"/>
<circle cx="40" cy="40" r="28" fill="#fdf6e3" stroke="#8a6a1e" stroke-width="2"/>
<g stroke="#c9a13b" stroke-width="1.5"><path d="M40 14 V20 M40 60 V66 M14 40 H20 M60 40 H66"/></g>
<path d="M40 16 L46 40 L40 44 L34 40 Z" fill="#e9735b"/><path d="M40 64 L46 40 L40 36 L34 40 Z" fill="#0b6b3a"/>
<circle cx="40" cy="40" r="4" fill="#8a6a1e"/><circle cx="40" cy="4" r="5" fill="none" stroke="#8a6a1e" stroke-width="3"/>
<text x="40" y="12" font-size="0" fill="none">ش</text></svg>`,ny=`
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${ne.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
      <div class="prow"><span class="plabel">المنارات</span><span class="chips" id="chips-lights"><span class="chipc light" data-isl="sa" title="منارة المملكة">🗼</span><span class="lightsoon" title="${Ti.filter(n=>!n.open).map(n=>n.short).join("، ")} — قريبًا">+${pt(Ti.length-1)} قريبًا</span></span></div>
      <div id="starcount"></div>
    </div>
    <div id="objective" class="empty"><div class="ot"></div><div class="os"></div></div>
    <div id="hudbtns">
      <button data-act="pause" title="القائمة">☰</button>
      <button data-act="map" title="الخريطة (M)">🗺️</button>
      <button data-act="journal" title="كتاب المعرفة (J)">📖</button>
      <button data-act="missions" title="مهامي">🎯</button>
      <button data-act="sound" title="الصوت">🔊</button>
    </div>
  </div>
  <div id="stagebar" class="hide"><span id="stagename"></span><span id="counter" class="chip hide"></span><span id="timer" class="chip hide"></span><button id="quitstage">خروج من التحدّي ✕</button></div>
  <div id="nav" class="hide"><div class="arrow"></div><span></span></div>
  <div id="meter" class="hide"><div class="zone"></div><div class="needle"></div></div>
  <div id="prompt" class="hide"></div>
  <div id="minimap" title="الخريطة"><canvas width="168" height="168"></canvas></div>
  <div id="toasts"></div>
  <div id="modebar">
    <button id="mb-fly" title="تحوّل إلى صقر (F)"><b>🦅</b><span>صقر</span></button>
    <button id="mb-fast" title="سرعة (Shift)"><b>⚡</b><span>سرعة</span></button>
  </div>
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-act" aria-label="ابدأ">✋</button><button id="tb-run" aria-label="سرعة">⚡</button>
    <button id="tb-fly" aria-label="صقر">🦅</button>
    <button id="tb-jump" class="fo" aria-label="صعود">▲</button><button id="tb-down" class="fo" aria-label="نزول">▼</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${iy}</div>
  <div class="dbody"><div class="dname">${ne.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="pad" class="hide"></div>
<div id="fade"></div>`,gh=class{constructor(t){this.g=t,this.root=document.getElementById("ui");for(let[c,h]of Object.entries(ne.ui.vars))document.documentElement.style.setProperty(c,h);document.title=`${ne.title} — ${ne.subtitle}`,this.root.innerHTML=ny,this.hud=Q("#hud"),this.dialogEl=Q("#dialog"),this.wrap=Q("#panelwrap"),this.panel=Q("#panel"),this.modalCount=0,this.lockT=0,this.keyHandler=null,this._toastN=0,this.mm=Q("#minimap canvas").getContext("2d",{willReadFrequently:!0});let e=Q("#topbar"),i=()=>document.documentElement.style.setProperty("--tb",e.offsetHeight+"px");window.ResizeObserver?new ResizeObserver(i).observe(e):window.addEventListener("resize",i),Q("#hudbtns").addEventListener("click",c=>{let h=c.target.closest("button");h&&(this.g.audio.sfx.ui(),this.g.hudAction(h.dataset.act))}),Q("#minimap").addEventListener("click",()=>this.g.hudAction("map")),Q("#quitstage").addEventListener("click",()=>this.g.quitStage()),Q("#prompt").addEventListener("click",()=>this.g.input.press("interact"));let s=(c,h)=>Q(c).addEventListener("pointerdown",u=>{u.preventDefault(),h()}),r=(c,h)=>{let u=Q(c),d=null;u.addEventListener("pointerdown",p=>{d===null&&(p.preventDefault(),d=p.pointerId,u.setPointerCapture(d),this.g.input.held.add(h),this.g.input.press(h))});let f=p=>{d===p.pointerId&&(d=null,this.g.input.held.delete(h))};for(let p of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(p,f);window.addEventListener("blur",()=>{d=null})};r("#tb-jump","jump"),r("#tb-down","descend"),s("#tb-act",()=>this.g.input.press("interact"));let a=()=>{let c=this.g.input;c.sprintToggle=!c.sprintToggle;for(let h of["#tb-run","#mb-fast"])Q(h).classList.toggle("on",c.sprintToggle);this.g.audio.sfx.ui()};s("#tb-run",a),Q("#mb-fast").addEventListener("click",a);let o=()=>{this.g.mode==="free"&&!this.busy?this.g.input.press("fly"):this.g.mode==="stage"&&this.toast("الصقر متاح خارج المهام","bad",2.5)};s("#tb-fly",o),Q("#mb-fly").addEventListener("click",o),window.addEventListener("keydown",c=>{this.keyHandler&&!(c.target&&c.target.tagName==="INPUT")&&this.keyHandler(c)});let l=c=>se.filter(h=>me[h].kind===c).map((h,u)=>`<span class="chipc ${c}" data-id="${h}" title="${me[h].title}">${pt(u+1)}</span>`).join("");Q("#chips-g1").innerHTML=l(ne.progressGroups[0].kind)}get busy(){return this.modalCount>0||performance.now()<this.lockT}_open(){this.modalCount++}_close(){this.modalCount=Math.max(0,this.modalCount-1),this.lockT=performance.now()+260,this.keyHandler=null}name(t){return ys(String(t??"").replace(/\{name\}/g,this.g.save.name||"{صديقي|صديقتي}"),this.g.save.kind)}lv(t){return xo(t,this.g.save.diff??0)}showHud(t){this.hud.classList.toggle("hide",!t)}setForm(t){this.hud.classList.toggle("falcon",t);for(let e of["#tb-fly","#mb-fly"])Q(e).classList.toggle("on",t);Q("#mb-fly").title=t?"عودة إلى السفينة (F)":"تحوّل إلى صقر (F)",Q("#mb-fly span").textContent=t?"سفينة":"صقر",Q("#mb-fly b").textContent=t?"⛵":"🦅",Q("#tb-fly").textContent=t?"⛵":"🦅"}setTouch(){this.hud.classList.add("touch"),Q("#touch").classList.remove("hide")}joy(t,e,i,s,r){let a=Q("#joy");a.style.display=t?"block":"none",t&&(a.style.left=e+"px",a.style.top=i+"px",a.firstElementChild.style.transform=`translate(${s*40}px,${-r*40}px)`)}setObjective(t,e=""){let i=(t||"")+"|"+(e||"");if(i===this._obj)return;this._obj=i;let s=Q("#objective");s.classList.toggle("empty",!t),Q(".ot",s).textContent=this.name(t||""),Q(".os",s).textContent=this.name(e||"")}setPrompt(t,e=!1){let i=Q("#prompt");if(!t){this._prompt&&(i.classList.add("hide"),this._prompt=null);return}this._prompt!==t&&(this._prompt=t,i.classList.remove("hide"),i.classList.toggle("locked",e),i.innerHTML=gt(this.name(t))+(e?"":"<kbd>E</kbd>"))}setStage(t){Q("#stagebar").classList.toggle("hide",!t),Q("#stagename").textContent=t||"",t||(this.setCounter(null),this.setTimer(null),this.setMeter(null))}setCounter(t){let e=Q("#counter");e.classList.toggle("hide",!t),t&&e.textContent!==t&&(e.textContent=t)}setTimer(t){let e=Q("#timer");if(e.classList.toggle("hide",t==null),t!=null){let i=Math.max(0,Math.ceil(t)),s="⏳ "+pt(i);e.textContent!==s&&(e.textContent=s),e.classList.toggle("low",i<=5)}}setMeter(t,e=.4,i=.6){let s=Q("#meter");s.classList.toggle("hide",t==null),t!=null&&(Q(".zone",s).style.left=e*100+"%",Q(".zone",s).style.width=(i-e)*100+"%",Q(".needle",s).style.left=t*100+"%")}setNav(t,e){let i=Q("#nav");i.classList.toggle("hide",t===null),t!==null&&(Q(".arrow",i).style.transform=`rotate(${t}rad)`,Q("span",i).textContent=pt(Math.round(e))+" م")}toast(t,e="info",i=3.2){let s=Q("#toasts");for(;s.children.length>=3;)s.firstElementChild.remove();let r=document.createElement("div");r.className="toast "+e,r.textContent=this.name(t),s.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),420)},i*1e3)}clearToasts(){Q("#toasts").innerHTML=""}banner(t,e=""){let i=Q("#bannerwrap");i.innerHTML=`<div id="banner"><h2>${gt(this.name(t))}</h2><p>${gt(this.name(e))}</p></div>`,clearTimeout(this._bt),this._bt=setTimeout(()=>i.innerHTML="",3700)}fade(t,e=.5){let i=Q("#fade");return i.style.transitionDuration=e+"s",i.classList.toggle("on",t),new Promise(s=>setTimeout(s,e*1e3+30))}updateProgress(){let t=this.g.save,e=this.g.nextStageId(),i=0;for(let r of se){let a=this.root.querySelector(`.chipc[data-id="${r}"]`);a.classList.toggle("on",!!t.stars[r]),a.classList.toggle("next",r===e),i+=t.stars[r]||0}let s=this.root.querySelector('.chipc.light[data-isl="sa"]');s&&s.classList.toggle("on",this.g.world?this.g.world.lighthouses.sa.lit:!1),Q("#starcount").innerHTML=`⭐ ${pt(i)} / ${pt(se.length*3)} &nbsp; ✉️ ${pt(t.pearls.length)} / ${pt(An.length)}`,Q('#hudbtns [data-act="sound"]').textContent=t.sound?"🔊":"🔇"}drawMinimap(){let t=this.mm,e=168,i=this.g,s=i.world.mapCanvas,r=s.width,a=i.player,o=.22,[l,c]=Pi(a.pos.x,a.pos.z),h=l-o/2,u=c-o/2,d=(m,g)=>[(m-h)/o,(g-u)/o];t.fillStyle="#4f86a0",t.fillRect(0,0,e,e),t.drawImage(s,h*r,u*r,o*r,o*r,0,0,e,e);let f=i.nextStageId();for(let m of se){let g=_i[m],[_,b]=d(...Pi(g.x,g.z));t.beginPath(),t.arc(_*e,b*e,m===f?5:3.5,0,7),t.fillStyle=i.save.stars[m]?"#3ecf7a":m===f?"#ffd45a":"#9aa3b5",t.fill(),t.lineWidth=1.5,t.strokeStyle="#0b1b3a",t.stroke()}for(let m of Ti){let[g,_]=d(...Pi(m.light.x,m.light.z));t.beginPath(),t.arc(g*e,_*e,3,0,7),t.fillStyle=i.world.lighthouses[m.id].lit?"#ffd45a":"#5a4a32",t.fill()}if(i.navTarget){let[m,g]=d(...Pi(i.navTarget.x,i.navTarget.z));t.beginPath(),t.arc(m*e,g*e,7+Math.sin(performance.now()/200)*2,0,7),t.strokeStyle="#fff",t.lineWidth=2,t.stroke()}let[p,x]=[.5,.5];t.save(),t.translate(p*e,x*e),t.rotate(Math.PI-a.yaw),t.beginPath(),t.moveTo(0,-8),t.lineTo(6,6),t.lineTo(0,2.5),t.lineTo(-6,6),t.closePath(),t.fillStyle="#ff5a4a",t.fill(),t.strokeStyle="#fff",t.lineWidth=1.5,t.stroke(),t.restore()}showPanel(t,e=""){return this.wrap.classList.contains("hide")&&this._open(),this.panel.className="glass "+e,this.wrap.className=e.includes("menu")?"menuwrap":"",this.panel.innerHTML=t,this.panel.scrollTop=0,this.panel}hidePanel(){this.wrap.classList.contains("hide")||(this.wrap.classList.add("hide"),this.panel.innerHTML="",this._close())}closeAll(){this.hidePad(),clearInterval(this._tw),this.wrap.classList.add("hide"),this.panel.innerHTML="",this.dialogEl.classList.add("hide"),this.modalCount=0,this.keyHandler=null,this.lockT=performance.now()+260}dialog(t){return new Promise(e=>{let i=this.dialogEl,s=Q(".dtext",i),r=Q(".dref",i),a=Q(".dnext",i),o=-1,l="",c=0,h=!1;this._open(),i.classList.remove("hide");let u=()=>{clearInterval(this._tw),h=!1,s.textContent=l},d=()=>{let p=t[o];a.textContent=o===t.length-1?"هيا ◀":"التالي ◀",typeof p=="string"?(s.className="dtext",r.textContent="",l=this.name(p),c=0,h=!0,s.textContent="",clearInterval(this._tw),this._tw=setInterval(()=>{c+=2,s.textContent=l.slice(0,c),c>=l.length&&u()},22)):(clearInterval(this._tw),h=!1,s.className="dtext holy",s.textContent=p.ayah?`﴿ ${p.ayah} ﴾`:`« ${p.hadith} »`,r.textContent=p.ref||"",this.g.audio.sfx.pop())},f=()=>{if(h){u();return}if(this.g.audio.sfx.ui(),o++,o>=t.length){clearInterval(this._tw),i.classList.add("hide"),i.onclick=null,this._close(),e();return}d()};i.onclick=f,this.keyHandler=p=>{["Enter","NumpadEnter","Space","KeyE"].includes(p.code)&&(p.preventDefault(),f())},f()})}quiz(t,{title:e="اختبار قصير"}={}){return new Promise(i=>{let s=0,r=0,a=()=>{let o=t[s],l=De(o.a.map((x,m)=>({t:x,ok:m===0}))),c=this.showPanel(`
          <div class="phead"><span class="ptitle">${gt(e)}</span>${t.length>1?`<span class="pstep">السؤال ${pt(s+1)} من ${pt(t.length)}</span>`:""}</div>
          <div class="qtext">${gt(this.name(o.q))}</div>
          <div class="opts">${l.map((x,m)=>`<button class="opt" data-k="${m}"><span class="k">${pt(m+1)}</span><span>${gt(this.name(x.t))}</span></button>`).join("")}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${s===t.length-1?"تمّ ✔":"التالي ◀"}</button></div>`),h=!1,u=!1,d=[...c.querySelectorAll(".opt")],f=x=>{let m=d[x];if(!(!m||m.disabled||u))if(l[x].ok){u=!0,m.classList.add("ok"),d.forEach(_=>_.disabled=!0);let g=Q(".explain",c);g.classList.remove("hide"),g.textContent="✔ "+this.name(o.e||"إجابة صحيحة!"),Q(".next",c).classList.remove("hide"),this.g.audio.sfx.correct()}else m.classList.add("bad"),m.disabled=!0,h||(h=!0,r++),this.g.audio.sfx.wrong()},p=()=>{u&&(this.g.audio.sfx.ui(),s++,s<t.length?a():(this.hidePanel(),i(r)))};d.forEach((x,m)=>x.onclick=()=>f(m)),Q(".next",c).onclick=p,this.keyHandler=x=>{let m=/^(Digit|Numpad)([1-4])$/.exec(x.code);m?f(+m[2]-1):["Enter","NumpadEnter","Space"].includes(x.code)&&(x.preventDefault(),p())}};a()})}order(t,e,i="اضغط على الخطوات بالترتيب الصحيح"){return new Promise(s=>{let r=De(e.map((h,u)=>({t:h,k:u}))),a=this.showPanel(`<div class="phead"><span class="ptitle">${gt(t)}</span><span class="pstep"></span></div>
        <p class="hint">${gt(i)}</p><div class="seq"></div>
        <div class="pool">${r.map(h=>`<button class="it" data-k="${h.k}">${gt(h.t)}</button>`).join("")}</div>`),o=0,l=0,c=()=>Q(".pstep",a).textContent=`${pt(o)} / ${pt(e.length)}`;c(),Q(".pool",a).onclick=h=>{let u=h.target.closest(".it");if(u)if(+u.dataset.k===o){let d=document.createElement("div");d.className="it",d.innerHTML=`<b>${pt(o+1)}</b><span>${gt(e[o])}</span>`,Q(".seq",a).appendChild(d),u.remove(),o++,c(),this.g.audio.sfx.pop(),o===e.length&&(this.g.audio.sfx.correct(),setTimeout(()=>{this.hidePanel(),s(l)},1100))}else l++,this.g.audio.sfx.wrong(),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake")}})}match(t,e,i="اختر الاسم ثم اضغط على معناه",{htmlLeft:s=!1}={}){return new Promise(r=>{let a=De(e.map((d,f)=>({t:d[0],k:f}))),o=De(e.map((d,f)=>({t:d[1],k:f}))),l=this.showPanel(`<div class="phead"><span class="ptitle">${gt(this.name(t))}</span></div><p class="hint">${gt(this.name(i))}</p>
        <div class="match${s?" pics":""}"><div class="mcol a">${a.map(d=>`<button class="it" data-k="${d.k}">${s?d.t:gt(d.t)}</button>`).join("")}</div>
        <div class="mcol b">${o.map(d=>`<button class="it" data-k="${d.k}">${gt(d.t)}</button>`).join("")}</div></div>`),c=null,h=0,u=0;Q(".match",l).onclick=d=>{let f=d.target.closest(".it");if(!(!f||f.disabled)){if(f.parentElement.classList.contains("a"))l.querySelectorAll(".mcol.a .sel").forEach(p=>p.classList.remove("sel")),c=f,f.classList.add("sel"),this.g.audio.sfx.ui();else if(c)if(c.dataset.k===f.dataset.k){for(let p of[c,f])p.classList.remove("sel"),p.classList.add("done"),p.disabled=!0;c=null,h++,this.g.audio.sfx.correct(),h===e.length&&setTimeout(()=>{this.hidePanel(),r(u)},1e3)}else u++,this.g.audio.sfx.wrong(),f.classList.remove("shake"),f.offsetWidth,f.classList.add("shake")}}})}result({id:t,stars:e,isNewBest:i}){return new Promise(s=>{let r=me[t],a=this.g.save.kind,o=e===3?`ممتاز يا ${Xr(a)}! 🌟`:e===2?`${Um(a)}! عملٌ جميل`:this.name("جيد! {أعد|أعيدي} المهمة {لتجمع|لتجمعي} نجومًا أكثر"),l=this.showPanel(`<div class="result">
        <div class="rtitle">${this.name("{أتممتَ|أتممتِ}")} مهمة: ${gt(r.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${o}</div>
        <div class="learned"><h4>${a==="girl"?"تعلّمتِ":"تعلّمتَ"} اليوم:</h4><ul>${cd[t].map(h=>`<li>${gt(this.name(h))}</li>`).join("")}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">شهادتي 🎓</button><button class="ghost" data-r="replay">إعادة المهمة ↻</button></div></div>`);l.querySelectorAll(".stars span").forEach((h,u)=>{u<e&&setTimeout(()=>{h.classList.add("on"),this.g.audio.sfx.pop()},350+u*380)});let c=h=>{this.hidePanel(),s(h)};l.querySelector(".btnrow").onclick=h=>{let u=h.target.closest("button");u&&c(u.dataset.r)},this.keyHandler=h=>{["Enter","NumpadEnter"].includes(h.code)&&c("next")}})}mainMenu(t=""){return this._teacherUnlocked=!1,new Promise(e=>{let i=this.g.save,s=Object.keys(i.stars).length>0||i.seenIntro,r=this.showPanel(`
        <div class="mtitle"><div class="bism">${ne.menuTop}</div><h1>${ne.title}</h1><h3>${ne.menuSubtitle}</h3>
        <div class="setupline">${gt([i.setup.curriculum,i.setup.grade,i.setup.teacher?yo(i.setup):""].filter(Boolean).join(" • "))}</div></div>
        <div class="field"><label>اكتب اسمك الثلاثي</label><input type="text" id="pname" maxlength="60" autocomplete="off" placeholder="مثال: محمد أحمد علي" value="${gt(t||"")}">
        <small class="namehint">اكتبه كاملًا حتى يُحفظ تقدمك باسمك وتعود إليه كل مرة.</small>
        <small class="nameerr hide" id="pnameerr">من فضلك اكتب اسمك الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.</small></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ربّان (ولد)</button><button data-v="girl">ربّانة (بنت)</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${s?"متابعة الإبحار ⛵":"ابدأ الإبحار ⛵"}</button>
        <div class="mrow"><button class="ghost" id="mmissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
        <div class="mrow"><button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${s?'<button class="ghost danger" id="mreset">بداية جديدة</button>':""}</div>`,"menu"),a=i.kind||"boy",o=i.diff??0,l=(p,x,m)=>{let g=Q(p,r),_=()=>g.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===String(x())));return g.onclick=b=>{let y=b.target.closest("button");y&&(m(y.dataset.v),_(),this.g.audio.init(),this.g.audio.sfx.ui())},_(),_},c=l("#pkind",()=>a,p=>{a=p,this.g.previewKind(p)});l("#pdiff",()=>o,p=>o=+p);let h=Q("#pname",r);h.oninput=()=>{Q("#pnameerr",r).classList.add("hide");let p=Hm(i.students||[],h.value);p&&p.registered!==!1&&a!==p.kind&&(a=p.kind,c(),this.g.previewKind(a))};let u=p=>{let x=fd(h.value);if(!Bm(x)){Q("#pnameerr",r).classList.remove("hide"),this.toast("اكتب اسمك الثلاثي كاملًا أولًا 🧭","bad"),h.focus();return}this.hidePanel(),e({name:x,kind:a,diff:o,fresh:p})};Q("#mstart",r).onclick=()=>u(!1);let d=async p=>{let x=Q("#pname",r).value;i.kind=a,i.diff=o,await p(),e(await this.mainMenu(x))};Q("#mmissions",r).onclick=()=>d(()=>this.missions(!1)),Q("#mhow",r).onclick=async()=>{let p=Q("#pname",r).value;await this.howTo(),e(await this.mainMenu(p))},Q("#mset",r).onclick=async()=>{let p=Q("#pname",r).value;i.kind=a,i.diff=o,await this.settings(),e(await this.mainMenu(p))};let f=Q("#mreset",r);f&&(f.onclick=()=>{f.dataset.sure?u(!0):(f.dataset.sure=1,f.textContent="اضغط مرة أخرى للتأكيد: سيُمسح التقدّم")})})}simple(t,e,i=""){return new Promise(s=>{let r=this.showPanel(`<div class="phead"><span class="ptitle">${t}</span><button class="pclose">✕</button></div>${e}`,i),a=o=>{this.hidePanel(),s(o)};Q(".pclose",r).onclick=()=>a(null),this.keyHandler=o=>{o.code==="Escape"&&a(null)},this._fin=a})}howTo(){return this.simple("كيف ألعب؟",`<ul class="howto">
      <li>وجّه السفينة بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم نحو الجهة التي تريدها على الشاشة، وأسرِع بـ <kbd>Shift</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف واللوحي: حرّك العصا يسار الشاشة لتوجيه السفينة، واسحب يمينها لتدير الكاميرا، وزر ⚡ للإسراع.</li>
      <li>🦅 تحوّل إلى صقر بزر الصقر أو <kbd>F</kbd>: حلّق فوق الدول وتجوّل في العواصم والمدن. اصعد بـ <kbd>Space</kbd> أو ▲، وانزل بـ <kbd>C</kbd> أو ▼، وزر ⚡ (أو <kbd>Shift</kbd>) يجعله سريعًا جدًّا. اقترب من أي مدينة لتزورها، وعُد إلى سفينتك بالزر نفسه.</li>
      <li>اقترب من الشعاع الذهبي على الماء، ثم اضغط <kbd>E</kbd> أو زر ✋ أو الشريط الذهبي لتبدأ المهمة.</li>
      <li>${ne.companionHelp}</li>
      <li>كل جزيرة دولة بشكلها الحقيقي. للمملكة ثلاث مهام ثم اختبار عند منارتها قرب جدة، وتضيء المنارة حين تُتمّها.</li>
      <li>اقترب من ساحل أي دولة واضغط <kbd>E</kbd> أو ✋ لتزور أقرب مدينة أو العاصمة وتتعرف عليها.</li>
      <li>اجمع ⭐ النجوم و✉️ رسائل الزجاجات العائمة.</li>
      <li>الخريطة <kbd>M</kbd> • دفتر الرحلة <kbd>J</kbd> • القائمة <kbd>Esc</kbd></li></ul>`)}settings(){let t=this.g.save,e=this.simple("الإعدادات",`
      <div class="field"><label>جودة الرسوم</label><div class="seg" data-key="quality"><button data-v="0">منخفضة</button><button data-v="1">متوسطة</button><button data-v="2">عالية</button></div></div>
      <div class="field"><label>الصوت</label><div class="seg" data-key="sound"><button data-v="1">مفعَّل 🔊</button><button data-v="0">صامت 🔇</button></div></div>
      <div class="field"><label>مستوى الصعوبة</label><div class="seg" data-key="diff"><button data-v="0">مبتدئ</button><button data-v="1">متوسط</button><button data-v="2">متقدّم</button></div></div>
      <div class="btnrow"><button class="ghost" id="smissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
      <div class="btnrow"><button class="primary" id="sok">حفظ ✔</button></div>`),i=this.panel,s={quality:()=>t.quality,sound:()=>t.sound?1:0,diff:()=>t.diff};i.querySelectorAll(".seg").forEach(a=>{let o=a.dataset.key,l=()=>a.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c.dataset.v===String(s[o]())));a.onclick=c=>{let h=c.target.closest("button");h&&(o==="sound"?t.sound=h.dataset.v==="1":t[o]=+h.dataset.v,this.g.applySettings(),l(),this.g.audio.sfx.ui())},l()}),Q("#sok",i).onclick=()=>this._fin(null);let r=a=>async()=>{await a(),await this.settings(),this._fin(null)};return Q("#smissions",i).onclick=r(()=>this.missions(!1)),e}pause(){this._teacherUnlocked=!1;let t=this.simple("استراحة",`<div class="menulist">
      <button class="primary" data-a="resume">متابعة اللعب ◀</button>
      <button class="ghost" data-a="map">🗺️ الخريطة والمهام</button>
      <button class="ghost" data-a="journal">📖 دفتر الرحلة</button>
      <button class="ghost" data-a="missions">🎯 مهامي وتقدّمي</button>
      <button class="ghost" data-a="settings">⚙️ الإعدادات</button>
      <button class="ghost" data-a="how">❔ كيف ألعب؟</button>
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`,"menu");return this.panel.querySelector(".menulist").onclick=e=>{let i=e.target.closest("button");i&&this._fin(i.dataset.a)},t}map(){let t=this.g,e=t.save,i=t.nextStageId(),s=(f,p)=>{let x=me[f],m=e.stars[f]||0,g=t.isUnlocked(f);return`<div class="strow ${g?"":"locked"}"><span class="n">${pt(p+1)}</span><span>${x.icon}</span>
        <span class="tt">${gt(x.title)}<small>${gt(x.place)}</small></span>
        <span class="ss">${g?"★".repeat(m)+"☆".repeat(3-m):"🔒"}</span>
        ${g?`<button data-go="${f}">${f===i?"اذهب":"انتقال"}</button>`:""}</div>`},r=ne.progressGroups.map(f=>{let p=se.filter(x=>me[x].kind===f.kind);return p.length?`<h4>${f.heading}</h4>${p.map(s).join("")}`:""}).join(""),a=this.simple(`خريطة مهام ${ne.title}`,`<div class="mapgrid">
      <div class="mapimg"><canvas width="700" height="700"></canvas></div>
      <div class="stlist">${r}
        <div class="strow"><span>⚓</span><span class="tt">${ne.plazaName}<small>نقطة الانطلاق وطاولة الخريطة</small></span><button data-go="plaza">انتقال</button></div>
        <h4>الدول والعواصم</h4>
        ${Ti.map(f=>`<div class="strow${f.open?"":" locked"}"><span>${f.icon}</span><span class="tt">${f.name}<small>العاصمة: ${f.capital.name}${(t.save.visits||[]).includes(f.capital.name)?" ✔ زرتها":""}</small></span><span class="ss">${f.open?"":"قريبًا"}</span></div>`).join("")}</div></div>`,"wide"),o=this.panel.querySelector("canvas"),l=o.getContext("2d",{willReadFrequently:!0}),c=700;l.drawImage(t.world.bigMap(),0,0,c,c);for(let f of Ti){let[p,x]=Pi(f.light.x,f.light.z);l.beginPath(),l.arc(p*c,x*c,8,0,7),l.fillStyle=t.world.lighthouses[f.id].lit?"#ffd45a":"#5a4a32",l.fill(),l.strokeStyle="#fdf6e3",l.lineWidth=2,l.stroke()}l.font="900 22px Cairo, sans-serif",l.textAlign="center",l.direction="rtl";let h={};se.forEach(f=>{let p=_i[f],[x,m]=Pi(p.x,p.z),g=me[f];l.beginPath(),l.arc(x*c,m*c,10,0,7),l.fillStyle=e.stars[f]?"#3ecf7a":f===i?"#ffd45a":"#9aa3b5",l.fill(),l.lineWidth=2,l.strokeStyle="#0b1b3a",l.stroke(),h[g.title]||(h[g.title]=1,l.lineWidth=4,l.strokeStyle="rgba(253,246,227,.95)",l.strokeText(g.icon,x*c,m*c-16),l.fillStyle="#3b2a14",l.fillText(g.icon,x*c,m*c-16))});let[u,d]=Pi(t.player.pos.x,t.player.pos.z);return l.beginPath(),l.arc(u*c,d*c,11,0,7),l.fillStyle="#e9735b",l.fill(),l.strokeStyle="#fff",l.lineWidth=2.5,l.stroke(),this.panel.querySelector(".stlist").onclick=f=>{let p=f.target.closest("button[data-go]");p&&this._fin(p.dataset.go)},a}journal(){let t=this.g.save,e=r=>t.stars[r]?`<div class="jcard"><b>${me[r].icon} ${gt(me[r].full)}</b><ul>${cd[r].map(a=>`<li>${gt(this.name(a))}</li>`).join("")}</ul></div>`:`<div class="jcard locked"><b>🔒 ${gt(me[r].full)}</b></div>`,i=ne.progressGroups.map(r=>{let a=se.filter(o=>me[o].kind===r.kind);return a.length?`<div class="jsec"><h4>${r.label}</h4>${a.map(e).join("")}</div>`:""}).join(""),s=t.pearls.length?t.pearls.map(r=>`<div class="pearl">✉️ ${gt(An[r])}</div>`).join(""):`<div class="jcard locked">${this.name("{ابحث|ابحثي} عن الزجاجات العائمة في البحر بين الدول!")}</div>`;return this.simple("📖 دفتر الرحلة",`
      ${i}
      <div class="jsec"><h4>رسائل الزجاجات (${pt(t.pearls.length)} / ${pt(An.length)})</h4>${s}</div>`,"wide")}async copyText(t,e){try{return await navigator.clipboard.writeText(t),this.toast(e,"good"),!0}catch{let i=document.createElement("textarea");i.value=t,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();let s=!1;try{s=document.execCommand("copy")}catch{}return i.remove(),this.toast(s?e:"انسخ النص يدويًا من الحقل",s?"good":"bad"),s}}printAs(t){document.body.classList.add(t);let e=()=>document.body.classList.remove(t);window.addEventListener("afterprint",e,{once:!0}),setTimeout(e,4e3),window.print()}setupLine(){let t=this.g.save.setup;return[t.curriculum,t.grade,t.school,t.teacher?yo(t):""].filter(Boolean).join(" • ")}teacherGate(){return this._teacherUnlocked?Promise.resolve(!0):new Promise(t=>{let e=this.showPanel(`
        <div class="mtitle"><h1>👩‍🏫 صفحة المعلم</h1><h3>هذه الصفحة للمعلم فقط</h3></div>
        <div class="field"><label>رقم المعلم السري</label>
        <input type="password" id="tpin" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••">
        <small class="nameerr hide" id="tpinerr">الرقم غير صحيح، حاول مرة أخرى.</small></div>
        <div class="btnrow"><button class="primary" id="tpinok">فتح صفحة المعلم 🔓</button>
        <button class="ghost" id="tpincancel">إلغاء</button></div>`,"menu"),i=r=>{this.hidePanel(),t(r)},s=()=>{Nm(Q("#tpin",e).value)?(this._teacherUnlocked=!0,i(!0)):(Q("#tpinerr",e).classList.remove("hide"),Q("#tpin",e).value="",Q("#tpin",e).focus())};Q("#tpinok",e).onclick=s,Q("#tpincancel",e).onclick=()=>i(!1),this.keyHandler=r=>{["Enter","NumpadEnter"].includes(r.code)?s():r.code==="Escape"&&i(!1)},setTimeout(()=>Q("#tpin",e)?.focus(),50)})}async teacherSetup(){if(!await this.teacherGate())return null;let t=this.g,e=t.save,i=Ii(e.setup),s=ud(location.href,i),r=(e.students||[]).length,a=this.simple("👩‍🏫 صفحة المعلم",`
      <p class="hint">إعداد النظام: اسم المعلم واسم المدرسة واسم المدير والمنهج والصف. لا حاجة لإدخال أسماء الطلاب؛ يكتب كل طالب اسمه الثلاثي بنفسه عند بدء اللعب فيُنشأ ملف تقدمه تلقائيًا. البيانات محفوظة على هذا الجهاز فقط بلا حساب ولا خادم؛ انقلها برمز التصدير أسفل الصفحة عند الحاجة.</p>
      <div class="formgrid">
        <div class="field"><label>اسم المعلم</label><input type="text" id="tteacher" maxlength="60" placeholder="مثال: محمد أحمد" value="${gt(i.teacher)}"></div>
        <div class="field"><label>لقب المعلم</label><div class="seg" id="ttitle"><button data-v="الأستاذ">الأستاذ</button><button data-v="الأستاذة">الأستاذة</button></div></div>
        <div class="field"><label>اسم المدرسة</label><input type="text" id="tschool" maxlength="80" value="${gt(i.school)}"></div>
        <div class="field"><label>اسم المدير</label><input type="text" id="tprincipal" maxlength="60" placeholder="مثال: خالد سعيد" value="${gt(i.principal)}"></div>
        <div class="field"><label>اسم المنهج / المادة</label><input type="text" id="tcur" maxlength="80" value="${gt(i.curriculum)}"></div>
        <div class="field"><label>الصف / الفصل</label><input type="text" id="tgrade" maxlength="80" placeholder="مثال: الصف الثالث الابتدائي — فصل أ" value="${gt(i.grade)}"></div>
        <div class="field"><label>جنس الطالب الافتراضي</label><div class="seg" id="tkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
      </div>
      <div class="btnrow"><button class="primary" id="tsave">حفظ الإعدادات ✔</button></div>
      <div class="field"><label>رابط التخصيص للطلاب (يفتحه الطالب فيكتب اسمه الثلاثي فقط)</label>
        <input type="text" id="tlink" readonly value="${gt(s)}"></div>
      <div class="btnrow"><button class="ghost" id="tcopylink">🔗 نسخ رابط التخصيص</button>
        <button class="ghost" id="tclass">📋 تقرير الفصل: من أتم ومن لم يتم (${pt(r)} طالبًا دخلوا)</button>
        <button class="ghost" id="treport">📋 تقرير الطالب الحالي</button></div>
      <h4 class="sech">💾 نقل البيانات بين الأجهزة</h4>
      <div class="field"><label>رمز تصدير تقدم الطلاب والإعدادات</label>
        <textarea id="texport" class="txtarea" rows="3" readonly>${gt(ph(e))}</textarea></div>
      <div class="btnrow"><button class="ghost" id="tcopyexp">نسخ رمز التصدير</button></div>
      <div class="field"><label>استيراد رمز من جهاز آخر (يستبدل التقدم الحالي)</label>
        <textarea id="timport" class="txtarea" rows="3" placeholder="الصق الرمز هنا"></textarea></div>
      <div class="btnrow"><button class="ghost danger" id="timportbtn">استيراد واستبدال</button></div>`,"wide"),o=this.panel,l=i.teacherTitle,c=i.studentKind,h=(f,p,x)=>{let m=Q(f,o),g=()=>m.querySelectorAll("button").forEach(_=>_.classList.toggle("on",_.dataset.v===String(p())));m.onclick=_=>{let b=_.target.closest("button");b&&(x(b.dataset.v),g())},g()};h("#ttitle",()=>l,f=>l=f),h("#tkind",()=>c,f=>c=f);let u=()=>Ii({curriculum:Q("#tcur",o).value,grade:Q("#tgrade",o).value,school:Q("#tschool",o).value,principal:Q("#tprincipal",o).value,teacher:Q("#tteacher",o).value,teacherTitle:l,studentKind:c}),d=()=>{Q("#tlink",o).value=ud(location.href,u())};return o.querySelectorAll("#tcur,#tgrade,#tschool,#tprincipal,#tteacher").forEach(f=>f.oninput=d),Q("#tsave",o).onclick=()=>{e.setup=u(),e.kind=e.setup.studentKind,t.persist(),t.previewKind(e.kind),d(),Q("#texport",o).value=ph(e),this.toast("حُفظت إعدادات النظام والمعلم والمنهج ✔","good")},Q("#tcopylink",o).onclick=()=>{e.setup=u(),t.persist(),d(),this.copyText(Q("#tlink",o).value,"نُسخ رابط التخصيص 🔗")},Q("#tclass",o).onclick=async()=>{await this.classReport(),await this.teacherSetup(),this._fin(null)},Q("#treport",o).onclick=async()=>{await this.teacherReport(),await this.teacherSetup(),this._fin(null)},Q("#tcopyexp",o).onclick=()=>{Q("#texport",o).value=ph(e),this.copyText(Q("#texport",o).value,"نُسخ رمز التصدير 💾")},Q("#timportbtn",o).onclick=async()=>{try{let f=zm(Q("#timport",o).value);Object.assign(e,f),e.students.length&&!e.students.some(p=>p.id===e.activeStudentId)&&(e.activeStudentId=e.students[0].id),e.activeStudentId&&t.switchStudent(e.activeStudentId),t.persist(),t.previewKind(e.kind),t.refreshWorld?.(),this.toast("استُورد تقدم الطلاب والإعدادات ✔","good"),await this.teacherSetup(),this._fin(null)}catch{this.toast("الرمز غير صالح، تحقق من نسخه كاملًا","bad")}},a}missions(t=!1){let e=this.g,i=e.save,s=dh(se,i.missions||{}),r=s.rows.map((l,c)=>{let h=me[l.id],u=l.rec,d=u.bestQuizTotal?`${pt(u.bestQuizCorrect)}/${pt(u.bestQuizTotal)}`:"—";return`<div class="missionrow"><span class="n">${pt(c+1)}</span><span>${h.icon}</span>
        <span class="tt"><b>${gt(h.title)}</b><small>${gt(h.place)} • الحالة: ${dd[l.status]} • المحاولات: ${pt(u.attempts)} • الأخطاء: ${pt(u.mistakes)} • أفضل اختبار: ${d} • المدة: ${gt(fh(u.seconds))}</small></span>
        <span class="ss">${"★".repeat(u.stars||0)}${"☆".repeat(3-(u.stars||0))}</span>
        <span class="lvl">${l.level}${l.status==="completed"?` (${pt(l.score)}٪)`:""}</span>
        ${t?`<button data-go="${l.id}">اذهب</button>`:""}</div>`}).join(""),a=this.simple("🎯 مهامي وتقدّمي",`
      <p class="hint">${gt(i.name||Xr(i.kind))} • ${this.name("{أتممتَ|أتممتِ}")} ${pt(s.completed)} من ${pt(se.length)} مهمة • النسبة العامة ${pt(s.pct)}٪ (${s.grade}) • رسائل الزجاجات ${pt(i.pearls.length)}/${pt(An.length)}</p>
      <div class="stlist">${r}
      <div class="missionrow soon"><span>🗼</span><span class="tt"><b>دول قادمة</b><small>${gt(ne.islandsSoon)}</small></span><span class="lvl">قريبًا</span></div></div>
      <div class="btnrow"><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>`,"wide"),o=this.panel;return o.querySelector(".stlist").onclick=l=>{let c=l.target.closest("button[data-go]");c&&this._fin(c.dataset.go)},a}async teacherReport(t=null){if(!await this.teacherGate())return null;let e=this.g.save,i=Ii(e.setup),s=t||(e.students||[]).find(h=>h.id===e.activeStudentId)||{name:e.name,kind:e.kind,grade:i.grade,stars:e.stars,pearls:e.pearls,missions:e.missions},r=dh(se,s.missions||{}),a=se.reduce((h,u)=>h+(s.stars?.[u]||0),0),o=r.rows.map((h,u)=>{let d=me[h.id],f=h.rec;return`<tr><td>${pt(u+1)}</td><td>${gt(d.title)}<small>${gt(d.place)}</small></td>
        <td>${dd[h.status]}</td><td class="starscell">${"★".repeat(f.stars||0)}${"☆".repeat(3-(f.stars||0))}</td>
        <td>${pt(f.attempts)}</td><td>${pt(f.mistakes)}</td>
        <td>${f.bestQuizTotal?`${pt(f.bestQuizCorrect)}/${pt(f.bestQuizTotal)}`:"—"}</td>
        <td>${gt(fh(f.seconds))}</td><td>${h.level}${h.status==="completed"?`<small>${pt(h.score)}٪</small>`:""}</td></tr>`}).join(""),l=h=>h.length?h.map(u=>gt(me[u.id].title)).join("، "):"—",c=this.simple("📋 تقرير المعلم",`
      <div class="a4 reportpage print-area">
        <header class="rephead"><div><h2>تقرير مستوى الطالب</h2><p>${gt(ne.title)} — ${gt(ne.subtitle)}</p></div>
        <div class="repscore"><b>${pt(r.pct)}٪</b><span>${r.grade}</span></div></header>
        <table class="repinfo">
          <tr><th>الطالب</th><td>${gt(s.name||"—")} (${s.kind==="girl"?"بنت":"ولد"})</td><th>المعلم</th><td>${gt(yo(i))}</td></tr>
          <tr><th>المدرسة</th><td>${gt(i.school||"—")}</td><th>مدير المدرسة</th><td>${gt(i.principal||"—")}</td></tr>
          <tr><th>الصف / الفصل</th><td>${gt(s.grade||i.grade||"—")}</td><th>المنهج</th><td>${gt(i.curriculum)}</td></tr>
          <tr><th>التاريخ</th><td>${gt(qr(Date.now()))}</td><th></th><td></td></tr>
        </table>
        <table class="reptable"><thead><tr><th>#</th><th>المهمة</th><th>الحالة</th><th>النجوم</th><th>المحاولات</th><th>الأخطاء</th><th>أفضل اختبار</th><th>المدة</th><th>المستوى</th></tr></thead>
        <tbody>${o}</tbody></table>
        <div class="repsum">
          <p><b>المهام المكتملة:</b> ${pt(r.completed)} من ${pt(se.length)} &nbsp;•&nbsp; <b>النجوم:</b> ${pt(a)} من ${pt(se.length*3)} &nbsp;•&nbsp; <b>رسائل الزجاجات:</b> ${pt((s.pearls||[]).length)} من ${pt(An.length)} &nbsp;•&nbsp; <b>زمن اللعب:</b> ${gt(fh(r.seconds))}</p>
          <p><b>نقاط القوة:</b> ${l(r.strengths)}</p>
          <p><b>يحتاج إلى دعم / لم يُتم بعد:</b> ${l(r.support)}</p>
          <p class="repnote">معيار المستوى لكل مهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم؛ متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم أقل من ٦٠٪. البيانات محفوظة على جهاز الطالب فقط.</p>
        </div>
        <footer class="repsign"><span>توقيع ${gt(i.teacherTitle)}: ${gt(i.teacher||"........................")}</span><span>${gt(uh(i))}: ........................</span><span>التاريخ: ${gt(qr(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="rprint">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return Q("#rprint",this.panel).onclick=()=>this.printAs("print-report"),c}async classReport(){if(!await this.teacherGate())return null;let t=this.g.save,e=Ii(t.setup),i=Vm(t.students||[],se),s=se.map(l=>`<th>${gt(me[l].title)}</th>`).join(""),r=i.rows.map((l,c)=>{let h=l.rows.map(u=>`<td>${u.status==="completed"?"✅ أتم":u.status==="in-progress"?"⏳ بدأ ولم يتم":"⬜ لم يتم"}</td>`).join("");return`<tr class="${l.done?"done":"notdone"}"><td>${pt(c+1)}</td><td><b>${gt(l.student.name)}</b><small>${l.student.kind==="girl"?"بنت":"ولد"}${l.student.grade?" • "+gt(l.student.grade):""}</small></td>
        ${h}<td>${pt(l.completed)}/${pt(se.length)}</td><td>${pt(l.stars)}/${pt(se.length*3)}</td>
        <td>${pt(l.pct)}٪</td><td>${gt(qr(l.lastActivity))}</td><td><b>${l.done?"✅ أتم":"لم يتم"}</b></td></tr>`}).join("")||'<tr><td colspan="9">لم يدخل أي طالب بعد. يظهر هنا من كتب اسمه الثلاثي ولعب فعلًا.</td></tr>',a=i.notDone.length?i.notDone.map(l=>`${gt(l.student.name)} (أتم ${pt(l.completed)}/${pt(se.length)})`).join("، "):"لا أحد ممن دخلوا — جميعهم أتموا 🎉",o=this.simple("📋 تقرير الفصل",`
      <div class="a4land classpage print-area">
        <header class="rephead"><div><h2>تقرير الفصل: من أتم ومن لم يتم</h2><p>${gt(this.setupLine()||ne.title)}</p></div>
        <div class="repscore"><b>${pt(i.doneCount)}/${pt(i.total)}</b><span>أتموا كل المهام</span></div></header>
        <p class="repmeta">المعلم: ${gt(yo(e))} &nbsp;•&nbsp; ${gt(uh(e))} &nbsp;•&nbsp; المدرسة: ${gt(e.school||"—")} &nbsp;•&nbsp; الصف/الفصل: ${gt(e.grade||"—")} &nbsp;•&nbsp; المنهج: ${gt(e.curriculum)} &nbsp;•&nbsp; التاريخ: ${gt(qr(Date.now()))}</p>
        <table class="reptable classtable"><thead><tr><th>#</th><th>الطالب</th>${s}<th>المهام المكتملة</th><th>النجوم</th><th>النسبة</th><th>آخر نشاط</th><th>الحالة</th></tr></thead>
        <tbody>${r}</tbody></table>
        <div class="repsum">
          <p><b>الملخص:</b> أتم ${pt(i.doneCount)} من ${pt(i.total)} طالبًا ممن دخلوا كل المهام، ولم يتم ${pt(i.notDone.length)} ممن دخلوا.</p>
          <p><b>من لم يتموا:</b> ${a}</p>
          <p class="repnote">النسبة: ٦٠٪ لأفضل اختبار + ٤٠٪ للنجوم لكل مهمة، وتُحسب المهام غير المكتملة صفرًا. البيانات محفوظة على هذا الجهاز فقط؛ انقلها برمز التصدير من صفحة المعلم.</p>
        </div>
        <footer class="repsign"><span>توقيع ${gt(e.teacherTitle)}: ${gt(e.teacher||"........................")}</span><span>${gt(uh(e))}: ........................</span><span>التاريخ: ${gt(qr(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="cprint2">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return Q("#cprint2",this.panel).onclick=()=>this.printAs("print-class"),o}certUrl(t,e,i,s=!1){let r=this.g.save,a=Ii(r.setup),o=new URLSearchParams({school:a.school||"",icon:e,student:r.name||Xr(r.kind),stage:t,curriculum:a.curriculum||"",grade:a.grade||"",stars:String(i),teacherTitle:a.teacherTitle||"",teacher:a.teacher||"",principal:a.principal||"",kind:r.kind==="girl"?"girl":"boy",ts:String(Date.now())});return s&&o.set("embed","1"),new URL("certificate.html?"+o.toString(),location.href).href}showCert(t,e,i,s){let r=this.certUrl(e,i,s,!0),a=this.simple(t,`
      <div class="certframe"><iframe src="${gt(r)}" title="الشهادة" loading="eager"></iframe></div>
      <div class="btnrow noprint"><button class="primary" id="scok">متابعة الإبحار ⛵</button>
      <button class="ghost" id="scprint">🖨️ طباعة الشهادة (A4 أفقي)</button></div>`,"wide");return Q("#scok",this.panel).onclick=()=>this._fin(null),Q("#scprint",this.panel).onclick=()=>{let o=this.panel.querySelector("iframe");try{o.contentWindow.focus(),o.contentWindow.print()}catch{window.open(this.certUrl(e,i,s),"_blank")}},a}stageCertificate(t,e){let i=me[t];return this.showCert("🎓 شهادة إتمام مهمة",i.title,i.icon,e)}certificate(){let t=this.g.save,e=se.reduce((i,s)=>i+(t.stars[s]||0),0);return this.showCert("🎉 مبارك!","مهام المملكة كاملة","🗼",Math.round(e/se.length))}showPad(t,e="all"){let i=Q("#pad"),s={n:[1,0],ne:[0,0],e:[0,1],se:[0,2],s:[1,2],sw:[2,2],w:[2,1],nw:[2,0]};i.innerHTML=`<div class="padgrid">${Object.keys(s).map(r=>{let[a,o]=s[r],l=t.includes(r),c=e==="all"||r==="n";return`<button class="pd ${Ze[r].main?"main":"sub"} ${r}" data-k="${r}" style="grid-column:${a+1};grid-row:${o+1}" ${l?"":"disabled"}>${c?Ze[r].name.replace("ال","").replace(" ال"," "):"?"}</button>`}).join("")}<div class="pdc" style="grid-column:2;grid-row:2">🧭</div></div>`,i.classList.remove("hide"),this.hud.classList.add("padon"),i.onclick=r=>{let a=r.target.closest("button.pd");if(!a||a.disabled)return;this.g.audio.sfx.ui();let o=this._padRes;this._padRes=null,o&&o(a.dataset.k)},this._padKeyH=r=>{let o={ArrowUp:"n",KeyW:"n",ArrowDown:"s",KeyS:"s",ArrowRight:"e",KeyD:"e",ArrowLeft:"w",KeyA:"w",KeyE:"ne",KeyQ:"nw",KeyC:"se",KeyZ:"sw"}[r.code];if(!o||!t.includes(o)||this.busy)return;let l=this._padRes;this._padRes=null,l&&l(o)},window.addEventListener("keydown",this._padKeyH)}padWait(){return new Promise(t=>this._padRes=t)}hidePad(){let t=Q("#pad");t&&(t.classList.add("hide"),t.innerHTML="",this._padRes=null,this.hud.classList.remove("padon"),this._padKeyH&&window.removeEventListener("keydown",this._padKeyH),this._padKeyH=null)}sortBins(t,e,i,s){return new Promise(r=>{let a=this.showPanel(`<div class="phead"><span class="ptitle">${gt(this.name(t))}</span><span class="pstep"></span></div>
        <p class="hint">${gt(this.name(s))}</p>
        <div class="pool sortpool">${i.map((u,d)=>`<button class="it" data-k="${d}">${gt(u[0])}</button>`).join("")}</div>
        <div class="bins">${e.map((u,d)=>`<div class="bin" data-b="${d}"><b>${gt(u)}</b><div class="binin"></div></div>`).join("")}</div>`),o=null,l=0,c=0,h=()=>Q(".pstep",a).textContent=`${pt(l)} / ${pt(i.length)}`;h(),Q(".sortpool",a).onclick=u=>{let d=u.target.closest(".it");d&&(a.querySelectorAll(".sortpool .sel").forEach(f=>f.classList.remove("sel")),o=d,d.classList.add("sel"),this.g.audio.sfx.ui())},Q(".bins",a).onclick=u=>{let d=u.target.closest(".bin");if(!d||!o)return;let f=i[+o.dataset.k];if(+d.dataset.b===f[1]){let p=document.createElement("span");p.className="tag",p.textContent=f[0],Q(".binin",d).appendChild(p),o.remove(),o=null,l++,h(),this.g.audio.sfx.correct(),l===i.length&&setTimeout(()=>{this.hidePanel(),r(c)},900)}else c++,this.g.audio.sfx.wrong(),this.toast(`«${f[0]}» ليست من ${e[+d.dataset.b]}`,"bad",2.4),d.classList.remove("shake"),d.offsetWidth,d.classList.add("shake")}})}pack(t,e,i,s){return new Promise(r=>{let a=De([...e.map(u=>({t:u,ok:!0})),...i.map(u=>({t:u,ok:!1}))]),o=this.showPanel(`<div class="phead"><span class="ptitle">🎒 ${gt(this.name(t))}</span><span class="pstep"></span></div>
        <p class="hint">${gt(this.name(s))} — ${this.name("{اضغط|اضغطي} ما يناسب الرحلة فقط")}</p>
        <div class="pool packpool">${a.map((u,d)=>`<button class="it" data-k="${d}">${gt(u.t)}</button>`).join("")}</div>
        <div class="bag"><b>🎒 الحقيبة</b><div class="binin"></div></div>`),l=0,c=0,h=()=>Q(".pstep",o).textContent=`${pt(l)} / ${pt(e.length)}`;h(),Q(".packpool",o).onclick=u=>{let d=u.target.closest(".it");if(!d||d.disabled)return;let f=a[+d.dataset.k];if(f.ok){let p=document.createElement("span");p.className="tag",p.textContent=f.t,Q(".bag .binin",o).appendChild(p),d.remove(),l++,h(),this.g.audio.sfx.correct(),l===e.length&&setTimeout(()=>{this.hidePanel(),r(c)},900)}else c++,this.g.audio.sfx.wrong(),d.disabled=!0,d.classList.add("no"),this.toast(`«${f.t}» لا يناسب هذا المناخ`,"bad",2.4)}})}};var pd=new Error("stage-abort"),Ys=class{constructor(t,e){this.g=t,this.id=e,this.diff=t.save.diff,this.mistakes=0,this.objs=[],this.ups=[],this.orbs=[],this.colliders=[],this.time=0,this.start=null,this._cool={},this.abortP=new Promise((i,s)=>this._abort=s),this.abortP.catch(()=>{}),this.dead=!1}get ui(){return this.g.ui}get P(){return this.g.world.P}get player(){return this.g.player}get sky(){return this.g.sky}get fx(){return this.g.particles}get sfx(){return this.g.audio.sfx}get female(){return this.player.kind==="girl"}lv(t){return xo(t,this.diff)}pick(...t){return t[Math.min(this.diff,t.length-1)]}setup(){}async run(){}abort(){this.dead=!0,this._abort(pd)}guard(t){return Promise.race([t,this.abortP])}say(t){return this.guard(this.ui.dialog(xo(t,this.diff)))}async ask(t,e){let i=await this.guard(this.ui.quiz(t,{title:e}));return this.mistakes+=i,i}async order(t,e,i){let s=await this.guard(this.ui.order(t,e,i));return this.mistakes+=Math.min(s,3),s}async match(t,e,i,s){let r=await this.guard(this.ui.match(t,e,i,s));return this.mistakes+=Math.min(r,3),r}cine(t,e,i,s){return this.guard(this.g.cinematic(t,e,i,s))}miss(t,e=null,i=1.6){if(e){if(this._cool[e]>this.time)return!1;this._cool[e]=this.time+i}return this.mistakes++,this.sfx.wrong(),t&&this.ui.toast(t,"bad"),!0}good(t,e,i=16766042){this.sfx.correct(),t&&this.ui.toast(t,"good"),e&&this.fx.burst(e,i,30,5,1.1,.42,5)}pressE(){return!this.ui.busy&&this.g.input.take("interact")}add(t){return this.g.scene.add(t),this.objs.push(t),t}remove(t){if(!t)return;t.parent&&t.parent.remove(t),Yp(t);let e=this.objs.indexOf(t);e>=0&&this.objs.splice(e,1);let i=this.orbs.indexOf(t);i>=0&&this.orbs.splice(i,1)}gy(t,e){return Math.max(0,this.g.world.groundAt(t,e))}dist(t,e){let i=this.player.pos;return Math.hypot(i.x-t,i.z-e)}onUpdate(t){return this.ups.push(t),t}offUpdate(t){let e=this.ups.indexOf(t);e>=0&&this.ups.splice(e,1)}until(t){return this.guard(new Promise(e=>{let i=(s,r)=>{let a=t(s,r);a&&(this.offUpdate(i),e(a))};this.onUpdate(i)}))}sleep(t){let e=0;return this.until(i=>(e+=i)>=t)}objective(t,e=""){this.ui.setObjective(t,e)}counter(t){this.ui.setCounter(t)}marker(t,e,i=16766042,s=2.4,r=40){let a=Zc(i,s,r);return a.position.set(t,this.gy(t,e),e),this.add(a)}async goTo(t,e,i,s="",r=8,a=16766042){let o=this.marker(t,e,a);this.objective(i,s),this.g.navTarget={x:t,z:e},await this.until(()=>this.dist(t,e)<r),this.g.navTarget=null,this.remove(o),this.sfx.collect()}orb(t,e,i,s,r,a={},o=.45,l={}){let c=$p(s,o,r,{scale:.8,...l});return c.position.set(t,e,i),Object.assign(c.userData,a,{baseY:e,ph:Math.random()*6}),this.add(c),this.orbs.push(c),c}touching(t,e=5){let i=this.player.pos,s=t.position.x-i.x,r=t.position.z-i.z;return s*s+r*r<e*e}label(t,e,i,s,r={}){let a=ps(t,r);return a.position.set(e,i,s),this.add(a)}ring(t,e,i,s,r=0){let a=[];for(let o=0;o<s;o++){let l=r+o/s*Math.PI*2;a.push({x:t+Math.sin(l)*i,z:e+Math.cos(l)*i,a:l})}return a}randIn(t,e,i,s,r=[],a=2.5){for(let l=0;l<60;l++){let c=Math.random()*Math.PI*2,h=i+Math.random()*(s-i),u=t+Math.sin(c)*h,d=e+Math.cos(c)*h;if(r.some(x=>Math.hypot(x.x-u,x.z-d)<a))continue;let[f,p]=this.g.world.resolve(u,d,.8,this.colliders);if(!(Math.abs(f-u)+Math.abs(p-d)>.01)&&!(this.dist(u,d)<3))return{x:u,z:d}}let o=Math.random()*6.283;return{x:t+Math.sin(o)*s,z:e+Math.cos(o)*s}}enter(t,e){let i=this.dist(t.x,t.z)<e;return()=>{let s=this.dist(t.x,t.z)<e,r=s&&!i;return i=s,r}}yawTo(t,e,i,s){return Math.atan2(i-t,s-e)}update(t,e){this.time+=t;for(let i of this.orbs)i.userData.static||(i.position.y=i.userData.baseY+Math.sin(e*2.2+i.userData.ph)*.16,i.userData.core&&(i.userData.core.rotation.y+=t*1.5));for(let i of this.objs)i.userData.update&&i.userData.update(e,t);if(!this.ui.busy)for(let i of this.ups.slice())i(t,e)}cleanup(){for(let t of this.objs.slice())this.remove(t);this.objs=[],this.orbs=[],this.ups=[],this.ui.setCounter(null),this.ui.setTimer(null),this.ui.setMeter(null)}};var jn=16766042,xh=6280842,Wm=15299419,md=16777215,Rn=(n,t,e)=>new P(n,t,e);function Xm(n,t,e,i,{r0:s=30,step:r=22,clear:a=10}={}){let o=[],l=t,c=e,h=null;for(let u=0;u<i;u++){let d=null,f=-1/0;for(let p=0;p<32;p++){let x=p/32*Math.PI*2,m=u===0?s:r,g=l+Math.sin(x)*m,_=c+Math.cos(x)*m,b=n.countryAt(g,_);if(!b||b.land||b.coast>-a||o.some(E=>Math.hypot(E.x-g,E.z-_)<r*.8)||u>0&&Math.hypot(g-t,_-e)<s*.8)continue;let y=(h===null?0:Math.cos(x-h)*10)-Math.abs(b.coast+22)*.25;y>f&&(f=y,d={x:g,z:_,a:x})}if(!d)break;o.push(d),l=d.x,c=d.z,h=d.a}return o}var _h=class extends Ys{setup(){let t=Math.floor(he.n/2);this.h=t,this.cellPos=(i,s)=>({x:he.x+(i-t)*he.cell,z:he.z+(s-t)*he.cell});let e=this.cellPos(t,t);this.start={x:e.x,z:e.z,yaw:Math.PI}}buildGrid(){let{n:t,cell:e}=he,i=this.h,s=t/2*e,r=[];for(let c=0;c<=t;c++){let h=-s+c*e;r.push(he.x+h,.3,he.z-s,he.x+h,.3,he.z+s),r.push(he.x-s,.3,he.z+h,he.x+s,.3,he.z+h)}let a=new ue;a.setAttribute("position",new Wt(r,3)),this.add(new Ps(a,new rs({color:16643811,transparent:!0,opacity:.55})));let o=new At;for(let c=0;c<=t;c++)for(let h=0;h<=t;h++)(c+h)%2===0&&o.sphere(.45,c%2?Wm:16643811,he.x-s+c*e,.35,he.z-s+h*e,1,.7,1,8,6);this.add(o.mesh(ae.smooth));let l=this.diff<2?["n","s","e","w"]:["n"];for(let c of l){let h=Ze[c];this.label(h.name,he.x+h.dx*(s+9),3,he.z+h.dz*(s+9),{scale:3.2,size:52,bg:"rgba(253,246,227,.95)",border:"#0b6b3a",color:c==="n"?"#b54a36":"#0b5a31"})}}overhead(){let t=this.g,e=new P(he.x,0,he.z-6),i=t.camera.aspect<.9,s=new P(he.x,i?150:96,he.z+(i?46:58));return this.g.cinematic([t.camera.position.clone(),s],e,1.4,{hold:!0})}async move(t,e){let i=this.ci+t,s=this.cj+e,r=this.cellPos(i,s);this.ci=i,this.cj=s,this.sfx.whoosh(),await this.guard(this.player.glideTo(r.x,r.z,Math.atan2(t,e),.7))}inside(t,e){return t>=0&&e>=0&&t<he.n&&e<he.n}async run(){let t=this.player;t.frozen=!0,this.ci=this.h,this.cj=this.h,this.buildGrid(),this.overhead(),await this.say(Ye.compass.intro);let e=this.diff===0?["n","e","s","w"]:Object.keys(Ze),i=this.diff===0||this.diff===1?"all":"north";this.ui.showPad(e,i);let s=()=>this.guard(this.ui.padWait()),r=De(Wr.commands[this.diff]),a=r.length,o=0;for(;r.length;){let p=r.findIndex(_=>this.inside(this.ci+Ze[_].dx,this.cj+Ze[_].dz)),x=r.splice(p<0?0:p,1)[0],m=Ze[x],g=this.diff===2&&Wr.clues[x]&&Math.random()<.7?Wr.clues[x]:m.name;for(this.counter(`أوامر البوصلة ${pt(o)} / ${pt(a)}`),this.objective(ys(`{أبحر|أبحري} نحو ${g}`,t.kind),"اضغط الاتجاه الصحيح في وردة البوصلة");;){let _=await s();if(_===x)break;this.miss(ys(`هذا ${Ze[_].name}. {ابحث|ابحثي} عن ${m.name}!`,t.kind),"cmd"+_,.5),t.shake()}this.inside(this.ci+m.dx,this.cj+m.dz)&&await this.move(m.dx,m.dz),this.good(null,new P(t.pos.x,2,t.pos.z),jn),o++}this.counter(null),this.ui.hidePad(),await this.say(Ye.compass.nav),this.ui.showPad(e,i);let l=new Set,c=(p,x)=>p+","+x,h=Wr.rocks[this.diff],u=Wr.targets[this.diff];for(let p=0;p<200&&l.size<h;p++){let x=Math.floor(Math.random()*he.n),m=Math.floor(Math.random()*he.n);Math.max(Math.abs(x-this.ci),Math.abs(m-this.cj))<2||l.add(c(x,m))}let d=new At;for(let p of l){let[x,m]=p.split(",").map(Number),g=this.cellPos(x,m);d.add(new Aa(3.2,0),8219996,g.x,.6,g.z,Math.random(),Math.random(),0,1,.7,1)}l.size&&this.add(d.mesh(ae.flat));let f=(p,x,m,g)=>{let _=[[p,x,0]],b=new Set([c(p,x)]);for(;_.length;){let[y,E,T]=_.shift();if(y===m&&E===g)return T;for(let v of e){let M=y+Ze[v].dx,A=E+Ze[v].dz;!this.inside(M,A)||l.has(c(M,A))||b.has(c(M,A))||(b.add(c(M,A)),_.push([M,A,T+1]))}}return 1/0};for(let p=0;p<u;p++){let x,m,g=1/0;for(let v=0;v<300&&(x=Math.floor(Math.random()*he.n),m=Math.floor(Math.random()*he.n),!(!l.has(c(x,m))&&!(Math.max(Math.abs(x-this.ci),Math.abs(m-this.cj))<3)&&(g=f(this.ci,this.cj,x,m),g<1/0)));v++);if(g===1/0)continue;this.nav={ti:x,tj:m,rocks:l};let _=this.cellPos(x,m),b=this.marker(_.x,_.z,jn,4,26);this.counter(`الرايات ${pt(p)} / ${pt(u)}`);let y=Object.keys(Ze).find(v=>Ze[v].dx===Math.sign(x-this.ci)&&Ze[v].dz===Math.sign(m-this.cj));if(this.diff>0&&e.includes(y))for(this.objective("في أي اتجاه تقع الراية الذهبية من سفينتك؟","اضغط الاتجاه في وردة البوصلة");;){let v=await s();if(v===y){this.good(`صحيح: الراية في ${Ze[y].name}`);break}this.miss(`ليس ${Ze[v].name}. {انظر|انظري} أين تقع الراية من السفينة.`,"ask"+v,.5)}this.objective(ys("{أوصل|أوصلي} السفينة إلى الراية الذهبية",t.kind),this.diff===0?`الراية في جهة ${y?Ze[y].name:""} — {تجنّب|تجنّبي} الصخور`:"تجنّب الصخور واختر أقصر طريق");let E=0,T=!1;for(;this.ci!==x||this.cj!==m;){let v=await s(),M=Ze[v],A=this.ci+M.dx,R=this.cj+M.dz;if(!this.inside(A,R)){this.ui.toast("هذه حافة الخريطة! اختر اتجاهًا آخر.","bad"),t.shake();continue}if(l.has(c(A,R))){this.miss("صخرة في الطريق! غيّر الاتجاه.","rock",.3),t.shake();continue}await this.move(M.dx,M.dz),E++,!T&&E>g+3&&(T=!0,this.miss("الطريق طويل! حاول أن تختار أقصر طريق."))}this.remove(b),this.good("وصلت إلى الراية!",new P(t.pos.x,2,t.pos.z),jn),this.fx.fountain(new P(t.pos.x,2,t.pos.z),[jn,md,xh],80,9)}this.counter(null),this.objective(""),this.ui.hidePad(),this.sfx.win(),await this.say(Ye.compass.after),t.frozen=!1,this.g.endCine()}cleanup(){this.ui.hidePad(),this.player.frozen=!1,super.cleanup()}},vh=class extends Ys{setup(){let t=_i.wasat_capital;this.start={x:t.x,z:t.z+6,yaw:Math.PI*.85}}async run(){let t=this.player,e=ln.riyadh,i=_i.wasat_capital;this.cine([Rn(i.x,40,i.z),Rn((i.x+e.x)/2,70,(i.z+e.z)/2),Rn(e.x+34,38,e.z+30)],Rn(e.x,10,e.z),8,{hold:!0}),await this.say(Ye.capital.intro),this.g.endCine();let s=Am[this.diff],r=De(Em).slice(0,s),a=Xm(this.g.world,t.pos.x,t.pos.z,s),o=r.map((p,x)=>{let m=a[x]||{x:t.pos.x+20*(x+1),z:t.pos.z};return this.orb(m.x,3.2,m.z,jn,"🃏 "+p.t,{card:p},1.1,{size:44,scale:2.2})}),l=0;this.counter(`بطاقات المعالم ${pt(0)} / ${pt(s)}`),this.objective(ys("{أبحر|أبحري} إلى بطاقات المعالم الذهبية {واجمعها|واجمعيها}",t.kind),"اتبع السهم الذهبي"),await this.until(()=>{let p=o.find(x=>x.parent);this.g.navTarget=p?{x:p.position.x,z:p.position.z}:null;for(let x of o){if(!x.parent||!this.touching(x,7))continue;let m=x.userData.card;this.good(null,x.position,jn),this.sfx.collect(),this.remove(x),l++,this.counter(`بطاقات المعالم ${pt(l)} / ${pt(s)}`),this.ui.toast(`🃏 ${m.t}: ${m.f}`,"gold",this.diff===0?6:8)}return l>=s}),this.g.navTarget=null,this.counter(null),this.diff>0&&await this.say(r.map(p=>`«${p.t}»: ${p.f}`)),await this.say(Ye.capital.sort);let c=ch.items,h=ch.count[this.diff],u=[...De(c.filter(p=>p[1]===0)).slice(0,h/2),...De(c.filter(p=>p[1]===1)).slice(0,h/2)],d=await this.guard(this.ui.sortBins("ضع كل مدينة في منطقتها الإدارية",ch.bins,De(u),"اضغط اسم المدينة ثم اضغط منطقتها"));this.mistakes+=Math.min(d,3),await this.say(Ye.capital.citizen);let f=De(Rm.filter(p=>p.l<=this.diff+1)).slice(0,Cm[this.diff]);await this.ask(f,"مواقف المواطنة"),this.sfx.win(),this.fx.fountain(new P(t.pos.x,3,t.pos.z),[jn,xh,md],140,12),await this.say(Ye.capital.after)}},yh=class extends Ys{setup(){let t=_i.wasat_najd;this.start={x:t.x-4,z:t.z,yaw:Math.PI*.75}}async run(){let t=this.player,e=ln.qassim,i=ln.tuwaiq,s=ln.dahna,r=ri.madinah,a=[Rn(r.x+10,60,r.z+10),Rn(e.x-20,55,e.z+40),Rn(i.x-40,52,i.z+20),Rn(s.x-10,50,s.z+40)];this.cine(a,Rn(e.x,8,e.z),16,{hold:!0,lookTo:Rn(i.x+30,8,i.z)}),await this.say(Ye.najd.intro),this.g.endCine();let o=De(Pm).slice(0,Im[this.diff]),l=this.diff<2?o.map(m=>[m.svg,m.name]):o.map(m=>[m.name,m.def]);await this.match(this.diff<2?"طابق كل صورة باسمها":"طابق كل نوع من التضاريس بوصفه",l,this.diff<2?"اختر الصورة ثم اضغط اسمها":"اختر الاسم ثم اضغط وصفه",{htmlLeft:this.diff<2}),await this.say(Ye.najd.climate);let c=this.diff===2?hd:[hd[0]];for(let m of c){let g=this.diff===0?m.good.slice(0,3):m.good,_=this.diff===0?m.bad.slice(0,2):m.bad,b=await this.guard(this.ui.pack(m.title,g,_,m.hint));this.mistakes+=Math.min(b,3)}await this.say(Ye.najd.farm);let[h,u]=hh.counts[this.diff],d=De([...De(hh.good).slice(0,h).map(m=>({t:m,ok:!0})),...De(hh.bad).slice(0,u).map(m=>({t:m,ok:!1}))]),f=Xm(this.g.world,t.pos.x,t.pos.z,d.length,{step:18}),p=d.map((m,g)=>{let _=f[g]||{x:t.pos.x-18*(g+1),z:t.pos.z};return this.orb(_.x,3,_.z,jn,m.t,{it:m},1,{size:46,scale:2.2})}),x=0;this.counter(`إنتاج المزارع ${pt(0)} / ${pt(h)}`),this.objective(ys("{اجمع|اجمعي} ما تنتجه مزارع القصيم فقط",t.kind),"اتبع السهم الذهبي، وتجنّب ما ليس من إنتاجها"),await this.until(()=>{let m=p.find(g=>g.parent&&g.userData.it.ok);this.g.navTarget=m?{x:m.position.x,z:m.position.z}:null;for(let g of p){if(!g.parent||!this.touching(g,6.5))continue;let _=g.userData.it;_.ok?(this.good(`✔ ${_.t} من إنتاج المزارع`,g.position,xh),this.remove(g),x++,this.counter(`إنتاج المزارع ${pt(x)} / ${pt(h)}`)):(this.miss(`✘ «${_.t}» ليس من إنتاج مزارع القصيم.`),this.fx.burst(g.position,Wm,30,5),this.remove(g))}return x>=h}),this.g.navTarget=null,this.counter(null),this.objective("");for(let m of p)m.parent&&this.remove(m);this.sfx.win(),this.fx.fountain(new P(t.pos.x,3,t.pos.z),[xh,jn,md],140,12),await this.say(Ye.najd.after)}},bh=class extends Ys{setup(){let t=_i.wasat_test;this.start={x:t.x,z:t.z-4,yaw:0}}async run(){let t=on.sa.light,e=this.g.world.lighthouses.sa;this.cine([new P(t.x+30,e.top+6,t.z-40),new P(t.x+14,e.top+2,t.z-30)],new P(t.x,e.top,t.z),5,{hold:!0}),await this.say(Ye.test.intro),this.g.endCine()}};var sy={wasat_compass:_h,wasat_capital:vh,wasat_najd:yh,wasat_test:bh},qm=ne.saveKey,ry={name:"",kind:"boy",diff:0,quality:null,sound:!0,stars:{},pearls:[],seenIntro:!1,finale:!1,pos:null,setup:{..._o},missions:{},students:[],activeStudentId:null},Mh=n=>new Promise(t=>setTimeout(t,n*1e3)),fn=new P,Zs=new P,ay=n=>se.filter(t=>me[t].island===n),Sh=class{constructor(){this.mode="boot",this.stage=null,this.cine=null,this.navTarget=null,this.t=0,this.frameN=0,this.saveT=0,this._pendingLight=null,this.fireworks=!1}loadSave(){let t=null;try{t=JSON.parse(localStorage.getItem(qm)||"null")}catch{t=null}let e=Object.assign(JSON.parse(JSON.stringify(ry)),t||{});e.setup=Ii(e.setup),(!e.missions||typeof e.missions!="object")&&(e.missions={}),e.students=(Array.isArray(e.students)?e.students:[]).map(mh).filter(Boolean);let i=e.students.find(s=>s.id===e.activeStudentId)||e.students[0];i&&(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}));try{let s=Fm(location.search);s&&(e.setup=s,e.kind=s.studentKind)}catch{}return e}missionRec(t){return this.save.missions[t]||(this.save.missions[t]=$s()),this.save.missions[t]}syncActiveStudent(){let t=this.save,e=(t.students||[]).find(i=>i.id===t.activeStudentId);e&&Object.assign(e,{kind:t.kind,diff:t.diff,stars:t.stars,pearls:t.pearls,missions:t.missions,seenIntro:t.seenIntro,finale:t.finale,pos:t.pos})}switchStudent(t){let e=this.save;this.syncActiveStudent();let i=(e.students||[]).find(s=>s.id===t);if(!i)return!1;if(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}),this.pearls)for(let s of this.pearls)s.visible=!e.pearls.includes(s.userData.i);return this.persist(),!0}persist(){this.syncActiveStudent();try{localStorage.setItem(qm,JSON.stringify(this.save))}catch{}}async init(){let t=document.getElementById("bootbar"),e=document.getElementById("boottxt"),i=(u,d)=>{t.style.width=Math.round(u*100)+"%",d&&(e.textContent=d)},s=()=>new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0)));i(.05,"تحميل الخطوط العربية…");try{await Promise.race([Promise.all(["900 40px Cairo","700 40px Cairo","400 40px Cairo"].map(u=>document.fonts.load(u,"وطن"))),Mh(3)])}catch{}this.save=this.loadSave();let r=matchMedia("(pointer: coarse)").matches;this.save.quality===null&&(this.save.quality=r?0:1);let a=this.save.quality,o=document.getElementById("c");this.renderer=new Rc({canvas:o,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});let l=this.renderer;l.shadowMap.enabled=!0,l.shadowMap.type=Fs,l.toneMapping=zs,l.toneMappingExposure=1,this.scene=new _a,this.camera=new ui(58,1,.5,4e3),this.sky=new kc(this.scene),this.particles=new $c(this.scene),this.audio=new oh,this.input=new ah(o),this.ui=new gh(this),this.input.onTouchMode=()=>this.ui.setTouch(),this.input.onJoy=(u,d,f,p,x)=>this.ui.joy(u,d,f,p,x),r&&(this.input.isTouch=!0,this.ui.setTouch()),i(.15,"رسم البحر والدول…"),await s(),this.world=new sh(this.scene,this.sky,this.particles,{},u=>i(.15+u*.75)),i(.92,"تجهيز السفينة…"),await s(),this.player=new lh(this,this.save.kind),this.player.teleport(ai.x,ai.z,ai.yaw),this.guide=wm(),this.scene.add(this.guide);let c=new Ue(4,4,{type:Xe,samples:a>=1?4:0});this.composer=new Dc(l,c),this.composer.addPass(new Nc(this.scene,this.camera)),this.bloom=new kr(new st(256,256),.45,.6,1),this.composer.addPass(this.bloom),this.composer.addPass(new Uc),this.buildPearls(),this.buildSiteMarkers(),this.applySettings(),this.refreshWorld();try{l.compile(this.scene,this.camera)}catch{}i(1,"جاهز!"),this._lw=0,this._lh=0,this.resize(),this.last=performance.now(),requestAnimationFrame(u=>this.frame(u));let h=document.getElementById("boot");h.style.opacity="0",setTimeout(()=>h.remove(),900),window.addEventListener("beforeunload",()=>this.persist()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.persist()}),window.__game=this,this.showMenu()}applySettings(){let t=this.save,e=t.quality,i=window.devicePixelRatio||1;this.renderer.setPixelRatio([Math.min(i,1),Math.min(i,1.5),Math.min(i,2)][e]),this.bloom.enabled=e>=1;let s=[1024,2048,4096][e],r=this.sky.sun.shadow;r.mapSize.x!==s&&(r.mapSize.set(s,s),r.map&&(r.map.dispose(),r.map=null)),this.audio.setEnabled(t.sound),this._lw=0,this.ui.updateProgress()}resize(){let t=this.renderer.domElement,e=Math.max(2,t.clientWidth||innerWidth),i=Math.max(2,t.clientHeight||innerHeight);e===this._lw&&i===this._lh||(this._lw=e,this._lh=i,this.renderer.setSize(e,i,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,i),this.camera.aspect=e/i,this.camera.fov=e/i<.8?72:58,this.camera.clearViewOffset(),this.mode==="menu"&&e>=940?this.camera.setViewOffset(e,i,Math.min(.24*e,255),0,e,i):this.mode==="menu"&&i>=760&&e<700&&this.camera.setViewOffset(e,i,0,i*.335,e,i),this.camera.updateProjectionMatrix(),this.particles.scale.value=i*this.renderer.getPixelRatio()*.9)}isDone(t){return!!this.save.stars[t]}isUnlocked(t){let e=se.indexOf(t);return e===0||this.isDone(t)||this.isDone(se[e-1])}nextStageId(){return se.find(t=>!this.isDone(t))||null}islandDone(t){let e=ay(t);return e.length>0&&e.every(i=>this.isDone(i))}refreshWorld(){for(let t of Ti){let e=this.islandDone(t.id)&&this._pendingLight!==t.id;this.world.lighthouses[t.id].setLit(e)}this.refreshSiteMarkers(),this.ui.updateProgress()}buildSiteMarkers(){this.siteMarkers={};for(let t of se){let e=_i[t],i=me[t],s=new Me,r=Zc(16766042,5,60),a=ps(`${i.icon} ${i.title}`,{scale:2.2});a.position.y=9,s.add(r,a),s.position.set(e.x,.2,e.z),s.userData={m:r,l:a},this.scene.add(s),this.siteMarkers[t]=s}}refreshSiteMarkers(){let t=this.nextStageId();for(let e of se){let i=this.siteMarkers[e],s=this.isDone(e),r=this.isUnlocked(e);i.visible=r&&this.mode!=="stage",i.userData.m.userData.setColor(s?6284186:16766042),i.userData.m.children[2].visible=e===t,i.userData.l.setText(`${me[e].icon} ${me[e].title}${s?" "+"★".repeat(this.save.stars[e]):""}`)}}buildPearls(){let t=xi(2024),e=this.world,i=[],s=[...Object.values(_i),Dt.dock];for(let o=0;o<8e3&&i.length<An.length;o++){let l=Yt.cx-Yt.size/2+60+t()*(Yt.size-120),c=Yt.cz-Yt.size/2+60+t()*(Yt.size-120),h=e.countryAt(l,c);!h||h.coast>-12||h.coast<-90||i.some(u=>Math.hypot(u.x-l,u.z-c)<110)||s.some(u=>Math.hypot(u.x-l,u.z-c)<60)||i.push({x:l,z:c})}let r=new At;r.cyl(.35,.35,1.3,8376223,0,0,0,10),r.cyl(.14,.2,.5,8376223,0,.85,0,8),r.cyl(.16,.16,.25,9067050,0,1.2,0,8),r.box(.4,.8,.05,16643811,0,0,0);let a=r.geometry();this.pearls=i.map((o,l)=>{let c=new Xt(a,ae.smooth);c.scale.setScalar(1.6),c.position.set(o.x,.4,o.z),c.userData.i=l,c.visible=!this.save.pearls.includes(l);let h=ps("✉️",{scale:1.6,plain:!0,size:60});return h.position.y=2.2,c.add(h),this.scene.add(c),c})}updatePearls(t,e){let i=this.player.pos;for(let s of this.pearls){if(!s.visible)continue;s.position.y=.4+Math.sin(e*1.6+s.userData.i)*.25,s.rotation.z=Math.sin(e*1.2+s.userData.i)*.5,s.rotation.y+=t*.5;let r=s.position.x-i.x,a=s.position.z-i.z;r*r+a*a<36&&this.mode==="free"&&(!this.player.isFalcon||i.y<14)&&(s.visible=!1,this.save.pearls.includes(s.userData.i)||this.save.pearls.push(s.userData.i),this.persist(),this.audio.sfx.collect(),this.particles.burst(s.position,8380608,30,4,1,.4,4),this.ui.toast(`✉️ رسالة زجاجة (${pt(this.save.pearls.length)} / ${pt(An.length)}): ${An[s.userData.i]}`,"gold",7),this.ui.updateProgress())}}cinematic(t,e,i,{hold:s=!1,lookTo:r=null}={}){return new Promise(a=>{this.cine&&this.cine.res&&this.cine.res(),t.length<2&&(t=[this.camera.position.clone(),...t]),this.cine={curve:new Er(t),look:e.clone(),lookTo:r?r.clone():null,t:0,dur:i,hold:s,res:a,done:!1}})}endCine(){if(!this.cine)return;let t=this.cine;this.cine=null,t.done||t.res(),this.player.updateCamera(0,this.camera,!0)}updateCine(t){let e=this.cine;e.t+=t;let i=Jt(e.t/e.dur,0,1),s=i*i*(3-2*i);this.camera.position.copy(e.curve.getPoint(s)),fn.copy(e.look),e.lookTo&&fn.lerp(e.lookTo,s),this.camera.lookAt(fn),i>=1&&!e.done&&(e.done=!0,e.res(),e.hold||(this.cine=null))}previewKind(t){t!==this.player.kind&&this.player.setKind(t)}async showMenu(){this.mode="menu",this._lw=0,this.ui.showHud(!1),this.ui.setObjective(""),this.ui.setPrompt(null),this.ui.setNav(null),this.sky.speed=.04,this.player.teleport(ai.x,ai.z,ai.yaw);let t=await this.ui.mainMenu();this.audio.init();let e=Gm(this.save.students,t.name,{kind:t.kind,grade:this.save.setup.grade});if(this.switchStudent(e.student.id),t.fresh){Object.assign(e.student,{stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}),Object.assign(this.save,{stars:e.student.stars,pearls:e.student.pearls,missions:e.student.missions,seenIntro:!1,finale:!1,pos:null});for(let i of this.pearls)i.visible=!0}if(this.save.name=e.student.name,this.save.kind=e.student.kind,this.save.diff=t.diff,this.persist(),this.previewKind(e.student.kind),this.applySettings(),this.sky.speed=.015,this.ui.showHud(!0),this.refreshWorld(),this._lw=0,!this.save.seenIntro)this.player.teleport(ai.x,ai.z,ai.yaw),await this.intro();else{let i=this.save.pos;i&&Number.isFinite(i.x)&&!this.player.blockedAt(i.x,i.z)?this.player.teleport(i.x,i.z,i.yaw):this.player.teleport(ai.x,ai.z,ai.yaw),this.mode="free",this.ui.banner(this.ui.name(`أهلًا بعودتك يا ${this.save.name||Xr(this.save.kind)}!`),"تابع رحلتك")}}async intro(){this.mode="cutscene";let t=this.world.mapTable,e=ai,i=[[t.x+26,18,t.z+22],[t.x+10,13,t.z+6],[t.x+60,140,t.z+40],[Yt.cx+120,620,Yt.cz+520],[e.x-40,60,e.z+50],[e.x+22,14,e.z+14]].map(r=>new P(...r)),s=this.cinematic(i,new P(t.x,t.y,t.z),26,{hold:!0,lookTo:new P(Yt.cx,0,Yt.cz-60)});this.ui.banner(ne.title,ne.subtitle),await this.ui.dialog(this.ui.lv(Ye.welcome)),await Promise.race([s,Mh(.1)]),this.endCine(),this.save.seenIntro=!0,this.persist(),this.mode="free",this.ui.toast(this.input.isTouch?Ye.controlsTouch:Ye.controls,"gold",9)}hudAction(t){if(!(this.mode==="menu"||this.mode==="boot")){if(t==="sound"){this.save.sound=!this.save.sound,this.applySettings(),this.persist();return}this.ui.busy||(t==="pause"?this.openPause():t==="map"?this.openMap():t==="journal"?this.ui.journal():t==="missions"&&this.openMissions())}}async openMissions(){let t=await this.ui.missions(this.mode==="free"&&!this.stage);this.persist(),t&&this.mode==="free"&&!this.stage&&await this.travel(t)}async openPause(){let t=await this.ui.pause();if(t==="map")return this.openMap();if(t==="journal")return this.ui.journal();if(t==="missions"){await this.openMissions();return}if(t==="settings"){await this.ui.settings(),this.persist();return}if(t==="how")return this.ui.howTo();if(t==="menu")return this.stage&&this.quitStage(!0),this.cine&&this.endCine(),this.persist(),this.showMenu()}async openMap(){let t=await this.ui.map();if(t){if(this.stage||this.mode!=="free"){this.ui.toast("أكمل المهمة الحالية أو اخرج منها أولًا","bad");return}await this.travel(t)}}siteSpot(t){let e=_i[t],i=on[me[t].island],s=e.x-i.x,r=e.z-i.z,a=Math.hypot(s,r)||1,o=e.x+s/a*16,l=e.z+r/a*16;return{x:o,z:l,yaw:Math.atan2(e.x-o,e.z-l)}}async travel(t){if(this.mode="cutscene",this.audio.sfx.whoosh(),await this.ui.fade(!0,.4),t==="plaza")this.player.teleport(ai.x,ai.z,ai.yaw);else{let e=this.siteSpot(t);this.player.teleport(e.x,e.z,e.yaw)}await this.ui.fade(!1,.4),this.mode="free"}async startStage(t){if(this.stage||this.mode!=="free")return;let e=me[t],i=new sy[t](this,t);this.stage=i,this.mode="stage",this.navTarget=null,this.ui.setPrompt(null),this.ui.clearToasts(),this.audio.sfx.whoosh(),await this.ui.fade(!0,.45),this.sky.speed=0,this.sky.setWeather("clear"),i.setup(),this.player.extraColliders=i.colliders;for(let p of i.colliders)p.br===void 0&&(p.br=p.hw!==void 0?Math.hypot(p.hw,p.hd):p.r);let s=this.missionRec(t);s.attempts++,s.lastPlayedAt=Date.now(),s.startedAt||(s.startedAt=s.lastPlayedAt),this._mission={id:t,t0:performance.now(),quizCorrect:0,quizTotal:0},this.persist();let r=i.start||this.siteSpot(t);this.player.teleport(r.x,r.z,r.yaw),this.refreshSiteMarkers(),this.ui.setStage(e.full),await this.ui.fade(!1,.45),this.ui.banner(e.full,e.place);let a=!1;try{await i.run(),i.objective(e.test?e.title:"اختبار المهمة","أجب عن الأسئلة لتحصل على النجوم");let p=Lm(t,this.save.diff),x=await i.ask(p,e.test?e.title:"اختبار: "+e.title);this._mission&&(this._mission.quizTotal=p.length,this._mission.quizCorrect=p.length-x),a=!0}catch(p){p!==pd&&(console.error(p),this.ui.toast("حدث خطأ غير متوقع، أعد المحاولة","bad"))}if(!a){this.recordMission(t,i,!1),this.stage===i&&this.endStage(i);return}let[o,l]=e.thr,c=i.mistakes,h=c<=o?3:c<=l?2:1,u=!this.isDone(t);this.save.stars[t]=Math.max(this.save.stars[t]||0,h),this.recordMission(t,i,!0,h),this.persist();let d=e.island&&this.islandDone(e.island);if(u&&d&&(this._pendingLight=e.island),this.endStage(i),this.mode="cutscene",this.audio.sfx.win(),this.particles.fountain(this.player.pos.clone().setY(3),[16766042,16777215,8380576,748346],140,13),await this.ui.result({id:t,stars:h})==="replay")return this._pendingLight=null,this.refreshWorld(),this.mode="free",this.startStage(t);await this.ui.stageCertificate(t,h),await this.celebrate(t,u&&d)}recordMission(t,e,i,s=0){if(e&&e._recorded)return;e&&(e._recorded=!0);let r=this.missionRec(t),a=Date.now();this._mission&&this._mission.id===t&&(r.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),r.quizCorrect+=this._mission.quizCorrect,r.quizTotal+=this._mission.quizTotal,i&&this._mission.quizTotal&&(!r.bestQuizTotal||this._mission.quizCorrect/this._mission.quizTotal>r.bestQuizCorrect/r.bestQuizTotal)&&(r.bestQuizCorrect=this._mission.quizCorrect,r.bestQuizTotal=this._mission.quizTotal),this._mission=null),r.mistakes+=e?e.mistakes:0,r.lastPlayedAt=a,i&&(r.completions++,r.completedAt=a,r.stars=Math.max(r.stars||0,s),r.bestMistakes=r.bestMistakes===null?e?e.mistakes:0:Math.min(r.bestMistakes,e?e.mistakes:0)),this.persist()}endStage(t){t.cleanup(),this.stage=null,this.mode="free";let e=this.player;e.extraColliders=null,e.frozen=!1,e.speedMul=1,e.anim=null,this.endCine(),this.navTarget=null,this.ui.setStage(null),this.ui.setObjective(""),this.ui.setNav(null),this.ui.setPrompt(null),this.sky.setWeather("clear"),this.sky.animateTo(10,2.5).then(()=>{this.stage||(this.sky.speed=.015)}),this.refreshWorld()}quitStage(t=!1){let e=this.stage;e&&(this.recordMission(e.id,e,!1),e.abort(),this.ui.closeAll(),this.endStage(e),t||this.ui.toast("خرجتَ من المهمة، ويمكنك العودة إليها متى شئت.","gold"))}async celebrate(t,e){if(!e){this.mode="free",this.showNextHint();return}let i=on[me[t].island],s=this.world.lighthouses[i.id];this.mode="cutscene",await this.ui.fade(!0,.5),this.sky.setTime(19.6);let r=new P(i.light.x,s.top,i.light.z),a=[];for(let l=0;l<=4;l++){let c=-.6+l*.35;a.push(new P(i.light.x+Math.sin(c)*46,s.top-4+l*2,i.light.z-Math.cos(c)*46))}let o=this.cinematic(a,r,8);await this.ui.fade(!1,.5),await Mh(1.2),this._pendingLight=null,this.refreshWorld(),this.audio.sfx.win(),this.particles.fountain(new P(i.light.x,s.top+4,i.light.z),[16766042,16777215,748346],200,14),this.ui.banner(`أضاءت منارة ${i.name}!`,`${pt(se.filter(l=>this.isDone(l)).length)} من ${pt(se.length)} ${ne.progressUnit}`),await o,this.sky.animateTo(10,3),this.mode="free",se.every(l=>this.isDone(l))&&!this.save.finale?await this.finale():this.showNextHint()}visitTarget(t){if(this.frameN%6!==0&&this._vt!==void 0)return this._vt;let e=this.world.countryAt(t.x,t.z),i=null;if(this.player.isFalcon){let s=[...Qt.cities.map(a=>({name:a.name,x:a.x,z:a.z,icon:a.kind==="holy"?"🕌":a.kind==="capital"?"🏙️":"🏘️",key:"sa"})),...Ti.filter(a=>a.id!=="sa").map(a=>({name:a.capital.name,x:a.capital.x,z:a.capital.z,icon:a.icon,key:a.id,country:a.name}))],r=45;if(t.y-Math.max(0,this.world.groundAt(t.x,t.z))<90)for(let a of s){let o=Math.hypot(a.x-t.x,a.z-t.z);o<r&&(r=o,i=a)}return this._vt=i,i}if(e&&!e.land&&e.coast>-36){let s=e.key==="sa"?Qt.cities.map(a=>({name:a.name,x:a.x,z:a.z,icon:a.kind==="holy"?"🕌":a.kind==="capital"?"🏙️":"🏘️",key:"sa"})):[{name:on[e.key].capital.name,x:on[e.key].capital.x,z:on[e.key].capital.z,icon:on[e.key].icon,key:e.key,country:on[e.key].name}],r=1/0;for(let a of s){let o=Math.hypot(a.x-t.x,a.z-t.z);o<r&&(r=o,i=a)}}return this._vt=i,i}async visit(t){this.mode="cutscene",this.audio.sfx.whoosh();let e=Math.max(2,this.world.groundAt(t.x,t.z)),i=this.player.pos,s=Math.atan2(i.x-t.x,i.z-t.z),r=t.key==="sa"&&["مكة المكرمة","المدينة المنورة","الرياض"].includes(t.name)?46:40,a=[this.camera.position.clone(),new P((i.x+t.x)/2,e+70,(i.z+t.z)/2)];for(let c=0;c<=6;c++){let h=s+c*.42;a.push(new P(t.x+Math.sin(h)*r,e+22-c*1.2,t.z+Math.cos(h)*r))}let o=this.cinematic(a,new P(t.x,e+4,t.z),14,{hold:!0}),l=Dm[t.name];await this.ui.dialog([`${t.icon} ${t.name}${t.country?" — "+t.country:""}${l?": "+l:""}`]),await Promise.race([o,Mh(.1)]),this.endCine(),this.save.visits||(this.save.visits=[]),this.save.visits.includes(t.name)||(this.save.visits.push(t.name),this.persist(),this.ui.toast(`🧭 زرتَ ${pt(this.save.visits.length)} من المدن والعواصم`,"gold",4)),this.mode="free"}toggleFalcon(){let t=this.player;if(t.isFalcon)this.particles.burst(t.pos.clone(),13214315,26,4,1,.5,3),t.toShip(),this.audio.sfx.whoosh(),this.particles.burst(new P(t.pos.x,3,t.pos.z),16777215,30,5,1,.5,3),this.ui.toast("⛵ عدتَ إلى سفينتك","gold",2.5);else{t.toFalcon(),this.audio.sfx.whoosh(),this.particles.burst(new P(t.pos.x,4,t.pos.z),13214315,40,6,1.2,.6,3);let e=this.input.isTouch;this.ui.toast(e?"🦅 أصبحتَ صقرًا! ▲ للصعود و▼ للنزول، و⚡ للسرعة، و🦅 للعودة إلى السفينة":"🦅 أصبحتَ صقرًا! Space للصعود و C للنزول، و Shift أو ⚡ للسرعة، و F للعودة إلى السفينة","gold",7)}this.ui.setForm(t.isFalcon)}showNextHint(){let t=this.nextStageId();t&&this.ui.toast(`التالي: ${me[t].full} — اتبع السهم الذهبي`,"gold",5)}async finale(){this.mode="cutscene",this.fireworks=!0,await this.ui.dialog(Ye.finale),this.fireworks=!1,this.save.finale=!0,this.persist(),this.mode="free",this.ui.toast("أبحر بين الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام لتجمع كل النجوم!","gold",7)}updateFree(){let t=this.player.pos,e=null,i=16;for(let r of se){let a=_i[r],o=Math.hypot(t.x-a.x,t.z-a.z);o<i&&(i=o,e=r)}if(e&&this.player.isFalcon)this.ui.setPrompt("🦅 عُد إلى سفينتك لتبدأ المهمة",!0);else if(e){let r=me[e];if(this.isUnlocked(e)){let a=this.save.stars[e];this.ui.setPrompt(`${r.icon} ${a?"أعد المهمة":"ابدأ المهمة"}: ${r.full}${a?" "+"★".repeat(a):""}`),!this.ui.busy&&this.input.take("interact")&&this.startStage(e)}else{let a=se[se.indexOf(e)-1];this.ui.setPrompt(`🔒 أكمل «${me[a].title}» أولًا`,!0)}}else{let r=this.visitTarget(t);r?(this.ui.setPrompt(`${r.icon} زيارة ${r.name}${r.country?" — "+r.country:""}`),!this.ui.busy&&this.input.take("interact")&&this.visit(r)):this.ui.setPrompt(null)}let s=this.nextStageId();if(s){let r=me[s];this.ui.setObjective(`المهمة التالية: ${r.full}`,`أبحر إلى «${r.place}» — اتبع السهم الذهبي`),this.navTarget=_i[s]}else this.ui.setObjective("أضاءت منارة المملكة! 🌟","أبحر إلى الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام"),this.navTarget=null}updateGuide(t,e){let i=this.guide,s=this.player.pos,r=this.player.camYaw;fn.set(s.x+Math.cos(r)*2.6-Math.sin(r)*3,7.5+Math.sin(e*2)*.25,s.z-Math.sin(r)*2.6-Math.cos(r)*3);let a=this.navTarget;if(a&&this.mode!=="menu"){let l=a.x-s.x,c=a.z-s.z,h=Math.hypot(l,c);if(h>12){let u=Math.min(4,h*.1);fn.x+=l/h*u,fn.z+=c/h*u}}i.position.distanceToSquared(fn)>900&&i.position.copy(fn),i.position.x=qi(i.position.x,fn.x,4,t),i.position.y=qi(i.position.y,fn.y,4,t),i.position.z=qi(i.position.z,fn.z,4,t),i.userData.disc.rotation.z=Math.sin(e*.8)*.1,i.userData.needle.rotation.y=0,i.lookAt(this.camera.position.x,i.position.y,this.camera.position.z),i.userData.disc.rotation.y=-i.rotation.y;let o=this.sky.night;i.userData.light.intensity=2+o*16,i.userData.halo.scale.setScalar(2.4+o*1.4+Math.sin(e*3)*.1)}updateNav(){let t=this.navTarget;if(!t||this.mode==="menu"||this.cine){this.ui.setNav(null);return}let e=this.player.pos,i=t.x-e.x,s=t.z-e.z,r=Math.hypot(i,s);if(r<10){this.ui.setNav(null);return}this.camera.getWorldDirection(Zs),Zs.y=0,Zs.normalize();let a=-Zs.z,o=Zs.x;this.ui.setNav(Math.atan2(i*a+s*o,i*Zs.x+s*Zs.z),r)}frame(t){requestAnimationFrame(u=>this.frame(u));let e=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));this.last=t,this.t+=e,this.frameN++;let i=this.t,s=this.ui,r=this.input;this.resize(),r.frame(e),id.value=i,ed.value=i;let a=(this.mode==="free"||this.mode==="stage")&&!this.cine&&!s.busy;this.mode!=="menu"?this.player.update(e,r,a):this.player.syncVisual(e),this.cine?this.world.focus.copy(this.cine.look):this.world.focus.copy(this.player.pos),this.sky.update(e,this.camera,this.world.focus),this.world.update(e,i),this.stage&&this.stage.update(e,i),this.particles.update(e),this.updatePearls(e,i),this.updateGuide(e,i);for(let u in this.siteMarkers){let d=this.siteMarkers[u];d.visible&&d.userData.m.userData.update(i)}if(this.mode==="free"&&this.updateFree(),this.mode==="free"&&!s.busy&&!this.cine&&r.take("fly")&&this.toggleFalcon(),(this.mode==="free"||this.mode==="stage")&&!s.busy&&!this.cine&&(r.take("pause")?this.openPause():r.take("map")?this.openMap():r.take("journal")&&s.journal()),this.fireworks&&Math.random()<e*3){let u=[16766042,748346,15299419,16777215,8376831],d=on.sa,f=Math.random()*6.28,p=10+Math.random()*30;this.particles.burst(new P(d.light.x+Math.sin(f)*p,30+Math.random()*18,d.light.z+Math.cos(f)*p),u[Math.floor(Math.random()*u.length)],70,9,1.8,.55,3),this.audio.sfx.pop()}if(this.mode==="menu"){let u=i*.04-.3,d=this.world.mapTable,p=this.camera.aspect<.8?70:Math.max(44,64/this.camera.aspect);this.camera.position.set(d.x+Math.sin(u)*p,26+Math.sin(i*.13)*4,d.z+Math.cos(u)*p),this.camera.lookAt(d.x-20,6,d.z)}else this.cine?this.updateCine(e):this.player.updateCamera(e,this.camera);if(this.world.updateLabels(this.camera.position,this.mode!=="menu"),this.updateNav(),this.mode!=="menu"&&this.frameN%4===0&&s.drawMinimap(),this.mode==="stage"&&this._mission&&this.frameN%300===0){let u=this.missionRec(this._mission.id);u.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),this._mission.t0=performance.now(),u.lastPlayedAt=Date.now(),this.persist()}if(this.mode==="free"&&(this.saveT+=e,this.saveT>6)){this.saveT=0;let u=this.player.isFalcon?this.player.anchor:this.player.pos;this.save.pos={x:+u.x.toFixed(1),z:+u.z.toFixed(1),yaw:+(this.player.isFalcon?this.player.anchor.yaw:this.player.yaw).toFixed(2)},this.persist()}let o=this.frameN%10===0?this.world.countryAt(this.player.pos.x,this.player.pos.z):null;o&&(this._coast=1-Jt(-o.coast/80,0,1));let l=this._coast??.5,c=this.player,h=c.isFalcon?Jt((c.pos.y-4)/50,0,1)+Jt(c.speed/85,0,1):0;this.audio.update(e,{night:this.sky.night,coast:Math.max(.5,l)*(1-Jt(h,0,.8)),rain:this.sky.rain,high:h}),this.composer.render(e),r.endFrame()}};var oy=new Sh;oy.init().catch(n=>{console.error(n);let t=document.getElementById("boottxt");t&&(t.textContent="تعذّر تشغيل الرسوم ثلاثية الأبعاد (WebGL) على هذا الجهاز: "+(n&&n.message?n.message:n))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
