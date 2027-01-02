var R0=Object.defineProperty;var C0=(n,t)=>{for(var e in t)R0(n,e,{get:t[e],enumerable:!0})};var jf=0,Ru=1,tp=2;var cr=1,ep=2,jr=3,Us=0,wn=1,Nn=2,hr=0,to=1,pa=2,Cu=3,Iu=4,np=5;var ur=100,ip=101,sp=102,rp=103,op=104,ap=200,lp=201,cp=202,hp=203,Pu=204,Lu=205,up=206,dp=207,fp=208,pp=209,mp=210,gp=211,xp=212,_p=213,vp=214,Cl=0,Il=1,Pl=2,Br=3,Ll=4,Dl=5,Nl=6,Ul=7,mc=0,yp=1,Mp=2,ii=0,Du=1,Nu=2,Uu=3,Fu=4,Ou=5,Bu=6,ku=7;var zu=300,as=301,Fs=302,ma=303,ga=304,kr=1e3,Ni=1001,Fl=1002,qe=1003,gc=1004;var Gu=1005;var ln=1006,bp=1007;var ls=1008;var Sn=1009,Hu=1010,Vu=1011,eo=1012,xc=1013,vi=1014,Tn=1015,Gn=1016,_c=1017,vc=1018,dr=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,yi=1023,Fi=1026,Vi=1027,no=1028,yc=1029,Os=1030,Mc=1031;var bc=1033,xa=33776,_a=33777,va=33778,ya=33779,wc=35840,Sc=35841,Tc=35842,Ec=35843,Ac=36196,Rc=37492,Cc=37496,Ic=37488,Pc=37489,Ma=37490,Lc=37491,Dc=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,kc=37814,zc=37815,Gc=37816,Hc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,$c=36494,Zc=36495,Jc=36283,Kc=36284,ba=36285,Qc=36286;var Bo=2300,Ol=2301,Al=2302,gu=2303,xu=2400,_u=2401,vu=2402;var wp=3200;var wa=0,Sp=1,cs="",yn="srgb",nr="srgb-linear",ko="linear",Re="srgb";var Rl=7680;var Tp=519,Ep=512,Ap=513,Rp=514,$u=515,Cp=516,Ip=517,Zu=518,Ju=519,Pp=35044;var Ku="300 es",ei=2e3,zr=2001;function I0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var P0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(P0.Float16Array=Float16Array);function L0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lp(){let n=zo("canvas");return n.style.display="block",n}var ff={},Gr=null;function Qu(...n){let t="THREE."+n.shift();Gr?Gr("log",t,...n):console.log(t,...n)}function Dp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Dp(n);let t="THREE."+n.shift();if(Gr)Gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=Dp(n);let t="THREE."+n.shift();if(Gr)Gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ui(...n){let t=n.join(" ");t in ff||(ff[t]=!0,Ht(...n))}function Np(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Up={[Cl]:Cl,[Pl]:Nl,[Ll]:Ll,[Br]:Dl,[Il]:Il,[Nl]:Pl,[Ul]:Ul,[Dl]:Br},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hh=Math.PI/180,Bl=180/Math.PI;function io(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function D0(n,t){return(n%t+t)%t}function Vh(n,t,e){return(1-e)*n+e*t}function jc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ju(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function N0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function U0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==f||h!==p){let x=l*u+c*f+h*p+d*y;x<0&&(u=-u,f=-f,p=-p,y=-y,x=-x);let g=1-a;if(x<.9995){let _=Math.acos(x),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+y*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new N,pf=new Ln,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],y=s[0],x=s[3],g=s[6],_=s[1],w=s[4],M=s[7],S=s[2],b=s[5],m=s[8];return r[0]=o*y+a*_+l*S,r[3]=o*x+a*w+l*b,r[6]=o*g+a*M+l*m,r[1]=c*y+h*_+d*S,r[4]=c*x+h*w+d*b,r[7]=c*g+h*M+d*m,r[2]=u*y+f*_+p*S,r[5]=u*x+f*w+p*b,r[8]=u*g+f*M+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new Qt,mf=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){let n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:t,whitePoint:i,transfer:ko,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var pe=F0();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=zo("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O0=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var B0=0,Yh=new N,Bn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=ln,o=ls,a=yi,l=Sn,c=n.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=io(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=zu;Bn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,S=(g+1)/2,b=(h+u)/4,m=(d+y)/4,v=(p+x)/4;return w>M&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=m/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=v/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=m/r,s=v/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,y,x)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u+y*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,y=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,z0)}lookAt(t,e,i){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ts.crossVectors(i,Yn),Ts.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ts.crossVectors(i,Yn)),Ts.normalize(),Za.crossVectors(Yn,Ts),s[0]=Ts.x,s[4]=Za.x,s[8]=Yn.x,s[1]=Ts.y,s[5]=Za.y,s[9]=Yn.y,s[2]=Ts.z,s[6]=Za.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],y=i[6],x=i[10],g=i[14],_=i[3],w=i[7],M=i[11],S=i[15],b=s[0],m=s[4],v=s[8],R=s[12],A=s[1],I=s[5],U=s[9],P=s[13],G=s[2],k=s[6],$=s[10],W=s[14],nt=s[3],H=s[7],D=s[11],V=s[15];return r[0]=o*b+a*A+l*G+c*nt,r[4]=o*m+a*I+l*k+c*H,r[8]=o*v+a*U+l*$+c*D,r[12]=o*R+a*P+l*W+c*V,r[1]=h*b+d*A+u*G+f*nt,r[5]=h*m+d*I+u*k+f*H,r[9]=h*v+d*U+u*$+f*D,r[13]=h*R+d*P+u*W+f*V,r[2]=p*b+y*A+x*G+g*nt,r[6]=p*m+y*I+x*k+g*H,r[10]=p*v+y*U+x*$+g*D,r[14]=p*R+y*P+x*W+g*V,r[3]=_*b+w*A+M*G+S*nt,r[7]=_*m+w*I+M*k+S*H,r[11]=_*v+w*U+M*$+S*D,r[15]=_*R+w*P+M*W+S*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],y=t[7],x=t[11],g=t[15],_=l*f-c*u,w=a*f-c*d,M=a*u-l*d,S=o*f-c*h,b=o*u-l*h,m=o*d-a*h;return e*(y*_-x*w+g*M)-i*(p*_-x*S+g*b)+s*(p*w-y*S+g*m)-r*(p*M-y*b+x*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],y=t[13],x=t[14],g=t[15],_=e*a-i*o,w=e*l-s*o,M=e*c-r*o,S=i*l-s*a,b=i*c-r*a,m=s*c-r*l,v=h*y-d*p,R=h*x-u*p,A=h*g-f*p,I=d*x-u*y,U=d*g-f*y,P=u*g-f*x,G=_*P-w*U+M*I+S*A-b*R+m*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(a*P-l*U+c*I)*k,t[1]=(s*U-i*P-r*I)*k,t[2]=(y*m-x*b+g*S)*k,t[3]=(u*b-d*m-f*S)*k,t[4]=(l*A-o*P-c*R)*k,t[5]=(e*P-s*A+r*R)*k,t[6]=(x*M-p*m-g*w)*k,t[7]=(h*m-u*M+f*w)*k,t[8]=(o*U-a*A+c*v)*k,t[9]=(i*A-e*U-r*v)*k,t[10]=(p*b-y*M+g*_)*k,t[11]=(d*M-h*b-f*_)*k,t[12]=(a*R-o*I-l*v)*k,t[13]=(e*I-i*R+s*v)*k,t[14]=(y*w-p*S-x*_)*k,t[15]=(h*S-d*w+u*_)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,y=o*h,x=o*d,g=a*d,_=l*c,w=l*h,M=l*d,S=i.x,b=i.y,m=i.z;return s[0]=(1-(y+g))*S,s[1]=(f+M)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(u+g))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(p+w)*m,s[9]=(x-_)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,h=1/a,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===zr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===ei)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===zr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Sr=new N,hi=new me,k0=new N(0,0,0),z0=new N(1,1,1),Ts=new N,Za=new N,Yn=new N,xf=new me,_f=new Ln,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _f.setFromEuler(this),this.setFromQuaternion(_f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G0=0,vf=new N,Tr=new Ln,Qi=new me,Ja=new N,Ro=new N,H0=new N,V0=new Ln,yf=new N(1,0,0),Mf=new N(0,1,0),bf=new N(0,0,1),wf={type:"added"},W0={type:"removed"},Er={type:"childadded",child:null},$h={type:"childremoved",child:null},Zh=!0,Jh=!0,Dn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new zn,i=new Ln,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=Jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ja.copy(t):Ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ro,Ja,this.up):Qi.lookAt(Ja,Ro,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wf),Er.child=t,this.dispatchEvent(Er),Er.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),$h.child=t,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh=t}};Dn.DEFAULT_UP=new N(0,1,0);var ni=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,i),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=D0(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Kh(o,r,t+1/3),this.g=Kh(o,r,t),this.b=Kh(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return pe.workingToColorSpace(In.copy(this),t),Math.round(re(In.r*255,0,255))*65536+Math.round(re(In.g*255,0,255))*256+Math.round(re(In.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=yn){pe.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Js),ui.s===0&&(ui.h=Js.h),Js.s===0&&(Js.h=ui.h);let i=Vh(ui.h,Js.h,e),s=Vh(ui.s,Js.s,e),r=Vh(ui.l,Js.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Yt;Yt.NAMES=Fp;var rs=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new N,ji=new N,Qh=new N,ts=new N,Ar=new N,Rr=new N,Sf=new N,jh=new N,tu=new N,eu=new N,nu=new Ee,iu=new Ee,su=new Ee,Vo=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),ji.subVectors(i,e),Qh.subVectors(t,e);let o=di.dot(di),a=di.dot(ji),l=di.dot(Qh),c=ji.dot(ji),h=ji.dot(Qh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,i),su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),ji.subVectors(t,e),di.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),di.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),jh.subVectors(t,i);let l=Ar.dot(jh),c=Rr.dot(jh);if(l<=0&&c<=0)return e.copy(i);tu.subVectors(t,s);let h=Ar.dot(tu),d=Rr.dot(tu);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ar,o);eu.subVectors(t,r);let f=Ar.dot(eu),p=Rr.dot(eu);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Rr,a);let x=h*p-f*d;if(x<=0&&d-h>=0&&f-p>=0)return Sf.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Sf,a);let g=1/(x+y+u);return o=y*g,a=u*g,e.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Co),Qa.subVectors(this.max,Co),Cr.subVectors(t.a,Co),Ir.subVectors(t.b,Co),Pr.subVectors(t.c,Co),!ru(q0,Cr,Ir,Pr,Qa)))return!1;Es.subVectors(Ir,Cr),As.subVectors(Pr,Ir),Ks.subVectors(Cr,Pr);let e=[0,-Es.z,Es.y,0,-As.z,As.y,0,-Ks.z,Ks.y,Es.z,0,-Es.x,As.z,0,-As.x,Ks.z,0,-Ks.x,-Es.y,Es.x,0,-As.y,As.x,0,-Ks.y,Ks.x,0];return ru(e,Cr,Ir,Pr,Qa)?(ja.crossVectors(Es,As),e=[ja.x,ja.y,ja.z],ru(e,Cr,Ir,Pr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Ka=new Bi,Cr=new N,Ir=new N,Pr=new N,Es=new N,As=new N,Ks=new N,Co=new N,Qa=new N,ja=new N,Qs=new N,q0=[1,0,0,0,1,0,0,0,1];function ru(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qs.fromArray(n,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new N,tl=new dt,Y0=0,He=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pp,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?ju(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):N0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):U0(t,this.array)}};var Wr=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},$0=new Bi,Io=new N,ou=new N,ki=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);let e=Io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(ou)),this.expandByPoint(Io.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Z0=0,ti=new me,au=new Dn,Lr=new N,$n=new Bi,Po=new Bi,Li=new N,el=new N,nl=new N,Ne=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I0(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return au.lookAt(t),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,$n.min),nl.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(el.addVectors($n.min,Po.min),nl.addVectors($n.max,Po.max),$n.expandByPoint(el),$n.expandByPoint(nl)):($n.expandByPoint(Po.min),$n.expandByPoint(Po.max))}$n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),Li.add(Lr)),s=Math.max(s,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new He(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new N,l[R]=new N;let h=new N,d=new N,u=new N,f=new dt,p=new dt,y=new dt,x=new N,g=new N;function _(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(U),a[R].add(x),a[A].add(x),a[I].add(x),l[R].add(g),l[A].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,A=w.length;R<A;++R){let I=w[R],U=I.start,P=I.count;for(let G=U,k=Math.min(t.count,U+P);G<k;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new N,S=new N,b=new N,m=new N;function v(R){b.fromBufferAttribute(s,R),m.copy(b);let A=a[R];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),S.crossVectors(m,A);let U=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new He(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lu=new N,J0=new N,K0=new Qt,pi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lu.subVectors(i,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||K0.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q0=0,mi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=io(),this.name="",this.type="Material",this.blending=to,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Lu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new N,cu=new N,il=new N,sl=new N,qr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cu.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(il),a=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cu).addScaledVector(il,u),f}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,y=e.y-o.y,x=e.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),m,v,R,A,I,U,P,G,k,$,W,nt;if(M>=S&&M>=b?(R=l,U=d,k=p,nt=g,l>=0?(m=c,v=h,A=u,I=f,P=y,G=x,$=_,W=w):(m=h,v=c,A=f,I=u,P=x,G=y,$=w,W=_)):S>=b?(R=c,U=u,k=y,nt=_,c>=0?(m=h,v=l,A=f,I=d,P=x,G=p,$=w,W=g):(m=l,v=h,A=d,I=f,P=p,G=x,$=g,W=w)):(R=h,U=f,k=x,nt=w,h>=0?(m=l,v=c,A=d,I=u,P=p,G=y,$=g,W=_):(m=c,v=l,A=u,I=d,P=y,G=p,$=_,W=g)),R===0)return null;let H=m/R,D=v/R,V=1/R,Z=A-H*U,pt=I-D*U,B=P-H*k,j=G-D*k,ot=$-H*nt,gt=W-D*nt,rt=ot*j-gt*B,Tt=Z*gt-pt*ot,kt=B*pt-j*Z;if(s){if(rt<0||Tt<0||kt<0)return null}else if((rt<0||Tt<0||kt<0)&&(rt>0||Tt>0||kt>0))return null;let Pt=rt+Tt+kt;if(Pt===0)return null;let st=V*(rt*U+Tt*k+kt*nt);return(Pt>0?st<0:st>0)?null:this.at(st/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hl=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tf=new me,js=new qr,rl=new ki,Ef=new N,ol=new N,al=new N,ll=new N,Af=new N,Rf=new N,Cf=new N,cl=new dt,hl=new dt,ul=new dt,hu=new Ee,dl=new Ee,If=new N,fl=new N,Ce=class extends Dn{constructor(t=new Ne,e=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){dl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(hu.fromBufferAttribute(o[c],e),a?dl.addScaledVector(hu,d):dl.addScaledVector(hu.sub(i),d))}i.add(dl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(rl.containsPoint(js.origin)===!1&&(js.intersectSphere(rl,Ef)===null||js.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),js.copy(t.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let x=u[p],g=o[x.materialIndex],_=Math.max(x.start,f.start),w=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,S=w;M<S;M+=3){let b=a.getX(M),m=a.getX(M+1),v=a.getX(M+2);s=pl(this,g,t,i,c,h,d,b,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let x=p,g=y;x<g;x+=3){let _=a.getX(x),w=a.getX(x+1),M=a.getX(x+2);s=pl(this,o,t,i,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let x=u[p],g=o[x.materialIndex],_=Math.max(x.start,f.start),w=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=_,S=w;M<S;M+=3){let b=M,m=M+1,v=M+2;s=pl(this,g,t,i,c,h,d,b,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let x=p,g=y;x<g;x+=3){let _=x,w=x+1,M=x+2;s=pl(this,o,t,i,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function j0(n,t,e,i,s,r,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;fl.copy(a),fl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fl);return c<e.near||c>e.far?null:{distance:c,point:fl.clone(),object:n}}function pl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ol),n.getVertexAttribute("position",l,al),n.getVertexAttribute("position",c,ll);let h=j0(n,t,e,i,ol,al,ll,If);if(h){let d=new N;Vo.getBarycoord(If,ol,al,ll,d),s&&(n.getVertexAttribute("uv",a,cl),n.getVertexAttribute("uv",l,hl),n.getVertexAttribute("uv",c,ul),h.uv=new dt().addScaledVector(cl,d.x).addScaledVector(hl,d.y).addScaledVector(ul,d.z)),r&&(n.getVertexAttribute("uv1",a,cl),n.getVertexAttribute("uv1",l,hl),n.getVertexAttribute("uv1",c,ul),h.uv1=new dt().addScaledVector(cl,d.x).addScaledVector(hl,d.y).addScaledVector(ul,d.z)),o&&(n.getVertexAttribute("normal",a,Af),n.getVertexAttribute("normal",l,Rf),n.getVertexAttribute("normal",c,Cf),h.normal=new N().addScaledVector(Af,d.x).addScaledVector(Rf,d.y).addScaledVector(Cf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Vo.getNormal(ol,al,ll,u.normal),h.face=u,h.barycoord=d}return h}var zi=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=qe,h=qe,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new me,Pf=new me,ml=[],Lf=new Bi,tg=new me,Lo=new Ce,Do=new ki,ir=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Lf.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Do.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),t.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Pf.multiplyMatrices(i,Dr),Lo.matrixWorld=Pf,Lo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let l=ml[o];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,no,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new ki,eg=new dt(.5,.5),gl=new N,Is=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],x=r[10],g=r[11],_=r[12],w=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-p,S-_).normalize(),s[1].setComponents(c+o,f+h,g+p,S+_).normalize(),s[2].setComponents(c+a,f+d,g+y,S+w).normalize(),s[3].setComponents(c-a,f-d,g-y,S-w).normalize(),i)s[4].setComponents(l,u,x,M).normalize(),s[5].setComponents(c-l,f-u,g-x,S-M).normalize();else if(s[4].setComponents(c-l,f-u,g-x,S-M).normalize(),e===ei)s[5].setComponents(c+l,f+u,g+x,S+M).normalize();else if(e===zr)s[5].setComponents(l,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=eg.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new me,Vl=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wl=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xl=new N,ql=new N,Nf=new me,No=new qr,xl=new ki,uu=new N,Uf=new N,Yl=class extends Dn{constructor(t=new Ne,e=new Wl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xl.fromBufferAttribute(e,s-1),ql.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xl.distanceTo(ql);t.setAttribute("lineDistance",new ee(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;Nf.copy(s).invert(),No.copy(t.ray).applyMatrix4(Nf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,x=p-1;y<x;y+=c){let g=h.getX(y),_=h.getX(y+1),w=_l(this,t,No,l,g,_,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(p-1),x=h.getX(f),g=_l(this,t,No,l,y,x,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=f,x=p-1;y<x;y+=c){let g=_l(this,t,No,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=_l(this,t,No,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Xl.fromBufferAttribute(a,s),ql.fromBufferAttribute(a,r),e.distanceSqToSegment(Xl,ql,uu,Uf)>i)return;uu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(uu);if(!(c<t.near||c>t.far))return{distance:c,point:Uf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ff=new N,Of=new N,Wo=class extends Yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ff.fromBufferAttribute(e,s),Of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ff.distanceTo(Of);t.setAttribute("lineDistance",new ee(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $l=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new me,yu=new qr,vl=new ki,yl=new N,Xo=class extends Dn{constructor(t=new Ne,e=new $l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;Bf.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Bf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,y=f;p<y;p++){let x=c.getX(p);yl.fromBufferAttribute(d,x),kf(yl,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,y=f;p<y;p++)yl.fromBufferAttribute(d,p),kf(yl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kf(n,t,e,i,s,r,o){let a=yu.distanceSqToPoint(n);if(a<e){let l=new N;yu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends Bn{constructor(t=[],e=as,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yr=class extends Bn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Bn{constructor(t,e,i=vi,s,r,o,a=qe,l=qe,c,h=Fi,d=1){if(h!==Fi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yo=class extends gi{constructor(t,e=vi,i=as,s,r,o=qe,a=qe,l,c=Fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$o=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(y,x,g,_,w,M,S,b,m,v,R){let A=M/m,I=S/v,U=M/2,P=S/2,G=b/2,k=m+1,$=v+1,W=0,nt=0,H=new N;for(let D=0;D<$;D++){let V=D*I-P;for(let Z=0;Z<k;Z++){let pt=Z*A-U;H[y]=pt*_,H[x]=V*w,H[g]=G,c.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(Z/m),d.push(1-D/v),W+=1}}for(let D=0;D<v;D++)for(let V=0;V<m;V++){let Z=u+V+k*D,pt=u+V+k*(D+1),B=u+(V+1)+k*(D+1),j=u+(V+1)+k*D;l.push(Z,pt,j),l.push(pt,B,j),nt+=6}a.addGroup(f,nt,R),f+=nt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gi=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,y=[],x=i/2,g=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function _(){let M=new N,S=new N,b=0,m=(e-t)/i;for(let v=0;v<=r;v++){let R=[],A=v/r,I=A*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,G=P*l+a,k=Math.sin(G),$=Math.cos(G);S.x=I*k,S.y=-A*i+x,S.z=I*$,d.push(S.x,S.y,S.z),M.set(k,m,$).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-A),R.push(p++)}y.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let A=y[R][v],I=y[R+1][v],U=y[R+1][v+1],P=y[R][v+1];(t>0||R!==0)&&(h.push(A,I,P),b+=3),(e>0||R!==r-1)&&(h.push(I,U,P),b+=3)}c.addGroup(g,b,0),g+=b}function w(M){let S=p,b=new dt,m=new N,v=0,R=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,x*A,0),u.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let G=U/s*l+a,k=Math.cos(G),$=Math.sin(G);m.x=R*$,m.y=x*A,m.z=R*k,d.push(m.x,m.y,m.z),u.push(0,A,0),b.x=k*.5+.5,b.y=$*.5*A+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let P=S+U,G=I+U;M===!0?h.push(G,G+1,P):h.push(G+1,G,P),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class n extends Gi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zl=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new N,M=new N,S=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],M),f(e[b+2],S),l(w,M,S,_)}function l(_,w,M,S){let b=S+1,m=[];for(let v=0;v<=b;v++){m[v]=[];let R=_.clone().lerp(M,v/b),A=w.clone().lerp(M,v/b),I=b-v;for(let U=0;U<=I;U++)U===0&&v===b?m[v][U]=R:m[v][U]=R.clone().lerp(A,U/I)}for(let v=0;v<b;v++)for(let R=0;R<2*(b-v)-1;R++){let A=Math.floor(R/2);R%2===0?(u(m[v][A+1]),u(m[v+1][A]),u(m[v][A])):(u(m[v][A+1]),u(m[v+1][A+1]),u(m[v+1][A]))}}function c(_){let w=new N;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let _=new N;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=x(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(M,1-S)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],M=o[_+2],S=o[_+4],b=Math.max(w,M,S),m=Math.min(w,M,S);b>.9&&m<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let _=new N,w=new N,M=new N,S=new N,b=new dt,m=new dt,v=new dt;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(o[A+0],o[A+1]),m.set(o[A+2],o[A+3]),v.set(o[A+4],o[A+5]),S.copy(_).add(w).add(M).divideScalar(3);let I=x(S);y(b,A+0,_,I),y(m,A+2,w,I),y(v,A+4,M,I)}}function y(_,w,M,S){S<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=S/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new me;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jl=class extends $r{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function td(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var zf=new N,Gf=new N,du=new td,fu=new td,pu=new td,sr=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),du.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,y,x),fu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,y,x),pu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,y,x)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),fu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),pu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(du.calc(l),fu.calc(l),pu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ng(n,t){let e=1-n;return e*e*t}function ig(n,t){return 2*(1-n)*n*t}function sg(n,t){return n*n*t}function Fo(n,t,e,i){return ng(n,t)+ig(n,e)+sg(n,i)}function rg(n,t){let e=1-n;return e*e*e*t}function og(n,t){let e=1-n;return 3*e*e*n*t}function ag(n,t){return 3*(1-n)*n*n*t}function lg(n,t){return n*n*n*t}function Oo(n,t,e,i,s){return rg(n,t)+og(n,e)+ag(n,i)+lg(n,s)}var Zo=class extends Zn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends Zn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y),Oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Zn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Zn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(t,s.x,r.x,o.x),Fo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Zn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(t,s.x,r.x,o.x),Fo(t,s.y,r.y,o.y),Fo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Hf(a,l.x,c.x,h.x,d.x),Hf(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:sr,CubicBezierCurve:Zo,CubicBezierCurve3:Kl,EllipseCurve:$r,LineCurve:Jo,LineCurve3:Ql,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Qo,SplineCurve:rr}),tc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jo=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Zo(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new $r(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ps=class extends jo{constructor(t){super(t),this.uuid=io(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new jo().fromJSON(s))}return this}};function cg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Op(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=pg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function Op(n,t,e,i,s){let r;if(s===Tg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Vf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Vf(o/i|0,n[o],n[o+1],r);return r&&Zr(r,r.next)&&(na(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ta(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?ug(n,i,s,r):hg(n)){t.push(l.i,n.i,c.i),na(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dg(or(n),t),ta(n,t,e,i,s,r,2)):o===2&&fg(n,t,e,i,s,r):ta(or(n),t,e,i,s,r,1);break}}}function hg(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Uo(s,a,r,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ug(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),y=Math.max(a,l,c),x=Math.max(h,d,u),g=Mu(f,p,t,e,i),_=Mu(y,x,t,e,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=g&&M&&M.z<=_;){if(w.x>=f&&w.x<=y&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&Uo(a,h,l,d,c,u,w.x,w.y)&&Xe(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&Uo(a,h,l,d,c,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=y&&w.y>=p&&w.y<=x&&w!==s&&w!==o&&Uo(a,h,l,d,c,u,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&Uo(a,h,l,d,c,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function dg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Zr(i,s)&&kp(i,e,e.next,s)&&ea(i,s)&&ea(s,i)&&(t.push(i.i,e.i,s.i),na(e),na(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function fg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bg(o,a)){let l=zp(o,a);o=or(o,o.next),l=or(l,l.next),ta(o,t,e,i,s,r,0),ta(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function pg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Op(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mg(c))}s.sort(mg);for(let r=0;r<s.length;r++)e=gg(s[r],e);return e}function mg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function gg(n,t){let e=xg(n,t);if(!e)return t;let i=zp(e,n);return or(i,i.next),or(e,e.next)}function xg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Zr(n,e))return e;do{if(Zr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ea(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&_g(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function _g(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function vg(n,t,e,i){let s=n;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Mg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Uo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Bp(n,t,e,i,s,r,o,a)}function bg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wg(n,t)&&(ea(n,t)&&ea(t,n)&&Sg(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||Zr(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zr(n,t){return n.x===t.x&&n.y===t.y}function kp(n,t,e,i){let s=bl(Xe(n,t,e)),r=bl(Xe(n,t,i)),o=bl(Xe(e,i,n)),a=bl(Xe(e,i,t));return!!(s!==r&&o!==a||s===0&&Ml(n,e,t)||r===0&&Ml(n,i,t)||o===0&&Ml(e,n,i)||a===0&&Ml(e,t,i))}function Ml(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bl(n){return n>0?1:n<0?-1:0}function wg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ea(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function Sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zp(n,t){let e=bu(n.i,n.x,n.y),i=bu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vf(n,t,e,i){let s=bu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wu=class{static triangulate(t,e,i=2){return cg(t,e,i)}},er=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wf(t),Xf(i,t);let o=t.length;e.forEach(Wf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xf(i,e[l]);let a=wu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ar=class n extends Ne{constructor(t=new Ps([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Eg,w,M=!1,S,b,m,v;if(g){w=g.getSpacedPoints(h),M=!0,u=!1;let K=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,K),b=new N,m=new N,v=new N}u||(x=0,f=0,p=0,y=0);let R=a.extractPoints(c),A=R.shape,I=R.holes;!er.isClockWise(A)&&(A=A.reverse());for(let K=0,ut=I.length;K<ut;K++){let ft=I[K];er.isClockWise(ft)&&(I[K]=ft.reverse())}function P(K){let ft=10000000000000001e-36,Lt=K[0];for(let vt=1;vt<=K.length;vt++){let te=vt%K.length,zt=K[te],ae=zt.x-Lt.x,de=zt.y-Lt.y,be=ae*ae+de*de,O=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Lt.x),Math.abs(Lt.y)),rn=ft*O*O;if(be<=rn){K.splice(te,1),vt--;continue}Lt=zt}}P(A),I.forEach(P);let G=I.length,k=A;for(let K=0;K<G;K++){let ut=I[K];A=A.concat(ut)}function $(K,ut,ft){return ut||qt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ut,ft)}let W=A.length;function nt(K,ut,ft){let Lt,vt,te,zt=K.x-ut.x,ae=K.y-ut.y,de=ft.x-K.x,be=ft.y-K.y,O=zt*zt+ae*ae,rn=zt*be-ae*de;if(Math.abs(rn)>Number.EPSILON){let le=Math.sqrt(O),Le=Math.sqrt(de*de+be*be),xt=ut.x-ae/le,Je=ut.y+zt/le,Wt=ft.x-be/Le,Kt=ft.y+de/Le,C=((Wt-xt)*be-(Kt-Je)*de)/(zt*be-ae*de);Lt=xt+zt*C-K.x,vt=Je+ae*C-K.y;let T=Lt*Lt+vt*vt;if(T<=2)return new dt(Lt,vt);te=Math.sqrt(T/2)}else{let le=!1;zt>Number.EPSILON?de>Number.EPSILON&&(le=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(be)&&(le=!0),le?(Lt=-ae,vt=zt,te=Math.sqrt(O)):(Lt=zt,vt=ae,te=Math.sqrt(O/2))}return new dt(Lt/te,vt/te)}let H=[];for(let K=0,ut=k.length,ft=ut-1,Lt=K+1;K<ut;K++,ft++,Lt++)ft===ut&&(ft=0),Lt===ut&&(Lt=0),H[K]=nt(k[K],k[ft],k[Lt]);let D=[],V,Z=H.concat();for(let K=0,ut=G;K<ut;K++){let ft=I[K];V=[];for(let Lt=0,vt=ft.length,te=vt-1,zt=Lt+1;Lt<vt;Lt++,te++,zt++)te===vt&&(te=0),zt===vt&&(zt=0),V[Lt]=nt(ft[Lt],ft[te],ft[zt]);D.push(V),Z=Z.concat(V)}let pt;if(x===0)pt=er.triangulateShape(k,I);else{let K=[],ut=[];for(let ft=0;ft<x;ft++){let Lt=ft/x,vt=f*Math.cos(Lt*Math.PI/2),te=p*Math.sin(Lt*Math.PI/2)+y;for(let zt=0,ae=k.length;zt<ae;zt++){let de=$(k[zt],H[zt],te);Tt(de.x,de.y,-vt),Lt===0&&K.push(de)}for(let zt=0,ae=G;zt<ae;zt++){let de=I[zt];V=D[zt];let be=[];for(let O=0,rn=de.length;O<rn;O++){let le=$(de[O],V[O],te);Tt(le.x,le.y,-vt),Lt===0&&be.push(le)}Lt===0&&ut.push(be)}}pt=er.triangulateShape(K,ut)}let B=pt.length,j=p+y;for(let K=0;K<W;K++){let ut=u?$(A[K],Z[K],j):A[K];M?(m.copy(S.normals[0]).multiplyScalar(ut.x),b.copy(S.binormals[0]).multiplyScalar(ut.y),v.copy(w[0]).add(m).add(b),Tt(v.x,v.y,v.z)):Tt(ut.x,ut.y,0)}for(let K=1;K<=h;K++)for(let ut=0;ut<W;ut++){let ft=u?$(A[ut],Z[ut],j):A[ut];M?(m.copy(S.normals[K]).multiplyScalar(ft.x),b.copy(S.binormals[K]).multiplyScalar(ft.y),v.copy(w[K]).add(m).add(b),Tt(v.x,v.y,v.z)):Tt(ft.x,ft.y,d/h*K)}for(let K=x-1;K>=0;K--){let ut=K/x,ft=f*Math.cos(ut*Math.PI/2),Lt=p*Math.sin(ut*Math.PI/2)+y;for(let vt=0,te=k.length;vt<te;vt++){let zt=$(k[vt],H[vt],Lt);Tt(zt.x,zt.y,d+ft)}for(let vt=0,te=I.length;vt<te;vt++){let zt=I[vt];V=D[vt];for(let ae=0,de=zt.length;ae<de;ae++){let be=$(zt[ae],V[ae],Lt);M?Tt(be.x,be.y+w[h-1].y,w[h-1].x+ft):Tt(be.x,be.y,d+ft)}}}ot(),gt();function ot(){let K=s.length/3;if(u){let ut=0,ft=W*ut;for(let Lt=0;Lt<B;Lt++){let vt=pt[Lt];kt(vt[2]+ft,vt[1]+ft,vt[0]+ft)}ut=h+x*2,ft=W*ut;for(let Lt=0;Lt<B;Lt++){let vt=pt[Lt];kt(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let ut=0;ut<B;ut++){let ft=pt[ut];kt(ft[2],ft[1],ft[0])}for(let ut=0;ut<B;ut++){let ft=pt[ut];kt(ft[0]+W*h,ft[1]+W*h,ft[2]+W*h)}}i.addGroup(K,s.length/3-K,0)}function gt(){let K=s.length/3,ut=0;rt(k,ut),ut+=k.length;for(let ft=0,Lt=I.length;ft<Lt;ft++){let vt=I[ft];rt(vt,ut),ut+=vt.length}i.addGroup(K,s.length/3-K,1)}function rt(K,ut){let ft=K.length;for(;--ft>=0;){let Lt=ft,vt=ft-1;vt<0&&(vt=K.length-1);for(let te=0,zt=h+x*2;te<zt;te++){let ae=W*te,de=W*(te+1),be=ut+Lt+ae,O=ut+vt+ae,rn=ut+vt+de,le=ut+Lt+de;Pt(be,O,rn,le)}}}function Tt(K,ut,ft){l.push(K),l.push(ut),l.push(ft)}function kt(K,ut,ft){st(K),st(ut),st(ft);let Lt=s.length/3,vt=_.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);Dt(vt[0]),Dt(vt[1]),Dt(vt[2])}function Pt(K,ut,ft,Lt){st(K),st(ut),st(Lt),st(ut),st(ft),st(Lt);let vt=s.length/3,te=_.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Dt(te[0]),Dt(te[1]),Dt(te[3]),Dt(te[1]),Dt(te[2]),Dt(te[3])}function st(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Dt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ag(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new n(i,t.options)}},Eg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-d),new dt(u,1-p),new dt(y,1-g)]:[new dt(a,1-l),new dt(h,1-d),new dt(f,1-p),new dt(x,1-g)]}};function Ag(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class n extends Zl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Jr=class n extends Ne{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new N,u=new dt,f=new N,p=new N,y=new N,x=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-x,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-x,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let _=0;_<=e;_++){let w=i+_*h*s,M=Math.sin(w),S=Math.cos(w);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*S,o.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),a.push(u.x,u.y);let m=l[3*b+0]*M,v=l[3*b+1],R=l[3*b+0]*S;c.push(m,v,R)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let M=w+_*t.length,S=M,b=M+t.length,m=M+t.length+1,v=M+1;r.push(S,b,v),r.push(m,v,b)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bn=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],y=[],x=[];for(let g=0;g<h;g++){let _=g*u-o;for(let w=0;w<c;w++){let M=w*d-r;p.push(M,-_,0),y.push(0,0,1),x.push(w/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;f.push(w,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hi=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,u=new N,f=[],p=[],y=[],x=[];for(let g=0;g<=i;g++){let _=[],w=g/i,M=o+w*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),m=0;g===0&&o===0?m=.5/e:g===i&&l===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let R=v/e,A=s+R*r;d.x=-b*Math.cos(A),d.y=S,d.z=b*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),x.push(R+m,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let w=h[g][_+1],M=h[g][_],S=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&f.push(w,M,b),(g!==i-1||l<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _i=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,p=new N;for(let y=0;y<=i;y++){let x=o+y/i*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(x))*Math.cos(_),f.y=(t+e*Math.cos(x))*Math.sin(_),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,_=(s+1)*(y-1)+x-1,w=(s+1)*(y-1)+x,M=(s+1)*y+x;l.push(g,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sa=class n extends Ne{constructor(t=new Qo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new dt,h=new N,d=[],u=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function y(){for(let w=0;w<e;w++)x(w);x(r===!1?e:0),_(),g()}function x(w){h=t.getPointAt(w/e,h);let M=o.normals[w],S=o.binormals[w];for(let b=0;b<=s;b++){let m=b/s*Math.PI*2,v=Math.sin(m),R=-Math.cos(m);l.x=R*M.x+v*S.x,l.y=R*M.y+v*S.y,l.z=R*M.z+v*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let S=(s+1)*(w-1)+(M-1),b=(s+1)*w+(M-1),m=(s+1)*w+M,v=(s+1)*(w-1)+M;p.push(S,b,v),p.push(b,m,v)}}function _(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qf(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=fr(n[e]);for(let s in i)t[s]=i[s]}return t}function qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ed(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Gp={clone:fr,merge:Un},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ra=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-i;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,l=2*i-e;break;case vu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),y=p*p,x=y*p,g=-u*x+2*u*y-u*p,_=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*p+1,w=(-1-f)*x+(1.5+f)*y+.5*p,M=f*x-f*y;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+w*o[l+S]+M*o[d+S];return r}},rc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},oc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Ls{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),y=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let y=o[c+p],x=o[l+p],g=f*u+p*2,_=d[g],w=d[g+1],M=t*u+p*2,S=h[M],b=h[M+1],m=Lg(i,e,_,S,s);r[p]=Hp(m,y,w,b,x)}return r}};function Hp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Pg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Lg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Hp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Pg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wl(t.settings)&&(i.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wl(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wl(this.settings)&&($f(this.settings.inTangents,t),$f(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&L0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $f(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ol;var Ds=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Bo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};lc.prototype.ValueTypeName="color";var cc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="number";var hc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Bo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new me,Zf=new N,Jf=new N,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zf),Jf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new N,Tl=new Ln,Di=new N,ca=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,Tl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Tl,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sl,Tl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Tl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new N,Kf=new dt,Qf=new dt,Pn=class extends ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Kf,Qf),e.subVectors(Qf,Kf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Su=class extends la{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lr=class extends ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tu=class extends la{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var da=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ur=-90,Fr=1,Qr=class extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pc=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",Dg=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",Ng="[^"+nd.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",id),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),kg=new RegExp("^"+Ug+Fg+Og+Bg+"$"),zg=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],Eu=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(i)||El.includes(e.objectIndex)||El.includes(s)||El.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Eu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var is=Gg();function Gg(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hg(n){Math.abs(n)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),n=re(n,-65504,65504),is.floatView[0]=n;let t=is.uint32View[0],e=t>>23&511;return is.baseTable[e]+((t&8388607)>>is.shiftTable[e])}function Vg(n){let t=n>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[t]+(n&1023)]+is.exponentTable[t],is.floatView[0]}var fa=class{static toHalfFloat(t){return Hg(t)}static fromHalfFloat(t){return Vg(t)}};function sd(n,t,e,i){let s=Wg(i);switch(e){case qu:return n*t;case no:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Os:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case Yu:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(t,8)/4;case wc:case Tc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case Rc:case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:case Ma:case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case $c:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ba:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(n){switch(n){case Sn:case Hu:return{byteLength:1,components:1};case eo:case Vu:case Gn:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case vi:case xc:case Tn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qg(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],x=u[p];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let x=u[p];n.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ANISOTROPY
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Jx=`uniform sampler2D dfgLUT;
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
}`,Kx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:jg,alphahash_pars_fragment:tx,alphamap_fragment:ex,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:dx,bumpmap_pars_fragment:fx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:xx,color_fragment:_x,color_pars_fragment:vx,color_pars_vertex:yx,color_vertex:Mx,common:bx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Tx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Ax,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Ix,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Ux,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:zx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:$x,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Kx,lights_fragment_maps:Qx,lights_fragment_end:jx,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:__,normal_pars_vertex:v_,normal_vertex:y_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:T_,opaque_fragment:E_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:U_,shadowmap_vertex:F_,shadowmask_pars_fragment:O_,skinbase_vertex:B_,skinning_pars_vertex:k_,skinning_vertex:z_,skinnormal_vertex:G_,specularmap_fragment:H_,specularmap_pars_fragment:V_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:Y_,uv_pars_fragment:$_,uv_pars_vertex:Z_,uv_vertex:J_,worldpos_vertex:K_,background_vert:Q_,background_frag:j_,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:ov,distance_frag:av,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:dv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:_v,meshnormal_frag:vv,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:wv,meshtoon_vert:Sv,meshtoon_frag:Tv,points_vert:Ev,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Iv,sprite_frag:Pv},Ea=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:hr});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=ln),new Qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Ce(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===as||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ih(n,t,e){return new Ea(n,{minFilter:ls,generateMipmaps:t,type:Gn,colorSpace:nr,depthBuffer:e})}function oo(n,t,e){return new mn({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:wn,blending:hr,depthTest:!1,depthWrite:!1})}function Wp(n){return oo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(n){return oo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lv=256,qp=256,Dv=512,ad=class{constructor(t){this._cubeMapGenerator=new nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(jc(6/r),16),Lv),a=Math.min(2*o,qp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ih(o,!1,!1),i.texture.minFilter=ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===as||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jc(s),qp),Dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nv(){return oo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Xi={basic:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Un([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Un([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Un([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Un([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Un([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Un([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Un([Ct.common,Ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Un([Ct.lights,Ct.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Xi.physical={uniforms:Un([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var th={r:0,b:0,g:0},Uv=new me,dm=new Qt;dm.set(-1,0,0,0,1,0,0,0,1);function Fv(n,t,e,i,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let m=b.mapping;(m===as||m===Fs||m===ma||m===ga)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(S):b=t.get(b)}return b}function x(S){let b=S.background,m=f.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(S,m));let v=S.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==v){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ad(n)),m.renderTarget=p.fromTexture(b,v,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(S){let b=!1,m=y(S);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,b){let m=y(b);m&&m.isCubeTexture?(c===void 0&&(c=new Ce(new Mn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:fr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dm),c.material.toneMapped=pe.getTransfer(m.colorSpace)!==Re,(h!==m||d!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ce(new bn(2,2),new mn({name:"BackgroundMaterial",uniforms:fr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(m.colorSpace)!==Re,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,b){S.getRGB(th,ed(n)),e.buffers.color.setClear(th.r,th.g,th.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,w(o,a)},render:g,addToRenderList:_,dispose:M}}function Ov(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,U,P,G,k){let $=!1,W=d(I,G,P,U);r!==W&&(r=W,c(r.object)),$=f(I,G,P,k),$&&p(I,G,P,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(I,U,P,G),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,U,P,G){let k=G.wireframe===!0,$=i[U.id];$===void 0&&($={},i[U.id]=$);let W=I.isInstancedMesh===!0?I.id:0,nt=$[W];nt===void 0&&(nt={},$[W]=nt);let H=nt[P.id];H===void 0&&(H={},nt[P.id]=H);let D=H[k];return D===void 0&&(D=u(l()),H[k]=D),D}function u(I){let U=[],P=[],G=[];for(let k=0;k<e;k++)U[k]=0,P[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,U,P,G){let k=r.attributes,$=U.attributes,W=0,nt=P.getAttributes();for(let H in nt)if(nt[H].location>=0){let V=k[H],Z=$[H];if(Z===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(I,U,P,G){let k={},$=U.attributes,W=0,nt=P.getAttributes();for(let H in nt)if(nt[H].location>=0){let V=$[H];V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));let Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),k[H]=Z,W++}r.attributes=k,r.attributesNum=W,r.index=G}function y(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function x(I){g(I,0)}function g(I,U){let P=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;P[I]=1,G[I]===0&&(n.enableVertexAttribArray(I),G[I]=1),k[I]!==U&&(n.vertexAttribDivisor(I,U),k[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let P=0,G=U.length;P<G;P++)U[P]!==I[P]&&(n.disableVertexAttribArray(P),U[P]=0)}function w(I,U,P,G,k,$,W){W===!0?n.vertexAttribIPointer(I,U,P,k,$):n.vertexAttribPointer(I,U,P,G,k,$)}function M(I,U,P,G){y();let k=G.attributes,$=P.getAttributes(),W=U.defaultAttributeValues;for(let nt in $){let H=$[nt];if(H.location>=0){let D=k[nt];if(D===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(D=I.instanceColor)),D!==void 0){let V=D.normalized,Z=D.itemSize,pt=t.get(D);if(pt===void 0)continue;let B=pt.buffer,j=pt.type,ot=pt.bytesPerElement,gt=j===n.INT||j===n.UNSIGNED_INT||D.gpuType===xc;if(D.isInterleavedBufferAttribute){let rt=D.data,Tt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,kt=D.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)g(H.location+Pt,rt.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)x(H.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Pt=0;Pt<H.locationSize;Pt++)w(H.location+Pt,Z/H.locationSize,j,V,Tt*ot,(kt+Z/H.locationSize*Pt)*ot,gt)}else{if(D.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)g(H.location+rt,D.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let rt=0;rt<H.locationSize;rt++)x(H.location+rt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let rt=0;rt<H.locationSize;rt++)w(H.location+rt,Z/H.locationSize,j,V,Z*ot,Z/H.locationSize*rt*ot,gt)}}else if(W!==void 0){let V=W[nt];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(H.location,V);break;case 3:n.vertexAttrib3fv(H.location,V);break;case 4:n.vertexAttrib4fv(H.location,V);break;default:n.vertexAttrib1fv(H.location,V)}}}}_()}function S(){R();for(let I in i){let U=i[I];for(let P in U){let G=U[P];for(let k in G){let $=G[k];for(let W in $)h($[W].object),delete $[W];delete G[k]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let P in U){let G=U[P];for(let k in G){let $=G[k];for(let W in $)h($[W].object),delete $[W];delete G[k]}}delete i[I.id]}function m(I){for(let U in i){let P=i[U];for(let G in P){let k=P[G];if(k[I.id]===void 0)continue;let $=k[I.id];for(let W in $)h($[W].object),delete $[W];delete k[I.id]}}}function v(I){for(let U in i){let P=i[U],G=I.isInstancedMesh===!0?I.id:0,k=P[G];if(k!==void 0){for(let $ in k){let W=k[$];for(let nt in W)h(W[nt].object),delete W[nt];delete k[$]}delete P[G],Object.keys(P).length===0&&delete i[U]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function Bv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==yi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Sn&&m!==Tn&&!v&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:b}}function zv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let _=r?0:i,w=_*4,M=g.clippingState||null;l.value=M,M=h(p,u,w,f);for(let S=0;S!==w;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,p!==!0||x===null){let g=f+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let w=0,M=f;w!==y;++w,M+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Yp=256,Gv=3,Hv=20,fm=256,pm=16,Vv=3,Wv=new N,Xv=new Yt,ro=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Wv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Xv));let x=new Qr(i,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,jc(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Fs?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ih(t,!1,!1),i=Math.log2(t)-Gv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=Yv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Vv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(fm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function qv(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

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
	`)}function Yv(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function $v(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hv}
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
	`)}function Zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ma||f===ga)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Ea(p.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ma||f===ga,y=f===as||f===Fs;if(p||y){let x=e.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ro(n)),x=p?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ro(n)),x=p?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,f){return f===ma?u.mapping=as:f===ga&&(u.mapping=Fs),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ui("WebGLRenderer: "+i+" extension not supported."),s}}}function Kv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)t.update(y[x],n.ARRAY_BUFFER)}function d(p){let y=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let _=y!==null?y.count:x.count-1,w=x.count>=65535?Xr:Wr,M=new w(Math.ceil(_/3)*6,1),S=M.array;if(y!==null){let m=y.array;g=y.version;for(let v=0,R=0;v<_;v+=3){let A=m[v+0],I=m[v+1],U=m[v+2];S[R++]=A,S[R++]=I,S[R++]=I,S[R++]=U,S[R++]=U,S[R++]=A}}else{g=x.version;for(let m=0,v=0;m<_;m+=3){let R=m+0,A=m+1,I=m+2;S[v++]=R,S[v++]=A,S[v++]=A,S[v++]=I,S[v++]=I,S[v++]=R}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Qv(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let x=0;x<f;x++)y+=u[x];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ty(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let R=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*d),m=new Go(b,M,S,d);m.type=Tn,m.needsUpdate=!0;let v=w*4;for(let A=0;A<d;A++){let I=x[A],U=g[A],P=_[A],G=M*S*4*A;for(let k=0;k<I.count;k++){let $=k*v;f===!0&&(s.fromBufferAttribute(I,k),b[G+$+0]=s.x,b[G+$+1]=s.y,b[G+$+2]=s.z,b[G+$+3]=0),p===!0&&(s.fromBufferAttribute(U,k),b[G+$+4]=s.x,b[G+$+5]=s.y,b[G+$+6]=s.z,b[G+$+7]=0),y===!0&&(s.fromBufferAttribute(P,k),b[G+$+8]=s.x,b[G+$+9]=s.y,b[G+$+10]=s.z,b[G+$+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new dt(M,S)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ey(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ny={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function iy(n,t,e,i,s,r){let o=new kn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ne;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(h,d),f=new lr(-1,1,1,-1,0,1),p=null,y=null,x=!1,g,_=null,w=[],M=!1,S=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let v=0;v<w.length;v++){let R=w[v];R.setSize&&R.setSize(b,m)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let m=o.width,v=o.height;w.length>0&&a===null&&(a=new kn(m,v,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(m,v,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new gi(m,v),r===!0&&(c.format=Vi,c.type=dr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let I=w[A];I.setSize&&I.setSize(m,v),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,m){if(x||b.toneMapping===ii&&w.length===0)return!1;if(_=m,m!==null){let v=m.width,R=m.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,x=!0;let m=performance.now(),v=(m-S)/1e3;S=m;let R=o,A=a;for(let I=0;I<w.length;I++){let U=w[I];U.enabled!==!1&&(U.render(b,A,R,v),U.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,d.defines={},pe.getTransfer(p)===Re&&(d.defines.SRGB_TRANSFER="");let I=ny[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(u,f),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var mm=new Bn,gm=new gi(1,1),xm=new Yo(1),_m=new Go,vm=new Gl,ym=new qo,$p=[],Zp=[],Jp=new Float32Array(16),Kp=new Float32Array(9),Qp=new Float32Array(4);function ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$p[s];if(r===void 0&&(r=new Float32Array(s),$p[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rh(n,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),fn(e,i)}}function cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;Kp.set(i),n.uniformMatrix3fv(this.addr,!1,Kp),fn(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;Jp.set(i),n.uniformMatrix4fv(this.addr,!1,Jp),fn(e,i)}}function uy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function my(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function oh(n){return n.version===0&&(n.compareFunction=Ju,n.needsUpdate=!0),n}function vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(gm):r=mm,e.setTexture2D(t||r,s)}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vm,s)}function My(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh(xm):r=ym,e.setTextureCube(t||r,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_m,s)}function wy(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return by}}function Sy(n,t){n.uniform1fv(this.addr,t)}function Ty(n,t){let e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function Ey(n,t){let e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function Ay(n,t){let e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function Ry(n,t){let e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cy(n,t){let e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iy(n,t){let e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Py(n,t){n.uniform1iv(this.addr,t)}function Ly(n,t){n.uniform2iv(this.addr,t)}function Dy(n,t){n.uniform3iv(this.addr,t)}function Ny(n,t){n.uniform4iv(this.addr,t)}function Uy(n,t){n.uniform1uiv(this.addr,t)}function Fy(n,t){n.uniform2uiv(this.addr,t)}function Oy(n,t){n.uniform3uiv(this.addr,t)}function By(n,t){n.uniform4uiv(this.addr,t)}function ky(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oh(gm):o=mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zy(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function Gy(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oh(xm):o=ym;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hy(n,t,e){let i=this.cache,s=t.length,r=rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_m,r[o])}function Vy(n){switch(n){case 5126:return Sy;case 35664:return Ty;case 35665:return Ey;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Iy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Hy}}var ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rd=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function Wy(n,t,e){let i=n.name,s=i.length;for(rd.lastIndex=0;;){let r=rd.exec(i),o=rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jp(e,c===void 0?new ld(a,n,t):new cd(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new hd(a),jp(e,d)),e=d}}}var so=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xy=37297,qy=0;function Yy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var em=new Qt;function $y(n){pe._getMatrix(em,pe.workingColorSpace,n);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case ko:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yy(n.getShaderSource(t),a)}else return r}function Zy(n,t){let e=$y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jy={[Du]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[Fu]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function Ky(n,t){let e=Jy[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new N;function Qy(){pe.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function t1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ta(n){return n!==""}function im(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(n1,i1)}function i1(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ud(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(n){return n.replace(s1,r1)}function r1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var o1={[cr]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function a1(n){return o1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l1={[Fs]:"ENVMAP_MODE_REFRACTION"};function c1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[mc]:"ENVMAP_BLENDING_MULTIPLY",[yp]:"ENVMAP_BLENDING_MIX",[Mp]:"ENVMAP_BLENDING_ADD"};function u1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h1[n.combine]||"ENVMAP_BLENDING_NONE"}function d1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c1(e),d=u1(e),u=jy(e),f=t1(r),p=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),x.length>0&&(x+=`
`)):(y=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),x=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?oe.tonemapping_pars_fragment:"",e.toneMapping!==ii?Ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Zy("linearToOutputTexel",e.outputColorSpace),Qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=ud(o),o=im(o,e),o=sm(o,e),a=ud(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+y+o,w=g+x+a,M=tm(s,s.VERTEX_SHADER,_),S=tm(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",G=I.trim(),k=U.trim(),$=P.trim(),W=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,S);else{let H=nm(s,M,"vertex"),D=nm(s,S,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+H+`
`+D)}else G!==""?Ht("WebGLProgram: Program Info Log:",G):(k===""||$==="")&&(nt=!1);nt&&(A.diagnostics={runnable:W,programLog:G,vertexShader:{log:k,prefix:y},fragmentShader:{log:$,prefix:x}})}s.deleteShader(M),s.deleteShader(S),m=new so(s,p),v=e1(s,p)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Xy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var f1=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fd(t),e.set(t,i)),i}},fd=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function p1(n){return n===Os||n===Ma||n===ba}function m1(n,t,e,i,s,r){let o=new Ho,a=new dd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,v,R,A,I,U){let P=A.fog,G=I.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=t.get(m.envMap||k,$),nt=u[m.type],H=i.precision;m.precision!==null&&(H=i.getMaxPrecision(m.precision),H!==m.precision&&Ht("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let D=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,V=D!==void 0?D.length:0,Z=0;G.morphAttributes.position!==void 0&&(Z=1),G.morphAttributes.normal!==void 0&&(Z=2),G.morphAttributes.color!==void 0&&(Z=3);let pt,B,j,ot;if(nt){let At=Xi[nt];pt=At.vertexShader,B=At.fragmentShader}else{pt=m.vertexShader,B=m.fragmentShader;let At=a.getVertexShaderStage(m),se=a.getFragmentShaderStage(m);a.update(m,At,se),j=At.id,ot=se.id}let gt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Tt=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Pt=!!m.map,st=!!m.matcap,Dt=!!W,K=Dt&&W.isPMREMTexture===!0,ut=!!m.aoMap,ft=!!m.lightMap,Lt=!!m.bumpMap&&m.wireframe===!1,vt=!!m.normalMap,te=!!m.displacementMap,zt=!!m.emissiveMap,ae=!!m.metalnessMap,de=!!m.roughnessMap,be=m.anisotropy>0,O=m.clearcoat>0,rn=m.diffuseRoughness>0,le=m.dispersion>0,Le=m.retroreflectivity>0,xt=m.iridescence>0,Je=m.sheen>0,Wt=m.transmission>0,Kt=be&&!!m.anisotropyMap,C=O&&!!m.clearcoatMap,T=O&&!!m.clearcoatNormalMap,X=O&&!!m.clearcoatRoughnessMap,at=rn&&!!m.diffuseRoughnessMap,it=xt&&!!m.iridescenceMap,_t=xt&&!!m.iridescenceThicknessMap,Mt=Je&&!!m.sheenColorMap,tt=Je&&!!m.sheenRoughnessMap,et=!!m.specularMap,yt=!!m.specularColorMap,Nt=!!m.specularIntensityMap,L=Wt&&!!m.transmissionMap,Q=Wt&&!!m.thicknessMap,lt=!!m.gradientMap,mt=!!m.alphaMap,St=m.alphaTest>0,Et=!!m.alphaHash,Zt=!!m.extensions,ct=ii;m.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let ie=K?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Bt={shaderID:nt,shaderType:m.type,shaderName:m.name,vertexShader:pt,fragmentShader:B,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&I.instanceColor!==null,instancingMorph:Tt&&I.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:st,envMap:Dt,envMapMode:Dt&&W.mapping,envMapPMREM:K,envMapMaxLod:K?ie.length-1:null,envMapSize:K?ie[0].width:null,aoMap:ut,lightMap:ft,bumpMap:Lt,normalMap:vt,displacementMap:te,emissiveMap:zt,normalMapObjectSpace:vt&&m.normalMapType===Sp,normalMapTangentSpace:vt&&m.normalMapType===wa,packedNormalMap:vt&&m.normalMapType===wa&&p1(m.normalMap.format),metalnessMap:ae,roughnessMap:de,anisotropy:be,anisotropyMap:Kt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:rn,diffuseRoughnessMap:at,dispersion:le,retroreflection:Le,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:_t,sheen:Je,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:yt,specularIntensityMap:Nt,transmission:Wt,transmissionMap:L,thicknessMap:Q,gradientMap:lt,opaque:m.transparent===!1&&m.blending===to&&m.alphaToCoverage===!1,alphaMap:mt,alphaTest:St,alphaHash:Et,combine:m.combine,mapUv:Pt&&f(m.map.channel),aoMapUv:ut&&f(m.aoMap.channel),lightMapUv:ft&&f(m.lightMap.channel),bumpMapUv:Lt&&f(m.bumpMap.channel),normalMapUv:vt&&f(m.normalMap.channel),displacementMapUv:te&&f(m.displacementMap.channel),emissiveMapUv:zt&&f(m.emissiveMap.channel),metalnessMapUv:ae&&f(m.metalnessMap.channel),roughnessMapUv:de&&f(m.roughnessMap.channel),anisotropyMapUv:Kt&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(m.sheenRoughnessMap.channel),specularMapUv:et&&f(m.specularMap.channel),specularColorMapUv:yt&&f(m.specularColorMap.channel),specularIntensityMapUv:Nt&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:mt&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(vt||be),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Pt||mt),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&vt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&pe.getTransfer(m.map.colorSpace)===Re,decodeVideoTextureEmissive:zt&&m.emissiveMap.isVideoTexture===!0&&pe.getTransfer(m.emissiveMap.colorSpace)===Re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nn,flipSided:m.side===wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&m.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)v.push(R),v.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(x(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function x(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let v=u[m.type],R;if(v){let A=Xi[v];R=Gp.clone(A.uniforms)}else R=m.uniforms;return R}function w(m,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new d1(n,v,m,s),c.push(R),h.set(v,R)),R}function M(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function S(m){a.remove(m)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function g1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function am(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,y,x,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=o(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=x,_.group=g),t++,_}function l(u,f,p,y,x,g,_){_.reversedDepth===!0&&(x=-x);let w=a(u,f,p,y,x,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,y,x,g){let _=a(u,f,p,y,x,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||x1),i.length>1&&i.sort(f||am),s.length>1&&s.sort(f||am)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function _1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new lm,n.set(i,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function v1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Yt};break;case"SpotLight":e={position:new N,direction:new N,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function y1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M1=0;function b1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w1(n){let t=new v1,e=y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new me,o=new me;function a(c){let h=0,d=0,u=0,f=0,p=0,y=0,x=0,g=0,_=0,w=0,M=0,S=0,b=0,m=0,v=0,R=0;c.sort(b1);for(let I=0,U=c.length;I<U;I++){let P=c[I],G=P.color,k=P.intensity,$=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Os?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*k,d+=G.g*k,u+=G.b*k;else if(P.isSunLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=D,i.sunShadowMap[p]=W;let V=H.getViewportCount();for(let Z=0;Z<V;Z++)i.sunShadowMatrix[y+Z]=H.getMatrix(Z),i.sunShadowCascade[y+Z]=H._cascadeData[Z];y+=V,p++}i.sun[f]=nt,f++}else if(P.isDirectionalLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.directionalShadow[x]=D,i.directionalShadowMap[x]=W,i.directionalShadowMatrix[x]=P.shadow.matrix,S++}i.directional[x]=nt,x++}else if(P.isSpotLight){let nt=t.get(P);nt.position.setFromMatrixPosition(P.matrixWorld),nt.color.copy(G).multiplyScalar(k),nt.distance=$,nt.coneCos=Math.cos(P.angle),nt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),nt.decay=P.decay,i.spot[_]=nt;let H=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,H.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[_]=H.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=W,m++}_++}else if(P.isRectAreaLight){let nt=t.get(P);nt.color.copy(G).multiplyScalar(k),nt.halfWidth.set(P.width*.5,0,0),nt.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=nt,w++}else if(P.isPointLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),nt.distance=P.distance,nt.decay=P.decay,P.castShadow){let H=P.shadow,D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,D.shadowCameraNear=H.camera.near,D.shadowCameraFar=H.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=nt,g++}else if(P.isHemisphereLight){let nt=t.get(P);nt.skyColor.copy(P.color).multiplyScalar(k),nt.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=nt,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==x||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==m||A.numSpotMaps!==v)&&(i.sun.length=f,i.directional.length=x,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=x,A.pointLength=g,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=m,A.numSpotMaps=v,i.version=M1++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,x=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function cm(n){let t=new w1(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function S1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(n),t.set(s,[a])):r>=o.length?(a=new cm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,A1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],R1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],hm=new me,Sa=new N,od=new N;function C1(n,t,e){let i=new Is,s=new dt,r=new dt,o=new Ee,a=new nc,l=new ic,c={},h=e.maxTextureSize,d={[Us]:wn,[wn]:Us,[Nn]:Nn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:T1,fragmentShader:E1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(b,m,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===ep&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(hr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=b.length;G<k;G++){let $=b[G],W=$.shadow;if(W===void 0){Ht("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let nt=W.getFrameExtents();s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=H,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===jr){if($.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new kn(s.x,s.y,{format:Os,type:Gn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new gi(s.x,s.y,Tn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Fi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qe,W.map.depthTexture.magFilter=qe}else $.isPointLight?(W.map=new Ea(s.x),W.map.depthTexture=new Yo(s.x,vi)):(W.map=new kn(s.x,s.y),W.map.depthTexture=new gi(s.x,s.y,vi)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Fi,this.type===cr?(W.map.depthTexture.compareFunction=H?Zu:$u,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=qe,W.map.depthTexture.magFilter=qe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let D=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,v);let V=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let Z=0;Z<D;Z++){let pt=W.getCamera(Z);if($.isPointLight){let B=W.camera,j=W.matrix,ot=$.distance||B.far;ot!==B.far&&(B.far=ot,B.updateProjectionMatrix()),Sa.setFromMatrixPosition($.matrixWorld),B.position.copy(Sa),od.copy(B.position),od.add(A1[Z]),B.up.copy(R1[Z]),B.lookAt(od),B.updateMatrixWorld(),j.makeTranslation(-Sa.x,-Sa.y,-Sa.z),hm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),W._frustum.setFromProjectionMatrix(hm,B.coordinateSystem,B.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(W.map),n.clear());let B=W.getViewport(Z);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),U.viewport(o)}i=W.getFrustum(Z),M(m,v,pt,$,V,this.type)}W.isPointLightShadow!==!0&&this.type===jr&&_(W,v),W.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(R,A,I)};function _(b,m){let v=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new kn(s.x,s.y,{format:Os,type:Gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(m,null,v,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(m,null,v,f,y,null)}function w(b,m,v,R){let A=null,I=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=A.uuid,P=m.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let k=G[P];k===void 0&&(k=A.clone(),G[P]=k,m.addEventListener("dispose",S)),A=k}if(A.visible=m.visible,A.wireframe=m.wireframe,R===jr?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:d[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=v}return A}function M(b,m,v,R,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===jr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let G=t.update(b),k=b.material;if(Array.isArray(k)){let $=G.groups;for(let W=0,nt=$.length;W<nt;W++){let H=$[W],D=k[H.materialIndex];if(D&&D.visible){let V=w(b,D,R,I);b.onBeforeShadow(n,b,m,v,G,V,H),n.renderBufferDirect(v,null,G,V,b,H),b.onAfterShadow(n,b,m,v,G,V,H)}}}else if(k.visible){let $=w(b,k,R,I);b.onBeforeShadow(n,b,m,v,G,$,null),n.renderBufferDirect(v,null,G,$,b,null),b.onAfterShadow(n,b,m,v,G,$,null)}}let P=b.children;for(let G=0,k=P.length;G<k;G++)M(P[G],m,v,R,A,I)}function S(b){b.target.removeEventListener("dispose",S);for(let v in c){let R=c[v],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function I1(n,t){function e(){let L=!1,Q=new Ee,lt=null,mt=new Ee(0,0,0,0);return{setMask:function(St){lt!==St&&!L&&(n.colorMask(St,St,St,St),lt=St)},setLocked:function(St){L=St},setClear:function(St,Et,Zt,ct,ie){ie===!0&&(St*=ct,Et*=ct,Zt*=ct),Q.set(St,Et,Zt,ct),mt.equals(Q)===!1&&(n.clearColor(St,Et,Zt,ct),mt.copy(Q))},reset:function(){L=!1,lt=null,mt.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,lt=null,mt=null,St=null;return{setReversed:function(Et){if(Q!==Et){let Zt=t.get("EXT_clip_control");Et?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Q=Et;let ct=St;St=null,this.setClear(ct)}},getReversed:function(){return Q},setTest:function(Et){Et?rt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!L&&(n.depthMask(Et),lt=Et)},setFunc:function(Et){if(Q&&(Et=Up[Et]),mt!==Et){switch(Et){case Cl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=Et}},setLocked:function(Et){L=Et},setClear:function(Et){St!==Et&&(St=Et,Q&&(Et=1-Et),n.clearDepth(Et))},reset:function(){L=!1,lt=null,mt=null,St=null,Q=!1}}}function s(){let L=!1,Q=null,lt=null,mt=null,St=null,Et=null,Zt=null,ct=null,ie=null;return{setTest:function(Bt){L||(Bt?rt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Bt){Q!==Bt&&!L&&(n.stencilMask(Bt),Q=Bt)},setFunc:function(Bt,At,se){(lt!==Bt||mt!==At||St!==se)&&(n.stencilFunc(Bt,At,se),lt=Bt,mt=At,St=se)},setOp:function(Bt,At,se){(Et!==Bt||Zt!==At||ct!==se)&&(n.stencilOp(Bt,At,se),Et=Bt,Zt=At,ct=se)},setLocked:function(Bt){L=Bt},setClear:function(Bt){ie!==Bt&&(n.clearStencil(Bt),ie=Bt)},reset:function(){L=!1,Q=null,lt=null,mt=null,St=null,Et=null,Zt=null,ct=null,ie=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,x=!1,g=null,_=null,w=null,M=null,S=null,b=null,m=null,v=new Yt(0,0,0),R=0,A=!1,I=null,U=null,P=null,G=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=nt>=2);let D=null,V={},Z=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),B=new Ee().fromArray(Z),j=new Ee().fromArray(pt);function ot(L,Q,lt,mt){let St=new Uint8Array(4),Et=n.createTexture();n.bindTexture(L,Et),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<lt;Zt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(Q+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Et}let gt={};gt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Br),vt(!1),te(Ru),rt(n.CULL_FACE),ft(hr);function rt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Tt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function kt(L,Q){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Q&&u[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),u[n.DRAW_FRAMEBUFFER]=Q,u[n.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(n.bindFramebuffer(L,Q),u[L]=Q,!0)}function Pt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function st(L,Q){let lt=p,mt=!1;if(L){lt=f.get(Q),lt===void 0&&(lt=[],f.set(Q,lt));let St=L.textures;if(lt.length!==St.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Zt=St.length;Et<Zt;Et++)lt[Et]=n.COLOR_ATTACHMENT0+Et;lt.length=St.length,mt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,mt=!0);mt&&n.drawBuffers(lt)}function Dt(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let K={[ur]:n.FUNC_ADD,[ip]:n.FUNC_SUBTRACT,[sp]:n.FUNC_REVERSE_SUBTRACT};K[rp]=n.MIN,K[op]=n.MAX;let ut={[ap]:n.ZERO,[lp]:n.ONE,[cp]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[mp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[up]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[Lu]:n.ONE_MINUS_SRC_ALPHA,[pp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[gp]:n.CONSTANT_COLOR,[xp]:n.ONE_MINUS_CONSTANT_COLOR,[_p]:n.CONSTANT_ALPHA,[vp]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(L,Q,lt,mt,St,Et,Zt,ct,ie,Bt){if(L===hr){x===!0&&(Tt(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),L!==np){if(L!==g||Bt!==A){if((_!==ur||S!==ur)&&(n.blendEquation(n.FUNC_ADD),_=ur,S=ur),Bt)switch(L){case to:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}w=null,M=null,b=null,m=null,v.set(0,0,0),R=0,g=L,A=Bt}return}St=St||Q,Et=Et||lt,Zt=Zt||mt,(Q!==_||St!==S)&&(n.blendEquationSeparate(K[Q],K[St]),_=Q,S=St),(lt!==w||mt!==M||Et!==b||Zt!==m)&&(n.blendFuncSeparate(ut[lt],ut[mt],ut[Et],ut[Zt]),w=lt,M=mt,b=Et,m=Zt),(ct.equals(v)===!1||ie!==R)&&(n.blendColor(ct.r,ct.g,ct.b,ie),v.copy(ct),R=ie),g=L,A=!1}function Lt(L,Q){L.side===Nn?Tt(n.CULL_FACE):rt(n.CULL_FACE);let lt=L.side===wn;Q&&(lt=!lt),vt(lt),L.blending===to&&L.transparent===!1?ft(hr):ft(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;a.setTest(mt),mt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function te(L){L!==jf?(rt(n.CULL_FACE),L!==U&&(L===Ru?n.cullFace(n.BACK):L===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),U=L}function zt(L){L!==P&&(W&&n.lineWidth(L),P=L)}function ae(L,Q,lt){L?(rt(n.POLYGON_OFFSET_FILL),(G!==Q||k!==lt)&&(G=Q,k=lt,o.getReversed()&&(Q=-Q,lt=-lt),n.polygonOffset(Q,lt))):Tt(n.POLYGON_OFFSET_FILL)}function de(L){L?rt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function be(L){L===void 0&&(L=n.TEXTURE0+$-1),D!==L&&(n.activeTexture(L),D=L)}function O(L,Q,lt){lt===void 0&&(D===null?lt=n.TEXTURE0+$-1:lt=D);let mt=V[lt];mt===void 0&&(mt={type:void 0,texture:void 0},V[lt]=mt),(mt.type!==L||mt.texture!==Q)&&(D!==lt&&(n.activeTexture(lt),D=lt),n.bindTexture(L,Q||gt[L]),mt.type=L,mt.texture=Q)}function rn(){let L=V[D];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function xt(){try{n.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Je(){try{n.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function X(){try{n.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function at(){try{n.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function it(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function _t(L,Q){d[L]!==Q&&(n.pixelStorei(L,Q),d[L]=Q)}function Mt(L){B.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function tt(L){j.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function et(L,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let mt=lt.get(L);mt===void 0&&(mt=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,mt,mt),lt.set(L,mt))}function yt(L,Q,lt){let St=c.get(Q).get(L);l[St]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,lt),l[St]=lt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,V={},u={},l={},f=new WeakMap,p=[],y=null,x=!1,g=null,_=null,w=null,M=null,S=null,b=null,m=null,v=new Yt(0,0,0),R=0,A=!1,I=null,U=null,P=null,G=null,k=null,B.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Tt,bindFramebuffer:kt,getBoundFramebuffer:Pt,drawBuffers:st,useProgram:Dt,setBlending:ft,setMaterial:Lt,setFlipSided:vt,setCullFace:te,setLineWidth:zt,setPolygonOffset:ae,setScissorTest:de,activeTexture:be,bindTexture:O,unbindTexture:rn,compressedTexImage2D:le,compressedTexImage3D:Le,texImage2D:X,texImage3D:at,pixelStorei:_t,getParameter:it,updateUBOMapping:et,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:xt,texSubImage3D:Je,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Kt,scissor:Mt,viewport:tt,reset:Nt}}function P1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return x?new OffscreenCanvas(C,T):zo("canvas")}function _(C,T,X){let at=1,it=Kt(C);if((it.width>X||it.height>X)&&(at=X/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _t=Math.floor(at*it.width),Mt=Math.floor(at*it.height);u===void 0&&(u=g(_t,Mt));let tt=T?g(_t,Mt):u;return tt.width=_t,tt.height=Mt,tt.getContext("2d").drawImage(C,0,0,_t,Mt),Ht("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+Mt+")."),tt}else return"data"in C&&Ht("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function w(C){return C.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,T,X,at,it,_t=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;at&&(Mt=t.get("EXT_texture_norm16"),Mt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===n.RED&&(X===n.FLOAT&&(tt=n.R32F),X===n.HALF_FLOAT&&(tt=n.R16F),X===n.UNSIGNED_BYTE&&(tt=n.R8),X===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),X===n.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.R8UI),X===n.UNSIGNED_SHORT&&(tt=n.R16UI),X===n.UNSIGNED_INT&&(tt=n.R32UI),X===n.BYTE&&(tt=n.R8I),X===n.SHORT&&(tt=n.R16I),X===n.INT&&(tt=n.R32I)),T===n.RG&&(X===n.FLOAT&&(tt=n.RG32F),X===n.HALF_FLOAT&&(tt=n.RG16F),X===n.UNSIGNED_BYTE&&(tt=n.RG8),X===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),X===n.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RG8UI),X===n.UNSIGNED_SHORT&&(tt=n.RG16UI),X===n.UNSIGNED_INT&&(tt=n.RG32UI),X===n.BYTE&&(tt=n.RG8I),X===n.SHORT&&(tt=n.RG16I),X===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),X===n.UNSIGNED_INT&&(tt=n.RGB32UI),X===n.BYTE&&(tt=n.RGB8I),X===n.SHORT&&(tt=n.RGB16I),X===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),X===n.UNSIGNED_INT&&(tt=n.RGBA32UI),X===n.BYTE&&(tt=n.RGBA8I),X===n.SHORT&&(tt=n.RGBA16I),X===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),X===n.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),T===n.RGBA){let et=_t?ko:pe.getTransfer(it);X===n.FLOAT&&(tt=n.RGBA32F),X===n.HALF_FLOAT&&(tt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(tt=et===Re?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),X===n.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function m(C,T){let X;return C?T===null||T===vi||T===dr?X=n.DEPTH24_STENCIL8:T===Tn?X=n.DEPTH32F_STENCIL8:T===eo&&(X=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===dr?X=n.DEPTH_COMPONENT24:T===Tn?X=n.DEPTH_COMPONENT32F:T===eo&&(X=n.DEPTH_COMPONENT16),X}function v(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),y.register(C,T,T)}function A(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function I(C){P(C.target)}function U(C){G(C.target)}function P(C){C.removeEventListener("dispose",I),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function G(C){C.removeEventListener("dispose",U),A(C),nt(C)}function k(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):P(T))}p.clear(),d.clear()}function $(C){let T=i.get(C);if(T.__webglInit===void 0)return;let X=C.source,at=f.get(X);if(at){let it=at[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&W(C),Object.keys(at).length===0&&f.delete(X)}i.remove(C)}function W(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let X=C.source,at=f.get(X);delete at[T.__cacheKey],o.memory.textures--}function nt(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&P(X),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let _t=0;_t<T.__webglFramebuffer[it].length;_t++)n.deleteFramebuffer(T.__webglFramebuffer[it][_t]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=C.textures;for(let it=0,_t=at.length;it<_t;it++){let Mt=i.get(at[it]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(at[it])}i.remove(C)}let H=0;function D(){H=0}function V(){return H}function Z(C){H=C}function pt(){let C=H;return C>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function B(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function j(C,T){let X=i.get(C);if(C.isVideoTexture&&Je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let at=C.image;if(at===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function ot(C,T){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ft(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function gt(C,T){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ft(X,C,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function rt(C,T){let X=i.get(C);if(C.version>0&&X.__version!==C.version){Lt(X,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let Tt={[kr]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},kt={[qe]:n.NEAREST,[gc]:n.NEAREST_MIPMAP_NEAREST,[Gu]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[bp]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},Pt={[Ep]:n.NEVER,[Ju]:n.ALWAYS,[Ap]:n.LESS,[$u]:n.LEQUAL,[Rp]:n.EQUAL,[Zu]:n.GEQUAL,[Cp]:n.GREATER,[Ip]:n.NOTEQUAL};function st(C,T){let X=T.magFilter,at=T.minFilter;if(T.type===Tn&&T.format!==Fi&&T.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((X!==qe||at!==qe&&at!==gc)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=qe,at=at!==qe&&at!==ln&&T.mipmaps.length>0?gc:qe),n.texParameteri(C,n.TEXTURE_WRAP_S,Tt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Tt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Tt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,kt[X]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,kt[at]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==Gu&&T.minFilter!==ls||T.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let at=T.source,it=f.get(at);it===void 0&&(it={},f.set(at,it));let _t=B(T);if(_t!==C.__cacheKey){it[_t]===void 0&&(it[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[_t].usedTimes++;let Mt=it[C.__cacheKey];Mt!==void 0&&(it[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&W(T)),C.__cacheKey=_t,C.__webglTexture=it[_t].texture}return X}function K(C,T,X){return Math.floor(Math.floor(C/X)/T)}function ut(C,T,X,at){let _t=C.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,at,T.data);else{_t.sort((Nt,L)=>Nt.start-L.start);let Mt=0;for(let Nt=1;Nt<_t.length;Nt++){let L=_t[Mt],Q=_t[Nt],lt=L.start+L.count,mt=K(Q.start,T.width,4),St=K(L.start,T.width,4);Q.start<=lt+1&&mt===St&&K(Q.start+Q.count-1,T.width,4)===mt?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++Mt,_t[Mt]=Q)}_t.length=Mt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Nt=0,L=_t.length;Nt<L;Nt++){let Q=_t[Nt],lt=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),St=lt%T.width,Et=Math.floor(lt/T.width),Zt=mt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,St,Et,Zt,ct,X,at,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function ft(C,T,X){let at=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=n.TEXTURE_3D);let it=Dt(C,T),_t=T.source;e.bindTexture(at,C.__webglTexture,n.TEXTURE0+X);let Mt=i.get(_t);if(_t.version!==Mt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=pe.getPrimaries(pe.workingColorSpace),ie=T.colorSpace===cs?null:pe.getPrimaries(T.colorSpace),Bt=T.colorSpace===cs||ct===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let et=_(T.image,!1,s.maxTextureSize);et=Wt(T,et);let yt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),L=b(T.internalFormat,yt,Nt,T.normalized,T.colorSpace,T.isVideoTexture);st(at,T);let Q,lt=T.mipmaps,mt=T.isVideoTexture!==!0,St=Mt.__version===void 0||it===!0,Et=_t.dataReady,Zt=v(T,et);if(T.isDepthTexture)L=m(T.format===Vi,T.type),St&&(mt?e.texStorage2D(n.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,L,et.width,et.height,0,yt,Nt,null));else if(T.isDataTexture)if(lt.length>0){mt&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,L,lt[0].width,lt[0].height);for(let ct=0,ie=lt.length;ct<ie;ct++)Q=lt[ct],mt?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,Nt,Q.data):e.texImage2D(n.TEXTURE_2D,ct,L,Q.width,Q.height,0,yt,Nt,Q.data);T.generateMipmaps=!1}else mt?(St&&e.texStorage2D(n.TEXTURE_2D,Zt,L,et.width,et.height),Et&&ut(T,et,yt,Nt)):e.texImage2D(n.TEXTURE_2D,0,L,et.width,et.height,0,yt,Nt,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,L,lt[0].width,lt[0].height,et.depth);for(let ct=0,ie=lt.length;ct<ie;ct++)if(Q=lt[ct],T.format!==yi)if(yt!==null)if(mt){if(Et)if(T.layerUpdates.size>0){let Bt=sd(Q.width,Q.height,T.format,T.type);for(let At of T.layerUpdates){let se=Q.data.subarray(At*Bt/Q.data.BYTES_PER_ELEMENT,(At+1)*Bt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,At,Q.width,Q.height,1,yt,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,yt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,Q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,yt,Nt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,yt,Nt,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{mt&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,L,lt[0].width,lt[0].height);for(let ct=0,ie=lt.length;ct<ie;ct++)Q=lt[ct],T.format!==yi?yt!==null?mt?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,L,Q.width,Q.height,0,Q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,Nt,Q.data):e.texImage2D(n.TEXTURE_2D,ct,L,Q.width,Q.height,0,yt,Nt,Q.data)}else if(T.isDataArrayTexture)if(mt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,L,et.width,et.height,et.depth),Et)if(T.layerUpdates.size>0){let ct=sd(et.width,et.height,T.format,T.type);for(let ie of T.layerUpdates){let Bt=et.data.subarray(ie*ct/et.data.BYTES_PER_ELEMENT,(ie+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,et.width,et.height,1,yt,Nt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,yt,Nt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,yt,Nt,et.data);else if(T.isData3DTexture)mt?(St&&e.texStorage3D(n.TEXTURE_3D,Zt,L,et.width,et.height,et.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,yt,Nt,et.data)):e.texImage3D(n.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,yt,Nt,et.data);else if(T.isFramebufferTexture){if(St)if(mt)e.texStorage2D(n.TEXTURE_2D,Zt,L,et.width,et.height);else{let ct=et.width,ie=et.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,L,ct,ie,0,yt,Nt,null),ct>>=1,ie>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),d.add(T),ct.onpaint=se=>{let on=se.changedElements;for(let li of d)on.includes(li.image)&&(li.needsUpdate=!0)},ct.requestPaint();return}let ie;try{ie=ct.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;ct.requestPaint();return}let Bt=Math.ceil(ie.width),At=Math.ceil(ie.height);if(Bt===0||At===0)return;(St||C.__width!==Bt||C.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Bt,At,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Bt,C.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Bt,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(mt&&St){let ct=Kt(lt[0]);e.texStorage2D(n.TEXTURE_2D,Zt,L,ct.width,ct.height)}for(let ct=0,ie=lt.length;ct<ie;ct++)Q=lt[ct],mt?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,yt,Nt,Q):e.texImage2D(n.TEXTURE_2D,ct,L,yt,Nt,Q);T.generateMipmaps=!1}else if(mt){if(St){let ct=Kt(et);e.texStorage2D(n.TEXTURE_2D,Zt,L,ct.width,ct.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Nt,et)}else e.texImage2D(n.TEXTURE_2D,0,L,yt,Nt,et);w(T)&&T.mipmapsAutoUpdate===!0&&M(at),Mt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Lt(C,T,X){if(T.image.length!==6)return;let at=Dt(C,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let _t=i.get(it);if(it.version!==_t.__version||at===!0){e.activeTexture(n.TEXTURE0+X);let Mt=pe.getPrimaries(pe.workingColorSpace),tt=T.colorSpace===cs?null:pe.getPrimaries(T.colorSpace),et=T.colorSpace===cs||Mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let At=0;At<6;At++)!yt&&!Nt?L[At]=_(T.image[At],!0,s.maxCubemapSize):L[At]=Nt?T.image[At].image:T.image[At],L[At]=Wt(T,L[At]);let Q=L[0],lt=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),St=b(T.internalFormat,lt,mt,T.normalized,T.colorSpace),Et=T.isVideoTexture!==!0,Zt=_t.__version===void 0||at===!0,ct=it.dataReady,ie=v(T,Q);st(n.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(St=m(T.format===Vi,T.type),Zt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,Q.width,Q.height,0,lt,mt,null)}else if(yt){Et&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,St,Q.width,Q.height);for(let At=0;At<6;At++){Bt=L[At].mipmaps;for(let se=0;se<Bt.length;se++){let on=Bt[se];T.format!==yi?lt!==null?Et?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,on.width,on.height,lt,on.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,St,on.width,on.height,0,on.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,on.width,on.height,lt,mt,on.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,St,on.width,on.height,0,lt,mt,on.data)}}}else{if(Bt=T.mipmaps,Et&&Zt){Bt.length>0&&ie++;let At=Kt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,St,At.width,At.height)}for(let At=0;At<6;At++)if(Nt){Et?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,L[At].width,L[At].height,lt,mt,L[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,L[At].width,L[At].height,0,lt,mt,L[At].data);for(let se=0;se<Bt.length;se++){let li=Bt[se].image[At].image;Et?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,li.width,li.height,lt,mt,li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,St,li.width,li.height,0,lt,mt,li.data)}}else{Et?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,lt,mt,L[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,lt,mt,L[At]);for(let se=0;se<Bt.length;se++){let on=Bt[se];Et?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,lt,mt,on.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,St,lt,mt,on.image[At])}}}w(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_t.__version=it.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,X,at,it,_t){let Mt=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),et=b(X.internalFormat,Mt,tt,X.normalized,X.colorSpace),yt=i.get(T),Nt=i.get(X);if(Nt.__renderTarget=T,!yt.__hasExternalTextures){let L=Math.max(1,T.width>>_t),Q=Math.max(1,T.height>>_t);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,et,L,Q,T.depth,0,Mt,tt,null):e.texImage2D(it,_t,et,L,Q,0,Mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,it,Nt.__webglTexture,0,Le(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,it,Nt.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(C,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let at=T.depthTexture,it=at&&at.isDepthTexture?at.type:null,_t=m(T.stencilBuffer,it),Mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(T),_t,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(T),_t,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_t,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,C)}else{let at=T.textures;for(let it=0;it<at.length;it++){let _t=at[it],Mt=r.convert(_t.format,_t.colorSpace),tt=r.convert(_t.type),et=b(_t.internalFormat,Mt,tt,_t.normalized,_t.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(T),et,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(T),et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(C,T,X){let at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let _t=at?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||_t.width!==T.width||_t.height!==T.height)&&(_t.width=T.width,_t.height=T.height,T.depthTexture.needsUpdate=!0),at?rt(T.depthTexture,0):j(T.depthTexture,0);let Mt=it.__webglTexture,tt=Le(T),et=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,yt=T.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,et,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,et,Mt,0);else if(T.depthTexture.format===Vi)xt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,et,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let T=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=at}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let at=0;at<6;at++)zt(T.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],C,0):zt(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=n.createRenderbuffer(),te(T.__webglDepthbuffer[at],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,T,X){let at=i.get(C);T!==void 0&&vt(at.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ae(C)}function be(C){let T=C.texture,X=i.get(C),at=i.get(T);C.addEventListener("dispose",U),R(C);let it=C.textures,_t=C.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=T.version,o.memory.textures++),_t){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let et=0;et<T.mipmaps.length;et++)X.__webglFramebuffer[tt][et]=n.createFramebuffer()}else X.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)X.__webglFramebuffer[tt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let tt=0,et=it.length;tt<et;tt++){let yt=i.get(it[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];X.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let yt=r.convert(et.format,et.colorSpace),Nt=r.convert(et.type),L=b(et.internalFormat,yt,Nt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),Q=Le(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),te(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),st(n.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(X.__webglFramebuffer[tt][et],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else vt(X.__webglFramebuffer[tt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,et=it.length;tt<et;tt++){let yt=it[tt],Nt=i.get(yt),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Nt.__webglTexture),st(L,yt),vt(X.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+tt,L,0),w(yt)&&M(L)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),st(tt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(X.__webglFramebuffer[et],C,T,n.COLOR_ATTACHMENT0,tt,et);else vt(X.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,tt,0);w(T)?M(tt):T.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function O(C){let T=C.textures;for(let X=0,at=T.length;X<at;X++){let it=T[X];if(w(it)&&it.mipmapsAutoUpdate===!0){let _t=S(C),Mt=i.get(it).__webglTexture;e.bindTexture(_t,Mt),M(_t),e.unbindTexture()}}}let rn=[];function le(C){if(C.samples>0){if(xt(C)===!1){let T=C.textures,X=C.width,at=C.height,it=n.COLOR_BUFFER_BIT,_t=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(C),tt=T.length>1;if(tt)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Nt=i.get(T[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Nt,0)}n.blitFramebuffer(0,0,X,at,0,0,X,at,it,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rn.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Nt=i.get(T[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Wt(C,T){let X=C.colorSpace,at=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==nr&&X!==cs&&(pe.getTransfer(X)===Re?(at!==yi||it!==Sn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",X)),T}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=D,this.getTextureUnits=V,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=rt,this.rebindTextures=de,this.setupRenderTarget=be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=xt,this.dispose=k}function L1(n,t){function e(i,s=cs){let r,o=pe.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Yu)return n.RGB;if(i===yi)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===no)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===xa||i===_a||i===va||i===ya)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Sc||i===Tc||i===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Ma||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ic)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===$c||i===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===Kc||i===ba||i===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:D1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",x=new pd,g={},_=e.getContextAttributes(),w=null,M=null,S=[],b=[],m=new dt,v=null,R=null,A=new Pn;A.viewport=new Ee;let I=new Pn;I.viewport=new Ee;let U=[A,I],P=new pc,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=S[B];return j===void 0&&(j=new Vr,S[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=S[B];return j===void 0&&(j=new Vr,S[B]=j),j.getGripSpace()},this.getHand=function(B){let j=S[B];return j===void 0&&(j=new Vr,S[B]=j),j.getHandSpace()};function $(B){let j=b.indexOf(B.inputSource);if(j===-1)return;let ot=S[j];ot!==void 0&&(ot.update(B.inputSource,B.frame,c||o),ot.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let B=0;B<S.length;B++){let j=b[B];j!==null&&(b[B]=null,S[B].disconnect(j))}G=null,k=null,x.reset();for(let B in g)delete g[B];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,gt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Vi:Fi,gt=_.stencil?dr:vi);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:yi,type:Sn,depthTexture:new gi(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new kn(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function nt(B){for(let j=0;j<B.removed.length;j++){let ot=B.removed[j],gt=b.indexOf(ot);gt>=0&&(b[gt]=null,S[gt].disconnect(ot))}for(let j=0;j<B.added.length;j++){let ot=B.added[j],gt=b.indexOf(ot);if(gt===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=b.length){b.push(ot),gt=Tt;break}else if(b[Tt]===null){b[Tt]=ot,gt=Tt;break}if(gt===-1)break}let rt=S[gt];rt&&rt.connect(ot)}}function H(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,ot=B.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),P.near=I.near=A.near=j,P.far=I.far=A.far=ot,(G!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),G=P.near,k=P.far),P.layers.mask=B.layers.mask|6,A.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let gt=B.parent,rt=P.cameras;H(P,gt);for(let Tt=0;Tt<rt.length;Tt++)H(rt[Tt],gt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),D(B,P,gt)};function D(B,j,ot){ot===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(ot.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Bl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(B){return g[B]};let V=null;function Z(B,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let gt=!1;ot.length!==P.cameras.length&&(P.cameras.length=0,gt=!0);for(let Pt=0;Pt<ot.length;Pt++){let st=ot[Pt],Dt=null;if(f!==null)Dt=f.getViewport(st);else{let ut=d.getViewSubImage(u,st);Dt=ut.viewport,Pt===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let K=U[Pt];K===void 0&&(K=new Pn,K.layers.enable(Pt),K.viewport=new Ee,U[Pt]=K),K.matrix.fromArray(st.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(st.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Pt===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),gt===!0&&P.cameras.push(K)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Pt=d.getDepthInformation(ot[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(Pt,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<ot.length;Pt++){let st=ot[Pt].camera;if(st){let Dt=g[st];Dt||(Dt=new $o,g[st]=Dt);let K=d.getCameraImage(st);Dt.sourceTexture=K}}}}for(let ot=0;ot<S.length;ot++){let gt=b[ot],rt=S[ot];gt!==null&&rt!==void 0&&rt.update(gt,j,c||o)}V&&V(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let pt=new um;pt.setAnimationLoop(Z),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},U1=new me,Mm=new Qt;Mm.set(-1,0,0,0,1,0,0,0,1);function F1(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,ed(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&f(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,_,w):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===wn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===wn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Mm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,w){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=w*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O1(n,t,e,i){let s={},r={};function o(_,w){let M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,w){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",x));let S=w.program;i.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let w=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,m=M.length;b<m;b++){let v=M[b];if(Array.isArray(v))for(let R=0,A=v.length;R<A;R++)h(v[R],b,R,S);else h(v,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,S){if(u(_,w,M,S)===!0){let b=_.__offset,m=_.value;if(Array.isArray(m)){let v=0;for(let R=0;R<m.length;R++){let A=m[R],I=y(A,!0);d(A,_.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function d(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,S){let b=_.value,m=w+"_"+M;if(Array.isArray(b)){S[m]===void 0&&(S[m]=[]);let v=S[m],R=!1;for(let A=0;A<b.length;A++)f(b[A],v,A)===!0&&(R=!0);return R}return f(b,S,m)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let S=w[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let w=_.uniforms,M=0,S=16;for(let m=0,v=w.length;m<v;m++){let R=Array.isArray(w[m])?w[m]:[w[m]];for(let A=0,I=R.length;A<I;A++){let U=R[A],P=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(w[m])||Array.isArray(U.value),k=M;for(let W=0,nt=P.length;W<nt;W++){let H=P[W],D=y(H,G),V=M%S,Z=V%D.boundary,pt=V+Z;M+=Z,pt!==0&&S-pt<D.storage&&(M+=S-pt),W===0&&(k=M),M+=D.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((M-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function y(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(_){let w=_.target;w.removeEventListener("dispose",x),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function k1(){return Wi===null&&(Wi=new zi(B1,16,16,Os,Gn),Wi.name="DFG_LUT",Wi.minFilter=ln,Wi.magFilter=ln,Wi.wrapS=Ni,Wi.wrapT=Ni,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var sh=class{constructor(t={}){let{canvas:e=Lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=f,x=new Set([bc,Mc,yc]),g=new Set([Sn,vi,eo,dr,_c,vc]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,m=[],v=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,P=null,G=null,k=null;this._outputColorSpace=yn;let $=0,W=0,nt=null,H=-1,D=null,V=new Ee,Z=new Ee,pt=null,B=new Yt(0),j=0,ot=e.width,gt=e.height,rt=1,Tt=null,kt=null,Pt=new Ee(0,0,ot,gt),st=new Ee(0,0,ot,gt),Dt=!1,K=new Is,ut=new Vl,ft=!1,Lt=!1,vt=new me,te=new N,zt=new Ee,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function be(){return nt===null?rt:1}let O=i;function rn(E,F){return e.getContext(E,F)}let le,Le,xt,Je,Wt,Kt,C,T,X,at,it,_t,Mt,tt,et,yt,Nt,L,Q,lt,mt,St,Et;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let F="webgl2";if(O=rn(F,E),O===null)throw rn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),qt("WebGLRenderer: "+E.message),E}function Zt(){le=new Jv(O),le.init(),mt=new L1(O,le),Le=new kv(O,le,t,mt),xt=new I1(O,le),Le.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),P=O.createFramebuffer(),G=O.createFramebuffer(),k=O.createFramebuffer(),Je=new jv(O),Wt=new g1,Kt=new P1(O,le,xt,Wt,Le,mt,Je),C=new Zv(A),T=new Qg(O),St=new Ov(O,T),X=new Kv(O,T,Je,St),at=new ey(O,X,T,St,Je),L=new ty(O,Le,Kt),et=new zv(Wt),it=new m1(A,C,le,Le,St,et),_t=new F1(A,Wt),Mt=new _1,tt=new S1(le),Nt=new Fv(A,C,xt,at,p,l),yt=new C1(A,at,Le),Et=new O1(O,Je,Le,xt),Q=new Bv(O,le,Je),lt=new Qv(O,le,Je),Je.programs=it.programs,A.capabilities=Le,A.extensions=le,A.properties=Wt,A.renderLists=Mt,A.shadowMap=yt,A.state=xt,A.info=Je}y!==Sn&&(R=new iy(y,e.width,e.height,a,s,r));let ct=new md(A,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E===void 0||E===rt||(rt=E,this.setSize(ot,gt,!1))},this.getSize=function(E){return E.set(ot,gt)},this.setSize=function(E,F,J=!0){if(ct.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,gt=F,e.width=Math.floor(E*rt),e.height=Math.floor(F*rt),J===!0&&(e.style.width=E+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(ot*rt,gt*rt).floor()},this.setDrawingBufferSize=function(E,F,J){ot=E,gt=F,rt=J,e.width=Math.floor(E*J),e.height=Math.floor(F*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(y===Sn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,F,J,q){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,F,J,q),xt.viewport(V.copy(Pt).multiplyScalar(be()).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,F,J,q){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,F,J,q),xt.scissor(Z.copy(st).multiplyScalar(be()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(E){xt.setScissorTest(Dt=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){kt=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,J=!0){let q=0;if(E){let Y=!1;if(nt!==null){let bt=nt.texture.format;Y=x.has(bt)}if(Y){let bt=nt.texture.type,Ut=g.has(bt),wt=Nt.getClearColor(),It=Nt.getClearAlpha(),Gt=wt.r,Jt=wt.g,fe=wt.b;Ut?(_[0]=Gt,_[1]=Jt,_[2]=fe,_[3]=It,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=Gt,w[1]=Jt,w[2]=fe,w[3]=It,O.clearBufferiv(O.COLOR,0,w))}else q|=O.COLOR_BUFFER_BIT}F&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),R!==null&&R.dispose(),Nt.dispose(),Mt.dispose(),tt.dispose(),Kt.dispose(),Wt.dispose(),C.dispose(),at.dispose(),X.dispose(),St.dispose(),Et.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",nf),ct.removeEventListener("sessionend",sf),Ys.stop()};function ie(E){E.preventDefault(),Qu("WebGLRenderer: Context Lost."),I=!0}function Bt(){Qu("WebGLRenderer: Context Restored."),I=!1;let E=Je.autoReset,F=yt.enabled,J=yt.autoUpdate,q=yt.needsUpdate,Y=yt.type;Zt(),Je.autoReset=E,yt.enabled=F,yt.autoUpdate=J,yt.needsUpdate=q,yt.type=Y}function At(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let F=E.target;F.removeEventListener("dispose",se),on(F)}function on(E){li(E),Wt.remove(E)}function li(E){let F=Wt.get(E).programs;F!==void 0&&(F.forEach(function(J){it.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,J,q,Y,bt){F===null&&(F=ae);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,wt=T0(E,F,J,q,Y);xt.setMaterial(q,Ut);let It=J.index,Gt=1;if(q.wireframe===!0){if(It=X.getWireframeAttribute(J),It===void 0)return;Gt=2}let Jt=J.drawRange,fe=J.attributes.position,Ot=Jt.start*Gt,ce=(Jt.start+Jt.count)*Gt;bt!==null&&(Ot=Math.max(Ot,bt.start*Gt),ce=Math.min(ce,(bt.start+bt.count)*Gt)),It!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,It.count)):fe!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,fe.count));let Ke=ce-Ot;if(Ke<0||Ke===1/0)return;St.setup(Y,q,wt,J,It);let Oe,De=Q;if(It!==null&&(Oe=T.get(It),De=lt,De.setIndex(Oe)),Y.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*be()),De.setMode(O.LINES)):De.setMode(O.TRIANGLES);else if(Y.isLine){let An=q.linewidth;An===void 0&&(An=1),xt.setLineWidth(An*be()),Y.isLineSegments?De.setMode(O.LINES):Y.isLineLoop?De.setMode(O.LINE_LOOP):De.setMode(O.LINE_STRIP)}else Y.isPoints?De.setMode(O.POINTS):Y.isSprite&&De.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let An=Y._multiDrawStarts,Ft=Y._multiDrawCounts,On=Y._multiDrawCount,Te=It?T.get(It).bytesPerElement:1,$s=Wt.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<On;Rn++)$s.setValue(O,"_gl_DrawID",Rn),De.render(An[Rn]/Te,Ft[Rn])}else if(Y.isInstancedMesh)De.renderInstances(Ot,Ke,Y.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,An);De.renderInstances(Ot,Ke,Ft)}else De.render(Ot,Ke)};function ef(E,F,J,q){U!==null&&E.isNodeMaterial&&U.setObject(q,E),ft===!0&&et.setState(E,J,!1),E.transparent===!0&&E.side===Nn&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Ao(E,F,q),E.side=Us,E.needsUpdate=!0,Ao(E,F,q),E.side=Nn):Ao(E,F,q)}this.compile=function(E,F,J=null){J===null&&(J=E),U!==null&&U.renderStart(E,F,J),b=tt.get(J),b.init(F),v.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Lt=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Lt),ft===!0&&et.setGlobalState(this.clippingPlanes,F),U!==null&&yt.render(b.state.shadowsArray,J,F);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let wt=bt[Ut];ef(wt,J,F,Y),q.add(wt)}else ef(bt,J,F,Y),q.add(bt)}),b=v.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(E,F,J=null){let q=this.compile(E,F,J);return new Promise(Y=>{function bt(){if(q.forEach(function(Ut){let It=Wt.get(Ut).currentProgram;(It===void 0||It.isReady())&&q.delete(Ut)}),q.size===0){Y(E);return}setTimeout(bt,10)}le.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let zh=null;function w0(E){zh&&zh(E)}function nf(){Ys.stop()}function sf(){Ys.start()}let Ys=new um;Ys.setAnimationLoop(w0),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(E){zh=E,ct.setAnimationLoop(E),E===null?Ys.stop():Ys.start()},ct.addEventListener("sessionstart",nf),ct.addEventListener("sessionend",sf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(E,F);let J=ct.enabled===!0&&ct.isPresenting===!0,q=R!==null&&(nt===null||J)&&R.begin(A,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,nt),b=tt.get(E,v.length),b.init(F),b.state.textureUnits=Kt.getTextureUnits(),v.push(b),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):K.setFromProjectionMatrix(vt,ei,F.reversedDepth),Lt=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Lt),S=Mt.get(E,m.length),S.init(),m.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&Gh(Ut,F,-1/0,A.sortObjects)}Gh(E,F,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(Tt,kt),de=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,de&&Nt.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let Y=b.state.shadowsArray;if(yt.render(Y,E,F),ft===!0&&et.endShadows(),(q&&R.hasRenderPass())===!1){let Ut=S.opaque,wt=S.transmissive;if(b.setupLights(),F.isArrayCamera){let It=F.cameras;if(wt.length>0)for(let Gt=0,Jt=It.length;Gt<Jt;Gt++){let fe=It[Gt];of(Ut,wt,E,fe)}de&&Nt.render(E);for(let Gt=0,Jt=It.length;Gt<Jt;Gt++){let fe=It[Gt];rf(S,E,fe,fe.viewport)}}else wt.length>0&&of(Ut,wt,E,F),de&&Nt.render(E),rf(S,E,F)}nt!==null&&W===0&&(Kt.updateMultisampleRenderTarget(nt),Kt.updateRenderTargetMipmap(nt)),q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),St.resetDefaultState(),H=-1,D=null,v.pop(),v.length>0?(b=v[v.length-1],Kt.setTextureUnits(b.state.textureUnits),ft===!0&&et.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,U!==null&&U.renderEnd()};function Gh(E,F,J,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Ut=F.isArrayCamera?ut:K;if(!E.frustumCulled||E.intersectsFrustum(Ut)){q&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let wt=at.update(E),It=E.material;It.visible&&S.push(E,wt,It,J,zt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ut=F.isArrayCamera?ut:K;if(!E.frustumCulled||E.intersectsFrustum(Ut)){let wt=at.update(E),It=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),zt.copy(wt.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(It)){let Gt=wt.groups;for(let Jt=0,fe=Gt.length;Jt<fe;Jt++){let Ot=Gt[Jt],ce=It[Ot.materialIndex];ce&&ce.visible&&S.push(E,wt,ce,J,zt.z,Ot,F)}}else It.visible&&S.push(E,wt,It,J,zt.z,null,F)}}}let bt=E.children;for(let Ut=0,wt=bt.length;Ut<wt;Ut++)Gh(bt[Ut],F,J,q)}function rf(E,F,J,q){let{opaque:Y,transmissive:bt,transparent:Ut}=E;b.setupLightsView(J),ft===!0&&et.setGlobalState(A.clippingPlanes,J),q&&xt.viewport(V.copy(q)),Y.length>0&&Ya(Y,F,J),bt.length>0&&Ya(bt,F,J),Ut.length>0&&Ya(Ut,F,J),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function of(E,F,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Ot=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new kn(1,1,{generateMipmaps:!0,type:Ot?Gn:Sn,minFilter:ls,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let bt=b.state.transmissionRenderTarget[q.id],Ut=q.viewport||V;bt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),It=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(B),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),de&&Nt.render(J);let Jt=A.toneMapping;A.toneMapping=ii;let fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ft===!0&&et.setGlobalState(A.clippingPlanes,q),Ya(E,J,q),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,Ke=F.length;ce<Ke;ce++){let Oe=F[ce],{object:De,geometry:An,material:Ft,group:On}=Oe;if(Ft.side===Nn&&De.layers.test(q.layers)){let Te=Ft.side;Ft.side=wn,Ft.needsUpdate=!0,af(De,J,q,An,Ft,On),Ft.side=Te,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt))}A.setRenderTarget(wt,It,Gt),A.setClearColor(B,j),fe!==void 0&&(q.viewport=fe),A.toneMapping=Jt}function Ya(E,F,J){let q=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,bt=E.length;Y<bt;Y++){let Ut=E[Y],{object:wt,geometry:It,group:Gt}=Ut,Jt=Ut.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),wt.layers.test(J.layers)&&af(wt,F,J,It,Jt,Gt)}}function af(E,F,J,q,Y,bt){U!==null&&Y.isNodeMaterial&&U.setObject(E,Y),E.onBeforeRender(A,F,J,q,Y,bt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,F,J,q,E,bt),Y.transparent===!0&&Y.side===Nn&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,A.renderBufferDirect(J,F,q,Y,E,bt),Y.side=Us,Y.needsUpdate=!0,A.renderBufferDirect(J,F,q,Y,E,bt),Y.side=Nn):A.renderBufferDirect(J,F,q,Y,E,bt),E.onAfterRender(A,F,J,q,Y,bt)}function lf(E){let F=0;for(let J of E)J.texture!==null&&F++;return F}function Ao(E,F,J){F.isScene!==!0&&(F=ae);let q=Wt.get(E),Y=b.state.lights,bt=b.state.shadowsArray,Ut=Y.state.version,wt=it.getParameters(E,Y.state,bt,F,J,b.state.lightProbeGridArray),It=it.getProgramCacheKey(wt),Gt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",se),Gt=new Map,q.programs=Gt,q.programVariants=new Map);let fe=Gt.get(It);if(fe!==void 0){if(q.currentProgram===fe&&q.lightsStateVersion===Ut)return hf(E,wt),fe}else wt.uniforms=it.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,J,wt),E.onBeforeCompile(wt,A),fe=it.acquireProgram(wt,It),Gt.set(It,fe),q.uniforms=wt.uniforms;let Ot=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=et.uniform),hf(E,wt),q.needsLights=A0(E),q.lightsStateVersion=Ut,q.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=lf(b.state.lightProbeGridArray),q.currentProgram=fe,q.uniformsList=null,fe}function S0(E,F,J,q,Y){let bt=Wt.get(E),Ut=bt.currentProgram.id+","+q+","+Y,wt=bt.programVariants.get(Ut);return wt===void 0?(wt=Ao(E,F,J),bt.programVariants.set(Ut,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=q,bt.toneMapping=Y),wt}function cf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function hf(E,F){let J=Wt.get(E);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function T0(E,F,J,q,Y){F.isScene!==!0&&(F=ae),Kt.resetTextureUnits();let bt=F.fog,Ut=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,wt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:pe.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=C.get(q.envMap||Ut,It),Jt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,fe=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,Ke=!!J.morphAttributes.color,Oe=ii;q.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let De=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=De!==void 0?De.length:0,Ft=Wt.get(q),On=b.state.lights;if(ft===!0&&(Lt===!0||E!==D)){let ze=E===D&&q.id===H;et.setState(q,E,ze)}let Te=!1,$s=!1;q.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==On.state.version||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==Gt||q.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==et.numPlanes||Ft.numIntersection!==et.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==fe||Ft.morphTargets!==Ot||Ft.morphNormals!==ce||Ft.morphColors!==Ke||Ft.morphTargetsCount!==An||Ft.numLightProbeGrids!==lf(b.state.lightProbeGridArray)?Te=!0:(Ft.outputColorSpace!==wt||Ft.toneMapping!==Oe)&&($s=!0):(Te=!0,Ft.__version=q.version);let Rn=Ft.currentProgram;(Te===!0||$s===!0)&&(Rn=$s===!0?S0(q,F,Y,wt,Oe):Ao(q,F,Y),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Rn,Ft));let $a=!1,Ss=!1,Zs=!1,ve=Rn.getUniforms(),pn=Ft.uniforms;if(xt.useProgram(Rn.program)&&($a=!0,Ss=!0,Zs=!0),q.id!==H&&(H=q.id,Ss=!0),$a||D!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",E.projectionMatrix),ve.setValue(O,"viewMatrix",E.matrixWorldInverse);let un=ve.map.cameraPosition;un!==void 0&&un.setValue(O,te.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,Ss=!0,Zs=!0)}if(Ft.needsLights&&(On.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",On.state.sunShadowMap,Kt),On.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",On.state.directionalShadowMap,Kt),On.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",On.state.spotShadowMap,Kt),On.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",On.state.pointShadowMap,Kt)),Y.isSkinnedMesh){ve.setOptional(O,Y,"bindMatrix"),ve.setOptional(O,Y,"bindMatrixInverse");let ze=Y.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ve.setValue(O,"boneTexture",ze.boneTexture,Kt))}Y.isBatchedMesh&&(ve.setOptional(O,Y,"batchingTexture"),ve.setValue(O,"batchingTexture",Y._matricesTexture,Kt),ve.setOptional(O,Y,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",Y._indirectTexture,Kt),ve.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",Y._colorsTexture,Kt));let ci=J.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&L.update(Y,J,Rn),(Ss||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,ve.setValue(O,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(pn.envMapIntensity.value=F.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=k1()),Ss){if(ve.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&E0(pn,Zs),bt&&q.fog===!0&&_t.refreshFogUniforms(pn,bt),_t.refreshMaterialUniforms(pn,q,rt,gt,b.state.transmissionRenderTarget[E.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ze=M,un=0;for(let Pi of b.state.lightProbeGridArray)Pi.texture!==null&&(ze.textures[un]=Pi.texture,ze.min[un]=Pi.boundingBox.min,ze.max[un]=Pi.boundingBox.max,ze.resolution[un]=Pi.resolution,ze.intensity[un]=Pi.intensity,un++);for(let Pi in ze)ze[Pi].length=un;pn.probesSH.value=ze.textures,pn.probesMin.value=ze.min,pn.probesMax.value=ze.max,pn.probesResolution.value=ze.resolution,pn.probesIntensity.value=ze.intensity}so.upload(O,cf(Ft),pn,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(so.upload(O,cf(Ft),pn,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(O,"center",Y.center),ve.setValue(O,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(O,"normalMatrix",Y.normalMatrix),ve.setValue(O,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let ze=q.uniformsGroups;for(let un=0,Pi=ze.length;un<Pi;un++){let df=ze[un];Et.update(df,Rn),Et.bind(df,Rn)}}return Rn}function E0(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function A0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,F,J){let q=Wt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=F,Wt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let J=Wt.get(E);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,J=0){nt=E,$=F,W=J;let q=null,Y=!1,bt=!1;if(E){let wt=Wt.get(E);if(wt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,wt.__webglFramebuffer),V.copy(E.viewport),Z.copy(E.scissor),pt=E.scissorTest,xt.viewport(V),xt.scissor(Z),xt.setScissorTest(pt),H=-1;return}else if(wt.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(wt.__hasExternalTextures)Kt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(wt.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Gt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?q=Gt[F][J]:q=Gt[F],Y=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?q=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[J]:q=Gt,V.copy(E.viewport),Z.copy(E.scissor),pt=E.scissorTest}else V.copy(Pt).multiplyScalar(rt).round(),Z.copy(st).multiplyScalar(rt).round(),pt=Dt;if(J!==0&&(q=P),xt.bindFramebuffer(O.FRAMEBUFFER,q)&&xt.drawBuffers(E,q),xt.viewport(V),xt.scissor(Z),xt.setScissorTest(pt),Y){let wt=Wt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,J)}else if(bt){let wt=F;for(let It=0;It<E.textures.length;It++){let Gt=Wt.get(E.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,Gt.__webglTexture,J,wt)}}else if(E!==null&&J!==0){let wt=Wt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,J)}H=-1};function uf(E){let F=Wt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Le.textureFormatReadable(E.format),F.__typeReadable=Le.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,J,q,Y,bt,Ut,wt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Gt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let Jt=E.textures[wt],fe=Jt.format,Ot=Jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let ce=uf(Jt);if(ce.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&J>=0&&J<=E.height-Y&&O.readPixels(F,J,q,Y,mt.convert(fe),mt.convert(Ot),bt)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,F,J,q,Y,bt,Ut,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(F>=0&&F<=E.width-q&&J>=0&&J<=E.height-Y){let Gt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let Jt=E.textures[wt],fe=Jt.format,Ot=Jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let ce=uf(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(F,J,q,Y,mt.convert(fe),mt.convert(Ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);let Oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Np(O,Oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ke),O.deleteSync(Oe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(E.image.width*q),bt=Math.floor(E.image.height*q),Ut=F!==null?F.x:0,wt=F!==null?F.y:0;Kt.setTexture2D(E,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Ut,wt,Y,bt),xt.unbindTexture()},this.copyTextureToTexture=function(E,F,J=null,q=null,Y=0,bt=0){let Ut,wt,It,Gt,Jt,fe,Ot,ce,Ke,Oe=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(J!==null)Ut=J.max.x-J.min.x,wt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,Jt=J.min.y,fe=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-Y);Ut=Math.floor(E.width*ve),wt=Math.floor(E.height*ve),E.isDataArrayTexture?It=Oe.depth:E.isData3DTexture?It=Math.floor(Oe.depth*ve):It=1,Gt=0,Jt=0,fe=0}q!==null?(Ot=q.x,ce=q.y,Ke=q.z):(Ot=0,ce=0,Ke=0);let De=mt.convert(F.format),An=mt.convert(F.type),Ft;F.isData3DTexture?(Kt.setTexture3D(F,0),Ft=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Kt.setTexture2DArray(F,0),Ft=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(F,0),Ft=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let On=xt.getParameter(O.UNPACK_ROW_LENGTH),Te=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),$s=xt.getParameter(O.UNPACK_SKIP_PIXELS),Rn=xt.getParameter(O.UNPACK_SKIP_ROWS),$a=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Oe.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Oe.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);let Ss=E.isDataArrayTexture||E.isData3DTexture,Zs=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ve=Wt.get(E),pn=Wt.get(F),ci=Wt.get(ve.__renderTarget),ze=Wt.get(pn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,ci.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let un=0;un<It;un++)Ss&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,Y,fe+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(F).__webglTexture,bt,Ke+un)),O.blitFramebuffer(Gt,Jt,Gt+Ut,Jt+wt,Ot,ce,Ot+Ut,ce+wt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Wt.has(E)){let ve=Wt.get(E),pn=Wt.get(F);xt.bindFramebuffer(O.READ_FRAMEBUFFER,G),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let ci=0;ci<It;ci++)Ss?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,Y,fe+ci):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,Y),Zs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,bt,Ke+ci):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,bt),Y!==0?O.blitFramebuffer(Gt,Jt,Gt+Ut,Jt+wt,Ot,ce,Ot+Ut,ce+wt,O.COLOR_BUFFER_BIT,O.NEAREST):Zs?O.copyTexSubImage3D(Ft,bt,Ot,ce,Ke+ci,Gt,Jt,Ut,wt):O.copyTexSubImage2D(Ft,bt,Ot,ce,Gt,Jt,Ut,wt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ft,bt,Ot,ce,Ke,Ut,wt,It,De,An,Oe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,bt,Ot,ce,Ke,Oe.width,Oe.height,It,De,Oe.data):O.texSubImage3D(Ft,bt,Ot,ce,Ke,Ut,wt,It,De,An,Oe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Ot,ce,Ut,wt,De,An,Oe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Ot,ce,Oe.width,Oe.height,De,Oe.data):O.texSubImage2D(O.TEXTURE_2D,bt,Ot,ce,Ut,wt,De,An,Oe);xt.pixelStorei(O.UNPACK_ROW_LENGTH,On),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,$s),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Rn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,$a),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ft),xt.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){$=0,W=0,nt=null,xt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var z1="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",ah=`uniform sampler2D tDepth; uniform mat4 pInv; 
vec3 vpos(vec2 u){ vec4 p=pInv*vec4(vec3(u,textureLod(tDepth,u,0.).r)*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,lh=class{constructor(t){this.r=t,this.cam=new lr(-1,1,1,-1,0,1),this.quad=new Ce(new bn(2,2)),this.quad.frustumCulled=!1,this.scene=new rs,this.scene.add(this.quad),this.waves=Array.from({length:4},()=>new Ee(0,0,0,0));let e=(s,r)=>new mn({vertexShader:z1,fragmentShader:s,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}])),depthTest:!1,depthWrite:!1}),i=()=>new dt;this.ao=e(`varying vec2 v; uniform mat4 proj; uniform vec2 res; ${ah}
      void main(){ vec3 p=vpos(v); if(-p.z>70.){ gl_FragColor=vec4(1.); return; }
        vec3 n=normalize(cross(dFdx(p),dFdy(p))); float rot=ign(gl_FragCoord.xy)*6.2832, occ=0.;
        float R=1.1, sr=R*proj[1][1]/-p.z*.5; 
        for(int i=0;i<14;i++){ float t=(float(i)+.5)/14., a=rot+float(i)*2.39996; 
          vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*sr*t; vec3 d=vpos(v+o)-p; float l=dot(d,d);
          occ+=max(0.,dot(d,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.,0.,l)*(.25+t); }
        gl_FragColor=vec4(vec3(clamp(1.-occ*.22,0.,1.)),1.); }`,{tDepth:null,pInv:null,proj:null,res:i()}),this.aoBlur=e("varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++) s+=texture2D(t,v+(vec2(x,y)+.5)*px).r; gl_FragColor=vec4(vec3(s/16.),1.); }",{t:null,px:i()}),this.haze=e(`varying vec2 v; uniform sampler2D t,tAO; uniform float aoAmt,dens,low,time; uniform vec3 fogC,sunC,sunD,eye; uniform mat4 camW; ${ah}
      void main(){ vec3 c=texture2D(t,v).rgb; c=min(c,vec3(40.)); float raw=textureLod(tDepth,v,0.).r; vec3 p=vpos(v); float d=length(p);
        if(raw<.9999999){ c*=mix(1.,textureLod(tAO,v,0.).r,aoAmt);
          vec3 w=(camW*vec4(p,1.)).xyz, r=(w-eye)/d; float s=max(dot(r,sunD),0.);
          float far=1.-exp(-pow(d*dens,1.35)); // distance haze, then mist lying in the low ground
          float y0=eye.y, y1=w.y, k=.16, a=abs(y1-y0)<.05?exp(-k*max(y0,0.)):(exp(-k*max(y0,0.))-exp(-k*max(y1,0.)))/(k*(y1-y0)); float n=.75+.25*sin(w.x*.05+time*.12+1.7*sin(w.z*.043)); float mist=1.-exp(-d*low*max(a,0.)*n);
          vec3 f=mix(fogC,sunC,pow(s,7.)*.55); c=mix(c,f,clamp(1.-(1.-far)*(1.-mist),0.,.97)); }
        gl_FragColor=vec4(c,1.); }`,{t:null,tAO:null,tDepth:null,pInv:null,aoAmt:1,dens:.002,low:0,time:0,fogC:null,sunC:null,sunD:null,eye:null,camW:null}),this.down=e(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float thr;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*px).rgb,vec3(30.)); return c; }
      void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)); vec3 c=s(vec2(0));
        vec3 r=a*.15+b*.06+c*.16; if(thr>0.){ float l=max(r.r,max(r.g,r.b)); r*=smoothstep(thr*.55,thr*1.9,l); r/=1.+l*.04; } gl_FragColor=vec4(r,1.); }`,{t:null,px:i(),thr:0}),this.up=e(`varying vec2 v; uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(t,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)))/16.; gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.); }`,{t:null,b:null,px:i(),k:1}),this.rays=e(`varying vec2 v; uniform sampler2D t; uniform vec2 sun; uniform float on; ${ah}
      void main(){ vec2 d=(sun-v)/64.; vec2 u=v+d*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
        for(int i=0;i<64;i++){ float sky=step(.9999999,texture2D(tDepth,u).r); vec2 q=u-sun; q.x*=1.7; c+=min(texture2D(t,u).rgb,vec3(3.))*sky*w*exp(-dot(q,q)*16.); w*=.972; u+=d; }
        gl_FragColor=vec4(c/64.*on,1.); }`,{t:null,tDepth:null,pInv:null,sun:i(),on:1}),this.final=e(`varying vec2 v; uniform sampler2D t,tB,tR; uniform vec2 res,sun; uniform float time,flash,ca,fade,sat,sunOn,bloomK; uniform vec4 waves[4]; uniform vec3 tint,sunCol; ${ah}
      vec3 aces(vec3 x){ mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
        x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
      void main(){ vec2 u=v, as=vec2(res.x/res.y,1.); 
        for(int i=0;i<4;i++){ vec4 w=waves[i]; if(w.w<=0.) continue; vec2 d=(v-w.xy)*as; float l=length(d), k=smoothstep(.07,0.,abs(l-w.z)); u-=d/max(l,1e-3)/as*k*w.w*.045; }
        vec2 c=u-.5; float r2=dot(c,c); vec2 o=c*r2*ca;
        vec3 col=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);
        vec3 bl=texture2D(tB,u).rgb; col+=bl*bloomK; col+=texture2D(tR,u).rgb*sunCol*.34;
        if(sunOn>0.){ vec2 s=sun-.5, p=v-.5; vec3 f=vec3(0.); // soft lens ghosts and an anamorphic streak
          for(int i=0;i<5;i++){ float k=-.35-float(i)*.33; float R=.03+.028*float(i*i%5); float l=length((p-s*k)*as); f+=smoothstep(R,R*.82,l)*(.35+.65*smoothstep(0.,R,l))*mix(vec3(1.,.5,.3),vec3(.3,.7,1.),fract(float(i)*.37))*.006; }
          vec2 q=(v-sun)*as; f+=sunCol*exp(-abs(q.y)*220.)*exp(-abs(q.x)*3.4)*.03; col+=f*sunOn; }
        col=mix(col,tint*dot(col,vec3(.4)),clamp(flash*(.25+r2*2.2),0.,.85)); 
        col*=1.-smoothstep(.12,.95,r2*1.9)*.4; 
        col=aces(col*1.5); 
        float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,sat); 
        col=mix(col,col*col*(3.-2.*col),.3); col+=vec3(.002,0.,.006)*(1.-l);
        col=mix(col*12.92,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        col+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453)-.5  )*.012;
        gl_FragColor=vec4(col*fade,1.); }`,{t:null,tB:null,tR:null,tDepth:null,pInv:null,res:i(),sun:i(),time:0,flash:0,ca:.03,fade:1,sat:1.1,sunOn:1,bloomK:.5,waves:this.waves,tint:new Yt(1,.8,.6),sunCol:new Yt}),this.targets=[]}size(t,e,i){this.targets.forEach(r=>{r.depthTexture?.dispose(),r.dispose()}),this.targets=[];let s=(r,o,a={})=>{let l=new kn(Math.max(1,r|0),Math.max(1,o|0),{type:Gn,depthBuffer:!1,...a});return this.targets.push(l),l};this.w=t,this.h=e,this.q=i,this.main=s(t,e,{depthBuffer:!0,samples:i.aa,depthTexture:new gi(t,e,Tn)}),this.dofRT=s(t,e),this.aoA=s(t/2,e/2,{type:Sn}),this.aoB=s(t/2,e/2,{type:Sn}),this.raysRT=s(t/4,e/4),this.mips=[],this.ups=[];for(let r=1;r<=6;r++)this.mips.push(s(t>>r,e>>r)),r<6&&this.ups.push(s(t>>r,e>>r))}pass(t,e,i){for(let s in i){let r=t.uniforms[s];r.value?.isVector2&&Array.isArray(i[s])?r.value.set(...i[s]):r.value=i[s]}this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i){let{w:s,h:r}=this,o=this.main.depthTexture,a=e.projectionMatrixInverse;this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(t,e),this.q.ao&&(this.pass(this.ao,this.aoA,{tDepth:o,pInv:a,proj:e.projectionMatrix,res:[s,r]}),this.pass(this.aoBlur,this.aoB,{t:this.aoA.texture,px:[2/s,2/r]})),this.pass(this.haze,this.dofRT,{t:this.main.texture,tAO:this.aoB.texture,aoAmt:this.q.ao?.85:0,tDepth:o,pInv:a,dens:i.dens,low:i.low,time:i.time,fogC:i.fogC,sunC:i.sunCol,sunD:i.sunD,eye:e.position,camW:e.matrixWorld});let l=this.dofRT;this.mips.forEach((c,h)=>{this.pass(this.down,c,{t:l.texture,px:[1/l.width,1/l.height],thr:h?0:1.3}),l=c});for(let c=4;c>=0;c--)this.pass(this.up,this.ups[c],{t:l.texture,b:this.mips[c].texture,px:[1/l.width,1/l.height],k:.95}),l=this.ups[c];this.q.rays&&this.pass(this.rays,this.raysRT,{t:this.dofRT.texture,tDepth:o,pInv:a,sun:i.sun,on:i.sunOn}),this.pass(this.final,null,{t:this.dofRT.texture,tB:l.texture,tR:this.raysRT.texture,tDepth:o,pInv:a,res:[s,r],sun:i.sun,sunOn:i.sunOn*i.sunVis,time:i.time,flash:i.flash,ca:i.ca,fade:i.fade,sat:i.sat,tint:i.tint,sunCol:i.sunCol})}};var uh=[{px:45e4,aa:0,ao:!1,dof:!1,rays:!1,shadow:1024},{px:9e5,aa:0,ao:!1,dof:!1,rays:!0,shadow:2048},{px:15e5,aa:4,ao:!0,dof:!1,rays:!0,shadow:2048},{px:24e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096},{px:52e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096}],ch=19.5,hh=class{level=uh.length-1;done=!1;limit=ch;seen=[];buf=[];sum=0;wait=500;set(t){let e=t!==this.level;return this.level=t,e&&(this.wait=250),e}frame(t){if(this.wait>0)return this.wait-=t,!1;this.buf.push(t),this.sum+=t;let[e,i]=this.done?[90,3e3]:[24,600];if(this.buf.length<e&&(this.sum<i||this.buf.length<4))return!1;let s=this.buf.sort((l,c)=>l-c).slice(0,Math.max(3,Math.floor(this.buf.length*.9))),r=s.reduce((l,c)=>l+c)/s.length;if(this.buf=[],this.sum=0,this.done)return r>this.limit&&this.level>0&&this.set(this.level-1);if(this.seen.push({level:this.level,m:r}),r>ch&&this.level>0)return this.set(r>100?0:Math.max(0,this.level-(r>45?2:1)));let o=Math.min(...this.seen.map(l=>l.m)),a=r<=ch?{level:this.level,m:r}:this.seen.find(l=>l.m<=o*1.1);return this.done=!0,this.limit=Math.max(ch,a.m*1.25),this.set(a.level)}};var $t=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ve=(n,t,e)=>n+(t-n)*e,Ue=(n,t,e)=>{let i=$t((e-n)/(t-n));return i*i*(3-2*i)};function Be(n,t=0,e=0){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,873357470);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,1597334677),((i^i>>>15)>>>0)/4294967296}function Mi(n){let t=0;return()=>Be(n,++t,77)}var bm=n=>n*n*n*(n*(n*6-15)+10);function bi(n,t){let e=Math.floor(n),i=Math.floor(t),s=bm(n-e),r=bm(t-i);return Ve(Ve(Be(e,i),Be(e+1,i),s),Ve(Be(e,i+1),Be(e+1,i+1),s),r)*2-1}function Aa(n,t,e=4){let i=.5,s=0;for(let r=0;r<e;r++)s+=i*bi(n,t),n=n*2.03+17.1,t=t*2.03-9.7,i*=.5;return s}function dh(n,t,e=5){let i=.5,s=0,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(bi(n,t)),l=a*a*r;s+=i*l,r=$t(l*1.6),n=n*2.07+5.3,t=t*2.07+11.9,i*=.5}return s}var tn=360,Ei=288,Si=2*tn/Ei,mr=330,wi=Ei+1,si=n=>30+45*Math.sin(n*.011)+20*Math.sin(n*.027+1),pr=si(0),Ti={x:pr,z:0,half:28,w:2.6},Bs={x0:50,x1:69,z:238,w:1.5,y:1.1},Hn=[{id:"home",name:"Sallow End",x:-200,z:50,r:46,y:8,safe:!0,bell:"the Goodwife"},{id:"quay",name:"Tarry Quay",x:34,z:236,r:26,y:2.6,safe:!0},{id:"bridge",name:"Kettlebridge",x:pr+46,z:-4,r:20,y:5},{id:"gloam",name:"Hob's Clearing",x:190,z:-40,r:20,y:10,bell:"Old Hob"},{id:"shard",name:"The Widow's Shelf",x:206,z:-226,r:19,y:47,bell:"the Widow"},{id:"fen",name:"The Sunken Chapel",x:222,z:218,r:20,y:1.5,bell:"Drowned Tom"},{id:"barrow",name:"Lark Barrow",x:-176,z:-226,r:15,y:21}],Ye=n=>Hn.find(t=>t.id===n),wm=[[[-200,50],[-150,46],[-95,20],[-40,10],[pr-28,0,4]],[[pr+28,0,4],[pr+60,-4],[120,-2],[152,-24],[190,-40]],[[190,-40],[214,-78,13],[188,-118,21],[222,-150,29],[184,-182,38],[206,-226]],[[120,-2,8],[134,50],[122,104],[156,150,1.6],[190,176,1.3],[222,218]],[[-150,46],[-112,110],[-52,168],[-4,214],[34,236]],[[-200,50],[-206,-20],[-178,-90],[-204,-160],[-176,-226]]],fh=(n,t)=>1-Ue(95,165,Math.hypot(n-222,t-222)),Ra=(n,t)=>1-Ue(70,185,Math.hypot(n-215,t+240)),Ca=(n,t)=>Ue(-60,-170,t)*(1-Ue(-60,0,n-si(t)+20));function Sm(n,t){let e=fh(n,t),i=Ra(n,t),s=Ca(n,t),r=7.5+Aa(n/150,t/150,3)*15+Aa(n/36+9,t/36,3)*2.6;r+=s*(9+dh(n/120,t/120,3)*14)+i*(12+dh(n/92+3,t/92,5)*62),r=Math.max(r,1.8+r*.1),r=Ve(r,.55+bi(n/15,t/15)*1.15+bi(n/5,t/5)*.28,e);let o=Ue(290,350,Math.max(Math.abs(n),Math.abs(t))+bi(n/40,t/40)*12);return r+=o*(22+dh(n/70,t/70,4)*60),Ve(-2.8,r,Ue(7,26,Math.abs(n-si(t))))}function G1(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],o=$t(((n-e[0])*s+(t-e[1])*r)/(s*s+r*r));return[Math.hypot(n-e[0]-s*o,t-e[1]-r*o),o]}function Tm(n=7){for(let D of wm)for(let V of D)V[2]??=Hn.find(Z=>Z.x===V[0]&&Z.z===V[1])?.y??Math.max(1.4,Sm(V[0],V[1]));let t=new Float32Array(wi*wi),e=new Float32Array(wi*wi);for(let D=0;D<wi;D++)for(let V=0;V<wi;V++){let Z=V*Si-tn,pt=D*Si-tn,B=Sm(Z,pt),j=99,ot=0;for(let kt of Hn){let Pt=Math.hypot(Z-kt.x,pt-kt.z);Pt<kt.r*1.7&&(B=Ve(kt.y+bi(Z/9,pt/9)*.12,B,Ue(kt.r*.85,kt.r*1.7,Pt)))}let gt=Z+bi(Z/11,pt/11)*2.5,rt=pt+bi(Z/11+40,pt/11)*2.5;for(let kt of wm)for(let Pt=1;Pt<kt.length;Pt++){let[st,Dt]=G1(gt,rt,kt[Pt-1],kt[Pt]);st<j&&(j=st,ot=Ve(kt[Pt-1][2],kt[Pt][2],Dt*Dt*(3-2*Dt)))}let Tt=Ue(20,27,Math.abs(Z-si(pt)));B=Ve(B,ot,(1-Ue(3.2,12,j))*Tt),t[D*wi+V]=B,e[D*wi+V]=Tt>.5?j:99}let i=(D,V,Z)=>{let pt=$t((V+tn)/Si,0,Ei-.001),B=$t((Z+tn)/Si,0,Ei-.001),j=pt|0,ot=B|0,gt=pt-j,rt=B-ot,Tt=ot*wi+j,kt=D[Tt],Pt=D[Tt+1],st=D[Tt+wi],Dt=D[Tt+wi+1];return gt+rt<1?kt+(Pt-kt)*gt+(st-kt)*rt:Dt+(st-Dt)*(1-gt)+(Pt-Dt)*(1-rt)},s=(D,V)=>i(t,D,V),r=(D,V)=>i(e,D,V),o=(D,V)=>Math.abs(V-Ti.z)<Ti.w&&Math.abs(D-pr)<Ti.half+1?4+1.5*Math.max(0,1-((D-pr)/Ti.half)**2):-99,a=(D,V)=>D>Bs.x0&&D<Bs.x1&&Math.abs(V-Bs.z)<Bs.w?Bs.y:-99,l=(D,V)=>Math.max(s(D,V),o(D,V),a(D,V)),c=(D,V)=>Math.hypot(s(D+1.2,V)-s(D-1.2,V),s(D,V+1.2)-s(D,V-1.2))/2.4,h=Mi(n),d=[],u=[],f=[],p=[],y=[],x=[],g=new Map,_=(D,V,Z)=>Hn.some(pt=>Math.hypot(D-pt.x,V-pt.z)<pt.r*Z),w=[[-142,88,40,34,.3],[-262,104,44,36,-.2],[-258,-2,36,40,.1],[-120,-12,44,26,-.25],[-196,126,46,30,.05]],M=(D,V)=>w.some(([Z,pt,B,j,ot])=>{let gt=D-Z,rt=V-pt;return Math.abs(gt*Math.cos(ot)+rt*Math.sin(ot))<B/2&&Math.abs(rt*Math.cos(ot)-gt*Math.sin(ot))<j/2}),S=new Set;for(let D=0;D<11e3;D++){let V=(h()*2-1)*345,Z=(h()*2-1)*345,pt=h(),B=s(V,Z),j=fh(V,Z),ot=Ra(V,Z),gt=Ca(V,Z),rt=V>si(Z)+15,Tt=bi(V/28+50,Z/28)*.5+.5,kt=rt?.55+.5*Tt:.03+.3*Tt**4;if(kt=Ve(kt,.05+.1*Tt,gt),kt=Ve(kt,.3*Tt,ot),kt=Ve(kt,.14,j),pt>kt||B<.5||B>52||r(V,Z)<4.5||_(V,Z,1.02)||c(V,Z)>.85||M(V,Z))continue;let Pt=Math.round(V/2.8)+","+Math.round(Z/2.8);if(S.has(Pt))continue;S.add(Pt);let st=j>.45?2:ot>.25||B>20||rt&&bi(V/60,Z/60+7)>.12?0:1;d.push({x:V,z:Z,y:B,s:.8+h()*.6,a:h()*6.28,type:st,r:st===1?.42:.32})}for(let D=0;D<1500;D++){let V=(h()*2-1)*345,Z=(h()*2-1)*345,pt=Ra(V,Z)+Ca(V,Z)*.4,B=s(V,Z);if(h()>.05+pt*.7||B<-1||r(V,Z)<5||_(V,Z,1))continue;let j=.4+h()**3*2.4;u.push({x:V,z:Z,y:B,s:j,a:h()*6.28,r:j*.8})}for(let D=0;D<900&&p.length<90;D++){let V=(h()*2-1)*320,Z=(h()*2-1)*320;s(V,Z)>.5&&c(V,Z)<.5&&r(V,Z)>2&&r(V,Z)<45&&!M(V,Z)&&p.push({x:V,z:Z,y:s(V,Z),on:!0})}let b=(D,V,Z,pt,B,j,ot)=>f.push({type:D,x:V,z:Z,w:pt,d:B,rot:j,h:ot,y:s(V,Z),seed:Be(V,Z)}),m=(D,V,Z,pt,B,j)=>{for(let[ot,gt,rt=1]of Z){let Tt=ot*Math.PI/180;b(V,D.x+Math.cos(Tt)*gt,D.z+Math.sin(Tt)*gt,pt*rt,B,-Tt+Math.PI/2,j)}},v=Ye("home"),R=Ye("quay"),A=Ye("bridge"),I=Ye("gloam"),U=Ye("shard"),P=Ye("fen"),G=Ye("barrow");m(v,"house",[[14,31],[62,29,1.2],[96,31],[132,28],[168,32,1.25],[206,30],[244,31,1.1],[306,29],[330,38]],8,6,3),m(R,"house",[[70,17],[115,19,1.15],[165,18],[310,17]],7,5.4,2.8),m(A,"wall",[[28,15,1.2],[60,16],[110,15,.7],[200,13,.6],[246,15],[290,15,1.3],[326,16]],7,1.1,3.2),b("tower",A.x+4,A.z-19,5,5,.2,7),b("tower",A.x-2,A.z+19,5,5,-.1,4.5),m(U,"wall",[[40,13],[150,13],[320,13,.8]],6,1,2.4),m(P,"wall",[[20,12],[75,12,1.2],[140,12,.8],[265,12],[320,12,1.1]],7,1,4.2),m(I,"tent",[[25,12],[75,13],[320,12],[255,13]],3.4,3.8,2.2),m(G,"stone",Array.from({length:9},(D,V)=>[V*40+12,11]),1.5,.8,3.4);for(let[D,V,Z]of[[I,5,6],[v,9,-8],[R,2,3],[A,3,2],[U,6,5]])y.push({x:D.x+V,z:D.z+Z,y:s(D.x+V,D.z+Z)});let k=[{id:0,x:A.x+5,z:A.z-13.5,loot:{weapon:"spear",coin:14}},{id:1,x:G.x,z:G.z,loot:{weapon:"longsword",coin:30}},{id:2,x:I.x+11,z:I.z-2,loot:{arrows:14,coin:35,salve:1}},{id:3,x:U.x-9,z:U.z-3,loot:{weapon:"crossbow",bolts:12,coin:30}},{id:4,x:P.x+7,z:P.z+5,loot:{salve:3,coin:60}},{id:5,x:168,z:96,loot:{coin:40,stone:2,bolts:6}},{id:6,x:-262,z:-120,loot:{coin:25,arrows:10,salve:1}}].map(D=>({...D,y:l(D.x,D.z),open:!1})),$=Hn.filter(D=>D.bell).map(D=>({id:D.id,name:D.bell,x:D.x,z:D.z,y:s(D.x,D.z),rung:D.id==="home"})),W=(D,V,Z,pt)=>{let B=[D,V,Z,pt],j=Z+1;for(let ot=Math.floor((D-j)/8);ot<=Math.floor((D+j)/8);ot++)for(let gt=Math.floor((V-j)/8);gt<=Math.floor((V+j)/8);gt++){let rt=ot*1e3+gt;g.has(rt)?g.get(rt).push(B):g.set(rt,[B])}};for(let D of d)W(D.x,D.z,D.r);for(let D of u)D.s>.6&&W(D.x,D.z,D.r);for(let D of y)W(D.x,D.z,.7);for(let D of k)W(D.x,D.z,.5);for(let D of $)for(let[V,Z]of[[-1,-1],[1,-1],[-1,1],[1,1]])W(D.x+V*1.5,D.z+Z*1.5,.38);return{H:t,height:s,ground:l,slope:c,roadDist:r,field:M,trees:d,rocks:u,boxes:f,herbs:p,fires:y,chests:k,bells:$,push:(D,V)=>{for(let[Z,pt,B]of g.get(Math.floor(D.x/8)*1e3+Math.floor(D.z/8))??[]){let j=D.x-Z,ot=D.z-pt,gt=Math.hypot(j,ot),rt=B+V;gt<rt&&gt>1e-4&&(D.x=Z+j/gt*rt,D.z=pt+ot/gt*rt)}for(let Z of f){let pt=D.x-Z.x,B=D.z-Z.z;if(pt*pt+B*B>120)continue;let j=Math.cos(Z.rot),ot=Math.sin(Z.rot),gt=pt*j-B*ot,rt=pt*ot+B*j,Tt=Z.w/2+V-Math.abs(gt),kt=Z.d/2+V-Math.abs(rt);Tt<=0||kt<=0||(Tt<kt?gt+=Math.sign(gt||1)*Tt:rt+=Math.sign(rt||1)*kt,D.x=Z.x+gt*j+rt*ot,D.z=Z.z-gt*ot+rt*j)}},inBox:(D,V,Z,pt=0)=>f.some(B=>{let j=D-B.x,ot=Z-B.z;if(j*j+ot*ot>120||V>B.y+B.h+pt)return!1;let gt=Math.cos(B.rot),rt=Math.sin(B.rot);return Math.abs(j*gt-ot*rt)<B.w/2+pt&&Math.abs(j*rt+ot*gt)<B.d/2+pt})}}var gd={hearth:"Hearthfold",moor:"Larkmoor",wend:"The Saltwend",gloam:"Gloamwood",shard:"Shardfell",fen:"The Drowned Fen"};function Ia(n,t){return fh(n,t)>.45?"fen":Ra(n,t)>.35?"shard":Math.abs(n-si(t))<32?"wend":n>si(t)?"gloam":Ca(n,t)>.5?"moor":"hearth"}var Em=(n,t)=>({fen:fh(n,t),mount:Ra(n,t),moor:Ca(n,t),east:Ue(10,40,n-si(t))});var Id={};C0(Id,{ARMOR:()=>ks,ARSENAL:()=>gr,DUTIES:()=>_h,KINDS:()=>gh,LEFT:()=>Md,MIRROR:()=>Da,RANKS:()=>Wn,RIGHT:()=>mh,SKILLS:()=>po,THRUST:()=>uo,UP:()=>ho,WEAPONS:()=>oi,angDiff:()=>Vn,assign:()=>Sd,bellsWon:()=>fs,canPromote:()=>Ed,encounter:()=>yd,enlist:()=>Ad,foesNear:()=>us,followers:()=>Yi,gain:()=>Fe,hostile:()=>ds,inFight:()=>Ai,lv:()=>$e,newGame:()=>xh,nextRank:()=>xr,night:()=>wd,parryWindow:()=>Lm,rand:()=>ge,report:()=>Td,retry:()=>Rd,saveOf:()=>bd,say:()=>gn,sleep:()=>vh,spawn:()=>hs,standing:()=>ri,step:()=>Cd,strikeDamage:()=>ph,take:()=>vd,weaponOf:()=>xn,xpNeed:()=>Pa});var ho=0,mh=1,Md=2,uo=3,Da=[0,2,1,3],Vn=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),cn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),qi=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),oi={sword:{name:"Arming sword",skill:"sword",dmg:25,reach:1.75,spd:1.12,cost:13,pen:.12,thrust:.22,guard:1,shield:!0,price:40},longsword:{name:"Longsword",skill:"sword",dmg:34,reach:2.1,spd:1,cost:17,pen:.18,thrust:.3,guard:1.15,price:110},spear:{name:"Spear",skill:"pole",dmg:27,reach:2.75,spd:.95,cost:14,pen:.3,thrust:.32,guard:.8,price:60},axe:{name:"War axe",skill:"pole",dmg:36,reach:1.7,spd:.84,cost:20,pen:.5,thrust:0,guard:.75,price:75},bow:{name:"Hunting bow",skill:"bow",dmg:44,ammo:"arrows",speed:46,draw:.95,pen:.3,price:50},crossbow:{name:"Crossbow",skill:"bow",dmg:68,ammo:"bolts",speed:62,draw:.25,reload:2.8,pen:.78,price:140},sickle:{name:"Reed sickle",skill:"sword",dmg:21,reach:1.55,spd:1.05,cost:12,pen:.1,thrust:.1,guard:.6},lance:{name:"Eel lance",skill:"pole",dmg:24,reach:2.8,spd:.9,cost:14,pen:.35,thrust:.25,guard:.8},maul:{name:"Anchor maul",skill:"pole",dmg:38,reach:1.9,spd:.7,cost:20,pen:.6,thrust:0,guard:1},mast:{name:"Broken mast",skill:"pole",dmg:52,reach:3.5,spd:.68,cost:16,pen:.6,thrust:0,guard:1.4}},gr=["sword","longsword","spear","axe","bow","crossbow"],ks=[{name:"Padded coat",v:.15},{name:"Mail shirt",v:.34,price:120},{name:"Coat of plates",v:.5,price:260}],po={sword:"Swordsmanship",bow:"Archery",pole:"Polearms and axes",athl:"Athletics",surv:"Survival",speech:"Speech",lead:"Leadership",stealth:"Stealth"},Pa=n=>12+n*3,Wn=[{name:"Recruit",pay:6,men:0},{name:"Watchman",pay:10,men:1,duties:2,standing:10,bells:0},{name:"Corporal",pay:15,men:2,duties:5,standing:25,bells:1},{name:"Sergeant",pay:24,men:4,duties:9,standing:45,bells:2},{name:"Lieutenant",pay:38,men:6,duties:15,standing:70,bells:3},{name:"Captain",pay:60,men:8,duties:25,standing:100,bells:3}],gh={watchman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"spear",block:.45,wind:.55,cd:1.5,spd:4.5},swordsman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"sword",shield:!0,block:.55,wind:.5,cd:1.5,spd:4.5},folk:{name:"Villager",side:"watch",hp:40,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4.2,meek:!0},cutthroat:{name:"Outlaw",side:"outlaw",hp:62,armor:.1,w:"axe",block:.2,wind:.66,cd:1.7,spd:4.6,coin:9},deserter:{name:"Deserter",side:"outlaw",hp:78,armor:.3,w:"sword",shield:!0,block:.5,wind:.58,cd:1.5,spd:4.5,coin:14},poacher:{name:"Poacher",side:"outlaw",hp:48,armor:.05,w:"bow",block:0,wind:1.25,cd:2.2,spd:4.4,coin:8},annick:{name:"Red Annick",side:"outlaw",hp:150,armor:.42,w:"longsword",block:.6,wind:.5,cd:1.1,spd:4.7,coin:70,poise:1},scout:{name:"Gleaner scout",side:"host",hp:42,armor:0,w:"sickle",block:.15,wind:.55,cd:1.4,spd:5.5,coin:6,horn:!0},gleaner:{name:"Gleaner",side:"host",hp:56,armor:.05,w:"sickle",block:.2,wind:.55,cd:.95,spd:5,coin:5},lancer:{name:"Eel lancer",side:"host",hp:74,armor:.22,w:"lance",block:.35,wind:.7,cd:1.7,spd:4,coin:10,rank:!0},shellback:{name:"Shellback",side:"host",hp:105,armor:.82,w:"maul",block:.1,wind:.85,cd:2,spd:3.3,coin:20,poise:1},hulk:{name:"Silt hulk",side:"host",hp:300,armor:.5,w:"mast",block:0,wind:1.05,cd:1.5,spd:3.5,coin:90,poise:2,size:1.65},hart:{name:"Hart",side:"wild",hp:36,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:9,meek:!0,beast:!0}},Rm={gloam:[["cutthroat",6,6],["deserter",-5,5],["poacher",-8,-6],["annick",1,5]],shard:[["shellback",4,4],["gleaner",-6,3],["shellback",-4,-6]],fen:[["lancer",7,-2],["lancer",7,2],["gleaner",-6,6],["hulk",0,5]]},xd=["Wat Pellow","Ines Carrow","Dunstan Hale","Perrin Oake","Sabra Flint","Colm Rudd","Hesper Lyle","Jory Teague","Bettany Crake","Anselm Roe"],ge=n=>Be(n.seed,++n.rn,5),fo=(n,t)=>t[Math.floor(ge(n)*t.length)],$e=(n,t)=>n.skill[t].lv;function Fe(n,t,e){let i=n.skill[t];if(!(i.lv>=100))for(i.xp+=e;i.xp>=Pa(i.lv)&&i.lv<100;)i.xp-=Pa(i.lv),i.lv++,n.ev.push({t:"skill",k:t,lv:i.lv})}var gn=(n,t,e="")=>n.ev.push({t:"say",text:t,kind:e}),ri=(n,t)=>{n.standing=$t(n.standing+t,-50,200)};function hs(n,t,e,i,s={}){let r=gh[t],o={x:e,z:i};n.W.push(o,.4);let a={id:++n.ids,kind:t,k:r,side:r.side,name:r.name,x:o.x,z:o.z,y:n.W.ground(o.x,o.z),yaw:ge(n)*6.28,v:0,hp:r.hp,max:r.hp,st:100,armor:r.armor,w:r.w,shield:!!r.shield,size:r.size??1,home:{x:o.x,z:o.z},act:null,guard:!1,gdir:0,gT:-9,gOff:-9,cd:.5+ge(n),notice:0,aware:!1,orbit:ge(n)<.5?-1:1,stT:0,poiseT:0,think:0,...s};return n.f.push(a),a}function Cm(n,t){let e=Ye(t);for(let[i,s,r]of Rm[t])hs(n,i,e.x+s,e.z+r,{site:t})}function xh(n,t=1,e=null){let i={W:n,seed:t,rn:0,ids:0,time:0,clock:8.2,day:1,f:[],shots:[],ev:[],talk:null,lock:0,encT:40,near:null,skill:{},standing:0,rank:0,duties:0,owed:0,offences:0,duty:null,bonds:{},met:{},kills:0,story:0,safeT:0,hornT:0,over:0,killer:null};for(let r in po)i.skill[r]={lv:5,xp:0};i.bag={coin:12,salve:2,stone:1,arrows:16,bolts:0,meat:0},i.arms={sword:1,bow:1},i.armorLv=0;for(let r of n.bells)r.rung=r.id==="home";for(let r of n.chests)r.open=!1;for(let r of n.herbs)r.on=!0;e&&W1(i,e);let s=Ye("home");return i.p=hs(i,"swordsman",s.x+4,s.z+7,{name:"You",you:!0,hp:100,max:100,w:i.arms.sword?"sword":Object.keys(i.arms)[0],yaw:2.6,armor:ks[i.armorLv].v,pitch:0,mount:!1}),i.safe={x:i.p.x,z:i.p.z},i.horse={x:s.x+14,z:s.z+1,y:8,yaw:1,v:0,come:!1},V1(i),i}var H1=[["captain","Captain Ysolde Marrin","home",4,-6,"swordsman"],["mate","Wat Pellow","home",11,-6,"watchman"],["mate","Ines Carrow","home",9,-11,"swordsman"],["mate","Dunstan Hale","home",7,-9,"watchman"],["smith","Osk the smith","home",-10,9,"folk"],["elder","Maud Tarrow","home",-6,-5,"folk"],["folk","Villager","home",-14,-8,"folk"],["folk","Villager","home",2,17,"folk"],["trader","Bram Sallow","quay",5,1,"folk"],["folk","Ferryman","quay",-6,6,"folk"]];function V1(n){for(let[t,e,i,s,r,o]of H1){let a=Ye(i);hs(n,o,a.x+s,a.z+r,{role:t,name:e,named:!0})}for(let t of n.W.bells)t.rung?t.id!=="home"&&Im(n,t.id):Cm(n,t.id);for(let t=0;t<12;t++){let e=-300+ge(n)*580,i=-280+ge(n)*560;n.W.height(e,i)>.8&&!Hn.some(s=>Math.hypot(s.x-e,s.z-i)<s.r+15)&&hs(n,"hart",e,i)}}var Im=(n,t)=>{let e=Ye(t);hs(n,"watchman",e.x+4,e.z+4,{role:"patrol",name:fo(n,xd),keep:!0}),hs(n,"swordsman",e.x-4,e.z+3,{role:"patrol",name:fo(n,xd),keep:!0})},bd=n=>JSON.stringify({v:1,skill:n.skill,bag:n.bag,arms:n.arms,armorLv:n.armorLv,standing:n.standing,rank:n.rank,duties:n.duties,owed:n.owed,offences:n.offences,bonds:n.bonds,met:n.met,kills:n.kills,story:n.story,clock:n.clock,day:n.day,bells:n.W.bells.filter(t=>t.rung).map(t=>t.id),chests:n.W.chests.filter(t=>t.open).map(t=>t.id)});function W1(n,t){let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object"||e.v!==1)return;let i=(o,a,l,c)=>Number.isFinite(o)?$t(o,a,l):c,s=(o,a,l,c)=>Math.floor(i(o,a,l,c));for(let o in po)n.skill[o]={lv:s(e.skill?.[o]?.lv,1,100,5),xp:i(e.skill?.[o]?.xp,0,400,0)};for(let o in n.bag)n.bag[o]=s(e.bag?.[o],0,99999,n.bag[o]);let r={};for(let o of gr)Number.isFinite(e.arms?.[o])&&(r[o]=$t(e.arms[o],0,1));r.sword!==void 0&&(n.arms=r),n.armorLv=s(e.armorLv,0,ks.length-1,0),n.rank=s(e.rank,0,Wn.length-1,0),n.standing=i(e.standing,-50,200,0),n.day=s(e.day,1,1e6,1),n.clock=i(e.clock,0,23.99,8);for(let o of["duties","owed","offences","kills","story"])n[o]=s(e[o],0,1e6,0);for(let o of["bonds","met"])if(e[o]&&typeof e[o]=="object")for(let[a,l]of Object.entries(e[o]).slice(0,50))Number.isFinite(l)&&(n[o][a]=l);for(let o of n.W.bells)Array.isArray(e.bells)&&e.bells.includes(o.id)&&(o.rung=!0);for(let o of n.W.chests)o.open=Array.isArray(e.chests)&&e.chests.includes(o.id)}var wd=n=>{let t=n.clock;return t<5||t>20.5?1:t<7?(7-t)/2:t>18.5?(t-18.5)/2:0},ds=(n,t)=>n.side!==t.side&&n.side!=="wild"&&t.side!=="wild"&&!n.truce&&!t.truce,en=n=>n.hp>0,us=(n,t,e=n.p)=>n.f.filter(i=>en(i)&&ds(i,n.p)&&cn(i,e)<t),Ai=n=>n.f.some(t=>en(t)&&t.aware&&ds(t,n.p)&&cn(t,n.p)<45),xn=n=>oi[n.w],X1=(n,t)=>t.you?n.arms[t.w]??1:1,co=(n,t,e)=>{if(t.you&&n.arms[t.w]!==void 0){let i=n.arms[t.w];n.arms[t.w]=Math.max(0,i-e),i>.25&&n.arms[t.w]<=.25&&gn(n,`Your ${oi[t.w].name.toLowerCase()} is badly worn. Use a whetstone.`,"warn")}},La=(n,t)=>{n.st=Math.max(0,n.st-t),n.stT=.55};function ph({dmg:n,pen:t,armor:e,mult:i=1}){return n*i*(1-e*(1-Math.min(1,t)))}function _d(n,t,e,i,s,r){if(e.hp-=i,n.ev.push({t:"hit",x:e.x,y:e.y+1.2*e.size,z:e.z,n:i,glance:!r,id:e.id,by:t?.id,you:e.you,host:e.side==="host"}),t&&t.side!==e.side&&en(e)&&(e.aware=!0,e.truce=!1,e.foe=t.id,Pm(n,e)),t?.you&&e.side==="watch"&&q1(n,e),e.hp<=0)return Y1(n,t,e);if(e.mount){e.mount=!1,n.horse.x=e.x+1.5,n.horse.z=e.z,e.act={k:"stag",t:0,d:1};return}let o=e.k.poise??0;n.time>e.poiseT&&(o===0||i>(o===1?24:60))&&!(e.you&&e.act?.k==="strike")&&(e.act={k:"stag",t:0,d:e.you?.3:.42,dir:s},e.poiseT=n.time+1.1,e.guard=!1)}function q1(n,t){n.time<(n.offT??0)||(n.offT=n.time+4,n.offences++,ri(n,-12),gn(n,`You struck ${t.name}. Captain Marrin will hear of this.`,"warn"))}function Y1(n,t,e){if(e.hp=0,e.act={k:"dead",t:0},e.guard=!1,n.ev.push({t:"die",x:e.x,y:e.y,z:e.z,id:e.id,kind:e.kind}),e.you){n.over=n.time,n.killer=t?{name:t.name,left:t.hp/t.max,others:us(n,40).length}:null,e.mount=!1;return}(e.side==="host"||e.side==="outlaw")&&(e.loot={coin:Math.round((e.k.coin??0)*(.6+ge(n)*.8))},e.w==="axe"&&n.arms.axe===void 0&&(e.loot.weapon="axe"),e.w==="bow"&&(e.loot.arrows=6),ge(n)<.18&&(e.loot.stone=1),ge(n)<.15&&(e.loot.salve=1),ge(n)<.05&&(e.loot.coin+=40)),e.kind==="hart"&&(e.loot={meat:1+Math.floor($e(n,"surv")/30)}),t&&(t.you||t.follow)&&ds(e,n.p)&&(n.kills++,ri(n,e.k.poise?2:.5),t.follow&&Fe(n,"lead",5)),(n.duty?.target===e.id||n.duty?.targets?.includes(e.id)&&n.duty.targets.every(i=>!en(n.f.find(s=>s.id===i)??{hp:0})))&&Nm(n),e.follow&&e.named!==!0&&(ri(n,-2),gn(n,`${e.name} has fallen.`,"warn"))}function Pm(n,t){for(let e of n.f)e!==t&&en(e)&&e.side===t.side&&!e.aware&&!e.you&&cn(e,t)<20&&(e.aware=!0,e.notice=1,e.truce=!1)}function $1(n,t,e){let i=xn(t),s=e.dir===uo,r=i.reach*(t.size>1?1.1:1)+(s?.35:0)+.35,o=s?.3:e.dir===ho?.5:.95,a=0,l=n.f.filter(c=>c!==t&&en(c)&&!(c.side===t.side&&!(t.you&&cn(c,t)<1.5&&Math.abs(Vn(qi(t,c),t.yaw))<.25&&!c.follow))&&cn(t,c)<r+.3*(c.size-1)&&Math.abs(Vn(qi(t,c),t.yaw))<o&&Math.abs(c.y-t.y)<2.2&&!(c.truce&&!t.you)).sort((c,h)=>cn(t,c)-cn(t,h));for(let c of l)if(a>=(s||e.dir===ho?1:2)||(a++,Z1(n,t,c,e,i)))break;if(!a&&t.you){let c=Math.min(r,1.6),h=t.x+Math.sin(t.yaw)*c,d=t.z+Math.cos(t.yaw)*c;n.W.inBox(h,t.y+1,d)&&(n.ev.push({t:"clank",x:h,y:t.y+1.2,z:d}),co(n,t,.01))}}var Lm=(n,t)=>.24+(t.you?$e(n,xn(t).skill)*.0012:0);function Z1(n,t,e,i,s){if(e.act?.k==="dodge"&&e.act.t<.28)return e.you&&Fe(n,"athl",3),!1;let r=Math.abs(Vn(qi(e,t),e.yaw))<1.15,o=e.gdir===Da[i.dir],a=t.you?1+$e(n,s.skill)*.006:1,l=t.you&&!e.aware&&!e.follow&&e.side!=="watch"?2.6+$e(n,"stealth")*.01:1,c=.45+.55*X1(n,t),h=t.st<=1?.6:1,d=e.act?.k==="stag"&&e.act.parried?1.35:1,u=a*(1+.5*(i.charge??0))*l*c*h*d*(i.dir===ho?1.15:i.dir===uo?.95:1),f=s.pen+(i.dir===uo?s.thrust:0),p=xn(e),y=e.shield&&(!e.you||p.shield),x={x:(t.x+e.x)/2,y:e.y+1.35,z:(t.z+e.z)/2};if(e.guard&&r&&!p.ammo){let M=n.time-e.gT,S=p.skill;if(M<Lm(n,e)&&e.gOk&&(o||y)&&t.size<1.5)return t.act={k:"stag",t:0,d:t.k.poise?.75:1.05,parried:!0},La(t,22),e.st=Math.min(100,e.st+14),e.cd=Math.min(e.cd,.15),co(n,e,.003),e.you&&Fe(n,S,9),n.ev.push({t:"parry",...x,you:e.you,by:t.id}),!0;let b=(o?1:y?1.45:9)/(y?1.5:p.guard);if(b<5){let m=s.dmg*u*.85*b*(e.you?1-$e(n,S)*.003:1);return La(e,m),co(n,e,.008),co(n,t,.006),e.you&&Fe(n,S,3),n.ev.push({t:"block",...x,you:e.you}),e.st>0?(t.you||(t.cd+=.15),!0):(e.guard=!1,e.act={k:"stag",t:0,d:.95},n.ev.push({t:"break",...x}),_d(n,t,e,ph({dmg:s.dmg,pen:f,armor:e.armor,mult:u*.55}),i.dir,!0),!0)}}let g=s.dmg*u,_=ph({dmg:s.dmg,pen:f,armor:e.armor,mult:u}),w=_>g*.5;return co(n,t,.005+e.armor*.014),t.you&&ds(t,e)&&Fe(n,s.skill,w?6:3),l>1&&Fe(n,"stealth",14),!w&&t.you&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,gn(n,"Your blade skids off the plate. Thrust, or use an axe or crossbow.","tip")),_d(n,t,e,_,i.dir,w),!1}function J1(n,t,e,i,s){let r=xn(t),o=r.speed*(.45+.55*s),a=t.you?.03*(1-$e(n,"bow")/110)*(t.v>1?2:1)*(1.6-s*.6):.032,l=e+(ge(n)-.5)*2*a,c=i+(ge(n)-.5)*2*a;n.shots.push({id:++n.ids,by:t.id,w:t.w,x:t.x-Math.cos(e)*.12,y:t.y+1.5,z:t.z+Math.sin(e)*.12,vx:Math.sin(l)*Math.cos(c)*o,vy:Math.sin(c)*o,vz:Math.cos(l)*Math.cos(c)*o,t:0,charge:s}),n.ev.push({t:"loose",x:t.x,y:t.y,z:t.z,w:t.w}),co(n,t,.006)}function K1(n,t){for(let e of n.shots)if(e.t+=t,!e.stuck)for(let i=0;i<4&&!e.stuck;i++){let s=t/4;e.vy-=9.8*s,e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s;let r=n.f.find(a=>a.id===e.by),o=n.f.find(a=>a.id!==e.by&&en(a)&&!(r&&r.side===a.side)&&Math.hypot(a.x-e.x,a.z-e.z)<.42*a.size&&e.y>a.y&&e.y<a.y+1.85*a.size);if(o){let a=oi[e.w],l=e.y>Q1(o),c=r?.you,h=Math.abs(Vn(Math.atan2(-e.vx,-e.vz),o.yaw))<.9;if(e.stuck=!0,e.t=99,o.guard&&h&&o.shield&&(!o.you||xn(o).shield)){La(o,14),n.ev.push({t:"block",x:e.x,y:e.y,z:e.z,you:o.you});break}let d=c&&!o.aware?2:1,u=(.35+.65*e.charge)*(c?1+$e(n,"bow")*.006:.55)*(l?1.7:1)*d,f=ph({dmg:a.dmg,pen:a.pen,armor:o.armor,mult:u});c&&(Fe(n,"bow",l?14:9),d>1&&Fe(n,"stealth",8),l&&n.ev.push({t:"head"})),_d(n,r,o,f,3,f>a.dmg*u*.5)}else(e.y<n.W.height(e.x,e.z)||n.W.inBox(e.x,e.y,e.z))&&(e.stuck=!0,e.t=0,n.ev.push({t:"thud",x:e.x,y:e.y,z:e.z}))}n.shots=n.shots.filter(e=>e.stuck?e.t<20:e.t<5)}var Q1=n=>n.y+1.5*n.size;function Am(n,t,e,i){let s=xn(t),r=t.act;r&&(r.t+=i),t.stT-=i,t.stT<=0&&!t.sprint&&(t.st=Math.min(100,t.st+i*(t.guard?7:19)*(t.you?1+$e(n,"athl")*.006:1))),r?.k==="stag"?r.t>r.d&&(t.act=null):r?.k==="dodge"?r.t>.42&&(t.act=null):r?.k==="rec"?r.t>.3/s.spd&&(t.act=null):r?.k==="strike"?(!r.hit&&r.t>.1/s.spd&&(r.hit=!0,$1(n,t,r)),t.act===r&&r.t>.24/s.spd&&(t.act={k:"rec",t:0,dir:r.dir})):r?.k==="heal"?r.t>1.3&&(t.act=null,t.hp=Math.min(t.max,t.hp+42+$e(n,"surv")*.3),n.ev.push({t:"heal"})):r?.k==="reload"?r.t>s.reload*(1-$e(n,"bow")*.004)&&(t.act=null,t.loaded=!0,n.ev.push({t:"click"})):r?.k==="hone"&&r.t>2&&(t.act=null,n.arms[t.w]=Math.min(1,n.arms[t.w]+.5),n.ev.push({t:"hone"}));let o=t.act,a=!o,l=a||o.k==="wind"||o.k==="draw";if(e.dodge&&l&&t.st>8&&!t.mount){let m=Math.hypot(e.mx,e.mz),v=m>.1?e.mx/m:-Math.sin(t.yaw),R=m>.1?e.mz/m:-Math.cos(t.yaw);t.act={k:"dodge",t:0,dx:v,dz:R},t.guard=!1,La(t,19*(t.you?1-$e(n,"athl")*.004:1)),n.ev.push({t:"dodge",id:t.id})}let c=!!e.guard&&!t.mount&&!s.ammo&&(!t.act||t.act.k==="wind");if(c&&!t.guard&&(t.gT=n.time,t.gOk=n.time-t.gOff>.3,t.act?.k==="wind"&&(t.act=null)),!c&&t.guard&&(t.gOff=n.time),t.guard=c,c&&e.dir!==t.gdir&&(t.gdir=e.dir,t.gT=t.gOk&&n.time-t.gT<.5?t.gT:Math.max(t.gT,n.time-1)),!t.mount&&!t.guard){if(s.ammo){let m=!t.you||n.bag[s.ammo]>0;s.reload&&!t.loaded&&a&&m&&t.you&&(t.act={k:"reload",t:0}),e.atk&&a&&!t.held&&t.st>4&&(!s.reload||t.loaded)&&(t.held=!0,m?t.act={k:"draw",t:0}:gn(n,`No ${s.ammo} left.`,"warn")),e.atk||(t.held=!1);let v=t.act,R=s.draw/(t.you?1+$e(n,"bow")*.008:1);v?.k==="draw"&&(v.p=$t(v.t/R),t.stT=.4,t.you&&s.ammo==="arrows"&&(t.st=Math.max(0,t.st-i*5)),e.atk||(t.act={k:"rec",t:0,dir:0},v.p>.25&&(J1(n,t,t.yaw,t.pitch??0,v.p),t.you&&n.bag[s.ammo]--,t.loaded=!1)))}else{e.atk&&a&&!t.held&&t.st>2&&(t.act={k:"wind",t:0,dir:e.dir},t.held=!0,n.ev.push({t:"wind",id:t.id})),e.atk||(t.held=!1);let m=t.act;if(m?.k==="wind"){let v=t.you?.27/s.spd:t.k.wind;m.t>v&&(!e.atk||!t.you)&&(t.act={k:"strike",t:0,dir:m.dir,charge:t.you?$t((m.t-v)/.7):0},La(t,s.cost*(1+t.act.charge*.4)),n.ev.push({t:"swing",id:t.id,x:t.x,y:t.y,z:t.z,big:t.size>1.3}))}}e.heal&&a&&t.you&&(n.bag.salve>0&&t.hp<t.max?(n.bag.salve--,t.act={k:"heal",t:0}):n.bag.salve<=0&&gn(n,"No salve left. Gather bellwort or buy some.","warn")),e.hone&&a&&t.you&&(n.bag.stone>0&&n.arms[t.w]<.95?(n.bag.stone--,t.act={k:"hone",t:0}):n.bag.stone<=0&&gn(n,"No whetstone. Osk the smith can mend it.","warn"))}let h=e.mx,d=e.mz,u=Math.hypot(h,d);u>1&&(h/=u,d/=u,u=1);let f=t.act?.k,p=t.y<-.35;t.crouch=!!e.crouch&&!t.mount,t.sprint=!!e.run&&u>.5&&t.st>1&&!t.guard&&!f&&!t.crouch&&!t.mount;let y=t.crouch?1.9:t.guard||f==="wind"||f==="draw"?2:f==="strike"?1.3:f==="rec"||f==="heal"||f==="reload"||f==="hone"?1.5:t.sprint?6.9:t.you?4.3:t.k.spd;e.slow&&(y=Math.min(y,1.5)),(f==="stag"||f==="dead")&&(y=0),p&&(y*=.5),t.sprint&&t.you&&(t.st=Math.max(0,t.st-i*9*(1-$e(n,"athl")*.005)),t.stT=.3,Fe(n,"athl",i*.55)),t.you&&(t.crouch&&u>.2&&us(n,30).some(m=>!m.aware)&&Fe(n,"stealth",i*1.3),y*=1+$e(n,"athl")*.0015);let x=h*y,g=d*y;if(f==="dodge"){let m=7.4*(1-t.act.t/.55);x=t.act.dx*m,g=t.act.dz*m}if(f==="strike"&&u>.1&&t.act.t<.15&&(x+=Math.sin(t.yaw)*1.6,g+=Math.cos(t.yaw)*1.6),f==="stag"&&t.act.t<.15&&(x=-Math.sin(t.yaw)*2,g=-Math.cos(t.yaw)*2),t.mount){let m=n.horse,v=u*(e.run?12.5:7.5);m.v+=$t(v-m.v,-12*i,6*i),u>.1&&(t.yaw+=$t(Vn(Math.atan2(h,d),t.yaw),-2.4*i,2.4*i)),x=Math.sin(t.yaw)*m.v,g=Math.cos(t.yaw)*m.v,p&&(x*=.5,g*=.5)}let _=(m,v)=>{let R=Math.hypot(m-t.x,v-t.z);return Math.abs(m)<mr&&Math.abs(v)<mr&&(R<1e-5||(n.W.ground(m,v)-Math.max(t.y,-1.2))/R<1.15+(t.you?$e(n,"athl")*.006:.2))},w=t.x,M=t.z,S=t.x+x*i,b=t.z+g*i;if(_(S,b)?(t.x=S,t.z=b):_(S,t.z)?t.x=S:_(t.x,b)?t.z=b:t.mount&&(n.horse.v=0),n.W.push(t,t.mount?.7:.34*t.size),t.x=$t(t.x,-mr,mr),t.z=$t(t.z,-mr,mr),t.v=Math.min(14,Math.hypot(t.x-w,t.z-M)/i),t.y=Math.max(n.W.ground(t.x,t.z),-1.2),!t.mount&&f!=="stag"&&f!=="strike"){let m=e.face||f||t.guard?e.yaw:u>.1?Math.atan2(h,d):t.yaw;t.yaw+=$t(Vn(m,t.yaw),-i*(t.you?14:6/t.size),i*(t.you?14:6/t.size))}}var Dm={mx:0,mz:0,yaw:0,dir:0};function j1(n,t,e,i){let s=t.k,r={...Dm,yaw:t.yaw,dir:t.act?.dir??0};t.cd-=e,t.think-=e;let o=(_,w,M,S=.6)=>{let b=_-t.x,m=w-t.z,v=Math.hypot(b,m);return v>S&&(r.mx=b/v,r.mz=m/v,r.run=M,r.slow=!M&&v<6&&!t.aware&&!t.follow),v};if(t.think<=0){t.think=.25+ge(n)*.1;let _=null,w=1e9,M=wd(n);for(let S of n.f){if(S===t||!en(S)||!(ds(t,S)||s.side==="wild"&&S.you))continue;let b=cn(t,S);if(b>42)continue;if(S.you&&!t.aware){let v=Math.abs(Vn(qi(t,S),t.yaw))>1.5,R=30*(S.crouch?.5-$e(n,"stealth")*.003:S.v>5?1.15:1)*(1-M*.35)*(v?.45:1);if(b<R?t.notice+=(.28+.9*(1-b/R))*(S.crouch?.55:1):t.notice=Math.max(0,t.notice-.06),t.notice<1)continue;!s.beast&&!n.p.mount&&n.ev.push({t:"spot",id:t.id,x:t.x,y:t.y,z:t.z})}let m=b*(S.id===t.foe?.6:1)*(S.you?.9:1)*(s.meek?1:1+(i.get(S.id)??0)*.12);b<34&&m<w&&(w=m,_=S)}_&&!t.aware&&(t.aware=!0,s.meek||Pm(n,t)),_||(t.aware=!1,t.notice=Math.min(t.notice,.5),t.you||(t.hp=Math.min(t.max,t.hp+.5))),t.foe=_?.id??0}let a=t.foe?n.f.find(_=>_.id===t.foe&&en(_)):null;if(!a||t.truce){if(t.follow){let _=n.p.yaw+2.5+t.slot*1.25;return o(n.p.x+Math.sin(_)*(2.4+t.slot*.3),n.p.z+Math.cos(_)*(2.4+t.slot*.3),cn(t,n.p)>7,.9)>90&&(t.x=n.p.x-Math.sin(n.p.yaw)*6,t.z=n.p.z-Math.cos(n.p.yaw)*6),n.p.mount&&cn(t,n.p)>9&&(t.x+=r.mx*e*5,t.z+=r.mz*e*5),r}if(t.route)return o(t.route.x,t.route.z,!1,3)<3.2?t.route=null:r.slow=!0,r;if(t.idleT=(t.idleT??ge(n)*8)-e,t.idleT<0){t.idleT=5+ge(n)*9;let _=t.named?1.5:5;t.goal={x:t.home.x+(ge(n)-.5)*_*2,z:t.home.z+(ge(n)-.5)*_*2}}return n.talk?.id===t.id?(r.yaw=qi(t,n.p),r.face=!0):t.goal&&o(t.goal.x,t.goal.z,cn(t,t.home)>15,.8),r}let l=cn(t,a),c=xn(t),h=qi(t,a);if(r.yaw=h,r.face=!0,s.meek)return r.mx=-Math.sin(h),r.mz=-Math.cos(h),r.run=!0,r.face=!1,r;if(s.horn&&t.hornT!==-1){if(t.hornT=(t.hornT??7.5)-e,t.hornT<=0)t.hornT=-1,n.ev.push({t:"horn",x:t.x,y:t.y,z:t.z}),gn(n,"A reed horn answers in the distance. More are coming.","warn"),n.raid={t:9,x:t.x,z:t.z};else if(l>3.2)return r.mx=-Math.sin(h+t.orbit*.35),r.mz=-Math.cos(h+t.orbit*.35),r.run=t.st>20,r.face=!1,r}if(t.site&&cn(t,t.home)>60)return t.aware=!1,t.foe=0,t.goal=t.home,r;let d=t.act?.k;if(c.ammo){let _=l/(c.speed*.95);return t.pitch=Math.atan2(a.y+1.1-t.y-1.5+4.9*_*_,l),d==="draw"?(r.yaw=qi(t,{x:a.x+(a.vx??0)*_*.6,z:a.z+(a.vz??0)*_*.6}),r.atk=t.act.t<s.wind,r.atk||(t.cd=s.cd+ge(n)),r):(l<9?(r.mx=-Math.sin(h),r.mz=-Math.cos(h)):l>26?o(a.x,a.z,!0):(r.mx=Math.cos(h)*t.orbit*.4,r.mz=-Math.sin(h)*t.orbit*.4,t.cd<=0&&(r.atk=!0)),r)}let u=a.act;(u?.k==="wind"||u?.k==="strike")&&l<xn(a).reach+1.2&&Math.abs(Vn(qi(a,t),a.yaw))<.6&&!d&&(t.seenAct!==u&&u.k==="wind"&&(t.seenAct=u,t.willBlock=ge(n)<s.block*(t.st>15?1:.3),t.blockDir=ge(n)<.85?Da[u.dir]:0),t.willBlock&&(u.k==="strike"||u.t>.18)&&(r.guard=!0,r.dir=t.blockDir));let p=i.get(a.id)??0,y=c.reach*.88+.25*t.size,x=p<(a.you?2:3)||d==="wind";if(d==="wind")return r.atk=!0,r.mx=Math.sin(h)*(l>y?1:0),r.mz=Math.cos(h)*(l>y?1:0),r;let g=x&&t.cd<.35?y:c.reach+1.3;if(l>g+.3){let _=l<9&&!s.rank?t.orbit*.45:0;r.mx=Math.sin(h+_),r.mz=Math.cos(h+_),r.run=l>7&&t.st>25,l<9&&!r.run&&(r.slow=l<3.2)}else{let _=t.orbit*(s.rank?.15:.55),w=l<g-.5?-.8:0;r.mx=Math.cos(h)*_+Math.sin(h)*w,r.mz=-Math.sin(h)*_+Math.cos(h)*w,r.slow=!0,ge(n)<e*.25&&(t.orbit*=-1)}if(!r.guard&&!d&&t.cd<=0&&x&&l<y+.45&&t.st>c.cost){r.atk=!0,t.held=!1;let _=ge(n);r.dir=s.w==="lance"||s.w==="spear"?_<.6?3:_<.8?0:1:t.size>1.3?_<.4?0:_<.7?1:2:_<.3?0:_<.6?1:_<.9?2:c.thrust?3:0,t.cd=s.cd*(.75+ge(n)*.7),i.set(a.id,p+1)}return r}var _h={patrol:{name:"Patrol",line:n=>`Walk the road to ${n.name} and see that it is clear.`},scout:{name:"Hunt a scout",line:n=>`A Gleaner scout was seen near ${n.name}. Stop it before it sounds its horn.`},clear:{name:"Break up a camp",line:n=>`Outlaws are robbing travellers near ${n.name}. Put an end to it.`}};function Sd(n){let t=n.duties===0?"patrol":fo(n,["patrol","scout","clear"]),e=n.duties===0?Ye("bridge"):fo(n,Hn.filter(s=>!s.safe&&(n.W.bells.find(r=>r.id===s.id)?.rung??!0))),i={type:t,at:e.id,x:e.x,z:e.z,done:!1,text:_h[t].line(e),pay:12+n.rank*6+(t==="patrol"?0:10)};if(t!=="patrol"){for(let r=0;r<40;r++){let o=ge(n)*6.28,a=45+ge(n)*25,l=e.x+Math.cos(o)*a,c=e.z+Math.sin(o)*a;if(Math.abs(l)<300&&Math.abs(c)<300&&n.W.height(l,c)>.6&&n.W.slope(l,c)<.5){i.x=l,i.z=c;break}}let s=t==="scout"?["scout"]:n.rank>1?["cutthroat","deserter","poacher"]:["cutthroat","deserter"];i.targets=s.map((r,o)=>hs(n,r,i.x+o*2.5,i.z+o,{keep:!0}).id)}return n.duty=i,i}function Nm(n){n.duty.done=!0,n.ev.push({t:"duty"}),gn(n,"Duty done. Report to Captain Marrin in Sallow End.","good")}function Td(n){let t=n.duty;return n.duty=null,n.duties++,n.owed+=t.pay,ri(n,6),Fe(n,"lead",8),t.pay}var fs=n=>n.W.bells.filter(t=>t.rung).length-1,xr=n=>Wn[n.rank+1],Ed=n=>{let t=xr(n);return!!t&&n.duties>=t.duties&&n.standing>=t.standing&&fs(n)>=t.bells&&!n.offences},Yi=n=>n.f.filter(t=>t.follow&&en(t));function Ad(n,t){let e=Yi(n);return e.length>=Wn[n.rank].men?!1:(t.follow=!0,t.route=null,t.slot=e.length,Fe(n,"lead",12),!0)}var tM=(n,t)=>{let e=[],i=(s,r,o,a)=>{let l=Math.hypot(s.x-t.x,s.z-t.z);l<r&&e.push({q:l,label:o,run:a,x:s.x,z:s.z})};if(t.mount)return[{q:0,label:"Dismount",run:()=>{t.mount=!1,n.horse.x=t.x,n.horse.z=t.z,n.horse.yaw=t.yaw,n.horse.v=0,t.x+=Math.cos(t.yaw)*1.3,t.z-=Math.sin(t.yaw)*1.3}}];for(let s of n.f)s!==t&&(en(s)?s.role&&!s.aware&&i(s,2.6,`Speak with ${s.name}`,()=>{n.talk={id:s.id,role:s.role,node:"start"}}):s.loot&&i(s,2.2,s.kind==="hart"?"Take the meat":`Search ${s.name}`,()=>{vd(n,s.loot),s.kind==="hart"&&Fe(n,"surv",14),s.loot=null}));for(let s of n.W.chests)s.open||i(s,2.2,"Open the chest",()=>{s.open=!0,vd(n,s.loot),n.ev.push({t:"chest",x:s.x,y:s.y,z:s.z})});for(let s of n.W.herbs)s.on&&i(s,1.9,"Gather bellwort",()=>{s.on=!1,n.herb=(n.herb??0)+1+($e(n,"surv")>=30?1:0),Fe(n,"surv",10),n.ev.push({t:"pick"}),n.herb>=2?(n.herb-=2,n.bag.salve++,gn(n,"You press the bellwort into a salve.","good")):gn(n,"Bellwort. One more makes a salve.")});for(let s of n.W.bells)s.rung||i(s,4,us(n,32,s).length?"The bell is still guarded":`Ring ${s.name}`,()=>{us(n,32,s).length||eM(n,s)});if(Ai(n)||i(n.horse,2.8,"Ride",()=>{t.mount=!0,t.x=n.horse.x,t.z=n.horse.z,t.yaw=n.horse.yaw,n.horse.v=0,n.horse.come=!1,t.act=null}),n.bag.meat>0&&!Ai(n))for(let s of n.W.fires)i(s,2.6,"Cook and eat",()=>{n.bag.meat--,t.hp=Math.min(t.max,t.hp+45),Fe(n,"surv",8),n.ev.push({t:"heal"})});return e};function vd(n,t){let e=[];for(let[i,s]of Object.entries(t))s&&(i==="weapon"?n.arms[s]===void 0?(n.arms[s]=.8,e.push(oi[s].name)):(n.bag.coin+=15,e.push("15 coins")):(n.bag[i]+=s,e.push(`${s} ${{coin:"coins",salve:"salve",stone:"whetstone",meat:"venison"}[i]??i}`)));n.ev.push({t:"loot"}),gn(n,e.length?"Found: "+e.join(", "):"Nothing of use.","good")}function eM(n,t){t.rung=!0,ri(n,12),n.owed+=25,n.p.hp=n.p.max,Im(n,t.id),n.safe={x:n.p.x,z:n.p.z},n.ev.push({t:"bell",id:t.id,x:t.x,y:t.y,z:t.z,all:n.W.bells.every(e=>e.rung)}),n.ev.push({t:"save"})}var nM={hearth:["patrol","outlaws","peddler","scout","rescue"],moor:["outlaws","scout","patrol","raid"],wend:["toll","scout","peddler","rescue"],gloam:["outlaws","scout","raid","toll","patrol","rescue"],shard:["raid","scout","outlaws"],fen:["raid","raid","scout","scout"]};function yd(n,t,e,i){let s=(a,l=0,c={})=>hs(n,a,e+Math.cos(l*2.2)*2*Math.min(l,2),i+Math.sin(l*2.2)*2*Math.min(l,2),{enc:!0,...c}),r=n.rank+fs(n),o={x:n.p.x,z:n.p.z};if(t==="outlaws")s("cutthroat"),(r>0||ge(n)<.4)&&s(ge(n)<.5?"poacher":"deserter",1),r>2&&s("cutthroat",2);else if(t==="scout")s("scout");else if(t==="raid")s("gleaner"),s("gleaner",1),r>0&&s("lancer",2),r>2&&s("shellback",3);else if(t==="patrol")for(let a=0;a<2;a++)s(a?"swordsman":"watchman",a,{role:"patrol",name:fo(n,xd),route:o});else if(t==="peddler")s("folk",0,{role:"trader",name:"Peddler",route:o});else if(t==="toll")for(let a=0;a<3;a++)s(a?"cutthroat":"deserter",a,{role:a?void 0:"toll",name:a?"Outlaw":"Toll-taker",truce:!0,toll:!0});else t==="rescue"&&(s("folk",0,{role:"thanks",name:"Traveller"}),s("cutthroat",1),r>1&&s("cutthroat",2));n.last=t}function iM(n,t){let e=n.p;if(n.raid&&(n.raid.t-=t)<0){let c=ge(n)*6.28,h=e.x+Math.cos(c)*34,d=e.z+Math.sin(c)*34;yd(n,"raid",$t(h,-300,300),$t(d,-300,300));for(let u of n.f.slice(-3))u.enc&&u.side==="host"&&(u.aware=!0,u.notice=1,u.foe=e.id);n.raid=null}let i=Hn.some(c=>Math.hypot(c.x-e.x,c.z-e.z)<c.r+24),s=!us(n,50).length;if(!i&&s&&e.v>1&&(n.encT-=t*(1+wd(n)*.4)),n.encT>0)return;n.encT=32+ge(n)*38;let r=e.yaw+(ge(n)-.5)*.9,o=e.x+Math.sin(r)*44,a=e.z+Math.cos(r)*44;if(Math.abs(o)>300||Math.abs(a)>300||n.W.height(o,a)<.4||n.W.slope(o,a)>.7){n.encT=4;return}let l=nM[Ia(e.x,e.z)].filter(c=>c!==n.last);yd(n,fo(n,l),o,a)}function Rd(n){let t=n.p;n.over=0,n.killer=null,Object.assign(t,{hp:t.max,st:100,act:null,guard:!1,x:n.safe.x,z:n.safe.z,mount:!1}),t.y=n.W.ground(t.x,t.z),n.shots=[],n.raid=null,n.encT=40,n.f=n.f.filter(s=>!s.enc&&!(s.site&&en(s)===!1));let e=new Set(n.f.filter(s=>s.site).map(s=>s.site));for(let s in Rm)n.W.bells.find(r=>r.id===s).rung||(n.f=n.f.filter(r=>r.site!==s),Cm(n,s));for(let s of n.f)en(s)&&(s.aware=!1,s.notice=0,s.foe=0,!s.you&&!s.follow&&(s.x=s.home.x,s.z=s.home.z,s.hp=s.max));Yi(n).forEach((s,r)=>{s.x=t.x+1.5+r,s.z=t.z+1.5,s.hp=s.max,s.slot=r})}function vh(n,t=7){n.clock>=t&&n.day++,n.clock=t,n.p.hp=n.p.max,n.p.st=100;for(let e of n.W.herbs)e.on=!0;n.ev.push({t:"save"})}function Cd(n,t,e){let i=n.p;if(n.time+=e,n.clock+=e/50,n.clock>=24&&(n.clock-=24,n.day++),en(i)){let a=n.talk;if(t.swap&&n.arms[t.swap]!==void 0&&t.swap!==i.w&&(!i.act||["draw","wind","reload"].includes(i.act.k))&&(i.w=t.swap,i.act=null,i.guard=!1,i.loaded=!1,n.ev.push({t:"swap"})),i.pitch=t.pitch??0,t.atk&&!i.held&&!xn(i).ammo){let f=null,p=9;for(let y of n.f)if(en(y)&&ds(y,i)){let x=cn(y,i),g=Math.abs(Vn(qi(i,y),t.yaw));x<xn(i).reach+1.5&&g<.6&&x+g*2<p&&(p=x+g*2,f=y)}i.aim=f?.id??0}let l=i.aim&&["wind","strike"].includes(i.act?.k)?n.f.find(f=>f.id===i.aim&&en(f)):null,c=i.x,h=i.z;Am(n,i,a?{...Dm,yaw:i.yaw}:l?{...t,yaw:qi(i,l)}:t,e),i.vx=(i.x-c)/e,i.vz=(i.z-h)/e,t.horse&&!i.mount&&(n.horse.come=!0,n.ev.push({t:"whistle"}),cn(n.horse,i)>60&&(n.horse.x=i.x-Math.sin(t.yaw)*40,n.horse.z=i.z-Math.cos(t.yaw)*40));let d=a?[]:tM(n,i).sort((f,p)=>f.q-p.q);n.near=d[0]??null,t.use&&n.near&&n.near.run(),!Ai(n)&&!us(n,28).length?(n.safeT+=e,n.safeT>3&&i.y>-.3&&(n.safeT=1,n.safe={x:i.x,z:i.z})):n.safeT=0,!Ai(n)&&i.hp<i.max*.5&&(i.hp=Math.min(i.max*.5,i.hp+e*.8));let u=n.duty;u&&!u.done&&u.type==="patrol"&&Math.hypot(u.x-i.x,u.z-i.z)<16&&Nm(n);for(let f of n.f)f.toll&&f.truce&&f.role==="toll"&&!n.talk&&cn(f,i)<5&&!f.asked?(f.asked=!0,n.talk={id:f.id,role:"toll",node:"start"}):f.toll&&f.truce&&f.role==="toll"&&!f.asked&&cn(f,i)<26&&(f.route={x:i.x,z:i.z});iM(n,e)}else i.act.t+=e,n.near=null;let s=n.horse;if(i.mount)s.x=i.x,s.z=i.z,s.yaw=i.yaw;else if(s.come){let a=i.x-s.x,l=i.z-s.z,c=Math.hypot(a,l);c<3?(s.come=!1,s.v=0):(s.v=Math.min(10,c),s.yaw+=$t(Vn(Math.atan2(a,l),s.yaw),-4*e,4*e),s.x+=a/c*s.v*e,s.z+=l/c*s.v*e,n.W.push(s,.6))}else s.v=0;s.y=Math.max(n.W.ground(s.x,s.z),-1);let r=new Map;for(let a of n.f)en(a)&&a.foe&&(a.act?.k==="wind"||a.act?.k==="strike")&&r.set(a.foe,(r.get(a.foe)??0)+1);let o=a=>cn(a,i)<110;for(let a of n.f)if(!a.you){if(!en(a)){a.act.t+=e;continue}o(a)&&Am(n,a,j1(n,a,e,r),e)}for(let a=0;a<n.f.length;a++){let l=n.f[a];if(!(!en(l)||!o(l)))for(let c=a+1;c<n.f.length;c++){let h=n.f[c];if(!en(h))continue;let d=h.x-l.x,u=h.z-l.z,f=.42*(l.size+h.size),p=d*d+u*u;if(p<f*f&&p>1e-6){let y=Math.sqrt(p),x=(f-y)/2,g=h.size>1.3||l.named?1.6:1;l.x-=d/y*x*g,l.z-=u/y*x*g,h.x+=d/y*x*(2-g),h.z+=u/y*x*(2-g)}}}K1(n,e),n.f=n.f.filter(a=>a.you||(en(a)?!(a.enc&&!a.follow&&cn(a,i)>130):a.act.t<90&&cn(a,i)<160||a.act.t<2))}var _n=n=>{n.talk=null},we=(n,t,e={})=>{n.talk={...n.talk,...e,node:t}},Vt=(n,t,e=!1)=>({label:n,go:t,off:e}),zs=(n,t,e,i)=>Vt(`${i} (${t} coins)`,()=>{n.bag.coin-=t,e(),n.ev.push({t:"loot"})},n.bag.coin<t),_r=(n,t)=>Math.max(1,Math.round(t*(1-$e(n,"speech")*.003)*(n.standing>60?.9:1))),Um=(n,t,e="speech")=>Math.min(.95,t+$e(n,e)*.008+Math.max(0,n.standing)*.001),sM={start(n){let t=n.duty?.done,e=xr(n),i=[];return n.offences?{text:`Put your hands where I can see them. I have ${n.offences===1?"a complaint":n.offences+" complaints"} against you from our own people. The Watch does not do that. You will pay for it, in coin or in labour.`,opts:[Vt(`Pay the fine (${n.offences*15} coins)`,()=>{n.bag.coin-=n.offences*15,n.offences=0,we(n,"fined")},n.bag.coin<n.offences*15),Vt("Dig latrines for a day",()=>{n.offences=0,n.owed=Math.floor(n.owed/2),vh(n,19),we(n,"dug")}),Vt("Leave",()=>_n(n))]}:(t&&i.push(Vt("Report the duty done",()=>{let s=Td(n);we(n,"paid",{pay:s})})),n.duty?t||i.push(Vt("Ask about my duty",()=>we(n,"duty"))):i.push(Vt("Ask for an assignment",()=>{Sd(n),we(n,"duty")})),n.owed&&i.push(Vt(`Collect ${n.owed} coins of pay`,()=>{n.bag.coin+=n.owed,n.owed=0,n.ev.push({t:"loot"}),we(n,"start")})),Ed(n)?i.unshift(Vt('"You wanted to see me, Captain?"',()=>{n.rank++,n.owed+=Wn[n.rank].pay*2,n.ev.push({t:"rank"},{t:"save"}),we(n,"rank")})):e&&i.push(Vt("Ask about promotion",()=>we(n,"when"))),i.push(Vt("Ask about the silent bells",()=>we(n,"bells")),Vt('"Captain."',()=>_n(n))),{text:n.met.captain?Pd(n,["Well? I have a province to hold and a pen that leaks.","You are still upright. Good. That puts you ahead of most.","Stand easy. What is it?"]):"So you are the new one. I am Captain Marrin. You will sleep in the long house, eat what you are given, and walk where I send you. In return the Watch pays you, feeds you, and buries you decently. Three of our bells have gone silent. Until they ring, every village east of the river is blind.",opts:(n.met.captain=1,i)})},duty:n=>({text:`${_h[n.duty.type].name}. ${n.duty.text} ${n.duty.pay} coins when it is done. It is on your map.`,opts:[Vt('"At once, Captain."',()=>_n(n))]}),paid:n=>({text:`Good. ${n.talk.pay} coins on the ledger. People sleep better for it, and some of them will even say so.`,opts:[Vt("Continue",()=>we(n,"start"))]}),fined:n=>({text:"Then it is settled. Do not make me write your name in that column again.",opts:[Vt("Continue",()=>we(n,"start"))]}),dug:n=>({text:"You smell of honest work. Half your back pay is forfeit as well. We are square.",opts:[Vt("Continue",()=>we(n,"start"))]}),rank:n=>({text:`I do not promote people for being good with a blade. I promote the ones who come back, and bring others back with them. Kneel. Rise, ${Wn[n.rank].name}. ${Wn[n.rank].men===1?"You may take one soldier":`You may take ${Wn[n.rank].men} soldiers`} along, if they will follow you.`,opts:[Vt('"Thank you, Captain."',()=>_n(n))]}),when:n=>{let t=xr(n),e=[];return n.duties<t.duties&&e.push(`${t.duties-n.duties} more ${t.duties-n.duties===1?"duty":"duties"} done`),n.standing<t.standing&&e.push("a better name among the people here"),fs(n)<t.bells&&e.push(`${t.bells-fs(n)} more of our bells back`),{text:`${t.name}? I would want to see ${e.join(", and ")}. Skill does not come into it. I have buried skill.`,opts:[Vt('"Understood."',()=>we(n,"start"))]}},bells:n=>{let t=n.W.bells.filter(e=>!e.rung).map(e=>({gloam:"Old Hob hangs in Gloamwood, past Kettlebridge. Red Annick holds it. She wore our colours once.",shard:"The Widow is up on Shardfell. Shellbacks: armour like a boat hull. Take an axe, or something that punches through.",fen:"Drowned Tom is in the fen, in the chapel that sank. Do not go alone. I mean that."})[e.id]);return{text:t.length?t.join(" "):"All four, ringing. I did not think I would hear it again. The Mere Host is not beaten, but it can no longer come quietly.",opts:[Vt("Continue",()=>we(n,"start"))]}}},rM={"Wat Pellow":["I was a barrel maker. Turns out a shield is only a barrel that lost its nerve.","My sister is at Tarry Quay. If you pass, tell them the cough is gone. It is not, but tell them.","You came back for us on the road. I will not forget it."],"Ines Carrow":["Watch their shoulders, not the blade. The blade lies.","Annick taught me to fight. Then one night she took six of us and the pay chest, and went into the wood.","If it comes to it with Annick, do not hesitate. She taught me that as well."],"Dunstan Hale":["Forty years in the Watch and I have been Captain of nothing. Best decision I never made.","I heard the Host sing once, out on the fen. Hundreds of them, in rows, very low. I have not slept near water since.","When I go, give my boots to Wat. He will say no. Insist."]},oM={start(n,t){return{text:(n.bonds[t.name]??0)>2?`There you are. Sit, sit. ${t.name.split(" ")[0]} saved you a place.`:Pd(n,["Off duty? Then you owe somebody a drink.","Long house is warm and the dice are only slightly crooked.","Pull up a stool, soldier."]),opts:[Vt("Share a drink (2 coins)",()=>{n.bag.coin-=2;let i=Math.min(2,Math.floor((n.bonds[t.name]??0)/2));n.bonds[t.name]=(n.bonds[t.name]??0)+1,n.drank!==n.day&&(n.drank=n.day,ri(n,1.5)),we(n,"drink",{i})},n.bag.coin<2),Vt("Play Drowned Man's Dice",()=>we(n,"dice",{pot:0,rolls:0})),Vt("Train together (3 hours)",()=>{if(n.trained===n.day)return we(n,"tired");n.trained=n.day,n.clock=(n.clock+3)%24;let i=oi[n.p.w].skill;Fe(n,i,45),Fe(n,"athl",15),we(n,"trained")}),Vt("Sleep in your bunk until morning",()=>{vh(n),_n(n),gn(n,`Day ${n.day}. You wake rested.`,"good")}),Vt("Leave",()=>_n(n))]}},drink:(n,t)=>({text:rM[t.name][n.talk.i],opts:[Vt("Continue",()=>we(n,"start"))]}),trained:n=>({text:"Again. Again. Better. Your guard drops when you are pleased with yourself.",opts:[Vt("Continue",()=>we(n,"start"))]}),tired:n=>({text:"Not twice in one day. I can barely lift this cup.",opts:[Vt("Continue",()=>we(n,"start"))]}),dice:n=>{let t=n.talk,e=n.talk.bust;return e?{text:`A one. The drowned man takes it all.${e>1?` ${e} coins gone.`:""}`,opts:[Vt("Play again",()=>we(n,"dice",{pot:0,rolls:0,bust:0})),Vt("Enough",()=>we(n,"start",{bust:0}))]}:{text:t.rolls?`You rolled a ${t.die}. ${t.pot} coins on the table. Roll a one and you lose them, and 3 of your own.`:"Roll as often as you dare. Every roll adds its number to your pile. Stop, and the pile is yours. Roll a one, and the drowned man takes it, with 3 coins of your own.",opts:[Vt("Roll",()=>{let i=1+Math.floor(ge(n)*6);n.ev.push({t:"dice"}),i===1?(n.bag.coin-=3,n.talk={...t,bust:t.pot+3}):n.talk={...t,die:i,pot:t.pot+Math.ceil(i/2),rolls:t.rolls+1}},n.bag.coin<3),Vt(t.rolls?`Take the ${t.pot} coins`:"Not today",()=>{n.bag.coin+=t.pot,we(n,"start")})]}}},Bm=(n,t)=>{let e=n.p.w,i=Math.ceil((1-n.arms[e])*14),s=[];return i>0&&s.push(zs(n,i,()=>{n.arms[e]=1,n.ev.push({t:"hone"})},`Mend your ${oi[e].name.toLowerCase()}`)),[...s,...t,Vt("Leave",()=>_n(n))]},aM={start:n=>{let t=ks[n.armorLv+1],e=gr.filter(i=>n.arms[i]===void 0).slice(0,3).map(i=>zs(n,_r(n,oi[i].price),()=>{n.arms[i]=1,Fe(n,"speech",5)},oi[i].name));return t&&e.push(zs(n,_r(n,t.price*(n.rank>1?.7:1)),()=>{n.armorLv++,n.p.armor=ks[n.armorLv].v},t.name)),e.push(zs(n,_r(n,6),()=>{n.bag.stone++},"Whetstone")),{text:n.rank>1&&t?"Corporals and up get the Watch allowance on armour. Do not tell me it is not enough. I know it is not enough.":"Steel does not care how brave you are. Keep it sharp, keep it dry, and bring it back.",opts:Bm(n,e)}}},lM={start:n=>({text:"Everything here came down the river or across it. Ask me no questions about which.",opts:Bm(n,[zs(n,_r(n,9),()=>{n.bag.salve++,Fe(n,"speech",2)},"Salve"),zs(n,_r(n,8),()=>{n.bag.arrows+=10},"10 arrows"),zs(n,_r(n,12),()=>{n.bag.bolts+=8},"8 bolts"),zs(n,_r(n,7),()=>{n.bag.stone++},"Whetstone"),Vt(`Sell venison (6 coins each, you have ${n.bag.meat})`,()=>{n.bag.coin+=6*n.bag.meat,n.bag.meat=0},!n.bag.meat)])})},cM={start:n=>({text:fs(n)?"I heard it! Right across the valley. My mother used to say a bell is only a promise you can hear.":"The Goodwife is the last of our bells still ringing. The Host came up out of the mere eleven winters ago, when the old sea wall broke. They wear what the water gave them. They are not ghosts. They bleed. People forget that, and run.",opts:[Vt("Ask what is worth finding out there",()=>we(n,"rumor")),Vt("Ask for a blessing",()=>we(n,"bless")),Vt("Leave",()=>_n(n))]}),rumor:n=>{let t=n.W.chests.find(e=>!e.open);return{text:t?{0:"The north tower at Kettlebridge. The old garrison left a spear chest under it.",1:"They buried a knight with a fine longsword at Lark Barrow, up on the moor. The dead do not mind sharing.",2:"Annick keeps her takings beside Old Hob.",3:"A crossbowman went up to the Widow and never came down.",4:"The sunken chapel had silver, once.",5:"South of the Gloamwood road a tinker hid his savings. He never went back.",6:"Far west on the moor, a hunter's cache."}[t.id]+" I will mark it for you.":"You have turned over every stone I know of.",opts:[Vt('"Thank you, Maud."',()=>{t&&(t.known=!0),_n(n)})]}},bless:n=>({text:"I have none to give. I have soup. Soup has saved more soldiers.",opts:[Vt("Eat the soup",()=>{n.p.hp=n.p.max,n.ev.push({t:"heal"}),_n(n)})]})},hM={start:n=>({text:Pd(n,["If the bell goes at night, we bar the door and count heads.","There was a light on the fen again. Nobody has business out there with a light.","My boy wants to join the Watch. Talk him out of it, would you?",n.standing>40?"You are the one who walks the east road. Bless you for it.":"New, are you? Do not let the Captain frighten you."]),opts:[Vt("Leave",()=>_n(n))]})},uM={start:(n,t)=>({text:t.follow?"Right behind you.":n.rank?"Road is quiet. That is what worries me. Need a hand with something?":"Keep to the road, recruit, and keep your shield up.",opts:[t.follow?Vt('"Hold here."',()=>{t.follow=!1,t.home={x:t.x,z:t.z},Yi(n).forEach((e,i)=>e.slot=i),_n(n)}):Vt(Wn[n.rank].men?`"Fall in behind me." (${Yi(n).length} of ${Wn[n.rank].men})`:'"Come with me." (needs the rank of Watchman)',()=>{Ad(n,t)&&(gn(n,`${t.name} falls in behind you.`,"good"),_n(n))},Yi(n).length>=Wn[n.rank].men),Vt("Ask for news",()=>we(n,"news")),Vt("Leave",()=>_n(n))]}),news:n=>({text:n.W.bells.some(t=>!t.rung)?"If you meet a scout on its own, do not laugh. Kill it or hide from it. Once that horn sounds you have a few breaths, no more.":"Quiet since the bells came back. I had forgotten what quiet was for.",opts:[Vt("Continue",()=>we(n,"start"))]})},km=n=>n.f.filter(t=>t.toll&&t.hp>0),Fm=n=>{for(let t of km(n))t.truce=!1,t.aware=!0,t.notice=1;_n(n)},Om=n=>{for(let t of km(n))t.role=void 0,t.home={x:t.x+60,z:t.z+40},t.route=t.home;_n(n)},dM={start:n=>{let t=Math.min(n.bag.coin,15),e=r=>`${Math.round(r*100)}%`,i=Um(n,.3),s=Um(n,.15+Yi(n).length*.15+n.rank*.06,"speech");return{text:"Hold there, soldier. This stretch of road belongs to us now. Call it a toll. Call it whatever helps.",opts:[Vt(`Pay ${t} coins`,()=>{n.bag.coin-=t,Om(n)},t<5),Vt(`Persuade: "The Host is a mile off. Go home." (${e(i)})`,()=>{ge(n)<i?(Fe(n,"speech",30),ri(n,3),we(n,"fine")):(Fe(n,"speech",8),we(n,"no"))}),Vt(`Threaten: "Count the bells behind me." (${e(s)})`,()=>{ge(n)<s?(Fe(n,"speech",26),Fe(n,"lead",10),ri(n,3),we(n,"fine")):(Fe(n,"speech",8),we(n,"no"))}),Vt("Draw your weapon",()=>Fm(n))]}},fine:n=>({text:"All right. All right. I have children, you know. We were never here.",opts:[Vt("Let them go",()=>Om(n))]}),no:n=>({text:"Nice speech. Lads?",opts:[Vt("Fight",()=>Fm(n))]})},fM={start:(n,t)=>({text:t.thanked?"I will take the river road next time.":"I thought that was the end of me. Here. It is not much, but it is yours, and I will tell everyone who did it.",opts:[Vt(t.thanked?"Leave":"Accept",()=>{t.thanked||(t.thanked=!0,n.bag.coin+=18,ri(n,4),n.ev.push({t:"loot"})),_n(n)}),...t.thanked?[]:[Vt('"Keep it. You need it more."',()=>{t.thanked=!0,ri(n,8),Fe(n,"speech",12),_n(n)})]]})},pM={captain:sM,mate:oM,smith:aM,trader:lM,elder:cM,folk:hM,patrol:uM,toll:dM,thanks:fM},Pd=(n,t)=>t[Math.floor(n.talk.id*7+n.day+n.duties)%t.length];function Ld(n){let t=n.talk;if(!t)return null;let e=n.f.find(i=>i.id===t.id);return!e||e.hp<=0?(n.talk=null,null):{name:e.name,...pM[t.role][t.node](n,e)}}function zm(n,t){let e=Ld(n),i=e?.opts[t];i&&!i.off&&i.go()}var Se={time:{value:0},night:{value:0},wet:{value:0},wind:{value:1}};function mM(n=512){let t=(a,l,c,h)=>{let d=a*c,u=l*c,f=Math.floor(d),p=Math.floor(u),y=d-f,x=u-p,g=w=>w*w*(3-2*w),_=(w,M)=>Be((w%c+c)%c,(M%c+c)%c,h);return(_(f,p)*(1-g(y))+_(f+1,p)*g(y))*(1-g(x))+(_(f,p+1)*(1-g(y))+_(f+1,p+1)*g(y))*g(x)},e=new Float32Array(n*n),i=new Float32Array(n*n);for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=l/n,h=a/n,d=0,u=.5;for(let f=0,p=6;f<6;f++,p*=2,u*=.56)d+=u*t(c,h,p,f);e[a*n+l]=d,i[a*n+l]=t(c,h,4,9)*.6+t(c,h,9,10)*.4}for(let a=0;a<110;a++){let l=Be(a,1)*n,c=Be(a,2)*n,h=2.5+Be(a,3)**3*9,d=Math.ceil(h*1.5);for(let u=-d;u<=d;u++)for(let f=-d;f<=d;f++){let p=Math.hypot(f,u)/h;if(p>1.5)continue;let y=(Math.round(c+u)%n+n)%n*n+(Math.round(l+f)%n+n)%n;p<.6&&(e[y]+=Math.sqrt(1-(p/.6)**2)*.007*h)}}let s=new Uint8Array(n*n*4),r=(a,l)=>e[(l+n)%n*n+(a+n)%n];for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=(a*n+l)*4,h=d=>Math.max(0,Math.min(255,d));s[c]=h(128+(r(l+1,a)-r(l-1,a))*900),s[c+1]=h(128+(r(l,a+1)-r(l,a-1))*900),s[c+2]=h(e[a*n+l]*255),s[c+3]=h(i[a*n+l]*255)}let o=new zi(s,n,n);return o.wrapS=o.wrapT=kr,o.magFilter=ln,o.minFilter=ls,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var gM,mo=()=>gM??=mM();function ps(n=.35,t=.8,e={}){let i=new os({vertexColors:!0,roughness:1,metalness:1,...e});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDet:{value:mo()},uS:{value:n},uB:{value:t},uNight:Se.night,uWet:Se.wet}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rmg; varying vec3 vP,vN,vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position; vN=normal; vR=rmg;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vP,vN,vR; uniform sampler2D tDet; uniform float uS,uB,uNight,uWet; uniform mat3 normalMatrix; vec4 dt; vec3 gG;`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 w=pow(abs(normalize(vN)),vec3(4.)); w/=w.x+w.y+w.z; vec3 p=vP*uS; vec4 a=texture2D(tDet,p.zy),b=texture2D(tDet,p.xz),c=texture2D(tDet,p.xy),d=texture2D(tDet,p.zy*3.7),e=texture2D(tDet,p.xz*3.7),f=texture2D(tDet,p.xy*3.7);
          dt=a*w.x+b*w.y+c*w.z; vec4 q=d*w.x+e*w.y+f*w.z; gG=w.x*vec3(0.,a.g+d.g-1.,a.r+d.r-1.)+w.y*vec3(b.r+e.r-1.,0.,b.g+e.g-1.)+w.z*vec3(c.r+f.r-1.,c.g+f.g-1.,0.);
          float k=1.-vR.y*.6; diffuseColor.rgb*=mix(1.,.5+.55*dt.b+.5*q.b,k); diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a),k); diffuseColor.rgb*=1.-uWet*.25; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal-normalMatrix*gG*uB);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vR.x+(dt.b-.5)*.35-uWet*.25,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vColor.rgb*(vR.z>1.5?uNight*(vR.z-1.)*2.5:vR.z*2.);`)},i.customProgramCacheKey=()=>"stuff",i}function Hm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Gm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][u]);let p=Gm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Gm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new He(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);a.setComponent(u+d,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var xM=new Float64Array(1),A2=new Int32Array(xM.buffer);function Dd(n){let t=n.attributes.position,e=n.attributes.normal,i=n.index.array,s=new N,r=new N,o=new N,a=0;n.computeBoundingBox();let l=n.boundingBox.getCenter(new N);for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]).sub(l),r.fromBufferAttribute(t,i[h+1]).sub(l),o.fromBufferAttribute(t,i[h+2]).sub(l),a+=s.dot(r.cross(o));if(a<0)for(let h=0;h<i.length;h+=3){let d=i[h];i[h]=i[h+1],i[h+1]=d}let c=0;for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]),r.fromBufferAttribute(t,i[h+1]).sub(s),o.fromBufferAttribute(t,i[h+2]).sub(s),r.cross(o),c+=Math.sign(r.x*e.getX(i[h])+r.y*e.getY(i[h])+r.z*e.getZ(i[h]));if(c<0)for(let h=0;h<e.array.length;h++)e.array[h]*=-1;return n}var Vm=(n,t)=>Math.sign(n)*Math.abs(n)**t;function ms(n,t=56,e=48){let i=[1,2,3,4].map(a=>new sr(n.map(l=>new N(l[0],l[a],0)),!1,"centripetal")),s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=i.map(y=>y.getPoint(l)),h=c[0].x,[d,u,f,p]=c.map(y=>y.y);for(let y=0;y<e;y++){let x=y/e*Math.PI*2;s.push(h,d+Math.max(.001,f)*Vm(Math.sin(x),2/p),Math.max(.001,u)*Vm(Math.cos(x),2/p))}}for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e,d=c+e,u=h+e;r.push(c,h,d,h,u,d)}let o=new Ne;return o.setAttribute("position",new ee(s,3)),o.setIndex(r),o.computeVertexNormals(),Dd(o)}var We=(n,t=64)=>Dd(new Jr(new rr(n.map(e=>new dt(...e))).getPoints(n.length*6),t)),Wm=(n,t=64)=>Dd(new Jr(n.map(e=>new dt(...e)),t));function gs(n,t,e,i=e,s=12){let r=new N(...n),o=new N(...t),a=o.clone().sub(r),l=new Gi(i,e,a.length(),s);return l.applyQuaternion(new Ln().setFromUnitVectors(new N(0,1,0),a.normalize())),l.translate(...r.add(o).multiplyScalar(.5).toArray())}function z(n,t,{r:e=.88,m:i=0,g:s=0,p:r=null,q:o=null,s:a=null}={}){n=n.index?n.toNonIndexed():n;for(let u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);a&&n.scale(...typeof a=="number"?[a,a,a]:a),o&&(n.rotateX(o[0]),n.rotateY(o[1]??0),n.rotateZ(o[2]??0)),r&&n.translate(...r);let l=n.attributes.position.count,c=new Yt(t),h=new Float32Array(l*3),d=new Float32Array(l*3);for(let u=0;u<l;u++)h.set([c.r,c.g,c.b],u*3),d.set([e,i,s],u*3);return n.setAttribute("color",new He(h,3)),n.setAttribute("rmg",new He(d,3)),n}var ye=n=>Hm(n.flat(9).filter(Boolean)),Xt=(n,t,e)=>new Mn(n,t,e),Qe=(n,t=2)=>new ia(n,t),Me=(n,t,e,i=10,s=!1)=>new Gi(n,t,e,i,1,s),Ze=(n,t,e=16,i=6)=>new sa(new sr(n.map(s=>new N(...s))),e,t,i);function Pe(n,t,e=3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),l=Math.sin(r*e*1.7+o*e*2.3+1)*Math.cos(a*e*2.1-o*e)+Math.sin(r*e*4.1+a*e*3.3)*.5,c=Math.hypot(r,o,a)||1,h=1+l*t/c;i.setXYZ(s,r*h,o*h,a*h)}return n.computeVertexNormals(),n}var Fn=(n=0,t=0,e=0)=>new N(n,t,e),Ae=(...n)=>new Yt(...n),$i=(n,t,e)=>[Ve(n[0],t[0],e),Ve(n[1],t[1],e),Ve(n[2],t[2],e)],Zi=n=>Ae(n).toArray();function Xm(n,t){let e=Ei+1,i=t.H,s=new Float32Array(e*e*3),r=new Float32Array(e*e*3),o=new Float32Array(e*e),a=new Uint8Array(e*e*4),l={grass:Zi("#5a6336"),dry:Zi("#857b4c"),wood:Zi("#3c4029"),fen:Zi("#4a4a26"),mud:Zi("#352c1d"),heath:Zi("#6d5648"),rock:Zi("#75706a"),snow:Zi("#dfe4ea"),sand:Zi("#8b7b58"),wheat:Zi("#b0873a")};for(let S=0;S<e;S++)for(let b=0;b<e;b++){let m=S*e+b,v=b*Si-tn,R=S*Si-tn,A=i[m],I=Em(v,R),U=t.slope(v,R),P=Aa(v/22,R/22,3),G=t.roadDist(v,R);s.set([v,A,R],m*3);let k=$i(l.grass,l.dry,$t(.35+P*1.1));k=$i(k,l.wood,I.east*.75*(1-I.mount)),k=$i(k,l.heath,I.moor*$t(.45+P*1.6)),k=$i(k,$i(l.fen,l.mud,$t(.5-A*.6)),I.fen);let $=(1-I.east*.45)*(1-I.mount*.55)*(.75+P*.6),W=t.field(v,R);W&&(k=$i(k,l.wheat,.6),$=1);let nt=Ue(.62,1.05,U+P*.25);k=$i(k,$i(l.rock,[.1,.1,.1],$t(P*.5)),nt),$*=1-nt;let H=Ue(36,46,A+P*9)*(1-Ue(.9,1.5,U));k=$i(k,l.snow,H),$*=1-H;let D=1-Ue(.15,1.1,A);k=$i(k,I.fen>.4?l.mud:l.sand,D*.9),$*=1-D;let V=Hn.find(j=>Math.hypot(v-j.x,R-j.z)<j.r*.75),Z=Math.max(1-Ue(1.2,4.2,G),V?(V.id==="home"?.62:.5)*(1-Ue(V.r*.25,V.r*.75,Math.hypot(v-V.x,R-V.z))):0);o[m]=Z,$*=1-Ue(.2,.55,Z),r.set(k,m*3);let pt=k,B=1-.34*$t($,0,1);r.set(k.map(j=>j*B),m*3),a.set([pt[0]**(1/2.2)*255,pt[1]**(1/2.2)*255,pt[2]**(1/2.2)*255,W?255*(1-Z):$t($,0,1)*190],m*4)}let c=[];for(let S=0;S<Ei;S++)for(let b=0;b<Ei;b++){let m=S*e+b,v=m+1,R=m+e,A=R+1;c.push(m,R,v,v,R,A)}let h=new Ne;h.setAttribute("position",new He(s,3)),h.setAttribute("color",new He(r,3)),h.setAttribute("road",new He(o,1)),h.setIndex(c),h.computeVertexNormals();let d=new os({vertexColors:!0,roughness:.96});d.onBeforeCompile=S=>{Object.assign(S.uniforms,{tDet:{value:mo()},uWet:Se.wet}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float road; varying float vR; varying vec3 vW,vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=road; vW=position; vN2=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float vR; varying vec3 vW,vN2; uniform sampler2D tDet; uniform float uWet; uniform mat3 normalMatrix; vec4 a1,a2; vec3 gG; float rk,mud;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=vW.xz; a1=texture2D(tDet,p*.11); a2=texture2D(tDet,p.yx*.57+.3); vec4 a3=texture2D(tDet,p*.019); vec3 nn=normalize(vN2);
        gG=vec3(a1.r-.5,0.,a1.g-.5)*1.1+vec3(a2.g-.5,0.,a2.r-.5); rk=smoothstep(.88,.72,nn.y+(a1.b-.5)*.2);
        if(rk>0.){ vec3 w=pow(abs(nn),vec3(3.)); w/=w.x+w.y+w.z; vec4 s1=texture2D(tDet,vW.zy*vec2(.09,.2)),s2=texture2D(tDet,vW.xy*vec2(.09,.2)); vec4 q=s1*w.x+s2*w.z+a1*w.y; gG=mix(gG,vec3(0.,q.g-.5,0.)*2.4+vec3(q.r-.5,0.,q.r-.5)*1.4,rk); a1=mix(a1,q,rk); }
        mud=smoothstep(.38,.56,vR+(a1.b-.5)*.9+(a2.b-.5)*.35); vec3 dirt=mix(vec3(.115,.078,.047),vec3(.24,.18,.118),a1.a)*(.55+.9*a2.b);
        diffuseColor.rgb*=.36+.62*a1.b+.4*a2.b; diffuseColor.rgb*=mix(vec3(.8,.9,.86),vec3(1.2,1.08,.9),a3.b); diffuseColor.rgb=mix(diffuseColor.rgb,dirt,mud); diffuseColor.rgb*=1.-uWet*.35;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal-normalMatrix*gG*(1.15+mud*.3));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness-uWet*mix(.25,.62,mud*smoothstep(.62,.4,a1.b));")};let u=new Ce(h,d);u.receiveShadow=!0,u.castShadow=!0,n.add(u);let f=new Uint16Array(e*e);for(let S=0;S<i.length;S++)f[S]=fa.toHalfFloat(i[S]);let p=new zi(f,e,e,no,Gn);p.magFilter=p.minFilter=ln,p.needsUpdate=!0;let y=new zi(a,e,e);y.colorSpace=yn,y.magFilter=y.minFilter=ln,y.needsUpdate=!0;let x={value:Fn()},g={value:new Ee},_=_M(p,y,x,g);n.add(_);let w=new mn({transparent:!0,depthWrite:!0,uniforms:{tDet:{value:mo()},tH:{value:p},t:Se.time,sunD:{value:Fn(0,1,0)},sunC:{value:Ae()},sky:{value:Ae()},hor:{value:Ae()},wet:Se.wet},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform sampler2D tDet,tH; uniform float t,wet; uniform vec3 sunD,sunC,sky,hor; void main(){ float d=-texture2D(tH,(w.xz+${tn.toFixed(1)}+${(Si/2).toFixed(3)})/${(Si*e).toFixed(3)}).r; if(d<-.06) discard;
      vec2 f=vec2(.02,.16)*t; vec3 a=texture2D(tDet,w.xz*.07-f*.12).rgb+texture2D(tDet,w.zx*.16+f.yx*.1).rgb+texture2D(tDet,w.xz*.45-f*.35).rgb*(.6+wet*2.); vec2 g=(a.rg-vec2(1.3+wet))*.5; vec3 v=normalize(cameraPosition-w); float ds=length(cameraPosition-w); vec3 n=normalize(vec3(g.x,1.5+ds*.02,g.y));
      float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); vec3 s=mix(hor,sky,pow(clamp(r.y,0.,1.),.5)); vec3 deep=mix(vec3(.075,.07,.035),vec3(.012,.026,.024),smoothstep(0.,1.6,d))*(hor*.8+.04); vec3 c=mix(deep,s,fr)+sunC*pow(max(dot(r,sunD),0.),420.)*5.+sunC*pow(max(dot(r,sunD),0.),40.)*.08;
      float foam=smoothstep(.16,0.,d+(a.b-1.)*.1)*.25; c=mix(c,hor*.9,foam); gl_FragColor=vec4(c,smoothstep(-.05,.5,d)*.45+.5*smoothstep(.1,1.2,d)+fr*.3); }`}),M=new Ce(new bn(tn*2,tn*2,1,1).rotateX(-Math.PI/2),w);return n.add(M),M.renderOrder=1,{land:u,grass:_,water:M,uC:x,uF:g,map:a}}function _M(n,t,e,i){let s=[],r=Mi(3);for(let d=0;d<5;d++){let u=r()*6.28,f=(r()-.5)*.3,p=(r()-.5)*.3,y=.7+r()*.5,x=.013,g=Math.cos(u),_=Math.sin(u),w=.2+r()*.25,M=(S,b)=>[f+g*S*x+_*w*b*b*y,b*y,p-_*S*x+g*w*b*b*y];s.push(...M(-1,0),...M(1,0),...M(-.75,.5),...M(1,0),...M(.75,.5),...M(-.75,.5),...M(-.75,.5),...M(.75,.5),...M(0,1))}let o=new da;o.setAttribute("position",new ee(s,3)),o.setAttribute("normal",new ee(new Float32Array(s.length).map((d,u)=>u%3===1?1:0),3));let a=9e4,l=new Float32Array(a*3);for(let d=0;d<a;d++)l.set([r(),r(),r()],d*3);o.setAttribute("ofs",new Cs(l,3)),o.instanceCount=a;let c=new ra({side:Nn});c.onBeforeCompile=d=>{Object.assign(d.uniforms,{tH:{value:n},tC:{value:t},uC:e,uF:i,uT:Se.time,uWind:Se.wind}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ofs; uniform sampler2D tH,tC; uniform vec3 uC; uniform vec4 uF; uniform float uT,uWind; varying vec3 vC;`).replace("#include <begin_vertex>",`const float S=70.; vec2 c=uC.xz+fract(ofs.xy-uC.xz/S+.5)*S-S*.5; vec2 uv2=(c+${(tn+Si/2).toFixed(3)})/${(Si*(Ei+1)).toFixed(3)}; vec4 k=texture2D(tC,uv2); float h=texture2D(tH,uv2).r; float crop=smoothstep(.8,.92,k.a), dd=distance(c,uC.xz);
        float on=step(fract(ofs.z*7.13),max(k.a*1.3,crop))*(1.-smoothstep(S*.36,S*.5,dd)); float tall=mix(.24+.36*ofs.z*k.a+.2*fract(ofs.z*31.),.82+.16*ofs.z,crop);
        vec3 b=position; float an=ofs.z*6.283, ca=cos(an), sa=sin(an); b.xz=mat2(ca,sa,-sa,ca)*b.xz; float y=b.y; b.y*=tall; b.xz*=mix(1.,1.3,crop)*(1.+dd*.022);
        float gust=sin(c.x*.16+uT*1.5+sin(c.y*.11+uT*.6)*1.6)*.5+.5; b.xz+=vec2(.16,.07)*(gust+.25*sin(uT*5.+ofs.z*40.))*y*y*uWind*tall*1.9;
        vec2 away=c-uF.xy; float tr=1.-smoothstep(.1,.85,length(away)); b.xz+=normalize(away+1e-4)*tr*y*.35; b.y*=1.-tr*.55;
        vec3 transformed=vec3(c.x,h-.03,c.y)+b*on; vec3 base=k.rgb; vC=mix(base*.55,base*mix(vec3(1.22,1.5,1.12),vec3(1.95,1.65,1.1),crop)*(.8+.45*fract(ofs.z*17.))+vec3(.03,.028,.0)*gust,smoothstep(0.,1.,y));`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")};let h=new Ce(o,c);return h.frustumCulled=!1,h.receiveShadow=!0,h}function vM(n){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=Mi(n?11:12);if(e.translate(128,128),n==="pine"){e.lineCap="round";for(let r=-1;r<=1;r++)for(let o=0;o<80;o++){let a=o/80,l=-118+a*232,c=r*(1-a)*78*Math.min(1,a*3+.2)+Math.sin(a*5)*6;for(let h of[-1,1]){let d=70+i()*80;e.strokeStyle=`rgb(${d*.62},${d},${d*.5})`,e.lineWidth=3.4,e.beginPath(),e.moveTo(l,c),e.lineTo(l+13+i()*9,c+h*(20+i()*15)*(1.1-a*.7)),e.stroke()}}}else for(let r=0;r<300;r++){let o=i()*6.28,a=Math.sqrt(i())*114,l=95+i()*105,c=6.5+i()*6;e.save(),e.translate(Math.cos(o)*a,Math.sin(o)*a),e.rotate(i()*6.28),e.fillStyle=`rgb(${l*(.62+i()*.22)},${l},${l*.36})`,e.beginPath(),e.moveTo(-c,0),e.quadraticCurveTo(0,-c*.85,c,0),e.quadraticCurveTo(0,c*.85,-c,0),e.fill(),e.restore()}let s=new Yr(t);return s.colorSpace=yn,s.anisotropy=4,s}function yM(n){let t=[],e=[],i=[],s=[],r=new zn,o=Fn();for(let[l,c,h,d,u,f,p,y,x,g,_,w=1]of n){r.set(u,f,p,"YXZ");for(let[M,S]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])o.set((M-.5)*d,(S-.5)*d*w,0).applyEuler(r),t.push(l+o.x,c+o.y,h+o.z),e.push(y,x,g),i.push(M,S),s.push(_,_,_)}let a=new Ne;return a.setAttribute("position",new ee(t,3)),a.setAttribute("normal",new ee(e,3)),a.setAttribute("uv",new ee(i,2)),a.setAttribute("color",new ee(s,3)),a}function MM(n,t){let e=Mi(t),i=[],s=[],r=(o,a)=>o+e()*(a-o);if(n===0){s.push(z(Me(.05,.3,11,8).translate(0,11/2-.3,0),"#4a3526"));for(let a=0;a<19;a++){let l=a/18,c=1.5+l*(11-2.2),h=(1-l)**.85*2.9+.4,d=Math.round(9-l*4);for(let u=0;u<d;u++){let f=u/d*6.28+a*1.3+r(-.2,.2),p=h*r(1.15,1.45),y=h*.52;i.push([Math.cos(f)*y,c-h*.17,-Math.sin(f)*y,p,-1.25+r(-.15,.15),f,-.3,Math.cos(f)*.6,.75,-Math.sin(f)*.6,.55+l*.45,.8])}}i.push([0,11+.1,0,1.3,0,0,1.57,0,1,0,1,.7],[0,11+.1,0,1.3,0,1.57,1.57,0,1,0,1,.7])}if(n===1){s.push(z(Pe(We([[.55,-.3],[.36,.2],[.28,1.2],[.26,2.4],[.2,3.4],[.1,4.6]],10),.02,4),"#57483a"));let o=[[0,5.9,0,1.9]];for(let a=0;a<6;a++){let l=a*1.05+r(0,.5),c=r(1.3,2.2),h=r(3.7,5.6);o.push([Math.cos(l)*c,h,Math.sin(l)*c,r(1.15,1.6)]),s.push(z(Ze([[0,2.2+e(),0],[Math.cos(l)*c*.5,h-.9,Math.sin(l)*c*.5],[Math.cos(l)*c,h,Math.sin(l)*c]],.075,6,5),"#57483a"))}for(let[a,l,c,h]of o)for(let d=0;d<20;d++){let u=e()*6.28,f=e()*2-1,p=Math.sqrt(1-f*f),y=Math.cos(u)*p,x=Math.sin(u)*p,g=h*r(.55,1),_=a+y*g,w=l+f*g*.8,M=c+x*g,S=Math.hypot(_,w-4.4,M)||1;i.push([_,w,M,r(1.15,1.7),r(-1,1),e()*6.28,e()*6.28,_/S*.8,(w-4.4)/S*.8+.45,M/S*.8,$t(.42+(w-3)*.1+g/h*.22,.3,1)])}}if(n===2){let o=(a,l,c,h,d,u,f,p)=>{let y=a+Math.cos(h)*Math.sin(d)*u,x=l+Math.cos(d)*u,g=c+Math.sin(h)*Math.sin(d)*u;if(s.push(z(Ze([[a,l,c],[(a+y)/2+r(-.12,.12),(l+x)/2,(c+g)/2+r(-.12,.12)],[y,x,g]],f,5,6),"#5b554a")),p)for(let _=0;_<3;_++)o(y,x,g,h+r(-1.4,1.4)+_*2.1,d+r(.1,.6),u*r(.5,.72),f*.58,p-1)};o(0,-.3,0,1,.12,2.9,.2,3);for(let a=0;a<10;a++){let l=e()*6.28,c=r(2.4,4.4);i.push([Math.cos(l)*r(.3,1.4),c,Math.sin(l)*r(.3,1.4),.8,0,l,1.57,0,1,0,.55,.35])}}return{bark:ye(s),leaf:yM(i)}}function qm(n,t){let e=ps(.9,1.1),i=["pine","oak","moss"].map((M,S)=>{let b=new os({map:vM(S===0?"pine":""),alphaTest:.3,side:Nn,vertexColors:!0,roughness:.8});b.color.set(["#93a07a","#b6b36e","#8d9468"][S]);let m=v=>{Object.assign(v.uniforms,{uT:Se.time,uWind:Se.wind}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 { vec4 o=instanceMatrix[3]; float q=position.y*.1; transformed.xz+=vec2(.07,.045)*uWind*sin(uT*1.3+o.x*.3+o.z*.2+position.y*.5)*q*2.+.03*uWind*sin(uT*4.+position.zx*3.+o.x)*q; }`)};return b.onBeforeCompile=v=>{m(v),v.fragmentShader=v.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},b.customProgramCacheKey=()=>"leaf",b}),s=[0,1,2].map(M=>[0,1].map(S=>MM(M,20+M*7+S))),r=new Map,o=new me,a=new Ln,l=Fn(0,1,0),c=Ae();t.trees.forEach((M,S)=>{let b=`${Math.floor(M.x/75)},${Math.floor(M.z/75)},${M.type},${S%2}`;(r.get(b)??r.set(b,[]).get(b)).push(M)});for(let[M,S]of r){let[,,b,m]=M.split(",").map(Number),v=s[b][m];for(let R of["bark","leaf"]){let A=new ir(v[R],R==="bark"?e:i[b],S.length);S.forEach((I,U)=>{let P=I.s*(b===1?1.15:1);A.setMatrixAt(U,o.compose(Fn(I.x,I.y,I.z),a.setFromAxisAngle(l,I.a),Fn(P,P*(.9+Be(U,3)*.25),P))),R==="leaf"&&A.setColorAt(U,c.setHSL(0,0,1).lerp(Ae(b===1?"#ffb45a":"#c8d8b0"),Be(U,9)**2*.8).multiplyScalar(.8+Be(U,5)*.4))}),A.castShadow=A.receiveShadow=!0,A.computeBoundingSphere(),n.add(A)}}let h=[0,1,2].map(M=>z(Pe(Pe(Qe(1,3).scale(1,.72,.85),.13,1.3+M*.4),.03,6),"#77736b",{r:.93})),d=ps(.28,1.3),u=new Map;t.rocks.forEach((M,S)=>{let b=`${Math.floor(M.x/120)},${Math.floor(M.z/120)},${S%3}`;(u.get(b)??u.set(b,[]).get(b)).push(M)});for(let[M,S]of u){let b=new ir(h[+M.split(",")[2]],d,S.length);S.forEach((m,v)=>b.setMatrixAt(v,o.compose(Fn(m.x,m.y+m.s*.12,m.z),a.setFromAxisAngle(l,m.a),Fn(m.s,m.s,m.s)))),b.castShadow=b.receiveShadow=!0,b.computeBoundingSphere(),n.add(b)}let f=Mi(5),p=[];for(let M=0;M<9e3&&p.length<2600;M++){let S=(f()*2-1)*330,b=f()<.5?110+f()*210:(f()*2-1)*320,m=b>110&&f()<.6?120+f()*200:si(b)+(f()<.5?-1:1)*(14+f()*9),v=t.height(m,b);v>-.45&&v<.3&&t.roadDist(m,b)>3&&p.push([m,v,b])}let y=[];for(let M=0;M<9;M++){let S=f()*6.28,b=f()*.35,m=1.1+f()*.9,v=f()*.25;y.push(z(gs([Math.cos(S)*b,0,Math.sin(S)*b],[Math.cos(S)*(b+v),m,Math.sin(S)*(b+v)],.012,.006,4),M%2?"#77753c":"#8a7f48")),M%3===0&&y.push(z(Me(.022,.022,.16,6),"#3d2817",{p:[Math.cos(S)*(b+v),m,Math.sin(S)*(b+v)]}))}let x=new ir(ye(y),e,p.length);p.forEach(([M,S,b],m)=>x.setMatrixAt(m,o.compose(Fn(M,S,b),a.setFromAxisAngle(l,m),Fn(1,.7+Be(m)*.6,1)))),x.frustumCulled=!1,n.add(x);let g=ye([...Array.from({length:6},(M,S)=>z(Xt(.05,.005,.3),"#4d6a34",{q:[-.7,0,0],p:[0,.1,.12]}).rotateY(S*1.05)),...Array.from({length:4},(M,S)=>[z(gs([0,0,0],[Math.cos(S*1.6)*.1,.42,Math.sin(S*1.6)*.1],.008),"#587a3c"),z(We([[.005,.05],[.03,.03],[.045,-.03]],8),"#e0c65a",{r:.6,g:.12,p:[Math.cos(S*1.6)*.1,.42,Math.sin(S*1.6)*.1]})])]),_=ps(1,.3);return _.side=Nn,{herbs:t.herbs.map(M=>{let S=new Ce(g,_);return S.position.set(M.x,M.y,M.z),S.scale.setScalar(1.3),S.castShadow=!0,n.add(S),S})}}var Na=(n,t,e,i,s=.5,r="#837c70")=>{let o=Mi(i*1e4|0),a=[],l=.36,c=Math.round(t/l);for(let h=0;h<c;h++){let d=-n/2;for(;d<n/2-.05;){let u=Math.min(n/2-d,.45+o()*.5);(h<c*(1-s)||Math.sin(d*1.3+i*20)*.5+.5>(h/c-(1-s))/s-.15*o())&&a.push(z(Pe(new Mn(u-.025,l-.02,e*(.94+o()*.1),2,1,2),.014,4),Ae(r).multiplyScalar(.78+o()*.36),{p:[d+u/2,h*l+l/2,(o()-.5)*.05]})),d+=u}}return a};function bM(n){let{w:t,d:e,h:i}=n,s=Mi(n.seed*1e5|0),r=[],o="#3e2c1e",a=["#b5a482","#a8977a","#bcae92"][s()*3|0],l=2.5,c=["#7c6a43","#6f6142","#86734b"][s()*3|0];r.push(Na(t+.15,.8,e+.15,n.seed+.1,0).map(u=>u),z(Xt(t,i,e),a,{p:[0,i/2+.1,0],r:.95}));for(let u of[-1,1])for(let f of[-1,1])r.push(z(Xt(.2,i,.2),o,{p:[u*t/2,i/2+.1,f*e/2]}));for(let u of[-1,1]){for(let f of[.85,1.9,i])r.push(z(Xt(t+.2,.15,.12),o,{p:[0,f,u*(e/2+.02)]}));for(let f=-t/2+1.4;f<t/2-.5;f+=1.5)r.push(z(Xt(.14,i,.1),o,{p:[f,i/2,u*(e/2+.02)]})),s()<.5&&r.push(z(Xt(.1,1.5,.08),o,{q:[0,0,.7],p:[f+.75,i-.6,u*(e/2+.02)]}))}for(let u of[-1,1]){for(let p of[.85,1.9,i])r.push(z(Xt(.12,.15,e+.2),o,{p:[u*(t/2+.02),p,0]}));let f=new Ps;f.moveTo(-e/2,0),f.lineTo(0,l),f.lineTo(e/2,0),r.push(z(new ar(f,{depth:.1,bevelEnabled:!1}).rotateY(Math.PI/2),a,{p:[u*t/2-.05,i+.1,0]})),r.push(z(Xt(.1,l,.14),o,{p:[u*(t/2+.03),i+l/2,0]}))}let h=Math.atan2(l,e/2),d=Math.hypot(l,e/2)+.7;for(let u of[-1,1])for(let f=0;f<7;f++){let p=(f+.5)/7,y=Pe(new Mn(t+1.1,.3,d/7*1.55,16,1,1),.025,3.1);r.push(z(y,Ae(c).multiplyScalar(.82+f%2*.1+s()*.12),{q:[u*(h-.08),0,0],p:[0,i+.2+l*(1-p*1.22)+.12,u*(e/2)*p*1.22]}))}r.push(z(Pe(Me(.24,.24,t+1.2,8).rotateZ(Math.PI/2),.02,4),c,{p:[0,i+l+.2,0]})),r.push(z(Xt(1,1.9,.1),"#4b3321",{p:[t*.18,1.05,e/2+.06]}),z(Qe(.035,1),"#555",{m:.8,r:.5,p:[t*.18+.35,1.05,e/2+.14]}));for(let[u,f]of[[-t*.25,1],[-t*.25,-1],[t*.25,-1]]){r.push(z(Xt(.8,.7,.05),"#e8a048",{g:1.9,p:[u,1.55,f*(e/2+.03)],r:.5}),z(Xt(.05,.7,.08),o,{p:[u,1.55,f*(e/2+.05)]}),z(Xt(.8,.05,.08),o,{p:[u,1.55,f*(e/2+.05)]}));for(let p of[-1,1])r.push(z(Xt(.38,.75,.04),"#5a4a35",{p:[u+p*.62,1.55,f*(e/2+.1)]}))}return r.push(Na(.9,i+l+1,.8,n.seed+.3,0,"#7d7468").map(u=>u.translate(t/2+.3,0,-e*.15))),r}var wM={house:bM,wall:n=>Na(n.w,n.h,n.d,n.seed,.65),tower:n=>[0,1,2,3].map(t=>Na(n.w,n.h,.8,n.seed+t*.13,.4).map(e=>e.translate(0,0,n.d/2-.4).rotateY(t*Math.PI/2))),stone:n=>[z(Pe(new Mn(n.w,n.h+1,n.d,4,8,3),.1,1.4),"#6f6c66",{q:[Be(n.x)*.2-.1,0,Be(n.z)*.2-.1],p:[0,n.h/2-.3,0]})],tent:n=>{let t=[],e=["#6b5f47","#5d5644","#74634a"][n.seed*3|0];for(let i of[-1,1])t.push(z(Pe(new Mn(.05,2.75,n.d,1,6,8),.04,2),e,{q:[0,0,i*.64],p:[i*.82,n.h/2,0]}));for(let i of[-1,1])t.push(z(gs([-.1,0,i*n.d/2],[.05,n.h+.35,i*n.d/2],.045),"#4a3524"));return t.push(z(gs([0,n.h+.05,-n.d/2-.2],[0,n.h+.05,n.d/2+.2],.04),"#4a3524"),z(Xt(1,.18,2),"#7a6a4c",{p:[.2,.12,0]})),t}},SM=()=>z(We([[0,.62],[.1,.6],[.2,.54],[.26,.36],[.3,.12],[.4,-.12],[.5,-.24],[.48,-.26],[.36,-.1],[.25,.12],[.2,.4],[0,.5]],30),"#8d6a35",{r:.36,m:.95});function Ym(n,t){let e=ps(.33,.85),i=(v,R=0,A=0,I=0,U=0)=>{let P=new Ce(v,e);return P.position.set(R,A,I),P.rotation.y=U,P.castShadow=P.receiveShadow=!0,n.add(P),P};for(let v of t.boxes)i(ye(wM[v.type](v)),v.x,v.y-.15,v.z,v.rot);let s=t.bells.map(v=>{let R=[];for(let I of[-1,1])for(let U of[-1,1]){R.push(z(Pe(new Mn(.75,1,.75,2,2,2),.03,4),"#7f786c",{p:[I*1.5,.4,U*1.5]}),z(Xt(.26,4.4,.26),"#4b3523",{p:[I*1.5,2.9,U*1.5]}));for(let P of[0,1])R.push(z(Xt(.12,1.3,.12),"#4b3523",{q:P?[U*.8,0,0]:[0,0,-I*.8],p:P?[I*1.5,4.6,U*1.05]:[I*1.05,4.6,U*1.5]}))}for(let I of[-1,1])R.push(z(Xt(3.5,.24,.22),"#4b3523",{p:[0,5.05,I*1.5]}),z(Xt(.22,.24,3.5),"#4b3523",{p:[I*1.5,5.05,0]}));R.push(z(Xt(3.3,.3,.3),"#3f2c1d",{p:[0,4.7,0]}));for(let I=0;I<6;I++){let U=2.5-I*.42,P=new Gi((U-.36)*1.414,U*1.414,.42,4,1).rotateY(Math.PI/4);R.push(z(Pe(P,.02,5),Ae("#54483a").multiplyScalar(.85+I%2*.2),{p:[0,5.35+I*.36,0]}))}return R.push(z(Me(.02,.04,.9,6),"#6a6a66",{m:.9,r:.4,p:[0,7.7,0]})),i(ye(R),v.x,v.y,v.z),i(TM.bell??=SM(),v.x,v.y+3.9,v.z)}),r=[],o=(v,R,A,I=0,U=null)=>r.push(v.rotateY(I).translate(R,U??t.height(R,A),A)),a=()=>ye([z(We([[0,0],[.27,0],[.33,.4],[.27,.8],[0,.8]],14),"#6a4d31"),[.12,.4,.68].map(v=>z(new _i(v===.4?.335:.3,.014,5,18).rotateX(Math.PI/2),"#48484a",{m:.9,r:.5,p:[0,v,0]}))]),l=()=>ye([z(Xt(.7,.6,.6),"#765a3a",{p:[0,.3,0]}),[-1,1].map(v=>z(Xt(.74,.08,.64),"#5a4229",{p:[0,.3+v*.24,0]}))]),c=Ye("home"),h=Ye("quay"),d=Ye("bridge");for(let[v,R]of[[c,[[12,-3],[12.7,-3.6],[-8,11],[-12,7],[15,9]]],[h,[[7,3],[7.8,2],[3,-4],[14,4],[15,3]]],[d,[[6,5],[-4,7]]],[Ye("gloam"),[[12,1],[-10,4]]]])R.forEach(([A,I],U)=>o(U%2?a():l(),v.x+A,v.z+I,U));let u=ye([...Na(.8,.8,.3,.4,0).slice(0,0),z(We([[.75,0],[.95,0],[.95,.8],[.72,.8],[.72,.1]],16),"#7d766a"),[-1,1].map(v=>z(Xt(.12,2.2,.12),"#4b3523",{p:[v*.85,1.1,0]})),z(Me(.07,.07,1.8,8).rotateZ(1.57),"#4b3523",{p:[0,1.7,0]}),[-1,1].map(v=>z(Xt(2.3,.07,1),"#5a4a38",{q:[v*.7,0,0],p:[0,2.4,v*.35]}))]);o(u,c.x-9,c.z-13);let f=ye([z(Me(.25,.3,.55,10),"#5a432c",{p:[0,.27,0]}),z(Xt(.5,.16,.2),"#3c3d3f",{m:.9,r:.45,p:[0,.7,0]}),z(new xi(.09,.3,8).rotateZ(-1.57),"#3c3d3f",{m:.9,r:.45,p:[.38,.72,0]})]);o(f,c.x-8.6,c.z+9.6,.6);for(let v=0;v<3;v++){let R=ye([z(Xt(.14,2,.14),"#4b3523",{p:[0,1,0]}),z(Xt(1,.12,.12),"#4b3523",{p:[0,1.5,0]}),z(Pe(We([[0,.9],[.2,.95],[.24,1.3],[.17,1.6],[0,1.7]],12),.01,9),"#9a8352"),z(Qe(.13,1),"#a08a58",{p:[0,1.85,0]})]);o(R,c.x+19+v*1.9,c.z-11-v*1.3,1)}for(let v of[-1,1])o(ye([z(Xt(2,.08,.5),"#6a4d31",{p:[0,.72,0]}),[-1,1].map(R=>z(Xt(.1,.7,.4),"#4b3523",{p:[R*.8,.36,0]})),z(Xt(2,.06,.28),"#6a4d31",{p:[0,.42,.6]}),[-1,1].map(R=>z(Xt(.08,.42,.2),"#4b3523",{p:[R*.8,.21,.6]}))]),c.x+9,c.z-10.5+v*1.8,v>0?0:Math.PI);for(let[v,R,A]of[[-142,88,.3],[-258,-2,.1],[-196,126,.05]])for(let I=0;I<12;I++){let U=v+Math.cos(A)*(I*3.3-20)-Math.sin(A)*19,P=R-Math.sin(-A)*(I*3.3-20)-Math.cos(A)*19;t.roadDist(U,P)>3&&o(ye([z(Xt(.12,1.2,.12),"#57432d",{p:[0,.55,0]}),[.4,.85].map(G=>z(Xt(3.35,.1,.06),"#64503a",{p:[1.65,G,0],q:[0,0,Be(I,G*9)*.04]}))]),U,P,-A)}let p=Ti,y=v=>4+1.5*Math.max(0,1-((v-p.x)/p.half)**2);for(let v=-14;v<14;v++){let R=p.x+(v+.5)*2,A=y(R),I=Math.atan2(y(R+1)-y(R-1),2);r.push(z(Pe(new Mn(2.08,.5,5.6,2,1,4),.012,5),Ae("#7c7569").multiplyScalar(.85+Be(v+40)*.25),{q:[0,0,I],p:[R,A-.25,0]}));for(let U of[-1,1])Be(v+50,U+3)>.18&&r.push(z(Pe(new Mn(2,.85,.42,2,2,1),.02,4),Ae("#857e72").multiplyScalar(.8+Be(v,U+9)*.3),{q:[0,0,I],p:[R,A+.4,U*2.75]}))}for(let v of[-21,-7,7,21]){r.push(z(Pe(new Mn(2.6,9,5.8,3,8,4),.06,2),"#6f695e",{p:[p.x+v,y(p.x+v)-4.9,0]}));for(let R of[-1,1])r.push(z(Pe(new Gi(.2,1.5,6.4,4,4),.05,2),"#6a645a",{p:[p.x+v,y(p.x+v)-5,R*3.1]}))}for(let v of[-14,0,14])for(let R of[-1,1]){let A=new _i(5.6,.32,5,18,Math.PI);r.push(z(A,"#7c7569",{p:[p.x+v,y(p.x+v)-6.2,R*2.7]}))}let x=Bs;for(let v=x.x0;v<x.x1;v+=.42)r.push(z(Xt(.38,.08,x.w*2),Ae("#6b5a44").multiplyScalar(.8+Be(v*9)*.35),{p:[v+.2,x.y-.04,x.z]}));for(let v=x.x0+1;v<x.x1;v+=4)for(let R of[-1,1])r.push(z(Me(.12,.14,4.6,7),"#43362a",{p:[v,x.y-1.6,x.z+R*x.w]}));let g=(v,R,A,I)=>{let U=[z(ms([[-2.6,.5,.1,.2,2],[-1.8,.25,.65,.35,2.6],[0,.15,.85,.4,2.8],[1.8,.28,.6,.38,2.5],[2.8,.7,.06,.2,2]],24,16),"#57432f"),z(Xt(3.6,.05,1.1),"#2e231a",{p:[0,.52,0]}),[-1,.2,1.2].map(P=>z(Xt(.25,.06,1.4),"#6d573c",{p:[P,.6,0]}))];I&&U.push(z(Me(.05,.07,5,8),"#4b3a28",{p:[.3,2.8,0]}),z(Pe(new bn(2.6,2.7,8,8),.05,1.5),"#9c8d6c",{p:[.3,3.6,.12]}),z(Pe(new bn(2.6,2.7,8,8),.05,1.5).rotateY(Math.PI),"#9c8d6c",{p:[.3,3.6,.1]})),r.push(ye(U).rotateY(A).translate(v,-.15,R))};g(66,242.5,.1,!0),g(60,234,-.15),g(74,236,1.5,!0);for(let v of t.fires)r.push(ye([...Array.from({length:9},(R,A)=>z(Pe(Qe(.16,1),.03,9),"#6a645b",{p:[Math.cos(A*.7)*.55,.06,Math.sin(A*.7)*.55]})),...Array.from({length:5},(R,A)=>z(gs([Math.cos(A*1.25)*.42,.05,Math.sin(A*1.25)*.42],[Math.cos(A*1.25+2.6)*.1,.42,Math.sin(A*1.25+2.6)*.1],.055),"#2b1d13"))]).translate(v.x,v.y,v.z));i(ye(r));let _=ye([z(Xt(.9,.42,.5),"#5d4128",{p:[0,.21,0]}),[-.36,0,.36].map(v=>z(Xt(.07,.44,.53),"#4b4c4e",{m:.9,r:.5,p:[v,.22,0]}))]),w=ye([z(Me(.26,.26,.9,14,!1).rotateZ(1.57).scale(1,.55,1),"#6a4a2e"),[-.36,0,.36].map(v=>z(Me(.27,.27,.07,14).rotateZ(1.57).scale(1,.55,1),"#4b4c4e",{m:.9,r:.5,p:[v,0,0]}))]).translate(0,0,.25),M=t.chests.map(v=>{i(_,v.x,v.y,v.z,v.id);let R=i(w,v.x,v.y+.42,v.z,v.id);return R.translateZ(-.25),R}),S=new bn(.95,2.3,8,14),b=new os({map:AM(),side:Nn,roughness:.9});b.onBeforeCompile=v=>{v.uniforms.uT=Se.time,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=(1.15-position.y)/2.3; transformed.z+=sin(uT*2.2+position.y*2.4+modelMatrix[3].x)*.13*q; transformed.x+=sin(uT*1.3+position.y*1.5)*.05*q;`)};let m=[];for(let[v,R]of[["home",[[3,-9],[14,-12],[22,2]]],["quay",[[14,-3]]],["gloam",[[4,-3]]],["shard",[[4,-3]]],["fen",[[4,-3]]]])for(let[A,I]of R){let U=Ye(v),P=U.x+A,G=U.z+I,k=t.height(P,G),$=new ni;$.position.set(P,k,G),$.add(Object.assign(new Ce(EM.g??=ye([z(Me(.04,.05,4.6,8),"#4b3523",{p:[0,2.3,0]}),z(Xt(1.2,.06,.06),"#4b3523",{p:[.5,4.3,0]})]),e),{castShadow:!0}));let W=new Ce(S,b);W.position.set(.52,3.1,.03),W.castShadow=!0,$.add(W),$.rotation.y=A,n.add($),m.push({id:v,g:$})}return{bells:s,chests:M,banners:m}}var TM={},EM={};function AM(){let n=document.createElement("canvas");n.width=128,n.height=300;let t=n.getContext("2d");t.fillStyle="#21474a",t.fillRect(0,0,128,300),t.fillStyle="#b3772a",t.fillRect(0,0,8,300),t.fillRect(120,0,8,300),t.beginPath(),t.moveTo(52,78),t.bezierCurveTo(46,120,42,145,28,160),t.lineTo(100,160),t.bezierCurveTo(86,145,82,120,76,78),t.quadraticCurveTo(64,66,52,78),t.fill(),t.beginPath(),t.arc(64,168,8,0,7),t.fill(),t.fillRect(61,185,6,80),t.fillRect(46,198,36,6);let e=Mi(4);for(let s=0;s<2600;s++)t.fillStyle=`rgba(0,0,0,${e()*.12})`,t.fillRect(e()*128,e()*300,2,1);let i=new Yr(n);return i.colorSpace=yn,i.anisotropy=8,i}function $m(n,t){let e={sunD:{value:Fn(0,1,0)},sunC:{value:Ae()},top:{value:Ae()},hor:{value:Ae()},gl:{value:Ae()},night:Se.night,t:Se.time,cover:{value:.4},tDet:{value:mo()}},i=new mn({side:wn,depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sunD,sunC,top,hor,gl; uniform float night,t,cover; uniform sampler2D tDet;
      float cl(vec2 p){ return texture2D(tDet,p*.021).b*.62+texture2D(tDet,p*.06+.3).b*.26+texture2D(tDet,p*.17+.7).b*.12; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.), s=max(dot(r,sunD),0.); vec3 c=mix(hor,top,1.-exp(-y*3.4)); c+=gl*pow(s,5.)*.55*(1.-y*.6); c+=sunC*(smoothstep(.99955,.9998,s)*14.+pow(s,350.)*.7)*(1.-night);
        if(night>0.){ vec3 q=r*190.; vec3 i=floor(q); float h=fract(sin(dot(i,vec3(12.99,78.23,37.72)))*43758.5); float k=smoothstep(.42,0.,length(fract(q)-.5))*step(.9955,h); c+=vec3(.8,.88,1.)*k*night*smoothstep(.02,.25,r.y)*(1.+h); float m=max(dot(r,-sunD),0.); c+=vec3(.9,.95,1.)*(smoothstep(.9996,.9998,m)*2.2+pow(m,260.)*.16)*night; }
        if(r.y>.012){ vec2 p=r.xz/(r.y+.11)*2.3+vec2(t*.006,t*.002); float n=cl(p), a=smoothstep(.64-cover*.34,.86-cover*.26,n), f=smoothstep(.012,.2,r.y); float sh=cl(p+sunD.xz/(abs(sunD.y)+.3)*.22); float lit=clamp(.62+(n-sh)*4.2,0.,1.35); vec3 cc=mix(mix(hor,top,.45)*.62,hor*.55+sunC*.34,lit)*(1.-night*.35)*(1.-max(cover-.55,0.)*1.1)+gl*pow(s,8.)*.9*(1.-a*.6); c=mix(c,cc,a*f*.93); }
        gl_FragColor=vec4(c,1.); }`}),s=new Ce(new Hi(10,32,20),i);s.frustumCulled=!1,s.renderOrder=-10,n.add(s);let r=new ua("#fff",3),o=new aa("#fff","#665",1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let a=r.shadow.camera;a.left=a.bottom=-46,a.right=a.top=46,a.near=1,a.far=260,r.shadow.bias=-4e-4,r.shadow.normalBias=.05,n.add(r,r.target,o);let l=new Wo(new Ne,new mn({transparent:!0,depthWrite:!1,uniforms:{c:{value:Fn()},t:Se.time,a:Se.wet,k:e.hor},vertexShader:"attribute vec4 o; uniform vec3 c; uniform float t; void main(){ vec3 p=vec3(o.x,o.y-t*(.62+o.x*.1),o.z); p=fract(p-c/vec3(26.,18.,26.)+.5)-.5; p=c+p*vec3(26.,18.,26.); p.y-=o.w*.55; p.x+=o.w*.06; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float a; uniform vec3 k; void main(){ gl_FragColor=vec4(k*.9+.05,a*.3); }"}));{let g=new Float32Array(20800),_=Mi(8);for(let w=0;w<2600;w++){let M=_(),S=_(),b=_();g.set([M,S,b,0,M,S,b,1],w*8)}l.geometry.setAttribute("o",new He(g,4)),l.geometry.setAttribute("position",new He(new Float32Array(2600*6),3))}l.frustumCulled=!1,l.renderOrder=5,n.add(l);let c={day:{top:Ae("#2f5f9c").multiplyScalar(.95),hor:Ae("#a9bccb").multiplyScalar(1.05),sun:Ae("#ffe9cc").multiplyScalar(4.6),gl:Ae("#ffe2b0").multiplyScalar(.5)},gold:{top:Ae("#33507d").multiplyScalar(.75),hor:Ae("#dfa873").multiplyScalar(.95),sun:Ae("#ffab5e").multiplyScalar(3.7),gl:Ae("#ff9a4a").multiplyScalar(1.3)},night:{top:Ae("#14233f").multiplyScalar(1.1),hor:Ae("#30445f").multiplyScalar(1.15),sun:Ae("#9db8e2").multiplyScalar(1.9),gl:Ae("#000")}},h={dir:Fn(),col:Ae(),fog:Ae(),low:0,dens:.002,u:e,sun:r,hemi:o,dome:s,vis:1},d=Ae(),u=new ro(t),f=new rs,p=null,y=-99;return h.update=(x,g,_,w,M)=>{let S=(x-6)/12*Math.PI,b=Math.sin(S),m=Ue(.12,.5,b),v=Ue(-.16,.1,b);Se.night.value=1-Ue(-.14,.08,b),h.dir.set(Math.cos(S),b*.92+.02,.46).normalize(),e.sunD.value.copy(h.dir);let R=Se.wet.value,A=(H,D)=>D.copy(c.night[H]).lerp(d.copy(c.gold[H]).lerp(c.day[H],m),v);A("top",e.top.value),A("hor",e.hor.value),A("sun",e.sunC.value),A("gl",e.gl.value);let I=(H,D)=>H.lerp(d.setScalar(H.r*.3+H.g*.5+H.b*.2),D);I(e.top.value.multiplyScalar(1-R*.25).lerp(e.hor.value,R*.55),R*.6),I(e.hor.value.multiplyScalar(1-R*.3),R*.7),e.sunC.value.multiplyScalar(1-R*.85),e.gl.value.multiplyScalar(1-R);let U=Se.night.value>.5;r.color.copy(e.sunC.value),r.intensity=U?Ue(.5,.9,Se.night.value)*.8:Ue(-.06,.07,b)*.9;let P=U?Fn(-h.dir.x,Math.max(.35,-h.dir.y),-h.dir.z).normalize():Fn(h.dir.x,Math.max(.1,h.dir.y),h.dir.z).normalize(),G=92/2048,k=Fn(g.x,g.y,g.z);k.x=Math.round(k.x/G)*G,k.z=Math.round(k.z/G)*G,r.target.position.copy(k),r.position.copy(k).addScaledVector(P,120),o.color.copy(e.top.value).lerp(e.hor.value,.5),o.groundColor.copy(e.hor.value).multiply(d.set("#8a7a58")).multiplyScalar(.55),o.intensity=2.7+Se.night.value*1.2,h.col.copy(e.sunC.value).multiplyScalar(.32),h.fog.copy(e.hor.value).lerp(e.top.value,.22).multiplyScalar(.86);let $=Math.exp(-(((x-6.8)/1.7)**2)),W=Math.min(1,M*.5),nt={fen:[.0078,.055],gloam:[.0042,.018],shard:[.0026,0],moor:[.0026,.006],wend:[.0026,.014],hearth:[.0022,.007]}[w];if(h.dens+=(nt[0]*(1+R*1.2)-h.dens)*W,h.low+=(nt[1]*(1+$*2.5+Se.night.value*.6)-h.low)*W,e.cover.value=.38+.2*Math.sin(Se.time.value*.01)+R*.7,l.material.uniforms.c.value.copy(_),l.visible=R>.03,Math.abs(x-y)>.6){y=x,f.add(s);let H=u.fromScene(f,0,.1,50);n.add(s),p?.dispose(),p=H,n.environment=H.texture,n.environmentIntensity=.75}},h}var yh=class{constructor(t,e=900){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.l=new Float32Array(e),this.m=new Float32Array(e).fill(1),this.g=new Float32Array(e);let i=this.geo=new Ne;i.setAttribute("position",new He(this.p,3)),i.setAttribute("col",new He(this.c,4)),i.setAttribute("sz",new He(this.s,1)),this.h={value:800};let s=new Xo(i,new mn({transparent:!0,depthWrite:!1,uniforms:{h:this.h},vertexShader:"attribute vec4 col; attribute float sz; varying vec4 c; uniform float h; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=sz*h/max(.3,-p.z); }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.15,d)); }"}));s.frustumCulled=!1,s.renderOrder=4,t.add(s)}add(t,e,i,s,r,o,a,l,c,h=1,d=0){let u=this.i=(this.i+1)%this.n;this.p.set([t,e,i],u*3),this.v.set([s,r,o],u*3),this.c.set([...c,h],u*4),this.s[u]=a,this.l[u]=this.m[u]=l,this.g[u]=d}burst(t,e,i,s,r,o,a,l,c=1,h=9){for(let d=0;d<t;d++){let u=Math.random()*6.28,f=Math.random()*2-1,p=Math.sqrt(1-f*f),y=r*(.3+Math.random());this.add(e,i,s,Math.cos(u)*p*y,f*y+r*.3,Math.sin(u)*p*y,o*(.5+Math.random()),a*(.5+Math.random()*.8),l,c,h)}}step(t){for(let e=0;e<this.n;e++){if(this.l[e]<=0)continue;this.l[e]-=t;let i=e*3;this.v[i+1]-=this.g[e]*t;for(let s=0;s<3;s++)this.p[i+s]+=this.v[i+s]*t;this.c[e*4+3]*=1-t*1.2/this.m[e],this.l[e]<=0&&(this.s[e]=0)}for(let e of["position","col","sz"])this.geo.attributes[e].needsUpdate=!0}},Zm=()=>new mn({transparent:!0,depthWrite:!1,side:Nn,blending:pa,uniforms:{t:Se.time,tDet:{value:mo()}},vertexShader:"varying vec2 u; varying float k; void main(){ u=uv; k=modelMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float k; uniform float t; uniform sampler2D tDet; void main(){ float n=texture2D(tDet,vec2(u.x*.22+k,u.y*.16-t*.34)).b+texture2D(tDet,vec2(u.x*.5-k,u.y*.3-t*.6)).b*.5; vec2 p=vec2((u.x-.5)*2.,u.y); p.x+=(n-.75)*.9*u.y; float w=(1.-p.y)*.72*smoothstep(0.,.12,p.y); float f=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.,.3,p.y+n*.35); gl_FragColor=vec4(mix(vec3(2.6,.5,.06),vec3(4.5,2.4,.7),f*f)*f,1.); }"});var vn=(n=0,t=0,e=0)=>new N(n,t,e),_s={r:.34,m:1},ys={r:.55,m:.9},ne={steel:"#a9adb0",dark:"#4b4d50",wood:"#6a4a2e",leather:"#4a2f1d",ochre:"#b3772a",teal:"#21474a",linen:"#a89a7c",skin:"#b98a6c",bone:"#c9b99a"},RM,CM=()=>RM??=ps(1.3,.42),Nd=new Map,go=(n,t)=>(Nd.has(n)||Nd.set(n,t()),Nd.get(n)),xo=(n,t)=>{let e=new Ce(n,CM());return e.castShadow=e.receiveShadow=!0,t.add(e),e},Ud=(n,t,e,i=ne.steel,s=0)=>{let r=Me(t*.62,t,n,4);r.scale(1,1,.2),r.translate(0,e+n/2,0);let o=Me(0,t*.62,t*3.2,4);return o.scale(1,1,.2),o.translate(0,e+n+t*1.6,0),[z(r,i,{r:.26,m:1}),z(o,i,{r:.26,m:1})]},IM={sword:()=>[Ud(.72,.029,.07),z(Ze([[-.11,.085,0],[0,.06,0],[.11,.085,0]],.011),ne.dark,_s),z(Me(.014,.016,.15,8),ne.leather,{p:[0,-.02,0]}),z(Me(.03,.03,.02,12),ne.steel,{..._s,q:[Math.PI/2],p:[0,-.115,0]})],longsword:()=>[Ud(.94,.029,.08),z(Ze([[-.14,.07,0],[0,.07,0],[.14,.07,0]],.011),ne.dark,_s),z(Me(.014,.017,.27,8),"#2c1f18",{p:[0,-.07,0]}),z(Qe(.028,1),ne.steel,{..._s,p:[0,-.22,0]})],spear:()=>[z(Me(.014,.016,2.3,8),ne.wood,{p:[0,.35,0]}),Ud(.2,.034,1.5),z(Me(.02,.024,.14,8),ne.dark,{..._s,p:[0,1.46,0]}),z(Me(.024,.024,.05,8),ne.ochre,{p:[0,1.36,0]})],axe:()=>{let n=new Ps;n.moveTo(0,.05),n.quadraticCurveTo(.1,.05,.17,.12),n.quadraticCurveTo(.2,-.02,.14,-.17),n.quadraticCurveTo(.09,-.06,0,-.05);let t=new ar(n,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1});return t.translate(.01,.58,-.006),[z(Me(.015,.018,.98,8),ne.wood,{p:[0,.17,0]}),z(t,"#8b8d8f",{r:.38,m:1}),z(Xt(.05,.09,.045),ne.dark,{...ys,p:[0,.58,0]})]},sickle:()=>[z(Me(.014,.018,.26,7),"#5b4b35",{p:[0,.02,0]}),z(Ze([[0,.14,0],[.03,.32,0],[.14,.46,0],[.27,.47,0],[.35,.4,0]],.013,18,4).scale(1,1,.5),"#7c7f78",{r:.45,m:.9})],lance:()=>[z(Me(.015,.018,2.4,7),"#5b4b35",{p:[0,.4,0]}),[-.055,0,.055].map(n=>z(Ze([[0,1.5,0],[n,1.62,0],[n*1.15,1.9,0]],.009,8,5),"#6f746c",ys)),z(Me(.022,.022,.16,7),"#8d7b4f",{p:[0,1.46,0]})],maul:()=>[z(Me(.02,.025,1.25,8),"#4a3c2c",{p:[0,.25,0]}),z(Ze([[-.27,.62,0],[-.2,.84,0],[0,.93,0],[.2,.84,0],[.27,.62,0]],.035,18,6),"#3e4243",{r:.7,m:.8}),z(Qe(.075,1),"#3e4243",{r:.7,m:.8,p:[0,.9,0]})],mast:()=>[z(Pe(Me(.09,.12,3,9),.02,5),"#4d4032",{p:[0,.8,0]}),z(Wm([[0,2.2],[.1,2.22],[.05,2.55],[.07,2.3],[0,2.7]],7),"#6a5a45"),[0,.35,.7].map(n=>z(new _i(.115,.018,5,12),"#8a7a55",{q:[Math.PI/2],p:[0,1.5+n,0]})),[[.13,1.9],[-.12,2.1],[.1,1.4]].map(([n,t])=>z(new xi(.04,.2,6),"#3b3d3d",{...ys,q:[0,0,n>0?-1.57:1.57],p:[n*1.5,t,0]}))],bow:()=>[z(Ze([[0,.68,-.17],[0,.6,-.12],[0,.32,0],[0,0,.03],[0,-.32,0],[0,-.6,-.12],[0,-.68,-.17]],.013,28,6),"#7a5430",{r:.6}),z(Me(.018,.018,.14,8),ne.leather,{p:[0,0,.03]})],crossbow:()=>[z(Xt(.045,.06,.72),ne.wood,{p:[0,0,.12]}),z(Ze([[-.36,.03,.28],[-.2,.03,.42],[0,.03,.45],[.2,.03,.42],[.36,.03,.28]],.014,20,6),ne.dark,_s),z(Ze([[-.06,0,.46],[-.05,-.02,.56],[.05,-.02,.56],[.06,0,.46]],.007),ne.dark,ys),z(Me(.004,.004,.72,4),ne.linen,{q:[0,0,1.57],p:[0,.035,.27]})]},PM={longsword:-.17,spear:.5,axe:-.24,lance:.5,maul:-.26,mast:-.35},Jm=(n,t)=>{let s=new bn(1,1,12,16),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=.5-r.getY(o),l=r.getX(o)*2,c=.28*(1-Math.max(0,(a-.3)/.7)**2.1)+.004,h=l*c;r.setXYZ(o,h,.32-a*.76+(1-a)**6*.025*(1-l*l),n-h*h*.95)}if(s.computeVertexNormals(),t){let o=s.index.array;for(let a=0;a<o.length;a+=3){let l=o[a];o[a]=o[a+1],o[a+1]=l}s.computeVertexNormals()}return s},Fd=[-1,1].map(n=>Array.from({length:12},(t,e)=>{let i=e/11,s=n*.28*(1-Math.max(0,(i-.3)/.7)**2.1);return[s,.32-i*.76,.01-s*s*.95]})),LM={watch:()=>{let n=We([[.02,.1],[.055,.085],[.07,0],[.11,-.075],[.115,-.085]],14).scale(1,1,.18).translate(0,.06,.014);return[z(Jm(.02),ne.teal,{r:.7}),z(Jm(-.002,!0),ne.wood,{r:.85}),Fd.map(t=>z(Ze(t,.009,22,6),ne.dark,ys)),z(Ze([Fd[0][0],[0,.345,.01],Fd[1][0]],.009),ne.dark,ys),z(n,ne.ochre,{r:.5,m:.5}),z(Xt(.022,.2,.006),ne.ochre,{p:[0,-.16,.022],r:.7}),z(Xt(.07,.2,.012),ne.leather,{p:[0,0,-.03]})]},round:()=>[z(We([[0,.05],[.1,.045],[.3,.01],[.32,-.01],[0,-.012]],22).rotateX(Math.PI/2),"#5a3a28",{r:.8}),z(Qe(.07,2).scale(1,1,.7),ne.dark,{...ys,p:[0,0,.05]}),z(new _i(.31,.012,5,26),ne.dark,ys)]},Mh={you:{cloth:"#8a5f2a",under:"#4b4438",legs:"#3b352c",mail:!0,cloak:"#2f4a46",helm:"none",hair:"#3a281b"},watchman:{cloth:ne.teal,under:"#6b6250",legs:"#3d372d",mail:!0,helm:"kettle",plates:!0},swordsman:{cloth:ne.teal,under:"#6b6250",legs:"#3d372d",mail:!0,helm:"nasal"},captain:{cloth:"#20383c",under:"#77705f",legs:"#26292a",mail:!0,plates:!0,cloak:"#8a5a1e",helm:"none",hair:"#8b8378"},folk:{cloth:"#7d6a4a",under:"#a0937a",legs:"#4a4032",helm:"hood"},smith:{cloth:"#4a3626",under:"#8d8068",legs:"#3a332a",helm:"none",hair:"#2a201a",beard:!0,fat:1.14},elder:{cloth:"#6b3f35",under:"#9c9078",legs:"#40362c",helm:"hood",hoodCol:"#a89c84",long:!0},trader:{cloth:"#39506b",under:"#a3926c",legs:"#40382e",helm:"hood",hoodCol:"#39506b",beard:!0,fat:1.1},cutthroat:{cloth:"#50402f",under:"#3a332b",legs:"#332c25",helm:"hood",hoodCol:"#3b3028",beard:!0},deserter:{cloth:"#3d4a48",under:"#54493a",legs:"#332e28",mail:!0,helm:"kettle",beard:!0},poacher:{cloth:"#4c5232",under:"#3b3526",legs:"#383023",helm:"hood",hoodCol:"#414a2b"},annick:{cloth:"#7a2a20",under:"#3a3430",legs:"#26221f",mail:!0,plates:!0,helm:"none",hair:"#9a4420",cloak:"#3a2622"},scout:{cloth:"#5a5236",under:"#4b4630",legs:"#3e3a29",helm:"reed",skin:"#8f9078",rags:!0,fat:.9},gleaner:{cloth:"#4b4331",under:"#3f3a2b",legs:"#36322a",helm:"reed",skin:"#8f9078",rags:!0},lancer:{cloth:"#39423a",under:"#4b4431",legs:"#33322a",helm:"reed",skin:"#8f9078",rags:!0,scales:!0},shellback:{cloth:"#2b3138",under:"#33362f",legs:"#2c2d2a",helm:"shell",skin:"#7d8272",shell:!0,fat:1.22},hulk:{cloth:"#4a443a",under:"#3d3a33",legs:"#35332d",helm:"drift",skin:"#6f7061",rags:!0,hulk:!0,fat:1.45}},DM={r:.28,m:.35},_o=(n,t,e,i,s=0,r=0,o=0)=>{let a=new Hi(n,12,8,0,6.283,0,1.45);return a.scale(.72,.42,1.15),z(a,"#1d2735",{...DM,q:[s,r,o],p:[t,e,i]})};function NM(n){let t=n.fat??1,e=[],i=s=>s.scale(1,1,.66);e.push(z(i(We([[0,-.36],[.155*t,-.35],[.145*t,-.2],[.175*t,-.02],[.2*t,.1],[.15*t,.2],[.07,.245],[.055,.3],[0,.31]],22)),n.mail?"#6d7073":n.under,n.mail?{r:.5,m:.75}:{})),e.push(z(i(We([[.158*t,-.37],[.152*t,-.2],[.183*t,-.02],[.2*t,.09],[.13*t,.2]],22)),n.cloth,{r:.92})),e.push(z(i(We([[.165*t,-.255],[.172*t,-.24],[.165*t,-.225]],22)),ne.leather,{r:.6}),z(Xt(.05,.045,.02),ne.ochre,{r:.4,m:.8,p:[0,-.24,.112*t]}));for(let s of[-1,1])e.push(z(Qe(.082*t,2).scale(1,.9,.9),n.mail?"#6d7073":n.cloth,{...n.mail?{r:.5,m:.75}:{},p:[s*.19*t,.13,0]}));if(n.plates){e.push(z(i(We([[.176*t,-.18],[.2*t,-.02],[.215*t,.08],[.16*t,.17]],20)),"#8f9395",{r:.36,m:1}));for(let s of[-1,1])e.push(z(new Hi(.105*t,12,7,0,6.28,0,1.4),"#8f9395",{r:.36,m:1,q:[0,0,-s*.45],p:[s*.205*t,.135,0]}))}if(n.scales)for(let s=0;s<4;s++)for(let r=0;r<7;r++){let o=(r-3+s%2/2)*.42;e.push(_o(.055,Math.sin(o)*.2,.1-s*.075,Math.cos(o)*.135,1.35,o))}if(n.shell){e.push(_o(.27,0,-.01,.1,1.5),_o(.33,0,.03,-.11,-1.5));for(let s of[-1,1])e.push(_o(.17,s*.25,.16,0,0,1.57,-s*.5),_o(.13,s*.31,.06,0,0,1.57,-s*.9));for(let s=0;s<9;s++)e.push(z(Qe(.022,0),"#a8a695",{p:[Math.sin(s*2.4)*.17,.1-s*.025,-.25-Math.cos(s*1.7)*.03]}))}if(n.rags)for(let s=0;s<16;s++){let r=s/16*6.28;e.push(z(Xt(.045,.2+s*7%5*.03,.008),s%3?"#4d4a35":"#62603f",{q:[.25,0,0],p:[0,.02-s%4*.07,.145*t]}).rotateY(r).scale(1.2,1,.85))}if(n.hulk){e.push(z(Pe(Qe(.2,3).scale(1.3,1,.9),.03,9),"#57523f",{p:[0,.12,-.1]}));for(let s=0;s<26;s++)e.push(z(new xi(.018+s%3*.008,.05,6,1,!0),"#a9a48f",{p:[Math.sin(s*2.1)*.2,.2-s%9*.04,-.2-Math.cos(s)*.04],q:[-1.4,0,0]}));for(let s of[-1,1])e.push(z(Ze([[s*.2,.2,-.05],[s*.34,.3,-.1],[s*.36,.44,-.06]],.022),"#6d5d47"))}return ye(e)}var UM=n=>{let t=n.fat??1,e=n.long?.78:.36,i=[z(We([[.155*t,.02],[.18*t,-.1],[(n.long?.25:.225)*t,-e],[(n.long?.24:.215)*t,-e+.005],[.15*t,0]],24).scale(1,1,.78),n.cloth,{r:.94})];if(n.mail&&i.push(z(We([[.15*t,0],[.19*t,-.12],[.228*t,-e-.05],[.22*t,-e-.045],[.14*t,0]],24).scale(1,1,.77),"#6d7073",{r:.5,m:.75})),n.rags)for(let s=0;s<14;s++)i.push(z(Xt(.05,.3+s*5%4*.05,.008),s%2?"#55502f":"#403d2c",{q:[-.12,0,0],p:[0,-.2,.155*t]}).rotateY(s/14*6.28));return ye(i)},vo=(n,t,e,i,s={})=>z(We([[0,-.03],[n*.9,-.01],[n*1.06,e*.25],[(n+t)/2,e*.62],[t,e],[0,e+.02]],12),i,s);function FM(n){let t=n.skin??ne.skin,e={r:.62},i=[z(Pe(Qe(.1,3).scale(.88,1.14,1),.0015,20),t,{...e,p:[0,.03,0]}),z(Qe(.066,2).scale(.95,.8,1),t,{...e,p:[0,-.055,.03]}),z(new xi(.017,.048,6),t,{...e,q:[-.35,0,0],p:[0,.012,.102]}),z(Xt(.1,.014,.02),t,{...e,p:[0,.048,.084]}),z(Me(.05,.058,.12,12),t,{...e,p:[0,-.12,-.012]}),z(Xt(.04,.007,.01),"#7d4a3e",{p:[0,-.042,.092]})],s=n.helm==="reed"||n.helm==="shell"||n.hulk;for(let r of[-1,1])i.push(z(Qe(s?.0085:.0125,1),s?"#b9bf86":"#d8d2c6",{r:.2,g:s?.12:0,p:[r*.034,.03,s?.091:.088]}),s?null:z(Qe(.007,1),"#241a14",{r:.15,p:[r*.034,.03,.097]}),z(Qe(.02,1).scale(.5,1.2,1),t,{...e,p:[r*.09,.01,0]}));if(n.hair&&(i.push(z(Pe(new Hi(.112,16,10,0,6.28,0,1.75),.006,30).scale(.93,1.08,1.06),n.hair,{r:.75,q:[-.42,0,0],p:[0,.045,-.008]})),(n===Mh.annick||n===Mh.captain)&&i.push(z(Ze([[0,.03,-.1],[.01,-.08,-.13],[0,-.24,-.12]],.032),n.hair,{r:.75}))),n.beard&&i.push(z(Pe(Qe(.062,2).scale(1.05,.95,.75),.006,30),n.hair??"#3a2a1e",{r:.95,p:[0,-.085,.05]})),n.helm==="kettle"&&i.push(z(We([[0,.16],[.06,.15],[.108,.09],[.112,.065],[.175,.035],[.177,.03],[.11,.055],[0,.06]],24),"#888c8f",_s),z(Ze([[-.1,.05,.02],[-.07,-.08,.05],[0,-.115,.055],[.07,-.08,.05],[.1,.05,.02]],.006),ne.leather)),n.helm==="nasal"&&i.push(z(We([[0,.2],[.04,.17],[.095,.1],[.113,.045],[.108,.04]],20),"#8b8f92",_s),z(Xt(.02,.085,.012),"#8b8f92",{..._s,p:[0,.02,.118]}),z(new _i(.111,.009,6,22),ne.ochre,{r:.4,m:.8,q:[Math.PI/2],p:[0,.05,0]}),z(We([[.112,.05],[.115,-.04],[.16,-.13]],18).rotateY(0),"#6d7073",{r:.5,m:.75,p:[0,0,-.045],s:[.92,1,.85]})),n.helm==="hood"){let r=new Hi(.138,18,14,2.15,5.1,0,2.3);r.scale(.94,1.12,1.05),i.push(z(Pe(r,.004,14),n.hoodCol??"#5d4d38",{r:.95,p:[0,.028,-.018]}),z(We([[.09,-.07],[.15,-.14],[.2,-.2],[.19,-.2],[.085,-.08]],18).scale(1,1,.8),n.hoodCol??"#5d4d38",{r:.95}))}if(n.helm==="reed"){for(let r=0;r<44;r++){let o=r/44*6.283,a=Math.abs(Math.sin(o)*.13)<.07&&Math.cos(o)>0,l=Math.sin(o),c=Math.cos(o),h=a?.06:-.13-r*7%5*.02;i.push(z(gs([l*.135,h,c*.14],[l*.03,.25+r*5%7*.018,c*.03],.0075,.004,4),["#8b7c49","#77693d","#9a8b58"][r%3],{r:.9})),a&&i.push(z(gs([l*.135,-.01,c*.145],[l*.125,-.17,c*.135],.007,.007,4),"#77693d"))}for(let r of[.085,.17])i.push(z(new _i(.128-r*.25,.01,5,18),"#4a3b22",{q:[Math.PI/2],p:[0,r,0]}))}if(n.helm==="shell"&&i.push(_o(.2,0,.07,-.03,-.15),z(Pe(Qe(.1,2).scale(1,.8,.9),.01,20),"#2a302f",{p:[0,-.06,0]})),n.helm==="drift")for(let r=0;r<7;r++){let o=-1.5+r*.5;i.push(z(Ze([[Math.sin(o)*.09,.08,Math.cos(o)*.02-.02],[Math.sin(o)*.15,.17,-.03],[Math.sin(o)*.17+.02,.27+r%3*.05,0]],.013,8,5),"#7b6b54"))}return ye(i)}var OM=n=>{let t=new bn(.56,1.05,14,16),e=t.attributes.position;for(let r=0;r<e.count;r++){let o=e.getX(r),a=(e.getY(r)+.525)/1.05,l=.5+.75*(1-a);e.setXYZ(r,o*l*1.15,e.getY(r)-.5,-.02-(1-a)*.1+Math.sin(o*26)*.022*(1-a)+Math.abs(o)**2*1.1*a)}t.computeVertexNormals();let i=t.clone();i.scale(1,1,1);let s=i.index.array;for(let r=0;r<s.length;r+=3){let o=s[r];s[r]=s[r+1],s[r+1]=o}return i.computeVertexNormals(),ye([z(t,n,{r:.95}),z(i.translate(0,0,.006),n,{r:.95})])},BM=[[[.14,.5,-.02],[-.05,.55,-.85]],[[.46,.2,-.12],[.75,.55,-.4]],[[-.28,.22,.12],[-.8,.5,-.35]],[[.3,.02,-.16],[-.08,.04,1]]],kM=[[[.05,.1,.52],[0,.3,1]],[[.1,.1,.55],[.25,.05,1]],[[.05,.1,.55],[-.25,.05,1]],[[.04,.1,.68],[0,.04,1]]],Km=[[[-.05,-.28,.42],[-.1,-.65,.8]],[[-.3,-.02,.34],[-.95,-.15,.35]],[[.45,-.02,.26],[.95,-.15,.35]],[[.04,.08,.66],[0,.02,1]]],zM=[[[.26,.42,.34],[-1,.12,.15]],[[.32,0,.4],[.12,1,.12]],[[-.24,.02,.42],[-.1,1,.12]],[[.2,-.1,.4],[-.55,-.7,.45]]],GM=[[.25,-.14,.32],[-.12,.8,.62]],HM=[[.22,-.2,.22],[-.1,.3,1]],VM=vn(),Od=vn(),xs=vn(),Qm=vn(),vs=vn(),Xn=vn(),Hs=vn(),Gs=vn(),t0=new me,WM=vn(0,1,0),G2=new Ln,jm=new zn;function vr(n,t,e,i){Xn.copy(e).sub(t).normalize(),Gs.crossVectors(Xn,i),Gs.lengthSq()<1e-6&&Gs.set(1,0,0),Gs.normalize(),Hs.crossVectors(Gs,Xn),n.position.copy(t),n.quaternion.setFromRotationMatrix(t0.makeBasis(Gs,Xn,Hs))}function Bd(n,t,e,i,s,r){xs.copy(t).sub(n);let o=$t(xs.length(),.05,e+i-.002);xs.normalize(),t.copy(n).addScaledVector(xs,o);let a=(e*e-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,e*e-a*a));return Qm.copy(s).addScaledVector(xs,-s.dot(xs)).normalize(),r.copy(n).addScaledVector(xs,a).addScaledVector(Qm,l)}var bh=class{constructor(t,e){let i=e??(t.you?"you":Mh[t.role]?t.role:t.kind),s=Mh[i],r=s.fat??1;this.L=s,this.g=new ni,this.k=r;let o=(c,h)=>xo(go(i+c,h),this.g),a=s.mail?["#6d7073",{r:.5,m:.75}]:[s.under,{}],l=s.skin??ne.skin;this.torso=o("torso",()=>NM(s)),this.skirt=o("skirt",()=>UM(s)),this.head=o("head",()=>FM(s)),this.ua=[0,1].map(c=>o("ua",()=>vo(.058*r,.047*r,.29,...a))),this.fa=[0,1].map(c=>o("fa",()=>ye([vo(.047*r,.034*r,.27,s.under),z(We([[.05*r,.06],[.046*r,.15],[.041*r,.25],[.036*r,.25],[.04*r,.06]],12),s.plates?"#8f9395":ne.leather,s.plates?{r:.36,m:1}:{r:.65}),z(Qe(.042*r,2).scale(.8,1.15,.95),s.mail?ne.leather:l,{r:.7,p:[0,.305,0]})]))),this.th=[0,1].map(c=>o("th",()=>vo(.088*r,.06*r,.46,s.legs))),this.sh=[0,1].map(c=>o("sh",()=>ye([vo(.062*r,.042*r,.43,s.legs),z(We([[.062*r,.1],[.066*r,.2],[.05*r,.42],[.04*r,.44],[.045*r,.1]],12),s.rags?"#4d4630":ne.leather,{r:.7}),s.plates?z(Qe(.055,1).scale(1,1,.7),"#8f9395",{r:.36,m:1,p:[0,.01,.035]}):null]))),this.ft=[0,1].map(c=>o("ft",()=>z(ms([[-.07,.045,.032,.04,2.4],[0,.05,.042,.05,2.5],[.1,.035,.046,.034,2.5],[.19,.022,.026,.018,2.2]],12,12).rotateY(-Math.PI/2),s.rags?"#3d3828":"#33241a",{r:.75}))),s.cloak&&(this.cloak=o("cloak",()=>OM(s.cloak))),this.w=null,this.ph=Math.random()*6,this.hand=vn(.25,-.3,.2),this.dir=vn(0,.5,.8),this.lh=vn(-.25,-.3,.2),this.lean=0,this.twist=0,this.cr=0,this.calm=5,this.lv=vn(),this.look=0,this.g.scale.setScalar(t.size)}arm(t){let e=t.w,i=t.shield&&t.w==="sword"?t.side==="outlaw"?"round":"watch":null;if(!(this.w===e&&this.sk===i)){this.w=e,this.sk=i,this.wm&&this.g.remove(this.wm),this.sm&&this.g.remove(this.sm),this.wm=t.k.meek?null:xo(go("w"+e,()=>ye(IM[e]())),this.g),this.sm=i?xo(go("s"+i,()=>ye(LM[i]())),this.g):null,e==="bow"&&(this.str??=[0,1].map(()=>xo(go("str",()=>z(Me(.003,.003,1,4),ne.linen).translate(0,.5,0)),this.g)),this.arrow??=xo(go("arrow",()=>kd()),this.g));for(let s of this.str??[])s.visible=e==="bow";this.arrow&&(this.arrow.visible=!1)}}update(t,e,i={}){this.arm(t);let s=t.act,r=s?.k,o=this.g,a=t.w,l=a==="bow"||a==="crossbow",c=r==="dead";o.position.set(t.x,t.y+(t.mount?1.02:0),t.z),o.rotation.set(0,t.yaw,0);let h=t.size,d=Math.cos(t.yaw),u=Math.sin(t.yaw),f=this.px??t.x,p=this.pz??t.z;this.px=t.x,this.pz=t.z;let y=(t.x-f)/e,x=(t.z-p)/e,g=Math.abs(y)+Math.abs(x)>30;this.lv.lerp(Xn.set(g?0:(y*d-x*u)/h,0,g?0:(y*u+x*d)/h),1-Math.exp(-12*e));let _=t.mount?0:this.lv.length();this.cr+=((t.crouch?1:0)-this.cr)*Math.min(1,e*9),i.fighting||r||t.guard?this.calm=0:this.calm+=e;let w=this.calm>2.5&&!c,M=.5+.15*_,S=Math.min(1,_/1.2)*M*.46;this.ph+=_/M*Math.PI*e;let b=this.ph,m=$t((_-3)/3),v=Math.abs(Math.cos(b))*.035*Math.min(1,_/2),R=Math.sin(b)*Math.min(1,_/2),A=Math.sin(i.t*1.7+t.id)*.006,I=.93-this.cr*.3-(w||t.mount?0:.045)-m*.04+v,U=0,P=m*.2+this.cr*.42+(_>.1?this.lv.z*.012:0),G=0,k=a==="spear"||a==="lance"?HM:GM,$=13,W=s?s.t:0;if(r==="wind")k=BM[s.dir],U=[0,-.55,.6,-.5][s.dir],P-=s.dir===0?.12:0;else if(r==="strike"){let st=s.t*(t.you,1);k=st<.115?kM[s.dir]:Km[s.dir],$=st<.115?26:22,U=st<.115?[0,.1,-.1,.35][s.dir]:[0,.6,-.5,.4][s.dir],P+=[.3,.12,.12,.22][s.dir]}else r==="rec"?(k=s.t<.12&&!l?Km[s.dir]:k,$=9):t.guard?(k=zM[t.gdir],$=22,P+=.06):r==="stag"?(k=[[.42,-.1,.05],[.6,.6,-.3]],P-=.3*Math.sin(Math.min(1,W/.2)*Math.PI*.5),G=.12,$=20):r==="dodge"&&(P+=.25);this.twist+=(U-this.twist)*(1-Math.exp(-e*18)),this.lean+=(P-this.lean)*(1-Math.exp(-e*12));let nt=1-Math.exp(-e*$);this.hand.lerp(Xn.set(-k[0][0],k[0][1],k[0][2]),nt),this.dir.lerp(Xn.set(-k[1][0],k[1][1],k[1][2]).normalize(),nt),this.dir.lengthSq()<.05&&(this.dir.z+=.3);let H=VM.set(G*.3,I+.37-this.cr*.03+A,Math.sin(this.lean)*.3),D=i.pitch??0,V=r==="draw"?s.p??0:0,Z=l&&(r==="draw"||i.aim)?a==="bow"?-.95:-.25:this.twist+R*.1;jm.set(this.lean,Z,G*.5+R*.025,"YXZ"),this.torso.quaternion.setFromEuler(jm),this.torso.position.copy(H),this.skirt.position.set(0,I+.06,Math.sin(this.lean)*.02),this.skirt.rotation.set(-.05*m,R*.12,0);let pt=Od.set(0,.355,.01).applyQuaternion(this.torso.quaternion).add(H);if(this.look+=((i.look??0)-this.look)*Math.min(1,e*6),this.head.position.copy(pt),this.head.rotation.set(this.lean*.25-D*.6+(r==="stag"?-.25:0),this.look+0,0),this.eye=pt.y*h,this.cloak){this.cloak.position.set(0,.17,-.12).applyQuaternion(this.torso.quaternion).add(H);let st=$t(this.lv.z*.11,0,.75)+Math.sin(i.t*2.1)*.03*(1+_*.3);this.cw=(this.cw??0)+(st-(this.cw??0))*Math.min(1,e*5),this.cloak.rotation.set(this.cw+.05+(t.mount?.35:0),this.twist*.4,Math.sin(b)*.03*Math.min(1,_))}let B=[vn(),vn()],j=[-1,1],ot=st=>{let Dt=Math.sin(b+(st?Math.PI:0))*Math.min(1,_/2);return B[st].set(j[st]*(.27*this.k),H.y-.42+m*.24+Math.abs(Dt)*.05,H.z+.05+Dt*(.2+m*.16)+m*.12)};if(t.mount)B[0].set(-.1,H.y-.2,.38),B[1].set(.1,H.y-.2,.38);else if(t.k.meek||w&&!t.guard)ot(0),ot(1);else if(r==="heal")B[0].set(-.12,H.y-.05,.24),ot(1);else if(r==="hone")B[0].set(-.1,H.y-.18,.34),B[1].set(.12,H.y-.12,.36+Math.sin(W*14)*.12),this.dir.set(.9,.2,.5).normalize();else if(a==="bow"){let st=r==="draw"||i.aim&&r!=="rec",Dt=H.y+.2;if(st){let K=i.fp?.085:0;B[1].set(.03+K,Dt+Math.sin(D)*.5,.6*Math.cos(D)),B[0].set(-.06+K,Dt+.03-Math.sin(D)*V*.3,.5-V*.42)}else B[1].set(.26,H.y-.2,.26),B[0].set(-.24,H.y-.3,.16)}else if(a==="crossbow"){let Dt=r==="draw"||i.aim?H.y+.14:H.y-.2;B[0].set(-.1,Dt,.2),B[1].set(0,Dt+Math.sin(D)*.3,.5),r==="reload"&&(B[0].set(-.08,H.y-.2,.2+Math.abs(Math.sin(W*2.4))*.25),B[1].set(.04,H.y-.25,.42))}else{B[0].set(this.hand.x*this.k,H.y+this.hand.y,this.hand.z+H.z*.6);let st=PM[a];if(st!==void 0)B[1].copy(B[0]).addScaledVector(this.dir,st);else if(this.sm){let Dt=t.guard;this.lh.lerp(Dt?Xn.set([.04,-.1,.24,.1][t.gdir],[.3,.08,.08,-.1][t.gdir],.42):Xn.set(.27,-.02,.27),1-Math.exp(-e*16)),B[1].set(this.lh.x+(i.fp?.1:0),H.y+this.lh.y-(i.fp?.26:0),this.lh.z+H.z*.5)}else B[1].set(.26,H.y-.18,.26)}for(let st=0;st<2;st++){let Dt=Od.set(j[st]*.2*this.k,.135,0).applyQuaternion(this.torso.quaternion).add(H),K=vs.set(j[st]*.55,-.75,-.45),ut=Bd(Dt,B[st],.29,.29,K,Hs.clone());vr(this.ua[st],Dt,ut,vs),vr(this.fa[st],ut,B[st],vs)}if(this.wm){let st=this.wm;if(w||r==="heal"||t.mount)a==="sword"||a==="axe"||a==="sickle"||a==="longsword"?(st.position.set(.19*this.k,I+.1,.06),st.rotation.set(-2.55,0,.12)):(st.position.set(.02,H.y-.1,-.19),st.rotation.set(0,0,a==="crossbow"?0:.5),a==="crossbow"&&st.rotation.set(1.57,0,.3));else if(a==="bow")st.position.copy(B[1]),st.rotation.set(-D*(r==="draw"||i.aim?1:0),0,r==="draw"||i.aim?.12:.5);else if(a==="crossbow")st.position.copy(B[0]).add(Xn.set(.05,.03,.08)),st.rotation.set(r==="draw"||i.aim?-D:.35,0,0);else{st.position.copy(B[0]);let Dt=Xn.copy(this.dir).normalize(),K=Gs.crossVectors(Dt,Hs.set(.25,.15,1)).normalize();Hs.crossVectors(K,Dt),st.quaternion.setFromRotationMatrix(t0.makeBasis(K,Dt,Hs)),(a==="axe"||a==="sickle")&&st.rotateY(-1.57)}st.visible=!(i.fp&&w)}if(a==="bow"&&this.str){let st=this.wm;st.updateMatrix();let Dt=r==="draw"?B[0]:Gs.set(0,0,-.17).applyMatrix4(st.matrix),K=Dt.clone();for(let ut=0;ut<2;ut++){let ft=vn(0,ut?-.68:.68,-.17).applyMatrix4(st.matrix);vr(this.str[ut],ft,K,WM.clone().set(1,0,0)),this.str[ut].scale.y=ft.distanceTo(K)}this.arrow.visible=r==="draw",this.arrow.visible&&(this.arrow.position.copy(K),xs.copy(B[1]).sub(K).normalize(),this.arrow.quaternion.setFromUnitVectors(Xn.set(0,0,1),xs))}this.sm&&(w||t.mount?(this.sm.position.set(0,H.y+.02,-.2),this.sm.rotation.set(0,Math.PI,0)):(this.sm.position.copy(B[1]).add(Xn.set(0,0,.07)),this.sm.rotation.set(-.08,t.guard?[0,-.3,.35,0][t.gdir]:.55,t.guard&&t.gdir===0?1.1:0),t.guard&&t.gdir===0&&this.sm.rotation.set(-.5,0,0)));let gt=Math.hypot(this.lv.x,this.lv.z)||1,rt=this.lv.x/gt,Tt=this.lv.z/gt,kt=w?0:.15*(1-Math.min(1,_/2));for(let st=0;st<2;st++){let Dt=Od.set(j[st]*.095*this.k,I,0),K=b+(st?Math.PI:0),ut=Math.sin(K)*S,ft=Math.max(0,Math.cos(K))*(.07+m*.2)*Math.min(1,_/1.2),Lt=B[st].set(j[st]*(.1+(w?0:.05))*this.k+rt*ut,.07+ft,Tt*ut+(st?kt:-kt));t.mount&&Lt.set(j[st]*.36,-.5+.93-.36,.12),t.mount&&(Dt.y=.93);let vt=Bd(Dt,Lt,.46,.45,vs.set(j[st]*(t.mount?.9:.12),0,1),Hs.clone());vr(this.th[st],Dt,vt,vs),vr(this.sh[st],vt,Lt,vs),this.ft[st].position.copy(Lt).add(Xn.set(0,-.065,0)),this.ft[st].rotation.set(t.mount?.1:$t(-Math.cos(K+.9)*0+(ft>.01?.35*Math.sin(K)*-1:0)*Math.min(1,_),-.6,.7),j[st]*.18,0)}if(t.mount&&(o.position.y=t.y+.36),c){let st=1-(1-$t(s.t/.75))**2;this.fall??=Math.random()<.5?1:-1,o.rotation.set(0,t.yaw,0),o.rotateX(-st*1.5*this.fall),o.position.y=t.y+st*.13*h-Math.max(0,s.t-82)*.1}let Pt=!!i.fp;if(this.head.visible=!Pt,this.torso.visible=!Pt,this.cloak&&(this.cloak.visible=!Pt),Pt){this.skirt.visible=!1;for(let st of this.ua)st.visible=!0}else this.skirt.visible=!0}},kd=()=>ye([z(Me(.005,.005,.74,5),"#8a6f48").rotateX(Math.PI/2).translate(0,0,.37),z(new xi(.012,.05,5),ne.dark,ys).rotateX(Math.PI/2).translate(0,0,.76),[0,2.1,4.2].map(n=>z(Xt(.002,.03,.11),"#d8cfbd").translate(0,.018,.07).rotateZ(n))]),XM=(n,t)=>go((n?"hart":"horse")+t,()=>{let e=n?"#7a5638":"#5a3b25",i=n?"#4b3524":"#21160f",s=n?.78:1;return t==="body"?ye([z(ms([[-.78,1.16,.06,.08,2],[-.72,1.14,.2,.23,2.1],[-.45,1.12,.27,.29,2.2],[0,1.07,.28,.31,2.2],[.4,1.1,.26,.31,2.2],[.68,1.16,.2,.27,2.1],[.8,1.22,.08,.14,2]],34,20).rotateY(-Math.PI/2),e,{r:.62}),z(Ze([[0,1.24,-.76],[0,1.1,-.9],[0,n?1.05:.62,-.92]],n?.03:.055),n?"#d8c9ac":i),n?null:[z(We([[.285,0],[.3,.02],[.305,.25],[.29,.3]],20).rotateX(Math.PI/2).scale(1,1.06,1.5).translate(0,1.07,-.25),ne.teal,{r:.95}),z(ms([[-.26,1.5,.12,.05,2.4],[-.16,1.42,.17,.05,2.4],[.08,1.41,.15,.05,2.4],[.2,1.5,.09,.05,2.4]],14,14).rotateY(-Math.PI/2),ne.leather,{r:.5})]]).scale(s,s,s):t==="neck"?ye([z(ms([[-.1,0,.15,.24,2.1],[.25,.02,.11,.17,2.1],[.58,0,.08,.12,2],[.68,-.02,.06,.09,2]],18,14).rotateY(-Math.PI/2),e,{r:.62}),n?null:z(Pe(ms([[-.05,.22,.03,.06,2],[.3,.18,.035,.08,2],[.66,.13,.03,.06,2]],12,8).rotateY(-Math.PI/2),.008,30),i)]).scale(s,s,s):t==="head"?ye([z(ms([[-.12,0,.075,.1,2.1],[0,.02,.085,.12,2.2],[.2,-.01,.06,.085,2.3],[.38,-.02,.05,.058,2.5],[.44,-.025,.03,.035,2.2]],18,14).rotateY(-Math.PI/2),e,{r:.62}),[-1,1].map(r=>[z(new xi(.03,.13,6),e,{p:[r*.055,.15,-.05],q:[-.2,0,-r*.2]}),z(Qe(.016,1),"#120c08",{r:.1,p:[r*.078,.04,.05]})]),n?[-1,1].map(r=>[z(Ze([[r*.04,.1,-.02],[r*.17,.3,-.1],[r*.24,.55,-.02],[r*.17,.72,.08]],.015),ne.bone),z(Ze([[r*.15,.27,-.09],[r*.15,.38,.08]],.01),ne.bone),z(Ze([[r*.23,.48,-.05],[r*.34,.6,.06]],.01),ne.bone)]):z(Ze([[-.065,.03,.22],[0,.07,.24],[.065,.03,.22]],.008),ne.leather)]).scale(s,s,s):t==="up"?vo(.085*s,.05*s,.5*s,e,{r:.62}):ye([vo(.05*s,.03*s,.5*s,n?e:i,{r:.65}),z(Me(.05*s,.035*s,.08*s,10),"#1b1512",{p:[0,.5*s,0]})])}),Ua=class{constructor(t){this.g=new ni,this.k=t?.78:1;let e=i=>xo(XM(t,i),this.g);this.body=e("body"),this.neck=e("neck"),this.head=e("head"),this.up=[0,1,2,3].map(()=>e("up")),this.lo=[0,1,2,3].map(()=>e("lo")),this.ph=0,this.v=0}update(t,e,i){let s=this.k,r=this.g,o=this.px??t.x,a=this.pz??t.z;this.px=t.x,this.pz=t.z;let l=Math.min(14,Math.hypot(t.x-o,t.z-a)/e);this.v+=(l-this.v)*Math.min(1,e*8);let c=this.v,h=.8+c*.14;this.ph+=c/h*Math.PI*e;let d=$t((c-5)/3),u=Math.min(1,c)*h*.36,f=this.ph,p=Math.sin(f*(d>.5?1:2))*.05*Math.min(1,c/3);r.position.set(t.x,t.y,t.z),r.rotation.set(0,t.yaw,0),this.body.position.y=p,this.body.rotation.x=Math.sin(f)*.05*d;let y=c<.2?$t(Math.sin(i*.21+(t.id??0))*3):0;this.nk=(this.nk??0)+((y?.55:-.85+d*.35)-(this.nk??0))*Math.min(1,e*2.5),this.neck.position.set(0,1.2*s+p,.66*s),this.neck.rotation.x=this.nk+Math.sin(f)*.05;let x=.64*s;this.head.position.set(0,this.neck.position.y-Math.sin(this.neck.rotation.x)*x,.66*s+Math.cos(this.neck.rotation.x)*x),this.head.rotation.x=y?1.1:.55-d*.2;let g=d>.5?[0,.5,3.1,3.6]:[0,Math.PI,Math.PI,0];for(let _=0;_<4;_++){let w=_>1,M=vn((_%2?.15:-.15)*s,1*s+p,(w?-.56:.56)*s),S=f+g[_],b=vn(M.x,.06+Math.max(0,Math.cos(S))*.22*Math.min(1,c/2),M.z+Math.sin(S)*u),m=Bd(M,b,.5*s,.5*s,vs.set(0,0,w?-1:1),Hs.clone());vr(this.up[_],M,m,vs),vr(this.lo[_],m,b,vs)}if(t.act?.k==="dead"){let _=$t(t.act.t/.6);r.rotateZ(_*1.5),r.position.y+=_*.2}}};var xe,Ms,qn,Oa,Ba,wh,yo=0,Ri=0,Fa=!1,Mo="calm",Sh=null,qM=0,Kn=n=>440*2**((n-69)/12),_e=()=>xe.currentTime;function i0(){if(xe){xe.resume();return}xe=new(window.AudioContext||window.webkitAudioContext),Ms=xe.createGain(),Ms.gain.value=Fa?0:.85;let n=xe.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,Ms.connect(n),n.connect(xe.destination),qn=xe.createGain(),qn.gain.value=.5,qn.connect(Ms),Oa=xe.createGain(),Oa.gain.value=.8,Oa.connect(Ms),wh=xe.createBuffer(1,xe.sampleRate*2,xe.sampleRate);let t=wh.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=xe.createBuffer(2,xe.sampleRate*3,xe.sampleRate);for(let r=0;r<2;r++){let o=e.getChannelData(r);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(1-a/o.length)**3}Ba=xe.createConvolver(),Ba.buffer=e;let i=xe.createGain();i.gain.value=.35,Ba.connect(i),i.connect(Ms);let s=(r,o,a)=>{let l=xe.createBufferSource(),c=xe.createBiquadFilter(),h=xe.createGain();return l.buffer=wh,l.loop=!0,c.type=r,c.frequency.value=o,c.Q.value=a,h.gain.value=0,l.connect(c),c.connect(h),h.connect(Ms),l.start(),{b:c,g:h}};Sh={wind:s("bandpass",380,.6),rain:s("highpass",2400,.3),water:s("bandpass",900,.5),fire:s("bandpass",1500,.8)},yo=_e()+.1,setInterval(KM,40)}function Gd(){return Fa=!Fa,Ms&&Ms.gain.setTargetAtTime(Fa?0:.85,_e(),.02),Fa}var Hd=n=>{xe&&(n?xe.suspend():xe.resume())};function s0(n){if(!Sh||xe.state!=="running")return;let t=_e(),e=(i,s)=>Sh[i].g.gain.setTargetAtTime(s,t,.5);e("wind",.025+n.high*.09+Math.sin(t*.31)*.012+n.ride*.05),Sh.wind.b.frequency.setTargetAtTime(330+Math.sin(t*.23)*130+n.ride*300,t,.6),e("rain",n.rain*.1),e("water",n.water*.035),e("fire",n.fire*.035*(.7+Math.random()*.6)),Mo=n.fight?"fight":n.night?"night":n.region,qM=n.fight,!n.fight&&!n.rain&&Math.random()<.012&&(n.night?$M(t):YM(t))}var YM=n=>{let t=2400+Math.random()*1700;for(let e=0,i=2+Math.random()*4;e<i;e++)he("sine",t*(1+e%2*.16),n+e*.12,.09,.018,{to:t*1.25,rev:.5})},$M=n=>{for(let t=0;t<7;t++)he("sine",4300,n+t*.055,.03,.01)};function he(n,t,e,i,s,r={}){let o=xe.createOscillator(),a=xe.createGain();o.type=n,o.frequency.setValueAtTime(t,e),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,e+(r.td??i)),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),e+(r.at??.004)),a.gain.exponentialRampToValueAtTime(1e-4,e+i);let l=o;if(r.lp){let c=xe.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r.lp,e),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,e+i*.7),o.connect(c),l=c}if(l.connect(a),a.connect(r.bus??Oa),r.rev){let c=xe.createGain();c.gain.value=r.rev,a.connect(c),c.connect(Ba)}o.start(e),o.stop(e+i+.02)}function je(n,t,e,i,s,r={}){let o=xe.createBufferSource(),a=xe.createBiquadFilter(),l=xe.createGain();if(o.buffer=wh,o.loop=!0,a.type=i,a.Q.value=r.q??.8,a.frequency.setValueAtTime(s,n),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,n+t),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),n+(r.at??.003)),l.gain.exponentialRampToValueAtTime(1e-4,n+t),o.connect(a),a.connect(l),l.connect(r.bus??Oa),r.rev){let c=xe.createGain();c.gain.value=r.rev,l.connect(c),c.connect(Ba)}o.start(n,Math.random()),o.stop(n+t+.02)}var Vs=50,e0=[0,null,7,null,9,7,5,null,3,null,5,7,2,null,null,null,0,null,3,5,7,null,10,9,7,null,5,3,2,0,null,null],ZM=[0,null,null,1,null,null,3,null,null,null,2,null,-2,null,null,null,0,null,null,5,null,3,null,null,1,null,null,null,-2,null,null,null],JM=[[0,7,12],[-2,5,10],[-5,2,7],[0,7,15]],n0=(n,t,e,i=1.6)=>{he("triangle",Kn(n),t,i,e,{bus:qn,rev:.6,lp:2600,lp2:500}),he("sine",Kn(n+12),t,i*.4,e*.35,{bus:qn,rev:.4})};function KM(){if(xe.state==="running")for(yo<_e()-.4&&(yo=_e()+.05);yo<_e()+.15;){let n=Mo==="fight",t=Mo==="fen"||Mo==="night",e=n?.2:t?.46:.37,i=Ri%32,s=Math.floor(Ri/8),r=yo,o=JM[s%4],a=Math.floor(Ri/64)%3!==2;if(Ri%8===0)for(let l of o)he("sawtooth",Kn(Vs-12+l),r,e*9,n?.05:.034,{bus:qn,at:n?.05:.9,lp:n?900:420,rev:.5}),he("sine",Kn(Vs-24+o[0]),r,e*9,.07,{bus:qn,at:.6});if(n){let l=[1,0,0,.6,0,.7,1,0][Ri%8];l&&(he("sine",120,r,.3,.6*l,{bus:qn,to:44,td:.12,rev:.2}),je(r,.09,.2*l,"lowpass",900,{bus:qn})),Ri%4===2&&je(r,.05,.09,"highpass",5e3,{bus:qn}),Ri%2===0&&he("sawtooth",Kn(Vs-12+o[0]+(Ri%8===6?1:0)),r,e*.9,.09,{bus:qn,lp:1100,lp2:250});let c=e0[(Ri>>1)%32];c!==null&&Ri%2===0&&s%8>3&&he("sawtooth",Kn(Vs+12+c),r,e*2,.045,{bus:qn,at:.03,lp:1900,rev:.6})}else{let l=(t?ZM:e0)[i];l!==null&&a&&n0(Vs+12+l,r,t?.1:.14),!t&&i%4===2&&n0(Vs+o[(i>>2)%3],r,.06,1),Mo==="moor"&&i%16===0&&he("sine",Kn(Vs+24+o[1]),r,e*12,.03,{bus:qn,at:1,rev:.8}),Mo==="shard"&&i%8===0&&he("triangle",Kn(Vs+19+o[2]),r,e*9,.025,{bus:qn,at:1.2,rev:1})}Ri++,yo+=e}}var zd={swing(n){let t=_e();je(t,n?.34:.2,n?.3:.17,"bandpass",n?260:620,{to:n?900:2100,q:1.3,at:.05})},hit(n){let t=_e();je(t,.12,.42,"lowpass",n?1300:800,{to:200}),he("sine",130,t,.14,.45,{to:50}),n||zd.clank(.6)},hurt(){let n=_e();he("sawtooth",190,n,.22,.12,{to:110,lp:900}),je(n,.15,.2,"bandpass",700,{q:2})},clank(n=1){let t=_e(),e=900+Math.random()*500;for(let i of[1,1.58,2.31,3.17])he("square",e*i,t,.1+.12/i,.045*n/i,{lp:7e3,rev:.3});je(t,.04,.25*n,"highpass",3e3)},block(){let n=_e();he("sine",210,n,.12,.4,{to:90}),je(n,.09,.35,"bandpass",1100,{q:1.2}),zd.clank(.7)},parry(){let n=_e();for(let t of[1,1.5,2.76,4.1,5.4])he("sine",1180*t,n,.9/t+.15,.13/t,{rev:.8});je(n,.05,.4,"highpass",4200,{rev:.4})},break(){let n=_e();je(n,.3,.5,"lowpass",1500,{to:150}),he("sine",100,n,.3,.5,{to:35})},loose(n){let t=_e();he("triangle",n?150:210,t,.16,.35,{to:80}),je(t,.18,.2,"bandpass",1500,{to:3500,q:1})},thud(){let n=_e();he("sine",180,n,.07,.25,{to:80}),je(n,.06,.14,"lowpass",1200)},click(){let n=_e();je(n,.04,.3,"highpass",2500),he("square",300,n+.03,.03,.1)},step(n,t){let e=_e();je(e,.09,n?.085:.045,t==="water"?"bandpass":"lowpass",t==="stone"?1500:t==="water"?1200:620,{to:240}),t==="stone"&&je(e,.025,.05,"highpass",3e3)},hoof(){let n=_e();he("sine",130,n,.07,.22,{to:60}),je(n,.05,.1,"lowpass",1100)},die(n){let t=_e();he("sawtooth",n?120:170,t,.5,.1,{to:55,lp:700,rev:.3}),je(t+.3,.25,.35,"lowpass",500)},horn(n=0){let t=_e();for(let e of[1,2.01,3.02])he("sawtooth",146*e,t,2,.12/e*(1-n*.6),{at:.18,lp:800,rev:1});he("sawtooth",174,t+.9,1.6,.1*(1-n*.6),{at:.15,lp:700,rev:1})},spot(){let n=_e();he("sine",330,n,.5,.12,{to:350,rev:.6}),he("sine",349,n,.5,.12,{rev:.6})},bell(){for(let n=0;n<6;n++){let t=_e()+n*1.9;for(let[e,i,s]of[[.5,.3,6],[1,.32,5],[1.19,.2,4],[1.5,.15,3.4],[2,.2,3],[2.66,.1,2],[4.1,.05,1]])he("sine",196*e,t,s,i*.7*(1-n*.09),{rev:.7});je(t,.05,.2,"bandpass",2e3)}},skill(){let n=_e();[0,7,12].forEach((t,e)=>he("triangle",Kn(74+t),n+e*.09,.7,.11,{rev:.7}))},rank(){let n=_e();[0,5,7,12,7,12,17].forEach((t,e)=>{he("sawtooth",Kn(62+t),n+e*.2,.6,.07,{at:.04,lp:1800,rev:.6}),he("sawtooth",Kn(50+t),n+e*.2,.6,.06,{at:.04,lp:1200,rev:.5})})},loot(){let n=_e();for(let t=0;t<4;t++)he("sine",2600+Math.random()*1600,n+t*.05,.12,.06)},chest(){let n=_e();he("sawtooth",90,n,.4,.1,{to:150,lp:600}),je(n+.3,.1,.2,"lowpass",900)},pick(){je(_e(),.14,.16,"bandpass",2600,{to:1100})},heal(){let n=_e();[0,3,7].forEach((t,e)=>he("sine",Kn(62+t),n+e*.1,.6,.1,{rev:.5}))},hone(){let n=_e();for(let t=0;t<3;t++)je(n+t*.22,.18,.16,"bandpass",3800,{to:5600,q:3})},whistle(){let n=_e();he("sine",1500,n,.3,.1,{to:2300,rev:.4}),he("sine",2300,n+.32,.25,.1,{to:1700,rev:.4})},dodge(){je(_e(),.2,.12,"lowpass",700,{at:.04})},dice(){let n=_e();for(let t=0;t<5;t++)je(n+t*.06+Math.random()*.03,.03,.22,"bandpass",1800+Math.random()*900,{q:3})},ui(){he("sine",520,_e(),.05,.05)},over(){let n=_e();[7,3,2,0].forEach((t,e)=>he("triangle",Kn(50+t),n+e*.35,1.2,.18,{rev:.8}))}},r0=new Proxy(zd,{get:(n,t)=>(...e)=>{xe&&xe.state==="running"&&n[t](...e)}});var d0="Oathwatch",To="oathwatch",nn=r0;document.title=d0;var Ie=n=>document.getElementById(n),Ki=new URLSearchParams(location.search),qs=matchMedia("(pointer:coarse)").matches||Ki.has("touch");Ie("name").textContent=d0;qs&&document.body.classList.add("touch");var Eo={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},jt=(n,t={},...e)=>{let i=Object.assign(document.createElement(n),t);return i.append(...e),i},Ii;try{Ii=new sh({canvas:Ie("c"),antialias:!1,powerPreference:"high-performance"})}catch{throw Ie("title").hidden=!0,document.body.append(jt("div",{id:"err",textContent:"This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."})),new Error("no webgl")}Ii.shadowMap.enabled=!0;Ii.shadowMap.type=cr;Ii.toneMapping=ii;Ii.outputColorSpace=nr;Ii.info.autoReset=!0;var jn=new rs,sn=new Pn(60,1,.08,950),Kd=new lh(Ii),ws=new hh;Ki.has("q")&&(ws.level=$t(+Ki.get("q")|0,0,uh.length-1),ws.done=!0,ws.limit=1e9);await new Promise(n=>setTimeout(n,30));var ke=Tm(),Ga=Xm(jn,ke),jM=qm(jn,ke),Vd=Ym(jn,ke),En=$m(jn,Ii),Ci=new yh(jn),ht=xh(ke,1,Eo.get(To)),ue="title",Qn=2.6,Ws=-.06,Xs=Eo.get(To+"View")==="1",Th=3.6,ai=0,Lh=0,Nh=0,f0=-1,p0="",o0="",So=0,Uh=0,Dh=40,Mr=0,Ha=0,Zd=0,Eh=0,a0=0;Ki.has("hour")&&(ht.clock=+Ki.get("hour"));if(Ki.has("at")){let n=Ye(Ki.get("at"));n&&(ht.p.x=n.x-n.r-12,ht.p.z=n.z)}Ki.has("rain")&&(So=Uh=1,Dh=1e9);var tb=Zm(),eb=new bn(.95,1.35).translate(0,.78,0);for(let n of ke.fires)for(let t=0;t<3;t++){let e=new Ce(eb,tb);e.position.set(n.x,n.y,n.z),e.rotation.y=t*1.05,e.renderOrder=3,jn.add(e)}var nb=[0,1].map(()=>{let n=new ha("#ff8a3a",0,22,1.6);return jn.add(n),n}),br=new Map,m0=new Ua(!1);jn.add(m0.g);var ib=kd(),sb=ps(1,.2),Wd=[];function Fh(){let n=innerWidth,t=innerHeight,e=uh[ws.level],i=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*t)),2),s=Math.max(2,Math.round(n*i)),r=Math.max(2,Math.round(t*i));Ii.setPixelRatio(1),Ii.setSize(s,r,!1),Kd.size(s,r,e),sn.aspect=n/t,sn.updateProjectionMatrix(),Ga.grass.geometry.instanceCount=[16e3,34e3,56e3,76e3,9e4][ws.level];let o=Math.min(e.shadow,2048);En.sun.shadow.mapSize.x!==o&&(En.sun.shadow.mapSize.set(o,o),En.sun.shadow.map?.dispose(),En.sun.shadow.map=null),f0=ws.level,Ci.h.value=r*.9}addEventListener("resize",Fh);Fh();var Wa=new Set,Rt={atk:!1,guard:!1,dir:mh,ax:0,ay:0,sx:0,sy:0,crouch:!1,use:!1,heal:!1,hone:!1,dodge:!1,horse:!1,swap:null},Xa=()=>document.pointerLockElement===Ie("c"),g0=()=>{if(!qs&&ue==="play"&&!Xa())try{Ie("c").requestPointerLock?.()?.catch?.(()=>{})}catch{}},Oh=(n,t,e)=>{let i=Mr>.5?.55:1;Qn-=n*e*i,Ws=$t(Ws-t*e*i,-1.25,1.1),Rt.ax+=n,Rt.ay+=t,Math.hypot(Rt.ax,Rt.ay)>13&&(Rt.dir=Math.abs(Rt.ax)>Math.abs(Rt.ay)?Rt.ax>0?mh:Md:Rt.ay<0?ho:uo,Rt.ax*=.2,Rt.ay*=.2)};addEventListener("mousemove",n=>{Xa()&&Oh(n.movementX,n.movementY,.0022)});Ie("c").addEventListener("mousedown",n=>{if(!(ue!=="play"||qs)){if(!Xa()){g0();return}n.button===0&&(Rt.atk=!0),n.button===2&&(Rt.guard=!0)}});addEventListener("mouseup",n=>{n.button===0&&(Rt.atk=!1),n.button===2&&(Rt.guard=!1)});addEventListener("contextmenu",n=>n.preventDefault());var x0=()=>gr.filter(n=>ht.arms[n]!==void 0),Bh=n=>{let t=x0();Rt.swap=t[(t.indexOf(ht.p.w)+n+t.length)%t.length]};addEventListener("wheel",n=>{ue==="play"&&Bh(n.deltaY>0?1:-1)},{passive:!0});var kh=()=>{Xs=!Xs,Eo.set(To+"View",Xs?"1":"0")};addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey&&n.code!=="ControlLeft"||n.metaKey)return;let t=n.code;if(["Tab","Space","ArrowUp","ArrowDown","AltLeft"].includes(t)&&ue!=="title"&&n.preventDefault(),t==="KeyN"&&ue!=="title")return void Gd();if(ue==="talk"){let e=+t.slice(-1);/^(Digit|Numpad)[1-9]$/.test(t)&&jd(e-1),t==="Escape"&&(ht.talk=null);return}if(ue==="book"&&["Tab","KeyM","Escape","KeyJ"].includes(t)||ue==="pause"&&t==="Escape")return hn("play");if(ue==="dead"&&["Space","Enter","KeyR","KeyE"].includes(t))return Qd();ue==="play"&&(Wa.add(t),t==="KeyE"&&(Rt.use=!0),t==="KeyQ"&&(Rt.heal=!0),t==="KeyR"&&(Rt.hone=!0),t==="Space"&&(Rt.dodge=!0),t==="KeyH"&&(Rt.horse=!0),t==="KeyC"&&(Rt.crouch=!Rt.crouch),t==="KeyV"&&kh(),(t==="Tab"||t==="KeyM"||t==="KeyJ")&&hn("book"),(t==="Escape"||t==="KeyP")&&hn("pause"),/^Digit[1-6]$/.test(t)&&(Rt.swap=gr[+t.slice(-1)-1]))});addEventListener("keyup",n=>Wa.delete(n.code));addEventListener("blur",()=>{Wa.clear(),Rt.atk=Rt.guard=!1});document.addEventListener("pointerlockchange",()=>{!Xa()&&ue==="play"&&!qs&&hn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden?(ue==="play"&&hn("pause"),Hd(!0),qa()):Hd(!1)});if(qs){let n=Ie("touch");n.hidden=!1,n.style.display="none";let t=jt("div",{id:"stick",hidden:!0},jt("i"));n.append(t);let e=null,i=null,s=0,r=0,o=0,a=0,l=(d,u,f,p)=>{let y=jt("button",{textContent:d,style:u});y.addEventListener("pointerdown",g=>{g.stopPropagation(),y.classList.add("on"),f(),y.setPointerCapture(g.pointerId),i??=null,y.lx=g.clientX,y.ly=g.clientY}),y.addEventListener("pointermove",g=>{y.classList.contains("on")&&(Oh(g.clientX-y.lx,g.clientY-y.ly,.005),y.lx=g.clientX,y.ly=g.clientY)});let x=()=>{y.classList.remove("on"),p?.()};y.addEventListener("pointerup",x),y.addEventListener("pointercancel",x),n.append(y)};l("Strike","right:24px;bottom:96px;width:78px;height:78px",()=>Rt.atk=!0,()=>Rt.atk=!1),l("Guard","right:112px;bottom:52px",()=>Rt.guard=!0,()=>Rt.guard=!1),l("Dodge","right:30px;bottom:22px",()=>Rt.dodge=!0),l("Use","right:116px;bottom:130px",()=>Rt.use=!0),l("Salve","right:34px;bottom:190px;width:52px;height:52px",()=>Rt.heal=!0),l("Arms","right:100px;bottom:206px;width:52px;height:52px",()=>Bh(1)),l("Horse","right:12px;top:12px;width:50px;height:50px;font-size:12px",()=>Rt.horse=!0),l("Map","right:70px;top:12px;width:50px;height:50px;font-size:12px",()=>hn("book")),l("View","right:128px;top:12px;width:50px;height:50px;font-size:12px",kh),l("Menu","right:186px;top:12px;width:50px;height:50px;font-size:12px",()=>hn("pause"));let c=Ie("c");c.addEventListener("pointerdown",d=>{ue==="play"&&(c.setPointerCapture(d.pointerId),d.clientX<innerWidth*.45&&e===null?(e=d.pointerId,s=d.clientX,r=d.clientY,t.hidden=!1,t.style.left=s+"px",t.style.top=r+"px",t.firstChild.style.transform=""):i===null&&(i=d.pointerId,o=d.clientX,a=d.clientY))}),c.addEventListener("pointermove",d=>{if(d.pointerId===e){let u=(d.clientX-s)/48,f=(d.clientY-r)/48,p=Math.max(1,Math.hypot(u,f));Rt.sx=u/p,Rt.sy=f/p,Rt.far=Math.hypot(u,f)>1.5,t.firstChild.style.transform=`translate(${Rt.sx*48}px,${Rt.sy*48}px)`}d.pointerId===i&&(Oh(d.clientX-o,d.clientY-a,.005),o=d.clientX,a=d.clientY)});let h=d=>{d.pointerId===e&&(e=null,Rt.sx=Rt.sy=0,Rt.far=!1,t.hidden=!0),d.pointerId===i&&(i=null)};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h)}var l0={b:[]};function rb(n){let t=[...navigator.getGamepads?.()||[]].find(r=>r?.connected&&r.mapping==="standard");if(!t)return null;let e=r=>Math.abs(r)<.16?0:r,i=t.buttons.map(r=>r.pressed),s=r=>i[r]&&!l0.b[r];if(ue==="play")Oh(e(t.axes[2])*900*n,e(t.axes[3])*700*n,.003),s(0)&&(Rt.use=!0),s(1)&&(Rt.dodge=!0),s(2)&&(Rt.heal=!0),s(3)&&(Rt.horse=!0),s(4)&&Bh(-1),s(5)&&Bh(1),s(11)&&(Rt.crouch=!Rt.crouch),s(12)&&kh(),s(8)?hn("book"):s(9)&&hn("pause");else if(ue==="talk")for(let[r,o]of[[0,0],[2,1],[3,2],[1,3]])s(r)&&jd(o);else ue==="dead"&&s(0)?Qd():["book","pause"].includes(ue)&&(s(1)||s(8)||s(9))&&hn("play");return l0.b=i,{x:e(t.axes[0]),y:e(t.axes[1]),atk:i[7],guard:i[6],run:i[10]}}var qa=()=>{ue!=="title"&&ht.p.hp>0&&Eo.set(To,bd(ht))};function hn(n){if(n!==ue){ue=n,Wa.clear(),Rt.atk=Rt.guard=!1;for(let t of["talk","book","pause","dead"])Ie(t).hidden=n!==t;Ie("title").hidden=n!=="title",Ie("hud").hidden=n==="title",qs&&(Ie("touch").style.display=n==="play"?"":"none"),n==="play"?(g0(),Ie("c").focus()):Xa()&&document.exitPointerLock(),n==="book"&&cb(),n==="pause"&&_0(),n==="dead"&&ab()}}function Jd(n){i0(),n&&(Eo.set(To,""),ht=xh(ke,Math.random()*1e6|0),Qn=2.6),hn("play"),ht.met.captain||gn(ht,"Report to Captain Marrin by the long house table.","good")}function ob(){let n=Ie("start");n.textContent="";let t=!!Eo.get(To);t&&n.append(jt("button",{className:"go",textContent:"Continue",onclick:()=>Jd(!1)},jt("small",{textContent:`  ${Wn[ht.rank].name}, day ${ht.day}`})));let e=!1,i=jt("button",{className:"go",textContent:t?"Start over":"Take the oath",onclick:()=>{if(t&&!e){e=!0,i.textContent="Start over and lose your saved soldier?";return}Jd(!0)}});n.append(i),n.firstChild.focus()}function ab(){let n=ht.killer,t=Ie("dead");t.textContent="",nn.over(),t.append(jt("h2",{textContent:"You have fallen"})),n&&t.append(jt("p",{textContent:`${n.name} had ${Math.max(1,Math.round(n.left*100))}% of their strength left${n.others>1?`, with ${n.others-1} more standing`:""}.`}),jt("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${n.left})"></i>`}));let e=jt("button",{className:"btn",textContent:"Get back up",onclick:Qd});t.append(e),e.focus()}function Qd(){Rd(ht);for(let[n,t]of br)jn.remove(t.g),br.delete(n);hn("play")}function _0(){let n=Ie("pause");n.textContent="";let t=qs?[["Left thumb","Walk. Push further to run."],["Right thumb","Look. Your last swipe picks the side of the blow or guard."],["Strike","Hold to wind up, let go to swing"],["Guard","Raise it just as the blow lands to parry"]]:[["W A S D","Move. Shift runs, C crouches."],["Mouse","Look. Your last flick picks the side: left, right, up, or down to thrust."],["Left button","Hold to wind up, let go to swing. Draws the bow."],["Right button","Guard. Raise it just as the blow lands to parry. It also takes back a wind-up."],["Space","Dodge"],["1 to 6, wheel","Change weapon"],["E","Talk, take, ring, ride"],["Q / R","Use a salve / sharpen your weapon"],["H","Whistle for your horse"],["V","Third person or first person"],["Tab","Map and soldier's book"],["N","Sound on or off"]],e=jt("dl");for(let[s,r]of t)e.append(jt("dt",{textContent:s}),jt("dd",{textContent:r}));let i=jt("button",{className:"btn",textContent:"Return",onclick:()=>hn("play")});n.append(jt("h2",{textContent:"Resting"}),e,jt("p",{textContent:"A shield stops a blow from any side. Without one, match the red mark. The game saves as you go."}),jt("div",{className:"btns"},i,jt("button",{className:"btn",textContent:Xs?"Switch to third person":"Switch to first person",onclick:()=>{kh(),_0()}}),jt("button",{className:"btn",textContent:"Sound on or off",onclick:()=>Gd()}))),i.focus(),qa()}var Ah;function lb(n){let t=Ei+1;if(!Ah){Ah=jt("canvas",{width:t,height:t});let l=Ah.getContext("2d"),c=l.createImageData(t,t);for(let h=0;h<t;h++)for(let d=0;d<t;d++){let u=h*t+d,f=ke.H[u],p=ke.H[Math.min(u+1,t*t-1)],y=$t(.78+(f-p)*.16,.45,1.15),x=f<0,g=Ga.map,_=[203,184,146];for(let w=0;w<3;w++)c.data[u*4+w]=(x?[92,112,112][w]:Ve(_[w],g[u*4+w]*1.25,.42))*(x?1:y);c.data[u*4+3]=255}l.putImageData(c,0,0),l.fillStyle="rgba(40,46,24,.5)";for(let h of ke.trees)l.fillRect((h.x+tn)/tn/2*t,(h.z+tn)/tn/2*t,1,1)}let e=n.width=n.height=1e3,i=n.getContext("2d"),s=(l,c)=>[(l+tn)/tn/2*e,(c+tn)/tn/2*e];i.imageSmoothingQuality="high",i.drawImage(Ah,0,0,e,e),i.font="24px Palatino Linotype, Palatino, Georgia, serif",i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(226,210,172,.85)";let r=(l,c,h,d="#2a1f12")=>{i.strokeText(l,c,h),i.fillStyle=d,i.fillText(l,c,h)};for(let l of Hn){let[c,h]=s(l.x,l.z),d=ke.bells.find(u=>u.id===l.id);i.fillStyle=d?d.rung?"#a5651a":"#7c2416":"#3a2c1a",i.beginPath(),i.arc(c,h,d?9:6,0,7),i.fill(),r(l.name,$t(c,110,e-110),h-16)}for(let l of ke.chests)if(l.known&&!l.open){let[c,h]=s(l.x,l.z);r("\xD7",c,h+8,"#7c2416")}if(ht.duty){let l=ht.duty.done?Ye("home"):ht.duty,[c,h]=s(l.x,l.z);i.strokeStyle="#a3301a",i.lineWidth=4,i.beginPath(),i.arc(c,h,24,0,7),i.stroke()}let[o,a]=s(ht.p.x,ht.p.z);i.save(),i.translate(o,a),i.rotate(Math.PI-Qn),i.fillStyle="#14202a",i.strokeStyle="#f2e6c8",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.closePath(),i.stroke(),i.fill(),i.restore()}function cb(){let n=Ie("book"),t=jt("canvas");n.textContent="",lb(t);let e=jt("div"),i=xr(ht),s=(h,...d)=>e.append(jt("section",{},jt("h2",{textContent:h}),...d)),r=h=>jt("p",{textContent:h});s(`${Wn[ht.rank].name} of the Watch`,r(`Day ${ht.day}. ${ht.duties} ${ht.duties===1?"duty":"duties"} done, ${fs(ht)} of 3 bells retaken, ${ht.owed} coins of pay waiting.`),r(`People here ${ht.standing<0?"do not trust you":ht.standing<10?"do not know you yet":ht.standing<45?"are glad when you pass":ht.standing<90?"speak well of you":"name their children after you"}.${i?` Next rank: ${i.name}.`:""}`),r(ht.duty?ht.duty.done?"Report to Captain Marrin.":ht.duty.text:"No assignment. Captain Marrin gives them out in Sallow End."));let o=Object.entries(po).map(([h,d])=>jt("div",{className:"row"},jt("span",{textContent:d}),jt("span",{textContent:$e(ht,h)}),jt("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${$t(ht.skill[h].xp/Pa(ht.skill[h].lv))})"></i>`})));s("Skills",r("They improve with use."),...o);let a=ht.bag;s("Pack",r(`${a.coin} coins, ${a.salve} salve, ${a.stone} whetstones, ${a.arrows} arrows, ${a.bolts} bolts, ${a.meat} venison. Wearing: ${ks[ht.armorLv].name.toLowerCase()}.`),...x0().map(h=>jt("div",{className:"row"},jt("span",{textContent:oi[h].name}),jt("span",{textContent:Math.round(ht.arms[h]*100)+"%"}),jt("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${ht.arms[h]})"></i>`})))),ht.herb&&e.lastChild.append(r("One sprig of bellwort."));let l=us(ht,60).length>0;s("Travel",r(l?"Not with enemies close by.":"Ride to a bell of the Watch. It takes time."),jt("div",{className:"btns"},...ke.bells.filter(h=>h.rung).map(h=>jt("button",{className:"btn",textContent:Ye(h.id).name,disabled:l,onclick:()=>{let d=Math.hypot(h.x-ht.p.x,h.z-ht.p.z);ht.clock+=d/110,ht.clock>=24&&(ht.clock-=24,ht.day++),ht.p.mount=!1,ht.p.x=h.x+5,ht.p.z=h.z+9,ht.horse.x=h.x+9,ht.horse.z=h.z+10,Yi(ht).forEach((u,f)=>{u.x=ht.p.x+1.5+f,u.z=ht.p.z+2}),hn("play")}})))),n.append(jt("div",{},t),e);let c=jt("button",{className:"btn",textContent:"Close",onclick:()=>hn("play")});e.append(c),c.focus(),qa()}var Xd="";function v0(){let n=Ld(ht);if(!n){Xd="",ue==="talk"&&hn("play");return}ue==="play"&&hn("talk");let t=JSON.stringify([ht.talk,n.text,n.opts.map(i=>i.label+i.off)]);if(t===Xd)return;Xd=t;let e=Ie("talk");e.textContent="",e.append(jt("h2",{textContent:n.name}),jt("p",{textContent:n.text}),...n.opts.map((i,s)=>jt("button",{className:"opt",disabled:i.off,onclick:()=>jd(s)},jt("kbd",{textContent:s+1}),i.label))),e.querySelector("button:not(:disabled)")?.focus()}var jd=n=>{nn.ui(),zm(ht,n),v0()},ka=(n,t="")=>{let e=Ie("log"),i=jt("div",{className:t,textContent:n});for(i.onanimationend=()=>i.remove(),e.append(i);e.children.length>5;)e.firstChild.remove()},c0=Object.fromEntries(["N","E","S","W"].map((n,t)=>[n,[Math.PI,Math.PI/2,0,-Math.PI/2][t]])),Va=new Map;function Rh(n,t,e,i){let s=Va.get(n);s||Va.set(n,s=Ie("compass").appendChild(jt("span",{className:i}))),s.textContent!==t&&(s.textContent=t);let r=Vn(Qn,e);s.style.left=50+r/1.15*50+"%",s.style.display=Math.abs(r)<1.2?"":"none",s.seen=!0}var y0=[...document.querySelectorAll(".dir")],h0=[[0,-44],[44,0],[-44,0],[0,44]];y0.forEach((n,t)=>n.style.transform=`translate(${h0[t][0]}px,${h0[t][1]}px)`);var Ch=(n,t)=>{document.querySelector(n+" i").style.transform=`scaleX(${$t(t)})`};function hb(){let n=ht.p,t=xn(n);Ch(".hp",n.hp/n.max),Ch(".st",n.st/100),Ch(".wp",ht.arms[n.w]??1);let e=`<b>${t.name}</b>${t.ammo?` ${ht.bag[t.ammo]} ${t.ammo}`:""}${ht.bag.salve?`, ${ht.bag.salve} salve`:""}`;Ie("arms").innerHTML!==e&&(Ie("arms").innerHTML=e);let i=ht.near?(qs?"":"<kbd>E</kbd>")+ht.near.label:"";Ie("use").innerHTML!==i&&(Ie("use").innerHTML=i);let s=ht.duty,r=s?s.done?"Report to Captain Marrin":s.text:ht.met.captain?"Ask Captain Marrin for an assignment, or go your own way":"Report to Captain Marrin";Ie("task").textContent!==r&&(Ie("task").textContent=r);for(let _ of Va.values())_.seen=!1;for(let _ in c0)Rh(_,_,c0[_],"");let o=_=>Math.atan2(_.x-n.x,_.z-n.z);for(let _ of Hn)Math.hypot(_.x-n.x,_.z-n.z)<190&&Math.hypot(_.x-n.x,_.z-n.z)>_.r&&Rh(_.id,_.name,o(_),"pl");let a=ht.f.find(_=>_.role==="captain"),l=s&&!s.done?s:s?.done||!ht.met.captain?a:null;l&&Math.hypot(l.x-n.x,l.z-n.z)>5&&Rh("goal","\u25C6",o(l),"m");for(let _ of ht.f)_.aware&&_.hp>0&&ds(_,n)&&Math.hypot(_.x-n.x,_.z-n.z)<40&&Rh("f"+_.id,"\u25CF",o(_),"e");for(let[_,w]of Va)w.seen||(w.remove(),Va.delete(_));let c=n.guard?n.gdir:["wind","strike"].includes(n.act?.k)?n.act.dir:Rt.dir,h=Ai(ht)&&!t.ammo,d=-1,u=!1,f=9;for(let _ of ht.f)if(_.hp>0&&_.foe===n.id&&(_.act?.k==="wind"||_.act?.k==="strike"&&!_.act.hit)&&!xn(_).ammo&&Math.hypot(_.x-n.x,_.z-n.z)<xn(_).reach+2){let w=_.act.k==="wind"?_.k.wind-_.act.t:0;w<f&&(f=w,d=Da[_.act.dir],u=w<.12)}y0.forEach((_,w)=>{_.classList.toggle("my",h&&w===c),_.classList.toggle("in",w===d),_.classList.toggle("now",w===d&&u)}),Ha-=1/60;let p=ht.f.find(_=>_.id===Zd);Ie("foe").hidden=!(p&&Ha>0),p&&Ha>0&&(Ie("foe").firstChild.textContent=p.name,Ch("#foe",p.hp/p.max));let y=Ia(n.x,n.z),x=Hn.find(_=>Math.hypot(_.x-n.x,_.z-n.z)<_.r+6),g=x?.name??gd[y];if(g!==o0){o0=g;let _=Ie("place");_.textContent=g,x&&_.append(jt("small",{textContent:gd[y]})),_.classList.add("on"),clearTimeout(_.t),_.t=setTimeout(()=>_.classList.remove("on"),3200)}p0=y}var qd=[3.2,2.2,1],ub=[.16,.012,.008],db=[.06,.055,.03];function fb(){let n=ht.p;for(let t of ht.ev.splice(0)){let e=t.x===void 0?0:Math.hypot(t.x-n.x,t.z-n.z),i=e<32;if(t.t==="say")ka(t.text,t.kind);else if(t.t==="skill")ka(`${po[t.k]} is now ${t.lv}`,"good"),nn.skill();else if(t.t==="save")qa();else if(t.t==="rank")nn.rank();else if(t.t==="duty")nn.skill();else if(t.t==="hit"){if(!i)continue;Ci.burst(t.glance?10:16,t.x,t.y,t.z,t.glance?3.5:2,t.glance?.035:.05,.45,t.glance?qd:t.host?db:ub),nn.hit(!t.glance),t.you?(ai=Math.min(1,.3+t.n*.02),Lh=.8,nn.hurt()):t.by===n.id&&(Zd=t.id,Ha=6,Nh=.045,ai=Math.max(ai,.14))}else if(t.t==="parry"){if(!i)continue;Ci.burst(26,t.x,t.y,t.z,4.5,.035,.4,qd),nn.parry(),t.you&&(Nh=.12,ai=Math.max(ai,.22),Zd=t.by,Ha=6)}else if(t.t==="block"||t.t==="clank"){if(!i)continue;Ci.burst(9,t.x,t.y,t.z,3,.03,.3,qd),nn.block(),t.you&&(ai=Math.max(ai,.25))}else t.t==="break"?(nn.break(),ai=.7):t.t==="swing"?i&&nn.swing(t.big):t.t==="loose"?i&&nn.loose(t.w==="crossbow"):t.t==="thud"?i&&nn.thud():t.t==="die"?i&&nn.die(t.kind&&gh[t.kind].side==="host"):t.t==="horn"?nn.horn($t(e/60)):t.t==="spot"?i&&nn.spot():t.t==="dodge"?t.id===n.id&&nn.dodge():t.t==="head"?ka("Head shot","good"):t.t==="bell"?(nn.bell(),bs={i:ke.bells.findIndex(s=>s.id===t.id),t:0},ka(`${ke.bells[bs.i].name} rings again. The Watch takes the post.`,"good"),Uh=0,t.all&&setTimeout(()=>ka("All the bells answer one another across the valley. Captain Marrin will want to hear it from you.","good"),5e3)):["loot","chest","pick","heal","hone","whistle","click","dice"].includes(t.t)&&nn[t.t]()}}var bs=null,Yd=0,Ji=new N,tf=new N,za=new N,$d=new N,Ih=new N,yr=new N,bo=null;function pb(n,t){let e=ht.p;if(ue==="title"){let d=t*.012+2.2,u=Ti.x-19,f=23;sn.position.set(u+Math.sin(d)*2.5,ke.ground(u,f)+4.2,f+Math.cos(d)*2.5),sn.lookAt(Ti.x+34,9.5,-26),sn.fov=50,sn.updateProjectionMatrix();return}let i=xn(e),s=i.ammo&&(Rt.guard||e.act?.k==="draw")&&!e.mount;Mr+=((s?1:0)-Mr)*Math.min(1,n*9),za.set(Math.sin(Qn)*Math.cos(Ws),Math.sin(Ws),Math.cos(Qn)*Math.cos(Ws));let r=-Math.cos(Qn),o=Math.sin(Qn),a=br.get(e.id),l=(a?.eye??1.64)+(e.mount?1.38:0)+0;bo=bo===null||Math.abs(bo-e.y)>4?e.y:Ve(bo,e.y,1-Math.exp(-14*n));let c;if(Xs&&e.hp>0)Ji.set(e.x+Math.sin(e.yaw)*.1,bo+(e.mount?2.05:l)+.03,e.z+Math.cos(e.yaw)*.1),c=Ve(74,48,Mr)+(e.sprint?4:0),sn.near=.06;else{let d=ue==="talk"?.95:Ve(e.mount?.2:.52,.62,Mr),u=Ve(e.mount?5.4:Ai(ht)?3.5:3.1,1.45,Mr);Th+=(u-Th)*Math.min(1,n*4),Ih.set(e.x,bo+(e.mount?2.2:1.62-(e.crouch?.38:0)),e.z),$d.set(Ih.x+r*d,Ih.y,Ih.z+o*d);let f=1;for(let p=1;p<=12;p++){let y=p/12;if(yr.copy($d).addScaledVector(za,-Th*y),yr.y<ke.ground(yr.x,yr.z)+.28||ke.inBox(yr.x,yr.y,yr.z,.25)){f=(p-1)/12;break}}Ph=f<Ph?f:Ve(Ph,f,Math.min(1,n*4)),Ji.copy($d).addScaledVector(za,-Th*Ph),Ji.y=Math.max(Ji.y,ke.ground(Ji.x,Ji.z)+.25),c=Ve(60,44,Mr)+(e.sprint?5:e.mount?ht.horse.v*.7:0),sn.near=.1}ai=Math.max(0,ai-n*2.4);let h=ai*ai*.09;Ji.x+=Math.sin(t*61)*h,Ji.y+=Math.sin(t*73)*h,sn.position.copy(Ji),sn.lookAt(tf.copy(Ji).add(za)),sn.fov+=(c-sn.fov)*Math.min(1,n*8),sn.updateProjectionMatrix()}var Ph=1;function mb(n,t){let e=ht.p,i=new Set,s=Ai(ht);for(let a of ht.f){let l=Math.hypot(a.x-e.x,a.z-e.z);if(l>130&&!a.you)continue;i.add(a.id);let c=br.get(a.id);if(c||(c=a.k.beast?new Ua(!0):new bh(a),br.set(a.id,c),jn.add(c.g)),a.k.beast)c.update(a,n,t);else{let h=xn(a),d=a.you,u=d&&h.ammo&&(Rt.guard||a.act?.k==="draw");c.update(a,n,{t,fighting:d?s||Rt.atk||Rt.guard:a.aware,pitch:d?Ws:a.pitch??0,aim:u,fp:d&&Xs&&ue!=="title"&&a.hp>0,look:d?$t(Vn(Qn,a.yaw),-1,1)*(s?0:.8):l<6&&!a.aware&&a.side==="watch"?$t(Vn(Math.atan2(e.x-a.x,e.z-a.z),a.yaw),-1,1):0})}}for(let[a,l]of br)i.has(a)||(jn.remove(l.g),br.delete(a));for(m0.update(ht.horse,n,t);Wd.length<ht.shots.length;){let a=new Ce(ib,sb);jn.add(a),Wd.push(a)}Wd.forEach((a,l)=>{let c=ht.shots[l];a.visible=!!c&&!(c.stuck&&c.t>90),a.visible&&(a.position.set(c.x,c.y,c.z),a.lookAt(tf.set(c.x+c.vx,c.y+c.vy,c.z+c.vz)),a.translateZ(-.6))}),jM.herbs.forEach((a,l)=>a.visible=ke.herbs[l].on),Vd.chests.forEach((a,l)=>a.rotation.x+=((ke.chests[l].open?-1.5:0)-a.rotation.x)*Math.min(1,n*4)),Vd.banners.forEach(a=>a.g.visible=a.id==="quay"||ke.bells.find(l=>l.id===a.id)?.rung),bs&&(bs.t+=n,Vd.bells[bs.i].rotation.z=Math.sin(bs.t*3.3)*.5*Math.max(0,1-bs.t/13),bs.t>13&&(bs=null));let r=ke.fires.map(a=>({f:a,d:Math.hypot(a.x-sn.position.x,a.z-sn.position.z)})).sort((a,l)=>a.d-l.d);nb.forEach((a,l)=>{let c=r[l];a.position.set(c.f.x,c.f.y+1,c.f.z),a.intensity=c.d<70?(9+Math.sin(t*11+l)*1.3+Math.sin(t*23)*.9)*(.35+Se.night.value):0}),r[0].d<40&&Math.random()<n*9&&Ci.add(r[0].f.x+(Math.random()-.5)*.4,r[0].f.y+.7,r[0].f.z+(Math.random()-.5)*.4,(Math.random()-.5)*.5,1.2+Math.random(),(Math.random()-.5)*.5,.025,1.6,[4,1.3,.25]),r[0].d<60&&Math.random()<n*7&&Ci.add(r[0].f.x,r[0].f.y+1.4,r[0].f.z,.25+Math.random()*.2,.7,.1,1.1,4,[.28,.27,.26],.09,-.05);let o=e.v;if(o>.4&&e.hp>0&&(Yd+=o*n/(e.mount?1.25:.62+o*.07),Yd>1)){Yd=0;let a=e.y<-.1?"water":e.y>ke.height(e.x,e.z)+.3||ke.roadDist(e.x,e.z)<2?"stone":"";e.mount?(nn.hoof(),o>6&&Ci.burst(3,e.x,e.y+.1,e.z,.8,.3,.9,[.3,.25,.18],.18,.3)):e.crouch||nn.step(o>4,a),a==="water"&&Ci.burst(8,e.x,0,e.z,1.4,.05,.4,[.6,.65,.65],.7)}Se.night.value>.5&&p0!=="shard"&&Math.random()<n*7?Ci.add(e.x+(Math.random()-.5)*26,e.y+.5+Math.random()*1.6,e.z+(Math.random()-.5)*26,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,.05,3.5,[1.6,2.3,.5]):Se.night.value<.3&&Math.random()<n*8&&Ci.add(e.x+(Math.random()-.5)*22,e.y+Math.random()*4,e.z+(Math.random()-.5)*22,.35,.02,.15,.022,5,[1.1,1,.75],.55),Ci.step(n)}var wo=new N,gb=new Yt(.55,.03,.01),u0=performance.now();function M0(n){requestAnimationFrame(M0);let t=n-u0,e=Math.min(200,t);u0=n,(!document.hidden&&t<400&&!Ki.has("still")&&ws.frame(e)||f0!==ws.level)&&Fh();let i=Math.min(.05,e/1e3);i<=0||b0(i,e/1e3)}function b0(n,t){Se.time.value+=n;let e=Se.time.value,i=ht.p,s=rb(n);if(Rt.ax*=.9,Rt.ay*=.9,ue==="play"||ue==="talk"||ue==="dead"){let h=b=>Wa.has(b)?1:0,d=h("KeyD")+h("ArrowRight")-h("KeyA")-h("ArrowLeft")+Rt.sx+(s?.x??0),u=h("KeyW")+h("ArrowUp")-h("KeyS")-h("ArrowDown")-Rt.sy-(s?.y??0),f=Math.sin(Qn),p=Math.cos(Qn),y=xn(i),x=Rt.atk||!!s?.atk,g=Rt.guard||!!s?.guard,_=Ai(ht),w=h("ShiftLeft")||h("ShiftRight")||Rt.far||s?.run,M={mx:u*f-d*p,mz:u*p+d*f,yaw:Qn,pitch:Ws+(y.ammo==="arrows"?.022:.012),dir:Rt.dir,atk:x,guard:g,run:w,crouch:Rt.crouch,face:Xs||_&&!w||x||g,use:Rt.use,heal:Rt.heal,hone:Rt.hone,dodge:Rt.dodge,horse:Rt.horse,swap:Rt.swap};w&&Rt.crouch&&(Rt.crouch=!1);for(let b of["use","heal","hone","dodge","horse"])Rt[b]=!1;Rt.swap=null,Nh>0&&(Nh-=n,n*=.12),Eh+=n;let S=0;for(;Eh>=1/60&&S++<4;)Eh-=1/60,Cd(ht,M,1/60),M.use=M.heal=M.hone=M.dodge=M.horse=!1,M.swap=null;if(S===0&&(M.use||M.heal||M.hone||M.dodge||M.horse||M.swap))for(let b of["use","heal","hone","dodge","horse","swap"])Rt[b]=M[b];S>4&&(Eh=0),fb(),v0(),i.hp<=0&&ht.over&&ht.time-ht.over>1.1&&ue!=="dead"&&hn("dead"),e-a0>20&&!_&&(a0=e,qa())}else if(ue==="title"){ht.clock+=n/60;for(let h of ht.f)h.v=0}Dh-=n,Dh<0&&(Dh=70+Math.random()*120,Uh=Math.random()<.28?.5+Math.random()*.5:0),So+=$t(Uh-So,-n*.05,n*.05),Se.wet.value=So,Se.wind.value=.8+So*.9,ue!=="book"&&ue!=="pause"&&mb(n,e),pb(t>.2?.016:Math.min(.05,t),e);let r=sn.position;Ga.uC.value.copy(r).addScaledVector(za.set(0,0,-1).applyQuaternion(sn.quaternion).setY(0).normalize(),26),Ga.uF.value.set(i.x,i.z,0,0);let o=Ia(r.x,r.z);En.update(ht.clock,ue==="title"?tf.set(Ti.x-8,3,0):i,r,o,n);let a=Ga.water.material.uniforms;a.sunD.value.copy(En.dir),a.sunC.value.copy(En.u.sunC.value),a.sky.value.copy(En.u.top.value),a.hor.value.copy(En.u.hor.value),(ue==="play"||ue==="talk")&&hb(),Lh=Math.max(0,Lh-t*1.8),Math.floor(e*4)!==Math.floor((e-n)*4)&&s0({region:o,fight:ue!=="title"&&Ai(ht)?1:0,night:Se.night.value>.5,rain:So,high:$t((r.y-14)/35),ride:i.mount?ht.horse.v/12:0,water:1-Ue(8,60,Math.abs(r.x-si(r.z))),fire:1-Ue(2,14,Math.min(...ke.fires.map(h=>Math.hypot(h.x-r.x,h.z-r.z))))}),sn.updateMatrixWorld(),wo.copy(En.dir).multiplyScalar(500).add(r).project(sn);let l=wo.z<1&&Math.abs(wo.x)<1.5&&Math.abs(wo.y)<1.5&&En.dir.y>-.05,c=ue==="play"&&i.hp>0?$t(.45-i.hp/i.max)*(.9+Math.sin(e*5)*.25):0;Kd.render(jn,sn,{time:e,dens:En.dens,low:En.low,fogC:En.fog,sunCol:En.col,sunD:En.dir,sun:[wo.x*.5+.5,wo.y*.5+.5],sunOn:l?1:0,sunVis:0,flash:Math.max(Lh,c),ca:.003,fade:1,sat:i.hp>0?.94:.4,tint:gb})}ob();requestAnimationFrame(M0);Ki.has("dev")&&(window.OW={get S(){return ht},W:ke,G:Id,cam:sn,tuner:ws,sky:En,M:Rt,step:b0,begin:Jd,setMode:hn,set yaw(n){Qn=n},set pitch(n){Ws=n},set fp(n){Xs=n},info:()=>Ii.info.render,post:Kd});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
