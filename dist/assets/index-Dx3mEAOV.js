(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const bl="188",xs={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sf=0,rc=1,rf=2,Ws=1,of=2,Bs=3,Ci=0,Sn=1,cn=2,qi=0,Xs=1,uo=2,oc=3,ac=4,af=5,ms=100,lf=101,cf=102,uf=103,hf=104,ff=200,df=201,pf=202,mf=203,qu=204,Yu=205,gf=206,xf=207,vf=208,_f=209,Mf=210,Sf=211,yf=212,bf=213,wf=214,ba=0,wa=1,Ea=2,Qs=3,Ta=4,Aa=5,Ra=6,Ca=7,Zu=0,Ef=1,Tf=2,di=0,wl=1,El=2,Tl=3,Al=4,Rl=5,Ao=6,Cl=7,Ku=300,Pi=301,Yi=302,eo=303,to=304,vn=1e3,Tn=1001,Pa=1002,Bt=1003,zo=1004,lc=1005,gn=1006,Af=1007,Zi=1008,Ln=1009,Ju=1010,Qu=1011,js=1012,Pl=1013,ii=1014,Dn=1015,jt=1016,Ll=1017,Dl=1018,_s=1020,ju=35902,$u=35899,eh=1021,th=1022,ti=1023,vi=1026,hi=1027,Ro=1028,Nl=1029,Ki=1030,Il=1031,Ul=1033,no=33776,io=33777,so=33778,ro=33779,La=35840,Da=35841,Na=35842,Ia=35843,Ua=36196,Oa=37492,Fa=37496,za=37488,Ba=37489,ho=37490,Ga=37491,ka=37808,Ha=37809,Va=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ka=37816,Ja=37817,Qa=37818,ja=37819,$a=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,fo=36285,ol=36286,Rf=3200,al=0,Cf=1,Ai="",ke="srgb",po="srgb-linear",mo="linear",Pt="srgb",Bo=7680,Pf=519,Lf=512,Df=513,Nf=514,nh=515,If=516,Uf=517,ih=518,sh=519,Of=35044,cc="300 es",qn=2e3,$s=2001;function Ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){const i=er("canvas");return i.style.display="block",i}const uc={};function hc(...i){const e="THREE."+i.shift();console.log(e,...i)}function rh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){const e=i.join(" ");e in uc||(uc[e]=!0,rt(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Gf={[ba]:ba,[Ea]:Ra,[Ta]:Ta,[Qs]:Aa,[wa]:wa,[Ra]:Ea,[Ca]:Ca,[Aa]:Qs};class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const qs=Math.PI/180,tr=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ol(i,e){return(i%e+e)%e}function kf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hf(i,e,t){return i!==e?(t-i)/(e-i):0}function Ys(i,e,t){return(1-t)*i+t*e}function Vf(i,e,t,n){return Ys(i,e,1-Math.exp(-t*n))}function Wf(i,e=1){return e-Math.abs(Ol(i,e*2)-e)}function Xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zf(i,e){return i+Math.random()*(e-i)}function Kf(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(fc=i);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(i){return i*qs}function jf(i){return i*tr}function $f(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ed(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function td(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*h,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Xt={DEG2RAD:qs,RAD2DEG:tr,generateUUID:Qi,clamp:ut,euclideanModulo:Ol,mapLinear:kf,inverseLerp:Hf,lerp:Ys,damp:Vf,pingpong:Wf,smoothstep:Xf,smootherstep:qf,randInt:Yf,randFloat:Zf,randFloatSpread:Kf,seededRandom:Jf,degToRad:Qf,radToDeg:jf,isPowerOfTwo:$f,ceilPowerOfTwo:ed,floorPowerOfTwo:go,setQuaternionFromProperEuler:td,normalize:ah,denormalize:oh},ec=class ec{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let ve=ec;class Li{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==f||c!==h||u!==p){let g=l*f+c*h+u*p+d*v;g<0&&(f=-f,h=-h,p=-p,v=-v,g=-g);let x=1-a;if(g<.9995){const _=Math.acos(g),w=Math.sin(_);x=Math.sin(x*_)/w,a=Math.sin(a*_)/w,l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+v*a}else{l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+v*a;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],f=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),f=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tc=class tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;let G=tc;const Go=new G,dc=new Li,nc=class nc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],v=s[0],g=s[3],x=s[6],_=s[1],w=s[4],S=s[7],E=s[2],T=s[5],m=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*g+a*w+l*T,r[6]=o*x+a*S+l*m,r[1]=c*v+u*_+d*E,r[4]=c*g+u*w+d*T,r[7]=c*x+u*S+d*m,r[2]=f*v+h*_+p*E,r[5]=f*g+h*w+p*T,r[8]=f*x+h*S+p*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,h=c*r-o*l,p=t*d+n*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;let ct=nc;const ko=new ct,pc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}const _t=nd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=er("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sd=0;class zl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ho(s[o].image)):r.push(Ho(s[o]))}else r=Ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let rd=0;const Vo=new G;class rn extends Ni{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=Tn,s=Tn,r=gn,o=Zi,a=ti,l=Ln,c=rn.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Qi(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ku;rn.DEFAULT_ANISOTROPY=1;const ic=class ic{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ut(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(h+1)/2,E=(x+1)/2,T=(u+f)/4,m=(d+v)/4,M=(p+g)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=m/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;let Lt=ic;class od extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lh extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const To=class To{constructor(e,t,n,s,r,o,a,l,c,u,d,f,h,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,f,h,p,v,g)}set(e,t,n,s,r,o,a,l,c,u,d,f,h,p,v,g){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=h,x[7]=p,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,n){const s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),yi.crossVectors(n,Rn),yi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),yi.crossVectors(n,Rn)),yi.normalize(),mr.crossVectors(Rn,yi),s[0]=yi.x,s[4]=mr.x,s[8]=Rn.x,s[1]=yi.y,s[5]=mr.y,s[9]=Rn.y,s[2]=yi.z,s[6]=mr.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],v=n[6],g=n[10],x=n[14],_=n[3],w=n[7],S=n[11],E=n[15],T=s[0],m=s[4],M=s[8],A=s[12],y=s[1],b=s[5],D=s[9],N=s[13],I=s[2],R=s[6],L=s[10],P=s[14],F=s[3],z=s[7],H=s[11],q=s[15];return r[0]=o*T+a*y+l*I+c*F,r[4]=o*m+a*b+l*R+c*z,r[8]=o*M+a*D+l*L+c*H,r[12]=o*A+a*N+l*P+c*q,r[1]=u*T+d*y+f*I+h*F,r[5]=u*m+d*b+f*R+h*z,r[9]=u*M+d*D+f*L+h*H,r[13]=u*A+d*N+f*P+h*q,r[2]=p*T+v*y+g*I+x*F,r[6]=p*m+v*b+g*R+x*z,r[10]=p*M+v*D+g*L+x*H,r[14]=p*A+v*N+g*P+x*q,r[3]=_*T+w*y+S*I+E*F,r[7]=_*m+w*b+S*R+E*z,r[11]=_*M+w*D+S*L+E*H,r[15]=_*A+w*N+S*P+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],g=e[11],x=e[15],_=l*h-c*f,w=a*h-c*d,S=a*f-l*d,E=o*h-c*u,T=o*f-l*u,m=o*d-a*u;return t*(v*_-g*w+x*S)-n*(p*_-g*E+x*T)+s*(p*w-v*E+x*m)-r*(p*S-v*T+g*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],g=e[14],x=e[15],_=t*a-n*o,w=t*l-s*o,S=t*c-r*o,E=n*l-s*a,T=n*c-r*a,m=s*c-r*l,M=u*v-d*p,A=u*g-f*p,y=u*x-h*p,b=d*g-f*v,D=d*x-h*v,N=f*x-h*g,I=_*N-w*D+S*b+E*y-T*A+m*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/I;return e[0]=(a*N-l*D+c*b)*R,e[1]=(s*D-n*N-r*b)*R,e[2]=(v*m-g*T+x*E)*R,e[3]=(f*T-d*m-h*E)*R,e[4]=(l*y-o*N-c*A)*R,e[5]=(t*N-s*y+r*A)*R,e[6]=(g*S-p*m-x*w)*R,e[7]=(u*m-f*S+h*w)*R,e[8]=(o*D-a*y+c*M)*R,e[9]=(n*y-t*D-r*M)*R,e[10]=(p*T-v*S+x*_)*R,e[11]=(d*S-u*T-h*_)*R,e[12]=(a*A-o*b-l*M)*R,e[13]=(t*b-n*A+s*M)*R,e[14]=(v*w-p*E-g*_)*R,e[15]=(u*E-d*w+f*_)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,h=r*u,p=r*d,v=o*u,g=o*d,x=a*d,_=l*c,w=l*u,S=l*d,E=n.x,T=n.y,m=n.z;return s[0]=(1-(v+x))*E,s[1]=(h+S)*E,s[2]=(p-w)*E,s[3]=0,s[4]=(h-S)*T,s[5]=(1-(f+x))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(p+w)*m,s[9]=(g-_)*m,s[10]=(1-(f+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ts.set(s[0],s[1],s[2]).length();const a=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);const c=1/o,u=1/a,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=qn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===qn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===$s)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};To.prototype.isMatrix4=!0;let yt=To;const ts=new G,Gn=new yt,ld=new G(0,0,0),cd=new G(1,1,1),yi=new G,mr=new G,Rn=new G,gc=new yt,xc=new Li;class Di{constructor(e=0,t=0,n=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ud=0;const vc=new G,ns=new Li,oi=new yt,gr=new G,Cs=new G,hd=new G,fd=new Li,_c=new G(1,0,0),Mc=new G(0,1,0),Sc=new G(0,0,1),yc={type:"added"},dd={type:"removed"},is={type:"childadded",child:null},Wo={type:"childremoved",child:null};let Xo=!0,qo=!0;class Tt extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new G,t=new Di,n=new Li,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ct}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Xo,this.matrixWorldAutoUpdate=qo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Cs,gr,this.up):oi.lookAt(gr,Cs,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(oi),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),is.child=e,this.dispatchEvent(is),is.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo=e}}Tt.DEFAULT_UP=new G(0,1,0);class Jt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pd={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Ol(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zo(o,r,e+1/3),this.g=Zo(o,r,e),this.b=Zo(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=ke){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ke){const n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ke){return _t.workingToColorSpace(pn.copy(this),e),Math.round(ut(pn.r*255,0,255))*65536+Math.round(ut(pn.g*255,0,255))*256+Math.round(ut(pn.b*255,0,255))}getHexString(e=ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=ke){_t.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Gi),kn.s===0&&(kn.h=Gi.h),Gi.s===0&&(Gi.h=kn.h);const n=Ys(kn.h,Gi.h,t),s=Ys(kn.s,Gi.s,t),r=Ys(kn.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new xe;xe.NAMES=ch;class Gl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Gl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bc extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Hn=new G,ai=new G,Ko=new G,li=new G,ss=new G,rs=new G,wc=new G,Jo=new G,Qo=new G,jo=new G,$o=new Lt,ea=new Lt,ta=new Lt;class Ri{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ai.subVectors(n,t),Ko.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(ai),l=Hn.dot(Ko),c=ai.dot(ai),u=ai.dot(Ko),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $o.setScalar(0),ea.setScalar(0),ta.setScalar(0),$o.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(ea,r.y),o.addScaledVector(ta,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ai.subVectors(e,t),Hn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Hn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ri.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ss.subVectors(s,n),rs.subVectors(r,n),Jo.subVectors(e,n);const l=ss.dot(Jo),c=rs.dot(Jo);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,s);const u=ss.dot(Qo),d=rs.dot(Qo);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ss,o);jo.subVectors(e,r);const h=ss.dot(jo),p=rs.dot(jo);if(p>=0&&h<=p)return t.copy(r);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(rs,a);const g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return wc.subVectors(r,s),a=(d-u)/(d-u+(h-p)),t.copy(s).addScaledVector(wc,a);const x=1/(g+v+f);return o=v*x,a=f*x,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ps),vr.subVectors(this.max,Ps),os.subVectors(e.a,Ps),as.subVectors(e.b,Ps),ls.subVectors(e.c,Ps),!na(md,os,as,ls,vr)))return!1;bi.subVectors(as,os),wi.subVectors(ls,as),ki.subVectors(os,ls);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ki.y,ki.x,0];return na(t,os,as,ls,vr)?(_r.crossVectors(bi,wi),t=[_r.x,_r.y,_r.z],na(t,os,as,ls,vr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ci=[new G,new G,new G,new G,new G,new G,new G,new G],Vn=new G,xr=new ji,os=new G,as=new G,ls=new G,bi=new G,wi=new G,ki=new G,Ps=new G,vr=new G,_r=new G,Hi=new G,md=[1,0,0,0,1,0,0,0,1];function na(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);const a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Zt=new G,Mr=new ve;let gd=0;class Vt extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?Fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}}class uh extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hh extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const xd=new ji,Ls=new G,ia=new G;class Es{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(ia)),this.expandByPoint(Ls.copy(e.center).sub(ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vd=0;const In=new yt,sa=new Tt,cs=new G,Cn=new ji,Ds=new ji,Jn=new G,Sr=new G,yr=new G;class At extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?hh:uh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,Cn.min),yr.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Sr),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Sr.addVectors(Cn.min,Ds.min),yr.addVectors(Cn.max,Ds.max),Cn.expandByPoint(Sr),Cn.expandByPoint(yr)):(Cn.expandByPoint(Ds.min),Cn.expandByPoint(Ds.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Jn.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Jn.add(cs)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new G,l[A]=new G;const u=new G,d=new G,f=new G,h=new ve,p=new ve,v=new ve,g=new G,x=new G;function _(A,y,b){c[A]=c[y]=c[b]=1,u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),v.fromBufferAttribute(r,b),d.sub(u),f.sub(u),p.sub(h),v.sub(h);const D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(D),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(D),a[A].add(g),a[y].add(g),a[b].add(g),l[A].add(x),l[y].add(x),l[b].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,y=w.length;A<y;++A){const b=w[A],D=b.start,N=b.count;for(let I=D,R=Math.min(e.count,D+N);I<R;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new G,E=new G,T=new G,m=new G;function M(A){T.fromBufferAttribute(s,A),m.copy(T);const y=a[A];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),E.crossVectors(m,y);const D=E.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,y=n.count;A<y;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let x=0;x<u;x++)f[p++]=c[h++]}return new Vt(f,u,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ra=new G,_d=new G,Md=new ct;class $n{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ra.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ra),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Md.getNormalMatrix(e),s=this.coplanarPoint(ra).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sd=0;class Ts extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Xs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ui=new G,oa=new G,br=new G,wr=new G;class Co{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oa.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(oa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(br),a=wr.dot(this.direction),l=-wr.dot(br),c=wr.lengthSq(),u=Math.abs(1-o*o);let d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=r*u,d>=0)if(f>=-p)if(f<=p){const v=1/u;d*=v,f*=v,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oa).addScaledVector(br,f),h}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,x=n.x-o.x,_=n.y-o.y,w=n.z-o.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(u);let m,M,A,y,b,D,N,I,R,L,P,F;if(S>=E&&S>=T?(A=l,D=d,R=p,F=x,l>=0?(m=c,M=u,y=f,b=h,N=v,I=g,L=_,P=w):(m=u,M=c,y=h,b=f,N=g,I=v,L=w,P=_)):E>=T?(A=c,D=f,R=v,F=_,c>=0?(m=u,M=l,y=h,b=d,N=g,I=p,L=w,P=x):(m=l,M=u,y=d,b=h,N=p,I=g,L=x,P=w)):(A=u,D=h,R=g,F=w,u>=0?(m=l,M=c,y=d,b=f,N=p,I=v,L=x,P=_):(m=c,M=l,y=f,b=d,N=v,I=p,L=_,P=x)),A===0)return null;const z=m/A,H=M/A,q=1/A,X=y-z*D,ue=b-H*D,Z=N-z*R,ee=I-H*R,Y=L-z*F,de=P-H*F,$=Y*ee-de*Z,ie=X*de-ue*Y,Ne=Z*ue-ee*X;if(s){if($<0||ie<0||Ne<0)return null}else if(($<0||ie<0||Ne<0)&&($>0||ie>0||Ne>0))return null;const be=$+ie+Ne;if(be===0)return null;const Fe=q*($*D+ie*R+Ne*F);return(be>0?Fe<0:Fe>0)?null:this.at(Fe/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ii extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ec=new yt,Vi=new Co,Er=new Es,Tc=new G,Tr=new G,Ar=new G,Rr=new G,Ac=new G,Rc=new G,Cc=new G,Cr=new ve,Pr=new ve,Lr=new ve,aa=new Lt,Dr=new Lt,Pc=new G,Nr=new G;class Je extends Tt{constructor(e=new At,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){Dr.setScalar(0);for(let c=0,u=o.length;c<u;c++){const d=l[c];d!==0&&(aa.fromBufferAttribute(o[c],t),a?Dr.addScaledVector(aa,d):Dr.addScaledVector(aa.sub(n),d))}n.add(Dr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Er.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Er,Tc)===null||Vi.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(Ec.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],x=o[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let S=_,E=w;S<E;S+=3){const T=a.getX(S),m=a.getX(S+1),M=a.getX(S+2);s=Ir(this,x,e,n,c,u,d,T,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=p,x=v;g<x;g+=3){const _=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=Ir(this,o,e,n,c,u,d,_,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],x=o[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let S=_,E=w;S<E;S+=3){const T=S,m=S+1,M=S+2;s=Ir(this,x,e,n,c,u,d,T,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=p,x=v;g<x;g+=3){const _=g,w=g+1,S=g+2;s=Ir(this,o,e,n,c,u,d,_,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function yd(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ci,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:i}}function Ir(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tr),i.getVertexAttribute("position",l,Ar),i.getVertexAttribute("position",c,Rr);const u=yd(i,e,t,n,Tr,Ar,Rr,Pc);if(u){const d=new G;Ri.getBarycoord(Pc,Tr,Ar,Rr,d),s&&(i.getVertexAttribute("uv",a,Cr),i.getVertexAttribute("uv",l,Pr),i.getVertexAttribute("uv",c,Lr),u.uv=new ve().addScaledVector(Cr,d.x).addScaledVector(Pr,d.y).addScaledVector(Lr,d.z)),r&&(i.getVertexAttribute("uv1",a,Cr),i.getVertexAttribute("uv1",l,Pr),i.getVertexAttribute("uv1",c,Lr),u.uv1=new ve().addScaledVector(Cr,d.x).addScaledVector(Pr,d.y).addScaledVector(Lr,d.z)),o&&(i.getVertexAttribute("normal",a,Ac),i.getVertexAttribute("normal",l,Rc),i.getVertexAttribute("normal",c,Cc),u.normal=new G().addScaledVector(Ac,d.x).addScaledVector(Rc,d.y).addScaledVector(Cc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new G,materialIndex:0};Ri.getNormal(Tr,Ar,Rr,f.normal),u.face=f,u.barycoord=d}return u}class fh extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bt,u=Bt,d,f){super(null,o,a,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lc extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new yt,Dc=new yt,Ur=[],Nc=new ji,bd=new yt,Ns=new Je,Is=new Es;class zt extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Nc.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Nc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Is.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Dc.multiplyMatrices(n,us),Ns.matrixWorld=Dc,Ns.raycast(e,Ur);for(let o=0,a=Ur.length;o<a;o++){const l=Ur[o];l.instanceId=r,l.object=this,t.push(l)}Ur.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fh(new Float32Array(s*this.count),s,this.count,Ro,Dn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Wi=new Es,wd=new ve(.5,.5),Or=new G;class nr{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],v=r[9],g=r[10],x=r[11],_=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,h-u,x-p,E-_).normalize(),s[1].setComponents(c+o,h+u,x+p,E+_).normalize(),s[2].setComponents(c+a,h+d,x+v,E+w).normalize(),s[3].setComponents(c-a,h-d,x-v,E-w).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,h-f,x-g,E-S).normalize();else if(s[4].setComponents(c-l,h-f,x-g,E-S).normalize(),t===qn)s[5].setComponents(c+l,h+f,x+g,E+S).normalize();else if(t===$s)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=wd.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ic=new yt;class kl{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new nr),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new kl().copy(this)}}class dh extends Ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xo=new G,vo=new G,Uc=new yt,Us=new Co,Fr=new Es,la=new G,Oc=new G;class Ed extends Tt{constructor(e=new At,t=new dh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xo.fromBufferAttribute(t,s-1),vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xo.distanceTo(vo);e.setAttribute("lineDistance",new st(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,e.ray.intersectsSphere(Fr)===!1)return;Uc.copy(s).invert(),Us.copy(e.ray).applyMatrix4(Uc);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,g=p-1;v<g;v+=c){const x=u.getX(v),_=u.getX(v+1),w=zr(this,e,Us,l,x,_,v);w&&t.push(w)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(h),x=zr(this,e,Us,l,v,g,p-1);x&&t.push(x)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,g=p-1;v<g;v+=c){const x=zr(this,e,Us,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){const v=zr(this,e,Us,l,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zr(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(xo.fromBufferAttribute(a,s),vo.fromBufferAttribute(a,r),t.distanceSqToSegment(xo,vo,la,Oc)>n)return;la.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(la);if(!(c<e.near||c>e.far))return{distance:c,point:Oc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class ph extends rn{constructor(e=[],t=Pi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zn extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi extends rn{constructor(e,t,n=ii,s,r,o,a=Bt,l=Bt,c,u=vi,d=1){if(u!==vi&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mh extends mi{constructor(e,t=ii,n=Pi,s,r,o=Bt,a=Bt,l,c=vi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gh extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lt extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function p(v,g,x,_,w,S,E,T,m,M,A){const y=S/m,b=E/M,D=S/2,N=E/2,I=T/2,R=m+1,L=M+1;let P=0,F=0;const z=new G;for(let H=0;H<L;H++){const q=H*b-N;for(let X=0;X<R;X++){const ue=X*y-D;z[v]=ue*_,z[g]=q*w,z[x]=I,c.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[x]=T>0?1:-1,u.push(z.x,z.y,z.z),d.push(X/m),d.push(1-H/M),P+=1}}for(let H=0;H<M;H++)for(let q=0;q<m;q++){const X=f+q+R*H,ue=f+q+R*(H+1),Z=f+(q+1)+R*(H+1),ee=f+(q+1)+R*H;l.push(X,ue,ee),l.push(ue,Z,ee),F+=6}a.addGroup(h,F,A),h+=F,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ft extends At{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],h=[];let p=0;const v=[],g=n/2;let x=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(h,2));function _(){const S=new G,E=new G;let T=0;const m=(t-e)/n;for(let M=0;M<=r;M++){const A=[],y=M/r,b=y*(t-e)+e;for(let D=0;D<=s;D++){const N=D/s,I=N*l+a,R=Math.sin(I),L=Math.cos(I);E.x=b*R,E.y=-y*n+g,E.z=b*L,d.push(E.x,E.y,E.z),S.set(R,m,L).normalize(),f.push(S.x,S.y,S.z),h.push(N,1-y),A.push(p++)}v.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){const y=v[A][M],b=v[A+1][M],D=v[A+1][M+1],N=v[A][M+1];(e>0||A!==0)&&(u.push(y,b,N),T+=3),(t>0||A!==r-1)&&(u.push(b,D,N),T+=3)}c.addGroup(x,T,0),x+=T}function w(S){const E=p,T=new ve,m=new G;let M=0;const A=S===!0?e:t,y=S===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*y,0),f.push(0,y,0),h.push(.5,.5),p++;const b=p;for(let D=0;D<=s;D++){const I=D/s*l+a,R=Math.cos(I),L=Math.sin(I);m.x=A*L,m.y=g*y,m.z=A*R,d.push(m.x,m.y,m.z),f.push(0,y,0),T.x=R*.5+.5,T.y=L*.5*y+.5,h.push(T.x,T.y),p++}for(let D=0;D<s;D++){const N=E+D,I=b+D;S===!0?u.push(I,I+1,N):u.push(I+1,I,N),M+=3}c.addGroup(x,M,S===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fr extends ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new fr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Po extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const w=new G,S=new G,E=new G;for(let T=0;T<t.length;T+=3)h(t[T+0],w),h(t[T+1],S),h(t[T+2],E),l(w,S,E,_)}function l(_,w,S,E){const T=E+1,m=[];for(let M=0;M<=T;M++){m[M]=[];const A=_.clone().lerp(S,M/T),y=w.clone().lerp(S,M/T),b=T-M;for(let D=0;D<=b;D++)D===0&&M===T?m[M][D]=A:m[M][D]=A.clone().lerp(y,D/b)}for(let M=0;M<T;M++)for(let A=0;A<2*(T-M)-1;A++){const y=Math.floor(A/2);A%2===0?(f(m[M][y+1]),f(m[M+1][y]),f(m[M][y])):(f(m[M][y+1]),f(m[M+1][y+1]),f(m[M+1][y]))}}function c(_){const w=new G;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(_),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){const _=new G;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const S=g(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;o.push(S,1-E)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){const w=o[_+0],S=o[_+2],E=o[_+4],T=Math.max(w,S,E),m=Math.min(w,S,E);T>.9&&m<.1&&(w<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function h(_,w){const S=_*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function p(){const _=new G,w=new G,S=new G,E=new G,T=new ve,m=new ve,M=new ve;for(let A=0,y=0;A<r.length;A+=9,y+=6){_.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),T.set(o[y+0],o[y+1]),m.set(o[y+2],o[y+3]),M.set(o[y+4],o[y+5]),E.copy(_).add(w).add(S).divideScalar(3);const b=g(E);v(T,y+0,_,b),v(m,y+2,w,b),v(M,y+4,S,b)}}function v(_,w,S,E){E<0&&_.x===1&&(o[w]=_.x-1),S.x===0&&S.z===0&&(o[w]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.vertices,e.indices,e.radius,e.detail)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,s=[],r=[],o=[],a=new G,l=new yt;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ut(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ut(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hl extends ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Td extends Hl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,s(o,a,f,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Fc=new G,zc=new G,ca=new Vl,ua=new Vl,ha=new Vl;class Ad extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),c=zc);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ca.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,v,g),ua.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,v,g),ha.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),ua.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),ha.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(ca.calc(l),ua.calc(l),ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Rd(i,e){const t=1-i;return t*t*e}function Cd(i,e){return 2*(1-i)*i*e}function Pd(i,e){return i*i*e}function Zs(i,e,t,n){return Rd(i,e)+Cd(i,t)+Pd(i,n)}function Ld(i,e){const t=1-i;return t*t*t*e}function Dd(i,e){const t=1-i;return 3*t*t*i*e}function Nd(i,e){return 3*(1-i)*i*i*e}function Id(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Ld(i,e)+Dd(i,t)+Nd(i,n)+Id(i,s)}class xh extends ri{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ud extends ri{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y),Ks(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vh extends ri{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Od extends ri{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _h extends ri{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fd extends ri{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y),Zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mh extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,l.x,c.x,u.x,d.x),Bc(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var ll=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:Ad,CubicBezierCurve:xh,CubicBezierCurve3:Ud,EllipseCurve:Hl,LineCurve:vh,LineCurve3:Od,QuadraticBezierCurve:_h,QuadraticBezierCurve3:Fd,SplineCurve:Mh});class zd extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class cl extends zd{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vh(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new _h(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new xh(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Mh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Hl(e,t,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class si extends cl{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new cl().fromJSON(s))}return this}}function Bd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Sh(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let f=t;f<s;f+=t){const h=i[f],p=i[f+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return ir(r,o,t,a,l,c,0),o}function Sh(i,e,t,n,s){let r;if(s===tp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gc(o/n|0,i[o],i[o+1],r);return r&&Ms(r,r.next)&&(rr(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||kt(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?kd(i,n,s,r):Gd(i)){e.push(l.i,i.i,c.i),rr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hd(Ji(i),e),ir(i,e,t,n,s,r,2)):o===2&&Vd(i,e,t,n,s,r):ir(Ji(i),e,t,n,s,r,1);break}}}function Gd(i){const e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),h=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Gs(s,a,r,l,o,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,f=o.y,h=Math.min(a,l,c),p=Math.min(u,d,f),v=Math.max(a,l,c),g=Math.max(u,d,f),x=ul(h,p,e,t,n),_=ul(v,g,e,t,n);let w=i.prevZ,S=i.nextZ;for(;w&&w.z>=x&&S&&S.z<=_;){if(w.x>=h&&w.x<=v&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,l,d,c,f,w.x,w.y)&&kt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=h&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Gs(a,u,l,d,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=x;){if(w.x>=h&&w.x<=v&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,l,d,c,f,w.x,w.y)&&kt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=_;){if(S.x>=h&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Gs(a,u,l,d,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Hd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ms(n,s)&&bh(n,t,t.next,s)&&sr(n,s)&&sr(s,n)&&(e.push(n.i,t.i,s.i),rr(t),rr(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Vd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jd(o,a)){let l=wh(o,a);o=Ji(o,o.next),l=Ji(l,l.next),ir(o,e,t,n,s,r,0),ir(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Sh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qd(c))}s.sort(Xd);for(let r=0;r<s.length;r++)t=qd(s[r],t);return t}function Xd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qd(i,e){const t=Yd(i,e);if(!t)return e;const n=wh(t,i);return Ji(n,n.next),Ji(t,t.next)}function Yd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);sr(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Zd(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Zd(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Kd(i,e,t,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ul(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Gs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yh(i,e,t,n,s,r,o,a)}function jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$d(i,e)&&(sr(i,e)&&sr(e,i)&&ep(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Ms(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function bh(i,e,t,n){const s=Gr(kt(i,e,t)),r=Gr(kt(i,e,n)),o=Gr(kt(t,n,i)),a=Gr(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Br(i,t,e)||r===0&&Br(i,n,e)||o===0&&Br(t,i,n)||a===0&&Br(t,e,n))}function Br(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gr(i){return i>0?1:i<0?-1:0}function $d(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sr(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function ep(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wh(i,e){const t=hl(i.i,i.x,i.y),n=hl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gc(i,e,t,n){const s=hl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class np{static triangulate(e,t,n=2){return Bd(e,t,n)}}class fi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];kc(e),Hc(n,e);let o=e.length;t.forEach(kc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hc(n,t[l]);const a=np.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function kc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class gi extends At{constructor(e=new si([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ip;let w,S=!1,E,T,m,M;if(x){w=x.getSpacedPoints(u),S=!0,f=!1;const Q=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,Q),T=new G,m=new G,M=new G}f||(g=0,h=0,p=0,v=0);const A=a.extractPoints(c);let y=A.shape;const b=A.holes;!fi.isClockWise(y)&&(y=y.reverse());for(let Q=0,ce=b.length;Q<ce;Q++){const pe=b[Q];fi.isClockWise(pe)&&(b[Q]=pe.reverse())}function N(Q){const pe=10000000000000001e-36;let Ae=Q[0];for(let ye=1;ye<=Q.length;ye++){const je=ye%Q.length,Ie=Q[je],tt=Ie.x-Ae.x,he=Ie.y-Ae.y,fe=tt*tt+he*he,B=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Ae.x),Math.abs(Ae.y)),Le=pe*B*B;if(fe<=Le){Q.splice(je,1),ye--;continue}Ae=Ie}}N(y),b.forEach(N);const I=b.length,R=y;for(let Q=0;Q<I;Q++){const ce=b[Q];y=y.concat(ce)}function L(Q,ce,pe){return ce||Et("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ce,pe)}const P=y.length;function F(Q,ce,pe){let Ae,ye,je;const Ie=Q.x-ce.x,tt=Q.y-ce.y,he=pe.x-Q.x,fe=pe.y-Q.y,B=Ie*Ie+tt*tt,Le=Ie*fe-tt*he;if(Math.abs(Le)>Number.EPSILON){const Pe=Math.sqrt(B),Ge=Math.sqrt(he*he+fe*fe),me=ce.x-tt/Pe,Ue=ce.y+Ie/Pe,Me=pe.x-fe/Ge,Ke=pe.y+he/Ge,O=((Me-me)*fe-(Ke-Ue)*he)/(Ie*fe-tt*he);Ae=me+Ie*O-Q.x,ye=Ue+tt*O-Q.y;const C=Ae*Ae+ye*ye;if(C<=2)return new ve(Ae,ye);je=Math.sqrt(C/2)}else{let Pe=!1;Ie>Number.EPSILON?he>Number.EPSILON&&(Pe=!0):Ie<-Number.EPSILON?he<-Number.EPSILON&&(Pe=!0):Math.sign(tt)===Math.sign(fe)&&(Pe=!0),Pe?(Ae=-tt,ye=Ie,je=Math.sqrt(B)):(Ae=Ie,ye=tt,je=Math.sqrt(B/2))}return new ve(Ae/je,ye/je)}const z=[];for(let Q=0,ce=R.length,pe=ce-1,Ae=Q+1;Q<ce;Q++,pe++,Ae++)pe===ce&&(pe=0),Ae===ce&&(Ae=0),z[Q]=F(R[Q],R[pe],R[Ae]);const H=[];let q,X=z.concat();for(let Q=0,ce=I;Q<ce;Q++){const pe=b[Q];q=[];for(let Ae=0,ye=pe.length,je=ye-1,Ie=Ae+1;Ae<ye;Ae++,je++,Ie++)je===ye&&(je=0),Ie===ye&&(Ie=0),q[Ae]=F(pe[Ae],pe[je],pe[Ie]);H.push(q),X=X.concat(q)}let ue;if(g===0)ue=fi.triangulateShape(R,b);else{const Q=[],ce=[];for(let pe=0;pe<g;pe++){const Ae=pe/g,ye=h*Math.cos(Ae*Math.PI/2),je=p*Math.sin(Ae*Math.PI/2)+v;for(let Ie=0,tt=R.length;Ie<tt;Ie++){const he=L(R[Ie],z[Ie],je);ie(he.x,he.y,-ye),Ae===0&&Q.push(he)}for(let Ie=0,tt=I;Ie<tt;Ie++){const he=b[Ie];q=H[Ie];const fe=[];for(let B=0,Le=he.length;B<Le;B++){const Pe=L(he[B],q[B],je);ie(Pe.x,Pe.y,-ye),Ae===0&&fe.push(Pe)}Ae===0&&ce.push(fe)}}ue=fi.triangulateShape(Q,ce)}const Z=ue.length,ee=p+v;for(let Q=0;Q<P;Q++){const ce=f?L(y[Q],X[Q],ee):y[Q];S?(m.copy(E.normals[0]).multiplyScalar(ce.x),T.copy(E.binormals[0]).multiplyScalar(ce.y),M.copy(w[0]).add(m).add(T),ie(M.x,M.y,M.z)):ie(ce.x,ce.y,0)}for(let Q=1;Q<=u;Q++)for(let ce=0;ce<P;ce++){const pe=f?L(y[ce],X[ce],ee):y[ce];S?(m.copy(E.normals[Q]).multiplyScalar(pe.x),T.copy(E.binormals[Q]).multiplyScalar(pe.y),M.copy(w[Q]).add(m).add(T),ie(M.x,M.y,M.z)):ie(pe.x,pe.y,d/u*Q)}for(let Q=g-1;Q>=0;Q--){const ce=Q/g,pe=h*Math.cos(ce*Math.PI/2),Ae=p*Math.sin(ce*Math.PI/2)+v;for(let ye=0,je=R.length;ye<je;ye++){const Ie=L(R[ye],z[ye],Ae);ie(Ie.x,Ie.y,d+pe)}for(let ye=0,je=b.length;ye<je;ye++){const Ie=b[ye];q=H[ye];for(let tt=0,he=Ie.length;tt<he;tt++){const fe=L(Ie[tt],q[tt],Ae);S?ie(fe.x,fe.y+w[u-1].y,w[u-1].x+pe):ie(fe.x,fe.y,d+pe)}}}Y(),de();function Y(){const Q=s.length/3;if(f){let ce=0,pe=P*ce;for(let Ae=0;Ae<Z;Ae++){const ye=ue[Ae];Ne(ye[2]+pe,ye[1]+pe,ye[0]+pe)}ce=u+g*2,pe=P*ce;for(let Ae=0;Ae<Z;Ae++){const ye=ue[Ae];Ne(ye[0]+pe,ye[1]+pe,ye[2]+pe)}}else{for(let ce=0;ce<Z;ce++){const pe=ue[ce];Ne(pe[2],pe[1],pe[0])}for(let ce=0;ce<Z;ce++){const pe=ue[ce];Ne(pe[0]+P*u,pe[1]+P*u,pe[2]+P*u)}}n.addGroup(Q,s.length/3-Q,0)}function de(){const Q=s.length/3;let ce=0;$(R,ce),ce+=R.length;for(let pe=0,Ae=b.length;pe<Ae;pe++){const ye=b[pe];$(ye,ce),ce+=ye.length}n.addGroup(Q,s.length/3-Q,1)}function $(Q,ce){let pe=Q.length;for(;--pe>=0;){const Ae=pe;let ye=pe-1;ye<0&&(ye=Q.length-1);for(let je=0,Ie=u+g*2;je<Ie;je++){const tt=P*je,he=P*(je+1),fe=ce+Ae+tt,B=ce+ye+tt,Le=ce+ye+he,Pe=ce+Ae+he;be(fe,B,Le,Pe)}}}function ie(Q,ce,pe){l.push(Q),l.push(ce),l.push(pe)}function Ne(Q,ce,pe){Fe(Q),Fe(ce),Fe(pe);const Ae=s.length/3,ye=_.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);Ze(ye[0]),Ze(ye[1]),Ze(ye[2])}function be(Q,ce,pe,Ae){Fe(Q),Fe(ce),Fe(Ae),Fe(ce),Fe(pe),Fe(Ae);const ye=s.length/3,je=_.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);Ze(je[0]),Ze(je[1]),Ze(je[3]),Ze(je[1]),Ze(je[2]),Ze(je[3])}function Fe(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Ze(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ll[s.type]().fromJSON(s)),new gi(n,e.options)}}const ip={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[s*3],h=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-d),new ve(f,1-p),new ve(v,1-x)]:[new ve(a,1-l),new ve(u,1-d),new ve(h,1-p),new ve(g,1-x)]}};function sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class mn extends Po{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mn(e.radius,e.detail)}}class _i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],v=[],g=[];for(let x=0;x<u;x++){const _=x*f-o;for(let w=0;w<c;w++){const S=w*d-r;p.push(S,-_,0),v.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){const w=_+c*x,S=_+c*(x+1),E=_+1+c*(x+1),T=_+1+c*x;h.push(w,S,T),h.push(S,E,T)}this.setIndex(h),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lo extends At{constructor(e=new si([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function c(u){const d=s.length/3,f=u.extractPoints(t);let h=f.shape;const p=f.holes;fi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,x=p.length;g<x;g++){const _=p[g];fi.isClockWise(_)===!0&&(p[g]=_.reverse())}const v=fi.triangulateShape(h,p);for(let g=0,x=p.length;g<x;g++){const _=p[g];h=h.concat(_)}for(let g=0,x=h.length;g<x;g++){const _=h[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,x=v.length;g<x;g++){const _=v[g],w=_[0]+d,S=_[1]+d,E=_[2]+d;n.push(w,S,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return rp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Lo(n,e.curveSegments)}}function rp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class or extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new G,f=new G,h=[],p=[],v=[],g=[];for(let x=0;x<=n;x++){const _=[],w=x/n,S=o+w*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E);let m=0;x===0&&o===0?m=.5/t:x===n&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){const A=M/t,y=s+A*r;d.x=-T*Math.cos(y),d.y=E,d.z=T*Math.sin(y),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(A+m,1-w),_.push(c++)}u.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){const w=u[x][_+1],S=u[x][_],E=u[x+1][_],T=u[x+1][_+1];(x!==0||o>0)&&h.push(w,S,T),(x!==n-1||l<Math.PI)&&h.push(S,E,T)}this.setIndex(h),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wl extends Po{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wl(e.radius,e.detail)}}class _o extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],f=new G,h=new G,p=new G;for(let v=0;v<=n;v++){const g=o+v/n*a;for(let x=0;x<=s;x++){const _=x/s*r;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),c.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(x/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const x=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,w=(s+1)*(v-1)+g,S=(s+1)*v+g;l.push(x,_,S),l.push(_,w,S)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Vc(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=Ss(i[t]);for(const s in n)e[s]=n[s]}return e}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const Yn={clone:Ss,merge:Mn};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Th extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class at extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ah extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cp extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class up extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class hp{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fp=new hp;class Xl{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";const hs=new WeakMap;class dp extends Xl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=hs.get(o);d===void 0&&(d=[],hs.set(o,d)),d.push({onLoad:t,onError:s})}return o}const a=er("img");function l(){u(),t&&t(this);const d=hs.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),fa.remove(`image:${e}`);const f=hs.get(this)||[];for(let h=0;h<f.length;h++){const p=f[h];p.onError&&p.onError(d)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class pp extends Xl{constructor(e){super(e)}load(e,t,n,s){const r=new rn,o=new dp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Rh extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mp extends Rh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const da=new yt,Xc=new G,qc=new G;class gp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(da,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kr=new G,Hr=new Li,Qn=new G;class Ch extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kr,Hr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Hr,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(kr,Hr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Hr,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ei=new G,Yc=new ve,Zc=new ve;class Un extends Ch{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Do extends Ch{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xp extends gp{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vp extends Rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new xp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const fs=-90,ds=1;class ql extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(fs,ds,e,t);s.layers=this.layers,this.add(s);const r=new Un(fs,ds,e,t);r.layers=this.layers,this.add(r);const o=new Un(fs,ds,e,t);o.layers=this.layers,this.add(o);const a=new Un(fs,ds,e,t);a.layers=this.layers,this.add(a);const l=new Un(fs,ds,e,t);l.layers=this.layers,this.add(l);const c=new Un(fs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class _p extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Mp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Sp(){this._document.hidden===!1&&this.reset()}const Kc=new yt;class yp{constructor(e,t,n=0,s=1/0){this.ray=new Co(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kc),this}intersectObject(e,t=!0,n=[]){return fl(e,this,n,t),n.sort(Jc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fl(e[s],this,n,t);return n.sort(Jc),n}}function Jc(i,e){return i.distance-e.distance}function fl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)fl(r[o],e,t,!0)}}class bp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,rt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Qc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wp extends Ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function jc(i,e,t,n){const s=Ep(n);switch(t){case eh:return i*e;case Ro:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Il:return i*e*2/s.components*s.byteLength;case th:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case La:case Na:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Oa:case za:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case ho:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fo:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ep(i){switch(i){case Ln:case Ju:return{byteLength:1,components:1};case js:case Qu:case jt:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case ii:case Pl:case Dn:return{byteLength:4,components:1};case ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);function Ph(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tp(i){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,f=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){const d=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let h=0;for(let p=1;p<f.length;p++){const v=f[h],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++h,f[h]=g)}f.length=h+1;for(let p=0,v=f.length;p<v;p++){const g=f[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vm=`#ifdef USE_ANISOTROPY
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,$0=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Np,aomap_pars_fragment:Ip,batching_pars_vertex:Up,batching_vertex:Op,begin_vertex:Fp,beginnormal_vertex:zp,bsdfs:Bp,iridescence_fragment:Gp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:Kp,common:Jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:jp,displacementmap_vertex:$p,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:um,fog_fragment:hm,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:Sm,lights_phong_pars_fragment:ym,lights_physical_fragment:bm,lights_physical_pars_fragment:wm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Nm,map_pars_fragment:Im,map_particle_fragment:Um,map_particle_pars_fragment:Om,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:zm,morphinstance_vertex:Bm,morphcolor_vertex:Gm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:$m,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:u0,shadowmask_pars_fragment:h0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:v0,tonemapping_pars_fragment:_0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:y0,uv_pars_vertex:b0,uv_vertex:w0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:L0,depth_vert:D0,depth_frag:N0,distance_vert:I0,distance_frag:U0,equirect_vert:O0,equirect_frag:F0,linedashed_vert:z0,linedashed_frag:B0,meshbasic_vert:G0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:K0,meshphysical_vert:J0,meshphysical_frag:Q0,meshtoon_vert:j0,meshtoon_frag:$0,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg};class Yl extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ph(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:qi});r.uniforms.tEquirect.value=t;const o=new Je(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=gn),new ql(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Lh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ql(1,10,null),this._boxMesh=new Je(new lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Pi||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Mo(i,e,t){return new Yl(i,{minFilter:Zi,generateMipmaps:e,type:jt,colorSpace:po,depthBuffer:t})}function As(i,e,t){return new sn({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Sn,blending:qi,depthTest:!1,depthWrite:!1})}function $c(i){return As(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(i){return As(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const og=256,tu=256,ag=512;class lg{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(go(6/r),16),og),a=Math.min(2*o,tu),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mo(o,!1,!1),n.texture.minFilter=gn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cg());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Pi||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(go(s),tu),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function cg(){return As("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ve={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ei={basic:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Mn([Ve.points,Ve.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Mn([Ve.common,Ve.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Mn([Ve.sprite,Ve.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Mn([Ve.lights,Ve.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ei.physical={uniforms:Mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Vr={r:0,b:0,g:0},ug=new yt,Dh=new ct;Dh.set(-1,0,0,0,1,0,0,0,1);function hg(i,e,t,n,s,r){const o=new xe(0);let a=s===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,p=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){const m=T.mapping;(m===Pi||m===Yi||m===eo||m===to)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=e.get(T)}return T}function g(E){const T=E.background;let m=h.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},h.set(E,m));const M=E.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==M){const A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new lg(i)),m.renderTarget=p.fromTexture(T,M,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function x(E){let T=!1;const m=v(E);m===null?w(o,a):m&&m.isColor&&(w(m,1),T=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,T){const m=v(T);m&&m.isCubeTexture?(c===void 0&&(c=new Je(new lt(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ss(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dh),c.material.toneMapped=_t.getTransfer(m.colorSpace)!==Pt,(u!==m||d!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Je(new _i(2,2),new sn({name:"BackgroundMaterial",uniforms:Ss(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_t.getTransfer(m.colorSpace)!==Pt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,T){E.getRGB(Vr,Eh(i)),t.buffers.color.setClear(Vr.r,Vr.g,Vr.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:x,addToRenderList:_,dispose:S}}function fg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,D,N,I,R){let L=!1;const P=d(b,I,N,D);r!==P&&(r=P,c(r.object)),L=h(b,I,N,R),L&&p(b,I,N,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,S(b,D,N,I),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,D,N,I){const R=I.wireframe===!0;let L=n[D.id];L===void 0&&(L={},n[D.id]=L);const P=b.isInstancedMesh===!0?b.id:0;let F=L[P];F===void 0&&(F={},L[P]=F);let z=F[N.id];z===void 0&&(z={},F[N.id]=z);let H=z[R];return H===void 0&&(H=f(l()),z[R]=H),H}function f(b){const D=[],N=[],I=[];for(let R=0;R<t;R++)D[R]=0,N[R]=0,I[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:I,object:b,attributes:{},index:null}}function h(b,D,N,I){const R=r.attributes,L=D.attributes;let P=0;const F=N.getAttributes();for(const z in F)if(F[z].location>=0){const q=R[z];let X=L[z];if(X===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function p(b,D,N,I){const R={},L=D.attributes;let P=0;const F=N.getAttributes();for(const z in F)if(F[z].location>=0){let q=L[z];q===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(q=b.instanceColor));const X={};X.attribute=q,q&&q.data&&(X.data=q.data),R[z]=X,P++}r.attributes=R,r.attributesNum=P,r.index=I}function v(){const b=r.newAttributes;for(let D=0,N=b.length;D<N;D++)b[D]=0}function g(b){x(b,0)}function x(b,D){const N=r.newAttributes,I=r.enabledAttributes,R=r.attributeDivisors;N[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),R[b]!==D&&(i.vertexAttribDivisor(b,D),R[b]=D)}function _(){const b=r.newAttributes,D=r.enabledAttributes;for(let N=0,I=D.length;N<I;N++)D[N]!==b[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function w(b,D,N,I,R,L,P){P===!0?i.vertexAttribIPointer(b,D,N,R,L):i.vertexAttribPointer(b,D,N,I,R,L)}function S(b,D,N,I){v();const R=I.attributes,L=N.getAttributes(),P=D.defaultAttributeValues;for(const F in L){const z=L[F];if(z.location>=0){let H=R[F];if(H===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){const q=H.normalized,X=H.itemSize,ue=e.get(H);if(ue===void 0)continue;const Z=ue.buffer,ee=ue.type,Y=ue.bytesPerElement,de=ee===i.INT||ee===i.UNSIGNED_INT||H.gpuType===Pl;if(H.isInterleavedBufferAttribute){const $=H.data,ie=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Ne=H.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let be=0;be<z.locationSize;be++)x(z.location+be,$.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let be=0;be<z.locationSize;be++)g(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<z.locationSize;be++)w(z.location+be,X/z.locationSize,ee,q,ie*Y,(Ne+X/z.locationSize*be)*Y,de)}else{if(H.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)x(z.location+$,H.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<z.locationSize;$++)g(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let $=0;$<z.locationSize;$++)w(z.location+$,X/z.locationSize,ee,q,X*Y,X/z.locationSize*$*Y,de)}}else if(P!==void 0){const q=P[F];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}_()}function E(){A();for(const b in n){const D=n[b];for(const N in D){const I=D[N];for(const R in I){const L=I[R];for(const P in L)u(L[P].object),delete L[P];delete I[R]}}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const N in D){const I=D[N];for(const R in I){const L=I[R];for(const P in L)u(L[P].object),delete L[P];delete I[R]}}delete n[b.id]}function m(b){for(const D in n){const N=n[D];for(const I in N){const R=N[I];if(R[b.id]===void 0)continue;const L=R[b.id];for(const P in L)u(L[P].object),delete L[P];delete R[b.id]}}}function M(b){for(const D in n){const N=n[D],I=b.isInstancedMesh===!0?b.id:0,R=N[I];if(R!==void 0){for(const L in R){const P=R[L];for(const F in P)u(P[F].object),delete P[F];delete R[L]}delete N[I],Object.keys(N).length===0&&delete n[D]}}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function dg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ti&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const M=m===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ln&&m!==Dn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:T}}function mg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new $n,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const _=r?0:n,w=_*4;let S=x.clippingState||null;l.value=S,S=u(p,f,w,h);for(let E=0;E!==w;++E)S[E]=t[E];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const x=h+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,S=h;w!==v;++w,S+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const nu=256,gg=3,xg=20,Nh=256,Ih=16,vg=3,_g=new G,Mg=new xe;class ar{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=_g}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Mg));const g=new ql(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nu,go(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===Yi?this._setSize(e.image.length===0?nu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Mo(e,!1,!1),n=Math.log2(e)-gg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=yg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ih);for(let o=0;o<=n;o++){const a=ar.lodToRoughness(o,n);if(o>n-vg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Nh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Sg(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nh}u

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
	`)}function yg(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ih}},`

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
	`)}function bg(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`)}function wg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===eo||h===to)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Yl(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,p=h===eo||h===to,v=h===Pi||h===Yi;if(p||v){let g=t.get(f);const x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new ar(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ar(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,h){return h===eo?f.mapping=Pi:h===to&&(f.mapping=Yi),f}function l(f){let h=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function c(f){const h=f.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function d(p){const v=p.index,g=p.attributes.position;let x=0;if(g===void 0)return;const _=v!==null?v.count:g.count-1,w=g.count>=65535?hh:uh,S=new w(Math.ceil(_/3)*6,1),E=S.array;if(v!==null){const m=v.array;x=v.version;for(let M=0,A=0;M<_;M+=3){const y=m[M+0],b=m[M+1],D=m[M+2];E[A++]=y,E[A++]=b,E[A++]=b,E[A++]=D,E[A++]=D,E[A++]=y}}else{x=g.version;for(let m=0,M=0;m<_;m+=3){const A=m+0,y=m+1,b=m+2;E[M++]=A,E[M++]=y,E[M++]=y,E[M++]=b,E[M++]=b,E[M++]=A}}S.version=x;const T=r.get(p);T&&e.remove(T),r.set(p,S)}function f(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Ag(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*o,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let v=0;for(let g=0;g<h;g++)v+=f[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,e,t){const n=new WeakMap,s=new Lt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var h=y;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let E=a.attributes.position.count*S,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const m=new Float32Array(E*T*4*d),M=new lh(m,E,T,d);M.type=Dn,M.needsUpdate=!0;const A=S*4;for(let b=0;b<d;b++){const D=x[b],N=_[b],I=w[b],R=E*T*4*b;for(let L=0;L<D.count;L++){const P=L*A;p===!0&&(s.fromBufferAttribute(D,L),m[R+P+0]=s.x,m[R+P+1]=s.y,m[R+P+2]=s.z,m[R+P+3]=0),v===!0&&(s.fromBufferAttribute(N,L),m[R+P+4]=s.x,m[R+P+5]=s.y,m[R+P+6]=s.z,m[R+P+7]=0),g===!0&&(s.fromBufferAttribute(I,L),m[R+P+8]=s.x,m[R+P+9]=s.y,m[R+P+10]=s.z,m[R+P+11]=I.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new ve(E,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(i,e,t,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Lg={[wl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Rl]:"CUSTOM_TONE_MAPPING"};function Dg(i,e,t,n,s,r){const o=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new At;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new Th({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Je(u,d),h=new Do(-1,1,1,-1,0,1);let p=null,v=null,g=!1,x,_=null,w=[],S=!1,E=performance.now();this.setSize=function(T,m){o.setSize(T,m),a!==null&&a.setSize(T,m),l!==null&&l.setSize(T,m);for(let M=0;M<w.length;M++){const A=w[M];A.setSize&&A.setSize(T,m)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;const m=o.width,M=o.height;w.length>0&&a===null&&(a=new $t(m,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new $t(m,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&w.some(y=>y.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new mi(m,M),r===!0&&(c.format=hi,c.type=_s)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let y=0;y<w.length;y++){const b=w[y];b.setSize&&b.setSize(m,M),A&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,m){if(g||T.toneMapping===di&&w.length===0)return!1;if(_=m,m!==null){const M=m.width,A=m.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return S===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=di,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=x,g=!0;const m=performance.now(),M=(m-E)/1e3;E=m;let A=o,y=a;for(let b=0;b<w.length;b++){const D=w[b];D.enabled!==!1&&(D.render(T,y,A,M),D.needsSwap!==!1&&(A=y,y=y===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},_t.getTransfer(p)===Pt&&(d.defines.SRGB_TRANSFER="");const b=Lg[v];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(_),T.render(f,h),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Uh=new rn,Oh=new mi(1,1),Fh=new mh(1),zh=new lh,Bh=new ad,Gh=new ph,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Rs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function No(i,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ng(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),an(t,n)}}function zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),an(t,n)}}function Bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ru.set(n),i.uniformMatrix4fv(this.addr,!1,ru),an(t,n)}}function Gg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Wg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Io(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function Zg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Io(Oh):r=Uh,t.setTexture2D(e||r,s)}function Kg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bh,s)}function Jg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Io(Fh):r=Gh,t.setTextureCube(e||r,s)}function Qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zh,s)}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ig;case 35665:return Ug;case 35666:return Og;case 35674:return Fg;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return Gg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function $g(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){const t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){const t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){const t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){const t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){const t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){const t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ox(i,e){i.uniform1iv(this.addr,e)}function ax(i,e){i.uniform2iv(this.addr,e)}function lx(i,e){i.uniform3iv(this.addr,e)}function cx(i,e){i.uniform4iv(this.addr,e)}function ux(i,e){i.uniform1uiv(this.addr,e)}function hx(i,e){i.uniform2uiv(this.addr,e)}function fx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){const n=this.cache,s=e.length,r=No(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Io(Oh):o=Uh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function mx(i,e,t){const n=this.cache,s=e.length,r=No(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bh,r[o])}function gx(i,e,t){const n=this.cache,s=e.length,r=No(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Io(Fh):o=Gh;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function xx(i,e,t){const n=this.cache,s=e.length,r=No(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zh,r[o])}function vx(i){switch(i){case 5126:return $g;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return ux;case 36294:return hx;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}class _x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class Mx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}}class Sx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function lu(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){const n=i.name,s=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),o=pa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lu(t,c===void 0?new _x(a,i,e):new Mx(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Sx(a),lu(t,d)),t=d}}}class oo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function cu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bx=37297;let wx=0;function Ex(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const uu=new ct;function Tx(i){_t._getMatrix(uu,_t.workingColorSpace,i);const e=`mat3( ${uu.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(e),a)}else return r}function Ax(i,e){const t=Tx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Rx={[wl]:"Linear",[El]:"Reinhard",[Tl]:"Cineon",[Al]:"ACESFilmic",[Ao]:"AgX",[Cl]:"Neutral",[Rl]:"Custom"};function Cx(i,e){const t=Rx[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new G;function Px(){_t.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Dx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ks(i){return i!==""}function fu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function du(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(Ix,Ux)}function Ux(i,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dl(t)}const Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(i){return i.replace(Ox,Fx)}function Fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const zx={[Ws]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Bx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gx={[Yi]:"ENVMAP_MODE_REFRACTION"};function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hx={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function Vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Bx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kx(t),d=Vx(t),f=Lx(t),h=Dx(r),p=s.createProgram();let v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ks).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ks).join(`
`),g.length>0&&(g+=`
`)):(v=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),g=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ht.tonemapping_pars_fragment:"",t.toneMapping!==di?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),o=dl(o),o=fu(o,t),o=du(o,t),a=dl(a),a=fu(a,t),a=du(a,t),o=pu(o),a=pu(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=x+v+o,w=x+g+a,S=cu(s,s.VERTEX_SHADER,_),E=cu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(y){if(i.debug.checkShaderErrors){const b=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(E)||"",I=b.trim(),R=D.trim(),L=N.trim();let P=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{const z=hu(s,S,"vertex"),H=hu(s,E,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+z+`
`+H)}else I!==""?rt("WebGLProgram: Program Info Log:",I):(R===""||L==="")&&(F=!1);F&&(y.diagnostics={runnable:P,programLog:I,vertexShader:{log:R,prefix:v},fragmentShader:{log:L,prefix:g}})}s.deleteShader(S),s.deleteShader(E),m=new oo(s,p),M=Nx(s,p)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,bx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}let Xx=0;class qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Yx(e),t.set(e,n)),n}}class Yx{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}}function Zx(i){return i===Ki||i===ho||i===fo}function Kx(i,e,t,n,s,r){const o=new Bl,a=new qx,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,A,y,b,D){const N=y.fog,I=b.geometry,R=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?y.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,P=e.get(m.envMap||R,L),F=f[m.type];let z=n.precision;m.precision!==null&&(z=n.getMaxPrecision(m.precision),z!==m.precision&&rt("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));const H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=H!==void 0?H.length:0;let X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let ue,Z,ee,Y;if(F){const Ee=ei[F];ue=Ee.vertexShader,Z=Ee.fragmentShader}else{ue=m.vertexShader,Z=m.fragmentShader;const Ee=a.getVertexShaderStage(m),Xe=a.getFragmentShaderStage(m);a.update(m,Ee,Xe),ee=Ee.id,Y=Xe.id}const de=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ie=b.isInstancedMesh===!0,Ne=b.isBatchedMesh===!0,be=!!m.map,Fe=!!m.matcap,Ze=!!P,Q=Ze&&P.isPMREMTexture===!0,ce=!!m.aoMap,pe=!!m.lightMap,Ae=!!m.bumpMap&&m.wireframe===!1,ye=!!m.normalMap,je=!!m.displacementMap,Ie=!!m.emissiveMap,tt=!!m.metalnessMap,he=!!m.roughnessMap,fe=m.anisotropy>0,B=m.clearcoat>0,Le=m.diffuseRoughness>0,Pe=m.dispersion>0,Ge=m.retroreflectivity>0,me=m.iridescence>0,Ue=m.sheen>0,Me=m.transmission>0,Ke=fe&&!!m.anisotropyMap,O=B&&!!m.clearcoatMap,C=B&&!!m.clearcoatNormalMap,W=B&&!!m.clearcoatRoughnessMap,se=Le&&!!m.diffuseRoughnessMap,te=me&&!!m.iridescenceMap,ge=me&&!!m.iridescenceThicknessMap,Te=Ue&&!!m.sheenColorMap,ne=Ue&&!!m.sheenRoughnessMap,le=!!m.specularMap,Re=!!m.specularColorMap,Oe=!!m.specularIntensityMap,k=Me&&!!m.transmissionMap,K=Me&&!!m.thicknessMap,_e=!!m.gradientMap,Ce=!!m.alphaMap,we=m.alphaTest>0,De=!!m.alphaHash,nt=!!m.extensions;let oe=di;m.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Ye=Q?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,He={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:ue,fragmentShader:Z,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:Ne,batchingColor:Ne&&b._colorsTexture!==null,instancing:ie,instancingColor:ie&&b.instanceColor!==null,instancingMorph:ie&&b.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:Fe,envMap:Ze,envMapMode:Ze&&P.mapping,envMapPMREM:Q,envMapMaxLod:Q?Ye.length-1:null,envMapSize:Q?Ye[0].width:null,aoMap:ce,lightMap:pe,bumpMap:Ae,normalMap:ye,displacementMap:je,emissiveMap:Ie,normalMapObjectSpace:ye&&m.normalMapType===Cf,normalMapTangentSpace:ye&&m.normalMapType===al,packedNormalMap:ye&&m.normalMapType===al&&Zx(m.normalMap.format),metalnessMap:tt,roughnessMap:he,anisotropy:fe,anisotropyMap:Ke,clearcoat:B,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:Le,diffuseRoughnessMap:se,dispersion:Pe,retroreflection:Ge,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:Ue,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:le,specularColorMap:Re,specularIntensityMap:Oe,transmission:Me,transmissionMap:k,thicknessMap:K,gradientMap:_e,opaque:m.transparent===!1&&m.blending===Xs&&m.alphaToCoverage===!1,alphaMap:Ce,alphaTest:we,alphaHash:De,combine:m.combine,mapUv:be&&h(m.map.channel),aoMapUv:ce&&h(m.aoMap.channel),lightMapUv:pe&&h(m.lightMap.channel),bumpMapUv:Ae&&h(m.bumpMap.channel),normalMapUv:ye&&h(m.normalMap.channel),displacementMapUv:je&&h(m.displacementMap.channel),emissiveMapUv:Ie&&h(m.emissiveMap.channel),metalnessMapUv:tt&&h(m.metalnessMap.channel),roughnessMapUv:he&&h(m.roughnessMap.channel),anisotropyMapUv:Ke&&h(m.anisotropyMap.channel),clearcoatMapUv:O&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&h(m.sheenRoughnessMap.channel),specularMapUv:le&&h(m.specularMap.channel),specularColorMapUv:Re&&h(m.specularColorMap.channel),specularIntensityMapUv:Oe&&h(m.specularIntensityMap.channel),transmissionMapUv:k&&h(m.transmissionMap.channel),thicknessMapUv:K&&h(m.thicknessMap.channel),alphaMapUv:Ce&&h(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ye||fe),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!I.attributes.uv&&(be||Ce),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&ye===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&_t.getTransfer(m.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ie&&m.emissiveMap.isVideoTexture===!0&&_t.getTransfer(m.emissiveMap.colorSpace)===Pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===cn,flipSided:m.side===Sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:nt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&m.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(m){const M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(const A in m.defines)M.push(A),M.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(M,m),x(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function x(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){const M=f[m.type];let A;if(M){const y=ei[M];A=Yn.clone(y.uniforms)}else A=m.uniforms;return A}function w(m,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new Wx(i,M,m,s),c.push(A),u.set(M,A)),A}function S(m){if(--m.usedTimes===0){const M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function Jx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,v,g,x){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:x},i[e]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=x),e++,_}function l(f,h,p,v,g,x,_){_.reversedDepth===!0&&(g=-g);const w=a(f,h,p,v,g,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(f,h,p,v,g,x){const _=a(f,h,p,v,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,h){t.length>1&&t.sort(f||Qx),n.length>1&&n.sort(h||gu),s.length>1&&s.sort(h||gu)}function d(){for(let f=e,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function jx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new xu,i.set(n,[o])):s>=r.length?(o=new xu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $x(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new xe};break;case"SpotLight":t={position:new G,direction:new G,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function ev(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let tv=0;function nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iv(i){const e=new $x,t=ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new yt,o=new yt;function a(c){let u=0,d=0,f=0,h=0,p=0,v=0,g=0,x=0,_=0,w=0,S=0,E=0,T=0,m=0,M=0,A=0;c.sort(nv);for(let b=0,D=c.length;b<D;b++){const N=c[b],I=N.color,R=N.intensity,L=N.distance;let P=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ki?P=N.shadow.map.texture:P=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=I.r*R,d+=I.g*R,f+=I.b*R;else if(N.isSunLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,H=t.get(N);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=P;const q=z.getViewportCount();for(let X=0;X<q;X++)n.sunShadowMatrix[v+X]=z.getMatrix(X),n.sunShadowCascade[v+X]=z._cascadeData[X];v+=q,p++}n.sun[h]=F,h++}else if(N.isDirectionalLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,H=t.get(N);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=N.shadow.matrix,E++}n.directional[g]=F,g++}else if(N.isSpotLight){const F=e.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(I).multiplyScalar(R),F.distance=L,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,n.spot[_]=F;const z=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,z.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[_]=z.matrix,N.castShadow){const H=t.get(N);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=P,m++}_++}else if(N.isRectAreaLight){const F=e.get(N);F.color.copy(I).multiplyScalar(R),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=F,w++}else if(N.isPointLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){const z=N.shadow,H=t.get(N);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=N.shadow.matrix,T++}n.point[x]=F,x++}else if(N.isHemisphereLight){const F=e.get(N);F.skyColor.copy(N.color).multiplyScalar(R),F.groundColor.copy(N.groundColor).multiplyScalar(R),n.hemi[S]=F,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const y=n.hash;(y.sunLength!==h||y.directionalLength!==g||y.pointLength!==x||y.spotLength!==_||y.rectAreaLength!==w||y.hemiLength!==S||y.numSunShadows!==p||y.numDirectionalShadows!==E||y.numPointShadows!==T||y.numSpotShadows!==m||y.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,y.sunLength=h,y.directionalLength=g,y.pointLength=x,y.spotLength=_,y.rectAreaLength=w,y.hemiLength=S,y.numSunShadows=p,y.numDirectionalShadows=E,y.numPointShadows=T,y.numSpotShadows=m,y.numSpotMaps=M,n.version=tv++)}function l(c,u){let d=0,f=0,h=0,p=0,v=0,g=0;const x=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const S=c[_];if(S.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),d++}else if(S.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(S.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(S.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),h++}else if(S.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function vu(i){const e=new iv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new vu(i),e.set(s,[a])):r>=o.length?(a=new vu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,av=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],_u=new yt,Os=new G,ma=new G;function cv(i,e,t){let n=new nr;const s=new ve,r=new ve,o=new Lt,a=new cp,l=new up,c={},u=t.maxTextureSize,d={[Ci]:Sn,[Sn]:Ci,[cn]:cn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new At;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let x=this.type;this.render=function(T,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===of&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);const A=i.getRenderTarget(),y=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=x!==this.type;N&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(R=>R.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,R=T.length;I<R;I++){const L=T[I],P=L.shadow;if(P===void 0){rt("WebGLShadowMap:",L,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const F=P.getFrameExtents();s.multiply(F),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,P.mapSize.y=r.y));const z=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||N===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Bs){if(L.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new $t(s.x,s.y,{format:Ki,type:jt,minFilter:gn,magFilter:gn,generateMipmaps:!1}),P.map.texture.name=L.name+".shadowMap",P.map.depthTexture=new mi(s.x,s.y,Dn),P.map.depthTexture.name=L.name+".shadowMapDepth",P.map.depthTexture.format=vi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Bt,P.map.depthTexture.magFilter=Bt}else L.isPointLight?(P.map=new Yl(s.x),P.map.depthTexture=new mh(s.x,ii)):(P.map=new $t(s.x,s.y),P.map.depthTexture=new mi(s.x,s.y,ii)),P.map.depthTexture.name=L.name+".shadowMap",P.map.depthTexture.format=vi,this.type===Ws?(P.map.depthTexture.compareFunction=z?ih:nh,P.map.depthTexture.minFilter=gn,P.map.depthTexture.magFilter=gn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Bt,P.map.depthTexture.magFilter=Bt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);const H=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();L.isPointLight!==!0&&P.updateMatrices(L,M);const q=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let X=0;X<H;X++){const ue=P.getCamera(X);if(L.isPointLight){const Z=P.camera,ee=P.matrix,Y=L.distance||Z.far;Y!==Z.far&&(Z.far=Y,Z.updateProjectionMatrix()),Os.setFromMatrixPosition(L.matrixWorld),Z.position.copy(Os),ma.copy(Z.position),ma.add(av[X]),Z.up.copy(lv[X]),Z.lookAt(ma),Z.updateMatrixWorld(),ee.makeTranslation(-Os.x,-Os.y,-Os.z),_u.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(_u,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,X),i.clear();else{X===0&&(i.setRenderTarget(P.map),i.clear());const Z=P.getViewport(X);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}n=P.getFrustum(X),S(m,M,ue,L,q,this.type)}P.isPointLightShadow!==!0&&this.type===Bs&&_(P,M),P.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(A,y,b)};function _(T,m){const M=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new $t(s.x,s.y,{format:Ki,type:jt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,M,f,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,M,h,v,null)}function w(T,m,M,A){let y=null;const b=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)y=b;else if(y=M.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const D=y.uuid,N=m.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let R=I[N];R===void 0&&(R=y.clone(),I[N]=R,m.addEventListener("dispose",E)),y=R}if(y.visible=m.visible,y.wireframe=m.wireframe,A===Bs?y.side=m.shadowSide!==null?m.shadowSide:m.side:y.side=m.shadowSide!==null?m.shadowSide:d[m.side],y.alphaMap=m.alphaMap,y.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,y.map=m.map,y.clipShadows=m.clipShadows,y.clippingPlanes=m.clippingPlanes,y.clipIntersection=m.clipIntersection,y.displacementMap=m.displacementMap,y.displacementScale=m.displacementScale,y.displacementBias=m.displacementBias,y.wireframeLinewidth=m.wireframeLinewidth,y.linewidth=m.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=M}return y}function S(T,m,M,A,y,b){if(T.visible===!1)return;if(T.layers.test(y)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Bs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const I=e.update(T),R=T.material;if(Array.isArray(R)){const L=I.groups;for(let P=0,F=L.length;P<F;P++){const z=L[P],H=R[z.materialIndex];if(H&&H.visible){const q=w(T,H,A,b);T.onBeforeShadow(i,T,m,M,I,q,z),i.renderBufferDirect(M,null,I,q,T,z),T.onAfterShadow(i,T,m,M,I,q,z)}}}else if(R.visible){const L=w(T,R,A,b);T.onBeforeShadow(i,T,m,M,I,L,null),i.renderBufferDirect(M,null,I,L,T,null),T.onAfterShadow(i,T,m,M,I,L,null)}}const N=T.children;for(let I=0,R=N.length;I<R;I++)S(N[I],m,M,A,y,b)}function E(T){T.target.removeEventListener("dispose",E);for(const M in c){const A=c[M],y=T.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function uv(i,e){function t(){let k=!1;const K=new Lt;let _e=null;const Ce=new Lt(0,0,0,0);return{setMask:function(we){_e!==we&&!k&&(i.colorMask(we,we,we,we),_e=we)},setLocked:function(we){k=we},setClear:function(we,De,nt,oe,Ye){Ye===!0&&(we*=oe,De*=oe,nt*=oe),K.set(we,De,nt,oe),Ce.equals(K)===!1&&(i.clearColor(we,De,nt,oe),Ce.copy(K))},reset:function(){k=!1,_e=null,Ce.set(-1,0,0,0)}}}function n(){let k=!1,K=!1,_e=null,Ce=null,we=null;return{setReversed:function(De){if(K!==De){const nt=e.get("EXT_clip_control");De?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),K=De;const oe=we;we=null,this.setClear(oe)}},getReversed:function(){return K},setTest:function(De){De?$(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(De){_e!==De&&!k&&(i.depthMask(De),_e=De)},setFunc:function(De){if(K&&(De=Gf[De]),Ce!==De){switch(De){case ba:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=De}},setLocked:function(De){k=De},setClear:function(De){we!==De&&(we=De,K&&(De=1-De),i.clearDepth(De))},reset:function(){k=!1,_e=null,Ce=null,we=null,K=!1}}}function s(){let k=!1,K=null,_e=null,Ce=null,we=null,De=null,nt=null,oe=null,Ye=null;return{setTest:function(He){k||(He?$(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(He){K!==He&&!k&&(i.stencilMask(He),K=He)},setFunc:function(He,Ee,Xe){(_e!==He||Ce!==Ee||we!==Xe)&&(i.stencilFunc(He,Ee,Xe),_e=He,Ce=Ee,we=Xe)},setOp:function(He,Ee,Xe){(De!==He||nt!==Ee||oe!==Xe)&&(i.stencilOp(He,Ee,Xe),De=He,nt=Ee,oe=Xe)},setLocked:function(He){k=He},setClear:function(He){Ye!==He&&(i.clearStencil(He),Ye=He)},reset:function(){k=!1,K=null,_e=null,Ce=null,we=null,De=null,nt=null,oe=null,Ye=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,p=[],v=null,g=!1,x=null,_=null,w=null,S=null,E=null,T=null,m=null,M=new xe(0,0,0),A=0,y=!1,b=null,D=null,N=null,I=null,R=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,F=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=F>=2);let H=null,q={};const X=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Z=new Lt().fromArray(X),ee=new Lt().fromArray(ue);function Y(k,K,_e,Ce){const we=new Uint8Array(4),De=i.createTexture();i.bindTexture(k,De),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<_e;nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(K+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return De}const de={};de[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Qs),ye(!1),je(rc),$(i.CULL_FACE),pe(qi);function $(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function ie(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ne(k,K){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[k]===K?!1:(i.bindFramebuffer(k,K),f[k]=K,!0)}function be(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function Fe(k,K){let _e=p,Ce=!1;if(k){_e=h.get(K),_e===void 0&&(_e=[],h.set(K,_e));const we=k.textures;if(_e.length!==we.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let De=0,nt=we.length;De<nt;De++)_e[De]=i.COLOR_ATTACHMENT0+De;_e.length=we.length,Ce=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(_e)}function Ze(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const Q={[ms]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Q[uf]=i.MIN,Q[hf]=i.MAX;const ce={[ff]:i.ZERO,[df]:i.ONE,[pf]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(k,K,_e,Ce,we,De,nt,oe,Ye,He){if(k===qi){g===!0&&(ie(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),k!==af){if(k!==x||He!==y){if((_!==ms||E!==ms)&&(i.blendEquation(i.FUNC_ADD),_=ms,E=ms),He)switch(k){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",k);break}else switch(k){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",k);break}w=null,S=null,T=null,m=null,M.set(0,0,0),A=0,x=k,y=He}return}we=we||K,De=De||_e,nt=nt||Ce,(K!==_||we!==E)&&(i.blendEquationSeparate(Q[K],Q[we]),_=K,E=we),(_e!==w||Ce!==S||De!==T||nt!==m)&&(i.blendFuncSeparate(ce[_e],ce[Ce],ce[De],ce[nt]),w=_e,S=Ce,T=De,m=nt),(oe.equals(M)===!1||Ye!==A)&&(i.blendColor(oe.r,oe.g,oe.b,Ye),M.copy(oe),A=Ye),x=k,y=!1}function Ae(k,K){k.side===cn?ie(i.CULL_FACE):$(i.CULL_FACE);let _e=k.side===Sn;K&&(_e=!_e),ye(_e),k.blending===Xs&&k.transparent===!1?pe(qi):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Ce=k.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),tt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function je(k){k!==sf?($(i.CULL_FACE),k!==D&&(k===rc?i.cullFace(i.BACK):k===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),D=k}function Ie(k){k!==N&&(P&&i.lineWidth(k),N=k)}function tt(k,K,_e){k?($(i.POLYGON_OFFSET_FILL),(I!==K||R!==_e)&&(I=K,R=_e,o.getReversed()&&(K=-K,_e=-_e),i.polygonOffset(K,_e))):ie(i.POLYGON_OFFSET_FILL)}function he(k){k?$(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function fe(k){k===void 0&&(k=i.TEXTURE0+L-1),H!==k&&(i.activeTexture(k),H=k)}function B(k,K,_e){_e===void 0&&(H===null?_e=i.TEXTURE0+L-1:_e=H);let Ce=q[_e];Ce===void 0&&(Ce={type:void 0,texture:void 0},q[_e]=Ce),(Ce.type!==k||Ce.texture!==K)&&(H!==_e&&(i.activeTexture(_e),H=_e),i.bindTexture(k,K||de[k]),Ce.type=k,Ce.texture=K)}function Le(){const k=q[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function Ge(){try{i.compressedTexImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function me(){try{i.texSubImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function O(){try{i.texStorage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function C(){try{i.texStorage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function W(){try{i.texImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function se(){try{i.texImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function te(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ge(k,K){d[k]!==K&&(i.pixelStorei(k,K),d[k]=K)}function Te(k){Z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function ne(k){ee.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function le(k,K){let _e=c.get(K);_e===void 0&&(_e=new WeakMap,c.set(K,_e));let Ce=_e.get(k);Ce===void 0&&(Ce=i.getUniformBlockIndex(K,k.name),i.uniformBlockBinding(K,Ce,Ce),_e.set(k,Ce))}function Re(k,K,_e){const we=c.get(K).get(k);l[we]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,_e),l[we]=_e)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},H=null,q={},f={},l={},h=new WeakMap,p=[],v=null,g=!1,x=null,_=null,w=null,S=null,E=null,T=null,m=null,M=new xe(0,0,0),A=0,y=!1,b=null,D=null,N=null,I=null,R=null,Z.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ie,bindFramebuffer:Ne,getBoundFramebuffer:be,drawBuffers:Fe,useProgram:Ze,setBlending:pe,setMaterial:Ae,setFlipSided:ye,setCullFace:je,setLineWidth:Ie,setPolygonOffset:tt,setScissorTest:he,activeTexture:fe,bindTexture:B,unbindTexture:Le,compressedTexImage2D:Pe,compressedTexImage3D:Ge,texImage2D:W,texImage3D:se,pixelStorei:ge,getParameter:te,updateUBOMapping:le,uniformBlockBinding:Re,texStorage2D:O,texStorage3D:C,texSubImage2D:me,texSubImage3D:Ue,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ke,scissor:Te,viewport:ne,reset:Oe}}function hv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,d=new Set;let f;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(O=>p.delete(O));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return g?new OffscreenCanvas(O,C):er("canvas")}function _(O,C,W){let se=1;const te=Ke(O);if((te.width>W||te.height>W)&&(se=W/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ge=Math.floor(se*te.width),Te=Math.floor(se*te.height);f===void 0&&(f=x(ge,Te));const ne=C?x(ge,Te):f;return ne.width=ge,ne.height=Te,ne.getContext("2d").drawImage(O,0,0,ge,Te),rt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+Te+")."),ne}else return"data"in O&&rt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),O;return O}function w(O){return O.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function S(O){i.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,C,W,se,te,ge=!1){if(O!==null){if(i[O]!==void 0)return i[O];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Te;se&&(Te=e.get("EXT_texture_norm16"),Te||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8),W===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),W===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),C===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8),W===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),W===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(W===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),W===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){const le=ge?mo:_t.getTransfer(te);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=le===Pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),W===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(O,C){let W;return O?C===null||C===ii||C===_s?W=i.DEPTH24_STENCIL8:C===Dn?W=i.DEPTH32F_STENCIL8:C===js&&(W=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ii||C===_s?W=i.DEPTH_COMPONENT24:C===Dn?W=i.DEPTH_COMPONENT32F:C===js&&(W=i.DEPTH_COMPONENT16),W}function M(O,C){return w(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bt&&O.minFilter!==gn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function A(O){const C=new WeakRef(O);n.get(O).__ref=C,p.add(C),v.register(O,C,C)}function y(O){const C=n.get(O).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function b(O){N(O.target)}function D(O){I(O.target)}function N(O){O.removeEventListener("dispose",b),y(O),L(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&d.delete(O)}function I(O){O.removeEventListener("dispose",D),y(O),F(O)}function R(){for(const O of p){const C=O.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):N(C))}p.clear(),d.clear()}function L(O){const C=n.get(O);if(C.__webglInit===void 0)return;const W=O.source,se=h.get(W);if(se){const te=se[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&P(O),Object.keys(se).length===0&&h.delete(W)}n.remove(O)}function P(O){const C=n.get(O);i.deleteTexture(C.__webglTexture);const W=O.source,se=h.get(W);delete se[C.__cacheKey],o.memory.textures--}function F(O){const C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();const W=O.depthTexture;if(W&&W.renderTarget===O&&N(W),O.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ge=0;ge<C.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)i.deleteFramebuffer(C.__webglFramebuffer[te]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const se=O.textures;for(let te=0,ge=se.length;te<ge;te++){const Te=n.get(se[te]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(se[te])}n.remove(O)}let z=0;function H(){z=0}function q(){return z}function X(O){z=O}function ue(){const O=z;return O>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,O}function Z(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function ee(O,C){const W=n.get(O);if(O.isVideoTexture&&Ue(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&W.__version!==O.version){const se=O.image;if(se===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(W,O,C);return}}else O.isExternalTexture&&(W.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function Y(O,C){const W=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){pe(W,O,C);return}else O.isExternalTexture&&(W.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function de(O,C){const W=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){pe(W,O,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function $(O,C){const W=n.get(O);if(O.version>0&&W.__version!==O.version){Ae(W,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}const ie={[vn]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Ne={[Bt]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},be={[Lf]:i.NEVER,[sh]:i.ALWAYS,[Df]:i.LESS,[nh]:i.LEQUAL,[Nf]:i.EQUAL,[ih]:i.GEQUAL,[If]:i.GREATER,[Uf]:i.NOTEQUAL};function Fe(O,C){let W=C.magFilter,se=C.minFilter;if(C.type===Dn&&C.format!==vi&&C.format!==hi&&e.has("OES_texture_float_linear")===!1&&((W!==Bt||se!==Bt&&se!==zo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Bt,se=se!==Bt&&se!==gn&&C.mipmaps.length>0?zo:Bt),i.texParameteri(O,i.TEXTURE_WRAP_S,ie[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,ie[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,ie[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ne[W]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ne[se]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,be[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bt||C.minFilter!==lc&&C.minFilter!==Zi||C.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ze(O,C){let W=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",b),A(C));const se=C.source;let te=h.get(se);te===void 0&&(te={},h.set(se,te));const ge=Z(C);if(ge!==O.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[ge].usedTimes++;const Te=te[O.__cacheKey];Te!==void 0&&(te[O.__cacheKey].usedTimes--,Te.usedTimes===0&&P(C)),O.__cacheKey=ge,O.__webglTexture=te[ge].texture}return W}function Q(O,C,W){return Math.floor(Math.floor(O/W)/C)}function ce(O,C,W,se){const ge=O.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,W,se,C.data);else{ge.sort((Oe,k)=>Oe.start-k.start);let Te=0;for(let Oe=1;Oe<ge.length;Oe++){const k=ge[Te],K=ge[Oe],_e=k.start+k.count,Ce=Q(K.start,C.width,4),we=Q(k.start,C.width,4);K.start<=_e+1&&Ce===we&&Q(K.start+K.count-1,C.width,4)===Ce?k.count=Math.max(k.count,K.start+K.count-k.start):(++Te,ge[Te]=K)}ge.length=Te+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Oe=0,k=ge.length;Oe<k;Oe++){const K=ge[Oe],_e=Math.floor(K.start/4),Ce=Math.ceil(K.count/4),we=_e%C.width,De=Math.floor(_e/C.width),nt=Ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,we,De,nt,oe,W,se,C.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function pe(O,C,W){let se=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(se=i.TEXTURE_3D);const te=Ze(O,C),ge=C.source;t.bindTexture(se,O.__webglTexture,i.TEXTURE0+W);const Te=n.get(ge);if(ge.version!==Te.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const oe=_t.getPrimaries(_t.workingColorSpace),Ye=C.colorSpace===Ai?null:_t.getPrimaries(C.colorSpace),He=C.colorSpace===Ai||oe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let le=_(C.image,!1,s.maxTextureSize);le=Me(C,le);const Re=r.convert(C.format,C.colorSpace),Oe=r.convert(C.type);let k=T(C.internalFormat,Re,Oe,C.normalized,C.colorSpace,C.isVideoTexture);Fe(se,C);let K;const _e=C.mipmaps,Ce=C.isVideoTexture!==!0,we=Te.__version===void 0||te===!0,De=ge.dataReady,nt=M(C,le);if(C.isDepthTexture)k=m(C.format===hi,C.type),we&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,k,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,Re,Oe,null));else if(C.isDataTexture)if(_e.length>0){Ce&&we&&t.texStorage2D(i.TEXTURE_2D,nt,k,_e[0].width,_e[0].height);for(let oe=0,Ye=_e.length;oe<Ye;oe++)K=_e[oe],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,Re,Oe,K.data):t.texImage2D(i.TEXTURE_2D,oe,k,K.width,K.height,0,Re,Oe,K.data);C.generateMipmaps=!1}else Ce?(we&&t.texStorage2D(i.TEXTURE_2D,nt,k,le.width,le.height),De&&ce(C,le,Re,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,Re,Oe,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ce&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,k,_e[0].width,_e[0].height,le.depth);for(let oe=0,Ye=_e.length;oe<Ye;oe++)if(K=_e[oe],C.format!==ti)if(Re!==null)if(Ce){if(De)if(C.layerUpdates.size>0){const He=jc(K.width,K.height,C.format,C.type);for(const Ee of C.layerUpdates){const Xe=K.data.subarray(Ee*He/K.data.BYTES_PER_ELEMENT,(Ee+1)*He/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,K.width,K.height,1,Re,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,le.depth,Re,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,k,K.width,K.height,le.depth,0,K.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,le.depth,Re,Oe,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,k,K.width,K.height,le.depth,0,Re,Oe,K.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ce&&we&&t.texStorage2D(i.TEXTURE_2D,nt,k,_e[0].width,_e[0].height);for(let oe=0,Ye=_e.length;oe<Ye;oe++)K=_e[oe],C.format!==ti?Re!==null?Ce?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,Re,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,k,K.width,K.height,0,K.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?De&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,Re,Oe,K.data):t.texImage2D(i.TEXTURE_2D,oe,k,K.width,K.height,0,Re,Oe,K.data)}else if(C.isDataArrayTexture)if(Ce){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,k,le.width,le.height,le.depth),De)if(C.layerUpdates.size>0){const oe=jc(le.width,le.height,C.format,C.type);for(const Ye of C.layerUpdates){const He=le.data.subarray(Ye*oe/le.data.BYTES_PER_ELEMENT,(Ye+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,le.width,le.height,1,Re,Oe,He)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,Oe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,le.width,le.height,le.depth,0,Re,Oe,le.data);else if(C.isData3DTexture)Ce?(we&&t.texStorage3D(i.TEXTURE_3D,nt,k,le.width,le.height,le.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,Oe,le.data)):t.texImage3D(i.TEXTURE_3D,0,k,le.width,le.height,le.depth,0,Re,Oe,le.data);else if(C.isFramebufferTexture){if(we)if(Ce)t.texStorage2D(i.TEXTURE_2D,nt,k,le.width,le.height);else{let oe=le.width,Ye=le.height;for(let He=0;He<nt;He++)t.texImage2D(i.TEXTURE_2D,He,k,oe,Ye,0,Re,Oe,null),oe>>=1,Ye>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==oe){oe.appendChild(le),d.add(C),oe.onpaint=Xe=>{const xt=Xe.changedElements;for(const bt of d)xt.includes(bt.image)&&(bt.needsUpdate=!0)},oe.requestPaint();return}let Ye;try{Ye=oe.getElementImageDefaultSize(le)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;oe.requestPaint();return}const He=Math.ceil(Ye.width),Ee=Math.ceil(Ye.height);if(He===0||Ee===0)return;(we||O.__width!==He||O.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=He,O.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:He,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ce&&we){const oe=Ke(_e[0]);t.texStorage2D(i.TEXTURE_2D,nt,k,oe.width,oe.height)}for(let oe=0,Ye=_e.length;oe<Ye;oe++)K=_e[oe],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Re,Oe,K):t.texImage2D(i.TEXTURE_2D,oe,k,Re,Oe,K);C.generateMipmaps=!1}else if(Ce){if(we){const oe=Ke(le);t.texStorage2D(i.TEXTURE_2D,nt,k,oe.width,oe.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Oe,le)}else t.texImage2D(i.TEXTURE_2D,0,k,Re,Oe,le);w(C)&&C.mipmapsAutoUpdate===!0&&S(se),Te.__version=ge.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Ae(O,C,W){if(C.image.length!==6)return;const se=Ze(O,C),te=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+W);const ge=n.get(te);if(te.version!==ge.__version||se===!0){t.activeTexture(i.TEXTURE0+W);const Te=_t.getPrimaries(_t.workingColorSpace),ne=C.colorSpace===Ai?null:_t.getPrimaries(C.colorSpace),le=C.colorSpace===Ai||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Re=C.isCompressedTexture||C.image[0].isCompressedTexture,Oe=C.image[0]&&C.image[0].isDataTexture,k=[];for(let Ee=0;Ee<6;Ee++)!Re&&!Oe?k[Ee]=_(C.image[Ee],!0,s.maxCubemapSize):k[Ee]=Oe?C.image[Ee].image:C.image[Ee],k[Ee]=Me(C,k[Ee]);const K=k[0],_e=r.convert(C.format,C.colorSpace),Ce=r.convert(C.type);let we=T(C.internalFormat,_e,Ce,C.normalized,C.colorSpace);const De=C.isVideoTexture!==!0,nt=ge.__version===void 0||se===!0,oe=te.dataReady;let Ye=M(C,K);Fe(i.TEXTURE_CUBE_MAP,C);let He;if(C.isDepthTexture){if(we=m(C.format===hi,C.type),nt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,K.width,K.height,0,_e,Ce,null)}else if(Re){De&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,we,K.width,K.height);for(let Ee=0;Ee<6;Ee++){He=k[Ee].mipmaps;for(let Xe=0;Xe<He.length;Xe++){const xt=He[Xe];C.format!==ti?_e!==null?De?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,0,0,xt.width,xt.height,_e,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,we,xt.width,xt.height,0,xt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,0,0,xt.width,xt.height,_e,Ce,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,we,xt.width,xt.height,0,_e,Ce,xt.data)}}}else{if(He=C.mipmaps,De&&nt){He.length>0&&Ye++;const Ee=Ke(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Oe){De?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,k[Ee].width,k[Ee].height,_e,Ce,k[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,k[Ee].width,k[Ee].height,0,_e,Ce,k[Ee].data);for(let Xe=0;Xe<He.length;Xe++){const bt=He[Xe].image[Ee].image;De?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,0,0,bt.width,bt.height,_e,Ce,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,we,bt.width,bt.height,0,_e,Ce,bt.data)}}else{De?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,_e,Ce,k[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,_e,Ce,k[Ee]);for(let Xe=0;Xe<He.length;Xe++){const xt=He[Xe];De?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,0,0,_e,Ce,xt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,we,_e,Ce,xt.image[Ee])}}}w(C)&&C.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=te.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ye(O,C,W,se,te,ge){const Te=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),le=T(W.internalFormat,Te,ne,W.normalized,W.colorSpace),Re=n.get(C),Oe=n.get(W);if(Oe.__renderTarget=C,!Re.__hasExternalTextures){const k=Math.max(1,C.width>>ge),K=Math.max(1,C.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,le,k,K,C.depth,0,Te,ne,null):t.texImage2D(te,ge,le,k,K,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),me(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,te,Oe.__webglTexture,0,Ge(C)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,te,Oe.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(O,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){const se=C.depthTexture,te=se&&se.isDepthTexture?se.type:null,ge=m(C.stencilBuffer,te),Te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(C),ge,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(C),ge,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ge,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,O)}else{const se=C.textures;for(let te=0;te<se.length;te++){const ge=se[te],Te=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),le=T(ge.internalFormat,Te,ne,ge.normalized,ge.colorSpace);me(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(C),le,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(C),le,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,le,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(O,C,W){const se=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(C.depthTexture);te.__renderTarget=C;const ge=se?C.depthTexture.image[0]:C.depthTexture.image;(!te.__webglTexture||ge.width!==C.width||ge.height!==C.height)&&(ge.width=C.width,ge.height=C.height,C.depthTexture.needsUpdate=!0),se?$(C.depthTexture,0):ee(C.depthTexture,0);const Te=te.__webglTexture,ne=Ge(C),le=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Re=C.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===vi)me(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,le,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Re,le,Te,0);else if(C.depthTexture.format===hi)me(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,le,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Re,le,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(O){const C=n.get(O),W=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const se=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),se){const te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=se}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)Ie(C.__webglFramebuffer[se],O,se);else O.texture.mipmaps.length>0?Ie(C.__webglFramebuffer[0],O,0):Ie(C.__webglFramebuffer,O,0);else if(W){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]===void 0)C.__webglDepthbuffer[se]=i.createRenderbuffer(),je(C.__webglDepthbuffer[se],O,!1);else{const te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),je(C.__webglDepthbuffer,O,!1);else{const te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(O,C,W){const se=n.get(O);C!==void 0&&ye(se.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&tt(O)}function fe(O){const C=O.texture,W=n.get(O),se=n.get(C);O.addEventListener("dispose",D),A(O);const te=O.textures,ge=O.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=C.version,o.memory.textures++),ge){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let le=0;le<C.mipmaps.length;le++)W.__webglFramebuffer[ne][le]=i.createFramebuffer()}else W.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)W.__webglFramebuffer[ne]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,le=te.length;ne<le;ne++){const Re=n.get(te[ne]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&me(O)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<te.length;ne++){const le=te[ne];W.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);const Re=r.convert(le.format,le.colorSpace),Oe=r.convert(le.type),k=T(le.internalFormat,Re,Oe,le.normalized,le.colorSpace,O.isXRRenderTarget===!0),K=Ge(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,k,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),je(W.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)ye(W.__webglFramebuffer[ne][le],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,le);else ye(W.__webglFramebuffer[ne],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);w(C)?S(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,le=te.length;ne<le;ne++){const Re=te[ne],Oe=n.get(Re);let k=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(k=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),Fe(k,Re),ye(W.__webglFramebuffer,O,Re,i.COLOR_ATTACHMENT0+ne,k,0),w(Re)&&S(k)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ne=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,se.__webglTexture),Fe(ne,C),C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)ye(W.__webglFramebuffer[le],O,C,i.COLOR_ATTACHMENT0,ne,le);else ye(W.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,ne,0);w(C)?S(ne):C.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&tt(O)}function B(O){const C=O.textures;for(let W=0,se=C.length;W<se;W++){const te=C[W];if(w(te)&&te.mipmapsAutoUpdate===!0){const ge=E(O),Te=n.get(te).__webglTexture;t.bindTexture(ge,Te),S(ge),t.unbindTexture()}}}const Le=[];function Pe(O){if(O.samples>0){if(me(O)===!1){const C=O.textures,W=O.width,se=O.height;let te=i.COLOR_BUFFER_BIT;const ge=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(O),ne=C.length>1;if(ne)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);const Oe=n.get(C[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,W,se,0,0,W,se,te,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+Re),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Le.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);const Oe=n.get(C[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ge(O){return Math.min(s.maxSamples,O.samples)}function me(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ue(O){const C=o.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function Me(O,C){const W=O.colorSpace,se=O.format,te=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||W!==po&&W!==Ai&&(_t.getTransfer(W)===Pt?(se!==ti||te!==Ln)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",W)),C}function Ke(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=H,this.getTextureUnits=q,this.setTextureUnits=X,this.setTexture2D=ee,this.setTexture2DArray=Y,this.setTexture3D=de,this.setTextureCube=$,this.rebindTextures=he,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=me,this.dispose=R}function fv(i,e){function t(n,s=Ai){let r;const o=_t.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===ti)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Oa||n===Fa||n===za||n===Ba||n===ho||n===Ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Oa)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===za)return r.COMPRESSED_R11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===Qa||n===ja||n===$a||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===fo||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`;class mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gv extends Ni{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",g=new mv,x={},_=t.getContextAttributes();let w=null,S=null;const E=[],T=[],m=new ve;let M=null,A=null;const y=new Un;y.viewport=new Lt;const b=new Un;b.viewport=new Lt;const D=[y,b],N=new _p;let I=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Yo,E[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Yo,E[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Yo,E[Z]=ee),ee.getHandSpace()};function L(Z){const ee=T.indexOf(Z.inputSource);if(ee===-1)return;const Y=E[ee];Y!==void 0&&(Y.update(Z.inputSource,Z.frame,c||o),Y.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<E.length;Z++){const ee=T[Z];ee!==null&&(T[Z]=null,E[Z].disconnect(ee))}I=null,R=null,g.reset();for(const Z in x)delete x[Z];if(e.setRenderTarget(w),h=null,f=null,d=null,s=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),A!==null){const Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,de=null,$=null;_.depth&&($=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=_.stencil?hi:vi,de=_.stencil?_s:ii);const ie={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $t(f.textureWidth,f.textureHeight,{format:ti,type:Ln,depthTexture:new mi(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new $t(h.framebufferWidth,h.framebufferHeight,{format:ti,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Z){for(let ee=0;ee<Z.removed.length;ee++){const Y=Z.removed[ee],de=T.indexOf(Y);de>=0&&(T[de]=null,E[de].disconnect(Y))}for(let ee=0;ee<Z.added.length;ee++){const Y=Z.added[ee];let de=T.indexOf(Y);if(de===-1){for(let ie=0;ie<E.length;ie++)if(ie>=T.length){T.push(Y),de=ie;break}else if(T[ie]===null){T[ie]=Y,de=ie;break}if(de===-1)break}const $=E[de];$&&$.connect(Y)}}function z(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ee=Z.near,Y=Z.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),N.near=b.near=y.near=ee,N.far=b.far=y.far=Y,(I!==N.near||R!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,R=N.far),N.layers.mask=Z.layers.mask|6,y.layers.mask=N.layers.mask&-5,b.layers.mask=N.layers.mask&-3;const de=Z.parent,$=N.cameras;z(N,de);for(let ie=0;ie<$.length;ie++)z($[ie],de);N.projectionMatrix.copy(y.projectionMatrix),N.projectionMatrixInverse.copy(y.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,N,de)};function H(Z,ee,Y){Y===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(Y.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return x[Z]};let q=null;function X(Z,ee){if(u=ee.getViewerPose(c||o),p=ee,u!==null){const Y=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let de=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let be=0;be<Y.length;be++){const Fe=Y[be];let Ze=null;if(h!==null)Ze=h.getViewport(Fe);else{const ce=d.getViewSubImage(f,Fe);Ze=ce.viewport,be===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let Q=D[be];Q===void 0&&(Q=new Un,Q.layers.enable(be),Q.viewport=new Lt,D[be]=Q),Q.matrix.fromArray(Fe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Fe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),be===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(Q)}const $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const be=d.getDepthInformation(Y[0]);be&&be.isValid&&be.texture&&g.init(be,s.renderState)}if($&&$.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let be=0;be<Y.length;be++){const Fe=Y[be].camera;if(Fe){let Ze=x[Fe];Ze||(Ze=new gh,x[Fe]=Ze);const Q=d.getCameraImage(Fe);Ze.sourceTexture=Q}}}}for(let Y=0;Y<E.length;Y++){const de=T[Y],$=E[Y];de!==null&&$!==void 0&&$.update(de,ee,c||o)}q&&q(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const ue=new Ph;ue.setAnimationLoop(X),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}}const xv=new yt,kh=new ct;kh.set(-1,0,0,0,1,0,0,0,1);function vv(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Eh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&h(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Sn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Sn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);const _=e.get(x),w=_.envMap,S=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kh),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function h(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){const _=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,e,t,n){let s={},r={};function o(_,w){const S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,w){let S=s[_.id];S===void 0&&(p(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));const E=w.program;n.updateUBOMapping(_,E);const T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const w=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){const w=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,m=S.length;T<m;T++){const M=S[T];if(Array.isArray(M))for(let A=0,y=M.length;A<y;A++)u(M[A],T,A,E);else u(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,S,E){if(f(_,w,S,E)===!0){const T=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let A=0;A<m.length;A++){const y=m[A],b=v(y,!0);d(y,_.__data,M),M+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function f(_,w,S,E){const T=_.value,m=w+"_"+S;if(Array.isArray(T)){E[m]===void 0&&(E[m]=[]);const M=E[m];let A=!1;for(let y=0;y<T.length;y++)h(T[y],M,y)===!0&&(A=!0);return A}return h(T,E,m)}function h(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{const E=w[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){const w=_.uniforms;let S=0;const E=16;for(let m=0,M=w.length;m<M;m++){const A=Array.isArray(w[m])?w[m]:[w[m]];for(let y=0,b=A.length;y<b;y++){const D=A[y],N=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(w[m])||Array.isArray(D.value);let R=S;for(let P=0,F=N.length;P<F;P++){const z=N[P],H=v(z,I),q=S%E,X=q%H.boundary,ue=q+X;S+=X,ue!==0&&E-ue<H.storage&&(S+=E-ue),P===0&&(R=S),S+=H.storage}const L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((S-R)/Float32Array.BYTES_PER_ELEMENT),D.__offset=R}}const T=S%E;return T>0&&(S+=E-T),_.__size=S,_.__cache={},this}function v(_,w){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){const w=_.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}const Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function Sv(){return jn===null&&(jn=new fh(Mv,16,16,Ki,jt),jn.name="DFG_LUT",jn.minFilter=gn,jn.magFilter=gn,jn.wrapS=Tn,jn.wrapT=Tn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class yv{constructor(e={}){const{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,g=new Set([Ul,Il,Nl]),x=new Set([Ln,ii,js,_s,Ll,Dl]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,T=null;const m=[],M=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let b=!1,D=null,N=null,I=null,R=null;this._outputColorSpace=ke;let L=0,P=0,F=null,z=-1,H=null;const q=new Lt,X=new Lt;let ue=null;const Z=new xe(0);let ee=0,Y=t.width,de=t.height,$=1,ie=null,Ne=null;const be=new Lt(0,0,Y,de),Fe=new Lt(0,0,Y,de);let Ze=!1;const Q=new nr,ce=new kl;let pe=!1,Ae=!1;const ye=new yt,je=new G,Ie=new Lt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function fe(){return F===null?$:1}let B=n;function Le(U,V){return t.getContext(U,V)}let Pe,Ge,me,Ue,Me,Ke,O,C,W,se,te,ge,Te,ne,le,Re,Oe,k,K,_e,Ce,we,De;try{const U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bl}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),B===null){const V="webgl2";if(B=Le(V,U),B===null)throw Le(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(U){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Et("WebGLRenderer: "+U.message),U}function nt(){Pe=new Eg(B),Pe.init(),Ce=new fv(B,Pe),Ge=new pg(B,Pe,e,Ce),me=new uv(B,Pe),Ge.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),N=B.createFramebuffer(),I=B.createFramebuffer(),R=B.createFramebuffer(),Ue=new Rg(B),Me=new Jx,Ke=new hv(B,Pe,me,Me,Ge,Ce,Ue),O=new wg(y),C=new Tp(B),we=new fg(B,C),W=new Tg(B,C,Ue,we),se=new Pg(B,W,C,we,Ue),k=new Cg(B,Ge,Ke),le=new mg(Me),te=new Kx(y,O,Pe,Ge,we,le),ge=new vv(y,Me),Te=new jx,ne=new sv(Pe),Oe=new hg(y,O,me,se,p,l),Re=new cv(y,se,Ge),De=new _v(B,Ue,Ge,me),K=new dg(B,Pe,Ue),_e=new Ag(B,Pe,Ue),Ue.programs=te.programs,y.capabilities=Ge,y.extensions=Pe,y.properties=Me,y.renderLists=Te,y.shadowMap=Re,y.state=me,y.info=Ue}v!==Ln&&(A=new Dg(v,t.width,t.height,a,s,r));const oe=new gv(y,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const U=Pe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Pe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(U){U===void 0||U===$||($=U,this.setSize(Y,de,!1))},this.getSize=function(U){return U.set(Y,de)},this.setSize=function(U,V,re=!0){if(oe.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=U,de=V,t.width=Math.floor(U*$),t.height=Math.floor(V*$),re===!0&&(t.style.width=U+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,V)},this.getDrawingBufferSize=function(U){return U.set(Y*$,de*$).floor()},this.setDrawingBufferSize=function(U,V,re){Y=U,de=V,$=re,t.width=Math.floor(U*re),t.height=Math.floor(V*re),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,V)},this.setEffects=function(U){if(v===Ln){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let V=0;V<U.length;V++)if(U[V].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(q)},this.getViewport=function(U){return U.copy(be)},this.setViewport=function(U,V,re,J){U.isVector4?be.set(U.x,U.y,U.z,U.w):be.set(U,V,re,J),me.viewport(q.copy(be).multiplyScalar(fe()).round())},this.getScissor=function(U){return U.copy(Fe)},this.setScissor=function(U,V,re,J){U.isVector4?Fe.set(U.x,U.y,U.z,U.w):Fe.set(U,V,re,J),me.scissor(X.copy(Fe).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(U){me.setScissorTest(Ze=U)},this.setOpaqueSort=function(U){ie=U},this.setTransparentSort=function(U){Ne=U},this.getClearColor=function(U){return U.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(U=!0,V=!0,re=!0){let J=0;if(U){let j=!1;if(F!==null){const ze=F.texture.format;j=g.has(ze)}if(j){const ze=F.texture.type,Qe=x.has(ze),Be=Oe.getClearColor(),We=Oe.getClearAlpha(),it=Be.r,ot=Be.g,vt=Be.b;Qe?(_[0]=it,_[1]=ot,_[2]=vt,_[3]=We,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=it,w[1]=ot,w[2]=vt,w[3]=We,B.clearBufferiv(B.COLOR,0,w))}else J|=B.COLOR_BUFFER_BIT}V&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),D=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),A!==null&&A.dispose(),Oe.dispose(),Te.dispose(),ne.dispose(),Ke.dispose(),Me.dispose(),O.dispose(),se.dispose(),W.dispose(),we.dispose(),De.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dt),oe.removeEventListener("sessionend",Nn),bn.stop()};function Ye(U){U.preventDefault(),hc("WebGLRenderer: Context Lost."),b=!0}function He(){hc("WebGLRenderer: Context Restored."),b=!1;const U=Ue.autoReset,V=Re.enabled,re=Re.autoUpdate,J=Re.needsUpdate,j=Re.type;nt(),Ue.autoReset=U,Re.enabled=V,Re.autoUpdate=re,Re.needsUpdate=J,Re.type=j}function Ee(U){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Xe(U){const V=U.target;V.removeEventListener("dispose",Xe),xt(V)}function xt(U){bt(U),Me.remove(U)}function bt(U){const V=Me.get(U).programs;V!==void 0&&(V.forEach(function(re){te.releaseProgram(re)}),(U.isShaderMaterial||U.isNodeMaterial)&&te.releaseShaderCache(U))}this.renderBufferDirect=function(U,V,re,J,j,ze){V===null&&(V=tt);const Qe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Be=Gt(U,V,re,J,j);me.setMaterial(J,Qe);let We=re.index,it=1;if(J.wireframe===!0){if(We=W.getWireframeAttribute(re),We===void 0)return;it=2}const ot=re.drawRange,vt=re.attributes.position;let et=ot.start*it,pt=(ot.start+ot.count)*it;ze!==null&&(et=Math.max(et,ze.start*it),pt=Math.min(pt,(ze.start+ze.count)*it)),We!==null?(et=Math.max(et,0),pt=Math.min(pt,We.count)):vt!=null&&(et=Math.max(et,0),pt=Math.min(pt,vt.count));const Ht=pt-et;if(Ht<0||Ht===1/0)return;we.setup(j,J,Be,re,We);let It,Nt=K;if(We!==null&&(It=C.get(We),Nt=_e,Nt.setIndex(It)),j.isMesh)J.wireframe===!0?(me.setLineWidth(J.wireframeLinewidth*fe()),Nt.setMode(B.LINES)):Nt.setMode(B.TRIANGLES);else if(j.isLine){let hn=J.linewidth;hn===void 0&&(hn=1),me.setLineWidth(hn*fe()),j.isLineSegments?Nt.setMode(B.LINES):j.isLineLoop?Nt.setMode(B.LINE_LOOP):Nt.setMode(B.LINE_STRIP)}else j.isPoints?Nt.setMode(B.POINTS):j.isSprite&&Nt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Nt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const hn=j._multiDrawStarts,$e=j._multiDrawCounts,_n=j._multiDrawCount,Rt=We?C.get(We).bytesPerElement:1,zi=Me.get(J).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)zi.setValue(B,"_gl_DrawID",fn),Nt.render(hn[fn]/Rt,$e[fn])}else if(j.isInstancedMesh)Nt.renderInstances(et,Ht,j.count);else if(re.isInstancedBufferGeometry){const hn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,$e=Math.min(re.instanceCount,hn);Nt.renderInstances(et,Ht,$e)}else Nt.render(et,Ht)};function un(U,V,re,J){D!==null&&U.isNodeMaterial&&D.setObject(J,U),pe===!0&&le.setState(U,re,!1),U.transparent===!0&&U.side===cn&&U.forceSinglePass===!1?(U.side=Sn,U.needsUpdate=!0,qe(U,V,J),U.side=Ci,U.needsUpdate=!0,qe(U,V,J),U.side=cn):qe(U,V,J)}this.compile=function(U,V,re=null){re===null&&(re=U),D!==null&&D.renderStart(U,V,re),T=ne.get(re),T.init(V),M.push(T),re.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),U!==re&&U.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,pe=le.init(this.clippingPlanes,Ae),pe===!0&&le.setGlobalState(this.clippingPlanes,V),D!==null&&Re.render(T.state.shadowsArray,re,V);const J=new Set;return U.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ze=j.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){const Be=ze[Qe];un(Be,re,V,j),J.add(Be)}else un(ze,re,V,j),J.add(ze)}),T=M.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(U,V,re=null){const J=this.compile(U,V,re);return new Promise(j=>{function ze(){if(J.forEach(function(Qe){const We=Me.get(Qe).currentProgram;(We===void 0||We.isReady())&&J.delete(Qe)}),J.size===0){j(U);return}setTimeout(ze,10)}Pe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let en=null;function yn(U){en&&en(U)}function Dt(){bn.stop()}function Nn(){bn.start()}const bn=new Ph;bn.setAnimationLoop(yn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(U){en=U,oe.setAnimationLoop(U),U===null?bn.stop():bn.start()},oe.addEventListener("sessionstart",Dt),oe.addEventListener("sessionend",Nn),this.render=function(U,V){if(V!==void 0&&V.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;D!==null&&D.renderStart(U,V);const re=oe.enabled===!0&&oe.isPresenting===!0,J=A!==null&&(F===null||re)&&A.begin(y,F);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(V),V=oe.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,V,F),T=ne.get(U,M.length),T.init(V),T.state.textureUnits=Ke.getTextureUnits(),M.push(T),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ce.setFromArrayCamera(V):Q.setFromProjectionMatrix(ye,qn,V.reversedDepth),Ae=this.localClippingEnabled,pe=le.init(this.clippingPlanes,Ae),E=Te.get(U,m.length),E.init(),m.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Qe=y.xr.getDepthSensingMesh();Qe!==null&&zn(Qe,V,-1/0,y.sortObjects)}zn(U,V,0,y.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),y.sortObjects===!0&&E.sort(ie,Ne),he=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,he&&Oe.addToRenderList(E,U),this.info.autoReset===!0&&this.info.reset(),pe===!0&&le.beginShadows();const j=T.state.shadowsArray;if(Re.render(j,U,V),pe===!0&&le.endShadows(),(J&&A.hasRenderPass())===!1){const Qe=E.opaque,Be=E.transmissive;if(T.setupLights(),V.isArrayCamera){const We=V.cameras;if(Be.length>0)for(let it=0,ot=We.length;it<ot;it++){const vt=We[it];Ui(Qe,Be,U,vt)}he&&Oe.render(U);for(let it=0,ot=We.length;it<ot;it++){const vt=We[it];Ot(E,U,vt,vt.viewport)}}else Be.length>0&&Ui(Qe,Be,U,V),he&&Oe.render(U),Ot(E,U,V)}F!==null&&P===0&&(Ke.updateMultisampleRenderTarget(F),Ke.updateRenderTargetMipmap(F)),J&&A.end(y),U.isScene===!0&&U.onAfterRender(y,U,V),we.resetDefaultState(),z=-1,H=null,M.pop(),M.length>0?(T=M[M.length-1],Ke.setTextureUnits(T.state.textureUnits),pe===!0&&le.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,D!==null&&D.renderEnd()};function zn(U,V,re,J){if(U.visible===!1)return;if(U.layers.test(V.layers)){if(U.isGroup)re=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(V);else if(U.isLight)T.pushLight(U),U.castShadow&&T.pushShadow(U);else if(U.isSprite){const Qe=V.isArrayCamera?ce:Q;if(!U.frustumCulled||U.intersectsFrustum(Qe)){J&&Ie.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ye);const Be=se.update(U),We=U.material;We.visible&&E.push(U,Be,We,re,Ie.z,null,V)}}else if(U.isMesh||U.isLine||U.isPoints){const Qe=V.isArrayCamera?ce:Q;if(!U.frustumCulled||U.intersectsFrustum(Qe)){const Be=se.update(U),We=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ie.copy(U.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Ie.copy(Be.boundingSphere.center)),Ie.applyMatrix4(U.matrixWorld).applyMatrix4(ye)),Array.isArray(We)){const it=Be.groups;for(let ot=0,vt=it.length;ot<vt;ot++){const et=it[ot],pt=We[et.materialIndex];pt&&pt.visible&&E.push(U,Be,pt,re,Ie.z,et,V)}}else We.visible&&E.push(U,Be,We,re,Ie.z,null,V)}}}const ze=U.children;for(let Qe=0,Be=ze.length;Qe<Be;Qe++)zn(ze[Qe],V,re,J)}function Ot(U,V,re,J){const{opaque:j,transmissive:ze,transparent:Qe}=U;T.setupLightsView(re),pe===!0&&le.setGlobalState(y.clippingPlanes,re),J&&me.viewport(q.copy(J)),j.length>0&&Oi(j,V,re),ze.length>0&&Oi(ze,V,re),Qe.length>0&&Oi(Qe,V,re),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ui(U,V,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const et=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new $t(1,1,{generateMipmaps:!0,type:et?jt:Ln,minFilter:Zi,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const ze=T.state.transmissionRenderTarget[J.id],Qe=J.viewport||q;ze.setSize(Qe.z*y.transmissionResolutionScale,Qe.w*y.transmissionResolutionScale);const Be=y.getRenderTarget(),We=y.getActiveCubeFace(),it=y.getActiveMipmapLevel();y.setRenderTarget(ze),y.getClearColor(Z),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),he&&Oe.render(re);const ot=y.toneMapping;y.toneMapping=di;const vt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),pe===!0&&le.setGlobalState(y.clippingPlanes,J),Oi(U,re,J),Ke.updateMultisampleRenderTarget(ze),Ke.updateRenderTargetMipmap(ze),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let pt=0,Ht=V.length;pt<Ht;pt++){const It=V[pt],{object:Nt,geometry:hn,material:$e,group:_n}=It;if($e.side===cn&&Nt.layers.test(J.layers)){const Rt=$e.side;$e.side=Sn,$e.needsUpdate=!0,ae(Nt,re,J,hn,$e,_n),$e.side=Rt,$e.needsUpdate=!0,et=!0}}et===!0&&(Ke.updateMultisampleRenderTarget(ze),Ke.updateRenderTargetMipmap(ze))}y.setRenderTarget(Be,We,it),y.setClearColor(Z,ee),vt!==void 0&&(J.viewport=vt),y.toneMapping=ot}function Oi(U,V,re){const J=V.isScene===!0?V.overrideMaterial:null;for(let j=0,ze=U.length;j<ze;j++){const Qe=U[j],{object:Be,geometry:We,group:it}=Qe;let ot=Qe.material;ot.allowOverride===!0&&J!==null&&(ot=J),Be.layers.test(re.layers)&&ae(Be,V,re,We,ot,it)}}function ae(U,V,re,J,j,ze){D!==null&&j.isNodeMaterial&&D.setObject(U,j),U.onBeforeRender(y,V,re,J,j,ze),U.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),j.onBeforeRender(y,V,re,J,U,ze),j.transparent===!0&&j.side===cn&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,y.renderBufferDirect(re,V,J,j,U,ze),j.side=Ci,j.needsUpdate=!0,y.renderBufferDirect(re,V,J,j,U,ze),j.side=cn):y.renderBufferDirect(re,V,J,j,U,ze),U.onAfterRender(y,V,re,J,j,ze)}function Se(U){let V=0;for(const re of U)re.texture!==null&&V++;return V}function qe(U,V,re){V.isScene!==!0&&(V=tt);const J=Me.get(U),j=T.state.lights,ze=T.state.shadowsArray,Qe=j.state.version,Be=te.getParameters(U,j.state,ze,V,re,T.state.lightProbeGridArray),We=te.getProgramCacheKey(Be);let it=J.programs;J.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;const ot=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;J.envMap=O.get(U.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&U.envMap===null?V.environmentRotation:U.envMapRotation,it===void 0&&(U.addEventListener("dispose",Xe),it=new Map,J.programs=it,J.programVariants=new Map);let vt=it.get(We);if(vt!==void 0){if(J.currentProgram===vt&&J.lightsStateVersion===Qe)return gt(U,Be),vt}else Be.uniforms=te.getUniforms(U),D!==null&&U.isNodeMaterial&&D.build(U,re,Be),U.onBeforeCompile(Be,y),vt=te.acquireProgram(Be,We),it.set(We,vt),J.uniforms=Be.uniforms;const et=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(et.clippingPlanes=le.uniform),gt(U,Be),J.needsLights=Fi(U),J.lightsStateVersion=Qe,J.needsLights&&(et.ambientLightColor.value=j.state.ambient,et.sunLights.value=j.state.sun,et.sunLightShadows.value=j.state.sunShadow,et.directionalLights.value=j.state.directional,et.directionalLightShadows.value=j.state.directionalShadow,et.spotLights.value=j.state.spot,et.spotLightShadows.value=j.state.spotShadow,et.rectAreaLights.value=j.state.rectArea,et.ltc_1.value=j.state.rectAreaLTC1,et.ltc_2.value=j.state.rectAreaLTC2,et.pointLights.value=j.state.point,et.pointLightShadows.value=j.state.pointShadow,et.hemisphereLights.value=j.state.hemi,et.sunShadowMatrix.value=j.state.sunShadowMatrix,et.sunShadowCascade.value=j.state.sunShadowCascade,et.directionalShadowMatrix.value=j.state.directionalShadowMatrix,et.spotLightMatrix.value=j.state.spotLightMatrix,et.spotLightMap.value=j.state.spotLightMap,et.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Se(T.state.lightProbeGridArray),J.currentProgram=vt,J.uniformsList=null,vt}function mt(U,V,re,J,j){const ze=Me.get(U),Qe=ze.currentProgram.id+","+J+","+j;let Be=ze.programVariants.get(Qe);return Be===void 0?(Be=qe(U,V,re),ze.programVariants.set(Qe,Be)):(ze.currentProgram=Be,ze.uniformsList=null,ze.outputColorSpace=J,ze.toneMapping=j),Be}function Mt(U){if(U.uniformsList===null){const V=U.currentProgram.getUniforms();U.uniformsList=oo.seqWithValue(V.seq,U.uniforms)}return U.uniformsList}function gt(U,V){const re=Me.get(U);re.outputColorSpace=V.outputColorSpace,re.batching=V.batching,re.batchingColor=V.batchingColor,re.instancing=V.instancing,re.instancingColor=V.instancingColor,re.instancingMorph=V.instancingMorph,re.skinning=V.skinning,re.morphTargets=V.morphTargets,re.morphNormals=V.morphNormals,re.morphColors=V.morphColors,re.morphTargetsCount=V.morphTargetsCount,re.numClippingPlanes=V.numClippingPlanes,re.numIntersection=V.numClipIntersection,re.vertexAlphas=V.vertexAlphas,re.vertexTangents=V.vertexTangents,re.toneMapping=V.toneMapping}function Gt(U,V,re,J,j){V.isScene!==!0&&(V=tt),Ke.resetTextureUnits();const ze=V.fog,Qe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Be=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:_t.workingColorSpace,We=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,it=O.get(J.envMap||Qe,We),ot=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,vt=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),et=!!re.morphAttributes.position,pt=!!re.morphAttributes.normal,Ht=!!re.morphAttributes.color;let It=di;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(It=y.toneMapping);const Nt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,hn=Nt!==void 0?Nt.length:0,$e=Me.get(J),_n=T.state.lights;if(pe===!0&&(Ae===!0||U!==H)){const Ft=U===H&&J.id===z;le.setState(J,U,Ft)}let Rt=!1,zi=!1;J.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==_n.state.version||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isBatchedMesh&&$e.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&$e.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$e.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$e.instancingMorph===!1&&j.morphTexture!==null||$e.envMap!==it||J.fog===!0&&$e.fog!==ze||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==le.numPlanes||$e.numIntersection!==le.numIntersection)||$e.vertexAlphas!==ot||$e.vertexTangents!==vt||$e.morphTargets!==et||$e.morphNormals!==pt||$e.morphColors!==Ht||$e.morphTargetsCount!==hn||$e.numLightProbeGrids!==Se(T.state.lightProbeGridArray)?Rt=!0:($e.outputColorSpace!==Be||$e.toneMapping!==It)&&(zi=!0):(Rt=!0,$e.__version=J.version);let fn=$e.currentProgram;(Rt===!0||zi===!0)&&(fn=zi===!0?mt(J,V,j,Be,It):qe(J,V,j),D&&J.isNodeMaterial&&D.onUpdateProgram(J,fn,$e));let pr=!1,Si=!1,Bi=!1;const wt=fn.getUniforms(),ln=$e.uniforms;if(me.useProgram(fn.program)&&(pr=!0,Si=!0,Bi=!0),J.id!==z&&(z=J.id,Si=!0),pr||H!==U){me.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",U.projectionMatrix),wt.setValue(B,"viewMatrix",U.matrixWorldInverse);const tn=wt.map.cameraPosition;tn!==void 0&&tn.setValue(B,je.setFromMatrixPosition(U.matrixWorld)),Ge.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),H!==U&&(H=U,Si=!0,Bi=!0)}if($e.needsLights&&(_n.state.sunShadowMap.length>0&&wt.setValue(B,"sunShadowMap",_n.state.sunShadowMap,Ke),_n.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",_n.state.directionalShadowMap,Ke),_n.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",_n.state.spotShadowMap,Ke),_n.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",_n.state.pointShadowMap,Ke)),j.isSkinnedMesh){wt.setOptional(B,j,"bindMatrix"),wt.setOptional(B,j,"bindMatrixInverse");const Ft=j.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),wt.setValue(B,"boneTexture",Ft.boneTexture,Ke))}j.isBatchedMesh&&(wt.setOptional(B,j,"batchingTexture"),wt.setValue(B,"batchingTexture",j._matricesTexture,Ke),wt.setOptional(B,j,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",j._indirectTexture,Ke),wt.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",j._colorsTexture,Ke));const Bn=re.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&k.update(j,re,fn),(Si||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,wt.setValue(B,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Sv()),Si){if(wt.setValue(B,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&wn(ln,Bi),ze&&J.fog===!0&&ge.refreshFogUniforms(ln,ze),ge.refreshMaterialUniforms(ln,J,$,de,T.state.transmissionRenderTarget[U.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Ft=S;let tn=0;for(const Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(Ft.textures[tn]=Kn.texture,Ft.min[tn]=Kn.boundingBox.min,Ft.max[tn]=Kn.boundingBox.max,Ft.resolution[tn]=Kn.resolution,Ft.intensity[tn]=Kn.intensity,tn++);for(const Kn in Ft)Ft[Kn].length=tn;ln.probesSH.value=Ft.textures,ln.probesMin.value=Ft.min,ln.probesMax.value=Ft.max,ln.probesResolution.value=Ft.resolution,ln.probesIntensity.value=Ft.intensity}oo.upload(B,Mt($e),ln,Ke)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(oo.upload(B,Mt($e),ln,Ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(B,"center",j.center),wt.setValue(B,"modelViewMatrix",j.modelViewMatrix),wt.setValue(B,"normalMatrix",j.normalMatrix),wt.setValue(B,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){const Ft=J.uniformsGroups;for(let tn=0,Kn=Ft.length;tn<Kn;tn++){const sc=Ft[tn];De.update(sc,fn),De.bind(sc,fn)}}return fn}function wn(U,V){U.ambientLightColor.needsUpdate=V,U.sunLights.needsUpdate=V,U.sunLightShadows.needsUpdate=V,U.directionalLights.needsUpdate=V,U.directionalLightShadows.needsUpdate=V,U.pointLights.needsUpdate=V,U.pointLightShadows.needsUpdate=V,U.spotLights.needsUpdate=V,U.spotLightShadows.needsUpdate=V,U.rectAreaLights.needsUpdate=V,U.hemisphereLights.needsUpdate=V}function Fi(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(U,V,re){const J=Me.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Me.get(U.texture).__webglTexture=V,Me.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:re,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,V){const re=Me.get(U);re.__webglFramebuffer=V,re.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(U,V=0,re=0){F=U,L=V,P=re;let J=null,j=!1,ze=!1;if(U){const Be=Me.get(U);if(Be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,Be.__webglFramebuffer),q.copy(U.viewport),X.copy(U.scissor),ue=U.scissorTest,me.viewport(q),me.scissor(X),me.setScissorTest(ue),z=-1;return}else if(Be.__webglFramebuffer===void 0)Ke.setupRenderTarget(U);else if(Be.__hasExternalTextures)Ke.rebindTextures(U,Me.get(U.texture).__webglTexture,Me.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ot=U.depthTexture;if(Be.__boundDepthTexture!==ot){if(ot!==null&&Me.has(ot)&&(U.width!==ot.image.width||U.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(U)}}const We=U.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);const it=Me.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(it[V])?J=it[V][re]:J=it[V],j=!0):U.samples>0&&Ke.useMultisampledRTT(U)===!1?J=Me.get(U).__webglMultisampledFramebuffer:Array.isArray(it)?J=it[re]:J=it,q.copy(U.viewport),X.copy(U.scissor),ue=U.scissorTest}else q.copy(be).multiplyScalar($).round(),X.copy(Fe).multiplyScalar($).round(),ue=Ze;if(re!==0&&(J=N),me.bindFramebuffer(B.FRAMEBUFFER,J)&&me.drawBuffers(U,J),me.viewport(q),me.scissor(X),me.setScissorTest(ue),j){const Be=Me.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Be.__webglTexture,re)}else if(ze){const Be=V;for(let We=0;We<U.textures.length;We++){const it=Me.get(U.textures[We]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+We,it.__webglTexture,re,Be)}}else if(U!==null&&re!==0){const Be=Me.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,re)}z=-1};function Mi(U){const V=Me.get(U);return(V.__readFormat!==U.format||V.__readType!==U.type)&&(V.__readFormat=U.format,V.__readType=U.type,V.__formatReadable=Ge.textureFormatReadable(U.format),V.__typeReadable=Ge.textureTypeReadable(U.type)),V}this.readRenderTargetPixels=function(U,V,re,J,j,ze,Qe,Be=0){if(!(U&&U.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Me.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe]),Array.isArray(We)&&(We=We[0]),We){const it=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,We);try{const ot=U.textures[Be],vt=ot.format,et=ot.type;U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);const pt=Mi(ot);if(pt.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=U.width-J&&re>=0&&re<=U.height-j&&B.readPixels(V,re,J,j,Ce.convert(vt),Ce.convert(et),ze)}finally{me.bindFramebuffer(B.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(U,V,re,J,j,ze,Qe,Be=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Me.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe]),Array.isArray(We)&&(We=We[0]),We)if(V>=0&&V<=U.width-J&&re>=0&&re<=U.height-j){const it=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,We);const ot=U.textures[Be],vt=ot.format,et=ot.type;U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);const pt=Mi(ot);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ht),B.bufferData(B.PIXEL_PACK_BUFFER,ze.byteLength,B.STREAM_READ),B.readPixels(V,re,J,j,Ce.convert(vt),Ce.convert(et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(B.READ_FRAMEBUFFER,it);const It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bf(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ht),B.deleteSync(It),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,V=null,re=0){const J=Math.pow(2,-re),j=Math.floor(U.image.width*J),ze=Math.floor(U.image.height*J),Qe=V!==null?V.x:0,Be=V!==null?V.y:0;Ke.setTexture2D(U,0),me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,Qe,Be,j,ze),me.unbindTexture()},this.copyTextureToTexture=function(U,V,re=null,J=null,j=0,ze=0){let Qe,Be,We,it,ot,vt,et,pt,Ht;const It=U.isCompressedTexture?U.mipmaps[ze]:U.image;if(re!==null)Qe=re.max.x-re.min.x,Be=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,it=re.min.x,ot=re.min.y,vt=re.isBox3?re.min.z:0;else{const wt=Math.pow(2,-j);Qe=Math.floor(U.width*wt),Be=Math.floor(U.height*wt),U.isDataArrayTexture?We=It.depth:U.isData3DTexture?We=Math.floor(It.depth*wt):We=1,it=0,ot=0,vt=0}J!==null?(et=J.x,pt=J.y,Ht=J.z):(et=0,pt=0,Ht=0);const Nt=Ce.convert(V.format),hn=Ce.convert(V.type);let $e;V.isData3DTexture?(Ke.setTexture3D(V,0),$e=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ke.setTexture2DArray(V,0),$e=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(V,0),$e=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);const _n=me.getParameter(B.UNPACK_ROW_LENGTH),Rt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),zi=me.getParameter(B.UNPACK_SKIP_PIXELS),fn=me.getParameter(B.UNPACK_SKIP_ROWS),pr=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,it),me.pixelStorei(B.UNPACK_SKIP_ROWS,ot),me.pixelStorei(B.UNPACK_SKIP_IMAGES,vt);const Si=U.isDataArrayTexture||U.isData3DTexture,Bi=V.isDataArrayTexture||V.isData3DTexture;if(U.isDepthTexture){const wt=Me.get(U),ln=Me.get(V),Bn=Me.get(wt.__renderTarget),Ft=Me.get(ln.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let tn=0;tn<We;tn++)Si&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,j,vt+tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(V).__webglTexture,ze,Ht+tn)),B.blitFramebuffer(it,ot,it+Qe,ot+Be,et,pt,et+Qe,pt+Be,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||U.isRenderTargetTexture||Me.has(U)){const wt=Me.get(U),ln=Me.get(V);me.bindFramebuffer(B.READ_FRAMEBUFFER,I),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,R);for(let Bn=0;Bn<We;Bn++)Si?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,j,vt+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,j),Bi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,ze,Ht+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,ze),j!==0?B.blitFramebuffer(it,ot,it+Qe,ot+Be,et,pt,et+Qe,pt+Be,B.COLOR_BUFFER_BIT,B.NEAREST):Bi?B.copyTexSubImage3D($e,ze,et,pt,Ht+Bn,it,ot,Qe,Be):B.copyTexSubImage2D($e,ze,et,pt,it,ot,Qe,Be);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bi?U.isDataTexture||U.isData3DTexture?B.texSubImage3D($e,ze,et,pt,Ht,Qe,Be,We,Nt,hn,It.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D($e,ze,et,pt,Ht,It.width,It.height,We,Nt,It.data):B.texSubImage3D($e,ze,et,pt,Ht,Qe,Be,We,Nt,hn,It):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ze,et,pt,Qe,Be,Nt,hn,It.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ze,et,pt,It.width,It.height,Nt,It.data):B.texSubImage2D(B.TEXTURE_2D,ze,et,pt,Qe,Be,Nt,hn,It);me.pixelStorei(B.UNPACK_ROW_LENGTH,_n),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,zi),me.pixelStorei(B.UNPACK_SKIP_ROWS,fn),me.pixelStorei(B.UNPACK_SKIP_IMAGES,pr),ze===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap($e),me.unbindTexture()},this.initRenderTarget=function(U){Me.get(U).__webglFramebuffer===void 0&&Ke.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ke.setTextureCube(U,0):U.isData3DTexture?Ke.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ke.setTexture2DArray(U,0):Ke.setTexture2D(U,0),me.unbindTexture()},this.resetState=function(){L=0,P=0,F=null,me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}const Mu={type:"change"},Zl={type:"start"},Hh={type:"end"},Xr=new Co,Su=new $n,bv=Math.cos(70*Xt.DEG2RAD),nn=new G,En=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ga=1e-6;class wv extends wp{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Li,this._lastTargetPosition=new G,this._quat=new Li().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qc,this._sphericalDelta=new Qc,this._scale=1,this._panOffset=new G,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new G,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tv.bind(this),this._onPointerDown=Ev.bind(this),this._onPointerUp=Av.bind(this),this._onContextMenu=Iv.bind(this),this._onMouseWheel=Pv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Dv.bind(this),this._onTouchMove=Nv.bind(this),this._onMouseDown=Rv.bind(this),this._onMouseMove=Cv.bind(this),this._interceptControlDown=Uv.bind(this),this._interceptControlUp=Ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Mu),this.update(),this.state=Ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=nn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xr.origin.copy(this.object.position),Xr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xr.direction))<bv?this.object.lookAt(this.target):(Su.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xr.intersectPlane(Su,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ga||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ga||this._lastTargetPosition.distanceToSquared(this.target)>ga?(this.dispatchEvent(Mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ev(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Tv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Av(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hh),this.state=Ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ct.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(Zl)}function Cv(i){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(i.preventDefault(),this.dispatchEvent(Zl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hh))}function Lv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Dv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1){this.state=Ct.NONE;break}this._handleTouchStartRotate(i),this.state=Ct.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1){this.state=Ct.NONE;break}this._handleTouchStartPan(i),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ct.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(Zl)}function Nv(i){switch(this._trackPointer(i),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ct.NONE}}function Iv(i){this.enabled!==!1&&i.preventDefault()}function Uv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ov(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const pl=512,Vh=32,yu=new Lt;function Fv(i,e){let t=i.value;Object.defineProperty(i,"value",{get:()=>t,set:n=>{On(e),t=n}})}class lr extends Je{constructor(){const e=lr.SkyShader,t=new sn({name:e.name,uniforms:Yn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Sn,depthWrite:!1});super(new lt(1,1,1),t),Fv(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new $t(pl,pl,{type:jt,format:Ro,depthBuffer:!1,generateMipmaps:!0,minFilter:Zi,magFilter:gn,wrapS:vn,wrapT:vn});const n=new At;n.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new st([0,2,0,0,2,0],2)),this._noiseMesh=new Je(n,new sn({name:xa.name,vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;const s=new Do(-1,1,1,-1,0,1),r=this._noiseTarget,o=this._noiseMesh;let a=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,u,d){a===!0&&(a=!1,l(c,d)),c.getCurrentViewport(yu),t.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*yu.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function l(c,u){const d=c.getRenderTarget(),f=c.getActiveCubeFace(),h=c.getActiveMipmapLevel(),p=c.xr.enabled,v=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(o,s),c.xr.enabled=p,c.shadowMap.autoUpdate=v,c.setRenderTarget(d,f,h);const g=u.viewport;g!==void 0&&c.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}}const xa={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Vh}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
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

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};lr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new xe(.451084,.681483,1)},mieAlbedo:{value:new xe(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new xe(.3125,1,.04375)},sunPosition:{value:new G},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new G(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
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
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${pl}.0;
		const float NOISE_CELLS = ${Vh}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class zv extends Je{constructor(e,t={}){super(e),this.isWater=!0;const n=this,s=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new G(.70707,.70707,0),d=new xe(t.sunColor!==void 0?t.sunColor:16777215),f=new xe(t.waterColor!==void 0?t.waterColor:8355711),h=t.eye!==void 0?t.eye:new G(0,0,0),p=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:Ci,g=t.fog!==void 0?t.fog:!1,x=new $n,_=new G,w=new G,S=new G,E=new yt,T=new G(0,0,-1),m=new Lt,M=new G,A=new G,y=new Lt,b=new yt,D=new Un,N=new $t(s,r,{type:jt}),I={name:"MirrorShader",uniforms:Yn.merge([Ve.fog,Ve.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new yt},sunColor:{value:new xe(8355711)},sunDirection:{value:new G(.70707,.70707,0)},eye:{value:new G},waterColor:{value:new xe(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = uv * ( 1.0 / 103.0 ) + time * vec2( 1.0 / 17.0, 1.0 / 29.0 );
					vec2 uv1 = uv * ( 1.0 / 107.0 ) - time * vec2( - 1.0 / 19.0, 1.0 / 31.0 );
					vec2 uv2 = uv * vec2( 1.0 / 8907.0, 1.0 / 9803.0 ) + time * vec2( 1.0 / 101.0, 1.0 / 97.0 );
					vec2 uv3 = uv * vec2( 1.0 / 1091.0, 1.0 / 1027.0 ) - time * vec2( 1.0 / 109.0, - 1.0 / 113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = reflect( - sunDirection, surfaceNormal );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye - worldPosition.xyz;
					float invDistance = inversesqrt( dot( worldToEye, worldToEye ) );
					vec3 eyeDirection = worldToEye * invDistance;
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					vec2 viewRight = vec2( viewMatrix[ 0 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
					vec2 normalTilt = vec2(
						surfaceNormal.x * viewRight.x + surfaceNormal.z * viewRight.y,
						surfaceNormal.z * viewRight.x - surfaceNormal.x * viewRight.y
					);
					vec2 distortion = - normalTilt * ( 0.001 + invDistance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float oneMinusTheta = 1.0 - theta;
					float oneMinusTheta2 = oneMinusTheta * oneMinusTheta;
					float reflectance = 0.02 + 0.98 * ( oneMinusTheta2 * oneMinusTheta2 * oneMinusTheta );
					vec3 scatter = theta * waterColor;
					float shadowMask = getShadowMask();
					vec3 albedo = mix( ( diffuseLight * 0.3 + scatter ) * shadowMask, reflectionSample + specularLight * shadowMask, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},R=new sn({name:I.name,uniforms:Yn.clone(I.uniforms),vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,transparent:a<1,lights:!0,side:v,fog:g});R.uniforms.mirrorSampler.value=N.texture,R.uniforms.textureMatrix.value=b,R.uniforms.alpha.value=a,R.uniforms.time.value=l,R.uniforms.normalSampler.value=c,R.uniforms.sunColor.value=d,R.uniforms.waterColor.value=f,R.uniforms.sunDirection.value=u,R.uniforms.distortionScale.value=p,R.uniforms.eye.value=h,n.material=R,n.onBeforeRender=function(L,P,F){if(w.setFromMatrixPosition(n.matrixWorld),S.setFromMatrixPosition(F.matrixWorld),E.extractRotation(n.matrixWorld),_.set(0,0,1),_.applyMatrix4(E),M.subVectors(w,S),M.dot(_)>0)return;M.reflect(_).negate(),M.add(w),E.extractRotation(F.matrixWorld),T.set(0,0,-1),T.applyMatrix4(E),T.add(S),A.subVectors(w,T),A.reflect(_).negate(),A.add(w),D.position.copy(M),D.up.set(0,1,0),D.up.applyMatrix4(E),D.up.reflect(_),D.lookAt(A),D.far=F.far,D.updateMatrixWorld(),D.projectionMatrix.copy(F.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(D.projectionMatrix),b.multiply(D.matrixWorldInverse),x.setFromNormalAndCoplanarPoint(_,w),x.applyMatrix4(D.matrixWorldInverse),m.set(x.normal.x,x.normal.y,x.normal.z,x.constant);const z=D.projectionMatrix;y.x=(Math.sign(m.x)+z.elements[8])/z.elements[0],y.y=(Math.sign(m.y)+z.elements[9])/z.elements[5],y.z=-1,y.w=(1+z.elements[10])/z.elements[14],m.multiplyScalar(2/m.dot(y)),z.elements[2]=m.x,z.elements[6]=m.y,z.elements[10]=m.z+1-o,z.elements[14]=m.w,h.setFromMatrixPosition(F.matrixWorld);const H=L.getRenderTarget(),q=L.xr.enabled,X=L.shadowMap.autoUpdate;n.visible=!1,L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(N),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(P,D),n.visible=!0,L.xr.enabled=q,L.shadowMap.autoUpdate=X,L.setRenderTarget(H);const ue=F.viewport;ue!==void 0&&L.state.viewport(ue)},this.dispose=()=>{super.dispose(),N.dispose(),n.material.dispose()}}}const ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $i{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bv=new Do(-1,1,1,-1,0,1);class Gv extends At{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const kv=new Gv;class Uo{constructor(e){this._mesh=new Je(kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dr extends $i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yn.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Uo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class bu extends $i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Hv extends $i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Vv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dr(ao),this.copyPass.material.blending=qi,this.timer=new Mp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bu!==void 0&&(o instanceof bu?n=!0:o instanceof Hv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wv extends $i{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Xv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ys extends $i{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,o,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new $t(r,o,{type:jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new $t(r,o,{type:jt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Xv;this.highPassUniforms=Yn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yn.clone(ao.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,premultipliedAlpha:!0,blending:uo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new Ii,this._fsQuad=new Uo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ys.BlurDirectionX=new ve(1,0);ys.BlurDirectionY=new ve(0,1);const qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qv extends $i{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yn.clone(qr.uniforms),this.material=new Th({name:qr.name,uniforms:this.uniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader}),this._fsQuad=new Uo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===El?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Yr={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ve(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Zr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ve(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) textureLod( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * textureLod( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return textureLod( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = textureLod( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = textureLod( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},va={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ve(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return textureLod( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = textureLod( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = textureLod( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Yv extends $i{constructor(){super(),this._edgesRT=new $t(1,1,{depthBuffer:!1,type:jt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new $t(1,1,{depthBuffer:!1,type:jt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new rn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=gn,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new rn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Bt,this._searchTexture.minFilter=Bt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Yn.clone(Yr.uniforms),this._materialEdges=new sn({defines:Object.assign({},Yr.defines),uniforms:this._uniformsEdges,vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader}),this._uniformsWeights=Yn.clone(Zr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new sn({defines:Object.assign({},Zr.defines),uniforms:this._uniformsWeights,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._uniformsBlend=Yn.clone(va.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new sn({uniforms:this._uniformsBlend,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new Uo(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}function xn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(d)}for(const u in r){const d=wu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][f]);const p=wu(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function wu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Dn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Vt(o,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){const v=u.getComponent(f,p);a.setComponent(f+d,p,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}const Zv=new Float64Array(1);new Int32Array(Zv.buffer);function lo(i,e){return i==null||e==null?NaN:i<e?-1:i>e?1:i>=e?0:NaN}function Kv(i,e){return i==null||e==null?NaN:e<i?-1:e>i?1:e>=i?0:NaN}function Wh(i){let e,t,n;i.length!==2?(e=lo,t=(a,l)=>lo(i(a),l),n=(a,l)=>i(a)-l):(e=i===lo||i===Kv?i:Jv,t=i,n=i);function s(a,l,c=0,u=a.length){if(c<u){if(e(l,l)!==0)return u;do{const d=c+u>>>1;t(a[d],l)<0?c=d+1:u=d}while(c<u)}return c}function r(a,l,c=0,u=a.length){if(c<u){if(e(l,l)!==0)return u;do{const d=c+u>>>1;t(a[d],l)<=0?c=d+1:u=d}while(c<u)}return c}function o(a,l,c=0,u=a.length){const d=s(a,l,c,u-1);return d>c&&n(a[d-1],l)>-n(a[d],l)?d-1:d}return{left:s,center:o,right:r}}function Jv(){return 0}function Qv(i){return i===null?NaN:+i}Wh(lo);Wh(Qv).center;class jv{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){const t=this._partials;let n=0;for(let s=0;s<this._n&&s<32;s++){const r=t[s],o=e+r,a=Math.abs(e)<Math.abs(r)?e-(o-r):r-(o-e);a&&(t[n++]=a),e=o}return t[n]=e,this._n=n+1,this}valueOf(){const e=this._partials;let t=this._n,n,s,r,o=0;if(t>0){for(o=e[--t];t>0&&(n=o,s=e[--t],o=n+s,r=s-(o-n),!r););t>0&&(r<0&&e[t-1]<0||r>0&&e[t-1]>0)&&(s=r*2,n=o+s,s==n-o&&(o=n))}return o}}function*$v(i){for(const e of i)yield*e}function Xh(i){return Array.from($v(i))}var Ut=1e-6,St=Math.PI,An=St/2,Eu=St/4,Fn=St*2,Pn=180/St,Kt=St/180,Wt=Math.abs,qh=Math.atan,cr=Math.atan2,qt=Math.cos,e_=Math.exp,t_=Math.log,Yt=Math.sin,n_=Math.sign||function(i){return i>0?1:i<0?-1:0},Oo=Math.sqrt,i_=Math.tan;function s_(i){return i>1?0:i<-1?St:Math.acos(i)}function ur(i){return i>1?An:i<-1?-An:Math.asin(i)}function Hs(){}function So(i,e){i&&Au.hasOwnProperty(i.type)&&Au[i.type](i,e)}var Tu={Feature:function(i,e){So(i.geometry,e)},FeatureCollection:function(i,e){for(var t=i.features,n=-1,s=t.length;++n<s;)So(t[n].geometry,e)}},Au={Sphere:function(i,e){e.sphere()},Point:function(i,e){i=i.coordinates,e.point(i[0],i[1],i[2])},MultiPoint:function(i,e){for(var t=i.coordinates,n=-1,s=t.length;++n<s;)i=t[n],e.point(i[0],i[1],i[2])},LineString:function(i,e){ml(i.coordinates,e,0)},MultiLineString:function(i,e){for(var t=i.coordinates,n=-1,s=t.length;++n<s;)ml(t[n],e,0)},Polygon:function(i,e){Ru(i.coordinates,e)},MultiPolygon:function(i,e){for(var t=i.coordinates,n=-1,s=t.length;++n<s;)Ru(t[n],e)},GeometryCollection:function(i,e){for(var t=i.geometries,n=-1,s=t.length;++n<s;)So(t[n],e)}};function ml(i,e,t){var n=-1,s=i.length-t,r;for(e.lineStart();++n<s;)r=i[n],e.point(r[0],r[1],r[2]);e.lineEnd()}function Ru(i,e){var t=-1,n=i.length;for(e.polygonStart();++t<n;)ml(i[t],e,1);e.polygonEnd()}function r_(i,e){i&&Tu.hasOwnProperty(i.type)?Tu[i.type](i,e):So(i,e)}function gl(i){return[cr(i[1],i[0]),ur(i[2])]}function bs(i){var e=i[0],t=i[1],n=qt(t);return[n*qt(e),n*Yt(e),Yt(t)]}function Kr(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function yo(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function _a(i,e){i[0]+=e[0],i[1]+=e[1],i[2]+=e[2]}function Jr(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function xl(i){var e=Oo(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]);i[0]/=e,i[1]/=e,i[2]/=e}function vl(i,e){function t(n,s){return n=i(n,s),e(n[0],n[1])}return i.invert&&e.invert&&(t.invert=function(n,s){return n=e.invert(n,s),n&&i.invert(n[0],n[1])}),t}function _l(i,e){return Wt(i)>St&&(i-=Math.round(i/Fn)*Fn),[i,e]}_l.invert=_l;function Yh(i,e,t){return(i%=Fn)?e||t?vl(Pu(i),Lu(e,t)):Pu(i):e||t?Lu(e,t):_l}function Cu(i){return function(e,t){return e+=i,Wt(e)>St&&(e-=Math.round(e/Fn)*Fn),[e,t]}}function Pu(i){var e=Cu(i);return e.invert=Cu(-i),e}function Lu(i,e){var t=qt(i),n=Yt(i),s=qt(e),r=Yt(e);function o(a,l){var c=qt(l),u=qt(a)*c,d=Yt(a)*c,f=Yt(l),h=f*t+u*n;return[cr(d*s-h*r,u*t-f*n),ur(h*s+d*r)]}return o.invert=function(a,l){var c=qt(l),u=qt(a)*c,d=Yt(a)*c,f=Yt(l),h=f*s-d*r;return[cr(d*s+f*r,u*t+h*n),ur(h*t-u*n)]},o}function o_(i){i=Yh(i[0]*Kt,i[1]*Kt,i.length>2?i[2]*Kt:0);function e(t){return t=i(t[0]*Kt,t[1]*Kt),t[0]*=Pn,t[1]*=Pn,t}return e.invert=function(t){return t=i.invert(t[0]*Kt,t[1]*Kt),t[0]*=Pn,t[1]*=Pn,t},e}function a_(i,e,t,n,s,r){if(t){var o=qt(e),a=Yt(e),l=n*t;s==null?(s=e+n*Fn,r=e-l/2):(s=Du(o,s),r=Du(o,r),(n>0?s<r:s>r)&&(s+=n*Fn));for(var c,u=s;n>0?u>r:u<r;u-=l)c=gl([o,-a*qt(u),-a*Yt(u)]),i.point(c[0],c[1])}}function Du(i,e){e=bs(e),e[0]-=i,xl(e);var t=s_(-e[1]);return((-e[2]<0?-t:t)+Fn-Ut)%Fn}function Zh(){var i=[],e;return{point:function(t,n,s){e.push([t,n,s])},lineStart:function(){i.push(e=[])},lineEnd:Hs,rejoin:function(){i.length>1&&i.push(i.pop().concat(i.shift()))},result:function(){var t=i;return i=[],e=null,t}}}function co(i,e){return Wt(i[0]-e[0])<Ut&&Wt(i[1]-e[1])<Ut}function Qr(i,e,t,n){this.x=i,this.z=e,this.o=t,this.e=n,this.v=!1,this.n=this.p=null}function Kh(i,e,t,n,s){var r=[],o=[],a,l;if(i.forEach(function(p){if(!((v=p.length-1)<=0)){var v,g=p[0],x=p[v],_;if(co(g,x)){if(!g[2]&&!x[2]){for(s.lineStart(),a=0;a<v;++a)s.point((g=p[a])[0],g[1]);s.lineEnd();return}x[0]+=2*Ut}r.push(_=new Qr(g,p,null,!0)),o.push(_.o=new Qr(g,null,_,!1)),r.push(_=new Qr(x,p,null,!1)),o.push(_.o=new Qr(x,null,_,!0))}}),!!r.length){for(o.sort(e),Nu(r),Nu(o),a=0,l=o.length;a<l;++a)o[a].e=t=!t;for(var c=r[0],u,d;;){for(var f=c,h=!0;f.v;)if((f=f.n)===c)return;u=f.z,s.lineStart();do{if(f.v=f.o.v=!0,f.e){if(h)for(a=0,l=u.length;a<l;++a)s.point((d=u[a])[0],d[1]);else n(f.x,f.n.x,1,s);f=f.n}else{if(h)for(u=f.p.z,a=u.length-1;a>=0;--a)s.point((d=u[a])[0],d[1]);else n(f.x,f.p.x,-1,s);f=f.p}f=f.o,u=f.z,h=!h}while(!f.v);s.lineEnd()}}}function Nu(i){if(e=i.length){for(var e,t=0,n=i[0],s;++t<e;)n.n=s=i[t],s.p=n,n=s;n.n=s=i[0],s.p=n}}function Ma(i){return Wt(i[0])<=St?i[0]:n_(i[0])*((Wt(i[0])+St)%Fn-St)}function l_(i,e){var t=Ma(e),n=e[1],s=Yt(n),r=[Yt(t),-qt(t),0],o=0,a=0,l=new jv;s===1?n=An+Ut:s===-1&&(n=-An-Ut);for(var c=0,u=i.length;c<u;++c)if(f=(d=i[c]).length)for(var d,f,h=d[f-1],p=Ma(h),v=h[1]/2+Eu,g=Yt(v),x=qt(v),_=0;_<f;++_,p=S,g=T,x=m,h=w){var w=d[_],S=Ma(w),E=w[1]/2+Eu,T=Yt(E),m=qt(E),M=S-p,A=M>=0?1:-1,y=A*M,b=y>St,D=g*T;if(l.add(cr(D*A*Yt(y),x*m+D*qt(y))),o+=b?M+A*Fn:M,b^p>=t^S>=t){var N=yo(bs(h),bs(w));xl(N);var I=yo(r,N);xl(I);var R=(b^M>=0?-1:1)*ur(I[2]);(n>R||n===R&&(N[0]||N[1]))&&(a+=b^M>=0?1:-1)}}return(o<-Ut||o<Ut&&l<-1e-12)^a&1}function Jh(i,e,t,n){return function(s){var r=e(s),o=Zh(),a=e(o),l=!1,c,u,d,f={point:h,lineStart:v,lineEnd:g,polygonStart:function(){f.point=x,f.lineStart=_,f.lineEnd=w,u=[],c=[]},polygonEnd:function(){f.point=h,f.lineStart=v,f.lineEnd=g,u=Xh(u);var S=l_(c,n);u.length?(l||(s.polygonStart(),l=!0),Kh(u,u_,S,t,s)):S&&(l||(s.polygonStart(),l=!0),s.lineStart(),t(null,null,1,s),s.lineEnd()),l&&(s.polygonEnd(),l=!1),u=c=null},sphere:function(){s.polygonStart(),s.lineStart(),t(null,null,1,s),s.lineEnd(),s.polygonEnd()}};function h(S,E){i(S,E)&&s.point(S,E)}function p(S,E){r.point(S,E)}function v(){f.point=p,r.lineStart()}function g(){f.point=h,r.lineEnd()}function x(S,E){d.push([S,E]),a.point(S,E)}function _(){a.lineStart(),d=[]}function w(){x(d[0][0],d[0][1]),a.lineEnd();var S=a.clean(),E=o.result(),T,m=E.length,M,A,y;if(d.pop(),c.push(d),d=null,!!m){if(S&1){if(A=E[0],(M=A.length-1)>0){for(l||(s.polygonStart(),l=!0),s.lineStart(),T=0;T<M;++T)s.point((y=A[T])[0],y[1]);s.lineEnd()}return}m>1&&S&2&&E.push(E.pop().concat(E.shift())),u.push(E.filter(c_))}}return f}}function c_(i){return i.length>1}function u_(i,e){return((i=i.x)[0]<0?i[1]-An-Ut:An-i[1])-((e=e.x)[0]<0?e[1]-An-Ut:An-e[1])}var Iu=Jh(function(){return!0},h_,d_,[-St,-An]);function h_(i){var e=NaN,t=NaN,n=NaN,s;return{lineStart:function(){i.lineStart(),s=1},point:function(r,o){var a=r>0?St:-St,l=Wt(r-e);Wt(l-St)<Ut?(i.point(e,t=(t+o)/2>0?An:-An),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),i.point(r,t),s=0):n!==a&&l>=St&&(Wt(e-n)<Ut&&(e-=n*Ut),Wt(r-a)<Ut&&(r-=a*Ut),t=f_(e,t,r,o),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),s=0),i.point(e=r,t=o),n=a},lineEnd:function(){i.lineEnd(),e=t=NaN},clean:function(){return 2-s}}}function f_(i,e,t,n){var s,r,o=Yt(i-t);return Wt(o)>Ut?qh((Yt(e)*(r=qt(n))*Yt(t)-Yt(n)*(s=qt(e))*Yt(i))/(s*r*o)):(e+n)/2}function d_(i,e,t,n){var s;if(i==null)s=t*An,n.point(-St,s),n.point(0,s),n.point(St,s),n.point(St,0),n.point(St,-s),n.point(0,-s),n.point(-St,-s),n.point(-St,0),n.point(-St,s);else if(Wt(i[0]-e[0])>Ut){var r=i[0]<e[0]?St:-St;s=t*r/2,n.point(-r,s),n.point(0,s),n.point(r,s)}else n.point(e[0],e[1])}function p_(i){var e=qt(i),t=2*Kt,n=e>0,s=Wt(e)>Ut;function r(u,d,f,h){a_(h,i,t,f,u,d)}function o(u,d){return qt(u)*qt(d)>e}function a(u){var d,f,h,p,v;return{lineStart:function(){p=h=!1,v=1},point:function(g,x){var _=[g,x],w,S=o(g,x),E=n?S?0:c(g,x):S?c(g+(g<0?St:-St),x):0;if(!d&&(p=h=S)&&u.lineStart(),S!==h&&(w=l(d,_),(!w||co(d,w)||co(_,w))&&(_[2]=1)),S!==h)v=0,S?(u.lineStart(),w=l(_,d),u.point(w[0],w[1])):(w=l(d,_),u.point(w[0],w[1],2),u.lineEnd()),d=w;else if(s&&d&&n^S){var T;!(E&f)&&(T=l(_,d,!0))&&(v=0,n?(u.lineStart(),u.point(T[0][0],T[0][1]),u.point(T[1][0],T[1][1]),u.lineEnd()):(u.point(T[1][0],T[1][1]),u.lineEnd(),u.lineStart(),u.point(T[0][0],T[0][1],3)))}S&&(!d||!co(d,_))&&u.point(_[0],_[1]),d=_,h=S,f=E},lineEnd:function(){h&&u.lineEnd(),d=null},clean:function(){return v|(p&&h)<<1}}}function l(u,d,f){var h=bs(u),p=bs(d),v=[1,0,0],g=yo(h,p),x=Kr(g,g),_=g[0],w=x-_*_;if(!w)return!f&&u;var S=e*x/w,E=-e*_/w,T=yo(v,g),m=Jr(v,S),M=Jr(g,E);_a(m,M);var A=T,y=Kr(m,A),b=Kr(A,A),D=y*y-b*(Kr(m,m)-1);if(!(D<0)){var N=Oo(D),I=Jr(A,(-y-N)/b);if(_a(I,m),I=gl(I),!f)return I;var R=u[0],L=d[0],P=u[1],F=d[1],z;L<R&&(z=R,R=L,L=z);var H=L-R,q=Wt(H-St)<Ut,X=q||H<Ut;if(!q&&F<P&&(z=P,P=F,F=z),X?q?P+F>0^I[1]<(Wt(I[0]-R)<Ut?P:F):P<=I[1]&&I[1]<=F:H>St^(R<=I[0]&&I[0]<=L)){var ue=Jr(A,(-y+N)/b);return _a(ue,m),[I,gl(ue)]}}}function c(u,d){var f=n?i:St-i,h=0;return u<-f?h|=1:u>f&&(h|=2),d<-f?h|=4:d>f&&(h|=8),h}return Jh(o,a,r,n?[0,-i]:[-St,i-St])}function m_(i,e,t,n,s,r){var o=i[0],a=i[1],l=e[0],c=e[1],u=0,d=1,f=l-o,h=c-a,p;if(p=t-o,!(!f&&p>0)){if(p/=f,f<0){if(p<u)return;p<d&&(d=p)}else if(f>0){if(p>d)return;p>u&&(u=p)}if(p=s-o,!(!f&&p<0)){if(p/=f,f<0){if(p>d)return;p>u&&(u=p)}else if(f>0){if(p<u)return;p<d&&(d=p)}if(p=n-a,!(!h&&p>0)){if(p/=h,h<0){if(p<u)return;p<d&&(d=p)}else if(h>0){if(p>d)return;p>u&&(u=p)}if(p=r-a,!(!h&&p<0)){if(p/=h,h<0){if(p>d)return;p>u&&(u=p)}else if(h>0){if(p<u)return;p<d&&(d=p)}return u>0&&(i[0]=o+u*f,i[1]=a+u*h),d<1&&(e[0]=o+d*f,e[1]=a+d*h),!0}}}}}var Vs=1e9,jr=-Vs;function g_(i,e,t,n){function s(c,u){return i<=c&&c<=t&&e<=u&&u<=n}function r(c,u,d,f){var h=0,p=0;if(c==null||(h=o(c,d))!==(p=o(u,d))||l(c,u)<0^d>0)do f.point(h===0||h===3?i:t,h>1?n:e);while((h=(h+d+4)%4)!==p);else f.point(u[0],u[1])}function o(c,u){return Wt(c[0]-i)<Ut?u>0?0:3:Wt(c[0]-t)<Ut?u>0?2:1:Wt(c[1]-e)<Ut?u>0?1:0:u>0?3:2}function a(c,u){return l(c.x,u.x)}function l(c,u){var d=o(c,1),f=o(u,1);return d!==f?d-f:d===0?u[1]-c[1]:d===1?c[0]-u[0]:d===2?c[1]-u[1]:u[0]-c[0]}return function(c){var u=c,d=Zh(),f,h,p,v,g,x,_,w,S,E,T,m={point:M,lineStart:D,lineEnd:N,polygonStart:y,polygonEnd:b};function M(R,L){s(R,L)&&u.point(R,L)}function A(){for(var R=0,L=0,P=h.length;L<P;++L)for(var F=h[L],z=1,H=F.length,q=F[0],X,ue,Z=q[0],ee=q[1];z<H;++z)X=Z,ue=ee,q=F[z],Z=q[0],ee=q[1],ue<=n?ee>n&&(Z-X)*(n-ue)>(ee-ue)*(i-X)&&++R:ee<=n&&(Z-X)*(n-ue)<(ee-ue)*(i-X)&&--R;return R}function y(){u=d,f=[],h=[],T=!0}function b(){var R=A(),L=T&&R,P=(f=Xh(f)).length;(L||P)&&(c.polygonStart(),L&&(c.lineStart(),r(null,null,1,c),c.lineEnd()),P&&Kh(f,a,R,r,c),c.polygonEnd()),u=c,f=h=p=null}function D(){m.point=I,h&&h.push(p=[]),E=!0,S=!1,_=w=NaN}function N(){f&&(I(v,g),x&&S&&d.rejoin(),f.push(d.result())),m.point=M,S&&u.lineEnd()}function I(R,L){var P=s(R,L);if(h&&p.push([R,L]),E)v=R,g=L,x=P,E=!1,P&&(u.lineStart(),u.point(R,L));else if(P&&S)u.point(R,L);else{var F=[_=Math.max(jr,Math.min(Vs,_)),w=Math.max(jr,Math.min(Vs,w))],z=[R=Math.max(jr,Math.min(Vs,R)),L=Math.max(jr,Math.min(Vs,L))];m_(F,z,i,e,t,n)?(S||(u.lineStart(),u.point(F[0],F[1])),u.point(z[0],z[1]),P||u.lineEnd(),T=!1):P&&(u.lineStart(),u.point(R,L),T=!1)}_=R,w=L,S=P}return m}}var Uu=i=>i,ws=1/0,bo=ws,hr=-ws,wo=hr,Ou={point:x_,lineStart:Hs,lineEnd:Hs,polygonStart:Hs,polygonEnd:Hs,result:function(){var i=[[ws,bo],[hr,wo]];return hr=wo=-(bo=ws=1/0),i}};function x_(i,e){i<ws&&(ws=i),i>hr&&(hr=i),e<bo&&(bo=e),e>wo&&(wo=e)}function Kl(i){return function(e){var t=new Ml;for(var n in i)t[n]=i[n];return t.stream=e,t}}function Ml(){}Ml.prototype={constructor:Ml,point:function(i,e){this.stream.point(i,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function Jl(i,e,t){var n=i.clipExtent&&i.clipExtent();return i.scale(150).translate([0,0]),n!=null&&i.clipExtent(null),r_(t,i.stream(Ou)),e(Ou.result()),n!=null&&i.clipExtent(n),i}function Qh(i,e,t){return Jl(i,function(n){var s=e[1][0]-e[0][0],r=e[1][1]-e[0][1],o=Math.min(s/(n[1][0]-n[0][0]),r/(n[1][1]-n[0][1])),a=+e[0][0]+(s-o*(n[1][0]+n[0][0]))/2,l=+e[0][1]+(r-o*(n[1][1]+n[0][1]))/2;i.scale(150*o).translate([a,l])},t)}function v_(i,e,t){return Qh(i,[[0,0],e],t)}function __(i,e,t){return Jl(i,function(n){var s=+e,r=s/(n[1][0]-n[0][0]),o=(s-r*(n[1][0]+n[0][0]))/2,a=-r*n[0][1];i.scale(150*r).translate([o,a])},t)}function M_(i,e,t){return Jl(i,function(n){var s=+e,r=s/(n[1][1]-n[0][1]),o=-r*n[0][0],a=(s-r*(n[1][1]+n[0][1]))/2;i.scale(150*r).translate([o,a])},t)}var Fu=16,S_=qt(30*Kt);function zu(i,e){return+e?b_(i,e):y_(i)}function y_(i){return Kl({point:function(e,t){e=i(e,t),this.stream.point(e[0],e[1])}})}function b_(i,e){function t(n,s,r,o,a,l,c,u,d,f,h,p,v,g){var x=c-n,_=u-s,w=x*x+_*_;if(w>4*e&&v--){var S=o+f,E=a+h,T=l+p,m=Oo(S*S+E*E+T*T),M=ur(T/=m),A=Wt(Wt(T)-1)<Ut||Wt(r-d)<Ut?(r+d)/2:cr(E,S),y=i(A,M),b=y[0],D=y[1],N=b-n,I=D-s,R=_*N-x*I;(R*R/w>e||Wt((x*N+_*I)/w-.5)>.3||o*f+a*h+l*p<S_)&&(t(n,s,r,o,a,l,b,D,A,S/=m,E/=m,T,v,g),g.point(b,D),t(b,D,A,S,E,T,c,u,d,f,h,p,v,g))}}return function(n){var s,r,o,a,l,c,u,d,f,h,p,v,g={point:x,lineStart:_,lineEnd:S,polygonStart:function(){n.polygonStart(),g.lineStart=E},polygonEnd:function(){n.polygonEnd(),g.lineStart=_}};function x(M,A){M=i(M,A),n.point(M[0],M[1])}function _(){d=NaN,g.point=w,n.lineStart()}function w(M,A){var y=bs([M,A]),b=i(M,A);t(d,f,u,h,p,v,d=b[0],f=b[1],u=M,h=y[0],p=y[1],v=y[2],Fu,n),n.point(d,f)}function S(){g.point=x,n.lineEnd()}function E(){_(),g.point=T,g.lineEnd=m}function T(M,A){w(s=M,A),r=d,o=f,a=h,l=p,c=v,g.point=w}function m(){t(d,f,u,h,p,v,r,o,s,a,l,c,Fu,n),g.lineEnd=S,S()}return g}}var w_=Kl({point:function(i,e){this.stream.point(i*Kt,e*Kt)}});function E_(i){return Kl({point:function(e,t){var n=i(e,t);return this.stream.point(n[0],n[1])}})}function T_(i,e,t,n,s){function r(o,a){return o*=n,a*=s,[e+i*o,t-i*a]}return r.invert=function(o,a){return[(o-e)/i*n,(t-a)/i*s]},r}function Bu(i,e,t,n,s,r){if(!r)return T_(i,e,t,n,s);var o=qt(r),a=Yt(r),l=o*i,c=a*i,u=o/i,d=a/i,f=(a*t-o*e)/i,h=(a*e+o*t)/i;function p(v,g){return v*=n,g*=s,[l*v-c*g+e,t-c*v-l*g]}return p.invert=function(v,g){return[n*(u*v-d*g+f),s*(h-d*v-u*g)]},p}function A_(i){return R_(function(){return i})()}function R_(i){var e,t=150,n=480,s=250,r=0,o=0,a=0,l=0,c=0,u,d=0,f=1,h=1,p=null,v=Iu,g=null,x,_,w,S=Uu,E=.5,T,m,M,A,y;function b(R){return M(R[0]*Kt,R[1]*Kt)}function D(R){return R=M.invert(R[0],R[1]),R&&[R[0]*Pn,R[1]*Pn]}b.stream=function(R){return A&&y===R?A:A=w_(E_(u)(v(T(S(y=R)))))},b.preclip=function(R){return arguments.length?(v=R,p=void 0,I()):v},b.postclip=function(R){return arguments.length?(S=R,g=x=_=w=null,I()):S},b.clipAngle=function(R){return arguments.length?(v=+R?p_(p=R*Kt):(p=null,Iu),I()):p*Pn},b.clipExtent=function(R){return arguments.length?(S=R==null?(g=x=_=w=null,Uu):g_(g=+R[0][0],x=+R[0][1],_=+R[1][0],w=+R[1][1]),I()):g==null?null:[[g,x],[_,w]]},b.scale=function(R){return arguments.length?(t=+R,N()):t},b.translate=function(R){return arguments.length?(n=+R[0],s=+R[1],N()):[n,s]},b.center=function(R){return arguments.length?(r=R[0]%360*Kt,o=R[1]%360*Kt,N()):[r*Pn,o*Pn]},b.rotate=function(R){return arguments.length?(a=R[0]%360*Kt,l=R[1]%360*Kt,c=R.length>2?R[2]%360*Kt:0,N()):[a*Pn,l*Pn,c*Pn]},b.angle=function(R){return arguments.length?(d=R%360*Kt,N()):d*Pn},b.reflectX=function(R){return arguments.length?(f=R?-1:1,N()):f<0},b.reflectY=function(R){return arguments.length?(h=R?-1:1,N()):h<0},b.precision=function(R){return arguments.length?(T=zu(m,E=R*R),I()):Oo(E)},b.fitExtent=function(R,L){return Qh(b,R,L)},b.fitSize=function(R,L){return v_(b,R,L)},b.fitWidth=function(R,L){return __(b,R,L)},b.fitHeight=function(R,L){return M_(b,R,L)};function N(){var R=Bu(t,0,0,f,h,d).apply(null,e(r,o)),L=Bu(t,n-R[0],s-R[1],f,h,d);return u=Yh(a,l,c),m=vl(e,L),M=vl(u,m),T=zu(m,E),I()}function I(){return A=y=null,b}return function(){return e=i.apply(this,arguments),b.invert=e.invert&&D,N()}}function Ql(i,e){return[i,t_(i_((An+e)/2))]}Ql.invert=function(i,e){return[i,2*qh(e_(e))-An]};function C_(){return P_(Ql).scale(961/Fn)}function P_(i){var e=A_(i),t=e.center,n=e.scale,s=e.translate,r=e.clipExtent,o=null,a,l,c;e.scale=function(d){return arguments.length?(n(d),u()):n()},e.translate=function(d){return arguments.length?(s(d),u()):s()},e.center=function(d){return arguments.length?(t(d),u()):t()},e.clipExtent=function(d){return arguments.length?(d==null?o=a=l=c=null:(o=+d[0][0],a=+d[0][1],l=+d[1][0],c=+d[1][1]),u()):o==null?null:[[o,a],[l,c]]};function u(){var d=St*n(),f=e(o_(e.rotate()).invert([0,0]));return r(o==null?[[f[0]-d,f[1]-d],[f[0]+d,f[1]+d]]:i===Ql?[[Math.max(f[0]-d,o),a],[Math.min(f[0]+d,l),c]]:[[o,Math.max(f[1]-d,a)],[l,Math.min(f[1]+d,c)]])}return u()}function Gu(i,e){return[i,e]}Gu.invert=Gu;const Sa={lat:36.7218,lon:-4.4214},jh=C_().center([Sa.lon,Sa.lat]).scale(6378137*Math.cos(Sa.lat*Math.PI/180)).translate([0,0]);function Qt(i,e){const[t,n]=jh([i,e]);return[t,-n]}function ku(i,e){const[t,n]=jh.invert([i,-e]);return[t,n]}function Fo(i){return i.map(([e,t])=>{const[n,s]=Qt(e,t);return new ve(n,s)})}function jl(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++)e+=i[n].x*i[n+1].y-i[n+1].x*i[n].y;return Math.abs(e*.5)}function L_(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++){const s=i[n+1].x-i[n].x,r=i[n+1].y-i[n].y;e+=Math.sqrt(s*s+r*r)}return e}function D_(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++)e+=(i[n+1].x-i[n].x)*(i[n+1].y+i[n].y);return e>0}let Sl=null;function N_(i){Sl=i&&i.elev?i:null}function dt(i,e){if(Sl){const{minX:o,minZ:a,n:l,step:c,elev:u}=Sl,d=Xt.clamp((i-o)/c,0,l-1),f=Xt.clamp((e-a)/c,0,l-1),h=Math.floor(d),p=Math.floor(f),v=Math.min(h+1,l-1),g=Math.min(p+1,l-1),x=d-h,_=f-p,w=u[p*l+h],S=u[p*l+v],E=u[g*l+h],T=u[g*l+v];return(w*(1-x)+S*x)*(1-_)+(E*(1-x)+T*x)*_}const t=Xt.smoothstep(e,-1500,300)*28,n=115*Math.exp(-(((i-1150)**2+(e-180)**2)/(2*450*450))),s=38*Math.exp(-(((i+550)**2+(e-60)**2)/(2*350*350))),r=160*Math.exp(-(((i-1050)**2+(e-1250)**2)/(2*650*650)));return t+n+s+r}function I_(i,e,t,n,s=1024){const r=document.createElement("canvas");r.width=s,r.height=s;const o=r.getContext("2d"),a=o.createImageData(s,s),l=(e-i)/s,c=(n-t)/s,u=Math.max(l,3),d=1.6;for(let h=0;h<s;h++){const p=n-(h+.5)*c;for(let v=0;v<s;v++){const g=i+(v+.5)*l,x=dt(g-u,p),_=dt(g+u,p),w=dt(g,p-u),S=dt(g,p+u),E=(_-x)/(2*u),T=(S-w)/(2*u);let m=-E*d,M=-T*d,A=1;const y=Math.hypot(m,M,A);m/=y,M/=y,A/=y;const b=(h*s+v)*4;a.data[b]=(m*.5+.5)*255,a.data[b+1]=(M*.5+.5)*255,a.data[b+2]=(A*.5+.5)*255,a.data[b+3]=255}}o.putImageData(a,0,0);const f=new Zn(r);return f.wrapS=Tn,f.wrapT=Tn,f}const Hu=[{wall:"#fbf8f2",wallNoise:[180,170,155],wallRough:215,shutter:"#2b4036",frame:"#e8e2d6",mullion:"#e8e2d6",glass:["#87a6b8","#3d5266","#1e2b36"],ground:"#c9bda9",groundRough:170,stoneLines:!0,balcony:!0,modern:!1,litChance:.34},{wall:"#efd7a4",wallNoise:[190,150,95],wallRough:220,shutter:"#f2ede1",frame:"#f7f2e6",mullion:"#f7f2e6",glass:["#9bb7c6","#46586a","#24303c"],ground:"#b9a88c",groundRough:175,stoneLines:!0,balcony:!0,modern:!1,litChance:.34},{wall:"#b5654a",wallNoise:[140,80,60],wallRough:235,brick:!0,shutter:"#e9dfc9",frame:"#efe8d8",mullion:"#efe8d8",glass:["#8ba9ba","#3f5264","#1f2b36"],ground:"#8d7f6e",groundRough:190,stoneLines:!0,balcony:!0,modern:!1,litChance:.32},{wall:"#dcdad3",wallNoise:[170,168,160],wallRough:190,shutter:null,frame:"#9aa0a4",mullion:"#8f959a",glass:["#9fc2d6","#4a6d86","#22384a"],ground:"#9a9a94",groundRough:150,stoneLines:!1,balcony:!1,modern:!0,litChance:.42},{wall:"#3d586c",wallNoise:[90,120,140],wallRough:40,curtain:!0,shutter:null,frame:"#aab2b8",mullion:"#8d979e",glass:["#a9cbdf","#5a819c","#2c465c"],ground:"#4a5560",groundRough:60,stoneLines:!1,balcony:!1,modern:!0,litChance:.4},{wall:"#9c6a52",wallNoise:[130,90,70],wallRough:235,brick:!0,industrial:!0,shutter:null,frame:"#c9c4b8",mullion:"#b8b3a6",glass:["#8fa9b8","#4a5e6e","#26343e"],ground:"#857868",groundRough:200,stoneLines:!1,balcony:!1,modern:!1,litChance:.25}];function U_(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function $h(i,e=2){const t=i.width,s=i.getContext("2d").getImageData(0,0,t,t).data,r=document.createElement("canvas");r.width=t,r.height=t;const o=r.getContext("2d"),a=o.createImageData(t,t),l=(u,d)=>{const f=(u%t+t)%t,h=(d%t+t)%t;return s[(h*t+f)*4]/255};for(let u=0;u<t;u++)for(let d=0;d<t;d++){const f=l(d-1,u),h=l(d+1,u),p=l(d,u-1),v=l(d,u+1),g=(f-h)*e,x=(p-v)*e,_=1,w=Math.hypot(g,x,_),S=(u*t+d)*4;a.data[S]=(g/w*.5+.5)*255,a.data[S+1]=(x/w*.5+.5)*255,a.data[S+2]=(_/w*.5+.5)*255,a.data[S+3]=255}o.putImageData(a,0,0);const c=new Zn(r);return c.wrapS=vn,c.wrapT=vn,c}function Fs(i,e=!1){const t=new Zn(i);return t.wrapS=vn,t.wrapT=vn,e&&(t.colorSpace=ke),t}function O_(i=0){const r=Hu[i]||Hu[0],o=U_(1e3+i*77),a=()=>{const A=document.createElement("canvas");return A.width=512,A.height=512,A},l=a(),c=a(),u=a(),d=a(),f=a(),h=l.getContext("2d"),p=c.getContext("2d"),v=u.getContext("2d"),g=d.getContext("2d"),x=f.getContext("2d");for(const A of[h,p,v,g,x])A.scale(2,2);if(h.fillStyle=r.wall,h.fillRect(0,0,256,256),p.fillStyle="#808080",p.fillRect(0,0,256,256),v.fillStyle=`rgb(${r.wallRough},${r.wallRough},${r.wallRough})`,v.fillRect(0,0,256,256),g.fillStyle="#000000",g.fillRect(0,0,256,256),x.fillStyle="#000000",x.fillRect(0,0,256,256),r.brick){h.fillStyle="rgba(216, 196, 176, 0.55)",v.fillStyle="rgb(205,205,205)";for(let A=0;A<256;A+=6){h.fillRect(0,A,256,1.2),v.fillRect(0,A,256,1.2),p.fillStyle="#9a9a9a",p.fillRect(0,A,256,1.5);const y=A/6%2*8;for(let b=y;b<256;b+=16)h.fillRect(b,A,1.2,6),v.fillRect(b,A,1.2,6),p.fillRect(b,A,1.5,6)}}else{const[A,y,b]=r.wallNoise;for(let D=0;D<500;D++){const N=o()*256,I=o()*256,R=1+o()*2.5;h.fillStyle=`rgba(${A},${y},${b},${.05+o()*.07})`,h.fillRect(N,I,R,R);const L=112+Math.floor(o()*28);p.fillStyle=`rgb(${L},${L},${L})`,p.fillRect(N,I,R,R);const P=Math.max(0,Math.min(255,r.wallRough-20+Math.floor(o()*40)));v.fillStyle=`rgb(${P},${P},${P})`,v.fillRect(N,I,R,R)}}if(r.curtain){h.fillStyle=r.wall,h.fillRect(0,0,256,256),p.fillStyle="#3a3a3a",p.fillRect(0,0,256,256),v.fillStyle="rgb(28,28,28)",v.fillRect(0,0,256,256),x.fillStyle="rgb(205,205,205)",x.fillRect(0,0,256,256);const A=8,y=4,b=256/A,D=85/y;for(let N=0;N<2;N++){const I=256-(N+1)*85;for(let R=0;R<y;R++)for(let L=0;L<A;L++){const P=L*b,F=I+R*D,z=.55+o()*.35;h.globalAlpha=z;const H=h.createLinearGradient(P,F,P,F+D);if(H.addColorStop(0,r.glass[0]),H.addColorStop(1,r.glass[2]),h.fillStyle=H,h.fillRect(P+1.5,F+1.5,b-3,D-3),h.globalAlpha=1,R===0)h.fillStyle=r.wall,h.fillRect(P,F,b,D*.45),p.fillStyle="#7a7a7a",p.fillRect(P,F,b,D*.45),v.fillStyle="rgb(170,170,170)",v.fillRect(P,F,b,D*.45),x.fillStyle="rgb(20,20,20)",x.fillRect(P,F,b,D*.45);else if(o()<r.litChance*.5){const q=.55+o()*.45;g.fillStyle=`rgb(${Math.round(255*q)},${Math.round(205*q)},${Math.round(120*q)})`,g.fillRect(P+2,F+2,b-4,D-4)}}}h.strokeStyle=r.mullion,h.lineWidth=1.6,p.fillStyle="#a8a8a8",v.fillStyle="rgb(120,120,120)",x.fillStyle="rgb(50,50,50)";for(let N=0;N<=A;N++){const I=N*b;h.beginPath(),h.moveTo(I,0),h.lineTo(I,171),h.stroke(),p.fillRect(I-.8,0,1.6,171),v.fillRect(I-.8,0,1.6,171),x.fillRect(I-.8,0,1.6,171)}for(let N=0;N<2;N++)for(let I=0;I<=y;I++){const R=256-(N+1)*85+I*D;h.beginPath(),h.moveTo(0,R),h.lineTo(256,R),h.stroke(),p.fillRect(0,R-.8,256,1.6),v.fillRect(0,R-.8,256,1.6),x.fillRect(0,R-.8,256,1.6)}}const _=[];if(!r.curtain)for(let A=1;A<=2;A++){const y=256-A*85;if(r.modern)for(const b of[10,136])_.push({f:A,x:b,y:y+16,w:110,h:52});else if(r.industrial)for(let b=14;b<230;b+=76)_.push({f:A,x:b,y:y+26,w:60,h:32});else for(let b=16;b<240;b+=56)_.push({f:A,x:b,y:y+18,w:28,h:44})}for(const A of _){const{x:y,y:b,w:D,h:N,f:I}=A;h.fillStyle=r.frame,h.fillRect(y-(r.modern,2),b-2,D+4,N+4);const R=h.createLinearGradient(y,b,y,b+N);if(R.addColorStop(0,r.glass[0]),R.addColorStop(.5,r.glass[1]),R.addColorStop(1,r.glass[2]),h.fillStyle=R,h.fillRect(y,b,D,N),h.fillStyle=r.mullion,r.modern)h.fillRect(y+D/2-1,b,2,N),D>80&&(h.fillRect(y+D/4-1,b,2,N),h.fillRect(y+3*D/4-1,b,2,N));else if(r.industrial){for(let L=y+D/4;L<y+D-2;L+=D/4)h.fillRect(L-1,b,2,N);h.fillRect(y,b+N/2-1,D,2)}else h.fillRect(y+D/2-1,b,2,N),h.fillRect(y,b+N/2-1,D,2);if(r.shutter&&(h.fillStyle=r.shutter,h.fillRect(y-10,b,8,N),h.fillRect(y+D+2,b,8,N)),p.fillStyle="#b0b0b0",p.fillRect(y-3,b-3,D+6,N+6),p.fillStyle="#3a3a3a",p.fillRect(y,b,D,N),p.fillStyle="#a0a0a0",r.modern?p.fillRect(y+D/2-1,b,2,N):(p.fillRect(y+D/2-1,b,2,N),p.fillRect(y,b+N/2-1,D,2)),r.shutter&&(p.fillStyle="#9a9a9a",p.fillRect(y-10,b,8,N),p.fillRect(y+D+2,b,8,N)),v.fillStyle="rgb(30,30,30)",v.fillRect(y,b,D,N),v.fillStyle="rgb(140,140,140)",r.modern?v.fillRect(y+D/2-1,b,2,N):(v.fillRect(y+D/2-1,b,2,N),v.fillRect(y,b+N/2-1,D,2)),r.shutter&&(v.fillStyle="rgb(150,150,150)",v.fillRect(y-10,b,8,N),v.fillRect(y+D+2,b,8,N)),x.fillStyle="rgb(215,215,215)",x.fillRect(y,b,D,N),x.fillStyle="rgb(55,55,55)",r.modern?x.fillRect(y+D/2-1,b,2,N):(x.fillRect(y+D/2-1,b,2,N),x.fillRect(y,b+N/2-1,D,2)),o()<r.litChance){const L=.55+o()*.45,P=Math.round(255*L),F=Math.round((180+o()*40)*L),z=Math.round((95+o()*35)*L);g.fillStyle=`rgb(${P},${F},${z})`,g.fillRect(y,b,D,N),g.fillStyle="#000000",r.modern?g.fillRect(y+D/2-1,b,2,N):(g.fillRect(y+D/2-1,b,2,N),g.fillRect(y,b+N/2-1,D,2)),r.shutter&&(g.fillRect(y-10,b,8,N),g.fillRect(y+D+2,b,8,N))}if(r.balcony&&I===1){const L=256-I*85;h.fillStyle="#1a1a1a",h.fillRect(0,L+12,256,4),h.fillRect(0,L+40,256,3);for(let P=5;P<256;P+=16)h.fillStyle="#1a1a1a",h.fillRect(P,L+16,2,24),p.fillStyle="#c8c8c8",p.fillRect(P,L+16,2,24);p.fillStyle="#c8c8c8",p.fillRect(0,L+12,256,4),p.fillRect(0,L+40,256,3),v.fillStyle="rgb(90,90,90)",v.fillRect(0,L+12,256,4),v.fillRect(0,L+40,256,3)}}const w=171;if(h.fillStyle=r.ground,h.fillRect(0,w,256,85),p.fillStyle="#8c8c8c",p.fillRect(0,w,256,85),v.fillStyle=`rgb(${r.groundRough},${r.groundRough},${r.groundRough})`,v.fillRect(0,w,256,85),r.stoneLines)for(let A=w+10;A<256;A+=12)h.strokeStyle="rgba(120, 110, 95, 0.35)",h.lineWidth=1,h.beginPath(),h.moveTo(0,A),h.lineTo(256,A),h.stroke(),p.fillStyle="#6e6e6e",p.fillRect(0,A,256,1.5);const S=o()<.6,E=Math.round(255*(.5+o()*.4)),T=Math.round(190*(.5+o()*.4)),m=Math.round(110*(.5+o()*.4));if(r.modern){h.fillStyle="#26343e",h.fillRect(12,w+24,232,51),h.fillStyle="#7d878d";for(let A=12;A<244;A+=58)h.fillRect(A,w+24,3,51);if(p.fillStyle="#303030",p.fillRect(12,w+24,232,51),v.fillStyle="rgb(35,35,35)",v.fillRect(12,w+24,232,51),x.fillStyle="rgb(190,190,190)",x.fillRect(12,w+24,232,51),S){g.fillStyle=`rgb(${E},${T},${m})`,g.fillRect(12,w+24,232,51),g.fillStyle="#000000";for(let A=12;A<244;A+=58)g.fillRect(A,w+24,3,51)}}else if(r.industrial){h.fillStyle="#3b3a36",h.fillRect(40,w+14,120,71),h.fillStyle="#5a5852";for(let A=w+22;A<250;A+=10)h.fillRect(44,A,112,2);p.fillStyle="#2e2e2e",p.fillRect(40,w+14,120,71),v.fillStyle="rgb(190,190,190)",v.fillRect(40,w+14,120,71),h.fillStyle=r.frame,h.fillRect(186,w+26,46,36),h.fillStyle="#3b4c58",h.fillRect(189,w+29,40,30),p.fillStyle="#303030",p.fillRect(189,w+29,40,30),v.fillStyle="rgb(35,35,35)",v.fillRect(189,w+29,40,30),x.fillStyle="rgb(190,190,190)",x.fillRect(189,w+29,40,30),o()<.4&&(g.fillStyle="rgb(200,170,110)",g.fillRect(189,w+29,40,30))}else h.fillStyle="#2a2622",h.beginPath(),h.moveTo(90,256),h.lineTo(90,w+45),h.quadraticCurveTo(128,w+10,166,w+45),h.lineTo(166,256),h.closePath(),h.fill(),p.fillStyle="#303030",p.beginPath(),p.moveTo(90,256),p.lineTo(90,w+45),p.quadraticCurveTo(128,w+10,166,w+45),p.lineTo(166,256),p.closePath(),p.fill(),v.fillStyle="rgb(45,45,45)",v.fillRect(96,w+48,64,256-w-48),x.fillStyle="rgb(150,150,150)",x.fillRect(96,w+48,64,256-w-48),h.fillStyle="#4a3524",h.fillRect(96,w+48,64,256-w-48),S&&(g.fillStyle=`rgb(${E},${T},${m})`,g.fillRect(96,w+50,64,256-w-52),g.fillStyle="#000000",g.fillRect(126,w+50,3,256-w-52));h.fillStyle="rgba(90, 80, 70, 0.28)",h.fillRect(0,83,256,2.4),p.fillStyle="#a2a2a2",p.fillRect(0,83,256,2.4);for(const A of _){const{x:y,y:b,w:D,h:N}=A;h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(y-3,b+N+2,D+6,2.2),h.fillStyle="rgba(50,45,40,0.35)",h.fillRect(y-3,b+N+4.2,D+6,1.6);const I=h.createLinearGradient(0,b+N+5,0,b+N+34);I.addColorStop(0,"rgba(55,48,40,0.22)"),I.addColorStop(1,"rgba(55,48,40,0)"),h.fillStyle=I,h.fillRect(y+2,b+N+5,D-4,30)}for(let A=0;A<10;A++){const y=o()*256,b=1+o()*3,D=30+o()*90,N=o()*(256-D),I=h.createLinearGradient(0,N,0,N+D);I.addColorStop(0,"rgba(60,52,44,0.14)"),I.addColorStop(1,"rgba(60,52,44,0)"),h.fillStyle=I,h.fillRect(y,N,b,D)}for(let A=0;A<1400;A++){const y=o()*256,b=o()*256;h.fillStyle=o()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",h.fillRect(y,b,.5+o()*.8,.5+o()*.8)}const M=$h(c,4.6);return{map:Fs(l,!0),normalMap:M,roughnessMap:Fs(u,!1),emissiveMap:Fs(d,!0),heightMap:Fs(c,!1),metalnessMap:Fs(f,!1)}}function F_(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#d9d9d9",e.fillRect(0,0,128,128);const t=16,n=16;for(let r=0;r<128;r+=n)for(let o=0;o<128;o+=t){const a=r/n%2===0?0:t/2;e.fillStyle=`rgba(0, 0, 0, ${.06+Math.random()*.1})`,e.fillRect((o+a)%128,r,t-1,n-1),e.fillStyle="rgba(255, 255, 255, 0.18)",e.fillRect((o+a)%128,r,t-1,2)}const s=new Zn(i);return s.wrapS=vn,s.wrapT=vn,s.colorSpace=ke,s}function Xn(i,e="geometry"){if(!i||i.length===0)return null;const t=xn(i,!1);return t||console.warn(`mergeGeometries failed for ${e} (${i.length} inputs)`),t}function z_(i){const e=i.clientWidth||window.innerWidth,t=i.clientHeight||window.innerHeight,n=new yv({antialias:!0,powerPreference:"high-performance"});n.setSize(e,t),n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Ws,n.toneMapping=Ao,n.toneMappingExposure=.8,n.outputColorSpace=ke,i.appendChild(n.domElement);const s=new bc;s.fog=new Gl(12375780,9e-5);const r=new Un(55,e/t,.5,3e4);r.position.set(400,550,800);const o=new wv(r,n.domElement);o.enableDamping=!0,o.dampingFactor=.06,o.maxPolarAngle=Math.PI*.49,o.minDistance=25,o.maxDistance=9e3,o.target.set(0,40,100);const a=new G,l=new lr;l.scale.setScalar(45e3);const c=l.material.uniforms;c.mieDirectionalG.value=.8,c.cloudDensity.value=.3,l.material.fragmentShader=l.material.fragmentShader.replace("void main() {",`uniform float uSkyScale;
uniform float uCityGlow;
void main() {`).replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyScale + uCityGlow * vec3(1.0, 0.52, 0.22) * 0.045 * smoothstep(0.3, 0.0, max(direction.y, 0.0)), 1.0 );"),c.uSkyScale={value:.22},c.uCityGlow={value:0},l.material.needsUpdate=!0,s.add(l);const u=new ar(n),d=new bc,f=new lr;f.scale.setScalar(45e3);const h=f.material.uniforms;h.mieDirectionalG.value=.8,h.cloudDensity.value=.3,h.showSunDisc.value=0,d.add(f);let p=null;const v=new vp(16773596,2);v.castShadow=!0,v.shadow.mapSize.width=4096,v.shadow.mapSize.height=4096,v.shadow.camera.near=100,v.shadow.camera.far=6e3;const g=2600;v.shadow.camera.left=-g,v.shadow.camera.right=g,v.shadow.camera.top=g,v.shadow.camera.bottom=-g,v.shadow.bias=-4e-4,v.shadow.normalBias=.6,s.add(v),s.add(v.target);const x=new mp(12573183,9206367,.12);s.add(x);function _(w,S=!0){const E=Xt.degToRad(w.elevation),T=Xt.degToRad(w.azimuth);a.setFromSphericalCoords(1,Math.PI/2-E,T);for(const m of[c,h])m.sunPosition.value.copy(a),w.rayleigh!==void 0&&(m.rayleigh.value=w.rayleigh),w.mieCoefficient!==void 0&&(m.mieCoefficient.value=w.mieCoefficient),w.cloudCoverage!==void 0&&(m.cloudCoverage.value=w.cloudCoverage);c.uSkyScale.value=w.skyScale??.22,c.uCityGlow.value=Math.min(1,(w.emissiveIntensity??0)*.6),S&&(p&&p.dispose(),p=u.fromScene(d,.02,1,1e5),s.environment=p.texture),s.environmentIntensity=w.envIntensity??.28,v.color.set(w.sunColor??16773596),v.intensity=w.sunIntensity??2,s.fog.color.set(w.fogColor??12375780),s.fog.density=w.fogDensity??9e-5,n.toneMappingExposure=w.exposure??.8}return _(Ti.afternoon),{renderer:n,scene:s,camera:r,controls:o,sky:l,sunLight:v,sunDirection:a,setSun:_}}const Ti={midday:{elevation:58,azimuth:195,sunColor:16774888,sunIntensity:2.7,exposure:.68,fogColor:12441574,fogDensity:8e-5,rayleigh:1.6,mieCoefficient:.0025,cloudCoverage:.12,envIntensity:.3,skyScale:.15,emissiveIntensity:0},afternoon:{elevation:38,azimuth:252,sunColor:16773596,sunIntensity:2,exposure:.8,fogColor:12375780,fogDensity:9e-5,rayleigh:2.2,mieCoefficient:.002,cloudCoverage:.1,envIntensity:.28,skyScale:.15,emissiveIntensity:0},sunset:{elevation:8,azimuth:262,sunColor:16753242,sunIntensity:2.2,exposure:1.15,fogColor:15254176,fogDensity:11e-5,rayleigh:3,mieCoefficient:.006,cloudCoverage:.28,envIntensity:.45,skyScale:.5,emissiveIntensity:.45},night:{elevation:14,azimuth:240,sunColor:10466559,sunIntensity:.22,exposure:1.15,fogColor:857634,fogDensity:12e-5,rayleigh:.6,mieCoefficient:.001,cloudCoverage:.14,envIntensity:.06,skyScale:.015,emissiveIntensity:1.8}};function B_(i,e,t,n){i.target.position.copy(t),i.target.updateMatrixWorld(),i.position.copy(t).addScaledVector(e,2200);const s=i.shadow.camera;Math.abs(s.right-n)>.5&&(s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.updateProjectionMatrix())}const G_={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInverseProjectionMatrix:{value:new yt},uProjectionMatrix:{value:new yt},uResolution:{value:new ve(1,1)},uRadius:{value:2.4},uIntensity:{value:.85},uBias:{value:.06},uKernel:{value:Array.from({length:16},()=>new G)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform mat4 uInverseProjectionMatrix;
    uniform mat4 uProjectionMatrix;
    uniform vec2 uResolution;
    uniform float uRadius;
    uniform float uIntensity;
    uniform float uBias;
    uniform vec3 uKernel[16];
    varying vec2 vUv;

    vec3 getViewPos(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec4 v = uInverseProjectionMatrix * clip;
      return v.xyz / v.w;
    }

    vec3 getViewNormal(vec2 uv) {
      vec2 px = vec2(1.0 / uResolution.x, 0.0);
      vec2 py = vec2(0.0, 1.0 / uResolution.y);
      vec3 p = getViewPos(uv);
      vec3 pxp = getViewPos(min(uv + px, vec2(0.999)));
      vec3 pyp = getViewPos(min(uv + py, vec2(0.999)));
      return normalize(cross(pxp - p, pyp - p));
    }

    void main() {
      float d = texture2D(tDepth, vUv).x;
      if (d >= 0.9999) {
        gl_FragColor = vec4(1.0, 1.0, 1.0, d);
        return;
      }

      vec3 p = getViewPos(vUv);
      vec3 n = getViewNormal(vUv);

      // Per-pixel random rotation to hide the low sample count
      float angle = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
      vec3 rnd = vec3(cos(angle), sin(angle), 0.0);
      vec3 t = normalize(rnd - n * dot(rnd, n));
      vec3 b = cross(n, t);
      mat3 tbn = mat3(t, b, n);

      float occ = 0.0;
      for (int i = 0; i < 16; i++) {
        vec3 s = p + tbn * uKernel[i] * uRadius;
        vec4 clip = uProjectionMatrix * vec4(s, 1.0);
        if (clip.w <= 0.0) continue;
        vec2 suv = clip.xy / clip.w * 0.5 + 0.5;
        if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
        vec3 sp = getViewPos(suv);
        float rangeCheck = smoothstep(0.0, 1.0, uRadius / max(abs(p.z - sp.z), 0.0001));
        occ += (sp.z >= s.z + uBias ? 1.0 : 0.0) * rangeCheck;
      }

      float ao = 1.0 - (occ / 16.0) * uIntensity;
      // Pack AO in rgb, raw depth in alpha for the bilateral blur pass
      gl_FragColor = vec4(ao, ao, ao, d);
    }
  `};class k_ extends dr{constructor(e,t,n){super(G_),this.camera=e,this.needsSwap=!1,this.aoTarget=new $t(t,n,{type:jt,depthBuffer:!1}),this.uniforms.uResolution.value.set(t,n);let s=1234567;const r=()=>(s=s*1103515245+12345&2147483647,s/2147483647),o=this.uniforms.uKernel.value;for(let a=0;a<o.length;a++){const l=new G(r()*2-1,r()*2-1,r());l.normalize();let c=a/o.length;c=.1+.9*c*c,l.multiplyScalar(c),o[a].copy(l)}}setSize(e,t){this.aoTarget.setSize(e,t)}render(e,t,n){this.uniforms.tDepth.value=n.depthTexture,this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.uniforms.uProjectionMatrix.value.copy(this.camera.projectionMatrix),this.uniforms.uResolution.value.set(n.width,n.height);const s=e.getRenderTarget();this._fsQuad.material=this.material,e.setRenderTarget(this.aoTarget),e.clear(),this._fsQuad.render(e),e.setRenderTarget(s)}}const H_={uniforms:{tDiffuse:{value:null},tAO:{value:null},uResolution:{value:new ve(1,1)},uNear:{value:.5},uFar:{value:3e4}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tAO;
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    varying vec2 vUv;

    float linearDepth(float d) {
      float z = d * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
    }

    void main() {
      vec4 center = texture2D(tAO, vUv);
      float centerD = linearDepth(center.a);
      vec2 px = 1.0 / uResolution;

      float aoSum = 0.0;
      float wSum = 0.0;
      for (int i = -2; i <= 2; i++) {
        for (int j = -2; j <= 2; j++) {
          vec4 s = texture2D(tAO, vUv + vec2(float(i), float(j)) * px);
          float sd = linearDepth(s.a);
          float depthW = exp(-abs(sd - centerD) / 1.5);
          float spatialW = exp(-float(i * i + j * j) / 4.5);
          float w = depthW * spatialW;
          aoSum += s.r * w;
          wSum += w;
        }
      }
      float ao = aoSum / max(wSum, 1e-4);

      vec4 color = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(color.rgb * ao, 1.0);
    }
  `};class V_ extends dr{constructor(e,t,n,s){super(H_),this.ssaoPass=e,this.camera=t,this.uniforms.uResolution.value.set(n,s)}render(e,t,n,s,r){this.uniforms.tAO.value=this.ssaoPass.aoTarget.texture,this.uniforms.uResolution.value.set(n.width,n.height),this.uniforms.uNear.value=this.camera.near,this.uniforms.uFar.value=this.camera.far,super.render(e,t,n,s,r)}}const W_={uniforms:{tDiffuse:{value:null},uSunUv:{value:new ve(.5,.5)},uSunVisible:{value:0},uAspect:{value:1},uRaysIntensity:{value:.55},uFlareIntensity:{value:.85},uThreshold:{value:.85}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunUv;
    uniform float uSunVisible;
    uniform float uAspect;
    uniform float uRaysIntensity;
    uniform float uFlareIntensity;
    uniform float uThreshold;
    varying vec2 vUv;

    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      if (uSunVisible <= 0.001) {
        gl_FragColor = color;
        return;
      }

      // --- God rays: march from the pixel toward the sun ---
      const int STEPS = 24;
      vec2 dir = (uSunUv - vUv) * 0.55;
      vec2 coord = vUv;
      float illum = 0.0;
      float weight = 1.0;
      for (int i = 0; i < STEPS; i++) {
        coord += dir / float(STEPS);
        vec2 c = clamp(coord, 0.0, 1.0);
        float l = luma(texture2D(tDiffuse, c).rgb);
        illum += max(0.0, min(l, 8.0) - uThreshold) * weight;
        weight *= 0.94;
      }
      illum /= float(STEPS);
      vec3 rays = vec3(1.0, 0.82, 0.58) * illum * uRaysIntensity;

      // --- Procedural lens flare ---
      // Occlusion test: is the sun pixel actually bright (not behind a building)?
      float sunLum = luma(texture2D(tDiffuse, clamp(uSunUv, 0.0, 1.0)).rgb);
      float occ = smoothstep(0.35, 0.9, sunLum);

      vec2 d = vUv - uSunUv;
      d.x *= uAspect;
      float r = length(d);

      float glow = exp(-r * 8.0) * 0.5 + exp(-r * 26.0) * 1.0;
      float streak = exp(-abs(d.y) * 110.0) * exp(-abs(d.x) * 2.2) * 0.5;
      float ring = smoothstep(0.018, 0.0, abs(r - 0.24)) * 0.12;

      // Ghosts along the sun -> screen-center axis
      vec2 axis = vec2(0.5) - uSunUv;
      vec3 ghosts = vec3(0.0);
      for (int i = 0; i < 4; i++) {
        float t = 1.25 + float(i) * 0.55;
        vec2 gp = uSunUv + axis * t;
        vec2 gd = vUv - gp;
        gd.x *= uAspect;
        float gr = length(gd);
        float gsize = 0.055 + float(i) * 0.025;
        float g = smoothstep(gsize, 0.0, gr) * (0.16 - float(i) * 0.025);
        vec3 tint = mix(vec3(1.0, 0.6, 0.35), vec3(0.45, 0.7, 1.0), float(i) / 4.0);
        ghosts += tint * g;
      }

      vec3 flare = vec3(1.0, 0.85, 0.62) * (glow + streak + ring) + ghosts;
      color.rgb += (rays + flare * uFlareIntensity * occ) * uSunVisible;
      gl_FragColor = color;
    }
  `};class X_ extends dr{constructor(){super(W_)}}const q_={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new ve(1,1)},uNear:{value:.5},uFar:{value:3e4},uFocus:{value:500},uDofStrength:{value:2.2},uVignette:{value:.6},uGrain:{value:.035},uWarmth:{value:.12},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    uniform float uFocus;
    uniform float uDofStrength;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uWarmth;
    uniform float uTime;
    varying vec2 vUv;

    float linearDepth(float d) {
      float z = d * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
    }

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec3 rgb = color.rgb;

      // --- Depth of field ---
      float raw = texture2D(tDepth, vUv).a;
      if (raw < 0.9999) {
        float lin = linearDepth(raw);
        float coc = clamp(abs(lin - uFocus) / max(lin, 1.0) * uDofStrength, 0.0, 1.0);
        float radius = coc * 13.0 * (uResolution.y / 800.0);
        if (radius > 0.6) {
          vec3 sum = rgb;
          float wsum = 1.0;
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float ang = fi * 2.39996323;
            float rad = sqrt((fi + 0.5) / 16.0) * radius;
            vec2 off = vec2(cos(ang), sin(ang)) * rad / uResolution;
            sum += texture2D(tDiffuse, clamp(vUv + off, 0.0, 1.0)).rgb;
            wsum += 1.0;
          }
          rgb = sum / wsum;
        }
      }

      // --- Warm cinematic grade ---
      rgb *= vec3(1.0 + uWarmth * 0.5, 1.0 + uWarmth * 0.12, 1.0 - uWarmth * 0.55);

      // --- Vignette ---
      vec2 q = vUv - 0.5;
      float aspect = uResolution.x / uResolution.y;
      q.x *= aspect;
      float vig = smoothstep(0.95, 0.28, length(q));
      rgb *= mix(1.0, vig, uVignette);

      // --- Film grain ---
      float n = hash(vUv * uResolution + fract(uTime) * 97.0);
      rgb += (n - 0.5) * uGrain;

      gl_FragColor = vec4(rgb, color.a);
    }
  `};class Y_ extends dr{constructor(e,t,n,s){super(q_),this.ssaoPass=e,this.camera=t,this.uniforms.uResolution.value.set(n,s),this.needsSwap=!0}render(e,t,n,s,r){this.uniforms.tDepth.value=this.ssaoPass.aoTarget.texture,this.uniforms.uResolution.value.set(n.width,n.height),this.uniforms.uNear.value=this.camera.near,this.uniforms.uFar.value=this.camera.far,super.render(e,t,n,s,r)}}function Z_(i,e,t){const n=i.getSize(new ve),s=i.getPixelRatio(),r=Math.max(1,Math.floor(n.x*s)),o=Math.max(1,Math.floor(n.y*s)),a=new $t(r,o,{type:jt});a.depthTexture=new mi(r,o);const l=new Vv(i,a);l.setPixelRatio(s),l.setSize(n.x,n.y),l.renderTarget1.depthTexture||(l.renderTarget1.depthTexture=new mi(r,o)),l.renderTarget2.depthTexture||(l.renderTarget2.depthTexture=new mi(r,o)),l.addPass(new Wv(e,t));const c=new k_(t,r,o);l.addPass(c);const u=new V_(c,t,r,o);l.addPass(u);const d=new ys(new ve(n.x,n.y),.16,.5,.92);l.addPass(d);const f=new X_;l.addPass(f);const h=new Y_(c,t,r,o);h.enabled=!1,l.addPass(h),l.addPass(new qv);const p=new Yv;p.setSize(r,o),l.addPass(p);function v(g,x){const _=i.getPixelRatio(),w=Math.max(1,Math.floor(g*_)),S=Math.max(1,Math.floor(x*_));l.setSize(g,x),c.setSize(w,S),p.setSize(w,S);for(const E of[l.renderTarget1,l.renderTarget2])E.depthTexture&&(E.depthTexture.image.width=w,E.depthTexture.image.height=S,E.depthTexture.needsUpdate=!0)}return{composer:l,bloomPass:d,ssaoPass:c,ssaoBlurPass:u,sunRaysPass:f,cinematicPass:h,smaaPass:p,resize:v}}function Vu({xMin:i,xMax:e,zMin:t,zMax:n,segX:s,segZ:r,elevOffset:o=0,withUV:a=!1}){const l=s+1,c=r+1,u=new Float32Array(l*c*3),d=a?new Float32Array(l*c*2):null,f=a?null:new Float32Array(l*c*3),h=new xe(14469536),p=new xe(6982735),v=new xe(10194042),g=new xe(9076075),x=new xe(4086379),_=new xe;let w=0,S=0,E=0;for(let M=0;M<c;M++){const A=t+(n-t)*M/r;for(let y=0;y<l;y++){const b=i+(e-i)*y/s,D=dt(b,A);u[w++]=b,u[w++]=D+o,u[w++]=A,a?(d[S++]=(b-i)/(e-i),d[S++]=(A-t)/(n-t)):(D<1.5?_.copy(x):D<6?_.lerpColors(h,x,(6-D)/5):D>95?_.lerpColors(g,v,Xt.clamp((D-95)/60,0,1)):D>25?_.lerpColors(p,g,Xt.clamp((D-25)/70,0,1)):_.copy(v),f[E++]=_.r,f[E++]=_.g,f[E++]=_.b)}}const T=[];for(let M=0;M<r;M++)for(let A=0;A<s;A++){const y=M*l+A,b=y+1,D=y+l,N=D+1;T.push(y,D,b,b,D,N)}const m=new At;return m.setAttribute("position",new Vt(u,3)),a?m.setAttribute("uv",new Vt(d,2)):m.setAttribute("color",new Vt(f,3)),m.setIndex(T),m.computeVertexNormals(),m}function K_(i,e,t=2048){const{xMin:n,xMax:s,zMin:r,zMax:o}=i.local,a=document.createElement("canvas");a.width=t,a.height=t;const l=a.getContext("2d");l.fillStyle="#ffffff",l.fillRect(0,0,t,t);const c=t/(s-n),u=t/(o-r);l.fillStyle="#000000",l.beginPath();for(const p of e.buildings||[]){const v=p.ring;if(!v||v.length<4)continue;const g=Fo(v);l.moveTo((g[0].x-n)*c,(o-g[0].y)*u);for(let x=1;x<g.length;x++)l.lineTo((g[x].x-n)*c,(o-g[x].y)*u);l.closePath()}l.fill();const d=document.createElement("canvas");d.width=t,d.height=t;const f=d.getContext("2d");f.fillStyle="#ffffff",f.fillRect(0,0,t,t),typeof f.filter=="string"?(f.filter="blur(4px)",f.drawImage(a,0,0),f.filter="none"):f.drawImage(a,0,0);const h=new Zn(d);return h.wrapS=Tn,h.wrapT=Tn,h}function J_(i,e=null,t=null,n=null){const s=new Jt;s.name="malaga_terrain";const r=Vu({xMin:-5e3,xMax:5e3,zMin:-5e3,zMax:5e3,segX:110,segZ:110,elevOffset:-.25,withUV:!1}),o=new at({vertexColors:!0,roughness:.95,metalness:0}),a=new Je(r,o);if(a.receiveShadow=!0,a.name="malaga_terrain_outer",s.add(a),e&&t){const{xMin:l,xMax:c,zMin:u,zMax:d}=e.local,f=Vu({xMin:l,xMax:c,zMin:u,zMax:d,segX:160,segZ:150,elevOffset:.12,withUV:!0}),h=new at({map:t,roughness:.92,metalness:0}),p=I_(l,c,u,d,1024);h.normalMap=p,h.normalScale=new ve(1.1,1.1),n&&(h.aoMap=K_(e,n,2048),h.aoMapIntensity=.85);const v=new Je(f,h);v.receiveShadow=!0,v.name="malaga_ortho_ground",s.add(v)}return i.add(s),s}function Q_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),s=(o,a)=>{const l=o/256*Math.PI*2,c=a/256*Math.PI*2;return Math.sin(l*3+c*2)*.5+Math.sin(l*5-c*4)*.3+Math.sin(l*2+c*7)*.2+Math.sin(l*9+c*9)*.12};for(let o=0;o<256;o++)for(let a=0;a<256;a++){const l=s((a-1+256)%256,o),c=s((a+1)%256,o),u=s(a,(o-1+256)%256),d=s(a,(o+1)%256),f=(l-c)*1.4,h=(u-d)*1.4,p=1,v=Math.hypot(f,h,p),g=(o*256+a)*4;n.data[g]=(f/v*.5+.5)*255,n.data[g+1]=(h/v*.5+.5)*255,n.data[g+2]=(p/v*.5+.5)*255,n.data[g+3]=255}t.putImageData(n,0,0);const r=new Zn(e);return r.wrapS=vn,r.wrapT=vn,r}function j_(i,e=new G(.5,.6,-.5)){const t=Q_(),n=new _i(4e4,2e4),s=new zv(n,{textureWidth:512,textureHeight:512,waterNormals:t,sunDirection:e.clone().normalize(),sunColor:16773848,waterColor:936547,distortionScale:2.4,fog:!0});return s.rotation.x=-Math.PI/2,s.position.set(0,.2,-1e4),s.name="malaga_sea",i.add(s),s}function $_(i){const t=[];for(let he=0;he<6;he++)t.push(O_(he));const n=F_(),s=800,r=new Map,o=new Map,a=new Map,l=new Map,c=new Map,u=new Map,d=[],f=[],h={slab:new xe().setRGB(.88,.86,.82,ke),rail:new xe().setRGB(.14,.14,.15,ke),awnings:[new xe().setRGB(.72,.16,.12,ke),new xe().setRGB(.9,.86,.74,ke),new xe().setRGB(.16,.4,.26,ke),new xe().setRGB(.16,.3,.55,ke),new xe().setRGB(.82,.62,.24,ke)],signs:[new xe().setRGB(.95,.85,.35,ke),new xe().setRGB(.93,.92,.88,ke),new xe().setRGB(.82,.25,.2,ke),new xe().setRGB(.25,.65,.7,ke)]};function p(he,fe,B,Le,Pe,Ge,me){if(Pe===3||Pe===4||Pe===5||Le>45||Le<8||Math.abs(me.x)>1300||me.y<-950||me.y>950)return;const Ue=fe.length-1;if(Ue<3)return;let Me=0;for(let C=0;C<Ue;C++){const W=fe[C],se=fe[(C+1)%Ue];Me+=W.x*se.y-se.x*W.y}const Ke=Me>0;let O=0;for(let C=0;C<Ue&&O<3;C++){const W=fe[C],se=fe[(C+1)%Ue],te=se.x-W.x,ge=se.y-W.y,Te=Math.hypot(te,ge);if(Te<3.5)continue;O++;const ne=te/Te,le=ge/Te,Re=Ke?le:-le,Oe=Ke?-ne:ne,k=(W.x+se.x)*.5,K=(W.y+se.y)*.5,_e=Math.atan2(-le,ne),Ce=we=>P(he.id*3.17+C*11.3+we);if(Ce(1)<.55){const we=Math.min(Te*.5,3),De=B+3.9,nt=k+Re*.5,oe=K+Oe*.5;f.push({x:nt,y:De,z:oe,sx:we,sy:.14,sz:1,yaw:_e,tilt:0,color:h.slab}),f.push({x:k+Re*.96,y:De+.52,z:K+Oe*.96,sx:we,sy:.86,sz:.06,yaw:_e,tilt:0,color:h.rail});for(const Ye of[-1,1])f.push({x:nt+ne*Ye*(we/2-.03),y:De+.52,z:oe+le*Ye*(we/2-.03),sx:.06,sy:.86,sz:1,yaw:_e,tilt:0,color:h.rail})}if(Ce(2)<.6){const we=Math.min(Te*.55,3.4),De=h.awnings[Math.floor(Ce(3)*h.awnings.length)];f.push({x:k+Re*.78,y:B+3.15,z:K+Oe*.78,sx:we,sy:.06,sz:1.55,yaw:_e,tilt:-.3,color:De})}if(Ce(4)<.4){const we=h.signs[Math.floor(Ce(5)*h.signs.length)];f.push({x:k+Re*.42,y:B+3.65,z:K+Oe*.42,sx:.08,sy:.5,sz:.75,yaw:_e,tilt:0,color:we})}}}function v(he,fe){let B=he.get(fe);return B||(B=[],he.set(fe,B)),B}const g={Catedral:42,Alcazaba:18,"Museo Picasso":22,"Plaza de Toros":16},x=[[.96,.94,.89],[.95,.9,.8],[.91,.8,.58],[.86,.68,.52],[.89,.87,.82],[.93,.82,.74],[.82,.82,.8]].map(he=>new xe().setRGB(he[0],he[1],he[2],ke)),_=new xe().setRGB(.7,.36,.25,ke),w=new xe,S=new xe().setRGB(.82,.83,.84,ke),E=new xe().setRGB(.72,.7,.66,ke),T=new xe().setRGB(.35,.36,.38,ke),m=new xe().setRGB(.62,.45,.36,ke),M=new xe().setRGB(.1,.16,.34,ke),A=new xe().setRGB(.78,.76,.7,ke),y=new xe().setRGB(.82,.82,.8,ke),b=new xe().setRGB(.24,.45,.19,ke),D=new xe().setRGB(.42,.32,.22,ke),N=new xe().setRGB(.55,.42,.3,ke),I=new xe().setRGB(.9,.9,.88,ke),R=new xe().setRGB(.22,.58,.7,ke),L=new xe().setRGB(.52,.64,.72,ke),P=he=>{const fe=Math.sin(he*127.1+311.7)*43758.5453;return fe-Math.floor(fe)};function F(he,fe,B){const Le=ni(fe),Pe=Le.attributes.position,Ge=new Float32Array(Pe.count*3);for(let me=0;me<Pe.count;me++)Ge[me*3]=B.r,Ge[me*3+1]=B.g,Ge[me*3+2]=B.b;Le.setAttribute("color",new Vt(Ge,3)),he.push(Le)}function z(he,fe,B,Le,Pe,Ge,me){const Ue=v(l,me),Me=O=>P(he.id*13.7+O),Ke=1+Math.floor(Me(1)*2.5);for(let O=0;O<Ke;O++){const C=new lt(1.4,.8,1);C.rotateY(Me(2+O)*Math.PI),C.translate(fe+(Me(5+O)-.5)*Pe*1.6,Le+.4,B+(Me(8+O)-.5)*Pe*1.6),F(Ue,C,S)}if(Ge>220&&Me(11)<.55){const O=new lt(2.8,2.2,2.4);O.translate(fe+(Me(12)-.5)*Pe,Le+1.1,B+(Me(13)-.5)*Pe),F(Ue,O,E)}if(Me(14)<.35){const O=new ft(.05,.05,3.2,4);O.translate(fe+(Me(15)-.5)*Pe,Le+1.6,B+(Me(16)-.5)*Pe),F(Ue,O,T)}if(Me(17)<.3){const O=fe+(Me(18)-.5)*Pe*1.3,C=B+(Me(19)-.5)*Pe*1.3,W=new ft(.035,.035,2.6,4);W.translate(O,Le+1.3,C),F(Ue,W,T);for(let se=0;se<3;se++){const te=new lt(1.1-se*.25,.04,.04);te.translate(O,Le+2+se*.22,C),F(Ue,te,T)}}if(Me(20)<.32&&Pe>2.2){const O=1+Math.floor(Me(21)*3),C=Me(22)*Math.PI,W=fe+(Me(23)-.5)*Pe*1.2,se=B+(Me(24)-.5)*Pe*1.2;for(let te=0;te<O;te++){const ge=new lt(1.7,.06,1.05);ge.rotateX(-.42),ge.rotateY(C),ge.translate(W+Math.cos(C)*(te-(O-1)/2)*1.9,Le+.45,se-Math.sin(C)*(te-(O-1)/2)*1.9),F(Ue,ge,M)}}if(Me(25)<.22){const O=new ft(.75,.75,1.5,8);O.translate(fe+(Me(26)-.5)*Pe*1.4,Le+1.25,B+(Me(27)-.5)*Pe*1.4),F(Ue,O,A)}if(Me(28)<.34){const O=new ft(.42,.32,.12,10);O.rotateX(.9),O.rotateY(Me(29)*Math.PI*2),O.translate(fe+(Me(30)-.5)*Pe*1.5,Le+.55,B+(Me(31)-.5)*Pe*1.5),F(Ue,O,y)}if(Ge>160&&Me(32)<.3){const O=2+Math.floor(Me(33)*2);for(let C=0;C<O;C++){const W=fe+(Me(34+C)-.5)*Pe*1.3,se=B+(Me(38+C)-.5)*Pe*1.3,te=new lt(1.6,.45,.9);if(te.translate(W,Le+.22,se),F(Ue,te,b),C===0){const ge=new ft(.07,.09,1.2,4);ge.translate(W,Le+.9,se),F(Ue,ge,D);const Te=new mn(.85,0);Te.translate(W,Le+1.9,se),F(Ue,Te,b)}}}if(Ge>170&&Me(40)<.16){const O=fe+(Me(41)-.5)*Pe*.9,C=B+(Me(42)-.5)*Pe*.9,W=Me(43)*Math.PI,se=3.2,te=2.2;for(const[ge,Te]of[[-se/2,-te/2],[se/2,-te/2],[-se/2,te/2],[se/2,te/2]]){const ne=new lt(.12,2.2,.12);ne.translate(O+ge*Math.cos(W)-Te*Math.sin(W),Le+1.1,C+ge*Math.sin(W)+Te*Math.cos(W)),F(Ue,ne,N)}for(let ge=0;ge<5;ge++){const Te=new lt(se+.3,.07,.16);Te.rotateY(W);const ne=(ge-2)*(te/4);Te.translate(O-Math.sin(W)*ne,Le+2.25,C+Math.cos(W)*ne),F(Ue,Te,N)}}if(Ge>260&&Me(44)<.1){const O=fe+(Me(45)-.5)*Pe*.8,C=B+(Me(46)-.5)*Pe*.8,W=new lt(3.4,.22,2.2);W.translate(O,Le+.11,C),F(Ue,W,I);const se=new lt(3,.06,1.8);se.translate(O,Le+.24,C),F(Ue,se,R)}if(Me(47)<.22){const O=new lt(1.1,.5,.8);O.translate(fe+(Me(48)-.5)*Pe*1.4,Le+.25,B+(Me(49)-.5)*Pe*1.4),F(Ue,O,L)}}function H(he,fe,B,Le,Pe){let Ge=1/0,me=-1/0,Ue=1/0,Me=-1/0;for(const ge of he)ge.x<Ge&&(Ge=ge.x),ge.x>me&&(me=ge.x),ge.y<Ue&&(Ue=ge.y),ge.y>Me&&(Me=ge.y);const Ke=fe,O=fe+B,C=[],W=[],se=(ge,Te,ne,le,Re)=>{for(const Oe of[ge,Te,ne,ge,ne,le])C.push(Oe[0],Oe[1],Oe[2]),W.push(Re.r,Re.g,Re.b)};se([Ge,Ke,Me],[me,Ke,Me],[me,O,Me],[Ge,O,Me],Le),se([me,Ke,Ue],[Ge,Ke,Ue],[Ge,O,Ue],[me,O,Ue],Le),se([me,Ke,Me],[me,Ke,Ue],[me,O,Ue],[me,O,Me],Le),se([Ge,Ke,Ue],[Ge,Ke,Me],[Ge,O,Me],[Ge,O,Ue],Le),se([Ge,O,Me],[me,O,Me],[me,O,Ue],[Ge,O,Ue],Pe);const te=new At;return te.setAttribute("position",new st(C,3)),te.setAttribute("color",new st(W,3)),te.computeVertexNormals(),te}function q(he,fe,B,Le){let Pe,Ge;const me=Math.hypot(B,Le);Math.hypot(B+500,Le-50)<420?(Pe=12,Ge=6):me<1100?(Pe=16,Ge=9):Le<-700?(Pe=14,Ge=9):(Pe=8.5,Ge=7);let Ue=Pe+P(he.id)*Ge;return fe>900?Ue+=4:fe<70&&(Ue=Math.min(Ue,8.5)),(he.uso==="2"||he.uso==="3"||he.uso==="4")&&(Ue=6.5+P(he.id)*4),Xt.clamp(Ue,5.5,34)}const X=i.buildings||[];console.log(`Compiling ${X.length} building footprints into 3D meshes...`);for(let he=0;he<X.length;he++){const fe=X[he],B=fe.ring;if(!B||B.length<4)continue;const Le=Fo(B),Pe=jl(Le);if(Pe<12)continue;L_(Le);const Ge=new ve;Le.forEach(oe=>Ge.add(oe)),Ge.divideScalar(Le.length);const me=dt(Ge.x,Ge.y);let Ue;fe.osmHeight?Ue=Math.min(fe.osmHeight,120):fe.osmLevels?Ue=fe.osmLevels*3.2:fe.h?Ue=Xt.clamp(fe.h,3.5,90):Ue=q(fe,Pe,Ge.x,Ge.y);let Me=!1;if(fe.osmName){for(const oe in g)if(fe.osmName.includes(oe)){Ue=g[oe],Me=!0;break}}const Ke=Le.map(oe=>new ve(oe.x,-oe.y)),O=new si,C=D_(Ke)?[...Ke].reverse():Ke;O.moveTo(C[0].x,C[0].y);for(let oe=1;oe<C.length-1;oe++)O.lineTo(C[oe].x,C[oe].y);O.closePath();const W={depth:Ue,bevelEnabled:!1},se=new gi(O,W);se.rotateX(-Math.PI/2),se.translate(0,me,0);const te=se.attributes.position,ge=se.attributes.uv;if(ge){const oe=[];let Ye=0;for(let Ee=0;Ee<C.length-1;Ee++){const Xe=C[Ee],xt=C[Ee+1],bt=Xe.x,un=-Xe.y,en=xt.x,yn=-xt.y,Dt=Math.hypot(en-bt,yn-un);Dt<1e-4||(oe.push({ax:bt,az:un,dx:(en-bt)/Dt,dz:(yn-un)/Dt,len:Dt,start:Ye}),Ye+=Dt)}const He=P(fe.id*2.71)*12;for(let Ee=0;Ee<te.count;Ee++){const Xe=te.getX(Ee),xt=te.getY(Ee),bt=te.getZ(Ee);let un=1/0,en=0;for(let yn=0;yn<oe.length;yn++){const Dt=oe[yn],Nn=Math.max(0,Math.min(Dt.len,(Xe-Dt.ax)*Dt.dx+(bt-Dt.az)*Dt.dz)),bn=Dt.ax+Dt.dx*Nn,zn=Dt.az+Dt.dz*Nn,Ot=(Xe-bn)*(Xe-bn)+(bt-zn)*(bt-zn);Ot<un&&(un=Ot,en=Dt.start+Nn)}ge.setXY(Ee,(en+He)/12,(xt-me)/9)}ge.needsUpdate=!0}const Te=x[Math.floor(P(fe.id*7.13)*x.length)%x.length],ne=new Float32Array(te.count*3);for(let oe=0;oe<te.count;oe++){const Ye=te.getY(oe)-me,He=.68+.32*Xt.smoothstep(Ye,0,4),Ee=1-.22*Xt.smoothstep(Ye,Math.max(0,Ue-1.6),Ue),Xe=He*Ee;ne[oe*3]=Te.r*Xe,ne[oe*3+1]=Te.g*Xe,ne[oe*3+2]=Te.b*Xe}se.setAttribute("color",new Vt(ne,3));const le=new Float32Array(te.count);le.fill(me),se.setAttribute("aGroundElev",new Vt(le,1)),se.computeVertexNormals();const Re=`${Math.floor(Ge.x/s)},${Math.floor(Ge.y/s)}`,Oe=Math.hypot(Ge.x+500,Ge.y-50)<420,k=P(fe.id*3.31);let K;Ue>=34&&k<.55?K=4:Ue>=24?K=k<.25?4:3:Oe?K=k<.55?0:k<.85?1:2:k<.34?K=0:k<.56?K=1:k<.74?K=2:k<.86?K=3:K=5;const _e=`${K}|${Re}`;let Ce=r.get(_e);Ce||(Ce=[],r.set(_e,Ce)),Ce.push(se);let we=_;if(fe.rc){const oe=fe.rc[0]/255,Ye=fe.rc[1]/255,He=fe.rc[2]/255,Ee=Math.max(.08,.3*oe+.59*Ye+.11*He),Xe=Xt.clamp(.62/Ee,.75,1.5);we=w.setRGB(Math.min(1,oe*Xe),Math.min(1,Ye*Xe),Math.min(1,He*Xe),ke)}v(c,Re).push(H(Le,me,Ue,Te,we));let De=u.get(Re);De||(De={x:0,z:0,n:0},u.set(Re,De)),De.x+=Ge.x,De.z+=Ge.y,De.n++,Me||p(fe,Le,me,Ue,K,Oe,Ge);const nt=Ue>=15.5?!(Oe&&Ue<20):P(fe.id*5.7)<.2&&Ue>=11&&!Oe;if(!Me&&Ue<60)if(nt){let oe=a.get(Re);oe||(oe=[],a.set(Re,oe));const Ye=new gi(O,{depth:.55,bevelEnabled:!1});Ye.rotateX(-Math.PI/2),Ye.translate(0,me+Ue,0);const He=Ye.attributes.position,Ee=new Float32Array(He.count*3);for(let bt=0;bt<He.count;bt++)Ee[bt*3]=we.r,Ee[bt*3+1]=we.g,Ee[bt*3+2]=we.b;Ye.setAttribute("color",new Vt(Ee,3)),Ye.computeVertexNormals(),oe.push(Ye);const Xe=tM(C,.45);if(Xe){const bt=new si;bt.moveTo(C[0].x,C[0].y);for(let Ot=1;Ot<C.length-1;Ot++)bt.lineTo(C[Ot].x,C[Ot].y);bt.closePath();const un=new cl;un.moveTo(Xe[0].x,Xe[0].y);for(let Ot=1;Ot<Xe.length;Ot++)un.lineTo(Xe[Ot].x,Xe[Ot].y);un.closePath(),bt.holes.push(un);const en=new gi(bt,{depth:.35,bevelEnabled:!1});en.rotateX(-Math.PI/2),en.translate(0,me+Ue+.55,0);const yn=en.attributes.position,Dt=new Float32Array(yn.count*3),Nn=Math.min(1,we.r*1.16+.06),bn=Math.min(1,we.g*1.16+.06),zn=Math.min(1,we.b*1.16+.06);for(let Ot=0;Ot<yn.count;Ot++)Dt[Ot*3]=Nn,Dt[Ot*3+1]=bn,Dt[Ot*3+2]=zn;en.setAttribute("color",new Vt(Dt,3)),en.computeVertexNormals(),oe.push(en)}const xt=Math.max(1.2,Math.sqrt(Pe/Math.PI)*.42);z(fe,Ge.x,Ge.y,me+Ue+.55,xt,Pe,Re)}else{const oe=Xt.clamp(Ue*.2,2.2,5.5),Ye=eM(Le,me+Ue,oe);if(Ye){const He=Ye.attributes.position,Ee=new Float32Array(He.count*3);for(let xt=0;xt<He.count;xt++)Ee[xt*3]=we.r,Ee[xt*3+1]=we.g,Ee[xt*3+2]=we.b;Ye.setAttribute("color",new Vt(Ee,3));let Xe=o.get(Re);Xe||(Xe=[],o.set(Re,Xe)),Xe.push(Ye)}if(P(fe.id*9.1)<.35){const He=new lt(.7,1.8,.7);He.translate(Ge.x+(P(fe.id*2.3)-.5)*2.5,me+Ue+oe*.55,Ge.y+(P(fe.id*4.1)-.5)*2.5),F(v(l,Re),He,m)}}Me&&d.push({id:fe.id,name:fe.osmName,centroid:{x:Ge.x,y:Ge.y,elev:me},height:Ue,area:Pe})}const ue=(he,fe)=>{he.uniforms.uHeightMap={value:fe},he.vertexShader=he.vertexShader.replace("#include <common>",`#include <common>
attribute float aGroundElev;
varying float vAboveGround;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAboveGround = position.y - aGroundElev;
vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
vWorldNormal = normalize(mat3(modelMatrix) * normal);`),he.fragmentShader=he.fragmentShader.replace("#include <common>",`#include <common>
varying float vAboveGround;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
uniform sampler2D uHeightMap;`).replace("#include <map_fragment>",`
        float hAbove = max(vAboveGround, 0.0);
        float texV = hAbove < 3.2
          ? (hAbove / 3.2) * 0.332
          : 0.332 + fract((hAbove - 3.2) / 6.4) * 0.668;
        vec2 facadeUv = vec2(vMapUv.x, texV);

        // Parallax occlusion mapping: ray-march the height map near the camera
        vec2 pomUv = facadeUv;
        float pomDist = length(vViewPosition);
        if (pomDist < 170.0) {
          vec3 Nw = normalize(vWorldNormal);
          vec3 Tw = cross(vec3(0.0, 1.0, 0.0), Nw);
          float twLen = length(Tw);
          Tw = twLen > 0.05 ? Tw / twLen : vec3(1.0, 0.0, 0.0);
          vec3 Bw = cross(Nw, Tw);
          if (Bw.y < 0.0) Bw = -Bw;
          vec3 Vw = normalize(cameraPosition - vWorldPos);
          vec3 vTS = vec3(dot(Vw, Tw), dot(Vw, Bw), dot(Vw, Nw));
          float vz = max(vTS.z, 0.3);
          vec2 deltaUv = (vTS.xy / vz) * (0.055 / 12.0);
          float layerDepth = 1.0 / 12.0;
          float curDepth = 0.0;
          float mapDepth = 1.0 - texture2D(uHeightMap, pomUv).r;
          for (int i = 0; i < 12; i++) {
            if (curDepth >= mapDepth) break;
            pomUv -= deltaUv;
            mapDepth = 1.0 - texture2D(uHeightMap, pomUv).r;
            curDepth += layerDepth;
          }
          pomUv = mix(facadeUv, pomUv, smoothstep(170.0, 110.0, pomDist));
        }
        #ifdef USE_MAP
          diffuseColor *= texture2D(map, pomUv);
        #endif
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
          vec4 texelRoughness = texture2D(roughnessMap, pomUv);
          roughnessFactor *= texelRoughness.g;
        #endif
      `).replace("#include <metalnessmap_fragment>",`
        float metalnessFactor = metalness;
        #ifdef USE_METALNESSMAP
          vec4 texelMetalness = texture2D(metalnessMap, pomUv);
          metalnessFactor *= texelMetalness.b;
        #endif
      `).replace("#include <normal_fragment_maps>",`
        #ifdef USE_NORMALMAP_TANGENTSPACE
          vec3 mapN = texture2D(normalMap, pomUv).xyz * 2.0 - 1.0;
          mapN.xy *= normalScale;
          normal = normalize(tbn * mapN);
        #endif
      `).replace("#include <emissivemap_fragment>",`
        #ifdef USE_EMISSIVEMAP
          vec4 emissiveColor = texture2D(emissiveMap, pomUv);
          totalEmissiveRadiance *= emissiveColor.rgb;
        #endif
      `)},Z=t.map((he,fe)=>{const B=new at({map:he.map,normalMap:he.normalMap,normalScale:new ve(.55,.55),roughnessMap:he.roughnessMap,roughness:1,metalnessMap:he.metalnessMap,metalness:1,vertexColors:!0,envMapIntensity:.9,emissive:new xe(16763274),emissiveMap:he.emissiveMap,emissiveIntensity:0});return B.onBeforeCompile=Le=>ue(Le,he.heightMap),B.customProgramCacheKey=()=>`facade-ground-band-v5-${fe}`,B}),ee=new at({map:n,vertexColors:!0,roughness:.8,metalness:0,envMapIntensity:.6}),Y=new at({vertexColors:!0,roughness:.92,metalness:0}),de=new at({vertexColors:!0,roughness:.55,metalness:.35}),$=new at({vertexColors:!0,roughness:.9,metalness:0}),ie=[],Ne=[],be=[],Fe=[],Ze=[],Q=new Map;function ce(he){let fe=Q.get(he);if(!fe){const B=u.get(he);fe={key:he,cx:B?B.x/B.n:0,cz:B?B.z/B.n:0,detail:[],lod:null},Q.set(he,fe)}return fe}let pe=0,Ae=0,ye=0,je=0,Ie=0;for(const[he,fe]of r){const B=Xn(fe,`walls tile ${he}`);if(!B)continue;const Le=parseInt(he.split("|")[0],10),Pe=new Je(B,Z[Le]||Z[0]);Pe.castShadow=!0,Pe.receiveShadow=!0,Pe.name=`malaga_walls_${he}`,ie.push(Pe),ce(he.split("|")[1]).detail.push(Pe),pe+=fe.length}for(const[he,fe]of o){const B=Xn(fe,`roofs tile ${he}`);if(!B)continue;const Le=new Je(B,ee);Le.castShadow=!0,Le.receiveShadow=!0,Le.name=`malaga_roofs_${he}`,Ne.push(Le),ce(he).detail.push(Le),Ae+=fe.length}for(const[he,fe]of a){const B=Xn(fe,`flat roofs tile ${he}`);if(!B)continue;const Le=new Je(B,Y);Le.castShadow=!0,Le.receiveShadow=!0,Le.name=`malaga_flatroofs_${he}`,be.push(Le),ce(he).detail.push(Le),ye+=fe.length}for(const[he,fe]of l){const B=Xn(fe,`roof clutter tile ${he}`);if(!B)continue;const Le=new Je(B,de);Le.castShadow=!0,Le.receiveShadow=!0,Le.name=`malaga_clutter_${he}`,Fe.push(Le),ce(he).detail.push(Le),je+=fe.length}for(const[he,fe]of c){const B=Xn(fe,`LOD tile ${he}`);if(!B)continue;const Le=new Je(B,$);Le.castShadow=!0,Le.receiveShadow=!0,Le.name=`malaga_lod_${he}`,Le.visible=!1,Ze.push(Le),ce(he).lod=Le,Ie+=fe.length}let tt=null;if(f.length>0){const he=new lt(1,1,1),fe=new at({roughness:.72,metalness:.12,envMapIntensity:.6});tt=new zt(he,fe,f.length);const B=new Tt;B.rotation.order="YXZ";const Le=new xe;f.forEach((Pe,Ge)=>{B.position.set(Pe.x,Pe.y,Pe.z),B.rotation.set(Pe.tilt||0,Pe.yaw||0,0),B.scale.set(Pe.sx,Pe.sy,Pe.sz),B.updateMatrix(),tt.setMatrixAt(Ge,B.matrix),Le.copy(Pe.color),tt.setColorAt(Ge,Le)}),tt.castShadow=!0,tt.receiveShadow=!0,tt.name="malaga_street_detail",tt.frustumCulled=!1}return console.log(`Merged ${pe} building bodies, ${Ae} gabled roofs, ${ye} flat roofs, ${je} clutter pieces, ${f.length} street details and ${Ie} LOD boxes into ${ie.length} spatial tiles.`),{wallsMeshes:ie,roofsMeshes:Ne,flatRoofMeshes:be,clutterMeshes:Fe,lodMeshes:Ze,streetDetail:tt,tiles:Array.from(Q.values()),wallMats:Z,landmarks:d}}function eM(i,e,t){const n=i.length-1;if(n<3)return null;let s=0,r=0;for(let I=0;I<n;I++)s+=i[I].x,r+=i[I].y;s/=n,r/=n;let o=0,a=0,l=0;for(let I=0;I<n;I++){const R=i[I].x-s,L=i[I].y-r;o+=R*R,a+=R*L,l+=L*L}const c=.5*Math.atan2(2*a,o-l),u=Math.cos(c),d=Math.sin(c),f=-d,h=u;let p=1/0,v=-1/0,g=1/0,x=-1/0;for(let I=0;I<n;I++){const R=i[I].x-s,L=i[I].y-r,P=R*u+L*d,F=R*f+L*h;P<p&&(p=P),P>v&&(v=P),F<g&&(g=F),F>x&&(x=F)}const _=x-g,w=(g+x)*.5,S=Math.min(_*.42,(v-p)*.3),E=p+S,T=Math.max(E,v-S),m=e+t,M=I=>{const R=Math.max(E,Math.min(T,I));return new G(s+u*R+f*w,m,r+d*R+h*w)},A=[],y=(I,R,L)=>{if((R.z-I.z)*(L.x-I.x)-(R.x-I.x)*(L.z-I.z)<0){const F=R;R=L,L=F}A.push(I.x,I.y,I.z,R.x,R.y,R.z,L.x,L.y,L.z)};for(let I=0;I<n;I++){const R=i[I],L=i[I+1],P=new G(R.x,e,R.y),F=new G(L.x,e,L.y),z=(R.x-s)*u+(R.y-r)*d,H=(L.x-s)*u+(L.y-r)*d,q=M(z),X=M(H);y(P,F,X),y(P,X,q)}const b=new At;b.setAttribute("position",new st(A,3)),b.computeVertexNormals();const D=A.length/3,N=new Float32Array(D*2);for(let I=0;I<D;I++)N[I*2]=(A[I*3]+A[I*3+2]*.6)*.12,N[I*2+1]=(A[I*3+2]-A[I*3]*.4)*.12;return b.setAttribute("uv",new Vt(N,2)),b}function tM(i,e){const t=[];for(let l=0;l<i.length;l++){const c=i[l],u=i[(l+1)%i.length];c.distanceToSquared(u)>1e-8&&t.push(c)}const n=t.length;if(n<3)return null;let s=0;for(let l=0;l<n;l++){const c=t[l],u=t[(l+1)%n];s+=c.x*u.y-u.x*c.y}const r=s>0,o=[];for(let l=0;l<n;l++){const c=t[(l-1+n)%n],u=t[l],d=t[(l+1)%n];let f=u.x-c.x,h=u.y-c.y,p=d.x-u.x,v=d.y-u.y;const g=Math.hypot(f,h)||1,x=Math.hypot(p,v)||1;f/=g,h/=g,p/=x,v/=x;const _=r?-h:h,w=r?f:-f,S=r?-v:v,E=r?p:-p;let T=_+S,m=w+E;const M=Math.hypot(T,m)||1;T/=M,m/=M;const A=Math.max(.4,T*_+m*w),y=Math.min(e/A,e*2.2);o.push(new ve(u.x+T*y,u.y+m*y))}let a=0;for(let l=0;l<o.length;l++){const c=o[l],u=o[(l+1)%o.length];a+=c.x*u.y-u.x*c.y}return!isFinite(a)||Math.abs(a)<Math.abs(s)*.15?null:o}function nM(i,e){const t=[],n=[],s=e.roads||[],r=new at({color:3882564,roughness:.9,metalness:.05,transparent:!0,opacity:.68}),o=new Ii({color:16118504});console.log(`Compiling ${s.length} road segments...`);for(const d of s){if(!d.geometry||d.geometry.length<2)continue;const f=d.highway;let h=6;f==="motorway"||f==="trunk"?h=14:f==="primary"?h=10:f==="secondary"?h=8:f==="tertiary"||f==="pedestrian"||f==="living_street"?h=7:(f==="footway"||f==="cycleway"||f==="path")&&(h=2.5);const p=h*.5,v=d.geometry.map(([S,E])=>{const[T,m]=Qt(S,E),M=dt(T,m)+.15;return new G(T,M,m)}),g=[],x=[],_=[];for(let S=0;S<v.length;S++){const E=v[S],T=v[Math.max(0,S-1)],m=v[Math.min(v.length-1,S+1)],M=new G().subVectors(m,T).normalize(),A=new G(-M.z,0,M.x).normalize(),y=new G().copy(E).addScaledVector(A,p),b=new G().copy(E).addScaledVector(A,-p);if(g.push(y.x,y.y,y.z),g.push(b.x,b.y,b.z),_.push(0,S*.2,1,S*.2),S>0){const D=S*2;x.push(D-2,D-1,D,D-1,D+1,D)}}const w=new At;if(w.setAttribute("position",new st(g,3)),w.setAttribute("uv",new st(_,2)),w.setIndex(x),w.computeVertexNormals(),t.push(w.toNonIndexed()),h>=7&&f!=="footway"&&f!=="cycleway"&&f!=="path"){const S=[],E=[];for(let m=0;m<v.length;m+=2){const M=v[m],A=v[Math.max(0,m-1)],y=v[Math.min(v.length-1,m+1)],b=new G().subVectors(y,A).normalize(),D=new G(-b.z,0,b.x).normalize(),N=new G().copy(M).addScaledVector(D,.15),I=new G().copy(M).addScaledVector(D,-.15);if(S.push(N.x,N.y+.05,N.z,I.x,I.y+.05,I.z),S.length>=12){const R=S.length/3-4;E.push(R,R+1,R+2,R+1,R+3,R+2)}}if(S.length>=6){const m=new At;m.setAttribute("position",new st(S,3)),m.setIndex(E),n.push(m.toNonIndexed())}}}const a=Xn(t,"roads"),l=a?new Je(a,r):null;l&&(l.receiveShadow=!0,l.name="malaga_roads",i.add(l));const c=Xn(n,"road lines"),u=c?new Je(c,o):null;return u&&i.add(u),{roadsMesh:l,linesMesh:u}}function iM(i,e,t){const n=[],s=[];for(let h=-1400;h<=1200;h+=45){const p=-1200+Math.sin(h*.005)*40;n.push([h+(Math.random()-.5)*15,p+(Math.random()-.5)*15])}for(let h=0;h<60;h++){const p=h/60*Math.PI*2,v=180+Math.random()*120,g=-550+Math.cos(p)*v,x=50+Math.sin(p)*v;n.push([g,x])}for(let h=0;h<180;h++){const p=Math.random()*Math.PI*2,v=Math.random()*450,g=1150+Math.cos(p)*v,x=180+Math.sin(p)*v;s.push([g,x])}for(const h of e.parks||[])if(h.center){const[p,v]=h.center,[g,x]=Qt(p,v);for(let _=0;_<15;_++){const w=(Math.random()-.5)*120,S=(Math.random()-.5)*120;s.push([g+w,x+S])}}const r={value:0};function o(h){h.onBeforeCompile=p=>{p.uniforms.uTime=r,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
            float sway = sin(uTime * 1.6 + swayPhase) * 0.055 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.025;
            float swayH = max(position.y, 0.0);
            transformed.x += sway * swayH * 0.35;
            transformed.z += sway * swayH * 0.22;
          #endif
        `)},h.customProgramCacheKey=()=>"veg-wind"}const a=sM(),l=new at({vertexColors:!0,roughness:.85,metalness:0,side:cn,envMapIntensity:.5});o(l);let c=null;if(a&&n.length>0){c=new zt(a,l,n.length);const h=new Tt;n.forEach(([p,v],g)=>{const x=dt(p,v);h.position.set(p,x,v),h.rotation.y=Math.random()*Math.PI*2;const _=.85+Math.random()*.35;h.scale.set(_,_,_),h.updateMatrix(),c.setMatrixAt(g,h.matrix)}),c.castShadow=!0,c.name="malaga_palm_trees",i.add(c)}const u=$l("pine"),d=new at({vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.5});o(d);let f=null;if(u&&s.length>0){f=new zt(u,d,s.length);const h=new Tt;s.forEach(([p,v],g)=>{const x=dt(p,v);h.position.set(p,x,v),h.rotation.y=Math.random()*Math.PI*2;const _=.9+Math.random()*.6;h.scale.set(_,_,_),h.updateMatrix(),f.setMatrixAt(g,h.matrix)}),f.castShadow=!0,f.name="malaga_green_trees",i.add(f)}return{palmMesh:c,greenMesh:f,windTime:r}}function xi(i,e){const t=i.attributes.position,n=new Float32Array(t.count*3);for(let s=0;s<t.count;s++)n[s*3]=e.r,n[s*3+1]=e.g,n[s*3+2]=e.b;return i.setAttribute("color",new Vt(n,3)),i}function sM(){const i=[],e=new xe().setRGB(.46,.34,.21,ke),t=new xe().setRGB(.17,.43,.18,ke),n=new xe().setRGB(.24,.52,.22,ke),s=new ft(.2,.42,8,7,3);s.translate(0,4,0),s.deleteAttribute("uv"),xi(s,e),i.push(ni(s));function r(){const l=[],c=[],h=[];for(let v=0;v<=4;v++){const g=v/4;h.push({x:.25+g*3.5,y:8+Math.sin(g*Math.PI*.5)*.55-g*g*2,w:.44*(1-g*.82)})}for(let v=0;v<4;v++){const g=h[v],x=h[v+1],_=v%2===0?t:n,w=[[g.x,g.y,-g.w],[g.x,g.y+.07,0],[x.x,x.y,-x.w],[g.x,g.y+.07,0],[x.x,x.y+.05,0],[x.x,x.y,-x.w],[g.x,g.y,g.w],[x.x,x.y,x.w],[g.x,g.y+.07,0],[g.x,g.y+.07,0],[x.x,x.y,x.w],[x.x,x.y+.05,0]];for(const S of w)l.push(S[0],S[1],S[2]),c.push(_.r,_.g,_.b)}const p=new At;return p.setAttribute("position",new st(l,3)),p.setAttribute("color",new st(c,3)),p.computeVertexNormals(),p}const o=r(),a=11;for(let l=0;l<a;l++){const c=o.clone();c.rotateY(l/a*Math.PI*2+l%2*.18),c.rotateZ(.22*Math.sin(l*2.1)),i.push(c)}return xn(i,!1)}function ni(i){return i.index?i.toNonIndexed():i}function rM(i,e){const t=new Ah({color:1797002,roughness:.12,metalness:.2,transparent:!0,opacity:.9,clearcoat:1}),n=[];for(const l of e.waterAndCoast||[]){if(!l.geometry||l.geometry.length<3||!(l.tags?.natural==="water"||l.tags?.waterway==="river"||l.tags?.natural==="coastline"))continue;const u=Fo(l.geometry),d=new si;d.moveTo(u[0].x,-u[0].y);for(let p=1;p<u.length;p++)d.lineTo(u[p].x,-u[p].y);d.closePath();const f=new Lo(d);f.rotateX(-Math.PI/2);const h=f.attributes.position;for(let p=0;p<h.count;p++){const v=h.getX(p),g=h.getZ(p);h.setY(p,Math.max(.8,dt(v,g)+.22))}f.computeVertexNormals(),n.push(f)}const s=Xn(n,"water");if(s){const l=new Je(s,t);i.add(l)}const r=new at({color:8221800,roughness:.85}),o=[];for(const l of e.waterAndCoast||[])if((l.tags?.man_made==="pier"||l.tags?.man_made==="breakwater"||l.tags?.man_made==="quay")&&l.geometry&&l.geometry.length>=2){const c=l.geometry.map(([u,d])=>{const[f,h]=Qt(u,d);return new G(f,2.5,h)});for(let u=0;u<c.length-1;u++){const d=c[u],f=c[u+1],h=new G().addVectors(d,f).multiplyScalar(.5),p=d.distanceTo(f),v=new lt(12,3,p+4),g=Math.atan2(f.x-d.x,f.z-d.z);v.rotateY(g),v.translate(h.x,h.y,h.z),o.push(v)}}const a=Xn(o,"piers");if(a){const l=new Je(a,r);l.castShadow=!0,l.receiveShadow=!0,i.add(l)}}function oM(i,e){const t=new Jt;t.name="malaga_landmarks";const n=new at({color:11901560,roughness:.85}),s=new at({color:8219474,roughness:.9}),r=new at({color:15788504,roughness:.88}),o=new at({color:11033146,roughness:.8});new at({color:13938487,metalness:.8,roughness:.2});const a=new at({color:1907480,roughness:.95});function l(_,w,S=!0){if(!_.length)return null;const E=xn(_,!1);if(!E)return null;const T=new Je(E,w);return T.castShadow=S,T.receiveShadow=!0,T}function c(_,w,S,E,T,m,M,A=0){const y=new lt(w,S,E);A&&y.rotateY(A),y.translate(T,m,M),_.push(y)}function u(_,w,S,E,T,m,M=4.5,A=1.8,y=2,b=1.2){const D=Math.max(2,Math.round(E/M));for(let I=0;I<D;I++){const R=w-E/2+(I+.5)*(E/D);for(const L of[S-T/2,S+T/2])c(_,A,y,b,R,m+y/2,L)}const N=Math.max(2,Math.round(T/M));for(let I=0;I<N;I++){const R=S-T/2+(I+.5)*(T/N);for(const L of[w-E/2,w+E/2])c(_,b,y,A,L,m+y/2,R)}}function d(_,w,S,E=5.5,T=1.9,m=2.1,M=1.3){for(let A=0;A<w.length-1;A++){const y=w[A],b=w[A+1],D=Math.hypot(b.x-y.x,b.y-y.y),N=Math.max(1,Math.round(D/E)),I=Math.atan2(b.x-y.x,b.y-y.y);for(let R=0;R<N;R++){const L=(R+.5)/N;c(_,M,m,T,y.x+(b.x-y.x)*L,S+m/2,y.y+(b.y-y.y)*L,I)}}}function f(_,w,S,E,T=0){const m=_/2,M=w/2,A=[-m,0,M,m,0,M,m,S,0,-m,0,M,m,S,0,-m,S,0,m,0,-M,-m,0,-M,-m,S,0,m,0,-M,-m,S,0,m,S,0,-m,0,-M,-m,0,M,-m,S,0,m,0,M,m,0,-M,m,S,0],y=new At;y.setAttribute("position",new st(A,3)),y.computeVertexNormals();const b=new Je(y,E);return b.position.y=T,b.castShadow=!0,b.receiveShadow=!0,b}const h=e.find(_=>_.id==="la_farola");if(h){const[_,w]=Qt(h.lon,h.lat),S=dt(_,w),E=new Jt;E.position.set(_,S,w);const T=new Je(new ft(4.6,5.2,3,16),n);T.position.y=1.5,T.castShadow=!0,E.add(T);const m=new at({color:15262938,roughness:.6}),M=new Je(new ft(2.2,3.2,34,16),m);M.position.y=20,M.castShadow=!0,E.add(M);const A=new at({color:12597547,roughness:.6});for(let I=0;I<3;I++){const R=new Je(new ft(2.45-I*.15,2.65-I*.15,3.5,16),A);R.position.y=10+I*10,E.add(R)}const y=new Je(new _o(2.7,.12,6,24),s);y.rotation.x=Math.PI/2,y.position.y=37.2,E.add(y);const b=new at({color:2899536,emissive:16773800,emissiveIntensity:1.2}),D=new Je(new ft(2,2,4,12),b);D.position.y=39,E.add(D);const N=new Je(new or(2.2,12,8,0,Math.PI*2,0,Math.PI/2),s);N.position.y=41,E.add(N),t.add(E)}const p=e.find(_=>_.id==="alcazaba");if(p){const[_,w]=Qt(p.lon,p.lat),S=dt(_,w),E=new Jt;E.position.set(_,S,w);const T=new si,m=140,M=[];for(let Y=0;Y<=8;Y++){const de=Y/8*Math.PI*2,$=Math.cos(de)*(m*(.85+Math.sin(Y*2)*.15)),ie=Math.sin(de)*(m*(.85+Math.cos(Y*3)*.15));M.push({x:$,y:ie}),Y===0?T.moveTo($,ie):T.lineTo($,ie)}const A=new gi(T,{depth:12,bevelEnabled:!1});A.rotateX(-Math.PI/2);const y=new Je(A,n);y.castShadow=!0,y.receiveShadow=!0,E.add(y);const b=[];d(b,M,12,6,2,2.2,1.3);const D=l(b,s);D&&E.add(D);const N=[.5,2.1,3.6,5.2],I=[],R=[];for(const Y of N){const de=m*(.85+Math.sin(Y*2)*.15)*.92,$=Math.cos(Y)*de,ie=Math.sin(Y)*de;c(I,11,18,11,$,9,ie,Y),u(R,$,ie,11,11,18,3.6,1.6,1.8,1.1)}const L=l(I,n);L&&E.add(L);const P=l(R,s);P&&E.add(P);const F=new Je(new lt(36,9,14),r);F.position.set(-28,12+4.5,18),F.castShadow=!0,E.add(F);const z=f(36,14,4.5,o,21);z.position.x=-28,z.position.z=18,E.add(z);const H=new Je(new lt(24,8,12),r);H.position.set(26,16,-22),H.castShadow=!0,E.add(H);const q=f(24,12,4,o,20);q.position.x=26,q.position.z=-22,E.add(q);const X=new Je(new ft(18,18,1.2,24),new Ah({color:2852536,roughness:.1}));X.position.y=12.5,E.add(X);const ue=new at({color:3959610,roughness:.9}),Z=[];for(let Y=0;Y<8;Y++){const de=Y/8*Math.PI*2;c(Z,10,1.2,2,Math.cos(de)*26,12.6,Math.sin(de)*26,-de)}const ee=l(Z,ue);ee&&E.add(ee),t.add(E)}const v=e.find(_=>_.id==="gibralfaro");if(v){const[_,w]=Qt(v.lon,v.lat),S=dt(_,w),E=new Jt;E.position.set(_,S,w);const T=new Je(new lt(28,22,28),s);T.position.y=11,T.castShadow=!0,T.receiveShadow=!0,E.add(T);const m=[];u(m,0,0,28,28,22,4.2,1.9,2.2,1.3);const M=l(m,n);M&&E.add(M);const A=[[-14,-14],[14,-14],[-14,14],[14,14]],y=[],b=[];for(const[H,q]of A){const X=new ft(4.6,5,26,12);X.translate(H,13,q),y.push(X.toNonIndexed());const ue=new fr(5.4,5.5,12);ue.translate(H,26+2.75,q),b.push(ue.toNonIndexed())}const D=new Je(xn(y,!1),n);D.castShadow=!0,E.add(D);const N=new Je(xn(b,!1),o);N.castShadow=!0,E.add(N);const I=[];c(I,46,7,1.8,0,3.5,-23),c(I,46,7,1.8,0,3.5,23),c(I,1.8,7,46,-23,3.5,0),c(I,1.8,7,46,23,3.5,0);const R=l(I,s);R&&E.add(R);const L=[];u(L,0,0,46,46,7,5.5,1.8,2,1.2);const P=l(L,n);P&&E.add(P);const F=new Je(new ft(.12,.12,9,6),s);F.position.y=22+4.5,E.add(F);const z=new Je(new _i(3.2,2),new at({color:12597547,side:cn,roughness:.9}));z.position.set(1.7,22+7.5,0),E.add(z),t.add(E)}const g=e.find(_=>_.id==="cathedral");if(g){const[_,w]=Qt(g.lon,g.lat),S=dt(_,w),E=new Jt;E.position.set(_,S,w);const T=new Je(new lt(10,75,10),n);T.position.set(-14,37.5,0),T.castShadow=!0,E.add(T);for(const ie of[52,66,73]){const Ne=new Je(new lt(11.4,.9,11.4),s);Ne.position.set(-14,ie,0),E.add(Ne)}const m=[];for(const[ie,Ne,be,Fe]of[[0,5.05,3.4,.3],[0,-5.05,3.4,.3],[5.05,0,.3,3.4],[-5.05,0,.3,3.4]])c(m,be,6.5,Fe,-14+ie,59,Ne);const M=l(m,a,!1);M&&E.add(M);const A=new Je(new or(4.4,14,10,0,Math.PI*2,0,Math.PI/2),o);A.position.set(-14,75,0),A.castShadow=!0,E.add(A);const y=new Je(new ft(.9,1.1,3.2,8),n);y.position.set(-14,75+4.4+1.4,0),E.add(y);const b=new Je(new lt(10,40,10),n);b.position.set(14,20,0),b.castShadow=!0,E.add(b);for(const ie of[30,39]){const Ne=new Je(new lt(11.4,.9,11.4),s);Ne.position.set(14,ie,0),E.add(Ne)}const D=[];for(const[ie,Ne,be,Fe]of[[0,5.05,3.4,.3],[0,-5.05,3.4,.3],[5.05,0,.3,3.4],[-5.05,0,.3,3.4]])c(D,be,6,Fe,14+ie,35,Ne);const N=l(D,a,!1);N&&E.add(N);const I=[];for(const[ie,Ne]of[[-5,-5],[5,-5],[-5,5],[5,5]])c(I,1.3,3.6,1.3,14+ie,41.8,Ne);const R=l(I,s);R&&E.add(R);const L=new Je(new lt(36,32,22),n);L.position.set(0,16,0),L.castShadow=!0,L.receiveShadow=!0,E.add(L);const P=f(38,24,7.5,o,32);E.add(P);const F=[],z=[];for(let ie=-15;ie<=15;ie+=5)for(const Ne of[-1,1])c(F,1.6,26,2.4,ie,13,Ne*(11+1.2)),c(z,1.5,4.5,1.5,ie,26+2.25,Ne*(11+1.2));for(const ie of[-1,1])for(const Ne of[-1,1])c(F,2.4,28,2.4,ie*18,14,Ne*11);const H=l(F,s);H&&E.add(H);const q=l(z,n);q&&E.add(q);const X=new Je(new ft(3.4,3.4,.5,24),a);X.rotation.x=Math.PI/2,X.position.set(0,24,11.2),E.add(X);const ue=new Je(new _o(3.7,.45,8,28),s);ue.position.set(0,24,11.35),E.add(ue);const Z=[];for(let ie=0;ie<8;ie++){const Ne=ie/8*Math.PI*2;c(Z,.25,6.4,.2,0,0,0);const be=Z[Z.length-1];be.rotateZ(Ne),be.translate(0,24,11.45)}const ee=l(Z,n,!1);ee&&E.add(ee);const Y=new Je(new lt(5.2,9,.5),a);Y.position.set(0,4.5,11.2),E.add(Y);const de=new Je(new ft(2.6,2.6,.5,16,1,!1,0,Math.PI),a);de.rotation.x=Math.PI/2,de.rotation.z=Math.PI,de.position.set(0,9,11.2),E.add(de);const $=new Je(new lt(6.6,.8,.6),s);$.position.set(0,11.8,11.3),E.add($),t.add(E)}const x=e.find(_=>_.id==="roman_theatre");if(x){const[_,w]=Qt(x.lon,x.lat),S=dt(_,w),E=new Jt;E.position.set(_,S,w);for(let R=0;R<4;R++){const L=16+R*5,P=3*(R+1),F=new Je(new ft(L,L,P,24,1,!1,0,Math.PI),R%2===0?s:n);F.position.y=P/2,F.rotation.y=Math.PI,F.castShadow=!0,F.receiveShadow=!0,E.add(F)}const T=new Je(new ft(15,15,.5,24),n);T.position.y=.25,E.add(T);const m=new Je(new lt(34,15,2),n);m.position.set(0,7.5,-19),m.castShadow=!0,E.add(m);const M=[];for(let R=0;R<3;R++)c(M,4.5,8,.4,-10+R*10,6,-17.8);const A=l(M,a,!1);A&&E.add(A);const y=[],b=[];for(let R=0;R<6;R++){const L=-12.5+R*5,P=new ft(.95,1.1,13,10);P.translate(L,6.5,-15.5),y.push(P.toNonIndexed()),c(b,2.6,.9,2.6,L,13.5,-15.5)}const D=new Je(xn(y,!1),n);D.castShadow=!0,E.add(D);const N=l(b,s);N&&E.add(N);const I=new Je(new lt(31,1.6,3.2),s);I.position.set(0,14.8,-15.5),E.add(I),t.add(E)}return i.add(t),t}function aM(i,e,t,n){const s=e.roads||[],r=t.streetFurniture||[],o=Y=>Y==="motorway"||Y==="trunk"?7:Y==="primary"?5:Y==="secondary"?4:Y==="tertiary"||Y==="pedestrian"||Y==="living_street"?3.5:3,a=new Set(["residential","secondary","primary","tertiary","living_street","pedestrian"]),l=new Set(["residential","secondary","tertiary","primary","living_street"]),c=new Set(["primary","secondary","tertiary"]),u=[],d=[];let f=0;const h=[],p=[];function v(Y,de,$){const ie=Y.length;if(ie<2)return;const Ne=f;for(let be=0;be<ie;be++){const Fe=Y[be],Ze=Y[Math.max(0,be-1)],Q=Y[Math.min(ie-1,be+1)],ce=Q.x-Ze.x,pe=Q.z-Ze.z,Ae=Math.hypot(ce,pe)||1,ye=-pe/Ae,je=ce/Ae,Ie=Fe.y+.12;if(u.push(Fe.x+ye*de*$,Ie,Fe.z+je*de*$,Fe.x+ye*(de+2)*$,Ie,Fe.z+je*(de+2)*$),f+=2,be>0){const tt=Ne+(be-1)*2,he=tt+1,fe=Ne+be*2,B=fe+1;d.push(tt,fe,he,he,fe,B)}}}let g=424242;const x=()=>(g=g*1664525+1013904223>>>0,g/4294967296);for(const Y of s){const de=Y.highway;if(!Y.geometry||Y.geometry.length<2||!a.has(de)&&!c.has(de)&&!l.has(de))continue;const $=o(de),ie=Y.geometry.map(([Q,ce])=>{const[pe,Ae]=Qt(Q,ce);return new G(pe,dt(pe,Ae)+.15,Ae)});a.has(de)&&(v(ie,$,1),v(ie,$,-1));let Ne=0,be=8+x()*14,Fe=12+x()*30,Ze=1;for(let Q=1;Q<ie.length;Q++){const ce=ie[Q-1],pe=ie[Q],Ae=Math.hypot(pe.x-ce.x,pe.z-ce.z);if(Ae<.01)continue;const ye=(pe.x-ce.x)/Ae,je=(pe.z-ce.z)/Ae,Ie=-je,tt=ye;for(;Ne+Ae>=be;){if(l.has(de)&&x()<.55){const he=(be-Ne)/Ae,fe=x()<.5?1:-1,B=$-1.05;h.push({x:ce.x+(pe.x-ce.x)*he+Ie*B*fe,y:ce.y+(pe.y-ce.y)*he,z:ce.z+(pe.z-ce.z)*he+tt*B*fe,yaw:Math.atan2(-je,ye)+(fe<0?Math.PI:0)})}be+=12+x()*16}for(;Ne+Ae>=Fe;){if(c.has(de)){const he=(Fe-Ne)/Ae,fe=$+.6;p.push({x:ce.x+(pe.x-ce.x)*he+Ie*fe*Ze,y:ce.y+(pe.y-ce.y)*he,z:ce.z+(pe.z-ce.z)*he+tt*fe*Ze}),Ze=-Ze}Fe+=38+x()*22}Ne+=Ae}}for(const Y of r){if(Y.type!=="lamp"||!Y.coordinates)continue;const[de,$]=Y.coordinates,[ie,Ne]=Qt(de,$);p.push({x:ie,y:dt(ie,Ne)+.15,z:Ne})}const _=new At;_.setAttribute("position",new st(u,3)),_.setIndex(d),_.computeVertexNormals();const w=new at({color:12433321,roughness:.95,metalness:0,side:cn}),S=new Je(_,w);S.receiveShadow=!0,S.name="malaga_sidewalks",i.add(S);const E=[],T=new ft(.08,.11,6.4,5);T.translate(0,3.2,0),E.push(T);const m=new lt(1.5,.1,.1);m.translate(.65,6.35,0),E.push(m);const M=xn(E,!1),A=new at({color:4935509,roughness:.6,metalness:.5}),y=new lt(.55,.16,.26);y.translate(1.3,6.28,0);const b=new at({color:3815992,emissive:16767392,emissiveIntensity:0,roughness:.4});let D=null,N=null;if(p.length>0){D=new zt(M,A,p.length),N=new zt(y,b,p.length);const Y=new Tt;p.forEach((de,$)=>{Y.position.set(de.x,de.y,de.z),Y.rotation.y=x()*Math.PI*2,Y.scale.setScalar(1),Y.updateMatrix(),D.setMatrixAt($,Y.matrix),N.setMatrixAt($,Y.matrix)}),D.castShadow=!0,D.name="malaga_lamp_poles",N.name="malaga_lamp_heads",i.add(D),i.add(N)}const I=[];for(const Y of r){if(Y.type!=="tree"||!Y.coordinates)continue;const[de,$]=Y.coordinates,[ie,Ne]=Qt(de,$);I.push({x:ie,z:Ne,y:dt(ie,Ne)})}let R=null,L=null,P=null,F=null;if(I.length>0){const Y=new at({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:.5});n&&(Y.onBeforeCompile=be=>{be.uniforms.uTime=n,be.vertexShader=be.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `)},Y.customProgramCacheKey=()=>"street-tree-wind");const de=new Map;for(const be of I){const Fe=hM(be.x,be.z,x);be.species=Fe,de.has(Fe)||de.set(Fe,[]),de.get(Fe).push(be)}R=new Jt,R.name="malaga_street_trees";const $=new Tt,ie=new xe,Ne=[];for(const[be,Fe]of de){const Ze=$l(be);if(!Ze)continue;const Q=new zt(Ze,Y,Fe.length);Fe.forEach((ce,pe)=>{$.position.set(ce.x,ce.y,ce.z),$.rotation.y=x()*Math.PI*2;const Ae=.75+x()*.55;$.scale.set(Ae,Ae*(.9+x()*.25),Ae),$.updateMatrix(),Q.setMatrixAt(pe,$.matrix);const ye=.8+x()*.35;ie.setRGB(ye*(.9+x()*.2),ye,ye*(.85+x()*.2)),Q.setColorAt(pe,ie),Ne.push({x:ce.x,y:ce.y+.3,z:ce.z,sx:3.6*Ae,sz:3.6*Ae})}),Q.castShadow=!0,Q.name=`malaga_street_trees_${be}`,R.add(Q)}i.add(R),L=Eo(Ne,"malaga_tree_blobs"),L&&i.add(L);{const be=new _i(1,1);be.rotateX(-Math.PI/2);const Fe=new at({color:2892568,roughness:.95,metalness:0});F=new zt(be,Fe,I.length);const Ze=new Tt;I.forEach((Q,ce)=>{Ze.position.set(Q.x,Q.y+.285,Q.z),Ze.rotation.set(0,0,0);const pe=1.1+Math.abs(Math.sin(Q.x*12.9+Q.z*78.2))*.45;Ze.scale.set(pe,1,pe),Ze.updateMatrix(),F.setMatrixAt(ce,Ze.matrix)}),F.name="malaga_tree_pits",i.add(F)}P=nf(I,"malaga_street_tree_billboards"),P&&(P.visible=!1,i.add(P))}const z=2600;let H=null,q=null,X=null,ue=0;if(h.length>0){const Y=new at({roughness:.3,metalness:.55,envMapIntensity:1}),de=new at({vertexColors:!0,roughness:.2,metalness:.4,envMapIntensity:1}),$=Math.min(h.length,z),ie=h.length/$,Ne={car:[],van:[]};for(let Q=0;Q<$;Q++){const ce=h[Math.floor(Q*ie)];Ne[x()<.15?"van":"car"].push(ce)}const be=[[.95,.95,.95],[.85,.85,.86],[.55,.57,.6],[.25,.26,.28],[.12,.12,.13],[.6,.12,.12],[.13,.25,.5],[.75,.74,.7],[.2,.35,.25]],Fe=new xe,Ze=[];H=new Jt,H.name="malaga_parked_cars",q=new Jt,q.name="malaga_parked_car_details";for(const Q of Object.keys(Ne)){const ce=Ne[Q];if(!ce.length)continue;const pe=ef(Q),Ae=tf(Q),ye=new zt(pe,Y,ce.length),je=new zt(Ae,de,ce.length),Ie=new Tt,tt=yl[Q];ce.forEach((he,fe)=>{Ie.position.set(he.x,he.y,he.z),Ie.rotation.y=he.yaw,Ie.scale.setScalar(1),Ie.updateMatrix(),ye.setMatrixAt(fe,Ie.matrix),je.setMatrixAt(fe,Ie.matrix);const B=be[Math.floor(x()*be.length)];Fe.setRGB(B[0],B[1],B[2],ke),ye.setColorAt(fe,Fe),Ze.push({x:he.x,y:he.y+.02,z:he.z,yaw:he.yaw,sx:tt.len*1.28,sz:tt.width*1.45}),ue++}),ye.castShadow=!0,ye.receiveShadow=!0,ye.name=`malaga_parked_cars_${Q}`,je.name=`malaga_parked_car_details_${Q}`,H.add(ye),q.add(je)}i.add(H),i.add(q),X=Eo(Ze,"malaga_car_blobs"),X&&i.add(X)}let Z=null,ee=null;if(p.length>0){const Y=lM();ee=new Ii({map:Y,transparent:!0,opacity:0,blending:uo,depthWrite:!1,fog:!1});const de=new _i(12,12);de.rotateX(-Math.PI/2),Z=new zt(de,ee,p.length);const $=new Tt;p.forEach((ie,Ne)=>{$.position.set(ie.x,ie.y+.24,ie.z),$.rotation.set(0,0,0),$.scale.setScalar(1),$.updateMatrix(),Z.setMatrixAt(Ne,$.matrix)}),Z.name="malaga_lamp_pools",Z.renderOrder=1,i.add(Z)}return console.log(`Street life: ${d.length/3} sidewalk tris, ${p.length} lamps, ${I.length} OSM trees, ${ue} cars.`),{sidewalksMesh:S,lampPoles:D,lampHeads:N,lampHeadMat:b,lampPools:Z,lampPoolMat:ee,streetTrees:R,treeBlobs:L,treeBillboards:P,treePits:F,cars:H,carDetails:q,carBlobs:X}}function lM(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255, 224, 168, 1)"),t.addColorStop(.3,"rgba(255, 205, 135, 0.55)"),t.addColorStop(.65,"rgba(255, 190, 115, 0.18)"),t.addColorStop(1,"rgba(255, 185, 110, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Zn(i);return n.colorSpace=ke,n}function cM(i,e){const t=e.roads||[],n=new Set(["primary","secondary","tertiary","residential"]),s={primary:8,secondary:7,tertiary:6,residential:5},r={primary:11,secondary:9.5,tertiary:8,residential:6.5},o=[];let a=0;for(const P of t){if(!n.has(P.highway)||!P.geometry||P.geometry.length<2)continue;const F=P.geometry.map(([X,ue])=>{const[Z,ee]=Qt(X,ue);return new G(Z,dt(Z,ee)+.2,ee)}),z=[0];for(let X=1;X<F.length;X++)z.push(z[X-1]+F[X].distanceTo(F[X-1]));const H=z[z.length-1];if(H<30)continue;const q=s[P.highway]||5.5;o.push({pts:F,cum:z,len:H,highway:P.highway,off:q*.22,baseSpeed:r[P.highway]||7}),a+=H}const l=420;let c=987654321;const u=()=>(c=c*1664525+1013904223>>>0,c/4294967296),d=[];for(let P=0;P<l&&o.length>0;P++){let F=u()*a,z=o[0];for(const ue of o)if(F-=ue.len,F<=0){z=ue;break}const H=u();let q="car";H<.1&&(z.highway==="primary"||z.highway==="secondary")?q="bus":H<.28&&(q="van");const X=yl[q];d.push({lane:z,s:u()*z.len,speed:z.baseSpeed*(.85+u()*.3)*(q==="bus"?.82:q==="van"?.95:1),dir:u()<.5?1:-1,seg:0,type:q,len:X.len,nextS:0})}const f=new at({roughness:.3,metalness:.55,envMapIntensity:1}),h=new at({vertexColors:!0,roughness:.2,metalness:.4,envMapIntensity:1}),p=[[.95,.95,.95],[.85,.85,.86],[.55,.57,.6],[.25,.26,.28],[.12,.12,.13],[.6,.12,.12],[.13,.25,.5],[.75,.74,.7],[.2,.35,.25]],v=[[.16,.38,.68],[.86,.88,.9],[.75,.2,.16]],g=new xe,x=new Jt;x.name="malaga_traffic";const _=new Jt;_.name="malaga_traffic_details";const w={car:[],van:[],bus:[]};for(const P of d)w[P.type].push(P);for(const P of Object.keys(w)){const F=w[P];if(!F.length)continue;const z=new zt(ef(P),f,F.length),H=new zt(tf(P),h,F.length);z.name=`malaga_traffic_${P}`,H.name=`malaga_traffic_details_${P}`,F.forEach((q,X)=>{q.mesh=z,q.detail=H,q.gi=X;const ue=P==="bus"?v[Math.floor(u()*v.length)]:p[Math.floor(u()*p.length)];g.setRGB(ue[0],ue[1],ue[2],ke),z.setColorAt(X,g)}),x.add(z),_.add(H)}const S=Eo(d.map(()=>({x:0,y:-999,z:0,sx:5.4,sz:2.5})),"malaga_traffic_blobs"),E=new lt(.12,.16,1.4);E.translate(2.06,.72,0);const T=new lt(.1,.14,1.4);T.translate(-2.06,.74,0);const m=new at({color:2763304,emissive:16773320,emissiveIntensity:0}),M=new at({color:2228224,emissive:16722458,emissiveIntensity:0}),A=new zt(E,m,d.length),y=new zt(T,M,d.length);A.name="malaga_traffic_heads",y.name="malaga_traffic_tails";const b=new Tt,D=new G,N=new G;function I(P,F,z){const{lane:H}=P;let q=P.seg;const X=H.cum;for(;q<X.length-2&&X[q+1]<P.s;)q++;for(;q>0&&X[q]>P.s;)q--;P.seg=q;const ue=H.pts[q],Z=H.pts[q+1],ee=X[q+1]-X[q]||1,Y=(P.s-X[q])/ee;F.lerpVectors(ue,Z,Y),z.subVectors(Z,ue).normalize()}function R(P){for(let F=0;F<d.length;F++){const z=d[F];let H=z.s+z.speed*P*z.dir;H>z.lane.len&&(H-=z.lane.len),H<0&&(H+=z.lane.len),z.nextS=H}for(let F=0;F<d.length;F++){const z=d[F];let H=!1;for(let q=0;q<d.length;q++){if(F===q)continue;const X=d[q];if(X.lane!==z.lane||X.dir!==z.dir)continue;const ue=(X.nextS-z.s)*z.dir;if(ue>0&&ue<4.5+z.len*.5){H=!0;break}}H||(z.s=z.nextS)}for(let F=0;F<d.length;F++){const z=d[F];I(z,D,N),z.dir<0&&N.negate();const H=-N.z,q=N.x,X=z.lane.off;b.position.set(D.x+H*X,D.y,D.z+q*X);const ue=Math.atan2(-N.z,N.x);b.rotation.set(0,ue,0),b.scale.setScalar(1),b.updateMatrix(),z.mesh.setMatrixAt(z.gi,b.matrix),z.detail.setMatrixAt(z.gi,b.matrix);const Z=yl[z.type],ee=Z.len/4.24,Y=Z.width/1.74;b.scale.set(ee,1,Y),b.updateMatrix(),A.setMatrixAt(F,b.matrix),y.setMatrixAt(F,b.matrix),S&&(b.position.y=D.y-.02,b.scale.set(5.4*ee,1,2.5*Y),b.updateMatrix(),S.setMatrixAt(F,b.matrix))}x.children.forEach(F=>{F.instanceMatrix.needsUpdate=!0}),_.children.forEach(F=>{F.instanceMatrix.needsUpdate=!0}),A.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,S&&(S.instanceMatrix.needsUpdate=!0)}R(0),i.add(x),i.add(_),i.add(A),i.add(y),S&&i.add(S);const L=Object.fromEntries(Object.entries(w).map(([P,F])=>[P,F.length]));return console.log(`Traffic: ${d.length} moving vehicles (${JSON.stringify(L)}) on ${o.length} road lanes.`),{mesh:x,details:_,heads:A,tails:y,blobs:S,headMat:m,tailMat:M,update:R}}const yl={car:{len:4.24,width:1.74},van:{len:4.64,width:1.92},bus:{len:10.1,width:2.5}};function ef(i="car"){const e=new si;let t;i==="van"?(t=1.92,e.moveTo(2.25,.34),e.lineTo(2.34,.6),e.lineTo(2.28,1.1),e.lineTo(1.9,1.2),e.lineTo(1.35,2.12),e.lineTo(-2.12,2.18),e.lineTo(-2.24,2.05),e.lineTo(-2.3,.6),e.lineTo(-2.2,.34)):i==="bus"?(t=2.5,e.moveTo(4.95,.42),e.lineTo(5.05,.72),e.lineTo(5.02,2.78),e.lineTo(4.88,3.02),e.lineTo(-4.88,3.02),e.lineTo(-5.02,2.78),e.lineTo(-5.05,.72),e.lineTo(-4.95,.42)):(t=1.74,e.moveTo(2.05,.3),e.lineTo(2.12,.52),e.lineTo(2.06,.86),e.lineTo(.92,1),e.lineTo(-1.5,1.02),e.lineTo(-2.05,.96),e.lineTo(-2.12,.55),e.lineTo(-2.05,.3)),e.closePath();const n=new gi(e,{depth:t,bevelEnabled:!1,curveSegments:1});return n.translate(0,0,-t/2),n.deleteAttribute("uv"),n.computeVertexNormals(),n}function tf(i="car"){const e=[],t=new xe().setRGB(.09,.12,.16,ke),n=new xe().setRGB(.05,.05,.06,ke),s=(o,a)=>{o.deleteAttribute("uv"),xi(o,a),e.push(ni(o))},r=(o,a,l,c,u)=>{const d=new ft(o,o,a,8,1,!0);d.rotateX(Math.PI/2),d.translate(l,c,u),s(d,n)};if(i==="bus"){const o=new lt(8.8,.95,2.54);o.translate(.15,2.05,0),s(o,t);const a=new lt(.08,1.5,2.2);a.translate(5,1.85,0),s(a,t);for(const l of[3.2,-3.2])for(const c of[1.12,-1.12])r(.46,.28,l,.46,c)}else if(i==="van"){const o=new si;o.moveTo(1.9,1.22),o.lineTo(1.36,2.1),o.lineTo(.72,2.1),o.lineTo(1.18,1.22),o.closePath();const a=new gi(o,{depth:1.66,bevelEnabled:!1,curveSegments:1});a.translate(0,0,-.83),s(a,t);for(const l of[1.5,-1.5])for(const c of[.92,-.92])r(.34,.24,l,.34,c)}else{const o=new si;o.moveTo(-1.58,1),o.lineTo(.86,.99),o.lineTo(.36,1.6),o.lineTo(-1.06,1.62),o.closePath();const a=new gi(o,{depth:1.5,bevelEnabled:!1,curveSegments:1});a.translate(0,0,-.75),s(a,t);for(const l of[1.32,-1.32])for(const c of[.82,-.82])r(.31,.22,l,.31,c)}return xn(e,!1)}function uM(i,e,t,n,s,r=1,o=1,a=1){return(r!==1||o!==1||a!==1)&&i.scale(r,o,a),i.translate(t,n,s),i.deleteAttribute("uv"),xi(i,e),ni(i)}function $l(i){const e=[],t=new xe().setRGB(.36,.28,.19,ke),n=new xe().setRGB(.24,.43,.19,ke),s=new xe().setRGB(.17,.33,.15,ke),r=(o,a,l,c,u,d,f,h)=>e.push(uM(o,a,l,c,u,d,f,h));if(i==="orange"){r(new ft(.12,.19,2.3,5,1,!0),t,0,1.15,0),r(new mn(1.55,0),n,0,3.5,0),r(new mn(1,0),n,.75,3.1,.35);const o=new xe().setRGB(.96,.55,.1,ke),a=[[.8,4.3,.6],[-.9,3.9,.4],[.2,3.2,1.3],[-.5,4.4,-.7],[1.1,3.4,-.5],[-1.2,3.4,-.3]];for(const[l,c,u]of a)r(new Wl(.2),o,l,c,u)}else if(i==="jacaranda"){const o=new xe().setRGB(.56,.42,.78,ke),a=new xe().setRGB(.48,.35,.68,ke);r(new ft(.13,.2,2.9,5,1,!0),t,0,1.45,0),r(new mn(1.85,0),o,0,4.3,0),r(new mn(1.3,0),a,.85,3.7,.4),r(new mn(1.15,0),o,-.8,3.8,-.5)}else if(i==="ficus")r(new ft(.22,.32,2.9,5,1,!0),t,0,1.45,0),r(new mn(2.05,0),s,0,4.4,0,1,.85,1),r(new mn(1.5,0),n,1.25,3.8,.6),r(new mn(1.4,0),s,-1.1,3.9,-.6);else if(i==="cypress"){const o=new xe().setRGB(.15,.29,.15,ke);r(new ft(.1,.16,1.1,5,1,!0),t,0,.55,0),r(new fr(.85,5.8,7),o,0,3.9,0)}else if(i==="pine"){const o=new xe().setRGB(.19,.35,.19,ke);r(new ft(.18,.28,4.6,5,1,!0),t,0,2.3,0),r(new mn(2.3,0),o,0,5.4,0,1,.45,1),r(new mn(1.5,0),o,1.3,5,-.5,1,.5,1),r(new mn(1.3,0),o,-1.1,5.1,.6,1,.5,1)}else r(new ft(.13,.2,2.6,5,1,!0),t,0,1.3,0),r(new mn(1.75,0),n,0,3.9,0),r(new mn(1.15,0),s,.8,3.4,.45);return xn(e,!1)}function hM(i,e,t){const n=Math.hypot(i+50,e+80)<520&&e>-520&&e<360,s=e<-650&&i>650,r=t();return n?r<.55?"orange":r<.78?"jacaranda":r<.9?"green":"ficus":s?r<.28?"cypress":r<.55?"jacaranda":"green":r<.42?"green":r<.62?"jacaranda":r<.8?"orange":r<.92?"ficus":"cypress"}function fM(i){const e=i();return e<.3?"pine":e<.5?"ficus":e<.68?"jacaranda":e<.82?"orange":e<.92?"cypress":"green"}let $r=null;function dM(){if($r)return $r;const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.30)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),$r=new Zn(i),$r}let zs=null;function pM(){if(zs)return zs;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#6a533a",e.beginPath(),e.moveTo(58,126),e.lineTo(60,78),e.lineTo(68,78),e.lineTo(70,126),e.closePath(),e.fill();const t=[[64,52,30,235],[40,58,22,205],[88,58,22,210],[50,38,22,250],[78,38,22,245],[64,30,22,255],[36,74,16,190],[92,74,16,195],[64,74,24,205]];for(const[n,s,r,o]of t)e.fillStyle=`rgb(${o},${o},${o})`,e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.fill();return zs=new Zn(i),zs.colorSpace=ke,zs}const Wu={green:{color:[.3,.5,.24],w:5.8,h:7.2},orange:{color:[.28,.47,.22],w:5.4,h:6.8},jacaranda:{color:[.6,.46,.84],w:6,h:7.4},ficus:{color:[.24,.42,.2],w:6.8,h:7.6},cypress:{color:[.18,.34,.18],w:2.4,h:7.6},pine:{color:[.23,.4,.24],w:6.6,h:8.4}};function nf(i,e){if(!i||i.length===0)return null;const t=new At,n=[-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,0,-.5,0,1,.5,0,1,-.5],s=[0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1];t.setAttribute("position",new st(n,3)),t.setAttribute("uv",new st(s,2)),t.computeVertexNormals();const r=new at({map:pM(),alphaTest:.45,side:cn,roughness:.95,metalness:0,envMapIntensity:.5}),o=new zt(t,r,i.length),a=new Tt,l=new xe,c=u=>{const d=Math.sin(u*127.1+311.7)*43758.5453;return d-Math.floor(d)};return i.forEach((u,d)=>{const f=Wu[u.species]||Wu.green,h=u.y!==void 0?u.y:dt(u.x,u.z),p=.8+c(u.x*12.9898+u.z*78.233)*.5;a.position.set(u.x,h,u.z),a.rotation.set(0,c(u.x*3.7+u.z*9.1)*Math.PI*2,0),a.scale.set(f.w*p,f.h*p,f.w*p),a.updateMatrix(),o.setMatrixAt(d,a.matrix),l.setRGB(f.color[0],f.color[1],f.color[2],ke),o.setColorAt(d,l)}),o.name=e,o.frustumCulled=!1,o}function Eo(i,e="malaga_contact_blobs"){if(!i||i.length===0)return null;const t=new Ii({map:dM(),transparent:!0,depthWrite:!1,color:0,fog:!1}),n=new _i(1,1);n.rotateX(-Math.PI/2);const s=new zt(n,t,i.length),r=new Tt;return i.forEach((o,a)=>{r.position.set(o.x,o.y,o.z),r.rotation.set(0,o.yaw||0,0),r.scale.set(o.sx??3.2,1,o.sz??o.sx??3.2),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.renderOrder=1,s.name=e,s}function mM(i,e){const t=new Jt;t.name="malaga_harbor_life";let n=24680;const s=()=>(n=n*1664525+1013904223>>>0,n/4294967296),r=(L,P)=>dt(L,P)<.12,o=new xe().setRGB(.95,.95,.93,ke),a=new xe().setRGB(.12,.2,.36,ke),l=new xe().setRGB(.5,.52,.55,ke),c=new xe().setRGB(.12,.13,.15,ke),u=new xe().setRGB(.78,.26,.12,ke),d=new xe().setRGB(.85,.68,.15,ke);function f(L,P){return L.deleteAttribute("uv"),xi(L,P),ni(L)}function h(L,P,F,z,H,q,X){const ue=new lt(L,P,F);return ue.translate(z,H,q),f(ue,X)}const p=new at({vertexColors:!0,roughness:.55,metalness:.15,side:cn});function v(){const L=[];L.push(h(6.6,.85,2.1,0,.42,0,o)),L.push(h(6.72,.18,2.14,0,.68,0,a)),L.push(h(2.4,.45,1.5,-.8,1.05,0,o));const P=new ft(.05,.07,7.5,5);P.translate(.3,4.4,0),L.push(f(P,l));const F=new At;return F.setAttribute("position",new st([.45,1.5,0,.45,8,0,3,1.75,0],3)),F.computeVertexNormals(),L.push(f(F,o)),xn(L,!1)}function g(){const L=[];L.push(h(11,1.3,3.2,0,.6,0,o)),L.push(h(11.1,.22,3.24,0,.95,0,a)),L.push(h(5.2,1.1,2.5,-.6,1.8,0,o)),L.push(h(5.3,.35,2.56,-.6,2,0,c)),L.push(h(2.6,.7,1.8,-.3,2.7,0,o));const P=new ft(.05,.06,2.6,5);return P.translate(1.2,3.4,0),L.push(f(P,l)),xn(L,!1)}function x(){const L=[];L.push(h(120,11,20,0,5.5,0,o)),L.push(h(120.4,2.2,20.4,0,8.6,0,a)),L.push(h(96,4.2,16.5,-4,13.1,0,o)),L.push(h(96.4,1.1,16.9,-4,13.7,0,c)),L.push(h(72,3.6,13.5,-8,16.8,0,o)),L.push(h(44,3,10.5,-12,19.8,0,o));for(const P of[-34,-16]){const F=new ft(2,2.4,5.5,10);F.translate(P,23.5,0),L.push(f(F,a)),L.push(h(3.2,.9,3.2,P,26.5,0,u))}return xn(L,!1)}function _(){const L=[];for(const P of[-4,4])for(const F of[-3,3])L.push(h(1.6,24,1.6,P,12,F,u));return L.push(h(11,1.8,9,0,24.5,0,u)),L.push(h(36,1.5,1.5,10,27,0,d)),L.push(h(6,2.4,4,-5,27.6,0,u)),L.push(h(2.6,2.6,2.6,2,26.6,0,o)),xn(L,!1)}const w=[];function S(L,P,F,z,H,q=22){let X=0,ue=0;for(;X<L&&ue<L*40;){ue++;const Z=P+s()*(F-P),ee=z+s()*(H-z);r(Z,ee)&&(w.some(Y=>Math.hypot(Y.x-Z,Y.z-ee)<q)||(w.push({x:Z,z:ee}),X++))}return X}const E=v(),T=S(14,900,1500,-1750,-850)+S(6,150,560,-1250,-760);if(T>0){const L=new zt(E,p,T),P=new Tt;for(let F=0;F<T;F++){const z=w[F];P.position.set(z.x,.26,z.z),P.rotation.set(0,s()*Math.PI*2,0);const H=.85+s()*.4;P.scale.set(H,H,H),P.updateMatrix(),L.setMatrixAt(F,P.matrix)}L.castShadow=!0,L.name="malaga_sailboats",t.add(L)}const m=g(),M=S(8,650,1200,-1250,-700)+S(4,100,500,-1050,-700);if(M>0){const L=new zt(m,p,M),P=new Tt;for(let F=0;F<M;F++){const z=w[F];P.position.set(z.x,.28,z.z),P.rotation.set(0,s()*Math.PI*2,0);const H=.85+s()*.35;P.scale.set(H,H,H),P.updateMatrix(),L.setMatrixAt(F,P.matrix)}L.castShadow=!0,L.name="malaga_yachts",t.add(L)}let A=null;for(let L=0;L<300&&!A;L++){const P=1150+s()*550,F=-1500+s()*420;r(P,F)&&r(P+70,F)&&r(P-70,F)&&r(P,F+15)&&r(P,F-15)&&(A={x:P,z:F})}if(A){const L=new Je(x(),p);L.position.set(A.x,.3,A.z),L.rotation.y=-.5+s()*.3,L.castShadow=!0,L.name="malaga_cruise_ship",t.add(L)}const y=e.find(L=>L.id==="muelle_uno");if(y){const[L,P]=Qt(y.lon,y.lat),F=[];for(let ee=L-540;ee<=L-140;ee+=25)for(let Y=P-520;Y<=P-40;Y+=25){const de=dt(ee,Y);de>=.8&&de<=7&&F.push({x:ee,z:Y,e:de})}const z=_(),H=[];for(const ee of F){if(H.length>=3)break;H.every(Y=>Math.hypot(Y.x-ee.x,Y.z-ee.z)>75)&&H.push(ee)}for(const ee of H){const Y=new Je(z,p);Y.position.set(ee.x,ee.e,ee.z),Y.rotation.y=s()*.5-.25,Y.castShadow=!0,Y.name="malaga_crane",t.add(Y)}const q=gM(),X=new at({vertexColors:!0,roughness:.7,metalness:.2}),ue=[],Z=F.slice().sort(()=>s()-.5);for(const ee of Z){if(ue.length>=36)break;ue.some(Y=>Math.hypot(Y.x-ee.x,Y.z-ee.z)<9)||ue.push({x:ee.x+(s()-.5)*6,z:ee.z+(s()-.5)*6,e:ee.e})}if(ue.length>0){const ee=new zt(q,X,ue.length),Y=new Tt,de=[[.65,.18,.12],[.12,.28,.5],[.15,.45,.3],[.75,.45,.12],[.85,.85,.82],[.5,.2,.35]],$=new xe;ue.forEach((ie,Ne)=>{Y.position.set(ie.x,ie.e+1.35,ie.z),Y.rotation.set(0,s()*Math.PI,0),Y.scale.setScalar(1),Y.updateMatrix(),ee.setMatrixAt(Ne,Y.matrix);const be=de[Math.floor(s()*de.length)];$.setRGB(be[0],be[1],be[2],ke),ee.setColorAt(Ne,$)}),ee.castShadow=!0,ee.receiveShadow=!0,ee.name="malaga_containers",t.add(ee)}}const b=xM(),D=new at({vertexColors:!0,roughness:.85,side:cn}),N=[];{const X=Math.floor(30)+1,ue=Math.floor(980/25)+1,Z=new Float32Array(X*ue);for(let $=0;$<ue;$++)for(let ie=0;ie<X;ie++)Z[$*X+ie]=dt(700+ie*25,-1400+$*25);const ee=($,ie,Ne,be,Fe,Ze)=>{const Q=(.26-Ne)/(Ze-Ne);return[$+(be-$)*Q,ie+(Fe-ie)*Q]},Y=[];for(let $=0;$<ue-1;$++)for(let ie=0;ie<X-1;ie++){const Ne=700+ie*25,be=-1400+$*25,Fe=Ne+25,Ze=be+25,Q=Z[$*X+ie],ce=Z[$*X+ie+1],pe=Z[($+1)*X+ie],Ae=Z[($+1)*X+ie+1],ye=[];Q<.26!=ce<.26&&ye.push(ee(Ne,be,Q,Fe,be,ce)),pe<.26!=Ae<.26&&ye.push(ee(Ne,Ze,pe,Fe,Ze,Ae)),Q<.26!=pe<.26&&ye.push(ee(Ne,be,Q,Ne,Ze,pe)),ce<.26!=Ae<.26&&ye.push(ee(Fe,be,ce,Fe,Ze,Ae));for(const je of ye)Y.push(je)}const de=Y.filter(([$,ie])=>$>780&&$<1420&&ie>-1320&&ie<-470);for(const[$,ie]of de){const Ne=dt($+25,ie)-dt($-25,ie),be=dt($,ie+25)-dt($,ie-25),Fe=Math.hypot(Ne,be)||1,Ze=Ne/Fe,Q=be/Fe;for(const ce of[14,24,34]){const pe=$+Ze*ce+(s()-.5)*6,Ae=ie+Q*ce+(s()-.5)*6,ye=dt(pe,Ae);ye<.15||ye>4.5||r(pe,Ae)||N.some(je=>Math.hypot(je.x-pe,je.z-Ae)<7)||N.push({x:pe,z:Ae,e:ye})}if(N.length>=130)break}}if(N.length>0){const L=new zt(b,D,N.length),P=new Tt,F=[[.85,.85,.85],[.15,.35,.62],[.85,.45,.15],[.15,.55,.5],[.8,.25,.22],[.95,.85,.4]],z=new xe;N.forEach((H,q)=>{P.position.set(H.x,H.e,H.z),P.rotation.set(0,s()*Math.PI*2,0);const X=.9+s()*.2;P.scale.set(X,X,X),P.updateMatrix(),L.setMatrixAt(q,P.matrix);const ue=F[Math.floor(s()*F.length)];z.setRGB(ue[0],ue[1],ue[2],ke),L.setColorAt(q,z)}),L.castShadow=!0,L.name="malaga_parasols",t.add(L)}let I=null;const R=vM();return R&&(I=R.material,t.add(R)),i.add(t),console.log(`Harbor life: ${T} sailboats, ${M} yachts, ship=${!!A}, parasols=${N.length}, foam=${!!R}`),{group:t,foamMat:I}}function gM(){const i=new lt(6.1,2.6,2.45),e=new xe(1,1,1);return xi(i,e),i.deleteAttribute("uv"),i}function xM(){const i=[],e=new xe().setRGB(.75,.74,.72,ke),t=new xe(1,1,1),n=new xe().setRGB(.9,.88,.82,ke),s=(c,u)=>{c.deleteAttribute("uv"),xi(c,u),i.push(ni(c))},r=new ft(.045,.05,2.3,5);r.translate(0,1.15,0),s(r,e);const o=new fr(1.35,.55,10,1,!0);o.translate(0,2.45,0),s(o,t);const a=new lt(1.75,.22,.62);a.translate(.85,.2,.85),s(a,n);const l=new lt(1.75,.22,.62);return l.translate(-.85,.2,-.85),s(l,n),xn(i,!1)}function vM(){const o=Math.floor(200)+1,a=Math.floor(2500/25)+1,l=new Float32Array(o*a);for(let E=0;E<a;E++)for(let T=0;T<o;T++)l[E*o+T]=dt(-2500+T*25,-2500+E*25);const c=[],u=[],d=[];let f=0;const h=(E,T,m,M,A,y)=>{const b=(.26-m)/(y-m);return[E+(M-E)*b,T+(A-T)*b]};function p(E,T){const m=T[0]-E[0],M=T[1]-E[1],A=Math.hypot(m,M)||1,y=-M/A,b=m/A,D=3.2,N=.24;c.push(E[0]+y*D,N,E[1]+b*D,E[0]-y*D,N,E[1]-b*D,T[0]+y*D,N,T[1]+b*D,T[0]-y*D,N,T[1]-b*D),u.push(0,0,0,1,1,0,1,1),d.push(f,f+1,f+2,f+1,f+3,f+2),f+=4}for(let E=0;E<a-1;E++)for(let T=0;T<o-1;T++){const m=-2500+T*25,M=-2500+E*25,A=m+25,y=M+25,b=l[E*o+T],D=l[E*o+T+1],N=l[(E+1)*o+T],I=l[(E+1)*o+T+1],R=[];b<.26!=D<.26&&R.push(h(m,M,b,A,M,D)),N<.26!=I<.26&&R.push(h(m,y,N,A,y,I)),b<.26!=N<.26&&R.push(h(m,M,b,m,y,N)),D<.26!=I<.26&&R.push(h(A,M,D,A,y,I)),R.length>=2&&p(R[0],R[1]),R.length===4&&p(R[2],R[3])}if(f===0)return null;const v=new At;v.setAttribute("position",new st(c,3)),v.setAttribute("uv",new st(u,2)),v.setIndex(d);const g=document.createElement("canvas");g.width=64,g.height=64;const x=g.getContext("2d");x.clearRect(0,0,64,64);for(let E=0;E<64;E++){const T=Math.sin(E*.35)*8+Math.sin(E*.9)*4,m=Math.max(0,Math.sin((E+T)/64*Math.PI));x.fillStyle=`rgba(255,255,255,${(m*.75).toFixed(3)})`,x.fillRect(0,E,64,1)}const _=new Zn(g);_.wrapS=vn,_.wrapT=Tn;const w=new Ii({map:_,transparent:!0,opacity:.55,depthWrite:!1,fog:!0}),S=new Je(v,w);return S.name="malaga_shoreline_foam",S.renderOrder=1,S}function _M(i){const t=new At;t.setAttribute("position",new st([0,0,.38,-1.15,.12,-.16,0,0,-.12,0,0,.38,0,0,-.12,1.15,.12,-.16],3)),t.computeVertexNormals();const n=new Ii({color:2500139,side:cn}),s=new zt(t,n,42);s.name="malaga_birds",s.frustumCulled=!1;let r=13579;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296),a=[{cx:862,cy:175,cz:182,rMin:60,rMax:190},{cx:520,cy:55,cz:-780,rMin:90,rMax:260},{cx:150,cy:70,cz:-200,rMin:70,rMax:180}],l=[];for(let d=0;d<42;d++){const f=a[d%a.length];l.push({cx:f.cx,cy:f.cy,cz:f.cz,r:f.rMin+o()*(f.rMax-f.rMin),w:(.18+o()*.22)*(o()<.5?1:-1),a:o()*Math.PI*2,bob:o()*6.28,scale:.8+o()*.6,flap:o()*6.28})}const c=new Tt;function u(d){for(let f=0;f<l.length;f++){const h=l[f],p=h.a+d*h.w,v=h.cx+Math.cos(p)*h.r,g=h.cz+Math.sin(p)*h.r,x=h.cy+Math.sin(d*.6+h.bob)*4,_=-Math.sin(p)*Math.sign(h.w),w=Math.cos(p)*Math.sign(h.w);c.position.set(v,x,g),c.rotation.set(0,Math.atan2(-w,_),0);const S=.55+.45*Math.abs(Math.sin(d*6.5+h.flap));c.scale.set(h.scale*S,h.scale,h.scale),c.updateMatrix(),s.setMatrixAt(f,c.matrix)}s.instanceMatrix.needsUpdate=!0}return u(0),i.add(s),{mesh:s,update:u}}function MM(){let e=12345;const t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d");s.fillStyle="#5c7a3f",s.fillRect(0,0,256,256);for(let u=0;u<46;u++){const d=t()*256,f=t()*256,h=18+t()*42,p=t(),v=p<.42?"60, 95, 45":p<.8?"120, 140, 70":"150, 135, 85",g=s.createRadialGradient(d,f,0,d,f,h);g.addColorStop(0,`rgba(${v}, ${.18+t()*.2})`),g.addColorStop(1,`rgba(${v}, 0)`),s.fillStyle=g,s.fillRect(d-h,f-h,h*2,h*2)}for(let u=0;u<14;u++){const d=t()*256,f=t()*256,h=8+t()*18,p=s.createRadialGradient(d,f,0,d,f,h);p.addColorStop(0,"rgba(105, 85, 60, 0.42)"),p.addColorStop(1,"rgba(105, 85, 60, 0)"),s.fillStyle=p,s.fillRect(d-h,f-h,h*2,h*2)}for(let u=0;u<2600;u++){const d=t()*256,f=t()*256,h=1.5+t()*4,p=1.5+t()*4,v=100+Math.floor(t()*60),g=70+Math.floor(t()*40);s.fillStyle=`rgba(${g}, ${v}, ${50+Math.floor(t()*30)}, ${.22+t()*.3})`,s.fillRect(d,f,h,p)}const r=["#e8e2c8","#f0d05a","#d8c0e0","#f2f0e8"];for(let u=0;u<160;u++)s.fillStyle=r[Math.floor(t()*r.length)],s.globalAlpha=.4+t()*.4,s.fillRect(t()*256,t()*256,1+t()*1.6,1+t()*1.6);s.globalAlpha=1;const o=document.createElement("canvas");o.width=o.height=256;const a=o.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,256,256);for(let u=0;u<40;u++){const d=t()*256,f=t()*256,h=14+t()*30,p=a.createRadialGradient(d,f,0,d,f,h),v=t()<.5?150:105;p.addColorStop(0,`rgba(${v},${v},${v},0.5)`),p.addColorStop(1,`rgba(${v},${v},${v},0)`),a.fillStyle=p,a.fillRect(d-h,f-h,h*2,h*2)}for(let u=0;u<3200;u++){const d=85+Math.floor(t()*86);a.fillStyle=`rgb(${d},${d},${d})`,a.fillRect(t()*256,t()*256,.8+t()*1.6,.8+t()*1.6)}const l=new Zn(n);l.colorSpace=ke,l.wrapS=l.wrapT=vn,l.repeat.set(.085,.085);const c=$h(o,2.8);return c.wrapS=c.wrapT=vn,c.repeat.set(.085,.085),{map:l,normalMap:c}}function SM(i,e,t,n){const s=e.parks||[],r=[],o=[],a=[];let l=0,c=555777;const u=()=>(c=c*1664525+1013904223>>>0,c/4294967296),d=(m,M,A)=>{let y=!1;for(let b=0,D=A.length-1;b<A.length;D=b++){const N=A[b].x,I=A[b].y,R=A[D].x,L=A[D].y;I>M!=L>M&&m<(R-N)*(M-I)/(L-I)+N&&(y=!y)}return y};for(const m of s){const M=m.geometry;if(!M||M.length<4)continue;const A=Fo(M),y=jl(A);if(y<80||y>3e5)continue;{let P=1/0,F=-1/0,z=1/0,H=-1/0,q=0,X=0;for(const ue of A)ue.x<P&&(P=ue.x),ue.x>F&&(F=ue.x),ue.y<z&&(z=ue.y),ue.y>H&&(H=ue.y),q+=ue.x,X+=ue.y;a.push({pts:A,minX:P,maxX:F,minZ:z,maxZ:H,area:y,cx:q/A.length,cz:X/A.length,leisure:m.leisure||"park"})}const b=new si;b.moveTo(A[0].x,-A[0].y);for(let P=1;P<A.length-1;P++)b.lineTo(A[P].x,-A[P].y);b.closePath();let D;try{D=new Lo(b)}catch{continue}if(!D.attributes.position||D.attributes.position.count<3)continue;D.rotateX(-Math.PI/2);const N=D.attributes.position;for(let P=0;P<N.count;P++){const F=N.getX(P),z=N.getZ(P);N.setY(P,dt(F,z)+.14)}const I=new xe().setRGB(.82+u()*.2,.9+u()*.15,.8+u()*.15),R=new Float32Array(N.count*3);for(let P=0;P<N.count;P++){const F=N.getX(P),z=N.getZ(P),H=.9+.1*Math.sin(F*.09+z*.05)*Math.cos(z*.11-F*.04)+.05*Math.sin(F*.31)*Math.sin(z*.27);R[P*3]=I.r*H,R[P*3+1]=I.g*H,R[P*3+2]=I.b*H}D.setAttribute("color",new Vt(R,3)),r.push(ni(D)),l++;const L=Math.min(22,Math.floor(y/140));if(L>0&&o.length<4e3){let P=1/0,F=-1/0,z=1/0,H=-1/0;for(const X of A)X.x<P&&(P=X.x),X.x>F&&(F=X.x),X.y<z&&(z=X.y),X.y>H&&(H=X.y);let q=0;for(let X=0;X<L*4&&q<L&&o.length<4e3;X++){const ue=P+u()*(F-P),Z=z+u()*(H-z);d(ue,Z,A)&&(o.push({x:ue,z:Z}),q++)}}}let f=null;if(r.length>0){const m=Xn(r,"park ground");if(m){m.computeVertexNormals();const{map:M,normalMap:A}=MM(),y=new at({map:M,normalMap:A,normalScale:new ve(.5,.5),roughness:.95,metalness:0,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});f=new Je(m,y),f.receiveShadow=!0,f.name="malaga_parks_ground",i.add(f)}}const h=(m,M)=>{for(const A of a)if(!(m<A.minX||m>A.maxX||M<A.minZ||M>A.maxZ)&&d(m,M,A.pts))return A;return null},p=[];if(n&&n.roads){const m=new Set(["footway","path","pedestrian","track","steps"]);for(const M of n.roads){if(!m.has(M.highway)||!M.geometry||M.geometry.length<2)continue;const A=M.geometry.map(([D,N])=>{const[I,R]=Qt(D,N);return{x:I,z:R}});let y=[];const b=()=>{y.length>=2&&p.push(y),y=[]};for(let D=0;D<A.length-1;D++){const N=A[D],I=A[D+1],R=(N.x+I.x)*.5,L=(N.z+I.z)*.5;if(h(R,L)){y.length===0&&y.push(N);const P=y[y.length-1];Math.hypot(P.x-I.x,P.z-I.z)>.05&&y.push(I)}else b()}b()}}let v=null;{const m=[];for(const A of p)for(let y=0;y<A.length-1;y++){const b=A[y],D=A[y+1],N=D.x-b.x,I=D.z-b.z,R=Math.hypot(N,I);if(R<.05)continue;const L=-I/R*(2/2),P=N/R*(2/2),F=dt(b.x,b.z)+.17,z=dt(D.x,D.z)+.17;m.push(b.x+L,F,b.z+P,b.x-L,F,b.z-P,D.x+L,z,D.z+P,b.x-L,F,b.z-P,D.x-L,z,D.z-P,D.x+L,z,D.z+P)}if(m.length>0){const A=new At;A.setAttribute("position",new st(m,3));const y=m.length/3,b=new Float32Array(y*3),D=new xe().setRGB(.72,.66,.54,ke);for(let I=0;I<y;I++)b[I*3]=D.r,b[I*3+1]=D.g,b[I*3+2]=D.b;A.setAttribute("color",new Vt(b,3)),A.computeVertexNormals();const N=new at({vertexColors:!0,roughness:.95,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});v=new Je(A,N),v.receiveShadow=!0,v.name="malaga_park_paths",i.add(v)}}const g=[],x=[];for(const m of p){let M=10+u()*12,A=14+u()*16,y=0;for(let b=0;b<m.length-1;b++){const D=m[b],N=m[b+1],I=N.x-D.x,R=N.z-D.z,L=Math.hypot(I,R);if(L<.05)continue;const P=I/L,F=R/L,z=-F,H=P;for(;M<=y+L;){const q=M-y,X=D.x+P*q+z*1.8,ue=D.z+F*q+H*1.8;g.length<1500&&h(X,ue)&&g.push({x:X,z:ue,yaw:Math.atan2(-F,P)}),M+=24+u()*16}for(;A<=y+L;){const q=A-y,X=D.x+P*q-z*1.8,ue=D.z+F*q-H*1.8;x.length<1200&&h(X,ue)&&x.push({x:X,z:ue}),A+=30+u()*20}y+=L}}const _=new Jt;if(_.name="malaga_park_furniture",g.length>0){const m=[],M=new xe().setRGB(.52,.4,.28,ke),A=new xe().setRGB(.16,.16,.17,ke),y=(I,R)=>{I.deleteAttribute("uv"),xi(I,R),m.push(ni(I))},b=new lt(1.8,.08,.5);b.translate(0,.46,0),y(b,M);const D=new lt(1.8,.45,.07);D.rotateX(-.12),D.translate(0,.72,-.26),y(D,M);for(const I of[-.72,.72]){const R=new lt(.08,.46,.46);R.translate(I,.23,0),y(R,A)}const N=xn(m,!1);if(N){const I=new at({vertexColors:!0,roughness:.8,metalness:.15}),R=new zt(N,I,g.length),L=new Tt;g.forEach((P,F)=>{L.position.set(P.x,dt(P.x,P.z)+.17,P.z),L.rotation.set(0,P.yaw+Math.PI,0),L.scale.setScalar(1),L.updateMatrix(),R.setMatrixAt(F,L.matrix)}),R.castShadow=!0,R.name="malaga_park_benches",_.add(R)}}let w=null;if(x.length>0){const m=[],M=new xe().setRGB(.14,.15,.16,ke),A=(F,z)=>{F.deleteAttribute("uv"),xi(F,z),m.push(ni(F))},y=new ft(.05,.07,3.1,6,1,!0);y.translate(0,1.55,0),A(y,M);const b=new ft(.16,.2,.35,6);b.translate(0,.17,0),A(b,M);const D=xn(m,!1),N=new or(.24,8,6);N.translate(0,3.28,0),w=new at({color:15919832,emissive:16767392,emissiveIntensity:0});const I=new at({vertexColors:!0,roughness:.6,metalness:.4}),R=new zt(D,I,x.length),L=new zt(N,w,x.length),P=new Tt;x.forEach((F,z)=>{P.position.set(F.x,dt(F.x,F.z)+.17,F.z),P.rotation.set(0,0,0),P.scale.setScalar(1),P.updateMatrix(),R.setMatrixAt(z,P.matrix),L.setMatrixAt(z,P.matrix)}),R.castShadow=!0,R.name="malaga_park_lamp_poles",L.name="malaga_park_lamp_globes",_.add(R),_.add(L)}{const m=[],M=new xe().setRGB(.84,.82,.78,ke),A=new xe().setRGB(.2,.52,.62,ke),y=(b,D,N,I,R)=>{b.translate(N,I,R),b.deleteAttribute("uv"),xi(b,D),m.push(ni(b))};for(const b of a){if(b.area<6e3||b.area>8e4||u()>.45)continue;const D=dt(b.cx,b.cz)+.15;y(new ft(4.2,4.35,.55,16),M,b.cx,D+.28,b.cz),y(new ft(3.8,3.8,.12,16),A,b.cx,D+.52,b.cz),y(new ft(.45,.6,1.5,8),M,b.cx,D+1.2,b.cz),y(new ft(1.15,.25,.35,12),M,b.cx,D+2.05,b.cz)}if(m.length>0){const b=Xn(m,"park fountains");if(b){const D=new at({vertexColors:!0,roughness:.7,metalness:.05}),N=new Je(b,D);N.castShadow=!0,N.receiveShadow=!0,N.name="malaga_park_fountains",_.add(N)}}}{const m=[],M=[],A=new xe().setRGB(.17,.33,.14,ke),y=new xe().setRGB(.23,.41,.18,ke),b=.55,D=.45,N=(I,R,L,P,F,z,H,q,X,ue,Z,ee,Y)=>{m.push(I,R,L,P,F,z,H,q,X,I,R,L,H,q,X,ue,Z,ee);for(let de=0;de<6;de++)M.push(Y.r,Y.g,Y.b)};for(const I of a){if(I.area<450||I.area>45e3||I.leisure!=="park"&&I.leisure!=="garden")continue;const R=I.pts,L=R.length-1;for(let P=0;P<L;P++){const F=R[P],z=R[P+1],H=z.x-F.x,q=z.y-F.y,X=Math.hypot(H,q);if(X<1||X>60)continue;const ue=H/X,ee=-(q/X)*(D/2),Y=ue*(D/2),de=dt(F.x,F.y)+.14,$=dt(z.x,z.y)+.14,ie=P%2===0?A:y;N(F.x+ee,de,F.y+Y,z.x+ee,$,z.y+Y,z.x+ee,$+b,z.y+Y,F.x+ee,de+b,F.y+Y,ie),N(F.x-ee,de,F.y-Y,z.x-ee,$,z.y-Y,z.x-ee,$+b,z.y-Y,F.x-ee,de+b,F.y-Y,ie),N(F.x-ee,de+b,F.y-Y,z.x-ee,$+b,z.y-Y,z.x+ee,$+b,z.y+Y,F.x+ee,de+b,F.y+Y,ie)}}if(m.length>0){const I=new At;I.setAttribute("position",new st(m,3)),I.setAttribute("color",new st(M,3)),I.computeVertexNormals();const R=new at({vertexColors:!0,roughness:.9,metalness:0,side:cn}),L=new Je(I,R);L.castShadow=!0,L.receiveShadow=!0,L.name="malaga_park_hedges",_.add(L)}}_.children.length>0&&i.add(_);let S=null,E=null,T=null;if(o.length>0){const m=new at({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:.5});t&&(m.onBeforeCompile=D=>{D.uniforms.uTime=t,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `)},m.customProgramCacheKey=()=>"park-tree-wind");const M=new Map;for(const D of o){const N=fM(u);D.species=N,M.has(N)||M.set(N,[]),M.get(N).push(D)}S=new Jt,S.name="malaga_park_trees";const A=new Tt,y=new xe,b=[];for(const[D,N]of M){const I=$l(D);if(!I)continue;const R=new zt(I,m,N.length);N.forEach((L,P)=>{const F=dt(L.x,L.z);A.position.set(L.x,F,L.z),A.rotation.y=u()*Math.PI*2;const z=.9+u()*.6;A.scale.set(z,z*(.9+u()*.3),z),A.updateMatrix(),R.setMatrixAt(P,A.matrix);const H=.8+u()*.35;y.setRGB(H*(.9+u()*.2),H,H*(.85+u()*.2)),R.setColorAt(P,y),b.push({x:L.x,y:F+.17,z:L.z,sx:4.2*z,sz:4.2*z})}),R.castShadow=!0,R.name=`malaga_park_trees_${D}`,S.add(R)}i.add(S),E=Eo(b,"malaga_park_tree_blobs"),E&&i.add(E),T=nf(o,"malaga_park_tree_billboards"),T&&(T.visible=!1,i.add(T))}return console.log(`Park ground: ${l} grass patches, ${o.length} extra trees, ${p.length} paths, ${g.length} benches, ${x.length} lamps.`),{parksMesh:f,parkPathsMesh:v,parkFurniture:_,parkLampMat:w,parkTrees:S,parkTreeBlobs:E,parkTreeBillboards:T}}class yM{constructor(e,t){this.camera=e,this.controls=t,this.isFlying=!1,this.startPos=new G,this.endPos=new G,this.startTarget=new G,this.endTarget=new G,this.duration=2.2,this.elapsed=0}flyTo(e,t,n=2.2){this.startPos.copy(this.camera.position),this.startTarget.copy(this.controls.target),this.endPos.copy(e),this.endTarget.copy(t),this.duration=n,this.elapsed=0,this.isFlying=!0}update(e){if(!this.isFlying)return!1;this.elapsed+=e;let t=Math.min(this.elapsed/this.duration,1);const n=t*t*(3-2*t);return this.camera.position.lerpVectors(this.startPos,this.endPos,n),this.controls.target.lerpVectors(this.startTarget,this.endTarget,n),this.controls.update(),t>=1?(this.isFlying=!1,!0):!1}}const ya={overview:{name:"Panorámica Aérea de Málaga",description:"Vista panorámica de la bahía, la Malagueta y la Alcazaba",pos:new G(600,700,1400),target:new G(0,30,-200),duration:3},gibralfaro:{name:"Castillo de Gibralfaro & Mirador",description:"El castillo nazarí con vistas espectaculares a la catedral y el mar",pos:new G(1350,190,350),target:new G(1150,110,180),duration:2.5},alcazaba:{name:"La Alcazaba y el Teatro Romano",description:"La fortaleza morisca y las ruinas romanas al pie de la colina",pos:new G(-350,90,350),target:new G(-580,40,40),duration:2.5},malagueta:{name:"Playa de la Malagueta y Paseo Marítimo",description:"El paseo costero, las palmeras y el bullicio de la costa",pos:new G(200,60,-500),target:new G(0,10,-1100),duration:2.5},cathedral:{name:"Catedral de Málaga (La Manquita)",description:"La catedral gótica renacentista y sus torres gemelas",pos:new G(150,60,-150),target:new G(-550,25,50),duration:2.5},port:{name:"Puerto de Málaga & Muelle Uno",description:"La dársena, el puerto deportivo y el muelle cultural",pos:new G(300,80,-700),target:new G(-200,5,-1300),duration:2.5}};function bM(){const i=(e,t,n)=>new G(e,t,n);return[{fromPos:i(950,950,1950),fromTarget:i(0,40,-300),toPos:i(480,640,1300),toTarget:i(0,30,-250),duration:8},{fromPos:i(1250,270,560),fromTarget:i(862,150,182),toPos:i(560,175,320),toTarget:i(862,140,182),duration:7},{fromPos:i(120,115,170),fromTarget:i(488,68,-76),toPos:i(790,95,70),toTarget:i(488,68,-76),duration:7},{fromPos:i(265,40,-55),fromTarget:i(160,38,-181),toPos:i(120,100,-35),toTarget:i(160,62,-181),duration:7},{fromPos:i(1380,48,-400),fromTarget:i(1120,8,-650),toPos:i(720,42,-730),toTarget:i(1080,8,-600),duration:7},{fromPos:i(680,75,-820),fromTarget:i(1250,12,-1300),toPos:i(280,62,-1220),toTarget:i(1150,16,-1400),duration:7},{fromPos:i(420,230,720),fromTarget:i(0,40,-400),toPos:i(-220,310,1120),toTarget:i(0,40,-300),duration:8}]}class wM{constructor(e,t){this.container=e,this.callbacks=t,this.activeTour=null,this.isSidebarOpen=!0,this.currentFilter="",this.initStyles(),this.render()}initStyles(){const e=document.createElement("style");e.textContent=`
      :root {
        --malaga-blue: #1b6b8a;
        --malaga-deep: #0d3b4f;
        --malaga-gold: #d4af37;
        --malaga-cream: #f8f5ee;
        --glass-bg: rgba(15, 32, 43, 0.78);
        --glass-border: rgba(255, 255, 255, 0.12);
        --text-main: #ffffff;
        --text-muted: #a8c5d4;
      }

      .malaga-ui {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        z-index: 10;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Top Navigation Bar */
      .malaga-topbar {
        pointer-events: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 24px;
        background: linear-gradient(180deg, rgba(10, 25, 35, 0.85) 0%, rgba(10, 25, 35, 0.4) 100%);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border-bottom: 1px solid var(--glass-border);
      }

      .malaga-brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .malaga-logo-badge {
        width: 42px;
        height: 42px;
        border-radius: 10px;
        background: linear-gradient(135deg, #2a9d8f 0%, #1b6b8a 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 20px;
        color: #fff;
        box-shadow: 0 4px 14px rgba(26, 107, 138, 0.4);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }

      .malaga-title-group h1 {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.5px;
        color: #fff;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .malaga-title-group p {
        margin: 2px 0 0 0;
        font-size: 12px;
        color: var(--text-muted);
        letter-spacing: 0.3px;
      }

      /* Topbar Action Controls */
      .malaga-topbar-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .malaga-btn {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: #fff;
        padding: 8px 14px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.2s ease;
      }

      .malaga-btn:hover {
        background: rgba(255, 255, 255, 0.18);
        transform: translateY(-1px);
      }

      .malaga-btn.active {
        background: var(--malaga-blue);
        border-color: #38bdf8;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.4);
      }

      /* Main Body Content Area (Sidebar + Canvas Viewport) */
      .malaga-body {
        flex: 1;
        display: flex;
        pointer-events: none;
      }

      /* Left Sidebar: POI Explorer & Tours */
      .malaga-sidebar {
        pointer-events: auto;
        width: 340px;
        margin: 16px 0 16px 16px;
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;
      }

      .malaga-sidebar.collapsed {
        transform: translateX(-105%);
        opacity: 0;
      }

      .sidebar-header {
        padding: 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .sidebar-search-box {
        position: relative;
        display: flex;
        align-items: center;
      }

      .sidebar-search-box input {
        width: 100%;
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 8px 12px 8px 32px;
        color: #fff;
        font-size: 13px;
        outline: none;
      }

      .sidebar-search-box input:focus {
        border-color: #38bdf8;
        background: rgba(0, 0, 0, 0.45);
      }

      .sidebar-search-box svg {
        position: absolute;
        left: 10px;
        color: #7fa8bd;
      }

      .sidebar-section-title {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--text-muted);
        margin-top: 4px;
      }

      /* Tour Presets */
      .tour-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .tour-chip {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #e2e8f0;
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 11.5px;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .tour-chip:hover {
        background: rgba(42, 157, 143, 0.3);
        border-color: #2a9d8f;
        color: #fff;
      }

      .tour-chip.active {
        background: var(--malaga-blue);
        color: #fff;
        border-color: #38bdf8;
      }

      /* POI List */
      .poi-list {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .poi-card {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        padding: 10px 12px;
        cursor: pointer;
        transition: all 0.18s ease;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .poi-card:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(56, 189, 248, 0.5);
        transform: translateX(3px);
      }

      .poi-card.active {
        background: rgba(27, 107, 138, 0.35);
        border-color: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.25);
      }

      .poi-card-title {
        font-size: 13.5px;
        font-weight: 600;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .poi-card-badge {
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 4px;
        background: rgba(212, 175, 55, 0.2);
        color: #facc15;
        font-weight: 600;
      }

      .poi-card-subtitle {
        font-size: 11.5px;
        color: var(--text-muted);
      }

      .poi-card-desc {
        font-size: 11px;
        color: #cbd5e1;
        line-height: 1.4;
        margin-top: 4px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: false;
      }

      /* Bottom Bar: Layers & Controls */
      .malaga-bottombar {
        pointer-events: auto;
        margin: 0 16px 16px 16px;
        background: var(--glass-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--glass-border);
        border-radius: 12px;
        padding: 10px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      }

      .layer-toggles {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      .layer-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        color: #e2e8f0;
        cursor: pointer;
        user-select: none;
      }

      .layer-item input[type="checkbox"] {
        accent-color: #2a9d8f;
        cursor: pointer;
      }

      .stats-badge {
        font-size: 11px;
        color: var(--text-muted);
        font-family: monospace;
      }

      /* Sidebar Toggle Floating Button */
      .sidebar-toggle-btn {
        position: absolute;
        top: 80px;
        left: 16px;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        pointer-events: auto;
        backdrop-filter: blur(12px);
        transition: all 0.2s ease;
        z-index: 11;
      }

      .sidebar-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      /* Cinematic mode */
      .cinematic-bars {
        display: none;
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 60;
      }
      .ui-root.cinematic .cinematic-bars { display: block; }
      .ui-root.cinematic .malaga-ui,
      .ui-root.cinematic .sidebar-toggle-btn { display: none; }
      .cine-bar {
        position: absolute;
        left: 0;
        width: 100%;
        height: 9%;
        background: #000;
      }
      .cine-bar-top { top: 0; }
      .cine-bar-bottom { bottom: 0; }
      .cine-hint {
        position: absolute;
        bottom: calc(9% + 8px);
        left: 50%;
        transform: translateX(-50%);
        color: rgba(255, 255, 255, 0.55);
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }

      /* Building info card */
      .info-card {
        position: absolute;
        right: 22px;
        bottom: 330px;
        width: 280px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 12px;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        padding: 14px 16px;
        color: #fff;
        pointer-events: auto;
        z-index: 30;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
      }
      .info-card.hidden, .guide-card.hidden { display: none; }
      .info-card h3 { font-size: 15px; margin-bottom: 2px; padding-right: 18px; }
      .info-sub { font-size: 11px; color: var(--text-muted); margin-bottom: 10px; }
      .info-row { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; padding: 4px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
      .info-row span:first-child { color: var(--text-muted); }
      .info-swatch { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: middle; margin-right: 5px; border: 1px solid rgba(255, 255, 255, 0.25); }
      .info-close { position: absolute; top: 8px; right: 10px; background: none; border: none; color: var(--text-muted); font-size: 16px; cursor: pointer; pointer-events: auto; line-height: 1; }
      .info-close:hover { color: #fff; }

      /* Guided tour narration card */
      .guide-card {
        position: absolute;
        left: 50%;
        bottom: 92px;
        transform: translateX(-50%);
        width: min(580px, 72vw);
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 14px;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        padding: 16px 20px;
        color: #fff;
        pointer-events: auto;
        z-index: 35;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
      }
      .guide-progress { font-size: 11px; color: #facc15; letter-spacing: 1px; margin-bottom: 4px; }
      .guide-title { font-size: 17px; font-weight: 700; }
      .guide-subtitle { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
      .guide-desc { font-size: 13px; line-height: 1.45; color: #e2e8f0; margin-bottom: 12px; }
      .guide-actions { display: flex; gap: 8px; justify-content: flex-end; }
      .guide-btn { background: rgba(255, 255, 255, 0.08); border: 1px solid var(--glass-border); color: #fff; font-size: 12px; padding: 6px 12px; border-radius: 8px; cursor: pointer; pointer-events: auto; }
      .guide-btn:hover { background: var(--malaga-blue); }

      /* POI pins */
      .poi-pins { position: absolute; inset: 0; pointer-events: none; z-index: 20; overflow: hidden; }
      .poi-pin {
        position: absolute;
        transform: translate(-50%, -100%);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        font-family: inherit;
      }
      .poi-pin-dot { width: 10px; height: 10px; border-radius: 50%; background: #facc15; border: 2px solid rgba(0, 0, 0, 0.55); box-shadow: 0 0 8px rgba(250, 204, 21, 0.8); }
      .poi-pin-label { font-size: 11px; color: #fff; background: rgba(10, 25, 35, 0.72); padding: 2px 7px; border-radius: 999px; white-space: nowrap; border: 1px solid rgba(255, 255, 255, 0.15); order: -1; }
      .poi-pin:hover .poi-pin-label { background: var(--malaga-blue); }

      /* Minimap + compass */
      .map-widgets { position: absolute; right: 22px; bottom: 84px; display: flex; flex-direction: column; align-items: center; gap: 10px; pointer-events: auto; z-index: 15; }
      #minimap { width: 150px; height: 150px; border-radius: 12px; border: 1px solid var(--glass-border); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45); background: #0d2a33; }
      .compass { width: 64px; height: 64px; border-radius: 50%; background: rgba(10, 25, 35, 0.78); border: 1px solid var(--glass-border); position: relative; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
      .compass-rose { position: absolute; inset: 0; }
      .compass-rose span { position: absolute; font-size: 10px; font-weight: 700; color: #cbd5e1; }
      .compass-n { top: 3px; left: 50%; transform: translateX(-50%); color: #f87171 !important; }
      .compass-e { right: 5px; top: 50%; transform: translateY(-50%); }
      .compass-s { bottom: 3px; left: 50%; transform: translateX(-50%); }
      .compass-o { left: 5px; top: 50%; transform: translateY(-50%); }
      .compass-arrow { position: absolute; left: 50%; top: 50%; width: 2px; height: 20px; background: linear-gradient(180deg, #f87171 0%, #f87171 55%, transparent 55%); transform: translate(-50%, -100%); }

      /* Coordinate readout */
      .coord-readout { font-size: 11px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #cbd5e1; background: rgba(255, 255, 255, 0.06); border: 1px solid var(--glass-border); padding: 5px 10px; border-radius: 999px; white-space: nowrap; }
    `,document.head.appendChild(e)}render(){const e=document.createElement("div");e.innerHTML=`
      <div class="malaga-ui">
        <!-- Top Bar -->
        <header class="malaga-topbar">
          <div class="malaga-brand">
            <div class="malaga-logo-badge">M</div>
            <div class="malaga-title-group">
              <h1>
                <span>Málaga 3D</span>
                <span style="font-size: 11px; font-weight: 600; background: rgba(212, 175, 55, 0.2); color: #facc15; padding: 2px 6px; border-radius: 4px;">DIGITAL TWIN</span>
              </h1>
              <p>Gemelo Digital Interactivo • Costa del Sol, Andalucía, España</p>
            </div>
          </div>

          <div class="malaga-topbar-actions">
            <button class="malaga-btn" id="btn-reset-view" title="Restablecer vista general">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Vista General
            </button>
            <button class="malaga-btn" id="btn-wireframe" title="Alternar alambre">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Mallas
            </button>
            <button class="malaga-btn" id="btn-cinematic" title="Modo cine (P)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              Cine
            </button>
          </div>
        </header>

        <!-- Body Layout -->
        <div class="malaga-body">
          <!-- Left Sidebar -->
          <aside class="malaga-sidebar" id="malaga-sidebar">
            <div class="sidebar-header">
              <div class="sidebar-section-title">Explorar Málaga en 3D</div>
              <div class="sidebar-search-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" id="poi-search-input" placeholder="Buscar lugares (Alcazaba, Catedral, Playa...)" />
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;">Vistas Rápidas y Tours</div>
              <div class="tour-chips" id="tour-chips">
                <button class="tour-chip active" data-tour="overview">Vista Aérea</button>
                <button class="tour-chip" data-tour="gibralfaro">Castillo Gibralfaro</button>
                <button class="tour-chip" data-tour="alcazaba">Alcazaba y Teatro</button>
                <button class="tour-chip" data-tour="cathedral">Catedral</button>
                <button class="tour-chip" data-tour="malagueta">Playa Malagueta</button>
                <button class="tour-chip" data-tour="port">Puerto y Muelle Uno</button>
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;">Hora del Día</div>
              <div class="tour-chips" id="sun-chips">
                <button class="tour-chip" data-sun="midday">Mediodía</button>
                <button class="tour-chip active" data-sun="afternoon">Tarde</button>
                <button class="tour-chip" data-sun="sunset">Atardecer</button>
                <button class="tour-chip" data-sun="night">Noche</button>
                <button class="tour-chip" data-sun="cycle">Ciclo Día</button>
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;">Visita Guiada</div>
              <div class="tour-chips">
                <button class="tour-chip" id="btn-guided-tour">▶ Recorrido guiado</button>
              </div>
            </div>

            <div class="poi-list" id="poi-list">
              <!-- Dynamically populated -->
            </div>
          </aside>
        </div>

        <!-- Bottom Bar -->
        <footer class="malaga-bottombar">
          <div class="layer-toggles">
            <label class="layer-item">
              <input type="checkbox" id="toggle-buildings" checked />
              <span>Edificios (12,130)</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-roads" checked />
              <span>Calles y Avenidas</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-trees" checked />
              <span>Palmeras y Vegetación</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-landmarks" checked />
              <span>Monumentos e Iconos</span>
            </label>
          </div>

          <div class="coord-readout" id="coord-readout">—</div>

          <div class="stats-badge" id="render-stats">
            WebGL • 60 FPS • Málaga, España
          </div>
        </footer>

        <!-- POI pins (projected to screen each frame) -->
        <div class="poi-pins" id="poi-pins"></div>

        <!-- Minimap + compass -->
        <div class="map-widgets">
          <canvas id="minimap" width="180" height="180"></canvas>
          <div class="compass" id="compass">
            <div class="compass-rose" id="compass-rose">
              <span class="compass-n">N</span>
              <span class="compass-e">E</span>
              <span class="compass-s">S</span>
              <span class="compass-o">O</span>
              <div class="compass-arrow"></div>
            </div>
          </div>
        </div>

        <!-- Selected building info card -->
        <div class="info-card hidden" id="building-info-card"></div>

        <!-- Guided tour narration card -->
        <div class="guide-card hidden" id="guide-card">
          <div class="guide-progress" id="guide-progress"></div>
          <div class="guide-title" id="guide-title"></div>
          <div class="guide-subtitle" id="guide-subtitle"></div>
          <div class="guide-desc" id="guide-desc"></div>
          <div class="guide-actions">
            <button class="guide-btn" id="guide-prev">← Anterior</button>
            <button class="guide-btn" id="guide-next">Siguiente →</button>
            <button class="guide-btn" id="guide-close">Salir</button>
          </div>
        </div>
      </div>

      <!-- Floating Toggle for Sidebar -->
      <button class="sidebar-toggle-btn" id="btn-toggle-sidebar" title="Mostrar/Ocultar panel">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>

      <!-- Cinematic letterbox overlay -->
      <div class="cinematic-bars" id="cinematic-bars">
        <div class="cine-bar cine-bar-top"></div>
        <div class="cine-bar cine-bar-bottom"></div>
        <div class="cine-hint">Modo Cine · P o Esc para salir</div>
      </div>
    `,e.className="ui-root",this.container.appendChild(e),this.attachEventListeners()}attachEventListeners(){const e=this.container.querySelector("#malaga-sidebar"),t=this.container.querySelector("#btn-toggle-sidebar"),n=this.container.querySelector("#poi-search-input"),s=this.container.querySelector("#btn-reset-view"),r=this.container.querySelector("#btn-wireframe");t.addEventListener("click",()=>{this.isSidebarOpen=!this.isSidebarOpen,e.classList.toggle("collapsed",!this.isSidebarOpen)}),n.addEventListener("input",x=>{this.currentFilter=x.target.value.toLowerCase(),this.renderPOIList()}),s.addEventListener("click",()=>{this.callbacks.onResetView&&this.callbacks.onResetView()}),r.addEventListener("click",()=>{r.classList.toggle("active"),this.callbacks.onToggleWireframe&&this.callbacks.onToggleWireframe(r.classList.contains("active"))});const o=this.container.querySelector("#btn-cinematic");o.addEventListener("click",()=>{const x=!o.classList.contains("active");this.callbacks.onToggleCinematic&&this.callbacks.onToggleCinematic(x)});const a=this.container.querySelector("#btn-guided-tour");a&&a.addEventListener("click",()=>{this.callbacks.onStartGuidedTour&&this.callbacks.onStartGuidedTour()});const l=this.container.querySelector("#guide-prev"),c=this.container.querySelector("#guide-next"),u=this.container.querySelector("#guide-close");l&&l.addEventListener("click",()=>{this.callbacks.onGuidePrev&&this.callbacks.onGuidePrev()}),c&&c.addEventListener("click",()=>{this.callbacks.onGuideNext&&this.callbacks.onGuideNext()}),u&&u.addEventListener("click",()=>{this.callbacks.onGuideClose&&this.callbacks.onGuideClose()});const d=this.container.querySelectorAll("#tour-chips .tour-chip");d.forEach(x=>{x.addEventListener("click",()=>{d.forEach(w=>w.classList.remove("active")),x.classList.add("active");const _=x.getAttribute("data-tour");this.callbacks.onSelectTour&&this.callbacks.onSelectTour(_)})});const f=this.container.querySelectorAll("#sun-chips .tour-chip");f.forEach(x=>{x.addEventListener("click",()=>{f.forEach(w=>w.classList.remove("active")),x.classList.add("active");const _=x.getAttribute("data-sun");this.callbacks.onSelectSun&&this.callbacks.onSelectSun(_)})});const h=this.container.querySelector("#toggle-buildings"),p=this.container.querySelector("#toggle-roads"),v=this.container.querySelector("#toggle-trees"),g=this.container.querySelector("#toggle-landmarks");h.addEventListener("change",x=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("buildings",x.target.checked)}),p.addEventListener("change",x=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("roads",x.target.checked)}),v.addEventListener("change",x=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("trees",x.target.checked)}),g.addEventListener("change",x=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("landmarks",x.target.checked)})}setLandmarks(e,t){this.landmarks=e,this.onSelectPOI=t,this.renderPOIList()}renderPOIList(){const e=this.container.querySelector("#poi-list");if(!e||!this.landmarks)return;const t=this.landmarks.filter(n=>{if(!this.currentFilter)return!0;const s=this.currentFilter;return n.name.toLowerCase().includes(s)||n.subtitle&&n.subtitle.toLowerCase().includes(s)||n.category&&n.category.toLowerCase().includes(s)||n.description&&n.description.toLowerCase().includes(s)});e.innerHTML=t.map((n,s)=>`
      <div class="poi-card" data-poi-id="${n.id}" data-index="${s}">
        <div class="poi-card-title">
          <span>${n.name}</span>
          <span class="poi-card-badge">${n.category||"POI"}</span>
        </div>
        <div class="poi-card-subtitle">${n.subtitle||""}</div>
        <div class="poi-card-desc">${n.description||""}</div>
      </div>
    `).join(""),e.querySelectorAll(".poi-card").forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-poi-id"),r=this.landmarks.find(o=>o.id===s);r&&this.onSelectPOI&&(this.onSelectPOI(r),e.querySelectorAll(".poi-card").forEach(o=>o.classList.remove("active")),n.classList.add("active"))})})}setActiveTour(e){this.container.querySelectorAll("#tour-chips .tour-chip").forEach(n=>{n.getAttribute("data-tour")===e?n.classList.add("active"):n.classList.remove("active")})}setActiveSun(e){this.container.querySelectorAll("#sun-chips .tour-chip").forEach(n=>{n.getAttribute("data-sun")===e?n.classList.add("active"):n.classList.remove("active")})}setCinematicMode(e){const t=this.container.querySelector(".ui-root");t&&t.classList.toggle("cinematic",e);const n=this.container.querySelector("#btn-cinematic");n&&n.classList.toggle("active",e)}showBuildingInfo(e){const t=this.container.querySelector("#building-info-card");if(!t)return;const n=e.roof?`<span class="info-swatch" style="background: rgb(${e.roof[0]}, ${e.roof[1]}, ${e.roof[2]})"></span>rgb(${e.roof[0]}, ${e.roof[1]}, ${e.roof[2]})`:"—";t.innerHTML=`
      <button class="info-close" id="info-close" title="Cerrar">✕</button>
      <h3>${e.title}</h3>
      <div class="info-sub">${e.subtitle}</div>
      <div class="info-row"><span>Altura (LiDAR)</span><span>${e.height.toFixed(1)} m</span></div>
      <div class="info-row"><span>Huella</span><span>${Math.round(e.area)} m² · ${e.vertices} vértices</span></div>
      <div class="info-row"><span>Uso</span><span>${e.usoLabel}</span></div>
      <div class="info-row"><span>Color de tejado</span><span>${n}</span></div>
      <div class="info-row"><span>Coordenadas</span><span>${e.lat.toFixed(5)}°, ${e.lon.toFixed(5)}°</span></div>
    `,t.classList.remove("hidden");const s=t.querySelector("#info-close");s&&s.addEventListener("click",()=>{this.hideBuildingInfo(),this.callbacks.onClearSelection&&this.callbacks.onClearSelection()})}hideBuildingInfo(){const e=this.container.querySelector("#building-info-card");e&&e.classList.add("hidden")}initPins(e,t){const n=this.container.querySelector("#poi-pins");n&&(n.innerHTML="",this.pins=e.map(s=>{const r=document.createElement("button");return r.className="poi-pin",r.innerHTML=`<span class="poi-pin-dot"></span><span class="poi-pin-label">${s.name}</span>`,r.addEventListener("click",o=>{o.stopPropagation(),t&&t(s)}),n.appendChild(r),{el:r,landmark:s}}))}showGuide(e,t,n){const s=this.container.querySelector("#guide-card");if(!s)return;const r=s.querySelector("#guide-progress"),o=s.querySelector("#guide-title"),a=s.querySelector("#guide-subtitle"),l=s.querySelector("#guide-desc");r&&(r.textContent=`RECORRIDO GUIADO · PARADA ${t+1} / ${n}`),o&&(o.textContent=e.name||e.id),a&&(a.textContent=[e.category,e.subtitle].filter(Boolean).join(" · ")),l&&(l.textContent=e.description||""),s.classList.remove("hidden")}hideGuide(){const e=this.container.querySelector("#guide-card");e&&e.classList.add("hidden")}updateStats(e){const t=this.container.querySelector("#render-stats");t&&(t.textContent=e)}}const ps=document.getElementById("app"),EM=document.getElementById("loading-overlay"),Xu=document.getElementById("progress-bar"),Js=document.getElementById("loader-status");function Wn(i,e){Xu&&(Xu.style.width=`${i}%`),Js&&(Js.textContent=e)}async function Xi(i){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return e.json()}function TM(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const o=t[s][0],a=t[s][1],l=t[r][0],c=t[r][1];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function AM(i){const t=new Map,n=[];for(const s of i.buildings||[]){const r=s.ring;if(!r||r.length<4)continue;const o=r.map(([f,h])=>Qt(f,h));let a=1/0,l=-1/0,c=1/0,u=-1/0;for(const[f,h]of o)f<a&&(a=f),f>l&&(l=f),h<c&&(c=h),h>u&&(u=h);const d=n.length;n.push({b:s,pts:o,minX:a,maxX:l,minZ:c,maxZ:u});for(let f=Math.floor(a/30);f<=Math.floor(l/30);f++)for(let h=Math.floor(c/30);h<=Math.floor(u/30);h++){const p=f+","+h;let v=t.get(p);v||(v=[],t.set(p,v)),v.push(d)}}return{findAt(s,r){const o=t.get(Math.floor(s/30)+","+Math.floor(r/30));if(!o)return null;for(const a of o){const l=n[a];if(!(s<l.minX||s>l.maxX||r<l.minZ||r>l.maxZ)&&TM(s,r,l.pts))return l}return null}}}const RM={0:"Otro / sin uso",1:"Residencial",2:"Industrial",3:"Comercial / Terciario",4:"Dotacional / Equipamiento",5:"Servicios"};async function CM(){Wn(10,"Inicializando motor WebGL y escena...");const{renderer:i,scene:e,camera:t,controls:n,sunDirection:s,sunLight:r,setSun:o,sky:a}=z_(ps),l=new yM(t,n),{composer:c,sunRaysPass:u,cinematicPass:d,resize:f}=Z_(i,e,t);t.position.set(600,700,1400),n.target.set(0,30,-200),n.update(),Wn(25,"Descargando datos geoespaciales de Málaga...");const[h,p,v,g,x,_,w]=await Promise.all([Xi("/data/malaga_buildings_compact.json"),Xi("/data/malaga_roads_compact.json"),Xi("/data/malaga_natural_compact.json"),Xi("/data/pois.json"),Xi("/data/terrain.json"),Xi("/data/ortho_meta.json").catch(()=>null),Xi("/data/terrain_grid.json").catch(()=>null)]);w&&N_(w);const S=g.landmarks||[];Wn(40,"Generando relieve topográfico (Gibralfaro, Victoria, Costa)...");let E=null;if(_)try{E=await new pp().loadAsync(_.file),E.colorSpace=ke,E.anisotropy=i.capabilities.getMaxAnisotropy()}catch(ae){console.warn("Orthophoto texture failed to load, using vertex-colored terrain:",ae),E=null}J_(e,_,E,h);const T=j_(e,s);Wn(55,"Compilando 12,130 edificios y tejados de teja árabe...");const m=$_(h);m.wallsMeshes.forEach(ae=>e.add(ae)),m.roofsMeshes.forEach(ae=>e.add(ae)),m.flatRoofMeshes.forEach(ae=>e.add(ae)),m.clutterMeshes.forEach(ae=>e.add(ae)),m.lodMeshes.forEach(ae=>e.add(ae)),m.streetDetail&&e.add(m.streetDetail);let M=!0,A=!0;const y=1250,b=1450;function D(){for(const qe of m.tiles){const mt=t.position.x-qe.cx,Mt=t.position.z-qe.cz,gt=Math.hypot(mt,Mt),Gt=qe.__detail!==void 0?gt<(qe.__detail?b:y):gt<y;qe.__detail=Gt;for(const wn of qe.detail)wn.visible=M&&Gt;qe.lod&&(qe.lod.visible=M&&!Gt)}const ae=t.position.distanceTo(n.target);m.streetDetail&&(m.streetDetail.visible=M&&ae<950);const Se=ae>480;L&&(L.streetTrees&&(L.streetTrees.visible=A&&!Se),L.treeBillboards&&(L.treeBillboards.visible=A&&Se)),R&&(R.parkTrees&&(R.parkTrees.visible=A&&!Se),R.parkTreeBillboards&&(R.parkTreeBillboards.visible=A&&Se))}Wn(70,"Trazando red viaria, carriles y aceras...");const N=nM(e,p);Wn(80,"Plantando palmeras y vegetación mediterránea...");const I=iM(e,v),R=SM(e,v,I.windTime,p);Wn(84,"Añadiendo aceras, farolas, árboles y tráfico aparcado...");const L=aM(e,p,g,I.windTime),P=cM(e,p);Wn(88,"Modelando el puerto de Málaga y zonas portuarias..."),rM(e,v),Wn(94,"Erigiendo monumentos: Alcazaba, Gibralfaro, Catedral y La Farola...");const F=oM(e,S),z=mM(e,S),H=_M(e);Wn(98,"Activando interfaz de usuario y controles de vuelo...");let q=!1,X=null;function ue(ae){d.enabled=ae,Ie.setCinematicMode(ae)}function Z(ae){q=ae,ae&&(X=null),n.autoRotate=ae,n.autoRotateSpeed=.45,ue(ae||!!X)}function ee(){X={shots:bM(),index:0,t:0},q=!1,n.autoRotate=!1,ue(!0)}function Y(){q=!1,X=null,n.autoRotate=!1,ue(!1)}const de=[{preset:{elevation:5,azimuth:88,sunColor:16751964,sunIntensity:1.7,exposure:1,fogColor:15251855,fogDensity:12e-5,rayleigh:3,mieCoefficient:.008,cloudCoverage:.2,envIntensity:.4,skyScale:.45,emissiveIntensity:.5},duration:10},{preset:Ti.midday,duration:12},{preset:Ti.afternoon,duration:12},{preset:Ti.sunset,duration:12},{preset:Ti.night,duration:12}],$=de.reduce((ae,Se)=>ae+Se.duration,0);let ie=!1,Ne=0,be=0,Fe="afternoon";const Ze=["elevation","azimuth","sunIntensity","exposure","fogDensity","rayleigh","mieCoefficient","cloudCoverage","envIntensity","skyScale","emissiveIntensity"],Q=new xe,ce=new xe;function pe(ae,Se,qe){const mt={};for(const Mt of Ze)mt[Mt]=(ae[Mt]??0)+((Se[Mt]??0)-(ae[Mt]??0))*qe;return mt.sunColor=Q.set(ae.sunColor??16777215).lerp(ce.set(Se.sunColor??16777215),qe).getHex(),mt.fogColor=Q.set(ae.fogColor??12375780).lerp(ce.set(Se.fogColor??12375780),qe).getHex(),mt}let Ae=0;function ye(ae){const Se=ae.emissiveIntensity??0;if(Ae=Se,m.wallMats)for(const qe of m.wallMats)qe.emissiveIntensity=Se;if(L.lampHeadMat&&(L.lampHeadMat.emissiveIntensity=Math.min(1,Se*1.3)*2.4),L.lampPoolMat&&(L.lampPoolMat.opacity=Math.min(1,Se*1.25)*.55),R.parkLampMat&&(R.parkLampMat.emissiveIntensity=Math.min(1,Se*1.3)*2),P){const qe=Math.min(1,Se*1.5);P.headMat.emissiveIntensity=qe*3,P.tailMat.emissiveIntensity=qe*2.2}}function je(ae){Ne=(Ne+ae)%$;let Se=Ne,qe=0;for(;qe<de.length-1&&Se>de[qe].duration;)Se-=de[qe].duration,qe++;const mt=de[qe],Mt=de[(qe+1)%de.length],gt=Xt.smoothstep(Se/mt.duration,0,1),Gt=pe(mt.preset,Mt.preset,gt);o(Gt,!1),ye(Gt),be+=ae,be>.4&&(be=0,o(Gt,!0))}const Ie=new wM(ps,{onResetView:()=>{Y(),Me(),l.flyTo(ya.overview.pos,ya.overview.target,2),Ie.setActiveTour("overview")},onClearSelection:()=>ne(),onStartGuidedTour:()=>Ge(),onGuideNext:()=>me(),onGuidePrev:()=>Ue(),onGuideClose:()=>Me(),onToggleCinematic:ae=>{Z(ae)},onToggleWireframe:ae=>{m.wallsMeshes.forEach(Se=>{Se.material.wireframe=ae}),m.roofsMeshes.forEach(Se=>{Se.material.wireframe=ae}),m.flatRoofMeshes.forEach(Se=>{Se.material.wireframe=ae})},onSelectTour:ae=>{Y(),Me();const Se=ya[ae];Se&&(l.flyTo(Se.pos,Se.target,Se.duration||2.5),Ie.setActiveTour(ae))},onSelectSun:ae=>{if(ae==="cycle"){if(ie=!ie,ie)Ne=0,be=0,Ie.setActiveSun("cycle");else{const qe=Ti[Fe]||Ti.afternoon;o(qe,!0),ye(qe),Ie.setActiveSun(Fe)}return}ie=!1,Fe=ae;const Se=Ti[ae];Se&&(o(Se,!0),ye(Se))},onToggleLayer:(ae,Se)=>{ae==="buildings"?(M=Se,D()):ae==="roads"?(N.roadsMesh&&(N.roadsMesh.visible=Se),L.sidewalksMesh&&(L.sidewalksMesh.visible=Se),L.lampPoles&&(L.lampPoles.visible=Se),L.lampHeads&&(L.lampHeads.visible=Se),L.lampPools&&(L.lampPools.visible=Se),L.cars&&(L.cars.visible=Se),L.carDetails&&(L.carDetails.visible=Se),L.carBlobs&&(L.carBlobs.visible=Se),P&&(P.mesh.visible=Se,P.details&&(P.details.visible=Se),P.heads.visible=Se,P.tails.visible=Se,P.blobs&&(P.blobs.visible=Se))):ae==="trees"?(A=Se,I.palmMesh&&(I.palmMesh.visible=Se),I.greenMesh&&(I.greenMesh.visible=Se),L.treeBlobs&&(L.treeBlobs.visible=Se),L.treePits&&(L.treePits.visible=Se),R.parkTreeBlobs&&(R.parkTreeBlobs.visible=Se),R.parkFurniture&&(R.parkFurniture.visible=Se),D()):ae==="landmarks"&&(F.visible=Se)}}),tt=ae=>{const[Se,qe]=Qt(ae.lon,ae.lat),mt=220,Mt=new G(Se+mt*.6,ae.elevation+120,qe+mt*.6),gt=new G(Se,ae.elevation+15,qe);l.flyTo(Mt,gt,2.2)};Ie.setLandmarks(S,tt),Ie.initPins(S,tt);for(const ae of Ie.pins||[]){const Se=ae.landmark,[qe,mt]=Qt(Se.lon,Se.lat);ae.worldPos=new G(qe,(Se.elevation??0)+28,mt)}const he=new G;function fe(){if(!Ie.pins)return;const ae=ps.clientWidth,Se=ps.clientHeight;for(const qe of Ie.pins){if(he.copy(qe.worldPos).project(t),!(he.z<1&&he.x>-1.05&&he.x<1.05&&he.y>-1.05&&he.y<1.05)){qe.el.style.display="none";continue}qe.el.style.display="",qe.el.style.left=((he.x*.5+.5)*ae).toFixed(1)+"px",qe.el.style.top=((-he.y*.5+.5)*Se).toFixed(1)+"px"}}let B=-1,Le=null;function Pe(){if(B<0||B>=S.length)return;const ae=S[B],[Se,qe]=Qt(ae.lon,ae.lat),mt=ae.elevation??0,Mt=250;l.flyTo(new G(Se+Mt*.62,mt+115,qe+Mt*.62),new G(Se,mt+12,qe),2.4),Ie.showGuide(ae,B,S.length),clearTimeout(Le),Le=setTimeout(()=>{B>=0&&(B=(B+1)%S.length,Pe())},1e4)}function Ge(){Y(),B=0,Pe()}function me(){B<0||(B=(B+1)%S.length,Pe())}function Ue(){B<0||(B=(B-1+S.length)%S.length,Pe())}function Me(){B<0||(B=-1,clearTimeout(Le),Ie.hideGuide())}const Ke=AM(h),O=new yp,C=new ve,W=new Jt;W.name="malaga_selection_highlight",e.add(W);const se=new dh({color:3729663,depthTest:!1,transparent:!0,opacity:.95}),te=new Ii({color:3729663,transparent:!0,opacity:.14,depthWrite:!1,side:cn});let ge=null;function Te(){for(;W.children.length;){const ae=W.children.pop();ae.geometry&&ae.geometry.dispose()}}function ne(){ge=null,Te(),Ie.hideBuildingInfo()}function le(ae){Te(),ge=ae;const Se=ae.b,qe=Xt.clamp(Se.h??Se.osmHeight??12,3,120),mt=jl(ae.pts.map(([J,j])=>new ve(J,j)));let Mt=0,gt=0;for(const[J,j]of ae.pts)Mt+=J,gt+=j;Mt/=ae.pts.length,gt/=ae.pts.length;const Gt=dt(Mt,gt),wn=J=>{const j=ae.pts.map(([Be,We])=>new G(Be,J,We)),ze=new At().setFromPoints(j),Qe=new Ed(ze,se);Qe.renderOrder=999,W.add(Qe)};wn(Gt+qe+.6),wn(Gt+.5);const Fi=Math.max(1,ae.maxX-ae.minX),Mi=Math.max(1,ae.maxZ-ae.minZ),U=new Je(new lt(Fi,qe,Mi),te);U.position.set((ae.minX+ae.maxX)/2,Gt+qe/2,(ae.minZ+ae.maxZ)/2),U.renderOrder=5,W.add(U);const[V,re]=ku(Mt,gt);Ie.showBuildingInfo({title:Se.osmName||`Edificio #${Se.id}`,subtitle:`Huella Catastro/OSM · ${ae.pts.length-1} puntos`,height:qe,area:mt,vertices:ae.pts.length-1,usoLabel:RM[Se.uso]||"Desconocido",roof:Se.rc||null,lat:re,lon:V})}function Re(ae,Se){if(d.enabled)return;const qe=i.domElement.getBoundingClientRect();C.x=(ae-qe.left)/qe.width*2-1,C.y=-((Se-qe.top)/qe.height)*2+1,O.setFromCamera(C,t);const mt=[];for(const gt of m.wallsMeshes)gt.visible&&mt.push(gt);for(const gt of m.lodMeshes)gt.visible&&mt.push(gt);const Mt=O.intersectObjects(mt,!1);if(Mt.length>0){const gt=Mt[0].point,Gt=Ke.findAt(gt.x,gt.z);if(Gt){le(Gt);return}}ne()}let Oe=null;i.domElement.addEventListener("pointerdown",ae=>{Oe={x:ae.clientX,y:ae.clientY,t:performance.now()}}),i.domElement.addEventListener("pointerup",ae=>{if(!Oe)return;const Se=ae.clientX-Oe.x,qe=ae.clientY-Oe.y,mt=performance.now()-Oe.t;Oe=null,!(Math.hypot(Se,qe)>6||mt>600)&&Re(ae.clientX,ae.clientY)});const k=document.getElementById("minimap"),K=k?k.getContext("2d"):null,_e=180,Ce=document.createElement("canvas");Ce.width=Ce.height=256;{const ae=Ce.getContext("2d");ae.fillStyle="#0d2a33",ae.fillRect(0,0,256,256);const Se=E?.image;if(Se&&Se.width)try{ae.drawImage(Se,0,0,256,256)}catch{}}const we=_?_.local:{xMin:-2500,xMax:2500,zMin:-2500,zMax:2500},De=document.getElementById("compass-rose"),nt=document.getElementById("coord-readout"),oe=new G;function Ye(ae,Se){return[(ae-we.xMin)/(we.xMax-we.xMin)*_e,(we.zMax-Se)/(we.zMax-we.zMin)*_e]}function He(){if(!K)return;K.clearRect(0,0,_e,_e),K.drawImage(Ce,0,0,_e,_e),K.fillStyle="#ffd15c";for(const wn of S){const[Fi,Mi]=Qt(wn.lon,wn.lat),[U,V]=Ye(Fi,Mi);K.fillRect(U-1.5,V-1.5,3,3)}if(ge){const wn=(ge.minX+ge.maxX)/2,Fi=(ge.minZ+ge.maxZ)/2,[Mi,U]=Ye(wn,Fi);K.strokeStyle="#38e8ff",K.lineWidth=2,K.beginPath(),K.arc(Mi,U,5,0,Math.PI*2),K.stroke()}t.getWorldDirection(oe);const ae=Math.atan2(oe.x,oe.z),[Se,qe]=Ye(t.position.x,t.position.z),mt=Math.atan(Math.tan(Xt.degToRad(t.fov/2))*t.aspect),Mt=26,gt=ae-mt,Gt=ae+mt;K.fillStyle="rgba(56, 232, 255, 0.3)",K.beginPath(),K.moveTo(Se,qe),K.lineTo(Se+Math.sin(gt)*Mt,qe-Math.cos(gt)*Mt),K.lineTo(Se+Math.sin(Gt)*Mt,qe-Math.cos(Gt)*Mt),K.closePath(),K.fill(),K.fillStyle="#38e8ff",K.beginPath(),K.arc(Se,qe,3,0,Math.PI*2),K.fill(),De&&(De.style.transform=`rotate(${(-Xt.radToDeg(ae)).toFixed(1)}deg)`)}let Ee=null,Xe=0;i.domElement.addEventListener("pointermove",ae=>{Ee={x:ae.clientX,y:ae.clientY}}),i.domElement.addEventListener("pointerleave",()=>{Ee=null});const xt=e.getObjectByName("malaga_ortho_ground");function bt(){if(!nt)return;if(!Ee||!xt){nt.textContent="—";return}const ae=i.domElement.getBoundingClientRect();C.x=(Ee.x-ae.left)/ae.width*2-1,C.y=-((Ee.y-ae.top)/ae.height)*2+1,O.setFromCamera(C,t);const Se=O.intersectObject(xt,!1)[0];if(!Se){nt.textContent="—";return}const[qe,mt]=ku(Se.point.x,Se.point.z),Mt=dt(Se.point.x,Se.point.z);nt.textContent=`${mt.toFixed(5)}° N · ${Math.abs(qe).toFixed(5)}° O · ${Math.round(Mt)} m`}window.addEventListener("keydown",ae=>{ae.key==="t"||ae.key==="T"?ee():ae.key==="p"||ae.key==="P"?Z(!q):ae.key==="Escape"&&(B>=0?Me():Y())}),i.domElement.addEventListener("dblclick",()=>{ee()}),window.__malaga={scene:e,camera:t,renderer:i,cityResult:m,composer:c,traffic:P,harborLife:z,birds:H,streetLife:L,sunRaysPass:u,cinematicPass:d,buildingIndex:Ke,selectBuilding:le,clearSelection:ne,ui:Ie},Wn(100,"¡Málaga 3D listo!"),setTimeout(()=>{EM.classList.add("hidden")},400),window.addEventListener("resize",()=>{const ae=ps.clientWidth,Se=ps.clientHeight;t.aspect=ae/Se,t.updateProjectionMatrix(),i.setSize(ae,Se),f(ae,Se)});const un=m.wallsMeshes.reduce((ae,Se)=>ae+Se.geometry.attributes.position.count,0),en=T.material.uniforms?.time,yn=new G,Dt=new G,Nn=new G;function bn(){if(!u)return;t.getWorldDirection(Dt),yn.copy(t.position).addScaledVector(s,8e3),Nn.copy(yn).project(t);const ae=Nn.x*.5+.5,Se=Nn.y*.5+.5,qe=Xt.smoothstep(s.y,0,.08),mt=Dt.dot(s)>.08,Mt=ae>-.4&&ae<1.4&&Se>-.4&&Se<1.4,gt=Xt.clamp(1-Ae*1.4,0,1);u.uniforms.uSunUv.value.set(ae,Se),u.uniforms.uSunVisible.value=mt&&Mt?qe*gt:0,u.uniforms.uAspect.value=t.aspect}const zn=new bp;let Ot=0,Ui=0;function Oi(){requestAnimationFrame(Oi);const ae=Math.min(zn.getDelta(),.1),Se=zn.getElapsedTime(),qe=l.update(ae);if(X){X.t+=ae;const gt=X.shots[X.index],Gt=Math.min(1,X.t/gt.duration),wn=Gt*Gt*(3-2*Gt);t.position.lerpVectors(gt.fromPos,gt.toPos,wn),n.target.lerpVectors(gt.fromTarget,gt.toTarget,wn),n.update(),X.t>=gt.duration&&(X.index=(X.index+1)%X.shots.length,X.t=0)}else qe||n.update();en&&(en.value+=ae*.55);const mt=t.position.distanceTo(n.target),Mt=Xt.clamp(mt*.85,420,2600);if(B_(r,s,n.target,Mt),I.windTime&&(I.windTime.value=Se),D(),ie&&je(ae),P&&P.update(ae),H&&H.update(Se),z.foamMat?.map&&(z.foamMat.map.offset.x-=ae*.035),a?.material?.uniforms?.time&&(a.material.uniforms.time.value+=ae*30),bn(),d.enabled&&(d.uniforms.uFocus.value=t.position.distanceTo(n.target),d.uniforms.uTime.value=Se),fe(),He(),Xe+=ae,Xe>.1&&(Xe=0,bt()),c.render(),Ot++,Ui+=ae,Ui>=1){const gt=Math.round(Ot/Ui);Ie.updateStats(`WebGL • ${gt} FPS • Málaga, España (${un} vértices)`),Ot=0,Ui=0}}Oi()}CM().catch(i=>{console.error("Failed to initialize Málaga 3D:",i),Js&&(Js.textContent=`Error: ${i.message}`,Js.style.color="#f87171")});
