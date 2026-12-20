(()=>{var Am=Object.defineProperty;var Rm=(n,t)=>{for(var e in t)Am(n,e,{get:t[e],enumerable:!0})};var ef=0,Zh=1,nf=2;var Es=1,sf=2,Mr=3,ts=0,ei=1,Re=2,Nn=0,Sr=1,yi=2,jh=3,Jh=4,rf=5;var As=100,af=101,of=102,lf=103,cf=104,hf=200,uf=201,df=202,ff=203,Kh=204,Qh=205,pf=206,mf=207,gf=208,xf=209,_f=210,vf=211,yf=212,bf=213,Mf=214,Xo=0,qo=1,$o=2,rr=3,Yo=4,Zo=5,jo=6,Jo=7,tu=0,Sf=1,wf=2,pn=0,Ua=1,Fa=2,Oa=3,Rs=4,za=5,Ba=6,ka=7;var eu=300,Cs=301,wr=302,Al=303,Rl=304,ar=1e3,cn=1001,Ko=1002,Je=1003,Tf=1004;var Ha=1005;var ti=1006,Cl=1007;var Un=1008;var ui=1009,iu=1010,nu=1011,Tr=1012,Pl=1013,Ki=1014,Hi=1015,Ge=1016,Il=1017,Ll=1018,Ps=1020,su=35902,ru=35899,au=1021,ou=1022,Qi=1023,In=1026,Fn=1027,Er=1028,Dl=1029,es=1030,Nl=1031;var Ul=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,Fl=35840,Ol=35841,zl=35842,Bl=35843,kl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,qa=37490,Xl=37491,ql=37808,$l=37809,Yl=37810,Zl=37811,jl=37812,Jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,ic=37818,nc=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,$a=36285,uc=36286;var ta=2300,Qo=2301,Vo=2302,Oh=2303,zh=2400,Bh=2401,kh=2402;var Ef=3200;var dc=0,Af=1,On="",Oe="srgb",ea="srgb-linear",ia="linear",se="srgb";var Wo=7680;var Rf=519,Cf=512,Pf=513,If=514,lu=515,Lf=516,Df=517,cu=518,hu=519,uu=35044,du=35048;var fu="300 es",Bi=2e3,or=2001;function Cm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=na("canvas");return n.style.display="block",n}var fd={},lr=null;function sa(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function Uf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function It(...n){n=Uf(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=Uf(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Zr(...n){let t=n.join(" ");t in fd||(fd[t]=!0,It(...n))}function Ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Of={[Xo]:Xo,[$o]:jo,[Yo]:Yo,[rr]:Zo,[qo]:qo,[jo]:$o,[Jo]:Jo,[Zo]:rr},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,jr=Math.PI/180,cr=180/Math.PI;function zn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Yt(n,t,e){return Math.max(t,Math.min(e,n))}function pu(n,t){return(n%t+t)%t}function Im(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lm(n,t,e){return n!==t?(e-n)/(t-n):0}function Jr(n,t,e){return(1-e)*n+e*t}function Dm(n,t,e,i){return Jr(n,t,1-Math.exp(-e*i))}function Nm(n,t=1){return t-Math.abs(pu(n,t*2)-t)}function Um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Om(n,t){return n+Math.floor(Math.random()*(t-n+1))}function zm(n,t){return n+Math.random()*(t-n)}function Bm(n){return n*(.5-Math.random())}function km(n){n!==void 0&&(pd=n);let t=pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(n){return n*jr}function Gm(n){return n*cr}function Vm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xm(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(n,t){if(t.constructor===Float32Array)return n;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xu(n,t){if(t.constructor===Float32Array)return n;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var pc={DEG2RAD:jr,RAD2DEG:cr,generateUUID:zn,clamp:Yt,euclideanModulo:pu,mapLinear:Im,inverseLerp:Lm,lerp:Jr,damp:Dm,pingpong:Nm,smoothstep:Um,smootherstep:Fm,randInt:Om,randFloat:zm,randFloatSpread:Bm,seededRandom:km,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:mu,setQuaternionFromProperEuler:Xm,normalize:xu,denormalize:gu},Su=class Su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var st=Su,ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wu=class wu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wu.prototype.isVector3=!0;var P=wu,dh=new P,md=new ci,Tu=class Tu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],T=s[2],E=s[5],v=s[8];return r[0]=a*x+o*_+l*T,r[3]=a*m+o*b+l*E,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*T,r[4]=c*m+h*b+u*E,r[7]=c*g+h*y+u*v,r[2]=d*x+f*_+p*T,r[5]=d*m+f*b+p*E,r[8]=d*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tu.prototype.isMatrix3=!0;var Ot=Tu,fh=new Ot,gd=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:se,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var $t=qm();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=na("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pn(e[i]/255)*255):e[i]=Pn(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Ym=0,mh=new P,xi=class n extends hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cn,s=cn,r=ti,a=Un,o=Qi,l=ui,c=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=zn(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=eu;xi.DEFAULT_ANISOTROPY=1;var Eu=class Eu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(g+1)/2,E=(h+d)/4,v=(u+x)/4,w=(p+m)/4;return b>y&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=v/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eu.prototype.isVector4=!0;var ge=Eu,el=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends el{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ra=class extends xi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends xi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var El=class El{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,jm)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Vn.crossVectors(i,Ci),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Vn.crossVectors(i,Ci)),Vn.normalize(),fo.crossVectors(Ci,Vn),s[0]=Vn.x,s[4]=fo.x,s[8]=Ci.x,s[1]=Vn.y,s[5]=fo.y,s[9]=Ci.y,s[2]=Vn.z,s[6]=fo.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],b=i[7],y=i[11],T=i[15],E=s[0],v=s[4],w=s[8],R=s[12],C=s[1],D=s[5],F=s[9],k=s[13],L=s[2],V=s[6],q=s[10],G=s[14],it=s[3],X=s[7],K=s[11],tt=s[15];return r[0]=a*E+o*C+l*L+c*it,r[4]=a*v+o*D+l*V+c*X,r[8]=a*w+o*F+l*q+c*K,r[12]=a*R+o*k+l*G+c*tt,r[1]=h*E+u*C+d*L+f*it,r[5]=h*v+u*D+d*V+f*X,r[9]=h*w+u*F+d*q+f*K,r[13]=h*R+u*k+d*G+f*tt,r[2]=p*E+x*C+m*L+g*it,r[6]=p*v+x*D+m*V+g*X,r[10]=p*w+x*F+m*q+g*K,r[14]=p*R+x*k+m*G+g*tt,r[3]=_*E+b*C+y*L+T*it,r[7]=_*v+b*D+y*V+T*X,r[11]=_*w+b*F+y*q+T*K,r[15]=_*R+b*k+y*G+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,b=o*f-c*u,y=o*d-l*u,T=a*f-c*h,E=a*d-l*h,v=a*u-o*h;return e*(x*_-m*b+g*y)-i*(p*_-m*T+g*E)+s*(p*b-x*T+g*v)-r*(p*y-x*E+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,b=e*l-s*a,y=e*c-r*a,T=i*l-s*o,E=i*c-r*o,v=s*c-r*l,w=h*x-u*p,R=h*m-d*p,C=h*g-f*p,D=u*m-d*x,F=u*g-f*x,k=d*g-f*m,L=_*k-b*F+y*D+T*C-E*R+v*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(o*k-l*F+c*D)*V,t[1]=(s*F-i*k-r*D)*V,t[2]=(x*v-m*E+g*T)*V,t[3]=(d*E-u*v-f*T)*V,t[4]=(l*C-a*k-c*R)*V,t[5]=(e*k-s*C+r*R)*V,t[6]=(m*y-p*v-g*b)*V,t[7]=(h*v-d*y+f*b)*V,t[8]=(a*F-o*C+c*w)*V,t[9]=(i*C-e*F-r*w)*V,t[10]=(p*E-x*y+g*_)*V,t[11]=(u*y-h*E-f*_)*V,t[12]=(o*R-a*D-l*w)*V,t[13]=(e*D-i*R+s*w)*V,t[14]=(x*b-p*T-m*_)*V,t[15]=(h*T-u*b+d*_)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=l*c,b=l*h,y=l*u,T=i.x,E=i.y,v=i.z;return s[0]=(1-(x+g))*T,s[1]=(f+y)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+b)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,u=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Bi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Bi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};El.prototype.isMatrix4=!0;var Zt=El,ks=new P,Xi=new Zt,Zm=new P(0,0,0),jm=new P(1,1,1),Vn=new P,fo=new P,Ci=new P,_d=new Zt,vd=new ci,_i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jm=0,yd=new P,Hs=new ci,wn=new Zt,po=new P,zr=new P,Km=new P,Qm=new ci,bd=new P(1,0,0),Md=new P(0,1,0),Sd=new P(0,0,1),wd={type:"added"},t0={type:"removed"},Gs={type:"childadded",child:null},gh={type:"childremoved",child:null},He=class n extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new _i,i=new ci,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Ot}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(zr,po,this.up):wn.lookAt(po,zr,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(wn),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new P(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},mo={h:0,s:0,l:0};function xh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var at=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=$t.workingColorSpace){if(t=pu(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return $t.workingToColorSpace(oi.copy(this),t),Math.round(Yt(oi.r*255,0,255))*65536+Math.round(Yt(oi.g*255,0,255))*256+Math.round(Yt(oi.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(oi.copy(this),e);let i=oi.r,s=oi.g,r=oi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Oe){$t.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,s=oi.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(mo);let i=Jr(Wn.h,mo.h,e),s=Jr(Wn.s,mo.s,e),r=Jr(Wn.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new at;at.NAMES=zf;var oa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new at(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},la=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new P,Tn=new P,_h=new P,En=new P,Vs=new P,Ws=new P,Td=new P,vh=new P,yh=new P,bh=new P,Mh=new ge,Sh=new ge,wh=new ge,Cn=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qi.subVectors(s,e),Tn.subVectors(i,e),_h.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(Tn),l=qi.dot(_h),c=Tn.dot(Tn),h=Tn.dot(_h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Mh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),Mh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,i,s){return qi.subVectors(i,e),Tn.subVectors(t,e),qi.cross(Tn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),qi.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Ws.subVectors(r,i),vh.subVectors(t,i);let l=Vs.dot(vh),c=Ws.dot(vh);if(l<=0&&c<=0)return e.copy(i);yh.subVectors(t,s);let h=Vs.dot(yh),u=Ws.dot(yh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Vs,a);bh.subVectors(t,r);let f=Vs.dot(bh),p=Ws.dot(bh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ws,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Td.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Td,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),xo.subVectors(this.max,Br),Xs.subVectors(t.a,Br),qs.subVectors(t.b,Br),$s.subVectors(t.c,Br),Xn.subVectors(qs,Xs),qn.subVectors($s,qs),ps.subVectors(Xs,$s);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ps.z,ps.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ps.z,0,-ps.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ps.y,ps.x,0];return!Th(e,Xs,qs,$s,xo)||(e=[1,0,0,0,1,0,0,0,1],!Th(e,Xs,qs,$s,xo))?!1:(_o.crossVectors(Xn,qn),e=[_o.x,_o.y,_o.z],Th(e,Xs,qs,$s,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new P,new P,new P,new P,new P,new P,new P,new P],$i=new P,go=new un,Xs=new P,qs=new P,$s=new P,Xn=new P,qn=new P,ps=new P,Br=new P,xo=new P,_o=new P,ms=new P;function Th(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new P,vo=new st,i0=0,me=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uu,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var ca=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},n0=new un,kr=new P,Eh=new P,dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):n0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Eh)),this.expandByPoint(kr.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,zi=new Zt,Ah=new He,Ys=new P,Pi=new un,Hr=new un,je=new P,oe=class n extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cm(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Pi.min,Hr.min),Pi.expandByPoint(je),je.addVectors(Pi.max,Hr.max),Pi.expandByPoint(je)):(Pi.expandByPoint(Hr.min),Pi.expandByPoint(Hr.max))}Pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)je.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),je.add(Ys)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,d=new P,f=new st,p=new st,x=new st,m=new P,g=new P;function _(R,C,D){c[R]=c[C]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[R].add(m),o[C].add(m),o[D].add(m),l[R].add(g),l[C].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,C=b.length;R<C;++R){let D=b[R],F=D.start,k=D.count;for(let L=F,V=F+k;L<V;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new P,T=new P,E=new P,v=new P;function w(R){E.fromBufferAttribute(s,R),v.copy(E);let C=o[R];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(v,C);let F=T.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,F)}for(let R=0,C=i.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new me(d,h,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uu,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new P,dr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.data.array)}},Rh=new P,r0=new P,a0=new Ot,Yi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rh.subVectors(i,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||a0.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,Zi=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Sr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Qh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new at().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ji=class extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Gr=new P,js=new P,Js=new P,Ks=new st,Vr=new st,Bf=new Zt,yo=new P,Wr=new P,bo=new P,Ad=new st,Ch=new st,Rd=new st,fn=class extends He{constructor(t=new ji){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ua(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new dr(i,3,0,!1)),Zs.setAttribute("uv",new dr(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Bf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Mo(yo.set(-.5,-.5,0),Js,a,js,s,r),Mo(Wr.set(.5,-.5,0),Js,a,js,s,r),Mo(bo.set(.5,.5,0),Js,a,js,s,r),Ad.set(0,0),Ch.set(1,0),Rd.set(1,1);let o=t.ray.intersectTriangle(yo,Wr,bo,!1,Gr);if(o===null&&(Mo(Wr.set(-.5,.5,0),Js,a,js,s,r),Ch.set(0,1),o=t.ray.intersectTriangle(yo,bo,Wr,!1,Gr),o===null))return;let l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:Cn.getInterpolation(Gr,yo,Wr,bo,Ad,Ch,Rd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Mo(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Vr.x=r*Ks.x-s*Ks.y,Vr.y=s*Ks.x+r*Ks.y):Vr.copy(Ks),n.copy(t),n.x+=Vr.x,n.y+=Vr.y,n.applyMatrix4(Bf)}var Rn=new P,Ph=new P,So=new P,wo=new P,fr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ph.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=wo.dot(this.direction),l=-wo.dot(So),c=wo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(So,d),f}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h),v,w,R,C,D,F,k,L,V,q,G,it;if(y>=T&&y>=E?(R=l,F=u,V=p,it=g,l>=0?(v=c,w=h,C=d,D=f,k=x,L=m,q=_,G=b):(v=h,w=c,C=f,D=d,k=m,L=x,q=b,G=_)):T>=E?(R=c,F=d,V=x,it=_,c>=0?(v=h,w=l,C=f,D=u,k=m,L=p,q=b,G=g):(v=l,w=h,C=u,D=f,k=p,L=m,q=g,G=b)):(R=h,F=f,V=m,it=b,h>=0?(v=l,w=c,C=u,D=d,k=p,L=x,q=g,G=_):(v=c,w=l,C=d,D=u,k=x,L=p,q=_,G=g)),R===0)return null;let X=v/R,K=w/R,tt=1/R,At=C-X*F,Bt=D-K*F,Z=k-X*V,vt=L-K*V,St=q-X*it,Lt=G-K*it,yt=St*vt-Lt*Z,Ht=At*Lt-Bt*St,Ne=Z*Bt-vt*At;if(s){if(yt<0||Ht<0||Ne<0)return null}else if((yt<0||Ht<0||Ne<0)&&(yt>0||Ht>0||Ne>0))return null;let Ut=yt+Ht+Ne;if(Ut===0)return null;let le=tt*(yt*F+Ht*V+Ne*it);return(Ut>0?le<0:le>0)?null:this.at(le/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cd=new Zt,gs=new fr,To=new dn,Pd=new P,Eo=new P,Ao=new P,Ro=new P,Ih=new P,Co=new P,Id=new P,Po=new P,qt=class extends He{constructor(t=new oe,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ih.fromBufferAttribute(u,t),a?Co.addScaledVector(Ih,h):Co.addScaledVector(Ih.sub(e),h))}e.add(Co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(To.containsPoint(gs.origin)===!1&&(gs.intersectSphere(To,Pd)===null||gs.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Cd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,T=b;y<T;y+=3){let E=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);s=Io(this,g,t,i,c,h,u,E,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Io(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,T=b;y<T;y+=3){let E=y,v=y+1,w=y+2;s=Io(this,g,t,i,c,h,u,E,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,b=m+1,y=m+2;s=Io(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function l0(n,t,e,i,s,r,a,o){let l;if(t.side===ei?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ts,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Io(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro);let h=l0(n,t,e,i,Eo,Ao,Ro,Id);if(h){let u=new P;Cn.getBarycoord(Id,Eo,Ao,Ro,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Cn.getNormal(Eo,Ao,Ro,d.normal),h.face=d,h.barycoord=u}return h}var _s=class extends xi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Zt,Ld=new Zt,Lo=[],Dd=new un,c0=new Zt,Xr=new qt,qr=new dn,vs=class extends qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qs),Dd.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qs),qr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Ld.multiplyMatrices(i,Qs),Xr.matrixWorld=Ld,Xr.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Er,Hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new dn,h0=new st(.5,.5),Do=new P,Yn=class{constructor(t=new Yi,e=new Yi,i=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-_).normalize(),s[1].setComponents(c+a,f+h,g+p,T+_).normalize(),s[2].setComponents(c+o,f+u,g+x,T+b).normalize(),s[3].setComponents(c-o,f-u,g-x,T-b).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,T-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-y).normalize(),e===Bi)s[5].setComponents(c+l,f+d,g+m,T+y).normalize();else if(e===or)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=h0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new Zt,nl=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Yn),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Zn=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new P,rl=new P,Ud=new Zt,$r=new fr,No=new dn,Lh=new P,Fd=new P,al=class extends He{constructor(t=new oe,e=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Vt(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Ud.copy(s).invert(),$r.copy(t.ray).applyMatrix4(Ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),b=Uo(this,t,$r,l,g,_,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Uo(this,t,$r,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Uo(this,t,$r,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Uo(this,t,$r,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,Lh,Fd)>i)return;Lh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Lh);if(!(c<t.near||c>t.far))return{distance:c,point:Fd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Od=new P,zd=new P,ys=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Od.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Od.distanceTo(zd);t.setAttribute("lineDistance",new Vt(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ol=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new Zt,Hh=new fr,Fo=new dn,Oo=new P,da=class extends He{constructor(t=new oe,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;Bd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(Bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Oo.fromBufferAttribute(u,m),kd(Oo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Oo.fromBufferAttribute(u,p),kd(Oo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(n,t,e,i,s,r,a){let o=Hh.distanceSqToPoint(n);if(o<e){let l=new P;Hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends xi{constructor(t=[],e=Cs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ln=class extends xi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends xi{constructor(t,e,i=Ki,s,r,a,o=Je,l=Je,c,h=In,u=1){if(h!==In&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Dn{constructor(t,e=Ki,i=Cs,s,r,a=Je,o=Je,l,c=In){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vi=class n extends oe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(x,m,g,_,b,y,T,E,v,w,R){let C=y/v,D=T/w,F=y/2,k=T/2,L=E/2,V=v+1,q=w+1,G=0,it=0,X=new P;for(let K=0;K<q;K++){let tt=K*D-k;for(let At=0;At<V;At++){let Bt=At*C-F;X[x]=Bt*_,X[m]=tt*b,X[g]=L,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(At/v),u.push(1-K/w),G+=1}}for(let K=0;K<w;K++)for(let tt=0;tt<v;tt++){let At=d+tt+V*K,Bt=d+tt+V*(K+1),Z=d+(tt+1)+V*(K+1),vt=d+(tt+1)+V*K;l.push(At,Bt,vt),l.push(Bt,Z,vt),it+=6}o.addGroup(f,it,R),f+=it,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class n extends oe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class n extends oe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let y=new P,T=new P,E=0,v=(e-t)/i;for(let w=0;w<=r;w++){let R=[],C=w/r,D=C*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,L=k*l+o,V=Math.sin(L),q=Math.cos(L);T.x=D*V,T.y=-C*i+m,T.z=D*q,u.push(T.x,T.y,T.z),y.set(V,v,q).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-C),R.push(p++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let C=x[R][w],D=x[R+1][w],F=x[R+1][w+1],k=x[R][w+1];(t>0||R!==0)&&(h.push(C,D,k),E+=3),(e>0||R!==r-1)&&(h.push(D,F,k),E+=3)}c.addGroup(g,E,0),g+=E}function b(y){let T=p,E=new st,v=new P,w=0,R=y===!0?t:e,C=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let L=F/s*l+o,V=Math.cos(L),q=Math.sin(L);v.x=R*q,v.y=m*C,v.z=R*V,u.push(v.x,v.y,v.z),d.push(0,C,0),E.x=V*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),p++}for(let F=0;F<s;F++){let k=T+F,L=D+F;y===!0?h.push(L,L+1,k):h.push(L+1,L,k),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ki=class n extends Ji{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class n extends oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new P,y=new P,T=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],y),f(e[E+2],T),l(b,y,T,_)}function l(_,b,y,T){let E=T+1,v=[];for(let w=0;w<=E;w++){v[w]=[];let R=_.clone().lerp(y,w/E),C=b.clone().lerp(y,w/E),D=E-w;for(let F=0;F<=D;F++)F===0&&w===E?v[w][F]=R:v[w][F]=R.clone().lerp(C,F/D)}for(let w=0;w<E;w++)for(let R=0;R<2*(E-w)-1;R++){let C=Math.floor(R/2);R%2===0?(d(v[w][C+1]),d(v[w+1][C]),d(v[w][C])):(d(v[w][C+1]),d(v[w+1][C+1]),d(v[w+1][C]))}}function c(_){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],T=a[_+4],E=Math.max(b,y,T),v=Math.min(b,y,T);E>.9&&v<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new P,b=new P,y=new P,T=new P,E=new st,v=new st,w=new st;for(let R=0,C=0;R<r.length;R+=9,C+=6){_.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),T.copy(_).add(b).add(y).divideScalar(3);let D=m(T);x(E,C+0,_,D),x(v,C+2,b,D),x(w,C+4,y,D)}}function x(_,b,y,T){T<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},xa=class n extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Zt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Ii{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends mr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Hd=new P,Gd=new P,Dh=new _u,Nh=new _u,Uh=new _u,gr=class extends Ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Nh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Uh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Dh.calc(l),Nh.calc(l),Uh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function u0(n,t){let e=1-n;return e*e*t}function d0(n,t){return 2*(1-n)*n*t}function f0(n,t){return n*n*t}function Kr(n,t,e,i){return u0(n,t)+d0(n,e)+f0(n,i)}function p0(n,t){let e=1-n;return e*e*e*t}function m0(n,t){let e=1-n;return 3*e*e*n*t}function g0(n,t){return 3*(1-n)*n*n*t}function x0(n,t){return n*n*n*t}function Qr(n,t,e,i,s){return p0(n,t)+m0(n,e)+g0(n,i)+x0(n,s)}var _a=class extends Ii{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Ii{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Ii{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Ii{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ii{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Ii{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y),Kr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Vd(o,l.x,c.x,h.x,u.x),Vd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Wd=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:gr,CubicBezierCurve:_a,CubicBezierCurve3:cl,EllipseCurve:mr,LineCurve:va,LineCurve3:hl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:ul,SplineCurve:ba}),dl=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Wd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new va(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ya(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new _a(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new mr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xr=class extends Ma{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function _0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=S0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Sa(r,a,e,o,l,c,0),a}function kf(n,t,e,i,s){let r;if(s===N0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Xd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Xd(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(Ta(r),r=r.next),r}function Ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_r(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&R0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?y0(n,i,s,r):v0(n)){t.push(l.i,n.i,c.i),Ta(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=b0(Ms(n),t),Sa(n,t,e,i,s,r,2)):a===2&&M0(n,t,e,i,s,r):Sa(Ms(n),t,e,i,s,r,1);break}}}function v0(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Yr(s,o,r,l,a,c,p.x,p.y)&&Ee(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Gh(f,p,t,e,i),_=Gh(x,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Yr(o,h,l,u,c,d,b.x,b.y)&&Ee(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Yr(o,h,l,u,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Yr(o,h,l,u,c,d,b.x,b.y)&&Ee(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Yr(o,h,l,u,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function b0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!_r(i,s)&&Gf(i,e,e.next,s)&&wa(i,s)&&wa(s,i)&&(t.push(i.i,e.i,s.i),Ta(e),Ta(e.next),e=n=s),e=e.next}while(e!==n);return Ms(e)}function M0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I0(a,o)){let l=Vf(a,o);a=Ms(a,a.next),l=Ms(l,l.next),Sa(a,t,e,i,s,r,0),Sa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function S0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=kf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(P0(c))}s.sort(w0);for(let r=0;r<s.length;r++)e=T0(s[r],e);return e}function w0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function T0(n,t){let e=E0(n,t);if(!e)return t;let i=Vf(e,n);return Ms(i,i.next),Ms(e,e.next)}function E0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(_r(n,e))return e;do{if(_r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Hf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);wa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&A0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function A0(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function R0(n,t,e,i){let s=n;do s.z===0&&(s.z=Gh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Gh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function P0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Hf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Yr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Hf(n,t,e,i,s,r,a,o)}function I0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!L0(n,t)&&(wa(n,t)&&wa(t,n)&&D0(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||_r(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _r(n,t){return n.x===t.x&&n.y===t.y}function Gf(n,t,e,i){let s=Bo(Ee(n,t,e)),r=Bo(Ee(n,t,i)),a=Bo(Ee(e,i,n)),o=Bo(Ee(e,i,t));return!!(s!==r&&a!==o||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||a===0&&zo(e,n,i)||o===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bo(n){return n>0?1:n<0?-1:0}function L0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Gf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wa(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function D0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vf(n,t){let e=Vh(n.i,n.x,n.y),i=Vh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Xd(n,t,e,i){let s=Vh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Wh=class{static triangulate(t,e,i=2){return _0(t,e,i)}},sr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];qd(t),$d(i,t);let a=t.length;e.forEach(qd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$d(i,e[l]);let o=Wh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $d(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ea=class n extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var wi=class n extends oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;f.push(b,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ss=class n extends oe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,p=new st;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,b=_,y=_+i+1,T=_+i+2,E=_+1;o.push(b,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Aa=class n extends oe{constructor(t=new xr([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;sr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];sr.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=sr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],b=_[0]+u,y=_[1]+u,T=_[2]+u;i.push(b,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return U0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function U0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var jn=class n extends oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],b=g/i,y=a+b*o,T=t*Math.cos(y),E=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let R=w/e,C=s+R*r;u.x=-E*Math.cos(C),u.y=T,u.z=E*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-b),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&f.push(b,y,E),(g!==i-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ra=class n extends oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yd(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function di(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function F0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Bn={clone:Is,merge:di},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=F0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vr=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fl=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends Jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,o=2*e-i;break;case kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=t,l=2*i-e;break;case kh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+b*a[l+T]+y*a[u+T];return r}},gl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends Jn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],b=u[g+1],y=t*d+p*2,T=h[y],E=h[y+1],v=k0(i,e,_,T,s);r[p]=Wf(v,x,b,E,m)}return r}};function Wf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function B0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function k0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Wf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=B0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ko(t.settings)&&(i.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ko(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ko(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function jd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Qo;var Kn=class extends Li{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=ta;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="color";var yl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="number";var bl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Li{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ta;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pa=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fh=new Zt,Jd=new P,Kd=new P,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new P,Go=new ci,ln=new P,La=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Go,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ho,Go,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$n=new P,Qd=new st,tf=new st,li=class extends La{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tf),e.subVectors(tf,Qd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xh=class extends Ia{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends yr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ts=class extends La{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qh=class extends Ia{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,ir=1,br=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new li(er,ir,t,e);s.layers=this.layers,this.add(s);let r=new li(er,ir,t,e);r.layers=this.layers,this.add(r);let a=new li(er,ir,t,e);a.layers=this.layers,this.add(a);let o=new li(er,ir,t,e);o.layers=this.layers,this.add(o);let l=new li(er,ir,t,e);l.layers=this.layers,this.add(l);let c=new li(er,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Tl=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=H0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function H0(){this._document.hidden===!1&&this.reset()}var yu="\\[\\]\\.:\\/",G0=new RegExp("["+yu+"]","g"),bu="[^"+yu+"]",V0="[^"+yu.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",bu),X0=/(WCOD+)?/.source.replace("WCOD",V0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Y0=new RegExp("^"+W0+X0+q0+$0+"$"),Z0=["material","materials","bones","map"],$h=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){let e=Y0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=$h;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);var Au=class Au{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Au.prototype.isMatrix2=!0;var Yh=Au;function Mu(n,t,e,i){let s=j0(i);switch(e){case au:return n*t;case Er:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case es:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case zl:return Math.max(n,8)*Math.max(t,8)/2;case kl:case Hl:case Vl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:case qa:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(n){switch(n){case ui:case iu:return{byteLength:1,components:1};case Tr:case nu:case Ge:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Ki:case Pl:case Hi:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function eg(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:ig,alphahash_pars_fragment:ng,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:yg,color_fragment:bg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:wg,common:Tg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:$g,envmap_vertex:Og,fog_vertex:zg,fog_pars_vertex:Bg,fog_fragment:kg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:jg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Qg,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:ix,lightprobes_pars_fragment:nx,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:ox,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:fx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:_x,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:bx,normal_pars_vertex:Mx,normal_vertex:Sx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:zx,shadowmap_vertex:Bx,shadowmask_pars_fragment:kx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:Xx,specularmap_pars_fragment:qx,tonemapping_fragment:$x,tonemapping_pars_fragment:Yx,transmission_fragment:Zx,transmission_pars_fragment:jx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:Qx,worldpos_vertex:t1,background_vert:e1,background_frag:i1,backgroundCube_vert:n1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:a1,depth_vert:o1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:v1,meshmatcap_frag:y1,meshnormal_vert:b1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:E1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:I1,shadow_frag:L1,sprite_vert:D1,sprite_frag:N1},_t={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},gn={basic:{uniforms:di([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:di([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:di([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:di([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:di([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new at(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:di([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:di([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:di([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:di([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:di([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:di([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:di([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:di([_t.lights,_t.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};gn.physical={uniforms:di([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var mc={r:0,b:0,g:0},U1=new Zt,pp=new Ot;pp.set(-1,0,0,0,1,0,0,0,1);function F1(n,t,e,i,s,r){let a=new at(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(_){let b=!1,y=f(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,b){let y=f(b);y&&y.isCubeTexture?(c===void 0&&(c=new qt(new vi(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Is(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=$t.getTransfer(y.colorSpace)!==se,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qt(new wi(2,2),new ye({name:"BackgroundMaterial",uniforms:Is(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$t.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(mc,vu(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function O1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,F,k,L,V){let q=!1,G=u(D,L,k,F);r!==G&&(r=G,c(r.object)),q=f(D,L,k,V),q&&p(D,L,k,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(D,F,k,L),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,F,k,L){let V=L.wireframe===!0,q=i[F.id];q===void 0&&(q={},i[F.id]=q);let G=D.isInstancedMesh===!0?D.id:0,it=q[G];it===void 0&&(it={},q[G]=it);let X=it[k.id];X===void 0&&(X={},it[k.id]=X);let K=X[V];return K===void 0&&(K=d(l()),X[V]=K),K}function d(D){let F=[],k=[],L=[];for(let V=0;V<e;V++)F[V]=0,k[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,F,k,L){let V=r.attributes,q=F.attributes,G=0,it=k.getAttributes();for(let X in it)if(it[X].location>=0){let tt=V[X],At=q[X];if(At===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),tt===void 0||tt.attribute!==At||At&&tt.data!==At.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(D,F,k,L){let V={},q=F.attributes,G=0,it=k.getAttributes();for(let X in it)if(it[X].location>=0){let tt=q[X];tt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let At={};At.attribute=tt,tt&&tt.data&&(At.data=tt.data),V[X]=At,G++}r.attributes=V,r.attributesNum=G,r.index=L}function x(){let D=r.newAttributes;for(let F=0,k=D.length;F<k;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let k=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;k[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),V[D]!==F&&(n.vertexAttribDivisor(D,F),V[D]=F)}function _(){let D=r.newAttributes,F=r.enabledAttributes;for(let k=0,L=F.length;k<L;k++)F[k]!==D[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function b(D,F,k,L,V,q,G){G===!0?n.vertexAttribIPointer(D,F,k,V,q):n.vertexAttribPointer(D,F,k,L,V,q)}function y(D,F,k,L){x();let V=L.attributes,q=k.getAttributes(),G=F.defaultAttributeValues;for(let it in q){let X=q[it];if(X.location>=0){let K=V[it];if(K===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let tt=K.normalized,At=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let Z=Bt.buffer,vt=Bt.type,St=Bt.bytesPerElement,Lt=vt===n.INT||vt===n.UNSIGNED_INT||K.gpuType===Pl;if(K.isInterleavedBufferAttribute){let yt=K.data,Ht=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ne=K.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)g(X.location+Ut,yt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ut=0;Ut<X.locationSize;Ut++)b(X.location+Ut,At/X.locationSize,vt,tt,Ht*St,(Ne+At/X.locationSize*Ut)*St,Lt)}else{if(K.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt,K.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let yt=0;yt<X.locationSize;yt++)b(X.location+yt,At/X.locationSize,vt,tt,At*St,At/X.locationSize*yt*St,Lt)}}else if(G!==void 0){let tt=G[it];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(X.location,tt);break;case 3:n.vertexAttrib3fv(X.location,tt);break;case 4:n.vertexAttrib4fv(X.location,tt);break;default:n.vertexAttrib1fv(X.location,tt)}}}}_()}function T(){R();for(let D in i){let F=i[D];for(let k in F){let L=F[k];for(let V in L){let q=L[V];for(let G in q)h(q[G].object),delete q[G];delete L[V]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let k in F){let L=F[k];for(let V in L){let q=L[V];for(let G in q)h(q[G].object),delete q[G];delete L[V]}}delete i[D.id]}function v(D){for(let F in i){let k=i[F];for(let L in k){let V=k[L];if(V[D.id]===void 0)continue;let q=V[D.id];for(let G in q)h(q[G].object),delete q[G];delete V[D.id]}}}function w(D){for(let F in i){let k=i[F],L=D.isInstancedMesh===!0?D.id:0,V=k[L];if(V!==void 0){for(let q in V){let G=V[q];for(let it in G)h(G[it].object),delete G[it];delete V[q]}delete k[L],Object.keys(k).length===0&&delete i[F]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function z1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Qi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ui&&v!==Hi&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:E}}function k1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Yi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,b=_*4,y=g.clippingState||null;l.value=y,y=h(p,d,b,f);for(let T=0;T!==b;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ja=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Nn});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=ti),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},qf=256,H1=3,G1=20,mp=256,gp=16,V1=3,W1=new P,X1=new at,xc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new br(1,10,null),this._boxMesh=new qt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=W1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(X1));let m=new br(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,mu(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===wr?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$f(t,!1,!1),i=Math.log2(t)-H1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$f(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=$1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function $f(n,t,e){return new ja(n,{minFilter:Un,generateMipmaps:t,type:Ge,colorSpace:ea,depthBuffer:e})}function Ja(n,t,e){return new ye({name:n,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:ei,blending:Nn,depthTest:!1,depthWrite:!1})}function q1(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function $1(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function Y1(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Yf(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Al||f===Rl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ja(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Al||f===Rl,x=f===Cs||f===wr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new xc(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new xc(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Al?d.mapping=Cs:f===Rl&&(d.mapping=wr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function j1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?ha:ca,y=new b(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,R=0;w<_;w+=3){let C=v[w+0],D=v[w+1],F=v[w+2];T[R++]=C,T[R++]=D,T[R++]=D,T[R++]=F,T[R++]=F,T[R++]=C}}else{g=m.version;for(let v=0,w=0;v<_;v+=3){let R=v+0,C=v+1,D=v+2;T[w++]=R,T[w++]=C,T[w++]=C,T[w++]=D,T[w++]=D,T[w++]=R}}y.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function K1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*T*4*u),v=new ra(E,y,T,u);v.type=Hi,v.needsUpdate=!0;let w=b*4;for(let C=0;C<u;C++){let D=m[C],F=g[C],k=_[C],L=y*T*4*C;for(let V=0;V<D.count;V++){let q=V*w;f===!0&&(s.fromBufferAttribute(D,V),E[L+q+0]=s.x,E[L+q+1]=s.y,E[L+q+2]=s.z,E[L+q+3]=0),p===!0&&(s.fromBufferAttribute(F,V),E[L+q+4]=s.x,E[L+q+5]=s.y,E[L+q+6]=s.z,E[L+q+7]=0),x===!0&&(s.fromBufferAttribute(k,V),E[L+q+8]=s.x,E[L+q+9]=s.y,E[L+q+10]=s.z,E[L+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new st(y,T)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function e_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i_={[Ua]:"LINEAR_TONE_MAPPING",[Fa]:"REINHARD_TONE_MAPPING",[Oa]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[ka]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function n_(n,t,e,i,s,r){let a=new Ie(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new oe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new Ts(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,b=[],y=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<b.length;v++){let w=b[v];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let E=a.width,v=a.height;b.length>0&&o===null&&(o=new Ie(E,v,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(E,v,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Dn(E,v),r===!0&&(c.format=Fn,c.type=Ps)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(E,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===pn&&b.length===0)return!1;if(_=E,E!==null){let v=E.width,w=E.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=pn,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=g,m=!0;let v=a,w=o;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(T,w,v,E),C.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},$t.getTransfer(p)===se&&(u.defines.SRGB_TRANSFER="");let R=i_[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var xp=new xi,_p=new Dn(1,1),vp=new pa(1),yp=new ra,bp=new il,Mp=new fa,jf=[],Jf=[],Kf=new Float32Array(16),Qf=new Float32Array(9),tp=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vc(n,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),We(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),We(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),We(e,i)}}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function yc(n){return n.version===0&&(n.compareFunction=hu,n.needsUpdate=!0),n}function v_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yc(_p):r=xp,e.setTexture2D(t||r,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bp,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yc(vp):r=Mp,e.setTextureCube(t||r,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yp,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return M_}}function w_(n,t){n.uniform1fv(this.addr,t)}function T_(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function E_(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function R_(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C_(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I_(n,t){n.uniform1iv(this.addr,t)}function L_(n,t){n.uniform2iv(this.addr,t)}function D_(n,t){n.uniform3iv(this.addr,t)}function N_(n,t){n.uniform4iv(this.addr,t)}function U_(n,t){n.uniform1uiv(this.addr,t)}function F_(n,t){n.uniform2uiv(this.addr,t)}function O_(n,t){n.uniform3uiv(this.addr,t)}function z_(n,t){n.uniform4uiv(this.addr,t)}function B_(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yc(_p):a=xp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bp,r[a])}function H_(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yc(vp):a=Mp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yp,r[a])}function V_(n){switch(n){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}var Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function W_(n,t,e){let i=n.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),a=Ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ep(e,c===void 0?new Pu(o,n,t):new Iu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Lu(o),ep(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ip(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var X_=37297,q_=0;function $_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var np=new Ot;function Y_(n){$t._getMatrix(np,$t.workingColorSpace,n);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$_(n.getShaderSource(t),o)}else return r}function Z_(n,t){let e=Y_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[Ua]:"Linear",[Fa]:"Reinhard",[Oa]:"Cineon",[Rs]:"ACESFilmic",[Ba]:"AgX",[ka]:"Neutral",[za]:"Custom"};function J_(n,t){let e=j_[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new P;function K_(){$t.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function tv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ev(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Za(n){return n!==""}function rp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(iv,nv)}function nv(n,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(sv,rv)}function rv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var av={[Es]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function ov(n){return av[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lv={[wr]:"ENVMAP_MODE_REFRACTION"};function cv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hv={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function uv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hv[n.combine]||"ENVMAP_BLENDING_NONE"}function dv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cv(e),u=uv(e),d=Q_(e),f=tv(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),m.length>0&&(m+=`
`)):(x=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==pn?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=Du(a),a=rp(a,e),a=ap(a,e),o=Du(o),o=rp(o,e),o=ap(o,e),a=op(a),o=op(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,b=g+m+o,y=ip(s,s.VERTEX_SHADER,_),T=ip(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(T)||"",L=D.trim(),V=F.trim(),q=k.trim(),G=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,T);else{let X=sp(s,y,"vertex"),K=sp(s,T,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+X+`
`+K)}else L!==""?It("WebGLProgram: Program Info Log:",L):(V===""||q==="")&&(it=!1);it&&(C.diagnostics={runnable:G,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new Ar(s,p),w=ev(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,X_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var fv=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uu(t),e.set(t,i)),i}},Uu=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function pv(n){return n===es||n===qa||n===$a}function mv(n,t,e,i,s,r){let a=new aa,o=new Nu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,R,C,D,F){let k=C.fog,L=D.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,q),it=d[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=K!==void 0?K.length:0,At=0;L.morphAttributes.position!==void 0&&(At=1),L.morphAttributes.normal!==void 0&&(At=2),L.morphAttributes.color!==void 0&&(At=3);let Bt,Z,vt,St;if(it){let xt=gn[it];Bt=xt.vertexShader,Z=xt.fragmentShader}else{Bt=v.vertexShader,Z=v.fragmentShader;let xt=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,xt,ce),vt=xt.id,St=ce.id}let Lt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Ut=!!v.map,le=!!v.matcap,de=!!G,jt=de&&G.isPMREMTexture===!0,Ke=!!v.aoMap,Be=!!v.lightMap,Si=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,on=!!v.displacementMap,$e=!!v.emissiveMap,Ni=!!v.metalnessMap,Ui=!!v.roughnessMap,Fi=v.anisotropy>0,U=v.clearcoat>0,Oi=v.diffuseRoughness>0,be=v.dispersion>0,Me=v.retroreflectivity>0,mt=v.iridescence>0,ke=v.sheen>0,Dt=v.transmission>0,zt=Fi&&!!v.anisotropyMap,A=U&&!!v.clearcoatMap,M=U&&!!v.clearcoatNormalMap,z=U&&!!v.clearcoatRoughnessMap,et=Oi&&!!v.diffuseRoughnessMap,J=mt&&!!v.iridescenceMap,ot=mt&&!!v.iridescenceThicknessMap,dt=ke&&!!v.sheenColorMap,$=ke&&!!v.sheenRoughnessMap,Y=!!v.specularMap,ct=!!v.specularColorMap,I=!!v.specularIntensityMap,j=Dt&&!!v.transmissionMap,W=Dt&&!!v.thicknessMap,ht=!!v.gradientMap,rt=!!v.alphaMap,lt=v.alphaTest>0,Ct=!!v.alphaHash,Wt=!!v.extensions,nt=pn;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let Pt=jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Gt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Bt,fragmentShader:Z,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:le,envMap:de,envMapMode:de&&G.mapping,envMapPMREM:jt,envMapMaxLod:jt?Pt.length-1:null,envMapSize:jt?Pt[0].width:null,aoMap:Ke,lightMap:Be,bumpMap:Si,normalMap:we,displacementMap:on,emissiveMap:$e,normalMapObjectSpace:we&&v.normalMapType===Af,normalMapTangentSpace:we&&v.normalMapType===dc,packedNormalMap:we&&v.normalMapType===dc&&pv(v.normalMap.format),metalnessMap:Ni,roughnessMap:Ui,anisotropy:Fi,anisotropyMap:zt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:Oi,diffuseRoughnessMap:et,dispersion:be,retroreflection:Me,iridescence:mt,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:ke,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:Y,specularColorMap:ct,specularIntensityMap:I,transmission:Dt,transmissionMap:j,thicknessMap:W,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:Ct,combine:v.combine,mapUv:Ut&&f(v.map.channel),aoMapUv:Ke&&f(v.aoMap.channel),lightMapUv:Be&&f(v.lightMap.channel),bumpMapUv:Si&&f(v.bumpMap.channel),normalMapUv:we&&f(v.normalMap.channel),displacementMapUv:on&&f(v.displacementMap.channel),emissiveMapUv:$e&&f(v.emissiveMap.channel),metalnessMapUv:Ni&&f(v.metalnessMap.channel),roughnessMapUv:Ui&&f(v.roughnessMap.channel),anisotropyMapUv:zt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:Y&&f(v.specularMap.channel),specularColorMapUv:ct&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:W&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||Fi),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ut||rt),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&$t.getTransfer(v.map.colorSpace)===se,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&$t.getTransfer(v.emissiveMap.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Re,flipSided:v.side===ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=d[v.type],R;if(w){let C=gn[w];R=Bn.clone(C.uniforms)}else R=v.uniforms;return R}function b(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new dv(n,w,v,s),c.push(R),h.set(w,R)),R}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function gv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(d,f,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||xv),i.length>1&&i.sort(f||cp),s.length>1&&s.sort(f||cp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _v(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hp,n.set(i,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new at};break;case"SpotLight":e={position:new P,direction:new P,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function yv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var bv=0;function Mv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sv(n){let t=new vv,e=yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Zt,a=new Zt;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,b=0,y=0,T=0,E=0,v=0,w=0,R=0,C=0;c.sort(Mv);for(let F=0,k=c.length;F<k;F++){let L=c[F],V=L.color,q=L.intensity,G=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*q,u+=V.g*q,d+=V.b*q;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],q);C++}else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=it;let At=K.getViewportCount();for(let Bt=0;Bt<At;Bt++)i.sunShadowMatrix[x+Bt]=K.getMatrix(Bt),i.sunShadowCascade[x+Bt]=K._cascadeData[Bt];x+=At,p++}i.sun[f]=X,f++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=X,m++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(V).multiplyScalar(q),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;let K=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,K.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[_]=K.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=it,v++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(V).multiplyScalar(q),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=X,b++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let K=L.shadow,tt=e.get(L);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(q),X.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==b||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=b,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=C,i.version=bv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function up(n){let t=new Sv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new up(n),t.set(s,[o])):r>=a.length?(o=new up(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Av=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Rv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],dp=new Zt,Ya=new P,Cu=new P;function Cv(n,t,e){let i=new Yn,s=new st,r=new st,a=new ge,o=new fl,l=new pl,c={},h=e.maxTextureSize,u={[ts]:ei,[ei]:ts,[Re]:Re},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Tv,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(E,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===sf&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Nn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=E.length;L<V;L++){let q=E[L],G=q.shadow;if(G===void 0){It("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Mr){if(q.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ie(s.x,s.y,{format:es,type:Ge,minFilter:ti,magFilter:ti,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Dn(s.x,s.y,Hi),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=In,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je}else q.isPointLight?(G.map=new ja(s.x),G.map.depthTexture=new pa(s.x,Ki)):(G.map=new Ie(s.x,s.y),G.map.depthTexture=new Dn(s.x,s.y,Ki)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=In,this.type===Es?(G.map.depthTexture.compareFunction=X?cu:lu,G.map.depthTexture.minFilter=ti,G.map.depthTexture.magFilter=ti):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,w);let tt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let At=0;At<K;At++){let Bt=G.getCamera(At);if(q.isPointLight){let Z=G.camera,vt=G.matrix,St=q.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),Ya.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Ya),Cu.copy(Z.position),Cu.add(Av[At]),Z.up.copy(Rv[At]),Z.lookAt(Cu),Z.updateMatrixWorld(),vt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),dp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(dp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,At),n.clear();else{At===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(At);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}i=G.getFrustum(At),y(v,w,Bt,q,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Mr&&_(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,C,D)};function _(E,v){let w=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ie(s.x,s.y,{format:es,type:Ge}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,w,f,x,null)}function b(E,v,w,R){let C=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,k=v.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let V=L[k];V===void 0&&(V=C.clone(),L[k]=V,v.addEventListener("dispose",T)),C=V}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Mr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=w}return C}function y(E,v,w,R,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Mr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=t.update(E),V=E.material;if(Array.isArray(V)){let q=L.groups;for(let G=0,it=q.length;G<it;G++){let X=q[G],K=V[X.materialIndex];if(K&&K.visible){let tt=b(E,K,R,D);E.onBeforeShadow(n,E,v,w,L,tt,X),n.renderBufferDirect(w,null,L,tt,E,X),E.onAfterShadow(n,E,v,w,L,tt,X)}}}else if(V.visible){let q=b(E,V,R,D);E.onBeforeShadow(n,E,v,w,L,q,null),n.renderBufferDirect(w,null,L,q,E,null),E.onAfterShadow(n,E,v,w,L,q,null)}}let k=E.children;for(let L=0,V=k.length;L<V;L++)y(k[L],v,w,R,C,D)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let R=c[w],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Pv(n,t){function e(){let I=!1,j=new ge,W=null,ht=new ge(0,0,0,0);return{setMask:function(rt){W!==rt&&!I&&(n.colorMask(rt,rt,rt,rt),W=rt)},setLocked:function(rt){I=rt},setClear:function(rt,lt,Ct,Wt,nt){nt===!0&&(rt*=Wt,lt*=Wt,Ct*=Wt),j.set(rt,lt,Ct,Wt),ht.equals(j)===!1&&(n.clearColor(rt,lt,Ct,Wt),ht.copy(j))},reset:function(){I=!1,W=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,W=null,ht=null,rt=null;return{setReversed:function(lt){if(j!==lt){let Ct=t.get("EXT_clip_control");lt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),j=lt;let Wt=rt;rt=null,this.setClear(Wt)}},getReversed:function(){return j},setTest:function(lt){lt?yt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(lt){W!==lt&&!I&&(n.depthMask(lt),W=lt)},setFunc:function(lt){if(j&&(lt=Of[lt]),ht!==lt){switch(lt){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=lt}},setLocked:function(lt){I=lt},setClear:function(lt){rt!==lt&&(rt=lt,j&&(lt=1-lt),n.clearDepth(lt))},reset:function(){I=!1,W=null,ht=null,rt=null,j=!1}}}function s(){let I=!1,j=null,W=null,ht=null,rt=null,lt=null,Ct=null,Wt=null,nt=null;return{setTest:function(Pt){I||(Pt?yt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!I&&(n.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Gt,xt){(W!==Pt||ht!==Gt||rt!==xt)&&(n.stencilFunc(Pt,Gt,xt),W=Pt,ht=Gt,rt=xt)},setOp:function(Pt,Gt,xt){(lt!==Pt||Ct!==Gt||Wt!==xt)&&(n.stencilOp(Pt,Gt,xt),lt=Pt,Ct=Gt,Wt=xt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){nt!==Pt&&(n.clearStencil(Pt),nt=Pt)},reset:function(){I=!1,j=null,W=null,ht=null,rt=null,lt=null,Ct=null,Wt=null,nt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,y=null,T=null,E=null,v=null,w=new at(0,0,0),R=0,C=!1,D=null,F=null,k=null,L=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=it>=2);let K=null,tt={},At=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),Z=new ge().fromArray(At),vt=new ge().fromArray(Bt);function St(I,j,W,ht){let rt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(I,lt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<W;Ct++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(j+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return lt}let Lt={};Lt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(rr),Si(!1),we(Zh),yt(n.CULL_FACE),Ke(Nn);function yt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ht(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ne(I,j){return d[I]!==j?(n.bindFramebuffer(I,j),d[I]=j,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ut(I,j){let W=p,ht=!1;if(I){W=f.get(j),W===void 0&&(W=[],f.set(j,W));let rt=I.textures;if(W.length!==rt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Ct=rt.length;lt<Ct;lt++)W[lt]=n.COLOR_ATTACHMENT0+lt;W.length=rt.length,ht=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,ht=!0);ht&&n.drawBuffers(W)}function le(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let de={[As]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[of]:n.FUNC_REVERSE_SUBTRACT};de[lf]=n.MIN,de[cf]=n.MAX;let jt={[hf]:n.ZERO,[uf]:n.ONE,[df]:n.SRC_COLOR,[Kh]:n.SRC_ALPHA,[_f]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[ff]:n.ONE_MINUS_SRC_COLOR,[Qh]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[vf]:n.CONSTANT_COLOR,[yf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(I,j,W,ht,rt,lt,Ct,Wt,nt,Pt){if(I===Nn){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),I!==rf){if(I!==g||Pt!==C){if((_!==As||T!==As)&&(n.blendEquation(n.FUNC_ADD),_=As,T=As),Pt)switch(I){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",I);break}else switch(I){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",I);break}b=null,y=null,E=null,v=null,w.set(0,0,0),R=0,g=I,C=Pt}return}rt=rt||j,lt=lt||W,Ct=Ct||ht,(j!==_||rt!==T)&&(n.blendEquationSeparate(de[j],de[rt]),_=j,T=rt),(W!==b||ht!==y||lt!==E||Ct!==v)&&(n.blendFuncSeparate(jt[W],jt[ht],jt[lt],jt[Ct]),b=W,y=ht,E=lt,v=Ct),(Wt.equals(w)===!1||nt!==R)&&(n.blendColor(Wt.r,Wt.g,Wt.b,nt),w.copy(Wt),R=nt),g=I,C=!1}function Be(I,j){I.side===Re?Ht(n.CULL_FACE):yt(n.CULL_FACE);let W=I.side===ei;j&&(W=!W),Si(W),I.blending===Sr&&I.transparent===!1?Ke(Nn):Ke(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Si(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function we(I){I!==ef?(yt(n.CULL_FACE),I!==F&&(I===Zh?n.cullFace(n.BACK):I===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),F=I}function on(I){I!==k&&(G&&n.lineWidth(I),k=I)}function $e(I,j,W){I?(yt(n.POLYGON_OFFSET_FILL),(L!==j||V!==W)&&(L=j,V=W,a.getReversed()&&(j=-j,W=-W),n.polygonOffset(j,W))):Ht(n.POLYGON_OFFSET_FILL)}function Ni(I){I?yt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Ui(I){I===void 0&&(I=n.TEXTURE0+q-1),K!==I&&(n.activeTexture(I),K=I)}function Fi(I,j,W){W===void 0&&(K===null?W=n.TEXTURE0+q-1:W=K);let ht=tt[W];ht===void 0&&(ht={type:void 0,texture:void 0},tt[W]=ht),(ht.type!==I||ht.texture!==j)&&(K!==W&&(n.activeTexture(W),K=W),n.bindTexture(I,j||Lt[I]),ht.type=I,ht.texture=j)}function U(){let I=tt[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Oi(){try{n.compressedTexImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function be(){try{n.compressedTexImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Me(){try{n.texSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function mt(){try{n.texSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function zt(){try{n.texStorage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function M(){try{n.texImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function z(){try{n.texImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function et(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function J(I,j){u[I]!==j&&(n.pixelStorei(I,j),u[I]=j)}function ot(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function dt(I){vt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function $(I,j){let W=c.get(j);W===void 0&&(W=new WeakMap,c.set(j,W));let ht=W.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ht,ht),W.set(I,ht))}function Y(I,j,W){let rt=c.get(j).get(I);l[rt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,W),l[rt]=W)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,y=null,T=null,E=null,v=null,w=new at(0,0,0),R=0,C=!1,D=null,F=null,k=null,L=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ht,bindFramebuffer:Ne,drawBuffers:Ut,useProgram:le,setBlending:Ke,setMaterial:Be,setFlipSided:Si,setCullFace:we,setLineWidth:on,setPolygonOffset:$e,setScissorTest:Ni,activeTexture:Ui,bindTexture:Fi,unbindTexture:U,compressedTexImage2D:Oi,compressedTexImage3D:be,texImage2D:M,texImage3D:z,pixelStorei:J,getParameter:et,updateUBOMapping:$,uniformBlockBinding:Y,texStorage2D:zt,texStorage3D:A,texSubImage2D:Me,texSubImage3D:mt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Dt,scissor:ot,viewport:dt,reset:ct}}function Iv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):na("canvas")}function _(A,M,z){let et=1,J=zt(A);if((J.width>z||J.height>z)&&(et=z/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(et*J.width),dt=Math.floor(et*J.height);d===void 0&&(d=g(ot,dt));let $=M?g(ot,dt):d;return $.width=ot,$.height=dt,$.getContext("2d").drawImage(A,0,0,ot,dt),It("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+dt+")."),$}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function b(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,M,z,et,J,ot=!1){if(A!==null){if(n[A]!==void 0)return n[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8),z===n.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),z===n.SHORT&&dt&&($=dt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),M===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8),z===n.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),z===n.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),z===n.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let Y=ot?ia:$t.getTransfer(J);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Y===se?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),z===n.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(A,M){let z;return A?M===null||M===Ki||M===Ps?z=n.DEPTH24_STENCIL8:M===Hi?z=n.DEPTH32F_STENCIL8:M===Tr&&(z=n.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Ps?z=n.DEPTH_COMPONENT24:M===Hi?z=n.DEPTH_COMPONENT32F:M===Tr&&(z=n.DEPTH_COMPONENT16),z}function w(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Je&&A.minFilter!==ti?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){let M=new WeakRef(A);i.get(A).__ref=M,p.add(M),x.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(A){k(A.target)}function F(A){L(A.target)}function k(A){A.removeEventListener("dispose",D),C(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",F),C(A),it(A)}function V(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):k(M))}p.clear(),u.clear()}function q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let z=A.source,et=f.get(z);if(et){let J=et[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(A),Object.keys(et).length===0&&f.delete(z)}i.remove(A)}function G(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let z=A.source,et=f.get(z);delete et[M.__cacheKey],a.memory.textures--}function it(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&k(z),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ot=0;ot<M.__webglFramebuffer[J].length;ot++)n.deleteFramebuffer(M.__webglFramebuffer[J][ot]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let J=0,ot=et.length;J<ot;J++){let dt=i.get(et[J]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[J])}i.remove(A)}let X=0;function K(){X=0}function tt(){return X}function At(A){X=A}function Bt(){let A=X;return A>=s.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function vt(A,M){let z=i.get(A);if(A.isVideoTexture&&ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let et=A.image;if(et===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(z,A,M);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function St(A,M){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Be(z,A,M);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Lt(A,M){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Be(z,A,M);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function yt(A,M){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Si(z,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let Ht={[ar]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},Ne={[Je]:n.NEAREST,[Tf]:n.NEAREST_MIPMAP_NEAREST,[Ha]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},Ut={[Cf]:n.NEVER,[hu]:n.ALWAYS,[Pf]:n.LESS,[lu]:n.LEQUAL,[If]:n.EQUAL,[cu]:n.GEQUAL,[Lf]:n.GREATER,[Df]:n.NOTEQUAL};function le(A,M){if(M.type===Hi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ti||M.magFilter===Cl||M.magFilter===Ha||M.magFilter===Un||M.minFilter===ti||M.minFilter===Cl||M.minFilter===Ha||M.minFilter===Un)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ht[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ht[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ht[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ne[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ne[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Je||M.minFilter!==Ha&&M.minFilter!==Un||M.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function de(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),R(M));let et=M.source,J=f.get(et);J===void 0&&(J={},f.set(et,J));let ot=Z(M);if(ot!==A.__cacheKey){J[ot]===void 0&&(J[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[ot].usedTimes++;let dt=J[A.__cacheKey];dt!==void 0&&(J[A.__cacheKey].usedTimes--,dt.usedTimes===0&&G(M)),A.__cacheKey=ot,A.__webglTexture=J[ot].texture}return z}function jt(A,M,z){return Math.floor(Math.floor(A/z)/M)}function Ke(A,M,z,et){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,et,M.data);else{ot.sort((I,j)=>I.start-j.start);let dt=0;for(let I=1;I<ot.length;I++){let j=ot[dt],W=ot[I],ht=j.start+j.count,rt=jt(W.start,M.width,4),lt=jt(j.start,M.width,4);W.start<=ht+1&&rt===lt&&jt(W.start+W.count-1,M.width,4)===rt?j.count=Math.max(j.count,W.start+W.count-j.start):(++dt,ot[dt]=W)}ot.length=dt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let I=0,j=ot.length;I<j;I++){let W=ot[I],ht=Math.floor(W.start/4),rt=Math.ceil(W.count/4),lt=ht%M.width,Ct=Math.floor(ht/M.width),Wt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,lt,Ct,Wt,nt,z,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Be(A,M,z){let et=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=n.TEXTURE_3D);let J=de(A,M),ot=M.source;e.bindTexture(et,A.__webglTexture,n.TEXTURE0+z);let dt=i.get(ot);if(ot.version!==dt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let nt=$t.getPrimaries($t.workingColorSpace),Pt=M.colorSpace===On?null:$t.getPrimaries(M.colorSpace),Gt=M.colorSpace===On||nt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Y=_(M.image,!1,s.maxTextureSize);Y=Dt(M,Y);let ct=r.convert(M.format,M.colorSpace),I=r.convert(M.type),j=E(M.internalFormat,ct,I,M.normalized,M.colorSpace,M.isVideoTexture);le(et,M);let W,ht=M.mipmaps,rt=M.isVideoTexture!==!0,lt=dt.__version===void 0||J===!0,Ct=ot.dataReady,Wt=w(M,Y);if(M.isDepthTexture)j=v(M.format===Fn,M.type),lt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,j,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,j,Y.width,Y.height,0,ct,I,null));else if(M.isDataTexture)if(ht.length>0){rt&&lt&&e.texStorage2D(n.TEXTURE_2D,Wt,j,ht[0].width,ht[0].height);for(let nt=0,Pt=ht.length;nt<Pt;nt++)W=ht[nt],rt?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,I,W.data):e.texImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,ct,I,W.data);M.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(n.TEXTURE_2D,Wt,j,Y.width,Y.height),Ct&&Ke(M,Y,ct,I)):e.texImage2D(n.TEXTURE_2D,0,j,Y.width,Y.height,0,ct,I,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,j,ht[0].width,ht[0].height,Y.depth);for(let nt=0,Pt=ht.length;nt<Pt;nt++)if(W=ht[nt],M.format!==Qi)if(ct!==null)if(rt){if(Ct)if(M.layerUpdates.size>0){let Gt=Mu(W.width,W.height,M.format,M.type);for(let xt of M.layerUpdates){let ce=W.data.subarray(xt*Gt/W.data.BYTES_PER_ELEMENT,(xt+1)*Gt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,xt,W.width,W.height,1,ct,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,j,W.width,W.height,Y.depth,0,W.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,I,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,j,W.width,W.height,Y.depth,0,ct,I,W.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(n.TEXTURE_2D,Wt,j,ht[0].width,ht[0].height);for(let nt=0,Pt=ht.length;nt<Pt;nt++)W=ht[nt],M.format!==Qi?ct!==null?rt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,W.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,W.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,W.width,W.height,ct,I,W.data):e.texImage2D(n.TEXTURE_2D,nt,j,W.width,W.height,0,ct,I,W.data)}else if(M.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,j,Y.width,Y.height,Y.depth),Ct)if(M.layerUpdates.size>0){let nt=Mu(Y.width,Y.height,M.format,M.type);for(let Pt of M.layerUpdates){let Gt=Y.data.subarray(Pt*nt/Y.data.BYTES_PER_ELEMENT,(Pt+1)*nt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,Y.width,Y.height,1,ct,I,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ct,I,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Y.width,Y.height,Y.depth,0,ct,I,Y.data);else if(M.isData3DTexture)rt?(lt&&e.texStorage3D(n.TEXTURE_3D,Wt,j,Y.width,Y.height,Y.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ct,I,Y.data)):e.texImage3D(n.TEXTURE_3D,0,j,Y.width,Y.height,Y.depth,0,ct,I,Y.data);else if(M.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(n.TEXTURE_2D,Wt,j,Y.width,Y.height);else{let nt=Y.width,Pt=Y.height;for(let Gt=0;Gt<Wt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,j,nt,Pt,0,ct,I,null),nt>>=1,Pt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Y.parentNode!==nt){nt.appendChild(Y),u.add(M),nt.onpaint=Pt=>{let Gt=Pt.changedElements;for(let xt of u)Gt.includes(xt.image)&&(xt.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let Gt=n.RGBA,xt=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,xt,ce,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&lt){let nt=zt(ht[0]);e.texStorage2D(n.TEXTURE_2D,Wt,j,nt.width,nt.height)}for(let nt=0,Pt=ht.length;nt<Pt;nt++)W=ht[nt],rt?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ct,I,W):e.texImage2D(n.TEXTURE_2D,nt,j,ct,I,W);M.generateMipmaps=!1}else if(rt){if(lt){let nt=zt(Y);e.texStorage2D(n.TEXTURE_2D,Wt,j,nt.width,nt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,I,Y)}else e.texImage2D(n.TEXTURE_2D,0,j,ct,I,Y);b(M)&&M.mipmapsAutoUpdate===!0&&y(et),dt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Si(A,M,z){if(M.image.length!==6)return;let et=de(A,M),J=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let ot=i.get(J);if(J.version!==ot.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let dt=$t.getPrimaries($t.workingColorSpace),$=M.colorSpace===On?null:$t.getPrimaries(M.colorSpace),Y=M.colorSpace===On||dt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,j=[];for(let xt=0;xt<6;xt++)!ct&&!I?j[xt]=_(M.image[xt],!0,s.maxCubemapSize):j[xt]=I?M.image[xt].image:M.image[xt],j[xt]=Dt(M,j[xt]);let W=j[0],ht=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),lt=E(M.internalFormat,ht,rt,M.normalized,M.colorSpace),Ct=M.isVideoTexture!==!0,Wt=ot.__version===void 0||et===!0,nt=J.dataReady,Pt=w(M,W);le(n.TEXTURE_CUBE_MAP,M);let Gt;if(M.isDepthTexture){if(lt=v(M.format===Fn,M.type),Wt)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,W.width,W.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,W.width,W.height,0,ht,rt,null)}else if(ct){Ct&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,lt,W.width,W.height);for(let xt=0;xt<6;xt++){Gt=j[xt].mipmaps;for(let ce=0;ce<Gt.length;ce++){let Ye=Gt[ce];M.format!==Qi?ht!==null?Ct?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,0,0,Ye.width,Ye.height,ht,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,lt,Ye.width,Ye.height,0,Ye.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,0,0,Ye.width,Ye.height,ht,rt,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,lt,Ye.width,Ye.height,0,ht,rt,Ye.data)}}}else{if(Gt=M.mipmaps,Ct&&Wt){Gt.length>0&&Pt++;let xt=zt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,lt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(I){Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,j[xt].width,j[xt].height,ht,rt,j[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,j[xt].width,j[xt].height,0,ht,rt,j[xt].data);for(let ce=0;ce<Gt.length;ce++){let Hn=Gt[ce].image[xt].image;Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,0,0,Hn.width,Hn.height,ht,rt,Hn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,lt,Hn.width,Hn.height,0,ht,rt,Hn.data)}}else{Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,rt,j[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,ht,rt,j[xt]);for(let ce=0;ce<Gt.length;ce++){let Ye=Gt[ce];Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,0,0,ht,rt,Ye.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,lt,ht,rt,Ye.image[xt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ot.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function we(A,M,z,et,J,ot){let dt=r.convert(z.format,z.colorSpace),$=r.convert(z.type),Y=E(z.internalFormat,dt,$,z.normalized,z.colorSpace),ct=i.get(M),I=i.get(z);if(I.__renderTarget=M,!ct.__hasExternalTextures){let j=Math.max(1,M.width>>ot),W=Math.max(1,M.height>>ot);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Y,j,W,M.depth,0,dt,$,null):e.texImage2D(J,ot,Y,j,W,0,dt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,J,I.__webglTexture,0,Me(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,J,I.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function on(A,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,J=et&&et.isDepthTexture?et.type:null,ot=v(M.stencilBuffer,J),dt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(M),ot,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(M),ot,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ot,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,A)}else{let et=M.textures;for(let J=0;J<et.length;J++){let ot=et[J],dt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Y=E(ot.internalFormat,dt,$,ot.normalized,ot.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(M),Y,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(M),Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(A,M,z){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let ot=et?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),et?yt(M.depthTexture,0):vt(M.depthTexture,0);let dt=J.__webglTexture,$=Me(M),Y=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ct=M.depthTexture.format===Fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===In)mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Y,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Y,dt,0);else if(M.depthTexture.format===Fn)mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Y,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Y,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ni(A){let M=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)$e(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?$e(M.__webglFramebuffer[0],A,0):$e(M.__webglFramebuffer,A,0);else if(z){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=n.createRenderbuffer(),on(M.__webglDepthbuffer[et],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),on(M.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ui(A,M,z){let et=i.get(A);M!==void 0&&we(et.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ni(A)}function Fi(A){let M=A.texture,z=i.get(A),et=i.get(M);A.addEventListener("dispose",F),R(A);let J=A.textures,ot=A.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=M.version,a.memory.textures++),ot){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let Y=0;Y<M.mipmaps.length;Y++)z.__webglFramebuffer[$][Y]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let $=0,Y=J.length;$<Y;$++){let ct=i.get(J[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Y=J[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ct=r.convert(Y.format,Y.colorSpace),I=r.convert(Y.type),j=E(Y.internalFormat,ct,I,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),W=Me(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,j,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),on(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),le(n.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)we(z.__webglFramebuffer[$][Y],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else we(z.__webglFramebuffer[$],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,Y=J.length;$<Y;$++){let ct=J[$],I=i.get(ct),j=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),le(j,ct),we(z.__webglFramebuffer,A,ct,n.COLOR_ATTACHMENT0+$,j,0),b(ct)&&y(j)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),le($,M),M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)we(z.__webglFramebuffer[Y],A,M,n.COLOR_ATTACHMENT0,$,Y);else we(z.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,$,0);b(M)?y($):M.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ni(A)}function U(A){let M=A.textures;for(let z=0,et=M.length;z<et;z++){let J=M[z];if(b(J)&&J.mipmapsAutoUpdate===!0){let ot=T(A),dt=i.get(J).__webglTexture;e.bindTexture(ot,dt),y(ot),e.unbindTexture()}}}let Oi=[];function be(A){if(A.samples>0){if(mt(A)===!1){let M=A.textures,z=A.width,et=A.height,J=n.COLOR_BUFFER_BIT,ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(A),$=M.length>1;if($)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let I=i.get(M[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,z,et,0,0,z,et,J,n.NEAREST),l===!0&&(Oi.length=0,Oi.push(n.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Oi.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let I=i.get(M[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Me(A){return Math.min(s.maxSamples,A.samples)}function mt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Dt(A,M){let z=A.colorSpace,et=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==ea&&z!==On&&($t.getTransfer(z)===se?(et!==Qi||J!==ui)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),M}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=At,this.setTexture2D=vt,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=Ui,this.setupRenderTarget=Fi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ni,this.setupFrameBufferTexture=we,this.useMultisampledRTT=mt,this.dispose=V}function Lv(n,t){function e(i,s=On){let r,a=$t.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Ge)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===ou)return n.RGB;if(i===Qi)return n.RGBA;if(i===In)return n.DEPTH_COMPONENT;if(i===Fn)return n.DEPTH_STENCIL;if(i===Er)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Ga||i===Va||i===Wa||i===Xa)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===zl||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===qa||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kl||i===Hl)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vl)return r.COMPRESSED_R11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===$l||i===Yl||i===Zl||i===jl||i===Jl||i===Kl||i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===oc||i===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===$a||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:Dv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends hn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Fu,g={},_=e.getContextAttributes(),b=null,y=null,T=[],E=[],v=new st,w=null,R=null,C=new li;C.viewport=new ge;let D=new li;D.viewport=new ge;let F=[C,D],k=new Tl,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ur,T[Z]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ur,T[Z]=vt),vt.getGripSpace()},this.getHand=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ur,T[Z]=vt),vt.getHandSpace()};function q(Z){let vt=E.indexOf(Z.inputSource);if(vt===-1)return;let St=T[vt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<T.length;Z++){let vt=E[Z];vt!==null&&(E[Z]=null,T[Z].disconnect(vt))}L=null,V=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Fn:In,Lt=_.stencil?Ps:Ki);let Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ie(d.textureWidth,d.textureHeight,{format:Qi,type:ui,depthTexture:new Dn(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ie(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let vt=0;vt<Z.removed.length;vt++){let St=Z.removed[vt],Lt=E.indexOf(St);Lt>=0&&(E[Lt]=null,T[Lt].disconnect(St))}for(let vt=0;vt<Z.added.length;vt++){let St=Z.added[vt],Lt=E.indexOf(St);if(Lt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=E.length){E.push(St),Lt=Ht;break}else if(E[Ht]===null){E[Ht]=St,Lt=Ht;break}if(Lt===-1)break}let yt=T[Lt];yt&&yt.connect(St)}}function X(Z,vt){vt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(vt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let vt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=D.near=C.near=vt,k.far=D.far=C.far=St,(L!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,V=k.far),k.layers.mask=Z.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Lt=Z.parent,yt=k.cameras;X(k,Lt);for(let Ht=0;Ht<yt.length;Ht++)X(yt[Ht],Lt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,k,Lt)};function K(Z,vt,St){St===null?Z.matrix.copy(vt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(vt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(vt.projectionMatrix),Z.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=cr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return g[Z]};let tt=null;function At(Z,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Lt=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Lt=!0);for(let Ut=0;Ut<St.length;Ut++){let le=St[Ut],de=null;if(f!==null)de=f.getViewport(le);else{let Ke=u.getViewSubImage(d,le);de=Ke.viewport,Ut===0&&(t.setRenderTargetTextures(y,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(y))}let jt=F[Ut];jt===void 0&&(jt=new li,jt.layers.enable(Ut),jt.viewport=new ge,F[Ut]=jt),jt.matrix.fromArray(le.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(le.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(de.x,de.y,de.width,de.height),Ut===0&&(k.matrix.copy(jt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Lt===!0&&k.cameras.push(jt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ut=u.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<St.length;Ut++){let le=St[Ut].camera;if(le){let de=g[le];de||(de=new ma,g[le]=de);let jt=u.getCameraImage(le);de.sourceTexture=jt}}}}for(let St=0;St<T.length;St++){let Lt=E[St],yt=T[St];Lt!==null&&yt!==void 0&&yt.update(Lt,vt,c||a)}tt&&tt(Z,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Bt=new fp;Bt.setAnimationLoop(At),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},Uv=new Zt,Sp=new Ot;Sp.set(-1,0,0,0,1,0,0,0,1);function Fv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ei&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ei&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ov(n,t,e,i){let s={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(_,T);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let b=n.createBuffer(),y=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,v=y.length;E<v;E++){let w=y[E];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],E,R,T);else h(w,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,T){if(d(_,b,y,T)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){let C=v[R],D=x(C,!0);u(C,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function d(_,b,y,T){let E=_.value,v=b+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let w=T[v],R=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(R=!0);return R}return f(E,T,v)}function f(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let T=b[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,T=16;for(let v=0,w=b.length;v<w;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,D=R.length;C<D;C++){let F=R[C],k=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(b[v])||Array.isArray(F.value),V=y;for(let G=0,it=k.length;G<it;G++){let X=k[G],K=x(X,L),tt=y%T,At=tt%K.boundary,Bt=tt+At;y+=At,Bt!==0&&T-Bt<K.storage&&(y+=T-Bt),G===0&&(V=y),y+=K.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let E=y%T;return E>0&&(y+=T-E),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function Bv(){return mn===null&&(mn=new _s(zv,16,16,es,Ge),mn.name="DFG_LUT",mn.minFilter=ti,mn.magFilter=ti,mn.wrapS=cn,mn.wrapT=cn,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var _c=class{constructor(t={}){let{canvas:e=Nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Ul,Nl,Dl]),g=new Set([ui,Ki,Tr,Ps,Il,Ll]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,k=null,L=null,V=null;this._outputColorSpace=Oe;let q=0,G=0,it=null,X=-1,K=null,tt=new ge,At=new ge,Bt=null,Z=new at(0),vt=0,St=e.width,Lt=e.height,yt=1,Ht=null,Ne=null,Ut=new ge(0,0,St,Lt),le=new ge(0,0,St,Lt),de=!1,jt=new Yn,Ke=new nl,Be=!1,Si=!1,we=new Zt,on=new P,$e=new ge,Ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function Fi(){return it===null?yt:1}let U=i;function Oi(S,N){return e.getContext(S,N)}let be,Me,mt,ke,Dt,zt,A,M,z,et,J,ot,dt,$,Y,ct,I,j,W,ht,rt,lt,Ct;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let N="webgl2";if(U=Oi(N,S),U===null)throw Oi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(S){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+S.message),S}function Wt(){be=new j1(U),be.init(),rt=new Lv(U,be),Me=new B1(U,be,t,rt),mt=new Pv(U,be),Me.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),k=U.createFramebuffer(),L=U.createFramebuffer(),V=U.createFramebuffer(),ke=new Q1(U),Dt=new gv,zt=new Iv(U,be,mt,Dt,Me,rt,ke),A=new Z1(C),M=new eg(U),lt=new O1(U,M),z=new J1(U,M,ke,lt),et=new e_(U,z,M,lt,ke),j=new t_(U,Me,zt),Y=new k1(Dt),J=new mv(C,A,be,Me,lt,Y),ot=new Fv(C,Dt),dt=new _v,$=new wv(be),I=new F1(C,A,mt,et,p,l),ct=new Cv(C,et,Me),Ct=new Ov(U,ke,Me,mt),W=new z1(U,be,ke),ht=new K1(U,be,ke),ke.programs=J.programs,C.capabilities=Me,C.extensions=be,C.properties=Dt,C.renderLists=dt,C.shadowMap=ct,C.state=mt,C.info=ke}x!==ui&&(R=new n_(x,e.width,e.height,o,s,r));let nt=new Ou(C,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S!==void 0&&(yt=S,this.setSize(St,Lt,!1))},this.getSize=function(S){return S.set(St,Lt)},this.setSize=function(S,N,H=!0){if(nt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Lt=N,e.width=Math.floor(S*yt),e.height=Math.floor(N*yt),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(St*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(S,N,H){St=S,Lt=N,yt=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===ui){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,N,H,O){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,N,H,O),mt.viewport(tt.copy(Ut).multiplyScalar(Fi()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,N,H,O){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,N,H,O),mt.scissor(At.copy(le).multiplyScalar(Fi()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){mt.setScissorTest(de=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){Ne=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,H=!0){let O=0;if(S){let B=!1;if(it!==null){let ft=it.texture.format;B=m.has(ft)}if(B){let ft=it.texture.type,Mt=g.has(ft),ut=I.getClearColor(),bt=I.getClearAlpha(),Rt=ut.r,kt=ut.g,Jt=ut.b;Mt?(_[0]=Rt,_[1]=kt,_[2]=Jt,_[3]=bt,U.clearBufferuiv(U.COLOR,0,_)):(b[0]=Rt,b[1]=kt,b[2]=Jt,b[3]=bt,U.clearBufferiv(U.COLOR,0,b))}else O|=U.COLOR_BUFFER_BIT}N&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I.dispose(),dt.dispose(),$.dispose(),zt.dispose(),Dt.dispose(),A.dispose(),et.dispose(),z.dispose(),lt.dispose(),Ct.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",nd),nt.removeEventListener("sessionend",sd),us.stop()};function Pt(S){S.preventDefault(),sa("WebGLRenderer: Context Lost."),D=!0}function Gt(){sa("WebGLRenderer: Context Restored."),D=!1;let S=ke.autoReset,N=ct.enabled,H=ct.autoUpdate,O=ct.needsUpdate,B=ct.type;Wt(),ke.autoReset=S,ct.enabled=N,ct.autoUpdate=H,ct.needsUpdate=O,ct.type=B}function xt(S){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ce(S){let N=S.target;N.removeEventListener("dispose",ce),Ye(N)}function Ye(S){Hn(S),Dt.remove(S)}function Hn(S){let N=Dt.get(S).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,O,B,ft){N===null&&(N=Ni);let Mt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ut=wm(S,N,H,O,B);mt.setMaterial(O,Mt);let bt=H.index,Rt=1;if(O.wireframe===!0){if(bt=z.getWireframeAttribute(H),bt===void 0)return;Rt=2}let kt=H.drawRange,Jt=H.attributes.position,wt=kt.start*Rt,Kt=(kt.start+kt.count)*Rt;ft!==null&&(wt=Math.max(wt,ft.start*Rt),Kt=Math.min(Kt,(ft.start+ft.count)*Rt)),bt!==null?(wt=Math.max(wt,0),Kt=Math.min(Kt,bt.count)):Jt!=null&&(wt=Math.max(wt,0),Kt=Math.min(Kt,Jt.count));let Ue=Kt-wt;if(Ue<0||Ue===1/0)return;lt.setup(B,O,ut,H,bt);let pe,fe=W;if(bt!==null&&(pe=M.get(bt),fe=ht,fe.setIndex(pe)),B.isMesh)O.wireframe===!0?(mt.setLineWidth(O.wireframeLinewidth*Fi()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(B.isLine){let si=O.linewidth;si===void 0&&(si=1),mt.setLineWidth(si*Fi()),B.isLineSegments?fe.setMode(U.LINES):B.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else B.isPoints?fe.setMode(U.POINTS):B.isSprite&&fe.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(be.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let si=B._multiDrawStarts,Tt=B._multiDrawCounts,mi=B._multiDrawCount,re=bt?M.get(bt).bytesPerElement:1,ds=Dt.get(O).currentProgram.getUniforms();for(let ri=0;ri<mi;ri++)ds.setValue(U,"_gl_DrawID",ri),fe.render(si[ri]/re,Tt[ri])}else if(B.isInstancedMesh)fe.renderInstances(wt,Ue,B.count);else if(H.isInstancedBufferGeometry){let si=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Tt=Math.min(H.instanceCount,si);fe.renderInstances(wt,Ue,Tt)}else fe.render(wt,Ue)};function id(S,N,H,O){F!==null&&S.isNodeMaterial&&F.setObject(O,S),Be===!0&&Y.setState(S,H,!1),S.transparent===!0&&S.side===Re&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,Or(S,N,O),S.side=ts,S.needsUpdate=!0,Or(S,N,O),S.side=Re):Or(S,N,O)}this.compile=function(S,N,H=null){H===null&&(H=S),F!==null&&F.renderStart(S,N,H),E=$.get(H),E.init(N),w.push(E),H.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),S!==H&&S.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Si=this.localClippingEnabled,Be=Y.init(this.clippingPlanes,Si),Be===!0&&Y.setGlobalState(this.clippingPlanes,N),F!==null&&ct.render(E.state.shadowsArray,H,N);let O=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ut=ft[Mt];id(ut,H,N,B),O.add(ut)}else id(ft,H,N,B),O.add(ft)}),E=w.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(S,N,H=null){let O=this.compile(S,N,H);return new Promise(B=>{function ft(){if(O.forEach(function(Mt){let bt=Dt.get(Mt).currentProgram;(bt===void 0||bt.isReady())&&O.delete(Mt)}),O.size===0){B(S);return}setTimeout(ft,10)}be.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let hh=null;function Mm(S){hh&&hh(S)}function nd(){us.stop()}function sd(){us.start()}let us=new fp;us.setAnimationLoop(Mm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(S){hh=S,nt.setAnimationLoop(S),S===null?us.stop():us.start()},nt.addEventListener("sessionstart",nd),nt.addEventListener("sessionend",sd),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(S,N);let H=nt.enabled===!0&&nt.isPresenting===!0,O=R!==null&&(it===null||H)&&R.begin(C,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,it),E=$.get(S,w.length),E.init(N),E.state.textureUnits=zt.getTextureUnits(),w.push(E),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ke.setFromArrayCamera(N):jt.setFromProjectionMatrix(we,Bi,N.reversedDepth),Si=this.localClippingEnabled,Be=Y.init(this.clippingPlanes,Si),T=dt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&uh(Mt,N,-1/0,C.sortObjects)}uh(S,N,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Ht,Ne),Ui=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ui&&I.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Y.beginShadows();let B=E.state.shadowsArray;if(ct.render(B,S,N),Be===!0&&Y.endShadows(),(O&&R.hasRenderPass())===!1){let Mt=T.opaque,ut=T.transmissive;if(E.setupLights(),N.isArrayCamera){let bt=N.cameras;if(ut.length>0)for(let Rt=0,kt=bt.length;Rt<kt;Rt++){let Jt=bt[Rt];ad(Mt,ut,S,Jt)}Ui&&I.render(S);for(let Rt=0,kt=bt.length;Rt<kt;Rt++){let Jt=bt[Rt];rd(T,S,Jt,Jt.viewport)}}else ut.length>0&&ad(Mt,ut,S,N),Ui&&I.render(S),rd(T,S,N)}it!==null&&G===0&&(zt.updateMultisampleRenderTarget(it),zt.updateRenderTargetMipmap(it)),O&&R.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),lt.resetDefaultState(),X=-1,K=null,w.pop(),w.length>0?(E=w[w.length-1],zt.setTextureUnits(E.state.textureUnits),Be===!0&&Y.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function uh(S,N,H,O){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Mt=N.isArrayCamera?Ke:jt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){O&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let ut=et.update(S),bt=S.material;bt.visible&&T.push(S,ut,bt,H,$e.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=N.isArrayCamera?Ke:jt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ut=et.update(S),bt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),$e.copy(ut.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(bt)){let Rt=ut.groups;for(let kt=0,Jt=Rt.length;kt<Jt;kt++){let wt=Rt[kt],Kt=bt[wt.materialIndex];Kt&&Kt.visible&&T.push(S,ut,Kt,H,$e.z,wt,N)}}else bt.visible&&T.push(S,ut,bt,H,$e.z,null,N)}}}let ft=S.children;for(let Mt=0,ut=ft.length;Mt<ut;Mt++)uh(ft[Mt],N,H,O)}function rd(S,N,H,O){let{opaque:B,transmissive:ft,transparent:Mt}=S;E.setupLightsView(H),Be===!0&&Y.setGlobalState(C.clippingPlanes,H),O&&mt.viewport(tt.copy(O)),B.length>0&&ho(B,N,H),ft.length>0&&ho(ft,N,H),Mt.length>0&&ho(Mt,N,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ad(S,N,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let wt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Ie(1,1,{generateMipmaps:!0,type:wt?Ge:ui,minFilter:Un,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let ft=E.state.transmissionRenderTarget[O.id],Mt=O.viewport||tt;ft.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ut=C.getRenderTarget(),bt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Z),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Ui&&I.render(H);let kt=C.toneMapping;C.toneMapping=pn;let Jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Be===!0&&Y.setGlobalState(C.clippingPlanes,O),ho(S,H,O),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),be.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Kt=0,Ue=N.length;Kt<Ue;Kt++){let pe=N[Kt],{object:fe,geometry:si,material:Tt,group:mi}=pe;if(Tt.side===Re&&fe.layers.test(O.layers)){let re=Tt.side;Tt.side=ei,Tt.needsUpdate=!0,od(fe,H,O,si,Tt,mi),Tt.side=re,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}C.setRenderTarget(ut,bt,Rt),C.setClearColor(Z,vt),Jt!==void 0&&(O.viewport=Jt),C.toneMapping=kt}function ho(S,N,H){let O=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ft=S.length;B<ft;B++){let Mt=S[B],{object:ut,geometry:bt,group:Rt}=Mt,kt=Mt.material;kt.allowOverride===!0&&O!==null&&(kt=O),ut.layers.test(H.layers)&&od(ut,N,H,bt,kt,Rt)}}function od(S,N,H,O,B,ft){F!==null&&B.isNodeMaterial&&F.setObject(S,B),S.onBeforeRender(C,N,H,O,B,ft),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(C,N,H,O,S,ft),B.transparent===!0&&B.side===Re&&B.forceSinglePass===!1?(B.side=ei,B.needsUpdate=!0,C.renderBufferDirect(H,N,O,B,S,ft),B.side=ts,B.needsUpdate=!0,C.renderBufferDirect(H,N,O,B,S,ft),B.side=Re):C.renderBufferDirect(H,N,O,B,S,ft),S.onAfterRender(C,N,H,O,B,ft)}function ld(S){let N=0;for(let H of S)H.texture!==null&&N++;return N}function Or(S,N,H){N.isScene!==!0&&(N=Ni);let O=Dt.get(S),B=E.state.lights,ft=E.state.shadowsArray,Mt=B.state.version,ut=J.getParameters(S,B.state,ft,N,H,E.state.lightProbeGridArray),bt=J.getProgramCacheKey(ut),Rt=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,O.fog=N.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=A.get(S.envMap||O.environment,kt),O.envMapRotation=O.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",ce),Rt=new Map,O.programs=Rt,O.programVariants=new Map);let Jt=Rt.get(bt);if(Jt!==void 0){if(O.currentProgram===Jt&&O.lightsStateVersion===Mt)return hd(S,ut),Jt}else ut.uniforms=J.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,H,ut),S.onBeforeCompile(ut,C),Jt=J.acquireProgram(ut,bt),Rt.set(bt,Jt),O.uniforms=ut.uniforms;let wt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=Y.uniform),hd(S,ut),O.needsLights=Em(S),O.lightsStateVersion=Mt,O.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.sunLights.value=B.state.sun,wt.sunLightShadows.value=B.state.sunShadow,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.sunShadowMatrix.value=B.state.sunShadowMatrix,wt.sunShadowCascade.value=B.state.sunShadowCascade,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=ld(E.state.lightProbeGridArray),O.currentProgram=Jt,O.uniformsList=null,Jt}function Sm(S,N,H,O,B){let ft=Dt.get(S),Mt=ft.currentProgram.id+","+O+","+B,ut=ft.programVariants.get(Mt);return ut===void 0?(ut=Or(S,N,H),ft.programVariants.set(Mt,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=O,ft.toneMapping=B),ut}function cd(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ar.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function hd(S,N){let H=Dt.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function wm(S,N,H,O,B){N.isScene!==!0&&(N=Ni),zt.resetTextureUnits();let ft=N.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?N.environment:null,ut=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:$t.workingColorSpace,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Rt=A.get(O.envMap||Mt,bt),kt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Jt=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),wt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,Ue=!!H.morphAttributes.color,pe=pn;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(pe=C.toneMapping);let fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,si=fe!==void 0?fe.length:0,Tt=Dt.get(O),mi=E.state.lights;if(Be===!0&&(Si===!0||S!==K)){let Te=S===K&&O.id===X;Y.setState(O,S,Te)}let re=!1,ds=!1;O.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==mi.state.version||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==Rt||O.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Y.numPlanes||Tt.numIntersection!==Y.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==Jt||Tt.morphTargets!==wt||Tt.morphNormals!==Kt||Tt.morphColors!==Ue||Tt.morphTargetsCount!==si||Tt.numLightProbeGrids!==ld(E.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==ut||Tt.toneMapping!==pe)&&(ds=!0):(re=!0,Tt.__version=O.version);let ri=Tt.currentProgram;(re===!0||ds===!0)&&(ri=ds===!0?Sm(O,N,B,ut,pe):Or(O,N,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,ri,Tt));let uo=!1,Gn=!1,fs=!1,ee=ri.getUniforms(),Qe=Tt.uniforms;if(mt.useProgram(ri.program)&&(uo=!0,Gn=!0,fs=!0),O.id!==X&&(X=O.id,Gn=!0),uo||K!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ee.setValue(U,"projectionMatrix",S.projectionMatrix),ee.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ze=ee.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,on.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&ee.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ee.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Gn=!0,fs=!0)}if(Tt.needsLights&&(mi.state.sunShadowMap.length>0&&ee.setValue(U,"sunShadowMap",mi.state.sunShadowMap,zt),mi.state.directionalShadowMap.length>0&&ee.setValue(U,"directionalShadowMap",mi.state.directionalShadowMap,zt),mi.state.spotShadowMap.length>0&&ee.setValue(U,"spotShadowMap",mi.state.spotShadowMap,zt),mi.state.pointShadowMap.length>0&&ee.setValue(U,"pointShadowMap",mi.state.pointShadowMap,zt)),B.isSkinnedMesh){ee.setOptional(U,B,"bindMatrix"),ee.setOptional(U,B,"bindMatrixInverse");let Te=B.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ee.setValue(U,"boneTexture",Te.boneTexture,zt))}B.isBatchedMesh&&(ee.setOptional(U,B,"batchingTexture"),ee.setValue(U,"batchingTexture",B._matricesTexture,zt),ee.setOptional(U,B,"batchingIdTexture"),ee.setValue(U,"batchingIdTexture",B._indirectTexture,zt),ee.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ee.setValue(U,"batchingColorTexture",B._colorsTexture,zt));let Wi=H.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&j.update(B,H,ri),(Gn||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,ee.setValue(U,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&N.environment!==null&&(Qe.envMapIntensity.value=N.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Bv()),Gn){if(ee.setValue(U,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&Tm(Qe,fs),ft&&O.fog===!0&&ot.refreshFogUniforms(Qe,ft),ot.refreshMaterialUniforms(Qe,O,yt,Lt,E.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Te=y,Ze=0;for(let Sn of E.state.lightProbeGridArray)Sn.texture!==null&&(Te.textures[Ze]=Sn.texture,Te.min[Ze]=Sn.boundingBox.min,Te.max[Ze]=Sn.boundingBox.max,Te.resolution[Ze]=Sn.resolution,Ze++);for(let Sn in Te)Te[Sn].length=Ze;Qe.probesSH.value=Te.textures,Qe.probesMin.value=Te.min,Qe.probesMax.value=Te.max,Qe.probesResolution.value=Te.resolution}Ar.upload(U,cd(Tt),Qe,zt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ar.upload(U,cd(Tt),Qe,zt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ee.setValue(U,"center",B.center),ee.setValue(U,"modelViewMatrix",B.modelViewMatrix),ee.setValue(U,"normalMatrix",B.normalMatrix),ee.setValue(U,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let Te=O.uniformsGroups;for(let Ze=0,Sn=Te.length;Ze<Sn;Ze++){let dd=Te[Ze];Ct.update(dd,ri),Ct.bind(dd,ri)}}return ri}function Tm(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Em(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,N,H){let O=Dt.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=N,Dt.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let H=Dt.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){it=S,q=N,G=H;let O=null,B=!1,ft=!1;if(S){let ut=Dt.get(S);if(ut.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(U.FRAMEBUFFER,ut.__webglFramebuffer),tt.copy(S.viewport),At.copy(S.scissor),Bt=S.scissorTest,mt.viewport(tt),mt.scissor(At),mt.setScissorTest(Bt),X=-1;return}else if(ut.__webglFramebuffer===void 0)zt.setupRenderTarget(S);else if(ut.__hasExternalTextures)zt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(ut.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(S)}}let bt=S.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Rt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?O=Rt[N][H]:O=Rt[N],B=!0):S.samples>0&&zt.useMultisampledRTT(S)===!1?O=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Rt)?O=Rt[H]:O=Rt,tt.copy(S.viewport),At.copy(S.scissor),Bt=S.scissorTest}else tt.copy(Ut).multiplyScalar(yt).floor(),At.copy(le).multiplyScalar(yt).floor(),Bt=de;if(H!==0&&(O=k),mt.bindFramebuffer(U.FRAMEBUFFER,O)&&mt.drawBuffers(S,O),mt.viewport(tt),mt.scissor(At),mt.setScissorTest(Bt),B){let ut=Dt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,H)}else if(ft){let ut=N;for(let bt=0;bt<S.textures.length;bt++){let Rt=Dt.get(S.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,H,ut)}}else if(S!==null&&H!==0){let ut=Dt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,H)}X=-1};function ud(S){let N=Dt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Me.textureFormatReadable(S.format),N.__typeReadable=Me.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,H,O,B,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt],Array.isArray(bt)&&(bt=bt[0])),bt){mt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Rt=S.textures[ut],kt=Rt.format,Jt=Rt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);let wt=ud(Rt);if(wt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-O&&H>=0&&H<=S.height-B&&U.readPixels(N,H,O,B,rt.convert(kt),rt.convert(Jt),ft)}finally{let Rt=it!==null?Dt.get(it).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,O,B,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt],Array.isArray(bt)&&(bt=bt[0])),bt)if(N>=0&&N<=S.width-O&&H>=0&&H<=S.height-B){mt.bindFramebuffer(U.FRAMEBUFFER,bt);let Rt=S.textures[ut],kt=Rt.format,Jt=Rt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);let wt=ud(Rt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(N,H,O,B,rt.convert(kt),rt.convert(Jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ue=it!==null?Dt.get(it).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Ue);let pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ff(U,pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Kt),U.deleteSync(pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,H=0){let O=Math.pow(2,-H),B=Math.floor(S.image.width*O),ft=Math.floor(S.image.height*O),Mt=N!==null?N.x:0,ut=N!==null?N.y:0;zt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Mt,ut,B,ft),mt.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,O=null,B=0,ft=0){let Mt,ut,bt,Rt,kt,Jt,wt,Kt,Ue,pe=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(H!==null)Mt=H.max.x-H.min.x,ut=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,Rt=H.min.x,kt=H.min.y,Jt=H.isBox3?H.min.z:0;else{let ee=Math.pow(2,-B);Mt=Math.floor(pe.width*ee),ut=Math.floor(pe.height*ee),S.isDataArrayTexture?bt=pe.depth:S.isData3DTexture?bt=Math.floor(pe.depth*ee):bt=1,Rt=0,kt=0,Jt=0}O!==null?(wt=O.x,Kt=O.y,Ue=O.z):(wt=0,Kt=0,Ue=0);let fe=rt.convert(N.format),si=rt.convert(N.type),Tt;N.isData3DTexture?(zt.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Tt=U.TEXTURE_2D),mt.activeTexture(U.TEXTURE0),mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),mt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let mi=mt.getParameter(U.UNPACK_ROW_LENGTH),re=mt.getParameter(U.UNPACK_IMAGE_HEIGHT),ds=mt.getParameter(U.UNPACK_SKIP_PIXELS),ri=mt.getParameter(U.UNPACK_SKIP_ROWS),uo=mt.getParameter(U.UNPACK_SKIP_IMAGES);mt.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),mt.pixelStorei(U.UNPACK_SKIP_ROWS,kt),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let Gn=S.isDataArrayTexture||S.isData3DTexture,fs=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ee=Dt.get(S),Qe=Dt.get(N),Wi=Dt.get(ee.__renderTarget),Te=Dt.get(Qe.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Wi.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ze=0;Ze<bt;Ze++)Gn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,B,Jt+Ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,ft,Ue+Ze)),U.blitFramebuffer(Rt,kt,Rt+Mt,kt+ut,wt,Kt,wt+Mt,Kt+ut,U.DEPTH_BUFFER_BIT,U.NEAREST);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Dt.has(S)){let ee=Dt.get(S),Qe=Dt.get(N);mt.bindFramebuffer(U.READ_FRAMEBUFFER,L),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Wi=0;Wi<bt;Wi++)Gn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ee.__webglTexture,B,Jt+Wi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ee.__webglTexture,B),fs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,ft,Ue+Wi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,ft),B!==0?U.blitFramebuffer(Rt,kt,Rt+Mt,kt+ut,wt,Kt,wt+Mt,Kt+ut,U.COLOR_BUFFER_BIT,U.NEAREST):fs?U.copyTexSubImage3D(Tt,ft,wt,Kt,Ue+Wi,Rt,kt,Mt,ut):U.copyTexSubImage2D(Tt,ft,wt,Kt,Rt,kt,Mt,ut);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Tt,ft,wt,Kt,Ue,Mt,ut,bt,fe,si,pe.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ft,wt,Kt,Ue,Mt,ut,bt,fe,pe.data):U.texSubImage3D(Tt,ft,wt,Kt,Ue,Mt,ut,bt,fe,si,pe):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,wt,Kt,Mt,ut,fe,si,pe.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,wt,Kt,pe.width,pe.height,fe,pe.data):U.texSubImage2D(U.TEXTURE_2D,ft,wt,Kt,Mt,ut,fe,si,pe);mt.pixelStorei(U.UNPACK_ROW_LENGTH,mi),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,ds),mt.pixelStorei(U.UNPACK_SKIP_ROWS,ri),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,uo),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&zt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?zt.setTextureCube(S,0):S.isData3DTexture?zt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?zt.setTexture2DArray(S,0):zt.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){q=0,G=0,it=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kv=new Ts(-1,1,1,-1,0,1),zu=class extends oe{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},Hv=new zu,is=class{constructor(t){this._mesh=new qt(Hv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var bc=class extends Di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bn.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new is(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=class extends Di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Mc=class extends Di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bc(Cr),this.copyPass.material.blending=Nn,this.timer=new Na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(a instanceof Ka?i=!0:a instanceof Mc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wc=class extends Di{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new at}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var wp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class n extends Di{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new at(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(r,a,{type:Ge,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ie(r,a,{type:Ge,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ie(r,a,{type:Ge,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=wp;this.highPassUniforms=Bn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bn.clone(Cr.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,premultipliedAlpha:!0,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new at,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ye({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Pr.BlurDirectionX=new st(1,0);Pr.BlurDirectionY=new st(0,1);var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tc=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=Bn.clone(Qa.uniforms),this.material=new vr({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ua?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var{lerp:Ls}=pc,fi=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let n=0;n<256;n++)fi[256+n]=fi[n];function Bu(n){return n*n*n*(n*(n*6-15)+10)}function ns(n,t,e,i){let s=n&15,r=s<8?t:e,a=s<4?e:s==12||s==14?t:i;return((s&1)==0?r:-r)+((s&2)==0?a:-a)}var Ec=class{noise(t,e,i){let s=Math.floor(t),r=Math.floor(e),a=Math.floor(i),o=s&255,l=r&255,c=a&255;t-=s,e-=r,i-=a;let h=t-1,u=e-1,d=i-1,f=Bu(t),p=Bu(e),x=Bu(i),m=fi[o]+l,g=fi[m]+c,_=fi[m+1]+c,b=fi[o+1]+l,y=fi[b]+c,T=fi[b+1]+c;return Ls(Ls(Ls(ns(fi[g],t,e,i),ns(fi[y],h,e,i),f),Ls(ns(fi[_],t,u,i),ns(fi[T],h,u,i),f),p),Ls(Ls(ns(fi[g+1],t,e,d),ns(fi[y+1],h,e,d),f),Ls(ns(fi[_+1],t,u,d),ns(fi[T+1],h,u,d),f),p),x)}};function _n(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var he=(n,t,e)=>Math.min(e,Math.max(t,n)),Gi=(n,t,e)=>n+(t-n)*e,Se=(n,t,e)=>{let i=he((e-n)/(t-n),0,1);return i*i*(3-2*i)},ss=(n,t,e,i)=>Gi(n,t,1-Math.exp(-e*i));function Ac(n,t){return((t-n+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}function ku(n,t,e){return n+Ac(n,t)*e}var Gv=new Ec;function Vv(n,t,e=0){return Gv.noise(n,e*17.13+3.7,t)}function to(n,t,e=4,i=0){let s=1,r=1,a=0,o=0;for(let l=0;l<e;l++)a+=s*Vv(n*r,t*r,i+l),o+=s,s*=.5,r*=2;return a/o}var Wv="٠١٢٣٤٥٦٧٨٩",pt=n=>String(n).replace(/\d/g,t=>Wv[t]);function Ce(n,t=Math.random){let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}var Xv=[[0,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24],[4.6,529722,1979240,11123967,.55,6651844,3748947,.9,1385806,1,.24],[5.5,1915512,15305308,16756858,.15,7571128,2894904,.9,8088192,.4,.42],[6,3828408,16757628,16757370,0,10137816,4866616,.95,13214862,.1,.6],[6.3,4554956,16763284,16761998,.7,11059428,5590080,1,13808796,0,.72],[7.4,4164576,16769720,16769200,2,12375807,7037520,1.05,14078660,0,.9],[9.5,2916326,12181759,16772820,2.7,13624575,8025184,1.1,12115190,0,1],[13,2586595,12904191,16775143,2.9,13953279,8288356,1.1,12574968,0,1],[16,3506652,13952754,16772556,2.7,13623542,8024156,1.05,13163754,0,.96],[17.3,4876968,16757611,16753246,1.6,12628160,6969928,1,14198148,0,.82],[18,3753866,15758922,16747088,0,9472180,3945528,.92,11563112,.15,.56],[18.5,1976934,12078930,11123967,.2,6449828,2368562,.9,5454940,.6,.36],[19.4,661048,2305122,11123967,.55,6651844,3748947,.9,1385806,1,.24],[24,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24]],Rc=Xv.map(n=>({t:n[0],zen:new at(n[1]),hor:new at(n[2]),sun:new at(n[3]),li:n[4],hs:new at(n[5]),hg:new at(n[6]),hi:n[7],fog:new at(n[8]),stars:n[9],day:n[10]})),Tp=new at(9081244),Cc=1400,Pc=class{constructor(t){this.scene=t,this.time=9.2,this.speed=.02,this.overcast=0,this.rain=0,this._overT=0,this._rainT=0,this._anim=null,this.sunDir=new P(0,1,0),this.moonDir=new P(0,-1,0),this.lightDir=new P(0,1,0),this.night=0,this.U={uTime:{value:0},uSunDir:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLightDir:{value:this.lightDir},uSunColor:{value:new at},uSunWarm:{value:new at(16769704)},uZenith:{value:new at},uHorizon:{value:new at},uFogColor:{value:new at},uFog:{value:new st(160,1e3)},uDay:{value:1},uStars:{value:0},uCloud:{value:.35},uOvercast:{value:0}};let e=new qt(new jn(1500,40,20),new ye({side:ei,depthWrite:!1,fog:!1,uniforms:this.U,vertexShader:`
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
          }`}));e.frustumCulled=!1,e.renderOrder=-10,this.dome=e,t.add(e),this.sun=new Da(16777215,3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.left=-75,i.camera.right=75,i.camera.top=75,i.camera.bottom=-75,i.camera.near=1,i.camera.far=520,i.bias=-18e-5,i.normalBias=.13,i.radius=2.2,t.add(this.sun,this.sun.target),this.hemi=new Pa(16777215,7829367,1),t.add(this.hemi),this.fog=new oa(12377333,160,1e3),t.fog=this.fog;let s=new Float32Array(Cc*6);this._rainSeed=new Float32Array(Cc*3);for(let a=0;a<Cc;a++)this._rainSeed[a*3]=(Math.random()-.5)*70,this._rainSeed[a*3+1]=Math.random()*40,this._rainSeed[a*3+2]=(Math.random()-.5)*70;let r=new oe;r.setAttribute("position",new me(s,3)),this.rainMesh=new ys(r,new Zn({color:12572415,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,t.add(this.rainMesh),this._s={zen:new at,hor:new at,sun:new at,hs:new at,hg:new at,fog:new at,li:1,hi:1,stars:0,day:1}}sample(t){let e=0;for(;e<Rc.length-2&&t>=Rc[e+1].t;)e++;let i=Rc[e],s=Rc[e+1],r=he((t-i.t)/(s.t-i.t),0,1),a=this._s;return a.zen.lerpColors(i.zen,s.zen,r),a.hor.lerpColors(i.hor,s.hor,r),a.sun.lerpColors(i.sun,s.sun,r),a.hs.lerpColors(i.hs,s.hs,r),a.hg.lerpColors(i.hg,s.hg,r),a.fog.lerpColors(i.fog,s.fog,r),a.li=Gi(i.li,s.li,r),a.hi=Gi(i.hi,s.hi,r),a.stars=Gi(i.stars,s.stars,r),a.day=Gi(i.day,s.day,r),a}setTime(t){this.time=(t%24+24)%24,this._anim=null}animateTo(t,e=2.5){return new Promise(i=>{let s=((t-this.time)%24+24)%24;if(s<.01){i();return}this._anim&&this._anim.res(),this._anim={from:this.time,delta:s,dur:e,e:0,res:i}})}setWeather(t){this._overT=t==="rain"?1:t==="cloudy"?.55:0,this._rainT=t==="rain"?1:0}update(t,e,i){if(this.U.uTime.value+=t,this._anim){let c=this._anim;c.e+=t;let h=he(c.e/c.dur,0,1),u=h*h*(3-2*h);this.time=(c.from+c.delta*u)%24,h>=1&&(this._anim=null,c.res())}else if(this.speed){let c=this.time>19.4||this.time<4.8?3:1;this.time=(this.time+this.speed*c*t)%24}this.overcast=Gi(this.overcast,this._overT,1-Math.exp(-.9*t)),this.rain=Gi(this.rain,this._rainT,1-Math.exp(-.9*t));let s=this.sample(this.time),r=(this.time-6)/12*Math.PI;this.sunDir.set(Math.cos(r),Math.sin(r)*.9,Math.sin(r)*.38+.14).normalize(),this.moonDir.set(Math.cos(r+Math.PI)*.8,Math.sin(r+Math.PI)*.9,Math.sin(r+Math.PI)*.3-.3).normalize(),this.lightDir.copy(this.sunDir.y>0?this.sunDir:this.moonDir),this.lightDir.y<.16&&(this.lightDir.y=.16,this.lightDir.normalize()),this.night=1-Se(.25,.7,s.day);let a=this.U,o=this.overcast;a.uZenith.value.copy(s.zen).multiplyScalar(.68),a.uHorizon.value.copy(s.hor),a.uSunColor.value.copy(s.sun).multiplyScalar(1-o*.8),a.uDay.value=s.day*(1-o*.25),a.uStars.value=s.stars,a.uOvercast.value=o,a.uFogColor.value.copy(s.fog).lerp(Tp,o*.6).multiplyScalar(1-o*.15*(1-s.day));let l=1+Math.max(0,(e?e.position.y:0)-30)/110;if(a.uFog.value.set(Gi(26,12,o)*l,Gi(475,245,o)*l),this.fog.color.copy(a.uFogColor.value),this.fog.near=a.uFog.value.x,this.fog.far=a.uFog.value.y,this.sun.color.copy(s.sun),this.sun.intensity=s.li*(1-o*.7),this.sun.position.copy(i).addScaledVector(this.lightDir,240),this.sun.target.position.copy(i),this.hemi.color.copy(s.hs).lerp(Tp,o*.5),this.hemi.groundColor.copy(s.hg).multiplyScalar(1.28),this.hemi.intensity=s.hi*(1.4+.65*this.night)*(1-o*.12),this.dome.position.copy(e.position),this.rain>.02){this.rainMesh.visible=!0,this.rainMesh.material.opacity=.55*this.rain;let c=this.rainMesh.geometry.attributes.position.array,h=this._rainSeed,u=e.position.x,d=e.position.y,f=e.position.z,p=this.U.uTime.value;for(let x=0;x<Cc;x++){let m=u+h[x*3],g=f+h[x*3+2],_=d+22-(h[x*3+1]+p*34)%40,b=x*6;c[b]=m,c[b+1]=_,c[b+2]=g,c[b+3]=m+.12,c[b+4]=_-.9,c[b+5]=g}this.rainMesh.geometry.attributes.position.needsUpdate=!0}else this.rainMesh.visible=!1}};function Ap(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new oe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Ep(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ep(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new me(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ic=new Zt,Lc=new ci,Dc=new _i,Rp=new P,Cp=new P,Nc=new at,Hu={value:0},xe=class{constructor(){this.parts=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let d=t.index?t.toNonIndexed():t.clone();t.dispose(),Dc.set(a,o,l),Lc.setFromEuler(Dc),Ic.compose(Rp.set(i,s,r),Lc,Cp.set(c,h,u)),d.applyMatrix4(Ic),Nc.set(e);let f=d.attributes.position.count,p=new Float32Array(f*3);for(let x=0;x<f;x++)p[x*3]=Nc.r,p[x*3+1]=Nc.g,p[x*3+2]=Nc.b;d.setAttribute("color",new me(p,3));for(let x of Object.keys(d.attributes))x!=="position"&&x!=="normal"&&x!=="color"&&d.deleteAttribute(x);return d.attributes.normal||d.computeVertexNormals(),this.parts.push(d),this}box(t,e,i,s,r=0,a=0,o=0,l=0){return this.add(new vi(t,e,i),s,r,a,o,0,l,0)}cyl(t,e,i,s,r=0,a=0,o=0,l=10,c=!1){return this.add(new Ji(t,e,i,l,1,c),s,r,a,o)}sphere(t,e,i=0,s=0,r=0,a=1,o=1,l=1,c=12,h=8){return this.add(new jn(t,c,h),e,i,s,r,0,0,0,a,o,l)}dome(t,e,i=0,s=0,r=0,a=1,o=18){return this.add(new jn(t,o,9,0,Math.PI*2,0,Math.PI/2),e,i,s,r,0,0,0,1,a,1)}cone(t,e,i,s=0,r=0,a=0,o=10){return this.add(new ki(t,e,o),i,s,r,a)}torus(t,e,i,s=0,r=0,a=0,o=Math.PI/2,l=24,c=Math.PI*2,h=0,u=0){return this.add(new Ra(t,e,6,l,c),i,s,r,a,o,h,u)}archTop(t,e,i,s,r,a,o=0){let l=new Ji(t/2,t/2,e,14,1,!1,0,Math.PI);return l.rotateX(Math.PI/2),l.rotateZ(Math.PI/2),this.add(l,i,s,r,a,0,o,0)}arch(t,e,i,s,r,a,o=0,l=.12){return this.add(new vi(t,e,l),i,s,r+e/2,a,0,o,0),this.archTop(t,l,i,s,r+e,a,o)}merge(t,e=0,i=0,s=0,r=0,a=1){let o=t.clone();return Dc.set(0,r,0),Lc.setFromEuler(Dc),Ic.compose(Rp.set(e,i,s),Lc,Cp.set(a,a,a)),o.applyMatrix4(Ic),this.parts.push(o),this}get empty(){return this.parts.length===0}geometry(){let t=Ap(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t.computeBoundingSphere(),t}mesh(t,e=!0){let i=new qt(this.geometry(),t);return i.castShadow=e,i.receiveShadow=e,i}},Le={flat:new ze({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),smooth:new ze({vertexColors:!0,roughness:.7,metalness:0}),double:new ze({vertexColors:!0,roughness:.9,flatShading:!0,side:Re}),gold:new ze({color:15251530,roughness:.35,metalness:.35,emissive:4862464,emissiveIntensity:.6})};function Fc(n=1){let t=new hi({vertexColors:!0,toneMapped:!1});return t.color.setScalar(n),t}function Pp(n,t=0,e=.02){return n.customProgramCacheKey=()=>`wind:${t}:${e}`,n.onBeforeCompile=i=>{i.uniforms.uWind=Hu,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       #ifdef USE_INSTANCING
         float wph = instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17;
       #else
         float wph = 0.0;
       #endif
       float wamt = max(position.y - ${t.toFixed(2)}, 0.0) * ${e.toFixed(4)};
       transformed.x += sin(uWind * 1.3 + wph + position.y * 0.35) * wamt;
       transformed.z += cos(uWind * 1.1 + wph * 1.3) * wamt * 0.7;`)},n}function Gu(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,n,t);let a=new Ln(s);return a.colorSpace=Oe,a.anisotropy=8,i.repeat&&(a.wrapS=a.wrapT=ar,a.repeat.set(i.repeat[0],i.repeat[1])),a}function Ip(n=[160,160]){return Gu(256,256,(t,e,i)=>{let s=t.createImageData(e,i);for(let r=0;r<e*i;r++){let a=205+Math.random()*50;s.data[r*4]=a,s.data[r*4+1]=a,s.data[r*4+2]=a,s.data[r*4+3]=255}t.putImageData(s,0,0);for(let r=0;r<260;r++){let a=Math.random()<.5?255:170;t.fillStyle=`rgba(${a},${a},${a},.22)`,t.beginPath(),t.arc(Math.random()*e,Math.random()*i,1+Math.random()*3.5,0,7),t.fill()}},{repeat:n})}function Lp(n=!1){return Gu(512,512,(t,e,i)=>{t.fillStyle="#0b0b0e",t.fillRect(0,0,e,i),t.strokeStyle="rgba(60,60,70,.35)",t.lineWidth=1;for(let a=0;a<e;a+=6)t.beginPath(),t.moveTo(a,0),t.lineTo(a,i),t.stroke();let s=i*.24,r=i*.13;t.fillStyle="#17130a",t.fillRect(0,s,e,r),t.fillStyle="#d9a93a",t.fillRect(0,s,e,5),t.fillRect(0,s+r-5,e,5),t.strokeStyle="#e8bd55",t.lineWidth=3;for(let a=0;a<4;a++){let o=a*(e/4)+14,l=e/4-28,c=s+14,h=r-28;t.beginPath(),t.roundRect(o,c,l,h,h/2),t.stroke(),t.fillStyle="#e8bd55";for(let u=0;u<5;u++)t.beginPath(),t.ellipse(o+l*(.14+u*.18),c+h/2,8,h*.28,u%2?.5:-.5,0,7),t.fill()}t.fillStyle="#c99a30";for(let a=0;a<4;a++){let o=(a+.5)*(e/4),l=s+r+44;t.save(),t.translate(o,l),t.rotate(Math.PI/4),t.fillRect(-15,-15,30,30),t.restore(),t.fillStyle="#0b0b0e",t.beginPath(),t.arc(o,l,8,0,7),t.fill(),t.fillStyle="#c99a30"}if(n){let a=e*.1,o=e*.2,l=i*.58,c=i*.27;t.fillStyle="#e2b246",t.fillRect(a-6,l-6,o+12,c+12),t.fillStyle="#f3d27a",t.fillRect(a,l,o,c),t.strokeStyle="#a97a1c",t.lineWidth=3,t.strokeRect(a+6,l+6,o/2-9,c-12),t.strokeRect(a+o/2+3,l+6,o/2-9,c-12);for(let h=0;h<4;h++)t.strokeRect(a+14,l+16+h*(c/4.4),o/2-25,c/6),t.strokeRect(a+o/2+11,l+16+h*(c/4.4),o/2-25,c/6)}})}var Uc=null;function Ds(){return Uc||(Uc=Gu(128,128,(n,t,e)=>{let i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.55)"),i.addColorStop(.6,"rgba(255,255,255,.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),Uc)}var Vu={value:0},qv='"Cairo","Segoe UI",Tahoma,sans-serif',$v='"Amiri","Cairo","Segoe UI",serif';function Yv(n,t,e){let i=[];for(let s of String(t).split(`
`)){let r=s.split(" "),a="";for(let o of r){let l=a?a+" "+o:o;n.measureText(l).width>e&&a?(i.push(a),a=o):a=l}i.push(a)}return i}function Zv(n,t,e){let i=e.size||44,s=e.pad??20,r=`${e.weight||800} ${i}px ${e.quran?$v:qv}`,a=n.getContext("2d",{willReadFrequently:!0});a.font=r;let o=Yv(a,t,e.maxWidth||680),l=0;for(let h of o)l=Math.max(l,a.measureText(h).width);let c=i*1.5;return n.width=Math.ceil(l+s*2+8),n.height=Math.ceil(o.length*c+s*2),a.font=r,a.direction="rtl",a.textAlign="center",a.textBaseline="middle",e.plain?(a.shadowColor=e.shadow||"rgba(0,0,0,.85)",a.shadowBlur=12):(a.fillStyle=e.bg||"rgba(8,20,48,.84)",a.beginPath(),a.roundRect(3,3,n.width-6,n.height-6,e.radius??26),a.fill(),a.lineWidth=4,a.strokeStyle=e.border||"#e9b949",a.stroke()),a.fillStyle=e.color||"#ffffff",o.forEach((h,u)=>a.fillText(h,n.width/2,s+c*(u+.5))),{w:n.width,h:n.height}}function Dp(n){return Se(2.5,6,n)}function rs(n,t={}){let e=document.createElement("canvas"),i=new Ln(e);i.colorSpace=Oe;let s=new ji({map:i,transparent:!0,depthWrite:!1,fog:!1}),r=new fn(s);return r.setText=(a,o)=>{o&&Object.assign(t,o),r.userData.text=a;let{w:l,h:c}=Zv(e,a,t);i.dispose(),i.needsUpdate=!0;let h=(t.scale||1)/100;r.scale.set(l*h,c*h,1)},r.setText(n),r.renderOrder=20,r}var vn=3500,Oc=class{constructor(t){this.n=0,this.pos=new Float32Array(vn*3),this.col=new Float32Array(vn*3),this.siz=new Float32Array(vn),this.vel=new Float32Array(vn*3),this.base=new Float32Array(vn*3),this.life=new Float32Array(vn),this.max=new Float32Array(vn),this.grav=new Float32Array(vn),this.bsize=new Float32Array(vn);let e=new oe;e.setAttribute("position",new me(this.pos,3)),e.setAttribute("aColor",new me(this.col,3)),e.setAttribute("aSize",new me(this.siz,1)),this.scale={value:600};let i=new ye({transparent:!0,depthWrite:!1,blending:yi,uniforms:{uScale:this.scale},vertexShader:`
        attribute vec3 aColor; attribute float aSize; uniform float uScale; varying vec3 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying vec3 vC;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * a * 1.6, a); }`});this.points=new da(e,i),this.points.frustumCulled=!1,this.points.renderOrder=30,e.setDrawRange(0,0),t.add(this.points),this._c=new at}emit(t,e,i,s,r,a,o,l=1,c=.3,h=0){if(this.n>=vn)return;let u=this.n++;this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=s,this.vel[u*3+1]=r,this.vel[u*3+2]=a,this._c.set(o),this.base[u*3]=this._c.r,this.base[u*3+1]=this._c.g,this.base[u*3+2]=this._c.b,this.life[u]=l,this.max[u]=l,this.grav[u]=h,this.bsize[u]=c}burst(t,e,i=30,s=4,r=1,a=.35,o=4){for(let l=0;l<i;l++){let c=Math.random()*Math.PI*2,h=Math.acos(Math.random()*2-1),u=s*(.4+Math.random()*.8);this.emit(t.x,t.y,t.z,Math.sin(h)*Math.cos(c)*u,Math.abs(Math.cos(h))*u*1.1,Math.sin(h)*Math.sin(c)*u,e,r*(.6+Math.random()*.7),a*(.6+Math.random()*.8),o)}}fountain(t,e,i=120,s=14){for(let r=0;r<i;r++){let a=Math.random()*Math.PI*2,o=Math.random()*2.2;this.emit(t.x+Math.cos(a)*o,t.y+Math.random()*1.5,t.z+Math.sin(a)*o,Math.cos(a)*(1+Math.random()*2.5),s*(.5+Math.random()*.7),Math.sin(a)*(1+Math.random()*2.5),e[r%e.length],1.6+Math.random()*1.4,.35+Math.random()*.45,9)}}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){let a=--this.n;if(e!==a){for(let o=0;o<3;o++)this.pos[e*3+o]=this.pos[a*3+o],this.vel[e*3+o]=this.vel[a*3+o],this.base[e*3+o]=this.base[a*3+o];this.life[e]=this.life[a],this.max[e]=this.max[a],this.grav[e]=this.grav[a],this.bsize[e]=this.bsize[a]}continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.max[e],r=Math.min(1,s*2.2);this.col[e*3]=this.base[e*3]*r,this.col[e*3+1]=this.base[e*3+1]*r,this.col[e*3+2]=this.base[e*3+2]*r,this.siz[e]=this.bsize[e]*(.5+.5*s),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=!0,i.attributes.aColor.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0}};function zc(n,t=70,e=1.1){let i=new Ji(e*.55,e,t,16,1,!0);i.translate(0,t/2,0);let s=new ye({transparent:!0,depthWrite:!1,blending:yi,side:Re,uniforms:{uColor:{value:new at(n)},uTime:Vu,uAlpha:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uAlpha; varying vec2 vUv;
      void main(){
        float a = pow(1.0 - vUv.y, 1.7);
        a *= 0.6 + 0.22 * sin(vUv.y * 34.0 - uTime * 2.6);
        gl_FragColor = vec4(uColor * 1.5, a * uAlpha * 0.7);
      }`}),r=new qt(i,s);return r.renderOrder=25,r}function Bc(n=16766042,t=2.4,e=40){let i=new Ae,s=new Ss(t*.78,t,48);s.rotateX(-Math.PI/2);let r=new hi({color:n,transparent:!0,opacity:.9,blending:yi,depthWrite:!1,side:Re,toneMapped:!1}),a=new qt(s,r);a.position.y=.12;let o=new bs(t*.78,40);o.rotateX(-Math.PI/2);let l=new qt(o,new hi({color:n,transparent:!0,opacity:.16,blending:yi,depthWrite:!1,toneMapped:!1}));l.position.y=.1;let c=zc(n,e,t*.42),h=new qt(new ki(.5,1.1,4),new hi({color:n,toneMapped:!1}));return h.rotation.x=Math.PI,i.add(a,l,c,h),i.userData.setColor=u=>{r.color.set(u),l.material.color.set(u),c.material.uniforms.uColor.value.set(u),h.material.color.set(u)},i.userData.update=u=>{let d=1+Math.sin(u*3)*.07;a.scale.set(d,1,d),h.position.y=3.6+Math.sin(u*2.4)*.35,h.rotation.y=u*1.5},i.userData.update(0),i}function Np(n=16766042,t=.45,e=null,i={}){let s=new Ae,r=new at(n),a=new qt(new Ea(t,2),new hi({color:r.clone().multiplyScalar(1.7),toneMapped:!1})),o=new fn(new ji({map:Ds(),color:r,transparent:!0,blending:yi,depthWrite:!1,fog:!1}));if(o.scale.setScalar(t*6),s.add(a,o),s.userData.core=a,s.userData.halo=o,e){let l=rs(e,{scale:.85,...i});l.position.y=t+.35+l.scale.y/2,s.add(l),s.userData.label=l}return s}var jv=new Set(Object.values(Le));function Up(n){n.traverse(t=>{if(t.userData.shared)return;t.geometry&&t.geometry.dispose();let e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(i=>{jv.has(i)||(i.map&&i.map.isCanvasTexture&&i.map!==Ds()&&i.map.dispose(),i.dispose())})})}var Yu={};Rm(Yu,{COUNTRY_KEYS:()=>Ns,T:()=>ne,buildHeights:()=>Xu,buildMapCanvas:()=>Hc,buildTerrainMesh:()=>qu,buildWater:()=>$u,coastPoint:()=>ly,countryAt:()=>Lr,drawRose:()=>Wp,heightAt:()=>sn,labelSpot:()=>Vp,seaPoint:()=>oy,slopeAt:()=>Hp,worldToMap:()=>Ei});var ie={countries:[{key:"sa",name:"المملكة العربية السعودية",rings:[[293.8,285.5,169.2,305,132.4,324.8,107.3,357.9,101.5,373.7,88.8,381.4,81.6,381.2,71.1,366.5,53.4,368.2,20.5,364.8,15,364,4,359,-38,360.3,-48,363.8,-56.7,361.8,-61.6,356.9,-69.3,354.8,-78.9,362.2,-76.9,366.5,-80.4,369.4,-82.1,381.7,-79.2,387.7,-80,393.5,-82.5,394.7,-85.6,400,-95.5,408.4,-99.8,391.2,-105.9,385.1,-106.4,380.8,-113.1,373.2,-116.9,358.6,-127.1,347.6,-140,337.5,-150.3,320.2,-153.6,311,-162.1,300.4,-166.8,281.5,-175.5,262.4,-180.7,255.1,-182.1,250,-188.1,246.9,-193.9,238.8,-210.8,226.1,-219.2,224.9,-225.8,220.3,-230.7,214.3,-235.9,204.1,-245,193,-252.7,177.2,-250.2,171.5,-250.4,167.5,-257.2,150.5,-252.7,126.5,-254,117.2,-256.6,112.2,-256.3,108.9,-261.7,103.6,-259.2,103.7,-265.3,95.9,-269.1,83.9,-279.4,64.8,-286.9,55.5,-302.4,42.7,-306.7,42.5,-311.3,38.5,-318.5,37.7,-333.9,13,-330.2,6.4,-335.1,-9.1,-344.9,-25.5,-351.6,-30.6,-355.3,-44.1,-362,-47.2,-373.3,-70.1,-390.2,-92.3,-393.9,-101.2,-401.7,-109.3,-408.4,-123.4,-418.6,-137.5,-423.1,-139.9,-438.2,-142,-442.3,-138.9,-442.6,-142.8,-435.7,-159.6,-434.8,-169.6,-428.4,-199.2,-381.1,-192,-363.7,-205.8,-351.9,-223.2,-321.5,-229.2,-314.6,-244.1,-300,-252.9,-313.7,-268.2,-343.2,-299.3,-258.3,-322.8,-250.5,-328.9,-198.6,-320.2,-126.2,-280,-15.4,-192.1,55.3,-185.6,62.8,-187.1,101,-182.2,104.8,-175,107.4,-165.2,111.1,-160.8,143.9,-161.2,151.7,-142.1,159.3,-131,160.4,-126.5,158.9,-123,163.4,-118.5,177.5,-112.1,174.9,-109.6,184.7,-97.5,190.3,-96.1,198,-87,209.3,-81,216.3,-73.2,211.1,-74.9,210.3,-74,211.1,-66.9,217.8,-61.2,219,-56.7,216.4,-46.9,211.2,-47.4,220.1,-24.6,229.3,-15.3,233.5,.5,249.3,23.5,256.3,24.9,263.6,23,266.7,24.9,269.7,24.7,270,26.5,265.4,35.4,276.4,38,277.5,47.7,318.3,101.3,426.4,115.9,429.9,112,449.1,144.9,421,238.7]],capital:{name:"الرياض",x:70.8,z:19.1}},{key:"ye",name:"اليمن",rings:[[346.4,461.4,326,469.4,315.8,477.4,312.1,482.8,309.5,492.4,311.3,505.9,292.3,515.5,286.5,520.1,262.5,528.9,242.8,533.5,228.2,541.9,217.6,542.9,195.1,551.3,182.9,559.5,178,568,167.4,577.7,151.6,580,140,577.7,125.5,586.2,116.3,595.1,98.8,600.2,91.2,603.8,79.7,606.1,56.1,607,45.4,609.5,34.8,621.6,25.4,624.7,20.3,632.9,8.8,635.2,3.2,632.8,-7.3,639.4,-21.6,642.2,-36.6,636,-42.6,638.1,-43,631.9,-52.9,612.7,-50.9,593.7,-52.8,586.2,-58.6,579.5,-58.5,570.8,-62,558.3,-61.4,555.1,-65.5,543.4,-64.9,537.9,-68.1,529.2,-76.1,524.8,-74.5,520.6,-70.9,523.3,-70.4,520.6,-73.8,505.9,-68.8,489,-70.4,473.9,-61,465.9,-58,460.7,-55.6,459.7,-54.7,456,-57.6,448.3,-56,436.6,-52.6,433.8,-54.5,429.7,-45.3,422.6,-38.1,424.6,-33.4,429.4,-25.1,431.2,-15.4,427.9,24.7,426.7,35.2,431.5,40.4,432.3,71.8,435.4,88.7,433.9,98.8,447.9,105.7,448.1,117.8,440.7,123.3,425.7,147.4,394,182.6,375,301.6,356.5,332,432.3,334.9,433.7]],capital:{name:"صنعاء",x:-13.3,z:519.5}},{key:"om",name:"عُمان",rings:[[430.8,423.7,419.3,396,416.4,394.6,386,318.7,507.5,274,534.4,184.3,516,152.9,516.6,138.1,529,107.2,530,103,527.4,97.5,530.6,95.3,548.4,92.1,546.1,85.3,539.2,84.1,541.1,79.3,539.6,73,541.1,64.4,540.7,56.1,545.6,51.5,549,52.3,549.7,54.4,547.8,56.5,551.6,61.9,564.7,51.1,568.8,62.9,575,73.9,585.9,88.2,598.4,98.4,614.2,103.7,634.9,107.6,643.2,111.7,653.5,110.9,661.3,116.6,671.8,133.8,688,154.8,692.3,158.5,703.9,161.6,702.9,174.5,685.6,206.8,673.3,216.2,666.3,224.1,649.2,255.6,644.1,256.5,638.6,254.8,640,247,637,247.4,634.2,248.3,624.4,262.9,618.4,288.2,622.4,317.8,616.8,320.4,596.7,322.9,582.4,329.6,575.5,337,571.3,355.8,564.5,363.8,559.9,365.4,533.4,368.3,527.8,370.3,518.8,381.7,518.1,385.4,520.4,390.9,519.7,393.6,511,406.2,499.2,409.5,490.9,406.6,470.6,407.8,466.1,411.6,452.1,418.7,439.4,420.3]],capital:{name:"مسقط",x:646.6,z:113.3}},{key:"ae",name:"الإمارات العربية المتحدة",rings:[[562.5,-37.8,565.6,-33.7,566.7,-3,551.5,9.6,547.1,3.4,549.3,.8,548.4,-1.6,544.5,-2.5,542.3,-1.5,538.8,2.8,539.3,12.5,537.6,22.5,539.3,29.8,537.1,35.4,545,36.9,547.7,44.7,527,48.4,523.3,51,525.7,53.9,526.4,57.4,510.8,98.2,510.1,115.4,506.9,119.5,394.9,104.6,386.1,103.5,340.8,43.9,339.6,33.1,341.3,30.4,344.2,35,348.9,34.8,350.1,44.1,352.5,47.4,355.5,48.8,365.5,49.5,371.6,48.2,390.5,39.9,449.2,44,472.9,33.5,479.4,20.4,483.6,15.7,485.1,10.8,489.4,5.9,505.8,-6.1,525.9,-29.9,545.7,-45.3,552.2,-59.3,556.2,-58.5,555.2,-39.9,560.1,-36.5]],capital:{name:"أبوظبي",x:471.6,z:23.6}},{key:"qa",name:"قطر",rings:[[312.3,21.5,302.1,24.2,294.7,23.7,288.1,16.8,285.1,9.7,287.5,3.3,283.4,-15.6,282.6,-33,289,-43.8,296.8,-67.8,303,-74.3,312.1,-79,319.5,-69.7,328.6,-62.6,330.3,-54.7,325.2,-38.2,332,-13.7,331.2,-1.7,321.8,17.6]],capital:{name:"الدوحة",x:327.8,z:-22.9}},{key:"bh",name:"البحرين",rings:[[273.2,-44.7,269.2,-34.3,265.2,-38.1,256,-55.9,258.6,-68.4,254.2,-86.2,256.4,-91.4,267.9,-94,270.5,-93,267,-87.4,273.6,-77.3,274.5,-60.9]],capital:{name:"المنامة",x:269.8,z:-91.6}},{key:"kw",name:"الكويت",rings:[[190.5,-204.2,148.6,-203.6,143.9,-209.2,140.6,-221.8,135.7,-230.9,86.9,-237.3,99.8,-252.3,107.2,-263.6,120.3,-291.4,130.2,-296.1,148.8,-297.1,165.4,-290.3,166.7,-281.5,174.3,-265.7,164.8,-268.4,151.5,-256.5,151.5,-255,158.1,-253.4,166.3,-254.6,169.3,-252.7,176.5,-230.3,184.9,-217.3],[181.4,-268.8,176.3,-268.1,174.1,-271.3,170.8,-279.3,173,-284.5,176.5,-290.1,185.3,-278.4,184.9,-273.1]],capital:{name:"مدينة الكويت",x:165.4,z:-253.7}},{key:"iq",name:"العراق",rings:[[-97.3,-640.1,-93.4,-640.9,-80.5,-651.8,-74,-649.7,-67.5,-651.6,-50.5,-646.1,-43.9,-645.3,-37.5,-645.2,-30.3,-649.2,-26.2,-648.7,-23,-646.4,-22.6,-637.5,-19.4,-634.2,-6.2,-643,-1.1,-642.5,1.5,-638,4.8,-626.2,10.5,-621.7,11.8,-611.6,14.3,-608.8,18.1,-608.2,19.4,-606.4,24.4,-591.2,32.4,-589.4,41.2,-582.5,57.1,-582.5,61.3,-580.3,60.9,-579,51.8,-575.9,50.1,-572.9,49.2,-567.1,54.7,-560.1,56.5,-554.5,55.6,-551.4,47,-547,37.2,-536.7,35.5,-526.6,29.9,-527,27.5,-519.6,31.7,-510.6,25.9,-499.7,28.9,-497.7,39.6,-483.2,45.4,-483.6,45.1,-478.3,49.5,-477.3,51.1,-474.9,56.2,-466.6,53.6,-460.2,54.7,-454.4,65.5,-453.1,95.7,-432.5,104.2,-431.9,111.5,-418.3,124.3,-402.3,118.4,-384.7,118.4,-366.9,131.8,-366.4,131.9,-343,137.3,-340.8,138.6,-338,144.8,-334.9,147.5,-330.5,148.9,-323.8,153.4,-320.4,149.7,-319.4,134.3,-324.1,130.6,-322.6,130.5,-321.4,118.1,-326.4,104.2,-325.7,99.8,-324,94.9,-319.4,87,-301.4,78.4,-289,71.8,-281.7,64.7,-280.2,-2.9,-286.4,-108.8,-370.4,-178,-408.9,-227.6,-417.2,-221.6,-422.5,-223.5,-427.3,-231.8,-425.2,-234.2,-432.7,-231.1,-433.6,-242.6,-472.9,-165,-515.8,-155.1,-518.3,-152.9,-520.2,-144.6,-535.4,-143.7,-558.6,-138,-574.4,-138.2,-581.9,-142.5,-593.7,-140.5,-607.6,-135.5,-613.4,-120.5,-617.2,-97.7,-637.9]],capital:{name:"بغداد",x:-16.2,z:-470.2}},{key:"sy",name:"سوريا",rings:[[-419.9,-619.2,-409.4,-615.5,-407.5,-620.1,-401.5,-623.1,-400.3,-630.6,-396.3,-632.8,-389.8,-633.4,-393.8,-643.3,-391.4,-654.3,-389,-658.8,-377.4,-656.8,-372.3,-652.1,-357.4,-651.6,-326.8,-663.2,-316.6,-661.5,-303.5,-653.9,-279.5,-653.4,-252.8,-659.9,-224.8,-672,-214.6,-672.5,-202.2,-670.7,-192.1,-671.6,-177,-674.6,-170,-676.9,-165.6,-680.5,-162.4,-680.3,-159.7,-677.9,-158.3,-670.3,-181,-649.6,-196.1,-645.9,-201,-640.1,-203.1,-626.2,-198.7,-614.4,-198.6,-606.8,-204.2,-591.1,-205.1,-567.9,-215.6,-550.8,-225.5,-548.3,-291.8,-511.7,-382.4,-458.2,-400.5,-461.4,-406.8,-466.2,-413.2,-467.9,-419.9,-475.9,-424.3,-476.9,-419.2,-486.5,-420.9,-492.7,-419.5,-494.8,-422.2,-503.5,-420.9,-508.1,-414.2,-514.9,-418,-518.6,-416.8,-521.5,-411.9,-525.9,-400.8,-526.3,-404.1,-528.7,-403.6,-531.6,-397.1,-536,-391.9,-543.3,-395.1,-552.8,-402.2,-555.8,-398,-560.9,-400.1,-562.9,-403.6,-563.8,-404.9,-561.7,-416.5,-561.6,-420.2,-575.9,-417.9,-588.2,-419.6,-597,-425.1,-603.7,-422.1,-616.2]],capital:{name:"دمشق",x:-403.9,z:-511.6}},{key:"lb",name:"لبنان",rings:[[-475.6,-573.5,-457.3,-573.8,-455.3,-577.1,-449.8,-575.6,-446.6,-572.4,-453.2,-564.5,-442,-559.8,-436.9,-544.9,-440.1,-538.8,-445.2,-533.4,-451.6,-530.2,-455.3,-526.5,-456.2,-522,-450.9,-518.1,-468.3,-517.6,-476.1,-510.7,-477.9,-506,-475.9,-503,-472.4,-501.2,-472.7,-498.7,-499.5,-476,-500.8,-478.2,-503.8,-476.8,-506.3,-467.6,-511.6,-464.5,-530.8,-465.1,-521.9,-486.8,-516.4,-494.6,-505.2,-521,-498.8,-531.6,-496.5,-546.9,-486.6,-560.1,-479.1,-564,-475.6,-567.8]],capital:{name:"بيروت",x:-506,z:-521.7}},{key:"jo",name:"الأردن",rings:[[-434.7,-422.9,-430.2,-422,-423.3,-413.7,-416.7,-412,-410.3,-407,-391.8,-403.8,-310.7,-452.1,-298.9,-411.9,-302.1,-410.9,-299.7,-403.3,-291.2,-405.4,-289.2,-400.4,-303,-389.1,-386,-366,-343.7,-320.7,-358.1,-312.1,-364,-298.3,-394.5,-291.7,-406,-274.7,-423,-261.2,-469.3,-268.2,-466.3,-288,-461.4,-304.2,-461.4,-317,-449,-349.6,-450.6,-354.1,-446.6,-374.3,-444.1,-378.6,-445.3,-388.6,-443.5,-400.2,-443.5,-418.6,-442,-420.5]],capital:{name:"عمّان",x:-428.7,z:-387}},{key:"ps",name:"فلسطين",rings:[[-497.1,-346.3,-499.9,-331.4,-497.7,-325.5,-512.2,-289.2,-513.9,-283,-513.9,-266.3,-517.8,-256.5,-523.1,-231.2,-526.8,-226.6,-540.1,-269.3,-547.1,-284.5,-565,-336.9,-549.6,-353,-539.1,-371.2,-532.3,-389.2,-525.8,-414.2,-517.4,-435.3,-515.7,-442.2,-499.3,-441.7,-494.8,-444.4,-492.7,-452.2,-490.1,-453.4,-489,-451.6,-474.5,-463.1,-476.3,-453.8,-472.6,-445.3,-474.5,-442.5,-472.2,-434.2,-479,-421.3,-488.6,-418.2,-490.5,-415.7,-491.7,-401.1,-490.5,-391.7,-492.9,-376.5,-491.3,-363.4,-494.6,-357.8]],capital:{name:"القدس",x:-509.1,z:-364.3}},{key:"eg",name:"مصر",rings:[[-491.4,117.4,-711.7,117.5,-709.5,110.6,-710.6,108.7,-713,108.2,-714.8,108.8,-718.7,117.1,-720.8,117.5,-973.3,117.5,-973.3,-203.9,-984.6,-249.5,-977.4,-260.9,-973.5,-275.2,-977.4,-287.9,-978.4,-300.2,-966.3,-314.5,-963.3,-309.1,-957,-308.1,-936.3,-312.9,-881.4,-302.1,-869.6,-294.7,-857.8,-293.9,-852.2,-289.6,-830.1,-287.5,-807.4,-277.6,-793,-282,-772.7,-295.4,-767.9,-297.1,-760.8,-296.8,-753.7,-305.6,-732.4,-310.5,-734,-308.6,-747,-303.9,-741.5,-303.2,-735.8,-304.9,-729.2,-305.9,-727.2,-311.7,-725.9,-312.2,-708.1,-305.7,-704.7,-305.6,-693.3,-309.5,-683.3,-300.4,-685.8,-300.6,-693.2,-306.8,-693.8,-303.7,-698,-298.3,-688.4,-295.1,-684.6,-289.3,-680.4,-290.5,-677.3,-294.2,-680.1,-298.3,-678.6,-298.4,-664.3,-288.3,-643,-292.8,-640.4,-289,-632.9,-291.1,-621.3,-291.1,-611.6,-293.3,-599.7,-299.7,-586.2,-260.5,-581,-249.1,-571.1,-217.1,-577.9,-207.9,-582.7,-184.9,-589.6,-167,-591.5,-151.8,-598.8,-140.5,-605.9,-143.4,-617.5,-153.2,-624.2,-162.5,-638.2,-176.5,-643,-194.8,-653.5,-208.6,-659.5,-219.1,-665.9,-239.3,-669.6,-237.2,-669,-233.8,-674.2,-224,-672.6,-219.6,-664.5,-210.2,-662.1,-192.5,-657,-186.2,-652.3,-176.3,-640.1,-160.4,-628.1,-149.9,-626.1,-146.5,-625.9,-133.5,-619.9,-121.6,-615.7,-118.3,-613.8,-114.6,-609.4,-90.6,-605.6,-86.3,-594.4,-62.7,-584.8,-47.8,-559.2,6.6,-547.9,20.9,-535.5,30.6,-541.6,30,-545.2,31.4,-546.7,37.7,-546,52.8,-539,75,-530.2,84.2,-517.4,89.1,-509.8,99.7,-493,112.9]],capital:{name:"القاهرة",x:-719.6,z:-242.3}}],regions:[{name:"المنطقة الشرقية",seat:"الدمام",x:216.1,z:101.8,rings:[[244.2,16.4,247.3,21.6,251.4,24.8,256.4,25.1,261.4,22.1,263.7,22.1,265.3,22.8,265.1,27.1,269.1,21.8,273.5,24,266.6,30.4,264.1,36.9,267,37.4,269.8,36.2,276.5,39.4,277.5,47.7,318.4,101,426.4,115.9,429.9,112,449,145.9,421.1,238.8,293.8,285.6,173,303.5,169,305,131.9,325.2,107.6,357.3,100.8,374.6,137.8,67.5,137.4,51.4,131.1,38.7,120.3,27.9,105.3,17,103.7,14.4,102.4,-50.4,100.9,-54.5,85.3,-61.4,75.5,-71.4,65.2,-70.8,50,-80.6,36.5,-82.6,27.2,-91.5,20.2,-93.1,8.2,-99.9,6.2,-102.1,4,-108.5,-3.1,-114.6,-4.8,-118.9,-2.4,-125.2,6.8,-136.6,21.8,-164,27.6,-171.3,37.7,-178.3,62.8,-187.1,101.1,-182.4,106,-171.9,107.3,-165.4,111,-160.8,143.4,-161.1,146.2,-158.9,146.6,-155.3,145,-154,147.8,-154.9,147.2,-150.8,151.3,-146,150.6,-142.8,152.7,-138,158.7,-136.2,156.6,-134,162.5,-127.7,161,-123.7,161.2,-127.3,159.2,-124.5,159.5,-127.8,158.2,-122.5,159.5,-123.8,159.7,-121.2,160.7,-122.2,161.5,-120.1,162.4,-121.2,162.1,-117.7,160.4,-117.7,162,-117.4,163.3,-118.7,163.1,-115.8,164.2,-116.1,163.9,-117.5,166.2,-118.1,169.8,-115.6,170,-114.2,170.5,-115.2,175.5,-115.1,180.2,-112,180.8,-110,179.6,-111.3,178.7,-110.2,172.6,-109.7,176.3,-107.5,177.7,-109,178.7,-108.4,177,-104.6,179.3,-105.8,180.8,-105.2,181.2,-98.7,182.1,-97.6,183.2,-99.3,185,-98.6,183.4,-96,184.8,-95.3,185.9,-96.9,185.8,-95.7,189.7,-95.3,188.2,-97.2,191.8,-98.1,191.7,-93.9,197.2,-87.1,204.5,-82.6,208.8,-81.7,216.6,-73.4,216.8,-72.2,213.8,-74.5,210.9,-75,210.2,-77.2,209.2,-75.4,211.2,-65.4,218,-61.1,219.1,-57.4,218.9,-51.2,216.5,-50,215.9,-43.9,211.3,-51.7,208.9,-48.8,210.3,-45.8,209.5,-42.3,210.8,-42.5,210.9,-43.9,214.2,-41.8,215.3,-39.5,214.9,-36.1,220.8,-25,216.7,-29.7,216.2,-28.2,217.6,-26.9,218.2,-27.6,224.7,-18,225.8,-17,226.1,-19.5,227.3,-17.2,229.9,-15.9,232,-10.2,233.7,2,235.6,2.6,240.7,10.1,242.2,16.9]]},{name:"منطقة الحدود الشمالية",seat:"عرعر",x:-126.3,z:-226.5,rings:[[-250,-328.7,-196.3,-319.3,-126.2,-280,-93,-252.6,-15.2,-192.1,55.4,-185.6,58.4,-186.2,31.8,-175.1,24.3,-167.7,6.8,-136.6,-3.3,-123.7,-4.8,-118,-2.6,-114,-6.3,-110.5,-9,-111.6,-12.4,-116,-22.3,-123.9,-36.9,-126.4,-40.6,-128.4,-55.5,-154.9,-58.1,-155.2,-66,-150.7,-75.3,-153.9,-83.3,-154.1,-85.7,-156.1,-87.1,-163,-88.4,-163.9,-96.9,-160.8,-101.1,-160.6,-105.9,-163.3,-112.9,-170.7,-129.4,-174.7,-142.4,-173.1,-157.3,-176.8,-182.9,-171.4,-191.2,-174,-184.1,-181.7,-182.8,-198.3,-180.9,-202.2,-139.8,-227.8,-134.4,-232.3,-133.8,-235.2,-142.9,-242.6,-149.3,-252.9,-152.1,-254.2,-164.3,-255.7,-176.9,-263.7,-206.8,-263.9,-212.2,-265.3,-219.9,-270.1,-248.5,-274.3,-286.1,-270.8,-291.9,-272.2,-298.4,-281.8,-304.5,-287.7,-304.8,-293.7,-299.7,-311.5,-258.2,-322.8]]},{name:"منطقة الجوف",seat:"سكاكا",x:-267.6,z:-214.4,rings:[[-383.2,-191.5,-381,-192,-363.7,-205.8,-353,-222.6,-321.6,-229.2,-314,-244.9,-299.9,-252.8,-343.2,-299.2,-299.7,-311.5,-304.8,-293.7,-304.5,-287.7,-298.4,-281.8,-293.6,-273.8,-291,-271.7,-286.1,-270.8,-248.5,-274.3,-219.9,-270.1,-212.2,-265.3,-206.8,-263.9,-176.9,-263.7,-164.3,-255.7,-152.1,-254.2,-149.3,-252.9,-142.9,-242.6,-133.8,-235.2,-134.4,-232.3,-139.8,-227.8,-180.9,-202.2,-182.8,-198.3,-184.5,-180.8,-191.2,-174,-194.8,-174.6,-210.8,-168.2,-226.6,-159.4,-234,-157.4,-250,-150,-256.7,-143.7,-260.7,-145.6,-270,-142.2,-272.6,-143.7,-273.8,-146.5,-279.7,-147.9,-283.6,-146.6,-293.6,-147.4,-300.9,-149.5,-305.7,-152.8,-308.7,-159.3,-308.9,-174.7,-311.1,-176.4,-318.4,-171.1,-323.4,-162.7,-331.9,-162.9,-341.9,-165.7,-347.7,-166,-363.2,-162.1,-366.5,-163.1,-378.8,-178.2,-390.1,-181.9,-410.5,-179.3,-417,-176.2,-433,-177.2,-432.6,-184.8,-430.2,-193.4,-428.8,-194.4,-428.5,-199.1]]},{name:"منطقة نجران",seat:"نجران",x:33.1,z:318.7,rings:[[100.8,374.6,89.5,381.4,81.9,381.3,70.4,366.1,53.9,368.5,16.1,364.3,4.8,358.9,-38.3,360,-41,362.9,-44.4,361.7,-48.2,364.8,-49.4,362.4,-56,362.5,-59.9,358.4,-58.3,332.2,-59.5,321.8,-44.6,305.2,-41.1,298.7,-32.3,295.2,-29,292.2,-27.7,285.5,-29.4,276.3,-28,273.4,-23.2,269.8,-22.7,261.4,-5.6,271.5,9.4,273.3,108.7,262.1,114.3,260.5]]},{name:"منطقة عسير",seat:"أبها",x:-87.2,z:272.7,rings:[[-59.9,358.4,-66.3,354.7,-69.5,354.6,-72.5,356.4,-76.7,349.8,-81.7,347.1,-84.2,342.3,-88.6,338.4,-90.2,332.5,-92.2,332.2,-96.7,335.6,-100.5,347,-102.7,348,-108.7,342.6,-111.6,337.5,-121.4,336.2,-125.1,330.7,-132.5,329.1,-132.3,318.3,-134.4,317.1,-139.1,317.5,-137.5,309,-141.2,297.4,-145.4,295.5,-152.7,295.1,-154.7,293,-155.6,289.1,-154.8,276.9,-151.7,278.3,-145.9,274.7,-138.8,275,-136,273.1,-134.1,266.3,-136.4,261,-135.1,251.6,-136.5,248,-138.5,247.1,-142.2,248,-137.9,238.4,-136.1,230.2,-128.3,223.3,-130.1,216.5,-128.1,209.3,-122.9,219.9,-120.5,222.1,-118.4,222.3,-113.3,219.5,-102.5,209.3,-90.2,201.2,-77.6,198.1,-71.3,199.2,-58.7,192.9,-52.5,198.6,-42.8,211.2,-41.9,215.3,-45.9,222.9,-47.3,233.5,-40.1,244.8,-22.7,261.4,-22.8,268.8,-29.1,275.1,-27.6,287.1,-29,292.2,-32.3,295.2,-41.1,298.7,-44.6,305.2,-59.5,321.8,-58.3,332.2]]},{name:"منطقة جازان",seat:"جازان",x:-103.1,z:359.9,rings:[[-79.1,393.7,-80.1,394.8,-83.4,394.3,-85.5,400.7,-91,403.3,-91.3,406.1,-95.9,408.4,-95.7,404.6,-98.7,399.2,-98.1,394.3,-99.5,391.1,-106.4,384.7,-106.3,378.7,-110.4,376.7,-112,371.7,-114.3,370.4,-113.1,373.3,-114,377.8,-116.6,357.7,-135,340.6,-138.4,339.9,-143.1,334,-143.3,331.7,-146.7,327.7,-145.7,324.5,-141.2,320.8,-139.1,317.5,-134.4,317.1,-132.1,319.1,-132.5,329.1,-125.1,330.7,-121.4,336.2,-111.6,337.5,-108.7,342.6,-102.7,348,-100.5,347,-96.7,335.6,-92.2,332.2,-90.2,332.5,-88.6,338.4,-84.2,342.3,-81.7,347.1,-76.7,349.8,-72.5,356.4,-80,363.7,-76.3,366.2,-80.4,369.1,-82,374.9,-81.2,378.5,-82.2,383.2,-80.8,386.7,-78,388.5,-79.9,391.2]]},{name:"منطقة تبوك",seat:"تبوك",x:-329,z:-107.2,rings:[[-325.3,26.1,-331.8,16.8,-331.9,13.9,-333.9,13.9,-335.2,11.5,-332.2,11.7,-330.6,10.6,-329.6,6.2,-331.2,-3.7,-337,-10.5,-339,-15.1,-338.2,-15.6,-344.2,-25.7,-346.5,-26.9,-349.2,-30.9,-350.2,-31,-350.3,-29.2,-354.4,-32.4,-355.8,-36.6,-354,-39.6,-354.4,-43.3,-362.2,-47.4,-370.8,-65.6,-374.2,-71.5,-379.8,-77.5,-382.6,-84.7,-387.6,-89,-392.3,-95.7,-391.8,-98,-393.1,-100.1,-402.6,-110.4,-405.1,-118,-411.4,-126.6,-412.6,-130.1,-419.4,-136.3,-416.7,-137.4,-417.1,-138.4,-424.1,-141.4,-432.8,-139.2,-432,-141.1,-433.2,-141.3,-434.6,-139.2,-434,-141.1,-436,-140.2,-438.7,-142.4,-441.3,-140.5,-440.4,-139.2,-442.7,-137.3,-443,-140.3,-444.4,-141.1,-442.1,-144.1,-440.8,-143.8,-439.9,-148.6,-434.6,-160.5,-435.7,-166.9,-433,-177.2,-417,-176.2,-410.5,-179.3,-390.1,-181.9,-378.8,-178.2,-366.5,-163.1,-363.2,-162.1,-347.7,-166,-341.9,-165.7,-331.9,-162.9,-323.4,-162.7,-318.4,-171.1,-311.1,-176.4,-308.7,-173.6,-308.3,-157.3,-302.9,-150.5,-293.6,-147.4,-283.6,-146.6,-279.7,-147.9,-273.8,-146.5,-272.6,-143.7,-270,-142.2,-259.7,-145.5,-254.2,-141.9,-238.2,-137.8,-223.3,-126.3,-217.2,-105,-209.1,-99.7,-207,-96.8,-208.2,-94,-216.2,-86.1,-222,-73,-226.1,-76.4,-243.8,-73.7,-250.1,-73.9,-256.9,-78.4,-263.7,-81,-266.9,-85.6,-268.2,-85.1,-268.1,-81.7,-269.2,-81.3,-276.8,-83.6,-283.2,-79.5,-285.4,-79.4,-285.9,-83.8,-290,-87,-290.8,-90.6,-299.4,-92.1,-301.6,-93.5,-307.2,-105.7,-309.7,-107.5,-320.3,-102.8,-332.2,-106.9,-350.6,-99.2,-350,-97.1,-345,-97.5,-342.1,-94.7,-342.3,-79.7,-340.8,-75.6,-338.3,-73.2,-330.7,-70,-330.4,-66.8,-334.4,-57.9,-329.9,-45.9,-325.9,-47.5,-317.6,-42.7,-315.7,-37.7,-308.1,-30.4,-304.3,-18.9,-299.6,-18.2,-298.2,-16.5,-299.6,-4.9,-299.6,12.1,-302.5,14.5,-309.4,14.4,-315.4,19.5,-323.2,20.6]]},{name:"منطقة المدينة المنورة",seat:"المدينة المنورة",x:-234.8,z:9.7,rings:[[-271.8,78.5,-273.6,71.6,-275.3,71.8,-273.8,73.7,-276.2,72.7,-280.5,60.6,-295.7,48.1,-301.8,44.8,-299.8,43.6,-301.6,43.8,-301.3,41.7,-302.8,42.4,-302.6,44.4,-304.8,44.3,-312.8,37.7,-314.9,38.2,-314.8,39.7,-319.3,38.8,-323.3,34.2,-323.3,31.6,-321.8,31.6,-325.3,26.1,-323.2,20.6,-315.4,19.5,-309.4,14.4,-302.5,14.5,-299.6,12.1,-299.6,-4.9,-298.2,-16.5,-299.6,-18.2,-304.3,-18.9,-308.1,-30.4,-315.7,-37.7,-317.6,-42.7,-325.9,-47.5,-329.9,-45.9,-334.4,-57.9,-330.4,-66.8,-330.7,-70,-338.3,-73.2,-341.4,-76.6,-342.4,-81.6,-341.4,-90.6,-342.8,-96,-345.5,-97.6,-350,-97.1,-350.9,-98.3,-349,-100.3,-332.2,-106.9,-320.3,-102.8,-309.7,-107.5,-307.2,-105.7,-301.6,-93.5,-299.4,-92.1,-291.5,-91.1,-290.3,-88.9,-290,-87,-285.9,-83.8,-285.8,-80.1,-284.5,-79.2,-276.8,-83.6,-269.2,-81.3,-268.1,-81.7,-267.7,-85.7,-263.7,-81,-256.9,-78.4,-250.1,-73.9,-243.8,-73.7,-226.1,-76.4,-224.2,-75.7,-221,-68.9,-223.6,-60.3,-222.3,-58.5,-217.4,-58.5,-216.1,-56.8,-218.3,-38.6,-216.1,-27.6,-216.5,-15.2,-214.5,-11.2,-210.4,-10.1,-198.9,-14,-188.2,-14.8,-181.1,-21.6,-177.3,-23.1,-170,-23.4,-158.1,-21.6,-146,-18.2,-144,-14.5,-144.3,-.2,-141.5,2.4,-134.8,4.6,-130.3,18.4,-125.3,22.7,-125.8,26.4,-129.4,32.4,-130,53.7,-135.5,52.9,-140,54.1,-140.8,55.9,-139.4,64,-141.4,68.1,-156.5,76.5,-160.1,80.4,-152.9,86.2,-153.1,88.6,-162.2,93.7,-180.2,109.5,-187.1,118,-195.6,115.9,-204.1,121.6,-210,121.5,-211.5,119.3,-211.4,111.5,-219.1,106.5,-216.2,95.9,-218,91.3,-223.7,91.5,-236,95,-239,89.7,-246.5,90.6,-248.9,89.7,-259.8,77.5]]},{name:"منطقة مكة المكرمة",seat:"مكة المكرمة",x:-163.2,z:162.4,rings:[[-146.5,326.5,-148,323.3,-150.9,321.7,-150.4,319.4,-151.8,319.1,-153.5,310,-156.7,305.5,-160.2,304.4,-162.9,299.5,-161.3,293.1,-164.6,291.4,-166,288.3,-164.3,282.2,-168.9,279.5,-170.3,273,-173.7,269.3,-174.2,261.7,-178.8,259.8,-182,256.9,-180.6,257.2,-180.4,253,-182.7,249,-186.5,248.2,-186.4,249.8,-191.9,242.7,-191.6,240.3,-201,234.3,-204.1,230.2,-207.3,229.2,-210.7,225.5,-214.6,226.1,-218.4,224.1,-216.8,226.4,-224.4,222.1,-232.6,212,-231.4,211,-233.6,209.6,-235.8,205.5,-235.2,203.6,-238.7,202.4,-238.7,200.5,-237.3,201.4,-237.6,199.8,-241.4,198.2,-241.7,195.5,-244.1,195.3,-246.6,188.8,-249.3,186.7,-249.4,182.8,-253.2,177,-249.4,172.8,-249.9,168,-250.6,166.4,-251.6,167.6,-252.7,164.8,-253.4,159.4,-252,156.8,-253.8,157.8,-258.8,148.6,-259.6,144.7,-258.4,143.3,-256.4,144.9,-254.8,138.8,-254.7,137.9,-255.8,138.8,-255,133.9,-250.6,126.1,-251.8,125.4,-253.7,127.8,-253.5,118.1,-257.3,111.1,-256.1,109.1,-259,106.1,-257.9,110,-263,101.4,-261.7,101.5,-259.6,104.9,-258.2,104.2,-261.2,99.8,-265.2,98.2,-266,96.2,-265.2,91.2,-266.1,91.6,-268.9,87.1,-271.8,78.5,-260.9,77.1,-248.9,89.7,-246.5,90.6,-239,89.7,-236,95,-223.7,91.5,-218.8,91,-217.2,91.9,-216.5,98.2,-219.1,106.5,-211.4,111.5,-211.5,119.3,-210,121.5,-204.1,121.6,-195.6,115.9,-187.1,118,-180.2,109.5,-162.2,93.7,-153.1,88.6,-152.9,86.2,-159.1,82.2,-159.7,79.3,-141.4,68.1,-139.4,64,-140.6,54.9,-138.2,53,-135.5,52.9,-130,53.7,-130,62,-124.9,67.1,-119.9,84.8,-113.4,99.5,-108.3,101.8,-89.6,103.2,-86.7,105.7,-87.6,115.5,-85.5,119.3,-81.7,120.6,-73.8,119,-66.4,121.5,-67.6,130.5,-65.5,147,-68.9,154.3,-68.5,163.1,-70.5,173.9,-58.7,192.9,-71.3,199.2,-77.6,198.1,-90.2,201.2,-102.5,209.3,-113.3,219.5,-118.4,222.3,-122.2,220.8,-128.1,209.3,-130.4,207.2,-132.3,206.7,-139,209.9,-150.3,211.7,-154.6,204.4,-158.8,203,-161.9,206,-160.9,215.3,-165.9,226.2,-175.5,229.5,-180.2,234.6,-179.4,237.1,-175.4,238.5,-173.9,240.7,-172.7,259.1,-162.7,268,-159.6,268.1,-157,266.7,-152.5,252.4,-150.4,249.4,-138.5,247.1,-135.4,249.7,-136.5,259.8,-134.1,267.4,-136,273.1,-138.1,274.9,-145.9,274.7,-151.7,278.3,-154.8,276.9,-155.3,278.2,-155.6,289.1,-154.2,293.9,-151.9,295.4,-141.9,296.6,-137.5,309,-139.9,319.3,-144.6,322.9]]},{name:"منطقة الرياض",seat:"الرياض",x:21.1,z:94.7,rings:[[-16.1,-22.1,-13.9,-23.2,-13.3,-26.4,-16.3,-37.1,-15.8,-42.1,-28.4,-59.3,-28.1,-71.5,-27.2,-73.6,-22.3,-75.8,-15.8,-83.7,-10.6,-86.2,-8.9,-88.4,-10,-93.7,-18,-99.5,-18.7,-101.7,-16.3,-109.4,-10.7,-113.4,-6.3,-110.5,-2.2,-113.7,4,-108.5,6.2,-102.1,8.2,-99.9,20.2,-93.1,27.2,-91.5,36.5,-82.6,50,-80.6,65.2,-70.8,75.5,-71.4,85.3,-61.4,100.9,-54.5,102.4,-50.4,103.7,14.4,105.3,17,120.3,27.9,131.1,38.7,136.3,48,138,57.1,137.8,67.5,125.7,168.3,114.3,260.5,108.7,262.1,9.4,273.3,-1.6,272.5,-10.9,269.1,-23.4,260.8,-40.1,244.8,-47.3,233.5,-45.9,222.9,-42.2,216.2,-42.2,212.3,-52.5,198.6,-58.7,192.9,-70.5,173.9,-68.5,163.1,-68.9,154.3,-65.5,147,-67.6,130.5,-66.4,121.5,-73.8,119,-81.7,120.6,-85.5,119.3,-87.6,115.5,-86.7,105.7,-89.6,103.2,-109.8,101.5,-114,98.8,-119.9,84.8,-124.9,67.1,-130.3,61.1,-129.4,32.4,-126.4,27.8,-124.5,20.9,-119,14.7,-107.7,18.5,-83.9,18.7,-81.3,14.9,-83.1,7.6,-74.4,-3.2,-56.5,-8.6,-49.2,-14.4,-45.7,-20.4,-42.9,-22.4]]},{name:"منطقة القصيم",seat:"بريدة",x:-77.7,z:-39.7,rings:[[-18,-99.5,-10.7,-94.6,-8.9,-88.4,-17.7,-82,-23.1,-75.1,-28,-72.6,-28.6,-60.3,-15.9,-42.3,-16.3,-37.1,-13.4,-28.1,-14.4,-22.5,-30,-21.7,-41,-22.9,-43.8,-22,-49.2,-14.4,-56.5,-8.6,-74.4,-3.2,-82.5,6.3,-83.3,8.8,-81.3,14.9,-84.9,19.2,-107.7,18.5,-118,14.6,-121.1,16.1,-125.3,22.7,-129.8,19.3,-134.8,4.6,-141.5,2.4,-144.3,-.2,-144.5,-16.7,-146,-18.2,-154.5,-20.6,-138.7,-27.7,-131.5,-29.4,-133.8,-38.3,-131.2,-41,-123.4,-39.6,-123.6,-48,-121.1,-53.6,-114.5,-54.9,-111.7,-60.5,-106.7,-66.1,-90.5,-78.3,-79.3,-83.5,-74.5,-91.2,-69.3,-95.2,-50.1,-104.3,-46.3,-103.4,-33.3,-93.1,-24.3,-92.5]]},{name:"منطقة حائل",seat:"حائل",x:-146,z:-105.3,rings:[[-25.2,-92.3,-34.4,-93.4,-47.2,-103.9,-53.2,-103.3,-72.5,-93.2,-79.3,-83.5,-90.5,-78.3,-106.7,-66.1,-111.7,-60.5,-114.5,-54.9,-121.1,-53.6,-123.6,-48,-123.4,-39.6,-131.2,-41,-133.8,-38.3,-131.3,-30.2,-132.3,-28.8,-138.7,-27.7,-154.5,-20.6,-170,-23.4,-178.5,-22.9,-188.2,-14.8,-198.9,-14,-210.4,-10.1,-214.5,-11.2,-216.5,-15.2,-216.1,-27.6,-218.3,-38.6,-216.1,-56.8,-217.4,-58.5,-222.3,-58.5,-223.6,-60.3,-221,-67.9,-222,-73,-219.9,-75.9,-216.2,-86.1,-208.2,-94,-207.2,-97.8,-217.2,-105,-222.3,-124.3,-225.8,-128.7,-238.2,-137.8,-254.2,-141.9,-256.7,-143.7,-250,-150,-234,-157.4,-226.6,-159.4,-210.8,-168.2,-193.9,-174.7,-182.9,-171.4,-157.3,-176.8,-142.4,-173.1,-129.4,-174.7,-112.9,-170.7,-105.9,-163.3,-101.1,-160.6,-96.9,-160.8,-88.4,-163.9,-87.1,-163,-85.7,-156.1,-82.1,-153.8,-75.3,-153.9,-66.9,-150.6,-58.1,-155.2,-55.5,-154.9,-40.6,-128.4,-36.9,-126.4,-22.3,-123.9,-11.3,-114.8,-10.7,-113.4,-15.2,-110.8,-18.1,-106,-18,-99.5]]},{name:"منطقة الباحة",seat:"الباحة",x:-154.2,z:233.6,rings:[[-128.1,209.3,-130.1,216.5,-128.3,223.3,-136.1,230.2,-137.9,238.4,-142.2,248,-149.7,249,-151.3,250.4,-157.8,267.4,-160.6,268.3,-163.7,267.5,-168.3,262.1,-172.7,259.1,-173.7,241.7,-175.2,238.7,-179.4,237.1,-180.2,234.6,-175.5,229.5,-165.9,226.2,-161.2,216.6,-162.1,206.8,-159.7,203.4,-156.8,203,-154.6,204.4,-150.3,211.7,-139,209.9,-132.3,206.7]]}],cities:[{name:"الرياض",kind:"capital",x:70.8,z:19.1},{name:"مكة المكرمة",kind:"holy",x:-221.5,z:172.1},{name:"المدينة المنورة",kind:"holy",x:-230.8,z:29.4},{name:"جدة",kind:"major",x:-249.5,z:166.5},{name:"الدمام",kind:"major",x:214.1,z:-62.4},{name:"الطائف",kind:"city",x:-196.4,z:179.1},{name:"تبوك",kind:"city",x:-359.7,z:-153.6},{name:"أبها",kind:"city",x:-108.2,z:321.9},{name:"حائل",kind:"city",x:-142.6,z:-113.4},{name:"بريدة",kind:"city",x:-45.9,z:-57.7},{name:"جازان",kind:"city",x:-106.1,z:384.1},{name:"نجران",kind:"city",x:-39.1,z:356},{name:"الباحة",kind:"city",x:-151.9,z:238.1},{name:"سكاكا",kind:"city",x:-205.3,z:-228},{name:"عرعر",kind:"city",x:-170.1,z:-275.3},{name:"الأحساء",kind:"city",x:192.5,z:-13.2},{name:"ينبع",kind:"city",x:-296.5,z:47.1},{name:"العُلا",kind:"city",x:-302.5,z:-70.8},{name:"الجبيل",kind:"city",x:195.5,z:-89.5}],features:[{c:"sa",type:"ridge",h:22,w:17,pts:[-400.9,-163.9,-358.5,-107.8,-307.6,-23.5,-248.2,70.1,-201.5,163.7,-163.4,238.6,-116.7,304.1,-78.5,364.9]},{c:"sa",type:"ridge",h:6,w:6,pts:[36,-70.3,53,-4.8,57.2,42,36,116.9,10.6,191.8]},{c:"sa",type:"dunes",h:0,w:150,pts:[231.1,238.6]},{c:"sa",type:"dunes",h:0,w:60,pts:[-171.8,-154.6]},{c:"sa",type:"band",h:0,w:10,pts:[-10.7,-145.2,57.2,-51.6,103.9,42,120.8,135.6]},{c:"sa",type:"green",h:0,w:13,pts:[-48.8,-56.3]},{c:"sa",type:"green",h:0,w:10,pts:[192.9,-14.2]},{c:"sa",type:"green",h:0,w:7,pts:[-231.2,28]},{c:"sa",type:"green",h:0,w:5,pts:[-303.3,-70.3]},{c:"sa",type:"green",h:0,w:6,pts:[-358.5,-154.6]},{c:"sa",type:"green",h:0,w:6,pts:[-142.1,-112.4]},{c:"sa",type:"green",h:0,w:12,pts:[-108.2,318.1]},{c:"sa",type:"green",h:0,w:5,pts:[65.7,18.6]},{c:"ye",type:"ridge",h:20,w:14,pts:[-46.1,615.7,-21.8,557.5,-13.7,512.8,-29.9,454.7]},{c:"om",type:"ridge",h:16,w:8,pts:[561.1,32.3,565.2,72.6,601.7,121.8,650.3,139.7,682.7,157.5]},{c:"ae",type:"ridge",h:9,w:4,pts:[553.1,-35.2,557.8,11.6]},{c:"lb",type:"ridge",h:13,w:4,pts:[-499.6,-487.3,-474.2,-536.4,-455.1,-571.5]},{c:"lb",type:"green",h:0,w:14,pts:[-493.3,-515.4]},{c:"sy",type:"ridge",h:9,w:5,pts:[-419.7,-506.6,-399.4,-533.5]},{c:"sy",type:"ridge",h:8,w:4,pts:[-415.6,-578.2,-407.5,-618.4]},{c:"sy",type:"green",h:0,w:10,pts:[-415.6,-587.1]},{c:"ps",type:"ridge",h:6,w:4,pts:[-521.6,-335.6,-510.8,-377.4,-505.4,-413.3]},{c:"ps",type:"green",h:0,w:12,pts:[-516.2,-395.4]},{c:"jo",type:"ridge",h:10,w:5,pts:[-446.5,-284,-438.2,-343.5,-434.1,-403]},{c:"eg",type:"ridge",h:11,w:7,pts:[-664.5,-213.7,-628,-128.7,-583.4,5.5,-546.9,72.6]},{c:"eg",type:"ridge",h:13,w:5,pts:[-615.8,-168.9,-603.7,-191.3]},{c:"eg",type:"river",h:0,w:5,pts:[-713.1,-303.1,-721.2,-245,-729.3,-195.8,-737.4,-133.2,-705,-75,-664.5,-48.2,-652.3,23.4,-713.1,117.3]},{c:"eg",type:"green",h:0,w:32,pts:[-729.3,-276.3]},{c:"iq",type:"ridge",h:13,w:10,pts:[-79.5,-639.6,-10.6,-630.7,42.1,-572.6,50.2,-545.7]},{c:"iq",type:"river",h:0,w:4,pts:[-87.6,-635.2,-67.3,-603.9,-43,-527.8,-14.6,-469.7,42.1,-429.5,107,-366.8,131.3,-340]},{c:"iq",type:"river",h:0,w:4,pts:[-152.4,-518.9,-95.7,-487.6,-38.9,-438.4,17.8,-393.7,62.4,-366.8,102.9,-366.8]},{c:"sy",type:"river",h:0,w:4,pts:[-322.4,-636.3,-294,-622.9,-249.4,-591.6,-217,-555.8]}],poi:{riyadh:{x:70.8,z:19.1},diriyah:{x:59.3,z:13.9},qassim:{x:-45.9,z:-57.7},tuwaiq:{x:48.7,z:32.6},dahna:{x:108.1,z:23.3},makkah:{x:-221.5,z:172.1},madinah:{x:-230.8,z:29.4},jeddah:{x:-249.5,z:166.5},dammam:{x:214.1,z:-62.4},nafud:{x:-171.8,z:-154.6},rub:{x:231.1,z:238.6},abha:{x:-108.2,z:321.9}},bounds:{minX:-984.6,maxX:703.9,minZ:-680.5,maxZ:642.2}};var kc=ie.poi.jeddah,Nt={x:kc.x+2,z:kc.z-20,yardR:22,h:2.2,rot:Math.PI/2,pierLen:40};Nt.dock={x:Nt.x-(Nt.yardR+Nt.pierLen+6),z:Nt.z};var Jv={sa:"🕋",ye:"🏔️",om:"🏰",ae:"🏙️",qa:"🏟️",bh:"🌊",kw:"🗼",iq:"🌴",sy:"🕌",lb:"🌲",jo:"🏛️",ps:"🕌",eg:"🔺"},Ti=ie.countries.map(n=>{let t=n.rings[0],e=0,i=0,s=0;for(let r=0,a=t.length-2;r<t.length;a=r,r+=2)e+=(t[a]+t[r])*(t[a+1]-t[r+1]);for(let r=0;r<t.length;r+=2)i+=t[r],s+=t[r+1];return{id:n.key,name:n.name,short:n.name.replace("المملكة العربية ","").replace(" العربية المتحدة",""),capital:n.capital,x:i/(t.length/2),z:s/(t.length/2),r:Math.sqrt(Math.abs(e/2)/Math.PI),open:n.key==="sa",icon:Jv[n.key]||"🏝️",light:null}}),tn=Object.fromEntries(Ti.map(n=>[n.id,n])),eo=ie.poi.riyadh,en={riyadh:eo,masmak:{x:eo.x-13,z:eo.z+9},diriyah:{x:eo.x-24,z:eo.z-10},tuwaiq:ie.poi.tuwaiq,qassim:ie.poi.qassim,dahna:ie.poi.dahna},ii=ie.poi,pi={},ae={x:0,z:0,cell:12,n:7},ni={x:Nt.dock.x-6,z:Nt.dock.z,yaw:-Math.PI/2},Kv={wasat_compass:{x:kc.x-120,z:kc.z-160,clear:66},wasat_capital:{x:ie.poi.dammam.x+40,z:ie.poi.dammam.z-20,clear:14},wasat_najd:{x:ie.poi.madinah.x-70,z:ie.poi.madinah.z+10,clear:16},wasat_test:{x:Nt.dock.x-30,z:Nt.dock.z+46,clear:16}};function Fp({seaPoint:n,coastPoint:t}){for(let[i,s]of Object.entries(Kv)){let r=n(s.x,s.z,s.clear);pi[i]={x:r.x,z:r.z}}let e=pi.wasat_compass;ae.x=e.x,ae.z=e.z;for(let i of Ti){let s=i.id==="sa"?{x:Nt.x+10,z:Nt.z+40}:i.capital;i.light=t(i.id,s.x,s.z,6,i.id==="sa"?0:Math.min(26,i.r*.7))}}var Qt={id:"watani",title:"سفينة الدول",subtitle:"رحلة بحرية بين المملكة والدول العربية",menuTop:"هيا نُبحر!",menuSubtitle:"لعبة ثلاثية الأبعاد في الدراسات الاجتماعية والمواطنة: أبحر بسفينتك بين الدول بأشكالها الحقيقية، وتعرّف على المملكة ومناطقها ومدنها وعواصم جيرانها",islandName:"جزر الدول",plazaName:"ميناء جدة الإسلامي",companionName:"بوصلة",companionHelp:"رفيقتك «بوصلة» تدلّك على الطريق: اتبع السهم الذهبي إلى الشعاع المضيء على الماء، ثم اضغط زر البدء لتبدأ المهمة.",heroName:"ربّان الدول",saveKey:"safinat-watani-v1",exportPrefix:"WATANI1.",appId:"safinat-watani",progressUnit:"مهام",progressGroups:[{kind:"wasat",label:"المملكة",heading:"المملكة العربية السعودية — الاتجاهات والرياض ونجد"}],islandsSoon:"مهام مصر وفلسطين والأردن وسوريا ولبنان والعراق والكويت والبحرين وقطر والإمارات وعُمان واليمن — تُفتح قريبًا بإذن الله",certificate:{title:"شهادة ربّان سفينة الدول",closing:["{أحسنتَ يا ربّان الدول|أحسنتِ يا ربّانة الدول}! {واصل|واصلي} الإبحار بين الدول وتعلّم المزيد."]},palette:{flag:748346,sand:15126426,sea:1925002,gold:13214011,coral:15299419,wood:8016432,woodDark:5585442,sail:16050898,rope:12163683,stone:13482126,mud:13214067,terrain:{sandWet:12166526,sand:15390628,dune:14860156,desert:14266998,plateau:13147240,rock:10123868,rockHigh:12035210,grassA:9417562,grassB:5212732,path:14206097}},ui:{vars:{"--gold":"#d9b04a","--gold2":"#fbeec8","--navy":"#10324a","--navy2":"#174a63","--teal":"#0b6b3a","--txt":"#fdf6e3","--flag":"#0b6b3a","--sand":"#e6cf9a","--sea":"#1d5f8a","--coral":"#e9735b","--ink":"#3b2a14"}}};var as=ie.bounds,Qv=80,Op=Math.ceil(Math.max(as.maxX-as.minX,as.maxZ-as.minZ)+Qv*2),ne={size:Op,cx:(as.minX+as.maxX)/2,cz:(as.minZ+as.maxZ)/2,seg:Math.round(Op/4)},Et=ne.seg+1,_e=ne.size/ne.seg,Ai=ne.cx-ne.size/2,bi=ne.cz-ne.size/2,Ns=ie.countries.map(n=>n.key),os=null,ls=null,Ir=null;function ty(){let n=new Int8Array(Et*Et).fill(-1),t=[];ie.countries.forEach((a,o)=>{for(let l of a.rings){let c=l.length/2,h=1/0,u=-1/0;for(let p=1;p<l.length;p+=2)h=Math.min(h,l[p]),u=Math.max(u,l[p]);let d=Math.max(0,Math.ceil((h-bi)/_e)),f=Math.min(Et-1,Math.floor((u-bi)/_e));for(let p=d;p<=f;p++){let x=bi+p*_e;t.length=0;for(let m=0,g=c-1;m<c;g=m++){let _=l[m*2+1],b=l[g*2+1];_>x!=b>x&&t.push(l[m*2]+(x-_)/(b-_)*(l[g*2]-l[m*2]))}t.sort((m,g)=>m-g);for(let m=0;m+1<t.length;m+=2){let g=Math.max(0,Math.ceil((t[m]-Ai)/_e)),_=Math.min(Et-1,Math.floor((t[m+1]-Ai)/_e));for(let b=g;b<=_;b++)n[p*Et+b]=o}}}});let e=Ns.indexOf("sa"),i=Math.ceil(Nt.yardR/_e),s=Math.round((Nt.x-Ai)/_e),r=Math.round((Nt.z-bi)/_e);for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++)o*o+a*a<=i*i&&(n[(r+a)*Et+s+o]=e);return n}function ey(n){let e=new Float32Array(Et*Et),i=new Float32Array(Et*Et),s=new Int8Array(n);for(let l=0;l<Et*Et;l++)e[l]=n[l]>=0?1e9:0,i[l]=n[l]>=0?0:1e9;let r=1.4142,a=(l,c)=>{for(let h=0;h<Et;h++)for(let u=0;u<Et;u++){let d=h*Et+u,f=l[d];if(f===0)continue;let p=(x,m)=>{l[x]+m<f&&(f=l[x]+m,c&&(s[d]=s[x]))};u>0&&p(d-1,1),h>0&&(p(d-Et,1),u>0&&p(d-Et-1,r),u<Et-1&&p(d-Et+1,r)),l[d]=f}for(let h=Et-1;h>=0;h--)for(let u=Et-1;u>=0;u--){let d=h*Et+u,f=l[d];if(f===0)continue;let p=(x,m)=>{l[x]+m<f&&(f=l[x]+m,c&&(s[d]=s[x]))};u<Et-1&&p(d+1,1),h<Et-1&&(p(d+Et,1),u<Et-1&&p(d+Et+1,r),u>0&&p(d+Et-1,r)),l[d]=f}};a(e,!1),a(i,!0);let o=new Float32Array(Et*Et);for(let l=0;l<Et*Et;l++)o[l]=n[l]>=0?e[l]*_e:-i[l]*_e;return{dist:o,near:s}}var iy=ie.features.map(n=>{let t=n.pts,e=1/0,i=-1/0,s=1/0,r=-1/0;for(let o=0;o<t.length;o+=2)e=Math.min(e,t[o]),i=Math.max(i,t[o]),s=Math.min(s,t[o+1]),r=Math.max(r,t[o+1]);let a=n.w*(n.type==="ridge"?2.8:2.2);return{...n,ci:Ns.indexOf(n.c),bb:[e-a,i+a,s-a,r+a]}});function ny(n,t,e){if(n.length===2)return Math.hypot(t-n[0],e-n[1]);let i=1/0;for(let s=0;s+3<n.length;s+=2){let r=n[s],a=n[s+1],o=n[s+2]-r,l=n[s+3]-a,c=he(((t-r)*o+(e-a)*l)/(o*o+l*l||1),0,1);i=Math.min(i,Math.hypot(t-r-c*o,e-a-c*l))}return i}function Bp(n,t,e,i){i.ridge=0,i.dune=0,i.green=0,i.river=0;for(let s of iy){if(s.ci!==e||n<s.bb[0]||n>s.bb[1]||t<s.bb[2]||t>s.bb[3])continue;let r=ny(s.pts,n,t);switch(s.type){case"ridge":i.ridge+=s.h*(1-Se(0,s.w*2.6,r))**1.6;break;case"dunes":case"band":i.dune=Math.max(i.dune,1-Se(s.w*.55,s.w,r));break;case"green":i.green=Math.max(i.green,1-Se(s.w*.5,s.w,r));break;case"river":i.river=Math.max(i.river,1-Se(s.w*.3,s.w*1.6,r));break}}return i}var Vi={},sy={sa:7,ye:5,om:3,ae:1.5,qa:1,bh:.6,kw:1,iq:2.5,sy:5,lb:5,jo:6,ps:4,eg:3};function ry(n,t,e){let i=Ir[e];if(i<=0)return-1.1-Se(0,18,-i)*9.5;let s=ls[e],r=Ns[s],a=.35+2.4*Se(0,24,i);a+=(sy[r]||2)*Se(10,160,i),a+=to(n*.02,t*.02,3,5)*.9*Se(4,20,i),Bp(n,t,s,Vi),Vi.ridge>0&&(a+=Vi.ridge*(.7+.55*Math.max(0,to(n*.035,t*.035,4,11)+.3))*Se(1,9,i)),Vi.dune>0&&(a+=Vi.dune*2.2*Math.abs(Math.sin(n*.16+Math.sin(t*.045)*2.2))*Se(3,14,i)),Vi.river>0&&(a=Math.max(.3,a-Vi.river*1.6));let o=Math.hypot(n-Nt.x,t-Nt.z),l=1-Se(Nt.yardR-4,Nt.yardR+10,o);return l>0&&(a=a+(Nt.h-a)*l),a}function Xu(){ls=ty();let n=ey(ls);Ir=n.dist,kp=n.near,os=new Float32Array(Et*Et);for(let t=0;t<Et;t++)for(let e=0;e<Et;e++)os[t*Et+e]=ry(Ai+e*_e,bi+t*_e,t*Et+e)}var kp=null;function sn(n,t){let e=(n-Ai)/_e,i=(t-bi)/_e;if(e<0||i<0||e>=Et-1||i>=Et-1)return-12;let s=Math.floor(e),r=Math.floor(i),a=e-s,o=i-r,l=os[r*Et+s],c=os[r*Et+s+1],h=os[(r+1)*Et+s],u=os[(r+1)*Et+s+1];return(l+(c-l)*a)*(1-o)+(h+(u-h)*a)*o}function Hp(n,t){return Math.hypot(sn(n+2,t)-sn(n-2,t),sn(n,t+2)-sn(n,t-2))/4}function Lr(n,t){let e=Math.round((n-Ai)/_e),i=Math.round((t-bi)/_e);if(e<0||i<0||e>=Et||i>=Et)return null;let s=i*Et+e,r=ls[s]>=0?ls[s]:kp[s];return r<0?null:{key:Ns[r],land:ls[s]>=0,coast:Ir[s]}}var nn=Object.fromEntries(Object.entries(Qt.palette.terrain).map(([n,t])=>[n,new at(t)])),zp=new at,ay=new Set(["lb","sy","ps"]);function Gp(n,t,e,i,s,r){let a=ls[s];if(a<0)return r.copy(nn.sandWet),r;let o=Ns[a],l=he(to(n*.02,t*.02,2,7)*.9+.5,0,1);Bp(n,t,a,Vi),r.copy(nn.desert).lerp(nn.plateau,l*.6),o==="sa"&&r.lerp(nn.plateau,Se(40,160,Ir[s])*.5),Vi.dune>0&&r.lerp(nn.dune,Vi.dune*.85),zp.copy(nn.grassA).lerp(nn.grassB,l);let c=Math.max(Vi.green*.85,Vi.river);return ay.has(o)&&(c=Math.max(c,.55*Se(1,4,e)*(.6+.4*l))),(o==="ye"||o==="sa")&&(c=Math.max(c,.5*Se(14,22,e)*(1-Se(28,36,e))*l)),r.lerp(zp,c),r.lerp(nn.rock,Se(12,26,e)*.55),r.lerp(nn.sand,1-Se(.8,2.4,e)),e<.5&&r.lerp(nn.sandWet,1-Se(-.8,.5,e)),r.lerp(nn.rock,Se(.55,.95,i)*.85),r.multiplyScalar(.94+.28*to(n*.12,t*.12,2,3)),r}function qu(){let n=new wi(ne.size,ne.size,ne.seg,ne.seg);n.rotateX(-Math.PI/2),n.translate(ne.cx,0,ne.cz);let t=n.attributes.position,e=new Int32Array(t.count);for(let l=0;l<t.count;l++){let c=Math.round((t.getX(l)-Ai)/_e),h=Math.round((t.getZ(l)-bi)/_e);e[l]=h*Et+c,t.setY(l,os[e[l]])}n.computeVertexNormals();let i=n.attributes.normal,s=new Float32Array(t.count*3),r=new at;for(let l=0;l<t.count;l++){let c=Math.max(i.getY(l),.05),h=Math.sqrt(Math.max(0,1-c*c))/c;Gp(t.getX(l),t.getZ(l),t.getY(l),h,e[l],r),s[l*3]=r.r,s[l*3+1]=r.g,s[l*3+2]=r.b}n.setAttribute("color",new me(s,3));let a=new ze({vertexColors:!0,roughness:1,metalness:0,map:Ip()}),o=new qt(n,a);return o.receiveShadow=!0,o.name="terrain",o}function $u(n){let t=new Uint8Array(Et*Et);for(let a=0;a<Et*Et;a++)t[a]=he((os[a]+10)/20,0,1)*255;let e=new _s(t,Et,Et,Er,ui);e.minFilter=e.magFilter=ti,e.needsUpdate=!0;let i=new ye({transparent:!0,depthWrite:!1,uniforms:{uTime:n.uTime,uDepth:{value:e},uMap:{value:new ge(Ai,bi,_e,Et)},uSunDir:n.uLightDir,uSunColor:n.uSunColor,uZenith:n.uZenith,uHorizon:n.uHorizon,uFogColor:n.uFogColor,uFog:n.uFog,uDay:n.uDay},vertexShader:`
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
      }`}),s=new wi(9e3,9e3,1,1);s.rotateX(-Math.PI/2);let r=new qt(s,i);return r.position.set(ne.cx,0,ne.cz),r.renderOrder=2,r.name="water",r}function Ei(n,t){return[(n-Ai)/ne.size,(t-bi)/ne.size]}var Wu=(n,t,e)=>{n.beginPath();for(let i=0;i<t.length;i+=2){let s=(t[i]-Ai)/ne.size*e,r=(t[i+1]-bi)/ne.size*e;i?n.lineTo(s,r):n.moveTo(s,r)}n.closePath()},io=(n,t,e,i,s,r,a)=>{n.font=`900 ${Math.round(r)}px Cairo, sans-serif`,n.lineWidth=Math.max(2,r/4.5),n.strokeStyle="rgba(253,246,227,.92)",n.strokeText(t,e,i),n.fillStyle=a,n.fillText(t,e,i)};function Hc(n=512,{labels:t=!0,rose:e=!0,regions:i=!0,cities:s=!0}={}){let r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d",{willReadFrequently:!0}),o=a.createImageData(n,n),l=new at(9419204),c=new at(5211808),h=new at,u=new at;for(let d=0;d<n;d++)for(let f=0;f<n;f++){let p=Ai+(f+.5)/n*ne.size,x=bi+(d+.5)/n*ne.size,m=sn(p,x);if(m<0)u.copy(l).lerp(c,he(-m/11,0,1)),m>-1.6&&u.lerp(new at(3890539),.55);else{let _=Math.round((p-Ai)/_e),b=Math.round((x-bi)/_e);Gp(p,x,m,Hp(p,x),b*Et+_,h),u.copy(h).lerp(new at(15325098),.35),u.multiplyScalar(he(1+(sn(p-3,x-3)-sn(p+3,x+3))*.05,.75,1.25))}u.convertLinearToSRGB();let g=(d*n+f)*4;o.data[g]=he(u.r,0,1)*255,o.data[g+1]=he(u.g,0,1)*255,o.data[g+2]=he(u.b,0,1)*255,o.data[g+3]=255}a.putImageData(o,0,0),a.strokeStyle="rgba(59,42,20,.16)",a.lineWidth=Math.max(1,n/512);for(let d=1;d<10;d++){let f=d/10*n;a.beginPath(),a.moveTo(f,0),a.lineTo(f,n),a.moveTo(0,f),a.lineTo(n,f),a.stroke()}if(i){a.save();let d=ie.countries.find(f=>f.key==="sa");a.beginPath();for(let f of d.rings)Wu(a,f,n);a.clip(),a.strokeStyle="rgba(150,70,40,.75)",a.lineWidth=Math.max(1,n/700),a.setLineDash([n/160,n/260]);for(let f of ie.regions)for(let p of f.rings)Wu(a,p,n),a.stroke();a.restore()}a.strokeStyle="rgba(59,42,20,.8)",a.lineWidth=Math.max(1,n/600);for(let d of ie.countries)for(let f of d.rings)Wu(a,f,n),a.stroke();if(e&&Wp(a,n*.9,n*.1,n*.06),t){a.textAlign="center",a.direction="rtl",a.textBaseline="middle";let d=n/46;if(s){for(let x of ie.cities){let[m,g]=Ei(x.x,x.z),_=x.kind==="city"?n/420:n/300;a.beginPath(),a.arc(m*n,g*n,_,0,7),a.fillStyle=x.kind==="holy"?"#0b6b3a":"#7a3a1c",a.fill(),(n>=900||x.kind!=="city")&&io(a,x.name,m*n,g*n-d*.8,n,d*(x.kind==="city"?.6:.78),x.kind==="holy"?"#0b5a31":"#4a2a14")}if(n>=900)for(let x of ie.regions){let[m,g]=Ei(x.x,x.z);io(a,x.name.replace("منطقة ",""),m*n,g*n+d*.7,n,d*.55,"rgba(150,70,40,.9)")}}for(let x of ie.countries){let[m,g]=Ei(x.capital.x,x.capital.z);x.key!=="sa"&&(a.beginPath(),a.arc(m*n,g*n,n/260,0,7),a.fillStyle="#b54a36",a.fill(),io(a,x.capital.name,m*n,g*n-d*.75,n,d*.62,"#7a3a1c"));let _=Vp(x),[b,y]=Ei(_.x,_.z);io(a,x.name,b*n,y*n,n,x.key==="sa"?d*1.25:d*.85,x.key==="sa"?"#0b6b3a":"#3b2a14")}let[f,p]=Ei(Nt.x,Nt.z);io(a,"⚓",f*n-d*1.2,p*n,n,d,"#7a3a1c")}return a.strokeStyle="#3b2a14",a.lineWidth=n/90,a.strokeRect(0,0,n,n),r}function Vp(n){let t=n.rings[0],e=0,i=0;for(let r=0;r<t.length;r+=2)e+=t[r],i+=t[r+1];e/=t.length/2,i/=t.length/2;let s={bh:[0,-22],qa:[10,30],lb:[-30,-4],ps:[-34,10],kw:[12,-18],ae:[0,30],sa:[20,60]}[n.key];return s?{x:e+s[0],z:i+s[1]}:{x:e,z:i}}function Wp(n,t,e,i){n.save(),n.translate(t,e),n.fillStyle="rgba(253,246,227,.85)",n.beginPath(),n.arc(0,0,i*1.05,0,7),n.fill(),n.strokeStyle="#3b2a14",n.lineWidth=i*.04,n.stroke();for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=s%2?i*.55:i*.95;n.save(),n.rotate(r),n.beginPath(),n.moveTo(0,-a),n.lineTo(i*.12,0),n.lineTo(0,0),n.closePath(),n.fillStyle=s===0?"#e9735b":"#0b6b3a",n.fill(),n.beginPath(),n.moveTo(0,-a),n.lineTo(-i*.12,0),n.lineTo(0,0),n.closePath(),n.fillStyle=s===0?"#b54a36":"#c9a13b",n.fill(),n.restore()}n.fillStyle="#3b2a14",n.font=`900 ${Math.round(i*.34)}px Cairo, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("ش",0,-i*1.3),n.restore()}function oy(n,t,e){let i=null,s=1/0;for(let r=0;r<Et;r++)for(let a=0;a<Et;a++){let o=r*Et+a;if(Ir[o]>-e)continue;let l=Ai+a*_e,c=bi+r*_e,h=(l-n)**2+(c-t)**2;h<s&&(s=h,i={x:l,z:c})}return i||{x:n,z:t}}function ly(n,t,e,i=6,s=0){let r=Ns.indexOf(n),a=null,o=1/0;for(let l=0;l<Et;l++)for(let c=0;c<Et;c++){let h=l*Et+c;if(ls[h]!==r||Math.abs(Ir[h]-i)>_e*.75)continue;let u=Ai+c*_e,d=bi+l*_e,f=(u-t)**2+(d-e)**2;f<s*s||f<o&&(o=f,a={x:u,z:d})}return a||{x:t,z:e}}var Pe=Qt.palette;function De(n,t,e,i,s,r={}){let{far:a,...o}=r,l=rs(t,{scale:o.scale||2.2,size:46,bg:"rgba(253,246,227,.92)",border:"#7a5230",color:"#3b2a14",...o});return l.position.set(e,i,s),l.userData.far=a||260,n.scene.add(l),n.labels.push(l),l}function cy(){let n=new xe;for(let e=0;e<6;e++)n.cyl(.32-e*.025,.36-e*.025,1.1,9069110,Math.sin(e*.5)*.08*e,.55+e*1.05,0,7);let t=6.6;for(let e=0;e<9;e++){let i=e/9*Math.PI*2,s=new vi(.5,.06,3.2);s.translate(0,0,1.6),n.add(s,e%2?4164154:3044147,0,t,0,.45+e%3*.12,i,0)}return n.sphere(.32,9063196,.2,t-.35,.1),n.sphere(.3,10115618,-.2,t-.4,-.05),n.geometry()}function hy(){let n=new xe;n.cyl(.25,.32,1.6,7031338,0,.8,0,7);for(let t=0;t<3;t++)n.cone(2.2-t*.55,2.2,t%2?3107642:2645555,0,2.2+t*1.3,0,8);return n.geometry()}function Us(n,t,e="palm"){if(!t.length)return;let i=Pp(Le.flat.clone(),3,.03),s=new vs(e==="palm"?cy():hy(),i,t.length),r=new Zt,a=new ci,o=new _i,l=new P,c=new P;t.forEach((h,u)=>{o.set(0,h.r||0,h.lean||0),a.setFromEuler(o),r.compose(c.set(h.x,n.groundAt(h.x,h.z)-.1,h.z),a,l.setScalar(h.s||1)),s.setMatrixAt(u,r)}),s.castShadow=!0,s.receiveShadow=!0,n.scene.add(s)}function cs(n,t,e,i,s,r,a=1,o=40,l=3.2){let c=_n(r),h=[];for(let u=0;u<s*12&&h.length<s;u++){let d=c()*Math.PI*2,f=Math.sqrt(c())*i,p=t+Math.cos(d)*f,x=e+Math.sin(d)*f,m=n.heightAt(p,x);m<a||m>o||h.some(g=>Math.hypot(g.x-p,g.z-x)<l)||h.push({x:p,z:x,r:c()*6.3,s:.8+c()*.45,lean:(c()-.5)*.14})}return h}function Xp(n,t){let e=new Ae,i=n.groundAt(t.light.x,t.light.z);e.position.set(t.light.x,i,t.light.z);let s=new xe;s.cyl(3.4,3.8,1.2,Pe.stone,0,.6,0,12);for(let g=0;g<6;g++)s.cyl(2.2-g*.16,2.36-g*.16,2.4,g%2?Pe.coral:16183264,0,1.2+1.2+g*2.4,0,14);let r=1.2+6*2.4;s.cyl(1.9,1.9,.35,3877396,0,r+.17,0,14),s.torus(1.85,.07,3877396,0,r+1.2,0);for(let g=0;g<8;g++){let _=g/8*Math.PI*2;s.box(.12,2.2,.12,3877396,Math.cos(_)*1.25,r+1.45,Math.sin(_)*1.25)}s.cone(1.6,1.4,Pe.flag,0,r+3.25,0,14),s.sphere(.25,Pe.gold,0,r+4.05,0),e.add(s.mesh(Le.flat));let a=new xe;a.cyl(1.05,1.05,1.9,16777215,0,r+1.45,0,12);let o=new ze({color:6056562,roughness:.3,metalness:.4,transparent:!0,opacity:.85}),l=Fc(2.6);l.color.set(16769952).multiplyScalar(2.6);let c=a.mesh(o,!1);e.add(c);let h=new fn(new ji({map:Ds(),color:16765818,transparent:!0,blending:yi,depthWrite:!1,fog:!1}));h.position.y=r+1.45,h.scale.setScalar(14),h.visible=!1,e.add(h);let u=new Ae;u.position.y=r+1.45;let d=zc(16769184,46,2.2);d.rotation.z=Math.PI/2;let f=zc(16769184,46,2.2);f.rotation.z=-Math.PI/2,u.add(d,f),u.visible=!1,e.add(u);let p=new ws(16766362,0,70,1.4);p.position.y=r+1.5,e.add(p),n.scene.add(e);let x=De(n,`منارة ${t.short}${t.open?"":`
قريبًا`}`,t.light.x,i+r+7.5,t.light.z,{scale:1.9,color:t.open?"#0b5a31":"#5a4a32",far:200});n.colliders.push({x:t.light.x,z:t.light.z,r:4});let m=!1;return{group:e,label:x,top:i+r,setLit(g){m=g,c.material=g?l:o,h.visible=g,u.visible=g,p.intensity=g?160:0},get lit(){return m},update(g,_){m&&(u.rotation.y=_*.8,h.material.opacity=.75+Math.sin(_*3)*.15)}}}function qp(n){let t=new Ae;t.position.set(Nt.x,0,Nt.z),t.rotation.y=Nt.rot,n.scene.add(t);let e=Math.cos(Nt.rot),i=Math.sin(Nt.rot),s=(R,C)=>({x:Nt.x+R*e+C*i,z:Nt.z-R*i+C*e}),r=(R,C,D)=>{let F=s(R,C);n.colliders.push({...D,x:F.x,z:F.z,rot:(D.rot||0)+Nt.rot})},a=(R,C)=>{let D=s(R,C);return n.groundAt(D.x,D.z)},o=new xe,l=Nt.h,c=-(Nt.yardR-4),h=-(Nt.yardR+Nt.pierLen),u=c-h,d=(c+h)/2;o.box(7,.45,u,Pe.wood,0,l+.2,d),r(0,d,{hw:3.8,hd:u/2+.5});for(let R=h;R<=c;R+=1.4)o.box(7.2,.1,.12,Pe.woodDark,0,l+.47,R);for(let R=h;R<=c;R+=6)for(let C of[-3.4,3.4])o.cyl(.32,.32,l+5,Pe.woodDark,C,(l-5)/2+.6,R,8);for(let R of[-3.4,3.4])o.cyl(.36,.42,1.2,3877396,R,l+1,h+1,8);o.cyl(20,21,.6,Pe.stone,0,l+.05,0,28);for(let[R,C,D,F,k]of[[-14,8,10,8,.15],[14,10,10,8,-.2],[-9,26,9,8,.1],[12,27,8,8,-.1]]){let L=Math.max(l,a(R,C));o.box(D,7,F,15327177,R,L+3.5,C,k),o.box(D+.4,.5,F+.4,12167562,R,L+7.2,C,k);let V=Math.sin(k)*(F/2+.3),q=Math.cos(k)*(F/2+.3);for(let G of[-1,1])o.box(D*.3,2.4,.6,8015658,R-V+Math.cos(k)*G*D*.25,L+4.6,C-q-Math.sin(k)*G*D*.25,k);o.box(2,3.4,.3,Pe.woodDark,R-V,L+1.7,C-q,k),r(R,C,{hw:D/2+.5,hd:F/2+.5,rot:k})}let f=_n(9);for(let R=0;R<14;R++){let C=-15+f()*30,D=-16+f()*6;Math.abs(C)<6||(f()<.5?o.box(1.4,1.4,1.4,10119994,C,l+.7,D,f()*3):o.cyl(.6,.6,1.3,Pe.flag,C,l+.65,D,10))}for(let R of[-12,12])o.box(1,15,1,Pe.coral,R,l+7.5,-17),o.box(1,1,12,Pe.coral,R,l+15,-21);o.cyl(.18,.22,16,14606046,0,l+8,12),o.sphere(.35,Pe.gold,0,l+16.2,12);let p=-4;o.box(12,1,12,Pe.woodDark,0,l+1.6,p);for(let[R,C]of[[-5,-5],[5,-5],[-5,5],[5,5]])o.box(.8,1.4,.8,Pe.wood,R,l+.9,p+C),o.cyl(.35,.35,8,Pe.wood,R*1.5,l+4,p+C*1.5,8);o.box(18,.3,18,Pe.sail,0,l+8.2,p),o.box(18.4,.6,.4,Pe.coral,0,l+8,p-9),o.box(18.4,.6,.4,Pe.coral,0,l+8,p+9),t.add(o.mesh(Le.flat)),r(0,p,{hw:6.5,hd:6.5});let x=new wi(5,3.2,10,4);x.translate(2.5,0,0);let m=new qt(x,new ze({color:Pe.flag,side:Re,roughness:.8}));m.position.set(.2,l+14.4,12),t.add(m);let g=x.attributes.position,_=Float32Array.from(g.array);n.updaters.push((R,C)=>{for(let D=0;D<g.count;D++){let F=_[D*3];g.setZ(D,Math.sin(F*1.3-C*4)*.25*(F/5))}g.needsUpdate=!0,x.computeVertexNormals()});let b=new Ln(n.mapCanvas);b.colorSpace=Oe;let y=new qt(new wi(10.6,10.6),new ze({map:b,roughness:.9}));y.rotation.x=-Math.PI/2,y.rotation.z=-Nt.rot,y.position.set(0,l+2.12,p),t.add(y);let T=s(0,p);n.mapTable={x:T.x,z:T.z,y:l+2.12};let E=s(0,12);De(n,"طاولة خريطة الدول",T.x,l+10.6,T.z,{scale:2}),De(n,"ميناء جدة الإسلامي",E.x,l+18.6,E.z,{scale:2.6,color:"#7a3a1c",far:320});let v=Nt.dock.x+4,w=Nt.dock.z+30;if(n.heightAt(v,w)<-2){let R=new qt(new Ji(.35,1.1,26,10,1,!0),new hi({color:15661311,transparent:!0,opacity:.55,depthWrite:!1}));R.position.set(v,13,w),n.scene.add(R),n.updaters.push((C,D)=>{R.scale.x=R.scale.z=1+Math.sin(D*9)*.06}),n.colliders.push({x:v,z:w,r:2}),De(n,"نافورة الملك فهد",v,30,w,{scale:1.6,far:220})}for(let R=0;R<14;R++){let C=-14+R%7*4.5,D=R<7?-11:17,F=s(C,D);n.people.add({x:F.x,z:F.z,kind:R%3?"man":"woman",r:1.5+R%4*.7,w:R%2?.4:-.35})}Us(n,cs(n,Nt.x+20,Nt.z,30,16,31,1.2,14).filter(R=>Math.hypot(R.x-Nt.x,R.z-Nt.z)>22))}function no(n,t,e,i,s,r,a,o="white",l=[]){let c=_n(a),h={najd:[13148270,13807228,12160862],white:[15920610,15196111,14274749],modern:[13622756,12176856,15131092]}[o];for(let u=0,d=0;u<r&&d<r*8;d++){let f=c()*6.28,p=3+Math.sqrt(c())*s,x=e+Math.cos(f)*p,m=i+Math.sin(f)*p;if(l.some(R=>Math.hypot(R.x-x,R.z-m)<R.r))continue;let g=o==="modern"&&c()<.35,_=g?2.6+c()*1.8:2.4+c()*2.6,b=g?9+c()*14:2.4+c()*3.2,y=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]].map(([R,C])=>n.heightAt(x+R*_*.55,m+C*_*.55)),T=Math.min(...y),E=Math.max(...y);if(T<.6||E-T>1.6)continue;let v=E,w=h[Math.floor(c()*h.length)];t.box(_,b+(E-T)+.4,_*(.8+c()*.4),w,x,(T-.4+v+b)/2,m,c()*.4),t.box(_+.2,.3,_+.2,11045980,x,v+b-.2+.15,m,0),g&&t.box(_*.8,b*.06,_*.8,7311264,x,v+b*.7,m,0),n.colliders.push({x,z:m,r:_*.6}),u++}}function Dr(n,t,e,i,s=12,r=16052195){n.cyl(.55,.7,s,r,t,e+s/2,i,8),n.cyl(.85,.85,.35,14208952,t,e+s*.78,i,10),n.cyl(.45,.55,s*.14,r,t,e+s+s*.07,i,8),n.cone(.5,1.4,14267738,t,e+s*1.14+.7,i,8)}function Gc(n,t,e,i,s=1,r=14267738){n.box(8*s,4*s,8*s,15854557,t,e+2*s,i),n.dome(2.8*s,r,t,e+4*s,i),Dr(n,t+4.6*s,e,i-4.6*s,11*s)}function $p(n,t,e,i,s=1,r=Pe.mud){n.box(10*s,6*s,10*s,r,t,e+3*s,i);for(let[a,o]of[[-5,-5],[5,-5],[-5,5],[5,5]])n.cyl(1.6*s,1.9*s,8.5*s,12950120,t+a*s,e+4.25*s,i+o*s,12),n.cyl(1.7*s,1.7*s,.5*s,10976332,t+a*s,e+8.6*s,i+o*s,12);for(let a=-3;a<=3;a++)n.box(.7*s,.9*s,.3*s,10976332,t+a*1.3*s,e+6.4*s,i-5*s),n.box(.7*s,.9*s,.3*s,10976332,t+a*1.3*s,e+6.4*s,i+5*s);n.box(2.2*s,3.6*s,.4*s,Pe.woodDark,t,e+1.8*s,i+5.1*s)}function Yp(n){let t=new xe,e=(h,u)=>n.groundAt(h,u),{riyadh:i,masmak:s,diriyah:r,qassim:a}=en;{let h=i.x+6,u=i.z-2,d=e(h,u),f=34;for(let m of[-1,1]){let g=new vi(2.2,f,5),_=g.attributes.position;for(let b=0;b<_.count;b++){let T=(_.getY(b)+f/2)/f;_.setX(b,_.getX(b)*(1-T*.35)+m*(2.4-1.5*T*T))}t.add(g,12571613,h,d+f/2,u)}t.box(1.3,.8,5,10467268,h,d+f-7,u),t.box(8,1.2,7,9085614,h,d+.6,u),n.colliders.push({x:h,z:u,r:5}),De(n,"برج المملكة",h,d+f+4,u,{scale:1.6}),no(n,t,i.x+4,i.z+4,22,34,101,"modern",[{x:h,z:u,r:6},{x:s.x,z:s.z,r:9},{x:r.x,z:r.z,r:9}]);let p=e(s.x,s.z);$p(t,s.x,p,s.z,.8),n.colliders.push({x:s.x,z:s.z,hw:5.5,hd:5.5}),De(n,"قصر المصمك",s.x,p+10,s.z,{scale:1.4});let x=_n(44);for(let m=0;m<9;m++){let g=r.x-6+x()*12,_=r.z-7+x()*14,b=e(g,_),y=3+x()*2.5,T=3+x()*3.5;t.box(y,T,y*(.8+x()*.4),13148270,g,b+T/2,_,x()*.3),t.box(y+.2,.35,y+.2,10976332,g,b+T+.1,_,0)}De(n,"الدرعية — حي الطريف",r.x,e(r.x,r.z)+10,r.z,{scale:1.4}),n.people.crowd(i.x,i.z+6,20,30,5)}{let{x:h,z:u}=ii.makkah,d=e(h,u);t.cyl(14,14.4,.5,16052714,h,d+.1,u,40);for(let y=0;y<40;y++){let T=y/40*6.28;t.box(1.6,3.2,1.2,15656918,h+Math.cos(T)*15.2,d+1.6,u+Math.sin(T)*15.2,-T)}t.torus(15.2,.5,14866884,h,d+3.3,u,Math.PI/2,40);for(let y=0;y<8;y++){let T=y/8*6.28+.2;Dr(t,h+Math.cos(T)*17.5,d,u+Math.sin(T)*17.5,13)}let f=h,p=u+27,x=e(f,p);t.box(9,14,9,14208959,f,x+7,p),t.box(5,30,5,14866888,f,x+15,p),t.box(5.6,5.6,5.6,13616302,f,x+30,p);for(let[y,T,E]of[[0,-2.82,Math.PI],[0,2.82,0],[2.82,0,Math.PI/2],[-2.82,0,-Math.PI/2]])t.add(new bs(2.3,24),16184038,f+y,x+30,p+T,0,E,0),t.add(new Ss(2,2.3,24),3112266,f+y*1.005,x+30,p+T*1.005,0,E,0);t.cyl(1.4,2.4,4,14267738,f,x+34.8,p,10),t.cyl(.25,.4,6,14267738,f,x+39.8,p,8),t.torus(.9,.18,15254362,f,x+43.6,p,0,20,Math.PI*1.4,0,Math.PI*.3),n.colliders.push({x:f,z:p,hw:5,hd:5}),De(n,"برج الساعة",f,x+47,p,{scale:1.4}),no(n,t,h,u,30,28,103,"white",[{x:h,z:u,r:21},{x:f,z:p,r:8},{x:Nt.x,z:Nt.z,r:26}]);let m=Lp(!0);m.colorSpace=Oe;let g=new ze({map:m,roughness:.85}),_=new ze({color:723726,roughness:.9}),b=new qt(new vi(3.6,4.2,3.2),[g,g,_,_,g,g]);b.position.set(h,d+2.45,u),b.castShadow=!0,n.scene.add(b),n.colliders.push({x:h,z:u,hw:2.2,hd:2}),De(n,"المسجد الحرام — الكعبة المشرفة",h,d+21,u,{scale:1.8,color:"#0b5a31",far:320});for(let y=0;y<70;y++){let T=3.6+y%7*1.25;n.people.add({x:h,z:u,y:d+.35,kind:"pilgrim",r:T,w:.38/(1+T*.06),a0:y/70*6.28*3.1})}}{let{x:h,z:u}=ii.madinah,d=e(h,u);t.box(22,.4,16,16052714,h,d+.2,u),t.box(14,4.6,10,15656400,h,d+2.3,u+1);for(let f=-2;f<=2;f++)for(let p=-1;p<=1;p++)t.dome(1.1,14208436,h+f*2.6,d+4.6,u+1+p*2.8);t.cyl(1.6,1.6,1.2,3116878,h-5,d+5.2,u-3,16),t.dome(1.7,3119698,h-5,d+5.8,u-3,1.35),t.cyl(.08,.08,1.3,15254362,h-5,d+8.7,u-3,6);for(let[f,p]of[[-10,-7],[10,-7],[-10,7],[10,7],[0,-8],[0,8]])Dr(t,h+f,d,u+p,14);for(let f=-3;f<=3;f++)for(let p of[-5.6,6.6])t.cyl(.12,.12,3,15327954,h+f*2.8,d+1.5,u+p,6),t.cone(1.4,.7,16184038,h+f*2.8,d+3.2,u+p,8);n.colliders.push({x:h,z:u,hw:11,hd:8.5}),De(n,"المسجد النبوي — المدينة المنورة",h,d+21,u,{scale:1.8,color:"#0b5a31",far:320}),no(n,t,h,u,26,26,104,"white",[{x:h,z:u,r:14}]),n.people.crowd(h,u,18,34,6),Us(n,cs(n,h-14,u+18,14,18,71,1,40))}let o={الدمام:"modern",الجبيل:"modern",جدة:"modern",الأحساء:"najd",بريدة:"najd",حائل:"najd",سكاكا:"najd",عرعر:"najd",نجران:"najd"};for(let h of ie.cities){if(["الرياض","مكة المكرمة","المدينة المنورة"].includes(h.name))continue;let u=h.name==="جدة",d=u?h.x+12:h.x,f=u?h.z+22:h.z;no(n,t,d,f,h.kind==="major"?14:9,h.kind==="major"?18:9,200+Math.round(h.x),o[h.name]||"white",[{x:Nt.x,z:Nt.z,r:24},{x:ii.makkah.x,z:ii.makkah.z,r:21}]),De(n,h.name,d,e(d,f)+12,f,{scale:1.6,color:"#4a2a14",far:240}),n.people.crowd(d,f,10,h.kind==="major"?12:6,Math.round(h.z))}for(let h=0;h<6;h++){let u=ii.abha.x-8+h*3,d=ii.abha.z+6,f=e(u,d);t.box(2.4,6,2.4,10123866,u,f+3,d);for(let p=0;p<4;p++)t.box(2.5,.25,2.5,15920610,u,f+1.2+p*1.4,d)}n.scene.add(t.mesh(Le.flat));let l=ie.cities.find(h=>h.name==="الأحساء");Us(n,[...cs(n,a.x,a.z,14,40,7,1.2,30),...cs(n,l.x,l.z,12,30,8,1,30),...cs(n,i.x-20,i.z,8,10,9,1,30)]),Us(n,cs(n,ii.abha.x,ii.abha.z,18,26,33,8,40),"cone");for(let h of ie.regions)De(n,h.name,h.x,e(h.x,h.z)+26,h.z,{scale:2.1,color:"#8a3a22",bg:"rgba(253,246,227,.82)",far:380});uy(n);let c=(h,u,d,f=9)=>De(n,h,u,e(u,d)+f,d,{scale:1.5,far:220});c("جبال طويق",en.tuwaiq.x,en.tuwaiq.z,10),c("القصيم — نخيل وتمور",a.x,a.z,13),c("صحراء الدهناء",en.dahna.x,en.dahna.z,8),c("الربع الخالي",ii.rub.x,ii.rub.z,10),c("صحراء النفود",ii.nafud.x,ii.nafud.z,10),c("جبال السروات",ii.abha.x-30,ii.abha.z-60,30)}function uy(n){let t=[],e=new Set;for(let a of ie.regions)for(let o of a.rings)for(let l=0;l<o.length;l+=2){let c=(l+2)%o.length,h=o[l],u=o[l+1],d=o[c],f=o[c+1],p=[`${Math.round(h)},${Math.round(u)}`,`${Math.round(d)},${Math.round(f)}`].sort().join("|");if(e.has(p))continue;e.add(p);let x=Math.hypot(d-h,f-u),m=Math.max(1,Math.ceil(x/2.5));for(let g=0;g<m;g++){if(g%3===2)continue;let _=h+(d-h)*g/m,b=u+(f-u)*g/m,y=h+(d-h)*(g+1)/m,T=u+(f-u)*(g+1)/m,E=Lr(_,b),v=Lr(y,T);!E||!v||!E.land||!v.land||E.key!=="sa"||v.key!=="sa"||E.coast<2||v.coast<2||t.push([_,b,y,T])}}let i=new Float32Array(t.length*18),s=.45;t.forEach(([a,o,l,c],h)=>{let u=l-a,d=c-o,f=Math.hypot(u,d)||1,p=-d/f*s,x=u/f*s,m=n.heightAt(a,o)+.35,g=n.heightAt(l,c)+.35;i.set([a-p,m,o-x,l-p,g,c-x,l+p,g,c+x,a-p,m,o-x,l+p,g,c+x,a+p,m,o+x],h*18)});let r=new oe;r.setAttribute("position",new me(i,3)),n.scene.add(new qt(r,new hi({color:11552042,side:Re,polygonOffset:!0,polygonOffsetFactor:-2})))}function Zp(n){let t=new xe,e=(r,a)=>n.groundAt(r,a);for(let r of ie.countries){if(r.key==="sa")continue;let{x:a,z:o,name:l}=r.capital,c=Math.max(.6,e(a,o)),h={ye:"najd",ae:"modern",qa:"modern",bh:"modern",kw:"modern"}[r.key]||"white",u=["bh","qa","lb","kw"].includes(r.key),d=[];switch(r.key){case"eg":{for(let[f,p,x]of[[-14,4,1],[-20,9,.85],[-25,13,.55]]){let m=a+f,g=o+p,_=e(m,g);t.add(new ki(7*x,9*x,4),14268282,m,_+4.5*x,g,0,Math.PI/4,0),n.colliders.push({x:m,z:g,r:5*x})}De(n,"أهرامات الجيزة",a-19,e(a-19,o+8)+14,o+8,{scale:1.5,far:260}),Gc(t,a,c,o,.9),d.push({x:a-19,z:o+8,r:14},{x:a,z:o,r:7});break}case"ps":{t.box(16,.5,12,15196109,a,c+.25,o),t.cyl(2.8,2.8,3.2,3108776,a,c+2.1,o-2,8),t.cyl(1.7,1.7,1.2,3108776,a,c+4.2,o-2,16),t.dome(1.9,15186236,a,c+4.8,o-2,1.15),t.box(6,3.2,3.2,14209212,a,c+1.6,o+4),t.dome(1.4,7107448,a,c+3.2,o+3.2),Dr(t,a+7,c,o-5,10),n.colliders.push({x:a,z:o,hw:8,hd:6}),De(n,"المسجد الأقصى وقبة الصخرة",a,c+13,o,{scale:1.5,color:"#0b5a31",far:260}),d.push({x:a,z:o,r:10});break}case"kw":{for(let[f,p,x]of[[0,18,2.2],[3.2,13,1.6],[-2.6,9,0]])t.cyl(.25,.7,p,15132390,a+f,c+p/2,o+6,10),x&&t.sphere(x,2850726,a+f,c+p*.62,o+6,1,1,1,16,12);n.colliders.push({x:a,z:o+6,r:4}),De(n,"أبراج الكويت",a,c+22,o+6,{scale:1.4,far:220}),d.push({x:a,z:o+6,r:5});break}case"ae":{t.box(12,3,9,16514040,a,c+1.5,o),t.dome(2.6,16777215,a,c+3,o,1.2);for(let f of[-3.8,3.8])t.dome(1.3,16777215,a+f,c+3,o,1.1);for(let[f,p]of[[-6,-4.5],[6,-4.5],[-6,4.5],[6,4.5]])Dr(t,a+f,c,o+p,11,16777215);n.colliders.push({x:a,z:o,hw:6.5,hd:5}),De(n,"جامع الشيخ زايد",a,c+16,o,{scale:1.4,far:220}),d.push({x:a,z:o,r:9});break}case"om":{let f=e(a+6,o);$p(t,a+6,f,o,.7),n.colliders.push({x:a+6,z:o,hw:4.5,hd:4.5}),Gc(t,a-6,c,o+4,.7),d.push({x:a+6,z:o,r:8},{x:a-6,z:o+4,r:6});break}case"ye":for(let f=0;f<7;f++){let p=a-7+f%4*4,x=o-3+Math.floor(f/4)*5,m=e(p,x),g=6+f%3*2;t.box(3,g,3,9067066,p,m+g/2,x);for(let _=1;_<g/1.6;_++)t.box(3.1,.18,3.1,16052195,p,m+_*1.6,x);n.colliders.push({x:p,z:x,r:2.2})}d.push({x:a,z:o,r:9});break;case"sy":{t.box(14,4,7,14866109,a,c+2,o),t.dome(2.2,9080725,a,c+4,o);for(let f of[-6.5,6.5])Dr(t,a+f,c,o-3,12);n.colliders.push({x:a,z:o,hw:7.5,hd:4}),De(n,"الجامع الأموي",a,c+16,o,{scale:1.3,far:200}),d.push({x:a,z:o,r:9});break}case"jo":for(let f=0;f<6;f++)t.cyl(.45,.5,6,14140575,a-5+f*1.8,e(a-5+f*1.8,o+7)+3,o+7,10);De(n,"جبل القلعة",a,c+10,o+7,{scale:1.2,far:180}),d.push({x:a,z:o+7,r:7});break;case"iq":Gc(t,a,c,o,1,15186236),n.colliders.push({x:a,z:o,hw:4.5,hd:4.5}),d.push({x:a,z:o,r:8});break;default:Gc(t,a,c,o,u?.6:.8),n.colliders.push({x:a,z:o,hw:3.5,hd:3.5}),d.push({x:a,z:o,r:6})}no(n,t,a,o,u?10:16,u?12:20,500+Math.round(a),h,d),De(n,`${l}
عاصمة ${r.name}`,a,c+24,o,{scale:2.1,color:"#7a3a1c",far:330}),n.people.crowd(a,o,u?9:14,u?12:20,Math.round(o)),Us(n,cs(n,a,o,u?10:16,u?6:10,Math.round(a*3),.8,20,4).filter(f=>!d.some(p=>Math.hypot(p.x-f.x,p.z-f.z)<p.r)))}n.scene.add(t.mesh(Le.flat));let i=[];for(let r of ie.features){if(r.type!=="river")continue;let a=r.pts;for(let o=0;o+3<a.length;o+=2)for(let l=0;l<1;l+=.12){let c=a[o]+(a[o+2]-a[o])*l,h=a[o+1]+(a[o+3]-a[o+1])*l;for(let u of[-1,1]){let d=c+u*3.5,f=h+u*2;n.heightAt(d,f)>.5&&i.push({x:d,z:f,r:c,s:.8})}}}Us(n,i);let s=ie.countries.find(r=>r.key==="lb").capital;Us(n,cs(n,s.x+10,s.z,16,22,61,3,40,3),"cone")}function jp(n){for(let t of Ti){let e=n.groundAt(t.x,t.z);De(n,`${t.icon} ${t.name}${t.open?"":" — قريبًا"}`,t.x,Math.max(e,2)+(t.id==="sa"?70:42),t.z,{scale:t.id==="sa"?4.2:3.2,color:t.open?"#0b5a31":"#3b2a14",far:900})}}var Jp=[13212274,11566421,9330493,14200972];function dy(){let n=new xe;return n.cyl(.2,.32,1.12,16777215,0,.56,0,10),n.cyl(.16,.2,.2,16777215,0,1.2,0,10),n.sphere(.16,13212274,0,1.4,0,1,1.1,1,10,8),n.cone(.24,.44,16052714,0,1.42,-.03,10),n.torus(.15,.03,1776411,0,1.5,0,Math.PI/2,14),n.geometry()}function fy(){let n=new xe;return n.cyl(.18,.34,1.12,16777215,0,.56,0,10),n.cyl(.15,.19,.2,16777215,0,1.2,0,10),n.sphere(.18,16777215,0,1.39,0,1,1.12,1,10,8),n.geometry()}function py(){let n=new xe;return n.cyl(.22,.3,.7,16777215,0,.35,0,10),n.cyl(.2,.22,.5,16777215,0,.95,0,10),n.sphere(.15,12093280,0,1.33,0,1,1.1,1,10,8),n.cyl(.07,.07,.5,12093280,.2,.95,.05,6),n.geometry()}var Vc=class{constructor(t){this.world=t,this.list={man:[],woman:[],pilgrim:[]},this.rnd=_n(77)}add(t){this.list[t.kind||"man"].push({r:0,w:0,a0:this.rnd()*6.28,...t})}crowd(t,e,i,s,r=1,a=.4){let o=_n(r);for(let l=0,c=0;l<s&&c<s*10;c++){let h=o()*6.28,u=Math.sqrt(o())*i,d=t+Math.cos(h)*u,f=e+Math.sin(h)*u;if(this.world.heightAt(d,f)<a)continue;let p=o()<.7;this.add({x:d,z:f,kind:o()<.55?"man":"woman",r:p?1.5+o()*3.5:0,w:p?(.25+o()*.35)*(o()<.5?1:-1):0,a0:o()*6.28}),l++}}build(){let t={man:dy(),woman:fy(),pilgrim:py()},e={man:()=>16777215,woman:()=>[1710622,2301994,2893346][Math.floor(this.rnd()*3)],pilgrim:()=>16777215};this.meshes=[];for(let i of Object.keys(t)){let s=this.list[i];if(!s.length)continue;let r=new vs(t[i],Le.smooth,s.length);r.instanceMatrix.setUsage(du);let a=new at;s.forEach((o,l)=>{r.setColorAt(l,a.set(e[i]())),o.skin=Jp[l%Jp.length]}),r.castShadow=!0,r.frustumCulled=!1,this.world.scene.add(r),this.meshes.push({mesh:r,L:s})}this.update(0,0,!0)}update(t,e,i=!1){let s=new Zt,r=new ci,a=new _i,o=new P(1,1,1),l=new P,c=this.world.focus;for(let{mesh:h,L:u}of this.meshes){for(let d=0;d<u.length;d++){let f=u[d];if(!i&&(Math.abs(f.x-c.x)>220||Math.abs(f.z-c.z)>220))continue;let p=f.x,x=f.z,m=f.a0,g=0;if(f.r>0){let b=f.a0+e*f.w;p=f.x+Math.cos(b)*f.r,x=f.z-Math.sin(b)*f.r,m=Math.atan2(-Math.sin(b),-Math.cos(b))+(f.w>0?0:Math.PI),g=Math.abs(Math.sin(e*7+d))*.06}let _=(f.y??this.world.groundAt(p,x))+g;a.set(0,m,0),r.setFromEuler(a),s.compose(l.set(p,_,x),r,o),h.setMatrixAt(d,s)}h.instanceMatrix.needsUpdate=!0}}};var Wc=class{constructor(t,e,i,s,r=()=>{}){this.scene=t,this.sky=e,this.particles=i,this.colliders=[],this.platforms=[],this.updaters=[],this.labels=[],this.focus=new P,this.heightAt=sn,this.countryAt=Lr,this.people=new Vc(this),Xu(),Fp(Yu),r(.25),this.terrain=qu(),t.add(this.terrain),r(.45),this.water=$u(e.U),t.add(this.water),this.mapCanvas=Hc(1024),this.mapBig=null,r(.6),qp(this),r(.7),Yp(this),r(.8),Zp(this),jp(this),r(.88),this.people.build(),this.lighthouses={};for(let a of Ti)this.lighthouses[a.id]=Xp(this,a);for(let a of this.colliders)a.br=a.hw!==void 0?Math.hypot(a.hw,a.hd):a.r;r(.95)}bigMap(){return this.mapBig||(this.mapBig=Hc(1400)),this.mapBig}groundAt(t,e){let i=sn(t,e);for(let s of this.platforms)s.y>i&&Math.hypot(t-s.x,e-s.z)<s.r&&(i=s.y);return i}resolve(t,e,i,s=null){for(let r=0;r<2;r++){let a=s?[this.colliders,s]:[this.colliders];for(let o of a)for(let l of o){let c=t-l.x,h=e-l.z,u=(l.br??l.r??3)+i;if(!(c>u||c<-u||h>u||h<-u))if(l.hw===void 0){let d=Math.hypot(c,h),f=l.r+i;d<f&&d>1e-4&&(t=l.x+c/d*f,e=l.z+h/d*f)}else{let d=Math.cos(l.rot||0),f=Math.sin(l.rot||0),p=c*d-h*f,x=c*f+h*d,m=he(p,-l.hw,l.hw),g=he(x,-l.hd,l.hd),_=p-m,b=x-g,y=Math.hypot(_,b);if(y<i){if(y>1e-4)p=m+_/y*i,x=g+b/y*i;else{let T=l.hw-Math.abs(p),E=l.hd-Math.abs(x);T<E?p=Math.sign(p||1)*(l.hw+i):x=Math.sign(x||1)*(l.hd+i)}t=l.x+p*d+x*f,e=l.z-p*f+x*d}}}}return[t,e]}updateLabels(t,e){for(let i of this.labels){let s=t.distanceTo(i.position),r=i.userData.far||260;i.material.opacity=Dp(s)*(1-he((s-r)/(r*.45),0,1)),i.visible=e&&i.material.opacity>.01}}update(t,e){for(let i of this.updaters)i(t,e);for(let i in this.lighthouses)this.lighthouses[i].update(t,e);this.people.update(t,e)}};var Xc={fwd:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},Kp={jump:["Space"],interact:["KeyE","Enter","NumpadEnter"],map:["KeyM"],pause:["Escape","KeyP"],journal:["KeyJ"],fly:["KeyF"],descend:["KeyC"]},qc=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.held=new Set,this.padHeld=new Set,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.zoom=0,this.sprint=!1,this.sprintToggle=!1,this.lastLook=-10,this.time=0,this.isTouch=!1,this.joy={id:null,ox:0,oy:0,x:0,y:0},this.look={id:null,lx:0,ly:0},this.mouseDown=!1,this.onTouchMode=null,this.onJoy=null,window.addEventListener("keydown",i=>{let s=i.target&&i.target.tagName;s==="INPUT"||s==="TEXTAREA"||(this.keys.has(i.code)||this.pressed.add(i.code),this.keys.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.pressed.clear(),this.virtual.clear(),this.held.clear(),this.joy.id!==null&&this.onJoy?.(!1),this.joy.id=null,this.joy.x=0,this.joy.y=0,this.look.id=null,this.mouseDown=!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode()),i.clientX<window.innerWidth*.42&&this.joy.id===null?(this.joy.id=i.pointerId,this.joy.ox=i.clientX,this.joy.oy=i.clientY,this.joy.x=0,this.joy.y=0,this.onJoy&&this.onJoy(!0,i.clientX,i.clientY,0,0)):this.look.id===null&&(this.look.id=i.pointerId,this.look.lx=i.clientX,this.look.ly=i.clientY)):(this.mouseDown=!0,this.look.lx=i.clientX,this.look.ly=i.clientY);try{t.setPointerCapture(i.pointerId)}catch{}}),t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")if(i.pointerId===this.joy.id){let s=he((i.clientX-this.joy.ox)/55,-1,1),r=he((this.joy.oy-i.clientY)/55,-1,1);this.joy.x=s,this.joy.y=r,this.onJoy&&this.onJoy(!0,this.joy.ox,this.joy.oy,s,r)}else i.pointerId===this.look.id&&(this.lookX+=(i.clientX-this.look.lx)*.006,this.lookY+=(i.clientY-this.look.ly)*.0045,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time);else this.mouseDown&&(this.lookX+=(i.clientX-this.look.lx)*.0048,this.lookY+=(i.clientY-this.look.ly)*.0036,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time)});let e=i=>{i.pointerId===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.onJoy&&this.onJoy(!1)),i.pointerId===this.look.id&&(this.look.id=null),i.pointerType!=="touch"&&(this.mouseDown=!1)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{this.zoom+=Math.sign(i.deltaY),i.preventDefault()},{passive:!1})}press(t){this.virtual.add(t)}isHeld(t){return this.held.has(t)||this.padHeld.has(t)||Kp[t]?.some(e=>this.keys.has(e))}take(t){if(this.virtual.has(t))return!0;for(let e of Kp[t]||[])if(this.pressed.has(e))return!0;return!1}frame(t){this.time+=t;let e=this.keys,i=l=>l.some(c=>e.has(c)),s=(i(Xc.right)?1:0)-(i(Xc.left)?1:0),r=(i(Xc.fwd)?1:0)-(i(Xc.back)?1:0);s+=this.joy.x,r+=this.joy.y,this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")||this.sprintToggle||Math.hypot(this.joy.x,this.joy.y)>.93;let a=navigator.getGamepads?navigator.getGamepads():[];this.padHeld.clear();for(let l of a){if(!l)continue;let c=f=>Math.abs(f)<.18?0:f;s+=c(l.axes[0]||0),r-=c(l.axes[1]||0);let h=c(l.axes[2]||0),u=c(l.axes[3]||0);(h||u)&&(this.lookX+=h*t*2.4,this.lookY+=u*t*1.6,this.lastLook=this.time);let d=f=>l.buttons[f]&&l.buttons[f].pressed;this._pad=this._pad||{};for(let[f,p]of[[0,"jump"],[2,"interact"],[1,"interact"],[9,"pause"],[3,"map"],[10,"fly"]])d(f)&&!this._pad[f]&&this.virtual.add(p),this._pad[f]=d(f);d(0)&&this.padHeld.add("jump"),d(4)&&this.padHeld.add("descend"),(d(7)||d(5))&&(this.sprint=!0);break}let o=Math.hypot(s,r);o>1&&(s/=o,r/=o),this.moveX=s,this.moveY=r}endFrame(){this.pressed.clear(),this.virtual.clear(),this.lookX=0,this.lookY=0,this.zoom=0}};var $c=class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.7,this._bird=2,this._cricket=0;let t=e=>(...i)=>{this.ctx&&this.enabled&&e(...i)};this.sfx={ui:t(()=>this.tone(540,.05,"triangle",.1)),collect:t(()=>{this.tone(820,.1,"sine",.16,1250),this.noise(.12,{freq:6500,q:2,vol:.05})}),correct:t(()=>{this.tone(620,.1,"sine",.16),this.tone(930,.18,"sine",.16,null,.09),this.noise(.25,{freq:7e3,q:1.5,vol:.04,delay:.08})}),wrong:t(()=>this.tone(210,.24,"triangle",.16,150)),step:t(e=>this.noise(.055,{freq:e?1400:380+Math.random()*240,q:.8,vol:e?.07:.05,type:e?"bandpass":"lowpass"})),jump:t(()=>this.tone(300,.14,"sine",.09,520)),land:t(()=>this.noise(.09,{freq:180,q:.7,vol:.14,type:"lowpass"})),whoosh:t(()=>this.noise(.6,{freq:500,q:1.2,vol:.09,sweep:2600})),throw:t(()=>this.noise(.22,{freq:900,q:1.4,vol:.09,sweep:2400})),hit:t(()=>{this.noise(.1,{freq:300,q:1,vol:.2,type:"lowpass"}),this.tone(140,.12,"sine",.14,90)}),win:t(()=>{for(let e=0;e<7;e++)this.noise(.22,{freq:3e3+e*900,q:6,vol:.06,delay:e*.09});this.tone(520,.14,"sine",.12),this.tone(780,.14,"sine",.12,null,.14),this.tone(1040,.3,"sine",.12,null,.28)}),pop:t(()=>this.tone(700,.06,"sine",.1,420)),tick:t(()=>this.tone(1e3,.03,"square",.03))}}init(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?this.volume:0,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.nbuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.nbuf.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;this.wind=this._loop(320,.5,"lowpass"),this.sea=this._loop(520,.6,"lowpass"),this.rainN=this._loop(3200,.7,"bandpass")}_loop(t,e,i){let s=this.ctx.createBufferSource();s.buffer=this.nbuf,s.loop=!0;let r=this.ctx.createBiquadFilter();r.type=i,r.frequency.value=t,r.Q.value=e;let a=this.ctx.createGain();return a.gain.value=0,s.connect(r).connect(a).connect(this.master),s.start(),{g:a,f:r}}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.05)}tone(t,e,i="sine",s=.15,r=null,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.03)}noise(t,{freq:e=1e3,q:i=1,vol:s=.1,type:r="bandpass",delay:a=0,sweep:o=null}={}){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.nbuf,h.loop=!0;let u=l.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(e,c),u.Q.value=i,o&&u.frequency.exponentialRampToValueAtTime(o,c+t);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(s,c+.01),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.master),h.start(c,Math.random()),h.stop(c+t+.03)}update(t,e){if(!this.ctx||!this.enabled)return;let i=this.ctx.currentTime;if(this.wind.g.gain.setTargetAtTime(.02+.015*Math.sin(i*.3)+e.high*.03,i,.5),this.sea.g.gain.setTargetAtTime(e.coast*(.05+.03*Math.sin(i*.7)),i,.4),this.rainN.g.gain.setTargetAtTime(e.rain*.09,i,.4),e.rain<.3){if(e.night<.5){if(this._bird-=t,this._bird<=0){this._bird=2.5+Math.random()*6;let s=2400+Math.random()*1600,r=2+Math.floor(Math.random()*3);for(let a=0;a<r;a++)this.tone(s+Math.random()*300,.07,"sine",.025,s*(1.15+Math.random()*.3),a*.11)}}else if(this._cricket-=t,this._cricket<=0){this._cricket=.9+Math.random()*1.6;for(let s=0;s<4;s++)this.tone(4300,.03,"sine",.012,null,s*.055)}}}};var Mi=Qt.palette,yn=new P,so=new P;function my(n){let t=new Ae,e=new xe,i=n==="girl",s=i?2772316:16052714;return e.cyl(.32,.46,1.3,s,0,.65,0,12),e.sphere(.27,14201996,0,1.55,0,1,1.05,1,14,10),i?(e.sphere(.31,1914690,0,1.6,-.02,1,1.08,1,14,10),e.cyl(.33,.4,.4,1914690,0,1.3,0,12)):(e.cyl(.3,.42,.42,15328474,0,1.6,0,12),e.add(new vi(.7,.55,.06),15328474,0,1.4,-.24),e.torus(.25,.05,1776411,0,1.78,0)),e.box(.16,.6,.16,s,-.4,.95,.12),e.box(.16,.6,.16,s,.4,.95,.12),t.add(e.mesh(Le.smooth)),t}function gy(){let n=new Ae,t=new xe,e=9,i=9;for(let d=0;d<i;d++){let f=d/(i-1),p=-e/2+f*e,x=1+1.5*Math.sin(Math.PI*Math.min(1,f*1.15)),m=1.4+(f>.85?(f-.85)*6:0)+(f<.1?(.1-f)*8:0);t.box(x*2,m,e/i+.05,d%2?Mi.wood:8806458,0,.1+m/2-.6,p)}t.box(2.6,.18,6.4,13081442,0,.62,.2),t.box(.3,.5,6.6,Mi.woodDark,1.45,.95,.2),t.box(.3,.5,6.6,Mi.woodDark,-1.45,.95,.2),t.box(2.2,1.1,1.6,Mi.woodDark,0,1.2,-3.1),t.box(2.6,.2,2,11569756,0,1.8,-3.1),t.box(2.2,.16,.16,Mi.flag,0,1.1,3.9),t.box(2.6,.16,.16,Mi.flag,0,.75,-4.1),t.cyl(.07,.07,3.6,Mi.woodDark,0,1.3,5.3,6),t.cyl(.16,.2,9,Mi.woodDark,0,5.1,.9,8),t.torus(.6,.06,Mi.rope,0,1.1,.9),t.box(.15,1.8,.9,Mi.woodDark,0,.2,-4.9),n.add(t.mesh(Le.flat));let s=new xr;s.moveTo(0,0),s.lineTo(7.2,.5),s.lineTo(1,6.8),s.closePath();let r=new Aa(s,1),a=new qt(r,new ze({color:Mi.sail,side:Re,roughness:.85}));a.rotation.y=-Math.PI/2,a.position.set(.05,2,-2.4),a.castShadow=!0;let o=new xe;o.box(.12,.12,9.5,Mi.woodDark,0,0,0);let l=o.mesh(Le.flat);l.position.set(0,5.4,.9),l.rotation.x=-.62;let c=new qt(new wi(5.6,.5),new ze({color:Mi.flag,side:Re}));c.rotation.y=-Math.PI/2,c.position.set(.08,3.1,.6),c.rotation.x=.04;let h=new Ae;h.add(a,l,c),n.add(h);let u=new qt(new wi(1.6,.6),new ze({color:Mi.flag,side:Re}));return u.geometry.translate(.8,0,0),u.position.set(0,9.4,.9),u.rotation.y=Math.PI/2,n.add(u),n.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),{group:n,sail:h,pennant:u}}function Qp(){let n=new Ae,t=new xe;t.cyl(.55,.55,.16,Mi.gold,0,0,0,20),t.torus(.55,.06,12092970,0,0,0,0,24,Math.PI*2,0,0),t.torus(.14,.04,12092970,0,.62,0,0,12),n.add(t.mesh(Le.gold,!1));let e=new xe;e.cyl(.48,.48,.03,16643811,0,.09,0,20),n.add(e.mesh(Le.smooth,!1));let i=new xe;i.add(new ki(.1,.4,4),15299419,0,.12,-.2,-Math.PI/2,0,0),i.add(new ki(.1,.4,4),748346,0,.12,.2,Math.PI/2,0,0);let s=i.mesh(Fc(1.4),!1);n.add(s),n.rotation.x=.9;let r=new fn(new ji({map:Ds(),color:16765818,transparent:!0,blending:yi,depthWrite:!1,fog:!1}));r.scale.setScalar(2.6);let a=new ws(16767392,0,18,1.6),o=new Ae;return o.add(n,r,a),o.userData={needle:s,halo:r,light:a,disc:n},o}var Yc=class{constructor(t,e="boy"){this.game=t,this.pos=new P,this.yaw=Math.PI,this.speed=0,this.turnRate=0,this.camYaw=0,this.camPitch=.32,this.camDist=26,this._distK=1,this.camTarget=new P,this.frozen=!1,this.speedMul=1,this.extraColliders=null,this.onGround=!0,this.flying=!1,this.anim=null,this.t=0,this.bump=0;let i=gy();this.model=i,this.group=i.group,t.scene.add(this.group),this.setKind(e)}get char(){return{scale:1}}setKind(t){this.captain&&this.group.remove(this.captain),this.kind=t,this.captain=my(t),this.captain.position.set(0,1.9,-3.1),this.group.add(this.captain)}setFlying(){}teleport(t,e,i){this.pos.set(t,0,e),this.speed=0,this.anim=null,i!==void 0&&(this.yaw=i,this.camYaw=i+Math.PI),this.updateCamera(0,this.game.camera,!0),this.syncVisual(0)}glideTo(t,e,i,s=.8){return new Promise(r=>{this.anim={x0:this.pos.x,z0:this.pos.z,y0:this.yaw,x:t,z:e,yaw:i??this.yaw,t:0,dur:s,res:r}})}shake(){this.bump=.5}blockedAt(t,e){return this.game.world.heightAt(t,e)>-1.3}update(t,e,i){if(this.t+=t,this.anim){let w=this.anim;w.t+=t;let R=he(w.t/w.dur,0,1),C=R*R*(3-2*R);this.pos.x=w.x0+(w.x-w.x0)*C,this.pos.z=w.z0+(w.z-w.z0)*C,this.yaw=ku(w.y0,w.yaw,Math.min(1,C*1.6)),this.speed=R<1?6:0,R>=1&&(this.anim=null,w.res()),i&&this.look(e,t),this.syncVisual(t);return}let s=0,r=0,a=!1;i&&!this.frozen&&(s=e.moveX,r=e.moveY,a=e.sprint,this.look(e,t));let o=-Math.sin(this.camYaw),l=-Math.cos(this.camYaw),c=Math.cos(this.camYaw),h=-Math.sin(this.camYaw),u=o*r+c*s,d=l*r+h*s,f=Math.min(1,Math.hypot(u,d)),p=this.yaw,x=0;if(f>.08){let w=Math.atan2(u,d),R=Ac(this.yaw,w),C=1.5+.6*(1-Math.min(1,Math.abs(this.speed)/16));this.yaw+=he(R,-C*t,C*t),x=f*Math.max(.15,Math.cos(R)*.5+.5)}let m=(a?22:15)*this.speedMul;this.speed=ss(this.speed,x*m,x>this.speed/m?1.4:1.1,t);let g=Ac(p,this.yaw);this.turnRate=ss(this.turnRate,t>0?g/t:0,5,t);let _=Math.sin(this.yaw),b=Math.cos(this.yaw),y=this.pos.x+_*this.speed*t,T=this.pos.z+b*this.speed*t,E=y+_*4.2,v=T+b*4.2;(this.blockedAt(E,v)||this.blockedAt(y,T))&&(Math.abs(this.speed)>4&&(this.game.audio.sfx.hit(),this.bump=.6),this.speed=-Math.sign(this.speed)*Math.min(2,Math.abs(this.speed)*.3),y=this.pos.x,T=this.pos.z),[y,T]=this.game.world.resolve(y,T,2.6,this.extraColliders),this.blockedAt(y,T)&&(y=this.pos.x,T=this.pos.z),this.pos.x=y,this.pos.z=T,this.syncVisual(t)}look(t,e){this.camYaw-=t.lookX,this.camPitch=he(this.camPitch+t.lookY,.05,1.3),this.camDist=he(this.camDist+t.zoom*2,12,60),t.time-t.lastLook>1.2&&Math.abs(this.speed)>1&&(this.camYaw=ku(this.camYaw,this.yaw+Math.PI,1-Math.exp(-1.2*e)))}syncVisual(t){let e=this.group,i=this.t;this.bump=Math.max(0,this.bump-t);let s=Math.sin(i*1.3)*.18+Math.sin(i*2.1+1)*.08;e.position.set(this.pos.x,s-.35,this.pos.z),e.rotation.set(Math.sin(i*1.1)*.03+Math.sin(this.bump*30)*this.bump*.06,this.yaw,-this.turnRate*.12+Math.sin(i*.9)*.04),this.model.sail.rotation.y=.55+he(-this.turnRate*.25,-.35,.35),this.model.pennant.rotation.y=Math.PI/2+Math.sin(i*5)*.25,this.pos.y=.6}updateCamera(t,e,i=!1){let s=this.game.world;yn.set(this.pos.x,3.2,this.pos.z),i?this.camTarget.copy(yn):this.camTarget.lerp(yn,1-Math.exp(-10*t));let r=Math.cos(this.camPitch);so.set(Math.sin(this.camYaw)*r,Math.sin(this.camPitch),Math.cos(this.camYaw)*r);let a=1;for(let l of[.3,.55,.8,1]){let c=this.camTarget.x+so.x*this.camDist*l,h=this.camTarget.z+so.z*this.camDist*l;if(this.camTarget.y+so.y*this.camDist*l<Math.max(s.groundAt(c,h),0)+1){a=Math.max(.3,l-.2);break}}this._distK=i?a:ss(this._distK,a,a<this._distK?12:3,t),yn.copy(this.camTarget).addScaledVector(so,this.camDist*this._distK);let o=Math.max(s.groundAt(yn.x,yn.z),0)+1.2;yn.y<o&&(yn.y=o),i?e.position.copy(yn):e.position.lerp(yn,1-Math.exp(-10*t)),e.lookAt(this.camTarget)}};var te=["wasat_compass","wasat_capital","wasat_najd","wasat_test"],ue={wasat_compass:{kind:"wasat",island:"sa",title:"البوصلة والاتجاهات",full:"البوصلة والاتجاهات",place:"البحر الأحمر شمال غرب جدة",icon:"🧭",thr:[1,4]},wasat_capital:{kind:"wasat",island:"sa",title:"الرياض العاصمة",full:"الرياض العاصمة: المعالم والمدن والمواطنة",place:"الخليج العربي قبالة الدمام",icon:"🏙️",thr:[1,4]},wasat_najd:{kind:"wasat",island:"sa",title:"نجد: التضاريس والمناخ والنخيل",full:"نجد: التضاريس والمناخ والنخيل",place:"البحر الأحمر قبالة ينبع والمدينة المنورة",icon:"🌴",thr:[1,4]},wasat_test:{kind:"wasat",island:"sa",title:"اختبار المملكة",full:"اختبار المملكة العربية السعودية",place:"منارة المملكة قرب ميناء جدة",icon:"📜",thr:[1,3],test:!0}},Zu={wasat_compass:["الاتجاهات الأصلية أربعة: الشمال والجنوب والشرق والغرب.","الاتجاهات الفرعية أربعة: الشمال الشرقي، والشمال الغربي، والجنوب الشرقي، والجنوب الغربي.","تشير إبرة البوصلة إلى الشمال، ومنه نعرف بقية الاتجاهات.","تشرق الشمس من الشرق وتغرب في الغرب."],wasat_capital:["الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها.","من معالم الرياض: قصر المصمك وبرج المملكة، ومن معالم الدرعية: حي الطريف.","من مدن منطقة الرياض: الخرج والدرعية والمجمعة، ومن مدن القصيم: بريدة وعنيزة والرس.","المواطن الصالح يحافظ على المرافق العامة ويحترم الأنظمة."],wasat_najd:["نجد هضبة واسعة في وسط المملكة.","من تضاريسها: جبال طويق، ووادي حنيفة، والكثبان الرملية.","مناخ نجد حار جاف صيفًا، بارد شتاءً، وأمطاره قليلة.","تشتهر القصيم بالنخيل والتمور، وتعتمد المزارع على المياه الجوفية."],wasat_test:["أتممتَ مهام المملكة: الاتجاهات، والرياض العاصمة، ونجد وتضاريسها ومناخها وزراعتها.","أضاءت منارة المملكة العربية السعودية!"]},Xe={welcome:{s:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك في الرحلة.","هذا ميناء جدة الإسلامي على البحر الأحمر. على الطاولة خريطة الدول.","كل جزيرة في البحر دولة بشكلها الحقيقي، وأكبرها المملكة العربية السعودية!","هيا {اركب|اركبي} السفينة {واتبع|واتبعي} السهم الذهبي!"],m:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك الناطقة في رحلتنا بين الدول.","نحن في ميناء جدة الإسلامي. على الطاولة خريطة كبيرة: كل جزيرة فيها دولة بشكلها الحقيقي وعاصمتها وناسها.","أكبرها المملكة العربية السعودية بمناطقها الإدارية الثلاث عشرة. ولكل دولة منارة تضيء حين {تُتمّ|تُتمّين} مهامها.","{أبحر|أبحري} قرب أي ساحل {واضغط|واضغطي} «زيارة» لترى مدنه وعاصمته.","{اتبع|اتبعي} السهم الذهبي، وهيا نُبحر!"],l:["أهلًا يا {name}! أنا «بوصلة»، رفيقتك الناطقة في رحلتنا بين الدول.","نحن في ميناء جدة الإسلامي على البحر الأحمر. على الطاولة خريطة الدول: المملكة العربية السعودية وجيرانها من الدول العربية.","كل جزيرة دولة بشكلها الحقيقي وعاصمتها وناسها، وفي المملكة مناطقها الإدارية الثلاث عشرة ومدنها الرئيسة: مكة المكرمة والمدينة المنورة والرياض وغيرها.","نبدأ بمهام المملكة: ثلاث مهام ثم اختبار عند منارتها. وفي أي وقت {اقترب|اقتربي} من ساحل دولة {واضغط|واضغطي} «زيارة» لتتعرف على مدنها.","{اتبع|اتبعي} السهم الذهبي، وهيا نُبحر!"]},controls:"أبحر بالأسهم أو WASD • Shift للإسراع • اسحب الفأرة لتدير الكاميرا • E لبدء المهمة أو زيارة المدينة",controlsTouch:"حرّك العصا يسار الشاشة لتوجيه السفينة • اسحب يمين الشاشة لتدير الكاميرا • زر ✋ لبدء المهمة أو زيارة المدينة",compass:{intro:{s:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","{وجّه|وجّهي} السفينة كما أقول لك. {اضغط|اضغطي} على الاتجاه الصحيح في الوردة!"],m:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال، فإذا عرفنا الشمال عرفنا بقية الاتجاهات.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","وبين كل اتجاهين أصليين اتجاه فرعي، مثل الشمال الشرقي بين الشمال والشرق.","{وجّه|وجّهي} السفينة كما أقول لك، {واضغط|واضغطي} على الاتجاه الصحيح في وردة البوصلة."],l:["هذه بوصلتي! إبرتها تشير دائمًا إلى الشمال، فإذا عرفنا الشمال عرفنا بقية الاتجاهات.","الاتجاهات الأصلية أربعة: الشمال، والجنوب، والشرق، والغرب.","والاتجاهات الفرعية أربعة: الشمال الشرقي، والشمال الغربي، والجنوب الشرقي، والجنوب الغربي.","وتذكّر{|ي}: تشرق الشمس من الشرق وتغرب في الغرب.","في هذا المستوى لا تُكتب الاتجاهات على الوردة إلا الشمال، {فاعرف|فاعرفي} بقيتها بنفسك!"]},nav:{s:["أحسنت{|ِ}! الآن {أوصل|أوصلي} السفينة إلى الراية الذهبية.","{احذر|احذري} الصخور في الطريق!"],m:["أحسنت{|ِ}! الآن {أوصل|أوصلي} السفينة إلى الرايات الذهبية واحدة بعد الأخرى.","قبل الإبحار {أخبرني|أخبريني}: في أي اتجاه تقع الراية من سفينتك؟ ثم {تجنّب|تجنّبي} الصخور."],l:["ممتاز! الآن {أوصل|أوصلي} السفينة إلى الرايات الذهبية واحدة بعد الأخرى.","قبل كل إبحار {حدّد|حدّدي} الاتجاه الذي تقع فيه الراية من سفينتك، ثم {خطّط|خطّطي} طريقًا قصيرًا يتجنّب الصخور."]},after:["ما شاء الله! {أصبحت|أصبحتِ} {ربّانًا ماهرًا|ربّانةً ماهرة} في الاتجاهات.","والآن اختبار قصير قبل أن نُكمل الرحلة."]},capital:{intro:{s:["هذه المملكة العربية السعودية! وفي وسطها مدينة الرياض.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها.","{أبحر|أبحري} في الخليج العربي {واجمع|واجمعي} بطاقات المعالم الذهبية فوق الماء!"],m:["في وسط المملكة منطقتا الرياض والقصيم.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها، وفيها مقر الحكومة والوزارات ومجلس الشورى.","{أبحر|أبحري} قرب الساحل {واجمع|واجمعي} بطاقات المعالم الذهبية العائمة."],l:["في وسط المملكة منطقتان إداريتان: منطقة الرياض ومنطقة القصيم، وترى حدودهما على الخريطة.","الرياض عاصمة المملكة العربية السعودية، وتقع في وسطها، وفيها مقر الحكومة والوزارات ومجلس الشورى.","لكل منطقة مدن ومعالم. {أبحر|أبحري} قرب الساحل {واجمع|واجمعي} بطاقات المعالم، {واقرأ|واقرئي} ما فيها جيدًا."]},sort:{s:["جمعت{|ِ} البطاقات! الآن {ضع|ضعي} كل مدينة في منطقتها."],m:["أحسنت{|ِ}! الآن {ضع|ضعي} كل مدينة في منطقتها الإدارية: الرياض أو القصيم."],l:["أحسنت{|ِ}! لكل منطقة إدارية مدن تتبعها. {ضع|ضعي} كل مدينة في منطقتها: الرياض أو القصيم."]},citizen:{s:["المواطن الصالح يحافظ على وطنه.","{اختر|اختاري} التصرف الصحيح في كل موقف."],m:["في العاصمة والمدن مرافق عامة يستفيد منها الجميع: حدائق، وطرق، ومكتبات.","المواطن الصالح يحافظ عليها ويحترم الأنظمة. {اختر|اختاري} التصرف الصحيح."],l:["المرافق العامة كالحدائق والطرق والمكتبات ملك للجميع، والمحافظة عليها من حب الوطن.","واحترام الأنظمة يحفظ سلامة الناس. {اختر|اختاري} التصرف الصحيح في كل موقف."]},after:["رائع! {عرفت|عرفتِ} العاصمة ومعالمها ومدنها، وكيف يكون المواطن الصالح.","والآن اختبار قصير."]},najd:{intro:{s:["وسط المملكة اسمه نجد، وهو أرض مرتفعة.","فيها جبال وأودية ورمال. هيا نتعرف عليها!"],m:["نجد هضبة واسعة في وسط المملكة، فيها الرياض والقصيم.","من تضاريسها: جبال طويق في الغرب، ووادي حنيفة، والكثبان الرملية في الشرق.","{انظر|انظري} إليها من السماء، ثم {طابق|طابقي} كل صورة باسمها."],l:["نجد هضبة واسعة في وسط المملكة، فيها الرياض والقصيم.","من تضاريسها: جبال طويق الممتدة في وسط المملكة، ووادي حنيفة الذي يمر بالدرعية والرياض، والكثبان الرملية.","{انظر|انظري} إليها من السماء، ثم {طابق|طابقي} كل نوع من التضاريس بوصفه."]},climate:{s:["الجو في نجد حار في الصيف، وبارد في الشتاء، والمطر قليل.","{جهّز|جهّزي} حقيبة الرحلة بما يناسب الجو!"],m:["مناخ نجد حار جاف صيفًا، بارد شتاءً، وأمطاره قليلة.","{جهّز|جهّزي} حقيبة الرحلة بما يناسب مناخ المنطقة."],l:["مناخ نجد حار جاف صيفًا، بارد شتاءً خاصة في الليل، وأمطاره قليلة.","سنجهّز حقيبتين: واحدة لرحلة صيفية، وأخرى لرحلة شتوية."]},farm:{s:["في القصيم مزارع نخيل كثيرة!","{أبحر|أبحري} {واجمع|واجمعي} ما تنتجه المزارع، {واترك|واتركي} ما ليس منها."],m:["تشتهر القصيم بالنخيل والتمور، وتعتمد مزارعها على المياه الجوفية لقلة الأمطار.","{اجمع|اجمعي} بالسفينة ما تنتجه مزارع القصيم، {وتجنّب|وتجنّبي} ما ليس من إنتاجها."],l:["تشتهر القصيم بالنخيل والتمور، ويقام في بريدة مهرجان سنوي للتمور، وتعتمد المزارع على المياه الجوفية لقلة الأمطار.","{اجمع|اجمعي} بالسفينة ما تنتجه مزارع القصيم، {وتجنّب|وتجنّبي} ما يأتي من بيئات أخرى."]},after:["أحسنت{|ِ}! {عرفت|عرفتِ} تضاريس نجد ومناخها وزراعتها.","والآن اختبار قصير."]},test:{intro:{s:["هذه منارة المملكة!","{أجب|أجيبي} عن الأسئلة لتضيء المنارة."],m:["وصلنا إلى منارة المملكة قرب جدة!","هذا اختبار المملكة. {أجب|أجيبي} عن الأسئلة، وتُحفظ لك أفضل محاولة."],l:["وصلنا إلى منارة المملكة قرب جدة!","هذا الاختبار الشامل: الاتجاهات، والعاصمة، ونجد. {أجب|أجيبي} بتمعّن، وتُحفظ لك أفضل محاولة."]}},finale:["ما شاء الله! أضاءت منارة المملكة العربية السعودية!","مهام الدول الأخرى تُفتح قريبًا بإذن الله.","حتى ذلك الحين: {أبحر|أبحري} بين الدول {وزر|وزوري} عواصمها، {واجمع|واجمعي} رسائل الزجاجات العائمة، {وأعد|وأعيدي} المهام لتجمع{|ي} كل النجوم."]},qe={n:{name:"الشمال",short:"ش",dx:0,dz:-1,main:!0},s:{name:"الجنوب",short:"ج",dx:0,dz:1,main:!0},e:{name:"الشرق",short:"شر",dx:1,dz:0,main:!0},w:{name:"الغرب",short:"غ",dx:-1,dz:0,main:!0},ne:{name:"الشمال الشرقي",short:"ش.شر",dx:1,dz:-1},nw:{name:"الشمال الغربي",short:"ش.غ",dx:-1,dz:-1},se:{name:"الجنوب الشرقي",short:"ج.شر",dx:1,dz:1},sw:{name:"الجنوب الغربي",short:"ج.غ",dx:-1,dz:1}},Nr={commands:[["n","e","s","w"],["n","ne","e","se","s","sw"],["ne","w","se","n","sw","e","nw","s"]],clues:{e:"جهة شروق الشمس",w:"جهة غروب الشمس"},targets:[1,2,3],rocks:[3,5,7]},em=[{t:"قصر المصمك",f:"حصن تاريخي من الطين في الرياض، ارتبط باسترداد الملك عبدالعزيز للرياض."},{t:"برج المملكة",f:"من أشهر الأبراج الحديثة في مدينة الرياض."},{t:"حي الطريف بالدرعية",f:"كان مقر حكم الدولة السعودية الأولى، وهو مسجل في قائمة التراث العالمي."},{t:"وادي حنيفة",f:"وادٍ يمر بالدرعية ومدينة الرياض."},{t:"جبال طويق",f:"سلسلة جبلية طويلة تمتد في وسط المملكة."},{t:"نخيل القصيم",f:"تشتهر منطقة القصيم بزراعة النخيل وإنتاج التمور."}],im=[4,5,6],Zc={bins:["منطقة الرياض","منطقة القصيم"],items:[["الرياض",0],["بريدة",1],["الخرج",0],["عنيزة",1],["الدرعية",0],["الرس",1],["المجمعة",0],["البكيرية",1],["الزلفي",0],["المذنب",1]],count:[4,6,8]},nm=[{l:0,q:"انتهيت{|ِ} من الطعام في الحديقة العامة. ماذا {تفعل|تفعلين}؟",a:["أضع النفايات في الحاوية المخصصة لها","أتركها على العشب","أرميها في الشارع"],e:"نظافة المرافق العامة مسؤولية الجميع."},{l:0,q:"إشارة المشاة حمراء والشارع خالٍ. ماذا {تفعل|تفعلين}؟",a:["أنتظر حتى تصبح الإشارة خضراء","أعبر مسرعًا","أعبر لأنه لا توجد سيارات"],e:"احترام أنظمة المرور يحفظ سلامتنا."},{l:0,q:"{رأيت صديقك|رأيتِ صديقتك} {يكتب|تكتب} على جدار الحديقة العامة. ماذا {تفعل|تفعلين}؟",a:["{أنصحه|أنصحها} بلطف أن الحديقة ملك للجميع","أكتب معه{|ا} على الجدار","أضحك وأمشي"],e:"المرافق العامة ملك للجميع، والنصيحة باللطف."},{l:1,q:"رأيت{|ِ} صنبور ماء يتسرب في مرفق عام. ماذا {تفعل|تفعلين}؟",a:["أغلقه أو أبلغ المسؤول عنه","أتركه مفتوحًا","أبتعد ولا أهتم"],e:"المحافظة على الماء وعلى المرافق من المواطنة."},{l:1,q:"كيف {تتصرف|تتصرفين} في المكتبة العامة؟",a:["أتحدث بهدوء وأحافظ على الكتب","أرفع صوتي وألعب","أكتب على صفحات الكتب"],e:"احترام المكان يساعد الجميع على الاستفادة منه."},{l:2,q:"رُفع العلم وعُزف النشيد الوطني في طابور المدرسة. ماذا {تفعل|تفعلين}؟",a:["أقف باحترام","أكمل حديثي مع زملائي","أجلس على الأرض"],e:"احترام العلم والنشيد الوطني من حب الوطن."}],sm=[3,4,5],ro=n=>`<svg viewBox="0 0 120 70" class="terrsvg" aria-hidden="true"><rect width="120" height="70" rx="8" fill="#cfe6ee"/>${n}</svg>`,rm=[{name:"جبل",def:"مرتفع عالٍ من الأرض له قمة",svg:ro('<path d="M0 70 L48 14 L62 30 L74 20 L120 70Z" fill="#9a7a5c"/><path d="M48 14 L56 24 L44 26Z" fill="#fdf6e3"/>')},{name:"هضبة",def:"أرض مرتفعة سطحها مستوٍ تقريبًا",svg:ro('<path d="M0 70 L22 30 L98 30 L120 70Z" fill="#c89c68"/><path d="M22 30 L98 30 L94 36 L26 36Z" fill="#b5895a"/>')},{name:"سهل",def:"أرض منبسطة منخفضة",svg:ro('<path d="M0 50 Q60 44 120 50 L120 70 L0 70Z" fill="#8fb35a"/><path d="M0 58 Q60 54 120 58" stroke="#6f9a46" stroke-width="2" fill="none"/>')},{name:"وادٍ",def:"مجرى منخفض بين المرتفعات تجري فيه السيول",svg:ro('<path d="M0 22 L44 60 L76 60 L120 22 L120 70 L0 70Z" fill="#b5895a"/><path d="M44 60 L76 60 L70 66 L50 66Z" fill="#3f7fa8"/>')},{name:"كثبان رملية",def:"تلال من الرمال تكوّنها الرياح",svg:ro('<path d="M0 70 Q20 36 40 56 Q60 30 82 54 Q100 38 120 52 L120 70Z" fill="#e2bf7c"/>')}],am=[3,4,5],ju=[{title:"حقيبة رحلة صيفية إلى نجد",hint:"الصيف في نجد حار جاف",good:["قبعة تحمي من الشمس","ماء كافٍ للشرب","ملابس قطنية خفيفة","نظارة شمسية"],bad:["زلاجات للثلج","معطف صوفي ثقيل","عوامة سباحة","مظلة لمطر كل يوم"]},{title:"حقيبة رحلة شتوية إلى نجد",hint:"الشتاء في نجد بارد خاصة في الليل",good:["معطف دافئ","غطاء للرأس من البرد","ماء للشرب"],bad:["ملابس صيفية خفيفة فقط","مروحة يدوية","عوامة سباحة"]}],jc={good:["تمور","قمح","خضروات"],bad:["نفط","لؤلؤ","أسماك البحر"],counts:[[2,1],[3,2],[3,3]]},tm={wasat_compass:[{l:0,q:"كم عدد الاتجاهات الأصلية؟",a:["أربعة","اثنان","ثمانية"],e:"الشمال والجنوب والشرق والغرب."},{l:0,q:"من أي جهة تشرق الشمس؟",a:["الشرق","الغرب","الشمال"],e:"تشرق الشمس من الشرق."},{l:0,q:"إلى أي اتجاه تشير إبرة البوصلة؟",a:["الشمال","الجنوب","الغرب"],e:"إبرة البوصلة تشير إلى الشمال."},{l:1,q:"ما الاتجاه الذي يقع بين الشمال والشرق؟",a:["الشمال الشرقي","الجنوب الغربي","الشمال الغربي"],e:"الشمال الشرقي اتجاه فرعي بين الشمال والشرق."},{l:1,q:"إذا {وقفت|وقفتِ} ووجهك نحو الشمال، فإن الجنوب يكون:",a:["خلفك","أمامك","عن يمينك"],e:"الجنوب عكس الشمال."},{l:1,q:"كم عدد الاتجاهات الفرعية؟",a:["أربعة","اثنان","ستة"],e:"الشمال الشرقي والشمال الغربي والجنوب الشرقي والجنوب الغربي."},{l:2,q:"إذا {اتجهت|اتجهتِ} نحو الشمال، فإن الشرق يكون:",a:["عن يمينك","عن يسارك","خلفك"],e:"عند مواجهة الشمال يكون الشرق يمينًا والغرب يسارًا."},{l:2,q:"ما عكس اتجاه الشمال الغربي؟",a:["الجنوب الشرقي","الجنوب الغربي","الشمال الشرقي"],e:"العكس يقابله تمامًا في الوردة."},{l:2,q:"تقع المنطقة الشرقية من منطقة الرياض في جهة:",a:["الشرق","الغرب","الجنوب"],e:"المنطقة الشرقية شرق الرياض، وتطل على الخليج العربي."}],wasat_capital:[{l:0,q:"ما عاصمة المملكة العربية السعودية؟",a:["الرياض","بريدة","الخرج"],e:"الرياض عاصمة المملكة."},{l:0,q:"تقع مدينة الرياض في ... المملكة.",a:["وسط","شمال","غرب"],e:"الرياض في وسط المملكة."},{l:0,q:"أين نضع النفايات في الحديقة العامة؟",a:["في الحاوية المخصصة لها","على العشب","في الشارع"],e:"نحافظ على نظافة المرافق العامة."},{l:1,q:"أي هذه المدن من مدن منطقة القصيم؟",a:["بريدة","الخرج","الدرعية"],e:"بريدة من مدن القصيم."},{l:1,q:"قصر المصمك معلم تاريخي يقع في مدينة:",a:["الرياض","عنيزة","الرس"],e:"قصر المصمك في الرياض."},{l:1,q:"ماذا {تفعل|تفعلين} عندما تكون إشارة المشاة حمراء؟",a:["أنتظر حتى تصبح خضراء","أعبر مسرعًا","أعبر إذا لم أرَ سيارات"],e:"احترام الأنظمة يحفظ السلامة."},{l:2,q:"كان حي الطريف في الدرعية مقرًّا لحكم:",a:["الدولة السعودية الأولى","الدولة السعودية الثالثة","إمارة القصيم"],e:"حي الطريف مقر حكم الدولة السعودية الأولى."},{l:2,q:"لماذا نحافظ على المرافق العامة؟",a:["لأنها ملك للجميع ويستفيد منها كل الناس","لأنها ملك لشخص واحد","لا داعي للمحافظة عليها"],e:"المرافق العامة ملك للجميع."},{l:2,q:"في مدينة الرياض مقر:",a:["الحكومة والوزارات ومجلس الشورى","ميناء على البحر الأحمر","حقول النفط في الخليج العربي"],e:"الرياض عاصمة الدولة ومقر الحكومة."}],wasat_najd:[{l:0,q:"بماذا تشتهر منطقة القصيم؟",a:["النخيل والتمور","صيد اللؤلؤ","الثلوج"],e:"القصيم مشهورة بالتمور."},{l:0,q:"الجبل هو:",a:["مرتفع عالٍ من الأرض له قمة","أرض منبسطة منخفضة","مجرى تجري فيه السيول"],e:"للجبل قمة عالية."},{l:0,q:"ماذا {تحمل|تحملين} في رحلة صيفية إلى نجد؟",a:["قبعة وماء","زلاجات الثلج","عوامة سباحة"],e:"الصيف في نجد حار."},{l:1,q:"مناخ نجد في الصيف:",a:["حار جاف","بارد ممطر","ماطر طوال العام"],e:"نجد حارة جافة صيفًا."},{l:1,q:"الهضبة أرض:",a:["مرتفعة سطحها مستوٍ تقريبًا","منخفضة بجوار البحر","تجري فيها الأنهار دائمًا"],e:"نجد مثال على الهضبة."},{l:1,q:"ما اسم الوادي الذي يمر بالرياض والدرعية؟",a:["وادي حنيفة","وادي الدواسر","وادي فاطمة"],e:"وادي حنيفة يمر بالدرعية والرياض."},{l:2,q:"جبال طويق سلسلة جبلية تمتد في:",a:["وسط المملكة","ساحل البحر الأحمر","شمال الخليج العربي"],e:"تمتد جبال طويق في وسط المملكة."},{l:2,q:"كيف تتكوّن الكثبان الرملية؟",a:["تجمع الرياح الرمال على شكل تلال","تبنيها الأمطار","من ذوبان الثلوج"],e:"الرياح تكوّن الكثبان."},{l:2,q:"لماذا تعتمد مزارع نجد على المياه الجوفية؟",a:["لأن الأمطار فيها قليلة","لأن البحر قريب منها","لأن الثلوج تغطيها"],e:"قلة الأمطار تجعل المياه الجوفية مصدرًا مهمًا."}],wasat_test:[{l:0,q:"ما المنطقتان الإداريتان في وسط المملكة؟",a:["الرياض والقصيم","مكة المكرمة والمدينة المنورة","تبوك وحائل"],e:"منطقتا الرياض والقصيم في وسط المملكة (نجد)."},{l:0,q:"تقع الرياض من جدة في جهة:",a:["الشرق","الغرب","الجنوب"],e:"جدة على البحر الأحمر في الغرب، والرياض في وسط المملكة شرقها."},{l:1,q:"أي هذه المدن من مدن منطقة الرياض؟",a:["الخرج","بريدة","عنيزة"],e:"الخرج من مدن منطقة الرياض."},{l:1,q:"المحافظة على نظافة الحي والمدرسة من صفات:",a:["المواطن الصالح","الشخص المهمل","الزائر فقط"],e:"المواطن الصالح يحافظ على وطنه."},{l:2,q:"مناخ نجد في الشتاء:",a:["بارد خاصة في الليل","حار جدًا","ثلجي طوال الشتاء"],e:"الشتاء في نجد بارد."},{l:2,q:"ما الاتجاه الذي يقع بين الجنوب والغرب؟",a:["الجنوب الغربي","الشمال الشرقي","الجنوب الشرقي"],e:"الجنوب الغربي اتجاه فرعي."}]};function om(n,t){if(ue[n].test){let a=Object.values(tm).flat(),o=[8,10,12][t],l=h=>Ce(a.filter(u=>u.l===h)),c=t===0?[...l(0),...l(1)]:t===1?[...l(1),...l(0),...l(2)]:[...l(2),...l(1),...l(0)];return Ce(c.slice(0,o))}let e=tm[n],i=[3,4,5][t],s=a=>Ce(e.filter(o=>o.l===a)),r=t===0?[...s(0),...s(1)]:t===1?[...s(1),...s(0),...s(2)]:[...s(2),...s(1),...s(0)];return Ce(r.slice(0,i))}var lm={"مكة المكرمة":"أطهر بقاع الأرض، فيها المسجد الحرام والكعبة المشرفة قبلة المسلمين، ويقصدها الحجاج والمعتمرون من كل مكان.","المدينة المنورة":"مدينة رسول الله ﷺ، هاجر إليها، وفيها المسجد النبوي الشريف.",الرياض:"عاصمة المملكة العربية السعودية، في وسطها بمنطقة نجد، ومن معالمها قصر المصمك وبرج المملكة والدرعية.",جدة:"عروس البحر الأحمر وبوابة الحرمين الشريفين، فيها ميناء جدة الإسلامي ونافورة الملك فهد وجدة التاريخية.",الدمام:"حاضرة المنطقة الشرقية على ساحل الخليج العربي، وقريب منها كثير من حقول النفط.",الطائف:"مدينة جبلية في منطقة مكة المكرمة، معتدلة الجو صيفًا، ومشهورة بالورد.",تبوك:"حاضرة منطقة تبوك في شمال غرب المملكة، ومشهورة بمزارعها.",أبها:"حاضرة منطقة عسير في جبال السروات، معتدلة الجو كثيرة الخضرة.",حائل:"حاضرة منطقة حائل في شمال المملكة، قريبة من جبلي أجا وسلمى.",بريدة:"حاضرة منطقة القصيم، مشهورة بالنخيل والتمور ومهرجانها السنوي.",جازان:"حاضرة منطقة جازان على ساحل البحر الأحمر في جنوب المملكة، ومشهورة بالزراعة.",نجران:"حاضرة منطقة نجران في جنوب المملكة، ومشهورة بالنخيل والمباني الطينية.",الباحة:"حاضرة منطقة الباحة في جبال السروات، كثيرة الغابات والمزارع.",سكاكا:"حاضرة منطقة الجوف في شمال المملكة، مشهورة بالزيتون والنخيل.",عرعر:"حاضرة منطقة الحدود الشمالية في أقصى شمال المملكة.",الأحساء:"في المنطقة الشرقية، من أكبر واحات النخيل في العالم.",ينبع:"مدينة وميناء على البحر الأحمر، فيها مصانع كثيرة.",العُلا:"في منطقة المدينة المنورة، فيها آثار الحِجر ومناظر صخرية عجيبة.",الجبيل:"مدينة صناعية كبيرة على ساحل الخليج العربي.",القاهرة:"عاصمة جمهورية مصر العربية، يجري فيها نهر النيل، وبقربها أهرامات الجيزة.",القدس:"عاصمة فلسطين، فيها المسجد الأقصى أولى القبلتين وثالث المساجد التي تُشد إليها الرحال.",عمّان:"عاصمة المملكة الأردنية الهاشمية، ومن معالمها جبل القلعة.",دمشق:"عاصمة الجمهورية العربية السورية، من أقدم المدن في العالم، وفيها الجامع الأموي.",بيروت:"عاصمة لبنان على ساحل البحر الأبيض المتوسط، ولبنان مشهور بشجر الأرز.",بغداد:"عاصمة جمهورية العراق، يجري فيها نهر دجلة، والعراق أرض الرافدين: دجلة والفرات.","مدينة الكويت":"عاصمة دولة الكويت على الخليج العربي، ومن معالمها أبراج الكويت.",المنامة:"عاصمة مملكة البحرين، والبحرين جزر في الخليج العربي يربطها بالمملكة جسر الملك فهد.",الدوحة:"عاصمة دولة قطر على ساحل الخليج العربي.",أبوظبي:"عاصمة دولة الإمارات العربية المتحدة، ومن معالمها جامع الشيخ زايد.",مسقط:"عاصمة سلطنة عُمان، تطل على بحر عُمان، وتحيط بها الجبال والقلاع.",صنعاء:"عاصمة الجمهورية اليمنية، مدينة جبلية مشهورة ببيوتها البرجية القديمة."},bn=["اليوم الوطني للمملكة العربية السعودية في ٢٣ سبتمبر من كل عام.","لون علم المملكة العربية السعودية أخضر.","تتكون المملكة العربية السعودية من ثلاث عشرة منطقة إدارية.","يطل غرب المملكة على البحر الأحمر، وشرقها على الخليج العربي.","الرياض أكبر مدن المملكة من حيث عدد السكان.","العملة الوطنية للمملكة هي الريال السعودي.","الربع الخالي في جنوب شرق المملكة من أكبر الصحاري الرملية في العالم.","تمتد جبال السروات في غرب المملكة وجنوبها.","يقام في بريدة مهرجان سنوي للتمور.","البوصلة أداة تساعد البحّارة على معرفة الاتجاهات.","أُعلن توحيد المملكة باسم المملكة العربية السعودية عام ١٣٥١هـ على يد الملك عبدالعزيز.","المحافظة على المرافق العامة واجب على كل مواطن.","جيران المملكة: الأردن والعراق والكويت شمالًا، وقطر والإمارات وعُمان شرقًا، واليمن جنوبًا، والبحرين جزر في الخليج العربي.","القدس عاصمة فلسطين، وفيها المسجد الأقصى.","يجري نهر النيل في مصر، ونهرا دجلة والفرات في العراق."];function hs(n,t){let e=t==="girl";return String(n).replace(/\{([^{}|]*)\|([^{}]*)\}/g,(i,s,r)=>e?r:s)}function ao(n,t){return n&&!Array.isArray(n)&&typeof n=="object"&&("s"in n||"m"in n||"l"in n)?n[["s","m","l"][t]]||n.m||n.s:n}var oo={curriculum:"الدراسات الاجتماعية والمواطنة",grade:"",school:"",principal:"",teacher:"",teacherTitle:"الأستاذ",studentKind:"boy"},rn=(n,t=80)=>String(n??"").trim().slice(0,t);function Ri(n={}){let t={...oo,...n||{}};return{curriculum:rn(t.curriculum)||oo.curriculum,grade:rn(t.grade),school:rn(t.school),principal:rn(t.principal,60),teacher:rn(t.teacher,60),teacherTitle:t.teacherTitle==="الأستاذة"?"الأستاذة":"الأستاذ",studentKind:t.studentKind==="girl"?"girl":"boy"}}function Jc(n){let t=Ri(n);return t.principal?`مدير المدرسة: ${t.principal}`:"مدير المدرسة"}function cm(n){return String(n??"").trim()==="1122"}function co(n){let t=Ri(n);return t.teacher?`${t.teacherTitle} ${t.teacher}`:t.teacherTitle}function Ur(n){return n==="girl"?"ربّانة الدول":"ربّان الدول"}function hm(n){return n==="girl"?"أحسنتِ":"أحسنتَ"}function um(n){let t=new URLSearchParams(String(n||"").replace(/^\?/,""));return[...t.keys()].some(e=>["curriculum","grade","school","principal","teacher","tt","kind"].includes(e))?Ri({curriculum:t.get("curriculum")||oo.curriculum,grade:t.get("grade")||"",school:t.get("school")||"",principal:t.get("principal")||"",teacher:t.get("teacher")||"",teacherTitle:t.get("tt")==="f"?"الأستاذة":"الأستاذ",studentKind:t.get("kind")==="girl"?"girl":"boy"}):null}function Ju(n,t){let e=Ri(t),i=new URL(n);i.search="",i.hash="";let s=new URLSearchParams({curriculum:e.curriculum,grade:e.grade,school:e.school,principal:e.principal,teacher:e.teacher,tt:e.teacherTitle==="الأستاذة"?"f":"m",kind:e.studentKind});for(let[r,a]of[...s.entries()])a||s.delete(r);return i.search=s.toString(),i.toString()}function Fs(){return{attempts:0,completions:0,stars:0,mistakes:0,bestMistakes:null,quizCorrect:0,quizTotal:0,bestQuizCorrect:0,bestQuizTotal:0,seconds:0,startedAt:null,completedAt:null,lastPlayedAt:null}}function xy(n){return!n||!n.attempts?"not-started":n.completions>0?"completed":"in-progress"}var Ku={"not-started":"لم تبدأ","in-progress":"قيد التنفيذ",completed:"مكتملة"};function dm(n){if(!n||!n.completions)return 0;let t=n.bestQuizTotal?n.bestQuizCorrect/n.bestQuizTotal:0;return Math.round(t*60+Math.min(3,n.stars||0)/3*40)}function _y(n){if(!n||!n.completions)return"—";let t=dm(n);return t>=85?"متقن":t>=60?"جيد":"يحتاج إلى دعم"}function vy(n){return n>=90?"ممتاز":n>=80?"جيد جدًا":n>=65?"جيد":n>=50?"مقبول":"يحتاج إلى دعم"}function Kc(n,t={}){let e=n.map(s=>{let r={...Fs(),...t[s]||{}};return{id:s,rec:r,status:xy(r),score:dm(r),level:_y(r)}}),i=e.length?Math.round(e.reduce((s,r)=>s+r.score,0)/e.length):0;return{rows:e,pct:i,grade:vy(i),completed:e.filter(s=>s.status==="completed").length,strengths:e.filter(s=>s.level==="متقن"||s.level==="جيد"),support:e.filter(s=>s.status!=="completed"||s.level==="يحتاج إلى دعم"),seconds:e.reduce((s,r)=>s+(r.rec.seconds||0),0),attempts:e.reduce((s,r)=>s+(r.rec.attempts||0),0),mistakes:e.reduce((s,r)=>s+(r.rec.mistakes||0),0)}}function Qc(n){let t=Math.max(0,Math.round(n||0));if(t<60)return`${t} ث`;let e=Math.floor(t/60),i=t%60;return e<60?i?`${e} د ${i} ث`:`${e} د`:`${Math.floor(e/60)} س ${e%60} د`}function Fr(n){if(!n)return"—";try{return new Date(n).toLocaleDateString("ar-SA-u-ca-gregory",{year:"numeric",month:"long",day:"numeric"})}catch{return new Date(n).toISOString().slice(0,10)}}var yy=n=>{let t=new TextEncoder().encode(n),e="";return t.forEach(i=>e+=String.fromCharCode(i)),btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},by=n=>{let t=atob(String(n).trim().replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))};function th(n){let t={v:1,app:Qt.appId,name:n.name||"",kind:n.kind||"boy",diff:n.diff??0,setup:Ri(n.setup),stars:n.stars||{},pearls:n.pearls||[],missions:n.missions||{},seenIntro:!!n.seenIntro,finale:!!n.finale,students:(n.students||[]).map(eh).filter(Boolean),activeStudentId:n.activeStudentId||null};return Qt.exportPrefix+yy(JSON.stringify(t))}function fm(n){let t=String(n||"").trim();if(!t.startsWith(Qt.exportPrefix))throw new Error("رمز غير صالح");let e=JSON.parse(by(t.slice(Qt.exportPrefix.length)));if(!e||e.app!==Qt.appId||e.v!==1)throw new Error("رمز غير صالح");let i={};for(let[s,r]of Object.entries(e.missions||{}))/^[a-z0-9_-]+$/i.test(s)&&(i[s]={...Fs(),...r});return{name:rn(e.name,60),kind:e.kind==="girl"?"girl":"boy",diff:[0,1,2].includes(e.diff)?e.diff:0,setup:Ri(e.setup),stars:e.stars&&typeof e.stars=="object"?e.stars:{},pearls:Array.isArray(e.pearls)?e.pearls.filter(s=>Number.isInteger(s)):[],missions:i,seenIntro:!!e.seenIntro,finale:!!e.finale,students:(Array.isArray(e.students)?e.students:[]).map(eh).filter(Boolean),activeStudentId:e.activeStudentId||null}}function pm(n="",t="boy",e="",i=!0){return{id:"s"+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4),name:rn(n,60),kind:t==="girl"?"girl":"boy",grade:rn(e,40),registered:i!==!1,diff:0,stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}}function eh(n){if(!n||typeof n!="object"||!rn(n.name,60))return null;let t={};for(let[e,i]of Object.entries(n.missions||{}))/^[a-z0-9_-]+$/i.test(e)&&(t[e]={...Fs(),...i});return{id:/^[a-z0-9_-]+$/i.test(n.id||"")?n.id:pm().id,name:rn(n.name,60),kind:n.kind==="girl"?"girl":"boy",grade:rn(n.grade,40),registered:n.registered!==!1,diff:[0,1,2].includes(n.diff)?n.diff:0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},pearls:Array.isArray(n.pearls)?n.pearls.filter(e=>Number.isInteger(e)):[],missions:t,seenIntro:!!n.seenIntro,finale:!!n.finale,pos:n.pos&&Number.isFinite(n.pos.x)&&Number.isFinite(n.pos.z)?n.pos:null}}function lo(n){return String(n??"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim().toLowerCase()}function Qu(n){return String(n??"").replace(/\s+/g," ").trim().slice(0,60)}function mm(n){let t=lo(n).split(" ").filter(Boolean);return t.length>=3&&t.every(e=>e.length>=2)}function gm(n,t){let e=lo(t);if(!e)return null;let i=(n||[]).filter(s=>lo(s.name)===e);return i.find(s=>s.registered!==!1)||i[0]||null}function My(n,t){n.stars={...t.stars||{},...n.stars||{}};for(let[e,i]of Object.entries(t.stars||{}))n.stars[e]=Math.max(n.stars[e]||0,i||0);n.pearls=[...new Set([...n.pearls||[],...t.pearls||[]])],n.missions=n.missions||{};for(let[e,i]of Object.entries(t.missions||{})){let s={...Fs(),...n.missions[e]||{}},r={...Fs(),...i};n.missions[e]={attempts:s.attempts+r.attempts,completions:s.completions+r.completions,stars:Math.max(s.stars,r.stars),mistakes:s.mistakes+r.mistakes,bestMistakes:[s.bestMistakes,r.bestMistakes].filter(a=>a!=null).sort((a,o)=>a-o)[0]??null,quizCorrect:s.quizCorrect+r.quizCorrect,quizTotal:s.quizTotal+r.quizTotal,bestQuizCorrect:Math.max(s.bestQuizCorrect,r.bestQuizCorrect),bestQuizTotal:Math.max(s.bestQuizTotal,r.bestQuizTotal),seconds:s.seconds+r.seconds,startedAt:[s.startedAt,r.startedAt].filter(Boolean).sort((a,o)=>a-o)[0]??null,completedAt:Math.max(s.completedAt||0,r.completedAt||0)||null,lastPlayedAt:Math.max(s.lastPlayedAt||0,r.lastPlayedAt||0)||null}}n.seenIntro=!!(n.seenIntro||t.seenIntro),n.finale=!!(n.finale||t.finale),!n.pos&&t.pos&&(n.pos=t.pos)}function xm(n,t,{kind:e="boy",grade:i=""}={}){let s=Qu(t),r=lo(s),a=(n||[]).filter(c=>lo(c.name)===r),o=a.find(c=>c.registered!==!1);if(o){for(let c of a.filter(h=>h!==o))My(o,c),n.splice(n.indexOf(c),1);return{student:o,registered:!0,created:!1}}if(a[0])return{student:a[0],registered:!0,created:!1};let l=pm(s,e,i,!0);return n.push(l),{student:l,registered:!1,created:!0}}function _m(n,t){let e=(n||[]).map(i=>{let s=Kc(t,i.missions||{}),r=t.reduce((o,l)=>o+(i.stars?.[l]||0),0),a=Math.max(0,...s.rows.map(o=>o.rec.lastPlayedAt||0));return{student:i,...s,stars:r,lastActivity:a||null,done:t.length>0&&s.completed===t.length}});return{rows:e,doneCount:e.filter(i=>i.done).length,notDone:e.filter(i=>!i.done),total:e.length}}var Q=(n,t=document)=>t.querySelector(n),gt=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Sy=`<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="36" fill="#d9b04a" stroke="#8a6a1e" stroke-width="4"/>
<circle cx="40" cy="40" r="28" fill="#fdf6e3" stroke="#8a6a1e" stroke-width="2"/>
<g stroke="#c9a13b" stroke-width="1.5"><path d="M40 14 V20 M40 60 V66 M14 40 H20 M60 40 H66"/></g>
<path d="M40 16 L46 40 L40 44 L34 40 Z" fill="#e9735b"/><path d="M40 64 L46 40 L40 36 L34 40 Z" fill="#0b6b3a"/>
<circle cx="40" cy="40" r="4" fill="#8a6a1e"/><circle cx="40" cy="4" r="5" fill="none" stroke="#8a6a1e" stroke-width="3"/>
<text x="40" y="12" font-size="0" fill="none">ش</text></svg>`,wy=`
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${Qt.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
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
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-act" aria-label="ابدأ">✋</button><button id="tb-run" aria-label="إسراع">⛵</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${Sy}</div>
  <div class="dbody"><div class="dname">${Qt.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="pad" class="hide"></div>
<div id="fade"></div>`,ih=class{constructor(t){this.g=t,this.root=document.getElementById("ui");for(let[o,l]of Object.entries(Qt.ui.vars))document.documentElement.style.setProperty(o,l);document.title=`${Qt.title} — ${Qt.subtitle}`,this.root.innerHTML=wy,this.hud=Q("#hud"),this.dialogEl=Q("#dialog"),this.wrap=Q("#panelwrap"),this.panel=Q("#panel"),this.modalCount=0,this.lockT=0,this.keyHandler=null,this._toastN=0,this.mm=Q("#minimap canvas").getContext("2d",{willReadFrequently:!0});let e=Q("#topbar"),i=()=>document.documentElement.style.setProperty("--tb",e.offsetHeight+"px");window.ResizeObserver?new ResizeObserver(i).observe(e):window.addEventListener("resize",i),Q("#hudbtns").addEventListener("click",o=>{let l=o.target.closest("button");l&&(this.g.audio.sfx.ui(),this.g.hudAction(l.dataset.act))}),Q("#minimap").addEventListener("click",()=>this.g.hudAction("map")),Q("#quitstage").addEventListener("click",()=>this.g.quitStage()),Q("#prompt").addEventListener("click",()=>this.g.input.press("interact"));let s=(o,l)=>Q(o).addEventListener("pointerdown",c=>{c.preventDefault(),l()}),r=(o,l)=>{let c=Q(o),h=null;c.addEventListener("pointerdown",d=>{h===null&&(d.preventDefault(),h=d.pointerId,c.setPointerCapture(h),this.g.input.held.add(l),this.g.input.press(l))});let u=d=>{h===d.pointerId&&(h=null,this.g.input.held.delete(l))};for(let d of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(d,u);window.addEventListener("blur",()=>{h=null})};s("#tb-act",()=>this.g.input.press("interact")),s("#tb-run",()=>{this.g.input.sprintToggle=!this.g.input.sprintToggle,Q("#tb-run").classList.toggle("on",this.g.input.sprintToggle)}),window.addEventListener("keydown",o=>{this.keyHandler&&!(o.target&&o.target.tagName==="INPUT")&&this.keyHandler(o)});let a=o=>te.filter(l=>ue[l].kind===o).map((l,c)=>`<span class="chipc ${o}" data-id="${l}" title="${ue[l].title}">${pt(c+1)}</span>`).join("");Q("#chips-g1").innerHTML=a(Qt.progressGroups[0].kind)}get busy(){return this.modalCount>0||performance.now()<this.lockT}_open(){this.modalCount++}_close(){this.modalCount=Math.max(0,this.modalCount-1),this.lockT=performance.now()+260,this.keyHandler=null}name(t){return hs(String(t??"").replace(/\{name\}/g,this.g.save.name||"{صديقي|صديقتي}"),this.g.save.kind)}lv(t){return ao(t,this.g.save.diff??0)}showHud(t){this.hud.classList.toggle("hide",!t)}setTouch(){this.hud.classList.add("touch"),Q("#touch").classList.remove("hide")}joy(t,e,i,s,r){let a=Q("#joy");a.style.display=t?"block":"none",t&&(a.style.left=e+"px",a.style.top=i+"px",a.firstElementChild.style.transform=`translate(${s*40}px,${-r*40}px)`)}setObjective(t,e=""){let i=(t||"")+"|"+(e||"");if(i===this._obj)return;this._obj=i;let s=Q("#objective");s.classList.toggle("empty",!t),Q(".ot",s).textContent=this.name(t||""),Q(".os",s).textContent=this.name(e||"")}setPrompt(t,e=!1){let i=Q("#prompt");if(!t){this._prompt&&(i.classList.add("hide"),this._prompt=null);return}this._prompt!==t&&(this._prompt=t,i.classList.remove("hide"),i.classList.toggle("locked",e),i.innerHTML=gt(this.name(t))+(e?"":"<kbd>E</kbd>"))}setStage(t){Q("#stagebar").classList.toggle("hide",!t),Q("#stagename").textContent=t||"",t||(this.setCounter(null),this.setTimer(null),this.setMeter(null))}setCounter(t){let e=Q("#counter");e.classList.toggle("hide",!t),t&&e.textContent!==t&&(e.textContent=t)}setTimer(t){let e=Q("#timer");if(e.classList.toggle("hide",t==null),t!=null){let i=Math.max(0,Math.ceil(t)),s="⏳ "+pt(i);e.textContent!==s&&(e.textContent=s),e.classList.toggle("low",i<=5)}}setMeter(t,e=.4,i=.6){let s=Q("#meter");s.classList.toggle("hide",t==null),t!=null&&(Q(".zone",s).style.left=e*100+"%",Q(".zone",s).style.width=(i-e)*100+"%",Q(".needle",s).style.left=t*100+"%")}setNav(t,e){let i=Q("#nav");i.classList.toggle("hide",t===null),t!==null&&(Q(".arrow",i).style.transform=`rotate(${t}rad)`,Q("span",i).textContent=pt(Math.round(e))+" م")}toast(t,e="info",i=3.2){let s=Q("#toasts");for(;s.children.length>=3;)s.firstElementChild.remove();let r=document.createElement("div");r.className="toast "+e,r.textContent=this.name(t),s.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),420)},i*1e3)}clearToasts(){Q("#toasts").innerHTML=""}banner(t,e=""){let i=Q("#bannerwrap");i.innerHTML=`<div id="banner"><h2>${gt(this.name(t))}</h2><p>${gt(this.name(e))}</p></div>`,clearTimeout(this._bt),this._bt=setTimeout(()=>i.innerHTML="",3700)}fade(t,e=.5){let i=Q("#fade");return i.style.transitionDuration=e+"s",i.classList.toggle("on",t),new Promise(s=>setTimeout(s,e*1e3+30))}updateProgress(){let t=this.g.save,e=this.g.nextStageId(),i=0;for(let r of te){let a=this.root.querySelector(`.chipc[data-id="${r}"]`);a.classList.toggle("on",!!t.stars[r]),a.classList.toggle("next",r===e),i+=t.stars[r]||0}let s=this.root.querySelector('.chipc.light[data-isl="sa"]');s&&s.classList.toggle("on",this.g.world?this.g.world.lighthouses.sa.lit:!1),Q("#starcount").innerHTML=`⭐ ${pt(i)} / ${pt(te.length*3)} &nbsp; ✉️ ${pt(t.pearls.length)} / ${pt(bn.length)}`,Q('#hudbtns [data-act="sound"]').textContent=t.sound?"🔊":"🔇"}drawMinimap(){let t=this.mm,e=168,i=this.g,s=i.world.mapCanvas,r=s.width,a=i.player,o=.22,[l,c]=Ei(a.pos.x,a.pos.z),h=l-o/2,u=c-o/2,d=(m,g)=>[(m-h)/o,(g-u)/o];t.fillStyle="#4f86a0",t.fillRect(0,0,e,e),t.drawImage(s,h*r,u*r,o*r,o*r,0,0,e,e);let f=i.nextStageId();for(let m of te){let g=pi[m],[_,b]=d(...Ei(g.x,g.z));t.beginPath(),t.arc(_*e,b*e,m===f?5:3.5,0,7),t.fillStyle=i.save.stars[m]?"#3ecf7a":m===f?"#ffd45a":"#9aa3b5",t.fill(),t.lineWidth=1.5,t.strokeStyle="#0b1b3a",t.stroke()}for(let m of Ti){let[g,_]=d(...Ei(m.light.x,m.light.z));t.beginPath(),t.arc(g*e,_*e,3,0,7),t.fillStyle=i.world.lighthouses[m.id].lit?"#ffd45a":"#5a4a32",t.fill()}if(i.navTarget){let[m,g]=d(...Ei(i.navTarget.x,i.navTarget.z));t.beginPath(),t.arc(m*e,g*e,7+Math.sin(performance.now()/200)*2,0,7),t.strokeStyle="#fff",t.lineWidth=2,t.stroke()}let[p,x]=[.5,.5];t.save(),t.translate(p*e,x*e),t.rotate(Math.PI-a.yaw),t.beginPath(),t.moveTo(0,-8),t.lineTo(6,6),t.lineTo(0,2.5),t.lineTo(-6,6),t.closePath(),t.fillStyle="#ff5a4a",t.fill(),t.strokeStyle="#fff",t.lineWidth=1.5,t.stroke(),t.restore()}showPanel(t,e=""){return this.wrap.classList.contains("hide")&&this._open(),this.panel.className="glass "+e,this.wrap.className=e.includes("menu")?"menuwrap":"",this.panel.innerHTML=t,this.panel.scrollTop=0,this.panel}hidePanel(){this.wrap.classList.contains("hide")||(this.wrap.classList.add("hide"),this.panel.innerHTML="",this._close())}closeAll(){this.hidePad(),clearInterval(this._tw),this.wrap.classList.add("hide"),this.panel.innerHTML="",this.dialogEl.classList.add("hide"),this.modalCount=0,this.keyHandler=null,this.lockT=performance.now()+260}dialog(t){return new Promise(e=>{let i=this.dialogEl,s=Q(".dtext",i),r=Q(".dref",i),a=Q(".dnext",i),o=-1,l="",c=0,h=!1;this._open(),i.classList.remove("hide");let u=()=>{clearInterval(this._tw),h=!1,s.textContent=l},d=()=>{let p=t[o];a.textContent=o===t.length-1?"هيا ◀":"التالي ◀",typeof p=="string"?(s.className="dtext",r.textContent="",l=this.name(p),c=0,h=!0,s.textContent="",clearInterval(this._tw),this._tw=setInterval(()=>{c+=2,s.textContent=l.slice(0,c),c>=l.length&&u()},22)):(clearInterval(this._tw),h=!1,s.className="dtext holy",s.textContent=p.ayah?`﴿ ${p.ayah} ﴾`:`« ${p.hadith} »`,r.textContent=p.ref||"",this.g.audio.sfx.pop())},f=()=>{if(h){u();return}if(this.g.audio.sfx.ui(),o++,o>=t.length){clearInterval(this._tw),i.classList.add("hide"),i.onclick=null,this._close(),e();return}d()};i.onclick=f,this.keyHandler=p=>{["Enter","NumpadEnter","Space","KeyE"].includes(p.code)&&(p.preventDefault(),f())},f()})}quiz(t,{title:e="اختبار قصير"}={}){return new Promise(i=>{let s=0,r=0,a=()=>{let o=t[s],l=Ce(o.a.map((x,m)=>({t:x,ok:m===0}))),c=this.showPanel(`
          <div class="phead"><span class="ptitle">${gt(e)}</span>${t.length>1?`<span class="pstep">السؤال ${pt(s+1)} من ${pt(t.length)}</span>`:""}</div>
          <div class="qtext">${gt(this.name(o.q))}</div>
          <div class="opts">${l.map((x,m)=>`<button class="opt" data-k="${m}"><span class="k">${pt(m+1)}</span><span>${gt(this.name(x.t))}</span></button>`).join("")}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${s===t.length-1?"تمّ ✔":"التالي ◀"}</button></div>`),h=!1,u=!1,d=[...c.querySelectorAll(".opt")],f=x=>{let m=d[x];if(!(!m||m.disabled||u))if(l[x].ok){u=!0,m.classList.add("ok"),d.forEach(_=>_.disabled=!0);let g=Q(".explain",c);g.classList.remove("hide"),g.textContent="✔ "+this.name(o.e||"إجابة صحيحة!"),Q(".next",c).classList.remove("hide"),this.g.audio.sfx.correct()}else m.classList.add("bad"),m.disabled=!0,h||(h=!0,r++),this.g.audio.sfx.wrong()},p=()=>{u&&(this.g.audio.sfx.ui(),s++,s<t.length?a():(this.hidePanel(),i(r)))};d.forEach((x,m)=>x.onclick=()=>f(m)),Q(".next",c).onclick=p,this.keyHandler=x=>{let m=/^(Digit|Numpad)([1-4])$/.exec(x.code);m?f(+m[2]-1):["Enter","NumpadEnter","Space"].includes(x.code)&&(x.preventDefault(),p())}};a()})}order(t,e,i="اضغط على الخطوات بالترتيب الصحيح"){return new Promise(s=>{let r=Ce(e.map((h,u)=>({t:h,k:u}))),a=this.showPanel(`<div class="phead"><span class="ptitle">${gt(t)}</span><span class="pstep"></span></div>
        <p class="hint">${gt(i)}</p><div class="seq"></div>
        <div class="pool">${r.map(h=>`<button class="it" data-k="${h.k}">${gt(h.t)}</button>`).join("")}</div>`),o=0,l=0,c=()=>Q(".pstep",a).textContent=`${pt(o)} / ${pt(e.length)}`;c(),Q(".pool",a).onclick=h=>{let u=h.target.closest(".it");if(u)if(+u.dataset.k===o){let d=document.createElement("div");d.className="it",d.innerHTML=`<b>${pt(o+1)}</b><span>${gt(e[o])}</span>`,Q(".seq",a).appendChild(d),u.remove(),o++,c(),this.g.audio.sfx.pop(),o===e.length&&(this.g.audio.sfx.correct(),setTimeout(()=>{this.hidePanel(),s(l)},1100))}else l++,this.g.audio.sfx.wrong(),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake")}})}match(t,e,i="اختر الاسم ثم اضغط على معناه",{htmlLeft:s=!1}={}){return new Promise(r=>{let a=Ce(e.map((d,f)=>({t:d[0],k:f}))),o=Ce(e.map((d,f)=>({t:d[1],k:f}))),l=this.showPanel(`<div class="phead"><span class="ptitle">${gt(this.name(t))}</span></div><p class="hint">${gt(this.name(i))}</p>
        <div class="match${s?" pics":""}"><div class="mcol a">${a.map(d=>`<button class="it" data-k="${d.k}">${s?d.t:gt(d.t)}</button>`).join("")}</div>
        <div class="mcol b">${o.map(d=>`<button class="it" data-k="${d.k}">${gt(d.t)}</button>`).join("")}</div></div>`),c=null,h=0,u=0;Q(".match",l).onclick=d=>{let f=d.target.closest(".it");if(!(!f||f.disabled)){if(f.parentElement.classList.contains("a"))l.querySelectorAll(".mcol.a .sel").forEach(p=>p.classList.remove("sel")),c=f,f.classList.add("sel"),this.g.audio.sfx.ui();else if(c)if(c.dataset.k===f.dataset.k){for(let p of[c,f])p.classList.remove("sel"),p.classList.add("done"),p.disabled=!0;c=null,h++,this.g.audio.sfx.correct(),h===e.length&&setTimeout(()=>{this.hidePanel(),r(u)},1e3)}else u++,this.g.audio.sfx.wrong(),f.classList.remove("shake"),f.offsetWidth,f.classList.add("shake")}}})}result({id:t,stars:e,isNewBest:i}){return new Promise(s=>{let r=ue[t],a=this.g.save.kind,o=e===3?`ممتاز يا ${Ur(a)}! 🌟`:e===2?`${hm(a)}! عملٌ جميل`:this.name("جيد! {أعد|أعيدي} المهمة {لتجمع|لتجمعي} نجومًا أكثر"),l=this.showPanel(`<div class="result">
        <div class="rtitle">${this.name("{أتممتَ|أتممتِ}")} مهمة: ${gt(r.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${o}</div>
        <div class="learned"><h4>${a==="girl"?"تعلّمتِ":"تعلّمتَ"} اليوم:</h4><ul>${Zu[t].map(h=>`<li>${gt(this.name(h))}</li>`).join("")}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">شهادتي 🎓</button><button class="ghost" data-r="replay">إعادة المهمة ↻</button></div></div>`);l.querySelectorAll(".stars span").forEach((h,u)=>{u<e&&setTimeout(()=>{h.classList.add("on"),this.g.audio.sfx.pop()},350+u*380)});let c=h=>{this.hidePanel(),s(h)};l.querySelector(".btnrow").onclick=h=>{let u=h.target.closest("button");u&&c(u.dataset.r)},this.keyHandler=h=>{["Enter","NumpadEnter"].includes(h.code)&&c("next")}})}mainMenu(t=""){return this._teacherUnlocked=!1,new Promise(e=>{let i=this.g.save,s=Object.keys(i.stars).length>0||i.seenIntro,r=this.showPanel(`
        <div class="mtitle"><div class="bism">${Qt.menuTop}</div><h1>${Qt.title}</h1><h3>${Qt.menuSubtitle}</h3>
        <div class="setupline">${gt([i.setup.curriculum,i.setup.grade,i.setup.teacher?co(i.setup):""].filter(Boolean).join(" • "))}</div></div>
        <div class="field"><label>اكتب اسمك الثلاثي</label><input type="text" id="pname" maxlength="60" autocomplete="off" placeholder="مثال: محمد أحمد علي" value="${gt(t||"")}">
        <small class="namehint">اكتبه كاملًا حتى يُحفظ تقدمك باسمك وتعود إليه كل مرة.</small>
        <small class="nameerr hide" id="pnameerr">من فضلك اكتب اسمك الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.</small></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ربّان (ولد)</button><button data-v="girl">ربّانة (بنت)</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${s?"متابعة الإبحار ⛵":"ابدأ الإبحار ⛵"}</button>
        <div class="mrow"><button class="ghost" id="mmissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
        <div class="mrow"><button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${s?'<button class="ghost danger" id="mreset">بداية جديدة</button>':""}</div>`,"menu"),a=i.kind||"boy",o=i.diff??0,l=(p,x,m)=>{let g=Q(p,r),_=()=>g.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===String(x())));return g.onclick=b=>{let y=b.target.closest("button");y&&(m(y.dataset.v),_(),this.g.audio.init(),this.g.audio.sfx.ui())},_(),_},c=l("#pkind",()=>a,p=>{a=p,this.g.previewKind(p)});l("#pdiff",()=>o,p=>o=+p);let h=Q("#pname",r);h.oninput=()=>{Q("#pnameerr",r).classList.add("hide");let p=gm(i.students||[],h.value);p&&p.registered!==!1&&a!==p.kind&&(a=p.kind,c(),this.g.previewKind(a))};let u=p=>{let x=Qu(h.value);if(!mm(x)){Q("#pnameerr",r).classList.remove("hide"),this.toast("اكتب اسمك الثلاثي كاملًا أولًا 🧭","bad"),h.focus();return}this.hidePanel(),e({name:x,kind:a,diff:o,fresh:p})};Q("#mstart",r).onclick=()=>u(!1);let d=async p=>{let x=Q("#pname",r).value;i.kind=a,i.diff=o,await p(),e(await this.mainMenu(x))};Q("#mmissions",r).onclick=()=>d(()=>this.missions(!1)),Q("#mhow",r).onclick=async()=>{let p=Q("#pname",r).value;await this.howTo(),e(await this.mainMenu(p))},Q("#mset",r).onclick=async()=>{let p=Q("#pname",r).value;i.kind=a,i.diff=o,await this.settings(),e(await this.mainMenu(p))};let f=Q("#mreset",r);f&&(f.onclick=()=>{f.dataset.sure?u(!0):(f.dataset.sure=1,f.textContent="اضغط مرة أخرى للتأكيد: سيُمسح التقدّم")})})}simple(t,e,i=""){return new Promise(s=>{let r=this.showPanel(`<div class="phead"><span class="ptitle">${t}</span><button class="pclose">✕</button></div>${e}`,i),a=o=>{this.hidePanel(),s(o)};Q(".pclose",r).onclick=()=>a(null),this.keyHandler=o=>{o.code==="Escape"&&a(null)},this._fin=a})}howTo(){return this.simple("كيف ألعب؟",`<ul class="howto">
      <li>وجّه السفينة بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم نحو الجهة التي تريدها على الشاشة، وأسرِع بـ <kbd>Shift</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف واللوحي: حرّك العصا يسار الشاشة لتوجيه السفينة، واسحب يمينها لتدير الكاميرا، وزر ⛵ للإسراع.</li>
      <li>اقترب من الشعاع الذهبي على الماء، ثم اضغط <kbd>E</kbd> أو زر ✋ أو الشريط الذهبي لتبدأ المهمة.</li>
      <li>${Qt.companionHelp}</li>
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
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`,"menu");return this.panel.querySelector(".menulist").onclick=e=>{let i=e.target.closest("button");i&&this._fin(i.dataset.a)},t}map(){let t=this.g,e=t.save,i=t.nextStageId(),s=(f,p)=>{let x=ue[f],m=e.stars[f]||0,g=t.isUnlocked(f);return`<div class="strow ${g?"":"locked"}"><span class="n">${pt(p+1)}</span><span>${x.icon}</span>
        <span class="tt">${gt(x.title)}<small>${gt(x.place)}</small></span>
        <span class="ss">${g?"★".repeat(m)+"☆".repeat(3-m):"🔒"}</span>
        ${g?`<button data-go="${f}">${f===i?"اذهب":"انتقال"}</button>`:""}</div>`},r=Qt.progressGroups.map(f=>{let p=te.filter(x=>ue[x].kind===f.kind);return p.length?`<h4>${f.heading}</h4>${p.map(s).join("")}`:""}).join(""),a=this.simple(`خريطة مهام ${Qt.title}`,`<div class="mapgrid">
      <div class="mapimg"><canvas width="700" height="700"></canvas></div>
      <div class="stlist">${r}
        <div class="strow"><span>⚓</span><span class="tt">${Qt.plazaName}<small>نقطة الانطلاق وطاولة الخريطة</small></span><button data-go="plaza">انتقال</button></div>
        <h4>الدول والعواصم</h4>
        ${Ti.map(f=>`<div class="strow${f.open?"":" locked"}"><span>${f.icon}</span><span class="tt">${f.name}<small>العاصمة: ${f.capital.name}${(t.save.visits||[]).includes(f.capital.name)?" ✔ زرتها":""}</small></span><span class="ss">${f.open?"":"قريبًا"}</span></div>`).join("")}</div></div>`,"wide"),o=this.panel.querySelector("canvas"),l=o.getContext("2d",{willReadFrequently:!0}),c=700;l.drawImage(t.world.bigMap(),0,0,c,c);for(let f of Ti){let[p,x]=Ei(f.light.x,f.light.z);l.beginPath(),l.arc(p*c,x*c,8,0,7),l.fillStyle=t.world.lighthouses[f.id].lit?"#ffd45a":"#5a4a32",l.fill(),l.strokeStyle="#fdf6e3",l.lineWidth=2,l.stroke()}l.font="900 22px Cairo, sans-serif",l.textAlign="center",l.direction="rtl";let h={};te.forEach(f=>{let p=pi[f],[x,m]=Ei(p.x,p.z),g=ue[f];l.beginPath(),l.arc(x*c,m*c,10,0,7),l.fillStyle=e.stars[f]?"#3ecf7a":f===i?"#ffd45a":"#9aa3b5",l.fill(),l.lineWidth=2,l.strokeStyle="#0b1b3a",l.stroke(),h[g.title]||(h[g.title]=1,l.lineWidth=4,l.strokeStyle="rgba(253,246,227,.95)",l.strokeText(g.icon,x*c,m*c-16),l.fillStyle="#3b2a14",l.fillText(g.icon,x*c,m*c-16))});let[u,d]=Ei(t.player.pos.x,t.player.pos.z);return l.beginPath(),l.arc(u*c,d*c,11,0,7),l.fillStyle="#e9735b",l.fill(),l.strokeStyle="#fff",l.lineWidth=2.5,l.stroke(),this.panel.querySelector(".stlist").onclick=f=>{let p=f.target.closest("button[data-go]");p&&this._fin(p.dataset.go)},a}journal(){let t=this.g.save,e=r=>t.stars[r]?`<div class="jcard"><b>${ue[r].icon} ${gt(ue[r].full)}</b><ul>${Zu[r].map(a=>`<li>${gt(this.name(a))}</li>`).join("")}</ul></div>`:`<div class="jcard locked"><b>🔒 ${gt(ue[r].full)}</b></div>`,i=Qt.progressGroups.map(r=>{let a=te.filter(o=>ue[o].kind===r.kind);return a.length?`<div class="jsec"><h4>${r.label}</h4>${a.map(e).join("")}</div>`:""}).join(""),s=t.pearls.length?t.pearls.map(r=>`<div class="pearl">✉️ ${gt(bn[r])}</div>`).join(""):`<div class="jcard locked">${this.name("{ابحث|ابحثي} عن الزجاجات العائمة في البحر بين الدول!")}</div>`;return this.simple("📖 دفتر الرحلة",`
      ${i}
      <div class="jsec"><h4>رسائل الزجاجات (${pt(t.pearls.length)} / ${pt(bn.length)})</h4>${s}</div>`,"wide")}async copyText(t,e){try{return await navigator.clipboard.writeText(t),this.toast(e,"good"),!0}catch{let i=document.createElement("textarea");i.value=t,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();let s=!1;try{s=document.execCommand("copy")}catch{}return i.remove(),this.toast(s?e:"انسخ النص يدويًا من الحقل",s?"good":"bad"),s}}printAs(t){document.body.classList.add(t);let e=()=>document.body.classList.remove(t);window.addEventListener("afterprint",e,{once:!0}),setTimeout(e,4e3),window.print()}setupLine(){let t=this.g.save.setup;return[t.curriculum,t.grade,t.school,t.teacher?co(t):""].filter(Boolean).join(" • ")}teacherGate(){return this._teacherUnlocked?Promise.resolve(!0):new Promise(t=>{let e=this.showPanel(`
        <div class="mtitle"><h1>👩‍🏫 صفحة المعلم</h1><h3>هذه الصفحة للمعلم فقط</h3></div>
        <div class="field"><label>رقم المعلم السري</label>
        <input type="password" id="tpin" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••">
        <small class="nameerr hide" id="tpinerr">الرقم غير صحيح، حاول مرة أخرى.</small></div>
        <div class="btnrow"><button class="primary" id="tpinok">فتح صفحة المعلم 🔓</button>
        <button class="ghost" id="tpincancel">إلغاء</button></div>`,"menu"),i=r=>{this.hidePanel(),t(r)},s=()=>{cm(Q("#tpin",e).value)?(this._teacherUnlocked=!0,i(!0)):(Q("#tpinerr",e).classList.remove("hide"),Q("#tpin",e).value="",Q("#tpin",e).focus())};Q("#tpinok",e).onclick=s,Q("#tpincancel",e).onclick=()=>i(!1),this.keyHandler=r=>{["Enter","NumpadEnter"].includes(r.code)?s():r.code==="Escape"&&i(!1)},setTimeout(()=>Q("#tpin",e)?.focus(),50)})}async teacherSetup(){if(!await this.teacherGate())return null;let t=this.g,e=t.save,i=Ri(e.setup),s=Ju(location.href,i),r=(e.students||[]).length,a=this.simple("👩‍🏫 صفحة المعلم",`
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
        <textarea id="texport" class="txtarea" rows="3" readonly>${gt(th(e))}</textarea></div>
      <div class="btnrow"><button class="ghost" id="tcopyexp">نسخ رمز التصدير</button></div>
      <div class="field"><label>استيراد رمز من جهاز آخر (يستبدل التقدم الحالي)</label>
        <textarea id="timport" class="txtarea" rows="3" placeholder="الصق الرمز هنا"></textarea></div>
      <div class="btnrow"><button class="ghost danger" id="timportbtn">استيراد واستبدال</button></div>`,"wide"),o=this.panel,l=i.teacherTitle,c=i.studentKind,h=(f,p,x)=>{let m=Q(f,o),g=()=>m.querySelectorAll("button").forEach(_=>_.classList.toggle("on",_.dataset.v===String(p())));m.onclick=_=>{let b=_.target.closest("button");b&&(x(b.dataset.v),g())},g()};h("#ttitle",()=>l,f=>l=f),h("#tkind",()=>c,f=>c=f);let u=()=>Ri({curriculum:Q("#tcur",o).value,grade:Q("#tgrade",o).value,school:Q("#tschool",o).value,principal:Q("#tprincipal",o).value,teacher:Q("#tteacher",o).value,teacherTitle:l,studentKind:c}),d=()=>{Q("#tlink",o).value=Ju(location.href,u())};return o.querySelectorAll("#tcur,#tgrade,#tschool,#tprincipal,#tteacher").forEach(f=>f.oninput=d),Q("#tsave",o).onclick=()=>{e.setup=u(),e.kind=e.setup.studentKind,t.persist(),t.previewKind(e.kind),d(),Q("#texport",o).value=th(e),this.toast("حُفظت إعدادات النظام والمعلم والمنهج ✔","good")},Q("#tcopylink",o).onclick=()=>{e.setup=u(),t.persist(),d(),this.copyText(Q("#tlink",o).value,"نُسخ رابط التخصيص 🔗")},Q("#tclass",o).onclick=async()=>{await this.classReport(),await this.teacherSetup(),this._fin(null)},Q("#treport",o).onclick=async()=>{await this.teacherReport(),await this.teacherSetup(),this._fin(null)},Q("#tcopyexp",o).onclick=()=>{Q("#texport",o).value=th(e),this.copyText(Q("#texport",o).value,"نُسخ رمز التصدير 💾")},Q("#timportbtn",o).onclick=async()=>{try{let f=fm(Q("#timport",o).value);Object.assign(e,f),e.students.length&&!e.students.some(p=>p.id===e.activeStudentId)&&(e.activeStudentId=e.students[0].id),e.activeStudentId&&t.switchStudent(e.activeStudentId),t.persist(),t.previewKind(e.kind),t.refreshWorld?.(),this.toast("استُورد تقدم الطلاب والإعدادات ✔","good"),await this.teacherSetup(),this._fin(null)}catch{this.toast("الرمز غير صالح، تحقق من نسخه كاملًا","bad")}},a}missions(t=!1){let e=this.g,i=e.save,s=Kc(te,i.missions||{}),r=s.rows.map((l,c)=>{let h=ue[l.id],u=l.rec,d=u.bestQuizTotal?`${pt(u.bestQuizCorrect)}/${pt(u.bestQuizTotal)}`:"—";return`<div class="missionrow"><span class="n">${pt(c+1)}</span><span>${h.icon}</span>
        <span class="tt"><b>${gt(h.title)}</b><small>${gt(h.place)} • الحالة: ${Ku[l.status]} • المحاولات: ${pt(u.attempts)} • الأخطاء: ${pt(u.mistakes)} • أفضل اختبار: ${d} • المدة: ${gt(Qc(u.seconds))}</small></span>
        <span class="ss">${"★".repeat(u.stars||0)}${"☆".repeat(3-(u.stars||0))}</span>
        <span class="lvl">${l.level}${l.status==="completed"?` (${pt(l.score)}٪)`:""}</span>
        ${t?`<button data-go="${l.id}">اذهب</button>`:""}</div>`}).join(""),a=this.simple("🎯 مهامي وتقدّمي",`
      <p class="hint">${gt(i.name||Ur(i.kind))} • ${this.name("{أتممتَ|أتممتِ}")} ${pt(s.completed)} من ${pt(te.length)} مهمة • النسبة العامة ${pt(s.pct)}٪ (${s.grade}) • رسائل الزجاجات ${pt(i.pearls.length)}/${pt(bn.length)}</p>
      <div class="stlist">${r}
      <div class="missionrow soon"><span>🗼</span><span class="tt"><b>دول قادمة</b><small>${gt(Qt.islandsSoon)}</small></span><span class="lvl">قريبًا</span></div></div>
      <div class="btnrow"><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>`,"wide"),o=this.panel;return o.querySelector(".stlist").onclick=l=>{let c=l.target.closest("button[data-go]");c&&this._fin(c.dataset.go)},a}async teacherReport(t=null){if(!await this.teacherGate())return null;let e=this.g.save,i=Ri(e.setup),s=t||(e.students||[]).find(h=>h.id===e.activeStudentId)||{name:e.name,kind:e.kind,grade:i.grade,stars:e.stars,pearls:e.pearls,missions:e.missions},r=Kc(te,s.missions||{}),a=te.reduce((h,u)=>h+(s.stars?.[u]||0),0),o=r.rows.map((h,u)=>{let d=ue[h.id],f=h.rec;return`<tr><td>${pt(u+1)}</td><td>${gt(d.title)}<small>${gt(d.place)}</small></td>
        <td>${Ku[h.status]}</td><td class="starscell">${"★".repeat(f.stars||0)}${"☆".repeat(3-(f.stars||0))}</td>
        <td>${pt(f.attempts)}</td><td>${pt(f.mistakes)}</td>
        <td>${f.bestQuizTotal?`${pt(f.bestQuizCorrect)}/${pt(f.bestQuizTotal)}`:"—"}</td>
        <td>${gt(Qc(f.seconds))}</td><td>${h.level}${h.status==="completed"?`<small>${pt(h.score)}٪</small>`:""}</td></tr>`}).join(""),l=h=>h.length?h.map(u=>gt(ue[u.id].title)).join("، "):"—",c=this.simple("📋 تقرير المعلم",`
      <div class="a4 reportpage print-area">
        <header class="rephead"><div><h2>تقرير مستوى الطالب</h2><p>${gt(Qt.title)} — ${gt(Qt.subtitle)}</p></div>
        <div class="repscore"><b>${pt(r.pct)}٪</b><span>${r.grade}</span></div></header>
        <table class="repinfo">
          <tr><th>الطالب</th><td>${gt(s.name||"—")} (${s.kind==="girl"?"بنت":"ولد"})</td><th>المعلم</th><td>${gt(co(i))}</td></tr>
          <tr><th>المدرسة</th><td>${gt(i.school||"—")}</td><th>مدير المدرسة</th><td>${gt(i.principal||"—")}</td></tr>
          <tr><th>الصف / الفصل</th><td>${gt(s.grade||i.grade||"—")}</td><th>المنهج</th><td>${gt(i.curriculum)}</td></tr>
          <tr><th>التاريخ</th><td>${gt(Fr(Date.now()))}</td><th></th><td></td></tr>
        </table>
        <table class="reptable"><thead><tr><th>#</th><th>المهمة</th><th>الحالة</th><th>النجوم</th><th>المحاولات</th><th>الأخطاء</th><th>أفضل اختبار</th><th>المدة</th><th>المستوى</th></tr></thead>
        <tbody>${o}</tbody></table>
        <div class="repsum">
          <p><b>المهام المكتملة:</b> ${pt(r.completed)} من ${pt(te.length)} &nbsp;•&nbsp; <b>النجوم:</b> ${pt(a)} من ${pt(te.length*3)} &nbsp;•&nbsp; <b>رسائل الزجاجات:</b> ${pt((s.pearls||[]).length)} من ${pt(bn.length)} &nbsp;•&nbsp; <b>زمن اللعب:</b> ${gt(Qc(r.seconds))}</p>
          <p><b>نقاط القوة:</b> ${l(r.strengths)}</p>
          <p><b>يحتاج إلى دعم / لم يُتم بعد:</b> ${l(r.support)}</p>
          <p class="repnote">معيار المستوى لكل مهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم؛ متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم أقل من ٦٠٪. البيانات محفوظة على جهاز الطالب فقط.</p>
        </div>
        <footer class="repsign"><span>توقيع ${gt(i.teacherTitle)}: ${gt(i.teacher||"........................")}</span><span>${gt(Jc(i))}: ........................</span><span>التاريخ: ${gt(Fr(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="rprint">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return Q("#rprint",this.panel).onclick=()=>this.printAs("print-report"),c}async classReport(){if(!await this.teacherGate())return null;let t=this.g.save,e=Ri(t.setup),i=_m(t.students||[],te),s=te.map(l=>`<th>${gt(ue[l].title)}</th>`).join(""),r=i.rows.map((l,c)=>{let h=l.rows.map(u=>`<td>${u.status==="completed"?"✅ أتم":u.status==="in-progress"?"⏳ بدأ ولم يتم":"⬜ لم يتم"}</td>`).join("");return`<tr class="${l.done?"done":"notdone"}"><td>${pt(c+1)}</td><td><b>${gt(l.student.name)}</b><small>${l.student.kind==="girl"?"بنت":"ولد"}${l.student.grade?" • "+gt(l.student.grade):""}</small></td>
        ${h}<td>${pt(l.completed)}/${pt(te.length)}</td><td>${pt(l.stars)}/${pt(te.length*3)}</td>
        <td>${pt(l.pct)}٪</td><td>${gt(Fr(l.lastActivity))}</td><td><b>${l.done?"✅ أتم":"لم يتم"}</b></td></tr>`}).join("")||'<tr><td colspan="9">لم يدخل أي طالب بعد. يظهر هنا من كتب اسمه الثلاثي ولعب فعلًا.</td></tr>',a=i.notDone.length?i.notDone.map(l=>`${gt(l.student.name)} (أتم ${pt(l.completed)}/${pt(te.length)})`).join("، "):"لا أحد ممن دخلوا — جميعهم أتموا 🎉",o=this.simple("📋 تقرير الفصل",`
      <div class="a4land classpage print-area">
        <header class="rephead"><div><h2>تقرير الفصل: من أتم ومن لم يتم</h2><p>${gt(this.setupLine()||Qt.title)}</p></div>
        <div class="repscore"><b>${pt(i.doneCount)}/${pt(i.total)}</b><span>أتموا كل المهام</span></div></header>
        <p class="repmeta">المعلم: ${gt(co(e))} &nbsp;•&nbsp; ${gt(Jc(e))} &nbsp;•&nbsp; المدرسة: ${gt(e.school||"—")} &nbsp;•&nbsp; الصف/الفصل: ${gt(e.grade||"—")} &nbsp;•&nbsp; المنهج: ${gt(e.curriculum)} &nbsp;•&nbsp; التاريخ: ${gt(Fr(Date.now()))}</p>
        <table class="reptable classtable"><thead><tr><th>#</th><th>الطالب</th>${s}<th>المهام المكتملة</th><th>النجوم</th><th>النسبة</th><th>آخر نشاط</th><th>الحالة</th></tr></thead>
        <tbody>${r}</tbody></table>
        <div class="repsum">
          <p><b>الملخص:</b> أتم ${pt(i.doneCount)} من ${pt(i.total)} طالبًا ممن دخلوا كل المهام، ولم يتم ${pt(i.notDone.length)} ممن دخلوا.</p>
          <p><b>من لم يتموا:</b> ${a}</p>
          <p class="repnote">النسبة: ٦٠٪ لأفضل اختبار + ٤٠٪ للنجوم لكل مهمة، وتُحسب المهام غير المكتملة صفرًا. البيانات محفوظة على هذا الجهاز فقط؛ انقلها برمز التصدير من صفحة المعلم.</p>
        </div>
        <footer class="repsign"><span>توقيع ${gt(e.teacherTitle)}: ${gt(e.teacher||"........................")}</span><span>${gt(Jc(e))}: ........................</span><span>التاريخ: ${gt(Fr(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="cprint2">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return Q("#cprint2",this.panel).onclick=()=>this.printAs("print-class"),o}certUrl(t,e,i,s=!1){let r=this.g.save,a=Ri(r.setup),o=new URLSearchParams({school:a.school||"",icon:e,student:r.name||Ur(r.kind),stage:t,curriculum:a.curriculum||"",grade:a.grade||"",stars:String(i),teacherTitle:a.teacherTitle||"",teacher:a.teacher||"",principal:a.principal||"",kind:r.kind==="girl"?"girl":"boy",ts:String(Date.now())});return s&&o.set("embed","1"),new URL("certificate.html?"+o.toString(),location.href).href}showCert(t,e,i,s){let r=this.certUrl(e,i,s,!0),a=this.simple(t,`
      <div class="certframe"><iframe src="${gt(r)}" title="الشهادة" loading="eager"></iframe></div>
      <div class="btnrow noprint"><button class="primary" id="scok">متابعة الإبحار ⛵</button>
      <button class="ghost" id="scprint">🖨️ طباعة الشهادة (A4 أفقي)</button></div>`,"wide");return Q("#scok",this.panel).onclick=()=>this._fin(null),Q("#scprint",this.panel).onclick=()=>{let o=this.panel.querySelector("iframe");try{o.contentWindow.focus(),o.contentWindow.print()}catch{window.open(this.certUrl(e,i,s),"_blank")}},a}stageCertificate(t,e){let i=ue[t];return this.showCert("🎓 شهادة إتمام مهمة",i.title,i.icon,e)}certificate(){let t=this.g.save,e=te.reduce((i,s)=>i+(t.stars[s]||0),0);return this.showCert("🎉 مبارك!","مهام المملكة كاملة","🗼",Math.round(e/te.length))}showPad(t,e="all"){let i=Q("#pad"),s={n:[1,0],ne:[0,0],e:[0,1],se:[0,2],s:[1,2],sw:[2,2],w:[2,1],nw:[2,0]};i.innerHTML=`<div class="padgrid">${Object.keys(s).map(r=>{let[a,o]=s[r],l=t.includes(r),c=e==="all"||r==="n";return`<button class="pd ${qe[r].main?"main":"sub"} ${r}" data-k="${r}" style="grid-column:${a+1};grid-row:${o+1}" ${l?"":"disabled"}>${c?qe[r].name.replace("ال","").replace(" ال"," "):"?"}</button>`}).join("")}<div class="pdc" style="grid-column:2;grid-row:2">🧭</div></div>`,i.classList.remove("hide"),this.hud.classList.add("padon"),i.onclick=r=>{let a=r.target.closest("button.pd");if(!a||a.disabled)return;this.g.audio.sfx.ui();let o=this._padRes;this._padRes=null,o&&o(a.dataset.k)},this._padKeyH=r=>{let o={ArrowUp:"n",KeyW:"n",ArrowDown:"s",KeyS:"s",ArrowRight:"e",KeyD:"e",ArrowLeft:"w",KeyA:"w",KeyE:"ne",KeyQ:"nw",KeyC:"se",KeyZ:"sw"}[r.code];if(!o||!t.includes(o)||this.busy)return;let l=this._padRes;this._padRes=null,l&&l(o)},window.addEventListener("keydown",this._padKeyH)}padWait(){return new Promise(t=>this._padRes=t)}hidePad(){let t=Q("#pad");t&&(t.classList.add("hide"),t.innerHTML="",this._padRes=null,this.hud.classList.remove("padon"),this._padKeyH&&window.removeEventListener("keydown",this._padKeyH),this._padKeyH=null)}sortBins(t,e,i,s){return new Promise(r=>{let a=this.showPanel(`<div class="phead"><span class="ptitle">${gt(this.name(t))}</span><span class="pstep"></span></div>
        <p class="hint">${gt(this.name(s))}</p>
        <div class="pool sortpool">${i.map((u,d)=>`<button class="it" data-k="${d}">${gt(u[0])}</button>`).join("")}</div>
        <div class="bins">${e.map((u,d)=>`<div class="bin" data-b="${d}"><b>${gt(u)}</b><div class="binin"></div></div>`).join("")}</div>`),o=null,l=0,c=0,h=()=>Q(".pstep",a).textContent=`${pt(l)} / ${pt(i.length)}`;h(),Q(".sortpool",a).onclick=u=>{let d=u.target.closest(".it");d&&(a.querySelectorAll(".sortpool .sel").forEach(f=>f.classList.remove("sel")),o=d,d.classList.add("sel"),this.g.audio.sfx.ui())},Q(".bins",a).onclick=u=>{let d=u.target.closest(".bin");if(!d||!o)return;let f=i[+o.dataset.k];if(+d.dataset.b===f[1]){let p=document.createElement("span");p.className="tag",p.textContent=f[0],Q(".binin",d).appendChild(p),o.remove(),o=null,l++,h(),this.g.audio.sfx.correct(),l===i.length&&setTimeout(()=>{this.hidePanel(),r(c)},900)}else c++,this.g.audio.sfx.wrong(),this.toast(`«${f[0]}» ليست من ${e[+d.dataset.b]}`,"bad",2.4),d.classList.remove("shake"),d.offsetWidth,d.classList.add("shake")}})}pack(t,e,i,s){return new Promise(r=>{let a=Ce([...e.map(u=>({t:u,ok:!0})),...i.map(u=>({t:u,ok:!1}))]),o=this.showPanel(`<div class="phead"><span class="ptitle">🎒 ${gt(this.name(t))}</span><span class="pstep"></span></div>
        <p class="hint">${gt(this.name(s))} — ${this.name("{اضغط|اضغطي} ما يناسب الرحلة فقط")}</p>
        <div class="pool packpool">${a.map((u,d)=>`<button class="it" data-k="${d}">${gt(u.t)}</button>`).join("")}</div>
        <div class="bag"><b>🎒 الحقيبة</b><div class="binin"></div></div>`),l=0,c=0,h=()=>Q(".pstep",o).textContent=`${pt(l)} / ${pt(e.length)}`;h(),Q(".packpool",o).onclick=u=>{let d=u.target.closest(".it");if(!d||d.disabled)return;let f=a[+d.dataset.k];if(f.ok){let p=document.createElement("span");p.className="tag",p.textContent=f.t,Q(".bag .binin",o).appendChild(p),d.remove(),l++,h(),this.g.audio.sfx.correct(),l===e.length&&setTimeout(()=>{this.hidePanel(),r(c)},900)}else c++,this.g.audio.sfx.wrong(),d.disabled=!0,d.classList.add("no"),this.toast(`«${f.t}» لا يناسب هذا المناخ`,"bad",2.4)}})}};var td=new Error("stage-abort"),Os=class{constructor(t,e){this.g=t,this.id=e,this.diff=t.save.diff,this.mistakes=0,this.objs=[],this.ups=[],this.orbs=[],this.colliders=[],this.time=0,this.start=null,this._cool={},this.abortP=new Promise((i,s)=>this._abort=s),this.abortP.catch(()=>{}),this.dead=!1}get ui(){return this.g.ui}get P(){return this.g.world.P}get player(){return this.g.player}get sky(){return this.g.sky}get fx(){return this.g.particles}get sfx(){return this.g.audio.sfx}get female(){return this.player.kind==="girl"}lv(t){return ao(t,this.diff)}pick(...t){return t[Math.min(this.diff,t.length-1)]}setup(){}async run(){}abort(){this.dead=!0,this._abort(td)}guard(t){return Promise.race([t,this.abortP])}say(t){return this.guard(this.ui.dialog(ao(t,this.diff)))}async ask(t,e){let i=await this.guard(this.ui.quiz(t,{title:e}));return this.mistakes+=i,i}async order(t,e,i){let s=await this.guard(this.ui.order(t,e,i));return this.mistakes+=Math.min(s,3),s}async match(t,e,i,s){let r=await this.guard(this.ui.match(t,e,i,s));return this.mistakes+=Math.min(r,3),r}cine(t,e,i,s){return this.guard(this.g.cinematic(t,e,i,s))}miss(t,e=null,i=1.6){if(e){if(this._cool[e]>this.time)return!1;this._cool[e]=this.time+i}return this.mistakes++,this.sfx.wrong(),t&&this.ui.toast(t,"bad"),!0}good(t,e,i=16766042){this.sfx.correct(),t&&this.ui.toast(t,"good"),e&&this.fx.burst(e,i,30,5,1.1,.42,5)}pressE(){return!this.ui.busy&&this.g.input.take("interact")}add(t){return this.g.scene.add(t),this.objs.push(t),t}remove(t){if(!t)return;t.parent&&t.parent.remove(t),Up(t);let e=this.objs.indexOf(t);e>=0&&this.objs.splice(e,1);let i=this.orbs.indexOf(t);i>=0&&this.orbs.splice(i,1)}gy(t,e){return Math.max(0,this.g.world.groundAt(t,e))}dist(t,e){let i=this.player.pos;return Math.hypot(i.x-t,i.z-e)}onUpdate(t){return this.ups.push(t),t}offUpdate(t){let e=this.ups.indexOf(t);e>=0&&this.ups.splice(e,1)}until(t){return this.guard(new Promise(e=>{let i=(s,r)=>{let a=t(s,r);a&&(this.offUpdate(i),e(a))};this.onUpdate(i)}))}sleep(t){let e=0;return this.until(i=>(e+=i)>=t)}objective(t,e=""){this.ui.setObjective(t,e)}counter(t){this.ui.setCounter(t)}marker(t,e,i=16766042,s=2.4,r=40){let a=Bc(i,s,r);return a.position.set(t,this.gy(t,e),e),this.add(a)}async goTo(t,e,i,s="",r=8,a=16766042){let o=this.marker(t,e,a);this.objective(i,s),this.g.navTarget={x:t,z:e},await this.until(()=>this.dist(t,e)<r),this.g.navTarget=null,this.remove(o),this.sfx.collect()}orb(t,e,i,s,r,a={},o=.45,l={}){let c=Np(s,o,r,{scale:.8,...l});return c.position.set(t,e,i),Object.assign(c.userData,a,{baseY:e,ph:Math.random()*6}),this.add(c),this.orbs.push(c),c}touching(t,e=5){let i=this.player.pos,s=t.position.x-i.x,r=t.position.z-i.z;return s*s+r*r<e*e}label(t,e,i,s,r={}){let a=rs(t,r);return a.position.set(e,i,s),this.add(a)}ring(t,e,i,s,r=0){let a=[];for(let o=0;o<s;o++){let l=r+o/s*Math.PI*2;a.push({x:t+Math.sin(l)*i,z:e+Math.cos(l)*i,a:l})}return a}randIn(t,e,i,s,r=[],a=2.5){for(let l=0;l<60;l++){let c=Math.random()*Math.PI*2,h=i+Math.random()*(s-i),u=t+Math.sin(c)*h,d=e+Math.cos(c)*h;if(r.some(x=>Math.hypot(x.x-u,x.z-d)<a))continue;let[f,p]=this.g.world.resolve(u,d,.8,this.colliders);if(!(Math.abs(f-u)+Math.abs(p-d)>.01)&&!(this.dist(u,d)<3))return{x:u,z:d}}let o=Math.random()*6.283;return{x:t+Math.sin(o)*s,z:e+Math.cos(o)*s}}enter(t,e){let i=this.dist(t.x,t.z)<e;return()=>{let s=this.dist(t.x,t.z)<e,r=s&&!i;return i=s,r}}yawTo(t,e,i,s){return Math.atan2(i-t,s-e)}update(t,e){this.time+=t;for(let i of this.orbs)i.userData.static||(i.position.y=i.userData.baseY+Math.sin(e*2.2+i.userData.ph)*.16,i.userData.core&&(i.userData.core.rotation.y+=t*1.5));for(let i of this.objs)i.userData.update&&i.userData.update(e,t);if(!this.ui.busy)for(let i of this.ups.slice())i(t,e)}cleanup(){for(let t of this.objs.slice())this.remove(t);this.objs=[],this.orbs=[],this.ups=[],this.ui.setCounter(null),this.ui.setTimer(null),this.ui.setMeter(null)}};var kn=16766042,nh=6280842,vm=15299419,ed=16777215,Mn=(n,t,e)=>new P(n,t,e);function ym(n,t,e,i,{r0:s=30,step:r=22,clear:a=10}={}){let o=[],l=t,c=e,h=null;for(let u=0;u<i;u++){let d=null,f=-1/0;for(let p=0;p<32;p++){let x=p/32*Math.PI*2,m=u===0?s:r,g=l+Math.sin(x)*m,_=c+Math.cos(x)*m,b=n.countryAt(g,_);if(!b||b.land||b.coast>-a||o.some(T=>Math.hypot(T.x-g,T.z-_)<r*.8)||u>0&&Math.hypot(g-t,_-e)<s*.8)continue;let y=(h===null?0:Math.cos(x-h)*10)-Math.abs(b.coast+22)*.25;y>f&&(f=y,d={x:g,z:_,a:x})}if(!d)break;o.push(d),l=d.x,c=d.z,h=d.a}return o}var sh=class extends Os{setup(){let t=Math.floor(ae.n/2);this.h=t,this.cellPos=(i,s)=>({x:ae.x+(i-t)*ae.cell,z:ae.z+(s-t)*ae.cell});let e=this.cellPos(t,t);this.start={x:e.x,z:e.z,yaw:Math.PI}}buildGrid(){let{n:t,cell:e}=ae,i=this.h,s=t/2*e,r=[];for(let c=0;c<=t;c++){let h=-s+c*e;r.push(ae.x+h,.3,ae.z-s,ae.x+h,.3,ae.z+s),r.push(ae.x-s,.3,ae.z+h,ae.x+s,.3,ae.z+h)}let a=new oe;a.setAttribute("position",new Vt(r,3)),this.add(new ys(a,new Zn({color:16643811,transparent:!0,opacity:.55})));let o=new xe;for(let c=0;c<=t;c++)for(let h=0;h<=t;h++)(c+h)%2===0&&o.sphere(.45,c%2?vm:16643811,ae.x-s+c*e,.35,ae.z-s+h*e,1,.7,1,8,6);this.add(o.mesh(Le.smooth));let l=this.diff<2?["n","s","e","w"]:["n"];for(let c of l){let h=qe[c];this.label(h.name,ae.x+h.dx*(s+9),3,ae.z+h.dz*(s+9),{scale:3.2,size:52,bg:"rgba(253,246,227,.95)",border:"#0b6b3a",color:c==="n"?"#b54a36":"#0b5a31"})}}overhead(){let t=this.g,e=new P(ae.x,0,ae.z-6),i=t.camera.aspect<.9,s=new P(ae.x,i?150:96,ae.z+(i?46:58));return this.g.cinematic([t.camera.position.clone(),s],e,1.4,{hold:!0})}async move(t,e){let i=this.ci+t,s=this.cj+e,r=this.cellPos(i,s);this.ci=i,this.cj=s,this.sfx.whoosh(),await this.guard(this.player.glideTo(r.x,r.z,Math.atan2(t,e),.7))}inside(t,e){return t>=0&&e>=0&&t<ae.n&&e<ae.n}async run(){let t=this.player;t.frozen=!0,this.ci=this.h,this.cj=this.h,this.buildGrid(),this.overhead(),await this.say(Xe.compass.intro);let e=this.diff===0?["n","e","s","w"]:Object.keys(qe),i=this.diff===0||this.diff===1?"all":"north";this.ui.showPad(e,i);let s=()=>this.guard(this.ui.padWait()),r=Ce(Nr.commands[this.diff]),a=r.length,o=0;for(;r.length;){let p=r.findIndex(_=>this.inside(this.ci+qe[_].dx,this.cj+qe[_].dz)),x=r.splice(p<0?0:p,1)[0],m=qe[x],g=this.diff===2&&Nr.clues[x]&&Math.random()<.7?Nr.clues[x]:m.name;for(this.counter(`أوامر البوصلة ${pt(o)} / ${pt(a)}`),this.objective(hs(`{أبحر|أبحري} نحو ${g}`,t.kind),"اضغط الاتجاه الصحيح في وردة البوصلة");;){let _=await s();if(_===x)break;this.miss(hs(`هذا ${qe[_].name}. {ابحث|ابحثي} عن ${m.name}!`,t.kind),"cmd"+_,.5),t.shake()}this.inside(this.ci+m.dx,this.cj+m.dz)&&await this.move(m.dx,m.dz),this.good(null,new P(t.pos.x,2,t.pos.z),kn),o++}this.counter(null),this.ui.hidePad(),await this.say(Xe.compass.nav),this.ui.showPad(e,i);let l=new Set,c=(p,x)=>p+","+x,h=Nr.rocks[this.diff],u=Nr.targets[this.diff];for(let p=0;p<200&&l.size<h;p++){let x=Math.floor(Math.random()*ae.n),m=Math.floor(Math.random()*ae.n);Math.max(Math.abs(x-this.ci),Math.abs(m-this.cj))<2||l.add(c(x,m))}let d=new xe;for(let p of l){let[x,m]=p.split(",").map(Number),g=this.cellPos(x,m);d.add(new xa(3.2,0),8219996,g.x,.6,g.z,Math.random(),Math.random(),0,1,.7,1)}l.size&&this.add(d.mesh(Le.flat));let f=(p,x,m,g)=>{let _=[[p,x,0]],b=new Set([c(p,x)]);for(;_.length;){let[y,T,E]=_.shift();if(y===m&&T===g)return E;for(let v of e){let w=y+qe[v].dx,R=T+qe[v].dz;!this.inside(w,R)||l.has(c(w,R))||b.has(c(w,R))||(b.add(c(w,R)),_.push([w,R,E+1]))}}return 1/0};for(let p=0;p<u;p++){let x,m,g=1/0;for(let v=0;v<300&&(x=Math.floor(Math.random()*ae.n),m=Math.floor(Math.random()*ae.n),!(!l.has(c(x,m))&&!(Math.max(Math.abs(x-this.ci),Math.abs(m-this.cj))<3)&&(g=f(this.ci,this.cj,x,m),g<1/0)));v++);if(g===1/0)continue;this.nav={ti:x,tj:m,rocks:l};let _=this.cellPos(x,m),b=this.marker(_.x,_.z,kn,4,26);this.counter(`الرايات ${pt(p)} / ${pt(u)}`);let y=Object.keys(qe).find(v=>qe[v].dx===Math.sign(x-this.ci)&&qe[v].dz===Math.sign(m-this.cj));if(this.diff>0&&e.includes(y))for(this.objective("في أي اتجاه تقع الراية الذهبية من سفينتك؟","اضغط الاتجاه في وردة البوصلة");;){let v=await s();if(v===y){this.good(`صحيح: الراية في ${qe[y].name}`);break}this.miss(`ليس ${qe[v].name}. {انظر|انظري} أين تقع الراية من السفينة.`,"ask"+v,.5)}this.objective(hs("{أوصل|أوصلي} السفينة إلى الراية الذهبية",t.kind),this.diff===0?`الراية في جهة ${y?qe[y].name:""} — {تجنّب|تجنّبي} الصخور`:"تجنّب الصخور واختر أقصر طريق");let T=0,E=!1;for(;this.ci!==x||this.cj!==m;){let v=await s(),w=qe[v],R=this.ci+w.dx,C=this.cj+w.dz;if(!this.inside(R,C)){this.ui.toast("هذه حافة الخريطة! اختر اتجاهًا آخر.","bad"),t.shake();continue}if(l.has(c(R,C))){this.miss("صخرة في الطريق! غيّر الاتجاه.","rock",.3),t.shake();continue}await this.move(w.dx,w.dz),T++,!E&&T>g+3&&(E=!0,this.miss("الطريق طويل! حاول أن تختار أقصر طريق."))}this.remove(b),this.good("وصلت إلى الراية!",new P(t.pos.x,2,t.pos.z),kn),this.fx.fountain(new P(t.pos.x,2,t.pos.z),[kn,ed,nh],80,9)}this.counter(null),this.objective(""),this.ui.hidePad(),this.sfx.win(),await this.say(Xe.compass.after),t.frozen=!1,this.g.endCine()}cleanup(){this.ui.hidePad(),this.player.frozen=!1,super.cleanup()}},rh=class extends Os{setup(){let t=pi.wasat_capital;this.start={x:t.x,z:t.z+6,yaw:Math.PI*.85}}async run(){let t=this.player,e=en.riyadh,i=pi.wasat_capital;this.cine([Mn(i.x,40,i.z),Mn((i.x+e.x)/2,70,(i.z+e.z)/2),Mn(e.x+34,38,e.z+30)],Mn(e.x,10,e.z),8,{hold:!0}),await this.say(Xe.capital.intro),this.g.endCine();let s=im[this.diff],r=Ce(em).slice(0,s),a=ym(this.g.world,t.pos.x,t.pos.z,s),o=r.map((p,x)=>{let m=a[x]||{x:t.pos.x+20*(x+1),z:t.pos.z};return this.orb(m.x,3.2,m.z,kn,"🃏 "+p.t,{card:p},1.1,{size:44,scale:2.2})}),l=0;this.counter(`بطاقات المعالم ${pt(0)} / ${pt(s)}`),this.objective(hs("{أبحر|أبحري} إلى بطاقات المعالم الذهبية {واجمعها|واجمعيها}",t.kind),"اتبع السهم الذهبي"),await this.until(()=>{let p=o.find(x=>x.parent);this.g.navTarget=p?{x:p.position.x,z:p.position.z}:null;for(let x of o){if(!x.parent||!this.touching(x,7))continue;let m=x.userData.card;this.good(null,x.position,kn),this.sfx.collect(),this.remove(x),l++,this.counter(`بطاقات المعالم ${pt(l)} / ${pt(s)}`),this.ui.toast(`🃏 ${m.t}: ${m.f}`,"gold",this.diff===0?6:8)}return l>=s}),this.g.navTarget=null,this.counter(null),this.diff>0&&await this.say(r.map(p=>`«${p.t}»: ${p.f}`)),await this.say(Xe.capital.sort);let c=Zc.items,h=Zc.count[this.diff],u=[...Ce(c.filter(p=>p[1]===0)).slice(0,h/2),...Ce(c.filter(p=>p[1]===1)).slice(0,h/2)],d=await this.guard(this.ui.sortBins("ضع كل مدينة في منطقتها الإدارية",Zc.bins,Ce(u),"اضغط اسم المدينة ثم اضغط منطقتها"));this.mistakes+=Math.min(d,3),await this.say(Xe.capital.citizen);let f=Ce(nm.filter(p=>p.l<=this.diff+1)).slice(0,sm[this.diff]);await this.ask(f,"مواقف المواطنة"),this.sfx.win(),this.fx.fountain(new P(t.pos.x,3,t.pos.z),[kn,nh,ed],140,12),await this.say(Xe.capital.after)}},ah=class extends Os{setup(){let t=pi.wasat_najd;this.start={x:t.x-4,z:t.z,yaw:Math.PI*.75}}async run(){let t=this.player,e=en.qassim,i=en.tuwaiq,s=en.dahna,r=ii.madinah,a=[Mn(r.x+10,60,r.z+10),Mn(e.x-20,55,e.z+40),Mn(i.x-40,52,i.z+20),Mn(s.x-10,50,s.z+40)];this.cine(a,Mn(e.x,8,e.z),16,{hold:!0,lookTo:Mn(i.x+30,8,i.z)}),await this.say(Xe.najd.intro),this.g.endCine();let o=Ce(rm).slice(0,am[this.diff]),l=this.diff<2?o.map(m=>[m.svg,m.name]):o.map(m=>[m.name,m.def]);await this.match(this.diff<2?"طابق كل صورة باسمها":"طابق كل نوع من التضاريس بوصفه",l,this.diff<2?"اختر الصورة ثم اضغط اسمها":"اختر الاسم ثم اضغط وصفه",{htmlLeft:this.diff<2}),await this.say(Xe.najd.climate);let c=this.diff===2?ju:[ju[0]];for(let m of c){let g=this.diff===0?m.good.slice(0,3):m.good,_=this.diff===0?m.bad.slice(0,2):m.bad,b=await this.guard(this.ui.pack(m.title,g,_,m.hint));this.mistakes+=Math.min(b,3)}await this.say(Xe.najd.farm);let[h,u]=jc.counts[this.diff],d=Ce([...Ce(jc.good).slice(0,h).map(m=>({t:m,ok:!0})),...Ce(jc.bad).slice(0,u).map(m=>({t:m,ok:!1}))]),f=ym(this.g.world,t.pos.x,t.pos.z,d.length,{step:18}),p=d.map((m,g)=>{let _=f[g]||{x:t.pos.x-18*(g+1),z:t.pos.z};return this.orb(_.x,3,_.z,kn,m.t,{it:m},1,{size:46,scale:2.2})}),x=0;this.counter(`إنتاج المزارع ${pt(0)} / ${pt(h)}`),this.objective(hs("{اجمع|اجمعي} ما تنتجه مزارع القصيم فقط",t.kind),"اتبع السهم الذهبي، وتجنّب ما ليس من إنتاجها"),await this.until(()=>{let m=p.find(g=>g.parent&&g.userData.it.ok);this.g.navTarget=m?{x:m.position.x,z:m.position.z}:null;for(let g of p){if(!g.parent||!this.touching(g,6.5))continue;let _=g.userData.it;_.ok?(this.good(`✔ ${_.t} من إنتاج المزارع`,g.position,nh),this.remove(g),x++,this.counter(`إنتاج المزارع ${pt(x)} / ${pt(h)}`)):(this.miss(`✘ «${_.t}» ليس من إنتاج مزارع القصيم.`),this.fx.burst(g.position,vm,30,5),this.remove(g))}return x>=h}),this.g.navTarget=null,this.counter(null),this.objective("");for(let m of p)m.parent&&this.remove(m);this.sfx.win(),this.fx.fountain(new P(t.pos.x,3,t.pos.z),[nh,kn,ed],140,12),await this.say(Xe.najd.after)}},oh=class extends Os{setup(){let t=pi.wasat_test;this.start={x:t.x,z:t.z-4,yaw:0}}async run(){let t=tn.sa.light,e=this.g.world.lighthouses.sa;this.cine([new P(t.x+30,e.top+6,t.z-40),new P(t.x+14,e.top+2,t.z-30)],new P(t.x,e.top,t.z),5,{hold:!0}),await this.say(Xe.test.intro),this.g.endCine()}};var Ty={wasat_compass:sh,wasat_capital:rh,wasat_najd:ah,wasat_test:oh},bm=Qt.saveKey,Ey={name:"",kind:"boy",diff:0,quality:null,sound:!0,stars:{},pearls:[],seenIntro:!1,finale:!1,pos:null,setup:{...oo},missions:{},students:[],activeStudentId:null},lh=n=>new Promise(t=>setTimeout(t,n*1e3)),an=new P,zs=new P,Ay=n=>te.filter(t=>ue[t].island===n),ch=class{constructor(){this.mode="boot",this.stage=null,this.cine=null,this.navTarget=null,this.t=0,this.frameN=0,this.saveT=0,this._pendingLight=null,this.fireworks=!1}loadSave(){let t=null;try{t=JSON.parse(localStorage.getItem(bm)||"null")}catch{t=null}let e=Object.assign(JSON.parse(JSON.stringify(Ey)),t||{});e.setup=Ri(e.setup),(!e.missions||typeof e.missions!="object")&&(e.missions={}),e.students=(Array.isArray(e.students)?e.students:[]).map(eh).filter(Boolean);let i=e.students.find(s=>s.id===e.activeStudentId)||e.students[0];i&&(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}));try{let s=um(location.search);s&&(e.setup=s,e.kind=s.studentKind)}catch{}return e}missionRec(t){return this.save.missions[t]||(this.save.missions[t]=Fs()),this.save.missions[t]}syncActiveStudent(){let t=this.save,e=(t.students||[]).find(i=>i.id===t.activeStudentId);e&&Object.assign(e,{kind:t.kind,diff:t.diff,stars:t.stars,pearls:t.pearls,missions:t.missions,seenIntro:t.seenIntro,finale:t.finale,pos:t.pos})}switchStudent(t){let e=this.save;this.syncActiveStudent();let i=(e.students||[]).find(s=>s.id===t);if(!i)return!1;if(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}),this.pearls)for(let s of this.pearls)s.visible=!e.pearls.includes(s.userData.i);return this.persist(),!0}persist(){this.syncActiveStudent();try{localStorage.setItem(bm,JSON.stringify(this.save))}catch{}}async init(){let t=document.getElementById("bootbar"),e=document.getElementById("boottxt"),i=(u,d)=>{t.style.width=Math.round(u*100)+"%",d&&(e.textContent=d)},s=()=>new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0)));i(.05,"تحميل الخطوط العربية…");try{await Promise.race([Promise.all(["900 40px Cairo","700 40px Cairo","400 40px Cairo"].map(u=>document.fonts.load(u,"وطن"))),lh(3)])}catch{}this.save=this.loadSave();let r=matchMedia("(pointer: coarse)").matches;this.save.quality===null&&(this.save.quality=r?0:1);let a=this.save.quality,o=document.getElementById("c");this.renderer=new _c({canvas:o,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});let l=this.renderer;l.shadowMap.enabled=!0,l.shadowMap.type=Es,l.toneMapping=Rs,l.toneMappingExposure=1,this.scene=new la,this.camera=new li(58,1,.5,4e3),this.sky=new Pc(this.scene),this.particles=new Oc(this.scene),this.audio=new $c,this.input=new qc(o),this.ui=new ih(this),this.input.onTouchMode=()=>this.ui.setTouch(),this.input.onJoy=(u,d,f,p,x)=>this.ui.joy(u,d,f,p,x),r&&(this.input.isTouch=!0,this.ui.setTouch()),i(.15,"رسم البحر والدول…"),await s(),this.world=new Wc(this.scene,this.sky,this.particles,{},u=>i(.15+u*.75)),i(.92,"تجهيز السفينة…"),await s(),this.player=new Yc(this,this.save.kind),this.player.teleport(ni.x,ni.z,ni.yaw),this.guide=Qp(),this.scene.add(this.guide);let c=new Ie(4,4,{type:Ge,samples:a>=1?4:0});this.composer=new Sc(l,c),this.composer.addPass(new wc(this.scene,this.camera)),this.bloom=new Pr(new st(256,256),.45,.6,1),this.composer.addPass(this.bloom),this.composer.addPass(new Tc),this.buildPearls(),this.buildSiteMarkers(),this.applySettings(),this.refreshWorld();try{l.compile(this.scene,this.camera)}catch{}i(1,"جاهز!"),this._lw=0,this._lh=0,this.resize(),this.last=performance.now(),requestAnimationFrame(u=>this.frame(u));let h=document.getElementById("boot");h.style.opacity="0",setTimeout(()=>h.remove(),900),window.addEventListener("beforeunload",()=>this.persist()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.persist()}),window.__game=this,this.showMenu()}applySettings(){let t=this.save,e=t.quality,i=window.devicePixelRatio||1;this.renderer.setPixelRatio([Math.min(i,1),Math.min(i,1.5),Math.min(i,2)][e]),this.bloom.enabled=e>=1;let s=[1024,2048,4096][e],r=this.sky.sun.shadow;r.mapSize.x!==s&&(r.mapSize.set(s,s),r.map&&(r.map.dispose(),r.map=null)),this.audio.setEnabled(t.sound),this._lw=0,this.ui.updateProgress()}resize(){let t=this.renderer.domElement,e=Math.max(2,t.clientWidth||innerWidth),i=Math.max(2,t.clientHeight||innerHeight);e===this._lw&&i===this._lh||(this._lw=e,this._lh=i,this.renderer.setSize(e,i,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,i),this.camera.aspect=e/i,this.camera.fov=e/i<.8?72:58,this.camera.clearViewOffset(),this.mode==="menu"&&e>=940?this.camera.setViewOffset(e,i,Math.min(.24*e,255),0,e,i):this.mode==="menu"&&i>=760&&e<700&&this.camera.setViewOffset(e,i,0,i*.335,e,i),this.camera.updateProjectionMatrix(),this.particles.scale.value=i*this.renderer.getPixelRatio()*.9)}isDone(t){return!!this.save.stars[t]}isUnlocked(t){let e=te.indexOf(t);return e===0||this.isDone(t)||this.isDone(te[e-1])}nextStageId(){return te.find(t=>!this.isDone(t))||null}islandDone(t){let e=Ay(t);return e.length>0&&e.every(i=>this.isDone(i))}refreshWorld(){for(let t of Ti){let e=this.islandDone(t.id)&&this._pendingLight!==t.id;this.world.lighthouses[t.id].setLit(e)}this.refreshSiteMarkers(),this.ui.updateProgress()}buildSiteMarkers(){this.siteMarkers={};for(let t of te){let e=pi[t],i=ue[t],s=new Ae,r=Bc(16766042,5,60),a=rs(`${i.icon} ${i.title}`,{scale:2.2});a.position.y=9,s.add(r,a),s.position.set(e.x,.2,e.z),s.userData={m:r,l:a},this.scene.add(s),this.siteMarkers[t]=s}}refreshSiteMarkers(){let t=this.nextStageId();for(let e of te){let i=this.siteMarkers[e],s=this.isDone(e),r=this.isUnlocked(e);i.visible=r&&this.mode!=="stage",i.userData.m.userData.setColor(s?6284186:16766042),i.userData.m.children[2].visible=e===t,i.userData.l.setText(`${ue[e].icon} ${ue[e].title}${s?" "+"★".repeat(this.save.stars[e]):""}`)}}buildPearls(){let t=_n(2024),e=this.world,i=[],s=[...Object.values(pi),Nt.dock];for(let o=0;o<8e3&&i.length<bn.length;o++){let l=ne.cx-ne.size/2+60+t()*(ne.size-120),c=ne.cz-ne.size/2+60+t()*(ne.size-120),h=e.countryAt(l,c);!h||h.coast>-12||h.coast<-90||i.some(u=>Math.hypot(u.x-l,u.z-c)<110)||s.some(u=>Math.hypot(u.x-l,u.z-c)<60)||i.push({x:l,z:c})}let r=new xe;r.cyl(.35,.35,1.3,8376223,0,0,0,10),r.cyl(.14,.2,.5,8376223,0,.85,0,8),r.cyl(.16,.16,.25,9067050,0,1.2,0,8),r.box(.4,.8,.05,16643811,0,0,0);let a=r.geometry();this.pearls=i.map((o,l)=>{let c=new qt(a,Le.smooth);c.scale.setScalar(1.6),c.position.set(o.x,.4,o.z),c.userData.i=l,c.visible=!this.save.pearls.includes(l);let h=rs("✉️",{scale:1.6,plain:!0,size:60});return h.position.y=2.2,c.add(h),this.scene.add(c),c})}updatePearls(t,e){let i=this.player.pos;for(let s of this.pearls){if(!s.visible)continue;s.position.y=.4+Math.sin(e*1.6+s.userData.i)*.25,s.rotation.z=Math.sin(e*1.2+s.userData.i)*.5,s.rotation.y+=t*.5;let r=s.position.x-i.x,a=s.position.z-i.z;r*r+a*a<36&&this.mode==="free"&&(s.visible=!1,this.save.pearls.includes(s.userData.i)||this.save.pearls.push(s.userData.i),this.persist(),this.audio.sfx.collect(),this.particles.burst(s.position,8380608,30,4,1,.4,4),this.ui.toast(`✉️ رسالة زجاجة (${pt(this.save.pearls.length)} / ${pt(bn.length)}): ${bn[s.userData.i]}`,"gold",7),this.ui.updateProgress())}}cinematic(t,e,i,{hold:s=!1,lookTo:r=null}={}){return new Promise(a=>{this.cine&&this.cine.res&&this.cine.res(),t.length<2&&(t=[this.camera.position.clone(),...t]),this.cine={curve:new gr(t),look:e.clone(),lookTo:r?r.clone():null,t:0,dur:i,hold:s,res:a,done:!1}})}endCine(){if(!this.cine)return;let t=this.cine;this.cine=null,t.done||t.res(),this.player.updateCamera(0,this.camera,!0)}updateCine(t){let e=this.cine;e.t+=t;let i=he(e.t/e.dur,0,1),s=i*i*(3-2*i);this.camera.position.copy(e.curve.getPoint(s)),an.copy(e.look),e.lookTo&&an.lerp(e.lookTo,s),this.camera.lookAt(an),i>=1&&!e.done&&(e.done=!0,e.res(),e.hold||(this.cine=null))}previewKind(t){t!==this.player.kind&&this.player.setKind(t)}async showMenu(){this.mode="menu",this._lw=0,this.ui.showHud(!1),this.ui.setObjective(""),this.ui.setPrompt(null),this.ui.setNav(null),this.sky.speed=.04,this.player.teleport(ni.x,ni.z,ni.yaw);let t=await this.ui.mainMenu();this.audio.init();let e=xm(this.save.students,t.name,{kind:t.kind,grade:this.save.setup.grade});if(this.switchStudent(e.student.id),t.fresh){Object.assign(e.student,{stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}),Object.assign(this.save,{stars:e.student.stars,pearls:e.student.pearls,missions:e.student.missions,seenIntro:!1,finale:!1,pos:null});for(let i of this.pearls)i.visible=!0}if(this.save.name=e.student.name,this.save.kind=e.student.kind,this.save.diff=t.diff,this.persist(),this.previewKind(e.student.kind),this.applySettings(),this.sky.speed=.015,this.ui.showHud(!0),this.refreshWorld(),this._lw=0,!this.save.seenIntro)this.player.teleport(ni.x,ni.z,ni.yaw),await this.intro();else{let i=this.save.pos;i&&Number.isFinite(i.x)&&!this.player.blockedAt(i.x,i.z)?this.player.teleport(i.x,i.z,i.yaw):this.player.teleport(ni.x,ni.z,ni.yaw),this.mode="free",this.ui.banner(this.ui.name(`أهلًا بعودتك يا ${this.save.name||Ur(this.save.kind)}!`),"تابع رحلتك")}}async intro(){this.mode="cutscene";let t=this.world.mapTable,e=ni,i=[[t.x+26,18,t.z+22],[t.x+10,13,t.z+6],[t.x+60,140,t.z+40],[ne.cx+120,620,ne.cz+520],[e.x-40,60,e.z+50],[e.x+22,14,e.z+14]].map(r=>new P(...r)),s=this.cinematic(i,new P(t.x,t.y,t.z),26,{hold:!0,lookTo:new P(ne.cx,0,ne.cz-60)});this.ui.banner(Qt.title,Qt.subtitle),await this.ui.dialog(this.ui.lv(Xe.welcome)),await Promise.race([s,lh(.1)]),this.endCine(),this.save.seenIntro=!0,this.persist(),this.mode="free",this.ui.toast(this.input.isTouch?Xe.controlsTouch:Xe.controls,"gold",9)}hudAction(t){if(!(this.mode==="menu"||this.mode==="boot")){if(t==="sound"){this.save.sound=!this.save.sound,this.applySettings(),this.persist();return}this.ui.busy||(t==="pause"?this.openPause():t==="map"?this.openMap():t==="journal"?this.ui.journal():t==="missions"&&this.openMissions())}}async openMissions(){let t=await this.ui.missions(this.mode==="free"&&!this.stage);this.persist(),t&&this.mode==="free"&&!this.stage&&await this.travel(t)}async openPause(){let t=await this.ui.pause();if(t==="map")return this.openMap();if(t==="journal")return this.ui.journal();if(t==="missions"){await this.openMissions();return}if(t==="settings"){await this.ui.settings(),this.persist();return}if(t==="how")return this.ui.howTo();if(t==="menu")return this.stage&&this.quitStage(!0),this.cine&&this.endCine(),this.persist(),this.showMenu()}async openMap(){let t=await this.ui.map();if(t){if(this.stage||this.mode!=="free"){this.ui.toast("أكمل المهمة الحالية أو اخرج منها أولًا","bad");return}await this.travel(t)}}siteSpot(t){let e=pi[t],i=tn[ue[t].island],s=e.x-i.x,r=e.z-i.z,a=Math.hypot(s,r)||1,o=e.x+s/a*16,l=e.z+r/a*16;return{x:o,z:l,yaw:Math.atan2(e.x-o,e.z-l)}}async travel(t){if(this.mode="cutscene",this.audio.sfx.whoosh(),await this.ui.fade(!0,.4),t==="plaza")this.player.teleport(ni.x,ni.z,ni.yaw);else{let e=this.siteSpot(t);this.player.teleport(e.x,e.z,e.yaw)}await this.ui.fade(!1,.4),this.mode="free"}async startStage(t){if(this.stage||this.mode!=="free")return;let e=ue[t],i=new Ty[t](this,t);this.stage=i,this.mode="stage",this.navTarget=null,this.ui.setPrompt(null),this.ui.clearToasts(),this.audio.sfx.whoosh(),await this.ui.fade(!0,.45),this.sky.speed=0,this.sky.setWeather("clear"),i.setup(),this.player.extraColliders=i.colliders;for(let p of i.colliders)p.br===void 0&&(p.br=p.hw!==void 0?Math.hypot(p.hw,p.hd):p.r);let s=this.missionRec(t);s.attempts++,s.lastPlayedAt=Date.now(),s.startedAt||(s.startedAt=s.lastPlayedAt),this._mission={id:t,t0:performance.now(),quizCorrect:0,quizTotal:0},this.persist();let r=i.start||this.siteSpot(t);this.player.teleport(r.x,r.z,r.yaw),this.refreshSiteMarkers(),this.ui.setStage(e.full),await this.ui.fade(!1,.45),this.ui.banner(e.full,e.place);let a=!1;try{await i.run(),i.objective(e.test?e.title:"اختبار المهمة","أجب عن الأسئلة لتحصل على النجوم");let p=om(t,this.save.diff),x=await i.ask(p,e.test?e.title:"اختبار: "+e.title);this._mission&&(this._mission.quizTotal=p.length,this._mission.quizCorrect=p.length-x),a=!0}catch(p){p!==td&&(console.error(p),this.ui.toast("حدث خطأ غير متوقع، أعد المحاولة","bad"))}if(!a){this.recordMission(t,i,!1),this.stage===i&&this.endStage(i);return}let[o,l]=e.thr,c=i.mistakes,h=c<=o?3:c<=l?2:1,u=!this.isDone(t);this.save.stars[t]=Math.max(this.save.stars[t]||0,h),this.recordMission(t,i,!0,h),this.persist();let d=e.island&&this.islandDone(e.island);if(u&&d&&(this._pendingLight=e.island),this.endStage(i),this.mode="cutscene",this.audio.sfx.win(),this.particles.fountain(this.player.pos.clone().setY(3),[16766042,16777215,8380576,748346],140,13),await this.ui.result({id:t,stars:h})==="replay")return this._pendingLight=null,this.refreshWorld(),this.mode="free",this.startStage(t);await this.ui.stageCertificate(t,h),await this.celebrate(t,u&&d)}recordMission(t,e,i,s=0){if(e&&e._recorded)return;e&&(e._recorded=!0);let r=this.missionRec(t),a=Date.now();this._mission&&this._mission.id===t&&(r.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),r.quizCorrect+=this._mission.quizCorrect,r.quizTotal+=this._mission.quizTotal,i&&this._mission.quizTotal&&(!r.bestQuizTotal||this._mission.quizCorrect/this._mission.quizTotal>r.bestQuizCorrect/r.bestQuizTotal)&&(r.bestQuizCorrect=this._mission.quizCorrect,r.bestQuizTotal=this._mission.quizTotal),this._mission=null),r.mistakes+=e?e.mistakes:0,r.lastPlayedAt=a,i&&(r.completions++,r.completedAt=a,r.stars=Math.max(r.stars||0,s),r.bestMistakes=r.bestMistakes===null?e?e.mistakes:0:Math.min(r.bestMistakes,e?e.mistakes:0)),this.persist()}endStage(t){t.cleanup(),this.stage=null,this.mode="free";let e=this.player;e.extraColliders=null,e.frozen=!1,e.speedMul=1,e.anim=null,this.endCine(),this.navTarget=null,this.ui.setStage(null),this.ui.setObjective(""),this.ui.setNav(null),this.ui.setPrompt(null),this.sky.setWeather("clear"),this.sky.animateTo(10,2.5).then(()=>{this.stage||(this.sky.speed=.015)}),this.refreshWorld()}quitStage(t=!1){let e=this.stage;e&&(this.recordMission(e.id,e,!1),e.abort(),this.ui.closeAll(),this.endStage(e),t||this.ui.toast("خرجتَ من المهمة، ويمكنك العودة إليها متى شئت.","gold"))}async celebrate(t,e){if(!e){this.mode="free",this.showNextHint();return}let i=tn[ue[t].island],s=this.world.lighthouses[i.id];this.mode="cutscene",await this.ui.fade(!0,.5),this.sky.setTime(19.6);let r=new P(i.light.x,s.top,i.light.z),a=[];for(let l=0;l<=4;l++){let c=-.6+l*.35;a.push(new P(i.light.x+Math.sin(c)*46,s.top-4+l*2,i.light.z-Math.cos(c)*46))}let o=this.cinematic(a,r,8);await this.ui.fade(!1,.5),await lh(1.2),this._pendingLight=null,this.refreshWorld(),this.audio.sfx.win(),this.particles.fountain(new P(i.light.x,s.top+4,i.light.z),[16766042,16777215,748346],200,14),this.ui.banner(`أضاءت منارة ${i.name}!`,`${pt(te.filter(l=>this.isDone(l)).length)} من ${pt(te.length)} ${Qt.progressUnit}`),await o,this.sky.animateTo(10,3),this.mode="free",te.every(l=>this.isDone(l))&&!this.save.finale?await this.finale():this.showNextHint()}visitTarget(t){if(this.frameN%6!==0&&this._vt!==void 0)return this._vt;let e=this.world.countryAt(t.x,t.z),i=null;if(e&&!e.land&&e.coast>-36){let s=e.key==="sa"?ie.cities.map(a=>({name:a.name,x:a.x,z:a.z,icon:a.kind==="holy"?"🕌":a.kind==="capital"?"🏙️":"🏘️",key:"sa"})):[{name:tn[e.key].capital.name,x:tn[e.key].capital.x,z:tn[e.key].capital.z,icon:tn[e.key].icon,key:e.key,country:tn[e.key].name}],r=1/0;for(let a of s){let o=Math.hypot(a.x-t.x,a.z-t.z);o<r&&(r=o,i=a)}}return this._vt=i,i}async visit(t){this.mode="cutscene",this.audio.sfx.whoosh();let e=Math.max(2,this.world.groundAt(t.x,t.z)),i=this.player.pos,s=Math.atan2(i.x-t.x,i.z-t.z),r=t.key==="sa"&&["مكة المكرمة","المدينة المنورة","الرياض"].includes(t.name)?46:40,a=[this.camera.position.clone(),new P((i.x+t.x)/2,e+70,(i.z+t.z)/2)];for(let c=0;c<=6;c++){let h=s+c*.42;a.push(new P(t.x+Math.sin(h)*r,e+22-c*1.2,t.z+Math.cos(h)*r))}let o=this.cinematic(a,new P(t.x,e+4,t.z),14,{hold:!0}),l=lm[t.name];await this.ui.dialog([`${t.icon} ${t.name}${t.country?" — "+t.country:""}${l?": "+l:""}`]),await Promise.race([o,lh(.1)]),this.endCine(),this.save.visits||(this.save.visits=[]),this.save.visits.includes(t.name)||(this.save.visits.push(t.name),this.persist(),this.ui.toast(`🧭 زرتَ ${pt(this.save.visits.length)} من المدن والعواصم`,"gold",4)),this.mode="free"}showNextHint(){let t=this.nextStageId();t&&this.ui.toast(`التالي: ${ue[t].full} — اتبع السهم الذهبي`,"gold",5)}async finale(){this.mode="cutscene",this.fireworks=!0,await this.ui.dialog(Xe.finale),this.fireworks=!1,this.save.finale=!0,this.persist(),this.mode="free",this.ui.toast("أبحر بين الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام لتجمع كل النجوم!","gold",7)}updateFree(){let t=this.player.pos,e=null,i=16;for(let r of te){let a=pi[r],o=Math.hypot(t.x-a.x,t.z-a.z);o<i&&(i=o,e=r)}if(e){let r=ue[e];if(this.isUnlocked(e)){let a=this.save.stars[e];this.ui.setPrompt(`${r.icon} ${a?"أعد المهمة":"ابدأ المهمة"}: ${r.full}${a?" "+"★".repeat(a):""}`),!this.ui.busy&&this.input.take("interact")&&this.startStage(e)}else{let a=te[te.indexOf(e)-1];this.ui.setPrompt(`🔒 أكمل «${ue[a].title}» أولًا`,!0)}}else{let r=this.visitTarget(t);r?(this.ui.setPrompt(`${r.icon} زيارة ${r.name}${r.country?" — "+r.country:""}`),!this.ui.busy&&this.input.take("interact")&&this.visit(r)):this.ui.setPrompt(null)}let s=this.nextStageId();if(s){let r=ue[s];this.ui.setObjective(`المهمة التالية: ${r.full}`,`أبحر إلى «${r.place}» — اتبع السهم الذهبي`),this.navTarget=pi[s]}else this.ui.setObjective("أضاءت منارة المملكة! 🌟","أبحر إلى الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام"),this.navTarget=null}updateGuide(t,e){let i=this.guide,s=this.player.pos,r=this.player.camYaw;an.set(s.x+Math.cos(r)*2.6-Math.sin(r)*3,7.5+Math.sin(e*2)*.25,s.z-Math.sin(r)*2.6-Math.cos(r)*3);let a=this.navTarget;if(a&&this.mode!=="menu"){let l=a.x-s.x,c=a.z-s.z,h=Math.hypot(l,c);if(h>12){let u=Math.min(4,h*.1);an.x+=l/h*u,an.z+=c/h*u}}i.position.distanceToSquared(an)>900&&i.position.copy(an),i.position.x=ss(i.position.x,an.x,4,t),i.position.y=ss(i.position.y,an.y,4,t),i.position.z=ss(i.position.z,an.z,4,t),i.userData.disc.rotation.z=Math.sin(e*.8)*.1,i.userData.needle.rotation.y=0,i.lookAt(this.camera.position.x,i.position.y,this.camera.position.z),i.userData.disc.rotation.y=-i.rotation.y;let o=this.sky.night;i.userData.light.intensity=2+o*16,i.userData.halo.scale.setScalar(2.4+o*1.4+Math.sin(e*3)*.1)}updateNav(){let t=this.navTarget;if(!t||this.mode==="menu"||this.cine){this.ui.setNav(null);return}let e=this.player.pos,i=t.x-e.x,s=t.z-e.z,r=Math.hypot(i,s);if(r<10){this.ui.setNav(null);return}this.camera.getWorldDirection(zs),zs.y=0,zs.normalize();let a=-zs.z,o=zs.x;this.ui.setNav(Math.atan2(i*a+s*o,i*zs.x+s*zs.z),r)}frame(t){requestAnimationFrame(c=>this.frame(c));let e=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));this.last=t,this.t+=e,this.frameN++;let i=this.t,s=this.ui,r=this.input;this.resize(),r.frame(e),Vu.value=i,Hu.value=i;let a=(this.mode==="free"||this.mode==="stage")&&!this.cine&&!s.busy;this.mode!=="menu"?this.player.update(e,r,a):this.player.syncVisual(e),this.cine?this.world.focus.copy(this.cine.look):this.world.focus.copy(this.player.pos),this.sky.update(e,this.camera,this.world.focus),this.world.update(e,i),this.stage&&this.stage.update(e,i),this.particles.update(e),this.updatePearls(e,i),this.updateGuide(e,i);for(let c in this.siteMarkers){let h=this.siteMarkers[c];h.visible&&h.userData.m.userData.update(i)}if(this.mode==="free"&&this.updateFree(),(this.mode==="free"||this.mode==="stage")&&!s.busy&&!this.cine&&(r.take("pause")?this.openPause():r.take("map")?this.openMap():r.take("journal")&&s.journal()),this.fireworks&&Math.random()<e*3){let c=[16766042,748346,15299419,16777215,8376831],h=tn.sa,u=Math.random()*6.28,d=10+Math.random()*30;this.particles.burst(new P(h.light.x+Math.sin(u)*d,30+Math.random()*18,h.light.z+Math.cos(u)*d),c[Math.floor(Math.random()*c.length)],70,9,1.8,.55,3),this.audio.sfx.pop()}if(this.mode==="menu"){let c=i*.04-.3,h=this.world.mapTable,d=this.camera.aspect<.8?70:Math.max(44,64/this.camera.aspect);this.camera.position.set(h.x+Math.sin(c)*d,26+Math.sin(i*.13)*4,h.z+Math.cos(c)*d),this.camera.lookAt(h.x-20,6,h.z)}else this.cine?this.updateCine(e):this.player.updateCamera(e,this.camera);if(this.world.updateLabels(this.camera.position,this.mode!=="menu"),this.updateNav(),this.mode!=="menu"&&this.frameN%4===0&&s.drawMinimap(),this.mode==="stage"&&this._mission&&this.frameN%300===0){let c=this.missionRec(this._mission.id);c.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),this._mission.t0=performance.now(),c.lastPlayedAt=Date.now(),this.persist()}if(this.mode==="free"&&(this.saveT+=e,this.saveT>6)){this.saveT=0;let c=this.player.pos;this.save.pos={x:+c.x.toFixed(1),z:+c.z.toFixed(1),yaw:+this.player.yaw.toFixed(2)},this.persist()}let o=this.frameN%10===0?this.world.countryAt(this.player.pos.x,this.player.pos.z):null;o&&(this._coast=1-he(-o.coast/80,0,1));let l=this._coast??.5;this.audio.update(e,{night:this.sky.night,coast:Math.max(.5,l),rain:this.sky.rain,high:0}),this.composer.render(e),r.endFrame()}};var Ry=new ch;Ry.init().catch(n=>{console.error(n);let t=document.getElementById("boottxt");t&&(t.textContent="تعذّر تشغيل الرسوم ثلاثية الأبعاد (WebGL) على هذا الجهاز: "+(n&&n.message?n.message:n))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
