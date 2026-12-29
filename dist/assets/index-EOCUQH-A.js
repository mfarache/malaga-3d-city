(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const Cl="188",bs={ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},df=0,dc=1,pf=2,Js=1,mf=2,Xs=3,Ui=0,An=1,pn=2,Ji=0,Qs=1,gr=2,pc=3,mc=4,gf=5,Ms=100,xf=101,vf=102,_f=103,Mf=104,Sf=200,yf=201,bf=202,wf=203,th=204,nh=205,Ef=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,Lf=212,Df=213,If=214,Ca=0,Pa=1,La=2,io=3,Da=4,Ia=5,Na=6,Ua=7,ih=0,Nf=1,Uf=2,Mi=0,Pl=1,Ll=2,Dl=3,Il=4,Nl=5,Lr=6,Ul=7,sh=300,Oi=301,Qi=302,rr=303,ar=304,mn=1e3,Pn=1001,Oa=1002,kt=1003,Vr=1004,gc=1005,wn=1006,Of=1007,ji=1008,Un=1009,oh=1010,rh=1011,so=1012,Ol=1013,hi=1014,On=1015,tn=1016,Fl=1017,zl=1018,Es=1020,ah=35902,lh=35899,ch=1021,uh=1022,ci=1023,wi=1026,vi=1027,Dr=1028,Bl=1029,$i=1030,Gl=1031,kl=1033,lr=33776,cr=33777,ur=33778,hr=33779,Fa=35840,za=35841,Ba=35842,Ga=35843,ka=36196,Ha=37492,Va=37496,Wa=37488,Xa=37489,xr=37490,qa=37491,Ya=37808,Za=37809,Ka=37810,Ja=37811,Qa=37812,ja=37813,$a=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,ol=37820,rl=37821,al=36492,ll=36494,cl=36495,ul=36283,hl=36284,vr=36285,fl=36286,Ff=3200,dl=0,zf=1,Ii="",He="srgb",_r="srgb-linear",Mr="linear",Dt="srgb",Wr=7680,Bf=519,Gf=512,kf=513,Hf=514,hh=515,Vf=516,Wf=517,fh=518,dh=519,Xf=35044,xc="300 es",ei=2e3,oo=2001;function qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){const i=ro("canvas");return i.style.display="block",i}const vc={};function _c(...i){const e="THREE."+i.shift();console.log(e,...i)}function ph(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function At(...i){i=ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){const e=i.join(" ");e in vc||(vc[e]=!0,at(...i))}function Zf(i,e,t){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Kf={[Ca]:Ca,[La]:Na,[Da]:Da,[io]:Ia,[Pa]:Pa,[Na]:La,[Ua]:Ua,[Ia]:io};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const o=n[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mc=1234567;const js=Math.PI/180,ao=180/Math.PI;function ns(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Hl(i,e){return(i%e+e)%e}function Jf(i,e,t,n,o){return n+(i-e)*(o-n)/(t-e)}function Qf(i,e,t){return i!==e?(t-i)/(e-i):0}function $s(i,e,t){return(1-t)*i+t*e}function jf(i,e,t,n){return $s(i,e,1-Math.exp(-t*n))}function $f(i,e=1){return e-Math.abs(Hl(i,e*2)-e)}function ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function td(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function id(i,e){return i+Math.random()*(e-i)}function sd(i){return i*(.5-Math.random())}function od(i){i!==void 0&&(Mc=i);let e=Mc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rd(i){return i*js}function ad(i){return i*ao}function ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ud(i,e,t,n,o){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),d=s((e-n)/2),f=r((e-n)/2),u=s((n-e)/2),p=r((n-e)/2);switch(o){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*u,a*h,a*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Yt={DEG2RAD:js,RAD2DEG:ao,generateUUID:ns,clamp:ft,euclideanModulo:Hl,mapLinear:Jf,inverseLerp:Qf,lerp:$s,damp:jf,pingpong:$f,smoothstep:ed,smootherstep:td,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:od,degToRad:rd,radToDeg:ad,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:Sr,setQuaternionFromProperEuler:ud,normalize:gh,denormalize:mh},lc=class lc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6],this.y=o[1]*t+o[4]*n+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*o+e.x,this.y=s*o+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;let _e=lc;class Fi{constructor(e=0,t=0,n=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=o}static slerpFlat(e,t,n,o,s,r,a){let l=n[o+0],c=n[o+1],h=n[o+2],d=n[o+3],f=s[r+0],u=s[r+1],p=s[r+2],v=s[r+3];if(d!==v||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*v;m<0&&(f=-f,u=-u,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+v*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+v*a;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],h=n[o+3],d=s[r],f=s[r+1],u=s[r+2],p=s[r+3];return e[t]=a*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-a*u,e[t+2]=c*p+h*u+a*f-l*d,e[t+3]=h*p-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,o){return this._x=e,this._y=t,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(o/2),d=a(s/2),f=l(n/2),u=l(o/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,o=Math.sin(n);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(r-o)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(o+r)/u,this._z=(s+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(s-c)/u,this._x=(o+r)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-o)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const o=Math.min(1,t/n);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+o*c-s*l,this._y=o*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-o*a,this._w=r*h-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,o=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,o=-o,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cc=class cc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*o,this.y=s[1]*t+s[4]*n+s[7]*o,this.z=s[2]*t+s[5]*n+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*n),h=2*(a*t-s*o),d=2*(s*n-r*t);return this.x=t+l*c+r*d-a*h,this.y=n+l*h+a*c-s*d,this.z=o+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*o,this.y=s[1]*t+s[5]*n+s[9]*o,this.z=s[2]*t+s[6]*n+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xr.copy(this).projectOnVector(e),this.sub(Xr)}reflect(e){return this.sub(Xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,o=this.z-e.z;return t*t+n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const o=Math.sin(t)*e;return this.x=o*Math.sin(n),this.y=Math.cos(t)*e,this.z=o*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;let B=cc;const Xr=new B,Sc=new Fi,uc=class uc{constructor(e,t,n,o,s,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c)}set(e,t,n,o,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=o,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=o[0],m=o[3],g=o[6],_=o[1],S=o[4],M=o[7],w=o[2],T=o[5],x=o[8];return s[0]=r*v+a*_+l*w,s[3]=r*m+a*S+l*T,s[6]=r*g+a*M+l*x,s[1]=c*v+h*_+d*w,s[4]=c*m+h*S+d*T,s[7]=c*g+h*M+d*x,s[2]=f*v+u*_+p*w,s[5]=f*m+u*S+p*T,s[8]=f*g+u*M+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*r-a*c,f=a*l-h*s,u=c*s-r*l,p=t*d+n*f+o*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(o*c-h*n)*v,e[2]=(a*n-o*r)*v,e[3]=f*v,e[4]=(h*t-o*l)*v,e[5]=(o*s-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qr.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qr.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<9;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;let ct=uc;const qr=new ct,yc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){const i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Dt&&(o.r=Si(o.r),o.g=Si(o.g),o.b=Si(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Dt&&(o.r=ws(o.r),o.g=ws(o.g),o.b=ws(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ii?Mr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const St=hd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=ro("canvas")),os.width=e.width,os.height=e.height;const o=os.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ro("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const o=n.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Si(s[r]/255)*255;return n.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dd=0;class Wl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Yr(o[r].image)):s.push(Yr(o[r]))}else s=Yr(o);n.url=s}return t||(e.images[this.uuid]=n),n}}function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}let pd=0;const Zr=new B;class un extends Bi{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=Pn,o=Pn,s=wn,r=ji,a=ci,l=Un,c=un.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ns(),this.name="",this.source=new Wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=sh;un.DEFAULT_ANISOTROPY=1;const hc=class hc{constructor(e=0,t=0,n=0,o=1){this.x=e,this.y=t,this.z=n,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,o){return this.x=e,this.y=t,this.z=n,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ft(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,o,s;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(u+1)/2,w=(g+1)/2,T=(h+f)/4,x=(d+v)/4,y=(p+m)/4;return S>M&&S>w?S<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(S),o=T/n,s=x/n):M>w?M<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(M),n=T/o,s=y/o):w<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(w),n=x/s,o=y/s),this.set(n,o,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;let Nt=hc;class md extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const o=n.count;for(let s=0;s<o;s++)this.textures[s]=new un({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){const a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Wl(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends md{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xh extends un{constructor(e=null,t=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=kt,this.minFilter=kt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends un{constructor(e=null,t=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=kt,this.minFilter=kt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Pr=class Pr{constructor(e,t,n,o,s,r,a,l,c,h,d,f,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c,h,d,f,u,p,v,m)}set(e,t,n,o,s,r,a,l,c,h,d,f,u,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=o,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,o=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),r=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*o,t[1]=n[1]*o,t[2]=n[2]*o,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,o=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=r*h,u=r*d,p=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+u*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,p=c*h,v=c*d;t[0]=f+v*a,t[4]=p*a-u,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=u*a-p,t[6]=v+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,p=c*h,v=c*d;t[0]=f-v*a,t[4]=-r*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=r*h,t[9]=v-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,u=r*d,p=a*h,v=a*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,u=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-f*d,t[8]=p*d+u,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-v*d}else if(e.order==="XZY"){const f=r*l,u=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=r*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xd,e,vd)}lookAt(e,t,n){const o=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ri.crossVectors(n,Dn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ri.crossVectors(n,Dn)),Ri.normalize(),Mo.crossVectors(Dn,Ri),o[0]=Ri.x,o[4]=Mo.x,o[8]=Dn.x,o[1]=Ri.y,o[5]=Mo.y,o[9]=Dn.y,o[2]=Ri.z,o[6]=Mo.z,o[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],S=n[7],M=n[11],w=n[15],T=o[0],x=o[4],y=o[8],A=o[12],b=o[1],E=o[5],L=o[9],I=o[13],N=o[2],C=o[6],D=o[10],P=o[14],F=o[3],z=o[7],V=o[11],Y=o[15];return s[0]=r*T+a*b+l*N+c*F,s[4]=r*x+a*E+l*C+c*z,s[8]=r*y+a*L+l*D+c*V,s[12]=r*A+a*I+l*P+c*Y,s[1]=h*T+d*b+f*N+u*F,s[5]=h*x+d*E+f*C+u*z,s[9]=h*y+d*L+f*D+u*V,s[13]=h*A+d*I+f*P+u*Y,s[2]=p*T+v*b+m*N+g*F,s[6]=p*x+v*E+m*C+g*z,s[10]=p*y+v*L+m*D+g*V,s[14]=p*A+v*I+m*P+g*Y,s[3]=_*T+S*b+M*N+w*F,s[7]=_*x+S*E+M*C+w*z,s[11]=_*y+S*L+M*D+w*V,s[15]=_*A+S*I+M*P+w*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*u-c*f,S=a*u-c*d,M=a*f-l*d,w=r*u-c*h,T=r*f-l*h,x=r*d-a*h;return t*(v*_-m*S+g*M)-n*(p*_-m*w+g*T)+o*(p*S-v*w+g*x)-s*(p*M-v*T+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],o=e[8],s=e[1],r=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-a*c)-n*(s*h-a*l)+o*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*r,S=t*l-o*r,M=t*c-s*r,w=n*l-o*a,T=n*c-s*a,x=o*c-s*l,y=h*v-d*p,A=h*m-f*p,b=h*g-u*p,E=d*m-f*v,L=d*g-u*v,I=f*g-u*m,N=_*I-S*L+M*E+w*b-T*A+x*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/N;return e[0]=(a*I-l*L+c*E)*C,e[1]=(o*L-n*I-s*E)*C,e[2]=(v*x-m*T+g*w)*C,e[3]=(f*T-d*x-u*w)*C,e[4]=(l*b-r*I-c*A)*C,e[5]=(t*I-o*b+s*A)*C,e[6]=(m*M-p*x-g*S)*C,e[7]=(h*x-f*M+u*S)*C,e[8]=(r*L-a*b+c*y)*C,e[9]=(n*b-t*L-s*y)*C,e[10]=(p*T-v*M+g*_)*C,e[11]=(d*M-h*T-u*_)*C,e[12]=(a*A-r*E-l*y)*C,e[13]=(t*E-n*A+o*y)*C,e[14]=(v*S-p*w-m*_)*C,e[15]=(h*w-d*S+f*_)*C,this}scale(e){const t=this.elements,n=e.x,o=e.y,s=e.z;return t[0]*=n,t[4]*=o,t[8]*=s,t[1]*=n,t[5]*=o,t[9]*=s,t[2]*=n,t[6]*=o,t[10]*=s,t[3]*=n,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,o))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),o=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+n,h*l-o*r,0,c*l-o*a,h*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,o,s,r){return this.set(1,n,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,n){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,d=a+a,f=s*c,u=s*h,p=s*d,v=r*h,m=r*d,g=a*d,_=l*c,S=l*h,M=l*d,w=n.x,T=n.y,x=n.z;return o[0]=(1-(v+g))*w,o[1]=(u+M)*w,o[2]=(p-S)*w,o[3]=0,o[4]=(u-M)*T,o[5]=(1-(f+g))*T,o[6]=(m+_)*T,o[7]=0,o[8]=(p+S)*x,o[9]=(m-_)*x,o[10]=(1-(f+v))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,n){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=rs.set(o[0],o[1],o[2]).length();const a=rs.set(o[4],o[5],o[6]).length(),l=rs.set(o[8],o[9],o[10]).length();s<0&&(r=-r),Zn.copy(this);const c=1/r,h=1/a,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,o,s,r,a=ei,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-o),f=(t+e)/(t-e),u=(n+o)/(n-o);let p,v;if(l)p=s/(r-s),v=r*s/(r-s);else if(a===ei)p=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===oo)p=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,o,s,r,a=ei,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-o),f=-(t+e)/(t-e),u=-(n+o)/(n-o);let p,v;if(l)p=1/(r-s),v=r/(r-s);else if(a===ei)p=-2/(r-s),v=-(r+s)/(r-s);else if(a===oo)p=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<16;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Pr.prototype.isMatrix4=!0;let Et=Pr;const rs=new B,Zn=new Et,xd=new B(0,0,0),vd=new B(1,1,1),Ri=new B,Mo=new B,Dn=new B,wc=new Et,Ec=new Fi;class zi{constructor(e=0,t=0,n=0,o=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,o=this._order){return this._x=e,this._y=t,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],d=o[2],f=o[6],u=o[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _d=0;const Tc=new B,as=new Fi,di=new Et,So=new B,Us=new B,Md=new B,Sd=new Fi,Ac=new B(1,0,0),Rc=new B(0,1,0),Cc=new B(0,0,1),Pc={type:"added"},yd={type:"removed"},ls={type:"childadded",child:null},Kr={type:"childremoved",child:null};let Jr=!0,Qr=!0;class Rt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new B,t=new zi,n=new Fi,o=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Et},normalMatrix:{value:new ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Jr,this.matrixWorldAutoUpdate=Qr,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Rc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Rc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Us,So,this.up):di.lookAt(So,Us,this.up),this.quaternion.setFromRotationMatrix(di),o&&(di.extractRotation(o.matrixWorld),as.setFromRotationMatrix(di),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pc),ls.child=e,this.dispatchEvent(ls),ls.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pc),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,o=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*o,s[13]+=n-s[1]*t-s[5]*n-s[9]*o,s[14]+=o-s[2]*t-s[6]*n-s[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),u=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=o,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const o=e.children[n];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qr=e}}Rt.DEFAULT_UP=new B(0,1,0);class Zt extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(o=t.getPose(e.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function $r(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,o=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,o),this}setHSL(e,t,n,o=St.workingColorSpace){if(e=Hl(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=$r(r,s,e+1/3),this.g=$r(r,s,e),this.b=$r(r,s,e-1/3)}return St.colorSpaceToWorking(this,o),this}setStyle(e,t=He){function n(s){s!==void 0&&parseFloat(s)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){const n=vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return St.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=He){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(yn.copy(this),t);const n=yn.r,o=yn.g,s=yn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(o-s)/d+(o<s?6:0);break;case o:l=(s-n)/d+2;break;case s:l=(n-o)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=He){St.workingToColorSpace(yn.copy(this),e);const t=yn.r,n=yn.g,o=yn.b;return e!==He?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Wi),Kn.s===0&&(Kn.h=Wi.h),Wi.s===0&&(Wi.h=Kn.h);const n=$s(Kn.h,Wi.h,t),o=$s(Kn.s,Wi.s,t),s=$s(Kn.l,Wi.l,t);return this.setHSL(n,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*o,this.g=s[1]*t+s[4]*n+s[7]*o,this.b=s[2]*t+s[5]*n+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Se;Se.NAMES=vh;class ql{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new ql(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lc extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jn=new B,pi=new B,ea=new B,mi=new B,cs=new B,us=new B,Dc=new B,ta=new B,na=new B,ia=new B,sa=new Nt,oa=new Nt,ra=new Nt;class Ni{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,o){o.subVectors(n,t),Jn.subVectors(e,t),o.cross(Jn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,n,o,s){Jn.subVectors(o,t),pi.subVectors(n,t),ea.subVectors(e,t);const r=Jn.dot(Jn),a=Jn.dot(pi),l=Jn.dot(ea),c=pi.dot(pi),h=pi.dot(ea),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,p=(r*h-a*l)*f;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,o){return this.getBarycoord(e,t,n,o,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,o,s,r,a,l){return this.getBarycoord(e,t,n,o,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(r,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,o,s,r){return sa.setScalar(0),oa.setScalar(0),ra.setScalar(0),sa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(sa,s.x),r.addScaledVector(oa,s.y),r.addScaledVector(ra,s.z),r}static isFrontFacing(e,t,n,o){return Jn.subVectors(n,t),pi.subVectors(e,t),Jn.cross(pi).dot(o)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,o){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,n,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Jn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,o,s){return Ni.getInterpolation(e,this.a,this.b,this.c,t,n,o,s)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,o=this.b,s=this.c;let r,a;cs.subVectors(o,n),us.subVectors(s,n),ta.subVectors(e,n);const l=cs.dot(ta),c=us.dot(ta);if(l<=0&&c<=0)return t.copy(n);na.subVectors(e,o);const h=cs.dot(na),d=us.dot(na);if(h>=0&&d<=h)return t.copy(o);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(cs,r);ia.subVectors(e,s);const u=cs.dot(ia),p=us.dot(ia);if(p>=0&&u<=p)return t.copy(s);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(us,a);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Dc.subVectors(s,o),a=(d-h)/(d-h+(u-p)),t.copy(o).addScaledVector(Dc,a);const g=1/(m+v+f);return r=v*g,a=f*g,t.copy(n).addScaledVector(cs,r).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class is{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Qn):Qn.fromBufferAttribute(s,r),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Os),bo.subVectors(this.max,Os),hs.subVectors(e.a,Os),fs.subVectors(e.b,Os),ds.subVectors(e.c,Os),!aa(wd,hs,fs,ds,bo)))return!1;Ci.subVectors(fs,hs),Pi.subVectors(ds,fs),Xi.subVectors(hs,ds);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Xi.z,Xi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Xi.z,0,-Xi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Xi.y,Xi.x,0];return aa(t,hs,fs,ds,bo)?(wo.crossVectors(Ci,Pi),t=[wo.x,wo.y,wo.z],aa(t,hs,fs,ds,bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new B,new B,new B,new B,new B,new B,new B,new B],Qn=new B,yo=new is,hs=new B,fs=new B,ds=new B,Ci=new B,Pi=new B,Xi=new B,Os=new B,bo=new B,wo=new B,qi=new B,wd=[1,0,0,0,1,0,0,0,1];function aa(i,e,t,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){qi.fromArray(i,s);const a=o.x*Math.abs(qi.x)+o.y*Math.abs(qi.y)+o.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jt=new B,Eo=new _e;let Ed=0;class Vt extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[n+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gh(e,this.array)}}class _h extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Mh extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Td=new is,Fs=new B,la=new B;class Ls{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);const t=Fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),o=(n-this.radius)*.5;this.center.addScaledVector(Fs,o/n),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(la)),this.expandByPoint(Fs.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ad=0;const Hn=new Et,ca=new Rt,ps=new B,In=new is,zs=new is,ii=new B,To=new B,Ao=new B;class bt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?Mh:_h)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new it(n,3))}else{const n=Math.min(e.length,t.count);for(let o=0;o<n;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,In.min),Ao.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(To.addVectors(In.min,zs.min),Ao.addVectors(In.max,zs.max),In.expandByPoint(To),In.expandByPoint(Ao)):(In.expandByPoint(zs.min),In.expandByPoint(zs.max))}In.getCenter(n);let o=0;for(let s=0,r=e.count;s<r;s++)ii.fromBufferAttribute(e,s),o=Math.max(o,n.distanceToSquared(ii));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ii.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(e,c),ii.add(ps)),o=Math.max(o,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,o=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;const h=new B,d=new B,f=new B,u=new _e,p=new _e,v=new _e,m=new B,g=new B;function _(A,b,E){c[A]=c[b]=c[E]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),u.fromBufferAttribute(s,A),p.fromBufferAttribute(s,b),v.fromBufferAttribute(s,E),d.sub(h),f.sub(h),p.sub(u),v.sub(u);const L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(L),a[A].add(m),a[b].add(m),a[E].add(m),l[A].add(g),l[b].add(g),l[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,b=S.length;A<b;++A){const E=S[A],L=E.start,I=E.count;for(let N=L,C=Math.min(e.count,L+I);N<C;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new B,w=new B,T=new B,x=new B;function y(A){T.fromBufferAttribute(o,A),x.copy(T);const b=a[A];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,b);const L=w.dot(l[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,b=n.count;A<b;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const o=new B,s=new B,r=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,u=e.count;f<u;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(o,s),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),d.subVectors(o,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Vt(f,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(o[l]=h,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const o=e.attributes;for(const c in o){const h=o[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ua=new B,Rd=new B,Cd=new ct;class ai{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,o){return this.normal.set(e,t,n),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const o=ua.subVectors(n,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const o=e.delta(ua),s=this.normal.dot(o);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(o,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cd.getNormalMatrix(e),o=this.coplanarPoint(ua).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Pd=0;class Ds extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Qs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector2&&n&&n.isVector2||o&&o.isEuler&&n&&n.isEuler||o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const o=t.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xi=new B,ha=new B,Ro=new B,Co=new B;class Ir{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,o){ha.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(ha);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),h=Math.abs(1-r*r);let d,f,u,p;if(h>0)if(d=r*l-a,f=r*a-l,p=s*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(ha).addScaledVector(Ro,f),u}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),o=xi.dot(xi)-n*n,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,o,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,o,s){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-r.x,f=e.y-r.y,u=e.z-r.z,p=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=n.x-r.x,_=n.y-r.y,S=n.z-r.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let x,y,A,b,E,L,I,N,C,D,P,F;if(M>=w&&M>=T?(A=l,L=d,C=p,F=g,l>=0?(x=c,y=h,b=f,E=u,I=v,N=m,D=_,P=S):(x=h,y=c,b=u,E=f,I=m,N=v,D=S,P=_)):w>=T?(A=c,L=f,C=v,F=_,c>=0?(x=h,y=l,b=u,E=d,I=m,N=p,D=S,P=g):(x=l,y=h,b=d,E=u,I=p,N=m,D=g,P=S)):(A=h,L=u,C=m,F=S,h>=0?(x=l,y=c,b=d,E=f,I=p,N=v,D=g,P=_):(x=c,y=l,b=f,E=d,I=v,N=p,D=_,P=g)),A===0)return null;const z=x/A,V=y/A,Y=1/A,X=b-z*L,fe=E-V*L,q=I-z*C,re=N-V*C,K=D-z*F,me=P-V*F,ce=K*re-me*q,ge=X*me-fe*K,Xe=q*fe-re*X;if(o){if(ce<0||ge<0||Xe<0)return null}else if((ce<0||ge<0||Xe<0)&&(ce>0||ge>0||Xe>0))return null;const Re=ce+ge+Xe;if(Re===0)return null;const Be=Y*(ce*L+ge*C+Xe*F);return(Re>0?Be<0:Be>0)?null:this.at(Be/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gi extends Ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ic=new Et,Yi=new Ir,Po=new Ls,Nc=new B,Lo=new B,Do=new B,Io=new B,Uc=new B,Oc=new B,Fc=new B,No=new _e,Uo=new _e,Oo=new _e,fa=new Nt,Fo=new Nt,zc=new B,zo=new B;class Ve extends Rt{constructor(e=new bt,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const o=this.geometry,s=o.attributes[e],r=o.morphAttributes[e],a=o.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){Fo.setScalar(0);for(let c=0,h=r.length;c<h;c++){const d=l[c];d!==0&&(fa.fromBufferAttribute(r[c],t),a?Fo.addScaledVector(fa,d):Fo.addScaledVector(fa.sub(n),d))}n.add(Fo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(Po.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Po,Nc)===null||Yi.origin.distanceToSquared(Nc)>(e.far-e.near)**2))&&(Ic.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=r[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,w=S;M<w;M+=3){const T=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);o=Bo(this,g,e,n,c,h,d,T,x,y),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);o=Bo(this,r,e,n,c,h,d,_,S,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=r[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,w=S;M<w;M+=3){const T=M,x=M+1,y=M+2;o=Bo(this,g,e,n,c,h,d,T,x,y),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const _=m,S=m+1,M=m+2;o=Bo(this,r,e,n,c,h,d,_,S,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Ld(i,e,t,n,o,s,r,a){let l;if(e.side===An?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,e.side===Ui,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:i}}function Bo(i,e,t,n,o,s,r,a,l,c){i.getVertexAttribute("position",a,Lo),i.getVertexAttribute("position",l,Do),i.getVertexAttribute("position",c,Io);const h=Ld(i,e,t,n,Lo,Do,Io,zc);if(h){const d=new B;Ni.getBarycoord(zc,Lo,Do,Io,d),o&&(i.getVertexAttribute("uv",a,No),i.getVertexAttribute("uv",l,Uo),i.getVertexAttribute("uv",c,Oo),h.uv=new _e().addScaledVector(No,d.x).addScaledVector(Uo,d.y).addScaledVector(Oo,d.z)),s&&(i.getVertexAttribute("uv1",a,No),i.getVertexAttribute("uv1",l,Uo),i.getVertexAttribute("uv1",c,Oo),h.uv1=new _e().addScaledVector(No,d.x).addScaledVector(Uo,d.y).addScaledVector(Oo,d.z)),r&&(i.getVertexAttribute("normal",a,Uc),i.getVertexAttribute("normal",l,Oc),i.getVertexAttribute("normal",c,Fc),h.normal=new B().addScaledVector(Uc,d.x).addScaledVector(Oc,d.y).addScaledVector(Fc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new B,materialIndex:0};Ni.getNormal(Lo,Do,Io,f.normal),h.face=f,h.barycoord=d}return h}class Sh extends un{constructor(e=null,t=1,n=1,o,s,r,a,l,c=kt,h=kt,d,f){super(null,r,a,l,c,h,o,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bc extends Vt{constructor(e,t,n,o=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new Et,Gc=new Et,Go=[],kc=new is,Dd=new Et,Bs=new Ve,Gs=new Ls;class Bt extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Dd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),kc.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Gs.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(e,t){const n=this.matrixWorld,o=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,ms),Gc.multiplyMatrices(n,ms),Bs.matrixWorld=Gc,Bs.raycast(e,Go);for(let r=0,a=Go.length;r<a;r++){const l=Go[r];l.instanceId=s,l.object=this,t.push(l)}Go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sh(new Float32Array(o*this.count),o,this.count,Dr,On));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Zi=new Ls,Id=new _e(.5,.5),ko=new B;class lo{constructor(e=new ai,t=new ai,n=new ai,o=new ai,s=new ai,r=new ai){this.planes=[e,t,n,o,s,r]}set(e,t,n,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const o=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],v=s[9],m=s[10],g=s[11],_=s[12],S=s[13],M=s[14],w=s[15];if(o[0].setComponents(c-r,u-h,g-p,w-_).normalize(),o[1].setComponents(c+r,u+h,g+p,w+_).normalize(),o[2].setComponents(c+a,u+d,g+v,w+S).normalize(),o[3].setComponents(c-a,u-d,g-v,w-S).normalize(),n)o[4].setComponents(l,f,m,M).normalize(),o[5].setComponents(c-l,u-f,g-m,w-M).normalize();else if(o[4].setComponents(c-l,u-f,g-m,w-M).normalize(),t===ei)o[5].setComponents(c+l,u+f,g+m,w+M).normalize();else if(t===oo)o[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=Id.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,n=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const o=t[n];if(ko.x=o.normal.x>0?e.max.x:e.min.x,ko.y=o.normal.y>0?e.max.y:e.min.y,ko.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hc=new Et;class Yl{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let o=0;o<t.length;o++){const s=t[o];Hc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[o]===void 0&&(n[o]=new lo),n[o].setFromProjectionMatrix(Hc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new lo),t[o].copy(n[o]);return this._count=e._count,this}clone(){return new Yl().copy(this)}}class yh extends Ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yr=new B,br=new B,Vc=new Et,ks=new Ir,Ho=new Ls,da=new B,Wc=new B;class Nd extends Rt{constructor(e=new bt,t=new yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let o=1,s=t.count;o<s;o++)yr.fromBufferAttribute(t,o-1),br.fromBufferAttribute(t,o),n[o]=n[o-1],n[o]+=yr.distanceTo(br);e.setAttribute("lineDistance",new it(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(o),Ho.radius+=s,e.ray.intersectsSphere(Ho)===!1)return;Vc.copy(o).invert(),ks.copy(e.ray).applyMatrix4(Vc);const a=s/o.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=u,m=p-1;v<m;v+=c){const g=h.getX(v),_=h.getX(v+1),S=Vo(this,e,ks,l,g,_,v);S&&t.push(S)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(u),g=Vo(this,e,ks,l,v,m,p-1);g&&t.push(g)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=u,m=p-1;v<m;v+=c){const g=Vo(this,e,ks,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Vo(this,e,ks,l,p-1,u,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Vo(i,e,t,n,o,s,r){const a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,o),br.fromBufferAttribute(a,s),t.distanceSqToSegment(yr,br,da,Wc)>n)return;da.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(da);if(!(c<e.near||c>e.far))return{distance:c,point:Wc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class bh extends un{constructor(e=[],t=Oi,n,o,s,r,a,l,c,h){super(e,t,n,o,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zn extends un{constructor(e,t,n,o,s,r,a,l,c){super(e,t,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi extends un{constructor(e,t,n=hi,o,s,r,a=kt,l=kt,c,h=wi,d=1){if(h!==wi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,o,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wh extends yi{constructor(e,t=hi,n=Oi,o,s,r=kt,a=kt,l,c=wi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,o,s,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eh extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ht extends bt{constructor(e=1,t=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,o,r,2),p("x","z","y",1,-1,e,n,-t,o,r,3),p("x","y","z",1,-1,e,t,n,o,s,4),p("x","y","z",-1,-1,e,t,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function p(v,m,g,_,S,M,w,T,x,y,A){const b=M/x,E=w/y,L=M/2,I=w/2,N=T/2,C=x+1,D=y+1;let P=0,F=0;const z=new B;for(let V=0;V<D;V++){const Y=V*E-I;for(let X=0;X<C;X++){const fe=X*b-L;z[v]=fe*_,z[m]=Y*S,z[g]=N,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[g]=T>0?1:-1,h.push(z.x,z.y,z.z),d.push(X/x),d.push(1-V/y),P+=1}}for(let V=0;V<y;V++)for(let Y=0;Y<x;Y++){const X=f+Y+C*V,fe=f+Y+C*(V+1),q=f+(Y+1)+C*(V+1),re=f+(Y+1)+C*V;l.push(X,fe,re),l.push(fe,q,re),F+=6}a.addGroup(u,F,A),u+=F,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zl extends bt{constructor(e=1,t=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:o},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new B,h=new _e;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const u=n+d/t*o;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rt extends bt{constructor(e=1,t=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const h=[],d=[],f=[],u=[];let p=0;const v=[],m=n/2;let g=0;_(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function _(){const M=new B,w=new B;let T=0;const x=(t-e)/n;for(let y=0;y<=s;y++){const A=[],b=y/s,E=b*(t-e)+e;for(let L=0;L<=o;L++){const I=L/o,N=I*l+a,C=Math.sin(N),D=Math.cos(N);w.x=E*C,w.y=-b*n+m,w.z=E*D,d.push(w.x,w.y,w.z),M.set(C,x,D).normalize(),f.push(M.x,M.y,M.z),u.push(I,1-b),A.push(p++)}v.push(A)}for(let y=0;y<o;y++)for(let A=0;A<s;A++){const b=v[A][y],E=v[A+1][y],L=v[A+1][y+1],I=v[A][y+1];(e>0||A!==0)&&(h.push(b,E,I),T+=3),(t>0||A!==s-1)&&(h.push(E,L,I),T+=3)}c.addGroup(g,T,0),g+=T}function S(M){const w=p,T=new _e,x=new B;let y=0;const A=M===!0?e:t,b=M===!0?1:-1;for(let L=1;L<=o;L++)d.push(0,m*b,0),f.push(0,b,0),u.push(.5,.5),p++;const E=p;for(let L=0;L<=o;L++){const N=L/o*l+a,C=Math.cos(N),D=Math.sin(N);x.x=A*D,x.y=m*b,x.z=A*C,d.push(x.x,x.y,x.z),f.push(0,b,0),T.x=C*.5+.5,T.y=D*.5*b+.5,u.push(T.x,T.y),p++}for(let L=0;L<o;L++){const I=w+L,N=E+L;M===!0?h.push(N,N+1,I):h.push(N+1,N,I),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xn extends rt{constructor(e=1,t=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new xn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nr extends bt{constructor(e=[],t=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:o};const s=[],r=[];a(o),c(n),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new B,M=new B,w=new B;for(let T=0;T<t.length;T+=3)u(t[T+0],S),u(t[T+1],M),u(t[T+2],w),l(S,M,w,_)}function l(_,S,M,w){const T=w+1,x=[];for(let y=0;y<=T;y++){x[y]=[];const A=_.clone().lerp(M,y/T),b=S.clone().lerp(M,y/T),E=T-y;for(let L=0;L<=E;L++)L===0&&y===T?x[y][L]=A:x[y][L]=A.clone().lerp(b,L/E)}for(let y=0;y<T;y++)for(let A=0;A<2*(T-y)-1;A++){const b=Math.floor(A/2);A%2===0?(f(x[y][b+1]),f(x[y+1][b]),f(x[y][b])):(f(x[y][b+1]),f(x[y+1][b+1]),f(x[y+1][b]))}}function c(_){const S=new B;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(_),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){const _=new B;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];const M=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;r.push(M,1-w)}p(),d()}function d(){for(let _=0;_<r.length;_+=6){const S=r[_+0],M=r[_+2],w=r[_+4],T=Math.max(S,M,w),x=Math.min(S,M,w);T>.9&&x<.1&&(S<.2&&(r[_+0]+=1),M<.2&&(r[_+2]+=1),w<.2&&(r[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function u(_,S){const M=_*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){const _=new B,S=new B,M=new B,w=new B,T=new _e,x=new _e,y=new _e;for(let A=0,b=0;A<s.length;A+=9,b+=6){_.set(s[A+0],s[A+1],s[A+2]),S.set(s[A+3],s[A+4],s[A+5]),M.set(s[A+6],s[A+7],s[A+8]),T.set(r[b+0],r[b+1]),x.set(r[b+2],r[b+3]),y.set(r[b+4],r[b+5]),w.copy(_).add(S).add(M).divideScalar(3);const E=m(w);v(T,b+0,_,E),v(x,b+2,S,E),v(y,b+4,M,E)}}function v(_,S,M,w){w<0&&_.x===1&&(r[S]=_.x-1),M.x===0&&M.z===0&&(r[S]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.vertices,e.indices,e.radius,e.detail)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,o=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(o),t.push(s),o=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let o=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,u=(r-h)/f;return(o+u)/(s-1)}getTangent(e,t){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=t||(r.isVector2?new _e:new B);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new B,o=[],s=[],r=[],a=new B,l=new Et;for(let u=0;u<=e;u++){const p=u/e;o[u]=this.getTangentAt(p,new B)}s[0]=new B,r[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(o[0].x),d=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(o[u-1],o[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ft(o[u-1].dot(o[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(o[u],s[u])}if(t===!0){let u=Math.acos(ft(s[0].dot(s[e]),-1,1));u/=e,o[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(o[p],u*p)),r[p].crossVectors(o[p],s[p])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Kl extends fi{constructor(e=0,t=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){const n=t,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ud extends Kl{constructor(e,t,n,o,s,r){super(e,t,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let i=0,e=0,t=0,n=0;function o(s,r,a,l){i=s,e=a,t=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,d){let f=(r-s)/c-(a-s)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+d)+(l-a)/d;f*=h,u*=h,o(r,a,f,u)},calc:function(s){const r=s*s,a=r*s;return i+e*s+t*r+n*a}}}const Xc=new B,qc=new B,pa=new Jl,ma=new Jl,ga=new Jl;class Od extends fi{constructor(e=[],t=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=o}getPoint(e,t=new B){const n=t,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%s]:(qc.subVectors(o[0],o[1]).add(o[0]),c=qc);const d=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(Xc.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),pa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,v,m),ma.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,v,m),ga.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ma.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ga.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(pa.calc(l),ma.calc(l),ga.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new B().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yc(i,e,t,n,o){const s=(n-e)*.5,r=(o-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*a+s*i+t}function Fd(i,e){const t=1-i;return t*t*e}function zd(i,e){return 2*(1-i)*i*e}function Bd(i,e){return i*i*e}function eo(i,e,t,n){return Fd(i,e)+zd(i,t)+Bd(i,n)}function Gd(i,e){const t=1-i;return t*t*t*e}function kd(i,e){const t=1-i;return 3*t*t*i*e}function Hd(i,e){return 3*(1-i)*i*i*e}function Vd(i,e){return i*i*i*e}function to(i,e,t,n,o){return Gd(i,e)+kd(i,t)+Hd(i,n)+Vd(i,o)}class Th extends fi{constructor(e=new _e,t=new _e,n=new _e,o=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new _e){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(to(e,o.x,s.x,r.x,a.x),to(e,o.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wd extends fi{constructor(e=new B,t=new B,n=new B,o=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new B){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(to(e,o.x,s.x,r.x,a.x),to(e,o.y,s.y,r.y,a.y),to(e,o.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ah extends fi{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xd extends fi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends fi{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(eo(e,o.x,s.x,r.x),eo(e,o.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qd extends fi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(eo(e,o.x,s.x,r.x),eo(e,o.y,s.y,r.y),eo(e,o.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ch extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,o=this.points,s=(o.length-1)*e,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],d=o[r>o.length-3?o.length-1:r+2];return n.set(Yc(a,l.x,c.x,h.x,d.x),Yc(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new _e().fromArray(o))}return this}}var pl=Object.freeze({__proto__:null,ArcCurve:Ud,CatmullRomCurve3:Od,CubicBezierCurve:Th,CubicBezierCurve3:Wd,EllipseCurve:Kl,LineCurve:Ah,LineCurve3:Xd,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:qd,SplineCurve:Ch});class Yd extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,o=this.curves.length;n<o;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(new pl[o.type]().fromJSON(o))}return this.cacheLengths=null,this}}class ml extends Yd{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ah(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,o){const s=new Rh(this.currentPoint.clone(),new _e(e,t),new _e(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(e,t,n,o,s,r){const a=new Th(this.currentPoint.clone(),new _e(e,t),new _e(n,o),new _e(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ch(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,o,s,r),this}absarc(e,t,n,o,s,r){return this.absellipse(e,t,n,n,o,s,r),this}ellipse(e,t,n,o,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,o,s,r,a,l),this}absellipse(e,t,n,o,s,r,a,l){const c=new Kl(e,t,n,o,s,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fn extends ml{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,o=this.holes.length;n<o;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(new ml().fromJSON(o))}return this}}function Zd(i,e,t=2){const n=e&&e.length,o=n?e[0]*t:i.length;let s=Ph(i,0,o,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=$d(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let f=t;f<o;f+=t){const u=i[f],p=i[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return co(s,r,t,a,l,c,0),r}function Ph(i,e,t,n,o){let s;if(o===up(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=Zc(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Zc(r/n|0,i[r],i[r+1],s);return s&&Ts(s,s.next)&&(ho(s),s=s.next),s}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,o,s,r){if(!i)return;!r&&s&&sp(i,n,o,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Jd(i,n,o,s):Kd(i)){e.push(l.i,i.i,c.i),ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Qd(es(i),e),co(i,e,t,n,o,s,2)):r===2&&jd(i,e,t,n,o,s):co(es(i),e,t,n,o,s,1);break}}}function Kd(i){const e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;const o=e.x,s=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(o,s,r),d=Math.min(a,l,c),f=Math.max(o,s,r),u=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&qs(o,a,s,l,r,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jd(i,e,t,n){const o=i.prev,s=i,r=i.next;if(Wt(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,h=o.y,d=s.y,f=r.y,u=Math.min(a,l,c),p=Math.min(h,d,f),v=Math.max(a,l,c),m=Math.max(h,d,f),g=gl(u,p,e,t,n),_=gl(v,m,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=_;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==o&&S!==r&&qs(a,h,l,d,c,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=v&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&qs(a,h,l,d,c,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==o&&S!==r&&qs(a,h,l,d,c,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=v&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&qs(a,h,l,d,c,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qd(i,e){let t=i;do{const n=t.prev,o=t.next.next;!Ts(n,o)&&Dh(n,t,t.next,o)&&uo(n,o)&&uo(o,n)&&(e.push(n.i,t.i,o.i),ho(t),ho(t.next),t=i=o),t=t.next}while(t!==i);return es(t)}function jd(i,e,t,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ap(r,a)){let l=Ih(r,a);r=es(r,r.next),l=es(l,l.next),co(r,e,t,n,o,s,0),co(l,e,t,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function $d(i,e,t,n){const o=[];for(let s=0,r=e.length;s<r;s++){const a=e[s]*n,l=s<r-1?e[s+1]*n:i.length,c=Ph(i,a,l,n,!1);c===c.next&&(c.steiner=!0),o.push(rp(c))}o.sort(ep);for(let s=0;s<o.length;s++)t=tp(o[s],t);return t}function ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=n-o}return t}function tp(i,e){const t=np(i,e);if(!t)return e;const n=Ih(t,i);return es(n,n.next),es(t,t.next)}function np(i,e){let t=e;const n=i.x,o=i.y;let s=-1/0,r;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lh(o<c?n:s,o,l,c,o<c?s:n,o,t.x,t.y)){const d=Math.abs(o-t.y)/(n-t.x);uo(t,i)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&ip(r,t)))&&(r=t,h=d)}t=t.next}while(t!==a);return r}function ip(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function sp(i,e,t,n){let o=i;do o.z===0&&(o.z=gl(o.x,o.y,e,t,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,op(o)}function op(i){let e,t=1;do{let n=i,o;i=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let c=0;c<t&&(a++,r=r.nextZ,!!r);c++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(o=n,n=n.nextZ,a--):(o=r,r=r.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=r}s.nextZ=null,t*=2}while(e>1);return i}function gl(i,e,t,n,o){return i=(i-t)*o|0,e=(e-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lh(i,e,t,n,o,s,r,a){return(o-r)*(e-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(o-r)*(n-a)}function qs(i,e,t,n,o,s,r,a){return!(i===r&&e===a)&&Lh(i,e,t,n,o,s,r,a)}function ap(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lp(i,e)&&(uo(i,e)&&uo(e,i)&&cp(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Ts(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function Dh(i,e,t,n){const o=Xo(Wt(i,e,t)),s=Xo(Wt(i,e,n)),r=Xo(Wt(t,n,i)),a=Xo(Wt(t,n,e));return!!(o!==s&&r!==a||o===0&&Wo(i,t,e)||s===0&&Wo(i,n,e)||r===0&&Wo(t,i,n)||a===0&&Wo(t,e,n))}function Wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xo(i){return i>0?1:i<0?-1:0}function lp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function cp(i,e){let t=i,n=!1;const o=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ih(i,e){const t=xl(i.i,i.x,i.y),n=xl(e.i,e.x,e.y),o=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Zc(i,e,t,n){const o=xl(i,e,t);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function up(i,e,t,n){let o=0;for(let s=e,r=t-n;s<t;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class hp{static triangulate(e,t,n=2){return Zd(e,t,n)}}class _i{static area(e){const t=e.length;let n=0;for(let o=t-1,s=0;s<t;o=s++)n+=e[o].x*e[s].y-e[s].x*e[o].y;return n*.5}static isClockWise(e){return _i.area(e)<0}static triangulateShape(e,t){const n=[],o=[],s=[];Kc(e),Jc(n,e);let r=e.length;t.forEach(Kc);for(let l=0;l<t.length;l++)o.push(r),r+=t[l].length,Jc(n,t[l]);const a=hp.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Kc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Xn extends bt{constructor(e=new Fn([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,o=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:fp;let S,M=!1,w,T,x,y;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;const H=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,H),T=new B,x=new B,y=new B}f||(m=0,u=0,p=0,v=0);const A=a.extractPoints(c);let b=A.shape;const E=A.holes;!_i.isClockWise(b)&&(b=b.reverse());for(let H=0,Z=E.length;H<Z;H++){const ie=E[H];_i.isClockWise(ie)&&(E[H]=ie.reverse())}function I(H){const ie=10000000000000001e-36;let de=H[0];for(let ue=1;ue<=H.length;ue++){const De=ue%H.length,Ae=H[De],Ke=Ae.x-de.x,Ne=Ae.y-de.y,Ye=Ke*Ke+Ne*Ne,G=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(de.x),Math.abs(de.y)),Te=ie*G*G;if(Ye<=Te){H.splice(De,1),ue--;continue}de=Ae}}I(b),E.forEach(I);const N=E.length,C=b;for(let H=0;H<N;H++){const Z=E[H];b=b.concat(Z)}function D(H,Z,ie){return Z||At("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(Z,ie)}const P=b.length;function F(H,Z,ie){let de,ue,De;const Ae=H.x-Z.x,Ke=H.y-Z.y,Ne=ie.x-H.x,Ye=ie.y-H.y,G=Ae*Ae+Ke*Ke,Te=Ae*Ye-Ke*Ne;if(Math.abs(Te)>Number.EPSILON){const pe=Math.sqrt(G),Ie=Math.sqrt(Ne*Ne+Ye*Ye),se=Z.x-Ke/pe,ze=Z.y+Ae/pe,Ee=ie.x-Ye/Ie,Ue=ie.y+Ne/Ie,O=((Ee-se)*Ye-(Ue-ze)*Ne)/(Ae*Ye-Ke*Ne);de=se+Ae*O-H.x,ue=ze+Ke*O-H.y;const R=de*de+ue*ue;if(R<=2)return new _e(de,ue);De=Math.sqrt(R/2)}else{let pe=!1;Ae>Number.EPSILON?Ne>Number.EPSILON&&(pe=!0):Ae<-Number.EPSILON?Ne<-Number.EPSILON&&(pe=!0):Math.sign(Ke)===Math.sign(Ye)&&(pe=!0),pe?(de=-Ke,ue=Ae,De=Math.sqrt(G)):(de=Ae,ue=Ke,De=Math.sqrt(G/2))}return new _e(de/De,ue/De)}const z=[];for(let H=0,Z=C.length,ie=Z-1,de=H+1;H<Z;H++,ie++,de++)ie===Z&&(ie=0),de===Z&&(de=0),z[H]=F(C[H],C[ie],C[de]);const V=[];let Y,X=z.concat();for(let H=0,Z=N;H<Z;H++){const ie=E[H];Y=[];for(let de=0,ue=ie.length,De=ue-1,Ae=de+1;de<ue;de++,De++,Ae++)De===ue&&(De=0),Ae===ue&&(Ae=0),Y[de]=F(ie[de],ie[De],ie[Ae]);V.push(Y),X=X.concat(Y)}let fe;if(m===0)fe=_i.triangulateShape(C,E);else{const H=[],Z=[];for(let ie=0;ie<m;ie++){const de=ie/m,ue=u*Math.cos(de*Math.PI/2),De=p*Math.sin(de*Math.PI/2)+v;for(let Ae=0,Ke=C.length;Ae<Ke;Ae++){const Ne=D(C[Ae],z[Ae],De);ge(Ne.x,Ne.y,-ue),de===0&&H.push(Ne)}for(let Ae=0,Ke=N;Ae<Ke;Ae++){const Ne=E[Ae];Y=V[Ae];const Ye=[];for(let G=0,Te=Ne.length;G<Te;G++){const pe=D(Ne[G],Y[G],De);ge(pe.x,pe.y,-ue),de===0&&Ye.push(pe)}de===0&&Z.push(Ye)}}fe=_i.triangulateShape(H,Z)}const q=fe.length,re=p+v;for(let H=0;H<P;H++){const Z=f?D(b[H],X[H],re):b[H];M?(x.copy(w.normals[0]).multiplyScalar(Z.x),T.copy(w.binormals[0]).multiplyScalar(Z.y),y.copy(S[0]).add(x).add(T),ge(y.x,y.y,y.z)):ge(Z.x,Z.y,0)}for(let H=1;H<=h;H++)for(let Z=0;Z<P;Z++){const ie=f?D(b[Z],X[Z],re):b[Z];M?(x.copy(w.normals[H]).multiplyScalar(ie.x),T.copy(w.binormals[H]).multiplyScalar(ie.y),y.copy(S[H]).add(x).add(T),ge(y.x,y.y,y.z)):ge(ie.x,ie.y,d/h*H)}for(let H=m-1;H>=0;H--){const Z=H/m,ie=u*Math.cos(Z*Math.PI/2),de=p*Math.sin(Z*Math.PI/2)+v;for(let ue=0,De=C.length;ue<De;ue++){const Ae=D(C[ue],z[ue],de);ge(Ae.x,Ae.y,d+ie)}for(let ue=0,De=E.length;ue<De;ue++){const Ae=E[ue];Y=V[ue];for(let Ke=0,Ne=Ae.length;Ke<Ne;Ke++){const Ye=D(Ae[Ke],Y[Ke],de);M?ge(Ye.x,Ye.y+S[h-1].y,S[h-1].x+ie):ge(Ye.x,Ye.y,d+ie)}}}K(),me();function K(){const H=o.length/3;if(f){let Z=0,ie=P*Z;for(let de=0;de<q;de++){const ue=fe[de];Xe(ue[2]+ie,ue[1]+ie,ue[0]+ie)}Z=h+m*2,ie=P*Z;for(let de=0;de<q;de++){const ue=fe[de];Xe(ue[0]+ie,ue[1]+ie,ue[2]+ie)}}else{for(let Z=0;Z<q;Z++){const ie=fe[Z];Xe(ie[2],ie[1],ie[0])}for(let Z=0;Z<q;Z++){const ie=fe[Z];Xe(ie[0]+P*h,ie[1]+P*h,ie[2]+P*h)}}n.addGroup(H,o.length/3-H,0)}function me(){const H=o.length/3;let Z=0;ce(C,Z),Z+=C.length;for(let ie=0,de=E.length;ie<de;ie++){const ue=E[ie];ce(ue,Z),Z+=ue.length}n.addGroup(H,o.length/3-H,1)}function ce(H,Z){let ie=H.length;for(;--ie>=0;){const de=ie;let ue=ie-1;ue<0&&(ue=H.length-1);for(let De=0,Ae=h+m*2;De<Ae;De++){const Ke=P*De,Ne=P*(De+1),Ye=Z+de+Ke,G=Z+ue+Ke,Te=Z+ue+Ne,pe=Z+de+Ne;Re(Ye,G,Te,pe)}}}function ge(H,Z,ie){l.push(H),l.push(Z),l.push(ie)}function Xe(H,Z,ie){Be(H),Be(Z),Be(ie);const de=o.length/3,ue=_.generateTopUV(n,o,de-3,de-2,de-1);Q(ue[0]),Q(ue[1]),Q(ue[2])}function Re(H,Z,ie,de){Be(H),Be(Z),Be(de),Be(Z),Be(ie),Be(de);const ue=o.length/3,De=_.generateSideWallUV(n,o,ue-6,ue-3,ue-2,ue-1);Q(De[0]),Q(De[1]),Q(De[3]),Q(De[1]),Q(De[2]),Q(De[3])}function Be(H){o.push(l[H*3+0]),o.push(l[H*3+1]),o.push(l[H*3+2])}function Q(H){s.push(H.x),s.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dp(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new pl[o.type]().fromJSON(o)),new Xn(n,e.options)}}const fp={generateTopUV:function(i,e,t,n,o){const s=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[o*3],h=e[o*3+1];return[new _e(s,r),new _e(a,l),new _e(c,h)]},generateSideWallUV:function(i,e,t,n,o,s){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[o*3],u=e[o*3+1],p=e[o*3+2],v=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new _e(r,1-l),new _e(c,1-d),new _e(f,1-p),new _e(v,1-g)]:[new _e(a,1-l),new _e(h,1-d),new _e(u,1-p),new _e(m,1-g)]}};function dp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bn extends Nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bn(e.radius,e.detail)}}class Ei extends bt{constructor(e=1,t=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(o),c=a+1,h=l+1,d=e/a,f=t/l,u=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*f-r;for(let S=0;S<c;S++){const M=S*d-s;p.push(M,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const S=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),T=_+1+c*g;u.push(S,M,T),u.push(M,w,T)}this.setIndex(u),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ql extends bt{constructor(e=.5,t=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],h=[];let d=e;const f=(t-e)/o,u=new B,p=new _e;for(let v=0;v<=o;v++){for(let m=0;m<=n;m++){const g=s+m/n*r;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,h.push(p.x,p.y)}d+=f}for(let v=0;v<o;v++){const m=v*(n+1);for(let g=0;g<n;g++){const _=g+m,S=_,M=_+n+1,w=_+n+2,T=_+1;a.push(S,M,T),a.push(M,w,T)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ur extends bt{constructor(e=new Fn([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(s,3)),this.setAttribute("uv",new it(r,2));function c(h){const d=o.length/3,f=h.extractPoints(t);let u=f.shape;const p=f.holes;_i.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const _=p[m];_i.isClockWise(_)===!0&&(p[m]=_.reverse())}const v=_i.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const _=p[m];u=u.concat(_)}for(let m=0,g=u.length;m<g;m++){const _=u[m];o.push(_.x,_.y,0),s.push(0,0,1),r.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){const _=v[m],S=_[0]+d,M=_[1]+d,w=_[2]+d;n.push(S,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return pp(t,e)}static fromJSON(e,t){const n=[];for(let o=0,s=e.shapes.length;o<s;o++){const r=t[e.shapes[o]];n.push(r)}return new Ur(n,e.curveSegments)}}function pp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}class ts extends bt{constructor(e=1,t=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new B,f=new B,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],S=g/n,M=r+S*a,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w);let x=0;g===0&&r===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const A=y/t,b=o+A*s;d.x=-T*Math.cos(b),d.y=w,d.z=T*Math.sin(b),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const S=h[g][_+1],M=h[g][_],w=h[g+1][_],T=h[g+1][_+1];(g!==0||r>0)&&u.push(S,M,T),(g!==n-1||l<Math.PI)&&u.push(M,w,T)}this.setIndex(u),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jl extends Nr{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,o,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jl(e.radius,e.detail)}}class ys extends bt{constructor(e=1,t=.4,n=12,o=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:o,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),o=Math.floor(o);const l=[],c=[],h=[],d=[],f=new B,u=new B,p=new B;for(let v=0;v<=n;v++){const m=r+v/n*a;for(let g=0;g<=o;g++){const _=g/o*s;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/o),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=o;m++){const g=(o+1)*v+m-1,_=(o+1)*(v-1)+m-1,S=(o+1)*(v-1)+m,M=(o+1)*v+m;l.push(g,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const o=i[t][n];if(Qc(o))o.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=o.clone();else if(Array.isArray(o))if(Qc(o[0])){const s=[];for(let r=0,a=o.length;r<a;r++)s[r]=o[r].clone();e[t][n]=s}else e[t][n]=o.slice();else e[t][n]=o}}return e}function Tn(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const o in n)e[o]=n[o]}return e}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const ti={clone:As,merge:Tn};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const o=e.uniforms[n];switch(this.uniforms[n]={},o.type){case"t":this.uniforms[n].value=t[o.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(o.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(o.value);break;case"v3":this.uniforms[n].value=new B().fromArray(o.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(o.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(o.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(o.value);break;default:this.uniforms[n].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Uh extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends Ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oh extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vp extends Ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _p extends Ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Mp{constructor(e,t,n){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sp=new Mp;class $l{constructor(e){this.manager=e!==void 0?e:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(o,s){n.load(e,o,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";const gs=new WeakMap;class yp extends $l{constructor(e){super(e)}load(e,t,n,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=xa.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=gs.get(r);d===void 0&&(d=[],gs.set(r,d)),d.push({onLoad:t,onError:o})}return r}const a=ro("img");function l(){h(),t&&t(this);const d=gs.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}gs.delete(this),s.manager.itemEnd(e)}function c(d){h(),o&&o(d),xa.remove(`image:${e}`);const f=gs.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onError&&p.onError(d)}gs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xa.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class bp extends $l{constructor(e){super(e)}load(e,t,n,o){const s=new un,r=new yp(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,o),s}}class Fh extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class wp extends Fh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const va=new Et,$c=new B,eu=new B;class Ep{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$c.setFromMatrixPosition(e.matrixWorld),t.position.copy($c),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,o){va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(va,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=o?o.z/s.x:1,a=o?o.w/s.y:1,l=o?o.x/s.x:0,c=o?o.y/s.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qo=new B,Yo=new Fi,si=new B;class zh extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Yo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const o=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qo,Yo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,si.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Li=new B,tu=new _e,nu=new _e;class Vn extends zh{constructor(e=50,t=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Or extends zh{constructor(e=-1,t=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tp extends Ep{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ap extends Fh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const xs=-90,vs=1;class ec extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Vn(xs,vs,e,t);o.layers=this.layers,this.add(o);const s=new Vn(xs,vs,e,t);s.layers=this.layers,this.add(s);const r=new Vn(xs,vs,e,t);r.layers=this.layers,this.add(r);const a=new Vn(xs,vs,e,t);a.layers=this.layers,this.add(a);const l=new Vn(xs,vs,e,t);l.layers=this.layers,this.add(l);const c=new Vn(xs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,o),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Rp extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Cp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Pp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Pp(){this._document.hidden===!1&&this.reset()}const iu=new Et;class Lp{constructor(e,t,n=0,o=1/0){this.ray=new Ir(e,t),this.near=n,this.far=o,this.camera=null,this.layers=new Xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,n=[]){return vl(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let o=0,s=e.length;o<s;o++)vl(e[o],this,n,t);return n.sort(su),n}}function su(i,e){return i.distance-e.distance}function vl(i,e,t,n){let o=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)vl(s[r],e,t,!0)}}class Dp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,at("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class ou{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends Bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ru(i,e,t,n){const o=Np(n);switch(t){case ch:return i*e;case Dr:return i*e/o.components*o.byteLength;case Bl:return i*e/o.components*o.byteLength;case $i:return i*e*2/o.components*o.byteLength;case Gl:return i*e*2/o.components*o.byteLength;case uh:return i*e*3/o.components*o.byteLength;case ci:return i*e*4/o.components*o.byteLength;case kl:return i*e*4/o.components*o.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ha:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case xr:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vr:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case Un:case oh:return{byteLength:1,components:1};case so:case rh:case tn:return{byteLength:2,components:1};case Fl:case zl:return{byteLength:2,components:4};case hi:case Ol:case On:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);function Bh(){let i=null,e=!1,t=null,n=null;function o(s,r){n=i.requestAnimationFrame(o),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(o),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Up(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(o);let u=0;for(let p=1;p<f.length;p++){const v=f[u],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,f[u]=m)}f.length=u+1;for(let p=0,v=f.length;p<v;p++){const m=f[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:a}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ANISOTROPY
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Op,alphahash_pars_fragment:Fp,alphamap_fragment:zp,alphamap_pars_fragment:Bp,alphatest_fragment:Gp,alphatest_pars_fragment:kp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Kp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:o0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:u0,colorspace_fragment:h0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:_0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:b0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:E0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:I0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:O0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:k0,map_fragment:H0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:j0,normal_fragment_begin:$0,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:ym,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Em,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Im,worldpos_vertex:Nm,background_vert:Um,background_frag:Om,backgroundCube_vert:Fm,backgroundCube_frag:zm,cube_vert:Bm,cube_frag:Gm,depth_vert:km,depth_frag:Hm,distance_vert:Vm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Km,meshbasic_frag:Jm,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:$m,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:og,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:ug,shadow_vert:hg,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg};class tc extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},o=[n,n,n,n,n,n];this.texture=new bh(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ht(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ji});s.uniforms.tEquirect.value=t;const r=new Ve(o,s),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=wn),new ec(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,o=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,o);e.setRenderTarget(s)}}class Gh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ec(1,10,null),this._boxMesh=new Ve(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=au(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const o=this._boxMesh,s=this._cubeCamera;o.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wr(i,e,t){return new tc(i,{minFilter:ji,generateMipmaps:e,type:tn,colorSpace:_r,depthBuffer:t})}function Is(i,e,t){return new cn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:An,blending:Ji,depthTest:!1,depthWrite:!1})}function au(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lu(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const mg=256,cu=256,gg=512;class xg{constructor(e){this._cubeMapGenerator=new Gh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const o=t*9-1,s=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,r=Math.min(Math.max(Sr(6/s),16),mg),a=Math.min(2*r,cu),l=2/a,c=2/r,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=wr(r,!1,!1),n.texture.minFilter=wn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vg());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Oi||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sr(o),cu),gg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wr(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function vg(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const We={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},li={basic:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Tn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Tn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Se(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Tn([We.points,We.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Tn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Tn([We.common,We.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Tn([We.sprite,We.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Tn([We.common,We.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Tn([We.lights,We.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};li.physical={uniforms:Tn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Zo={r:0,b:0,g:0},_g=new Et,kh=new ct;kh.set(-1,0,0,0,1,0,0,0,1);function Mg(i,e,t,n,o,s){const r=new Se(0);let a=o===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function v(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){const x=T.mapping;(x===Oi||x===Qi||x===rr||x===ar)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=e.get(T)}return T}function m(w){const T=w.background;let x=u.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(w,x));const y=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){const A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new xg(i)),x.renderTarget=p.fromTexture(T,y,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(w){let T=!1;const x=v(w);x===null?S(r,a):x&&x.isColor&&(S(x,1),T=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,T){const x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new ht(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:As(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kh),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,(h!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new Ei(2,2),new cn({name:"BackgroundMaterial",uniforms:As(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,T){w.getRGB(Zo,Nh(i)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,T,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(w,T=1){r.set(w),a=T,S(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(r,a)},render:g,addToRenderList:_,dispose:M}}function Sg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(E,L,I,N,C){let D=!1;const P=d(E,N,I,L);s!==P&&(s=P,c(s.object)),D=u(E,N,I,C),D&&p(E,N,I,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,M(E,L,I,N),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,L,I,N){const C=N.wireframe===!0;let D=n[L.id];D===void 0&&(D={},n[L.id]=D);const P=E.isInstancedMesh===!0?E.id:0;let F=D[P];F===void 0&&(F={},D[P]=F);let z=F[I.id];z===void 0&&(z={},F[I.id]=z);let V=z[C];return V===void 0&&(V=f(l()),z[C]=V),V}function f(E){const L=[],I=[],N=[];for(let C=0;C<t;C++)L[C]=0,I[C]=0,N[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:N,object:E,attributes:{},index:null}}function u(E,L,I,N){const C=s.attributes,D=L.attributes;let P=0;const F=I.getAttributes();for(const z in F)if(F[z].location>=0){const Y=C[z];let X=D[z];if(X===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),Y===void 0||Y.attribute!==X||X&&Y.data!==X.data)return!0;P++}return s.attributesNum!==P||s.index!==N}function p(E,L,I,N){const C={},D=L.attributes;let P=0;const F=I.getAttributes();for(const z in F)if(F[z].location>=0){let Y=D[z];Y===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor));const X={};X.attribute=Y,Y&&Y.data&&(X.data=Y.data),C[z]=X,P++}s.attributes=C,s.attributesNum=P,s.index=N}function v(){const E=s.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function m(E){g(E,0)}function g(E,L){const I=s.newAttributes,N=s.enabledAttributes,C=s.attributeDivisors;I[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),C[E]!==L&&(i.vertexAttribDivisor(E,L),C[E]=L)}function _(){const E=s.newAttributes,L=s.enabledAttributes;for(let I=0,N=L.length;I<N;I++)L[I]!==E[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function S(E,L,I,N,C,D,P){P===!0?i.vertexAttribIPointer(E,L,I,C,D):i.vertexAttribPointer(E,L,I,N,C,D)}function M(E,L,I,N){v();const C=N.attributes,D=I.getAttributes(),P=L.defaultAttributeValues;for(const F in D){const z=D[F];if(z.location>=0){let V=C[F];if(V===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),V!==void 0){const Y=V.normalized,X=V.itemSize,fe=e.get(V);if(fe===void 0)continue;const q=fe.buffer,re=fe.type,K=fe.bytesPerElement,me=re===i.INT||re===i.UNSIGNED_INT||V.gpuType===Ol;if(V.isInterleavedBufferAttribute){const ce=V.data,ge=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Xe=V.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Re=0;Re<z.locationSize;Re++)g(z.location+Re,ce.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Re=0;Re<z.locationSize;Re++)m(z.location+Re);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Re=0;Re<z.locationSize;Re++)S(z.location+Re,X/z.locationSize,re,Y,ge*K,(Xe+X/z.locationSize*Re)*K,me)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)g(z.location+ce,V.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ce=0;ce<z.locationSize;ce++)S(z.location+ce,X/z.locationSize,re,Y,X*K,X/z.locationSize*ce*K,me)}}else if(P!==void 0){const Y=P[F];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(z.location,Y);break;case 3:i.vertexAttrib3fv(z.location,Y);break;case 4:i.vertexAttrib4fv(z.location,Y);break;default:i.vertexAttrib1fv(z.location,Y)}}}}_()}function w(){A();for(const E in n){const L=n[E];for(const I in L){const N=L[I];for(const C in N){const D=N[C];for(const P in D)h(D[P].object),delete D[P];delete N[C]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;const L=n[E.id];for(const I in L){const N=L[I];for(const C in N){const D=N[C];for(const P in D)h(D[P].object),delete D[P];delete N[C]}}delete n[E.id]}function x(E){for(const L in n){const I=n[L];for(const N in I){const C=I[N];if(C[E.id]===void 0)continue;const D=C[E.id];for(const P in D)h(D[P].object),delete D[P];delete C[E.id]}}}function y(E){for(const L in n){const I=n[L],N=E.isInstancedMesh===!0?E.id:0,C=I[N];if(C!==void 0){for(const D in C){const P=C[D];for(const F in P)h(P[F].object),delete P[F];delete C[D]}delete I[N],Object.keys(I).length===0&&delete n[L]}}}function A(){b(),r=!0,s!==o&&(s=o,c(s.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function yg(i,e,t){let n;function o(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function bg(i,e,t,n){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(x){return!(x!==ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const y=x===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Un&&x!==On&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:T}}function wg(i){const e=this;let t=null,n=0,o=!1,s=!1;const r=new ai,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||o;return o=f,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!o||p===null||p.length===0||s&&!m)s?h(null):c();else{const _=s?0:n,S=_*4;let M=g.clippingState||null;l.value=M,M=h(p,f,S,u);for(let w=0;w!==S;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=u+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=u;S!==v;++S,M+=4)r.copy(d[S]).applyMatrix4(_,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const uu=256,Eg=3,Tg=20,Hh=256,Vh=16,Ag=3,Rg=new B,Cg=new Se;class fo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,o=100,s={}){const{size:r=256,position:a=Rg}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Cg));const m=new ec(n,o,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uu,Sr(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===Qi?this._setSize(e.image.length===0?uu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=wr(e,!1,!1),n=Math.log2(e)-Eg;for(let o=0;o<=n;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Lg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Vh);for(let r=0;r<=n;r++){const a=fo.lodToRoughness(r,n);if(r>n-Ag)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Hh*Math.pow(a,4)))+.5:0;o.roughness.value=a,o.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dg());const n=this._blurMaterial,o=n.uniforms,s=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),o.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Pg(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hh}u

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
	`)}function Lg(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vh}},`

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
	`)}function Dg(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Ig(i){let e=new WeakMap,t=new WeakMap,n=null;function o(f,u=!1){return f==null?null:u?r(f):s(f)}function s(f){if(f&&f.isTexture){const u=f.mapping;if(u===rr||u===ar)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new tc(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===rr||u===ar,v=u===Oi||u===Qi;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new fo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new fo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===rr?f.mapping=Oi:u===ar&&(f.mapping=Qi),f}function l(f){let u=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:o,dispose:d}}function Ng(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const o=i.getExtension(n);return e[n]=o,o}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const o=t(n);return o===null&&Wn("WebGLRenderer: "+n+" extension not supported."),o}}}function Ug(i,e,t,n){const o={},s=new WeakMap,r=new FinalizationRegistry(p=>delete o[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete o[p.id],r.unregister(p);const v=s.get(p);v&&(e.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return o[v.id]!==void 0||(v.addEventListener("dispose",a),o[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,S=m.count>=65535?Mh:_h,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){const x=v.array;g=v.version;for(let y=0,A=0;y<_;y+=3){const b=x[y+0],E=x[y+1],L=x[y+2];w[A++]=b,w[A++]=E,w[A++]=E,w[A++]=L,w[A++]=L,w[A++]=b}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){const A=x+0,b=x+1,E=x+2;w[y++]=A,w[y++]=b,w[y++]=b,w[y++]=E,w[y++]=E,w[y++]=A}}M.version=g;const T=s.get(p);T&&e.remove(T),s.set(p,M)}function f(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function u(){for(const p in o){const v=o[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Og(i,e,t){let n;function o(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,s,d*r,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];t.update(v,n,1)}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:n}}function zg(i,e,t){const n=new WeakMap,o=new Nt;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let b=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var u=b;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let w=a.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*T*4*d),y=new xh(x,w,T,d);y.type=On,y.needsUpdate=!0;const A=M*4;for(let E=0;E<d;E++){const L=g[E],I=_[E],N=S[E],C=w*T*4*E;for(let D=0;D<L.count;D++){const P=D*A;p===!0&&(o.fromBufferAttribute(L,D),x[C+P+0]=o.x,x[C+P+1]=o.y,x[C+P+2]=o.z,x[C+P+3]=0),v===!0&&(o.fromBufferAttribute(I,D),x[C+P+4]=o.x,x[C+P+5]=o.y,x[C+P+6]=o.z,x[C+P+7]=0),m===!0&&(o.fromBufferAttribute(N,D),x[C+P+8]=o.x,x[C+P+9]=o.y,x[C+P+10]=o.z,x[C+P+11]=N.itemSize===4?o.w:1)}}f={count:d,texture:y,size:new _e(w,T)},n.set(a,f),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Bg(i,e,t,n,o){let s=new WeakMap;function r(c){const h=o.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function a(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const Gg={[Pl]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Il]:"ACES_FILMIC_TONE_MAPPING",[Lr]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function kg(i,e,t,n,o,s){const r=new nn(e,t,{type:i,depthBuffer:o,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new bt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));const d=new Uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(h,d),u=new Or(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,S=[],M=!1,w=performance.now();this.setSize=function(T,x){r.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let y=0;y<S.length;y++){const A=S[y];A.setSize&&A.setSize(T,x)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;const x=r.width,y=r.height;S.length>0&&a===null&&(a=new nn(x,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(x,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}));const A=o===!0&&S.some(b=>b.needsDepthTexture===!0);A!==(r.depthTexture!==null)&&(A===!0&&c===null&&(c=new yi(x,y),s===!0&&(c.format=vi,c.type=Es)),r.dispose(),r.depthTexture=A?c:null,r.resolveDepthBuffer=A,r.storeMultisampledDepthBuffer=A);for(let b=0;b<S.length;b++){const E=S[b];E.setSize&&E.setSize(x,y),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===Mi&&S.length===0)return!1;if(_=x,x!==null){const y=x.width,A=x.height;(r.width!==y||r.height!==A)&&this.setSize(y,A)}return M===!1&&T.setRenderTarget(r),g=T.toneMapping,T.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,m=!0;const x=performance.now(),y=(x-w)/1e3;w=x;let A=r,b=a;for(let E=0;E<S.length;E++){const L=S[E];L.enabled!==!1&&(L.render(T,b,A,y),L.needsSwap!==!1&&(A=b,b=b===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},St.getTransfer(p)===Dt&&(d.defines.SRGB_TRANSFER="");const E=Gg[v];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(_),T.render(f,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Wh=new un,Xh=new yi(1,1),qh=new wh(1),Yh=new xh,Zh=new gd,Kh=new bh,hu=[],fu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Ns(i,e,t){const n=i[0];if(n<=0||n>0)return i;const o=e*t;let s=hu[o];if(s===void 0&&(s=new Float32Array(o),hu[o]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(s,a)}return s}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fr(i,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function qg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),fn(t,n)}}function Yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),fn(t,n)}}function Zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),fn(t,n)}}function Kg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function $g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function zr(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function ix(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?s=zr(Xh):s=Wh,t.setTexture2D(e||s,o)}function sx(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture3D(e||Zh,o)}function ox(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=zr(qh):s=Kh,t.setTextureCube(e||s,o)}function rx(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture2DArray(e||Yh,o)}function ax(i){switch(i){case 5126:return Hg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return $g;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return rx}}function lx(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){const t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){const t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){const t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function fx(i,e){const t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dx(i,e){const t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){const t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function Sx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function bx(i,e,t){const n=this.cache,o=e.length,s=Fr(t,o);hn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=zr(Xh):r=Wh;for(let a=0;a!==o;++a)t.setTexture2D(e[a]||r,s[a])}function wx(i,e,t){const n=this.cache,o=e.length,s=Fr(t,o);hn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||Zh,s[r])}function Ex(i,e,t){const n=this.cache,o=e.length,s=Fr(t,o);hn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zr(qh):r=Kh;for(let a=0;a!==o;++a)t.setTextureCube(e[a]||r,s[a])}function Tx(i,e,t){const n=this.cache,o=e.length,s=Fr(t,o);hn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||Yh,s[r])}function Ax(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return ux;case 35666:return hx;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return _x;case 36294:return Mx;case 36295:return Sx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}class Rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ax(t.type)}}class Cx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}}class Px{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],n)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function Lx(i,e,t){const n=i.name,o=n.length;for(_a.lastIndex=0;;){const s=_a.exec(n),r=_a.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){gu(t,c===void 0?new Rx(a,i,e):new Cx(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Px(a),gu(t,d)),t=d}}}class fr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);Lx(a,l,this)}const o=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(r):s.push(r);o.length>0&&(this.seq=o.concat(s))}setValue(e,t,n,o){const s=this.map[t];s!==void 0&&s.setValue(e,n,o)}setOptional(e,t,n){const o=t[n];o!==void 0&&this.setValue(e,n,o)}static upload(e,t,n,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const n=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&n.push(r)}return n}}function xu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Dx=37297;let Ix=0;function Nx(i,e){const t=i.split(`
`),n=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const vu=new ct;function Ux(i){St._getMatrix(vu,St.workingColorSpace,i);const e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _u(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Nx(i.getShaderSource(e),a)}else return s}function Ox(i,e){const t=Ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fx={[Pl]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Il]:"ACESFilmic",[Lr]:"AgX",[Ul]:"Neutral",[Nl]:"Custom"};function zx(i,e){const t=Fx[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ko=new B;function Bx(){St.getLuminanceCoefficients(Ko);const i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function kx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(e,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Ys(i){return i!==""}function Mu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(Vx,Wx)}function Wx(i,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _l(t)}const Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(Xx,qx)}function qx(i,e,t,n){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function bu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Yx={[Js]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kx={[Qi]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qx={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,e,t,n){const o=i.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jx(t),d=jx(t),f=Gx(t),u=kx(s),p=o.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ys).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(v=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?mt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),r=_l(r),r=Mu(r,t),r=Su(r,t),a=_l(a),a=Mu(a,t),a=Su(a,t),r=yu(r),a=yu(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+r,S=g+m+a,M=xu(o,o.VERTEX_SHADER,_),w=xu(o,o.FRAGMENT_SHADER,S);o.attachShader(p,M),o.attachShader(p,w),t.index0AttributeName!==void 0?o.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(p,0,"position"),o.linkProgram(p);function T(b){if(i.debug.checkShaderErrors){const E=o.getProgramInfoLog(p)||"",L=o.getShaderInfoLog(M)||"",I=o.getShaderInfoLog(w)||"",N=E.trim(),C=L.trim(),D=I.trim();let P=!0,F=!0;if(o.getProgramParameter(p,o.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,p,M,w);else{const z=_u(o,M,"vertex"),V=_u(o,w,"fragment");At("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(p,o.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+z+`
`+V)}else N!==""?at("WebGLProgram: Program Info Log:",N):(C===""||D==="")&&(F=!1);F&&(b.diagnostics={runnable:P,programLog:N,vertexShader:{log:C,prefix:v},fragmentShader:{log:D,prefix:m}})}o.deleteShader(M),o.deleteShader(w),x=new fr(o,p),y=Hx(o,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(p,Dx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ix++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let ev=0;class tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new nv(e),t.set(e,n)),n}}class nv{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}}function iv(i){return i===$i||i===xr||i===vr}function sv(i,e,t,n,o,s){const r=new Xl,a=new tv,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,A,b,E,L){const I=b.fog,N=E.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||C,D),F=f[x.type];let z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&at("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=V!==void 0?V.length:0;let X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let fe,q,re,K;if(F){const Me=li[F];fe=Me.vertexShader,q=Me.fragmentShader}else{fe=x.vertexShader,q=x.fragmentShader;const Me=a.getVertexShaderStage(x),Je=a.getFragmentShaderStage(x);a.update(x,Me,Je),re=Me.id,K=Je.id}const me=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ge=E.isInstancedMesh===!0,Xe=E.isBatchedMesh===!0,Re=!!x.map,Be=!!x.matcap,Q=!!P,H=Q&&P.isPMREMTexture===!0,Z=!!x.aoMap,ie=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,De=!!x.displacementMap,Ae=!!x.emissiveMap,Ke=!!x.metalnessMap,Ne=!!x.roughnessMap,Ye=x.anisotropy>0,G=x.clearcoat>0,Te=x.diffuseRoughness>0,pe=x.dispersion>0,Ie=x.retroreflectivity>0,se=x.iridescence>0,ze=x.sheen>0,Ee=x.transmission>0,Ue=Ye&&!!x.anisotropyMap,O=G&&!!x.clearcoatMap,R=G&&!!x.clearcoatNormalMap,J=G&&!!x.clearcoatRoughnessMap,te=Te&&!!x.diffuseRoughnessMap,j=se&&!!x.iridescenceMap,ye=se&&!!x.iridescenceThicknessMap,ve=ze&&!!x.sheenColorMap,oe=ze&&!!x.sheenRoughnessMap,le=!!x.specularMap,Ce=!!x.specularColorMap,Oe=!!x.specularIntensityMap,k=Ee&&!!x.transmissionMap,$=Ee&&!!x.thicknessMap,be=!!x.gradientMap,Pe=!!x.alphaMap,Le=x.alphaTest>0,Fe=!!x.alphaHash,$e=!!x.extensions;let xe=Mi;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(xe=i.toneMapping);const nt=H?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Qe={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:q,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Xe,batchingColor:Xe&&E._colorsTexture!==null,instancing:ge,instancingColor:ge&&E.instanceColor!==null,instancingMorph:ge&&E.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Be,envMap:Q,envMapMode:Q&&P.mapping,envMapPMREM:H,envMapMaxLod:H?nt.length-1:null,envMapSize:H?nt[0].width:null,aoMap:Z,lightMap:ie,bumpMap:de,normalMap:ue,displacementMap:De,emissiveMap:Ae,normalMapObjectSpace:ue&&x.normalMapType===zf,normalMapTangentSpace:ue&&x.normalMapType===dl,packedNormalMap:ue&&x.normalMapType===dl&&iv(x.normalMap.format),metalnessMap:Ke,roughnessMap:Ne,anisotropy:Ye,anisotropyMap:Ue,clearcoat:G,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:Te,diffuseRoughnessMap:te,dispersion:pe,retroreflection:Ie,iridescence:se,iridescenceMap:j,iridescenceThicknessMap:ye,sheen:ze,sheenColorMap:ve,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Ce,specularIntensityMap:Oe,transmission:Ee,transmissionMap:k,thicknessMap:$,gradientMap:be,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Le,alphaHash:Fe,combine:x.combine,mapUv:Re&&u(x.map.channel),aoMapUv:Z&&u(x.aoMap.channel),lightMapUv:ie&&u(x.lightMap.channel),bumpMapUv:de&&u(x.bumpMap.channel),normalMapUv:ue&&u(x.normalMap.channel),displacementMapUv:De&&u(x.displacementMap.channel),emissiveMapUv:Ae&&u(x.emissiveMap.channel),metalnessMapUv:Ke&&u(x.metalnessMap.channel),roughnessMapUv:Ne&&u(x.roughnessMap.channel),anisotropyMapUv:Ue&&u(x.anisotropyMap.channel),clearcoatMapUv:O&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&u(x.sheenRoughnessMap.channel),specularMapUv:le&&u(x.specularMap.channel),specularColorMapUv:Ce&&u(x.specularColorMap.channel),specularIntensityMapUv:Oe&&u(x.specularIntensityMap.channel),transmissionMapUv:k&&u(x.transmissionMap.channel),thicknessMapUv:$&&u(x.thicknessMap.channel),alphaMapUv:Pe&&u(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ue||Ye),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(Re||Pe),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function v(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function _(x){const y=f[x.type];let A;if(y){const b=li[y];A=ti.clone(b.uniforms)}else A=x.uniforms;return A}function S(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new $x(i,y,x,o),c.push(A),h.set(y,A)),A}function M(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function ov(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:o,dispose:s}}function rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eu(){const i=[];let e=0;const t=[],n=[],o=[];function s(){e=0,t.length=0,n.length=0,o.length=0}function r(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,v,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:r(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=r(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,u,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const S=a(f,u,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?o.push(S):t.push(S)}function c(f,u,p,v,m,g){const _=a(f,u,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?o.unshift(_):t.unshift(_)}function h(f,u){t.length>1&&t.sort(f||rv),n.length>1&&n.sort(u||wu),o.length>1&&o.sort(u||wu)}function d(){for(let f=e,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:o,init:s,push:l,unshift:c,finish:d,sort:h}}function av(){let i=new WeakMap;function e(n,o){const s=i.get(n);let r;return s===void 0?(r=new Eu,i.set(n,[r])):o>=s.length?(r=new Eu,s.push(r)):r=s[o],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function lv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Se};break;case"SpotLight":t={position:new B,direction:new B,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let uv=0;function hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fv(i){const e=new lv,t=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new B,s=new Et,r=new Et;function a(c){let h=0,d=0,f=0,u=0,p=0,v=0,m=0,g=0,_=0,S=0,M=0,w=0,T=0,x=0,y=0,A=0;c.sort(hv);for(let E=0,L=c.length;E<L;E++){const I=c[E],N=I.color,C=I.intensity,D=I.distance;let P=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$i?P=I.shadow.map.texture:P=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*C,d+=N.g*C,f+=N.b*C;else if(I.isSunLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=P;const Y=z.getViewportCount();for(let X=0;X<Y;X++)n.sunShadowMatrix[v+X]=z.getMatrix(X),n.sunShadowCascade[v+X]=z._cascadeData[X];v+=Y,p++}n.sun[u]=F,u++}else if(I.isDirectionalLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=F,m++}else if(I.isSpotLight){const F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(N).multiplyScalar(C),F.distance=D,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[_]=F;const z=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,z.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=z.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=P,x++}_++}else if(I.isRectAreaLight){const F=e.get(I);F.color.copy(N).multiplyScalar(C),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=F,S++}else if(I.isPointLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const z=I.shadow,V=t.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=F,g++}else if(I.isHemisphereLight){const F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(C),F.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[M]=F,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const b=n.hash;(b.sunLength!==u||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==S||b.hemiLength!==M||b.numSunShadows!==p||b.numDirectionalShadows!==w||b.numPointShadows!==T||b.numSpotShadows!==x||b.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,b.sunLength=u,b.directionalLength=m,b.pointLength=g,b.spotLength=_,b.rectAreaLength=S,b.hemiLength=M,b.numSunShadows=p,b.numDirectionalShadows=w,b.numPointShadows=T,b.numSpotShadows=x,b.numSpotMaps=y,n.version=uv++)}function l(c,h){let d=0,f=0,u=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const M=c[_];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),f++}else if(M.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const w=n.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Tu(i){const e=new fv(i),t=[],n=[],o=[];function s(d){h.camera=d,t.length=0,n.length=0,o.length=0}function r(d){d.isLightProbeGrid?o.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),o.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function dv(i){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new Tu(i),e.set(o,[a])):s>=r.length?(a=new Tu(i),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],xv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Au=new Et,Hs=new B,Ma=new B;function vv(i,e,t){let n=new lo;const o=new _e,s=new _e,r=new Nt,a=new vp,l=new _p,c={},h=t.maxTextureSize,d={[Ui]:An,[An]:Ui,[pn]:pn},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new bt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ve(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;this.render=function(T,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===mf&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);const A=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ji),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=g!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(C=>C.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,C=T.length;N<C;N++){const D=T[N],P=D.shadow;if(P===void 0){at("WebGLShadowMap:",D,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;o.copy(P.mapSize);const F=P.getFrameExtents();o.multiply(F),s.copy(P.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/F.x),o.x=s.x*F.x,P.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/F.y),o.y=s.y*F.y,P.mapSize.y=s.y));const z=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||I===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Xs){if(D.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new nn(o.x,o.y,{format:$i,type:tn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),P.map.texture.name=D.name+".shadowMap",P.map.depthTexture=new yi(o.x,o.y,On),P.map.depthTexture.name=D.name+".shadowMapDepth",P.map.depthTexture.format=wi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=kt,P.map.depthTexture.magFilter=kt}else D.isPointLight?(P.map=new tc(o.x),P.map.depthTexture=new wh(o.x,hi)):(P.map=new nn(o.x,o.y),P.map.depthTexture=new yi(o.x,o.y,hi)),P.map.depthTexture.name=D.name+".shadowMap",P.map.depthTexture.format=wi,this.type===Js?(P.map.depthTexture.compareFunction=z?fh:hh,P.map.depthTexture.minFilter=wn,P.map.depthTexture.magFilter=wn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=kt,P.map.depthTexture.magFilter=kt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==o.x||P.map.height!==o.y)&&P.map.setSize(o.x,o.y);const V=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();D.isPointLight!==!0&&P.updateMatrices(D,y);const Y=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let X=0;X<V;X++){const fe=P.getCamera(X);if(D.isPointLight){const q=P.camera,re=P.matrix,K=D.distance||q.far;K!==q.far&&(q.far=K,q.updateProjectionMatrix()),Hs.setFromMatrixPosition(D.matrixWorld),q.position.copy(Hs),Ma.copy(q.position),Ma.add(gv[X]),q.up.copy(xv[X]),q.lookAt(Ma),q.updateMatrixWorld(),re.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Au.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Au,q.coordinateSystem,q.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,X),i.clear();else{X===0&&(i.setRenderTarget(P.map),i.clear());const q=P.getViewport(X);r.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),L.viewport(r)}n=P.getFrustum(X),M(x,y,fe,D,Y,this.type)}P.isPointLightShadow!==!0&&this.type===Xs&&_(P,y),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,E)};function _(T,x){const y=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(o.x,o.y,{format:$i,type:tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,v,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,y,u,v,null)}function S(T,x,y,A){let b=null;const E=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=b.uuid,I=x.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let C=N[I];C===void 0&&(C=b.clone(),N[I]=C,x.addEventListener("dispose",w)),b=C}if(b.visible=x.visible,b.wireframe=x.wireframe,A===Xs?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:d[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=y}return b}function M(T,x,y,A,b,E){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const N=e.update(T),C=T.material;if(Array.isArray(C)){const D=N.groups;for(let P=0,F=D.length;P<F;P++){const z=D[P],V=C[z.materialIndex];if(V&&V.visible){const Y=S(T,V,A,E);T.onBeforeShadow(i,T,x,y,N,Y,z),i.renderBufferDirect(y,null,N,Y,T,z),T.onAfterShadow(i,T,x,y,N,Y,z)}}}else if(C.visible){const D=S(T,C,A,E);T.onBeforeShadow(i,T,x,y,N,D,null),i.renderBufferDirect(y,null,N,D,T,null),T.onAfterShadow(i,T,x,y,N,D,null)}}const I=T.children;for(let N=0,C=I.length;N<C;N++)M(I[N],x,y,A,b,E)}function w(T){T.target.removeEventListener("dispose",w);for(const y in c){const A=c[y],b=T.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function _v(i,e){function t(){let k=!1;const $=new Nt;let be=null;const Pe=new Nt(0,0,0,0);return{setMask:function(Le){be!==Le&&!k&&(i.colorMask(Le,Le,Le,Le),be=Le)},setLocked:function(Le){k=Le},setClear:function(Le,Fe,$e,xe,nt){nt===!0&&(Le*=xe,Fe*=xe,$e*=xe),$.set(Le,Fe,$e,xe),Pe.equals($)===!1&&(i.clearColor(Le,Fe,$e,xe),Pe.copy($))},reset:function(){k=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let k=!1,$=!1,be=null,Pe=null,Le=null;return{setReversed:function(Fe){if($!==Fe){const $e=e.get("EXT_clip_control");Fe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),$=Fe;const xe=Le;Le=null,this.setClear(xe)}},getReversed:function(){return $},setTest:function(Fe){Fe?ce(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Fe){be!==Fe&&!k&&(i.depthMask(Fe),be=Fe)},setFunc:function(Fe){if($&&(Fe=Kf[Fe]),Pe!==Fe){switch(Fe){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Fe}},setLocked:function(Fe){k=Fe},setClear:function(Fe){Le!==Fe&&(Le=Fe,$&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){k=!1,be=null,Pe=null,Le=null,$=!1}}}function o(){let k=!1,$=null,be=null,Pe=null,Le=null,Fe=null,$e=null,xe=null,nt=null;return{setTest:function(Qe){k||(Qe?ce(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Qe){$!==Qe&&!k&&(i.stencilMask(Qe),$=Qe)},setFunc:function(Qe,Me,Je){(be!==Qe||Pe!==Me||Le!==Je)&&(i.stencilFunc(Qe,Me,Je),be=Qe,Pe=Me,Le=Je)},setOp:function(Qe,Me,Je){(Fe!==Qe||$e!==Me||xe!==Je)&&(i.stencilOp(Qe,Me,Je),Fe=Qe,$e=Me,xe=Je)},setLocked:function(Qe){k=Qe},setClear:function(Qe){nt!==Qe&&(i.clearStencil(Qe),nt=Qe)},reset:function(){k=!1,$=null,be=null,Pe=null,Le=null,Fe=null,$e=null,xe=null,nt=null}}}const s=new t,r=new n,a=new o;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,M=null,w=null,T=null,x=null,y=new Se(0,0,0),A=0,b=!1,E=null,L=null,I=null,N=null,C=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,F=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=F>=2);let V=null,Y={};const X=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),q=new Nt().fromArray(X),re=new Nt().fromArray(fe);function K(k,$,be,Pe){const Le=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(k,Fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<be;$e++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D($+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Fe}const me={};me[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),r.setFunc(io),ue(!1),De(dc),ce(i.CULL_FACE),ie(Ji);function ce(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ge(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Xe(k,$){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[k]===$?!1:(i.bindFramebuffer(k,$),f[k]=$,!0)}function Re(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function Be(k,$){let be=p,Pe=!1;if(k){be=u.get($),be===void 0&&(be=[],u.set($,be));const Le=k.textures;if(be.length!==Le.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,$e=Le.length;Fe<$e;Fe++)be[Fe]=i.COLOR_ATTACHMENT0+Fe;be.length=Le.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function Q(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const H={[Ms]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};H[_f]=i.MIN,H[Mf]=i.MAX;const Z={[Sf]:i.ZERO,[yf]:i.ONE,[bf]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(k,$,be,Pe,Le,Fe,$e,xe,nt,Qe){if(k===Ji){m===!0&&(ge(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),k!==gf){if(k!==g||Qe!==b){if((_!==Ms||w!==Ms)&&(i.blendEquation(i.FUNC_ADD),_=Ms,w=Ms),Qe)switch(k){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",k);break}else switch(k){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",k);break}S=null,M=null,T=null,x=null,y.set(0,0,0),A=0,g=k,b=Qe}return}Le=Le||$,Fe=Fe||be,$e=$e||Pe,($!==_||Le!==w)&&(i.blendEquationSeparate(H[$],H[Le]),_=$,w=Le),(be!==S||Pe!==M||Fe!==T||$e!==x)&&(i.blendFuncSeparate(Z[be],Z[Pe],Z[Fe],Z[$e]),S=be,M=Pe,T=Fe,x=$e),(xe.equals(y)===!1||nt!==A)&&(i.blendColor(xe.r,xe.g,xe.b,nt),y.copy(xe),A=nt),g=k,b=!1}function de(k,$){k.side===pn?ge(i.CULL_FACE):ce(i.CULL_FACE);let be=k.side===An;$&&(be=!be),ue(be),k.blending===Qs&&k.transparent===!1?ie(Ji):ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);const Pe=k.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ke(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){E!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),E=k)}function De(k){k!==df?(ce(i.CULL_FACE),k!==L&&(k===dc?i.cullFace(i.BACK):k===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),L=k}function Ae(k){k!==I&&(P&&i.lineWidth(k),I=k)}function Ke(k,$,be){k?(ce(i.POLYGON_OFFSET_FILL),(N!==$||C!==be)&&(N=$,C=be,r.getReversed()&&($=-$,be=-be),i.polygonOffset($,be))):ge(i.POLYGON_OFFSET_FILL)}function Ne(k){k?ce(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Ye(k){k===void 0&&(k=i.TEXTURE0+D-1),V!==k&&(i.activeTexture(k),V=k)}function G(k,$,be){be===void 0&&(V===null?be=i.TEXTURE0+D-1:be=V);let Pe=Y[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},Y[be]=Pe),(Pe.type!==k||Pe.texture!==$)&&(V!==be&&(i.activeTexture(be),V=be),i.bindTexture(k,$||me[k]),Pe.type=k,Pe.texture=$)}function Te(){const k=Y[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function se(){try{i.texSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function ze(){try{i.texSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function O(){try{i.texStorage2D(...arguments)}catch(k){At("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){At("WebGLState:",k)}}function J(){try{i.texImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function te(){try{i.texImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function j(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ye(k,$){d[k]!==$&&(i.pixelStorei(k,$),d[k]=$)}function ve(k){q.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),q.copy(k))}function oe(k){re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function le(k,$){let be=c.get($);be===void 0&&(be=new WeakMap,c.set($,be));let Pe=be.get(k);Pe===void 0&&(Pe=i.getUniformBlockIndex($,k.name),i.uniformBlockBinding($,Pe,Pe),be.set(k,Pe))}function Ce(k,$,be){const Le=c.get($).get(k);l[Le]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,be),l[Le]=be)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,Y={},f={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,M=null,w=null,T=null,x=null,y=new Se(0,0,0),A=0,b=!1,E=null,L=null,I=null,N=null,C=null,q.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ce,disable:ge,bindFramebuffer:Xe,getBoundFramebuffer:Re,drawBuffers:Be,useProgram:Q,setBlending:ie,setMaterial:de,setFlipSided:ue,setCullFace:De,setLineWidth:Ae,setPolygonOffset:Ke,setScissorTest:Ne,activeTexture:Ye,bindTexture:G,unbindTexture:Te,compressedTexImage2D:pe,compressedTexImage3D:Ie,texImage2D:J,texImage3D:te,pixelStorei:ye,getParameter:j,updateUBOMapping:le,uniformBlockBinding:Ce,texStorage2D:O,texStorage3D:R,texSubImage2D:se,texSubImage3D:ze,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ue,scissor:ve,viewport:oe,reset:Oe}}function Mv(i,e,t,n,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(O=>p.delete(O));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,R){return m?new OffscreenCanvas(O,R):ro("canvas")}function _(O,R,J){let te=1;const j=Ue(O);if((j.width>J||j.height>J)&&(te=J/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ye=Math.floor(te*j.width),ve=Math.floor(te*j.height);f===void 0&&(f=g(ye,ve));const oe=R?g(ye,ve):f;return oe.width=ye,oe.height=ve,oe.getContext("2d").drawImage(O,0,0,ye,ve),at("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ye+"x"+ve+")."),oe}else return"data"in O&&at("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),O;return O}function S(O){return O.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function M(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,R,J,te,j,ye=!1){if(O!==null){if(i[O]!==void 0)return i[O];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ve;te&&(ve=e.get("EXT_texture_norm16"),ve||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===i.RED&&(J===i.FLOAT&&(oe=i.R32F),J===i.HALF_FLOAT&&(oe=i.R16F),J===i.UNSIGNED_BYTE&&(oe=i.R8),J===i.UNSIGNED_SHORT&&ve&&(oe=ve.R16_EXT),J===i.SHORT&&ve&&(oe=ve.R16_SNORM_EXT)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.R8UI),J===i.UNSIGNED_SHORT&&(oe=i.R16UI),J===i.UNSIGNED_INT&&(oe=i.R32UI),J===i.BYTE&&(oe=i.R8I),J===i.SHORT&&(oe=i.R16I),J===i.INT&&(oe=i.R32I)),R===i.RG&&(J===i.FLOAT&&(oe=i.RG32F),J===i.HALF_FLOAT&&(oe=i.RG16F),J===i.UNSIGNED_BYTE&&(oe=i.RG8),J===i.UNSIGNED_SHORT&&ve&&(oe=ve.RG16_EXT),J===i.SHORT&&ve&&(oe=ve.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RG8UI),J===i.UNSIGNED_SHORT&&(oe=i.RG16UI),J===i.UNSIGNED_INT&&(oe=i.RG32UI),J===i.BYTE&&(oe=i.RG8I),J===i.SHORT&&(oe=i.RG16I),J===i.INT&&(oe=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),J===i.UNSIGNED_INT&&(oe=i.RGB32UI),J===i.BYTE&&(oe=i.RGB8I),J===i.SHORT&&(oe=i.RGB16I),J===i.INT&&(oe=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),J===i.UNSIGNED_INT&&(oe=i.RGBA32UI),J===i.BYTE&&(oe=i.RGBA8I),J===i.SHORT&&(oe=i.RGBA16I),J===i.INT&&(oe=i.RGBA32I)),R===i.RGB&&(J===i.UNSIGNED_SHORT&&ve&&(oe=ve.RGB16_EXT),J===i.SHORT&&ve&&(oe=ve.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),R===i.RGBA){const le=ye?Mr:St.getTransfer(j);J===i.FLOAT&&(oe=i.RGBA32F),J===i.HALF_FLOAT&&(oe=i.RGBA16F),J===i.UNSIGNED_BYTE&&(oe=le===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&ve&&(oe=ve.RGBA16_EXT),J===i.SHORT&&ve&&(oe=ve.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(O,R){let J;return O?R===null||R===hi||R===Es?J=i.DEPTH24_STENCIL8:R===On?J=i.DEPTH32F_STENCIL8:R===so&&(J=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===hi||R===Es?J=i.DEPTH_COMPONENT24:R===On?J=i.DEPTH_COMPONENT32F:R===so&&(J=i.DEPTH_COMPONENT16),J}function y(O,R){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==kt&&O.minFilter!==wn?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function A(O){const R=new WeakRef(O);n.get(O).__ref=R,p.add(R),v.register(O,R,R)}function b(O){const R=n.get(O).__ref;R!==void 0&&(p.delete(R),v.unregister(R))}function E(O){I(O.target)}function L(O){N(O.target)}function I(O){O.removeEventListener("dispose",E),b(O),D(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&d.delete(O)}function N(O){O.removeEventListener("dispose",L),b(O),F(O)}function C(){for(const O of p){const R=O.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):I(R))}p.clear(),d.clear()}function D(O){const R=n.get(O);if(R.__webglInit===void 0)return;const J=O.source,te=u.get(J);if(te){const j=te[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&P(O),Object.keys(te).length===0&&u.delete(J)}n.remove(O)}function P(O){const R=n.get(O);i.deleteTexture(R.__webglTexture);const J=O.source,te=u.get(J);delete te[R.__cacheKey],r.memory.textures--}function F(O){const R=n.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();const J=O.depthTexture;if(J&&J.renderTarget===O&&I(J),O.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let ye=0;ye<R.__webglFramebuffer[j].length;ye++)i.deleteFramebuffer(R.__webglFramebuffer[j][ye]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const te=O.textures;for(let j=0,ye=te.length;j<ye;j++){const ve=n.get(te[j]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(te[j])}n.remove(O)}let z=0;function V(){z=0}function Y(){return z}function X(O){z=O}function fe(){const O=z;return O>=o.maxTextures&&at("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+o.maxTextures),z+=1,O}function q(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function re(O,R){const J=n.get(O);if(O.isVideoTexture&&ze(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){const te=O.image;if(te===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(J,O,R);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function K(O,R){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){ie(J,O,R);return}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function me(O,R){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){ie(J,O,R);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function ce(O,R){const J=n.get(O);if(O.version>0&&J.__version!==O.version){de(J,O,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}const ge={[mn]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Xe={[kt]:i.NEAREST,[Vr]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Of]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Re={[Gf]:i.NEVER,[dh]:i.ALWAYS,[kf]:i.LESS,[hh]:i.LEQUAL,[Hf]:i.EQUAL,[fh]:i.GEQUAL,[Vf]:i.GREATER,[Wf]:i.NOTEQUAL};function Be(O,R){let J=R.magFilter,te=R.minFilter;if(R.type===On&&R.format!==wi&&R.format!==vi&&e.has("OES_texture_float_linear")===!1&&((J!==kt||te!==kt&&te!==Vr)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=kt,te=te!==kt&&te!==wn&&R.mipmaps.length>0?Vr:kt),i.texParameteri(O,i.TEXTURE_WRAP_S,ge[R.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,ge[R.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,ge[R.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Xe[J]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Xe[te]),R.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===kt||R.minFilter!==gc&&R.minFilter!==ji||R.type===On&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Q(O,R){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",E),A(R));const te=R.source;let j=u.get(te);j===void 0&&(j={},u.set(te,j));const ye=q(R);if(ye!==O.__cacheKey){j[ye]===void 0&&(j[ye]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),j[ye].usedTimes++;const ve=j[O.__cacheKey];ve!==void 0&&(j[O.__cacheKey].usedTimes--,ve.usedTimes===0&&P(R)),O.__cacheKey=ye,O.__webglTexture=j[ye].texture}return J}function H(O,R,J){return Math.floor(Math.floor(O/J)/R)}function Z(O,R,J,te){const ye=O.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,J,te,R.data);else{ye.sort((Oe,k)=>Oe.start-k.start);let ve=0;for(let Oe=1;Oe<ye.length;Oe++){const k=ye[ve],$=ye[Oe],be=k.start+k.count,Pe=H($.start,R.width,4),Le=H(k.start,R.width,4);$.start<=be+1&&Pe===Le&&H($.start+$.count-1,R.width,4)===Pe?k.count=Math.max(k.count,$.start+$.count-k.start):(++ve,ye[ve]=$)}ye.length=ve+1;const oe=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Oe=0,k=ye.length;Oe<k;Oe++){const $=ye[Oe],be=Math.floor($.start/4),Pe=Math.ceil($.count/4),Le=be%R.width,Fe=Math.floor(be/R.width),$e=Pe,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,Le,Fe,$e,xe,J,te,R.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function ie(O,R,J){let te=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(te=i.TEXTURE_3D);const j=Q(O,R),ye=R.source;t.bindTexture(te,O.__webglTexture,i.TEXTURE0+J);const ve=n.get(ye);if(ye.version!==ve.__version||j===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const xe=St.getPrimaries(St.workingColorSpace),nt=R.colorSpace===Ii?null:St.getPrimaries(R.colorSpace),Qe=R.colorSpace===Ii||xe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let le=_(R.image,!1,o.maxTextureSize);le=Ee(R,le);const Ce=s.convert(R.format,R.colorSpace),Oe=s.convert(R.type);let k=T(R.internalFormat,Ce,Oe,R.normalized,R.colorSpace,R.isVideoTexture);Be(te,R);let $;const be=R.mipmaps,Pe=R.isVideoTexture!==!0,Le=ve.__version===void 0||j===!0,Fe=ye.dataReady,$e=y(R,le);if(R.isDepthTexture)k=x(R.format===vi,R.type),Le&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,k,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,Ce,Oe,null));else if(R.isDataTexture)if(be.length>0){Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,$e,k,be[0].width,be[0].height);for(let xe=0,nt=be.length;xe<nt;xe++)$=be[xe],Pe?Fe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ce,Oe,$.data):t.texImage2D(i.TEXTURE_2D,xe,k,$.width,$.height,0,Ce,Oe,$.data);R.generateMipmaps=!1}else Pe?(Le&&t.texStorage2D(i.TEXTURE_2D,$e,k,le.width,le.height),Fe&&Z(R,le,Ce,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,Ce,Oe,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Pe&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,k,be[0].width,be[0].height,le.depth);for(let xe=0,nt=be.length;xe<nt;xe++)if($=be[xe],R.format!==ci)if(Ce!==null)if(Pe){if(Fe)if(R.layerUpdates.size>0){const Qe=ru($.width,$.height,R.format,R.type);for(const Me of R.layerUpdates){const Je=$.data.subarray(Me*Qe/$.data.BYTES_PER_ELEMENT,(Me+1)*Qe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Me,$.width,$.height,1,Ce,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,le.depth,Ce,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,k,$.width,$.height,le.depth,0,$.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,le.depth,Ce,Oe,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,k,$.width,$.height,le.depth,0,Ce,Oe,$.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,$e,k,be[0].width,be[0].height);for(let xe=0,nt=be.length;xe<nt;xe++)$=be[xe],R.format!==ci?Ce!==null?Pe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ce,$.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,k,$.width,$.height,0,$.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Fe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,$.width,$.height,Ce,Oe,$.data):t.texImage2D(i.TEXTURE_2D,xe,k,$.width,$.height,0,Ce,Oe,$.data)}else if(R.isDataArrayTexture)if(Pe){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,k,le.width,le.height,le.depth),Fe)if(R.layerUpdates.size>0){const xe=ru(le.width,le.height,R.format,R.type);for(const nt of R.layerUpdates){const Qe=le.data.subarray(nt*xe/le.data.BYTES_PER_ELEMENT,(nt+1)*xe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,le.width,le.height,1,Ce,Oe,Qe)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,Oe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,le.width,le.height,le.depth,0,Ce,Oe,le.data);else if(R.isData3DTexture)Pe?(Le&&t.texStorage3D(i.TEXTURE_3D,$e,k,le.width,le.height,le.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,Oe,le.data)):t.texImage3D(i.TEXTURE_3D,0,k,le.width,le.height,le.depth,0,Ce,Oe,le.data);else if(R.isFramebufferTexture){if(Le)if(Pe)t.texStorage2D(i.TEXTURE_2D,$e,k,le.width,le.height);else{let xe=le.width,nt=le.height;for(let Qe=0;Qe<$e;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,k,xe,nt,0,Ce,Oe,null),xe>>=1,nt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==xe){xe.appendChild(le),d.add(R),xe.onpaint=Je=>{const gt=Je.changedElements;for(const xt of d)gt.includes(xt.image)&&(xt.needsUpdate=!0)},xe.requestPaint();return}let nt;try{nt=xe.getElementImageDefaultSize(le)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;xe.requestPaint();return}const Qe=Math.ceil(nt.width),Me=Math.ceil(nt.height);if(Qe===0||Me===0)return;(Le||O.__width!==Qe||O.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=Qe,O.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:Qe,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Pe&&Le){const xe=Ue(be[0]);t.texStorage2D(i.TEXTURE_2D,$e,k,xe.width,xe.height)}for(let xe=0,nt=be.length;xe<nt;xe++)$=be[xe],Pe?Fe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ce,Oe,$):t.texImage2D(i.TEXTURE_2D,xe,k,Ce,Oe,$);R.generateMipmaps=!1}else if(Pe){if(Le){const xe=Ue(le);t.texStorage2D(i.TEXTURE_2D,$e,k,xe.width,xe.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Oe,le)}else t.texImage2D(i.TEXTURE_2D,0,k,Ce,Oe,le);S(R)&&R.mipmapsAutoUpdate===!0&&M(te),ve.__version=ye.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function de(O,R,J){if(R.image.length!==6)return;const te=Q(O,R),j=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+J);const ye=n.get(j);if(j.version!==ye.__version||te===!0){t.activeTexture(i.TEXTURE0+J);const ve=St.getPrimaries(St.workingColorSpace),oe=R.colorSpace===Ii?null:St.getPrimaries(R.colorSpace),le=R.colorSpace===Ii||ve===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,Oe=R.image[0]&&R.image[0].isDataTexture,k=[];for(let Me=0;Me<6;Me++)!Ce&&!Oe?k[Me]=_(R.image[Me],!0,o.maxCubemapSize):k[Me]=Oe?R.image[Me].image:R.image[Me],k[Me]=Ee(R,k[Me]);const $=k[0],be=s.convert(R.format,R.colorSpace),Pe=s.convert(R.type);let Le=T(R.internalFormat,be,Pe,R.normalized,R.colorSpace);const Fe=R.isVideoTexture!==!0,$e=ye.__version===void 0||te===!0,xe=j.dataReady;let nt=y(R,$);Be(i.TEXTURE_CUBE_MAP,R);let Qe;if(R.isDepthTexture){if(Le=x(R.format===vi,R.type),$e)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,$.width,$.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Le,$.width,$.height,0,be,Pe,null)}else if(Ce){Fe&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Le,$.width,$.height);for(let Me=0;Me<6;Me++){Qe=k[Me].mipmaps;for(let Je=0;Je<Qe.length;Je++){const gt=Qe[Je];R.format!==ci?be!==null?Fe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,gt.width,gt.height,be,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Le,gt.width,gt.height,0,gt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,gt.width,gt.height,be,Pe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Le,gt.width,gt.height,0,be,Pe,gt.data)}}}else{if(Qe=R.mipmaps,Fe&&$e){Qe.length>0&&nt++;const Me=Ue(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Le,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Oe){Fe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,k[Me].width,k[Me].height,be,Pe,k[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Le,k[Me].width,k[Me].height,0,be,Pe,k[Me].data);for(let Je=0;Je<Qe.length;Je++){const xt=Qe[Je].image[Me].image;Fe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,xt.width,xt.height,be,Pe,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Le,xt.width,xt.height,0,be,Pe,xt.data)}}else{Fe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,be,Pe,k[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Le,be,Pe,k[Me]);for(let Je=0;Je<Qe.length;Je++){const gt=Qe[Je];Fe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,be,Pe,gt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Le,be,Pe,gt.image[Me])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=j.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function ue(O,R,J,te,j,ye){const ve=s.convert(J.format,J.colorSpace),oe=s.convert(J.type),le=T(J.internalFormat,ve,oe,J.normalized,J.colorSpace),Ce=n.get(R),Oe=n.get(J);if(Oe.__renderTarget=R,!Ce.__hasExternalTextures){const k=Math.max(1,R.width>>ye),$=Math.max(1,R.height>>ye);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ye,le,k,$,R.depth,0,ve,oe,null):t.texImage2D(j,ye,le,k,$,0,ve,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Oe.__webglTexture,0,Ie(R)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Oe.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(O,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,O),R.depthBuffer){const te=R.depthTexture,j=te&&te.isDepthTexture?te.type:null,ye=x(R.stencilBuffer,j),ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(R),ye,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(R),ye,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,O)}else{const te=R.textures;for(let j=0;j<te.length;j++){const ye=te[j],ve=s.convert(ye.format,ye.colorSpace),oe=s.convert(ye.type),le=T(ye.internalFormat,ve,oe,ye.normalized,ye.colorSpace);se(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(R),le,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(R),le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(O,R,J){const te=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(R.depthTexture);j.__renderTarget=R;const ye=te?R.depthTexture.image[0]:R.depthTexture.image;(!j.__webglTexture||ye.width!==R.width||ye.height!==R.height)&&(ye.width=R.width,ye.height=R.height,R.depthTexture.needsUpdate=!0),te?ce(R.depthTexture,0):re(R.depthTexture,0);const ve=j.__webglTexture,oe=Ie(R),le=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ce=R.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===wi)se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,le,ve,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,le,ve,0);else if(R.depthTexture.format===vi)se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,le,ve,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,le,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(O){const R=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const te=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),te){const j=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),R.__depthDisposeCallback=j}R.__boundDepthTexture=te}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let te=0;te<6;te++)Ae(R.__webglFramebuffer[te],O,te);else O.texture.mipmaps.length>0?Ae(R.__webglFramebuffer[0],O,0):Ae(R.__webglFramebuffer,O,0);else if(J){R.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[te]),R.__webglDepthbuffer[te]===void 0)R.__webglDepthbuffer[te]=i.createRenderbuffer(),De(R.__webglDepthbuffer[te],O,!1);else{const j=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ye)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),De(R.__webglDepthbuffer,O,!1);else{const j=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(O,R,J){const te=n.get(O);R!==void 0&&ue(te.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ke(O)}function Ye(O){const R=O.texture,J=n.get(O),te=n.get(R);O.addEventListener("dispose",L),A(O);const j=O.textures,ye=O.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=R.version,r.memory.textures++),ye){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let le=0;le<R.mipmaps.length;le++)J.__webglFramebuffer[oe][le]=i.createFramebuffer()}else J.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)J.__webglFramebuffer[oe]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ve)for(let oe=0,le=j.length;oe<le;oe++){const Ce=n.get(j[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&se(O)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){const le=j[oe];J.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);const Ce=s.convert(le.format,le.colorSpace),Oe=s.convert(le.type),k=T(le.internalFormat,Ce,Oe,le.normalized,le.colorSpace,O.isXRRenderTarget===!0),$=Ie(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,k,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),De(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Be(i.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ue(J.__webglFramebuffer[oe][le],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else ue(J.__webglFramebuffer[oe],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);S(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let oe=0,le=j.length;oe<le;oe++){const Ce=j[oe],Oe=n.get(Ce);let k=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(k=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),Be(k,Ce),ue(J.__webglFramebuffer,O,Ce,i.COLOR_ATTACHMENT0+oe,k,0),S(Ce)&&M(k)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(oe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),Be(oe,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ue(J.__webglFramebuffer[le],O,R,i.COLOR_ATTACHMENT0,oe,le);else ue(J.__webglFramebuffer,O,R,i.COLOR_ATTACHMENT0,oe,0);S(R)?M(oe):R.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Ke(O)}function G(O){const R=O.textures;for(let J=0,te=R.length;J<te;J++){const j=R[J];if(S(j)&&j.mipmapsAutoUpdate===!0){const ye=w(O),ve=n.get(j).__webglTexture;t.bindTexture(ye,ve),M(ye),t.unbindTexture()}}}const Te=[];function pe(O){if(O.samples>0){if(se(O)===!1){const R=O.textures,J=O.width,te=O.height;let j=i.COLOR_BUFFER_BIT;const ye=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(O),oe=R.length>1;if(oe)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);const Oe=n.get(R[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,J,te,0,0,J,te,j,i.NEAREST),l===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+Ce),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Te.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);const Oe=n.get(R[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const R=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ie(O){return Math.min(o.maxSamples,O.samples)}function se(O){const R=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ze(O){const R=r.render.frame;h.get(O)!==R&&(h.set(O,R),O.update())}function Ee(O,R){const J=O.colorSpace,te=O.format,j=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==_r&&J!==Ii&&(St.getTransfer(J)===Dt?(te!==ci||j!==Un)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",J)),R}function Ue(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=X,this.setTexture2D=re,this.setTexture2DArray=K,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=Ne,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=se,this.dispose=C}function Sv(i,e){function t(n,o=Ii){let s;const r=St.getTransfer(o);if(n===Un)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===rh)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===uh)return i.RGB;if(n===ci)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===lr||n===cr||n===ur||n===hr)if(r===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===za||n===Ba||n===Ga)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ha||n===Va||n===Wa||n===Xa||n===xr||n===qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ka||n===Ha)return r===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Va)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return s.COMPRESSED_R11_EAC;if(n===Xa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return s.COMPRESSED_RG11_EAC;if(n===qa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===Qa||n===ja||n===$a||n===el||n===tl||n===nl||n===il||n===sl||n===ol||n===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ya)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===al)return r===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===vr||n===fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`;class wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new cn({vertexShader:yv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ev extends Bi{constructor(e,t){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const v=typeof XRWebGLBinding<"u",m=new wv,g={},_=t.getContextAttributes();let S=null,M=null;const w=[],T=[],x=new _e;let y=null,A=null;const b=new Vn;b.viewport=new Nt;const E=new Vn;E.viewport=new Nt;const L=[b,E],I=new Rp;let N=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=w[q];return re===void 0&&(re=new jr,w[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=w[q];return re===void 0&&(re=new jr,w[q]=re),re.getGripSpace()},this.getHand=function(q){let re=w[q];return re===void 0&&(re=new jr,w[q]=re),re.getHandSpace()};function D(q){const re=T.indexOf(q.inputSource);if(re===-1)return;const K=w[re];K!==void 0&&(K.update(q.inputSource,q.frame,c||r),K.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",P),o.removeEventListener("inputsourceschange",F);for(let q=0;q<w.length;q++){const re=T[q];re!==null&&(T[q]=null,w[q].disconnect(re))}N=null,C=null,m.reset();for(const q in g)delete g[q];if(e.setRenderTarget(S),u=null,f=null,d=null,o=null,M=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),A!==null){const q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(o,t)),d},this.getFrame=function(){return p},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(S=e.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",P),o.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,me=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?vi:wi,me=_.stencil?Es:hi);const ge={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ge),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new nn(f.textureWidth,f.textureHeight,{format:ci,type:Un,depthTexture:new yi(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(o,t,K),o.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new nn(u.framebufferWidth,u.framebufferHeight,{format:ci,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),fe.setContext(o),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(q){for(let re=0;re<q.removed.length;re++){const K=q.removed[re],me=T.indexOf(K);me>=0&&(T[me]=null,w[me].disconnect(K))}for(let re=0;re<q.added.length;re++){const K=q.added[re];let me=T.indexOf(K);if(me===-1){for(let ge=0;ge<w.length;ge++)if(ge>=T.length){T.push(K),me=ge;break}else if(T[ge]===null){T[ge]=K,me=ge;break}if(me===-1)break}const ce=w[me];ce&&ce.connect(K)}}function z(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let re=q.near,K=q.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(K=m.depthFar)),I.near=E.near=b.near=re,I.far=E.far=b.far=K,(N!==I.near||C!==I.far)&&(o.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,C=I.far),I.layers.mask=q.layers.mask|6,b.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;const me=q.parent,ce=I.cameras;z(I,me);for(let ge=0;ge<ce.length;ge++)z(ce[ge],me);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),V(q,I,me)};function V(q,re,K){K===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ao*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return g[q]};let Y=null;function X(q,re){if(h=re.getViewerPose(c||r),p=re,h!==null){const K=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let me=!1;K.length!==I.cameras.length&&(I.cameras.length=0,me=!0);for(let Re=0;Re<K.length;Re++){const Be=K[Re];let Q=null;if(u!==null)Q=u.getViewport(Be);else{const Z=d.getViewSubImage(f,Be);Q=Z.viewport,Re===0&&(e.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(M))}let H=L[Re];H===void 0&&(H=new Vn,H.layers.enable(Re),H.viewport=new Nt,L[Re]=H),H.matrix.fromArray(Be.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Be.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Q.x,Q.y,Q.width,Q.height),Re===0&&(I.matrix.copy(H.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),me===!0&&I.cameras.push(H)}const ce=o.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Re=d.getDepthInformation(K[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,o.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<K.length;Re++){const Be=K[Re].camera;if(Be){let Q=g[Be];Q||(Q=new Eh,g[Be]=Q);const H=d.getCameraImage(Be);Q.sourceTexture=H}}}}for(let K=0;K<w.length;K++){const me=T[K],ce=w[K];me!==null&&ce!==void 0&&ce.update(me,re,c||r)}Y&&Y(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}const fe=new Bh;fe.setAnimationLoop(X),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}}const Tv=new Et,Jh=new ct;Jh.set(-1,0,0,0,1,0,0,0,1);function Av(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function o(m,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function Rv(i,e,t,n){let o={},s={};function r(_,S){const M=S.program;n.uniformBlockBinding(_,M,o[_.id])}function a(_,S){let M=o[_.id];M===void 0&&(p(_),M=l(_),o[_.id]=M,_.addEventListener("dispose",m));const w=S.program;n.updateUBOMapping(_,w);const T=e.render.frame;s[_.id]!==T&&(c(_),s[_.id]=T)}function l(_){const S=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){const S=o[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=M.length;T<x;T++){const y=M[T];if(Array.isArray(y))for(let A=0,b=y.length;A<b;A++)h(y[A],T,A,w);else h(y,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,M,w){if(f(_,S,M,w)===!0){const T=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){const b=x[A],E=v(b,!0);d(b,_.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function f(_,S,M,w){const T=_.value,x=S+"_"+M;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);const y=w[x];let A=!1;for(let b=0;b<T.length;b++)u(T[b],y,b)===!0&&(A=!0);return A}return u(T,w,x)}function u(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){const S=_.uniforms;let M=0;const w=16;for(let x=0,y=S.length;x<y;x++){const A=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,E=A.length;b<E;b++){const L=A[b],I=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(S[x])||Array.isArray(L.value);let C=M;for(let P=0,F=I.length;P<F;P++){const z=I[P],V=v(z,N),Y=M%w,X=Y%V.boundary,fe=Y+X;M+=X,fe!==0&&w-fe<V.storage&&(M+=w-fe),P===0&&(C=M),M+=V.storage}const D=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new D((M-C)/Float32Array.BYTES_PER_ELEMENT),L.__offset=C}}const T=M%w;return T>0&&(M+=w-T),_.__size=M,_.__cache={},this}function v(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):at("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function g(){for(const _ in o)i.deleteBuffer(o[_]);o={},s={}}return{bind:r,update:a,dispose:g}}const Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oi=null;function Pv(){return oi===null&&(oi=new Sh(Cv,16,16,$i,tn),oi.name="DFG_LUT",oi.minFilter=wn,oi.magFilter=wn,oi.wrapS=Pn,oi.wrapT=Pn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}class Lv{constructor(e={}){const{canvas:t=Yf(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=u,m=new Set([kl,Gl,Bl]),g=new Set([Un,hi,so,Es,Fl,zl]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,T=null;const x=[],y=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let E=!1,L=null,I=null,N=null,C=null;this._outputColorSpace=He;let D=0,P=0,F=null,z=-1,V=null;const Y=new Nt,X=new Nt;let fe=null;const q=new Se(0);let re=0,K=t.width,me=t.height,ce=1,ge=null,Xe=null;const Re=new Nt(0,0,K,me),Be=new Nt(0,0,K,me);let Q=!1;const H=new lo,Z=new Yl;let ie=!1,de=!1;const ue=new Et,De=new B,Ae=new Nt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function Ye(){return F===null?ce:1}let G=n;function Te(U,W){return t.getContext(U,W)}let pe,Ie,se,ze,Ee,Ue,O,R,J,te,j,ye,ve,oe,le,Ce,Oe,k,$,be,Pe,Le,Fe;try{const U={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cl}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){const W="webgl2";if(G=Te(W,U),G===null)throw Te(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(U){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),At("WebGLRenderer: "+U.message),U}function $e(){pe=new Ng(G),pe.init(),Pe=new Sv(G,pe),Ie=new bg(G,pe,e,Pe),se=new _v(G,pe),Ie.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),I=G.createFramebuffer(),N=G.createFramebuffer(),C=G.createFramebuffer(),ze=new Fg(G),Ee=new ov,Ue=new Mv(G,pe,se,Ee,Ie,Pe,ze),O=new Ig(b),R=new Up(G),Le=new Sg(G,R),J=new Ug(G,R,ze,Le),te=new Bg(G,J,R,Le,ze),k=new zg(G,Ie,Ue),le=new wg(Ee),j=new sv(b,O,pe,Ie,Le,le),ye=new Av(b,Ee),ve=new av,oe=new dv(pe),Oe=new Mg(b,O,se,te,p,l),Ce=new vv(b,te,Ie),Fe=new Rv(G,ze,Ie,se),$=new yg(G,pe,ze),be=new Og(G,pe,ze),ze.programs=j.programs,b.capabilities=Ie,b.extensions=pe,b.properties=Ee,b.renderLists=ve,b.shadowMap=Ce,b.state=se,b.info=ze}v!==Un&&(A=new kg(v,t.width,t.height,a,o,s));const xe=new Ev(b,G);this.xr=xe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const U=pe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=pe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(U){U===void 0||U===ce||(ce=U,this.setSize(K,me,!1))},this.getSize=function(U){return U.set(K,me)},this.setSize=function(U,W,he=!0){if(xe.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}K=U,me=W,t.width=Math.floor(U*ce),t.height=Math.floor(W*ce),he===!0&&(t.style.width=U+"px",t.style.height=W+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,W)},this.getDrawingBufferSize=function(U){return U.set(K*ce,me*ce).floor()},this.setDrawingBufferSize=function(U,W,he){K=U,me=W,ce=he,t.width=Math.floor(U*he),t.height=Math.floor(W*he),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,W)},this.setEffects=function(U){if(v===Un){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let W=0;W<U.length;W++)if(U[W].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(Y)},this.getViewport=function(U){return U.copy(Re)},this.setViewport=function(U,W,he,ee){U.isVector4?Re.set(U.x,U.y,U.z,U.w):Re.set(U,W,he,ee),se.viewport(Y.copy(Re).multiplyScalar(Ye()).round())},this.getScissor=function(U){return U.copy(Be)},this.setScissor=function(U,W,he,ee){U.isVector4?Be.set(U.x,U.y,U.z,U.w):Be.set(U,W,he,ee),se.scissor(X.copy(Be).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(U){se.setScissorTest(Q=U)},this.setOpaqueSort=function(U){ge=U},this.setTransparentSort=function(U){Xe=U},this.getClearColor=function(U){return U.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(U=!0,W=!0,he=!0){let ee=0;if(U){let ae=!1;if(F!==null){const Ge=F.texture.format;ae=m.has(Ge)}if(ae){const Ge=F.texture.type,je=g.has(Ge),ke=Oe.getClearColor(),qe=Oe.getClearAlpha(),ot=ke.r,lt=ke.g,Mt=ke.b;je?(_[0]=ot,_[1]=lt,_[2]=Mt,_[3]=qe,G.clearBufferuiv(G.COLOR,0,_)):(S[0]=ot,S[1]=lt,S[2]=Mt,S[3]=qe,G.clearBufferiv(G.COLOR,0,S))}else ee|=G.COLOR_BUFFER_BIT}W&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),L=U},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),A!==null&&A.dispose(),Oe.dispose(),ve.dispose(),oe.dispose(),Ue.dispose(),Ee.dispose(),O.dispose(),te.dispose(),J.dispose(),Le.dispose(),Fe.dispose(),j.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",gn),xe.removeEventListener("sessionend",on),rn.stop()};function nt(U){U.preventDefault(),_c("WebGLRenderer: Context Lost."),E=!0}function Qe(){_c("WebGLRenderer: Context Restored."),E=!1;const U=ze.autoReset,W=Ce.enabled,he=Ce.autoUpdate,ee=Ce.needsUpdate,ae=Ce.type;$e(),ze.autoReset=U,Ce.enabled=W,Ce.autoUpdate=he,Ce.needsUpdate=ee,Ce.type=ae}function Me(U){At("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Je(U){const W=U.target;W.removeEventListener("dispose",Je),gt(W)}function gt(U){xt(U),Ee.remove(U)}function xt(U){const W=Ee.get(U).programs;W!==void 0&&(W.forEach(function(he){j.releaseProgram(he)}),(U.isShaderMaterial||U.isNodeMaterial)&&j.releaseShaderCache(U))}this.renderBufferDirect=function(U,W,he,ee,ae,Ge){W===null&&(W=Ke);const je=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,ke=Ht(U,W,he,ee,ae);se.setMaterial(ee,je);let qe=he.index,ot=1;if(ee.wireframe===!0){if(qe=J.getWireframeAttribute(he),qe===void 0)return;ot=2}const lt=he.drawRange,Mt=he.attributes.position;let tt=lt.start*ot,vt=(lt.start+lt.count)*ot;Ge!==null&&(tt=Math.max(tt,Ge.start*ot),vt=Math.min(vt,(Ge.start+Ge.count)*ot)),qe!==null?(tt=Math.max(tt,0),vt=Math.min(vt,qe.count)):Mt!=null&&(tt=Math.max(tt,0),vt=Math.min(vt,Mt.count));const Xt=vt-tt;if(Xt<0||Xt===1/0)return;Le.setup(ae,ee,ke,he,qe);let Ot,Ut=$;if(qe!==null&&(Ot=R.get(qe),Ut=be,Ut.setIndex(Ot)),ae.isMesh)ee.wireframe===!0?(se.setLineWidth(ee.wireframeLinewidth*Ye()),Ut.setMode(G.LINES)):Ut.setMode(G.TRIANGLES);else if(ae.isLine){let _n=ee.linewidth;_n===void 0&&(_n=1),se.setLineWidth(_n*Ye()),ae.isLineSegments?Ut.setMode(G.LINES):ae.isLineLoop?Ut.setMode(G.LINE_LOOP):Ut.setMode(G.LINE_STRIP)}else ae.isPoints?Ut.setMode(G.POINTS):ae.isSprite&&Ut.setMode(G.TRIANGLES);if(ae.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const _n=ae._multiDrawStarts,et=ae._multiDrawCounts,En=ae._multiDrawCount,Pt=qe?R.get(qe).bytesPerElement:1,Hi=Ee.get(ee).currentProgram.getUniforms();for(let Mn=0;Mn<En;Mn++)Hi.setValue(G,"_gl_DrawID",Mn),Ut.render(_n[Mn]/Pt,et[Mn])}else if(ae.isInstancedMesh)Ut.renderInstances(tt,Xt,ae.count);else if(he.isInstancedBufferGeometry){const _n=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,et=Math.min(he.instanceCount,_n);Ut.renderInstances(tt,Xt,et)}else Ut.render(tt,Xt)};function Ct(U,W,he,ee){L!==null&&U.isNodeMaterial&&L.setObject(ee,U),ie===!0&&le.setState(U,he,!1),U.transparent===!0&&U.side===pn&&U.forceSinglePass===!1?(U.side=An,U.needsUpdate=!0,Ze(U,W,ee),U.side=Ui,U.needsUpdate=!0,Ze(U,W,ee),U.side=pn):Ze(U,W,ee)}this.compile=function(U,W,he=null){he===null&&(he=U),L!==null&&L.renderStart(U,W,he),T=oe.get(he),T.init(W),y.push(T),he.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(T.pushLight(ae),ae.castShadow&&T.pushShadow(ae))}),U!==he&&U.traverseVisible(function(ae){ae.isLight&&ae.layers.test(W.layers)&&(T.pushLight(ae),ae.castShadow&&T.pushShadow(ae))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),de=this.localClippingEnabled,ie=le.init(this.clippingPlanes,de),ie===!0&&le.setGlobalState(this.clippingPlanes,W),L!==null&&Ce.render(T.state.shadowsArray,he,W);const ee=new Set;return U.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Ge=ae.material;if(Ge)if(Array.isArray(Ge))for(let je=0;je<Ge.length;je++){const ke=Ge[je];Ct(ke,he,W,ae),ee.add(ke)}else Ct(Ge,he,W,ae),ee.add(Ge)}),T=y.pop(),L!==null&&L.renderEnd(),ee},this.compileAsync=function(U,W,he=null){const ee=this.compile(U,W,he);return new Promise(ae=>{function Ge(){if(ee.forEach(function(je){const qe=Ee.get(je).currentProgram;(qe===void 0||qe.isReady())&&ee.delete(je)}),ee.size===0){ae(U);return}setTimeout(Ge,10)}pe.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let sn=null;function Gt(U){sn&&sn(U)}function gn(){rn.stop()}function on(){rn.start()}const rn=new Bh;rn.setAnimationLoop(Gt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(U){sn=U,xe.setAnimationLoop(U),U===null?rn.stop():rn.start()},xe.addEventListener("sessionstart",gn),xe.addEventListener("sessionend",on),this.render=function(U,W){if(W!==void 0&&W.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(U,W);const he=xe.enabled===!0&&xe.isPresenting===!0,ee=A!==null&&(F===null||he)&&A.begin(b,F);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(W),W=xe.getCamera()),U.isScene===!0&&U.onBeforeRender(b,U,W,F),T=oe.get(U,y.length),T.init(W),T.state.textureUnits=Ue.getTextureUnits(),y.push(T),ue.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Z.setFromArrayCamera(W):H.setFromProjectionMatrix(ue,ei,W.reversedDepth),de=this.localClippingEnabled,ie=le.init(this.clippingPlanes,de),w=ve.get(U,x.length),w.init(),x.push(w),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){const je=b.xr.getDepthSensingMesh();je!==null&&It(je,W,-1/0,b.sortObjects)}It(U,W,0,b.sortObjects),w.finish(),L!==null&&L.updateLights(T.state.lightsArray),b.sortObjects===!0&&w.sort(ge,Xe),Ne=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ne&&Oe.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),ie===!0&&le.beginShadows();const ae=T.state.shadowsArray;if(Ce.render(ae,U,W),ie===!0&&le.endShadows(),(ee&&A.hasRenderPass())===!1){const je=w.opaque,ke=w.transmissive;if(T.setupLights(),W.isArrayCamera){const qe=W.cameras;if(ke.length>0)for(let ot=0,lt=qe.length;ot<lt;ot++){const Mt=qe[ot];Gn(je,ke,U,Mt)}Ne&&Oe.render(U);for(let ot=0,lt=qe.length;ot<lt;ot++){const Mt=qe[ot];Bn(w,U,Mt,Mt.viewport)}}else ke.length>0&&Gn(je,ke,U,W),Ne&&Oe.render(U),Bn(w,U,W)}F!==null&&P===0&&(Ue.updateMultisampleRenderTarget(F),Ue.updateRenderTargetMipmap(F)),ee&&A.end(b),U.isScene===!0&&U.onAfterRender(b,U,W),Le.resetDefaultState(),z=-1,V=null,y.pop(),y.length>0?(T=y[y.length-1],Ue.setTextureUnits(T.state.textureUnits),ie===!0&&le.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function It(U,W,he,ee){if(U.visible===!1)return;if(U.layers.test(W.layers)){if(U.isGroup)he=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(W);else if(U.isLight)T.pushLight(U),U.castShadow&&T.pushShadow(U);else if(U.isSprite){const je=W.isArrayCamera?Z:H;if(!U.frustumCulled||U.intersectsFrustum(je)){ee&&Ae.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ue);const ke=te.update(U),qe=U.material;qe.visible&&w.push(U,ke,qe,he,Ae.z,null,W)}}else if(U.isMesh||U.isLine||U.isPoints){const je=W.isArrayCamera?Z:H;if(!U.frustumCulled||U.intersectsFrustum(je)){const ke=te.update(U),qe=U.material;if(ee&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ae.copy(U.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ae.copy(ke.boundingSphere.center)),Ae.applyMatrix4(U.matrixWorld).applyMatrix4(ue)),Array.isArray(qe)){const ot=ke.groups;for(let lt=0,Mt=ot.length;lt<Mt;lt++){const tt=ot[lt],vt=qe[tt.materialIndex];vt&&vt.visible&&w.push(U,ke,vt,he,Ae.z,tt,W)}}else qe.visible&&w.push(U,ke,qe,he,Ae.z,null,W)}}}const Ge=U.children;for(let je=0,ke=Ge.length;je<ke;je++)It(Ge[je],W,he,ee)}function Bn(U,W,he,ee){const{opaque:ae,transmissive:Ge,transparent:je}=U;T.setupLightsView(he),ie===!0&&le.setGlobalState(b.clippingPlanes,he),ee&&se.viewport(Y.copy(ee)),ae.length>0&&kn(ae,W,he),Ge.length>0&&kn(Ge,W,he),je.length>0&&kn(je,W,he),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Gn(U,W,he,ee){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){const tt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new nn(1,1,{generateMipmaps:!0,type:tt?tn:Un,minFilter:ji,samples:Math.max(4,Ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ge=T.state.transmissionRenderTarget[ee.id],je=ee.viewport||Y;Ge.setSize(je.z*b.transmissionResolutionScale,je.w*b.transmissionResolutionScale);const ke=b.getRenderTarget(),qe=b.getActiveCubeFace(),ot=b.getActiveMipmapLevel();b.setRenderTarget(Ge),b.getClearColor(q),re=b.getClearAlpha(),re<1&&b.setClearColor(16777215,.5),b.clear(),Ne&&Oe.render(he);const lt=b.toneMapping;b.toneMapping=Mi;const Mt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),ie===!0&&le.setGlobalState(b.clippingPlanes,ee),kn(U,he,ee),Ue.updateMultisampleRenderTarget(Ge),Ue.updateRenderTargetMipmap(Ge),pe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let vt=0,Xt=W.length;vt<Xt;vt++){const Ot=W[vt],{object:Ut,geometry:_n,material:et,group:En}=Ot;if(et.side===pn&&Ut.layers.test(ee.layers)){const Pt=et.side;et.side=An,et.needsUpdate=!0,ne(Ut,he,ee,_n,et,En),et.side=Pt,et.needsUpdate=!0,tt=!0}}tt===!0&&(Ue.updateMultisampleRenderTarget(Ge),Ue.updateRenderTargetMipmap(Ge))}b.setRenderTarget(ke,qe,ot),b.setClearColor(q,re),Mt!==void 0&&(ee.viewport=Mt),b.toneMapping=lt}function kn(U,W,he){const ee=W.isScene===!0?W.overrideMaterial:null;for(let ae=0,Ge=U.length;ae<Ge;ae++){const je=U[ae],{object:ke,geometry:qe,group:ot}=je;let lt=je.material;lt.allowOverride===!0&&ee!==null&&(lt=ee),ke.layers.test(he.layers)&&ne(ke,W,he,qe,lt,ot)}}function ne(U,W,he,ee,ae,Ge){L!==null&&ae.isNodeMaterial&&L.setObject(U,ae),U.onBeforeRender(b,W,he,ee,ae,Ge),U.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ae.onBeforeRender(b,W,he,ee,U,Ge),ae.transparent===!0&&ae.side===pn&&ae.forceSinglePass===!1?(ae.side=An,ae.needsUpdate=!0,b.renderBufferDirect(he,W,ee,ae,U,Ge),ae.side=Ui,ae.needsUpdate=!0,b.renderBufferDirect(he,W,ee,ae,U,Ge),ae.side=pn):b.renderBufferDirect(he,W,ee,ae,U,Ge),U.onAfterRender(b,W,he,ee,ae,Ge)}function we(U){let W=0;for(const he of U)he.texture!==null&&W++;return W}function Ze(U,W,he){W.isScene!==!0&&(W=Ke);const ee=Ee.get(U),ae=T.state.lights,Ge=T.state.shadowsArray,je=ae.state.version,ke=j.getParameters(U,ae.state,Ge,W,he,T.state.lightProbeGridArray),qe=j.getProgramCacheKey(ke);let ot=ee.programs;ee.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;const lt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ee.envMap=O.get(U.envMap||ee.environment,lt),ee.envMapRotation=ee.environment!==null&&U.envMap===null?W.environmentRotation:U.envMapRotation,ot===void 0&&(U.addEventListener("dispose",Je),ot=new Map,ee.programs=ot,ee.programVariants=new Map);let Mt=ot.get(qe);if(Mt!==void 0){if(ee.currentProgram===Mt&&ee.lightsStateVersion===je)return _t(U,ke),Mt}else ke.uniforms=j.getUniforms(U),L!==null&&U.isNodeMaterial&&L.build(U,he,ke),U.onBeforeCompile(ke,b),Mt=j.acquireProgram(ke,qe),ot.set(qe,Mt),ee.uniforms=ke.uniforms;const tt=ee.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(tt.clippingPlanes=le.uniform),_t(U,ke),ee.needsLights=ki(U),ee.lightsStateVersion=je,ee.needsLights&&(tt.ambientLightColor.value=ae.state.ambient,tt.sunLights.value=ae.state.sun,tt.sunLightShadows.value=ae.state.sunShadow,tt.directionalLights.value=ae.state.directional,tt.directionalLightShadows.value=ae.state.directionalShadow,tt.spotLights.value=ae.state.spot,tt.spotLightShadows.value=ae.state.spotShadow,tt.rectAreaLights.value=ae.state.rectArea,tt.ltc_1.value=ae.state.rectAreaLTC1,tt.ltc_2.value=ae.state.rectAreaLTC2,tt.pointLights.value=ae.state.point,tt.pointLightShadows.value=ae.state.pointShadow,tt.hemisphereLights.value=ae.state.hemi,tt.sunShadowMatrix.value=ae.state.sunShadowMatrix,tt.sunShadowCascade.value=ae.state.sunShadowCascade,tt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,tt.spotLightMatrix.value=ae.state.spotLightMatrix,tt.spotLightMap.value=ae.state.spotLightMap,tt.pointShadowMatrix.value=ae.state.pointShadowMatrix),ee.numLightProbeGrids=we(T.state.lightProbeGridArray),ee.currentProgram=Mt,ee.uniformsList=null,Mt}function ut(U,W,he,ee,ae){const Ge=Ee.get(U),je=Ge.currentProgram.id+","+ee+","+ae;let ke=Ge.programVariants.get(je);return ke===void 0?(ke=Ze(U,W,he),Ge.programVariants.set(je,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=ee,Ge.toneMapping=ae),ke}function yt(U){if(U.uniformsList===null){const W=U.currentProgram.getUniforms();U.uniformsList=fr.seqWithValue(W.seq,U.uniforms)}return U.uniformsList}function _t(U,W){const he=Ee.get(U);he.outputColorSpace=W.outputColorSpace,he.batching=W.batching,he.batchingColor=W.batchingColor,he.instancing=W.instancing,he.instancingColor=W.instancingColor,he.instancingMorph=W.instancingMorph,he.skinning=W.skinning,he.morphTargets=W.morphTargets,he.morphNormals=W.morphNormals,he.morphColors=W.morphColors,he.morphTargetsCount=W.morphTargetsCount,he.numClippingPlanes=W.numClippingPlanes,he.numIntersection=W.numClipIntersection,he.vertexAlphas=W.vertexAlphas,he.vertexTangents=W.vertexTangents,he.toneMapping=W.toneMapping}function Ht(U,W,he,ee,ae){W.isScene!==!0&&(W=Ke),Ue.resetTextureUnits();const Ge=W.fog,je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,ke=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:St.workingColorSpace,qe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ot=O.get(ee.envMap||je,qe),lt=ee.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Mt=!!he.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),tt=!!he.morphAttributes.position,vt=!!he.morphAttributes.normal,Xt=!!he.morphAttributes.color;let Ot=Mi;ee.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ot=b.toneMapping);const Ut=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,_n=Ut!==void 0?Ut.length:0,et=Ee.get(ee),En=T.state.lights;if(ie===!0&&(de===!0||U!==V)){const zt=U===V&&ee.id===z;le.setState(ee,U,zt)}let Pt=!1,Hi=!1;ee.version===et.__version?et.needsLights&&et.lightsStateVersion!==En.state.version||ae.isBatchedMesh&&et.batching===!1||!ae.isBatchedMesh&&et.batching===!0||ae.isBatchedMesh&&et.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&et.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&et.instancing===!1||!ae.isInstancedMesh&&et.instancing===!0||ae.isSkinnedMesh&&et.skinning===!1||!ae.isSkinnedMesh&&et.skinning===!0||ae.isInstancedMesh&&et.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&et.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&et.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&et.instancingMorph===!1&&ae.morphTexture!==null||et.envMap!==ot||ee.fog===!0&&et.fog!==Ge||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==le.numPlanes||et.numIntersection!==le.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==Mt||et.morphTargets!==tt||et.morphNormals!==vt||et.morphColors!==Xt||et.morphTargetsCount!==_n||et.numLightProbeGrids!==we(T.state.lightProbeGridArray)?Pt=!0:(et.outputColorSpace!==ke||et.toneMapping!==Ot)&&(Hi=!0):(Pt=!0,et.__version=ee.version);let Mn=et.currentProgram;(Pt===!0||Hi===!0)&&(Mn=Hi===!0?ut(ee,W,ae,ke,Ot):Ze(ee,W,ae),L&&ee.isNodeMaterial&&L.onUpdateProgram(ee,Mn,et));let _o=!1,Ai=!1,Vi=!1;const Tt=Mn.getUniforms(),dn=et.uniforms;if(se.useProgram(Mn.program)&&(_o=!0,Ai=!0,Vi=!0),ee.id!==z&&(z=ee.id,Ai=!0),_o||V!==U){se.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Tt.setValue(G,"projectionMatrix",U.projectionMatrix),Tt.setValue(G,"viewMatrix",U.matrixWorldInverse);const an=Tt.map.cameraPosition;an!==void 0&&an.setValue(G,De.setFromMatrixPosition(U.matrixWorld)),Ie.logarithmicDepthBuffer&&Tt.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Tt.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),V!==U&&(V=U,Ai=!0,Vi=!0)}if(et.needsLights&&(En.state.sunShadowMap.length>0&&Tt.setValue(G,"sunShadowMap",En.state.sunShadowMap,Ue),En.state.directionalShadowMap.length>0&&Tt.setValue(G,"directionalShadowMap",En.state.directionalShadowMap,Ue),En.state.spotShadowMap.length>0&&Tt.setValue(G,"spotShadowMap",En.state.spotShadowMap,Ue),En.state.pointShadowMap.length>0&&Tt.setValue(G,"pointShadowMap",En.state.pointShadowMap,Ue)),ae.isSkinnedMesh){Tt.setOptional(G,ae,"bindMatrix"),Tt.setOptional(G,ae,"bindMatrixInverse");const zt=ae.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Tt.setValue(G,"boneTexture",zt.boneTexture,Ue))}ae.isBatchedMesh&&(Tt.setOptional(G,ae,"batchingTexture"),Tt.setValue(G,"batchingTexture",ae._matricesTexture,Ue),Tt.setOptional(G,ae,"batchingIdTexture"),Tt.setValue(G,"batchingIdTexture",ae._indirectTexture,Ue),Tt.setOptional(G,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Tt.setValue(G,"batchingColorTexture",ae._colorsTexture,Ue));const Yn=he.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&k.update(ae,he,Mn),(Ai||et.receiveShadow!==ae.receiveShadow)&&(et.receiveShadow=ae.receiveShadow,Tt.setValue(G,"receiveShadow",ae.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(dn.envMapIntensity.value=W.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Pv()),Ai){if(Tt.setValue(G,"toneMappingExposure",b.toneMappingExposure),et.needsLights&&Rn(dn,Vi),Ge&&ee.fog===!0&&ye.refreshFogUniforms(dn,Ge),ye.refreshMaterialUniforms(dn,ee,ce,me,T.state.transmissionRenderTarget[U.id]),et.needsLights&&et.numLightProbeGrids>0){const zt=M;let an=0;for(const ni of T.state.lightProbeGridArray)ni.texture!==null&&(zt.textures[an]=ni.texture,zt.min[an]=ni.boundingBox.min,zt.max[an]=ni.boundingBox.max,zt.resolution[an]=ni.resolution,zt.intensity[an]=ni.intensity,an++);for(const ni in zt)zt[ni].length=an;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution,dn.probesIntensity.value=zt.intensity}fr.upload(G,yt(et),dn,Ue)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(fr.upload(G,yt(et),dn,Ue),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Tt.setValue(G,"center",ae.center),Tt.setValue(G,"modelViewMatrix",ae.modelViewMatrix),Tt.setValue(G,"normalMatrix",ae.normalMatrix),Tt.setValue(G,"modelMatrix",ae.matrixWorld),ee.uniformsGroups!==void 0){const zt=ee.uniformsGroups;for(let an=0,ni=zt.length;an<ni;an++){const fc=zt[an];Fe.update(fc,Mn),Fe.bind(fc,Mn)}}return Mn}function Rn(U,W){U.ambientLightColor.needsUpdate=W,U.sunLights.needsUpdate=W,U.sunLightShadows.needsUpdate=W,U.directionalLights.needsUpdate=W,U.directionalLightShadows.needsUpdate=W,U.pointLights.needsUpdate=W,U.pointLightShadows.needsUpdate=W,U.spotLights.needsUpdate=W,U.spotLightShadows.needsUpdate=W,U.rectAreaLights.needsUpdate=W,U.hemisphereLights.needsUpdate=W}function ki(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(U,W,he){const ee=Ee.get(U);ee.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ee.get(U.texture).__webglTexture=W,Ee.get(U.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:he,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,W){const he=Ee.get(U);he.__webglFramebuffer=W,he.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(U,W=0,he=0){F=U,D=W,P=he;let ee=null,ae=!1,Ge=!1;if(U){const ke=Ee.get(U);if(ke.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(G.FRAMEBUFFER,ke.__webglFramebuffer),Y.copy(U.viewport),X.copy(U.scissor),fe=U.scissorTest,se.viewport(Y),se.scissor(X),se.setScissorTest(fe),z=-1;return}else if(ke.__webglFramebuffer===void 0)Ue.setupRenderTarget(U);else if(ke.__hasExternalTextures)Ue.rebindTextures(U,Ee.get(U.texture).__webglTexture,Ee.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const lt=U.depthTexture;if(ke.__boundDepthTexture!==lt){if(lt!==null&&Ee.has(lt)&&(U.width!==lt.image.width||U.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(U)}}const qe=U.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ge=!0);const ot=Ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ot[W])?ee=ot[W][he]:ee=ot[W],ae=!0):U.samples>0&&Ue.useMultisampledRTT(U)===!1?ee=Ee.get(U).__webglMultisampledFramebuffer:Array.isArray(ot)?ee=ot[he]:ee=ot,Y.copy(U.viewport),X.copy(U.scissor),fe=U.scissorTest}else Y.copy(Re).multiplyScalar(ce).round(),X.copy(Be).multiplyScalar(ce).round(),fe=Q;if(he!==0&&(ee=I),se.bindFramebuffer(G.FRAMEBUFFER,ee)&&se.drawBuffers(U,ee),se.viewport(Y),se.scissor(X),se.setScissorTest(fe),ae){const ke=Ee.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,he)}else if(Ge){const ke=W;for(let qe=0;qe<U.textures.length;qe++){const ot=Ee.get(U.textures[qe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+qe,ot.__webglTexture,he,ke)}}else if(U!==null&&he!==0){const ke=Ee.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ke.__webglTexture,he)}z=-1};function Ti(U){const W=Ee.get(U);return(W.__readFormat!==U.format||W.__readType!==U.type)&&(W.__readFormat=U.format,W.__readType=U.type,W.__formatReadable=Ie.textureFormatReadable(U.format),W.__typeReadable=Ie.textureTypeReadable(U.type)),W}this.readRenderTargetPixels=function(U,W,he,ee,ae,Ge,je,ke=0){if(!(U&&U.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),Array.isArray(qe)&&(qe=qe[0]),qe){const ot=se.getBoundFramebuffer(G.READ_FRAMEBUFFER);se.bindFramebuffer(G.READ_FRAMEBUFFER,qe);try{const lt=U.textures[ke],Mt=lt.format,tt=lt.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);const vt=Ti(lt);if(vt.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=U.width-ee&&he>=0&&he<=U.height-ae&&G.readPixels(W,he,ee,ae,Pe.convert(Mt),Pe.convert(tt),Ge)}finally{se.bindFramebuffer(G.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(U,W,he,ee,ae,Ge,je,ke=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),Array.isArray(qe)&&(qe=qe[0]),qe)if(W>=0&&W<=U.width-ee&&he>=0&&he<=U.height-ae){const ot=se.getBoundFramebuffer(G.READ_FRAMEBUFFER);se.bindFramebuffer(G.READ_FRAMEBUFFER,qe);const lt=U.textures[ke],Mt=lt.format,tt=lt.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);const vt=Ti(lt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Xt),G.bufferData(G.PIXEL_PACK_BUFFER,Ge.byteLength,G.STREAM_READ),G.readPixels(W,he,ee,ae,Pe.convert(Mt),Pe.convert(tt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(G.READ_FRAMEBUFFER,ot);const Ot=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zf(G,Ot,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Xt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ge),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Xt),G.deleteSync(Ot),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,W=null,he=0){const ee=Math.pow(2,-he),ae=Math.floor(U.image.width*ee),Ge=Math.floor(U.image.height*ee),je=W!==null?W.x:0,ke=W!==null?W.y:0;Ue.setTexture2D(U,0),se.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,he,0,0,je,ke,ae,Ge),se.unbindTexture()},this.copyTextureToTexture=function(U,W,he=null,ee=null,ae=0,Ge=0){let je,ke,qe,ot,lt,Mt,tt,vt,Xt;const Ot=U.isCompressedTexture?U.mipmaps[Ge]:U.image;if(he!==null)je=he.max.x-he.min.x,ke=he.max.y-he.min.y,qe=he.isBox3?he.max.z-he.min.z:1,ot=he.min.x,lt=he.min.y,Mt=he.isBox3?he.min.z:0;else{const Tt=Math.pow(2,-ae);je=Math.floor(U.width*Tt),ke=Math.floor(U.height*Tt),U.isDataArrayTexture?qe=Ot.depth:U.isData3DTexture?qe=Math.floor(Ot.depth*Tt):qe=1,ot=0,lt=0,Mt=0}ee!==null?(tt=ee.x,vt=ee.y,Xt=ee.z):(tt=0,vt=0,Xt=0);const Ut=Pe.convert(W.format),_n=Pe.convert(W.type);let et;W.isData3DTexture?(Ue.setTexture3D(W,0),et=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ue.setTexture2DArray(W,0),et=G.TEXTURE_2D_ARRAY):(Ue.setTexture2D(W,0),et=G.TEXTURE_2D),se.activeTexture(G.TEXTURE0),se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),se.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);const En=se.getParameter(G.UNPACK_ROW_LENGTH),Pt=se.getParameter(G.UNPACK_IMAGE_HEIGHT),Hi=se.getParameter(G.UNPACK_SKIP_PIXELS),Mn=se.getParameter(G.UNPACK_SKIP_ROWS),_o=se.getParameter(G.UNPACK_SKIP_IMAGES);se.pixelStorei(G.UNPACK_ROW_LENGTH,Ot.width),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot.height),se.pixelStorei(G.UNPACK_SKIP_PIXELS,ot),se.pixelStorei(G.UNPACK_SKIP_ROWS,lt),se.pixelStorei(G.UNPACK_SKIP_IMAGES,Mt);const Ai=U.isDataArrayTexture||U.isData3DTexture,Vi=W.isDataArrayTexture||W.isData3DTexture;if(U.isDepthTexture){const Tt=Ee.get(U),dn=Ee.get(W),Yn=Ee.get(Tt.__renderTarget),zt=Ee.get(dn.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,Yn.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let an=0;an<qe;an++)Ai&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,ae,Mt+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,Ge,Xt+an)),G.blitFramebuffer(ot,lt,ot+je,lt+ke,tt,vt,tt+je,vt+ke,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ae!==0||U.isRenderTargetTexture||Ee.has(U)){const Tt=Ee.get(U),dn=Ee.get(W);se.bindFramebuffer(G.READ_FRAMEBUFFER,N),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,C);for(let Yn=0;Yn<qe;Yn++)Ai?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tt.__webglTexture,ae,Mt+Yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tt.__webglTexture,ae),Vi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,Ge,Xt+Yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,Ge),ae!==0?G.blitFramebuffer(ot,lt,ot+je,lt+ke,tt,vt,tt+je,vt+ke,G.COLOR_BUFFER_BIT,G.NEAREST):Vi?G.copyTexSubImage3D(et,Ge,tt,vt,Xt+Yn,ot,lt,je,ke):G.copyTexSubImage2D(et,Ge,tt,vt,ot,lt,je,ke);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Vi?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(et,Ge,tt,vt,Xt,je,ke,qe,Ut,_n,Ot.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(et,Ge,tt,vt,Xt,Ot.width,Ot.height,qe,Ut,Ot.data):G.texSubImage3D(et,Ge,tt,vt,Xt,je,ke,qe,Ut,_n,Ot):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ge,tt,vt,je,ke,Ut,_n,Ot.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ge,tt,vt,Ot.width,Ot.height,Ut,Ot.data):G.texSubImage2D(G.TEXTURE_2D,Ge,tt,vt,je,ke,Ut,_n,Ot);se.pixelStorei(G.UNPACK_ROW_LENGTH,En),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Hi),se.pixelStorei(G.UNPACK_SKIP_ROWS,Mn),se.pixelStorei(G.UNPACK_SKIP_IMAGES,_o),Ge===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(et),se.unbindTexture()},this.initRenderTarget=function(U){Ee.get(U).__webglFramebuffer===void 0&&Ue.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ue.setTextureCube(U,0):U.isData3DTexture?Ue.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ue.setTexture2DArray(U,0):Ue.setTexture2D(U,0),se.unbindTexture()},this.resetState=function(){D=0,P=0,F=null,se.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const Ru={type:"change"},nc={type:"start"},Qh={type:"end"},Jo=new Ir,Cu=new ai,Dv=Math.cos(70*Yt.DEG2RAD),ln=new B,Cn=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sa=1e-6;class Iv extends Ip{constructor(e,t=null){super(e,t),this.state=Lt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Fi,this._lastTargetPosition=new B,this._quat=new Fi().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ou,this._sphericalDelta=new ou,this._scale=1,this._panOffset=new B,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new B,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Uv.bind(this),this._onPointerDown=Nv.bind(this),this._onPointerUp=Ov.bind(this),this._onContextMenu=Vv.bind(this),this._onMouseWheel=Bv.bind(this),this._onKeyDown=Gv.bind(this),this._onTouchStart=kv.bind(this),this._onTouchMove=Hv.bind(this),this._onMouseDown=Fv.bind(this),this._onMouseMove=zv.bind(this),this._interceptControlDown=Wv.bind(this),this._interceptControlUp=Xv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ru),this.update(),this.state=Lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(n)&&isFinite(o)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),o<-Math.PI?o+=Cn:o>Math.PI&&(o-=Cn),n<=o?this._spherical.theta=Math.max(n,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+o)/2?Math.max(n,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=ln.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Jo.origin.copy(this.object.position),Jo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jo.direction))<Dv?this.object.lookAt(this.target):(Cu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jo.intersectPlane(Cu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Sa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sa||this._lastTargetPosition.distanceToSquared(this.target)>Sa?(this.dispatchEvent(Ru),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let s=ln.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),o=e-n.left,s=t-n.top,r=n.width,a=n.height;this._mouse.x=o/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(n,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(n,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,o=e.pageY-t.y,s=Math.sqrt(n*n+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),o=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(n,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,o=e.pageY-t.y,s=Math.sqrt(n*n+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Nv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Uv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ov(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qh),this.state=Lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Lt.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(nc)}function zv(i){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(i.preventDefault(),this.dispatchEvent(nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qh))}function Gv(i){this.enabled!==!1&&this._handleKeyDown(i)}function kv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1){this.state=Lt.NONE;break}this._handleTouchStartRotate(i),this.state=Lt.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1){this.state=Lt.NONE;break}this._handleTouchStartPan(i),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Lt.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(nc)}function Hv(i){switch(this._trackPointer(i),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Lt.NONE}}function Vv(i){this.enabled!==!1&&i.preventDefault()}function Wv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ml=512,jh=32,Pu=new Nt;function qv(i,e){let t=i.value;Object.defineProperty(i,"value",{get:()=>t,set:n=>{Wn(e),t=n}})}class po extends Ve{constructor(){const e=po.SkyShader,t=new cn({name:e.name,uniforms:ti.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:An,depthWrite:!1});super(new ht(1,1,1),t),qv(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new nn(Ml,Ml,{type:tn,format:Dr,depthBuffer:!1,generateMipmaps:!0,minFilter:ji,magFilter:wn,wrapS:mn,wrapT:mn});const n=new bt;n.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new it([0,2,0,0,2,0],2)),this._noiseMesh=new Ve(n,new cn({name:ya.name,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;const o=new Or(-1,1,1,-1,0,1),s=this._noiseTarget,r=this._noiseMesh;let a=!0;t.uniforms.noiseMap.value=s.texture,t.onBeforeRender=function(c,h,d){a===!0&&(a=!1,l(c,d)),c.getCurrentViewport(Pu),t.uniforms.pixelAngle.value=2/(d.projectionMatrix.elements[5]*Pu.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(d.matrixWorld,2).negate()};function l(c,h){const d=c.getRenderTarget(),f=c.getActiveCubeFace(),u=c.getActiveMipmapLevel(),p=c.xr.enabled,v=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(s),c.render(r,o),c.xr.enabled=p,c.shadowMap.autoUpdate=v,c.setRenderTarget(d,f,u);const m=h.viewport;m!==void 0&&c.state.viewport(m)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}}const ya={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${jh}.0;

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

		}`};po.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Se(.451084,.681483,1)},mieAlbedo:{value:new Se(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Se(.3125,1,.04375)},sunPosition:{value:new B},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new B(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${Ml}.0;
		const float NOISE_CELLS = ${jh}.0;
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

		}`};class Yv extends Ve{constructor(e,t={}){super(e),this.isWater=!0;const n=this,o=t.textureWidth!==void 0?t.textureWidth:512,s=t.textureHeight!==void 0?t.textureHeight:512,r=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,h=t.sunDirection!==void 0?t.sunDirection:new B(.70707,.70707,0),d=new Se(t.sunColor!==void 0?t.sunColor:16777215),f=new Se(t.waterColor!==void 0?t.waterColor:8355711),u=t.eye!==void 0?t.eye:new B(0,0,0),p=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:Ui,m=t.fog!==void 0?t.fog:!1,g=new ai,_=new B,S=new B,M=new B,w=new Et,T=new B(0,0,-1),x=new Nt,y=new B,A=new B,b=new Nt,E=new Et,L=new Vn,I=new nn(o,s,{type:tn}),N={name:"MirrorShader",uniforms:ti.merge([We.fog,We.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Et},sunColor:{value:new Se(8355711)},sunDirection:{value:new B(.70707,.70707,0)},eye:{value:new B},waterColor:{value:new Se(5592405)}}]),vertexShader:`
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
				}`},C=new cn({name:N.name,uniforms:ti.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,transparent:a<1,lights:!0,side:v,fog:m});C.uniforms.mirrorSampler.value=I.texture,C.uniforms.textureMatrix.value=E,C.uniforms.alpha.value=a,C.uniforms.time.value=l,C.uniforms.normalSampler.value=c,C.uniforms.sunColor.value=d,C.uniforms.waterColor.value=f,C.uniforms.sunDirection.value=h,C.uniforms.distortionScale.value=p,C.uniforms.eye.value=u,n.material=C,n.onBeforeRender=function(D,P,F){if(S.setFromMatrixPosition(n.matrixWorld),M.setFromMatrixPosition(F.matrixWorld),w.extractRotation(n.matrixWorld),_.set(0,0,1),_.applyMatrix4(w),y.subVectors(S,M),y.dot(_)>0)return;y.reflect(_).negate(),y.add(S),w.extractRotation(F.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(M),A.subVectors(S,T),A.reflect(_).negate(),A.add(S),L.position.copy(y),L.up.set(0,1,0),L.up.applyMatrix4(w),L.up.reflect(_),L.lookAt(A),L.far=F.far,L.updateMatrixWorld(),L.projectionMatrix.copy(F.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(L.projectionMatrix),E.multiply(L.matrixWorldInverse),g.setFromNormalAndCoplanarPoint(_,S),g.applyMatrix4(L.matrixWorldInverse),x.set(g.normal.x,g.normal.y,g.normal.z,g.constant);const z=L.projectionMatrix;b.x=(Math.sign(x.x)+z.elements[8])/z.elements[0],b.y=(Math.sign(x.y)+z.elements[9])/z.elements[5],b.z=-1,b.w=(1+z.elements[10])/z.elements[14],x.multiplyScalar(2/x.dot(b)),z.elements[2]=x.x,z.elements[6]=x.y,z.elements[10]=x.z+1-r,z.elements[14]=x.w,u.setFromMatrixPosition(F.matrixWorld);const V=D.getRenderTarget(),Y=D.xr.enabled,X=D.shadowMap.autoUpdate;n.visible=!1,D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(I),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(P,L),n.visible=!0,D.xr.enabled=Y,D.shadowMap.autoUpdate=X,D.setRenderTarget(V);const fe=F.viewport;fe!==void 0&&D.state.viewport(fe)},this.dispose=()=>{super.dispose(),I.dispose(),n.material.dispose()}}}const dr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Zv=new Or(-1,1,1,-1,0,1);class Kv extends bt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const Jv=new Kv;class Br{constructor(e){this._mesh=new Ve(Jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vo extends ss{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ti.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Br(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Lu extends ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Qv extends ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vo(dr),this.copyPass.material.blending=Ji,this.timer=new Cp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lu!==void 0&&(r instanceof Lu?n=!0:r instanceof Qv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(n,o),this.renderTarget2.setSize(n,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $v extends ss{constructor(e,t,n=null,o=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Se}render(e,t,n){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const e1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends ss{constructor(e,t=1,n,o){super(),this.strength=t,this.radius=n,this.threshold=o,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(s,r,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new nn(s,r,{type:tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new nn(s,r,{type:tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const a=e1;this.highPassUniforms=ti.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ti.clone(dr.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:dr.vertexShader,fragmentShader:dr.fragmentShader,premultipliedAlpha:!0,blending:gr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new Gi,this._fsQuad=new Br(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(n,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,o),this.renderTargetsVertical[s].setSize(n,o),this.separableBlurMaterials[s].uniforms.invSize.value=new _e(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2)}render(e,t,n,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const o=[],s=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,c=a+l;o.push((r*a+(r+1)*l)/c),s.push(c)}return new cn({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:o},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Rs.BlurDirectionX=new _e(1,0);Rs.BlurDirectionY=new _e(0,1);const Qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class t1 extends ss{constructor(){super(),this.isOutputPass=!0,this.uniforms=ti.clone(Qo.uniforms),this.material=new Uh({name:Qo.name,uniforms:this.uniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader}),this._fsQuad=new Br(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const jo={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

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

		}`},$o={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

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

		}`},ba={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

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

		}`};class n1 extends ss{constructor(){super(),this._edgesRT=new nn(1,1,{depthBuffer:!1,type:tn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new nn(1,1,{depthBuffer:!1,type:tn}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new un,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=wn,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new un,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=kt,this._searchTexture.minFilter=kt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=ti.clone(jo.uniforms),this._materialEdges=new cn({defines:Object.assign({},jo.defines),uniforms:this._uniformsEdges,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader}),this._uniformsWeights=ti.clone($o.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new cn({defines:Object.assign({},$o.defines),uniforms:this._uniformsWeights,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this._uniformsBlend=ti.clone(ba.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new cn({uniforms:this._uniformsBlend,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new Br(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}function vn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in s){const d=Du(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<r[h].length;++v)u.push(r[h][v][f]);const p=Du(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Du(i){let e,t,n,o=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=h.isInterleavedBufferAttribute?On:h.gpuType;if(o===-1&&(o=d),o!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),a=new Vt(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+d,p,v)}}else r.set(h.array,l);l+=h.count*t}return o!==void 0&&(a.gpuType=o),a}const i1=new Float64Array(1);new Int32Array(i1.buffer);function pr(i,e){return i==null||e==null?NaN:i<e?-1:i>e?1:i>=e?0:NaN}function s1(i,e){return i==null||e==null?NaN:e<i?-1:e>i?1:e>=i?0:NaN}function $h(i){let e,t,n;i.length!==2?(e=pr,t=(a,l)=>pr(i(a),l),n=(a,l)=>i(a)-l):(e=i===pr||i===s1?i:o1,t=i,n=i);function o(a,l,c=0,h=a.length){if(c<h){if(e(l,l)!==0)return h;do{const d=c+h>>>1;t(a[d],l)<0?c=d+1:h=d}while(c<h)}return c}function s(a,l,c=0,h=a.length){if(c<h){if(e(l,l)!==0)return h;do{const d=c+h>>>1;t(a[d],l)<=0?c=d+1:h=d}while(c<h)}return c}function r(a,l,c=0,h=a.length){const d=o(a,l,c,h-1);return d>c&&n(a[d-1],l)>-n(a[d],l)?d-1:d}return{left:o,center:r,right:s}}function o1(){return 0}function r1(i){return i===null?NaN:+i}$h(pr);$h(r1).center;class a1{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){const t=this._partials;let n=0;for(let o=0;o<this._n&&o<32;o++){const s=t[o],r=e+s,a=Math.abs(e)<Math.abs(s)?e-(r-s):s-(r-e);a&&(t[n++]=a),e=r}return t[n]=e,this._n=n+1,this}valueOf(){const e=this._partials;let t=this._n,n,o,s,r=0;if(t>0){for(r=e[--t];t>0&&(n=r,o=e[--t],r=n+o,s=o-(r-n),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(o=s*2,n=r+o,o==n-r&&(r=n))}return r}}function*l1(i){for(const e of i)yield*e}function ef(i){return Array.from(l1(i))}var Ft=1e-6,wt=Math.PI,Ln=wt/2,Iu=wt/4,qn=wt*2,Nn=180/wt,$t=wt/180,qt=Math.abs,tf=Math.atan,mo=Math.atan2,Kt=Math.cos,c1=Math.exp,u1=Math.log,Jt=Math.sin,h1=Math.sign||function(i){return i>0?1:i<0?-1:0},Gr=Math.sqrt,f1=Math.tan;function d1(i){return i>1?0:i<-1?wt:Math.acos(i)}function go(i){return i>1?Ln:i<-1?-Ln:Math.asin(i)}function Zs(){}function Er(i,e){i&&Uu.hasOwnProperty(i.type)&&Uu[i.type](i,e)}var Nu={Feature:function(i,e){Er(i.geometry,e)},FeatureCollection:function(i,e){for(var t=i.features,n=-1,o=t.length;++n<o;)Er(t[n].geometry,e)}},Uu={Sphere:function(i,e){e.sphere()},Point:function(i,e){i=i.coordinates,e.point(i[0],i[1],i[2])},MultiPoint:function(i,e){for(var t=i.coordinates,n=-1,o=t.length;++n<o;)i=t[n],e.point(i[0],i[1],i[2])},LineString:function(i,e){Sl(i.coordinates,e,0)},MultiLineString:function(i,e){for(var t=i.coordinates,n=-1,o=t.length;++n<o;)Sl(t[n],e,0)},Polygon:function(i,e){Ou(i.coordinates,e)},MultiPolygon:function(i,e){for(var t=i.coordinates,n=-1,o=t.length;++n<o;)Ou(t[n],e)},GeometryCollection:function(i,e){for(var t=i.geometries,n=-1,o=t.length;++n<o;)Er(t[n],e)}};function Sl(i,e,t){var n=-1,o=i.length-t,s;for(e.lineStart();++n<o;)s=i[n],e.point(s[0],s[1],s[2]);e.lineEnd()}function Ou(i,e){var t=-1,n=i.length;for(e.polygonStart();++t<n;)Sl(i[t],e,1);e.polygonEnd()}function p1(i,e){i&&Nu.hasOwnProperty(i.type)?Nu[i.type](i,e):Er(i,e)}function yl(i){return[mo(i[1],i[0]),go(i[2])]}function Cs(i){var e=i[0],t=i[1],n=Kt(t);return[n*Kt(e),n*Jt(e),Jt(t)]}function er(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Tr(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function wa(i,e){i[0]+=e[0],i[1]+=e[1],i[2]+=e[2]}function tr(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function bl(i){var e=Gr(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]);i[0]/=e,i[1]/=e,i[2]/=e}function wl(i,e){function t(n,o){return n=i(n,o),e(n[0],n[1])}return i.invert&&e.invert&&(t.invert=function(n,o){return n=e.invert(n,o),n&&i.invert(n[0],n[1])}),t}function El(i,e){return qt(i)>wt&&(i-=Math.round(i/qn)*qn),[i,e]}El.invert=El;function nf(i,e,t){return(i%=qn)?e||t?wl(zu(i),Bu(e,t)):zu(i):e||t?Bu(e,t):El}function Fu(i){return function(e,t){return e+=i,qt(e)>wt&&(e-=Math.round(e/qn)*qn),[e,t]}}function zu(i){var e=Fu(i);return e.invert=Fu(-i),e}function Bu(i,e){var t=Kt(i),n=Jt(i),o=Kt(e),s=Jt(e);function r(a,l){var c=Kt(l),h=Kt(a)*c,d=Jt(a)*c,f=Jt(l),u=f*t+h*n;return[mo(d*o-u*s,h*t-f*n),go(u*o+d*s)]}return r.invert=function(a,l){var c=Kt(l),h=Kt(a)*c,d=Jt(a)*c,f=Jt(l),u=f*o-d*s;return[mo(d*o+f*s,h*t+u*n),go(u*t-h*n)]},r}function m1(i){i=nf(i[0]*$t,i[1]*$t,i.length>2?i[2]*$t:0);function e(t){return t=i(t[0]*$t,t[1]*$t),t[0]*=Nn,t[1]*=Nn,t}return e.invert=function(t){return t=i.invert(t[0]*$t,t[1]*$t),t[0]*=Nn,t[1]*=Nn,t},e}function g1(i,e,t,n,o,s){if(t){var r=Kt(e),a=Jt(e),l=n*t;o==null?(o=e+n*qn,s=e-l/2):(o=Gu(r,o),s=Gu(r,s),(n>0?o<s:o>s)&&(o+=n*qn));for(var c,h=o;n>0?h>s:h<s;h-=l)c=yl([r,-a*Kt(h),-a*Jt(h)]),i.point(c[0],c[1])}}function Gu(i,e){e=Cs(e),e[0]-=i,bl(e);var t=d1(-e[1]);return((-e[2]<0?-t:t)+qn-Ft)%qn}function sf(){var i=[],e;return{point:function(t,n,o){e.push([t,n,o])},lineStart:function(){i.push(e=[])},lineEnd:Zs,rejoin:function(){i.length>1&&i.push(i.pop().concat(i.shift()))},result:function(){var t=i;return i=[],e=null,t}}}function mr(i,e){return qt(i[0]-e[0])<Ft&&qt(i[1]-e[1])<Ft}function nr(i,e,t,n){this.x=i,this.z=e,this.o=t,this.e=n,this.v=!1,this.n=this.p=null}function of(i,e,t,n,o){var s=[],r=[],a,l;if(i.forEach(function(p){if(!((v=p.length-1)<=0)){var v,m=p[0],g=p[v],_;if(mr(m,g)){if(!m[2]&&!g[2]){for(o.lineStart(),a=0;a<v;++a)o.point((m=p[a])[0],m[1]);o.lineEnd();return}g[0]+=2*Ft}s.push(_=new nr(m,p,null,!0)),r.push(_.o=new nr(m,null,_,!1)),s.push(_=new nr(g,p,null,!1)),r.push(_.o=new nr(g,null,_,!0))}}),!!s.length){for(r.sort(e),ku(s),ku(r),a=0,l=r.length;a<l;++a)r[a].e=t=!t;for(var c=s[0],h,d;;){for(var f=c,u=!0;f.v;)if((f=f.n)===c)return;h=f.z,o.lineStart();do{if(f.v=f.o.v=!0,f.e){if(u)for(a=0,l=h.length;a<l;++a)o.point((d=h[a])[0],d[1]);else n(f.x,f.n.x,1,o);f=f.n}else{if(u)for(h=f.p.z,a=h.length-1;a>=0;--a)o.point((d=h[a])[0],d[1]);else n(f.x,f.p.x,-1,o);f=f.p}f=f.o,h=f.z,u=!u}while(!f.v);o.lineEnd()}}}function ku(i){if(e=i.length){for(var e,t=0,n=i[0],o;++t<e;)n.n=o=i[t],o.p=n,n=o;n.n=o=i[0],o.p=n}}function Ea(i){return qt(i[0])<=wt?i[0]:h1(i[0])*((qt(i[0])+wt)%qn-wt)}function x1(i,e){var t=Ea(e),n=e[1],o=Jt(n),s=[Jt(t),-Kt(t),0],r=0,a=0,l=new a1;o===1?n=Ln+Ft:o===-1&&(n=-Ln-Ft);for(var c=0,h=i.length;c<h;++c)if(f=(d=i[c]).length)for(var d,f,u=d[f-1],p=Ea(u),v=u[1]/2+Iu,m=Jt(v),g=Kt(v),_=0;_<f;++_,p=M,m=T,g=x,u=S){var S=d[_],M=Ea(S),w=S[1]/2+Iu,T=Jt(w),x=Kt(w),y=M-p,A=y>=0?1:-1,b=A*y,E=b>wt,L=m*T;if(l.add(mo(L*A*Jt(b),g*x+L*Kt(b))),r+=E?y+A*qn:y,E^p>=t^M>=t){var I=Tr(Cs(u),Cs(S));bl(I);var N=Tr(s,I);bl(N);var C=(E^y>=0?-1:1)*go(N[2]);(n>C||n===C&&(I[0]||I[1]))&&(a+=E^y>=0?1:-1)}}return(r<-Ft||r<Ft&&l<-1e-12)^a&1}function rf(i,e,t,n){return function(o){var s=e(o),r=sf(),a=e(r),l=!1,c,h,d,f={point:u,lineStart:v,lineEnd:m,polygonStart:function(){f.point=g,f.lineStart=_,f.lineEnd=S,h=[],c=[]},polygonEnd:function(){f.point=u,f.lineStart=v,f.lineEnd=m,h=ef(h);var M=x1(c,n);h.length?(l||(o.polygonStart(),l=!0),of(h,_1,M,t,o)):M&&(l||(o.polygonStart(),l=!0),o.lineStart(),t(null,null,1,o),o.lineEnd()),l&&(o.polygonEnd(),l=!1),h=c=null},sphere:function(){o.polygonStart(),o.lineStart(),t(null,null,1,o),o.lineEnd(),o.polygonEnd()}};function u(M,w){i(M,w)&&o.point(M,w)}function p(M,w){s.point(M,w)}function v(){f.point=p,s.lineStart()}function m(){f.point=u,s.lineEnd()}function g(M,w){d.push([M,w]),a.point(M,w)}function _(){a.lineStart(),d=[]}function S(){g(d[0][0],d[0][1]),a.lineEnd();var M=a.clean(),w=r.result(),T,x=w.length,y,A,b;if(d.pop(),c.push(d),d=null,!!x){if(M&1){if(A=w[0],(y=A.length-1)>0){for(l||(o.polygonStart(),l=!0),o.lineStart(),T=0;T<y;++T)o.point((b=A[T])[0],b[1]);o.lineEnd()}return}x>1&&M&2&&w.push(w.pop().concat(w.shift())),h.push(w.filter(v1))}}return f}}function v1(i){return i.length>1}function _1(i,e){return((i=i.x)[0]<0?i[1]-Ln-Ft:Ln-i[1])-((e=e.x)[0]<0?e[1]-Ln-Ft:Ln-e[1])}var Hu=rf(function(){return!0},M1,y1,[-wt,-Ln]);function M1(i){var e=NaN,t=NaN,n=NaN,o;return{lineStart:function(){i.lineStart(),o=1},point:function(s,r){var a=s>0?wt:-wt,l=qt(s-e);qt(l-wt)<Ft?(i.point(e,t=(t+r)/2>0?Ln:-Ln),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),i.point(s,t),o=0):n!==a&&l>=wt&&(qt(e-n)<Ft&&(e-=n*Ft),qt(s-a)<Ft&&(s-=a*Ft),t=S1(e,t,s,r),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),o=0),i.point(e=s,t=r),n=a},lineEnd:function(){i.lineEnd(),e=t=NaN},clean:function(){return 2-o}}}function S1(i,e,t,n){var o,s,r=Jt(i-t);return qt(r)>Ft?tf((Jt(e)*(s=Kt(n))*Jt(t)-Jt(n)*(o=Kt(e))*Jt(i))/(o*s*r)):(e+n)/2}function y1(i,e,t,n){var o;if(i==null)o=t*Ln,n.point(-wt,o),n.point(0,o),n.point(wt,o),n.point(wt,0),n.point(wt,-o),n.point(0,-o),n.point(-wt,-o),n.point(-wt,0),n.point(-wt,o);else if(qt(i[0]-e[0])>Ft){var s=i[0]<e[0]?wt:-wt;o=t*s/2,n.point(-s,o),n.point(0,o),n.point(s,o)}else n.point(e[0],e[1])}function b1(i){var e=Kt(i),t=2*$t,n=e>0,o=qt(e)>Ft;function s(h,d,f,u){g1(u,i,t,f,h,d)}function r(h,d){return Kt(h)*Kt(d)>e}function a(h){var d,f,u,p,v;return{lineStart:function(){p=u=!1,v=1},point:function(m,g){var _=[m,g],S,M=r(m,g),w=n?M?0:c(m,g):M?c(m+(m<0?wt:-wt),g):0;if(!d&&(p=u=M)&&h.lineStart(),M!==u&&(S=l(d,_),(!S||mr(d,S)||mr(_,S))&&(_[2]=1)),M!==u)v=0,M?(h.lineStart(),S=l(_,d),h.point(S[0],S[1])):(S=l(d,_),h.point(S[0],S[1],2),h.lineEnd()),d=S;else if(o&&d&&n^M){var T;!(w&f)&&(T=l(_,d,!0))&&(v=0,n?(h.lineStart(),h.point(T[0][0],T[0][1]),h.point(T[1][0],T[1][1]),h.lineEnd()):(h.point(T[1][0],T[1][1]),h.lineEnd(),h.lineStart(),h.point(T[0][0],T[0][1],3)))}M&&(!d||!mr(d,_))&&h.point(_[0],_[1]),d=_,u=M,f=w},lineEnd:function(){u&&h.lineEnd(),d=null},clean:function(){return v|(p&&u)<<1}}}function l(h,d,f){var u=Cs(h),p=Cs(d),v=[1,0,0],m=Tr(u,p),g=er(m,m),_=m[0],S=g-_*_;if(!S)return!f&&h;var M=e*g/S,w=-e*_/S,T=Tr(v,m),x=tr(v,M),y=tr(m,w);wa(x,y);var A=T,b=er(x,A),E=er(A,A),L=b*b-E*(er(x,x)-1);if(!(L<0)){var I=Gr(L),N=tr(A,(-b-I)/E);if(wa(N,x),N=yl(N),!f)return N;var C=h[0],D=d[0],P=h[1],F=d[1],z;D<C&&(z=C,C=D,D=z);var V=D-C,Y=qt(V-wt)<Ft,X=Y||V<Ft;if(!Y&&F<P&&(z=P,P=F,F=z),X?Y?P+F>0^N[1]<(qt(N[0]-C)<Ft?P:F):P<=N[1]&&N[1]<=F:V>wt^(C<=N[0]&&N[0]<=D)){var fe=tr(A,(-b+I)/E);return wa(fe,x),[N,yl(fe)]}}}function c(h,d){var f=n?i:wt-i,u=0;return h<-f?u|=1:h>f&&(u|=2),d<-f?u|=4:d>f&&(u|=8),u}return rf(r,a,s,n?[0,-i]:[-wt,i-wt])}function w1(i,e,t,n,o,s){var r=i[0],a=i[1],l=e[0],c=e[1],h=0,d=1,f=l-r,u=c-a,p;if(p=t-r,!(!f&&p>0)){if(p/=f,f<0){if(p<h)return;p<d&&(d=p)}else if(f>0){if(p>d)return;p>h&&(h=p)}if(p=o-r,!(!f&&p<0)){if(p/=f,f<0){if(p>d)return;p>h&&(h=p)}else if(f>0){if(p<h)return;p<d&&(d=p)}if(p=n-a,!(!u&&p>0)){if(p/=u,u<0){if(p<h)return;p<d&&(d=p)}else if(u>0){if(p>d)return;p>h&&(h=p)}if(p=s-a,!(!u&&p<0)){if(p/=u,u<0){if(p>d)return;p>h&&(h=p)}else if(u>0){if(p<h)return;p<d&&(d=p)}return h>0&&(i[0]=r+h*f,i[1]=a+h*u),d<1&&(e[0]=r+d*f,e[1]=a+d*u),!0}}}}}var Ks=1e9,ir=-Ks;function E1(i,e,t,n){function o(c,h){return i<=c&&c<=t&&e<=h&&h<=n}function s(c,h,d,f){var u=0,p=0;if(c==null||(u=r(c,d))!==(p=r(h,d))||l(c,h)<0^d>0)do f.point(u===0||u===3?i:t,u>1?n:e);while((u=(u+d+4)%4)!==p);else f.point(h[0],h[1])}function r(c,h){return qt(c[0]-i)<Ft?h>0?0:3:qt(c[0]-t)<Ft?h>0?2:1:qt(c[1]-e)<Ft?h>0?1:0:h>0?3:2}function a(c,h){return l(c.x,h.x)}function l(c,h){var d=r(c,1),f=r(h,1);return d!==f?d-f:d===0?h[1]-c[1]:d===1?c[0]-h[0]:d===2?c[1]-h[1]:h[0]-c[0]}return function(c){var h=c,d=sf(),f,u,p,v,m,g,_,S,M,w,T,x={point:y,lineStart:L,lineEnd:I,polygonStart:b,polygonEnd:E};function y(C,D){o(C,D)&&h.point(C,D)}function A(){for(var C=0,D=0,P=u.length;D<P;++D)for(var F=u[D],z=1,V=F.length,Y=F[0],X,fe,q=Y[0],re=Y[1];z<V;++z)X=q,fe=re,Y=F[z],q=Y[0],re=Y[1],fe<=n?re>n&&(q-X)*(n-fe)>(re-fe)*(i-X)&&++C:re<=n&&(q-X)*(n-fe)<(re-fe)*(i-X)&&--C;return C}function b(){h=d,f=[],u=[],T=!0}function E(){var C=A(),D=T&&C,P=(f=ef(f)).length;(D||P)&&(c.polygonStart(),D&&(c.lineStart(),s(null,null,1,c),c.lineEnd()),P&&of(f,a,C,s,c),c.polygonEnd()),h=c,f=u=p=null}function L(){x.point=N,u&&u.push(p=[]),w=!0,M=!1,_=S=NaN}function I(){f&&(N(v,m),g&&M&&d.rejoin(),f.push(d.result())),x.point=y,M&&h.lineEnd()}function N(C,D){var P=o(C,D);if(u&&p.push([C,D]),w)v=C,m=D,g=P,w=!1,P&&(h.lineStart(),h.point(C,D));else if(P&&M)h.point(C,D);else{var F=[_=Math.max(ir,Math.min(Ks,_)),S=Math.max(ir,Math.min(Ks,S))],z=[C=Math.max(ir,Math.min(Ks,C)),D=Math.max(ir,Math.min(Ks,D))];w1(F,z,i,e,t,n)?(M||(h.lineStart(),h.point(F[0],F[1])),h.point(z[0],z[1]),P||h.lineEnd(),T=!1):P&&(h.lineStart(),h.point(C,D),T=!1)}_=C,S=D,M=P}return x}}var Vu=i=>i,Ps=1/0,Ar=Ps,xo=-Ps,Rr=xo,Wu={point:T1,lineStart:Zs,lineEnd:Zs,polygonStart:Zs,polygonEnd:Zs,result:function(){var i=[[Ps,Ar],[xo,Rr]];return xo=Rr=-(Ar=Ps=1/0),i}};function T1(i,e){i<Ps&&(Ps=i),i>xo&&(xo=i),e<Ar&&(Ar=e),e>Rr&&(Rr=e)}function ic(i){return function(e){var t=new Tl;for(var n in i)t[n]=i[n];return t.stream=e,t}}function Tl(){}Tl.prototype={constructor:Tl,point:function(i,e){this.stream.point(i,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function sc(i,e,t){var n=i.clipExtent&&i.clipExtent();return i.scale(150).translate([0,0]),n!=null&&i.clipExtent(null),p1(t,i.stream(Wu)),e(Wu.result()),n!=null&&i.clipExtent(n),i}function af(i,e,t){return sc(i,function(n){var o=e[1][0]-e[0][0],s=e[1][1]-e[0][1],r=Math.min(o/(n[1][0]-n[0][0]),s/(n[1][1]-n[0][1])),a=+e[0][0]+(o-r*(n[1][0]+n[0][0]))/2,l=+e[0][1]+(s-r*(n[1][1]+n[0][1]))/2;i.scale(150*r).translate([a,l])},t)}function A1(i,e,t){return af(i,[[0,0],e],t)}function R1(i,e,t){return sc(i,function(n){var o=+e,s=o/(n[1][0]-n[0][0]),r=(o-s*(n[1][0]+n[0][0]))/2,a=-s*n[0][1];i.scale(150*s).translate([r,a])},t)}function C1(i,e,t){return sc(i,function(n){var o=+e,s=o/(n[1][1]-n[0][1]),r=-s*n[0][0],a=(o-s*(n[1][1]+n[0][1]))/2;i.scale(150*s).translate([r,a])},t)}var Xu=16,P1=Kt(30*$t);function qu(i,e){return+e?D1(i,e):L1(i)}function L1(i){return ic({point:function(e,t){e=i(e,t),this.stream.point(e[0],e[1])}})}function D1(i,e){function t(n,o,s,r,a,l,c,h,d,f,u,p,v,m){var g=c-n,_=h-o,S=g*g+_*_;if(S>4*e&&v--){var M=r+f,w=a+u,T=l+p,x=Gr(M*M+w*w+T*T),y=go(T/=x),A=qt(qt(T)-1)<Ft||qt(s-d)<Ft?(s+d)/2:mo(w,M),b=i(A,y),E=b[0],L=b[1],I=E-n,N=L-o,C=_*I-g*N;(C*C/S>e||qt((g*I+_*N)/S-.5)>.3||r*f+a*u+l*p<P1)&&(t(n,o,s,r,a,l,E,L,A,M/=x,w/=x,T,v,m),m.point(E,L),t(E,L,A,M,w,T,c,h,d,f,u,p,v,m))}}return function(n){var o,s,r,a,l,c,h,d,f,u,p,v,m={point:g,lineStart:_,lineEnd:M,polygonStart:function(){n.polygonStart(),m.lineStart=w},polygonEnd:function(){n.polygonEnd(),m.lineStart=_}};function g(y,A){y=i(y,A),n.point(y[0],y[1])}function _(){d=NaN,m.point=S,n.lineStart()}function S(y,A){var b=Cs([y,A]),E=i(y,A);t(d,f,h,u,p,v,d=E[0],f=E[1],h=y,u=b[0],p=b[1],v=b[2],Xu,n),n.point(d,f)}function M(){m.point=g,n.lineEnd()}function w(){_(),m.point=T,m.lineEnd=x}function T(y,A){S(o=y,A),s=d,r=f,a=u,l=p,c=v,m.point=S}function x(){t(d,f,h,u,p,v,s,r,o,a,l,c,Xu,n),m.lineEnd=M,M()}return m}}var I1=ic({point:function(i,e){this.stream.point(i*$t,e*$t)}});function N1(i){return ic({point:function(e,t){var n=i(e,t);return this.stream.point(n[0],n[1])}})}function U1(i,e,t,n,o){function s(r,a){return r*=n,a*=o,[e+i*r,t-i*a]}return s.invert=function(r,a){return[(r-e)/i*n,(t-a)/i*o]},s}function Yu(i,e,t,n,o,s){if(!s)return U1(i,e,t,n,o);var r=Kt(s),a=Jt(s),l=r*i,c=a*i,h=r/i,d=a/i,f=(a*t-r*e)/i,u=(a*e+r*t)/i;function p(v,m){return v*=n,m*=o,[l*v-c*m+e,t-c*v-l*m]}return p.invert=function(v,m){return[n*(h*v-d*m+f),o*(u-d*v-h*m)]},p}function O1(i){return F1(function(){return i})()}function F1(i){var e,t=150,n=480,o=250,s=0,r=0,a=0,l=0,c=0,h,d=0,f=1,u=1,p=null,v=Hu,m=null,g,_,S,M=Vu,w=.5,T,x,y,A,b;function E(C){return y(C[0]*$t,C[1]*$t)}function L(C){return C=y.invert(C[0],C[1]),C&&[C[0]*Nn,C[1]*Nn]}E.stream=function(C){return A&&b===C?A:A=I1(N1(h)(v(T(M(b=C)))))},E.preclip=function(C){return arguments.length?(v=C,p=void 0,N()):v},E.postclip=function(C){return arguments.length?(M=C,m=g=_=S=null,N()):M},E.clipAngle=function(C){return arguments.length?(v=+C?b1(p=C*$t):(p=null,Hu),N()):p*Nn},E.clipExtent=function(C){return arguments.length?(M=C==null?(m=g=_=S=null,Vu):E1(m=+C[0][0],g=+C[0][1],_=+C[1][0],S=+C[1][1]),N()):m==null?null:[[m,g],[_,S]]},E.scale=function(C){return arguments.length?(t=+C,I()):t},E.translate=function(C){return arguments.length?(n=+C[0],o=+C[1],I()):[n,o]},E.center=function(C){return arguments.length?(s=C[0]%360*$t,r=C[1]%360*$t,I()):[s*Nn,r*Nn]},E.rotate=function(C){return arguments.length?(a=C[0]%360*$t,l=C[1]%360*$t,c=C.length>2?C[2]%360*$t:0,I()):[a*Nn,l*Nn,c*Nn]},E.angle=function(C){return arguments.length?(d=C%360*$t,I()):d*Nn},E.reflectX=function(C){return arguments.length?(f=C?-1:1,I()):f<0},E.reflectY=function(C){return arguments.length?(u=C?-1:1,I()):u<0},E.precision=function(C){return arguments.length?(T=qu(x,w=C*C),N()):Gr(w)},E.fitExtent=function(C,D){return af(E,C,D)},E.fitSize=function(C,D){return A1(E,C,D)},E.fitWidth=function(C,D){return R1(E,C,D)},E.fitHeight=function(C,D){return C1(E,C,D)};function I(){var C=Yu(t,0,0,f,u,d).apply(null,e(s,r)),D=Yu(t,n-C[0],o-C[1],f,u,d);return h=nf(a,l,c),x=wl(e,D),y=wl(h,x),T=qu(x,w),N()}function N(){return A=b=null,E}return function(){return e=i.apply(this,arguments),E.invert=e.invert&&L,I()}}function oc(i,e){return[i,u1(f1((Ln+e)/2))]}oc.invert=function(i,e){return[i,2*tf(c1(e))-Ln]};function z1(){return B1(oc).scale(961/qn)}function B1(i){var e=O1(i),t=e.center,n=e.scale,o=e.translate,s=e.clipExtent,r=null,a,l,c;e.scale=function(d){return arguments.length?(n(d),h()):n()},e.translate=function(d){return arguments.length?(o(d),h()):o()},e.center=function(d){return arguments.length?(t(d),h()):t()},e.clipExtent=function(d){return arguments.length?(d==null?r=a=l=c=null:(r=+d[0][0],a=+d[0][1],l=+d[1][0],c=+d[1][1]),h()):r==null?null:[[r,a],[l,c]]};function h(){var d=wt*n(),f=e(m1(e.rotate()).invert([0,0]));return s(r==null?[[f[0]-d,f[1]-d],[f[0]+d,f[1]+d]]:i===oc?[[Math.max(f[0]-d,r),a],[Math.min(f[0]+d,l),c]]:[[r,Math.max(f[1]-d,a)],[l,Math.min(f[1]+d,c)]])}return h()}function Zu(i,e){return[i,e]}Zu.invert=Zu;const Ta={lat:36.7218,lon:-4.4214},lf=z1().center([Ta.lon,Ta.lat]).scale(6378137*Math.cos(Ta.lat*Math.PI/180)).translate([0,0]);function dt(i,e){const[t,n]=lf([i,e]);return[t,-n]}function Ku(i,e){const[t,n]=lf.invert([i,-e]);return[t,n]}function kr(i){return i.map(([e,t])=>{const[n,o]=dt(e,t);return new _e(n,o)})}function rc(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++)e+=i[n].x*i[n+1].y-i[n+1].x*i[n].y;return Math.abs(e*.5)}function G1(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++){const o=i[n+1].x-i[n].x,s=i[n+1].y-i[n].y;e+=Math.sqrt(o*o+s*s)}return e}function k1(i){let e=0;const t=i.length;for(let n=0;n<t-1;n++)e+=(i[n+1].x-i[n].x)*(i[n+1].y+i[n].y);return e>0}let Al=null;function H1(i){Al=i&&i.elev?i:null}function pt(i,e){if(Al){const{minX:r,minZ:a,n:l,step:c,elev:h}=Al,d=Yt.clamp((i-r)/c,0,l-1),f=Yt.clamp((e-a)/c,0,l-1),u=Math.floor(d),p=Math.floor(f),v=Math.min(u+1,l-1),m=Math.min(p+1,l-1),g=d-u,_=f-p,S=h[p*l+u],M=h[p*l+v],w=h[m*l+u],T=h[m*l+v];return(S*(1-g)+M*g)*(1-_)+(w*(1-g)+T*g)*_}const t=Yt.smoothstep(e,-1500,300)*28,n=115*Math.exp(-(((i-1150)**2+(e-180)**2)/(2*450*450))),o=38*Math.exp(-(((i+550)**2+(e-60)**2)/(2*350*350))),s=160*Math.exp(-(((i-1050)**2+(e-1250)**2)/(2*650*650)));return t+n+o+s}function V1(i,e,t,n,o=1024){const s=document.createElement("canvas");s.width=o,s.height=o;const r=s.getContext("2d"),a=r.createImageData(o,o),l=(e-i)/o,c=(n-t)/o,h=Math.max(l,3),d=1.6;for(let u=0;u<o;u++){const p=n-(u+.5)*c;for(let v=0;v<o;v++){const m=i+(v+.5)*l,g=pt(m-h,p),_=pt(m+h,p),S=pt(m,p-h),M=pt(m,p+h),w=(_-g)/(2*h),T=(M-S)/(2*h);let x=-w*d,y=-T*d,A=1;const b=Math.hypot(x,y,A);x/=b,y/=b,A/=b;const E=(u*o+v)*4;a.data[E]=(x*.5+.5)*255,a.data[E+1]=(y*.5+.5)*255,a.data[E+2]=(A*.5+.5)*255,a.data[E+3]=255}}r.putImageData(a,0,0);const f=new zn(s);return f.wrapS=Pn,f.wrapT=Pn,f}const Ju=[{wall:"#fbf8f2",wallNoise:[180,170,155],wallRough:215,shutter:"#2b4036",frame:"#e8e2d6",mullion:"#e8e2d6",glass:["#87a6b8","#3d5266","#1e2b36"],ground:"#c9bda9",groundRough:170,stoneLines:!0,balcony:!0,modern:!1,litChance:.34},{wall:"#efd7a4",wallNoise:[190,150,95],wallRough:220,shutter:"#f2ede1",frame:"#f7f2e6",mullion:"#f7f2e6",glass:["#9bb7c6","#46586a","#24303c"],ground:"#b9a88c",groundRough:175,stoneLines:!0,balcony:!0,modern:!1,litChance:.34},{wall:"#b5654a",wallNoise:[140,80,60],wallRough:235,brick:!0,shutter:"#e9dfc9",frame:"#efe8d8",mullion:"#efe8d8",glass:["#8ba9ba","#3f5264","#1f2b36"],ground:"#8d7f6e",groundRough:190,stoneLines:!0,balcony:!0,modern:!1,litChance:.32},{wall:"#dcdad3",wallNoise:[170,168,160],wallRough:190,shutter:null,frame:"#9aa0a4",mullion:"#8f959a",glass:["#9fc2d6","#4a6d86","#22384a"],ground:"#9a9a94",groundRough:150,stoneLines:!1,balcony:!1,modern:!0,litChance:.42},{wall:"#3d586c",wallNoise:[90,120,140],wallRough:40,curtain:!0,shutter:null,frame:"#aab2b8",mullion:"#8d979e",glass:["#a9cbdf","#5a819c","#2c465c"],ground:"#4a5560",groundRough:60,stoneLines:!1,balcony:!1,modern:!0,litChance:.4},{wall:"#9c6a52",wallNoise:[130,90,70],wallRough:235,brick:!0,industrial:!0,shutter:null,frame:"#c9c4b8",mullion:"#b8b3a6",glass:["#8fa9b8","#4a5e6e","#26343e"],ground:"#857868",groundRough:200,stoneLines:!1,balcony:!1,modern:!1,litChance:.25}];function W1(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function cf(i,e=2){const t=i.width,o=i.getContext("2d").getImageData(0,0,t,t).data,s=document.createElement("canvas");s.width=t,s.height=t;const r=s.getContext("2d"),a=r.createImageData(t,t),l=(h,d)=>{const f=(h%t+t)%t,u=(d%t+t)%t;return o[(u*t+f)*4]/255};for(let h=0;h<t;h++)for(let d=0;d<t;d++){const f=l(d-1,h),u=l(d+1,h),p=l(d,h-1),v=l(d,h+1),m=(f-u)*e,g=(p-v)*e,_=1,S=Math.hypot(m,g,_),M=(h*t+d)*4;a.data[M]=(m/S*.5+.5)*255,a.data[M+1]=(g/S*.5+.5)*255,a.data[M+2]=(_/S*.5+.5)*255,a.data[M+3]=255}r.putImageData(a,0,0);const c=new zn(s);return c.wrapS=mn,c.wrapT=mn,c}function Vs(i,e=!1){const t=new zn(i);return t.wrapS=mn,t.wrapT=mn,e&&(t.colorSpace=He),t}function X1(i=0){const s=Ju[i]||Ju[0],r=W1(1e3+i*77),a=()=>{const A=document.createElement("canvas");return A.width=512,A.height=512,A},l=a(),c=a(),h=a(),d=a(),f=a(),u=l.getContext("2d"),p=c.getContext("2d"),v=h.getContext("2d"),m=d.getContext("2d"),g=f.getContext("2d");for(const A of[u,p,v,m,g])A.scale(2,2);if(u.fillStyle=s.wall,u.fillRect(0,0,256,256),p.fillStyle="#808080",p.fillRect(0,0,256,256),v.fillStyle=`rgb(${s.wallRough},${s.wallRough},${s.wallRough})`,v.fillRect(0,0,256,256),m.fillStyle="#000000",m.fillRect(0,0,256,256),g.fillStyle="#000000",g.fillRect(0,0,256,256),s.brick){u.fillStyle="rgba(216, 196, 176, 0.55)",v.fillStyle="rgb(205,205,205)";for(let A=0;A<256;A+=6){u.fillRect(0,A,256,1.2),v.fillRect(0,A,256,1.2),p.fillStyle="#9a9a9a",p.fillRect(0,A,256,1.5);const b=A/6%2*8;for(let E=b;E<256;E+=16)u.fillRect(E,A,1.2,6),v.fillRect(E,A,1.2,6),p.fillRect(E,A,1.5,6)}}else{const[A,b,E]=s.wallNoise;for(let L=0;L<500;L++){const I=r()*256,N=r()*256,C=1+r()*2.5;u.fillStyle=`rgba(${A},${b},${E},${.05+r()*.07})`,u.fillRect(I,N,C,C);const D=112+Math.floor(r()*28);p.fillStyle=`rgb(${D},${D},${D})`,p.fillRect(I,N,C,C);const P=Math.max(0,Math.min(255,s.wallRough-20+Math.floor(r()*40)));v.fillStyle=`rgb(${P},${P},${P})`,v.fillRect(I,N,C,C)}}if(s.curtain){u.fillStyle=s.wall,u.fillRect(0,0,256,256),p.fillStyle="#3a3a3a",p.fillRect(0,0,256,256),v.fillStyle="rgb(28,28,28)",v.fillRect(0,0,256,256),g.fillStyle="rgb(205,205,205)",g.fillRect(0,0,256,256);const A=8,b=4,E=256/A,L=85/b;for(let I=0;I<2;I++){const N=256-(I+1)*85;for(let C=0;C<b;C++)for(let D=0;D<A;D++){const P=D*E,F=N+C*L,z=.55+r()*.35;u.globalAlpha=z;const V=u.createLinearGradient(P,F,P,F+L);if(V.addColorStop(0,s.glass[0]),V.addColorStop(1,s.glass[2]),u.fillStyle=V,u.fillRect(P+1.5,F+1.5,E-3,L-3),u.globalAlpha=1,C===0)u.fillStyle=s.wall,u.fillRect(P,F,E,L*.45),p.fillStyle="#7a7a7a",p.fillRect(P,F,E,L*.45),v.fillStyle="rgb(170,170,170)",v.fillRect(P,F,E,L*.45),g.fillStyle="rgb(20,20,20)",g.fillRect(P,F,E,L*.45);else if(r()<s.litChance*.5){const Y=.55+r()*.45;m.fillStyle=`rgb(${Math.round(255*Y)},${Math.round(205*Y)},${Math.round(120*Y)})`,m.fillRect(P+2,F+2,E-4,L-4)}}}u.strokeStyle=s.mullion,u.lineWidth=1.6,p.fillStyle="#a8a8a8",v.fillStyle="rgb(120,120,120)",g.fillStyle="rgb(50,50,50)";for(let I=0;I<=A;I++){const N=I*E;u.beginPath(),u.moveTo(N,0),u.lineTo(N,171),u.stroke(),p.fillRect(N-.8,0,1.6,171),v.fillRect(N-.8,0,1.6,171),g.fillRect(N-.8,0,1.6,171)}for(let I=0;I<2;I++)for(let N=0;N<=b;N++){const C=256-(I+1)*85+N*L;u.beginPath(),u.moveTo(0,C),u.lineTo(256,C),u.stroke(),p.fillRect(0,C-.8,256,1.6),v.fillRect(0,C-.8,256,1.6),g.fillRect(0,C-.8,256,1.6)}}const _=[];if(!s.curtain)for(let A=1;A<=2;A++){const b=256-A*85;if(s.modern)for(const E of[10,136])_.push({f:A,x:E,y:b+16,w:110,h:52});else if(s.industrial)for(let E=14;E<230;E+=76)_.push({f:A,x:E,y:b+26,w:60,h:32});else for(let E=16;E<240;E+=56)_.push({f:A,x:E,y:b+18,w:28,h:44})}for(const A of _){const{x:b,y:E,w:L,h:I,f:N}=A;u.fillStyle=s.frame,u.fillRect(b-(s.modern,2),E-2,L+4,I+4);const C=u.createLinearGradient(b,E,b,E+I);if(C.addColorStop(0,s.glass[0]),C.addColorStop(.5,s.glass[1]),C.addColorStop(1,s.glass[2]),u.fillStyle=C,u.fillRect(b,E,L,I),u.fillStyle=s.mullion,s.modern)u.fillRect(b+L/2-1,E,2,I),L>80&&(u.fillRect(b+L/4-1,E,2,I),u.fillRect(b+3*L/4-1,E,2,I));else if(s.industrial){for(let D=b+L/4;D<b+L-2;D+=L/4)u.fillRect(D-1,E,2,I);u.fillRect(b,E+I/2-1,L,2)}else u.fillRect(b+L/2-1,E,2,I),u.fillRect(b,E+I/2-1,L,2);if(s.shutter&&(u.fillStyle=s.shutter,u.fillRect(b-10,E,8,I),u.fillRect(b+L+2,E,8,I)),p.fillStyle="#b0b0b0",p.fillRect(b-3,E-3,L+6,I+6),p.fillStyle="#3a3a3a",p.fillRect(b,E,L,I),p.fillStyle="#a0a0a0",s.modern?p.fillRect(b+L/2-1,E,2,I):(p.fillRect(b+L/2-1,E,2,I),p.fillRect(b,E+I/2-1,L,2)),s.shutter&&(p.fillStyle="#9a9a9a",p.fillRect(b-10,E,8,I),p.fillRect(b+L+2,E,8,I)),v.fillStyle="rgb(30,30,30)",v.fillRect(b,E,L,I),v.fillStyle="rgb(140,140,140)",s.modern?v.fillRect(b+L/2-1,E,2,I):(v.fillRect(b+L/2-1,E,2,I),v.fillRect(b,E+I/2-1,L,2)),s.shutter&&(v.fillStyle="rgb(150,150,150)",v.fillRect(b-10,E,8,I),v.fillRect(b+L+2,E,8,I)),g.fillStyle="rgb(215,215,215)",g.fillRect(b,E,L,I),g.fillStyle="rgb(55,55,55)",s.modern?g.fillRect(b+L/2-1,E,2,I):(g.fillRect(b+L/2-1,E,2,I),g.fillRect(b,E+I/2-1,L,2)),r()<s.litChance){const D=.55+r()*.45,P=Math.round(255*D),F=Math.round((180+r()*40)*D),z=Math.round((95+r()*35)*D);m.fillStyle=`rgb(${P},${F},${z})`,m.fillRect(b,E,L,I),m.fillStyle="#000000",s.modern?m.fillRect(b+L/2-1,E,2,I):(m.fillRect(b+L/2-1,E,2,I),m.fillRect(b,E+I/2-1,L,2)),s.shutter&&(m.fillRect(b-10,E,8,I),m.fillRect(b+L+2,E,8,I))}if(s.balcony&&N===1){const D=256-N*85;u.fillStyle="#1a1a1a",u.fillRect(0,D+12,256,4),u.fillRect(0,D+40,256,3);for(let P=5;P<256;P+=16)u.fillStyle="#1a1a1a",u.fillRect(P,D+16,2,24),p.fillStyle="#c8c8c8",p.fillRect(P,D+16,2,24);p.fillStyle="#c8c8c8",p.fillRect(0,D+12,256,4),p.fillRect(0,D+40,256,3),v.fillStyle="rgb(90,90,90)",v.fillRect(0,D+12,256,4),v.fillRect(0,D+40,256,3)}}const S=171;if(u.fillStyle=s.ground,u.fillRect(0,S,256,85),p.fillStyle="#8c8c8c",p.fillRect(0,S,256,85),v.fillStyle=`rgb(${s.groundRough},${s.groundRough},${s.groundRough})`,v.fillRect(0,S,256,85),s.stoneLines)for(let A=S+10;A<256;A+=12)u.strokeStyle="rgba(120, 110, 95, 0.35)",u.lineWidth=1,u.beginPath(),u.moveTo(0,A),u.lineTo(256,A),u.stroke(),p.fillStyle="#6e6e6e",p.fillRect(0,A,256,1.5);const M=r()<.6,w=Math.round(255*(.5+r()*.4)),T=Math.round(190*(.5+r()*.4)),x=Math.round(110*(.5+r()*.4));if(s.modern){u.fillStyle="#26343e",u.fillRect(12,S+24,232,51),u.fillStyle="#7d878d";for(let A=12;A<244;A+=58)u.fillRect(A,S+24,3,51);if(p.fillStyle="#303030",p.fillRect(12,S+24,232,51),v.fillStyle="rgb(35,35,35)",v.fillRect(12,S+24,232,51),g.fillStyle="rgb(190,190,190)",g.fillRect(12,S+24,232,51),M){m.fillStyle=`rgb(${w},${T},${x})`,m.fillRect(12,S+24,232,51),m.fillStyle="#000000";for(let A=12;A<244;A+=58)m.fillRect(A,S+24,3,51)}}else if(s.industrial){u.fillStyle="#3b3a36",u.fillRect(40,S+14,120,71),u.fillStyle="#5a5852";for(let A=S+22;A<250;A+=10)u.fillRect(44,A,112,2);p.fillStyle="#2e2e2e",p.fillRect(40,S+14,120,71),v.fillStyle="rgb(190,190,190)",v.fillRect(40,S+14,120,71),u.fillStyle=s.frame,u.fillRect(186,S+26,46,36),u.fillStyle="#3b4c58",u.fillRect(189,S+29,40,30),p.fillStyle="#303030",p.fillRect(189,S+29,40,30),v.fillStyle="rgb(35,35,35)",v.fillRect(189,S+29,40,30),g.fillStyle="rgb(190,190,190)",g.fillRect(189,S+29,40,30),r()<.4&&(m.fillStyle="rgb(200,170,110)",m.fillRect(189,S+29,40,30))}else u.fillStyle="#2a2622",u.beginPath(),u.moveTo(90,256),u.lineTo(90,S+45),u.quadraticCurveTo(128,S+10,166,S+45),u.lineTo(166,256),u.closePath(),u.fill(),p.fillStyle="#303030",p.beginPath(),p.moveTo(90,256),p.lineTo(90,S+45),p.quadraticCurveTo(128,S+10,166,S+45),p.lineTo(166,256),p.closePath(),p.fill(),v.fillStyle="rgb(45,45,45)",v.fillRect(96,S+48,64,256-S-48),g.fillStyle="rgb(150,150,150)",g.fillRect(96,S+48,64,256-S-48),u.fillStyle="#4a3524",u.fillRect(96,S+48,64,256-S-48),M&&(m.fillStyle=`rgb(${w},${T},${x})`,m.fillRect(96,S+50,64,256-S-52),m.fillStyle="#000000",m.fillRect(126,S+50,3,256-S-52));u.fillStyle="rgba(90, 80, 70, 0.28)",u.fillRect(0,83,256,2.4),p.fillStyle="#a2a2a2",p.fillRect(0,83,256,2.4);for(const A of _){const{x:b,y:E,w:L,h:I}=A;u.fillStyle="rgba(255,255,255,0.35)",u.fillRect(b-3,E+I+2,L+6,2.2),u.fillStyle="rgba(50,45,40,0.35)",u.fillRect(b-3,E+I+4.2,L+6,1.6);const N=u.createLinearGradient(0,E+I+5,0,E+I+34);N.addColorStop(0,"rgba(55,48,40,0.22)"),N.addColorStop(1,"rgba(55,48,40,0)"),u.fillStyle=N,u.fillRect(b+2,E+I+5,L-4,30)}for(let A=0;A<10;A++){const b=r()*256,E=1+r()*3,L=30+r()*90,I=r()*(256-L),N=u.createLinearGradient(0,I,0,I+L);N.addColorStop(0,"rgba(60,52,44,0.14)"),N.addColorStop(1,"rgba(60,52,44,0)"),u.fillStyle=N,u.fillRect(b,I,E,L)}for(let A=0;A<1400;A++){const b=r()*256,E=r()*256;u.fillStyle=r()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",u.fillRect(b,E,.5+r()*.8,.5+r()*.8)}const y=cf(c,4.6);return{map:Vs(l,!0),normalMap:y,roughnessMap:Vs(h,!1),emissiveMap:Vs(d,!0),heightMap:Vs(c,!1),metalnessMap:Vs(f,!1)}}function q1(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#d9d9d9",e.fillRect(0,0,128,128);const t=16,n=16;for(let s=0;s<128;s+=n)for(let r=0;r<128;r+=t){const a=s/n%2===0?0:t/2;e.fillStyle=`rgba(0, 0, 0, ${.06+Math.random()*.1})`,e.fillRect((r+a)%128,s,t-1,n-1),e.fillStyle="rgba(255, 255, 255, 0.18)",e.fillRect((r+a)%128,s,t-1,2)}const o=new zn(i);return o.wrapS=mn,o.wrapT=mn,o.colorSpace=He,o}function $n(i,e="geometry"){if(!i||i.length===0)return null;const t=vn(i,!1);return t||console.warn(`mergeGeometries failed for ${e} (${i.length} inputs)`),t}function Y1(i){const e=i.clientWidth||window.innerWidth,t=i.clientHeight||window.innerHeight,n=new Lv({antialias:!0,powerPreference:"high-performance"});n.setSize(e,t),n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Js,n.toneMapping=Lr,n.toneMappingExposure=.8,n.outputColorSpace=He,i.appendChild(n.domElement);const o=new Lc;o.fog=new ql(12375780,9e-5);const s=new Vn(55,e/t,.5,3e4);s.position.set(400,550,800);const r=new Iv(s,n.domElement);r.enableDamping=!0,r.dampingFactor=.06,r.maxPolarAngle=Math.PI*.49,r.minDistance=25,r.maxDistance=9e3,r.target.set(0,40,100);const a=new B,l=new po;l.scale.setScalar(45e3);const c=l.material.uniforms;c.mieDirectionalG.value=.8,c.cloudDensity.value=.3,l.material.fragmentShader=l.material.fragmentShader.replace("void main() {",`uniform float uSkyScale;
uniform float uCityGlow;
void main() {`).replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyScale + uCityGlow * vec3(1.0, 0.52, 0.22) * 0.045 * smoothstep(0.3, 0.0, max(direction.y, 0.0)), 1.0 );"),c.uSkyScale={value:.22},c.uCityGlow={value:0},l.material.needsUpdate=!0,o.add(l);const h=new fo(n),d=new Lc,f=new po;f.scale.setScalar(45e3);const u=f.material.uniforms;u.mieDirectionalG.value=.8,u.cloudDensity.value=.3,u.showSunDisc.value=0,d.add(f);let p=null;const v=new Ap(16773596,2);v.castShadow=!0,v.shadow.mapSize.width=4096,v.shadow.mapSize.height=4096,v.shadow.camera.near=100,v.shadow.camera.far=6e3;const m=2600;v.shadow.camera.left=-m,v.shadow.camera.right=m,v.shadow.camera.top=m,v.shadow.camera.bottom=-m,v.shadow.bias=-4e-4,v.shadow.normalBias=.6,o.add(v),o.add(v.target);const g=new wp(12573183,9206367,.12);o.add(g);function _(S,M=!0){const w=Yt.degToRad(S.elevation),T=Yt.degToRad(S.azimuth);a.setFromSphericalCoords(1,Math.PI/2-w,T);for(const x of[c,u])x.sunPosition.value.copy(a),S.rayleigh!==void 0&&(x.rayleigh.value=S.rayleigh),S.mieCoefficient!==void 0&&(x.mieCoefficient.value=S.mieCoefficient),S.cloudCoverage!==void 0&&(x.cloudCoverage.value=S.cloudCoverage);c.uSkyScale.value=S.skyScale??.22,c.uCityGlow.value=Math.min(1,(S.emissiveIntensity??0)*.6),M&&(p&&p.dispose(),p=h.fromScene(d,.02,1,1e5),o.environment=p.texture),o.environmentIntensity=S.envIntensity??.28,v.color.set(S.sunColor??16773596),v.intensity=S.sunIntensity??2,o.fog.color.set(S.fogColor??12375780),o.fog.density=S.fogDensity??9e-5,n.toneMappingExposure=S.exposure??.8}return _(Di.afternoon),{renderer:n,scene:o,camera:s,controls:r,sky:l,sunLight:v,sunDirection:a,setSun:_}}const Di={midday:{elevation:58,azimuth:195,sunColor:16774888,sunIntensity:2.7,exposure:.68,fogColor:12441574,fogDensity:8e-5,rayleigh:1.6,mieCoefficient:.0025,cloudCoverage:.12,envIntensity:.3,skyScale:.15,emissiveIntensity:0},afternoon:{elevation:38,azimuth:252,sunColor:16773596,sunIntensity:2,exposure:.8,fogColor:12375780,fogDensity:9e-5,rayleigh:2.2,mieCoefficient:.002,cloudCoverage:.1,envIntensity:.28,skyScale:.15,emissiveIntensity:0},sunset:{elevation:8,azimuth:262,sunColor:16753242,sunIntensity:2.2,exposure:1.15,fogColor:15254176,fogDensity:11e-5,rayleigh:3,mieCoefficient:.006,cloudCoverage:.28,envIntensity:.45,skyScale:.5,emissiveIntensity:.45},night:{elevation:14,azimuth:240,sunColor:10466559,sunIntensity:.22,exposure:1.15,fogColor:857634,fogDensity:12e-5,rayleigh:.6,mieCoefficient:.001,cloudCoverage:.14,envIntensity:.06,skyScale:.015,emissiveIntensity:1.8}};function Z1(i,e,t,n){i.target.position.copy(t),i.target.updateMatrixWorld(),i.position.copy(t).addScaledVector(e,2200);const o=i.shadow.camera;Math.abs(o.right-n)>.5&&(o.left=-n,o.right=n,o.top=n,o.bottom=-n,o.updateProjectionMatrix())}const K1={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInverseProjectionMatrix:{value:new Et},uProjectionMatrix:{value:new Et},uResolution:{value:new _e(1,1)},uRadius:{value:2.4},uIntensity:{value:.85},uBias:{value:.06},uKernel:{value:Array.from({length:16},()=>new B)}},vertexShader:`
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
  `};class J1 extends vo{constructor(e,t,n){super(K1),this.camera=e,this.needsSwap=!1,this.aoTarget=new nn(t,n,{type:tn,depthBuffer:!1}),this.uniforms.uResolution.value.set(t,n);let o=1234567;const s=()=>(o=o*1103515245+12345&2147483647,o/2147483647),r=this.uniforms.uKernel.value;for(let a=0;a<r.length;a++){const l=new B(s()*2-1,s()*2-1,s());l.normalize();let c=a/r.length;c=.1+.9*c*c,l.multiplyScalar(c),r[a].copy(l)}}setSize(e,t){this.aoTarget.setSize(e,t)}render(e,t,n){this.uniforms.tDepth.value=n.depthTexture,this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.uniforms.uProjectionMatrix.value.copy(this.camera.projectionMatrix),this.uniforms.uResolution.value.set(n.width,n.height);const o=e.getRenderTarget();this._fsQuad.material=this.material,e.setRenderTarget(this.aoTarget),e.clear(),this._fsQuad.render(e),e.setRenderTarget(o)}}const Q1={uniforms:{tDiffuse:{value:null},tAO:{value:null},uResolution:{value:new _e(1,1)},uNear:{value:.5},uFar:{value:3e4}},vertexShader:`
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
  `};class j1 extends vo{constructor(e,t,n,o){super(Q1),this.ssaoPass=e,this.camera=t,this.uniforms.uResolution.value.set(n,o)}render(e,t,n,o,s){this.uniforms.tAO.value=this.ssaoPass.aoTarget.texture,this.uniforms.uResolution.value.set(n.width,n.height),this.uniforms.uNear.value=this.camera.near,this.uniforms.uFar.value=this.camera.far,super.render(e,t,n,o,s)}}const $1={uniforms:{tDiffuse:{value:null},uSunUv:{value:new _e(.5,.5)},uSunVisible:{value:0},uAspect:{value:1},uRaysIntensity:{value:.55},uFlareIntensity:{value:.85},uThreshold:{value:.85}},vertexShader:`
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
  `};class e_ extends vo{constructor(){super($1)}}const t_={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new _e(1,1)},uNear:{value:.5},uFar:{value:3e4},uFocus:{value:500},uDofStrength:{value:2.2},uVignette:{value:.6},uGrain:{value:.035},uWarmth:{value:.12},uTime:{value:0}},vertexShader:`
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
  `};class n_ extends vo{constructor(e,t,n,o){super(t_),this.ssaoPass=e,this.camera=t,this.uniforms.uResolution.value.set(n,o),this.needsSwap=!0}render(e,t,n,o,s){this.uniforms.tDepth.value=this.ssaoPass.aoTarget.texture,this.uniforms.uResolution.value.set(n.width,n.height),this.uniforms.uNear.value=this.camera.near,this.uniforms.uFar.value=this.camera.far,super.render(e,t,n,o,s)}}function i_(i,e,t){const n=i.getSize(new _e),o=i.getPixelRatio(),s=Math.max(1,Math.floor(n.x*o)),r=Math.max(1,Math.floor(n.y*o)),a=new nn(s,r,{type:tn});a.depthTexture=new yi(s,r);const l=new jv(i,a);l.setPixelRatio(o),l.setSize(n.x,n.y),l.renderTarget1.depthTexture||(l.renderTarget1.depthTexture=new yi(s,r)),l.renderTarget2.depthTexture||(l.renderTarget2.depthTexture=new yi(s,r)),l.addPass(new $v(e,t));const c=new J1(t,s,r);l.addPass(c);const h=new j1(c,t,s,r);l.addPass(h);const d=new Rs(new _e(n.x,n.y),.16,.5,.92);l.addPass(d);const f=new e_;l.addPass(f);const u=new n_(c,t,s,r);u.enabled=!1,l.addPass(u),l.addPass(new t1);const p=new n1;p.setSize(s,r),l.addPass(p);function v(m,g){const _=i.getPixelRatio(),S=Math.max(1,Math.floor(m*_)),M=Math.max(1,Math.floor(g*_));l.setSize(m,g),c.setSize(S,M),p.setSize(S,M);for(const w of[l.renderTarget1,l.renderTarget2])w.depthTexture&&(w.depthTexture.image.width=S,w.depthTexture.image.height=M,w.depthTexture.needsUpdate=!0)}return{composer:l,bloomPass:d,ssaoPass:c,ssaoBlurPass:h,sunRaysPass:f,cinematicPass:u,smaaPass:p,resize:v}}function Qu({xMin:i,xMax:e,zMin:t,zMax:n,segX:o,segZ:s,elevOffset:r=0,withUV:a=!1}){const l=o+1,c=s+1,h=new Float32Array(l*c*3),d=a?new Float32Array(l*c*2):null,f=a?null:new Float32Array(l*c*3),u=new Se(14469536),p=new Se(6982735),v=new Se(10194042),m=new Se(9076075),g=new Se(4086379),_=new Se;let S=0,M=0,w=0;for(let y=0;y<c;y++){const A=t+(n-t)*y/s;for(let b=0;b<l;b++){const E=i+(e-i)*b/o,L=pt(E,A);h[S++]=E,h[S++]=L+r,h[S++]=A,a?(d[M++]=(E-i)/(e-i),d[M++]=(A-t)/(n-t)):(L<1.5?_.copy(g):L<6?_.lerpColors(u,g,(6-L)/5):L>95?_.lerpColors(m,v,Yt.clamp((L-95)/60,0,1)):L>25?_.lerpColors(p,m,Yt.clamp((L-25)/70,0,1)):_.copy(v),f[w++]=_.r,f[w++]=_.g,f[w++]=_.b)}}const T=[];for(let y=0;y<s;y++)for(let A=0;A<o;A++){const b=y*l+A,E=b+1,L=b+l,I=L+1;T.push(b,L,E,E,L,I)}const x=new bt;return x.setAttribute("position",new Vt(h,3)),a?x.setAttribute("uv",new Vt(d,2)):x.setAttribute("color",new Vt(f,3)),x.setIndex(T),x.computeVertexNormals(),x}function s_(i,e,t=2048){const{xMin:n,xMax:o,zMin:s,zMax:r}=i.local,a=document.createElement("canvas");a.width=t,a.height=t;const l=a.getContext("2d");l.fillStyle="#ffffff",l.fillRect(0,0,t,t);const c=t/(o-n),h=t/(r-s);l.fillStyle="#000000",l.beginPath();for(const p of e.buildings||[]){const v=p.ring;if(!v||v.length<4)continue;const m=kr(v);l.moveTo((m[0].x-n)*c,(r-m[0].y)*h);for(let g=1;g<m.length;g++)l.lineTo((m[g].x-n)*c,(r-m[g].y)*h);l.closePath()}l.fill();const d=document.createElement("canvas");d.width=t,d.height=t;const f=d.getContext("2d");f.fillStyle="#ffffff",f.fillRect(0,0,t,t),typeof f.filter=="string"?(f.filter="blur(4px)",f.drawImage(a,0,0),f.filter="none"):f.drawImage(a,0,0);const u=new zn(d);return u.wrapS=Pn,u.wrapT=Pn,u}function o_(i,e=null,t=null,n=null){const o=new Zt;o.name="malaga_terrain";const s=Qu({xMin:-5e3,xMax:5e3,zMin:-5e3,zMax:5e3,segX:110,segZ:110,elevOffset:-.25,withUV:!1}),r=new st({vertexColors:!0,roughness:.95,metalness:0}),a=new Ve(s,r);if(a.receiveShadow=!0,a.name="malaga_terrain_outer",o.add(a),e&&t){const{xMin:l,xMax:c,zMin:h,zMax:d}=e.local,f=Qu({xMin:l,xMax:c,zMin:h,zMax:d,segX:160,segZ:150,elevOffset:.12,withUV:!0}),u=new st({map:t,roughness:.92,metalness:0}),p=V1(l,c,h,d,1024);u.normalMap=p,u.normalScale=new _e(1.1,1.1),n&&(u.aoMap=s_(e,n,2048),u.aoMapIntensity=.85);const v=new Ve(f,u);v.receiveShadow=!0,v.name="malaga_ortho_ground",o.add(v)}return i.add(o),o}function r_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),o=(r,a)=>{const l=r/256*Math.PI*2,c=a/256*Math.PI*2;return Math.sin(l*3+c*2)*.5+Math.sin(l*5-c*4)*.3+Math.sin(l*2+c*7)*.2+Math.sin(l*9+c*9)*.12};for(let r=0;r<256;r++)for(let a=0;a<256;a++){const l=o((a-1+256)%256,r),c=o((a+1)%256,r),h=o(a,(r-1+256)%256),d=o(a,(r+1)%256),f=(l-c)*1.4,u=(h-d)*1.4,p=1,v=Math.hypot(f,u,p),m=(r*256+a)*4;n.data[m]=(f/v*.5+.5)*255,n.data[m+1]=(u/v*.5+.5)*255,n.data[m+2]=(p/v*.5+.5)*255,n.data[m+3]=255}t.putImageData(n,0,0);const s=new zn(e);return s.wrapS=mn,s.wrapT=mn,s}function a_(i,e=new B(.5,.6,-.5)){const t=r_(),n=new Ei(4e4,2e4),o=new Yv(n,{textureWidth:512,textureHeight:512,waterNormals:t,sunDirection:e.clone().normalize(),sunColor:16773848,waterColor:936547,distortionScale:2.4,fog:!0});return o.rotation.x=-Math.PI/2,o.position.set(0,.2,-1e4),o.name="malaga_sea",i.add(o),o}function l_(i,e=[]){const n=[];for(let Te=0;Te<6;Te++)n.push(X1(Te));const o=q1(),s=800,r=new Map,a=new Map,l=new Map,c=new Map,h=new Map,d=new Map,f=[],u=[],p={slab:new Se().setRGB(.88,.86,.82,He),rail:new Se().setRGB(.14,.14,.15,He),awnings:[new Se().setRGB(.72,.16,.12,He),new Se().setRGB(.9,.86,.74,He),new Se().setRGB(.16,.4,.26,He),new Se().setRGB(.16,.3,.55,He),new Se().setRGB(.82,.62,.24,He)],signs:[new Se().setRGB(.95,.85,.35,He),new Se().setRGB(.93,.92,.88,He),new Se().setRGB(.82,.25,.2,He),new Se().setRGB(.25,.65,.7,He)]};function v(Te,pe,Ie,se,ze,Ee,Ue){if(ze===3||ze===4||ze===5||se>45||se<8||Math.abs(Ue.x)>1300||Ue.y<-950||Ue.y>950)return;const O=pe.length-1;if(O<3)return;let R=0;for(let j=0;j<O;j++){const ye=pe[j],ve=pe[(j+1)%O];R+=ye.x*ve.y-ve.x*ye.y}const J=R>0;let te=0;for(let j=0;j<O&&te<3;j++){const ye=pe[j],ve=pe[(j+1)%O],oe=ve.x-ye.x,le=ve.y-ye.y,Ce=Math.hypot(oe,le);if(Ce<3.5)continue;te++;const Oe=oe/Ce,k=le/Ce,$=J?k:-k,be=J?-Oe:Oe,Pe=(ye.x+ve.x)*.5,Le=(ye.y+ve.y)*.5,Fe=Math.atan2(-k,Oe),$e=xe=>F(Te.id*3.17+j*11.3+xe);if($e(1)<.55){const xe=Math.min(Ce*.5,3),nt=Ie+3.9,Qe=Pe+$*.5,Me=Le+be*.5;u.push({x:Qe,y:nt,z:Me,sx:xe,sy:.14,sz:1,yaw:Fe,tilt:0,color:p.slab}),u.push({x:Pe+$*.96,y:nt+.52,z:Le+be*.96,sx:xe,sy:.86,sz:.06,yaw:Fe,tilt:0,color:p.rail});for(const Je of[-1,1])u.push({x:Qe+Oe*Je*(xe/2-.03),y:nt+.52,z:Me+k*Je*(xe/2-.03),sx:.06,sy:.86,sz:1,yaw:Fe,tilt:0,color:p.rail})}if($e(2)<.6){const xe=Math.min(Ce*.55,3.4),nt=p.awnings[Math.floor($e(3)*p.awnings.length)];u.push({x:Pe+$*.78,y:Ie+3.15,z:Le+be*.78,sx:xe,sy:.06,sz:1.55,yaw:Fe,tilt:-.3,color:nt})}if($e(4)<.4){const xe=p.signs[Math.floor($e(5)*p.signs.length)];u.push({x:Pe+$*.42,y:Ie+3.65,z:Le+be*.42,sx:.08,sy:.5,sz:.75,yaw:Fe,tilt:0,color:xe})}}}function m(Te,pe){let Ie=Te.get(pe);return Ie||(Ie=[],Te.set(pe,Ie)),Ie}const g={Catedral:42,Alcazaba:18,"Museo Picasso":22,"Plaza de Toros":16},_=[[.96,.94,.89],[.95,.9,.8],[.91,.8,.58],[.86,.68,.52],[.89,.87,.82],[.93,.82,.74],[.82,.82,.8]].map(Te=>new Se().setRGB(Te[0],Te[1],Te[2],He)),S=new Se().setRGB(.7,.36,.25,He),M=new Se,w=new Se().setRGB(.82,.83,.84,He),T=new Se().setRGB(.72,.7,.66,He),x=new Se().setRGB(.35,.36,.38,He),y=new Se().setRGB(.62,.45,.36,He),A=new Se().setRGB(.1,.16,.34,He),b=new Se().setRGB(.78,.76,.7,He),E=new Se().setRGB(.82,.82,.8,He),L=new Se().setRGB(.24,.45,.19,He),I=new Se().setRGB(.42,.32,.22,He),N=new Se().setRGB(.55,.42,.3,He),C=new Se().setRGB(.9,.9,.88,He),D=new Se().setRGB(.22,.58,.7,He),P=new Se().setRGB(.52,.64,.72,He),F=Te=>{const pe=Math.sin(Te*127.1+311.7)*43758.5453;return pe-Math.floor(pe)};function z(Te,pe,Ie){const se=ui(pe),ze=se.attributes.position,Ee=new Float32Array(ze.count*3);for(let Ue=0;Ue<ze.count;Ue++)Ee[Ue*3]=Ie.r,Ee[Ue*3+1]=Ie.g,Ee[Ue*3+2]=Ie.b;se.setAttribute("color",new Vt(Ee,3)),Te.push(se)}function V(Te,pe,Ie,se,ze,Ee,Ue){const O=m(c,Ue),R=te=>F(Te.id*13.7+te),J=1+Math.floor(R(1)*2.5);for(let te=0;te<J;te++){const j=new ht(1.4,.8,1);j.rotateY(R(2+te)*Math.PI),j.translate(pe+(R(5+te)-.5)*ze*1.6,se+.4,Ie+(R(8+te)-.5)*ze*1.6),z(O,j,w)}if(Ee>220&&R(11)<.55){const te=new ht(2.8,2.2,2.4);te.translate(pe+(R(12)-.5)*ze,se+1.1,Ie+(R(13)-.5)*ze),z(O,te,T)}if(R(14)<.35){const te=new rt(.05,.05,3.2,4);te.translate(pe+(R(15)-.5)*ze,se+1.6,Ie+(R(16)-.5)*ze),z(O,te,x)}if(R(17)<.3){const te=pe+(R(18)-.5)*ze*1.3,j=Ie+(R(19)-.5)*ze*1.3,ye=new rt(.035,.035,2.6,4);ye.translate(te,se+1.3,j),z(O,ye,x);for(let ve=0;ve<3;ve++){const oe=new ht(1.1-ve*.25,.04,.04);oe.translate(te,se+2+ve*.22,j),z(O,oe,x)}}if(R(20)<.32&&ze>2.2){const te=1+Math.floor(R(21)*3),j=R(22)*Math.PI,ye=pe+(R(23)-.5)*ze*1.2,ve=Ie+(R(24)-.5)*ze*1.2;for(let oe=0;oe<te;oe++){const le=new ht(1.7,.06,1.05);le.rotateX(-.42),le.rotateY(j),le.translate(ye+Math.cos(j)*(oe-(te-1)/2)*1.9,se+.45,ve-Math.sin(j)*(oe-(te-1)/2)*1.9),z(O,le,A)}}if(R(25)<.22){const te=new rt(.75,.75,1.5,8);te.translate(pe+(R(26)-.5)*ze*1.4,se+1.25,Ie+(R(27)-.5)*ze*1.4),z(O,te,b)}if(R(28)<.34){const te=new rt(.42,.32,.12,10);te.rotateX(.9),te.rotateY(R(29)*Math.PI*2),te.translate(pe+(R(30)-.5)*ze*1.5,se+.55,Ie+(R(31)-.5)*ze*1.5),z(O,te,E)}if(Ee>160&&R(32)<.3){const te=2+Math.floor(R(33)*2);for(let j=0;j<te;j++){const ye=pe+(R(34+j)-.5)*ze*1.3,ve=Ie+(R(38+j)-.5)*ze*1.3,oe=new ht(1.6,.45,.9);if(oe.translate(ye,se+.22,ve),z(O,oe,L),j===0){const le=new rt(.07,.09,1.2,4);le.translate(ye,se+.9,ve),z(O,le,I);const Ce=new bn(.85,0);Ce.translate(ye,se+1.9,ve),z(O,Ce,L)}}}if(Ee>170&&R(40)<.16){const te=pe+(R(41)-.5)*ze*.9,j=Ie+(R(42)-.5)*ze*.9,ye=R(43)*Math.PI,ve=3.2,oe=2.2;for(const[le,Ce]of[[-ve/2,-oe/2],[ve/2,-oe/2],[-ve/2,oe/2],[ve/2,oe/2]]){const Oe=new ht(.12,2.2,.12);Oe.translate(te+le*Math.cos(ye)-Ce*Math.sin(ye),se+1.1,j+le*Math.sin(ye)+Ce*Math.cos(ye)),z(O,Oe,N)}for(let le=0;le<5;le++){const Ce=new ht(ve+.3,.07,.16);Ce.rotateY(ye);const Oe=(le-2)*(oe/4);Ce.translate(te-Math.sin(ye)*Oe,se+2.25,j+Math.cos(ye)*Oe),z(O,Ce,N)}}if(Ee>260&&R(44)<.1){const te=pe+(R(45)-.5)*ze*.8,j=Ie+(R(46)-.5)*ze*.8,ye=new ht(3.4,.22,2.2);ye.translate(te,se+.11,j),z(O,ye,C);const ve=new ht(3,.06,1.8);ve.translate(te,se+.24,j),z(O,ve,D)}if(R(47)<.22){const te=new ht(1.1,.5,.8);te.translate(pe+(R(48)-.5)*ze*1.4,se+.25,Ie+(R(49)-.5)*ze*1.4),z(O,te,P)}}function Y(Te,pe,Ie,se,ze){let Ee=1/0,Ue=-1/0,O=1/0,R=-1/0;for(const le of Te)le.x<Ee&&(Ee=le.x),le.x>Ue&&(Ue=le.x),le.y<O&&(O=le.y),le.y>R&&(R=le.y);const J=pe,te=pe+Ie,j=[],ye=[],ve=(le,Ce,Oe,k,$)=>{for(const be of[le,Ce,Oe,le,Oe,k])j.push(be[0],be[1],be[2]),ye.push($.r,$.g,$.b)};ve([Ee,J,R],[Ue,J,R],[Ue,te,R],[Ee,te,R],se),ve([Ue,J,O],[Ee,J,O],[Ee,te,O],[Ue,te,O],se),ve([Ue,J,R],[Ue,J,O],[Ue,te,O],[Ue,te,R],se),ve([Ee,J,O],[Ee,J,R],[Ee,te,R],[Ee,te,O],se),ve([Ee,te,R],[Ue,te,R],[Ue,te,O],[Ee,te,O],ze);const oe=new bt;return oe.setAttribute("position",new it(j,3)),oe.setAttribute("color",new it(ye,3)),oe.computeVertexNormals(),oe}function X(Te,pe,Ie,se){let ze,Ee;const Ue=Math.hypot(Ie,se);Math.hypot(Ie+500,se-50)<420?(ze=12,Ee=6):Ue<1100?(ze=16,Ee=9):se<-700?(ze=14,Ee=9):(ze=8.5,Ee=7);let O=ze+F(Te.id)*Ee;return pe>900?O+=4:pe<70&&(O=Math.min(O,8.5)),(Te.uso==="2"||Te.uso==="3"||Te.uso==="4")&&(O=6.5+F(Te.id)*4),Yt.clamp(O,5.5,34)}const fe=i.buildings||[];console.log(`Compiling ${fe.length} building footprints into 3D meshes...`);const q={cathedral:{r:55,minArea:2500},alcazaba:{r:45,minArea:1200},gibralfaro:{r:50,minArea:800},la_farola:{r:18,minArea:150},roman_theatre:{r:30,minArea:400},plaza_toros:{r:42,minArea:1200},atarazanas:{r:32,minArea:800},ayuntamiento:{r:32,minArea:700},aduana:{r:40,minArea:1500},victoria:{r:34,minArea:700},santiago:{r:26,minArea:400},cervantes:{r:26,minArea:400},concepcion:{r:24,minArea:350},episcopal:{r:26,minArea:500},pompidou:{r:24,minArea:250},rosaleda:{r:70,minArea:2e3},san_felipe_neri:{r:26,minArea:450},san_juan:{r:24,minArea:400},esperanza:{r:30,minArea:450},merced:{r:14,minArea:1500},casa_picasso:{r:14,minArea:150},thyssen:{r:24,minArea:400},cac:{r:26,minArea:400},cementerio_ingles:{r:32,minArea:600},fuerte_san_lorenzo:{r:18,minArea:150},picasso_museum:{r:24,minArea:500}},re=[];for(const Te of e||[]){const pe=q[Te.id];if(!pe)continue;const[Ie,se]=dt(Te.lon,Te.lat);re.push({x:Ie,z:se,r:pe.r,minArea:pe.minArea})}for(let Te=0;Te<fe.length;Te++){const pe=fe[Te],Ie=pe.ring;if(!Ie||Ie.length<4)continue;const se=kr(Ie),ze=rc(se);if(ze<12)continue;G1(se);const Ee=new _e;if(se.forEach(Me=>Ee.add(Me)),Ee.divideScalar(se.length),re.some(Me=>ze>Me.minArea&&Math.hypot(Ee.x-Me.x,Ee.y-Me.z)<Me.r))continue;const Ue=pt(Ee.x,Ee.y);let O;pe.osmHeight?O=Math.min(pe.osmHeight,120):pe.osmLevels?O=pe.osmLevels*3.2:pe.h?O=Yt.clamp(pe.h,3.5,90):O=X(pe,ze,Ee.x,Ee.y);let R=!1;if(pe.osmName){for(const Me in g)if(pe.osmName.includes(Me)){O=g[Me],R=!0;break}}const J=se.map(Me=>new _e(Me.x,-Me.y)),te=new Fn,j=k1(J)?[...J].reverse():J;te.moveTo(j[0].x,j[0].y);for(let Me=1;Me<j.length-1;Me++)te.lineTo(j[Me].x,j[Me].y);te.closePath();const ye={depth:O,bevelEnabled:!1},ve=new Xn(te,ye);ve.rotateX(-Math.PI/2),ve.translate(0,Ue,0);const oe=ve.attributes.position,le=ve.attributes.uv;if(le){const Me=[];let Je=0;for(let xt=0;xt<j.length-1;xt++){const Ct=j[xt],sn=j[xt+1],Gt=Ct.x,gn=-Ct.y,on=sn.x,rn=-sn.y,It=Math.hypot(on-Gt,rn-gn);It<1e-4||(Me.push({ax:Gt,az:gn,dx:(on-Gt)/It,dz:(rn-gn)/It,len:It,start:Je}),Je+=It)}const gt=F(pe.id*2.71)*12;for(let xt=0;xt<oe.count;xt++){const Ct=oe.getX(xt),sn=oe.getY(xt),Gt=oe.getZ(xt);let gn=1/0,on=0;for(let rn=0;rn<Me.length;rn++){const It=Me[rn],Bn=Math.max(0,Math.min(It.len,(Ct-It.ax)*It.dx+(Gt-It.az)*It.dz)),Gn=It.ax+It.dx*Bn,kn=It.az+It.dz*Bn,ne=(Ct-Gn)*(Ct-Gn)+(Gt-kn)*(Gt-kn);ne<gn&&(gn=ne,on=It.start+Bn)}le.setXY(xt,(on+gt)/12,(sn-Ue)/9)}le.needsUpdate=!0}const Ce=_[Math.floor(F(pe.id*7.13)*_.length)%_.length],Oe=new Float32Array(oe.count*3);for(let Me=0;Me<oe.count;Me++){const Je=oe.getY(Me)-Ue,gt=.68+.32*Yt.smoothstep(Je,0,4),xt=1-.22*Yt.smoothstep(Je,Math.max(0,O-1.6),O),Ct=gt*xt;Oe[Me*3]=Ce.r*Ct,Oe[Me*3+1]=Ce.g*Ct,Oe[Me*3+2]=Ce.b*Ct}ve.setAttribute("color",new Vt(Oe,3));const k=new Float32Array(oe.count);k.fill(Ue),ve.setAttribute("aGroundElev",new Vt(k,1)),ve.computeVertexNormals();const $=`${Math.floor(Ee.x/s)},${Math.floor(Ee.y/s)}`,be=Math.hypot(Ee.x+50,Ee.y+80)<520,Pe=F(pe.id*3.31);let Le;be?Le=Pe<.55?0:Pe<.85?1:2:O>=34&&Pe<.55?Le=4:O>=24?Le=Pe<.25?4:3:Pe<.34?Le=0:Pe<.56?Le=1:Pe<.74?Le=2:Pe<.86?Le=3:Le=5;const Fe=`${Le}|${$}`;let $e=r.get(Fe);$e||($e=[],r.set(Fe,$e)),$e.push(ve);let xe=S;if(pe.rc){const Me=pe.rc[0]/255,Je=pe.rc[1]/255,gt=pe.rc[2]/255,xt=Math.max(.08,.3*Me+.59*Je+.11*gt),Ct=Yt.clamp(.62/xt,.75,1.5);xe=M.setRGB(Math.min(1,Me*Ct),Math.min(1,Je*Ct),Math.min(1,gt*Ct),He)}m(h,$).push(Y(se,Ue,O,Ce,xe));let nt=d.get($);nt||(nt={x:0,z:0,n:0},d.set($,nt)),nt.x+=Ee.x,nt.z+=Ee.y,nt.n++,R||v(pe,se,Ue,O,Le,be,Ee);const Qe=O>=15.5?!(be&&O<20):F(pe.id*5.7)<.2&&O>=11&&!be;if(!R&&O<60)if(Qe){let Me=l.get($);Me||(Me=[],l.set($,Me));const Je=new Xn(te,{depth:.55,bevelEnabled:!1});Je.rotateX(-Math.PI/2),Je.translate(0,Ue+O,0);const gt=Je.attributes.position,xt=new Float32Array(gt.count*3);for(let Gt=0;Gt<gt.count;Gt++)xt[Gt*3]=xe.r,xt[Gt*3+1]=xe.g,xt[Gt*3+2]=xe.b;Je.setAttribute("color",new Vt(xt,3)),Je.computeVertexNormals(),Me.push(Je);const Ct=u_(j,.45);if(Ct){const Gt=new Fn;Gt.moveTo(j[0].x,j[0].y);for(let ne=1;ne<j.length-1;ne++)Gt.lineTo(j[ne].x,j[ne].y);Gt.closePath();const gn=new ml;gn.moveTo(Ct[0].x,Ct[0].y);for(let ne=1;ne<Ct.length;ne++)gn.lineTo(Ct[ne].x,Ct[ne].y);gn.closePath(),Gt.holes.push(gn);const on=new Xn(Gt,{depth:.35,bevelEnabled:!1});on.rotateX(-Math.PI/2),on.translate(0,Ue+O+.55,0);const rn=on.attributes.position,It=new Float32Array(rn.count*3),Bn=Math.min(1,xe.r*1.16+.06),Gn=Math.min(1,xe.g*1.16+.06),kn=Math.min(1,xe.b*1.16+.06);for(let ne=0;ne<rn.count;ne++)It[ne*3]=Bn,It[ne*3+1]=Gn,It[ne*3+2]=kn;on.setAttribute("color",new Vt(It,3)),on.computeVertexNormals(),Me.push(on)}const sn=Math.max(1.2,Math.sqrt(ze/Math.PI)*.42);V(pe,Ee.x,Ee.y,Ue+O+.55,sn,ze,$)}else{const Me=Yt.clamp(O*.2,2.2,5.5),Je=c_(se,Ue+O,Me);if(Je){const gt=Je.attributes.position,xt=new Float32Array(gt.count*3);for(let sn=0;sn<gt.count;sn++)xt[sn*3]=xe.r,xt[sn*3+1]=xe.g,xt[sn*3+2]=xe.b;Je.setAttribute("color",new Vt(xt,3));let Ct=a.get($);Ct||(Ct=[],a.set($,Ct)),Ct.push(Je)}if(F(pe.id*9.1)<.35){const gt=new ht(.7,1.8,.7);gt.translate(Ee.x+(F(pe.id*2.3)-.5)*2.5,Ue+O+Me*.55,Ee.y+(F(pe.id*4.1)-.5)*2.5),z(m(c,$),gt,y)}}R&&f.push({id:pe.id,name:pe.osmName,centroid:{x:Ee.x,y:Ee.y,elev:Ue},height:O,area:ze})}const K=(Te,pe)=>{Te.uniforms.uHeightMap={value:pe},Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
attribute float aGroundElev;
varying float vAboveGround;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAboveGround = position.y - aGroundElev;
vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
vWorldNormal = normalize(mat3(modelMatrix) * normal);`),Te.fragmentShader=Te.fragmentShader.replace("#include <common>",`#include <common>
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
      `)},me=n.map((Te,pe)=>{const Ie=new st({map:Te.map,normalMap:Te.normalMap,normalScale:new _e(.55,.55),roughnessMap:Te.roughnessMap,roughness:1,metalnessMap:Te.metalnessMap,metalness:1,vertexColors:!0,envMapIntensity:.9,emissive:new Se(16763274),emissiveMap:Te.emissiveMap,emissiveIntensity:0});return Ie.onBeforeCompile=se=>K(se,Te.heightMap),Ie.customProgramCacheKey=()=>`facade-ground-band-v5-${pe}`,Ie}),ce=new st({map:o,vertexColors:!0,roughness:.8,metalness:0,envMapIntensity:.6}),ge=new st({vertexColors:!0,roughness:.92,metalness:0}),Xe=new st({vertexColors:!0,roughness:.55,metalness:.35}),Re=new st({vertexColors:!0,roughness:.9,metalness:0}),Be=[],Q=[],H=[],Z=[],ie=[],de=new Map;function ue(Te){let pe=de.get(Te);if(!pe){const Ie=d.get(Te);pe={key:Te,cx:Ie?Ie.x/Ie.n:0,cz:Ie?Ie.z/Ie.n:0,detail:[],lod:null},de.set(Te,pe)}return pe}let De=0,Ae=0,Ke=0,Ne=0,Ye=0;for(const[Te,pe]of r){const Ie=$n(pe,`walls tile ${Te}`);if(!Ie)continue;const se=parseInt(Te.split("|")[0],10),ze=new Ve(Ie,me[se]||me[0]);ze.castShadow=!0,ze.receiveShadow=!0,ze.name=`malaga_walls_${Te}`,Be.push(ze),ue(Te.split("|")[1]).detail.push(ze),De+=pe.length}for(const[Te,pe]of a){const Ie=$n(pe,`roofs tile ${Te}`);if(!Ie)continue;const se=new Ve(Ie,ce);se.castShadow=!0,se.receiveShadow=!0,se.name=`malaga_roofs_${Te}`,Q.push(se),ue(Te).detail.push(se),Ae+=pe.length}for(const[Te,pe]of l){const Ie=$n(pe,`flat roofs tile ${Te}`);if(!Ie)continue;const se=new Ve(Ie,ge);se.castShadow=!0,se.receiveShadow=!0,se.name=`malaga_flatroofs_${Te}`,H.push(se),ue(Te).detail.push(se),Ke+=pe.length}for(const[Te,pe]of c){const Ie=$n(pe,`roof clutter tile ${Te}`);if(!Ie)continue;const se=new Ve(Ie,Xe);se.castShadow=!0,se.receiveShadow=!0,se.name=`malaga_clutter_${Te}`,Z.push(se),ue(Te).detail.push(se),Ne+=pe.length}for(const[Te,pe]of h){const Ie=$n(pe,`LOD tile ${Te}`);if(!Ie)continue;const se=new Ve(Ie,Re);se.castShadow=!0,se.receiveShadow=!0,se.name=`malaga_lod_${Te}`,se.visible=!1,ie.push(se),ue(Te).lod=se,Ye+=pe.length}let G=null;if(u.length>0){const Te=new ht(1,1,1),pe=new st({roughness:.72,metalness:.12,envMapIntensity:.6});G=new Bt(Te,pe,u.length);const Ie=new Rt;Ie.rotation.order="YXZ";const se=new Se;u.forEach((ze,Ee)=>{Ie.position.set(ze.x,ze.y,ze.z),Ie.rotation.set(ze.tilt||0,ze.yaw||0,0),Ie.scale.set(ze.sx,ze.sy,ze.sz),Ie.updateMatrix(),G.setMatrixAt(Ee,Ie.matrix),se.copy(ze.color),G.setColorAt(Ee,se)}),G.castShadow=!0,G.receiveShadow=!0,G.name="malaga_street_detail",G.frustumCulled=!1}return console.log(`Merged ${De} building bodies, ${Ae} gabled roofs, ${Ke} flat roofs, ${Ne} clutter pieces, ${u.length} street details and ${Ye} LOD boxes into ${Be.length} spatial tiles.`),{wallsMeshes:Be,roofsMeshes:Q,flatRoofMeshes:H,clutterMeshes:Z,lodMeshes:ie,streetDetail:G,tiles:Array.from(de.values()),wallMats:me,landmarks:f}}function c_(i,e,t){const n=i.length-1;if(n<3)return null;let o=0,s=0;for(let N=0;N<n;N++)o+=i[N].x,s+=i[N].y;o/=n,s/=n;let r=0,a=0,l=0;for(let N=0;N<n;N++){const C=i[N].x-o,D=i[N].y-s;r+=C*C,a+=C*D,l+=D*D}const c=.5*Math.atan2(2*a,r-l),h=Math.cos(c),d=Math.sin(c),f=-d,u=h;let p=1/0,v=-1/0,m=1/0,g=-1/0;for(let N=0;N<n;N++){const C=i[N].x-o,D=i[N].y-s,P=C*h+D*d,F=C*f+D*u;P<p&&(p=P),P>v&&(v=P),F<m&&(m=F),F>g&&(g=F)}const _=g-m,S=(m+g)*.5,M=Math.min(_*.42,(v-p)*.3),w=p+M,T=Math.max(w,v-M),x=e+t,y=N=>{const C=Math.max(w,Math.min(T,N));return new B(o+h*C+f*S,x,s+d*C+u*S)},A=[],b=(N,C,D)=>{if((C.z-N.z)*(D.x-N.x)-(C.x-N.x)*(D.z-N.z)<0){const F=C;C=D,D=F}A.push(N.x,N.y,N.z,C.x,C.y,C.z,D.x,D.y,D.z)};for(let N=0;N<n;N++){const C=i[N],D=i[N+1],P=new B(C.x,e,C.y),F=new B(D.x,e,D.y),z=(C.x-o)*h+(C.y-s)*d,V=(D.x-o)*h+(D.y-s)*d,Y=y(z),X=y(V);b(P,F,X),b(P,X,Y)}const E=new bt;E.setAttribute("position",new it(A,3)),E.computeVertexNormals();const L=A.length/3,I=new Float32Array(L*2);for(let N=0;N<L;N++)I[N*2]=(A[N*3]+A[N*3+2]*.6)*.12,I[N*2+1]=(A[N*3+2]-A[N*3]*.4)*.12;return E.setAttribute("uv",new Vt(I,2)),E}function u_(i,e){const t=[];for(let l=0;l<i.length;l++){const c=i[l],h=i[(l+1)%i.length];c.distanceToSquared(h)>1e-8&&t.push(c)}const n=t.length;if(n<3)return null;let o=0;for(let l=0;l<n;l++){const c=t[l],h=t[(l+1)%n];o+=c.x*h.y-h.x*c.y}const s=o>0,r=[];for(let l=0;l<n;l++){const c=t[(l-1+n)%n],h=t[l],d=t[(l+1)%n];let f=h.x-c.x,u=h.y-c.y,p=d.x-h.x,v=d.y-h.y;const m=Math.hypot(f,u)||1,g=Math.hypot(p,v)||1;f/=m,u/=m,p/=g,v/=g;const _=s?-u:u,S=s?f:-f,M=s?-v:v,w=s?p:-p;let T=_+M,x=S+w;const y=Math.hypot(T,x)||1;T/=y,x/=y;const A=Math.max(.4,T*_+x*S),b=Math.min(e/A,e*2.2);r.push(new _e(h.x+T*b,h.y+x*b))}let a=0;for(let l=0;l<r.length;l++){const c=r[l],h=r[(l+1)%r.length];a+=c.x*h.y-h.x*c.y}return!isFinite(a)||Math.abs(a)<Math.abs(o)*.15?null:r}function h_(i,e){const t=[],n=[],o=e.roads||[],s=new st({color:3882564,roughness:.9,metalness:.05,transparent:!0,opacity:.68}),r=new Gi({color:16118504});console.log(`Compiling ${o.length} road segments...`);for(const d of o){if(!d.geometry||d.geometry.length<2)continue;const f=d.highway;let u=6;f==="motorway"||f==="trunk"?u=14:f==="primary"?u=10:f==="secondary"?u=8:f==="tertiary"||f==="pedestrian"||f==="living_street"?u=7:(f==="footway"||f==="cycleway"||f==="path")&&(u=2.5);const p=u*.5,v=d.geometry.map(([M,w])=>{const[T,x]=dt(M,w),y=pt(T,x)+.15;return new B(T,y,x)}),m=[],g=[],_=[];for(let M=0;M<v.length;M++){const w=v[M],T=v[Math.max(0,M-1)],x=v[Math.min(v.length-1,M+1)],y=new B().subVectors(x,T).normalize(),A=new B(-y.z,0,y.x).normalize(),b=new B().copy(w).addScaledVector(A,p),E=new B().copy(w).addScaledVector(A,-p);if(m.push(b.x,b.y,b.z),m.push(E.x,E.y,E.z),_.push(0,M*.2,1,M*.2),M>0){const L=M*2;g.push(L-2,L-1,L,L-1,L+1,L)}}const S=new bt;if(S.setAttribute("position",new it(m,3)),S.setAttribute("uv",new it(_,2)),S.setIndex(g),S.computeVertexNormals(),t.push(S.toNonIndexed()),u>=7&&f!=="footway"&&f!=="cycleway"&&f!=="path"){const M=[],w=[];for(let x=0;x<v.length;x+=2){const y=v[x],A=v[Math.max(0,x-1)],b=v[Math.min(v.length-1,x+1)],E=new B().subVectors(b,A).normalize(),L=new B(-E.z,0,E.x).normalize(),I=new B().copy(y).addScaledVector(L,.15),N=new B().copy(y).addScaledVector(L,-.15);if(M.push(I.x,I.y+.05,I.z,N.x,N.y+.05,N.z),M.length>=12){const C=M.length/3-4;w.push(C,C+1,C+2,C+1,C+3,C+2)}}if(M.length>=6){const x=new bt;x.setAttribute("position",new it(M,3)),x.setIndex(w),n.push(x.toNonIndexed())}}}const a=$n(t,"roads"),l=a?new Ve(a,s):null;l&&(l.receiveShadow=!0,l.name="malaga_roads",i.add(l));const c=$n(n,"road lines"),h=c?new Ve(c,r):null;return h&&i.add(h),{roadsMesh:l,linesMesh:h}}function f_(i,e,t){const n=[],o=[];for(let u=-1400;u<=1200;u+=45){const p=-1200+Math.sin(u*.005)*40;n.push([u+(Math.random()-.5)*15,p+(Math.random()-.5)*15])}for(let u=0;u<60;u++){const p=u/60*Math.PI*2,v=180+Math.random()*120,m=-550+Math.cos(p)*v,g=50+Math.sin(p)*v;n.push([m,g])}for(let u=0;u<180;u++){const p=Math.random()*Math.PI*2,v=Math.random()*450,m=1150+Math.cos(p)*v,g=180+Math.sin(p)*v;o.push([m,g])}for(const u of e.parks||[])if(u.center){const[p,v]=u.center,[m,g]=dt(p,v);for(let _=0;_<15;_++){const S=(Math.random()-.5)*120,M=(Math.random()-.5)*120;o.push([m+S,g+M])}}const s={value:0};function r(u){u.onBeforeCompile=p=>{p.uniforms.uTime=s,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
            float sway = sin(uTime * 1.6 + swayPhase) * 0.055 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.025;
            float swayH = max(position.y, 0.0);
            transformed.x += sway * swayH * 0.35;
            transformed.z += sway * swayH * 0.22;
          #endif
        `)},u.customProgramCacheKey=()=>"veg-wind"}const a=d_(),l=new st({vertexColors:!0,roughness:.85,metalness:0,side:pn,envMapIntensity:.5});r(l);let c=null;if(a&&n.length>0){c=new Bt(a,l,n.length);const u=new Rt;n.forEach(([p,v],m)=>{const g=pt(p,v);u.position.set(p,g,v),u.rotation.y=Math.random()*Math.PI*2;const _=.85+Math.random()*.35;u.scale.set(_,_,_),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}),c.castShadow=!0,c.name="malaga_palm_trees",i.add(c)}const h=ac("pine"),d=new st({vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.5});r(d);let f=null;if(h&&o.length>0){f=new Bt(h,d,o.length);const u=new Rt;o.forEach(([p,v],m)=>{const g=pt(p,v);u.position.set(p,g,v),u.rotation.y=Math.random()*Math.PI*2;const _=.9+Math.random()*.6;u.scale.set(_,_,_),u.updateMatrix(),f.setMatrixAt(m,u.matrix)}),f.castShadow=!0,f.name="malaga_green_trees",i.add(f)}return{palmMesh:c,greenMesh:f,windTime:s}}function bi(i,e){const t=i.attributes.position,n=new Float32Array(t.count*3);for(let o=0;o<t.count;o++)n[o*3]=e.r,n[o*3+1]=e.g,n[o*3+2]=e.b;return i.setAttribute("color",new Vt(n,3)),i}function d_(){const i=[],e=new Se().setRGB(.46,.34,.21,He),t=new Se().setRGB(.17,.43,.18,He),n=new Se().setRGB(.24,.52,.22,He),o=new rt(.2,.42,8,7,3);o.translate(0,4,0),o.deleteAttribute("uv"),bi(o,e),i.push(ui(o));function s(){const l=[],c=[],u=[];for(let v=0;v<=4;v++){const m=v/4;u.push({x:.25+m*3.5,y:8+Math.sin(m*Math.PI*.5)*.55-m*m*2,w:.44*(1-m*.82)})}for(let v=0;v<4;v++){const m=u[v],g=u[v+1],_=v%2===0?t:n,S=[[m.x,m.y,-m.w],[m.x,m.y+.07,0],[g.x,g.y,-g.w],[m.x,m.y+.07,0],[g.x,g.y+.05,0],[g.x,g.y,-g.w],[m.x,m.y,m.w],[g.x,g.y,g.w],[m.x,m.y+.07,0],[m.x,m.y+.07,0],[g.x,g.y,g.w],[g.x,g.y+.05,0]];for(const M of S)l.push(M[0],M[1],M[2]),c.push(_.r,_.g,_.b)}const p=new bt;return p.setAttribute("position",new it(l,3)),p.setAttribute("color",new it(c,3)),p.computeVertexNormals(),p}const r=s(),a=11;for(let l=0;l<a;l++){const c=r.clone();c.rotateY(l/a*Math.PI*2+l%2*.18),c.rotateZ(.22*Math.sin(l*2.1)),i.push(c)}return vn(i,!1)}function ui(i){return i.index?i.toNonIndexed():i}function p_(i,e){const t=new Oh({color:1797002,roughness:.12,metalness:.2,transparent:!0,opacity:.9,clearcoat:1}),n=[];for(const l of e.waterAndCoast||[]){if(!l.geometry||l.geometry.length<3||!(l.tags?.natural==="water"||l.tags?.waterway==="river"||l.tags?.natural==="coastline"))continue;const h=kr(l.geometry),d=new Fn;d.moveTo(h[0].x,-h[0].y);for(let p=1;p<h.length;p++)d.lineTo(h[p].x,-h[p].y);d.closePath();const f=new Ur(d);f.rotateX(-Math.PI/2);const u=f.attributes.position;for(let p=0;p<u.count;p++){const v=u.getX(p),m=u.getZ(p);u.setY(p,Math.max(.8,pt(v,m)+.22))}f.computeVertexNormals(),n.push(f)}const o=$n(n,"water");if(o){const l=new Ve(o,t);i.add(l)}const s=new st({color:8221800,roughness:.85}),r=[];for(const l of e.waterAndCoast||[])if((l.tags?.man_made==="pier"||l.tags?.man_made==="breakwater"||l.tags?.man_made==="quay")&&l.geometry&&l.geometry.length>=2){const c=l.geometry.map(([h,d])=>{const[f,u]=dt(h,d);return new B(f,2.5,u)});for(let h=0;h<c.length-1;h++){const d=c[h],f=c[h+1],u=new B().addVectors(d,f).multiplyScalar(.5),p=d.distanceTo(f),v=new ht(12,3,p+4),m=Math.atan2(f.x-d.x,f.z-d.z);v.rotateY(m),v.translate(u.x,u.y,u.z),r.push(v)}}const a=$n(r,"piers");if(a){const l=new Ve(a,s);l.castShadow=!0,l.receiveShadow=!0,i.add(l)}}function m_(i,e){const t=new Zt;t.name="malaga_landmarks";const n=new st({color:11901560,roughness:.85}),o=new st({color:8219474,roughness:.9}),s=new st({color:15788504,roughness:.88}),r=new st({color:11033146,roughness:.8});new st({color:13938487,metalness:.8,roughness:.2});const a=new st({color:1907480,roughness:.95});function l(_,S,M=!0){if(!_.length)return null;const w=vn(_,!1);if(!w)return null;const T=new Ve(w,S);return T.castShadow=M,T.receiveShadow=!0,T}function c(_,S,M,w,T,x,y,A=0){const b=new ht(S,M,w);A&&b.rotateY(A),b.translate(T,x,y),_.push(b)}function h(_,S,M,w,T,x,y=4.5,A=1.8,b=2,E=1.2){const L=Math.max(2,Math.round(w/y));for(let N=0;N<L;N++){const C=S-w/2+(N+.5)*(w/L);for(const D of[M-T/2,M+T/2])c(_,A,b,E,C,x+b/2,D)}const I=Math.max(2,Math.round(T/y));for(let N=0;N<I;N++){const C=M-T/2+(N+.5)*(T/I);for(const D of[S-w/2,S+w/2])c(_,E,b,A,D,x+b/2,C)}}function d(_,S,M,w=5.5,T=1.9,x=2.1,y=1.3){for(let A=0;A<S.length-1;A++){const b=S[A],E=S[A+1],L=Math.hypot(E.x-b.x,E.y-b.y),I=Math.max(1,Math.round(L/w)),N=Math.atan2(E.x-b.x,E.y-b.y);for(let C=0;C<I;C++){const D=(C+.5)/I;c(_,y,x,T,b.x+(E.x-b.x)*D,M+x/2,b.y+(E.y-b.y)*D,N)}}}function f(_,S,M,w,T=0){const x=_/2,y=S/2,A=[-x,0,y,x,0,y,x,M,0,-x,0,y,x,M,0,-x,M,0,x,0,-y,-x,0,-y,-x,M,0,x,0,-y,-x,M,0,x,M,0,-x,0,-y,-x,0,y,-x,M,0,x,0,y,x,0,-y,x,M,0],b=new bt;b.setAttribute("position",new it(A,3)),b.computeVertexNormals();const E=new Ve(b,w);return E.position.y=T,E.castShadow=!0,E.receiveShadow=!0,E}const u=e.find(_=>_.id==="la_farola");if(u){const[_,S]=dt(u.lon,u.lat),M=pt(_,S),w=new Zt;w.position.set(_,M,S);const T=new Ve(new rt(4.6,5.2,3,16),n);T.position.y=1.5,T.castShadow=!0,w.add(T);const x=new st({color:15262938,roughness:.6}),y=new Ve(new rt(2.2,3.2,34,16),x);y.position.y=20,y.castShadow=!0,w.add(y);const A=new st({color:12597547,roughness:.6});for(let N=0;N<3;N++){const C=new Ve(new rt(2.45-N*.15,2.65-N*.15,3.5,16),A);C.position.y=10+N*10,w.add(C)}const b=new Ve(new ys(2.7,.12,6,24),o);b.rotation.x=Math.PI/2,b.position.y=37.2,w.add(b);const E=new st({color:2899536,emissive:16773800,emissiveIntensity:1.2}),L=new Ve(new rt(2,2,4,12),E);L.position.y=39,w.add(L);const I=new Ve(new ts(2.2,12,8,0,Math.PI*2,0,Math.PI/2),o);I.position.y=41,w.add(I),t.add(w)}const p=e.find(_=>_.id==="alcazaba");if(p){const[_,S]=dt(p.lon,p.lat),M=pt(_,S),w=new Zt;w.position.set(_,M,S);const T=new Fn,x=140,y=[];for(let K=0;K<=8;K++){const me=K/8*Math.PI*2,ce=Math.cos(me)*(x*(.85+Math.sin(K*2)*.15)),ge=Math.sin(me)*(x*(.85+Math.cos(K*3)*.15));y.push({x:ce,y:ge}),K===0?T.moveTo(ce,ge):T.lineTo(ce,ge)}const A=new Xn(T,{depth:12,bevelEnabled:!1});A.rotateX(-Math.PI/2);const b=new Ve(A,n);b.castShadow=!0,b.receiveShadow=!0,w.add(b);const E=[];d(E,y,12,6,2,2.2,1.3);const L=l(E,o);L&&w.add(L);const I=[.5,2.1,3.6,5.2],N=[],C=[];for(const K of I){const me=x*(.85+Math.sin(K*2)*.15)*.92,ce=Math.cos(K)*me,ge=Math.sin(K)*me;c(N,11,18,11,ce,9,ge,K),h(C,ce,ge,11,11,18,3.6,1.6,1.8,1.1)}const D=l(N,n);D&&w.add(D);const P=l(C,o);P&&w.add(P);const F=new Ve(new ht(36,9,14),s);F.position.set(-28,12+4.5,18),F.castShadow=!0,w.add(F);const z=f(36,14,4.5,r,21);z.position.x=-28,z.position.z=18,w.add(z);const V=new Ve(new ht(24,8,12),s);V.position.set(26,16,-22),V.castShadow=!0,w.add(V);const Y=f(24,12,4,r,20);Y.position.x=26,Y.position.z=-22,w.add(Y);const X=new Ve(new rt(18,18,1.2,24),new Oh({color:2852536,roughness:.1}));X.position.y=12.5,w.add(X);const fe=new st({color:3959610,roughness:.9}),q=[];for(let K=0;K<8;K++){const me=K/8*Math.PI*2;c(q,10,1.2,2,Math.cos(me)*26,12.6,Math.sin(me)*26,-me)}const re=l(q,fe);re&&w.add(re),t.add(w)}const v=e.find(_=>_.id==="gibralfaro");if(v){const[_,S]=dt(v.lon,v.lat),M=pt(_,S),w=new Zt;w.position.set(_,M,S);const T=new Ve(new ht(28,22,28),o);T.position.y=11,T.castShadow=!0,T.receiveShadow=!0,w.add(T);const x=[];h(x,0,0,28,28,22,4.2,1.9,2.2,1.3);const y=l(x,n);y&&w.add(y);const A=[[-14,-14],[14,-14],[-14,14],[14,14]],b=[],E=[];for(const[V,Y]of A){const X=new rt(4.6,5,26,12);X.translate(V,13,Y),b.push(X.toNonIndexed());const fe=new xn(5.4,5.5,12);fe.translate(V,26+2.75,Y),E.push(fe.toNonIndexed())}const L=new Ve(vn(b,!1),n);L.castShadow=!0,w.add(L);const I=new Ve(vn(E,!1),r);I.castShadow=!0,w.add(I);const N=[];c(N,46,7,1.8,0,3.5,-23),c(N,46,7,1.8,0,3.5,23),c(N,1.8,7,46,-23,3.5,0),c(N,1.8,7,46,23,3.5,0);const C=l(N,o);C&&w.add(C);const D=[];h(D,0,0,46,46,7,5.5,1.8,2,1.2);const P=l(D,n);P&&w.add(P);const F=new Ve(new rt(.12,.12,9,6),o);F.position.y=22+4.5,w.add(F);const z=new Ve(new Ei(3.2,2),new st({color:12597547,side:pn,roughness:.9}));z.position.set(1.7,22+7.5,0),w.add(z),t.add(w)}const m=e.find(_=>_.id==="cathedral");if(m){const[_,S]=dt(m.lon,m.lat),M=pt(_,S),w=new Zt;w.position.set(_,M,S),w.rotation.y=.68;const T=new st({color:13351062,roughness:.88}),x=new st({color:11903100,roughness:.9}),y=new st({color:9271900,roughness:.92}),A=new st({color:1780275,roughness:.22,metalness:.55,envMapIntensity:1.1,emissive:16757850,emissiveIntensity:0}),b=new st({color:11033146,roughness:.82}),E=new st({color:13938487,metalness:.8,roughness:.25});t.userData.glassMat=A;const L=Q=>{const H=document.createElement("canvas");H.width=H.height=256,Q(H.getContext("2d"));const Z=new zn(H);return Z.colorSpace=He,Z.wrapS=Z.wrapT=mn,Z},I=L(Q=>{let H=4242;const Z=()=>(H=H*1664525+1013904223>>>0,H/4294967296);Q.fillStyle="#e9e1d0",Q.fillRect(0,0,256,256);for(let ie=0;ie<8;ie++){const de=ie*32,ue=ie%2*32;for(let De=-64;De<256;De+=64){const Ae=228+Math.floor(Z()*22);Q.fillStyle=`rgb(${Ae},${Ae-7},${Ae-22})`,Q.fillRect(De+ue+1,de+1,62,30),Q.fillStyle="rgba(150,140,120,0.75)",Q.fillRect(De+ue,de,64,2),Q.fillRect(De+ue,de,2,32)}}for(let ie=0;ie<40;ie++){const de=Z()*256,ue=Z()*256,De=10+Z()*30,Ae=Q.createRadialGradient(de,ue,0,de,ue,De),Ke=Z()<.5;Ae.addColorStop(0,Ke?"rgba(120,105,85,0.16)":"rgba(255,250,235,0.14)"),Ae.addColorStop(1,"rgba(0,0,0,0)"),Q.fillStyle=Ae,Q.fillRect(de-De,ue-De,De*2,De*2)}}),N=L(Q=>{let H=99;const Z=()=>(H=H*1664525+1013904223>>>0,H/4294967296);Q.fillStyle="#f2e2d2",Q.fillRect(0,0,256,256);for(let ie=0;ie<256;ie+=10){Q.fillStyle="rgba(160,110,85,0.55)",Q.fillRect(0,ie,256,2);for(let de=0;de<256;de+=10){const ue=215+Math.floor(Z()*35);Q.fillStyle=`rgba(${ue},${ue-35},${ue-60},0.55)`,Q.fillRect(de,ie+2,8,8)}}}),C=(Q,H,Z,ie)=>{Q.onBeforeCompile=de=>{de.uniforms.uTriTex={value:H},de.uniforms.uTriScale={value:Z},de.vertexShader=de.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos;
varying vec3 vTriNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTriPos = (modelMatrix * vec4(position, 1.0)).xyz;
vTriNormal = normalize(mat3(modelMatrix) * normal);`),de.fragmentShader=de.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos;
varying vec3 vTriNormal;
uniform sampler2D uTriTex;
uniform float uTriScale;`).replace("#include <map_fragment>",`
            {
              vec3 bw = pow(abs(vTriNormal), vec3(4.0));
              bw /= (bw.x + bw.y + bw.z);
              vec3 wp = vTriPos * uTriScale;
              vec3 triCol = texture2D(uTriTex, wp.zy).rgb * bw.x
                          + texture2D(uTriTex, wp.xz).rgb * bw.y
                          + texture2D(uTriTex, wp.xy).rgb * bw.z;
              diffuseColor.rgb *= triCol;
            }
          `)},Q.customProgramCacheKey=()=>ie};C(T,I,.1,"cath-stone-l"),C(x,I,.1,"cath-stone-m"),C(y,I,.1,"cath-stone-d"),C(b,N,.22,"cath-roof-tiles");const D=[],P=[],F=[],z=[],V=[],Y=[],X=(Q,H,Z=!0)=>{const ie=l(Q,H,Z);ie&&w.add(ie)},fe=(Q,H,Z,ie,de,ue)=>{const De=new xn(H,Z,4);De.rotateY(Math.PI/4),De.translate(ie,de,ue),Q.push(De)},q=-40,re=78,K=-1,me=36,ce=26;c(D,54,1.4,99,0,.7,4),c(P,34,1,5.5,0,.5,q-4.4),c(P,30,.7,4.2,0,1.1,q-3.8),c(D,ce,me,re,0,me/2+1.4,K),c(P,ce+2,1.5,re+1.5,0,me+1.9,K);for(const Q of[-1,1]){c(D,10,22,re-4,Q*18,12.4,K),c(P,11.2,1.1,re-3,Q*18,23.6,K);const H=new ht(11.8,.7,re-2);H.rotateZ(Q*.34),H.translate(Q*18,25.6,K),V.push(H);for(let Z=-34;Z<=32;Z+=8.4)c(P,2.2,22,2,Q*23.1,12.4,Z),c(P,1.8,2.4,1.7,Q*23.1,24.2,Z),fe(D,1.1,3.4,Q*23.1,27.1,Z);for(let Z=-29.8;Z<=32;Z+=8.4)c(P,.6,10,3.2,Q*23.05,14.5,Z),c(F,.32,8.6,2.1,Q*23.3,14.3,Z),fe(P,1.4,2,Q*23.05,20.6,Z)}for(const Q of[-1,1])for(let H=-30;H<=30;H+=8.4)c(P,.5,10.4,3.6,Q*13.15,30.2,H),c(F,.35,9,2.4,Q*13.4,30,H),fe(P,1.6,2.2,Q*13.15,36.6,H);const ge=f(re+2,ce+2,9.5,b,0);ge.rotation.y=Math.PI/2,ge.position.set(0,me+2.4,K),w.add(ge);for(const Q of[-1,1]){c(D,7,31,15,Q*24,16.4,10),c(P,8.2,1.3,16.2,Q*24,32.4,10);const H=f(7.8,16.5,5.2,b,0);H.position.set(Q*24,33.1,10),w.add(H);const Z=new Ve(new rt(2.8,2.8,.4,20),A);Z.rotation.z=Math.PI/2,Z.position.set(Q*27.6,24,10),w.add(Z);const ie=new Ve(new ys(3,.4,6,24),x);ie.rotation.y=Math.PI/2,ie.position.set(Q*27.8,24,10),w.add(ie);for(const de of[2.6,17.4])c(P,1.9,31,1.9,Q*27.4,16.4,de),fe(D,1.2,3.8,Q*27.4,33.9,de)}const Xe=new Ve(new rt(16,16,31,8),T);Xe.position.set(0,16.9,38),Xe.castShadow=!0,Xe.receiveShadow=!0,w.add(Xe);const Re=new Ve(new xn(17.2,9,8),b);Re.position.set(0,37.5,38),Re.castShadow=!0,w.add(Re);for(let Q=0;Q<5;Q++){const H=-Math.PI*.42+Q/4*Math.PI*.84,Z=Math.sin(H)*16.6,ie=38+Math.cos(H)*16.6;if(c(P,1.8,26,1.8,Z,14.4,ie,-H),fe(D,1.1,3.4,Z,29.2,ie),Q<4){const de=H+Math.PI*.105;c(F,2.2,8.5,.5,Math.sin(de)*15.5,22,38+Math.cos(de)*15.5,-de)}}c(D,34,42,2.8,0,22.4,q+1.4),c(P,35.4,1.4,3.4,0,43.6,q+1.4);for(const Q of[-16.2,-12.4,12.4,16.2])c(P,1.3,41,.7,Q,21.8,q+.05);for(const Q of[13.5,23.5,38.5])c(P,34.4,.8,.6,0,Q,q+.05);for(let Q=-15.5;Q<=15.5;Q+=2.2)c(P,.55,1.3,.55,Q,44.9,q+.2);c(P,34,.45,.7,0,45.7,q+.2);{const Q=new Fn;Q.moveTo(-17,0),Q.lineTo(17,0),Q.lineTo(0,8.4),Q.closePath();const H=new Xn(Q,{depth:2.6,bevelEnabled:!1});H.translate(0,44.4,q+.1);const Z=new Ve(H,x);Z.castShadow=!0,Z.receiveShadow=!0,w.add(Z),c(Y,.5,4.2,.5,0,54.2,q+1.4),c(Y,2.2,.5,.5,0,55,q+1.4)}{const Q=q+.05;c(z,7.4,11.5,.5,0,7.2,Q);const H=new Fn;H.moveTo(-3.7,0),H.lineTo(3.7,0),H.lineTo(0,3.8),H.closePath();const Z=new Xn(H,{depth:.5,bevelEnabled:!1});Z.translate(0,12.95,Q-.25),w.add(new Ve(Z,a)),c(P,10.6,1.2,1,0,13.4,Q);for(const ue of[-1,1]){c(P,1.3,13.2,1,ue*4.7,7,Q),c(P,.8,13.2,1,ue*5.7,7,Q);const De=new rt(.5,.55,12.4,8);De.translate(ue*6.8,6.6,Q-.3),P.push(De)}const ie=new Fn;ie.moveTo(-6.4,0),ie.lineTo(6.4,0),ie.lineTo(0,3.6),ie.closePath();const de=new Xn(ie,{depth:.9,bevelEnabled:!1});de.translate(0,13.8,Q-.3),w.add(new Ve(de,x));for(const ue of[-1,1])for(let De=0;De<3;De++){const Ae=ue*(9.4+De*3.2);c(P,2.5,5.4,.7,Ae,15.2,Q-.1),c(z,1.6,4,.5,Ae,14.6,Q-.25)}}{const H=new Ve(new rt(5.4,5.4,.5,28),A);H.rotation.x=Math.PI/2,H.position.set(0,30.5,q-.15),w.add(H);const Z=new Ve(new ys(5.8,.7,8,32),x);Z.position.set(0,30.5,q-.3),w.add(Z);const ie=new Ve(new ys(2.1,.32,6,24),x);ie.position.set(0,30.5,q-.32),w.add(ie);for(let de=0;de<12;de++){const ue=de/12*Math.PI*2,De=new ht(.32,10.6,.32);De.translate(0,5.3,0),De.rotateZ(ue),De.translate(0,30.5,q-.35),D.push(De)}}const Be=(Q,H,Z,ie)=>{c(D,13,Z,13,Q,Z/2+1.4,H);for(const Ne of[-1,1])for(const Ye of[-1,1])c(P,1.7,Z+.6,1.7,Q+Ne*(13/2-.45),Z/2+1.4,H+Ye*(13/2-.45));for(let Ne=20;Ne<Z;Ne+=17)c(P,13+1.3,1.15,13+1.3,Q,Ne+1.4,H);for(let Ne=16;Ne<Z-9;Ne+=17)for(const[Ye,G,Te,pe]of[[0,13/2+.06,2.4,.35],[0,-13/2-.06,2.4,.35],[13/2+.06,0,.35,2.4],[-13/2-.06,0,.35,2.4]])c(P,Te+.8,6.4,pe+.2,Q+Ye,Ne+3.2,H+G),c(F,Te,5.6,pe,Q+Ye,Ne+3,H+G);const ue=13+1.6,De=14,Ae=Z+2;c(D,ue,De,ue,Q,Ae+De/2,H),c(P,ue+1.6,1.4,ue+1.6,Q,Ae+De+.7,H);for(const[Ne,Ye,G,Te]of[[0,ue/2+.07,3,.4],[0,-ue/2-.07,3,.4],[ue/2+.07,0,.4,3],[-ue/2-.07,0,.4,3]])for(const pe of[-2.6,2.6]){const Ie=Q+Ne+(Te<1?pe:0),se=H+Ye+(Te>1?pe:0);c(z,G,9.2,Te,Ie,Ae+De/2-.3,se),fe(P,1.4,2.2,Ie,Ae+De/2+5.2,se)}for(const Ne of[-1,1])for(const Ye of[-1,1])c(P,1.5,2.6,1.5,Q+Ne*(ue/2-.3),Ae+De+2.7,H+Ye*(ue/2-.3)),fe(D,1.05,3,Q+Ne*(ue/2-.3),Ae+De+5.2,H+Ye*(ue/2-.3));const Ke=Ae+De+1.4;if(ie==="dome"){const Ne=new Ve(new rt(4.6,5,2.6,12),x);Ne.position.set(Q,Ke+1.3,H),w.add(Ne);const Ye=new Ve(new ts(4.8,14,10,0,Math.PI*2,0,Math.PI/2),b);Ye.position.set(Q,Ke+2.6,H),Ye.castShadow=!0,w.add(Ye);const G=new Ve(new rt(1.1,1.3,3.4,8),T);G.position.set(Q,Ke+9.1,H),w.add(G);const Te=new Ve(new xn(1.5,2.2,8),b);Te.position.set(Q,Ke+11.9,H),w.add(Te),c(Y,.35,3.2,.35,Q,Ke+15,H),c(Y,1.5,.35,.35,Q,Ke+15.7,H)}else{const Ne=new Ve(new rt(4.4,4.8,2.2,8),x);Ne.position.set(Q,Ke+1.1,H),w.add(Ne);const Ye=new Ve(new xn(4.9,4.2,8),y);Ye.position.set(Q,Ke+4.3,H),Ye.castShadow=!0,w.add(Ye);const G=new Ve(new rt(.9,1,2.6,8),T);G.position.set(Q,Ke+7.7,H),w.add(G),c(Y,.35,3.4,.35,Q,Ke+10.9,H),c(Y,1.6,.35,.35,Q,Ke+11.5,H)}};Be(-23.5,q+6.5,70,"flat"),Be(23.5,q+6.5,56,"dome"),c(P,1.2,1,8.6,-23.6,11,-6);for(const Q of[-1,1])c(P,1.2,10.6,1.2,-23.6,5.4,-6+Q*3.7);c(z,.6,9.6,5.6,-23.4,5.2,-6),c(V,1.3,.45,re+2,0,me+2.4+9.5+.1,K);for(const Q of[-1,1]){c(P,.5,.5,re,Q*13.8,me+3.1,K);for(let H=-36;H<=34;H+=4.4)c(P,.45,1.1,.45,Q*13.8,me+2.6,H)}c(Y,.4,3.4,.4,0,me+2.4+9.5+2.6,39.2),c(Y,1.7,.4,.4,0,me+2.4+9.5+3.3,39.2);for(const Q of[-1,1])c(Y,.35,2.8,.35,Q*24,38.6,10),c(Y,1.4,.35,.35,Q*24,39.2,10);X(D,T),X(P,y),X(F,A,!1),X(z,a,!1),X(V,b),X(Y,E,!1),t.add(w)}const g=e.find(_=>_.id==="roman_theatre");if(g){const[_,S]=dt(g.lon,g.lat),M=pt(_,S),w=new Zt;w.position.set(_,M,S);for(let C=0;C<4;C++){const D=16+C*5,P=3*(C+1),F=new Ve(new rt(D,D,P,24,1,!1,0,Math.PI),C%2===0?o:n);F.position.y=P/2,F.rotation.y=Math.PI,F.castShadow=!0,F.receiveShadow=!0,w.add(F)}const T=new Ve(new rt(15,15,.5,24),n);T.position.y=.25,w.add(T);const x=new Ve(new ht(34,15,2),n);x.position.set(0,7.5,-19),x.castShadow=!0,w.add(x);const y=[];for(let C=0;C<3;C++)c(y,4.5,8,.4,-10+C*10,6,-17.8);const A=l(y,a,!1);A&&w.add(A);const b=[],E=[];for(let C=0;C<6;C++){const D=-12.5+C*5,P=new rt(.95,1.1,13,10);P.translate(D,6.5,-15.5),b.push(P.toNonIndexed()),c(E,2.6,.9,2.6,D,13.5,-15.5)}const L=new Ve(vn(b,!1),n);L.castShadow=!0,w.add(L);const I=l(E,o);I&&w.add(I);const N=new Ve(new ht(31,1.6,3.2),o);N.position.set(0,14.8,-15.5),w.add(N),t.add(w)}return i.add(t),t}function g_(i,e,t,n){const o=e.roads||[],s=t.streetFurniture||[],r=K=>K==="motorway"||K==="trunk"?7:K==="primary"?5:K==="secondary"?4:K==="tertiary"||K==="pedestrian"||K==="living_street"?3.5:3,a=new Set(["residential","secondary","primary","tertiary","living_street","pedestrian"]),l=new Set(["residential","secondary","tertiary","primary","living_street"]),c=new Set(["primary","secondary","tertiary"]),h=[],d=[];let f=0;const u=[],p=[];function v(K,me,ce){const ge=K.length;if(ge<2)return;const Xe=f;for(let Re=0;Re<ge;Re++){const Be=K[Re],Q=K[Math.max(0,Re-1)],H=K[Math.min(ge-1,Re+1)],Z=H.x-Q.x,ie=H.z-Q.z,de=Math.hypot(Z,ie)||1,ue=-ie/de,De=Z/de,Ae=Be.y+.12;if(h.push(Be.x+ue*me*ce,Ae,Be.z+De*me*ce,Be.x+ue*(me+2)*ce,Ae,Be.z+De*(me+2)*ce),f+=2,Re>0){const Ke=Xe+(Re-1)*2,Ne=Ke+1,Ye=Xe+Re*2,G=Ye+1;d.push(Ke,Ye,Ne,Ne,Ye,G)}}}let m=424242;const g=()=>(m=m*1664525+1013904223>>>0,m/4294967296);for(const K of o){const me=K.highway;if(!K.geometry||K.geometry.length<2||!a.has(me)&&!c.has(me)&&!l.has(me))continue;const ce=r(me),ge=K.geometry.map(([H,Z])=>{const[ie,de]=dt(H,Z);return new B(ie,pt(ie,de)+.15,de)});a.has(me)&&(v(ge,ce,1),v(ge,ce,-1));let Xe=0,Re=8+g()*14,Be=12+g()*30,Q=1;for(let H=1;H<ge.length;H++){const Z=ge[H-1],ie=ge[H],de=Math.hypot(ie.x-Z.x,ie.z-Z.z);if(de<.01)continue;const ue=(ie.x-Z.x)/de,De=(ie.z-Z.z)/de,Ae=-De,Ke=ue;for(;Xe+de>=Re;){if(l.has(me)&&g()<.55){const Ne=(Re-Xe)/de,Ye=g()<.5?1:-1,G=ce-1.05;u.push({x:Z.x+(ie.x-Z.x)*Ne+Ae*G*Ye,y:Z.y+(ie.y-Z.y)*Ne,z:Z.z+(ie.z-Z.z)*Ne+Ke*G*Ye,yaw:Math.atan2(-De,ue)+(Ye<0?Math.PI:0)})}Re+=12+g()*16}for(;Xe+de>=Be;){if(c.has(me)){const Ne=(Be-Xe)/de,Ye=ce+.6;p.push({x:Z.x+(ie.x-Z.x)*Ne+Ae*Ye*Q,y:Z.y+(ie.y-Z.y)*Ne,z:Z.z+(ie.z-Z.z)*Ne+Ke*Ye*Q}),Q=-Q}Be+=38+g()*22}Xe+=de}}for(const K of s){if(K.type!=="lamp"||!K.coordinates)continue;const[me,ce]=K.coordinates,[ge,Xe]=dt(me,ce);p.push({x:ge,y:pt(ge,Xe)+.15,z:Xe})}const _=new bt;_.setAttribute("position",new it(h,3)),_.setIndex(d),_.computeVertexNormals();const S=new st({color:12433321,roughness:.95,metalness:0,side:pn}),M=new Ve(_,S);M.receiveShadow=!0,M.name="malaga_sidewalks",i.add(M);const w=[],T=new rt(.08,.11,6.4,5);T.translate(0,3.2,0),w.push(T);const x=new ht(1.5,.1,.1);x.translate(.65,6.35,0),w.push(x);const y=vn(w,!1),A=new st({color:4935509,roughness:.6,metalness:.5}),b=new ht(.55,.16,.26);b.translate(1.3,6.28,0);const E=new st({color:3815992,emissive:16767392,emissiveIntensity:0,roughness:.4});let L=null,I=null;if(p.length>0){L=new Bt(y,A,p.length),I=new Bt(b,E,p.length);const K=new Rt;p.forEach((me,ce)=>{K.position.set(me.x,me.y,me.z),K.rotation.y=g()*Math.PI*2,K.scale.setScalar(1),K.updateMatrix(),L.setMatrixAt(ce,K.matrix),I.setMatrixAt(ce,K.matrix)}),L.castShadow=!0,L.name="malaga_lamp_poles",I.name="malaga_lamp_heads",i.add(L),i.add(I)}const N=[];for(const K of s){if(K.type!=="tree"||!K.coordinates)continue;const[me,ce]=K.coordinates,[ge,Xe]=dt(me,ce);N.push({x:ge,z:Xe,y:pt(ge,Xe)})}let C=null,D=null,P=null,F=null;if(N.length>0){const K=new st({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:.5});n&&(K.onBeforeCompile=Re=>{Re.uniforms.uTime=n,Re.vertexShader=Re.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `)},K.customProgramCacheKey=()=>"street-tree-wind");const me=new Map;for(const Re of N){const Be=M_(Re.x,Re.z,g);Re.species=Be,me.has(Be)||me.set(Be,[]),me.get(Be).push(Re)}C=new Zt,C.name="malaga_street_trees";const ce=new Rt,ge=new Se,Xe=[];for(const[Re,Be]of me){const Q=ac(Re);if(!Q)continue;const H=new Bt(Q,K,Be.length);Be.forEach((Z,ie)=>{ce.position.set(Z.x,Z.y,Z.z),ce.rotation.y=g()*Math.PI*2;const de=.75+g()*.55;ce.scale.set(de,de*(.9+g()*.25),de),ce.updateMatrix(),H.setMatrixAt(ie,ce.matrix);const ue=.8+g()*.35;ge.setRGB(ue*(.9+g()*.2),ue,ue*(.85+g()*.2)),H.setColorAt(ie,ge),Xe.push({x:Z.x,y:Z.y+.3,z:Z.z,sx:3.6*de,sz:3.6*de})}),H.castShadow=!0,H.name=`malaga_street_trees_${Re}`,C.add(H)}i.add(C),D=Cr(Xe,"malaga_tree_blobs"),D&&i.add(D);{const Re=new Ei(1,1);Re.rotateX(-Math.PI/2);const Be=new st({color:2892568,roughness:.95,metalness:0});F=new Bt(Re,Be,N.length);const Q=new Rt;N.forEach((H,Z)=>{Q.position.set(H.x,H.y+.285,H.z),Q.rotation.set(0,0,0);const ie=1.1+Math.abs(Math.sin(H.x*12.9+H.z*78.2))*.45;Q.scale.set(ie,1,ie),Q.updateMatrix(),F.setMatrixAt(Z,Q.matrix)}),F.name="malaga_tree_pits",i.add(F)}P=ff(N,"malaga_street_tree_billboards"),P&&(P.visible=!1,i.add(P))}const z=2600;let V=null,Y=null,X=null,fe=0;if(u.length>0){const K=new st({roughness:.3,metalness:.55,envMapIntensity:1}),me=new st({vertexColors:!0,roughness:.2,metalness:.4,envMapIntensity:1}),ce=Math.min(u.length,z),ge=u.length/ce,Xe={car:[],van:[]};for(let H=0;H<ce;H++){const Z=u[Math.floor(H*ge)];Xe[g()<.15?"van":"car"].push(Z)}const Re=[[.95,.95,.95],[.85,.85,.86],[.55,.57,.6],[.25,.26,.28],[.12,.12,.13],[.6,.12,.12],[.13,.25,.5],[.75,.74,.7],[.2,.35,.25]],Be=new Se,Q=[];V=new Zt,V.name="malaga_parked_cars",Y=new Zt,Y.name="malaga_parked_car_details";for(const H of Object.keys(Xe)){const Z=Xe[H];if(!Z.length)continue;const ie=uf(H),de=hf(H),ue=new Bt(ie,K,Z.length),De=new Bt(de,me,Z.length),Ae=new Rt,Ke=Rl[H];Z.forEach((Ne,Ye)=>{Ae.position.set(Ne.x,Ne.y,Ne.z),Ae.rotation.y=Ne.yaw,Ae.scale.setScalar(1),Ae.updateMatrix(),ue.setMatrixAt(Ye,Ae.matrix),De.setMatrixAt(Ye,Ae.matrix);const G=Re[Math.floor(g()*Re.length)];Be.setRGB(G[0],G[1],G[2],He),ue.setColorAt(Ye,Be),Q.push({x:Ne.x,y:Ne.y+.02,z:Ne.z,yaw:Ne.yaw,sx:Ke.len*1.28,sz:Ke.width*1.45}),fe++}),ue.castShadow=!0,ue.receiveShadow=!0,ue.name=`malaga_parked_cars_${H}`,De.name=`malaga_parked_car_details_${H}`,V.add(ue),Y.add(De)}i.add(V),i.add(Y),X=Cr(Q,"malaga_car_blobs"),X&&i.add(X)}let q=null,re=null;if(p.length>0){const K=x_();re=new Gi({map:K,transparent:!0,opacity:0,blending:gr,depthWrite:!1,fog:!1});const me=new Ei(12,12);me.rotateX(-Math.PI/2),q=new Bt(me,re,p.length);const ce=new Rt;p.forEach((ge,Xe)=>{ce.position.set(ge.x,ge.y+.24,ge.z),ce.rotation.set(0,0,0),ce.scale.setScalar(1),ce.updateMatrix(),q.setMatrixAt(Xe,ce.matrix)}),q.name="malaga_lamp_pools",q.renderOrder=1,i.add(q)}return console.log(`Street life: ${d.length/3} sidewalk tris, ${p.length} lamps, ${N.length} OSM trees, ${fe} cars.`),{sidewalksMesh:M,lampPoles:L,lampHeads:I,lampHeadMat:E,lampPools:q,lampPoolMat:re,streetTrees:C,treeBlobs:D,treeBillboards:P,treePits:F,cars:V,carDetails:Y,carBlobs:X}}function x_(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255, 224, 168, 1)"),t.addColorStop(.3,"rgba(255, 205, 135, 0.55)"),t.addColorStop(.65,"rgba(255, 190, 115, 0.18)"),t.addColorStop(1,"rgba(255, 185, 110, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new zn(i);return n.colorSpace=He,n}function v_(i,e){const t=e.roads||[],n=new Set(["primary","secondary","tertiary","residential"]),o={primary:8,secondary:7,tertiary:6,residential:5},s={primary:11,secondary:9.5,tertiary:8,residential:6.5},r=[];let a=0;for(const P of t){if(!n.has(P.highway)||!P.geometry||P.geometry.length<2)continue;const F=P.geometry.map(([X,fe])=>{const[q,re]=dt(X,fe);return new B(q,pt(q,re)+.2,re)}),z=[0];for(let X=1;X<F.length;X++)z.push(z[X-1]+F[X].distanceTo(F[X-1]));const V=z[z.length-1];if(V<30)continue;const Y=o[P.highway]||5.5;r.push({pts:F,cum:z,len:V,highway:P.highway,off:Y*.22,baseSpeed:s[P.highway]||7}),a+=V}const l=420;let c=987654321;const h=()=>(c=c*1664525+1013904223>>>0,c/4294967296),d=[];for(let P=0;P<l&&r.length>0;P++){let F=h()*a,z=r[0];for(const fe of r)if(F-=fe.len,F<=0){z=fe;break}const V=h();let Y="car";V<.1&&(z.highway==="primary"||z.highway==="secondary")?Y="bus":V<.28&&(Y="van");const X=Rl[Y];d.push({lane:z,s:h()*z.len,speed:z.baseSpeed*(.85+h()*.3)*(Y==="bus"?.82:Y==="van"?.95:1),dir:h()<.5?1:-1,seg:0,type:Y,len:X.len,nextS:0})}const f=new st({roughness:.3,metalness:.55,envMapIntensity:1}),u=new st({vertexColors:!0,roughness:.2,metalness:.4,envMapIntensity:1}),p=[[.95,.95,.95],[.85,.85,.86],[.55,.57,.6],[.25,.26,.28],[.12,.12,.13],[.6,.12,.12],[.13,.25,.5],[.75,.74,.7],[.2,.35,.25]],v=[[.16,.38,.68],[.86,.88,.9],[.75,.2,.16]],m=new Se,g=new Zt;g.name="malaga_traffic";const _=new Zt;_.name="malaga_traffic_details";const S={car:[],van:[],bus:[]};for(const P of d)S[P.type].push(P);for(const P of Object.keys(S)){const F=S[P];if(!F.length)continue;const z=new Bt(uf(P),f,F.length),V=new Bt(hf(P),u,F.length);z.name=`malaga_traffic_${P}`,V.name=`malaga_traffic_details_${P}`,F.forEach((Y,X)=>{Y.mesh=z,Y.detail=V,Y.gi=X;const fe=P==="bus"?v[Math.floor(h()*v.length)]:p[Math.floor(h()*p.length)];m.setRGB(fe[0],fe[1],fe[2],He),z.setColorAt(X,m)}),g.add(z),_.add(V)}const M=Cr(d.map(()=>({x:0,y:-999,z:0,sx:5.4,sz:2.5})),"malaga_traffic_blobs"),w=new ht(.12,.16,1.4);w.translate(2.06,.72,0);const T=new ht(.1,.14,1.4);T.translate(-2.06,.74,0);const x=new st({color:2763304,emissive:16773320,emissiveIntensity:0}),y=new st({color:2228224,emissive:16722458,emissiveIntensity:0}),A=new Bt(w,x,d.length),b=new Bt(T,y,d.length);A.name="malaga_traffic_heads",b.name="malaga_traffic_tails";const E=new Rt,L=new B,I=new B;function N(P,F,z){const{lane:V}=P;let Y=P.seg;const X=V.cum;for(;Y<X.length-2&&X[Y+1]<P.s;)Y++;for(;Y>0&&X[Y]>P.s;)Y--;P.seg=Y;const fe=V.pts[Y],q=V.pts[Y+1],re=X[Y+1]-X[Y]||1,K=(P.s-X[Y])/re;F.lerpVectors(fe,q,K),z.subVectors(q,fe).normalize()}function C(P){for(let F=0;F<d.length;F++){const z=d[F];let V=z.s+z.speed*P*z.dir;V>z.lane.len&&(V-=z.lane.len),V<0&&(V+=z.lane.len),z.nextS=V}for(let F=0;F<d.length;F++){const z=d[F];let V=!1;for(let Y=0;Y<d.length;Y++){if(F===Y)continue;const X=d[Y];if(X.lane!==z.lane||X.dir!==z.dir)continue;const fe=(X.nextS-z.s)*z.dir;if(fe>0&&fe<4.5+z.len*.5){V=!0;break}}V||(z.s=z.nextS)}for(let F=0;F<d.length;F++){const z=d[F];N(z,L,I),z.dir<0&&I.negate();const V=-I.z,Y=I.x,X=z.lane.off;E.position.set(L.x+V*X,L.y,L.z+Y*X);const fe=Math.atan2(-I.z,I.x);E.rotation.set(0,fe,0),E.scale.setScalar(1),E.updateMatrix(),z.mesh.setMatrixAt(z.gi,E.matrix),z.detail.setMatrixAt(z.gi,E.matrix);const q=Rl[z.type],re=q.len/4.24,K=q.width/1.74;E.scale.set(re,1,K),E.updateMatrix(),A.setMatrixAt(F,E.matrix),b.setMatrixAt(F,E.matrix),M&&(E.position.y=L.y-.02,E.scale.set(5.4*re,1,2.5*K),E.updateMatrix(),M.setMatrixAt(F,E.matrix))}g.children.forEach(F=>{F.instanceMatrix.needsUpdate=!0}),_.children.forEach(F=>{F.instanceMatrix.needsUpdate=!0}),A.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,M&&(M.instanceMatrix.needsUpdate=!0)}C(0),i.add(g),i.add(_),i.add(A),i.add(b),M&&i.add(M);const D=Object.fromEntries(Object.entries(S).map(([P,F])=>[P,F.length]));return console.log(`Traffic: ${d.length} moving vehicles (${JSON.stringify(D)}) on ${r.length} road lanes.`),{mesh:g,details:_,heads:A,tails:b,blobs:M,headMat:x,tailMat:y,update:C}}const Rl={car:{len:4.24,width:1.74},van:{len:4.64,width:1.92},bus:{len:10.1,width:2.5}};function uf(i="car"){const e=new Fn;let t;i==="van"?(t=1.92,e.moveTo(2.25,.34),e.lineTo(2.34,.6),e.lineTo(2.28,1.1),e.lineTo(1.9,1.2),e.lineTo(1.35,2.12),e.lineTo(-2.12,2.18),e.lineTo(-2.24,2.05),e.lineTo(-2.3,.6),e.lineTo(-2.2,.34)):i==="bus"?(t=2.5,e.moveTo(4.95,.42),e.lineTo(5.05,.72),e.lineTo(5.02,2.78),e.lineTo(4.88,3.02),e.lineTo(-4.88,3.02),e.lineTo(-5.02,2.78),e.lineTo(-5.05,.72),e.lineTo(-4.95,.42)):(t=1.74,e.moveTo(2.05,.3),e.lineTo(2.12,.52),e.lineTo(2.06,.86),e.lineTo(.92,1),e.lineTo(-1.5,1.02),e.lineTo(-2.05,.96),e.lineTo(-2.12,.55),e.lineTo(-2.05,.3)),e.closePath();const n=new Xn(e,{depth:t,bevelEnabled:!1,curveSegments:1});return n.translate(0,0,-t/2),n.deleteAttribute("uv"),n.computeVertexNormals(),n}function hf(i="car"){const e=[],t=new Se().setRGB(.09,.12,.16,He),n=new Se().setRGB(.05,.05,.06,He),o=(r,a)=>{r.deleteAttribute("uv"),bi(r,a),e.push(ui(r))},s=(r,a,l,c,h)=>{const d=new rt(r,r,a,8,1,!0);d.rotateX(Math.PI/2),d.translate(l,c,h),o(d,n)};if(i==="bus"){const r=new ht(8.8,.95,2.54);r.translate(.15,2.05,0),o(r,t);const a=new ht(.08,1.5,2.2);a.translate(5,1.85,0),o(a,t);for(const l of[3.2,-3.2])for(const c of[1.12,-1.12])s(.46,.28,l,.46,c)}else if(i==="van"){const r=new Fn;r.moveTo(1.9,1.22),r.lineTo(1.36,2.1),r.lineTo(.72,2.1),r.lineTo(1.18,1.22),r.closePath();const a=new Xn(r,{depth:1.66,bevelEnabled:!1,curveSegments:1});a.translate(0,0,-.83),o(a,t);for(const l of[1.5,-1.5])for(const c of[.92,-.92])s(.34,.24,l,.34,c)}else{const r=new Fn;r.moveTo(-1.58,1),r.lineTo(.86,.99),r.lineTo(.36,1.6),r.lineTo(-1.06,1.62),r.closePath();const a=new Xn(r,{depth:1.5,bevelEnabled:!1,curveSegments:1});a.translate(0,0,-.75),o(a,t);for(const l of[1.32,-1.32])for(const c of[.82,-.82])s(.31,.22,l,.31,c)}return vn(e,!1)}function __(i,e,t,n,o,s=1,r=1,a=1){return(s!==1||r!==1||a!==1)&&i.scale(s,r,a),i.translate(t,n,o),i.deleteAttribute("uv"),bi(i,e),ui(i)}function ac(i){const e=[],t=new Se().setRGB(.36,.28,.19,He),n=new Se().setRGB(.24,.43,.19,He),o=new Se().setRGB(.17,.33,.15,He),s=(r,a,l,c,h,d,f,u)=>e.push(__(r,a,l,c,h,d,f,u));if(i==="orange"){s(new rt(.12,.19,2.3,5,1,!0),t,0,1.15,0),s(new bn(1.55,0),n,0,3.5,0),s(new bn(1,0),n,.75,3.1,.35);const r=new Se().setRGB(.96,.55,.1,He),a=[[.8,4.3,.6],[-.9,3.9,.4],[.2,3.2,1.3],[-.5,4.4,-.7],[1.1,3.4,-.5],[-1.2,3.4,-.3]];for(const[l,c,h]of a)s(new jl(.2),r,l,c,h)}else if(i==="jacaranda"){const r=new Se().setRGB(.56,.42,.78,He),a=new Se().setRGB(.48,.35,.68,He);s(new rt(.13,.2,2.9,5,1,!0),t,0,1.45,0),s(new bn(1.85,0),r,0,4.3,0),s(new bn(1.3,0),a,.85,3.7,.4),s(new bn(1.15,0),r,-.8,3.8,-.5)}else if(i==="ficus")s(new rt(.22,.32,2.9,5,1,!0),t,0,1.45,0),s(new bn(2.05,0),o,0,4.4,0,1,.85,1),s(new bn(1.5,0),n,1.25,3.8,.6),s(new bn(1.4,0),o,-1.1,3.9,-.6);else if(i==="cypress"){const r=new Se().setRGB(.15,.29,.15,He);s(new rt(.1,.16,1.1,5,1,!0),t,0,.55,0),s(new xn(.85,5.8,7),r,0,3.9,0)}else if(i==="pine"){const r=new Se().setRGB(.19,.35,.19,He);s(new rt(.18,.28,4.6,5,1,!0),t,0,2.3,0),s(new bn(2.3,0),r,0,5.4,0,1,.45,1),s(new bn(1.5,0),r,1.3,5,-.5,1,.5,1),s(new bn(1.3,0),r,-1.1,5.1,.6,1,.5,1)}else s(new rt(.13,.2,2.6,5,1,!0),t,0,1.3,0),s(new bn(1.75,0),n,0,3.9,0),s(new bn(1.15,0),o,.8,3.4,.45);return vn(e,!1)}function M_(i,e,t){const n=Math.hypot(i+50,e+80)<520&&e>-520&&e<360,o=e<-650&&i>650,s=t();return n?s<.55?"orange":s<.78?"jacaranda":s<.9?"green":"ficus":o?s<.28?"cypress":s<.55?"jacaranda":"green":s<.42?"green":s<.62?"jacaranda":s<.8?"orange":s<.92?"ficus":"cypress"}function S_(i){const e=i();return e<.3?"pine":e<.5?"ficus":e<.68?"jacaranda":e<.82?"orange":e<.92?"cypress":"green"}let sr=null;function y_(){if(sr)return sr;const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.55,"rgba(0,0,0,0.30)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),sr=new zn(i),sr}let Ws=null;function b_(){if(Ws)return Ws;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#6a533a",e.beginPath(),e.moveTo(58,126),e.lineTo(60,78),e.lineTo(68,78),e.lineTo(70,126),e.closePath(),e.fill();const t=[[64,52,30,235],[40,58,22,205],[88,58,22,210],[50,38,22,250],[78,38,22,245],[64,30,22,255],[36,74,16,190],[92,74,16,195],[64,74,24,205]];for(const[n,o,s,r]of t)e.fillStyle=`rgb(${r},${r},${r})`,e.beginPath(),e.arc(n,o,s,0,Math.PI*2),e.fill();return Ws=new zn(i),Ws.colorSpace=He,Ws}const ju={green:{color:[.3,.5,.24],w:5.8,h:7.2},orange:{color:[.28,.47,.22],w:5.4,h:6.8},jacaranda:{color:[.6,.46,.84],w:6,h:7.4},ficus:{color:[.24,.42,.2],w:6.8,h:7.6},cypress:{color:[.18,.34,.18],w:2.4,h:7.6},pine:{color:[.23,.4,.24],w:6.6,h:8.4}};function ff(i,e){if(!i||i.length===0)return null;const t=new bt,n=[-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,0,-.5,0,1,.5,0,1,-.5],o=[0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1];t.setAttribute("position",new it(n,3)),t.setAttribute("uv",new it(o,2)),t.computeVertexNormals();const s=new st({map:b_(),alphaTest:.45,side:pn,roughness:.95,metalness:0,envMapIntensity:.5}),r=new Bt(t,s,i.length),a=new Rt,l=new Se,c=h=>{const d=Math.sin(h*127.1+311.7)*43758.5453;return d-Math.floor(d)};return i.forEach((h,d)=>{const f=ju[h.species]||ju.green,u=h.y!==void 0?h.y:pt(h.x,h.z),p=.8+c(h.x*12.9898+h.z*78.233)*.5;a.position.set(h.x,u,h.z),a.rotation.set(0,c(h.x*3.7+h.z*9.1)*Math.PI*2,0),a.scale.set(f.w*p,f.h*p,f.w*p),a.updateMatrix(),r.setMatrixAt(d,a.matrix),l.setRGB(f.color[0],f.color[1],f.color[2],He),r.setColorAt(d,l)}),r.name=e,r.frustumCulled=!1,r}function Cr(i,e="malaga_contact_blobs"){if(!i||i.length===0)return null;const t=new Gi({map:y_(),transparent:!0,depthWrite:!1,color:0,fog:!1}),n=new Ei(1,1);n.rotateX(-Math.PI/2);const o=new Bt(n,t,i.length),s=new Rt;return i.forEach((r,a)=>{s.position.set(r.x,r.y,r.z),s.rotation.set(0,r.yaw||0,0),s.scale.set(r.sx??3.2,1,r.sz??r.sx??3.2),s.updateMatrix(),o.setMatrixAt(a,s.matrix)}),o.renderOrder=1,o.name=e,o}function w_(i,e){const t=new Zt;t.name="malaga_harbor_life";let n=24680;const o=()=>(n=n*1664525+1013904223>>>0,n/4294967296),s=(D,P)=>pt(D,P)<.12,r=new Se().setRGB(.95,.95,.93,He),a=new Se().setRGB(.12,.2,.36,He),l=new Se().setRGB(.5,.52,.55,He),c=new Se().setRGB(.12,.13,.15,He),h=new Se().setRGB(.78,.26,.12,He),d=new Se().setRGB(.85,.68,.15,He);function f(D,P){return D.deleteAttribute("uv"),bi(D,P),ui(D)}function u(D,P,F,z,V,Y,X){const fe=new ht(D,P,F);return fe.translate(z,V,Y),f(fe,X)}const p=new st({vertexColors:!0,roughness:.55,metalness:.15,side:pn});function v(){const D=[];D.push(u(6.6,.85,2.1,0,.42,0,r)),D.push(u(6.72,.18,2.14,0,.68,0,a)),D.push(u(2.4,.45,1.5,-.8,1.05,0,r));const P=new rt(.05,.07,7.5,5);P.translate(.3,4.4,0),D.push(f(P,l));const F=new bt;return F.setAttribute("position",new it([.45,1.5,0,.45,8,0,3,1.75,0],3)),F.computeVertexNormals(),D.push(f(F,r)),vn(D,!1)}function m(){const D=[];D.push(u(11,1.3,3.2,0,.6,0,r)),D.push(u(11.1,.22,3.24,0,.95,0,a)),D.push(u(5.2,1.1,2.5,-.6,1.8,0,r)),D.push(u(5.3,.35,2.56,-.6,2,0,c)),D.push(u(2.6,.7,1.8,-.3,2.7,0,r));const P=new rt(.05,.06,2.6,5);return P.translate(1.2,3.4,0),D.push(f(P,l)),vn(D,!1)}function g(){const D=[];D.push(u(120,11,20,0,5.5,0,r)),D.push(u(120.4,2.2,20.4,0,8.6,0,a)),D.push(u(96,4.2,16.5,-4,13.1,0,r)),D.push(u(96.4,1.1,16.9,-4,13.7,0,c)),D.push(u(72,3.6,13.5,-8,16.8,0,r)),D.push(u(44,3,10.5,-12,19.8,0,r));for(const P of[-34,-16]){const F=new rt(2,2.4,5.5,10);F.translate(P,23.5,0),D.push(f(F,a)),D.push(u(3.2,.9,3.2,P,26.5,0,h))}return vn(D,!1)}function _(){const D=[];for(const P of[-4,4])for(const F of[-3,3])D.push(u(1.6,24,1.6,P,12,F,h));return D.push(u(11,1.8,9,0,24.5,0,h)),D.push(u(36,1.5,1.5,10,27,0,d)),D.push(u(6,2.4,4,-5,27.6,0,h)),D.push(u(2.6,2.6,2.6,2,26.6,0,r)),vn(D,!1)}const S=[];function M(D,P,F,z,V,Y=22){let X=0,fe=0;for(;X<D&&fe<D*40;){fe++;const q=P+o()*(F-P),re=z+o()*(V-z);s(q,re)&&(S.some(K=>Math.hypot(K.x-q,K.z-re)<Y)||(S.push({x:q,z:re}),X++))}return X}const w=v(),T=M(14,900,1500,-1750,-850)+M(6,150,560,-1250,-760);if(T>0){const D=new Bt(w,p,T),P=new Rt;for(let F=0;F<T;F++){const z=S[F];P.position.set(z.x,.26,z.z),P.rotation.set(0,o()*Math.PI*2,0);const V=.85+o()*.4;P.scale.set(V,V,V),P.updateMatrix(),D.setMatrixAt(F,P.matrix)}D.castShadow=!0,D.name="malaga_sailboats",t.add(D)}const x=m(),y=M(8,650,1200,-1250,-700)+M(4,100,500,-1050,-700);if(y>0){const D=new Bt(x,p,y),P=new Rt;for(let F=0;F<y;F++){const z=S[F];P.position.set(z.x,.28,z.z),P.rotation.set(0,o()*Math.PI*2,0);const V=.85+o()*.35;P.scale.set(V,V,V),P.updateMatrix(),D.setMatrixAt(F,P.matrix)}D.castShadow=!0,D.name="malaga_yachts",t.add(D)}let A=null;for(let D=0;D<300&&!A;D++){const P=1150+o()*550,F=-1500+o()*420;s(P,F)&&s(P+70,F)&&s(P-70,F)&&s(P,F+15)&&s(P,F-15)&&(A={x:P,z:F})}if(A){const D=new Ve(g(),p);D.position.set(A.x,.3,A.z),D.rotation.y=-.5+o()*.3,D.castShadow=!0,D.name="malaga_cruise_ship",t.add(D)}const b=e.find(D=>D.id==="muelle_uno");if(b){const[D,P]=dt(b.lon,b.lat),F=[];for(let re=D-540;re<=D-140;re+=25)for(let K=P-520;K<=P-40;K+=25){const me=pt(re,K);me>=.8&&me<=7&&F.push({x:re,z:K,e:me})}const z=_(),V=[];for(const re of F){if(V.length>=3)break;V.every(K=>Math.hypot(K.x-re.x,K.z-re.z)>75)&&V.push(re)}for(const re of V){const K=new Ve(z,p);K.position.set(re.x,re.e,re.z),K.rotation.y=o()*.5-.25,K.castShadow=!0,K.name="malaga_crane",t.add(K)}const Y=E_(),X=new st({vertexColors:!0,roughness:.7,metalness:.2}),fe=[],q=F.slice().sort(()=>o()-.5);for(const re of q){if(fe.length>=36)break;fe.some(K=>Math.hypot(K.x-re.x,K.z-re.z)<9)||fe.push({x:re.x+(o()-.5)*6,z:re.z+(o()-.5)*6,e:re.e})}if(fe.length>0){const re=new Bt(Y,X,fe.length),K=new Rt,me=[[.65,.18,.12],[.12,.28,.5],[.15,.45,.3],[.75,.45,.12],[.85,.85,.82],[.5,.2,.35]],ce=new Se;fe.forEach((ge,Xe)=>{K.position.set(ge.x,ge.e+1.35,ge.z),K.rotation.set(0,o()*Math.PI,0),K.scale.setScalar(1),K.updateMatrix(),re.setMatrixAt(Xe,K.matrix);const Re=me[Math.floor(o()*me.length)];ce.setRGB(Re[0],Re[1],Re[2],He),re.setColorAt(Xe,ce)}),re.castShadow=!0,re.receiveShadow=!0,re.name="malaga_containers",t.add(re)}}const E=T_(),L=new st({vertexColors:!0,roughness:.85,side:pn}),I=[];{const X=Math.floor(30)+1,fe=Math.floor(980/25)+1,q=new Float32Array(X*fe);for(let ce=0;ce<fe;ce++)for(let ge=0;ge<X;ge++)q[ce*X+ge]=pt(700+ge*25,-1400+ce*25);const re=(ce,ge,Xe,Re,Be,Q)=>{const H=(.26-Xe)/(Q-Xe);return[ce+(Re-ce)*H,ge+(Be-ge)*H]},K=[];for(let ce=0;ce<fe-1;ce++)for(let ge=0;ge<X-1;ge++){const Xe=700+ge*25,Re=-1400+ce*25,Be=Xe+25,Q=Re+25,H=q[ce*X+ge],Z=q[ce*X+ge+1],ie=q[(ce+1)*X+ge],de=q[(ce+1)*X+ge+1],ue=[];H<.26!=Z<.26&&ue.push(re(Xe,Re,H,Be,Re,Z)),ie<.26!=de<.26&&ue.push(re(Xe,Q,ie,Be,Q,de)),H<.26!=ie<.26&&ue.push(re(Xe,Re,H,Xe,Q,ie)),Z<.26!=de<.26&&ue.push(re(Be,Re,Z,Be,Q,de));for(const De of ue)K.push(De)}const me=K.filter(([ce,ge])=>ce>780&&ce<1420&&ge>-1320&&ge<-470);for(const[ce,ge]of me){const Xe=pt(ce+25,ge)-pt(ce-25,ge),Re=pt(ce,ge+25)-pt(ce,ge-25),Be=Math.hypot(Xe,Re)||1,Q=Xe/Be,H=Re/Be;for(const Z of[14,24,34]){const ie=ce+Q*Z+(o()-.5)*6,de=ge+H*Z+(o()-.5)*6,ue=pt(ie,de);ue<.15||ue>4.5||s(ie,de)||I.some(De=>Math.hypot(De.x-ie,De.z-de)<7)||I.push({x:ie,z:de,e:ue})}if(I.length>=130)break}}if(I.length>0){const D=new Bt(E,L,I.length),P=new Rt,F=[[.85,.85,.85],[.15,.35,.62],[.85,.45,.15],[.15,.55,.5],[.8,.25,.22],[.95,.85,.4]],z=new Se;I.forEach((V,Y)=>{P.position.set(V.x,V.e,V.z),P.rotation.set(0,o()*Math.PI*2,0);const X=.9+o()*.2;P.scale.set(X,X,X),P.updateMatrix(),D.setMatrixAt(Y,P.matrix);const fe=F[Math.floor(o()*F.length)];z.setRGB(fe[0],fe[1],fe[2],He),D.setColorAt(Y,z)}),D.castShadow=!0,D.name="malaga_parasols",t.add(D)}let N=null;const C=A_();return C&&(N=C.material,t.add(C)),i.add(t),console.log(`Harbor life: ${T} sailboats, ${y} yachts, ship=${!!A}, parasols=${I.length}, foam=${!!C}`),{group:t,foamMat:N}}function E_(){const i=new ht(6.1,2.6,2.45),e=new Se(1,1,1);return bi(i,e),i.deleteAttribute("uv"),i}function T_(){const i=[],e=new Se().setRGB(.75,.74,.72,He),t=new Se(1,1,1),n=new Se().setRGB(.9,.88,.82,He),o=(c,h)=>{c.deleteAttribute("uv"),bi(c,h),i.push(ui(c))},s=new rt(.045,.05,2.3,5);s.translate(0,1.15,0),o(s,e);const r=new xn(1.35,.55,10,1,!0);r.translate(0,2.45,0),o(r,t);const a=new ht(1.75,.22,.62);a.translate(.85,.2,.85),o(a,n);const l=new ht(1.75,.22,.62);return l.translate(-.85,.2,-.85),o(l,n),vn(i,!1)}function A_(){const r=Math.floor(200)+1,a=Math.floor(2500/25)+1,l=new Float32Array(r*a);for(let w=0;w<a;w++)for(let T=0;T<r;T++)l[w*r+T]=pt(-2500+T*25,-2500+w*25);const c=[],h=[],d=[];let f=0;const u=(w,T,x,y,A,b)=>{const E=(.26-x)/(b-x);return[w+(y-w)*E,T+(A-T)*E]};function p(w,T){const x=T[0]-w[0],y=T[1]-w[1],A=Math.hypot(x,y)||1,b=-y/A,E=x/A,L=3.2,I=.24;c.push(w[0]+b*L,I,w[1]+E*L,w[0]-b*L,I,w[1]-E*L,T[0]+b*L,I,T[1]+E*L,T[0]-b*L,I,T[1]-E*L),h.push(0,0,0,1,1,0,1,1),d.push(f,f+1,f+2,f+1,f+3,f+2),f+=4}for(let w=0;w<a-1;w++)for(let T=0;T<r-1;T++){const x=-2500+T*25,y=-2500+w*25,A=x+25,b=y+25,E=l[w*r+T],L=l[w*r+T+1],I=l[(w+1)*r+T],N=l[(w+1)*r+T+1],C=[];E<.26!=L<.26&&C.push(u(x,y,E,A,y,L)),I<.26!=N<.26&&C.push(u(x,b,I,A,b,N)),E<.26!=I<.26&&C.push(u(x,y,E,x,b,I)),L<.26!=N<.26&&C.push(u(A,y,L,A,b,N)),C.length>=2&&p(C[0],C[1]),C.length===4&&p(C[2],C[3])}if(f===0)return null;const v=new bt;v.setAttribute("position",new it(c,3)),v.setAttribute("uv",new it(h,2)),v.setIndex(d);const m=document.createElement("canvas");m.width=64,m.height=64;const g=m.getContext("2d");g.clearRect(0,0,64,64);for(let w=0;w<64;w++){const T=Math.sin(w*.35)*8+Math.sin(w*.9)*4,x=Math.max(0,Math.sin((w+T)/64*Math.PI));g.fillStyle=`rgba(255,255,255,${(x*.75).toFixed(3)})`,g.fillRect(0,w,64,1)}const _=new zn(m);_.wrapS=mn,_.wrapT=Pn;const S=new Gi({map:_,transparent:!0,opacity:.55,depthWrite:!1,fog:!0}),M=new Ve(v,S);return M.name="malaga_shoreline_foam",M.renderOrder=1,M}function R_(i){const t=new bt;t.setAttribute("position",new it([0,0,.38,-1.15,.12,-.16,0,0,-.12,0,0,.38,0,0,-.12,1.15,.12,-.16],3)),t.computeVertexNormals();const n=new Gi({color:2500139,side:pn}),o=new Bt(t,n,42);o.name="malaga_birds",o.frustumCulled=!1;let s=13579;const r=()=>(s=s*1664525+1013904223>>>0,s/4294967296),a=[{cx:862,cy:175,cz:182,rMin:60,rMax:190},{cx:520,cy:55,cz:-780,rMin:90,rMax:260},{cx:150,cy:70,cz:-200,rMin:70,rMax:180}],l=[];for(let d=0;d<42;d++){const f=a[d%a.length];l.push({cx:f.cx,cy:f.cy,cz:f.cz,r:f.rMin+r()*(f.rMax-f.rMin),w:(.18+r()*.22)*(r()<.5?1:-1),a:r()*Math.PI*2,bob:r()*6.28,scale:.8+r()*.6,flap:r()*6.28})}const c=new Rt;function h(d){for(let f=0;f<l.length;f++){const u=l[f],p=u.a+d*u.w,v=u.cx+Math.cos(p)*u.r,m=u.cz+Math.sin(p)*u.r,g=u.cy+Math.sin(d*.6+u.bob)*4,_=-Math.sin(p)*Math.sign(u.w),S=Math.cos(p)*Math.sign(u.w);c.position.set(v,g,m),c.rotation.set(0,Math.atan2(-S,_),0);const M=.55+.45*Math.abs(Math.sin(d*6.5+u.flap));c.scale.set(u.scale*M,u.scale,u.scale),c.updateMatrix(),o.setMatrixAt(f,c.matrix)}o.instanceMatrix.needsUpdate=!0}return h(0),i.add(o),{mesh:o,update:h}}function C_(){let e=12345;const t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),n=document.createElement("canvas");n.width=n.height=256;const o=n.getContext("2d");o.fillStyle="#5c7a3f",o.fillRect(0,0,256,256);for(let h=0;h<46;h++){const d=t()*256,f=t()*256,u=18+t()*42,p=t(),v=p<.42?"60, 95, 45":p<.8?"120, 140, 70":"150, 135, 85",m=o.createRadialGradient(d,f,0,d,f,u);m.addColorStop(0,`rgba(${v}, ${.18+t()*.2})`),m.addColorStop(1,`rgba(${v}, 0)`),o.fillStyle=m,o.fillRect(d-u,f-u,u*2,u*2)}for(let h=0;h<14;h++){const d=t()*256,f=t()*256,u=8+t()*18,p=o.createRadialGradient(d,f,0,d,f,u);p.addColorStop(0,"rgba(105, 85, 60, 0.42)"),p.addColorStop(1,"rgba(105, 85, 60, 0)"),o.fillStyle=p,o.fillRect(d-u,f-u,u*2,u*2)}for(let h=0;h<2600;h++){const d=t()*256,f=t()*256,u=1.5+t()*4,p=1.5+t()*4,v=100+Math.floor(t()*60),m=70+Math.floor(t()*40);o.fillStyle=`rgba(${m}, ${v}, ${50+Math.floor(t()*30)}, ${.22+t()*.3})`,o.fillRect(d,f,u,p)}const s=["#e8e2c8","#f0d05a","#d8c0e0","#f2f0e8"];for(let h=0;h<160;h++)o.fillStyle=s[Math.floor(t()*s.length)],o.globalAlpha=.4+t()*.4,o.fillRect(t()*256,t()*256,1+t()*1.6,1+t()*1.6);o.globalAlpha=1;const r=document.createElement("canvas");r.width=r.height=256;const a=r.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,256,256);for(let h=0;h<40;h++){const d=t()*256,f=t()*256,u=14+t()*30,p=a.createRadialGradient(d,f,0,d,f,u),v=t()<.5?150:105;p.addColorStop(0,`rgba(${v},${v},${v},0.5)`),p.addColorStop(1,`rgba(${v},${v},${v},0)`),a.fillStyle=p,a.fillRect(d-u,f-u,u*2,u*2)}for(let h=0;h<3200;h++){const d=85+Math.floor(t()*86);a.fillStyle=`rgb(${d},${d},${d})`,a.fillRect(t()*256,t()*256,.8+t()*1.6,.8+t()*1.6)}const l=new zn(n);l.colorSpace=He,l.wrapS=l.wrapT=mn,l.repeat.set(.085,.085);const c=cf(r,2.8);return c.wrapS=c.wrapT=mn,c.repeat.set(.085,.085),{map:l,normalMap:c}}function P_(i,e,t,n){const o=e.parks||[],s=[],r=[],a=[];let l=0,c=555777;const h=()=>(c=c*1664525+1013904223>>>0,c/4294967296),d=(x,y,A)=>{let b=!1;for(let E=0,L=A.length-1;E<A.length;L=E++){const I=A[E].x,N=A[E].y,C=A[L].x,D=A[L].y;N>y!=D>y&&x<(C-I)*(y-N)/(D-N)+I&&(b=!b)}return b};for(const x of o){const y=x.geometry;if(!y||y.length<4)continue;const A=kr(y),b=rc(A);if(b<80||b>3e5)continue;{let P=1/0,F=-1/0,z=1/0,V=-1/0,Y=0,X=0;for(const fe of A)fe.x<P&&(P=fe.x),fe.x>F&&(F=fe.x),fe.y<z&&(z=fe.y),fe.y>V&&(V=fe.y),Y+=fe.x,X+=fe.y;a.push({pts:A,minX:P,maxX:F,minZ:z,maxZ:V,area:b,cx:Y/A.length,cz:X/A.length,leisure:x.leisure||"park"})}const E=new Fn;E.moveTo(A[0].x,-A[0].y);for(let P=1;P<A.length-1;P++)E.lineTo(A[P].x,-A[P].y);E.closePath();let L;try{L=new Ur(E)}catch{continue}if(!L.attributes.position||L.attributes.position.count<3)continue;L.rotateX(-Math.PI/2);const I=L.attributes.position;for(let P=0;P<I.count;P++){const F=I.getX(P),z=I.getZ(P);I.setY(P,pt(F,z)+.14)}const N=new Se().setRGB(.82+h()*.2,.9+h()*.15,.8+h()*.15),C=new Float32Array(I.count*3);for(let P=0;P<I.count;P++){const F=I.getX(P),z=I.getZ(P),V=.9+.1*Math.sin(F*.09+z*.05)*Math.cos(z*.11-F*.04)+.05*Math.sin(F*.31)*Math.sin(z*.27);C[P*3]=N.r*V,C[P*3+1]=N.g*V,C[P*3+2]=N.b*V}L.setAttribute("color",new Vt(C,3)),s.push(ui(L)),l++;const D=Math.min(22,Math.floor(b/140));if(D>0&&r.length<4e3){let P=1/0,F=-1/0,z=1/0,V=-1/0;for(const X of A)X.x<P&&(P=X.x),X.x>F&&(F=X.x),X.y<z&&(z=X.y),X.y>V&&(V=X.y);let Y=0;for(let X=0;X<D*4&&Y<D&&r.length<4e3;X++){const fe=P+h()*(F-P),q=z+h()*(V-z);d(fe,q,A)&&(r.push({x:fe,z:q}),Y++)}}}let f=null;if(s.length>0){const x=$n(s,"park ground");if(x){x.computeVertexNormals();const{map:y,normalMap:A}=C_(),b=new st({map:y,normalMap:A,normalScale:new _e(.5,.5),roughness:.95,metalness:0,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});f=new Ve(x,b),f.receiveShadow=!0,f.name="malaga_parks_ground",i.add(f)}}const u=(x,y)=>{for(const A of a)if(!(x<A.minX||x>A.maxX||y<A.minZ||y>A.maxZ)&&d(x,y,A.pts))return A;return null},p=[];if(n&&n.roads){const x=new Set(["footway","path","pedestrian","track","steps"]);for(const y of n.roads){if(!x.has(y.highway)||!y.geometry||y.geometry.length<2)continue;const A=y.geometry.map(([L,I])=>{const[N,C]=dt(L,I);return{x:N,z:C}});let b=[];const E=()=>{b.length>=2&&p.push(b),b=[]};for(let L=0;L<A.length-1;L++){const I=A[L],N=A[L+1],C=(I.x+N.x)*.5,D=(I.z+N.z)*.5;if(u(C,D)){b.length===0&&b.push(I);const P=b[b.length-1];Math.hypot(P.x-N.x,P.z-N.z)>.05&&b.push(N)}else E()}E()}}let v=null;{const x=[];for(const A of p)for(let b=0;b<A.length-1;b++){const E=A[b],L=A[b+1],I=L.x-E.x,N=L.z-E.z,C=Math.hypot(I,N);if(C<.05)continue;const D=-N/C*(2/2),P=I/C*(2/2),F=pt(E.x,E.z)+.17,z=pt(L.x,L.z)+.17;x.push(E.x+D,F,E.z+P,E.x-D,F,E.z-P,L.x+D,z,L.z+P,E.x-D,F,E.z-P,L.x-D,z,L.z-P,L.x+D,z,L.z+P)}if(x.length>0){const A=new bt;A.setAttribute("position",new it(x,3));const b=x.length/3,E=new Float32Array(b*3),L=new Se().setRGB(.72,.66,.54,He);for(let N=0;N<b;N++)E[N*3]=L.r,E[N*3+1]=L.g,E[N*3+2]=L.b;A.setAttribute("color",new Vt(E,3)),A.computeVertexNormals();const I=new st({vertexColors:!0,roughness:.95,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});v=new Ve(A,I),v.receiveShadow=!0,v.name="malaga_park_paths",i.add(v)}}const m=[],g=[];for(const x of p){let y=10+h()*12,A=14+h()*16,b=0;for(let E=0;E<x.length-1;E++){const L=x[E],I=x[E+1],N=I.x-L.x,C=I.z-L.z,D=Math.hypot(N,C);if(D<.05)continue;const P=N/D,F=C/D,z=-F,V=P;for(;y<=b+D;){const Y=y-b,X=L.x+P*Y+z*1.8,fe=L.z+F*Y+V*1.8;m.length<1500&&u(X,fe)&&m.push({x:X,z:fe,yaw:Math.atan2(-F,P)}),y+=24+h()*16}for(;A<=b+D;){const Y=A-b,X=L.x+P*Y-z*1.8,fe=L.z+F*Y-V*1.8;g.length<1200&&u(X,fe)&&g.push({x:X,z:fe}),A+=30+h()*20}b+=D}}const _=new Zt;if(_.name="malaga_park_furniture",m.length>0){const x=[],y=new Se().setRGB(.52,.4,.28,He),A=new Se().setRGB(.16,.16,.17,He),b=(N,C)=>{N.deleteAttribute("uv"),bi(N,C),x.push(ui(N))},E=new ht(1.8,.08,.5);E.translate(0,.46,0),b(E,y);const L=new ht(1.8,.45,.07);L.rotateX(-.12),L.translate(0,.72,-.26),b(L,y);for(const N of[-.72,.72]){const C=new ht(.08,.46,.46);C.translate(N,.23,0),b(C,A)}const I=vn(x,!1);if(I){const N=new st({vertexColors:!0,roughness:.8,metalness:.15}),C=new Bt(I,N,m.length),D=new Rt;m.forEach((P,F)=>{D.position.set(P.x,pt(P.x,P.z)+.17,P.z),D.rotation.set(0,P.yaw+Math.PI,0),D.scale.setScalar(1),D.updateMatrix(),C.setMatrixAt(F,D.matrix)}),C.castShadow=!0,C.name="malaga_park_benches",_.add(C)}}let S=null;if(g.length>0){const x=[],y=new Se().setRGB(.14,.15,.16,He),A=(F,z)=>{F.deleteAttribute("uv"),bi(F,z),x.push(ui(F))},b=new rt(.05,.07,3.1,6,1,!0);b.translate(0,1.55,0),A(b,y);const E=new rt(.16,.2,.35,6);E.translate(0,.17,0),A(E,y);const L=vn(x,!1),I=new ts(.24,8,6);I.translate(0,3.28,0),S=new st({color:15919832,emissive:16767392,emissiveIntensity:0});const N=new st({vertexColors:!0,roughness:.6,metalness:.4}),C=new Bt(L,N,g.length),D=new Bt(I,S,g.length),P=new Rt;g.forEach((F,z)=>{P.position.set(F.x,pt(F.x,F.z)+.17,F.z),P.rotation.set(0,0,0),P.scale.setScalar(1),P.updateMatrix(),C.setMatrixAt(z,P.matrix),D.setMatrixAt(z,P.matrix)}),C.castShadow=!0,C.name="malaga_park_lamp_poles",D.name="malaga_park_lamp_globes",_.add(C),_.add(D)}{const x=[],y=new Se().setRGB(.84,.82,.78,He),A=new Se().setRGB(.2,.52,.62,He),b=(E,L,I,N,C)=>{E.translate(I,N,C),E.deleteAttribute("uv"),bi(E,L),x.push(ui(E))};for(const E of a){if(E.area<6e3||E.area>8e4||h()>.45)continue;const L=pt(E.cx,E.cz)+.15;b(new rt(4.2,4.35,.55,16),y,E.cx,L+.28,E.cz),b(new rt(3.8,3.8,.12,16),A,E.cx,L+.52,E.cz),b(new rt(.45,.6,1.5,8),y,E.cx,L+1.2,E.cz),b(new rt(1.15,.25,.35,12),y,E.cx,L+2.05,E.cz)}if(x.length>0){const E=$n(x,"park fountains");if(E){const L=new st({vertexColors:!0,roughness:.7,metalness:.05}),I=new Ve(E,L);I.castShadow=!0,I.receiveShadow=!0,I.name="malaga_park_fountains",_.add(I)}}}{const x=[],y=[],A=new Se().setRGB(.17,.33,.14,He),b=new Se().setRGB(.23,.41,.18,He),E=.55,L=.45,I=(N,C,D,P,F,z,V,Y,X,fe,q,re,K)=>{x.push(N,C,D,P,F,z,V,Y,X,N,C,D,V,Y,X,fe,q,re);for(let me=0;me<6;me++)y.push(K.r,K.g,K.b)};for(const N of a){if(N.area<450||N.area>45e3||N.leisure!=="park"&&N.leisure!=="garden")continue;const C=N.pts,D=C.length-1;for(let P=0;P<D;P++){const F=C[P],z=C[P+1],V=z.x-F.x,Y=z.y-F.y,X=Math.hypot(V,Y);if(X<1||X>60)continue;const fe=V/X,re=-(Y/X)*(L/2),K=fe*(L/2),me=pt(F.x,F.y)+.14,ce=pt(z.x,z.y)+.14,ge=P%2===0?A:b;I(F.x+re,me,F.y+K,z.x+re,ce,z.y+K,z.x+re,ce+E,z.y+K,F.x+re,me+E,F.y+K,ge),I(F.x-re,me,F.y-K,z.x-re,ce,z.y-K,z.x-re,ce+E,z.y-K,F.x-re,me+E,F.y-K,ge),I(F.x-re,me+E,F.y-K,z.x-re,ce+E,z.y-K,z.x+re,ce+E,z.y+K,F.x+re,me+E,F.y+K,ge)}}if(x.length>0){const N=new bt;N.setAttribute("position",new it(x,3)),N.setAttribute("color",new it(y,3)),N.computeVertexNormals();const C=new st({vertexColors:!0,roughness:.9,metalness:0,side:pn}),D=new Ve(N,C);D.castShadow=!0,D.receiveShadow=!0,D.name="malaga_park_hedges",_.add(D)}}_.children.length>0&&i.add(_);let M=null,w=null,T=null;if(r.length>0){const x=new st({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:.5});t&&(x.onBeforeCompile=L=>{L.uniforms.uTime=t,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `)},x.customProgramCacheKey=()=>"park-tree-wind");const y=new Map;for(const L of r){const I=S_(h);L.species=I,y.has(I)||y.set(I,[]),y.get(I).push(L)}M=new Zt,M.name="malaga_park_trees";const A=new Rt,b=new Se,E=[];for(const[L,I]of y){const N=ac(L);if(!N)continue;const C=new Bt(N,x,I.length);I.forEach((D,P)=>{const F=pt(D.x,D.z);A.position.set(D.x,F,D.z),A.rotation.y=h()*Math.PI*2;const z=.9+h()*.6;A.scale.set(z,z*(.9+h()*.3),z),A.updateMatrix(),C.setMatrixAt(P,A.matrix);const V=.8+h()*.35;b.setRGB(V*(.9+h()*.2),V,V*(.85+h()*.2)),C.setColorAt(P,b),E.push({x:D.x,y:F+.17,z:D.z,sx:4.2*z,sz:4.2*z})}),C.castShadow=!0,C.name=`malaga_park_trees_${L}`,M.add(C)}i.add(M),w=Cr(E,"malaga_park_tree_blobs"),w&&i.add(w),T=ff(r,"malaga_park_tree_billboards"),T&&(T.visible=!1,i.add(T))}return console.log(`Park ground: ${l} grass patches, ${r.length} extra trees, ${p.length} paths, ${m.length} benches, ${g.length} lamps.`),{parksMesh:f,parkPathsMesh:v,parkFurniture:_,parkLampMat:S,parkTrees:M,parkTreeBlobs:w,parkTreeBillboards:T}}class L_{constructor(e,t){this.camera=e,this.controls=t,this.isFlying=!1,this.startPos=new B,this.endPos=new B,this.startTarget=new B,this.endTarget=new B,this.duration=2.2,this.elapsed=0}flyTo(e,t,n=2.2){this.startPos.copy(this.camera.position),this.startTarget.copy(this.controls.target),this.endPos.copy(e),this.endTarget.copy(t),this.duration=n,this.elapsed=0,this.isFlying=!0}update(e){if(!this.isFlying)return!1;this.elapsed+=e;let t=Math.min(this.elapsed/this.duration,1);const n=t*t*(3-2*t);return this.camera.position.lerpVectors(this.startPos,this.endPos,n),this.controls.target.lerpVectors(this.startTarget,this.endTarget,n),this.controls.update(),t>=1?(this.isFlying=!1,!0):!1}}const Aa={overview:{name:"Panorámica Aérea de Málaga",description:"Vista panorámica de la bahía, la Malagueta y la Alcazaba",pos:new B(600,700,1400),target:new B(0,30,-200),duration:3},gibralfaro:{name:"Castillo de Gibralfaro & Mirador",description:"El castillo nazarí con vistas espectaculares a la catedral y el mar",pos:new B(1180,230,430),target:new B(862,140,182),duration:2.5},alcazaba:{name:"La Alcazaba y el Teatro Romano",description:"La fortaleza morisca y las ruinas romanas al pie de la colina",pos:new B(230,100,130),target:new B(488,60,-76),duration:2.5},malagueta:{name:"Playa de la Malagueta y Paseo Marítimo",description:"El paseo costero, las palmeras y el bullicio de la costa",pos:new B(1380,60,-400),target:new B(1150,8,-640),duration:2.5},cathedral:{name:"Catedral de Málaga (La Manquita)",description:"La catedral gótica renacentista y sus torres gemelas",pos:new B(300,78,-72),target:new B(160,40,-181),duration:2.5},port:{name:"Puerto de Málaga & Muelle Uno",description:"La dársena, el puerto deportivo y el muelle cultural",pos:new B(260,95,-520),target:new B(700,8,-1e3),duration:2.5}};function D_(){const i=(e,t,n)=>new B(e,t,n);return[{fromPos:i(950,950,1950),fromTarget:i(0,40,-300),toPos:i(480,640,1300),toTarget:i(0,30,-250),duration:8},{fromPos:i(1250,270,560),fromTarget:i(862,150,182),toPos:i(560,175,320),toTarget:i(862,140,182),duration:7},{fromPos:i(120,115,170),fromTarget:i(488,68,-76),toPos:i(790,95,70),toTarget:i(488,68,-76),duration:7},{fromPos:i(265,40,-55),fromTarget:i(160,38,-181),toPos:i(120,100,-35),toTarget:i(160,62,-181),duration:7},{fromPos:i(1380,48,-400),fromTarget:i(1120,8,-650),toPos:i(720,42,-730),toTarget:i(1080,8,-600),duration:7},{fromPos:i(680,75,-820),fromTarget:i(1250,12,-1300),toPos:i(280,62,-1220),toTarget:i(1150,16,-1400),duration:7},{fromPos:i(420,230,720),fromTarget:i(0,40,-400),toPos:i(-220,310,1120),toTarget:i(0,40,-300),duration:8}]}function Hr(i,e=256){const t=document.createElement("canvas");t.width=t.height=e,i(t.getContext("2d"),e);const n=new zn(t);return n.colorSpace=He,n.wrapS=n.wrapT=mn,n}const Ra=Hr((i,e)=>{let t=4242;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);i.fillStyle="#e9e1d0",i.fillRect(0,0,e,e);for(let o=0;o<8;o++){const s=o*32,r=o%2*32;for(let a=-64;a<e;a+=64){const l=226+Math.floor(n()*24);i.fillStyle=`rgb(${l},${l-7},${l-22})`,i.fillRect(a+r+1,s+1,62,30),i.fillStyle="rgba(150,140,120,0.75)",i.fillRect(a+r,s,64,2),i.fillRect(a+r,s,2,32)}}for(let o=0;o<36;o++){const s=n()*e,r=n()*e,a=10+n()*30,l=i.createRadialGradient(s,r,0,s,r,a);l.addColorStop(0,n()<.5?"rgba(120,105,85,0.15)":"rgba(255,250,235,0.13)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(s-a,r-a,a*2,a*2)}}),$u=Hr((i,e)=>{let t=777;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);i.fillStyle="#e4c9b8",i.fillRect(0,0,e,e);const o=10,s=24;for(let r=0;r<e/o;r++){const a=r*o,l=r%2*(s/2);for(let c=-s;c<e;c+=s){const h=205+Math.floor(n()*40);i.fillStyle=`rgb(${h},${Math.floor(h*.82)},${Math.floor(h*.72)})`,i.fillRect(c+l+1,a+1,s-2,o-2)}}}),I_=Hr((i,e)=>{let t=99;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);i.fillStyle="#f2e2d2",i.fillRect(0,0,e,e);for(let o=0;o<e;o+=10){i.fillStyle="rgba(160,110,85,0.55)",i.fillRect(0,o,e,2);for(let s=0;s<e;s+=10){const r=215+Math.floor(n()*35);i.fillStyle=`rgba(${r},${r-35},${r-60},0.55)`,i.fillRect(s,o+2,8,8)}}}),or=Hr((i,e)=>{let t=1234;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);i.fillStyle="#efe9dd",i.fillRect(0,0,e,e);for(let o=0;o<900;o++){const s=205+Math.floor(n()*45);i.fillStyle=`rgba(${s},${s-6},${s-16},${.25+n()*.3})`,i.fillRect(n()*e,n()*e,2+n()*5,2+n()*5)}});function ri(i,e,t,n){i.onBeforeCompile=o=>{o.uniforms.uTriTex={value:e},o.uniforms.uTriScale={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos;
varying vec3 vTriNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTriPos = (modelMatrix * vec4(position, 1.0)).xyz;
vTriNormal = normalize(mat3(modelMatrix) * normal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos;
varying vec3 vTriNormal;
uniform sampler2D uTriTex;
uniform float uTriScale;`).replace("#include <map_fragment>",`
        {
          vec3 bw = pow(abs(vTriNormal), vec3(4.0));
          bw /= (bw.x + bw.y + bw.z);
          vec3 wp = vTriPos * uTriScale;
          vec3 triCol = texture2D(uTriTex, wp.zy).rgb * bw.x
                      + texture2D(uTriTex, wp.xz).rgb * bw.y
                      + texture2D(uTriTex, wp.xy).rgb * bw.z;
          diffuseColor.rgb *= triCol;
        }
      `)},i.customProgramCacheKey=()=>n}function N_(i){const e={},t=(o,s=.88,r=0,a={})=>new st({color:o,roughness:s,metalness:r,...a});e.stoneL=t(13482390),ri(e.stoneL,Ra,.1,"xl-stone-l"),e.stoneM=t(12034942),ri(e.stoneM,Ra,.1,"xl-stone-m"),e.stoneD=t(9206364),ri(e.stoneD,Ra,.1,"xl-stone-d"),e.cream=t(15327436),ri(e.cream,or,.08,"xl-cream"),e.ochre=t(14464108),ri(e.ochre,or,.08,"xl-ochre"),e.rose=t(14263972),ri(e.rose,or,.08,"xl-rose"),e.yellow=t(15124842),ri(e.yellow,or,.08,"xl-yellow"),e.brick=t(10902084,.9),ri(e.brick,$u,.16,"xl-brick"),e.brickDark=t(7224108,.9),ri(e.brickDark,$u,.16,"xl-brick-dark"),e.tile=t(11033146,.82),ri(e.tile,I_,.22,"xl-tile"),e.tileBand=t(4157352,.45),e.slate=t(6975352,.72),e.iron=t(2896182,.5,.5),e.ironGlass=t(10467012,.15,.35,{transparent:!0,opacity:.8}),e.white=t(15855074,.85),e.sand=t(14271092,.95),e.red=t(11745836,.7),e.blue=t(3108787,.7),e.greenPitch=t(4095290,.95),e.darkWood=t(5913378,.8),e.gold=t(13938487,.25,.8),e.opening=t(1907480,.95),e.pinkBlossom=t(14251919,.85),e.cypress=t(1915428,.9),e.bronze=t(9071164,.4,.6),e.greenDome=t(4160082,.6),e.glass=t(1780275,.22,.55,{envMapIntensity:1.1,emissive:16757850,emissiveIntensity:0}),i.push(e.glass);const n=[["pRed",12597547],["pBlue",3108787],["pGreen",2600544],["pYellow",15122985],["pOrange",15105570],["pTeal",2795680],["pWhite",14675698]];for(const[o,s]of n)e[o]=new st({color:s,roughness:.12,metalness:.1,transparent:!0,opacity:.86,emissive:s,emissiveIntensity:0,envMapIntensity:1.2}),i.push(e[o]);return e}function Qt(i,e,t=0){const n=new Zt;n.position.set(i,pt(i,e),e),n.rotation.y=t;const o=new Map,s=(g,_)=>{let S=o.get(g);S||(S=[],o.set(g,S)),S.push(_)},r=(g,_,S,M,w,T,x,y=0,A=0,b=0)=>{const E=new ht(_,S,M);A&&E.rotateX(A),b&&E.rotateZ(b),y&&E.rotateY(y),E.translate(w,T,x),s(g,E)},a=(g,_,S,M,w,T,x,y,A=0,b=0,E=!1,L=0)=>{const I=new rt(_,S,M,w,1,E);A&&I.rotateX(A),b&&I.rotateZ(b),L&&I.rotateY(L),I.translate(T,x,y),s(g,I)},l=(g,_,S,M,w,T,x,y=0)=>{const A=new xn(_,S,M);y&&A.rotateY(y),A.translate(w,T,x),s(g,A)};return{group:n,add:s,box:r,cyl:a,cone:l,pyr:(g,_,S,M,w,T)=>l(g,_,S,4,M,w,T,Math.PI/4),sphere:(g,_,S,M,w,T=!1)=>{const x=T?new ts(_,14,10,0,Math.PI*2,0,Math.PI/2):new ts(_,12,8);x.translate(S,M,w),s(g,x)},ring:(g,_,S,M,w,T,x)=>{const y=new Ql(_,S,M);y.rotateX(-Math.PI/2),y.translate(w,T,x),s(g,y)},disc:(g,_,S,M,w,T)=>{const x=new Zl(_,S);x.rotateX(-Math.PI/2),x.translate(M,w,T),s(g,x)},discFace:(g,_,S,M,w,T,x=0)=>{const y=new rt(_,_,S,14);y.rotateX(Math.PI/2),x&&y.rotateY(x),y.translate(M,w,T),s(g,y)},pediment:(g,_,S,M,w,T,x,y=0)=>{const A=_/2,b=M/2,E=[-A,0,-b,A,0,-b,0,S,-b,A,0,b,-A,0,b,0,S,b,-A,0,-b,0,S,-b,0,S,b,-A,0,-b,0,S,b,-A,0,b,A,0,b,0,S,b,0,S,-b,A,0,b,0,S,-b,A,0,-b,-A,0,b,A,0,b,A,0,-b,-A,0,b,A,0,-b,-A,0,-b],L=new bt;L.setAttribute("position",new it(E,3)),L.setAttribute("uv",new Vt(new Float32Array(E.length/3*2),2)),L.setIndex(Array.from({length:E.length/3},(I,N)=>N)),L.computeVertexNormals(),y&&L.rotateY(y),L.translate(w,T,x),s(g,L)},halfDisc:(g,_,S,M,w,T,x=0)=>{const y=new rt(_,_,S,20,1,!1,Math.PI/2,Math.PI);y.rotateX(Math.PI/2),x&&y.rotateY(x),y.translate(M,w,T),s(g,y)},finish:g=>{for(const[_,S]of o){const M=g[_];if(!M)continue;const w=vn(S,!1);if(!w)continue;const T=new Ve(w,M);T.castShadow=!0,T.receiveShadow=!0,n.add(T)}return n}}}function en(i,{axis:e,side:t,pos:n,y:o,from:s,to:r,step:a,w:l=2,h:c=3.4,frameKey:h="stoneD",glassKey:d="glass",frameDepth:f=.35}){for(let u=s;u<=r+.01;u+=a)if(e==="z"){const p=n+t*.1;i.box(h,l+.7,c+.7,f,u,o,p),i.box(d,l,c,f*.6,u,o,p+t*.15)}else{const p=n+t*.1;i.box(h,f,c+.7,l+.7,p,o,u),i.box(d,f*.6,c,l,p+t*.15,o,u)}}function U_(i,e,t,n){const[o,s]=dt(i.lon,i.lat),r=Qt(o,s,0),a=25.5,l=10.5;r.cyl("brick",a,a+1.2,l,16,0,l/2,0),r.cyl("stoneD",a+1.4,a+1.8,1.3,16,0,.65,0),r.cyl("white",a+1.6,a+1.6,.9,16,0,l+.45,0),r.cyl("tile",a-2.4,a+2.8,3,16,0,l+2.4,0,0,0,!0),r.cyl("brickDark",a-2.9,a-2.9,3.4,16,0,l+.2,0,0,0,!0);for(let d=0;d<16;d++){const f=d/16*Math.PI*2,u=f+Math.PI/16;r.box("white",1.5,l-1.6,1.1,Math.cos(f)*(a+.95),l/2+.2,Math.sin(f)*(a+.95),-f);const p=Math.cos(u)*(a+.5),v=Math.sin(u)*(a+.5),m=-u+Math.PI/2;r.box("opening",3.4,5,.7,p,3.3,v,m),r.discFace("opening",1.7,.7,p,5.8,v,m),r.box("white",.9,5,.6,Math.cos(u-.11)*(a+.45),3.3,Math.sin(u-.11)*(a+.45),m),r.box("white",.9,5,.6,Math.cos(u+.11)*(a+.45),3.3,Math.sin(u+.11)*(a+.45),m)}let c=a-4.4,h=l-.5;for(let d=0;d<6;d++)r.cyl("white",c,c,1.55,16,0,h-.78,0,0,0,!0),r.ring("cream",c-2.05,c,16,0,h+.02,0),c-=2.05,h-=1.55;r.disc("sand",c+.4,16,0,h+.12,0),r.cyl("red",c+.7,c+.7,1.15,16,0,h+.7,0,0,0,!0),t.add(r.finish(e))}function O_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.78),r=30,a=64,l=8.5;s.box("cream",1.4,l,a,-r/2+.7,l/2,0),s.box("cream",1.4,l,a,r/2-.7,l/2,0),s.box("cream",r,l,1.4,0,l/2,a/2-.7),s.box("cream",r,l+1.2,1.6,0,(l+1.2)/2,-a/2+.8);for(const d of[-1,1])for(let f=0;f<9;f++){const u=-a/2+5+f*6.6;s.box("stoneD",.7,6.4,3.6,d*(r/2+.05),4.4,u),s.box("glass",.4,4.8,2.4,d*(r/2+.25),4.2,u),s.discFace("stoneD",1.8,.7,d*(r/2+.05),7.8,u,Math.PI/2)}for(const d of[-1,1])s.box("stoneD",3.2,5.8,.7,d*10.6,4.6,-a/2-.1),s.box("glass",2.2,4.4,.45,d*10.6,4.4,-a/2-.3),s.discFace("stoneD",1.6,.7,d*10.6,7.5,-a/2-.1,0);s.box("stoneL",13.6,14.6,2.4,0,7.3,-a/2-.6),s.box("stoneD",14.8,1.3,2.9,0,15,-a/2-.6),s.box("opening",7,9,.8,0,4.5,-a/2-1.85),s.discFace("opening",3.5,.8,0,9,-a/2-1.85,0),s.discFace("tileBand",4.35,.5,0,9,-a/2-2,0),s.box("tileBand",.9,9,.5,-4.15,4.5,-a/2-2),s.box("tileBand",.9,9,.5,4.15,4.5,-a/2-2),s.discFace("stoneD",3.6,.55,0,9,-a/2-2.05,0);for(const d of[-1,1])s.cyl("white",.5,.55,8.6,10,d*5.5,4.3,-a/2-2.1),s.box("stoneD",1.5,.7,1.5,d*5.5,8.9,-a/2-2.1);for(let d=-2;d<=2;d++)s.box("stoneD",1.3,1.7,1.7,d*2.9,16.4,-a/2-.6);const c=Math.atan2(7.5,r/2),h=Math.hypot(r/2,7.5)+.6;for(const d of[-1,1]){s.box("ironGlass",h,.35,a-1.5,d*(r/4-.1),l+3.9,0,0,0,d*-c);for(let f=0;f<9;f++){const u=-a/2+4+f*(a-8)/8;s.box("iron",h+.4,.32,.45,d*(r/4-.1),l+3.95,u,0,0,d*-c)}}s.box("ironGlass",5,2.2,a-3,0,l+8.3,0),s.box("iron",.4,.4,a-1,0,l+9.5,0);for(let d=0;d<9;d++){const f=-a/2+4+d*(a-8)/8;s.box("iron",.4,2.3,.45,0,l+8.3,f)}for(const d of[-1,1]){const f=d*(a/2-.6);s.box("cream",r,2.4,1,0,l+1.2,f),s.box("cream",r*.68,2.4,1,0,l+3.6,f),s.box("cream",r*.34,2.4,1,0,l+6,f),s.discFace("glass",2,.5,0,l+3.6,f-d*.55,0)}t.add(s.finish(e))}function F_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.15),r=46,a=22,l=18;s.box("cream",r,l,a,0,l/2,0),s.box("stoneM",r+.8,3.4,a+.8,0,1.7,0),s.box("white",r+1.4,1.2,a+1.4,0,l+.6,0),s.box("stoneD",r+.6,.6,a+.6,0,6.4,0);for(let f=-r/2+2;f<=r/2-2;f+=2.6)s.box("white",.55,1.2,.55,f,l+1.7,-a/2-.3),s.box("white",.55,1.2,.55,f,l+1.7,a/2+.3);s.box("white",r+.8,.45,.7,0,l+2.4,-a/2-.3),s.box("white",r+.8,.45,.7,0,l+2.4,a/2+.3);for(const f of[-20,-13.5,-7,7,13.5,20])s.box("white",1.3,l-5,.7,f,l/2+1.5,-a/2-.15);en(s,{axis:"z",side:-1,pos:-a/2,y:9.4,from:-19,to:19,step:4.4,w:1.9,h:3.6}),en(s,{axis:"z",side:-1,pos:-a/2,y:14.6,from:-19,to:19,step:4.4,w:1.9,h:3}),en(s,{axis:"z",side:1,pos:a/2,y:9.4,from:-19,to:19,step:4.4,w:1.9,h:3.6}),en(s,{axis:"z",side:1,pos:a/2,y:14.6,from:-19,to:19,step:4.4,w:1.9,h:3}),en(s,{axis:"x",side:-1,pos:-r/2,y:9.4,from:-7,to:7,step:4.6,w:1.9,h:3.6}),en(s,{axis:"x",side:-1,pos:-r/2,y:14.6,from:-7,to:7,step:4.6,w:1.9,h:3}),en(s,{axis:"x",side:1,pos:r/2,y:9.4,from:-7,to:7,step:4.6,w:1.9,h:3.6}),en(s,{axis:"x",side:1,pos:r/2,y:14.6,from:-7,to:7,step:4.6,w:1.9,h:3});for(const f of[-14,-4.6,4.6,14])s.box("opening",2.6,3.4,.7,f,2.4,-a/2-.45),s.box("stoneD",3.4,.5,.8,f,4.3,-a/2-.4);s.box("opening",5.4,4,.8,0,2.6,-a/2-.5),s.discFace("opening",2.7,.8,0,4.6,-a/2-.5,0),s.box("stoneD",7,.7,1,0,7.4,-a/2-.5),s.box("white",9,.5,1.6,0,8.2,-a/2-.8);for(let f=-4.2;f<=4.2;f+=.7)s.box("white",.18,.9,.18,f,8.9,-a/2-1.5);s.box("white",9,.22,.22,0,9.4,-a/2-1.5),s.pyr("white",5.5,2.6,0,21.4,-a/2+.3),s.box("cream",8.5,12,8.5,0,l+6.4,-a/2+4.5),s.box("white",9.6,1,9.6,0,l+12.6,-a/2+4.5);for(const[f,u,p]of[[0,-4.35,0],[0,4.35,0],[-4.35,0,Math.PI/2],[4.35,0,Math.PI/2]])s.discFace("white",1.9,.4,f,l+9.4,-a/2+4.5+u,p),s.discFace("opening",1.3,.5,f,l+9.4,-a/2+4.5+u,p),s.box("opening",2.4,2.4,.5,f,l+4.4,-a/2+4.5+u,p);s.pyr("slate",6.2,5.5,0,l+16.4,-a/2+4.5),s.box("gold",.35,3.4,.35,0,l+21,-a/2+4.5),s.box("stoneM",12,.5,4.5,0,.25,-a/2-2.6),s.box("stoneM",10,.5,3.2,0,.75,-a/2-1.9);const c=s.finish(e),h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r-1)/Math.SQRT2,4,(a-1)/Math.SQRT2),h.translate(0,l+3,0);const d=new Ve(h,e.slate);d.castShadow=!0,c.add(d),t.add(c)}function z_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,0),r=90,a=56,l=20;s.box("stoneL",r,l,a,0,l/2,0),s.box("stoneM",r+1,5.2,a+1,0,2.6,0),s.box("stoneD",r+1.8,1.4,a+1.8,0,l+.7,0);for(const f of[-1,1])for(const u of[-1,1])s.box("stoneL",15,l+1.6,15,f*(r/2-6.5),(l+1.6)/2,u*(a/2-6.5)),s.box("stoneD",16,1.2,16,f*(r/2-6.5),l+2.2,u*(a/2-6.5));for(const f of[8.4,12.4,16.2]){const u=f<10?3.2:2.6;en(s,{axis:"z",side:-1,pos:-a/2,y:f,from:-r/2+9,to:r/2-9,step:6,w:2,h:u}),en(s,{axis:"z",side:1,pos:a/2,y:f,from:-r/2+9,to:r/2-9,step:6,w:2,h:u}),en(s,{axis:"x",side:-1,pos:-r/2,y:f,from:-a/2+8,to:a/2-8,step:6,w:2,h:u}),en(s,{axis:"x",side:1,pos:r/2,y:f,from:-a/2+8,to:a/2-8,step:6,w:2,h:u})}for(let f=-2.5;f<=2.5;f++)s.cyl("white",.7,.8,9.5,10,f*3.6,4.75,-a/2-2.2),s.box("white",1.7,.5,1.7,f*3.6,9.6,-a/2-2.2);s.box("white",23,1.4,4.6,0,10.6,-a/2-1.6),s.pyr("white",11.5,3,0,12.8,-a/2-1.6),s.box("stoneM",30,.6,5,0,.3,-a/2-3.2),s.box("stoneM",26,.6,3.6,0,.9,-a/2-2.4);for(const f of[-24,-8,8,24])s.box("opening",3,4.2,.8,f,2.2,-a/2-.55);for(let f=-36;f<=36;f+=9)s.box("stoneL",2.4,2.2,2,f,l+2.6,-a/2+4.2),s.pyr("slate",1.7,1.3,f,l+4.3,-a/2+4.2),s.box("glass",1.4,1.3,.4,f,l+2.6,-a/2+3.3);const c=new xn(1,1,4);c.rotateY(Math.PI/4),c.scale((r+2)/Math.SQRT2,5.5,(a+2)/Math.SQRT2),c.translate(0,l+4.2,0);const h=s.finish(e),d=new Ve(c,e.slate);d.castShadow=!0,h.add(d),t.add(h)}function B_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.4),r=40,a=15,l=13;s.box("ochre",a,l,r,0,l/2,0),s.box("stoneM",a+1,1,r+1,0,l+.4,0);const c=Math.atan2(4.5,a/2),h=Math.hypot(a/2,4.5)+.6;for(const m of[-1,1])s.box("tile",h,.4,r+1.5,m*(a/4-.1),l+2.3,0,0,0,m*-c);s.box("tile",1.1,.4,r+1.5,0,l+4.7,0);for(let m=-2;m<=2;m++)s.box("cream",1.7,1.4,2,m*7,l+2.9,-4.6),s.box("tile",2.1,.3,2.4,m*7,l+3.7,-4.6);const d=-a/2-3.2,f=-r/2+2.5;s.box("ochre",7,25,7,d,12.5,f),s.box("stoneM",7.8,1.1,7.8,d,13.5,f),s.box("stoneM",8.2,1.2,8.2,d,24.8,f);for(const[m,g,_]of[[0,-3.6,0],[0,3.6,0],[-3.6,0,Math.PI/2],[3.6,0,Math.PI/2]]){for(const S of[-1.5,1.5]){const M=d+m+(g===0?0:S),w=f+g+(m===0?S:0);s.box("opening",1.8,4.2,.6,M,20.4,w,_)}s.discFace("opening",1,.6,d+m,23.6,f+g,_)}s.box("stoneM",7.4,2.6,7.4,d,26.4,f),s.pyr("tile",5,3.4,d,29.4,f),s.box("gold",.3,2.6,.3,d,32.2,f),s.box("gold",1.2,.3,.3,d,32.7,f);const u=-r/2-2.2;s.box("cream",26,8.4,1.6,-2,4.2,u+1.2),s.box("stoneM",26.6,1.1,2.2,-2,8.9,u+1);for(let m=0;m<4;m++){const g=-11+m*6;s.box("opening",4,4.6,.9,g,2.9,u+.3),s.discFace("opening",2,.9,g,5.2,u+.3,0),s.box("iron",.35,4.6,.4,g,2.9,u+.1)}for(let m=0;m<4;m++)s.box("stoneM",30-m*1.5,.4,1.8,-2,.2+m*.4,u-4.6+m*1.2);const p=4,v=r/2-4;s.cyl("ochre",6.2,6.2,5.5,8,p,l+2.6,v),s.cyl("tile",6.4,7.2,4.2,8,p,l+7.4,v),s.cyl("cream",1.4,1.5,2.4,8,p,l+10.6,v),s.pyr("tile",1.7,1.6,p,l+12.4,v),s.box("gold",.28,2.2,.28,p,l+14,v);for(let m=0;m<4;m++){const g=-14+m*7.6;s.box("stoneM",1.8,2.4,.5,g,10.6,-r/2-.1),s.box("glass",1.2,1.8,.35,g,10.6,-r/2-.25)}t.add(s.finish(e))}function G_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.05),r=26,a=14,l=12.5;s.box("ochre",a,l,r,0,l/2,0),s.box("stoneM",a+.9,.9,r+.9,0,l+.35,0);const c=Math.atan2(4.2,a/2),h=Math.hypot(a/2,4.2)+.6;for(const p of[-1,1])s.box("tile",h,.4,r+1.2,p*(a/4-.1),l+2.2,0,0,0,p*-c);s.box("tile",1,.4,r+1.2,0,l+4.4,0);const d=a/2+1.8,f=-r/2+2.4;s.box("brick",5.6,28,5.6,d,14,f);for(const p of[9.5,18.5,24.5])s.box("stoneM",6.2,.7,6.2,d,p,f);for(const p of[6,13])for(const[v,m,g]of[[0,-2.85,0],[0,2.85,0],[-2.85,0,Math.PI/2],[2.85,0,Math.PI/2]])s.box("opening",1.3,2.6,.5,d+v,p,f+m,g);for(const[p,v,m]of[[0,-2.85,0],[0,2.85,0],[-2.85,0,Math.PI/2],[2.85,0,Math.PI/2]])for(const g of[-1.2,1.2]){const _=d+p+(v===0?0:g),S=f+v+(p===0?g:0);s.box("opening",1.5,3.6,.55,_,22.6,S,m),s.discFace("opening",.8,.55,_,24.4,S,m)}s.box("stoneM",6,1,6,d,28.6,f),s.pyr("tile",4,2.6,d,30.4,f);const u=-r/2;s.box("brickDark",7.6,9.6,1.4,-1.5,4.8,u-.5),s.box("opening",4.2,6.2,.6,-1.5,3.1,u-1.1),s.discFace("opening",2.1,.6,-1.5,6.2,u-1.1,0),s.discFace("tileBand",2.7,.45,-1.5,6.2,u-1.2,0),s.box("tileBand",1.1,6.2,.45,-4.2,3.1,u-1.2),s.box("tileBand",1.1,6.2,.45,1.2,3.1,u-1.2),s.box("brickDark",8.4,.9,1.6,-1.5,10.1,u-.5),s.discFace("red",1.1,.4,-1.5,11.9,u-.2,0),s.discFace("white",.75,.45,-1.5,11.9,u-.22,0),s.discFace("glass",1.3,.4,-1.5,14.8,u-.2,0);for(const p of[-1,1]){for(const v of[-8,0,8])s.box("stoneM",1,l-2,1.2,p*(a/2+.4),(l-2)/2,v);for(const v of[-5.5,5.5])s.box("stoneM",.5,5.6,2.2,p*(a/2+.1),6.4,v),s.box("glass",.35,4.6,1.4,p*(a/2+.28),6.2,v)}t.add(s.finish(e))}function k_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.1),r=30,a=22,l=15;s.box("cream",r,l,a,0,l/2,0),s.box("stoneM",r+.8,1,a+.8,0,.5,0),s.box("yellow",r+1,.9,a+1,0,l+.45,0),s.box("cream",r-2,3.4,2.4,0,l+2.6,-a/2+1.2),s.box("yellow",r-1.4,.7,2.9,0,l+4.5,-a/2+1.2);const c=new rt(9.5,9.5,1.6,24,1,!1,0,Math.PI);c.rotateZ(Math.PI/2),c.rotateX(Math.PI/2),c.translate(0,l+4.8,-a/2+1),s.add("cream",c),s.box("yellow",16,1.1,.5,0,l+1.9,-a/2-.35);for(const u of[-13.2,-6.8,6.8,13.2])s.box("yellow",1.4,l-1.5,.8,u,l/2+.4,-a/2-.2),s.box("yellow",1.9,.6,1,u,l-.4,-a/2-.2);for(const u of[-5.2,0,5.2])s.box("greenPitch",2.8,3.6,.6,u,2.2,-a/2-.3),s.discFace("greenPitch",1.4,.6,u,4,-a/2-.3,0),s.box("cream",3.6,.5,.8,u,5.6,-a/2-.25);for(const u of[-11.4,11.4])s.box("glass",1.8,2.6,.5,u,2.6,-a/2-.35);for(const u of[-11.4,-5.7,0,5.7,11.4])s.box("stoneM",2.5,4.4,.6,u,8.4,-a/2-.15),s.box("tileBand",1.7,3.2,.45,u,8.4,-a/2-.4);for(const u of[-11.4,-5.7,0,5.7,11.4])s.box("yellow",1.9,1.9,.5,u,12.6,-a/2-.15),s.box("glass",1.3,1.3,.4,u,12.6,-a/2-.32);en(s,{axis:"x",side:-1,pos:-r/2,y:8.4,from:-7,to:7,step:4.6,w:1.8,h:3.2}),en(s,{axis:"x",side:1,pos:r/2,y:8.4,from:-7,to:7,step:4.6,w:1.8,h:3.2});for(let u=0;u<3;u++)s.box("stoneM",20-u*1.6,.35,1.6,0,.18+u*.35,-a/2-1-u*1.4);const h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r-2)/Math.SQRT2,3.2,(a-3)/Math.SQRT2),h.translate(0,l+5.6,1.4);const d=s.finish(e),f=new Ve(h,e.slate);f.castShadow=!0,d.add(f),t.add(d)}function H_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,-.3),r=24,a=13,l=13;s.box("cream",a,l,r,0,l/2,0),s.box("stoneM",a+.9,.9,r+.9,0,l+.35,0);const c=Math.atan2(4.4,a/2),h=Math.hypot(a/2,4.4)+.6;for(const p of[-1,1])s.box("tile",h,.4,r+1.2,p*(a/4-.1),l+2.3,0,0,0,p*-c);s.box("tile",1,.4,r+1.2,0,l+4.6,0);const d=-a/2-2.4,f=-r/2+2.6;for(let p=0;p<7;p++)s.box(p%2===0?"brick":"cream",6.2,4.2,6.2,d,2.1+p*4.2,f);s.box("stoneM",6.8,1,6.8,d,30.2,f);for(const[p,v,m]of[[0,-3.15,0],[0,3.15,0],[-3.15,0,Math.PI/2],[3.15,0,Math.PI/2]])for(const g of[-1.3,1.3]){const _=d+p+(v===0?0:g),S=f+v+(p===0?g:0);s.box("opening",1.6,4,.55,_,26.8,S,m),s.discFace("opening",.85,.55,_,28.8,S,m)}s.pyr("tile",4.3,3,d,32.6,f),s.box("gold",.28,2.2,.28,d,35,f);const u=-r/2;s.box("white",7.4,10.4,1.5,0,5.2,u-.5),s.box("darkWood",3.6,5.4,.6,0,2.7,u-1.2),s.discFace("darkWood",1.8,.6,0,5.4,u-1.2,0),s.discFace("white",2.4,.5,0,5.4,u-1.25,0);for(const p of[-1,1])s.cyl("white",.5,.55,8.6,10,p*3.5,4.3,u-1.5),s.box("white",1.5,.6,1.5,p*3.5,8.8,u-1.5);s.box("white",9.2,.8,1.8,0,9.8,u-.9),s.box("white",7,.7,1.6,0,10.8,u-.8),s.discFace("glass",1.5,.45,0,13.2,u-.25,0);for(const p of[-1,1]){for(const v of[-7,0,7])s.box("cream",1,l-2,1,p*(a/2+.3),(l-2)/2,v);for(const v of[-3.6,3.6])s.box("stoneM",.5,5.4,2,p*(a/2+.1),6.6,v),s.box("glass",.35,4.4,1.3,p*(a/2+.28),6.4,v)}t.add(s.finish(e))}function V_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.68),r=44,a=30,l=19;s.box("rose",r,l,a,0,l/2,0),s.box("yellow",r+.8,1.2,a+.8,0,l+.6,0),s.box("yellow",r+.5,.9,a+.5,0,7.2,0),s.box("yellow",r+.5,.9,a+.5,0,13.4,0);for(const u of[-20.5,-13,-6.5,6.5,13,20.5])s.box("yellow",1.5,l-1.6,.8,u,l/2+.4,-a/2-.2);for(const u of[-1,1])for(const p of[-12.5,-4.5,4.5,12.5])s.box("yellow",.8,l-1.6,1.5,u*(r/2+.2),l/2+.4,p);for(const[u,p]of[[9.6,3.8],[15.6,3]])for(const v of[-16.5,-9.7,-3.2,3.2,9.7,16.5])s.box("stoneM",2.3,p+.8,.5,v,u,-a/2-.2),s.box("glass",1.6,p,.4,v,u,-a/2-.38),s.box("darkWood",.5,p,.4,v-1.25,u,-a/2-.45),s.box("darkWood",.5,p,.4,v+1.25,u,-a/2-.45);for(const u of[9.6,15.6])en(s,{axis:"x",side:-1,pos:-r/2,y:u,from:-10,to:10,step:5.2,w:1.9,h:3.2}),en(s,{axis:"x",side:1,pos:r/2,y:u,from:-10,to:10,step:5.2,w:1.9,h:3.2});const c=-a/2;s.box("stoneM",8.6,15.5,1.6,0,7.75,c-.6),s.box("stoneD",9.6,1,2,0,15.6,c-.6),s.box("opening",4.4,6.4,.7,0,3.2,c-1.5),s.discFace("opening",2.2,.7,0,6.4,c-1.5,0);for(const u of[-1,1])s.cyl("stoneM",.55,.6,9.4,10,u*3.6,4.7,c-1.7),s.box("stoneM",1.5,.6,1.5,u*3.6,9.5,c-1.7);s.box("stoneM",8,.5,1.8,0,10.2,c-1);for(let u=-3.6;u<=3.6;u+=.75)s.box("white",.18,.95,.18,u,10.95,c-1.75);s.box("white",8,.25,.25,0,11.45,c-1.75),s.box("stoneM",2.4,4.4,1.2,0,14.2,c-.9),s.discFace("pBlue",1,.5,0,14.6,c-1.5,0),s.box("white",1.2,2.2,.5,0,14.4,c-1.55);for(let u=-r/2+1;u<=r/2-1;u+=2.6)s.box("white",.5,1.2,.5,u,l+1.8,c+.4),s.box("white",.5,1.2,.5,u,l+1.8,a/2-.4);s.box("white",r,.4,.6,0,l+2.5,c+.4),s.box("white",r,.4,.6,0,l+2.5,a/2-.4);for(const[u,p]of[[-r/2+1,c+.4],[r/2-1,c+.4],[-r/2+1,a/2-.4],[r/2-1,a/2-.4],[-13,c+.4],[13,c+.4]])s.pyr("white",.7,1.6,u,l+3.4,p);const h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r-3)/Math.SQRT2,3.6,(a-3)/Math.SQRT2),h.translate(0,l+3.4,0);const d=s.finish(e),f=new Ve(h,e.tile);f.castShadow=!0,d.add(f),t.add(d)}function W_(i,e,t,n){const[o,s]=dt(i.lon,i.lat),r=Qt(o,s,.12),a=30,l=5,c=26;r.box("ironGlass",a-2,l,a-2,0,l/2,0),r.box("white",a+.6,.6,a+.6,0,l,0),r.box("white",a+.6,.6,a+.6,0,l+c,0);for(const _ of[-1,1])for(const S of[-1,1])r.box("white",.8,c+l,.8,_*(a/2),(c+l)/2,S*(a/2));const h=["pRed","pBlue","pGreen","pYellow","pOrange","pTeal","pWhite","pWhite"];let d=20240607;const f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),u=5,p=8,v=a/p,m=c/u,g=()=>f()<.18?null:h[Math.floor(f()*h.length)];for(let _=0;_<4;_++){const S=_*Math.PI/2;for(let M=0;M<u;M++)for(let w=0;w<p;w++){const T=g(),x=l+(M+.5)*m,y=-a/2+(w+.5)*v,A=Math.sin(S)*(a/2-.15)+Math.cos(S)*y,b=Math.cos(S)*(a/2-.15)-Math.sin(S)*y;if(T)r.box(T,v-.35,m-.35,.32,A,x,b,S);else for(let E=-1;E<=1;E++)r.box("white",.22,m-.4,.2,A+Math.cos(S)*E*1.1,x,b-Math.sin(S)*E*1.1,S)}}for(let _=0;_<p;_++)for(let S=0;S<p;S++){const M=f()<.45?h[Math.floor(f()*h.length)]:null,w=-a/2+(S+.5)*v,T=-a/2+(_+.5)*v;M?r.box(M,v-.4,.3,v-.4,w,l+c+.25,T):r.box("ironGlass",v-.4,.3,v-.4,w,l+c+.25,T)}t.add(r.finish(e))}function X_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,0),r=104,a=74,l=14;s.box("white",r,l,2,0,l/2,-a/2+1),s.box("white",r,l,2,0,l/2,a/2-1),s.box("white",2,l,a,-r/2+1,l/2,0),s.box("white",2,l,a,r/2-1,l/2,0),s.box("red",r+.4,1.6,2.4,0,l-.6,-a/2+1),s.box("red",r+.4,1.6,2.4,0,l-.6,a/2-1),s.box("red",2.4,1.6,a+.4,-r/2+1,l-.6,0),s.box("red",2.4,1.6,a+.4,r/2-1,l-.6,0),s.box("greenPitch",68,.3,45,0,.35,0);for(const d of[-22.5,22.5])s.box("white",68,.12,.4,0,.56,d);for(const d of[-34,34])s.box("white",.4,.12,45,d,.56,0);s.box("white",.4,.12,45,0,.56,0),s.ring("white",8.9,9.3,24,0,.58,0);const c=["blue","white","blue","red","blue"],h=5;for(const d of[-1,1])for(let f=0;f<h;f++){const u=1.6+f*2,p=d*(24+f*2.6+1.3);s.box(c[f],86,1.9,2.6,0,u,p),s.box("white",86,.5,.5,0,u-1.2,p-d*1.2)}for(const d of[-1,1])for(let f=0;f<h;f++){const u=1.6+f*2,p=d*(36+f*2.6+1.3);s.box(c[f],2.6,1.9,52,p,u,0),s.box("white",.5,.5,52,p-d*1.2,u-1.2,0)}for(const d of[-1,1])for(const f of[-1,1])s.cyl("white",.5,.7,34,8,d*(r/2-3),17,f*(a/2-3)),s.box("white",6.5,3,1,d*(r/2-3),34,f*(a/2-3),Math.atan2(d*1,f*1)),s.box("glass",5.6,2.2,.4,d*(r/2-3),34,f*(a/2-3)-f*.6,Math.atan2(d*1,f*1));s.box("white",90,.5,16,0,l+3.2,a/2-8,0,.16);for(const d of[-36,-12,12,36])s.cyl("white",.4,.4,6.5,6,d,l+.4,a/2-2.5);t.add(s.finish(e))}function q_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.1),r=24,a=15,l=15;s.box("cream",a,l,r,0,l/2,0),s.box("white",a+.9,.9,r+.9,0,l+.35,0);const c=Math.atan2(4.6,a/2),h=Math.hypot(a/2,4.6)+.6;for(const m of[-1,1])s.box("tile",h,.4,r+1.2,m*(a/4-.1),l+2.4,0,0,0,m*-c);s.box("tile",1,.4,r+1.2,0,l+4.8,0);const d=-r/2;s.box("cream",a,19,1.2,0,9.5,d+.6),s.box("white",a+1.2,.9,1.6,0,19,d+.5),s.pediment("cream",a,4.2,1.4,0,19.2,d+.6),s.box("stoneL",5.6,9.4,1.6,0,4.7,d-.3),s.box("opening",3.2,5.6,.7,0,2.8,d-1.2),s.discFace("opening",1.6,.7,0,5.6,d-1.2,0),s.box("stoneD",6.4,.8,1.8,0,9.8,d-.3),s.pediment("stoneD",5.2,1.8,1.6,0,10.2,d-.2),s.box("stoneD",1.6,2.6,.9,0,13,d-.6),s.discFace("rose",.6,.5,0,13,d-1.05,0);for(const m of[-1,1])s.discFace("stoneD",1.25,.4,m*4.6,15.6,d-.15,0),s.discFace("glass",.85,.5,m*4.6,15.6,d-.2,0);const f=-a/2-2.6,u=-2;s.cyl("cream",3.9,4.1,27,8,f,13.5,u);for(const m of[10.5,19.5,26.8])s.cyl("white",4.5,4.5,.8,8,f,m,u);for(const[m,g,_]of[[0,-3.95,0],[0,3.95,0],[-3.95,0,Math.PI/2],[3.95,0,Math.PI/2]])s.box("opening",1.8,4.6,.6,f+m,22.6,u+g,_),s.discFace("opening",.95,.6,f+m,24.8,u+g,_);s.cyl("white",4.7,4.7,.5,8,f,27.4,u),s.cyl("tile",2.6,4.6,3.2,8,f,29.4,u),s.cyl("cream",1,1.1,2,8,f,31.6,u),s.pyr("tile",1.3,1.6,f,33.2,u),s.box("gold",.28,2.2,.28,f,35,u);const p=a/2+2.4,v=-4;s.box("cream",4.6,22,4.6,p,11,v),s.box("white",5.2,.7,5.2,p,22.2,v),s.box("opening",1.6,3.2,.5,p,17.2,v-2.4),s.discFace("glass",.7,.5,p,19.6,v-2.45,0),s.pyr("tile",3.4,2.4,p,23.8,v);for(const m of[-1,1])for(const g of[-6,0,6])s.box("stoneD",.5,4.6,2,m*(a/2+.1),9.6,g),s.box("glass",.35,3.6,1.3,m*(a/2+.28),9.4,g);t.add(s.finish(e))}function Y_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.05),r=22,a=14,l=13;s.box("ochre",a,l,r,0,l/2,0),s.box("stoneM",a+.9,.9,r+.9,0,l+.35,0);const c=Math.atan2(4.2,a/2),h=Math.hypot(a/2,4.2)+.6;for(const m of[-1,1])s.box("tile",h,.4,r+1.2,m*(a/4-.1),l+2.3,0,0,0,m*-c);s.box("tile",1,.4,r+1.2,0,l+4.6,0);const d=a/2+2.6,f=-r/2+3.2,u=6.4,p=34;s.box("brick",u,p,u,d,p/2,f);for(const m of[10,18,25,31.5])s.box("stoneM",u+.6,.8,u+.6,d,m,f);for(const m of[-1,1])for(const g of[-1,1])s.box("stoneM",1,p,1,d+m*(u/2-.3),p/2,f+g*(u/2-.3));for(const m of[15.4,21.8,28.2])for(const[g,_,S]of[[0,-u/2-.05,0],[0,u/2+.05,0],[-u/2-.05,0,Math.PI/2],[u/2+.05,0,Math.PI/2]])for(const M of[-1.5,1.5]){const w=d+g+(_===0?0:M),T=f+_+(g===0?M:0);s.box("opening",1.5,3.8,.6,w,m,T,S),s.discFace("opening",.8,.6,w,m+1.9,T,S)}s.box("stoneM",u+1.4,6.4,1.4,d,3.2,f-u/2-.2),s.box("opening",3.2,4.2,.8,d,2.1,f-u/2-1),s.discFace("opening",1.6,.8,d,4.2,f-u/2-1,0),s.box("stoneM",u+1.6,.9,u+1.6,d,p+.4,f),s.cyl("cream",2.6,3,2.2,8,d,p+1.9,f),s.sphere("tile",2.7,d,p+3,f,!0),s.cyl("cream",.8,.9,2,8,d,p+6.4,f),s.box("gold",.26,2.2,.26,d,p+8.4,f),s.box("gold",1,.26,.26,d,p+8.8,f);const v=-r/2;s.box("stoneM",6.2,9,1.5,-1.5,4.5,v-.4),s.box("darkWood",3.2,5.6,.7,-1.5,2.8,v-1.2),s.discFace("darkWood",1.6,.7,-1.5,5.6,v-1.2,0),s.box("stoneD",7,.8,1.7,-1.5,9.2,v-.4),s.pediment("stoneD",6,2,1.5,-1.5,9.6,v-.3),s.discFace("stoneD",1.9,.35,-1.5,13.4,v-.15,0),s.discFace("glass",1.5,.45,-1.5,13.4,v-.25,0);for(const m of[-1,1]){for(const g of[-6,0,6])s.box("stoneM",1,l-2,1.2,m*(a/2+.4),(l-2)/2,g);for(const g of[-3,3])s.box("stoneM",.5,5.2,2,m*(a/2+.1),6.4,g),s.box("glass",.35,4.2,1.3,m*(a/2+.28),6.2,g)}t.add(s.finish(e))}function Z_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.3),r=34,a=14,l=14;s.box("white",a,l,r,0,l/2,0),s.box("cream",a+.8,.8,r+.8,0,l+.3,0);const c=Math.atan2(4.4,a/2),h=Math.hypot(a/2,4.4)+.6;for(const v of[-1,1])s.box("tile",h,.4,r+1.2,v*(a/4-.1),l+2.3,0,0,0,v*-c);s.box("tile",1,.4,r+1.2,0,l+4.6,0);const d=-r/2;s.box("white",a,16,1.2,0,8,d+.6),s.halfDisc("white",a/2,1.2,0,16,d+.6),s.box("gold",.3,3.2,.3,0,23.2,d+.6),s.box("gold",1.5,.3,.3,0,23.8,d+.6),s.box("opening",5.2,5.6,.8,0,2.8,d-.4),s.discFace("opening",2.6,.8,0,5.6,d-.4,0),s.box("stoneM",8,.4,3,0,.2,d-1.6);const f=["pYellow","pBlue","pRed","pTeal","pOrange"];for(let v=0;v<5;v++){const m=-8+v*4;s.box("stoneM",2.4,4.8,.5,m,10.4,d-.2),s.box(f[v%f.length],1.6,3.6,.4,m,10.4,d-.42),s.discFace("stoneM",1.2,.5,m,13,d-.2,0),s.discFace(f[v%f.length],.8,.4,m,13,d-.4,0)}for(const v of[-1,1])for(let m=0;m<5;m++){const g=-11+m*5.4;s.box("stoneM",.5,4.6,2.2,v*(a/2+.1),7.6,g),s.box(f[(m+(v>0?2:0))%f.length],.35,3.6,1.5,v*(a/2+.28),7.4,g)}s.box("white",4.2,6.2,1.4,-a/2-3.4,6.4,d+.4),s.pediment("white",4.6,2,1.4,-a/2-3.4,9.5,d+.4),s.box("opening",1.4,2.2,.6,-a/2-3.4,8.2,d-.1),s.box("gold",.26,2.4,.26,-a/2-3.4,12.4,d+.4);const u=a/2+2.8,p=r/2-5;s.cyl("brick",3.6,3.8,22,8,u,11,p);for(const v of[10.5,17.5,21.8])s.cyl("white",4.2,4.2,.7,8,u,v,p);for(const[v,m,g]of[[0,-3.65,0],[0,3.65,0],[-3.65,0,Math.PI/2],[3.65,0,Math.PI/2]])s.box("opening",1.6,3.6,.55,u+v,19.8,p+m,g),s.discFace("opening",.85,.55,u+v,21.6,p+m,g);s.cyl("greenDome",2.2,4.3,4.4,8,u,24.6,p),s.cyl("white",.9,1,2.2,8,u,27.6,p),s.pyr("greenDome",1.2,1.8,u,29.4,p),s.box("gold",.26,2.4,.26,u,31.2,p),s.box("gold",1.2,.26,.26,u,31.8,p),t.add(s.finish(e))}function K_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,0);s.box("stoneM",54,.22,46,0,.11,0),s.box("stoneD",56,.16,48,0,.08,0),s.box("white",10,.5,10,0,.45,0),s.box("white",8,.7,8,0,1.05,0),s.box("white",6,1.1,6,0,1.95,0),s.box("stoneM",3.6,3.4,3.6,0,4.2,0);for(const[a,l,c]of[[0,-1.85,0],[0,1.85,0],[-1.85,0,Math.PI/2],[1.85,0,Math.PI/2]])s.box("stoneD",1.8,1.4,.2,a,4.2,l,c);s.box("white",4,.6,4,0,6.2,0),s.cyl("white",.42,1.25,17,4,0,15,0,0,0,!1,Math.PI/4),s.discFace("bronze",.75,.5,0,20.2,0,0),s.discFace("bronze",.65,.5,0,17.6,0,0),s.pyr("white",.62,1.4,0,24.4,0),s.sphere("bronze",.55,0,25.3,0);const r=[[-14,-12],[12,-13],[-16,10],[15,11],[-6,16],[7,-18],[-18,-2],[18,-1]];for(const[a,l]of r)s.cyl("stoneD",.16,.24,2.8,6,a,1.5,l),s.sphere("pinkBlossom",2.3,a,4.6,l),s.sphere("pinkBlossom",1.6,a+1.2,3.9,l+.5),s.sphere("pinkBlossom",1.4,a-1.1,4,l-.6);for(const[a,l,c]of[[-10,12,.3],[9,13,-.4],[-12,-14,-.2],[11,-14,.3],[-20,3,1.4],[20,4,1.5]])s.box("white",2.4,.45,.8,a,.55,l,c),s.box("darkWood",2.4,.12,.8,a,.82,l,c);for(const[a,l]of[[-22,-18],[22,-18],[-22,18],[22,18]])s.cyl("iron",.08,.12,5,6,a,2.7,l),s.sphere("glass",.34,a,5.4,l);t.add(s.finish(e))}function J_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.1),r=11,a=13,l=13.5;s.box("ochre",r,l,a,0,l/2,0),s.box("stoneM",r+.8,3.6,a+.8,0,1.8,0),s.box("cream",r+.6,.7,a+.6,0,l+.3,0);const c=-a/2;s.box("stoneL",3,4.2,.6,0,2.1,c-.2),s.box("darkWood",1.8,3.2,.5,0,1.6,c-.45);for(const u of[-1,1])s.box("stoneD",1.5,2.4,.5,u*3.6,2.2,c-.15),s.box("glass",1,1.8,.4,u*3.6,2.2,c-.3);for(const u of[7.6,11])for(const p of[-3.4,0,3.4])s.box("stoneD",1.6,2.6,.45,p,u,c-.15),s.box("glass",1.1,2,.4,p,u,c-.3),s.box("iron",1.9,.14,.7,p,u-1.5,c-.5),s.box("iron",1.9,.75,.08,p,u-1.15,c-.84);for(const u of[-1,1])for(const p of[7.6,11])for(const v of[-3.5,3.5])s.box("stoneD",.45,2.6,1.6,u*(r/2+.05),p,v),s.box("glass",.4,2,1.1,u*(r/2+.2),p,v);s.box("white",1.4,.9,.15,2.6,4.6,c-.15);const h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r+1)/Math.SQRT2,3.4,(a+1)/Math.SQRT2),h.translate(0,l+2.6,0);const d=s.finish(e),f=new Ve(h,e.tile);f.castShadow=!0,d.add(f),t.add(d)}function Q_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.1),r=26,a=20,l=14;s.box("ochre",r,l,a,0,l/2,0),s.box("cream",r+.7,.8,a+.7,0,l+.35,0),s.box("darkWood",r+1.2,.5,a+1.2,0,l-.3,0);const c=-a/2;s.box("stoneM",5.6,8.4,1.4,0,4.2,c-.4),s.box("opening",3,5,.7,0,2.5,c-1.15),s.discFace("opening",1.5,.7,0,5,c-1.15,0),s.box("stoneD",6.4,.8,1.7,0,8.6,c-.4),s.box("stoneM",2.2,2.2,.7,0,10,c-.5),s.discFace("stoneD",.8,.5,0,10,c-.9,0);for(const u of[7,11])for(const p of[-9,-4.5,0,4.5,9])s.box("stoneD",1.7,2.6,.45,p,u,c-.15),s.box("glass",1.15,2,.4,p,u,c-.3),(p===0||p===-4.5||p===4.5)&&(s.box("iron",2,.14,.7,p,u-1.5,c-.5),s.box("iron",2,.75,.08,p,u-1.15,c-.84));for(const u of[-9,-4.5,4.5,9])s.box("stoneD",1.8,2.6,.45,u,2.8,c-.15),s.box("glass",1.2,2,.4,u,2.8,c-.3);for(const u of[-1,1])for(const p of[7,11])for(const v of[-6,0,6])s.box("stoneD",.45,2.6,1.7,u*(r/2+.05),p,v),s.box("glass",.4,2,1.15,u*(r/2+.2),p,v);const h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r+1)/Math.SQRT2,3.6,(a+1)/Math.SQRT2),h.translate(0,l+2.7,0);const d=s.finish(e),f=new Ve(h,e.tile);f.castShadow=!0,d.add(f),t.add(d)}function j_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.25);s.box("stoneD",30,1.2,22,0,.6,0),s.box("white",24,15,18,-2,8.7,0);const r=-9;s.box("glass",13,10,.6,-2,7.6,r-.2);for(let a=-2;a<=2;a++)s.box("white",.4,10,.7,-2+a*2.6,7.6,r-.3);for(let a=-1;a<=1;a++)s.box("white",13,.4,.7,-2,7.6+a*3.3,r-.3);s.box("stoneD",13.6,.5,.9,-2,12.8,r-.2),s.box("stoneD",13.6,.5,.9,-2,2.4,r-.2),s.box("blue",1.4,7.2,.25,-10.6,8.2,r-.35),s.box("blue",1.4,7.2,.25,6.6,8.2,r-.35),s.box("white",4.2,2.6,4.2,-2,17.5,2),s.box("white",.22,7.5,.22,-2,22.5,2),s.box("white",10,9,16,15,5.7,1);for(let a=0;a<9;a++)s.box("white",.25,.3,6.5,10+a*1.3,6.4,-11);for(const a of[10.5,21])s.box("white",.3,5.6,.3,a,3.6,-12);for(const a of[-4,2])s.box("stoneD",.5,4,3,-13.9,8.6,a),s.box("glass",.4,3.2,2.2,-14.15,8.4,a);t.add(s.finish(e))}function $_(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.15),r=46,a=36,l=2.4;s.box("cream",r,l,1,0,l/2,-a/2+.5),s.box("cream",r,l,1,0,l/2,a/2-.5),s.box("cream",1,l,a,-r/2+.5,l/2,0),s.box("cream",1,l,a,r/2-.5,l/2,0),s.box("stoneM",r+1,.35,1.4,0,l+.15,-a/2+.5),s.box("stoneM",r+1,.35,1.4,0,l+.15,a/2-.5),s.box("stoneM",1.4,.35,a+1,-r/2+.5,l+.15,0),s.box("stoneM",1.4,.35,a+1,r/2-.5,l+.15,0);const c=-a/2;s.box("stoneM",1.6,4.6,1.8,-2.6,2.3,c-.2),s.box("stoneM",1.6,4.6,1.8,2.6,2.3,c-.2),s.discFace("stoneM",2.6,1.4,0,4.6,c-.1,0),s.box("opening",3.8,4.4,.5,0,2.2,c-.1),s.discFace("opening",1.9,.5,0,4.4,c-.1,0),s.box("cream",6,5,7,-14,2.5,8),s.box("stoneM",6.6,.5,7.6,-14,5.2,8),s.pediment("tile",6.6,2.4,7.6,-14,5.4,8),s.box("darkWood",1.6,2.6,.4,-14,1.3,4.4),s.box("gold",.2,1.8,.2,-14,8.6,4.6);let h=31337;const d=()=>(h=h*1664525+1013904223>>>0,h/4294967296);for(let f=0;f<16;f++){const u=-r/2+4+d()*(r-8),p=-a/2+5+d()*(a-10);if(Math.abs(u)<4&&p<-a/2+8)continue;const v=6.5+d()*3.5;s.cyl("stoneD",.12,.18,1.4,5,u,.7,p),s.cyl("cypress",.15,.85,v,6,u,1.4+v/2,p)}for(let f=0;f<10;f++){const u=-r/2+5+d()*(r-10),p=-a/2+6+d()*(a-12);s.sphere("cypress",1+d()*.5,u,1,p)}for(let f=0;f<14;f++){const u=-r/2+6+f%5*7.5,p=-4+Math.floor(f/5)*9+f%2*1.5;s.box("white",.9,1.1,.25,u,.9,p,.1)}t.add(s.finish(e))}function eM(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.3);s.cyl("stoneD",9.5,9.5,3.4,12,0,1.7,0,0,0,!0),s.cyl("stoneM",10.1,10.1,.8,12,0,3.8,0,0,0,!0),s.disc("stoneM",9.2,12,0,1.2,0);for(let r=0;r<12;r++){const a=r/12*Math.PI*2;s.box("stoneD",1.4,.9,1,Math.cos(a)*9.8,4.6,Math.sin(a)*9.8,-a+Math.PI/2)}s.box("stoneD",5.2,4.4,1.4,0,2.2,-10.2),s.box("opening",2.6,3.2,.6,0,1.6,-10.9),s.discFace("opening",1.3,.6,0,3.2,-10.9,0),s.cyl("iron",.08,.1,9,6,0,8.4,0),s.box("red",2.6,1.6,.1,1.3,11.6,0);for(const[r,a,l]of[[-3,-4,.5],[3.5,-3.5,-.4]])s.cyl("iron",.22,.3,3,8,r,2.2,a,Math.PI/2,0,!1,l),s.box("stoneM",1.6,1,1.6,r,1.7,a);t.add(s.finish(e))}function tM(i,e,t){const[n,o]=dt(i.lon,i.lat),s=Qt(n,o,.1),r=32,a=26,l=15;s.box("stoneL",r,l,a,0,l/2,0),s.box("stoneD",r+1.2,1,a+1.2,0,l+.5,0);for(const u of[-1,1])for(const p of[-1,1])s.box("stoneL",6,l+1.6,6,u*(r/2-3),(l+1.6)/2,p*(a/2-3)),s.box("stoneD",6.8,1,6.8,u*(r/2-3),l+2.1,p*(a/2-3)),s.pyr("tile",4.4,2.4,u*(r/2-3),l+3.8,p*(a/2-3));s.box("stoneL",7.5,23,7.5,0,11.5,-a/2+4.5),s.box("stoneD",8.5,1,8.5,0,18.5,-a/2+4.5),s.box("stoneD",8.5,1,8.5,0,22.8,-a/2+4.5),s.pyr("tile",6.2,4.6,0,25.5,-a/2+4.5),s.box("gold",.25,3,.25,0,29,-a/2+4.5),s.box("gold",1.6,.25,.25,0,29.6,-a/2+4.5),s.box("opening",2,2.8,.5,0,20.8,-a/2+.7),s.discFace("opening",1,.5,0,22.2,-a/2+.7,0);for(const u of[9.6,13.4])en(s,{axis:"z",side:-1,pos:-a/2,y:u,from:-12,to:12,step:4,w:1.7,h:2.6}),en(s,{axis:"z",side:1,pos:a/2,y:u,from:-12,to:12,step:4,w:1.7,h:2.6}),en(s,{axis:"x",side:-1,pos:-r/2,y:u,from:-9,to:9,step:4.5,w:1.7,h:2.6}),en(s,{axis:"x",side:1,pos:r/2,y:u,from:-9,to:9,step:4.5,w:1.7,h:2.6});const c=-a/2;s.box("stoneM",6.4,9.4,1.4,0,4.7,c-.4),s.box("darkWood",3.4,5.8,.7,0,2.9,c-1.15),s.discFace("darkWood",1.7,.7,0,5.8,c-1.15,0),s.box("stoneD",7.2,.8,1.7,0,9.6,c-.4),s.pediment("stoneD",6,2.2,1.5,0,10,c-.3),s.box("stoneM",2.2,2.4,.7,0,13.4,c-.5);const h=new xn(1,1,4);h.rotateY(Math.PI/4),h.scale((r-1)/Math.SQRT2,4.2,(a-1)/Math.SQRT2),h.translate(0,l+3.2,1);const d=s.finish(e),f=new Ve(h,e.tile);f.castShadow=!0,d.add(f),t.add(d)}function nM(i,e){const t=[],n=N_(t),o=Object.fromEntries((i||[]).map(a=>[a.id,a])),s={plaza_toros:a=>U_(a,n,e),atarazanas:a=>O_(a,n,e),ayuntamiento:a=>F_(a,n,e),aduana:a=>z_(a,n,e),victoria:a=>B_(a,n,e),santiago:a=>G_(a,n,e),cervantes:a=>k_(a,n,e),concepcion:a=>H_(a,n,e),episcopal:a=>V_(a,n,e),pompidou:a=>W_(a,n,e),rosaleda:a=>X_(a,n,e),san_felipe_neri:a=>q_(a,n,e),san_juan:a=>Y_(a,n,e),esperanza:a=>Z_(a,n,e),merced:a=>K_(a,n,e),casa_picasso:a=>J_(a,n,e),thyssen:a=>Q_(a,n,e),cac:a=>j_(a,n,e),cementerio_ingles:a=>$_(a,n,e),fuerte_san_lorenzo:a=>eM(a,n,e),picasso_museum:a=>tM(a,n,e)};let r=0;for(const[a,l]of Object.entries(s)){const c=o[a];c&&(l(c),r++)}e.userData=e.userData||{},e.userData.glassMats=(e.userData.glassMats||[]).concat(t),console.log(`Extra landmarks: ${r} models built.`)}class iM{constructor(e,t){this.container=e,this.callbacks=t,this.activeTour=null,this.isSidebarOpen=!0,this.currentFilter="",this.initStyles(),this.render()}initStyles(){const e=document.createElement("style");e.textContent=`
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

      .sidebar-section-sub {
        font-size: 10.5px;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: var(--text-muted);
        margin: 8px 0 2px;
      }

      #landmark-chips {
        max-height: 190px;
        overflow-y: auto;
        padding-right: 4px;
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
              <div class="sidebar-section-sub">Todos los monumentos</div>
              <div class="tour-chips" id="landmark-chips"></div>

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
    `,e.className="ui-root",this.container.appendChild(e),this.attachEventListeners()}attachEventListeners(){const e=this.container.querySelector("#malaga-sidebar"),t=this.container.querySelector("#btn-toggle-sidebar"),n=this.container.querySelector("#poi-search-input"),o=this.container.querySelector("#btn-reset-view"),s=this.container.querySelector("#btn-wireframe");t.addEventListener("click",()=>{this.isSidebarOpen=!this.isSidebarOpen,e.classList.toggle("collapsed",!this.isSidebarOpen)}),n.addEventListener("input",g=>{this.currentFilter=g.target.value.toLowerCase(),this.renderPOIList()}),o.addEventListener("click",()=>{this.callbacks.onResetView&&this.callbacks.onResetView()}),s.addEventListener("click",()=>{s.classList.toggle("active"),this.callbacks.onToggleWireframe&&this.callbacks.onToggleWireframe(s.classList.contains("active"))});const r=this.container.querySelector("#btn-cinematic");r.addEventListener("click",()=>{const g=!r.classList.contains("active");this.callbacks.onToggleCinematic&&this.callbacks.onToggleCinematic(g)});const a=this.container.querySelector("#btn-guided-tour");a&&a.addEventListener("click",()=>{this.callbacks.onStartGuidedTour&&this.callbacks.onStartGuidedTour()});const l=this.container.querySelector("#guide-prev"),c=this.container.querySelector("#guide-next"),h=this.container.querySelector("#guide-close");l&&l.addEventListener("click",()=>{this.callbacks.onGuidePrev&&this.callbacks.onGuidePrev()}),c&&c.addEventListener("click",()=>{this.callbacks.onGuideNext&&this.callbacks.onGuideNext()}),h&&h.addEventListener("click",()=>{this.callbacks.onGuideClose&&this.callbacks.onGuideClose()});const d=this.container.querySelectorAll("#tour-chips .tour-chip");d.forEach(g=>{g.addEventListener("click",()=>{d.forEach(S=>S.classList.remove("active")),g.classList.add("active"),this.container.querySelectorAll("#landmark-chips .tour-chip").forEach(S=>S.classList.remove("active"));const _=g.getAttribute("data-tour");this.callbacks.onSelectTour&&this.callbacks.onSelectTour(_)})});const f=this.container.querySelectorAll("#sun-chips .tour-chip");f.forEach(g=>{g.addEventListener("click",()=>{f.forEach(S=>S.classList.remove("active")),g.classList.add("active");const _=g.getAttribute("data-sun");this.callbacks.onSelectSun&&this.callbacks.onSelectSun(_)})});const u=this.container.querySelector("#toggle-buildings"),p=this.container.querySelector("#toggle-roads"),v=this.container.querySelector("#toggle-trees"),m=this.container.querySelector("#toggle-landmarks");u.addEventListener("change",g=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("buildings",g.target.checked)}),p.addEventListener("change",g=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("roads",g.target.checked)}),v.addEventListener("change",g=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("trees",g.target.checked)}),m.addEventListener("change",g=>{this.callbacks.onToggleLayer&&this.callbacks.onToggleLayer("landmarks",g.target.checked)})}setLandmarks(e,t){this.landmarks=e,this.onSelectPOI=t,this.renderPOIList(),this.renderLandmarkChips()}renderLandmarkChips(){const e=this.container.querySelector("#landmark-chips");if(!e||!this.landmarks)return;const t=n=>(n||"").replace(/\s*\(.*?\)\s*/g," ").trim();e.innerHTML=this.landmarks.map(n=>`<button class="tour-chip" data-landmark="${n.id}">${t(n.name||n.subtitle||n.id)}</button>`).join(""),e.querySelectorAll(".tour-chip").forEach(n=>{n.addEventListener("click",()=>{const o=this.landmarks.find(r=>r.id===n.getAttribute("data-landmark"));if(!o)return;this.container.querySelectorAll("#tour-chips .tour-chip").forEach(r=>r.classList.remove("active")),e.querySelectorAll(".tour-chip").forEach(r=>r.classList.remove("active")),n.classList.add("active");const s=this.container.querySelector("#poi-list");if(s){s.querySelectorAll(".poi-card").forEach(a=>a.classList.remove("active"));const r=s.querySelector(`.poi-card[data-poi-id="${o.id}"]`);r&&r.classList.add("active")}this.callbacks.onSelectLandmark&&this.callbacks.onSelectLandmark(o)})})}renderPOIList(){const e=this.container.querySelector("#poi-list");if(!e||!this.landmarks)return;const t=this.landmarks.filter(n=>{if(!this.currentFilter)return!0;const o=this.currentFilter;return n.name.toLowerCase().includes(o)||n.subtitle&&n.subtitle.toLowerCase().includes(o)||n.category&&n.category.toLowerCase().includes(o)||n.description&&n.description.toLowerCase().includes(o)});e.innerHTML=t.map((n,o)=>`
      <div class="poi-card" data-poi-id="${n.id}" data-index="${o}">
        <div class="poi-card-title">
          <span>${n.name}</span>
          <span class="poi-card-badge">${n.category||"POI"}</span>
        </div>
        <div class="poi-card-subtitle">${n.subtitle||""}</div>
        <div class="poi-card-desc">${n.description||""}</div>
      </div>
    `).join(""),e.querySelectorAll(".poi-card").forEach(n=>{n.addEventListener("click",()=>{const o=n.getAttribute("data-poi-id"),s=this.landmarks.find(r=>r.id===o);s&&this.onSelectPOI&&(this.onSelectPOI(s),e.querySelectorAll(".poi-card").forEach(r=>r.classList.remove("active")),n.classList.add("active"))})})}setActiveTour(e){this.container.querySelectorAll("#tour-chips .tour-chip").forEach(n=>{n.getAttribute("data-tour")===e?n.classList.add("active"):n.classList.remove("active")}),this.container.querySelectorAll("#landmark-chips .tour-chip").forEach(n=>n.classList.remove("active"))}setActiveSun(e){this.container.querySelectorAll("#sun-chips .tour-chip").forEach(n=>{n.getAttribute("data-sun")===e?n.classList.add("active"):n.classList.remove("active")})}setCinematicMode(e){const t=this.container.querySelector(".ui-root");t&&t.classList.toggle("cinematic",e);const n=this.container.querySelector("#btn-cinematic");n&&n.classList.toggle("active",e)}showBuildingInfo(e){const t=this.container.querySelector("#building-info-card");if(!t)return;const n=e.roof?`<span class="info-swatch" style="background: rgb(${e.roof[0]}, ${e.roof[1]}, ${e.roof[2]})"></span>rgb(${e.roof[0]}, ${e.roof[1]}, ${e.roof[2]})`:"—";t.innerHTML=`
      <button class="info-close" id="info-close" title="Cerrar">✕</button>
      <h3>${e.title}</h3>
      <div class="info-sub">${e.subtitle}</div>
      <div class="info-row"><span>Altura (LiDAR)</span><span>${e.height.toFixed(1)} m</span></div>
      <div class="info-row"><span>Huella</span><span>${Math.round(e.area)} m² · ${e.vertices} vértices</span></div>
      <div class="info-row"><span>Uso</span><span>${e.usoLabel}</span></div>
      <div class="info-row"><span>Color de tejado</span><span>${n}</span></div>
      <div class="info-row"><span>Coordenadas</span><span>${e.lat.toFixed(5)}°, ${e.lon.toFixed(5)}°</span></div>
    `,t.classList.remove("hidden");const o=t.querySelector("#info-close");o&&o.addEventListener("click",()=>{this.hideBuildingInfo(),this.callbacks.onClearSelection&&this.callbacks.onClearSelection()})}hideBuildingInfo(){const e=this.container.querySelector("#building-info-card");e&&e.classList.add("hidden")}initPins(e,t){const n=this.container.querySelector("#poi-pins");n&&(n.innerHTML="",this.pins=e.map(o=>{const s=document.createElement("button");return s.className="poi-pin",s.innerHTML=`<span class="poi-pin-dot"></span><span class="poi-pin-label">${o.name||o.subtitle||o.id}</span>`,s.addEventListener("click",r=>{r.stopPropagation(),t&&t(o)}),n.appendChild(s),{el:s,landmark:o}}))}showGuide(e,t,n){const o=this.container.querySelector("#guide-card");if(!o)return;const s=o.querySelector("#guide-progress"),r=o.querySelector("#guide-title"),a=o.querySelector("#guide-subtitle"),l=o.querySelector("#guide-desc");s&&(s.textContent=`RECORRIDO GUIADO · PARADA ${t+1} / ${n}`),r&&(r.textContent=e.name||e.id),a&&(a.textContent=[e.category,e.subtitle].filter(Boolean).join(" · ")),l&&(l.textContent=e.description||""),o.classList.remove("hidden")}hideGuide(){const e=this.container.querySelector("#guide-card");e&&e.classList.add("hidden")}updateStats(e){const t=this.container.querySelector("#render-stats");t&&(t.textContent=e)}}const _s=document.getElementById("app"),sM=document.getElementById("loading-overlay"),eh=document.getElementById("progress-bar"),no=document.getElementById("loader-status");function jn(i,e){eh&&(eh.style.width=`${i}%`),no&&(no.textContent=e)}async function Ki(i){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return e.json()}function oM(i,e,t){let n=!1;for(let o=0,s=t.length-1;o<t.length;s=o++){const r=t[o][0],a=t[o][1],l=t[s][0],c=t[s][1];a>e!=c>e&&i<(l-r)*(e-a)/(c-a)+r&&(n=!n)}return n}function rM(i){const t=new Map,n=[];for(const o of i.buildings||[]){const s=o.ring;if(!s||s.length<4)continue;const r=s.map(([f,u])=>dt(f,u));let a=1/0,l=-1/0,c=1/0,h=-1/0;for(const[f,u]of r)f<a&&(a=f),f>l&&(l=f),u<c&&(c=u),u>h&&(h=u);const d=n.length;n.push({b:o,pts:r,minX:a,maxX:l,minZ:c,maxZ:h});for(let f=Math.floor(a/30);f<=Math.floor(l/30);f++)for(let u=Math.floor(c/30);u<=Math.floor(h/30);u++){const p=f+","+u;let v=t.get(p);v||(v=[],t.set(p,v)),v.push(d)}}return{findAt(o,s){const r=t.get(Math.floor(o/30)+","+Math.floor(s/30));if(!r)return null;for(const a of r){const l=n[a];if(!(o<l.minX||o>l.maxX||s<l.minZ||s>l.maxZ)&&oM(o,s,l.pts))return l}return null}}}const aM={0:"Otro / sin uso",1:"Residencial",2:"Industrial",3:"Comercial / Terciario",4:"Dotacional / Equipamiento",5:"Servicios"};async function lM(){jn(10,"Inicializando motor WebGL y escena...");const{renderer:i,scene:e,camera:t,controls:n,sunDirection:o,sunLight:s,setSun:r,sky:a}=Y1(_s),l=new L_(t,n),{composer:c,sunRaysPass:h,cinematicPass:d,resize:f}=i_(i,e,t);t.position.set(600,700,1400),n.target.set(0,30,-200),n.update(),jn(25,"Descargando datos geoespaciales de Málaga...");const[u,p,v,m,g,_,S]=await Promise.all([Ki("/data/malaga_buildings_compact.json"),Ki("/data/malaga_roads_compact.json"),Ki("/data/malaga_natural_compact.json"),Ki("/data/pois.json"),Ki("/data/terrain.json"),Ki("/data/ortho_meta.json").catch(()=>null),Ki("/data/terrain_grid.json").catch(()=>null)]);S&&H1(S);const M=m.landmarks||[];jn(40,"Generando relieve topográfico (Gibralfaro, Victoria, Costa)...");let w=null;if(_)try{w=await new bp().loadAsync(_.file),w.colorSpace=He,w.anisotropy=i.capabilities.getMaxAnisotropy()}catch(ne){console.warn("Orthophoto texture failed to load, using vertex-colored terrain:",ne),w=null}o_(e,_,w,u);const T=a_(e,o);jn(55,"Compilando 12,130 edificios y tejados de teja árabe...");const x=l_(u,M);x.wallsMeshes.forEach(ne=>e.add(ne)),x.roofsMeshes.forEach(ne=>e.add(ne)),x.flatRoofMeshes.forEach(ne=>e.add(ne)),x.clutterMeshes.forEach(ne=>e.add(ne)),x.lodMeshes.forEach(ne=>e.add(ne)),x.streetDetail&&e.add(x.streetDetail);let y=!0,A=!0;const b=1250,E=1450;function L(){for(const Ze of x.tiles){const ut=t.position.x-Ze.cx,yt=t.position.z-Ze.cz,_t=Math.hypot(ut,yt),Ht=Ze.__detail!==void 0?_t<(Ze.__detail?E:b):_t<b;Ze.__detail=Ht;for(const Rn of Ze.detail)Rn.visible=y&&Ht;Ze.lod&&(Ze.lod.visible=y&&!Ht)}const ne=t.position.distanceTo(n.target);x.streetDetail&&(x.streetDetail.visible=y&&ne<950);const we=ne>480;D&&(D.streetTrees&&(D.streetTrees.visible=A&&!we),D.treeBillboards&&(D.treeBillboards.visible=A&&we)),C&&(C.parkTrees&&(C.parkTrees.visible=A&&!we),C.parkTreeBillboards&&(C.parkTreeBillboards.visible=A&&we))}jn(70,"Trazando red viaria, carriles y aceras...");const I=h_(e,p);jn(80,"Plantando palmeras y vegetación mediterránea...");const N=f_(e,v),C=P_(e,v,N.windTime,p);jn(84,"Añadiendo aceras, farolas, árboles y tráfico aparcado...");const D=g_(e,p,m,N.windTime),P=v_(e,p);jn(88,"Modelando el puerto de Málaga y zonas portuarias..."),p_(e,v),jn(94,"Erigiendo monumentos: Alcazaba, Gibralfaro, Catedral y La Farola...");const F=m_(e,M);nM(M,F);const z=w_(e,M),V=R_(e);jn(98,"Activando interfaz de usuario y controles de vuelo...");let Y=!1,X=null;function fe(ne){d.enabled=ne,Ae.setCinematicMode(ne)}function q(ne){Y=ne,ne&&(X=null),n.autoRotate=ne,n.autoRotateSpeed=.45,fe(ne||!!X)}function re(){X={shots:D_(),index:0,t:0},Y=!1,n.autoRotate=!1,fe(!0)}function K(){Y=!1,X=null,n.autoRotate=!1,fe(!1)}const me=[{preset:{elevation:5,azimuth:88,sunColor:16751964,sunIntensity:1.7,exposure:1,fogColor:15251855,fogDensity:12e-5,rayleigh:3,mieCoefficient:.008,cloudCoverage:.2,envIntensity:.4,skyScale:.45,emissiveIntensity:.5},duration:10},{preset:Di.midday,duration:12},{preset:Di.afternoon,duration:12},{preset:Di.sunset,duration:12},{preset:Di.night,duration:12}],ce=me.reduce((ne,we)=>ne+we.duration,0);let ge=!1,Xe=0,Re=0,Be="afternoon";const Q=["elevation","azimuth","sunIntensity","exposure","fogDensity","rayleigh","mieCoefficient","cloudCoverage","envIntensity","skyScale","emissiveIntensity"],H=new Se,Z=new Se;function ie(ne,we,Ze){const ut={};for(const yt of Q)ut[yt]=(ne[yt]??0)+((we[yt]??0)-(ne[yt]??0))*Ze;return ut.sunColor=H.set(ne.sunColor??16777215).lerp(Z.set(we.sunColor??16777215),Ze).getHex(),ut.fogColor=H.set(ne.fogColor??12375780).lerp(Z.set(we.fogColor??12375780),Ze).getHex(),ut}let de=0;function ue(ne){const we=ne.emissiveIntensity??0;if(de=we,x.wallMats)for(const ut of x.wallMats)ut.emissiveIntensity=we;D.lampHeadMat&&(D.lampHeadMat.emissiveIntensity=Math.min(1,we*1.3)*2.4),D.lampPoolMat&&(D.lampPoolMat.opacity=Math.min(1,we*1.25)*.55),C.parkLampMat&&(C.parkLampMat.emissiveIntensity=Math.min(1,we*1.3)*2),F.userData?.glassMat&&(F.userData.glassMat.emissiveIntensity=Math.min(1,we*1.2)*.9);const Ze=F.userData?.glassMats;if(Ze)for(const ut of Ze)ut.emissiveIntensity=Math.min(1,we*1.2)*.9;if(P){const ut=Math.min(1,we*1.5);P.headMat.emissiveIntensity=ut*3,P.tailMat.emissiveIntensity=ut*2.2}}function De(ne){Xe=(Xe+ne)%ce;let we=Xe,Ze=0;for(;Ze<me.length-1&&we>me[Ze].duration;)we-=me[Ze].duration,Ze++;const ut=me[Ze],yt=me[(Ze+1)%me.length],_t=Yt.smoothstep(we/ut.duration,0,1),Ht=ie(ut.preset,yt.preset,_t);r(Ht,!1),ue(Ht),Re+=ne,Re>.4&&(Re=0,r(Ht,!0))}const Ae=new iM(_s,{onResetView:()=>{K(),Ee(),l.flyTo(Aa.overview.pos,Aa.overview.target,2),Ae.setActiveTour("overview")},onSelectLandmark:ne=>{K(),Ee(),Ke(ne)},onClearSelection:()=>oe(),onStartGuidedTour:()=>Ie(),onGuideNext:()=>se(),onGuidePrev:()=>ze(),onGuideClose:()=>Ee(),onToggleCinematic:ne=>{q(ne)},onToggleWireframe:ne=>{x.wallsMeshes.forEach(we=>{we.material.wireframe=ne}),x.roofsMeshes.forEach(we=>{we.material.wireframe=ne}),x.flatRoofMeshes.forEach(we=>{we.material.wireframe=ne})},onSelectTour:ne=>{K(),Ee();const we=Aa[ne];we&&(l.flyTo(we.pos,we.target,we.duration||2.5),Ae.setActiveTour(ne))},onSelectSun:ne=>{if(ne==="cycle"){if(ge=!ge,ge)Xe=0,Re=0,Ae.setActiveSun("cycle");else{const Ze=Di[Be]||Di.afternoon;r(Ze,!0),ue(Ze),Ae.setActiveSun(Be)}return}ge=!1,Be=ne;const we=Di[ne];we&&(r(we,!0),ue(we))},onToggleLayer:(ne,we)=>{ne==="buildings"?(y=we,L()):ne==="roads"?(I.roadsMesh&&(I.roadsMesh.visible=we),D.sidewalksMesh&&(D.sidewalksMesh.visible=we),D.lampPoles&&(D.lampPoles.visible=we),D.lampHeads&&(D.lampHeads.visible=we),D.lampPools&&(D.lampPools.visible=we),D.cars&&(D.cars.visible=we),D.carDetails&&(D.carDetails.visible=we),D.carBlobs&&(D.carBlobs.visible=we),P&&(P.mesh.visible=we,P.details&&(P.details.visible=we),P.heads.visible=we,P.tails.visible=we,P.blobs&&(P.blobs.visible=we))):ne==="trees"?(A=we,N.palmMesh&&(N.palmMesh.visible=we),N.greenMesh&&(N.greenMesh.visible=we),D.treeBlobs&&(D.treeBlobs.visible=we),D.treePits&&(D.treePits.visible=we),C.parkTreeBlobs&&(C.parkTreeBlobs.visible=we),C.parkFurniture&&(C.parkFurniture.visible=we),L()):ne==="landmarks"&&(F.visible=we)}}),Ke=ne=>{const[we,Ze]=dt(ne.lon,ne.lat),ut=220,yt=new B(we+ut*.6,ne.elevation+120,Ze+ut*.6),_t=new B(we,ne.elevation+15,Ze);l.flyTo(yt,_t,2.2)};Ae.setLandmarks(M,Ke),Ae.initPins(M,Ke);for(const ne of Ae.pins||[]){const we=ne.landmark,[Ze,ut]=dt(we.lon,we.lat);ne.worldPos=new B(Ze,(we.elevation??0)+28,ut)}const Ne=new B;function Ye(){if(!Ae.pins)return;const ne=_s.clientWidth,we=_s.clientHeight;for(const Ze of Ae.pins){if(Ne.copy(Ze.worldPos).project(t),!(Ne.z<1&&Ne.x>-1.05&&Ne.x<1.05&&Ne.y>-1.05&&Ne.y<1.05)){Ze.el.style.display="none";continue}Ze.el.style.display="",Ze.el.style.left=((Ne.x*.5+.5)*ne).toFixed(1)+"px",Ze.el.style.top=((-Ne.y*.5+.5)*we).toFixed(1)+"px"}}let G=-1,Te=null;function pe(){if(G<0||G>=M.length)return;const ne=M[G],[we,Ze]=dt(ne.lon,ne.lat),ut=ne.elevation??0,yt=250;l.flyTo(new B(we+yt*.62,ut+115,Ze+yt*.62),new B(we,ut+12,Ze),2.4),Ae.showGuide(ne,G,M.length),clearTimeout(Te),Te=setTimeout(()=>{G>=0&&(G=(G+1)%M.length,pe())},1e4)}function Ie(){K(),G=0,pe()}function se(){G<0||(G=(G+1)%M.length,pe())}function ze(){G<0||(G=(G-1+M.length)%M.length,pe())}function Ee(){G<0||(G=-1,clearTimeout(Te),Ae.hideGuide())}const Ue=rM(u),O=new Lp,R=new _e,J=new Zt;J.name="malaga_selection_highlight",e.add(J);const te=new yh({color:3729663,depthTest:!1,transparent:!0,opacity:.95}),j=new Gi({color:3729663,transparent:!0,opacity:.14,depthWrite:!1,side:pn});let ye=null;function ve(){for(;J.children.length;){const ne=J.children.pop();ne.geometry&&ne.geometry.dispose()}}function oe(){ye=null,ve(),Ae.hideBuildingInfo()}function le(ne){ve(),ye=ne;const we=ne.b,Ze=Yt.clamp(we.h??we.osmHeight??12,3,120),ut=rc(ne.pts.map(([ee,ae])=>new _e(ee,ae)));let yt=0,_t=0;for(const[ee,ae]of ne.pts)yt+=ee,_t+=ae;yt/=ne.pts.length,_t/=ne.pts.length;const Ht=pt(yt,_t),Rn=ee=>{const ae=ne.pts.map(([ke,qe])=>new B(ke,ee,qe)),Ge=new bt().setFromPoints(ae),je=new Nd(Ge,te);je.renderOrder=999,J.add(je)};Rn(Ht+Ze+.6),Rn(Ht+.5);const ki=Math.max(1,ne.maxX-ne.minX),Ti=Math.max(1,ne.maxZ-ne.minZ),U=new Ve(new ht(ki,Ze,Ti),j);U.position.set((ne.minX+ne.maxX)/2,Ht+Ze/2,(ne.minZ+ne.maxZ)/2),U.renderOrder=5,J.add(U);const[W,he]=Ku(yt,_t);Ae.showBuildingInfo({title:we.osmName||`Edificio #${we.id}`,subtitle:`Huella Catastro/OSM · ${ne.pts.length-1} puntos`,height:Ze,area:ut,vertices:ne.pts.length-1,usoLabel:aM[we.uso]||"Desconocido",roof:we.rc||null,lat:he,lon:W})}function Ce(ne,we){if(d.enabled)return;const Ze=i.domElement.getBoundingClientRect();R.x=(ne-Ze.left)/Ze.width*2-1,R.y=-((we-Ze.top)/Ze.height)*2+1,O.setFromCamera(R,t);const ut=[];for(const _t of x.wallsMeshes)_t.visible&&ut.push(_t);for(const _t of x.lodMeshes)_t.visible&&ut.push(_t);const yt=O.intersectObjects(ut,!1);if(yt.length>0){const _t=yt[0].point,Ht=Ue.findAt(_t.x,_t.z);if(Ht){le(Ht);return}}oe()}let Oe=null;i.domElement.addEventListener("pointerdown",ne=>{Oe={x:ne.clientX,y:ne.clientY,t:performance.now()}}),i.domElement.addEventListener("pointerup",ne=>{if(!Oe)return;const we=ne.clientX-Oe.x,Ze=ne.clientY-Oe.y,ut=performance.now()-Oe.t;Oe=null,!(Math.hypot(we,Ze)>6||ut>600)&&Ce(ne.clientX,ne.clientY)});const k=document.getElementById("minimap"),$=k?k.getContext("2d"):null,be=180,Pe=document.createElement("canvas");Pe.width=Pe.height=256;{const ne=Pe.getContext("2d");ne.fillStyle="#0d2a33",ne.fillRect(0,0,256,256);const we=w?.image;if(we&&we.width)try{ne.drawImage(we,0,0,256,256)}catch{}}const Le=_?_.local:{xMin:-2500,xMax:2500,zMin:-2500,zMax:2500},Fe=document.getElementById("compass-rose"),$e=document.getElementById("coord-readout"),xe=new B;function nt(ne,we){return[(ne-Le.xMin)/(Le.xMax-Le.xMin)*be,(Le.zMax-we)/(Le.zMax-Le.zMin)*be]}function Qe(){if(!$)return;$.clearRect(0,0,be,be),$.drawImage(Pe,0,0,be,be),$.fillStyle="#ffd15c";for(const Rn of M){const[ki,Ti]=dt(Rn.lon,Rn.lat),[U,W]=nt(ki,Ti);$.fillRect(U-1.5,W-1.5,3,3)}if(ye){const Rn=(ye.minX+ye.maxX)/2,ki=(ye.minZ+ye.maxZ)/2,[Ti,U]=nt(Rn,ki);$.strokeStyle="#38e8ff",$.lineWidth=2,$.beginPath(),$.arc(Ti,U,5,0,Math.PI*2),$.stroke()}t.getWorldDirection(xe);const ne=Math.atan2(xe.x,xe.z),[we,Ze]=nt(t.position.x,t.position.z),ut=Math.atan(Math.tan(Yt.degToRad(t.fov/2))*t.aspect),yt=26,_t=ne-ut,Ht=ne+ut;$.fillStyle="rgba(56, 232, 255, 0.3)",$.beginPath(),$.moveTo(we,Ze),$.lineTo(we+Math.sin(_t)*yt,Ze-Math.cos(_t)*yt),$.lineTo(we+Math.sin(Ht)*yt,Ze-Math.cos(Ht)*yt),$.closePath(),$.fill(),$.fillStyle="#38e8ff",$.beginPath(),$.arc(we,Ze,3,0,Math.PI*2),$.fill(),Fe&&(Fe.style.transform=`rotate(${(-Yt.radToDeg(ne)).toFixed(1)}deg)`)}let Me=null,Je=0;i.domElement.addEventListener("pointermove",ne=>{Me={x:ne.clientX,y:ne.clientY}}),i.domElement.addEventListener("pointerleave",()=>{Me=null});const gt=e.getObjectByName("malaga_ortho_ground");function xt(){if(!$e)return;if(!Me||!gt){$e.textContent="—";return}const ne=i.domElement.getBoundingClientRect();R.x=(Me.x-ne.left)/ne.width*2-1,R.y=-((Me.y-ne.top)/ne.height)*2+1,O.setFromCamera(R,t);const we=O.intersectObject(gt,!1)[0];if(!we){$e.textContent="—";return}const[Ze,ut]=Ku(we.point.x,we.point.z),yt=pt(we.point.x,we.point.z);$e.textContent=`${ut.toFixed(5)}° N · ${Math.abs(Ze).toFixed(5)}° O · ${Math.round(yt)} m`}window.addEventListener("keydown",ne=>{ne.key==="t"||ne.key==="T"?re():ne.key==="p"||ne.key==="P"?q(!Y):ne.key==="Escape"&&(G>=0?Ee():K())}),i.domElement.addEventListener("dblclick",()=>{re()}),window.__malaga={scene:e,camera:t,renderer:i,cityResult:x,composer:c,traffic:P,harborLife:z,birds:V,streetLife:D,sunRaysPass:h,cinematicPass:d,buildingIndex:Ue,selectBuilding:le,clearSelection:oe,ui:Ae},jn(100,"¡Málaga 3D listo!"),setTimeout(()=>{sM.classList.add("hidden")},400),window.addEventListener("resize",()=>{const ne=_s.clientWidth,we=_s.clientHeight;t.aspect=ne/we,t.updateProjectionMatrix(),i.setSize(ne,we),f(ne,we)});const Ct=x.wallsMeshes.reduce((ne,we)=>ne+we.geometry.attributes.position.count,0),sn=T.material.uniforms?.time,Gt=new B,gn=new B,on=new B;function rn(){if(!h)return;t.getWorldDirection(gn),Gt.copy(t.position).addScaledVector(o,8e3),on.copy(Gt).project(t);const ne=on.x*.5+.5,we=on.y*.5+.5,Ze=Yt.smoothstep(o.y,0,.08),ut=gn.dot(o)>.08,yt=ne>-.4&&ne<1.4&&we>-.4&&we<1.4,_t=Yt.clamp(1-de*1.4,0,1);h.uniforms.uSunUv.value.set(ne,we),h.uniforms.uSunVisible.value=ut&&yt?Ze*_t:0,h.uniforms.uAspect.value=t.aspect}const It=new Dp;let Bn=0,Gn=0;function kn(){requestAnimationFrame(kn);const ne=Math.min(It.getDelta(),.1),we=It.getElapsedTime(),Ze=l.update(ne);if(X){X.t+=ne;const _t=X.shots[X.index],Ht=Math.min(1,X.t/_t.duration),Rn=Ht*Ht*(3-2*Ht);t.position.lerpVectors(_t.fromPos,_t.toPos,Rn),n.target.lerpVectors(_t.fromTarget,_t.toTarget,Rn),n.update(),X.t>=_t.duration&&(X.index=(X.index+1)%X.shots.length,X.t=0)}else Ze||n.update();sn&&(sn.value+=ne*.55);const ut=t.position.distanceTo(n.target),yt=Yt.clamp(ut*.85,420,2600);if(Z1(s,o,n.target,yt),N.windTime&&(N.windTime.value=we),L(),ge&&De(ne),P&&P.update(ne),V&&V.update(we),z.foamMat?.map&&(z.foamMat.map.offset.x-=ne*.035),a?.material?.uniforms?.time&&(a.material.uniforms.time.value+=ne*30),rn(),d.enabled&&(d.uniforms.uFocus.value=t.position.distanceTo(n.target),d.uniforms.uTime.value=we),Ye(),Qe(),Je+=ne,Je>.1&&(Je=0,xt()),c.render(),Bn++,Gn+=ne,Gn>=1){const _t=Math.round(Bn/Gn);Ae.updateStats(`WebGL • ${_t} FPS • Málaga, España (${Ct} vértices)`),Bn=0,Gn=0}}kn()}lM().catch(i=>{console.error("Failed to initialize Málaga 3D:",i),no&&(no.textContent=`Error: ${i.message}`,no.style.color="#f87171")});
