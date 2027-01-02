var Hy=Object.defineProperty;var Sm=(n,t)=>{for(var e in t)Hy(n,e,{get:t[e],enumerable:!0})};var v0=0,rf=1,_0=2;var Xr=1,M0=2,$a=3,lr=0,Bn=1,on=2,Yr=0,Za=1,vl=2,af=3,of=4,b0=5;var $r=100,w0=101,T0=102,E0=103,A0=104,S0=200,R0=201,C0=202,I0=203,lf=204,cf=205,P0=206,L0=207,D0=208,N0=209,k0=210,U0=211,F0=212,z0=213,O0=214,Vc=0,Wc=1,qc=2,Na=3,Xc=4,Yc=5,$c=6,Zc=7,Ch=0,B0=1,H0=2,Ri=0,hf=1,uf=2,df=3,ff=4,pf=5,mf=6,gf=7,qd="attached",Ih="detached",xf=300,Fs=301,cr=302,_l=303,Ml=304,Ls=1e3,os=1001,Jc=1002,hn=1003,Ph=1004;var yf=1005;var mn=1006,G0=1007;var Ji=1008;var Hn=1009,vf=1010,_f=1011,Ja=1012,Lh=1013,Ki=1014,Nn=1015,ci=1016,Dh=1017,Nh=1018,Zr=1020,Mf=35902,bf=35899,wf=1021,Tf=1022,Ci=1023,cs=1026,us=1027,Ka=1028,kh=1029,hr=1030,Uh=1031;var Fh=1033,bl=33776,wl=33777,Tl=33778,El=33779,zh=35840,Oh=35841,Bh=35842,Hh=35843,Gh=36196,Vh=37492,Wh=37496,qh=37488,Xh=37489,Al=37490,Yh=37491,$h=37808,Zh=37809,Jh=37810,Kh=37811,Qh=37812,jh=37813,tu=37814,eu=37815,nu=37816,iu=37817,su=37818,ru=37819,au=37820,ou=37821,lu=36492,cu=36494,hu=36495,uu=36283,du=36284,Sl=36285,fu=36286;var Go=2300,Kc=2301,Hc=2302,Xd=2303,Yd=2400,$d=2401,Zd=2402;var V0=3200;var Rl=0,W0=1,Ii="",wn="srgb",zr="srgb-linear",Vo="linear",Xe="srgb";var Gc=7680;var q0=519,X0=512,Y0=513,$0=514,Ef=515,Z0=516,J0=517,Af=518,Sf=519,K0=35044;var Rf="300 es",Si=2e3,ka=2001;function Gy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Vy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vy.Float16Array=Float16Array);function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q0(){let n=Wo("canvas");return n.style.display="block",n}var Rm={},Ua=null;function Cf(...n){let t="THREE."+n.shift();Ua?Ua("log",t,...n):console.log(t,...n)}function j0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=j0(n);let t="THREE."+n.shift();if(Ua)Ua("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=j0(n);let t="THREE."+n.shift();if(Ua)Ua("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ls(...n){let t=n.join(" ");t in Rm||(Rm[t]=!0,Zt(...n))}function tg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var eg={[Vc]:Vc,[qc]:$c,[Xc]:Xc,[Na]:Yc,[Wc]:Wc,[$c]:qc,[Zc]:Zc,[Yc]:Na},hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var md=Math.PI/180,Qc=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function qy(n,t){return(n%t+t)%t}function gd(n,t,e){return(1-e)*n+e*t}function pu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function If(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xy(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=If(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yy(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=If(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);p=Math.sin(p*v)/M,o=Math.sin(o*v)/M,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xd.copy(this).projectOnVector(t),this.sub(xd)}reflect(t){return this.sub(xd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xd=new k,Cm=new an,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],S=s[2],T=s[5],x=s[8];return r[0]=a*y+o*v+l*S,r[3]=a*m+o*M+l*T,r[6]=a*p+o*_+l*x,r[1]=c*y+h*v+u*S,r[4]=c*m+h*M+u*T,r[7]=c*p+h*_+u*x,r[2]=d*y+f*v+g*S,r[5]=d*m+f*M+g*T,r[8]=d*p+f*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yd.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yd.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yd=new ce,Im=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $y(){let n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=Da(s.r),s.g=Da(s.g),s.b=Da(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zr]:{primaries:t,whitePoint:i,transfer:Vo,toXYZ:Im,fromXYZ:Pm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Im,fromXYZ:Pm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var De=$y();function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var va,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{va===void 0&&(va=Wo("canvas")),va.width=t.width,va.height=t.height;let s=va.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=va}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ps(e[i]/255)*255):e[i]=Ps(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zy=0,Fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vd(s[a].image)):r.push(vd(s[a]))}else r=vd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Jy=0,_d=new k,Fn=class n extends hs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=mn,a=Ji,o=Ci,l=Hn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Jr(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_d).x}get height(){return this.source.getSize(_d).y}get depth(){return this.source.getSize(_d).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=xf;Fn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,S=(p+1)/2,T=(h+d)/4,x=(u+y)/4,E=(g+m)/4;return M>_&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=x/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends hs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends th{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Or=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/_a.setFromMatrixColumn(t,0).length(),r=1/_a.setFromMatrixColumn(t,1).length(),a=1/_a.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ky,t,Qy)}lookAt(t,e,i){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ks.crossVectors(i,yi),Ks.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ks.crossVectors(i,yi)),Ks.normalize(),lc.crossVectors(yi,Ks),s[0]=Ks.x,s[4]=lc.x,s[8]=yi.x,s[1]=Ks.y,s[5]=lc.y,s[9]=yi.y,s[2]=Ks.z,s[6]=lc.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],S=i[15],T=s[0],x=s[4],E=s[8],b=s[12],w=s[1],C=s[5],I=s[9],P=s[13],D=s[2],F=s[6],W=s[10],H=s[14],$=s[3],V=s[7],N=s[11],B=s[15];return r[0]=a*T+o*w+l*D+c*$,r[4]=a*x+o*C+l*F+c*V,r[8]=a*E+o*I+l*W+c*N,r[12]=a*b+o*P+l*H+c*B,r[1]=h*T+u*w+d*D+f*$,r[5]=h*x+u*C+d*F+f*V,r[9]=h*E+u*I+d*W+f*N,r[13]=h*b+u*P+d*H+f*B,r[2]=g*T+y*w+m*D+p*$,r[6]=g*x+y*C+m*F+p*V,r[10]=g*E+y*I+m*W+p*N,r[14]=g*b+y*P+m*H+p*B,r[3]=v*T+M*w+_*D+S*$,r[7]=v*x+M*C+_*F+S*V,r[11]=v*E+M*I+_*W+S*N,r[15]=v*b+M*P+_*H+S*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],v=l*f-c*d,M=o*f-c*u,_=o*d-l*u,S=a*f-c*h,T=a*d-l*h,x=a*u-o*h;return e*(y*v-m*M+p*_)-i*(g*v-m*S+p*T)+s*(g*M-y*S+p*x)-r*(g*_-y*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],v=e*o-i*a,M=e*l-s*a,_=e*c-r*a,S=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=h*y-u*g,b=h*m-d*g,w=h*p-f*g,C=u*m-d*y,I=u*p-f*y,P=d*p-f*m,D=v*P-M*I+_*C+S*w-T*b+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(o*P-l*I+c*C)*F,t[1]=(s*I-i*P-r*C)*F,t[2]=(y*x-m*T+p*S)*F,t[3]=(d*T-u*x-f*S)*F,t[4]=(l*w-a*P-c*b)*F,t[5]=(e*P-s*w+r*b)*F,t[6]=(m*_-g*x-p*M)*F,t[7]=(h*x-d*_+f*M)*F,t[8]=(a*I-o*w+c*E)*F,t[9]=(i*w-e*I-r*E)*F,t[10]=(g*T-y*_+p*v)*F,t[11]=(u*_-h*T-f*v)*F,t[12]=(o*b-a*C-l*E)*F,t[13]=(e*C-i*b+s*E)*F,t[14]=(y*M-g*S-m*v)*F,t[15]=(h*S-u*M+d*v)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,v=l*c,M=l*h,_=l*u,S=i.x,T=i.y,x=i.z;return s[0]=(1-(y+p))*S,s[1]=(f+_)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+M)*x,s[9]=(m-v)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=_a.set(s[0],s[1],s[2]).length(),o=_a.set(s[4],s[5],s[6]).length(),l=_a.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hi.copy(this);let c=1/a,h=1/o,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ka)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Si)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===ka)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_a=new k,Hi=new ee,Ky=new k(0,0,0),Qy=new k(1,1,1),Ks=new k,lc=new k,yi=new k,Lm=new ee,Dm=new an,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dm.setFromEuler(this),this.setFromQuaternion(Dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jy=0,Nm=new k,Ma=new an,Es=new ee,cc=new k,Io=new k,tv=new k,ev=new an,km=new k(1,0,0),Um=new k(0,1,0),Fm=new k(0,0,1),zm={type:"added"},nv={type:"removed"},ba={type:"childadded",child:null},Md={type:"childremoved",child:null},bd=!0,wd=!0,zn=class n extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ti,i=new an,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ce}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=bd,this.matrixWorldAutoUpdate=wd,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.premultiply(Ma),this}rotateX(t){return this.rotateOnAxis(km,t)}rotateY(t){return this.rotateOnAxis(Um,t)}rotateZ(t){return this.rotateOnAxis(Fm,t)}translateOnAxis(t,e){return Nm.copy(t).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(km,t)}translateY(t){return this.translateOnAxis(Um,t)}translateZ(t){return this.translateOnAxis(Fm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?cc.copy(t):cc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(Io,cc,this.up):Es.lookAt(cc,Io,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),Ma.setFromRotationMatrix(Es),this.quaternion.premultiply(Ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zm),ba.child=t,this.dispatchEvent(ba),ba.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nv),Md.child=t,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zm),ba.child=t,this.dispatchEvent(ba),ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,ev,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wd=t}};zn.DEFAULT_UP=new k(0,1,0);var pi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},iv={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Td(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=qy(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Td(a,r,t+1/3),this.g=Td(a,r,t),this.b=Td(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let i=ng[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return De.workingToColorSpace(Qn.copy(this),t),Math.round(be(Qn.r*255,0,255))*65536+Math.round(be(Qn.g*255,0,255))*256+Math.round(be(Qn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Qn.copy(this),e);let i=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=wn){De.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,i=Qn.g,s=Qn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Lr),Gi.s===0&&(Gi.h=Lr.h),Lr.s===0&&(Lr.h=Gi.h);let i=gd(Gi.h,Lr.h,e),s=gd(Gi.s,Lr.s,e),r=gd(Gi.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new zt;zt.NAMES=ng;var Ds=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new k,As=new k,Ed=new k,Ss=new k,wa=new k,Ta=new k,Om=new k,Ad=new k,Sd=new k,Rd=new k,Cd=new Ce,Id=new Ce,Pd=new Ce,Xo=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),As.subVectors(i,e),Ed.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(As),l=Vi.dot(Ed),c=As.dot(As),h=As.dot(Ed),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(a,Ss.y),l.addScaledVector(o,Ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cd.setScalar(0),Id.setScalar(0),Pd.setScalar(0),Cd.fromBufferAttribute(t,e),Id.fromBufferAttribute(t,i),Pd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cd,r.x),a.addScaledVector(Id,r.y),a.addScaledVector(Pd,r.z),a}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),As.subVectors(t,e),Vi.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Vi.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;wa.subVectors(s,i),Ta.subVectors(r,i),Ad.subVectors(t,i);let l=wa.dot(Ad),c=Ta.dot(Ad);if(l<=0&&c<=0)return e.copy(i);Sd.subVectors(t,s);let h=wa.dot(Sd),u=Ta.dot(Sd);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(wa,a);Rd.subVectors(t,r);let f=wa.dot(Rd),g=Ta.dot(Rd);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ta,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Om.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Om,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(i).addScaledVector(wa,a).addScaledVector(Ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Po),uc.subVectors(this.max,Po),Ea.subVectors(t.a,Po),Aa.subVectors(t.b,Po),Sa.subVectors(t.c,Po),!Ld(sv,Ea,Aa,Sa,uc)))return!1;Qs.subVectors(Aa,Ea),js.subVectors(Sa,Aa),Dr.subVectors(Ea,Sa);let e=[0,-Qs.z,Qs.y,0,-js.z,js.y,0,-Dr.z,Dr.y,Qs.z,0,-Qs.x,js.z,0,-js.x,Dr.z,0,-Dr.x,-Qs.y,Qs.x,0,-js.y,js.x,0,-Dr.y,Dr.x,0];return Ld(e,Ea,Aa,Sa,uc)?(dc.crossVectors(Qs,js),e=[dc.x,dc.y,dc.z],Ld(e,Ea,Aa,Sa,uc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new k,new k,new k,new k,new k,new k,new k,new k],Wi=new k,hc=new Xi,Ea=new k,Aa=new k,Sa=new k,Qs=new k,js=new k,Dr=new k,Po=new k,uc=new k,dc=new k,Nr=new k,sv=[1,0,0,0,1,0,0,0,1];function Ld(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Nr.fromArray(n,r);let o=s.x*Math.abs(Nr.x)+s.y*Math.abs(Nr.y)+s.z*Math.abs(Nr.z),l=t.dot(Nr),c=e.dot(Nr),h=i.dot(Nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new k,fc=new pt,rv=0,ue=class extends hs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=K0,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?If(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fc.fromBufferAttribute(this,e),fc.applyMatrix3(t),this.setXY(e,fc.x,fc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yy(t,this.array)}};var Oa=class extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ba=class extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},av=new Xi,Lo=new k,Dd=new k,ei=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):av.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Dd)),this.expandByPoint(Lo.copy(t.center).sub(Dd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ov=0,Ai=new ee,Nd=new zn,Ra=new k,vi=new Xi,Do=new Xi,rs=new k,pc=new k,mc=new k,ke=class n extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gy(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Nd.lookAt(t),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(pc.addVectors(this.boundingBox.min,vi.min),mc.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(pc),this.boundingBox.expandByPoint(mc)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(pc.addVectors(vi.min,Do.min),mc.addVectors(vi.max,Do.max),vi.expandByPoint(pc),vi.expandByPoint(mc)):(vi.expandByPoint(Do.min),vi.expandByPoint(Do.max))}vi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rs.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(t,c),rs.add(Ra)),s=Math.max(s,i.distanceToSquared(rs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new k,l[b]=new k;let h=new k,u=new k,d=new k,f=new pt,g=new pt,y=new pt,m=new k,p=new k;function v(b,w,C){c[b]=c[w]=c[C]=1,h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(I),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(I),o[b].add(m),o[w].add(m),o[C].add(m),l[b].add(p),l[w].add(p),l[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,w=M.length;b<w;++b){let C=M[b],I=C.start,P=C.count;for(let D=I,F=Math.min(t.count,I+P);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new k,S=new k,T=new k,x=new k;function E(b){T.fromBufferAttribute(s,b),x.copy(T);let w=o[b];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,w);let I=S.dot(l[b])<0?-1:1;a.setXYZW(b,_.x,_.y,_.z,I)}for(let b=0,w=i.count;b<w;++b)c[b]&&E(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rs.fromBufferAttribute(t,e),rs.normalize(),t.setXYZ(e,rs.x,rs.y,rs.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ue(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kd=new k,lv=new k,cv=new ce,qi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kd.subVectors(i,e).cross(lv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cv.getNormalMatrix(t),s=this.coplanarPoint(kd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hv=0,Yi=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Za,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=cf,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cs=new k,Ud=new k,gc=new k,xc=new k,Br=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cs.copy(this.origin).addScaledVector(this.direction,e),Cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ud.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(Ud);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gc),o=xc.dot(this.direction),l=-xc.dot(gc),c=xc.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ud).addScaledVector(gc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Cs.subVectors(t.center,this.origin);let i=Cs.dot(this.direction),s=Cs.dot(Cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(l),S=Math.abs(c),T=Math.abs(h),x,E,b,w,C,I,P,D,F,W,H,$;if(_>=S&&_>=T?(b=l,I=u,F=g,$=p,l>=0?(x=c,E=h,w=d,C=f,P=y,D=m,W=v,H=M):(x=h,E=c,w=f,C=d,P=m,D=y,W=M,H=v)):S>=T?(b=c,I=d,F=y,$=v,c>=0?(x=h,E=l,w=f,C=u,P=m,D=g,W=M,H=p):(x=l,E=h,w=u,C=f,P=g,D=m,W=p,H=M)):(b=h,I=f,F=m,$=M,h>=0?(x=l,E=c,w=u,C=d,P=g,D=y,W=p,H=v):(x=c,E=l,w=d,C=u,P=y,D=g,W=v,H=p)),b===0)return null;let V=x/b,N=E/b,B=1/b,X=w-V*I,ht=C-N*I,G=P-V*F,K=D-N*F,nt=W-V*$,ct=H-N*$,rt=nt*K-ct*G,gt=X*ct-ht*nt,St=G*ht-K*X;if(s){if(rt<0||gt<0||St<0)return null}else if((rt<0||gt<0||St<0)&&(rt>0||gt>0||St>0))return null;let vt=rt+gt+St;if(vt===0)return null;let qt=B*(rt*I+gt*F+St*$);return(vt>0?qt<0:qt>0)?null:this.at(qt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nh=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bm=new ee,kr=new Br,yc=new ei,Hm=new k,vc=new k,_c=new k,Mc=new k,Gm=new k,Vm=new k,Wm=new k,bc=new pt,wc=new pt,Tc=new pt,Fd=new Ce,Ec=new Ce,qm=new k,Ac=new k,Se=class extends zn{constructor(t=new ke,e=new nh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ec.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Fd.fromBufferAttribute(a[c],e),o?Ec.addScaledVector(Fd,u):Ec.addScaledVector(Fd.sub(i),u))}i.add(Ec)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),kr.copy(t.ray).recast(t.near),!(yc.containsPoint(kr.origin)===!1&&(kr.intersectSphere(yc,Hm)===null||kr.origin.distanceToSquared(Hm)>(t.far-t.near)**2))&&(Bm.copy(r).invert(),kr.copy(t.ray).applyMatrix4(Bm),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,kr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=M;_<S;_+=3){let T=o.getX(_),x=o.getX(_+1),E=o.getX(_+2);s=Sc(this,p,t,i,c,h,u,T,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Sc(this,a,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=M;_<S;_+=3){let T=_,x=_+1,E=_+2;s=Sc(this,p,t,i,c,h,u,T,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=m,M=m+1,_=m+2;s=Sc(this,a,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function uv(n,t,e,i,s,r,a,o){let l;if(t.side===Bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===lr,o),l===null)return null;Ac.copy(o),Ac.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ac);return c<e.near||c>e.far?null:{distance:c,point:Ac.clone(),object:n}}function Sc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,vc),n.getVertexAttribute("position",l,_c),n.getVertexAttribute("position",c,Mc);let h=uv(n,t,e,i,vc,_c,Mc,qm);if(h){let u=new k;Xo.getBarycoord(qm,vc,_c,Mc,u),s&&(n.getVertexAttribute("uv",o,bc),n.getVertexAttribute("uv",l,wc),n.getVertexAttribute("uv",c,Tc),h.uv=new pt().addScaledVector(bc,u.x).addScaledVector(wc,u.y).addScaledVector(Tc,u.z)),r&&(n.getVertexAttribute("uv1",o,bc),n.getVertexAttribute("uv1",l,wc),n.getVertexAttribute("uv1",c,Tc),h.uv1=new pt().addScaledVector(bc,u.x).addScaledVector(wc,u.y).addScaledVector(Tc,u.z)),a&&(n.getVertexAttribute("normal",o,Gm),n.getVertexAttribute("normal",l,Vm),n.getVertexAttribute("normal",c,Wm),h.normal=new k().addScaledVector(Gm,u.x).addScaledVector(Vm,u.y).addScaledVector(Wm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Xo.getNormal(vc,_c,Mc,d.normal),h.face=d,h.barycoord=u}return h}var No=new Ce,Xm=new Ce,Ym=new Ce,$m=new Ce,ko=new Ce,Rc=new k,zd=new ei,Zm=new ee,Od=new Br,Yo=class extends Se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qd,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zd.copy(this.boundingSphere),zd.applyMatrix4(s),t.ray.intersectsSphere(zd)!==!1&&(Zm.copy(s).invert(),Od.copy(t.ray).applyMatrix4(Zm),!(this.boundingBox!==null&&Od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Od)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ko.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ko),i.x=ko.x,i.y=ko.y,i.z=ko.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ih?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Xm.fromBufferAttribute(s.attributes.skinIndex,t),Ym.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(No.copy(e),e.set(0,0,0,0)):(No.set(e.x,e.y,e.z,1),e.set(0,0,0)),No.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ym.getComponent(r);if(a!==0){let o=Xm.getComponent(r);$m.copy(No).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector($m,a)}}return e.isVector4&&(e.w=No.w),e.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends zn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends Fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=hn,h=hn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jm=new ee,dv=new ee,$o=class n{constructor(t=[],e=[]){this.uuid=Jr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:dv;Jm.multiplyMatrices(o,e[r]),Jm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new $i(e,t,t,Ci,Nn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Zt("Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},er=class extends ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ca=new ee,Km=new ee,Cc=[],Qm=new Xi,fv=new ee,Uo=new Se,Fo=new ei,Hr=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ca),Qm.copy(t.boundingBox).applyMatrix4(Ca),this.boundingBox.union(Qm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ca),Fo.copy(t.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),Km.multiplyMatrices(i,Ca),Uo.matrixWorld=Km,Uo.raycast(t,Cc);for(let a=0,o=Cc.length;a<o;a++){let l=Cc[a];l.instanceId=r,l.object=this,e.push(l)}Cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Ka,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new ei,pv=new pt(.5,.5),Ic=new k,nr=class{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],v=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,p-g,S-v).normalize(),s[1].setComponents(c+a,f+h,p+g,S+v).normalize(),s[2].setComponents(c+o,f+u,p+y,S+M).normalize(),s[3].setComponents(c-o,f-u,p-y,S-M).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,S-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,S-_).normalize(),e===Si)s[5].setComponents(c+l,f+d,p+m,S+_).normalize();else if(e===ka)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=pv.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jm=new ee,ih=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(jm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new nr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var sh=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rh=new k,ah=new k,t0=new ee,zo=new Br,Pc=new ei,Bd=new k,e0=new k,oh=class extends zn{constructor(t=new ke,e=new sh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)rh.fromBufferAttribute(e,s-1),ah.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=rh.distanceTo(ah);t.setAttribute("lineDistance",new le(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,t.ray.intersectsSphere(Pc)===!1)return;t0.copy(s).invert(),zo.copy(t.ray).applyMatrix4(t0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),v=h.getX(y+1),M=Lc(this,t,zo,l,p,v,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=Lc(this,t,zo,l,y,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=Lc(this,t,zo,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Lc(this,t,zo,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(rh.fromBufferAttribute(o,s),ah.fromBufferAttribute(o,r),e.distanceSqToSegment(rh,ah,Bd,e0)>i)return;Bd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bd);if(!(c<t.near||c>t.far))return{distance:c,point:e0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var n0=new k,i0=new k,Zo=class extends oh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)n0.fromBufferAttribute(e,s),i0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+n0.distanceTo(i0);t.setAttribute("lineDistance",new le(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lh=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},s0=new ee,Jd=new Br,Dc=new ei,Nc=new k,Jo=class extends zn{constructor(t=new ke,e=new lh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;s0.copy(s).invert(),Jd.copy(t.ray).applyMatrix4(s0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);Nc.fromBufferAttribute(u,m),r0(Nc,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)Nc.fromBufferAttribute(u,g),r0(Nc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function r0(n,t,e,i,s,r,a){let o=Jd.distanceSqToPoint(n);if(o<e){let l=new k;Jd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ko=class extends Fn{constructor(t=[],e=Fs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qo=class extends Fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Fn{constructor(t,e,i=Ki,s,r,a,o=hn,l=hn,c,h=cs,u=1){if(h!==cs&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends Zi{constructor(t,e=Ki,i=Fs,s,r,a=hn,o=hn,l,c=cs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tl=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(y,m,p,v,M,_,S,T,x,E,b){let w=_/x,C=S/E,I=_/2,P=S/2,D=T/2,F=x+1,W=E+1,H=0,$=0,V=new k;for(let N=0;N<W;N++){let B=N*C-P;for(let X=0;X<F;X++){let ht=X*w-I;V[y]=ht*v,V[m]=B*M,V[p]=D,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[p]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(X/x),u.push(1-N/E),H+=1}}for(let N=0;N<E;N++)for(let B=0;B<x;B++){let X=d+B+F*N,ht=d+B+F*(N+1),G=d+(B+1)+F*(N+1),K=d+(B+1)+F*N;l.push(X,ht,K),l.push(ht,G,K),$+=6}o.addGroup(f,$,b),f+=$,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var On=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){let _=new k,S=new k,T=0,x=(e-t)/i;for(let E=0;E<=r;E++){let b=[],w=E/r,C=w*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,D=P*l+o,F=Math.sin(D),W=Math.cos(D);S.x=C*F,S.y=-w*i+m,S.z=C*W,u.push(S.x,S.y,S.z),_.set(F,x,W).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-w),b.push(g++)}y.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let w=y[b][E],C=y[b+1][E],I=y[b+1][E+1],P=y[b][E+1];(t>0||b!==0)&&(h.push(w,C,P),T+=3),(e>0||b!==r-1)&&(h.push(C,I,P),T+=3)}c.addGroup(p,T,0),p+=T}function M(_){let S=g,T=new pt,x=new k,E=0,b=_===!0?t:e,w=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let D=I/s*l+o,F=Math.cos(D),W=Math.sin(D);x.x=b*W,x.y=m*w,x.z=b*F,u.push(x.x,x.y,x.z),d.push(0,w,0),T.x=F*.5+.5,T.y=W*.5*w+.5,f.push(T.x,T.y),g++}for(let I=0;I<s;I++){let P=S+I,D=C+I;_===!0?h.push(D,D+1,P):h.push(D+1,D,P),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ir=class n extends On{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ch=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new k,_=new k,S=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],S),l(M,_,S,v)}function l(v,M,_,S){let T=S+1,x=[];for(let E=0;E<=T;E++){x[E]=[];let b=v.clone().lerp(_,E/T),w=M.clone().lerp(_,E/T),C=T-E;for(let I=0;I<=C;I++)I===0&&E===T?x[E][I]=b:x[E][I]=b.clone().lerp(w,I/C)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){let w=Math.floor(b/2);b%2===0?(d(x[E][w+1]),d(x[E+1][w]),d(x[E][w])):(d(x[E][w+1]),d(x[E+1][w+1]),d(x[E+1][w]))}}function c(v){let M=new k;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new k;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(_,1-S)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],S=a[v+4],T=Math.max(M,_,S),x=Math.min(M,_,S);T>.9&&x<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let v=new k,M=new k,_=new k,S=new k,T=new pt,x=new pt,E=new pt;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),E.set(a[w+4],a[w+5]),S.copy(v).add(M).add(_).divideScalar(3);let C=m(S);y(T,w+0,v,C),y(x,w+2,M,C),y(E,w+4,_,C)}}function y(v,M,_,S){S<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new ee;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ga=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hh=class extends Ga{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var a0=new k,o0=new k,Hd=new Pf,Gd=new Pf,Vd=new Pf,Ns=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(o0.subVectors(s[0],s[1]).add(s[0]),c=o0);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(a0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=a0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Hd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),Gd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Vd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Hd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Hd.calc(l),Gd.calc(l),Vd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function l0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function mv(n,t){let e=1-n;return e*e*t}function gv(n,t){return 2*(1-n)*n*t}function xv(n,t){return n*n*t}function Bo(n,t,e,i){return mv(n,t)+gv(n,e)+xv(n,i)}function yv(n,t){let e=1-n;return e*e*e*t}function vv(n,t){let e=1-n;return 3*e*e*n*t}function _v(n,t){return 3*(1-n)*n*n*t}function Mv(n,t){return n*n*n*t}function Ho(n,t,e,i,s){return yv(n,t)+vv(n,e)+_v(n,i)+Mv(n,s)}var el=class extends _i{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends _i{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y),Ho(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends _i{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends _i{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends _i{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Bo(t,s.x,r.x,a.x),Bo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends _i{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Bo(t,s.x,r.x,a.x),Bo(t,s.y,r.y,a.y),Bo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(l0(o,l.x,c.x,h.x,u.x),l0(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:Ns,CubicBezierCurve:el,CubicBezierCurve3:uh,EllipseCurve:Ga,LineCurve:nl,LineCurve3:dh,QuadraticBezierCurve:il,QuadraticBezierCurve3:sl,SplineCurve:Gr}),ph=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rl=class extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nl(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new il(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new el(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Gr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ga(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ks=class extends rl{constructor(t){super(t),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new rl().fromJSON(s))}return this}};function bv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ig(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Sv(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return al(r,a,e,o,l,c,0),a}function ig(n,t,e,i,s){let r;if(s===zv(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=c0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=c0(a/i|0,n[a],n[a+1],r);return r&&Va(r,r.next)&&(ll(r),r=r.next),r}function Vr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Va(e,e.next)||cn(e.prev,e,e.next)===0)){if(ll(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function al(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Lv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Tv(n,i,s,r):wv(n)){t.push(l.i,n.i,c.i),ll(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ev(Vr(n),t),al(n,t,e,i,s,r,2)):a===2&&Av(n,t,e,i,s,r):al(Vr(n),t,e,i,s,r,1);break}}}function wv(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Oo(s,o,r,l,a,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tv(n,t,e,i){let s=n.prev,r=n,a=n.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),y=Math.max(o,l,c),m=Math.max(h,u,d),p=Kd(f,g,t,e,i),v=Kd(y,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Oo(o,h,l,u,c,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Oo(o,h,l,u,c,d,_.x,_.y)&&cn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Oo(o,h,l,u,c,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Oo(o,h,l,u,c,d,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ev(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Va(i,s)&&rg(i,e,e.next,s)&&ol(i,s)&&ol(s,i)&&(t.push(i.i,e.i,s.i),ll(e),ll(e.next),e=n=s),e=e.next}while(e!==n);return Vr(e)}function Av(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kv(a,o)){let l=ag(a,o);a=Vr(a,a.next),l=Vr(l,l.next),al(a,t,e,i,s,r,0),al(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Sv(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ig(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Rv);for(let r=0;r<s.length;r++)e=Cv(s[r],e);return e}function Rv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cv(n,t){let e=Iv(n,t);if(!e)return t;let i=ag(e,n);return Vr(i,i.next),Vr(e,e.next)}function Iv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Va(n,e))return e;do{if(Va(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ol(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Pv(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Pv(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function Lv(n,t,e,i){let s=n;do s.z===0&&(s.z=Kd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Kd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Nv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sg(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Oo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&sg(n,t,e,i,s,r,a,o)}function kv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Uv(n,t)&&(ol(n,t)&&ol(t,n)&&Fv(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||Va(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Va(n,t){return n.x===t.x&&n.y===t.y}function rg(n,t,e,i){let s=Uc(cn(n,t,e)),r=Uc(cn(n,t,i)),a=Uc(cn(e,i,n)),o=Uc(cn(e,i,t));return!!(s!==r&&a!==o||s===0&&kc(n,e,t)||r===0&&kc(n,i,t)||a===0&&kc(e,n,i)||o===0&&kc(e,t,i))}function kc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uc(n){return n>0?1:n<0?-1:0}function Uv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ol(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function Fv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ag(n,t){let e=Qd(n.i,n.x,n.y),i=Qd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function c0(n,t,e,i){let s=Qd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zv(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var jd=class{static triangulate(t,e,i=2){return bv(t,e,i)}},Fr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];h0(t),u0(i,t);let a=t.length;e.forEach(h0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,u0(i,e[l]);let o=jd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function h0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function u0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sr=class n extends ke{constructor(t=new ks([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ov,M,_=!1,S,T,x,E;if(p){M=p.getSpacedPoints(h),_=!0,d=!1;let ot=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ot),T=new k,x=new k,E=new k}d||(m=0,f=0,g=0,y=0);let b=o.extractPoints(c),w=b.shape,C=b.holes;!Fr.isClockWise(w)&&(w=w.reverse());for(let ot=0,Mt=C.length;ot<Mt;ot++){let mt=C[ot];Fr.isClockWise(mt)&&(C[ot]=mt.reverse())}function P(ot){let mt=10000000000000001e-36,Ut=ot[0];for(let Tt=1;Tt<=ot.length;Tt++){let Qt=Tt%ot.length,Dt=ot[Qt],Yt=Dt.x-Ut.x,ie=Dt.y-Ut.y,Pe=Yt*Yt+ie*ie,z=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Ut.x),Math.abs(Ut.y)),rn=mt*z*z;if(Pe<=rn){ot.splice(Qt,1),Tt--;continue}Ut=Dt}}P(w),C.forEach(P);let D=C.length,F=w;for(let ot=0;ot<D;ot++){let Mt=C[ot];w=w.concat(Mt)}function W(ot,Mt,mt){return Mt||te("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Mt,mt)}let H=w.length;function $(ot,Mt,mt){let Ut,Tt,Qt,Dt=ot.x-Mt.x,Yt=ot.y-Mt.y,ie=mt.x-ot.x,Pe=mt.y-ot.y,z=Dt*Dt+Yt*Yt,rn=Dt*Pe-Yt*ie;if(Math.abs(rn)>Number.EPSILON){let fe=Math.sqrt(z),xt=Math.sqrt(ie*ie+Pe*Pe),it=Mt.x-Yt/fe,pe=Mt.y+Dt/fe,Ot=mt.x-Pe/xt,$t=mt.y+ie/xt,L=((Ot-it)*Pe-($t-pe)*ie)/(Dt*Pe-Yt*ie);Ut=it+Dt*L-ot.x,Tt=pe+Yt*L-ot.y;let A=Ut*Ut+Tt*Tt;if(A<=2)return new pt(Ut,Tt);Qt=Math.sqrt(A/2)}else{let fe=!1;Dt>Number.EPSILON?ie>Number.EPSILON&&(fe=!0):Dt<-Number.EPSILON?ie<-Number.EPSILON&&(fe=!0):Math.sign(Yt)===Math.sign(Pe)&&(fe=!0),fe?(Ut=-Yt,Tt=Dt,Qt=Math.sqrt(z)):(Ut=Dt,Tt=Yt,Qt=Math.sqrt(z/2))}return new pt(Ut/Qt,Tt/Qt)}let V=[];for(let ot=0,Mt=F.length,mt=Mt-1,Ut=ot+1;ot<Mt;ot++,mt++,Ut++)mt===Mt&&(mt=0),Ut===Mt&&(Ut=0),V[ot]=$(F[ot],F[mt],F[Ut]);let N=[],B,X=V.concat();for(let ot=0,Mt=D;ot<Mt;ot++){let mt=C[ot];B=[];for(let Ut=0,Tt=mt.length,Qt=Tt-1,Dt=Ut+1;Ut<Tt;Ut++,Qt++,Dt++)Qt===Tt&&(Qt=0),Dt===Tt&&(Dt=0),B[Ut]=$(mt[Ut],mt[Qt],mt[Dt]);N.push(B),X=X.concat(B)}let ht;if(m===0)ht=Fr.triangulateShape(F,C);else{let ot=[],Mt=[];for(let mt=0;mt<m;mt++){let Ut=mt/m,Tt=f*Math.cos(Ut*Math.PI/2),Qt=g*Math.sin(Ut*Math.PI/2)+y;for(let Dt=0,Yt=F.length;Dt<Yt;Dt++){let ie=W(F[Dt],V[Dt],Qt);gt(ie.x,ie.y,-Tt),Ut===0&&ot.push(ie)}for(let Dt=0,Yt=D;Dt<Yt;Dt++){let ie=C[Dt];B=N[Dt];let Pe=[];for(let z=0,rn=ie.length;z<rn;z++){let fe=W(ie[z],B[z],Qt);gt(fe.x,fe.y,-Tt),Ut===0&&Pe.push(fe)}Ut===0&&Mt.push(Pe)}}ht=Fr.triangulateShape(ot,Mt)}let G=ht.length,K=g+y;for(let ot=0;ot<H;ot++){let Mt=d?W(w[ot],X[ot],K):w[ot];_?(x.copy(S.normals[0]).multiplyScalar(Mt.x),T.copy(S.binormals[0]).multiplyScalar(Mt.y),E.copy(M[0]).add(x).add(T),gt(E.x,E.y,E.z)):gt(Mt.x,Mt.y,0)}for(let ot=1;ot<=h;ot++)for(let Mt=0;Mt<H;Mt++){let mt=d?W(w[Mt],X[Mt],K):w[Mt];_?(x.copy(S.normals[ot]).multiplyScalar(mt.x),T.copy(S.binormals[ot]).multiplyScalar(mt.y),E.copy(M[ot]).add(x).add(T),gt(E.x,E.y,E.z)):gt(mt.x,mt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let Mt=ot/m,mt=f*Math.cos(Mt*Math.PI/2),Ut=g*Math.sin(Mt*Math.PI/2)+y;for(let Tt=0,Qt=F.length;Tt<Qt;Tt++){let Dt=W(F[Tt],V[Tt],Ut);gt(Dt.x,Dt.y,u+mt)}for(let Tt=0,Qt=C.length;Tt<Qt;Tt++){let Dt=C[Tt];B=N[Tt];for(let Yt=0,ie=Dt.length;Yt<ie;Yt++){let Pe=W(Dt[Yt],B[Yt],Ut);_?gt(Pe.x,Pe.y+M[h-1].y,M[h-1].x+mt):gt(Pe.x,Pe.y,u+mt)}}}nt(),ct();function nt(){let ot=s.length/3;if(d){let Mt=0,mt=H*Mt;for(let Ut=0;Ut<G;Ut++){let Tt=ht[Ut];St(Tt[2]+mt,Tt[1]+mt,Tt[0]+mt)}Mt=h+m*2,mt=H*Mt;for(let Ut=0;Ut<G;Ut++){let Tt=ht[Ut];St(Tt[0]+mt,Tt[1]+mt,Tt[2]+mt)}}else{for(let Mt=0;Mt<G;Mt++){let mt=ht[Mt];St(mt[2],mt[1],mt[0])}for(let Mt=0;Mt<G;Mt++){let mt=ht[Mt];St(mt[0]+H*h,mt[1]+H*h,mt[2]+H*h)}}i.addGroup(ot,s.length/3-ot,0)}function ct(){let ot=s.length/3,Mt=0;rt(F,Mt),Mt+=F.length;for(let mt=0,Ut=C.length;mt<Ut;mt++){let Tt=C[mt];rt(Tt,Mt),Mt+=Tt.length}i.addGroup(ot,s.length/3-ot,1)}function rt(ot,Mt){let mt=ot.length;for(;--mt>=0;){let Ut=mt,Tt=mt-1;Tt<0&&(Tt=ot.length-1);for(let Qt=0,Dt=h+m*2;Qt<Dt;Qt++){let Yt=H*Qt,ie=H*(Qt+1),Pe=Mt+Ut+Yt,z=Mt+Tt+Yt,rn=Mt+Tt+ie,fe=Mt+Ut+ie;vt(Pe,z,rn,fe)}}}function gt(ot,Mt,mt){l.push(ot),l.push(Mt),l.push(mt)}function St(ot,Mt,mt){qt(ot),qt(Mt),qt(mt);let Ut=s.length/3,Tt=v.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);ae(Tt[0]),ae(Tt[1]),ae(Tt[2])}function vt(ot,Mt,mt,Ut){qt(ot),qt(Mt),qt(Ut),qt(Mt),qt(mt),qt(Ut);let Tt=s.length/3,Qt=v.generateSideWallUV(i,s,Tt-6,Tt-3,Tt-2,Tt-1);ae(Qt[0]),ae(Qt[1]),ae(Qt[3]),ae(Qt[1]),ae(Qt[2]),ae(Qt[3])}function qt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ae(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new n(i,t.options)}},Ov={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(d,1-g),new pt(y,1-p)]:[new pt(o,1-l),new pt(h,1-u),new pt(f,1-g),new pt(m,1-p)]}};function Bv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cl=class n extends ch{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Wa=class n extends ke{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new pt,f=new k,g=new k,y=new k,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=e;v++){let M=i+v*h*s,_=Math.sin(M),S=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*S,a.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),o.push(d.x,d.y);let x=l[3*T+0]*_,E=l[3*T+1],b=l[3*T+0]*S;c.push(x,E,b)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,S=_,T=_+t.length,x=_+t.length+1,E=_+1;r.push(S,T,E),r.push(x,E,T)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Rn=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-v,0),y.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let M=v+c*p,_=v+c*(p+1),S=v+1+c*(p+1),T=v+1+c*p;f.push(M,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qa=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,_=a+M*o,S=t*Math.cos(_),T=Math.sqrt(t*t-S*S),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let b=E/e,w=s+b*r;u.x=-T*Math.cos(w),u.y=S,u.z=T*Math.sin(w),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(b+x,1-M),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],S=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(M,_,T),(p!==i-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,f=new k,g=new k;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(p,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wr=class n extends ke{constructor(t=new sl(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new pt,h=new k,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),p()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],S=a.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,E=Math.sin(x),b=-Math.cos(x);l.x=b*_.x+E*S.x,l.y=b*_.y+E*S.y,l.z=b*_.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let S=(s+1)*(M-1)+(_-1),T=(s+1)*M+(_-1),x=(s+1)*M+_,E=(s+1)*(M-1)+_;g.push(S,T,E),g.push(T,x,E)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(d0(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(d0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ni(n){let t={};for(let e=0;e<n.length;e++){let i=Kr(n[e]);for(let s in i)t[s]=i[s]}return t}function d0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var og={clone:Kr,merge:ni},Gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gv,this.fragmentShader=Vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=Hv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mh=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hl=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gh=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xh=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ia(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yh=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $d:r=t,o=2*e-i;break;case Zd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $d:a=t,l=2*i-e;break;case Zd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+v*a[c+S]+M*a[l+S]+_*a[u+S];return r}},vh=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},_h=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mh=class extends rr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*d+g*2,v=u[p],M=u[p+1],_=t*d+g*2,S=h[_],T=h[_+1],x=qv(i,e,v,S,s);r[g]=lg(x,y,M,T,m)}return r}};function lg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Wv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qv(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=lg(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Wv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fc(t.settings)&&(i.settings={inTangents:Ia(t.settings.inTangents,Array),outTangents:Ia(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Kc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break;case Xd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return Xd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fc(this.settings)&&(f0(this.settings.inTangents,t),f0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fc(this.settings)&&(p0(this.settings.inTangents,t),p0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function f0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function p0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Kc;var ar=class extends Mi{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Go;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};bh.prototype.ValueTypeName="color";var wh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};wh.prototype.ValueTypeName="number";var Th=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},ul=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Mi{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Go;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Eh.prototype.ValueTypeName="vector";var Ah=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cg=new Ah,Sh=class{constructor(t){this.manager=t!==void 0?t:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},dl=class extends Xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wd=new ee,m0=new k,g0=new k,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;m0.setFromMatrixPosition(t.matrixWorld),e.position.copy(m0),g0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(g0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Wd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ka||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zc=new k,Oc=new an,as=new k,pl=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zc,Oc,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Oc,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(zc,Oc,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Oc,as.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},tr=new k,x0=new pt,y0=new pt,jn=class extends pl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,x0,y0),e.subVectors(y0,x0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(md*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tf=class extends fl{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}},ml=class extends Xa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qr=class extends pl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends fl{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gl=class extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xl=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pa=-90,La=1,Ya=class extends zn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(Pa,La,t,e);s.layers=this.layers,this.add(s);let r=new jn(Pa,La,t,e);r.layers=this.layers,this.add(r);let a=new jn(Pa,La,t,e);a.layers=this.layers,this.add(a);let o=new jn(Pa,La,t,e);o.layers=this.layers,this.add(o);let l=new jn(Pa,La,t,e);l.layers=this.layers,this.add(l);let c=new jn(Pa,La,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rh=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",Xv=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",Yv="[^"+Df.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Zv=/(WCOD+)?/.source.replace("WCOD",Yv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),Qv=new RegExp("^"+$v+Zv+Jv+Kv+"$"),jv=["material","materials","bones","map"],Bc=["__proto__","constructor","prototype"],nf=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Qv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bc.includes(i)||Bc.includes(e.objectIndex)||Bc.includes(s)||Bc.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=nf;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uE=new Float32Array(1);var sf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Is=t_();function t_(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function e_(n){Math.abs(n)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),n=be(n,-65504,65504),Is.floatView[0]=n;let t=Is.uint32View[0],e=t>>23&511;return Is.baseTable[e]+((t&8388607)>>Is.shiftTable[e])}function n_(n){let t=n>>10;return Is.uint32View[0]=Is.mantissaTable[Is.offsetTable[t]+(n&1023)]+Is.exponentTable[t],Is.floatView[0]}var yl=class{static toHalfFloat(t){return e_(t)}static fromHalfFloat(t){return n_(t)}};function kf(n,t,e,i){let s=i_(i);switch(e){case wf:return n*t;case Ka:return n*t/s.components*s.byteLength;case kh:return n*t/s.components*s.byteLength;case hr:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case Tf:return n*t*3/s.components*s.byteLength;case Ci:return n*t*4/s.components*s.byteLength;case Fh:return n*t*4/s.components*s.byteLength;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oh:case Hh:return Math.max(n,16)*Math.max(t,8)/4;case zh:case Bh:return Math.max(n,8)*Math.max(t,8)/2;case Gh:case Vh:case qh:case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wh:case Al:case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lu:case cu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uu:case du:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sl:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i_(n){switch(n){case Hn:case vf:return{byteLength:1,components:1};case Ja:case _f:case ci:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case Ki:case Lh:case Nn:return{byteLength:4,components:1};case Mf:case bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pg(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function u_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],m=d[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let m=d[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,__=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k_=`#define PI 3.141592653589793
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
} // validated`,U_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i1=`#ifdef USE_ANISOTROPY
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
}`,h1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tM=`#ifdef USE_SKINNING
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
#endif`,eM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dM=`uniform sampler2D t2D;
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform float backgroundBlurriness;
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`#include <common>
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
}`,yM=`#if DEPTH_PACKING == 3200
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
}`,vM=`#define DISTANCE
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
}`,_M=`#define DISTANCE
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`uniform float scale;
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
}`,TM=`uniform vec3 diffuse;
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
}`,EM=`#include <common>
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
}`,AM=`uniform vec3 diffuse;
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
}`,SM=`#define LAMBERT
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
}`,RM=`#define LAMBERT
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
}`,CM=`#define MATCAP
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
}`,IM=`#define MATCAP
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
}`,PM=`#define NORMAL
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
}`,LM=`#define NORMAL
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
}`,DM=`#define PHONG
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
}`,NM=`#define PHONG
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
}`,kM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,zM=`#define TOON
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
}`,OM=`uniform float size;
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
}`,BM=`uniform vec3 diffuse;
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
}`,HM=`#include <common>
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
}`,GM=`uniform vec3 color;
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
}`,VM=`uniform float rotation;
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
}`,WM=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:d_,alphahash_pars_fragment:f_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:x_,aomap_fragment:y_,aomap_pars_fragment:v_,batching_pars_vertex:__,batching_vertex:M_,begin_vertex:b_,beginnormal_vertex:w_,bsdfs:T_,iridescence_fragment:E_,bumpmap_pars_fragment:A_,clipping_planes_fragment:S_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:I_,color_fragment:P_,color_pars_fragment:L_,color_pars_vertex:D_,color_vertex:N_,common:k_,defaultnormal_vertex:U_,displacementmap_pars_vertex:F_,displacementmap_vertex:z_,emissivemap_fragment:O_,emissivemap_pars_fragment:B_,colorspace_fragment:H_,colorspace_pars_fragment:G_,envmap_fragment:V_,envmap_common_pars_fragment:W_,envmap_pars_fragment:q_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:i1,envmap_vertex:Y_,fog_vertex:$_,fog_pars_vertex:Z_,fog_fragment:J_,fog_pars_fragment:K_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:j_,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:a1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:h1,lights_fragment_maps:u1,lights_fragment_end:d1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:x1,map_fragment:y1,map_pars_fragment:v1,map_particle_fragment:_1,map_particle_pars_fragment:M1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:E1,morphnormal_vertex:A1,morphtarget_pars_vertex:S1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:I1,normal_pars_fragment:P1,normal_pars_vertex:L1,normal_vertex:D1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:z1,opaque_fragment:O1,packing:B1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:W1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:$1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:Q1,skinning_vertex:j1,skinnormal_vertex:tM,specularmap_fragment:eM,specularmap_pars_fragment:nM,tonemapping_fragment:iM,tonemapping_pars_fragment:sM,transmission_fragment:rM,transmission_pars_fragment:aM,uv_pars_fragment:oM,uv_pars_vertex:lM,uv_vertex:cM,worldpos_vertex:hM,background_vert:uM,background_frag:dM,backgroundCube_vert:fM,backgroundCube_frag:pM,cube_vert:mM,cube_frag:gM,depth_vert:xM,depth_frag:yM,distance_vert:vM,distance_frag:_M,equirect_vert:MM,equirect_frag:bM,linedashed_vert:wM,linedashed_frag:TM,meshbasic_vert:EM,meshbasic_frag:AM,meshlambert_vert:SM,meshlambert_frag:RM,meshmatcap_vert:CM,meshmatcap_frag:IM,meshnormal_vert:PM,meshnormal_frag:LM,meshphong_vert:DM,meshphong_frag:NM,meshphysical_vert:kM,meshphysical_frag:UM,meshtoon_vert:FM,meshtoon_frag:zM,points_vert:OM,points_frag:BM,shadow_vert:HM,shadow_frag:GM,sprite_vert:VM,sprite_frag:WM},Pl=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Yr});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=mn),new Ya(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},xu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new Se(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fs||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yu(n,t,e){return new Pl(n,{minFilter:Ji,generateMipmaps:t,type:ci,colorSpace:zr,depthBuffer:e})}function to(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Bn,blending:Yr,depthTest:!1,depthWrite:!1})}function hg(n){return to(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ug(n){return to(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qM=256,dg=256,XM=512,zf=class{constructor(t){this._cubeMapGenerator=new xu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pu(6/r),16),qM),o=Math.min(2*a,dg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=yu(a,!1,!1),i.texture.minFilter=mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=YM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===cr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pu(s),dg),XM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function YM(){return to("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},fs={basic:{uniforms:ni([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ni([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ni([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ni([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ni([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ni([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ni([Lt.points,Lt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ni([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ni([Lt.common,Lt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ni([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ni([Lt.sprite,Lt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:ni([Lt.common,Lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:ni([Lt.lights,Lt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};fs.physical={uniforms:ni([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var mu={r:0,b:0,g:0},$M=new ee,Lg=new ce;Lg.set(-1,0,0,0,1,0,0,0,1);function ZM(n,t,e,i,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Fs||x===cr||x===_l||x===Ml)&&S.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(S):T=t.get(T)}return T}function m(S){let T=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let E=S.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let b=T.image;if(!(b&&(T.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;g===null&&(g=new zf(n)),x.renderTarget=g.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function p(S){let T=!1,x=y(S);x===null?M(a,o):x&&x.isColor&&(M(x,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,T){let x=y(T);x&&x.isCubeTexture?(c===void 0&&(c=new Se(new Sn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Kr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lg),c.material.toneMapped=De.getTransfer(x.colorSpace)!==Xe,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Se(new Rn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Kr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=De.getTransfer(x.colorSpace)!==Xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,T){S.getRGB(mu,Lf(n)),e.buffers.color.setClear(mu.r,mu.g,mu.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:p,addToRenderList:v,dispose:_}}function JM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,I,P,D,F){let W=!1,H=u(C,D,P,I);r!==H&&(r=H,c(r.object)),W=f(C,D,P,F),W&&g(C,D,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(C,I,P,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,I,P,D){let F=D.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let H=C.isInstancedMesh===!0?C.id:0,$=W[H];$===void 0&&($={},W[H]=$);let V=$[P.id];V===void 0&&(V={},$[P.id]=V);let N=V[F];return N===void 0&&(N=d(l()),V[F]=N),N}function d(C){let I=[],P=[],D=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,I,P,D){let F=r.attributes,W=I.attributes,H=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let B=F[V],X=W[V];if(X===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),B===void 0||B.attribute!==X||X&&B.data!==X.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(C,I,P,D){let F={},W=I.attributes,H=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let B=W[V];B===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let X={};X.attribute=B,B&&B.data&&(X.data=B.data),F[V]=X,H++}r.attributes=F,r.attributesNum=H,r.index=D}function y(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function m(C){p(C,0)}function p(C,I){let P=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),F[C]!==I&&(n.vertexAttribDivisor(C,I),F[C]=I)}function v(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==C[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function M(C,I,P,D,F,W,H){H===!0?n.vertexAttribIPointer(C,I,P,F,W):n.vertexAttribPointer(C,I,P,D,F,W)}function _(C,I,P,D){y();let F=D.attributes,W=P.getAttributes(),H=I.defaultAttributeValues;for(let $ in W){let V=W[$];if(V.location>=0){let N=F[$];if(N===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),N!==void 0){let B=N.normalized,X=N.itemSize,ht=t.get(N);if(ht===void 0)continue;let G=ht.buffer,K=ht.type,nt=ht.bytesPerElement,ct=K===n.INT||K===n.UNSIGNED_INT||N.gpuType===Lh;if(N.isInterleavedBufferAttribute){let rt=N.data,gt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,St=N.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)p(V.location+vt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let vt=0;vt<V.locationSize;vt++)M(V.location+vt,X/V.locationSize,K,B,gt*nt,(St+X/V.locationSize*vt)*nt,ct)}else{if(N.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)p(V.location+rt,N.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let rt=0;rt<V.locationSize;rt++)M(V.location+rt,X/V.locationSize,K,B,X*nt,X/V.locationSize*rt*nt,ct)}}else if(H!==void 0){let B=H[$];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}v()}function S(){b();for(let C in i){let I=i[C];for(let P in I){let D=I[P];for(let F in D){let W=D[F];for(let H in W)h(W[H].object),delete W[H];delete D[F]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let P in I){let D=I[P];for(let F in D){let W=D[F];for(let H in W)h(W[H].object),delete W[H];delete D[F]}}delete i[C.id]}function x(C){for(let I in i){let P=i[I];for(let D in P){let F=P[D];if(F[C.id]===void 0)continue;let W=F[C.id];for(let H in W)h(W[H].object),delete W[H];delete F[C.id]}}}function E(C){for(let I in i){let P=i[I],D=C.isInstancedMesh===!0?C.id:0,F=P[D];if(F!==void 0){for(let W in F){let H=F[W];for(let $ in H)h(H[$].object),delete H[$];delete F[W]}delete P[D],Object.keys(P).length===0&&delete i[I]}}}function b(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function KM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function QM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==Nn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:T}}function jM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new qi,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,_=p.clippingState||null;l.value=_,_=h(g,d,M,f);for(let S=0;S!==M;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==y;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var fg=256,tb=3,eb=20,Dg=256,Ng=16,nb=3,ib=new k,sb=new zt,ja=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ib}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(sb));let m=new Ya(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fg,pu(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===cr?this._setSize(t.image.length===0?fg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yu(t,!1,!1),i=Math.log2(t)-tb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rb(),this._integrationMaterial=ab());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ng);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-nb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ob());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function rb(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dg}u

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
	`)}function ab(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ng}},`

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
	`)}function ob(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eb}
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
	`)}function lb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_l||f===Ml)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Pl(g.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===_l||f===Ml,y=f===Fs||f===cr;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new ja(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new ja(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===_l?d.mapping=Fs:f===Ml&&(d.mapping=cr),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function cb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ls("WebGLRenderer: "+i+" extension not supported."),s}}}function hb(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,M=m.count>=65535?Ba:Oa,_=new M(Math.ceil(v/3)*6,1),S=_.array;if(y!==null){let x=y.array;p=y.version;for(let E=0,b=0;E<v;E+=3){let w=x[E+0],C=x[E+1],I=x[E+2];S[b++]=w,S[b++]=C,S[b++]=C,S[b++]=I,S[b++]=I,S[b++]=w}}else{p=m.version;for(let x=0,E=0;x<v;x+=3){let b=x+0,w=x+1,C=x+2;S[E++]=b,S[E++]=w,S[E++]=w,S[E++]=C,S[E++]=C,S[E++]=b}}_.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,_)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ub(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function db(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fb(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let _=o.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*S*4*u),x=new Or(T,_,S,u);x.type=Nn,x.needsUpdate=!0;let E=M*4;for(let w=0;w<u;w++){let C=m[w],I=p[w],P=v[w],D=_*S*4*w;for(let F=0;F<C.count;F++){let W=F*E;f===!0&&(s.fromBufferAttribute(C,F),T[D+W+0]=s.x,T[D+W+1]=s.y,T[D+W+2]=s.z,T[D+W+3]=0),g===!0&&(s.fromBufferAttribute(I,F),T[D+W+4]=s.x,T[D+W+5]=s.y,T[D+W+6]=s.z,T[D+W+7]=0),y===!0&&(s.fromBufferAttribute(P,F),T[D+W+8]=s.x,T[D+W+9]=s.y,T[D+W+10]=s.z,T[D+W+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new pt(_,S)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pb(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mb={[hf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[df]:"CINEON_TONE_MAPPING",[ff]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function gb(n,t,e,i,s,r){let a=new li(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(h,u),f=new qr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,v=null,M=[],_=!1,S=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let E=0;E<M.length;E++){let b=M[E];b.setSize&&b.setSize(T,x)}},this.setEffects=function(T){M=T,_=M.length>0&&M[0].isRenderPass===!0;let x=a.width,E=a.height;M.length>0&&o===null&&(o=new li(x,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new li(x,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(w=>w.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zi(x,E),r===!0&&(c.format=us,c.type=Zr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(x,E),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===Ri&&M.length===0)return!1;if(v=x,x!==null){let E=x.width,b=x.height;(a.width!==E||a.height!==b)&&this.setSize(E,b)}return _===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=p,m=!0;let x=performance.now(),E=(x-S)/1e3;S=x;let b=a,w=o;for(let C=0;C<M.length;C++){let I=M[C];I.enabled!==!1&&(I.render(T,w,b,E),I.needsSwap!==!1&&(b=w,w=w===o?l:o))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,u.defines={},De.getTransfer(g)===Xe&&(u.defines.SRGB_TRANSFER="");let C=mb[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(v),T.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kg=new Fn,Ug=new Zi(1,1),Fg=new jo(1),zg=new Or,Og=new eh,Bg=new Ko,pg=[],mg=[],gg=new Float32Array(16),xg=new Float32Array(9),yg=new Float32Array(4);function eo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pg[s];if(r===void 0&&(r=new Float32Array(s),pg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _u(n,t){let e=mg[t];e===void 0&&(e=new Int32Array(t),mg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function _b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function Mb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;yg.set(i),n.uniformMatrix2fv(this.addr,!1,yg),In(e,i)}}function bb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;xg.set(i),n.uniformMatrix3fv(this.addr,!1,xg),In(e,i)}}function wb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;gg.set(i),n.uniformMatrix4fv(this.addr,!1,gg),In(e,i)}}function Tb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function Rb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function Pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function Mu(n){return n.version===0&&(n.compareFunction=Sf,n.needsUpdate=!0),n}function Lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Mu(Ug):r=kg,e.setTexture2D(t||r,s)}function Db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Og,s)}function Nb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Mu(Fg):r=Bg,e.setTextureCube(t||r,s)}function kb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zg,s)}function Ub(n){switch(n){case 5126:return xb;case 35664:return yb;case 35665:return vb;case 35666:return _b;case 35674:return Mb;case 35675:return bb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Eb;case 35668:case 35672:return Ab;case 35669:case 35673:return Sb;case 5125:return Rb;case 36294:return Cb;case 36295:return Ib;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return kb}}function Fb(n,t){n.uniform1fv(this.addr,t)}function zb(n,t){let e=eo(t,this.size,2);n.uniform2fv(this.addr,e)}function Ob(n,t){let e=eo(t,this.size,3);n.uniform3fv(this.addr,e)}function Bb(n,t){let e=eo(t,this.size,4);n.uniform4fv(this.addr,e)}function Hb(n,t){let e=eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gb(n,t){let e=eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vb(n,t){let e=eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wb(n,t){n.uniform1iv(this.addr,t)}function qb(n,t){n.uniform2iv(this.addr,t)}function Xb(n,t){n.uniform3iv(this.addr,t)}function Yb(n,t){n.uniform4iv(this.addr,t)}function $b(n,t){n.uniform1uiv(this.addr,t)}function Zb(n,t){n.uniform2uiv(this.addr,t)}function Jb(n,t){n.uniform3uiv(this.addr,t)}function Kb(n,t){n.uniform4uiv(this.addr,t)}function Qb(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Mu(Ug):a=kg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jb(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Og,r[a])}function tw(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Mu(Fg):a=Bg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ew(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zg,r[a])}function nw(n){switch(n){case 5126:return Fb;case 35664:return zb;case 35665:return Ob;case 35666:return Bb;case 35674:return Hb;case 35675:return Gb;case 35676:return Vb;case 5124:case 35670:return Wb;case 35667:case 35671:return qb;case 35668:case 35672:return Xb;case 35669:case 35673:return Yb;case 5125:return $b;case 36294:return Zb;case 36295:return Jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return ew}}var Of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ub(e.type)}},Bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nw(e.type)}},Hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function vg(n,t){n.seq.push(t),n.map[t.id]=t}function iw(n,t,e){let i=n.name,s=i.length;for(Uf.lastIndex=0;;){let r=Uf.exec(i),a=Uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vg(e,c===void 0?new Of(o,n,t):new Bf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Hf(o),vg(e,u)),e=u}}}var Qa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function _g(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sw=37297,rw=0;function aw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Mg=new ce;function ow(n){De._getMatrix(Mg,De.workingColorSpace,n);let t=`mat3( ${Mg.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Vo:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+aw(n.getShaderSource(t),o)}else return r}function lw(n,t){let e=ow(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cw={[hf]:"Linear",[uf]:"Reinhard",[df]:"Cineon",[ff]:"ACESFilmic",[mf]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function hw(n,t){let e=cw[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gu=new k;function uw(){De.getLuminanceCoefficients(gu);let n=gu.x.toFixed(4),t=gu.y.toFixed(4),e=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function fw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Il(n){return n!==""}function wg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(mw,gw)}function gw(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gf(e)}var xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(n){return n.replace(xw,yw)}function yw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var vw={[Xr]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function _w(n){return vw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mw={[cr]:"ENVMAP_MODE_REFRACTION"};function bw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ww={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[B0]:"ENVMAP_BLENDING_MIX",[H0]:"ENVMAP_BLENDING_ADD"};function Tw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ww[n.combine]||"ENVMAP_BLENDING_NONE"}function Ew(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_w(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bw(e),u=Tw(e),d=dw(e),f=fw(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Il).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Il).join(`
`),m.length>0&&(m+=`
`)):(y=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),m=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ri?hw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,lw("linearToOutputTexel",e.outputColorSpace),uw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Il).join(`
`)),a=Gf(a),a=wg(a,e),a=Tg(a,e),o=Gf(o),o=wg(o,e),o=Tg(o,e),a=Eg(a),o=Eg(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+y+a,M=p+m+o,_=_g(s,s.VERTEX_SHADER,v),S=_g(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(S)||"",D=C.trim(),F=I.trim(),W=P.trim(),H=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,S);else{let V=bg(s,_,"vertex"),N=bg(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+V+`
`+N)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(F===""||W==="")&&($=!1);$&&(w.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:y},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new Qa(s,g),E=pw(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,sw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Aw=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wf(t),e.set(t,i)),i}},Wf=class{constructor(t){this.id=Aw++,this.code=t,this.usedTimes=0}};function Sw(n){return n===hr||n===Al||n===Sl}function Rw(n,t,e,i,s,r){let a=new qo,o=new Vf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,b,w,C,I){let P=w.fog,D=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||F,W),$=d[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,B=N!==void 0?N.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let ht,G,K,nt;if($){let It=fs[$];ht=It.vertexShader,G=It.fragmentShader}else{ht=x.vertexShader,G=x.fragmentShader;let It=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,It,Me),K=It.id,nt=Me.id}let ct=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),gt=C.isInstancedMesh===!0,St=C.isBatchedMesh===!0,vt=!!x.map,qt=!!x.matcap,ae=!!H,ot=ae&&H.isPMREMTexture===!0,Mt=!!x.aoMap,mt=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,Qt=!!x.displacementMap,Dt=!!x.emissiveMap,Yt=!!x.metalnessMap,ie=!!x.roughnessMap,Pe=x.anisotropy>0,z=x.clearcoat>0,rn=x.diffuseRoughness>0,fe=x.dispersion>0,xt=x.retroreflectivity>0,it=x.iridescence>0,pe=x.sheen>0,Ot=x.transmission>0,$t=Pe&&!!x.anisotropyMap,L=z&&!!x.clearcoatMap,A=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,ut=rn&&!!x.diffuseRoughnessMap,st=it&&!!x.iridescenceMap,lt=it&&!!x.iridescenceThicknessMap,wt=pe&&!!x.sheenColorMap,et=pe&&!!x.sheenRoughnessMap,tt=!!x.specularMap,bt=!!x.specularColorMap,kt=!!x.specularIntensityMap,U=Ot&&!!x.transmissionMap,Q=Ot&&!!x.thicknessMap,dt=!!x.gradientMap,_t=!!x.alphaMap,Rt=x.alphaTest>0,Ct=!!x.alphaHash,se=!!x.extensions,ft=Ri;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ft=n.toneMapping);let ve=ot?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Xt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:G,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:St,batchingColor:St&&C._colorsTexture!==null,instancing:gt,instancingColor:gt&&C.instanceColor!==null,instancingMorph:gt&&C.morphTexture!==null,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:qt,envMap:ae,envMapMode:ae&&H.mapping,envMapPMREM:ot,envMapMaxLod:ot?ve.length-1:null,envMapSize:ot?ve[0].width:null,aoMap:Mt,lightMap:mt,bumpMap:Ut,normalMap:Tt,displacementMap:Qt,emissiveMap:Dt,normalMapObjectSpace:Tt&&x.normalMapType===W0,normalMapTangentSpace:Tt&&x.normalMapType===Rl,packedNormalMap:Tt&&x.normalMapType===Rl&&Sw(x.normalMap.format),metalnessMap:Yt,roughnessMap:ie,anisotropy:Pe,anisotropyMap:$t,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:rn,diffuseRoughnessMap:ut,dispersion:fe,retroreflection:xt,iridescence:it,iridescenceMap:st,iridescenceThicknessMap:lt,sheen:pe,sheenColorMap:wt,sheenRoughnessMap:et,specularMap:tt,specularColorMap:bt,specularIntensityMap:kt,transmission:Ot,transmissionMap:U,thicknessMap:Q,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Za&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:Ct,combine:x.combine,mapUv:vt&&f(x.map.channel),aoMapUv:Mt&&f(x.aoMap.channel),lightMapUv:mt&&f(x.lightMap.channel),bumpMapUv:Ut&&f(x.bumpMap.channel),normalMapUv:Tt&&f(x.normalMap.channel),displacementMapUv:Qt&&f(x.displacementMap.channel),emissiveMapUv:Dt&&f(x.emissiveMap.channel),metalnessMapUv:Yt&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:$t&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:bt&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Tt||Pe),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(vt||_t),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:X,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&De.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&De.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)E.push(b),E.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(m(E,x),p(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function p(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=d[x.type],b;if(E){let w=fs[E];b=og.clone(w.uniforms)}else b=x.uniforms;return b}function M(x,E){let b=h.get(E);return b!==void 0?++b.usedTimes:(b=new Ew(n,E,x,s),c.push(b),h.set(E,b)),b}function _(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:T}}function Cw(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Iw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,p){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,f,g,y,m,p,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,g,y,m,p);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(d,f,g,y,m,p){let v=o(d,f,g,y,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Iw),i.length>1&&i.sort(f||Sg),s.length>1&&s.sort(f||Sg)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Pw(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Rg,n.set(i,[a])):s>=r.length?(a=new Rg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Lw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new zt};break;case"SpotLight":e={position:new k,direction:new k,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Dw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Nw=0;function kw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Uw(n){let t=new Lw,e=Dw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,m=0,p=0,v=0,M=0,_=0,S=0,T=0,x=0,E=0,b=0;c.sort(kw);for(let C=0,I=c.length;C<I;C++){let P=c[C],D=P.color,F=P.intensity,W=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hr?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=N,i.sunShadowMap[g]=H;let B=V.getViewportCount();for(let X=0;X<B;X++)i.sunShadowMatrix[y+X]=V.getMatrix(X),i.sunShadowCascade[y+X]=V._cascadeData[X];y+=B,g++}i.sun[f]=$,f++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=$,m++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(D).multiplyScalar(F),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;let V=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,V.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[v]=V.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=H,x++}v++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(D).multiplyScalar(F),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=$,M++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,i.pointShadow[p]=N,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=P.shadow.matrix,T++}i.point[p]=$,p++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(F),$.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[_]=$,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==p||w.spotLength!==v||w.rectAreaLength!==M||w.hemiLength!==_||w.numSunShadows!==g||w.numDirectionalShadows!==S||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,w.sunLength=f,w.directionalLength=m,w.pointLength=p,w.spotLength=v,w.rectAreaLength=M,w.hemiLength=_,w.numSunShadows=g,w.numDirectionalShadows=S,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=E,i.version=Nw++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(_.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Cg(n){let t=new Uw(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fw(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cg(n),t.set(s,[o])):r>=a.length?(o=new Cg(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ow=`uniform sampler2D shadow_pass;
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
}`,Bw=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Hw=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ig=new ee,Cl=new k,Ff=new k;function Gw(n,t,e){let i=new nr,s=new pt,r=new pt,a=new Ce,o=new gh,l=new xh,c={},h=e.maxTextureSize,u={[lr]:Bn,[Bn]:lr,[on]:on},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:zw,fragmentShader:Ow}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let p=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===M0&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let b=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Yr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=T.length;D<F;D++){let W=T[D],H=W.shadow;if(H===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$a){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new li(s.x,s.y,{format:hr,type:ci,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Zi(s.x,s.y,Nn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=cs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn}else W.isPointLight?(H.map=new Pl(s.x),H.map.depthTexture=new jo(s.x,Ki)):(H.map=new li(s.x,s.y),H.map.depthTexture=new Zi(s.x,s.y,Ki)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=cs,this.type===Xr?(H.map.depthTexture.compareFunction=V?Af:Ef,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let N=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,E);let B=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let X=0;X<N;X++){let ht=H.getCamera(X);if(W.isPointLight){let G=H.camera,K=H.matrix,nt=W.distance||G.far;nt!==G.far&&(G.far=nt,G.updateProjectionMatrix()),Cl.setFromMatrixPosition(W.matrixWorld),G.position.copy(Cl),Ff.copy(G.position),Ff.add(Bw[X]),G.up.copy(Hw[X]),G.lookAt(Ff),G.updateMatrixWorld(),K.makeTranslation(-Cl.x,-Cl.y,-Cl.z),Ig.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ig,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,X),n.clear();else{X===0&&(n.setRenderTarget(H.map),n.clear());let G=H.getViewport(X);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}i=H.getFrustum(X),_(x,E,ht,W,B,this.type)}H.isPointLightShadow!==!0&&this.type===$a&&v(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,C)};function v(T,x){let E=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new li(s.x,s.y,{format:hr,type:ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,f,y,null)}function M(T,x,E,b){let w=null,C=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=w.uuid,P=x.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let F=D[P];F===void 0&&(F=w.clone(),D[P]=F,x.addEventListener("dispose",S)),w=F}if(w.visible=x.visible,w.wireframe=x.wireframe,b===$a?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=E}return w}function _(T,x,E,b,w,C){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===$a)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let D=t.update(T),F=T.material;if(Array.isArray(F)){let W=D.groups;for(let H=0,$=W.length;H<$;H++){let V=W[H],N=F[V.materialIndex];if(N&&N.visible){let B=M(T,N,b,C);T.onBeforeShadow(n,T,x,E,D,B,V),n.renderBufferDirect(E,null,D,B,T,V),T.onAfterShadow(n,T,x,E,D,B,V)}}}else if(F.visible){let W=M(T,F,b,C);T.onBeforeShadow(n,T,x,E,D,W,null),n.renderBufferDirect(E,null,D,W,T,null),T.onAfterShadow(n,T,x,E,D,W,null)}}let P=T.children;for(let D=0,F=P.length;D<F;D++)_(P[D],x,E,b,w,C)}function S(T){T.target.removeEventListener("dispose",S);for(let E in c){let b=c[E],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function Vw(n,t){function e(){let U=!1,Q=new Ce,dt=null,_t=new Ce(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,Ct,se,ft,ve){ve===!0&&(Rt*=ft,Ct*=ft,se*=ft),Q.set(Rt,Ct,se,ft),_t.equals(Q)===!1&&(n.clearColor(Rt,Ct,se,ft),_t.copy(Q))},reset:function(){U=!1,dt=null,_t.set(-1,0,0,0)}}}function i(){let U=!1,Q=!1,dt=null,_t=null,Rt=null;return{setReversed:function(Ct){if(Q!==Ct){let se=t.get("EXT_clip_control");Ct?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),Q=Ct;let ft=Rt;Rt=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Ct){Ct?rt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!U&&(n.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(Q&&(Ct=eg[Ct]),_t!==Ct){switch(Ct){case Vc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Rt!==Ct&&(Rt=Ct,Q&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,dt=null,_t=null,Rt=null,Q=!1}}}function s(){let U=!1,Q=null,dt=null,_t=null,Rt=null,Ct=null,se=null,ft=null,ve=null;return{setTest:function(Xt){U||(Xt?rt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(Xt){Q!==Xt&&!U&&(n.stencilMask(Xt),Q=Xt)},setFunc:function(Xt,It,Me){(dt!==Xt||_t!==It||Rt!==Me)&&(n.stencilFunc(Xt,It,Me),dt=Xt,_t=It,Rt=Me)},setOp:function(Xt,It,Me){(Ct!==Xt||se!==It||ft!==Me)&&(n.stencilOp(Xt,It,Me),Ct=Xt,se=It,ft=Me)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ve!==Xt&&(n.clearStencil(Xt),ve=Xt)},reset:function(){U=!1,Q=null,dt=null,_t=null,Rt=null,Ct=null,se=null,ft=null,ve=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,v=null,M=null,_=null,S=null,T=null,x=null,E=new zt(0,0,0),b=0,w=!1,C=null,I=null,P=null,D=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let N=null,B={},X=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),G=new Ce().fromArray(X),K=new Ce().fromArray(ht);function nt(U,Q,dt,_t){let Rt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<dt;se++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Q+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Ct}let ct={};ct[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Na),Tt(!1),Qt(rf),rt(n.CULL_FACE),mt(Yr);function rt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function St(U,Q){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Q&&d[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),d[n.DRAW_FRAMEBUFFER]=Q,d[n.READ_FRAMEBUFFER]=Q,!0):d[U]===Q?!1:(n.bindFramebuffer(U,Q),d[U]=Q,!0)}function vt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function qt(U,Q){let dt=g,_t=!1;if(U){dt=f.get(Q),dt===void 0&&(dt=[],f.set(Q,dt));let Rt=U.textures;if(dt.length!==Rt.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,se=Rt.length;Ct<se;Ct++)dt[Ct]=n.COLOR_ATTACHMENT0+Ct;dt.length=Rt.length,_t=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(dt)}function ae(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ot={[$r]:n.FUNC_ADD,[w0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};ot[E0]=n.MIN,ot[A0]=n.MAX;let Mt={[S0]:n.ZERO,[R0]:n.ONE,[C0]:n.SRC_COLOR,[lf]:n.SRC_ALPHA,[k0]:n.SRC_ALPHA_SATURATE,[D0]:n.DST_COLOR,[P0]:n.DST_ALPHA,[I0]:n.ONE_MINUS_SRC_COLOR,[cf]:n.ONE_MINUS_SRC_ALPHA,[N0]:n.ONE_MINUS_DST_COLOR,[L0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(U,Q,dt,_t,Rt,Ct,se,ft,ve,Xt){if(U===Yr){m===!0&&(gt(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),U!==b0){if(U!==p||Xt!==w){if((v!==$r||S!==$r)&&(n.blendEquation(n.FUNC_ADD),v=$r,S=$r),Xt)switch(U){case Za:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}M=null,_=null,T=null,x=null,E.set(0,0,0),b=0,p=U,w=Xt}return}Rt=Rt||Q,Ct=Ct||dt,se=se||_t,(Q!==v||Rt!==S)&&(n.blendEquationSeparate(ot[Q],ot[Rt]),v=Q,S=Rt),(dt!==M||_t!==_||Ct!==T||se!==x)&&(n.blendFuncSeparate(Mt[dt],Mt[_t],Mt[Ct],Mt[se]),M=dt,_=_t,T=Ct,x=se),(ft.equals(E)===!1||ve!==b)&&(n.blendColor(ft.r,ft.g,ft.b,ve),E.copy(ft),b=ve),p=U,w=!1}function Ut(U,Q){U.side===on?gt(n.CULL_FACE):rt(n.CULL_FACE);let dt=U.side===Bn;Q&&(dt=!dt),Tt(dt),U.blending===Za&&U.transparent===!1?mt(Yr):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function Qt(U){U!==v0?(rt(n.CULL_FACE),U!==I&&(U===rf?n.cullFace(n.BACK):U===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),I=U}function Dt(U){U!==P&&(H&&n.lineWidth(U),P=U)}function Yt(U,Q,dt){U?(rt(n.POLYGON_OFFSET_FILL),(D!==Q||F!==dt)&&(D=Q,F=dt,a.getReversed()&&(Q=-Q,dt=-dt),n.polygonOffset(Q,dt))):gt(n.POLYGON_OFFSET_FILL)}function ie(U){U?rt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=n.TEXTURE0+W-1),N!==U&&(n.activeTexture(U),N=U)}function z(U,Q,dt){dt===void 0&&(N===null?dt=n.TEXTURE0+W-1:dt=N);let _t=B[dt];_t===void 0&&(_t={type:void 0,texture:void 0},B[dt]=_t),(_t.type!==U||_t.texture!==Q)&&(N!==dt&&(n.activeTexture(dt),N=dt),n.bindTexture(U,Q||ct[U]),_t.type=U,_t.texture=Q)}function rn(){let U=B[N];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function it(){try{n.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function pe(){try{n.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function q(){try{n.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function ut(){try{n.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function st(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function lt(U,Q){u[U]!==Q&&(n.pixelStorei(U,Q),u[U]=Q)}function wt(U){G.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function et(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function tt(U,Q){let dt=c.get(Q);dt===void 0&&(dt=new WeakMap,c.set(Q,dt));let _t=dt.get(U);_t===void 0&&(_t=n.getUniformBlockIndex(Q,U.name),n.uniformBlockBinding(Q,_t,_t),dt.set(U,_t))}function bt(U,Q,dt){let Rt=c.get(Q).get(U);l[Rt]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,dt),l[Rt]=dt)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},N=null,B={},d={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,v=null,M=null,_=null,S=null,T=null,x=null,E=new zt(0,0,0),b=0,w=!1,C=null,I=null,P=null,D=null,F=null,G.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:gt,bindFramebuffer:St,getBoundFramebuffer:vt,drawBuffers:qt,useProgram:ae,setBlending:mt,setMaterial:Ut,setFlipSided:Tt,setCullFace:Qt,setLineWidth:Dt,setPolygonOffset:Yt,setScissorTest:ie,activeTexture:Pe,bindTexture:z,unbindTexture:rn,compressedTexImage2D:fe,compressedTexImage3D:xt,texImage2D:q,texImage3D:ut,pixelStorei:lt,getParameter:st,updateUBOMapping:tt,uniformBlockBinding:bt,texStorage2D:L,texStorage3D:A,texSubImage2D:it,texSubImage3D:pe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:$t,scissor:wt,viewport:et,reset:kt}}function Ww(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return m?new OffscreenCanvas(L,A):Wo("canvas")}function v(L,A,q){let ut=1,st=$t(L);if((st.width>q||st.height>q)&&(ut=q/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let lt=Math.floor(ut*st.width),wt=Math.floor(ut*st.height);d===void 0&&(d=p(lt,wt));let et=A?p(lt,wt):d;return et.width=lt,et.height=wt,et.getContext("2d").drawImage(L,0,0,lt,wt),Zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+lt+"x"+wt+")."),et}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function M(L){return L.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(L,A,q,ut,st,lt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;ut&&(wt=t.get("EXT_texture_norm16"),wt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===n.RED&&(q===n.FLOAT&&(et=n.R32F),q===n.HALF_FLOAT&&(et=n.R16F),q===n.UNSIGNED_BYTE&&(et=n.R8),q===n.UNSIGNED_SHORT&&wt&&(et=wt.R16_EXT),q===n.SHORT&&wt&&(et=wt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.R8UI),q===n.UNSIGNED_SHORT&&(et=n.R16UI),q===n.UNSIGNED_INT&&(et=n.R32UI),q===n.BYTE&&(et=n.R8I),q===n.SHORT&&(et=n.R16I),q===n.INT&&(et=n.R32I)),A===n.RG&&(q===n.FLOAT&&(et=n.RG32F),q===n.HALF_FLOAT&&(et=n.RG16F),q===n.UNSIGNED_BYTE&&(et=n.RG8),q===n.UNSIGNED_SHORT&&wt&&(et=wt.RG16_EXT),q===n.SHORT&&wt&&(et=wt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RG8UI),q===n.UNSIGNED_SHORT&&(et=n.RG16UI),q===n.UNSIGNED_INT&&(et=n.RG32UI),q===n.BYTE&&(et=n.RG8I),q===n.SHORT&&(et=n.RG16I),q===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGB8UI),q===n.UNSIGNED_SHORT&&(et=n.RGB16UI),q===n.UNSIGNED_INT&&(et=n.RGB32UI),q===n.BYTE&&(et=n.RGB8I),q===n.SHORT&&(et=n.RGB16I),q===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),q===n.UNSIGNED_INT&&(et=n.RGBA32UI),q===n.BYTE&&(et=n.RGBA8I),q===n.SHORT&&(et=n.RGBA16I),q===n.INT&&(et=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&wt&&(et=wt.RGB16_EXT),q===n.SHORT&&wt&&(et=wt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),A===n.RGBA){let tt=lt?Vo:De.getTransfer(st);q===n.FLOAT&&(et=n.RGBA32F),q===n.HALF_FLOAT&&(et=n.RGBA16F),q===n.UNSIGNED_BYTE&&(et=tt===Xe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&wt&&(et=wt.RGBA16_EXT),q===n.SHORT&&wt&&(et=wt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(L,A){let q;return L?A===null||A===Ki||A===Zr?q=n.DEPTH24_STENCIL8:A===Nn?q=n.DEPTH32F_STENCIL8:A===Ja&&(q=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===Zr?q=n.DEPTH_COMPONENT24:A===Nn?q=n.DEPTH_COMPONENT32F:A===Ja&&(q=n.DEPTH_COMPONENT16),q}function E(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){let A=new WeakRef(L);i.get(L).__ref=A,g.add(A),y.register(L,A,A)}function w(L){let A=i.get(L).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function C(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",C),w(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function D(L){L.removeEventListener("dispose",I),w(L),$(L)}function F(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):P(A))}g.clear(),u.clear()}function W(L){let A=i.get(L);if(A.__webglInit===void 0)return;let q=L.source,ut=f.get(q);if(ut){let st=ut[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(L),Object.keys(ut).length===0&&f.delete(q)}i.remove(L)}function H(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let q=L.source,ut=f.get(q);delete ut[A.__cacheKey],a.memory.textures--}function $(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&P(q),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let lt=0;lt<A.__webglFramebuffer[st].length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[st][lt]);else n.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)n.deleteFramebuffer(A.__webglFramebuffer[st]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=L.textures;for(let st=0,lt=ut.length;st<lt;st++){let wt=i.get(ut[st]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(ut[st])}i.remove(L)}let V=0;function N(){V=0}function B(){return V}function X(L){V=L}function ht(){let L=V;return L>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function G(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function K(L,A){let q=i.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ut=L.image;if(ut===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function nt(L,A){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){mt(q,L,A);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function ct(L,A){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){mt(q,L,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function rt(L,A){let q=i.get(L);if(L.version>0&&q.__version!==L.version){Ut(q,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let gt={[Ls]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},St={[hn]:n.NEAREST,[Ph]:n.NEAREST_MIPMAP_NEAREST,[yf]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[G0]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},vt={[X0]:n.NEVER,[Sf]:n.ALWAYS,[Y0]:n.LESS,[Ef]:n.LEQUAL,[$0]:n.EQUAL,[Af]:n.GEQUAL,[Z0]:n.GREATER,[J0]:n.NOTEQUAL};function qt(L,A){let q=A.magFilter,ut=A.minFilter;if(A.type===Nn&&A.format!==cs&&A.format!==us&&t.has("OES_texture_float_linear")===!1&&((q!==hn||ut!==hn&&ut!==Ph)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=hn,ut=ut!==hn&&ut!==mn&&A.mipmaps.length>0?Ph:hn),n.texParameteri(L,n.TEXTURE_WRAP_S,gt[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,gt[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,gt[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,St[q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,St[ut]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hn||A.minFilter!==yf&&A.minFilter!==Ji||A.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ae(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),b(A));let ut=A.source,st=f.get(ut);st===void 0&&(st={},f.set(ut,st));let lt=G(A);if(lt!==L.__cacheKey){st[lt]===void 0&&(st[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[lt].usedTimes++;let wt=st[L.__cacheKey];wt!==void 0&&(st[L.__cacheKey].usedTimes--,wt.usedTimes===0&&H(A)),L.__cacheKey=lt,L.__webglTexture=st[lt].texture}return q}function ot(L,A,q){return Math.floor(Math.floor(L/q)/A)}function Mt(L,A,q,ut){let lt=L.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,ut,A.data);else{lt.sort((kt,U)=>kt.start-U.start);let wt=0;for(let kt=1;kt<lt.length;kt++){let U=lt[wt],Q=lt[kt],dt=U.start+U.count,_t=ot(Q.start,A.width,4),Rt=ot(U.start,A.width,4);Q.start<=dt+1&&_t===Rt&&ot(Q.start+Q.count-1,A.width,4)===_t?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++wt,lt[wt]=Q)}lt.length=wt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let kt=0,U=lt.length;kt<U;kt++){let Q=lt[kt],dt=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),Rt=dt%A.width,Ct=Math.floor(dt/A.width),se=_t,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,Rt,Ct,se,ft,q,ut,A.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function mt(L,A,q){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);let st=ae(L,A),lt=A.source;e.bindTexture(ut,L.__webglTexture,n.TEXTURE0+q);let wt=i.get(lt);if(lt.version!==wt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ft=De.getPrimaries(De.workingColorSpace),ve=A.colorSpace===Ii?null:De.getPrimaries(A.colorSpace),Xt=A.colorSpace===Ii||ft===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=v(A.image,!1,s.maxTextureSize);tt=Ot(A,tt);let bt=r.convert(A.format,A.colorSpace),kt=r.convert(A.type),U=T(A.internalFormat,bt,kt,A.normalized,A.colorSpace,A.isVideoTexture);qt(ut,A);let Q,dt=A.mipmaps,_t=A.isVideoTexture!==!0,Rt=wt.__version===void 0||st===!0,Ct=lt.dataReady,se=E(A,tt);if(A.isDepthTexture)U=x(A.format===us,A.type),Rt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,bt,kt,null));else if(A.isDataTexture)if(dt.length>0){_t&&Rt&&e.texStorage2D(n.TEXTURE_2D,se,U,dt[0].width,dt[0].height);for(let ft=0,ve=dt.length;ft<ve;ft++)Q=dt[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,bt,kt,Q.data);A.generateMipmaps=!1}else _t?(Rt&&e.texStorage2D(n.TEXTURE_2D,se,U,tt.width,tt.height),Ct&&Mt(A,tt,bt,kt)):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,bt,kt,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,U,dt[0].width,dt[0].height,tt.depth);for(let ft=0,ve=dt.length;ft<ve;ft++)if(Q=dt[ft],A.format!==Ci)if(bt!==null)if(_t){if(Ct)if(A.layerUpdates.size>0){let Xt=kf(Q.width,Q.height,A.format,A.type);for(let It of A.layerUpdates){let Me=Q.data.subarray(It*Xt/Q.data.BYTES_PER_ELEMENT,(It+1)*Xt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,It,Q.width,Q.height,1,bt,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,tt.depth,bt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,U,Q.width,Q.height,tt.depth,0,Q.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,tt.depth,bt,kt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,U,Q.width,Q.height,tt.depth,0,bt,kt,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_t&&Rt&&e.texStorage2D(n.TEXTURE_2D,se,U,dt[0].width,dt[0].height);for(let ft=0,ve=dt.length;ft<ve;ft++)Q=dt[ft],A.format!==Ci?bt!==null?_t?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,Q.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,bt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,bt,kt,Q.data)}else if(A.isDataArrayTexture)if(_t){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,U,tt.width,tt.height,tt.depth),Ct)if(A.layerUpdates.size>0){let ft=kf(tt.width,tt.height,A.format,A.type);for(let ve of A.layerUpdates){let Xt=tt.data.subarray(ve*ft/tt.data.BYTES_PER_ELEMENT,(ve+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,tt.width,tt.height,1,bt,kt,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,bt,kt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,bt,kt,tt.data);else if(A.isData3DTexture)_t?(Rt&&e.texStorage3D(n.TEXTURE_3D,se,U,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,bt,kt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,bt,kt,tt.data);else if(A.isFramebufferTexture){if(Rt)if(_t)e.texStorage2D(n.TEXTURE_2D,se,U,tt.width,tt.height);else{let ft=tt.width,ve=tt.height;for(let Xt=0;Xt<se;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,U,ft,ve,0,bt,kt,null),ft>>=1,ve>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ft){ft.appendChild(tt),u.add(A),ft.onpaint=Me=>{let Mn=Me.changedElements;for(let Oi of u)Mn.includes(Oi.image)&&(Oi.needsUpdate=!0)},ft.requestPaint();return}let ve;try{ve=ft.getElementImageDefaultSize(tt)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;ft.requestPaint();return}let Xt=Math.ceil(ve.width),It=Math.ceil(ve.height);if(Xt===0||It===0)return;(Rt||L.__width!==Xt||L.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xt,It,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Xt,L.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Xt,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(_t&&Rt){let ft=$t(dt[0]);e.texStorage2D(n.TEXTURE_2D,se,U,ft.width,ft.height)}for(let ft=0,ve=dt.length;ft<ve;ft++)Q=dt[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,bt,kt,Q):e.texImage2D(n.TEXTURE_2D,ft,U,bt,kt,Q);A.generateMipmaps=!1}else if(_t){if(Rt){let ft=$t(tt);e.texStorage2D(n.TEXTURE_2D,se,U,ft.width,ft.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,kt,tt)}else e.texImage2D(n.TEXTURE_2D,0,U,bt,kt,tt);M(A)&&A.mipmapsAutoUpdate===!0&&_(ut),wt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ut(L,A,q){if(A.image.length!==6)return;let ut=ae(L,A),st=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let lt=i.get(st);if(st.version!==lt.__version||ut===!0){e.activeTexture(n.TEXTURE0+q);let wt=De.getPrimaries(De.workingColorSpace),et=A.colorSpace===Ii?null:De.getPrimaries(A.colorSpace),tt=A.colorSpace===Ii||wt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let bt=A.isCompressedTexture||A.image[0].isCompressedTexture,kt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let It=0;It<6;It++)!bt&&!kt?U[It]=v(A.image[It],!0,s.maxCubemapSize):U[It]=kt?A.image[It].image:A.image[It],U[It]=Ot(A,U[It]);let Q=U[0],dt=r.convert(A.format,A.colorSpace),_t=r.convert(A.type),Rt=T(A.internalFormat,dt,_t,A.normalized,A.colorSpace),Ct=A.isVideoTexture!==!0,se=lt.__version===void 0||ut===!0,ft=st.dataReady,ve=E(A,Q);qt(n.TEXTURE_CUBE_MAP,A);let Xt;if(A.isDepthTexture){if(Rt=x(A.format===us,A.type),se)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,Q.width,Q.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,Q.width,Q.height,0,dt,_t,null)}else if(bt){Ct&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Rt,Q.width,Q.height);for(let It=0;It<6;It++){Xt=U[It].mipmaps;for(let Me=0;Me<Xt.length;Me++){let Mn=Xt[Me];A.format!==Ci?dt!==null?Ct?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me,0,0,Mn.width,Mn.height,dt,Mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me,Rt,Mn.width,Mn.height,0,Mn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me,0,0,Mn.width,Mn.height,dt,_t,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me,Rt,Mn.width,Mn.height,0,dt,_t,Mn.data)}}}else{if(Xt=A.mipmaps,Ct&&se){Xt.length>0&&ve++;let It=$t(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Rt,It.width,It.height)}for(let It=0;It<6;It++)if(kt){Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,U[It].width,U[It].height,dt,_t,U[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,U[It].width,U[It].height,0,dt,_t,U[It].data);for(let Me=0;Me<Xt.length;Me++){let Oi=Xt[Me].image[It].image;Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me+1,0,0,Oi.width,Oi.height,dt,_t,Oi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me+1,Rt,Oi.width,Oi.height,0,dt,_t,Oi.data)}}else{Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,dt,_t,U[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,dt,_t,U[It]);for(let Me=0;Me<Xt.length;Me++){let Mn=Xt[Me];Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me+1,0,0,dt,_t,Mn.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Me+1,Rt,dt,_t,Mn.image[It])}}}M(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),lt.__version=st.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Tt(L,A,q,ut,st,lt){let wt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),tt=T(q.internalFormat,wt,et,q.normalized,q.colorSpace),bt=i.get(A),kt=i.get(q);if(kt.__renderTarget=A,!bt.__hasExternalTextures){let U=Math.max(1,A.width>>lt),Q=Math.max(1,A.height>>lt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,lt,tt,U,Q,A.depth,0,wt,et,null):e.texImage2D(st,lt,tt,U,Q,0,wt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),it(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,st,kt.__webglTexture,0,xt(A)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,st,kt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(L,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let ut=A.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,lt=x(A.stencilBuffer,st),wt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(A),lt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(A),lt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,lt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let ut=A.textures;for(let st=0;st<ut.length;st++){let lt=ut[st],wt=r.convert(lt.format,lt.colorSpace),et=r.convert(lt.type),tt=T(lt.internalFormat,wt,et,lt.normalized,lt.colorSpace);it(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(A),tt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(A),tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(L,A,q){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(A.depthTexture);st.__renderTarget=A;let lt=ut?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||lt.width!==A.width||lt.height!==A.height)&&(lt.width=A.width,lt.height=A.height,A.depthTexture.needsUpdate=!0),ut?rt(A.depthTexture,0):K(A.depthTexture,0);let wt=st.__webglTexture,et=xt(A),tt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,bt=A.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===cs)it(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,tt,wt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,bt,tt,wt,0);else if(A.depthTexture.format===us)it(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,tt,wt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,bt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(L){let A=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ut}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let ut=0;ut<6;ut++)Dt(A.__webglFramebuffer[ut],L,ut);else L.texture.mipmaps.length>0?Dt(A.__webglFramebuffer[0],L,0):Dt(A.__webglFramebuffer,L,0);else if(q){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),Qt(A.__webglDepthbuffer[ut],L,!1);else{let st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Qt(A.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(L,A,q){let ut=i.get(L);A!==void 0&&Tt(ut.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Yt(L)}function Pe(L){let A=L.texture,q=i.get(L),ut=i.get(A);L.addEventListener("dispose",I),b(L);let st=L.textures,lt=L.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,a.memory.textures++),lt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let tt=0;tt<A.mipmaps.length;tt++)q.__webglFramebuffer[et][tt]=n.createFramebuffer()}else q.__webglFramebuffer[et]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)q.__webglFramebuffer[et]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(wt)for(let et=0,tt=st.length;et<tt;et++){let bt=i.get(st[et]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&it(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let tt=st[et];q.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let bt=r.convert(tt.format,tt.colorSpace),kt=r.convert(tt.type),U=T(tt.internalFormat,bt,kt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),Q=xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,q.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),qt(n.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Tt(q.__webglFramebuffer[et][tt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,tt);else Tt(q.__webglFramebuffer[et],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let et=0,tt=st.length;et<tt;et++){let bt=st[et],kt=i.get(bt),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,kt.__webglTexture),qt(U,bt),Tt(q.__webglFramebuffer,L,bt,n.COLOR_ATTACHMENT0+et,U,0),M(bt)&&_(U)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ut.__webglTexture),qt(et,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Tt(q.__webglFramebuffer[tt],L,A,n.COLOR_ATTACHMENT0,et,tt);else Tt(q.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,et,0);M(A)?_(et):A.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Yt(L)}function z(L){let A=L.textures;for(let q=0,ut=A.length;q<ut;q++){let st=A[q];if(M(st)&&st.mipmapsAutoUpdate===!0){let lt=S(L),wt=i.get(st).__webglTexture;e.bindTexture(lt,wt),_(lt),e.unbindTexture()}}}let rn=[];function fe(L){if(L.samples>0){if(it(L)===!1){let A=L.textures,q=L.width,ut=L.height,st=n.COLOR_BUFFER_BIT,lt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),et=A.length>1;if(et)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let kt=i.get(A[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,q,ut,0,0,q,ut,st,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&rn.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let kt=i.get(A[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function it(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ot(L,A){let q=L.colorSpace,ut=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==zr&&q!==Ii&&(De.getTransfer(q)===Xe?(ut!==Ci||st!==Hn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",q)),A}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=N,this.getTextureUnits=B,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=nt,this.setTexture3D=ct,this.setTextureCube=rt,this.rebindTextures=ie,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=it,this.dispose=F}function qw(n,t){function e(i,s=Ii){let r,a=De.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vf)return n.BYTE;if(i===_f)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===Lh)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===wf)return n.ALPHA;if(i===Tf)return n.RGB;if(i===Ci)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===Ka)return n.RED;if(i===kh)return n.RED_INTEGER;if(i===hr)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Fh)return n.RGBA_INTEGER;if(i===bl||i===wl||i===Tl||i===El)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===Oh||i===Bh||i===Hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Vh||i===Wh||i===qh||i===Xh||i===Al||i===Yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gh||i===Vh)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return r.COMPRESSED_R11_EAC;if(i===Xh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Al)return r.COMPRESSED_RG11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$h||i===Zh||i===Jh||i===Kh||i===Qh||i===jh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$h)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ru)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===au)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lu||i===cu||i===hu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===lu)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uu||i===du||i===Sl||i===fu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yw=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:Xw,fragmentShader:Yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends hs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new qf,p={},v=e.getContextAttributes(),M=null,_=null,S=[],T=[],x=new pt,E=null,b=null,w=new jn;w.viewport=new Ce;let C=new jn;C.viewport=new Ce;let I=[w,C],P=new Rh,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=S[G];return K===void 0&&(K=new za,S[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=S[G];return K===void 0&&(K=new za,S[G]=K),K.getGripSpace()},this.getHand=function(G){let K=S[G];return K===void 0&&(K=new za,S[G]=K),K.getHandSpace()};function W(G){let K=T.indexOf(G.inputSource);if(K===-1)return;let nt=S[K];nt!==void 0&&(nt.update(G.inputSource,G.frame,c||a),nt.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let G=0;G<S.length;G++){let K=T[G];K!==null&&(T[G]=null,S[G].disconnect(K))}D=null,F=null,m.reset();for(let G in p)delete p[G];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),b!==null){let G=b.camera;G.fov=b.fov,G.zoom=b.zoom,G.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ct=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?us:cs,ct=v.stencil?Zr:Ki);let gt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new li(d.textureWidth,d.textureHeight,{format:Ci,type:Hn,depthTexture:new Zi(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new li(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(G){for(let K=0;K<G.removed.length;K++){let nt=G.removed[K],ct=T.indexOf(nt);ct>=0&&(T[ct]=null,S[ct].disconnect(nt))}for(let K=0;K<G.added.length;K++){let nt=G.added[K],ct=T.indexOf(nt);if(ct===-1){for(let gt=0;gt<S.length;gt++)if(gt>=T.length){T.push(nt),ct=gt;break}else if(T[gt]===null){T[gt]=nt,ct=gt;break}if(ct===-1)break}let rt=S[ct];rt&&rt.connect(nt)}}function V(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,nt=G.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),P.near=C.near=w.near=K,P.far=C.far=w.far=nt,(D!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=G.layers.mask|6,w.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ct=G.parent,rt=P.cameras;V(P,ct);for(let gt=0;gt<rt.length;gt++)V(rt[gt],ct);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&G.isPerspectiveCamera&&(b={camera:G,fov:G.fov,zoom:G.zoom}),N(G,P,ct)};function N(G,K,nt){nt===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(nt.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Qc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return p[G]};let B=null;function X(G,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ct=!1;nt.length!==P.cameras.length&&(P.cameras.length=0,ct=!0);for(let vt=0;vt<nt.length;vt++){let qt=nt[vt],ae=null;if(f!==null)ae=f.getViewport(qt);else{let Mt=u.getViewSubImage(d,qt);ae=Mt.viewport,vt===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let ot=I[vt];ot===void 0&&(ot=new jn,ot.layers.enable(vt),ot.viewport=new Ce,I[vt]=ot),ot.matrix.fromArray(qt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(qt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ae.x,ae.y,ae.width,ae.height),vt===0&&(P.matrix.copy(ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ct===!0&&P.cameras.push(ot)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let vt=u.getDepthInformation(nt[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let vt=0;vt<nt.length;vt++){let qt=nt[vt].camera;if(qt){let ae=p[qt];ae||(ae=new tl,p[qt]=ae);let ot=u.getCameraImage(qt);ae.sourceTexture=ot}}}}for(let nt=0;nt<S.length;nt++){let ct=T[nt],rt=S[nt];ct!==null&&rt!==void 0&&rt.update(ct,K,c||a)}B&&B(G,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let ht=new Pg;ht.setAnimationLoop(X),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}},$w=new ee,Hg=new ce;Hg.set(-1,0,0,0,1,0,0,0,1);function Zw(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4($w.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jw(n,t,e,i){let s={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(g(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(v,S);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=n.createBuffer(),_=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,x=_.length;T<x;T++){let E=_[T];if(Array.isArray(E))for(let b=0,w=E.length;b<w;b++)h(E[b],T,b,S);else h(E,T,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,_,S){if(d(v,M,_,S)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let b=0;b<x.length;b++){let w=x[b],C=y(w,!0);u(w,v.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,S){let T=v.value,x=M+"_"+_;if(Array.isArray(T)){S[x]===void 0&&(S[x]=[]);let E=S[x],b=!1;for(let w=0;w<T.length;w++)f(T[w],E,w)===!0&&(b=!0);return b}return f(T,S,x)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let S=M[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let M=v.uniforms,_=0,S=16;for(let x=0,E=M.length;x<E;x++){let b=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,C=b.length;w<C;w++){let I=b[w],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(M[x])||Array.isArray(I.value),F=_;for(let H=0,$=P.length;H<$;H++){let V=P[H],N=y(V,D),B=_%S,X=B%N.boundary,ht=B+X;_+=X,ht!==0&&S-ht<N.storage&&(_+=S-ht),H===0&&(F=_),_+=N.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((_-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let T=_%S;return T>0&&(_+=S-T),v.__size=_,v.__cache={},this}function y(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Kw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function Qw(){return ds===null&&(ds=new $i(Kw,16,16,hr,ci),ds.name="DFG_LUT",ds.minFilter=mn,ds.magFilter=mn,ds.wrapS=os,ds.wrapT=os,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var vu=class{constructor(t={}){let{canvas:e=Q0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Fh,Uh,kh]),p=new Set([Hn,Ki,Ja,Zr,Dh,Nh]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,x=[],E=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,I=null,P=null,D=null,F=null;this._outputColorSpace=wn;let W=0,H=0,$=null,V=-1,N=null,B=new Ce,X=new Ce,ht=null,G=new zt(0),K=0,nt=e.width,ct=e.height,rt=1,gt=null,St=null,vt=new Ce(0,0,nt,ct),qt=new Ce(0,0,nt,ct),ae=!1,ot=new nr,Mt=new ih,mt=!1,Ut=!1,Tt=new ee,Qt=new k,Dt=new Ce,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Pe(){return $===null?rt:1}let z=i;function rn(R,O){return e.getContext(R,O)}let fe,xt,it,pe,Ot,$t,L,A,q,ut,st,lt,wt,et,tt,bt,kt,U,Q,dt,_t,Rt,Ct;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){let O="webgl2";if(z=rn(O,R),z===null)throw rn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(R){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),te("WebGLRenderer: "+R.message),R}function se(){fe=new cb(z),fe.init(),_t=new qw(z,fe),xt=new QM(z,fe,t,_t),it=new Vw(z,fe),xt.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),P=z.createFramebuffer(),D=z.createFramebuffer(),F=z.createFramebuffer(),pe=new db(z),Ot=new Cw,$t=new Ww(z,fe,it,Ot,xt,_t,pe),L=new lb(w),A=new u_(z),Rt=new JM(z,A),q=new hb(z,A,pe,Rt),ut=new pb(z,q,A,Rt,pe),U=new fb(z,xt,$t),tt=new jM(Ot),st=new Rw(w,L,fe,xt,Rt,tt),lt=new Zw(w,Ot),wt=new Pw,et=new Fw(fe),kt=new ZM(w,L,it,ut,g,l),bt=new Gw(w,ut,xt),Ct=new Jw(z,pe,xt,it),Q=new KM(z,fe,pe),dt=new ub(z,fe,pe),pe.programs=st.programs,w.capabilities=xt,w.extensions=fe,w.properties=Ot,w.renderLists=wt,w.shadowMap=bt,w.state=it,w.info=pe}y!==Hn&&(b=new gb(y,e.width,e.height,o,s,r));let ft=new Xf(w,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R===void 0||R===rt||(rt=R,this.setSize(nt,ct,!1))},this.getSize=function(R){return R.set(nt,ct)},this.setSize=function(R,O,J=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=R,ct=O,e.width=Math.floor(R*rt),e.height=Math.floor(O*rt),J===!0&&(e.style.width=R+"px",e.style.height=O+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(nt*rt,ct*rt).floor()},this.setDrawingBufferSize=function(R,O,J){nt=R,ct=O,rt=J,e.width=Math.floor(R*J),e.height=Math.floor(O*J),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(y===Hn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,O,J,Y){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,O,J,Y),it.viewport(B.copy(vt).multiplyScalar(Pe()).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,O,J,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,O,J,Y),it.scissor(X.copy(qt).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(R){it.setScissorTest(ae=R)},this.setOpaqueSort=function(R){gt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,J=!0){let Y=0;if(R){let Z=!1;if($!==null){let Et=$.texture.format;Z=m.has(Et)}if(Z){let Et=$.texture.type,Bt=p.has(Et),At=kt.getClearColor(),Nt=kt.getClearAlpha(),Jt=At.r,re=At.g,Le=At.b;Bt?(v[0]=Jt,v[1]=re,v[2]=Le,v[3]=Nt,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Jt,M[1]=re,M[2]=Le,M[3]=Nt,z.clearBufferiv(z.COLOR,0,M))}else Y|=z.COLOR_BUFFER_BIT}O&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),b!==null&&b.dispose(),kt.dispose(),wt.dispose(),et.dispose(),$t.dispose(),Ot.dispose(),L.dispose(),ut.dispose(),q.dispose(),Rt.dispose(),Ct.dispose(),st.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",xm),ft.removeEventListener("sessionend",ym),Cr.stop()};function ve(R){R.preventDefault(),Cf("WebGLRenderer: Context Lost."),C=!0}function Xt(){Cf("WebGLRenderer: Context Restored."),C=!1;let R=pe.autoReset,O=bt.enabled,J=bt.autoUpdate,Y=bt.needsUpdate,Z=bt.type;se(),pe.autoReset=R,bt.enabled=O,bt.autoUpdate=J,bt.needsUpdate=Y,bt.type=Z}function It(R){te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let O=R.target;O.removeEventListener("dispose",Me),Mn(O)}function Mn(R){Oi(R),Ot.remove(R)}function Oi(R){let O=Ot.get(R).programs;O!==void 0&&(O.forEach(function(J){st.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&st.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,J,Y,Z,Et){O===null&&(O=Yt);let Bt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,At=zy(R,O,J,Y,Z);it.setMaterial(Y,Bt);let Nt=J.index,Jt=1;if(Y.wireframe===!0){if(Nt=q.getWireframeAttribute(J),Nt===void 0)return;Jt=2}let re=J.drawRange,Le=J.attributes.position,Wt=re.start*Jt,Ae=(re.start+re.count)*Jt;Et!==null&&(Wt=Math.max(Wt,Et.start*Jt),Ae=Math.min(Ae,(Et.start+Et.count)*Jt)),Nt!==null?(Wt=Math.max(Wt,0),Ae=Math.min(Ae,Nt.count)):Le!=null&&(Wt=Math.max(Wt,0),Ae=Math.min(Ae,Le.count));let pn=Ae-Wt;if(pn<0||pn===1/0)return;Rt.setup(Z,Y,At,J,Nt);let je,Ke=Q;if(Nt!==null&&(je=A.get(Nt),Ke=dt,Ke.setIndex(je)),Z.isMesh)Y.wireframe===!0?(it.setLineWidth(Y.wireframeLinewidth*Pe()),Ke.setMode(z.LINES)):Ke.setMode(z.TRIANGLES);else if(Z.isLine){let Zn=Y.linewidth;Zn===void 0&&(Zn=1),it.setLineWidth(Zn*Pe()),Z.isLineSegments?Ke.setMode(z.LINES):Z.isLineLoop?Ke.setMode(z.LINE_LOOP):Ke.setMode(z.LINE_STRIP)}else Z.isPoints?Ke.setMode(z.POINTS):Z.isSprite&&Ke.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Zn=Z._multiDrawStarts,Ht=Z._multiDrawCounts,oi=Z._multiDrawCount,We=Nt?A.get(Nt).bytesPerElement:1,Ir=Ot.get(Y).currentProgram.getUniforms();for(let Jn=0;Jn<oi;Jn++)Ir.setValue(z,"_gl_DrawID",Jn),Ke.render(Zn[Jn]/We,Ht[Jn])}else if(Z.isInstancedMesh)Ke.renderInstances(Wt,pn,Z.count);else if(J.isInstancedBufferGeometry){let Zn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,Zn);Ke.renderInstances(Wt,pn,Ht)}else Ke.render(Wt,pn)};function gm(R,O,J,Y){I!==null&&R.isNodeMaterial&&I.setObject(Y,R),mt===!0&&tt.setState(R,J,!1),R.transparent===!0&&R.side===on&&R.forceSinglePass===!1?(R.side=Bn,R.needsUpdate=!0,Co(R,O,Y),R.side=lr,R.needsUpdate=!0,Co(R,O,Y),R.side=on):Co(R,O,Y)}this.compile=function(R,O,J=null){J===null&&(J=R),I!==null&&I.renderStart(R,O,J),T=et.get(J),T.init(O),E.push(T),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),R!==J&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Ut=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Ut),mt===!0&&tt.setGlobalState(this.clippingPlanes,O),I!==null&&bt.render(T.state.shadowsArray,J,O);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Bt=0;Bt<Et.length;Bt++){let At=Et[Bt];gm(At,J,O,Z),Y.add(At)}else gm(Et,J,O,Z),Y.add(Et)}),T=E.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(R,O,J=null){let Y=this.compile(R,O,J);return new Promise(Z=>{function Et(){if(Y.forEach(function(Bt){let Nt=Ot.get(Bt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Bt)}),Y.size===0){Z(R);return}setTimeout(Et,10)}fe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let fd=null;function Uy(R){fd&&fd(R)}function xm(){Cr.stop()}function ym(){Cr.start()}let Cr=new Pg;Cr.setAnimationLoop(Uy),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(R){fd=R,ft.setAnimationLoop(R),R===null?Cr.stop():Cr.start()},ft.addEventListener("sessionstart",xm),ft.addEventListener("sessionend",ym),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,O);let J=ft.enabled===!0&&ft.isPresenting===!0,Y=b!==null&&($===null||J)&&b.begin(w,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,O,$),T=et.get(R,E.length),T.init(O),T.state.textureUnits=$t.getTextureUnits(),E.push(T),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Mt.setFromArrayCamera(O):ot.setFromProjectionMatrix(Tt,Si,O.reversedDepth),Ut=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Ut),S=wt.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Bt=w.xr.getDepthSensingMesh();Bt!==null&&pd(Bt,O,-1/0,w.sortObjects)}pd(R,O,0,w.sortObjects),S.finish(),I!==null&&I.updateLights(T.state.lightsArray),w.sortObjects===!0&&S.sort(gt,St),ie=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ie&&kt.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let Z=T.state.shadowsArray;if(bt.render(Z,R,O),mt===!0&&tt.endShadows(),(Y&&b.hasRenderPass())===!1){let Bt=S.opaque,At=S.transmissive;if(T.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(At.length>0)for(let Jt=0,re=Nt.length;Jt<re;Jt++){let Le=Nt[Jt];_m(Bt,At,R,Le)}ie&&kt.render(R);for(let Jt=0,re=Nt.length;Jt<re;Jt++){let Le=Nt[Jt];vm(S,R,Le,Le.viewport)}}else At.length>0&&_m(Bt,At,R,O),ie&&kt.render(R),vm(S,R,O)}$!==null&&H===0&&($t.updateMultisampleRenderTarget($),$t.updateRenderTargetMipmap($)),Y&&b.end(w),R.isScene===!0&&R.onAfterRender(w,R,O),Rt.resetDefaultState(),V=-1,N=null,E.pop(),E.length>0?(T=E[E.length-1],$t.setTextureUnits(T.state.textureUnits),mt===!0&&tt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function pd(R,O,J,Y){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let Bt=O.isArrayCamera?Mt:ot;if(!R.frustumCulled||R.intersectsFrustum(Bt)){Y&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let At=ut.update(R),Nt=R.material;Nt.visible&&S.push(R,At,Nt,J,Dt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Bt=O.isArrayCamera?Mt:ot;if(!R.frustumCulled||R.intersectsFrustum(Bt)){let At=ut.update(R),Nt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Nt)){let Jt=At.groups;for(let re=0,Le=Jt.length;re<Le;re++){let Wt=Jt[re],Ae=Nt[Wt.materialIndex];Ae&&Ae.visible&&S.push(R,At,Ae,J,Dt.z,Wt,O)}}else Nt.visible&&S.push(R,At,Nt,J,Dt.z,null,O)}}}let Et=R.children;for(let Bt=0,At=Et.length;Bt<At;Bt++)pd(Et[Bt],O,J,Y)}function vm(R,O,J,Y){let{opaque:Z,transmissive:Et,transparent:Bt}=R;T.setupLightsView(J),mt===!0&&tt.setGlobalState(w.clippingPlanes,J),Y&&it.viewport(B.copy(Y)),Z.length>0&&ac(Z,O,J),Et.length>0&&ac(Et,O,J),Bt.length>0&&ac(Bt,O,J),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function _m(R,O,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Wt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new li(1,1,{generateMipmaps:!0,type:Wt?ci:Hn,minFilter:Ji,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Et=T.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||B;Et.setSize(Bt.z*w.transmissionResolutionScale,Bt.w*w.transmissionResolutionScale);let At=w.getRenderTarget(),Nt=w.getActiveCubeFace(),Jt=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(G),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),ie&&kt.render(J);let re=w.toneMapping;w.toneMapping=Ri;let Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),mt===!0&&tt.setGlobalState(w.clippingPlanes,Y),ac(R,J,Y),$t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ae=0,pn=O.length;Ae<pn;Ae++){let je=O[Ae],{object:Ke,geometry:Zn,material:Ht,group:oi}=je;if(Ht.side===on&&Ke.layers.test(Y.layers)){let We=Ht.side;Ht.side=Bn,Ht.needsUpdate=!0,Mm(Ke,J,Y,Zn,Ht,oi),Ht.side=We,Ht.needsUpdate=!0,Wt=!0}}Wt===!0&&($t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et))}w.setRenderTarget(At,Nt,Jt),w.setClearColor(G,K),Le!==void 0&&(Y.viewport=Le),w.toneMapping=re}function ac(R,O,J){let Y=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Et=R.length;Z<Et;Z++){let Bt=R[Z],{object:At,geometry:Nt,group:Jt}=Bt,re=Bt.material;re.allowOverride===!0&&Y!==null&&(re=Y),At.layers.test(J.layers)&&Mm(At,O,J,Nt,re,Jt)}}function Mm(R,O,J,Y,Z,Et){I!==null&&Z.isNodeMaterial&&I.setObject(R,Z),R.onBeforeRender(w,O,J,Y,Z,Et),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,O,J,Y,R,Et),Z.transparent===!0&&Z.side===on&&Z.forceSinglePass===!1?(Z.side=Bn,Z.needsUpdate=!0,w.renderBufferDirect(J,O,Y,Z,R,Et),Z.side=lr,Z.needsUpdate=!0,w.renderBufferDirect(J,O,Y,Z,R,Et),Z.side=on):w.renderBufferDirect(J,O,Y,Z,R,Et),R.onAfterRender(w,O,J,Y,Z,Et)}function bm(R){let O=0;for(let J of R)J.texture!==null&&O++;return O}function Co(R,O,J){O.isScene!==!0&&(O=Yt);let Y=Ot.get(R),Z=T.state.lights,Et=T.state.shadowsArray,Bt=Z.state.version,At=st.getParameters(R,Z.state,Et,O,J,T.state.lightProbeGridArray),Nt=st.getProgramCacheKey(At),Jt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,re),Y.envMapRotation=Y.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",Me),Jt=new Map,Y.programs=Jt,Y.programVariants=new Map);let Le=Jt.get(Nt);if(Le!==void 0){if(Y.currentProgram===Le&&Y.lightsStateVersion===Bt)return Tm(R,At),Le}else At.uniforms=st.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,J,At),R.onBeforeCompile(At,w),Le=st.acquireProgram(At,Nt),Jt.set(Nt,Le),Y.uniforms=At.uniforms;let Wt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=tt.uniform),Tm(R,At),Y.needsLights=By(R),Y.lightsStateVersion=Bt,Y.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.sunLights.value=Z.state.sun,Wt.sunLightShadows.value=Z.state.sunShadow,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Wt.sunShadowCascade.value=Z.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=bm(T.state.lightProbeGridArray),Y.currentProgram=Le,Y.uniformsList=null,Le}function Fy(R,O,J,Y,Z){let Et=Ot.get(R),Bt=Et.currentProgram.id+","+Y+","+Z,At=Et.programVariants.get(Bt);return At===void 0?(At=Co(R,O,J),Et.programVariants.set(Bt,At)):(Et.currentProgram=At,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=Z),At}function wm(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Qa.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Tm(R,O){let J=Ot.get(R);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function zy(R,O,J,Y,Z){O.isScene!==!0&&(O=Yt),$t.resetTextureUnits();let Et=O.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,At=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:De.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Jt=L.get(Y.envMap||Bt,Nt),re=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Le=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Wt=!!J.morphAttributes.position,Ae=!!J.morphAttributes.normal,pn=!!J.morphAttributes.color,je=Ri;Y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(je=w.toneMapping);let Ke=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Zn=Ke!==void 0?Ke.length:0,Ht=Ot.get(Y),oi=T.state.lights;if(mt===!0&&(Ut===!0||R!==N)){let nn=R===N&&Y.id===V;tt.setState(Y,R,nn)}let We=!1,Ir=!1;Y.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==oi.state.version||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Jt||Y.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==tt.numPlanes||Ht.numIntersection!==tt.numIntersection)||Ht.vertexAlphas!==re||Ht.vertexTangents!==Le||Ht.morphTargets!==Wt||Ht.morphNormals!==Ae||Ht.morphColors!==pn||Ht.morphTargetsCount!==Zn||Ht.numLightProbeGrids!==bm(T.state.lightProbeGridArray)?We=!0:(Ht.outputColorSpace!==At||Ht.toneMapping!==je)&&(Ir=!0):(We=!0,Ht.__version=Y.version);let Jn=Ht.currentProgram;(We===!0||Ir===!0)&&(Jn=Ir===!0?Fy(Y,O,Z,At,je):Co(Y,O,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Jn,Ht));let oc=!1,Js=!1,Pr=!1,Be=Jn.getUniforms(),Ln=Ht.uniforms;if(it.useProgram(Jn.program)&&(oc=!0,Js=!0,Pr=!0),Y.id!==V&&(V=Y.id,Js=!0),oc||N!==R){it.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Be.setValue(z,"projectionMatrix",R.projectionMatrix),Be.setValue(z,"viewMatrix",R.matrixWorldInverse);let An=Be.map.cameraPosition;An!==void 0&&An.setValue(z,Qt.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Be.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,Js=!0,Pr=!0)}if(Ht.needsLights&&(oi.state.sunShadowMap.length>0&&Be.setValue(z,"sunShadowMap",oi.state.sunShadowMap,$t),oi.state.directionalShadowMap.length>0&&Be.setValue(z,"directionalShadowMap",oi.state.directionalShadowMap,$t),oi.state.spotShadowMap.length>0&&Be.setValue(z,"spotShadowMap",oi.state.spotShadowMap,$t),oi.state.pointShadowMap.length>0&&Be.setValue(z,"pointShadowMap",oi.state.pointShadowMap,$t)),Z.isSkinnedMesh){Be.setOptional(z,Z,"bindMatrix"),Be.setOptional(z,Z,"bindMatrixInverse");let nn=Z.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Be.setValue(z,"boneTexture",nn.boneTexture,$t))}Z.isBatchedMesh&&(Be.setOptional(z,Z,"batchingTexture"),Be.setValue(z,"batchingTexture",Z._matricesTexture,$t),Be.setOptional(z,Z,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",Z._indirectTexture,$t),Be.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",Z._colorsTexture,$t));let Bi=J.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&U.update(Z,J,Jn),(Js||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,Be.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(Ln.envMapIntensity.value=O.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=Qw()),Js){if(Be.setValue(z,"toneMappingExposure",w.toneMappingExposure),Ht.needsLights&&Oy(Ln,Pr),Et&&Y.fog===!0&&lt.refreshFogUniforms(Ln,Et),lt.refreshMaterialUniforms(Ln,Y,rt,ct,T.state.transmissionRenderTarget[R.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let nn=_,An=0;for(let ss of T.state.lightProbeGridArray)ss.texture!==null&&(nn.textures[An]=ss.texture,nn.min[An]=ss.boundingBox.min,nn.max[An]=ss.boundingBox.max,nn.resolution[An]=ss.resolution,nn.intensity[An]=ss.intensity,An++);for(let ss in nn)nn[ss].length=An;Ln.probesSH.value=nn.textures,Ln.probesMin.value=nn.min,Ln.probesMax.value=nn.max,Ln.probesResolution.value=nn.resolution,Ln.probesIntensity.value=nn.intensity}Qa.upload(z,wm(Ht),Ln,$t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qa.upload(z,wm(Ht),Ln,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Be.setValue(z,"center",Z.center),Be.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Be.setValue(z,"normalMatrix",Z.normalMatrix),Be.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let nn=Y.uniformsGroups;for(let An=0,ss=nn.length;An<ss;An++){let Am=nn[An];Ct.update(Am,Jn),Ct.bind(Am,Jn)}}return Jn}function Oy(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function By(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,O,J){let Y=Ot.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ot.get(R.texture).__webglTexture=O,Ot.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let J=Ot.get(R);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,J=0){$=R,W=O,H=J;let Y=null,Z=!1,Et=!1;if(R){let At=Ot.get(R);if(At.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),B.copy(R.viewport),X.copy(R.scissor),ht=R.scissorTest,it.viewport(B),it.scissor(X),it.setScissorTest(ht),V=-1;return}else if(At.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(At.__hasExternalTextures)$t.rebindTextures(R,Ot.get(R.texture).__webglTexture,Ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let re=R.depthTexture;if(At.__boundDepthTexture!==re){if(re!==null&&Ot.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);let Jt=Ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?Y=Jt[O][J]:Y=Jt[O],Z=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?Y=Ot.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[J]:Y=Jt,B.copy(R.viewport),X.copy(R.scissor),ht=R.scissorTest}else B.copy(vt).multiplyScalar(rt).round(),X.copy(qt).multiplyScalar(rt).round(),ht=ae;if(J!==0&&(Y=P),it.bindFramebuffer(z.FRAMEBUFFER,Y)&&it.drawBuffers(R,Y),it.viewport(B),it.scissor(X),it.setScissorTest(ht),Z){let At=Ot.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,J)}else if(Et){let At=O;for(let Nt=0;Nt<R.textures.length;Nt++){let Jt=Ot.get(R.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Jt.__webglTexture,J,At)}}else if(R!==null&&J!==0){let At=Ot.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,J)}V=-1};function Em(R){let O=Ot.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=xt.textureFormatReadable(R.format),O.__typeReadable=xt.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,J,Y,Z,Et,Bt,At=0){if(!(R&&R.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Jt=it.getBoundFramebuffer(z.READ_FRAMEBUFFER);it.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let re=R.textures[At],Le=re.format,Wt=re.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let Ae=Em(re);if(Ae.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-Y&&J>=0&&J<=R.height-Z&&z.readPixels(O,J,Y,Z,_t.convert(Le),_t.convert(Wt),Et)}finally{it.bindFramebuffer(z.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,O,J,Y,Z,Et,Bt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(O>=0&&O<=R.width-Y&&J>=0&&J<=R.height-Z){let Jt=it.getBoundFramebuffer(z.READ_FRAMEBUFFER);it.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let re=R.textures[At],Le=re.format,Wt=re.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let Ae=Em(re);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pn),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(O,J,Y,Z,_t.convert(Le),_t.convert(Wt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(z.READ_FRAMEBUFFER,Jt);let je=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await tg(z,je,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pn),z.deleteSync(je),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(R.image.width*Y),Et=Math.floor(R.image.height*Y),Bt=O!==null?O.x:0,At=O!==null?O.y:0;$t.setTexture2D(R,0),it.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Bt,At,Z,Et),it.unbindTexture()},this.copyTextureToTexture=function(R,O,J=null,Y=null,Z=0,Et=0){let Bt,At,Nt,Jt,re,Le,Wt,Ae,pn,je=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(J!==null)Bt=J.max.x-J.min.x,At=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Jt=J.min.x,re=J.min.y,Le=J.isBox3?J.min.z:0;else{let Be=Math.pow(2,-Z);Bt=Math.floor(R.width*Be),At=Math.floor(R.height*Be),R.isDataArrayTexture?Nt=je.depth:R.isData3DTexture?Nt=Math.floor(je.depth*Be):Nt=1,Jt=0,re=0,Le=0}Y!==null?(Wt=Y.x,Ae=Y.y,pn=Y.z):(Wt=0,Ae=0,pn=0);let Ke=_t.convert(O.format),Zn=_t.convert(O.type),Ht;O.isData3DTexture?($t.setTexture3D(O,0),Ht=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),Ht=z.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),Ht=z.TEXTURE_2D),it.activeTexture(z.TEXTURE0),it.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),it.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),it.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let oi=it.getParameter(z.UNPACK_ROW_LENGTH),We=it.getParameter(z.UNPACK_IMAGE_HEIGHT),Ir=it.getParameter(z.UNPACK_SKIP_PIXELS),Jn=it.getParameter(z.UNPACK_SKIP_ROWS),oc=it.getParameter(z.UNPACK_SKIP_IMAGES);it.pixelStorei(z.UNPACK_ROW_LENGTH,je.width),it.pixelStorei(z.UNPACK_IMAGE_HEIGHT,je.height),it.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),it.pixelStorei(z.UNPACK_SKIP_ROWS,re),it.pixelStorei(z.UNPACK_SKIP_IMAGES,Le);let Js=R.isDataArrayTexture||R.isData3DTexture,Pr=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let Be=Ot.get(R),Ln=Ot.get(O),Bi=Ot.get(Be.__renderTarget),nn=Ot.get(Ln.__renderTarget);it.bindFramebuffer(z.READ_FRAMEBUFFER,Bi.__webglFramebuffer),it.bindFramebuffer(z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let An=0;An<Nt;An++)Js&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(R).__webglTexture,Z,Le+An),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,Et,pn+An)),z.blitFramebuffer(Jt,re,Jt+Bt,re+At,Wt,Ae,Wt+Bt,Ae+At,z.DEPTH_BUFFER_BIT,z.NEAREST);it.bindFramebuffer(z.READ_FRAMEBUFFER,null),it.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ot.has(R)){let Be=Ot.get(R),Ln=Ot.get(O);it.bindFramebuffer(z.READ_FRAMEBUFFER,D),it.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Bi=0;Bi<Nt;Bi++)Js?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.__webglTexture,Z,Le+Bi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Be.__webglTexture,Z),Pr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ln.__webglTexture,Et,pn+Bi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ln.__webglTexture,Et),Z!==0?z.blitFramebuffer(Jt,re,Jt+Bt,re+At,Wt,Ae,Wt+Bt,Ae+At,z.COLOR_BUFFER_BIT,z.NEAREST):Pr?z.copyTexSubImage3D(Ht,Et,Wt,Ae,pn+Bi,Jt,re,Bt,At):z.copyTexSubImage2D(Ht,Et,Wt,Ae,Jt,re,Bt,At);it.bindFramebuffer(z.READ_FRAMEBUFFER,null),it.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pr?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ht,Et,Wt,Ae,pn,Bt,At,Nt,Ke,Zn,je.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,Et,Wt,Ae,pn,je.width,je.height,Nt,Ke,je.data):z.texSubImage3D(Ht,Et,Wt,Ae,pn,Bt,At,Nt,Ke,Zn,je):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Wt,Ae,Bt,At,Ke,Zn,je.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Wt,Ae,je.width,je.height,Ke,je.data):z.texSubImage2D(z.TEXTURE_2D,Et,Wt,Ae,Bt,At,Ke,Zn,je);it.pixelStorei(z.UNPACK_ROW_LENGTH,oi),it.pixelStorei(z.UNPACK_IMAGE_HEIGHT,We),it.pixelStorei(z.UNPACK_SKIP_PIXELS,Ir),it.pixelStorei(z.UNPACK_SKIP_ROWS,Jn),it.pixelStorei(z.UNPACK_SKIP_IMAGES,oc),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ht),it.unbindTexture()},this.initRenderTarget=function(R){Ot.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,it.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Pu={};Sm(Pu,{DUTIES:()=>ao,GATE:()=>kn,HAUL:()=>fp,MUSTER:()=>Bs,ORDERS:()=>Ep,SLOT:()=>dp,addCart:()=>Cu,assault:()=>lx,assign:()=>Bl,bars:()=>C2,cartFor:()=>mp,dutyDone:()=>Os,fallen:()=>_p,finish:()=>ra,goal:()=>R2,hitCart:()=>pp,inside:()=>so,parley:()=>Tp,settle:()=>yp,shut:()=>gp,siege:()=>wp,startBattle:()=>Iu,stepWar:()=>vp,warUses:()=>Mp,yields:()=>xp});var Vt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),xe=(n,t,e)=>n+(t-n)*e,he=(n,t,e)=>{let i=Vt((e-n)/(t-n));return i*i*(3-2*i)};function jt(n,t=0,e=0){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,873357470);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,1597334677),((i^i>>>15)>>>0)/4294967296}function Qi(n){let t=0;return()=>jt(n,++t,77)}var Gg=n=>n*n*n*(n*(n*6-15)+10);function Gn(n,t){let e=Math.floor(n),i=Math.floor(t),s=Gg(n-e),r=Gg(t-i);return xe(xe(jt(e,i),jt(e+1,i),s),xe(jt(e,i+1),jt(e+1,i+1),s),r)*2-1}function ur(n,t,e=4){let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Gn(n,t),n=n*2.03+17.1,t=t*2.03-9.7,i*=.5;return s}function no(n,t,e=5){let i=.5,s=0,r=1;for(let a=0;a<e;a++){let o=1-Math.abs(Gn(n,t)),l=o*o*r;s+=i*l,r=Vt(l*1.6),n=n*2.07+5.3,t=t*2.07+11.9,i*=.5}return s}var bu=[["garden",19,13,0,0],["garden",-23,-2,.2,0],["wood",-22,12.4,.5,1.3],["block",-19.6,11,0,.5],["line",5,20.6,.1,0],["hay",25.5,18.5,0,1.9],["hay",-28,15,0,1.7],["hay",-25.6,17.4,0,1.5],["stall",-2.5,-15,.15,1.5],["wain",20.5,-2.6,2.2,1.5],["table",13,-10.4,1.57,.3],["table",9,-12.9,3.14,.3],["log",6.9,-6.9,-2.1,0],["log",8.6,-5.5,3.3,0],["log",11.3,-6.4,2.2,0],["bench",12.2,21.9,3.5,0],["bench",-10.7,-24.1,.5,0]],Yf=(n,t)=>[n,t,Math.atan2(9-n,-8-t),"sit"],Vg=[Yf(6.9,-6.9),Yf(8.6,-5.5),Yf(11.3,-6.4),[13.6,-10.9,-1.57,"sit"],[13.6,-9.9,-1.57,"sit"],[8.5,-13.5,0,"sit"],[9.6,-13.5,0,"sit"],[6.2,-9.6,1,"talk"],[7.4,-10.8,-.9,"listen"]],$f=[{name:"Hesta Rook",look:"folk2",day:[[19,10.9,0,"crouch"],[5.4,19.8,.1,"work"],[20.6,15.2,3.1,"crouch"]]},{name:"Ned Coppin",look:"folk",day:[[-19.9,10.2,.3,"work"],[-21,10.9,.5,"work"],[-8,-11.6,2.8,null]]},{name:"Joan Pell",look:"folk2",day:[[-2.3,-16.2,.15,null]]},{name:"Hugh Dray",look:"folk3",day:[[-3.3,-13.2,2.9,"talk"],[19,-4.4,.6,"work"]]},{name:"Sib Alder",look:"folk2",day:[[-2,-13.1,3.6,"listen"],[-22.6,-4.4,.2,"crouch"],[-8.2,-14.9,.2,null]]},{name:"Old Gib",look:"folk",day:[[12.3,21.8,3.5,"sit"]]}],Wg={"Wat Pellow":1,"Ines Carrow":3,"Dunstan Hale":5};function wu(n,t,e,i){let s=o=>[i.x+o[0],i.z+o[1],o[2],o[3]],r=t+(jt(n.seat,7)-.5)*.8;if(n.name in Wg)return r>18&&r<22.5?s(Vg[Wg[n.name]]):void 0;let a=$f[n.seat];if(a)return r>6.4&&r<18?s(a.day[Math.floor((e+n.seat*17)/50)%a.day.length]):r>=18&&r<21.5?s(Vg[[0,2,4,7,8,6][n.seat]]):null}var qg=n=>{let t=Math.cos(n.rot),e=Math.sin(n.rot),i=n.w*.18,s=n.d/2+.75;return{x:n.x+i*t+s*e,z:n.z-i*e+s*t}};var gn=360,bi=288,Pi=2*gn/bi,jr=330,ji=bi+1,Li=n=>30+45*Math.sin(n*.011)+20*Math.sin(n*.027+1),Qr=Li(0),ms={x:Qr,z:0,half:28,w:2.6},dr={x0:50,x1:69,z:238,w:1.5,y:1.1},ii=[{id:"home",name:"Sallow End",x:-200,z:50,r:46,y:8,safe:!0,bell:"the Goodwife"},{id:"quay",name:"Tarry Quay",x:34,z:236,r:26,y:2.6,safe:!0},{id:"bridge",name:"Kettlebridge",x:Qr+46,z:-4,r:20,y:5},{id:"gloam",name:"Hob's Clearing",x:190,z:-40,r:20,y:10,bell:"Old Hob"},{id:"shard",name:"The Widow's Shelf",x:206,z:-226,r:19,y:47,bell:"the Widow"},{id:"fen",name:"The Sunken Chapel",x:222,z:218,r:20,y:1.5,bell:"Drowned Tom"},{id:"reed",name:"Reedgate",x:268,z:118,r:27,y:2.4},{id:"barrow",name:"Lark Barrow",x:-176,z:-226,r:15,y:21}],ye=n=>ii.find(t=>t.id===n),fr=[[[-200,50],[-150,46],[-95,20],[-40,10],[Qr-28,0,4]],[[Qr+28,0,4],[Qr+60,-4],[120,-2],[152,-24],[190,-40]],[[190,-40],[214,-78,13],[188,-118,21],[222,-150,29],[184,-182,38],[206,-226]],[[120,-2,8],[134,50],[122,104],[156,150,1.6],[190,176,1.3],[222,218]],[[156,150,1.6],[205,128,1.8],[268,118]],[[-150,46],[-112,110],[-52,168],[-4,214],[34,236]],[[-200,50],[-206,-20],[-178,-90],[-204,-160],[-176,-226]]],Tu=(n,t)=>1-he(95,165,Math.hypot(n-222,t-222)),Ll=(n,t)=>1-he(70,185,Math.hypot(n-215,t+240)),Dl=(n,t)=>he(-60,-170,t)*(1-he(-60,0,n-Li(t)+20));function Xg(n,t){let e=Tu(n,t),i=Ll(n,t),s=Dl(n,t),r=7.5+ur(n/150,t/150,3)*15+ur(n/36+9,t/36,3)*2.6;r+=s*(9+no(n/120,t/120,3)*14)+i*(12+no(n/92+3,t/92,5)*62),r=Math.max(r,1.8+r*.1),r=xe(r,.55+Gn(n/15,t/15)*1.15+Gn(n/5,t/5)*.28,e);let a=he(290,350,Math.max(Math.abs(n),Math.abs(t))+Gn(n/40,t/40)*12);return r+=a*(16+no(n/150+5,t/150,5)*52),xe(-2.8,r,he(7,26,Math.abs(n-Li(t))))}function jw(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],a=Vt(((n-e[0])*s+(t-e[1])*r)/(s*s+r*r));return[Math.hypot(n-e[0]-s*a,t-e[1]-r*a),a]}function Yg(n=7){for(let N of fr)for(let B of N)B[2]??=ii.find(X=>X.x===B[0]&&X.z===B[1])?.y??Math.max(1.4,Xg(B[0],B[1]));let t=new Float32Array(ji*ji),e=new Float32Array(ji*ji);for(let N=0;N<ji;N++)for(let B=0;B<ji;B++){let X=B*Pi-gn,ht=N*Pi-gn,G=Xg(X,ht),K=99,nt=0;for(let St of ii){let vt=Math.hypot(X-St.x,ht-St.z);vt<St.r*1.7&&(G=xe(St.y+Gn(X/9,ht/9)*.12,G,he(St.r*.85,St.r*1.7,vt)))}let ct=X+Gn(X/11,ht/11)*2.5,rt=ht+Gn(X/11+40,ht/11)*2.5;for(let St of fr)for(let vt=1;vt<St.length;vt++){let[qt,ae]=jw(ct,rt,St[vt-1],St[vt]);qt<K&&(K=qt,nt=xe(St[vt-1][2],St[vt][2],ae*ae*(3-2*ae)))}let gt=he(20,27,Math.abs(X-Li(ht)));G=xe(G,nt,(1-he(3.2,12,K))*gt),t[N*ji+B]=G,e[N*ji+B]=gt>.5?K:99}let i=(N,B,X)=>{let ht=Vt((B+gn)/Pi,0,bi-.001),G=Vt((X+gn)/Pi,0,bi-.001),K=ht|0,nt=G|0,ct=ht-K,rt=G-nt,gt=nt*ji+K,St=N[gt],vt=N[gt+1],qt=N[gt+ji],ae=N[gt+ji+1];return ct+rt<1?St+(vt-St)*ct+(qt-St)*rt:ae+(qt-ae)*(1-ct)+(vt-ae)*(1-rt)},s=(N,B)=>i(t,N,B),r=(N,B)=>i(e,N,B),a=(N,B)=>Math.abs(B-ms.z)<ms.w&&Math.abs(N-Qr)<ms.half+1?4+1.5*Math.max(0,1-((N-Qr)/ms.half)**2):-99,o=(N,B)=>N>dr.x0&&N<dr.x1&&Math.abs(B-dr.z)<dr.w?dr.y:-99,l=(N,B)=>Math.max(s(N,B),a(N,B),o(N,B)),c=(N,B)=>Math.hypot(s(N+1.2,B)-s(N-1.2,B),s(N,B+1.2)-s(N,B-1.2))/2.4,h=Qi(n),u=[],d=[],f=[],g=[],y=[],m=[],p=new Map,v=(N,B,X)=>ii.some(ht=>Math.hypot(N-ht.x,B-ht.z)<ht.r*X),M=[[-142,88,40,34,.3],[-262,104,44,36,-.2],[-258,-2,36,40,.1],[-120,-12,44,26,-.25],[-196,126,46,30,.05]],_=(N,B)=>M.some(([X,ht,G,K,nt])=>{let ct=N-X,rt=B-ht;return Math.abs(ct*Math.cos(nt)+rt*Math.sin(nt))<G/2&&Math.abs(rt*Math.cos(nt)-ct*Math.sin(nt))<K/2}),S=new Set;for(let N=0;N<11e3;N++){let B=(h()*2-1)*345,X=(h()*2-1)*345,ht=h(),G=s(B,X),K=Tu(B,X),nt=Ll(B,X),ct=Dl(B,X),rt=B>Li(X)+15,gt=Gn(B/28+50,X/28)*.5+.5,St=rt?.55+.5*gt:.03+.3*gt**4;if(St=xe(St,.05+.1*gt,ct),St=xe(St,.3*gt,nt),St=xe(St,.14,K),ht>St||G<.5||G>52||r(B,X)<4.5||v(B,X,1.02)||c(B,X)>.85||_(B,X))continue;let vt=Math.round(B/2.8)+","+Math.round(X/2.8);if(S.has(vt))continue;S.add(vt);let qt=K>.45?2:nt>.25||G>20||rt&&Gn(B/60,X/60+7)>.12?0:1;u.push({x:B,z:X,y:G,s:.8+h()*.6,a:h()*6.28,type:qt,r:qt===1?.42:.32})}for(let N=0;N<1500;N++){let B=(h()*2-1)*345,X=(h()*2-1)*345,ht=Ll(B,X)+Dl(B,X)*.4,G=s(B,X);if(h()>.05+ht*.7||G<-1||r(B,X)<5||v(B,X,1))continue;let K=.4+h()**3*2.4;d.push({x:B,z:X,y:G,s:K,a:h()*6.28,r:K*.8})}for(let N=0;N<900&&g.length<90;N++){let B=(h()*2-1)*320,X=(h()*2-1)*320;s(B,X)>.5&&c(B,X)<.5&&r(B,X)>2&&r(B,X)<45&&!_(B,X)&&g.push({x:B,z:X,y:s(B,X),on:!0})}let T=(N,B,X,ht,G,K,nt)=>f.push({type:N,x:B,z:X,w:ht,d:G,rot:K,h:nt,y:s(B,X),seed:jt(B,X)}),x=(N,B,X,ht,G,K)=>{for(let[nt,ct,rt=1]of X){let gt=nt*Math.PI/180;T(B,N.x+Math.cos(gt)*ct,N.z+Math.sin(gt)*ct,ht*rt,G,-gt+Math.PI/2+(B==="house"?Math.PI:0),K)}},E=ye("home"),b=ye("quay"),w=ye("bridge"),C=ye("gloam"),I=ye("shard"),P=ye("fen"),D=ye("barrow");x(E,"house",[[14,31],[62,29,1.2],[96,31],[132,28],[168,32,1.25],[206,30],[244,31,1.1],[306,29],[330,38]],8,6,3),x(b,"house",[[70,17],[115,19,1.15],[165,18],[310,17]],7,5.4,2.8),x(w,"wall",[[28,15,1.2],[60,16],[110,15,.7],[200,13,.6],[246,15],[290,15,1.3],[326,16]],7,1.1,3.2),T("tower",w.x+4,w.z-19,5,5,.2,7),T("tower",w.x-2,w.z+19,5,5,-.1,4.5),x(I,"wall",[[40,13],[150,13],[320,13,.8]],6,1,2.4),x(P,"wall",[[20,12],[75,12,1.2],[140,12,.8],[265,12],[320,12,1.1]],7,1,4.2),x(C,"tent",[[25,12],[75,13],[320,12],[255,13]],3.4,3.8,2.2);{let N=ye("reed");x(N,"pale",Array.from({length:24},(B,X)=>[X*15+6,21]).filter(([B])=>Math.abs(B-173.5)>10),5.7,.5,4.3),x(N,"hut",[[20,12],[80,13],[290,13]],5,4,2.3)}x(D,"stone",Array.from({length:9},(N,B)=>[B*40+12,11]),1.5,.8,3.4);for(let[N,B,X]of[[C,5,6],[E,9,-8],[b,2,3],[w,3,2],[I,6,5],[ye("reed"),-4,5]])y.push({x:N.x+B,z:N.z+X,y:s(N.x+B,N.z+X)});let F=[{id:0,x:w.x+5,z:w.z-13.5,loot:{weapon:"spear",coin:14}},{id:1,x:D.x,z:D.z,loot:{weapon:"longsword",coin:30}},{id:2,x:C.x+11,z:C.z-2,loot:{arrows:14,coin:35,salve:1}},{id:3,x:I.x-9,z:I.z-3,loot:{weapon:"crossbow",bolts:12,coin:30}},{id:4,x:P.x+7,z:P.z+5,loot:{salve:3,coin:60}},{id:5,x:168,z:96,loot:{coin:40,stone:2,bolts:6}},{id:6,x:-262,z:-120,loot:{coin:25,arrows:10,salve:1}}].map(N=>({...N,y:l(N.x,N.z),open:!1})),W=ii.filter(N=>N.bell).map(N=>({id:N.id,name:N.bell,x:N.x,z:N.z,y:s(N.x,N.z),rung:N.id==="home"})),H=(N,B,X,ht)=>{let G=[N,B,X,ht],K=X+1;for(let nt=Math.floor((N-K)/8);nt<=Math.floor((N+K)/8);nt++)for(let ct=Math.floor((B-K)/8);ct<=Math.floor((B+K)/8);ct++){let rt=nt*1e3+ct;p.has(rt)?p.get(rt).push(G):p.set(rt,[G])}};for(let[,N,B,,X]of bu)X&&H(E.x+N,E.z+B,X);for(let N of u)H(N.x,N.z,N.r);for(let N of d)N.s>.6&&H(N.x,N.z,N.r);for(let N of y)H(N.x,N.z,.7);for(let N of F)H(N.x,N.z,.5);for(let N of W)for(let[B,X]of[[-1,-1],[1,-1],[-1,1],[1,1]])H(N.x+B*1.5,N.z+X*1.5,.38);return{H:t,height:s,ground:l,slope:c,roadDist:r,field:_,trees:u,rocks:d,boxes:f,herbs:g,fires:y,chests:F,bells:W,push:(N,B)=>{for(let[X,ht,G]of p.get(Math.floor(N.x/8)*1e3+Math.floor(N.z/8))??[]){let K=N.x-X,nt=N.z-ht,ct=Math.hypot(K,nt),rt=G+B;ct<rt&&ct>1e-4&&(N.x=X+K/ct*rt,N.z=ht+nt/ct*rt)}for(let X of f){let ht=N.x-X.x,G=N.z-X.z;if(ht*ht+G*G>120)continue;let K=Math.cos(X.rot),nt=Math.sin(X.rot),ct=ht*K-G*nt,rt=ht*nt+G*K,gt=X.w/2+B-Math.abs(ct),St=X.d/2+B-Math.abs(rt);gt<=0||St<=0||(gt<St?ct+=Math.sign(ct||1)*gt:rt+=Math.sign(rt||1)*St,N.x=X.x+ct*K+rt*nt,N.z=X.z-ct*nt+rt*K)}},inBox:(N,B,X,ht=0)=>f.some(G=>{let K=N-G.x,nt=X-G.z;if(K*K+nt*nt>120||B>G.y+G.h+ht)return!1;let ct=Math.cos(G.rot),rt=Math.sin(G.rot);return Math.abs(K*ct-nt*rt)<G.w/2+ht&&Math.abs(K*rt+nt*ct)<G.d/2+ht})}}var Zf={hearth:"Hearthfold",moor:"Larkmoor",wend:"The Saltwend",gloam:"Gloamwood",shard:"Shardfell",fen:"The Drowned Fen"};function Nl(n,t){return Tu(n,t)>.45?"fen":Ll(n,t)>.35?"shard":Math.abs(n-Li(t))<32?"wend":n>Li(t)?"gloam":Dl(n,t)>.5?"moor":"hearth"}var $g=(n,t)=>({fen:Tu(n,t),mount:Ll(n,t),moor:Dl(n,t),east:he(10,40,n-Li(t))});var up={};Sm(up,{ARMOR:()=>mr,ARSENAL:()=>na,DUTIES:()=>ao,KINDS:()=>Au,LEFT:()=>Eu,MIRROR:()=>Ol,RANKS:()=>Vn,RIGHT:()=>zl,SKILLS:()=>ro,THRUST:()=>zs,UP:()=>ea,WEAPONS:()=>Ni,angDiff:()=>dn,assign:()=>Bl,bellsWon:()=>ki,canPromote:()=>op,encounter:()=>Qf,enlist:()=>lp,facing:()=>ia,foesNear:()=>Di,followers:()=>xs,gain:()=>Re,hostile:()=>ts,inFight:()=>gs,lv:()=>$e,newGame:()=>Su,nextRank:()=>sa,night:()=>sp,parryWindow:()=>jg,post:()=>np,rand:()=>ne,relost:()=>tp,report:()=>ap,retry:()=>cp,saveOf:()=>ip,say:()=>me,sleep:()=>Ru,spawn:()=>tn,standing:()=>en,steed:()=>pr,step:()=>hp,strikeDamage:()=>io,take:()=>Kf,unseat:()=>rp,weaponOf:()=>Tn,xpNeed:()=>kl});var ea=0,zl=1,Eu=2,zs=3,Ol=[0,2,1,3],dn=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),un=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),wi=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),Ni={sword:{name:"Arming sword",skill:"sword",dmg:25,reach:1.75,spd:1.12,cost:13,pen:.12,thrust:.36,guard:1,shield:!0,price:40},longsword:{name:"Longsword",skill:"sword",dmg:34,reach:2.1,spd:1,cost:17,pen:.18,thrust:.3,guard:1.15,price:110},spear:{name:"Spear",skill:"pole",dmg:27,reach:2.75,spd:.95,cost:14,pen:.3,thrust:.32,guard:.8,price:60},axe:{name:"War axe",skill:"pole",dmg:36,reach:1.7,spd:.84,cost:20,pen:.5,thrust:0,guard:.75,price:75},bow:{name:"Hunting bow",skill:"bow",dmg:44,ammo:"arrows",speed:46,draw:.95,pen:.3,price:50},crossbow:{name:"Crossbow",skill:"bow",dmg:68,ammo:"bolts",speed:62,draw:.25,reload:2.8,pen:.78,price:140},sickle:{name:"Reed sickle",skill:"sword",dmg:21,reach:1.55,spd:1.05,cost:12,pen:.1,thrust:.1,guard:.6},lance:{name:"Eel lance",skill:"pole",dmg:24,reach:2.8,spd:.9,cost:14,pen:.35,thrust:.25,guard:.8},maul:{name:"Anchor maul",skill:"pole",dmg:38,reach:1.9,spd:.7,cost:20,pen:.6,thrust:0,guard:1},mast:{name:"Broken mast",skill:"pole",dmg:52,reach:3.5,spd:.68,cost:16,pen:.6,thrust:0,guard:1.4}},na=["sword","longsword","spear","axe","bow","crossbow"],mr=[{name:"Padded coat",v:.15},{name:"Mail shirt",v:.34,price:120},{name:"Coat of plates",v:.5,price:260}],ro={sword:"Swordsmanship",bow:"Archery",pole:"Polearms and axes",athl:"Athletics",ride:"Riding",surv:"Survival",speech:"Speech",lead:"Leadership",stealth:"Stealth"},kl=n=>12+n*3,Vn=[{name:"Recruit",pay:6,men:0},{name:"Watchman",pay:10,men:1,duties:2,standing:10,bells:0},{name:"Corporal",pay:15,men:2,duties:5,standing:25,bells:1},{name:"Sergeant",pay:24,men:4,duties:9,standing:45,bells:2},{name:"Lieutenant",pay:38,men:6,duties:15,standing:70,bells:3,story:3},{name:"Captain",pay:60,men:8,duties:25,standing:100,bells:3,story:6}],Au={watchman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"spear",block:.45,wind:.55,cd:1.5,spd:4.5},swordsman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"sword",shield:!0,block:.55,wind:.5,cd:1.5,spd:4.5},archer:{name:"Archer",side:"watch",hp:72,armor:.2,w:"bow",block:0,wind:1.1,cd:1.9,spd:4.5},militia:{name:"Villager in arms",side:"watch",hp:62,armor:.05,w:"spear",block:.25,wind:.7,cd:1.9,spd:4.3},captive:{name:"Prisoner",side:"watch",hp:60,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4,meek:!0},folk:{name:"Villager",side:"watch",hp:40,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4.2,meek:!0},cutthroat:{name:"Outlaw",side:"outlaw",hp:62,armor:.1,w:"axe",block:.2,wind:.66,cd:1.7,spd:4.6,coin:9},deserter:{name:"Deserter",side:"outlaw",hp:78,armor:.3,w:"sword",shield:!0,block:.5,wind:.58,cd:1.5,spd:4.5,coin:14},poacher:{name:"Poacher",side:"outlaw",hp:48,armor:.05,w:"bow",block:0,wind:1.25,cd:2.2,spd:4.4,coin:8},annick:{name:"Red Annick",side:"outlaw",hp:150,armor:.42,w:"longsword",block:.6,wind:.5,cd:1.1,spd:4.7,coin:70,poise:1},rider:{name:"Horse thief",side:"outlaw",hp:74,armor:.22,w:"sword",block:.2,wind:.5,cd:.9,spd:4.6,coin:18,horse:!0},scout:{name:"Gleaner scout",side:"host",hp:42,armor:0,w:"sickle",block:.15,wind:.55,cd:1.4,spd:5.5,coin:6,horn:!0},gleaner:{name:"Gleaner",side:"host",hp:56,armor:.05,w:"sickle",block:.2,wind:.55,cd:.95,spd:5,coin:5},lancer:{name:"Eel lancer",side:"host",hp:74,armor:.22,w:"lance",block:.35,wind:.7,cd:1.7,spd:4,coin:10,rank:!0},shellback:{name:"Shellback",side:"host",hp:105,armor:.82,w:"maul",block:.1,wind:.85,cd:2,spd:3.3,coin:20,poise:1},hulk:{name:"Silt hulk",side:"host",hp:300,armor:.5,w:"mast",block:0,wind:1.05,cd:1.5,spd:3.5,coin:90,poise:2,size:1.65},ebb:{name:"Mother Ebb",side:"host",hp:230,armor:.5,w:"longsword",block:.6,wind:.5,cd:1,spd:4.5,coin:0,poise:1},hart:{name:"Hart",side:"wild",hp:36,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:9,meek:!0,beast:!0}},Jg={gloam:[["cutthroat",6,6],["deserter",-5,5],["poacher",-8,-6],["annick",1,5]],shard:[["shellback",4,4],["gleaner",-6,3],["shellback",-4,-6]],fen:[["lancer",7,-2],["lancer",7,2],["gleaner",-6,6],["hulk",0,5]]},t2=["lancer","shellback","gleaner","gleaner"],jf=["Tam Birch","Alys Venn","Corin Shaw","Nell Harrow","Hob Lister","Edda Marsh","Piers Cotter","Joan Thrale","Perrin Oake","Sabra Flint","Colm Rudd","Hesper Lyle","Jory Teague","Bettany Crake","Anselm Roe"],ne=n=>jt(n.seed,++n.rn,5),Kg=(n,t)=>t[Math.floor(ne(n)*t.length)],$e=(n,t)=>n.skill[t].lv;function Re(n,t,e){let i=n.skill[t];if(!(i.lv>=100))for(i.xp+=e;i.xp>=kl(i.lv)&&i.lv<100;)i.xp-=kl(i.lv),i.lv++,n.ev.push({t:"skill",k:t,lv:i.lv})}var me=(n,t,e="")=>n.ev.push({t:"say",text:t,kind:e}),en=(n,t)=>{n.standing=Vt(n.standing+t,-50,200)};function tn(n,t,e,i,s={}){let r=Au[t],a={x:e,z:i};n.W.push(a,.4);let o={id:++n.ids,kind:t,k:r,side:r.side,name:r.name,x:a.x,z:a.z,y:n.W.ground(a.x,a.z),yaw:ne(n)*6.28,v:0,hp:r.hp,max:r.hp,st:100,armor:r.armor,w:r.w,shield:!!r.shield,size:r.size??1,home:{x:a.x,z:a.z},act:null,guard:!1,gdir:0,gT:-9,gOff:-9,cd:.5+ne(n),notice:0,aware:!1,orbit:ne(n)<.5?-1:1,stT:0,poiseT:0,think:0,mount:!!r.horse,...s};return r.horse&&(o.horse={x:o.x,z:o.z,y:o.y,yaw:o.yaw,v:0}),n.f.push(o),o}var Jf=n=>Kg(n,jf.filter(t=>!n.fallen.includes(t)&&!n.f.some(e=>e.name===t)))??"Watchman",tp=(n,t)=>{n.met["lost_"+t]=1,ep(n,t)};function ep(n,t){let e=ye(t);for(let[i,s,r]of n.met["lost_"+t]||t==="gloam"&&n.met.annick?t2.map((a,o)=>[a,o*4-6,o%2?5:-5]):Jg[t])tn(n,i,e.x+s,e.z+r,{site:t})}function Su(n,t=1,e=null){let i={W:n,seed:t,rn:0,ids:0,time:0,clock:8.2,day:1,f:[],shots:[],ev:[],talk:null,lock:0,encT:40,near:null,skill:{},standing:0,rank:0,duties:0,owed:0,offences:0,duty:null,bonds:{},met:{},kills:0,story:0,safeT:0,hornT:0,over:0,killer:null,carts:[],gate:{hp:100},battle:null,blowT:0,same:0,alarm:null,order:null,vet:{},fallen:[]};for(let r in ro)i.skill[r]={lv:5,xp:0};i.bag={coin:12,salve:2,stone:1,arrows:16,bolts:0,meat:0},i.arms={sword:1,bow:1},i.armorLv=0;for(let r of n.bells)r.rung=r.id==="home";for(let r of n.chests)r.open=!1;for(let r of n.herbs)r.on=!0;e&&i2(i,e);let s=ye("home");return i.p=tn(i,"swordsman",s.x+4,s.z+7,{name:"You",you:!0,hp:100,max:100,w:i.arms.sword?"sword":Object.keys(i.arms)[0],yaw:2.6,armor:mr[i.armorLv].v,pitch:0,mount:!1}),i.safe={x:i.p.x,z:i.p.z},i.horse={x:s.x+14,z:s.z+1,y:8,yaw:1,v:0,come:!1},n2(i),yp(i),i.seenDay=i.day,i.story===2&&(i.story=1),i}var e2=[["captain","Captain Ysolde Marrin","home",4,-6,"swordsman"],["mate","Wat Pellow","home",11,-6,"watchman"],["mate","Ines Carrow","home",9,-11,"swordsman"],["mate","Dunstan Hale","home",7,-9,"watchman"],["smith","Osk the smith","home",-10,9,"folk"],["elder","Maud Tarrow","home",-6,-5,"folk"],["trader","Bram Sallow","quay",5,1,"folk"],["folk","Ferryman","quay",-6,6,"folk"]];function n2(n){for(let[e,i,s,r,a,o]of e2){let l=ye(s);tn(n,o,l.x+r,l.z+a,{role:e,name:i,named:!0})}let t=n.W.boxes.filter(e=>e.type==="house"&&un(e,ye("home"))<50).map(qg);n.indoors=[],$f.forEach((e,i)=>{let s=t[i%t.length],r=wu({name:e.name,seat:i},n.clock,0,ye("home"));tn(n,"folk",r?r[0]:s.x,r?r[1]:s.z,{role:"folk",name:e.name,look:e.look,named:!0,seat:i,door:s})});for(let e of n.W.bells)e.rung?e.id!=="home"&&np(n,e.id):ep(n,e.id);for(let e=0;e<12;e++){let i=-300+ne(n)*580,s=-280+ne(n)*560;n.W.height(i,s)>.8&&!ii.some(r=>Math.hypot(r.x-i,r.z-s)<r.r+15)&&tn(n,"hart",i,s)}}var np=(n,t)=>{let e=ye(t);tn(n,"watchman",e.x+4,e.z+4,{role:"patrol",name:Jf(n),keep:!0}),tn(n,"swordsman",e.x-4,e.z+3,{role:"patrol",name:Jf(n),keep:!0})},ip=n=>JSON.stringify({v:1,skill:n.skill,bag:n.bag,arms:n.arms,armorLv:n.armorLv,standing:n.standing,rank:n.rank,duties:n.duties,owed:n.owed,offences:n.offences,bonds:n.bonds,met:n.met,kills:n.kills,story:n.story,vet:n.vet,fallen:n.fallen,lastRaid:n.lastRaid??0,clock:n.clock,day:n.day,bells:n.W.bells.filter(t=>t.rung).map(t=>t.id),chests:n.W.chests.filter(t=>t.open).map(t=>t.id)});function i2(n,t){let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object"||e.v!==1)return;let i=(a,o,l,c)=>Number.isFinite(a)?Vt(a,o,l):c,s=(a,o,l,c)=>Math.floor(i(a,o,l,c));for(let a in ro)n.skill[a]={lv:s(e.skill?.[a]?.lv,1,100,5),xp:i(e.skill?.[a]?.xp,0,400,0)};for(let a in n.bag)n.bag[a]=s(e.bag?.[a],0,99999,n.bag[a]);let r={};for(let a of na)Number.isFinite(e.arms?.[a])&&(r[a]=Vt(e.arms[a],0,1));r.sword!==void 0&&(n.arms=r),n.armorLv=s(e.armorLv,0,mr.length-1,0),n.rank=s(e.rank,0,Vn.length-1,0),n.standing=i(e.standing,-50,200,0),n.day=s(e.day,1,1e6,1),n.clock=i(e.clock,0,23.99,8);for(let a of["duties","owed","offences","kills","story"])n[a]=s(e[a],0,1e6,0);Array.isArray(e.fallen)&&(n.fallen=e.fallen.filter(a=>jf.includes(a)).slice(0,60)),n.lastRaid=s(e.lastRaid,0,1e6,0);for(let a of["bonds","met","vet"])if(e[a]&&typeof e[a]=="object")for(let[o,l]of Object.entries(e[a]).slice(0,50))Number.isFinite(l)&&(n[a][o]=l);for(let a of n.W.bells)Array.isArray(e.bells)&&e.bells.includes(a.id)&&(a.rung=!0);for(let a of n.W.chests)a.open=Array.isArray(e.chests)&&e.chests.includes(a.id)}var sp=n=>{let t=n.clock;return t<5||t>20.5?1:t<7?(7-t)/2:t>18.5?(t-18.5)/2:0},ts=(n,t)=>n.side!==t.side&&n.side!=="wild"&&t.side!=="wild"&&!n.truce&&!t.truce,ln=n=>n.hp>0,Di=(n,t,e=n.p)=>n.f.filter(i=>ln(i)&&ts(i,n.p)&&un(i,e)<t),gs=n=>n.f.some(t=>ln(t)&&t.aware&&ts(t,n.p)&&un(t,n.p)<45),Tn=n=>Ni[n.w],s2=(n,t)=>t.you?n.arms[t.w]??1:1,ta=(n,t,e)=>{if(t.you&&n.arms[t.w]!==void 0){let i=n.arms[t.w];n.arms[t.w]=Math.max(0,i-e),i>.25&&n.arms[t.w]<=.25&&me(n,`Your ${Ni[t.w].name.toLowerCase()} is badly worn. Use a whetstone.`,"warn")}},Ul=(n,t)=>{n.st=Math.max(0,n.st-t),n.stT=.55},ia=n=>n.mount?n.ay??n.yaw:n.yaw,pr=(n,t)=>t.you?n.horse:t.horse;function io({dmg:n,pen:t,armor:e,mult:i=1}){return n*i*(1-e*(1-Math.min(1,t)))}function Fl(n,t,e,i,s,r){if(e.hp-=i,n.ev.push({t:"hit",x:e.x,y:e.y+1.2*e.size,z:e.z,n:i,glance:!r,id:e.id,by:t?.id,you:e.you,host:e.side==="host"}),t&&t.side!==e.side&&ln(e)&&(e.aware=!0,e.truce=!1,e.foe=t.id,Qg(n,e)),t?.you&&e.side==="watch"&&a2(n,e),e.named&&e.side==="watch"&&(e.hp=Math.max(e.hp,6)),xp(n,t,e)){e.act=null,e.guard=!1;return}if(e.hp<=0)return o2(n,t,e);if(e.mount){e.you&&Re(n,"ride",4),i>15+(e.you?$e(n,"ride")*.2:0)&&rp(n,e);return}let a=e.k.poise??0;n.time>e.poiseT&&(a===0||i>(a===1?24:60))&&!(e.you&&e.act?.k==="strike")&&(e.act={k:"stag",t:0,d:e.you?.3:.42,dir:s},e.poiseT=n.time+1.1,e.guard=!1)}function rp(n,t){let e=pr(n,t);t.mount&&(t.mount=!1,Object.assign(e,{x:t.x+Math.sin(t.yaw)*1.5,z:t.z+Math.cos(t.yaw)*1.5,yaw:t.yaw,v:0,bolt:t.you?1.2:5}),t.guard=!1,t.act={k:"stag",t:0,d:1.15},t.poiseT=n.time+1.4,n.ev.push({t:"fall",x:t.x,y:t.y,z:t.z,you:t.you}),t.you&&me(n,"You are thrown from the saddle.","warn"))}function r2(n,t,e,i){let s=Math.sin(t.yaw),r=Math.cos(t.yaw);for(let a of n.f){if(a===t||!ln(a)||!ts(t,a)||a.mount||n.time<(a.trT??0))continue;let o=a.x-t.x,l=a.z-t.z,c=o*s+l*r,h=Math.abs(o*r-l*s);if(Tn(a).skill==="pole"&&Tn(a).reach>2.5&&a.aware&&!["stag","rec","strike"].includes(a.act?.k)&&Math.abs(dn(wi(a,t),a.yaw))<.6&&c>0&&c<3&&h<.9){a.trT=n.time+2,e.v=0,n.ev.push({t:"rear",x:t.x,y:t.y,z:t.z}),Fl(n,a,t,io({dmg:30,pen:.5,armor:t.armor}),zs,!0),ln(t)&&rp(n,t),t.you&&me(n,"Braced spears stop a horse. Take them from the side.","tip");return}if(c<-.3||c>1.7||h>.85||a.size>1.3){a.size>1.3&&c>0&&c<2&&h<1.3&&(e.v*=.5);continue}a.trT=n.time+1.2;let f=e.v*1.9;e.v*=.74,Fl(n,t,a,io({dmg:f,pen:.6,armor:a.armor}),zs,!0),ln(a)&&(a.act={k:"stag",t:0,d:1.3},a.guard=!1,a.x+=r*.7*Math.sign(o*r-l*s||1),a.z-=s*.7*Math.sign(o*r-l*s||1)),t.you&&Re(n,"ride",9),n.ev.push({t:"trample",x:a.x,y:a.y,z:a.z})}}function a2(n,t){n.time<(n.offT??0)||(n.offT=n.time+4,n.offences++,en(n,-12),me(n,`You struck ${t.name}. Captain Marrin will hear of this.`,"warn"))}function o2(n,t,e){if(e.hp=0,e.act={k:"dead",t:0},e.guard=!1,e.mount&&(Object.assign(pr(n,e),{v:0,bolt:e.you?0:5}),e.mount=!1),n.ev.push({t:"die",x:e.x,y:e.y,z:e.z,id:e.id,kind:e.kind}),e.you){n.over=n.time,n.killer=t?{name:t.name,left:t.hp/t.max,others:Di(n,40).length}:null,e.mount=!1;return}(e.side==="host"||e.side==="outlaw")&&(e.loot={coin:Math.round((e.k.coin??0)*(.6+ne(n)*.8))},e.w==="axe"&&n.arms.axe===void 0&&(e.loot.weapon="axe"),e.w==="bow"&&(e.loot.arrows=6),ne(n)<.18&&(e.loot.stone=1),ne(n)<.15&&(e.loot.salve=1),ne(n)<.05&&(e.loot.coin+=40)),e.kind==="hart"&&(e.loot={meat:1+Math.floor($e(n,"surv")/30)}),t&&(t.you||t.follow)&&ts(e,n.p)&&(n.kills++,en(n,e.k.poise?2:.5),t.follow&&(Re(n,"lead",5),n.vet[t.name]=(n.vet[t.name]??0)+1)),e.kind==="annick"&&e.side==="outlaw"&&(n.met.annick=2),e.kind==="ebb"&&n.story===5&&ra(n,2),(n.duty?.target===e.id||n.duty?.targets?.includes(e.id)&&n.duty.targets.every(i=>!ln(n.f.find(s=>s.id===i)??{hp:0})))&&Os(n),e.follow&&e.named!==!0&&(jf.includes(e.name)&&n.fallen.push(e.name),en(n,-2),me(n,`${e.name} has fallen.`,"warn"))}function Qg(n,t){for(let e of n.f)e!==t&&ln(e)&&e.side===t.side&&!e.aware&&!e.you&&un(e,t)<20&&(e.aware=!0,e.notice=1,e.truce=!1)}function l2(n,t,e){let i=Tn(t),s=e.dir===zs,r=ia(t),a=(t.mount?.5:0)+i.reach*(t.size>1?1.1:1)+(s?.35:0)+.35,o=s?.3:e.dir===ea?.5:.95,l=0,c=n.f.filter(h=>h!==t&&ln(h)&&!(h.side===t.side&&!(t.you&&un(h,t)<1.5&&Math.abs(dn(wi(t,h),r))<.25&&!h.follow))&&un(t,h)<a+.3*(h.size-1)&&Math.abs(dn(wi(t,h),r))<o+(t.mount?.35:0)&&Math.abs(h.y-t.y)<2.2&&!(h.truce&&!t.you)).sort((h,u)=>un(t,h)-un(t,u));for(let h of c)if(l>=(s||e.dir===ea?1:2)||(l++,c2(n,t,h,e,i)))break;if(!l&&pp(n,t,i,a)&&(l=1,t.you&&ta(n,t,.01)),!l&&t.you){let h=Math.min(a,1.6),u=t.x+Math.sin(r)*h,d=t.z+Math.cos(r)*h;n.W.inBox(u,t.y+1,d)&&(n.ev.push({t:"clank",x:u,y:t.y+1.2,z:d}),ta(n,t,.01))}}var jg=(n,t)=>.24+(t.you?$e(n,Tn(t).skill)*.0012:0);function c2(n,t,e,i,s){if(e.act?.k==="dodge"&&e.act.t<.28)return e.you&&Re(n,"athl",3),!1;let r=Math.abs(dn(wi(e,t),ia(e)))<1.15,a=e.gdir===Ol[i.dir],o=t.you?1+$e(n,s.skill)*.006:1,l=t.you&&!e.aware&&!e.follow&&e.side!=="watch"?2.6+$e(n,"stealth")*.01:1,c=.45+.55*s2(n,t),h=t.st<=1?.6:1,u=e.act?.k==="stag"&&e.act.parried?1.35:1,d=t.mount?1+Math.max(0,pr(n,t).v-3)*(i.dir===zs&&s.skill==="pole"?.12:.06):1,f=o*(1+.5*(i.charge??0))*l*c*h*u*d*(i.dir===ea?1.15:i.dir===zs?.95:1),g=s.pen+(i.dir===zs?s.thrust:0),y=Tn(e),m=e.shield&&(!e.you||y.shield),p={x:(t.x+e.x)/2,y:e.y+1.35,z:(t.z+e.z)/2};if(e.guard&&r&&!y.ammo){let S=n.time-e.gT,T=y.skill;if(S<jg(n,e)&&e.gOk&&(a||m)&&t.size<1.5)return t.act={k:"stag",t:0,d:t.k.poise?.75:1.05,parried:!0},Ul(t,22),e.st=Math.min(100,e.st+14),e.cd=Math.min(e.cd,.15),ta(n,e,.003),e.you&&Re(n,T,9),n.ev.push({t:"parry",...p,you:e.you,by:t.id}),!0;let x=(a?1:m?1.45:9)/(m?1.5:y.guard);if(x<5){let E=s.dmg*f*.85*x*(e.you?1-$e(n,T)*.003:1);return Ul(e,E),ta(n,e,.008),ta(n,t,.006),e.you&&Re(n,T,3),n.ev.push({t:"block",...p,you:e.you}),e.st>0?(t.you?(e.cd=Math.min(e.cd,.1),n.blowT=0,n.same>1&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,me(n,"They have read that cut. Strike from another side.","tip"))):t.cd+=.15,!0):(e.guard=!1,e.act={k:"stag",t:0,d:.95},n.ev.push({t:"break",...p}),Fl(n,t,e,io({dmg:s.dmg,pen:g,armor:e.armor,mult:f*.55}),i.dir,!0),!0)}}let v=s.dmg*f,M=io({dmg:s.dmg,pen:g,armor:e.armor,mult:f}),_=M>v*.5;return ta(n,t,.005+e.armor*.014),t.you&&ts(t,e)&&(Re(n,s.skill,_?6:3),t.mount&&Re(n,"ride",6)),l>1&&Re(n,"stealth",14),!_&&t.you&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,me(n,"Your blade skids off the plate. Thrust, or use an axe or crossbow.","tip")),Fl(n,t,e,M,i.dir,_),!1}function h2(n,t,e,i,s){let r=Tn(t),a=r.speed*(.45+.55*s),o=t.you?.03*(1-$e(n,"bow")/110)*(t.mount?3-$e(n,"ride")*.018:t.v>1?2:1)*(1.6-s*.6):.032,l=e+(ne(n)-.5)*2*o,c=i+(ne(n)-.5)*2*o;n.shots.push({id:++n.ids,by:t.id,w:t.w,x:t.x-Math.cos(e)*.12,y:t.y+(t.mount?2.3:1.5),z:t.z+Math.sin(e)*.12,vx:Math.sin(l)*Math.cos(c)*a,vy:Math.sin(c)*a,vz:Math.cos(l)*Math.cos(c)*a,t:0,charge:s}),n.ev.push({t:"loose",x:t.x,y:t.y,z:t.z,w:t.w}),ta(n,t,.006)}function u2(n,t){for(let e of n.shots)if(e.t+=t,!e.stuck)for(let i=0;i<4&&!e.stuck;i++){let s=t/4;if(e.vy-=9.8*s,e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s,n.gate.hp>0&&so(e)!==(e.in??=so(e))&&e.y<n.W.height(e.x,e.z)+4.3){e.stuck=!0,e.t=0;break}let r=n.f.find(o=>o.id===e.by),a=n.f.find(o=>o.id!==e.by&&ln(o)&&!(r&&r.side===o.side)&&Math.hypot(o.x-e.x,o.z-e.z)<.42*o.size&&e.y>o.y&&e.y<o.y+(o.mount?2.75:1.85*o.size));if(a){let o=Ni[e.w],l=e.y>d2(a),c=r?.you,h=Math.abs(dn(Math.atan2(-e.vx,-e.vz),ia(a)))<.9;if(e.stuck=!0,e.t=99,a.guard&&h&&a.shield&&(!a.you||Tn(a).shield)){Ul(a,14),n.ev.push({t:"block",x:e.x,y:e.y,z:e.z,you:a.you});break}let u=c&&!a.aware?2:1,d=(.35+.65*e.charge)*(c?1+$e(n,"bow")*.006:.55)*(l?1.7:1)*u,f=io({dmg:o.dmg,pen:o.pen,armor:a.armor,mult:d});c&&(Re(n,"bow",l?14:9),u>1&&Re(n,"stealth",8),l&&n.ev.push({t:"head"})),Fl(n,r,a,f,3,f>o.dmg*d*.5)}else(e.y<n.W.height(e.x,e.z)||n.W.inBox(e.x,e.y,e.z))&&(e.stuck=!0,e.t=0,n.ev.push({t:"thud",x:e.x,y:e.y,z:e.z}))}n.shots=n.shots.filter(e=>e.stuck?e.t<20:e.t<5)}var d2=n=>n.y+(n.mount?2.45:1.5*n.size);function Zg(n,t,e,i){let s=Tn(t),r=t.act;r&&(r.t+=i),t.stT-=i,t.stT<=0&&!t.sprint&&(t.st=Math.min(100,t.st+i*(t.guard?7:19)*(t.you?1+$e(n,"athl")*.006:1))),r?.k==="stag"?r.t>r.d&&(t.act=null):r?.k==="dodge"?r.t>.42&&(t.act=null):r?.k==="rec"?r.t>.3/s.spd&&(t.act=null):r?.k==="strike"?(!r.hit&&r.t>.1/s.spd&&(r.hit=!0,l2(n,t,r)),t.act===r&&r.t>.24/s.spd&&(t.act={k:"rec",t:0,dir:r.dir})):r?.k==="heal"?r.t>1.3&&(t.act=null,t.hp=Math.min(t.max,t.hp+42+$e(n,"surv")*.3),n.ev.push({t:"heal"})):r?.k==="reload"?r.t>s.reload*(1-$e(n,"bow")*.004)&&(t.act=null,t.loaded=!0,n.ev.push({t:"click"})):r?.k==="hone"&&r.t>2&&(t.act=null,n.arms[t.w]=Math.min(1,n.arms[t.w]+.5),n.ev.push({t:"hone"}));let a=t.act,o=!a,l=o||a.k==="wind"||a.k==="draw";if(e.dodge&&l&&t.st>8&&!t.mount){let x=Math.hypot(e.mx,e.mz),E=x>.1?e.mx/x:-Math.sin(t.yaw),b=x>.1?e.mz/x:-Math.cos(t.yaw);t.act={k:"dodge",t:0,dx:E,dz:b},t.guard=!1,Ul(t,19*(t.you?1-$e(n,"athl")*.004:1)),n.ev.push({t:"dodge",id:t.id})}let c=!!e.guard&&!s.ammo&&(!t.act||t.act.k==="wind");if(c&&!t.guard&&(t.gT=n.time,t.gOk=n.time-t.gOff>.3,t.act?.k==="wind"&&(t.act=null)),!c&&t.guard&&(t.gOff=n.time),t.guard=c,c&&e.dir!==t.gdir&&(t.gdir=e.dir,t.gT=t.gOk&&n.time-t.gT<.5?t.gT:Math.max(t.gT,n.time-1)),!t.guard){if(s.ammo){let x=!t.you||n.bag[s.ammo]>0;s.reload&&!t.loaded&&o&&x&&t.you&&(t.act={k:"reload",t:0}),e.atk&&o&&!t.held&&t.st>4&&(!s.reload||t.loaded)&&(t.held=!0,x?t.act={k:"draw",t:0}:me(n,`No ${s.ammo} left.`,"warn")),e.atk||(t.held=!1);let E=t.act,b=s.draw/(t.you?1+$e(n,"bow")*.008:1);E?.k==="draw"&&(E.p=Vt(E.t/b),t.stT=.4,t.you&&s.ammo==="arrows"&&(t.st=Math.max(0,t.st-i*5)),e.atk||(t.act={k:"rec",t:0,dir:0},E.p>.25&&(h2(n,t,ia(t),t.pitch??0,E.p),t.you&&n.bag[s.ammo]--,t.loaded=!1)))}else{e.atk&&o&&!t.held&&t.st>2&&(t.act={k:"wind",t:0,dir:e.dir},t.held=!0,t.you&&(n.same=e.dir===n.lastDir?Math.min(4,n.same+1):0,n.lastDir=e.dir),n.ev.push({t:"wind",id:t.id})),e.atk||(t.held=!1);let x=t.act;if(x?.k==="wind"){let E=t.you?.27/s.spd:t.k.wind;x.t>E&&(!e.atk||!t.you)&&(t.act={k:"strike",t:0,dir:x.dir,charge:t.you?Vt((x.t-E)/.7):0},Ul(t,s.cost*(1+t.act.charge*.4)),n.ev.push({t:"swing",id:t.id,x:t.x,y:t.y,z:t.z,big:t.size>1.3}))}}e.heal&&o&&t.you&&(n.bag.salve>0&&t.hp<t.max?(n.bag.salve--,t.act={k:"heal",t:0}):n.bag.salve<=0&&me(n,"No salve left. Gather bellwort or buy some.","warn")),e.hone&&o&&t.you&&!t.mount&&(n.bag.stone>0&&n.arms[t.w]<.95?(n.bag.stone--,t.act={k:"hone",t:0}):n.bag.stone<=0&&me(n,"No whetstone. Osk the smith can mend it.","warn"))}let h=e.mx,u=e.mz,d=Math.hypot(h,u);d>1&&(h/=d,u/=d,d=1);let f=t.act?.k,g=t.y<-.35;t.crouch=!!e.crouch&&!t.mount,t.sprint=!!e.run&&d>.5&&t.st>1&&!t.guard&&!f&&!t.crouch&&!t.mount;let y=t.crouch?1.9:t.guard||f==="wind"||f==="draw"?2:f==="strike"?1.3:f==="rec"||f==="heal"||f==="reload"||f==="hone"?1.5:t.sprint?6.9:t.you?4.3:t.k.spd;e.slow&&(y=Math.min(y,1.5)),e.pace&&(y=Math.min(y,e.pace)),(f==="stag"||f==="dead")&&(y=0),g&&(y*=.5),t.sprint&&t.you&&(t.st=Math.max(0,t.st-i*9*(1-$e(n,"athl")*.005)),t.stT=.3,Re(n,"athl",i*.55)),t.you&&(t.crouch&&d>.2&&Di(n,30).some(x=>!x.aware)&&Re(n,"stealth",i*1.3),y*=1+$e(n,"athl")*.0015);let m=h*y,p=u*y;if(f==="dodge"){let x=7.4*(1-t.act.t/.55);m=t.act.dx*x,p=t.act.dz*x}if(f==="strike"&&d>.1&&t.act.t<.15&&(m+=Math.sin(t.yaw)*1.6,p+=Math.cos(t.yaw)*1.6),f==="stag"&&t.act.t<.15&&(m=-Math.sin(t.yaw)*2,p=-Math.cos(t.yaw)*2),t.mount){let x=pr(n,t),E=t.you?$e(n,"ride"):20;e.run&&d>.5&&t.you&&Re(n,"ride",i*.5);let b=f==="stag"||f==="dead"?0:d*(e.run?11.8+E*.02:7.5);if(t.ay=t.yaw+Vt(dn(e.yaw,t.yaw),-2.3,2.3),x.v+=Vt(b-x.v,-12*i,6*i),d>.1){let w=(2.3+E*.012)*(x.v>9?.8:1)*i;t.yaw+=Vt(dn(Math.atan2(h,u),t.yaw),-w,w)}m=Math.sin(t.yaw)*x.v,p=Math.cos(t.yaw)*x.v,g&&(m*=.5,p*=.5)}let v=(x,E)=>{let b=Math.hypot(x-t.x,E-t.z);return Math.abs(x)<jr&&Math.abs(E)<jr&&(b<1e-5||(n.W.ground(x,E)-Math.max(t.y,-1.2))/b<1.15+(t.you?$e(n,"athl")*.006:.2))},M=t.x,_=t.z,S=t.x+m*i,T=t.z+p*i;if(v(S,T)?(t.x=S,t.z=T):v(S,t.z)?t.x=S:v(t.x,T)?t.z=T:t.mount&&(pr(n,t).v=0),t.mount&&pr(n,t).v>6&&r2(n,t,pr(n,t),i),n.W.push(t,t.mount?.7:.34*t.size),n.gate.hp>0&&un(t,kn)<3.7){let x=t.x-268,E=t.z-118,b=Math.hypot(x,E),w=t.mount?1.3:.85;if(Math.abs(b-21)<w){let C=21+(Math.hypot(M-268,_-118)<21?-w:w);t.x=268+x/b*C,t.z=118+E/b*C}}if(t.x=Vt(t.x,-jr,jr),t.z=Vt(t.z,-jr,jr),t.v=Math.min(14,Math.hypot(t.x-M,t.z-_)/i),t.y=Math.max(n.W.ground(t.x,t.z),-1.2),!t.mount&&f!=="stag"&&f!=="strike"){let x=e.face||f||t.guard?e.yaw:d>.1?Math.atan2(h,u):t.yaw;t.yaw+=Vt(dn(x,t.yaw),-i*(t.you?14:6/t.size),i*(t.you?14:6/t.size))}}var tx={mx:0,mz:0,yaw:0,dir:0};function f2(n,t,e,i){let s=t.k,r={...tx,yaw:t.yaw,dir:t.act?.dir??0};t.cd-=e,t.think-=e;let a=(M,_,S,T=.6)=>{let x=M-t.x,E=_-t.z,b=Math.hypot(x,E);return b>T&&(r.mx=x/b,r.mz=E/b,r.run=S,r.slow=!S&&b<6&&!t.aware&&!t.follow),b};if(t.think<=0){t.think=.25+ne(n)*.1;let M=null,_=1e9,S=sp(n);for(let T of n.f){if(T===t||!ln(T)||!(ts(t,T)||s.side==="wild"&&T.you))continue;let x=un(t,T);if(x>42||gp(n,t,T))continue;if(T.you&&!t.aware){let b=Math.abs(dn(wi(t,T),t.yaw))>1.5,w=30*(T.crouch?.5-$e(n,"stealth")*.003:T.v>5?1.15:1)*(1-S*.35)*(b?.45:1);if(x<w?t.notice+=(.28+.9*(1-x/w))*(T.crouch?.55:1):t.notice=Math.max(0,t.notice-.06),t.notice<1)continue;s.beast||n.ev.push({t:"spot",id:t.id,x:t.x,y:t.y,z:t.z})}let E=x*(T.id===t.foe?.6:1)*(T.you?.9:1)*(s.meek?1:1+(i.get(T.id)??0)*.12);x<34&&E<_&&(_=E,M=T)}M&&!t.aware&&(t.aware=!0,s.meek||Qg(n,t)),M||(t.aware=!1,t.notice=Math.min(t.notice,.5),t.you||(t.hp=Math.min(t.max,t.hp+.5))),t.foe=M?.id??0}let o=t.foe?n.f.find(M=>M.id===t.foe&&ln(M)):null;t.pose=null;let l=s.side!=="wild"&&!s.meek&&!t.truce&&(!o||t.wreck&&un(t,o)>3)&&(t.wreck||t.war||t.aware||s.side==="watch")?mp(n,t):null;if(l&&s.side!=="watch"){let M=a(l.x,l.z,!0,2.2),_=t.act?.k;return r.yaw=wi(t,l),r.face=M<4,_==="wind"?r.atk=!0:!_&&M<2.7&&t.cd<=0&&(r.atk=!0,t.held=!1,r.dir=ea,t.cd=s.cd+.6),r}if(!o||t.truce){if(t.war){let M=ye(n.battle?.at??"home");return a(M.x+Math.cos(t.id)*3,M.z+Math.sin(t.id)*3,!0,2),r}if(t.escort){let M=n.carts.find(_=>_.id===t.escort);if(M){let _=M.kind==="sledge"?fp:dp,[S,T]=_[t.slot%_.length],x=Math.cos(M.yaw),E=Math.sin(M.yaw),b=a(M.x+S*x+T*E,M.z-S*E+T*x,!0,.35);return r.slow=!1,r.run=b>5,r.pace=b>5?9:M.v+Vt(b-.3,0,2),r}}if(t.follow){let M=n.p.yaw+2.5+t.slot*1.25;return a(n.p.x+Math.sin(M)*(2.4+t.slot*.3),n.p.z+Math.cos(M)*(2.4+t.slot*.3),un(t,n.p)>7,.9)>90&&(t.x=n.p.x-Math.sin(n.p.yaw)*6,t.z=n.p.z-Math.cos(n.p.yaw)*6),n.p.mount&&un(t,n.p)>9&&(t.x+=r.mx*e*5,t.z+=r.mz*e*5),r}if(t.route)return a(t.route.x,t.route.z,!1,3)<3.2?t.route=null:r.slow=!0,r;if(t.named&&n.talk?.id!==t.id){let M=wu(t,n.battle?23:n.clock,n.time,ye("home"));if(M===null)return a(t.door.x,t.door.z,!!n.battle,.8)<1?t.inside=!0:r.slow=!n.battle,r;if(M){let _=a(M[0],M[1],!1,.3);if(r.slow=!0,_<.6){let S=Math.min(1,e*5);t.x+=(M[0]-t.x)*S,t.z+=(M[1]-t.z)*S,r.mx=r.mz=0,r.yaw=M[2],r.face=!0,t.pose=_<.25?M[3]:null}return r}}if(t.idleT=(t.idleT??ne(n)*8)-e,t.idleT<0){t.idleT=5+ne(n)*9;let M=t.named?1.5:5;t.goal={x:t.home.x+(ne(n)-.5)*M*2,z:t.home.z+(ne(n)-.5)*M*2}}return n.talk?.id===t.id?(r.yaw=wi(t,n.p),r.face=!0):t.goal&&a(t.goal.x,t.goal.z,un(t,t.home)>15,.8),r}let c=un(t,o),h=Tn(t),u=wi(t,o);if(r.yaw=u,r.face=!0,t.mount){if(!t.pass||n.time>t.pass.t||Math.hypot(t.pass.x-t.x,t.pass.z-t.z)<3){let S=t.pass&&!t.pass.out&&c<9,T=S?t.yaw+(ne(n)-.5)*.8:u+t.orbit*Math.min(.5,1.5/c),x=S?17:c+3;t.pass={x:t.x+Math.sin(T)*x,z:t.z+Math.cos(T)*x,t:n.time+(S?2.6:1.1),out:S}}let M=wi(t,t.pass);r.mx=Math.sin(M),r.mz=Math.cos(M),r.run=c>7||t.pass.out;let _=dn(u,t.yaw);return t.act?.k==="wind"?r.atk=!0:!t.act&&t.cd<=0&&c<h.reach+.5+t.horse.v*s.wind*.8&&Math.abs(_)<1.2&&t.st>h.cost&&(r.atk=!0,t.held=!1,r.dir=_<0?zl:Eu,t.cd=s.cd+ne(n)),r}if(s.meek)return r.mx=-Math.sin(u),r.mz=-Math.cos(u),r.run=!0,r.face=!1,r;if(s.horn&&t.hornT!==-1){if(t.hornT=(t.hornT??7.5)-e,t.hornT<=0)t.hornT=-1,n.ev.push({t:"horn",x:t.x,y:t.y,z:t.z}),me(n,"A reed horn answers in the distance. More are coming.","warn"),n.raid={t:9,x:t.x,z:t.z};else if(c>3.2)return r.mx=-Math.sin(u+t.orbit*.35),r.mz=-Math.cos(u+t.orbit*.35),r.run=t.st>20,r.face=!1,r}if(t.site&&un(t,t.home)>60)return t.aware=!1,t.foe=0,t.goal=t.home,r;let d=t.act?.k;if(h.ammo){let M=c/(h.speed*.95);return t.pitch=Math.atan2(o.y+1.1-t.y-1.5+4.9*M*M,c),d==="draw"?(r.yaw=wi(t,{x:o.x+(o.vx??0)*M*.6,z:o.z+(o.vz??0)*M*.6}),r.atk=t.act.t<s.wind,r.atk||(t.cd=s.cd+ne(n)),r):(c<9?(r.mx=-Math.sin(u),r.mz=-Math.cos(u)):c>26?a(o.x,o.z,!0):(r.mx=Math.cos(u)*t.orbit*.4,r.mz=-Math.sin(u)*t.orbit*.4,t.cd<=0&&(r.atk=!0)),r)}let f=o.act;(f?.k==="wind"||f?.k==="strike")&&c<Tn(o).reach+1.2&&Math.abs(dn(wi(o,t),o.yaw))<.6&&!d&&(t.seenAct!==f&&f.k==="wind"&&(t.seenAct=f,t.willBlock=ne(n)<Math.min(.8,s.block+(o.you&&s.block?n.same*.17:0))*(t.st>15?1:.3),t.blockDir=ne(n)<.85?Ol[f.dir]:0),t.willBlock&&(f.k==="strike"||f.t>.18)&&(r.guard=!0,r.dir=t.blockDir));let y=i.get(o.id)??0,m=h.reach*.88+.25*t.size,p=y<(o.you?2:3)||d==="wind";if(d==="wind")return r.atk=!0,r.mx=Math.sin(u)*(c>m?1:0),r.mz=Math.cos(u)*(c>m?1:0),r;let v=p&&t.cd<.35?m:h.reach+1.3;if(c>v+.3){let M=c<9&&!s.rank?t.orbit*.45:0;r.mx=Math.sin(u+M),r.mz=Math.cos(u+M),r.run=c>7&&t.st>25,c<9&&!r.run&&(r.slow=c<3.2)}else{let M=t.orbit*(s.rank?.15:.55),_=c<v-.5?-.8:0;r.mx=Math.cos(u)*M+Math.sin(u)*_,r.mz=-Math.sin(u)*M+Math.cos(u)*_,r.slow=!0,ne(n)<e*.25&&(t.orbit*=-1)}if(!r.guard&&!d&&t.cd<=0&&p&&c<m+.45&&t.st>h.cost&&!(o.you&&n.time<n.blowT)){o.you&&(n.blowT=n.time+s.wind+.25-n.rank*.07+ne(n)*.3),r.atk=!0,t.held=!1;let M=ne(n);r.dir=s.w==="lance"||s.w==="spear"?M<.6?3:M<.8?0:1:t.size>1.3?M<.4?0:M<.7?1:2:M<.3?0:M<.6?1:M<.9?2:h.thrust?3:0,t.cd=s.cd*(.75+ne(n)*.7),i.set(o.id,y+1)}return r}function ap(n){let t=n.duty;return n.duty=null,n.duties++,n.owed+=t.pay,en(n,6),Re(n,"lead",8),t.pay}var ki=n=>n.W.bells.filter(t=>t.rung).length-1,sa=n=>Vn[n.rank+1],op=n=>{let t=sa(n);return!!t&&n.duties>=t.duties&&n.standing>=t.standing&&ki(n)>=t.bells&&n.story>=(t.story??0)&&!n.offences},xs=n=>n.f.filter(t=>t.follow&&ln(t));function lp(n,t){let e=xs(n);return e.length>=Vn[n.rank].men?!1:(t.follow=!0,t.route=null,t.slot=e.length,t.escort=0,t.max=t.k.hp+Math.min(40,(n.vet[t.name]??0)*4),t.hp=t.max,Re(n,"lead",12),!0)}var p2=(n,t)=>{let e=[],i=(s,r,a,o)=>{let l=Math.hypot(s.x-t.x,s.z-t.z);l<r&&e.push({q:l,label:a,run:o,x:s.x,z:s.z})};if(t.mount)return[{q:0,label:"Dismount",run:()=>{t.mount=!1,n.horse.x=t.x,n.horse.z=t.z,n.horse.yaw=t.yaw,n.horse.v=0,t.x+=Math.cos(t.yaw)*1.3,t.z-=Math.sin(t.yaw)*1.3}}];for(let s of n.f)s!==t&&(ln(s)?s.role&&!s.aware&&i(s,2.6,`Speak with ${s.name}`,()=>{n.talk={id:s.id,role:s.role,node:"start"}}):s.loot&&i(s,2.2,s.kind==="hart"?"Take the meat":`Search ${s.name}`,()=>{Kf(n,s.loot),s.kind==="hart"&&Re(n,"surv",14),s.loot=null}));for(let s of n.W.chests)s.open||i(s,2.2,"Open the chest",()=>{s.open=!0,Kf(n,s.loot),n.ev.push({t:"chest",x:s.x,y:s.y,z:s.z})});for(let s of n.W.herbs)s.on&&i(s,1.9,"Gather bellwort",()=>{s.on=!1,n.herb=(n.herb??0)+1+($e(n,"surv")>=30?1:0),Re(n,"surv",10),n.ev.push({t:"pick"}),n.herb>=2?(n.herb-=2,n.bag.salve++,me(n,"You press the bellwort into a salve.","good")):me(n,"Bellwort. One more makes a salve.")});Mp(n,t,i);for(let s of n.W.bells)s.rung||i(s,4,Di(n,32,s).length?"The bell is still guarded":`Ring ${s.name}`,()=>{Di(n,32,s).length||m2(n,s)});if(gs(n)||i(n.horse,2.8,"Ride",()=>{t.mount=!0,t.x=n.horse.x,t.z=n.horse.z,t.yaw=n.horse.yaw,n.horse.v=0,n.horse.come=!1,t.act=null}),n.bag.meat>0&&!gs(n))for(let s of n.W.fires)i(s,2.6,"Cook and eat",()=>{n.bag.meat--,t.hp=Math.min(t.max,t.hp+45),Re(n,"surv",8),n.ev.push({t:"heal"})});return e};function Kf(n,t){let e=[];for(let[i,s]of Object.entries(t))s&&(i==="weapon"?n.arms[s]===void 0?(n.arms[s]=.8,e.push(Ni[s].name)):(n.bag.coin+=15,e.push("15 coins")):(n.bag[i]+=s,e.push(`${s} ${{coin:"coins",salve:"salve",stone:"whetstone",meat:"venison"}[i]??i}`)));n.ev.push({t:"loot"}),me(n,e.length?"Found: "+e.join(", "):"Nothing of use.","good")}function m2(n,t){t.rung=!0,n.lastRaid=n.day,en(n,n.met["lost_"+t.id]?6:12),n.owed+=25,n.p.hp=n.p.max,np(n,t.id),n.safe={x:n.p.x,z:n.p.z},n.ev.push({t:"bell",id:t.id,x:t.x,y:t.y,z:t.z,all:n.W.bells.every(e=>e.rung)}),n.ev.push({t:"save"})}var g2={hearth:["patrol","outlaws","riders","peddler","scout","rescue"],moor:["outlaws","riders","scout","patrol","raid"],wend:["toll","scout","peddler","rescue"],gloam:["outlaws","scout","raid","toll","patrol","rescue"],shard:["raid","scout","outlaws"],fen:["raid","raid","scout","scout"]};function Qf(n,t,e,i){let s=(o,l=0,c={})=>tn(n,o,e+Math.cos(l*2.2)*2*Math.min(l,2),i+Math.sin(l*2.2)*2*Math.min(l,2),{enc:!0,...c}),r=n.rank+ki(n),a={x:n.p.x,z:n.p.z};if(t==="outlaws")s("cutthroat"),(r>0||ne(n)<.4)&&s(ne(n)<.5?"poacher":"deserter",1),r>2&&s("cutthroat",2);else if(t==="riders")s("rider"),r>2&&s("rider",1);else if(t==="scout")s("scout");else if(t==="raid")s("gleaner"),s("gleaner",1),r>0&&s("lancer",2),r>2&&s("shellback",3);else if(t==="patrol")for(let o=0;o<2;o++)s(o?"swordsman":"watchman",o,{role:"patrol",name:Jf(n),route:a});else if(t==="peddler")s("folk",0,{role:"trader",name:"Peddler",route:a});else if(t==="toll")for(let o=0;o<3;o++)s(o?"cutthroat":"deserter",o,{role:o?void 0:"toll",name:o?"Outlaw":"Toll-taker",truce:!0,toll:!0});else t==="rescue"&&(s("folk",0,{role:"thanks",name:"Traveller"}),s("cutthroat",1),r>1&&s("cutthroat",2));n.last=t}function x2(n,t){let e=n.p;if(n.battle||n.duty?.cart||n.duty?.type==="watch"&&n.duty.t)return;if(n.raid&&(n.raid.t-=t)<0){let c=ne(n)*6.28,h=e.x+Math.cos(c)*34,u=e.z+Math.sin(c)*34;Qf(n,"raid",Vt(h,-300,300),Vt(u,-300,300));for(let d of n.f.slice(-3))d.enc&&d.side==="host"&&(d.aware=!0,d.notice=1,d.foe=e.id);n.raid=null}let i=ii.some(c=>Math.hypot(c.x-e.x,c.z-e.z)<c.r+24),s=!Di(n,50).length;if(!i&&s&&e.v>1&&(n.encT-=t*(1+sp(n)*.4)),n.encT>0)return;n.encT=32+ne(n)*38;let r=e.yaw+(ne(n)-.5)*.9,a=e.x+Math.sin(r)*44,o=e.z+Math.cos(r)*44;if(Math.abs(a)>300||Math.abs(o)>300||n.W.height(a,o)<.4||n.W.slope(a,o)>.7){n.encT=4;return}let l=g2[Nl(e.x,e.z)].filter(c=>c!==n.last&&!(n.met.peace&&(c==="raid"||c==="scout"&&ne(n)<.6)));Qf(n,Kg(n,l),a,o)}function cp(n){let t=n.p;n.over=0,n.killer=null,Object.assign(t,{hp:t.max,st:100,act:null,guard:!1,x:n.safe.x,z:n.safe.z,mount:!1}),t.y=n.W.ground(t.x,t.z),n.shots=[],n.raid=null,n.encT=40,n.f=n.f.filter(s=>!s.enc&&!(s.site&&ln(s)===!1));let e=new Set(n.f.filter(s=>s.site).map(s=>s.site));for(let s in Jg)n.W.bells.find(r=>r.id===s).rung||(n.f=n.f.filter(r=>r.site!==s),ep(n,s));for(let s of n.f)ln(s)&&(s.aware=!1,s.notice=0,s.foe=0,!s.you&&!s.follow&&(s.x=s.home.x,s.z=s.home.z,s.hp=s.max));_p(n),t.y=n.W.ground(t.x,t.z),xs(n).forEach((s,r)=>{s.x=t.x+1.5+r,s.z=t.z+1.5,s.hp=s.max,s.slot=r})}function Ru(n,t=7){n.clock>=t&&n.day++,n.clock=t,n.p.hp=n.p.max,n.p.st=100;for(let e of n.W.herbs)e.on=!0;n.ev.push({t:"save"})}function hp(n,t,e){let i=n.p;if(n.time+=e,n.clock+=e/50,n.clock>=24&&(n.clock-=24,n.day++),ln(i)){let o=n.talk;if(t.swap&&n.arms[t.swap]!==void 0&&t.swap!==i.w&&(!i.act||["draw","wind","reload"].includes(i.act.k))&&(i.w=t.swap,i.act=null,i.guard=!1,i.loaded=!1,n.ev.push({t:"swap"})),i.pitch=t.pitch??0,t.atk&&!i.held&&!Tn(i).ammo){let d=null,f=99,g=i.mount?1.5+n.horse.v*.55:1.5,y=i.mount?1.7:.6;for(let m of n.f)if(ln(m)&&ts(m,i)){let p=un(m,i),v=Math.abs(dn(wi(i,m),t.yaw));p<Tn(i).reach+g&&v<y&&p+v*2<f&&(f=p+v*2,d=m)}i.aim=d?.id??0}let l=i.aim&&["wind","strike"].includes(i.act?.k)?n.f.find(d=>d.id===i.aim&&ln(d)):null,c=i.x,h=i.z;Zg(n,i,o?{...tx,yaw:i.yaw}:l?{...t,yaw:wi(i,l)}:t,e),i.vx=(i.x-c)/e,i.vz=(i.z-h)/e,t.horse&&!i.mount&&(n.horse.come=!0,n.ev.push({t:"whistle"}),un(n.horse,i)>60&&(n.horse.x=i.x-Math.sin(t.yaw)*40,n.horse.z=i.z-Math.cos(t.yaw)*40));let u=o?[]:p2(n,i).sort((d,f)=>d.q-f.q);n.near=u[0]??null,t.use&&n.near&&n.near.run(),!gs(n)&&!Di(n,28).length?(n.safeT+=e,n.safeT>3&&i.y>-.3&&(n.safeT=1,n.safe={x:i.x,z:i.z})):n.safeT=0,!gs(n)&&i.hp<i.max*.5&&(i.hp=Math.min(i.max*.5,i.hp+e*.8)),vp(n,e);for(let d of n.f)d.toll&&d.truce&&d.role==="toll"&&!n.talk&&un(d,i)<5&&!d.asked?(d.asked=!0,n.talk={id:d.id,role:"toll",node:"start"}):d.toll&&d.truce&&d.role==="toll"&&!d.asked&&un(d,i)<26&&(d.route={x:i.x,z:i.z});x2(n,e)}else i.act.t+=e,n.near=null;let s=n.horse;if(i.mount)s.x=i.x,s.z=i.z,s.yaw=i.yaw;else if(s.bolt>0)s.bolt-=e,s.v=8,s.x+=Math.sin(s.yaw)*8*e,s.z+=Math.cos(s.yaw)*8*e,n.W.push(s,.6);else if(s.come){let o=i.x-s.x,l=i.z-s.z,c=Math.hypot(o,l);c<3?(s.come=!1,s.v=0):(s.v=Math.min(10,c),s.yaw+=Vt(dn(Math.atan2(o,l),s.yaw),-4*e,4*e),s.x+=o/c*s.v*e,s.z+=l/c*s.v*e,n.W.push(s,.6))}else s.v=0;s.y=Math.max(n.W.ground(s.x,s.z),-1);for(let o of n.f)if(o.horse){let l=o.horse;o.mount?(l.x=o.x,l.z=o.z,l.yaw=o.yaw):l.bolt>0?(l.bolt-=e,l.v=9,l.yaw+=Math.sin(n.time+o.id)*e*.5,l.x+=Math.sin(l.yaw)*9*e,l.z+=Math.cos(l.yaw)*9*e,n.W.push(l,.6)):l.v=0,l.y=Math.max(n.W.ground(l.x,l.z),-1)}let r=new Map;for(let o of n.f)ln(o)&&o.foe&&(o.act?.k==="wind"||o.act?.k==="strike")&&r.set(o.foe,(r.get(o.foe)??0)+1);let a=o=>o.war||o.escort||un(o,i)<110;for(let o of n.f)if(!o.you){if(!ln(o)){o.act.t+=e;continue}a(o)&&Zg(n,o,f2(n,o,e,r),e)}for(let o=0;o<n.f.length;o++){let l=n.f[o];if(!(!ln(l)||!a(l)))for(let c=o+1;c<n.f.length;c++){let h=n.f[c];if(!ln(h))continue;let u=h.x-l.x,d=h.z-l.z,f=.42*(l.size+h.size),g=u*u+d*d;if(g<f*f&&g>1e-6){let y=Math.sqrt(g),m=(f-y)/2,p=h.size>1.3||l.named?1.6:1;l.x-=u/y*m*p,l.z-=d/y*m*p,h.x+=u/y*m*(2-p),h.z+=d/y*m*(2-p)}}}u2(n,e);for(let o of n.f)o.inside&&n.indoors.push(o);n.f=n.f.filter(o=>!o.inside),n.indoors=n.indoors.filter(o=>n.battle||!wu(o,n.clock,n.time,ye("home"))?!0:(o.inside=!1,o.x=o.door.x,o.z=o.door.z,n.f.push(o),!1)),n.f=n.f.filter(o=>o.you||(ln(o)?!(o.enc&&!o.follow&&un(o,i)>110):o.act.t<90&&un(o,i)<160||o.act.t<2))}var hi=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),si=n=>n.hp>0,Hl=(n,t)=>t[Math.floor(ne(n)*t.length)],oo=n=>n.rank+ki(n),Vl=n=>n.map(([t,e])=>({x:t,z:e})),ex=[...Vl(fr[0]),...Vl(fr[1]).slice(0,2)],nx={quay:()=>Vl(fr[5]),bridge:()=>ex,gloam:()=>[...ex,...Vl(fr[1]).slice(2)],fen:()=>Vl(fr[3]).reverse()},kn={x:247.3,z:121.3},Bs={x:212,z:126.5};function Cu(n,t){let e=t.path[0],i=t.path[1],s=Math.atan2(i.x-e.x,i.z-e.z),r=t.path.slice(1).reduce((o,l,c)=>o+hi(l,t.path[c]),0),a={id:++n.ids,x:e.x,z:e.z,y:0,yaw:s,v:0,i:1,gone:0,len:r,hp:100,max:100,speed:2.5,roll:0,...t};return a.kind==="cart"&&(a.horse={id:a.id,x:e.x,z:e.z,y:0,yaw:s,v:0,graze:!1}),n.carts.push(a),a}var bp=(n,t,e,i={})=>e.map((s,r)=>tn(n,s,t.x+(r%2?2:-2),t.z+1+r,{escort:t.id,slot:r,keep:!0,...i})),dp=[[-2,.4],[2,.4],[-2,-2.4],[2,-2.4],[-2.2,3],[2.2,3],[0,-4]],fp=[[-.45,3.6],[.45,3.6],[-1.9,0],[1.9,0]],sx=(n,t,e)=>n.f.filter(i=>si(i)&&i.side!==t.side&&i.side!=="wild"&&!i.truce&&hi(i,t)<e);function y2(n,t,e){let i=t.path[t.i],s=t.side==="watch"?sx(n,t,t.kind==="ram"?5:13).length||hi(n.p,t)>50||t.kind==="ram"&&!n.f.some(a=>si(a)&&a.side==="watch"&&hi(a,t)<6):!n.f.some(a=>a.escort===t.id&&si(a))||n.f.some(a=>a.escort===t.id&&si(a)&&a.aware),r=i&&!s&&!t.stop?t.speed:0;if(t.v+=Vt(r-t.v,-4*e,1.5*e),i){let a=Math.atan2(i.x-t.x,i.z-t.z);t.yaw+=Vt(dn(a,t.yaw),-1.1*e,1.1*e),t.x+=Math.sin(a)*t.v*e,t.z+=Math.cos(a)*t.v*e,t.gone+=t.v*e,t.roll+=t.v*e/.55,hi(t,i)<1&&t.i++}t.y=Math.max(n.W.ground(t.x,t.z),-.4),t.horse&&(t.horse.x=t.x+Math.sin(t.yaw)*3.1,t.horse.z=t.z+Math.cos(t.yaw)*3.1,t.horse.y=Math.max(n.W.ground(t.horse.x,t.horse.z),-.6),t.horse.yaw=t.yaw,t.horse.v=t.v);for(let a of n.f)if(si(a))for(let o of t.horse?[-.6,.7,3.1]:[-.9,.9]){let l=t.x+Math.sin(t.yaw)*o,c=t.z+Math.cos(t.yaw)*o,h=Math.hypot(a.x-l,a.z-c),u=o>2?.9:1.25;h<u&&h>1e-4&&(a.x=l+(a.x-l)/h*u,a.z=c+(a.z-c)/h*u)}}function pp(n,t,e,i){let s=ia(t),r=(a,o)=>hi(t,a)<i+o&&Math.abs(dn(Math.atan2(a.x-t.x,a.z-t.z),s))<1;for(let a of n.carts)if(a.side!==t.side&&r(a,1.3))return a.hp-=e.dmg*(t.you?.5:.28),n.ev.push({t:"clank",x:a.x,y:a.y+1,z:a.z}),!0;return!1}var mp=(n,t)=>{let e=null,i=42;for(let s of n.carts)if(s.side!==t.side&&!(s.side==="host"&&t.side==="watch")){let r=hi(t,s);r<i&&(i=r,e=s)}return e},ao={patrol:{name:"Patrol",line:n=>`Walk the road to ${n.name} and see that it is clear.`},scout:{name:"Hunt a scout",line:n=>`A Gleaner scout was seen near ${n.name}. Stop it before it sounds its horn.`},clear:{name:"Break up a camp",line:n=>`Outlaws are robbing travellers near ${n.name}. Put an end to it.`},escort:{name:"Guard a supply cart",line:n=>`Bring the cart safely to ${n.name}. It waits on the road east of the village and goes no faster than its horse.`},raid:{name:"Burn a sledge train",line:()=>"The Host hauls grain and iron north out of the fen by sledge. Kill the haulers, then burn the load before it reaches the crossroads."},watch:{name:"Stand the night watch",line:n=>`Take the dark hours at ${n.name}. Stay within sight of the bell until you are relieved.`}},ix=(n,t)=>ii.filter(e=>e.id!=="reed"&&(n.W.bells.find(i=>i.id===e.id)?.rung??!0)&&t(e));function Bl(n,t){let e=["patrol","scout","clear","watch"];n.duties>1&&e.push("escort","escort"),n.rank>0&&e.push("raid");let i=t??(n.duties===0?"patrol":Hl(n,e.filter(o=>o!==n.lastDuty))),s=["quay","bridge",...n.W.bells.find(o=>o.id==="gloam").rung?["gloam"]:[]],r=n.duties===0&&!t?ye("bridge"):i==="escort"?ye(Hl(n,s)):i==="raid"?ye("fen"):i==="watch"?Hl(n,ix(n,o=>o.bell)):Hl(n,ix(n,o=>!o.safe)),a={type:i,at:r.id,x:r.x,z:r.z,done:!1,text:ao[i].line(r),due:n.day+2,pay:12+n.rank*6+{patrol:0,watch:6,scout:10,clear:10,escort:20,raid:24}[i]};if(n.lastDuty=i,i==="scout"||i==="clear"){for(let l=0;l<40;l++){let c=ne(n)*6.28,h=45+ne(n)*25,u=r.x+Math.cos(c)*h,d=r.z+Math.sin(c)*h;if(Math.abs(u)<300&&Math.abs(d)<300&&n.W.height(u,d)>.6&&n.W.slope(u,d)<.5){a.x=u,a.z=d;break}}let o=i==="scout"?["scout"]:n.rank>1?["cutthroat","deserter","poacher"]:["cutthroat","deserter"];a.targets=o.map((l,c)=>tn(n,l,a.x+c*2.5,a.z+c,{keep:!0}).id)}if(i==="escort"){let o=nx[r.id](),l=Cu(n,{kind:"cart",side:"watch",path:[{x:-152,z:46.5},...o.slice(o[1].x===-150?2:1)],amb:ne(n)<.5?[.45]:[.3,.7]});a.cart=l.id,a.x=l.x,a.z=l.z,bp(n,l,["watchman","swordsman"].slice(0,n.rank>1?1:2),{role:"patrol",name:"Cart guard"}),tn(n,"folk",l.x,l.z+2,{role:"folk",name:"Drover",escort:l.id,slot:6,keep:!0})}if(i==="raid"){let o=Cu(n,{kind:"sledge",side:"host",path:nx.fen().slice(1),speed:1.35});a.cart=o.id,a.x=o.x,a.z=o.z,bp(n,o,["gleaner","gleaner",...oo(n)>2?["lancer"]:[],...oo(n)>4?["shellback"]:[],...n.f.filter(l=>l.follow&&si(l)).map(()=>"gleaner")],{})}return n.duty=a,a}function Os(n){n.duty.done=!0,n.ev.push({t:"duty"}),me(n,"Duty done. Report to Captain Marrin in Sallow End.","good")}function Gl(n,t,e){let i=n.duty;if(i){lo(n,i.cart);for(let s of i.targets??[]){let r=n.f.find(a=>a.id===s);r&&(r.enc=!0)}n.duty=null,en(n,-5),e&&n.offences++,me(n,t,"warn")}}function lo(n,t){if(t){n.carts=n.carts.filter(e=>e.id!==t);for(let e of n.f)e.escort===t&&(e.escort=0,e.enc=!0,e.home={x:e.x,z:e.z})}}function v2(n,t){let e=n.duty,i=n.p;if(!e||e.done)return;let s=e.cart&&n.carts.find(r=>r.id===e.cart);if(n.day>e.due&&!n.battle)return Gl(n,"Your duty is overdue. Captain Marrin has noticed.",!0);if(e.type==="patrol"&&Math.hypot(e.x-i.x,e.z-i.z)<16)return Os(n);if(e.type==="escort"){if(!s||s.hp<=0)return n.ev.push({t:"wreck",x:e.x,y:i.y,z:e.z}),Gl(n,"The cart is lost, and the village with one less week of bread.");if(e.x=s.x,e.z=s.z,s.amb.length&&s.gone/s.len>s.amb[0]){s.amb.shift();let r=ne(n)<.45,a=2+Math.min(2,Math.floor(oo(n)/2)),o=ne(n)<.5?1:-1;me(n,r?"Reeds move where there is no water. Ambush!":"A tree lies across the road. Ambush!","warn");for(let l=0;l<a;l++){let c=s.yaw+o*(.7+l*.25);tn(n,r?l===2?"lancer":"gleaner":["cutthroat","deserter","poacher","cutthroat"][l],s.x+Math.sin(c)*(17+l),s.z+Math.cos(c)*(17+l),{enc:!0,aware:!0,notice:1,wreck:l%2===0})}}if(!s.path[s.i])return e.pay=Math.round(e.pay*(.6+.4*s.hp/s.max)),lo(n,s.id),me(n,"The cart is in. The drover lifts a hand to you and says nothing, which is high praise."),Os(n)}if(e.type==="raid"){if(!s)return Os(n);if(e.x=s.x,e.z=s.z,s.hp<=0)return rx(n,s),Os(n);if(!s.path[s.i])return Gl(n,"The sledges have crossed. The Host eats well tonight.")}if(e.type==="watch"){let r=Math.hypot(e.x-i.x,e.z-i.z),a=n.clock>20||n.clock<5;if(r<16&&a)e.t||me(n,"You take the watch. Listen more than you look."),e.t=(e.t??0)+t,e.away=0;else if(e.t&&(e.away=(e.away??0)+t,r>34&&e.away>14))return Gl(n,"You left your post in the dark. That is a flogging matter in a worse company than this.",!0);if(e.t>22&&!e.came){e.came=!0;let o=ne(n),l=ne(n)*6.28,c=h=>tn(n,h,e.x+Math.cos(l)*34,e.z+Math.sin(l)*34,{enc:!0,route:{x:e.x,z:e.z}});o<.3?me(n,"A branch cracks beyond the light. Nothing follows it."):o<.65?c("scout"):o<.85||n.rank<1?(c("cutthroat"),oo(n)>1&&c("poacher")):(c("gleaner"),c("gleaner"),oo(n)>3&&c("lancer"))}if(e.t>62&&!Di(n,40).length)return n.clock=5.5,n.clock<12&&n.day++,me(n,"Grey light. Somebody puts a cup in your hands and takes your place.","good"),Os(n)}}function rx(n,t){n.ev.push({t:"burn",x:t.x,y:t.y,z:t.z}),n.bag.coin+=15+Math.floor(ne(n)*15),lo(n,t.id),en(n,2)}var _2={home:[60,-4],gloam:[-36,18],shard:[-18,42],fen:[-44,-28]};function Iu(n,t){n.battle={i:0,rest:5,lose:0,...t},n.alarm=null,n.raid=null,n.f=n.f.filter(e=>!(e.enc&&!e.follow&&e.side!=="watch")),n.ev.push({t:"alarm",at:t.at})}var M2=n=>{let t=oo(n);return[["gleaner","gleaner","scout",...t>3?["lancer"]:[]],["gleaner","lancer",...t>2?["gleaner"]:[],...t>4?["shellback"]:[]]]},b2=[["gleaner","gleaner","gleaner","gleaner","scout"],["lancer","lancer","lancer","gleaner","gleaner"],["shellback","shellback","gleaner","gleaner","gleaner","gleaner"],["hulk","lancer","lancer","shellback","gleaner","gleaner"]];function ax(n,t,e,i){e.forEach((s,r)=>{let a=tn(n,s,i.x+r%3*2.6-2.6,i.z+Math.floor(r/3)*2.8,{war:!0,keep:!0,hornT:-1});t.stakes&&(a.hp*=.72)}),n.ev.push({t:"horn",x:i.x,y:n.p.y,z:i.z})}var Wl=n=>n.f.filter(t=>t.war&&si(t)&&!t.truce);function w2(n,t){let e=n.battle;if(!e)return;if(e.kind==="gate")return A2(n,e,t);let i=ye(e.at),s=Wl(n),r=_2[e.at],a={x:i.x+r[0],z:i.z+r[1]};if(e.rest>0){if((e.rest-=t)<=0){{let c=[...e.waves[e.i]],h=n.f.filter(u=>si(u)&&u.side==="watch"&&!u.you&&!u.k.meek&&hi(u,i)<40).length;if(e.siege)for(let u=0;u<Math.min(9,Math.round(h*.7));u++)c.push(u%4===3?"lancer":"gleaner");ax(n,e,c,a)}me(n,e.i?"Here they come again.":"They are on the road. Hold the bell!","warn")}return}let o=s.some(c=>hi(c,i)<6.5),l=n.f.some(c=>si(c)&&c.side==="watch"&&!c.k.meek&&c.hp>c.max*.2&&hi(c,i)<9);if(e.lose=Vt(e.lose+(o&&!l?t:-t*.4),0,20),e.lose>=20)return E2(n);if(!s.length)if(e.i++,e.i<e.waves.length){if(e.rest=e.siege?15:10,e.lose=0,me(n,"They draw back. Drink, sharpen, breathe.","good"),e.siege&&!si(n.p))return}else T2(n)}function T2(n){let t=n.battle;n.battle=null,n.ev.push({t:"won"}),Re(n,"lead",40),en(n,t.siege?20:8),n.owed+=t.siege?80:30+n.rank*8;for(let e of n.f)e.lent&&si(e)&&(e.enc=!0,e.route={x:e.x+60,z:e.z+40});t.siege?(n.story=3,ux(n),me(n,"The Host breaks and runs for the river. Sallow End stands.","good")):me(n,`${ye(t.at).name} holds.`,"good"),n.ev.push({t:"save"})}function E2(n){let t=n.battle;n.battle=null;for(let e of Wl(n))e.enc=!0;if(t.siege){me(n,"They cut the bell rope and burn what they can carry. Captain Marrin pulls the line back to the long house. It is not over.","warn"),n.f=n.f.filter(e=>!e.war),n.p.hp=Math.max(n.p.hp,40),n.story=1,en(n,-6);return}ox(n,t.at)}function ox(n,t){let e=n.W.bells.find(i=>i.id===t);e.rung=!1,en(n,-6),n.f=n.f.filter(i=>!(i.war||i.keep&&i.role==="patrol"&&hi(i,ye(t))<40&&!i.follow)),tp(n,t),me(n,`${e.name} falls silent. The Host has ${ye(t).name}.`,"warn"),n.ev.push({t:"save"})}function wp(n){let t=ye("home");n.story=2,n.clock=19.4,n.p.hp=n.p.max;let e=(i,s,r,a,o)=>{for(let l=0;l<s;l++)tn(n,i,t.x+r+l%2*2,t.z+a+l*2.2,{lent:!0,keep:!0,name:o,role:"patrol"})};e("watchman",1+ki(n),14,-2,"Watchman"),n.met.archers&&e("archer",3,6,6,"Quay archer"),n.met.militia&&e("militia",4,10,2,"Villager in arms"),n.met.annick===1&&tn(n,"annick",t.x+8,t.z+2,{side:"watch",lent:!0,keep:!0,name:"Red Annick",role:"annick"}),Iu(n,{kind:"hold",siege:!0,at:"home",waves:b2,rest:9,stakes:!!n.met.stakes}),me(n,"The Goodwife rings the alarm. Torches on the east road, in rows.","warn")}var so=n=>Math.hypot(n.x-268,n.z-118)<20.3,gp=(n,t,e)=>n.gate.hp>0&&so(t)!==so(e);function lx(n){Iu(n,{kind:"gate",at:"reed",rest:12,sortie:0}),cx(n);for(let t=0;t<2+(n.met.archers?2:0);t++)tn(n,t<2?"watchman":"archer",Bs.x-4-t*2,Bs.z+4,{lent:!0,keep:!0,name:"Watchman",role:"patrol",escort:n.battle.ram,slot:2+t});n.met.annick===1&&tn(n,"annick",Bs.x,Bs.z-5,{side:"watch",lent:!0,keep:!0,name:"Red Annick",role:"annick",escort:n.battle.ram,slot:5}),me(n,"The ram goes forward. Keep them off it until the gate is down.","warn")}function cx(n){let t=Cu(n,{kind:"ram",side:"watch",path:[{x:207,z:128},{x:228,z:124.2},{x:kn.x-3.6,z:kn.z+.4}],speed:1.5,hp:320,max:320});n.battle.ram=t.id,bp(n,t,["swordsman","swordsman"],{lent:!0,role:"patrol",name:"Watchman"});for(let e of n.f)e.lent&&si(e)&&!e.escort&&(e.escort=t.id,e.slot=2)}function A2(n,t,e){let i=n.carts.find(r=>r.id===t.ram),s=Wl(n);if(n.gate.hp>0){if(i&&i.hp<=0&&(n.ev.push({t:"wreck",x:i.x,y:i.y,z:i.z}),lo(n,i.id),t.again=14,me(n,"The ram is kindling. They are bringing up another.","warn")),!i&&(t.again-=e)<0&&cx(n),i&&!i.path[i.i]&&(i.bash=(i.bash??0)+e,n.f.some(a=>si(a)&&a.side==="watch"&&hi(a,i)<6)||(i.bash=Math.min(i.bash,1.5)),i.bash>2.6&&(i.bash=0,n.gate.hp-=11,n.ev.push({t:"ram",x:kn.x,y:n.p.y+1.5,z:kn.z}))),(t.rest-=e)<0&&s.length<5&&t.sortie<5){t.rest=17;let r=[["gleaner","gleaner"],["gleaner","lancer"],["gleaner","gleaner","gleaner"],["lancer","shellback"],["gleaner","lancer"]][t.sortie++],a=t.sortie%2?1:-1;ax(n,t,r,{x:252,z:118+a*25}),me(n,"They are coming round the wall!","warn")}n.gate.hp<=0&&(n.gate.hp=0,n.ev.push({t:"gate"}),me(n,"The gate is down! Inside!","good"),i&&(i.stop=!0,lo(n,i.id)),t.ebb=hx(n,!0).id);return}for(let r of n.f)r.lent&&(r.escort=0)}function hx(n,t){let e=t?{war:!0,keep:!0,aware:!0,notice:1}:{truce:!0,keep:!0};if(t)for(let[i,s,r]of[["shellback",262,116],["lancer",264,122],["lancer",264,113],["gleaner",270,126]])tn(n,i,s,r,{...e,hornT:-1});return tn(n,"ebb",270,118,{...e,role:"ebb",name:"Mother Ebb"})}function Tp(n){n.gate.hp=0,n.ev.push({t:"gate"});let t=hx(n,!1);n.p.x=258,n.p.z=119.5,t.yaw=-1.57,n.talk={id:t.id,role:"ebb",node:"parley"}}function ra(n,t){n.met.peace=t,n.story=6,n.battle=null;for(let e of n.f)if(e.war||e.role==="ebb"||e.lent){if(!si(e))continue;e.truce=!0,e.war=!1,(e.role!=="ebb"||t===2)&&(e.enc=!0)}en(n,25),n.owed+=120,Re(n,"lead",80),n.ev.push({t:"won"},{t:"save"})}function xp(n,t,e){if(!t?.you&&!t?.follow&&!t?.lent)return!1;if(e.kind==="annick"&&e.side==="outlaw"&&!n.met.annick&&e.hp<e.max*.35){e.hp=Math.max(e.hp,12);for(let i of n.f)i.site==="gloam"&&(i.truce=!0,i.aware=!1);return n.talk={id:e.id,role:"annick",node:"yield"},!0}if(e.kind==="ebb"&&e.side==="host"&&n.story===5&&e.hp<e.max*.3){e.hp=Math.max(e.hp,12);for(let i of Wl(n))i.truce=!0,i.aware=!1;return e.truce=!0,n.talk={id:e.id,role:"ebb",node:"yield"},!0}return!1}var Ep={road:"Walk the east road and hang what you find",drill:"Drill the recruits until they stop flinching",grain:"Bring grain up from the Quay"};function S2(n){if(n.owed+=Math.ceil(Vn[n.rank].pay/3),n.order){let e=ne(n)<.55+$e(n,"lead")*.005,i=n.order;if(n.order=null,e){if(en(n,3),Re(n,"lead",22),i==="grain"&&n.bag.salve++,i==="drill")for(let s of n.f)s.follow&&(s.max+=6,s.hp=s.max);me(n,{road:"Your patrol is back, whole, with two outlaws fewer on the road.",drill:"The recruits no longer close their eyes when they swing.",grain:"The grain came in, with a jar of salve for your trouble."}[i],"good")}else en(n,-1),me(n,{road:"Your patrol came back carrying one of its own. He will live.",drill:"A recruit broke a wrist at drill. The others saw.",grain:"The grain cart came back empty. Nobody saw anything."}[i],"warn")}let t=n.W.bells.filter(e=>e.rung&&e.id!=="home");if(n.rank>0&&t.length&&!n.battle&&!n.alarm&&n.story!==2&&n.day-(n.lastRaid??0)>(n.met.peace?5:2)&&ne(n)<.4){n.lastRaid=n.day;let e=Hl(n,t);n.alarm={at:e.id,t:260},n.ev.push({t:"alarm",at:e.id}),me(n,`${e.name} is ringing the alarm. ${ye(e.id).name} is under attack.`,"warn")}}function ux(n){let t=ye("home"),e=i=>n.f.some(s=>s.role===i);n.story>=3&&n.story<5&&!e("captive")&&tn(n,"captive",t.x+15,t.z-9,{role:"captive",name:"Tobit Sedge",named:!0,keep:!0}),n.met.annick===1&&n.story>=3&&!e("annick")&&tn(n,"annick",t.x-2,t.z-12,{side:"watch",role:"annick",name:"Red Annick",named:!0,keep:!0}),n.met.peace===1&&!e("ebb")&&tn(n,"ebb",-168,-150,{side:"watch",role:"ebb",name:"Mother Ebb",named:!0,keep:!0}),n.story>=6&&(n.gate.hp=0)}var yp=ux;function vp(n,t){if(n.seenDay!==n.day){let i=n.seenDay===void 0;n.seenDay=n.day,i||S2(n)}for(let i of n.carts)y2(n,i,t);v2(n,t),w2(n,t);let e=n.alarm;if(e){let i=ye(e.at);hi(n.p,i)<62?Iu(n,{kind:"hold",at:e.at,waves:M2(n),rest:4}):!n.talk&&(e.t-=t)<0&&(n.alarm=null,ox(n,e.at))}}function _p(n){let t=n.battle;if(n.duty&&!n.duty.done&&["escort","raid","watch"].includes(n.duty.type)&&Gl(n,"You were carried home. The duty went on without you, and badly."),!!t)if(n.f=n.f.filter(e=>!e.war),n.p.hp=n.p.max,t.kind==="gate"){for(let e of n.carts)e.kind==="ram"&&lo(n,e.id);n.f=n.f.filter(e=>!e.lent),n.battle=null,n.gate.hp=100,n.p.x=Bs.x-6,n.p.z=Bs.z+1}else{let e=ye(t.at);t.rest=7,t.lose=0,n.p.x=e.x+4,n.p.z=e.z+5}}var Mp=(n,t,e)=>{let i=n.duty;i&&!i.done&&i.type==="watch"&&!i.t&&n.clock>=5&&n.clock<=20&&e(i,9,"Wait for dark",()=>{n.clock=20.2});for(let s of n.carts)s.side==="host"&&e(s,4,sx(n,{...s,side:"host"},0).length||n.f.some(r=>si(r)&&r.side==="host"&&hi(r,s)<14)?"The sledge is still guarded":"Burn the sledge",()=>{n.f.some(r=>si(r)&&r.side==="host"&&hi(r,s)<14)||(rx(n,s),i?.cart===s.id&&Os(n))});n.story===5&&!n.battle&&n.gate.hp>0&&(e(Bs,6,"Call up the ram",()=>lx(n)),e(kn,7,"Call out to the gate",()=>{let s=n.f.find(r=>r.role==="keeper")??tn(n,"gleaner",kn.x+3,kn.z,{role:"keeper",name:"Voice at the gate",truce:!0,keep:!0});n.talk={id:s.id,role:"keeper",node:"start"}}))};function R2(n){let t=n.battle,e=n.f.find(a=>a.role==="captain"),i=a=>ye(a),s=(a,o)=>({x:a?.x,z:a?.z,text:o});if(t)return t.kind==="gate"?n.gate.hp>0?s(n.carts.find(a=>a.id===t.ram)??kn,"Keep the ram moving, and the Host off it"):s(i("reed"),"Find Mother Ebb inside Reedgate"):s(i(t.at),t.rest>0?`Hold ${i(t.at).name}. They are gathering`:`Hold ${i(t.at).name}. ${Wl(n).length} still standing`);if(n.alarm)return s(i(n.alarm.at),`${i(n.alarm.at).name} is under attack. Get there`);let r=n.duty;return r?r.done?s(e,"Report to Captain Marrin"):s(r,r.type==="watch"&&r.t?"Keep the watch":r.text):n.met.captain?n.story===1?s(e,"The Host is coming. Make ready with Captain Marrin"):n.story===3?s(n.f.find(a=>a.role==="captive"),"Speak with the prisoner in Sallow End"):n.story===4?s(e,"Ask Captain Marrin about the wall"):n.story===5?s(Bs,"End it at Reedgate, by ram or by word"):n.story===0&&n.W.bells.every(a=>a.rung)?s(e,"All the bells ring. Tell Captain Marrin"):s(null,"Ask Captain Marrin for an assignment, or go your own way"):s(e,"Report to Captain Marrin")}function C2(n){let t=n.battle,e=n.duty,i=[],s=n.carts.find(r=>r.id===(t?.ram??e?.cart));return t&&t.kind!=="gate"&&t.waves.length>1&&i.push([`Attack ${Math.min(t.i+1,t.waves.length)} of ${t.waves.length}`,1-t.lose/20]),t?.kind==="gate"&&n.gate.hp>0&&i.push(["The gate",n.gate.hp/100]),s&&s.side==="watch"&&i.push([s.kind==="ram"?"The ram":"The cart",s.hp/s.max]),e?.type==="watch"&&e.t&&!e.done&&i.push(["Until dawn",Vt(e.t/62)]),i}var I2="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Lu=`uniform sampler2D tDepth; uniform mat4 pInv; 
vec3 vpos(vec2 u){ vec4 p=pInv*vec4(vec3(u,textureLod(tDepth,u,0.).r)*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,Du=class{constructor(t){this.r=t,this.cam=new qr(-1,1,1,-1,0,1),this.quad=new Se(new Rn(2,2)),this.quad.frustumCulled=!1,this.scene=new Ds,this.scene.add(this.quad),this.waves=Array.from({length:4},()=>new Ce(0,0,0,0));let e=(s,r)=>new Dn({vertexShader:I2,fragmentShader:s,uniforms:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,{value:o}])),depthTest:!1,depthWrite:!1}),i=()=>new pt;this.ao=e(`varying vec2 v; uniform mat4 proj; uniform vec2 res; ${Lu}
      void main(){ vec3 p=vpos(v); if(-p.z>70.){ gl_FragColor=vec4(1.); return; }
        vec3 n=normalize(cross(dFdx(p),dFdy(p))); float rot=ign(gl_FragCoord.xy)*6.2832, occ=0.;
        float R=1.1, sr=R*proj[1][1]/-p.z*.5; 
        for(int i=0;i<14;i++){ float t=(float(i)+.5)/14., a=rot+float(i)*2.39996; 
          vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*sr*t; vec3 d=vpos(v+o)-p; float l=dot(d,d);
          occ+=max(0.,dot(d,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.,0.,l)*(.25+t); }
        gl_FragColor=vec4(vec3(clamp(1.-occ*.22,0.,1.)),1.); }`,{tDepth:null,pInv:null,proj:null,res:i()}),this.aoBlur=e("varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++) s+=texture2D(t,v+(vec2(x,y)+.5)*px).r; gl_FragColor=vec4(vec3(s/16.),1.); }",{t:null,px:i()}),this.haze=e(`varying vec2 v; uniform sampler2D t,tAO; uniform float aoAmt,dens,low,time; uniform vec3 fogC,sunC,sunD,eye; uniform mat4 camW; ${Lu}
      void main(){ vec3 c=texture2D(t,v).rgb; c=min(c,vec3(40.)); float raw=textureLod(tDepth,v,0.).r; vec3 p=vpos(v); float d=length(p);
        if(raw<.9999999){ c*=mix(1.,textureLod(tAO,v,0.).r,aoAmt);
          vec3 w=(camW*vec4(p,1.)).xyz, r=(w-eye)/d; float s=max(dot(r,sunD),0.);
          float fd=min(d,300.)+max(d-300.,0.)*.22, far=1.-exp(-pow(fd*dens,1.35)); // distance haze, then mist lying in the low ground
          float y0=eye.y, y1=w.y, k=.16, a=abs(y1-y0)<.05?exp(-k*max(y0,0.)):(exp(-k*max(y0,0.))-exp(-k*max(y1,0.)))/(k*(y1-y0)); float n=.75+.25*sin(w.x*.05+time*.12+1.7*sin(w.z*.043)); float mist=1.-exp(-d*low*max(a,0.)*n);
          vec3 f=mix(fogC,sunC,pow(s,7.)*.55); c=mix(c,f,clamp(1.-(1.-far)*(1.-mist),0.,.97)); }
        else { vec3 r=normalize((camW*vec4(p,0.)).xyz); float s=max(dot(r,sunD),0.), q=1.-exp(-pow(370.*dens,1.35)); c=mix(c,mix(fogC,sunC,pow(s,7.)*.55),.95*q*exp(-max(r.y,0.)*mix(8.,1.7,q*q))); } // the same haze stands in front of the low sky
        gl_FragColor=vec4(c,1.); }`,{t:null,tAO:null,tDepth:null,pInv:null,aoAmt:1,dens:.002,low:0,time:0,fogC:null,sunC:null,sunD:null,eye:null,camW:null}),this.down=e(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float thr;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*px).rgb,vec3(30.)); return c; }
      void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)); vec3 c=s(vec2(0));
        vec3 r=a*.15+b*.06+c*.16; if(thr>0.){ float l=max(r.r,max(r.g,r.b)); r*=smoothstep(thr*.55,thr*1.9,l); r/=1.+l*.04; } gl_FragColor=vec4(r,1.); }`,{t:null,px:i(),thr:0}),this.up=e(`varying vec2 v; uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(t,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)))/16.; gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.); }`,{t:null,b:null,px:i(),k:1}),this.rays=e(`varying vec2 v; uniform sampler2D t; uniform vec2 sun; uniform float on; ${Lu}
      void main(){ vec2 d=(sun-v)/64.; vec2 u=v+d*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
        for(int i=0;i<64;i++){ float sky=step(.9999999,texture2D(tDepth,u).r); vec2 q=u-sun; q.x*=1.7; c+=min(texture2D(t,u).rgb,vec3(3.))*sky*w*exp(-dot(q,q)*16.); w*=.972; u+=d; }
        gl_FragColor=vec4(c/64.*on,1.); }`,{t:null,tDepth:null,pInv:null,sun:i(),on:1}),this.final=e(`varying vec2 v; uniform sampler2D t,tB,tR; uniform vec2 res,sun; uniform float time,flash,ca,fade,sat,sunOn,bloomK; uniform vec4 waves[4]; uniform vec3 tint,sunCol; ${Lu}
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
        col*=1.-smoothstep(.12,.95,r2*1.9)*.26; 
        col=aces(col*2.15); 
        float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,sat); 
        col=mix(col,col*col*(3.-2.*col),.3); col+=vec3(.002,0.,.006)*(1.-l);
        col=mix(col*12.92,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        col+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453)-.5  )*.012;
        gl_FragColor=vec4(col*fade,1.); }`,{t:null,tB:null,tR:null,tDepth:null,pInv:null,res:i(),sun:i(),time:0,flash:0,ca:.03,fade:1,sat:1.1,sunOn:1,bloomK:.5,waves:this.waves,tint:new zt(1,.8,.6),sunCol:new zt}),this.targets=[]}size(t,e,i){this.targets.forEach(r=>{r.depthTexture?.dispose(),r.dispose()}),this.targets=[];let s=(r,a,o={})=>{let l=new li(Math.max(1,r|0),Math.max(1,a|0),{type:ci,depthBuffer:!1,...o});return this.targets.push(l),l};this.w=t,this.h=e,this.q=i,this.main=s(t,e,{depthBuffer:!0,samples:i.aa,depthTexture:new Zi(t,e,Nn)}),this.dofRT=s(t,e),this.aoA=s(t/2,e/2,{type:Hn}),this.aoB=s(t/2,e/2,{type:Hn}),this.raysRT=s(t/4,e/4),this.mips=[],this.ups=[];for(let r=1;r<=6;r++)this.mips.push(s(t>>r,e>>r)),r<6&&this.ups.push(s(t>>r,e>>r))}pass(t,e,i){for(let s in i){let r=t.uniforms[s];r.value?.isVector2&&Array.isArray(i[s])?r.value.set(...i[s]):r.value=i[s]}this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i){let{w:s,h:r}=this,a=this.main.depthTexture,o=e.projectionMatrixInverse;this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(t,e),this.q.ao&&(this.pass(this.ao,this.aoA,{tDepth:a,pInv:o,proj:e.projectionMatrix,res:[s,r]}),this.pass(this.aoBlur,this.aoB,{t:this.aoA.texture,px:[2/s,2/r]})),this.pass(this.haze,this.dofRT,{t:this.main.texture,tAO:this.aoB.texture,aoAmt:this.q.ao?.85:0,tDepth:a,pInv:o,dens:i.dens,low:i.low,time:i.time,fogC:i.fogC,sunC:i.sunCol,sunD:i.sunD,eye:e.position,camW:e.matrixWorld});let l=this.dofRT;this.mips.forEach((c,h)=>{this.pass(this.down,c,{t:l.texture,px:[1/l.width,1/l.height],thr:h?0:1.3}),l=c});for(let c=4;c>=0;c--)this.pass(this.up,this.ups[c],{t:l.texture,b:this.mips[c].texture,px:[1/l.width,1/l.height],k:.95}),l=this.ups[c];this.q.rays&&this.pass(this.rays,this.raysRT,{t:this.dofRT.texture,tDepth:a,pInv:o,sun:i.sun,on:i.sunOn}),this.pass(this.final,null,{t:this.dofRT.texture,tB:l.texture,tR:this.raysRT.texture,tDepth:a,pInv:o,res:[s,r],sun:i.sun,sunOn:i.sunOn*i.sunVis,time:i.time,flash:i.flash,ca:i.ca,fade:i.fade,sat:i.sat,tint:i.tint,sunCol:i.sunCol})}};var Uu=[{px:45e4,aa:0,ao:!1,dof:!1,rays:!1,shadow:1024},{px:9e5,aa:0,ao:!1,dof:!1,rays:!0,shadow:2048},{px:15e5,aa:4,ao:!0,dof:!1,rays:!0,shadow:2048},{px:24e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096},{px:52e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096}],Nu=19.5,ku=class{level=Uu.length-1;done=!1;limit=Nu;seen=[];buf=[];sum=0;wait=500;set(t){let e=t!==this.level;return this.level=t,e&&(this.wait=250),e}frame(t){if(this.wait>0)return this.wait-=t,!1;this.buf.push(t),this.sum+=t;let[e,i]=this.done?[90,3e3]:[24,600];if(this.buf.length<e&&(this.sum<i||this.buf.length<4))return!1;let s=this.buf.sort((l,c)=>l-c).slice(0,Math.max(3,Math.floor(this.buf.length*.9))),r=s.reduce((l,c)=>l+c)/s.length;if(this.buf=[],this.sum=0,this.done){let l=this.drop;if(this.drop=null,l&&r>l.m*.9)return this.limit=l.m*1.25,this.set(l.level);let c=this.slow;return this.slow=r>this.limit,!this.slow||!c||!this.level?!1:(this.drop={level:this.level,m:r},this.set(this.level-1))}if(this.seen.push({level:this.level,m:r}),r>Nu&&this.level>0)return this.set(r>100?0:Math.max(0,this.level-(r>45?2:1)));let a=Math.min(...this.seen.map(l=>l.m)),o=r<=Nu?{level:this.level,m:r}:this.seen.find(l=>l.m<=a*1.1);return this.done=!0,this.limit=Math.max(Nu,o.m*1.25),this.set(o.level)}};var Ue=n=>{n.talk=null},Kt=(n,t,e={})=>{n.talk={...n.talk,...e,node:t}},yt=(n,t,e=!1)=>({label:n,go:t,off:e}),gr=(n,t,e,i)=>yt(`${i} (${t} coins)`,()=>{n.bag.coin-=t,e(),n.ev.push({t:"loot"})},n.bag.coin<t),aa=(n,t)=>Math.max(1,Math.round(t*(1-$e(n,"speech")*.003)*(n.standing>60?.9:1))),Ap=(n,t,e="speech")=>Math.min(.95,t+$e(n,e)*.008+Math.max(0,n.standing)*.001),P2={start(n){let t=n.duty?.done,e=sa(n),i=[];return n.offences?{text:`Put your hands where I can see them. I have ${n.offences===1?"a complaint":n.offences+" complaints"} against you from our own people. The Watch does not do that. You will pay for it, in coin or in labour.`,opts:[yt(`Pay the fine (${n.offences*15} coins)`,()=>{n.bag.coin-=n.offences*15,n.offences=0,Kt(n,"fined")},n.bag.coin<n.offences*15),yt("Dig latrines for a day",()=>{n.offences=0,n.owed=Math.floor(n.owed/2),Ru(n,19),Kt(n,"dug")}),yt("Leave",()=>Ue(n))]}:(t&&i.push(yt("Report the duty done",()=>{let s=(n.arms[n.p.w]??1)<.4,r=ap(n);s&&(n.owed=Math.max(0,n.owed-5),en(n,-2)),Kt(n,"paid",{pay:r,worn:s})})),n.duty?t||i.push(yt("Ask about my duty",()=>Kt(n,"duty"))):i.push(yt("Ask for an assignment",()=>{Bl(n),Kt(n,"duty")})),n.owed&&i.push(yt(`Collect ${n.owed} coins of pay`,()=>{n.bag.coin+=n.owed,n.owed=0,n.ev.push({t:"loot"}),Kt(n,"start")})),n.story===0&&n.W.bells.every(s=>s.rung)&&i.unshift(yt('"All four bells are ringing, Captain."',()=>{n.story=1,n.duty=n.duty?.done?n.duty:null,Kt(n,"council")})),n.story===1&&i.unshift(yt("Make ready for the Host",()=>Kt(n,"ready"))),n.story===4&&i.unshift(yt('"Who sold the stone for the sea wall?"',()=>Kt(n,"wall"))),n.rank>2&&!n.order&&i.push(yt("Give the day's orders",()=>Kt(n,"orders"))),op(n)?i.unshift(yt('"You wanted to see me, Captain?"',()=>{n.rank++,n.owed+=Vn[n.rank].pay*2,n.ev.push({t:"rank"},{t:"save"}),Kt(n,"rank")})):e&&i.push(yt("Ask about promotion",()=>Kt(n,"when"))),i.push(yt("Ask about the silent bells",()=>Kt(n,"bells")),yt('"Captain."',()=>Ue(n))),{text:n.met.captain?Sp(n,["Well? I have a province to hold and a pen that leaks.","You are still upright. Good. That puts you ahead of most.","Stand easy. What is it?"]):"So you are the new one. I am Captain Marrin. You will sleep in the long house, eat what you are given, and walk where I send you. In return the Watch pays you, feeds you, and buries you decently. Three of our bells have gone silent. Until they ring, every village east of the river is blind.",opts:(n.met.captain=1,i)})},duty:n=>({text:`${ao[n.duty.type].name}. ${n.duty.text} ${n.duty.pay} coins when it is done. It is on your map.`,opts:[yt('"At once, Captain."',()=>Ue(n))]}),paid:n=>({text:`Good. ${n.talk.pay} coins on the ledger. People sleep better for it, and some of them will even say so.${n.talk.worn?" Now show me that blade. No. That is a saw. Five coins docked, and Osk before supper.":""}`,opts:[yt("Continue",()=>Kt(n,"start"))]}),fined:n=>({text:"Then it is settled. Do not make me write your name in that column again.",opts:[yt("Continue",()=>Kt(n,"start"))]}),dug:n=>({text:"You smell of honest work. Half your back pay is forfeit as well. We are square.",opts:[yt("Continue",()=>Kt(n,"start"))]}),rank:n=>({text:`I do not promote people for being good with a blade. I promote the ones who come back, and bring others back with them. Kneel. Rise, ${Vn[n.rank].name}. ${Vn[n.rank].men===1?"You may take one soldier":`You may take ${Vn[n.rank].men} soldiers`} along, if they will follow you.`,opts:[yt('"Thank you, Captain."',()=>Ue(n))]}),when:n=>{let t=sa(n),e=[];return n.duties<t.duties&&e.push(`${t.duties-n.duties} more ${t.duties-n.duties===1?"duty":"duties"} done`),n.standing<t.standing&&e.push("a better name among the people here"),ki(n)<t.bells&&e.push(`${t.bells-ki(n)} more of our bells back`),n.story<(t.story??0)&&e.push(t.story===3?"you stand when the Host comes for this village":"this war ended, one way or the other"),{text:`${t.name}? I would want to see ${e.join(", and ")}. Skill does not come into it. I have buried skill.`,opts:[yt('"Understood."',()=>Kt(n,"start"))]}},council:n=>({text:"I heard. So did they. The Host has stopped raiding, and that is worse. They are gathering at Reedgate, every one of them, and there is one village worth burning on this side of the river. We have two days, perhaps. You have earned a say in how we spend them.",opts:[yt('"Then let us spend them well."',()=>Kt(n,"ready"))]}),ready:n=>{let t=n.met,e=(t.archers??0)+(t.militia??0)+(t.stakes??0),i=(s,r,a)=>yt(t[s]?`${r} (done)`:r,()=>{t[s]=1,n.clock=9,n.day++,n.ev.push({t:"save"}),Kt(n,"ready",{then:a})},!!t[s]||e>1);return{text:n.talk.then??(e>1?"That is all the time we have. When you are ready, I will have the Goodwife rung, and then there is no more getting ready.":`There is time for ${e?"one more thing":"two things, and no more"}. What first?`),opts:[i("archers","Send to Tarry Quay for archers","Three came. Bram says they are the three he can spare, and that he wants them back."),i("militia","Put spears in the villagers' hands","Four stepped forward. Osk found spears. Nobody found the right words, so we drilled."),i("stakes","Cut stakes and dig the road","The east road is a hedge now. They will bleed on it before they reach us."),yt("Ring the alarm",()=>{Ue(n),wp(n)}),yt('"Not yet."',()=>Ue(n))]}},wall:n=>({text:"Close the door. I was quartermaster. The wall wanted four hundred loads of stone, and the lords wanted a cheaper winter. I signed for the stone, and I signed for the sale of it. When the sea came through, the fen people walked three nights to Kettlebridge, and I was ordered to bar it. I barred it. I have counted them every night since. That is who the Host is. Now you know what you are wearing.",opts:[yt('"The whole Watch will hear this."',()=>{n.met.told=1,en(n,6),n.story=5,Kt(n,"told")}),yt('"Nobody will hear it from me. But it ends."',()=>{n.met.told=2,n.owed+=60,n.story=5,Kt(n,"kept")})]}),told:n=>({text:"Good. I have been waiting eleven years for someone with the stomach to say it. I will stand in the yard and read out the ledger myself. Then go to Reedgate and end this. Take the ram, or take the truth. I no longer get to choose which.",opts:[yt('"I will see it ended."',()=>Ue(n))]}),kept:n=>({text:"That is a kindness, and I do not think it is a good one. End it, then. The ram is on the road below Reedgate. Or walk up and knock. You would be the first of us who did.",opts:[yt('"I will see it ended."',()=>Ue(n))]}),orders:n=>({text:"The chair is hard and the candle is short. What are they doing today?",opts:[...Object.entries(Ep).map(([t,e])=>yt(e,()=>{n.order=t,Kt(n,"ordered")})),yt("Later",()=>Kt(n,"start"))]}),ordered:n=>({text:"Done. You will hear in the morning how it went. That is the worst part of the rank. You are not there.",opts:[yt("Continue",()=>Kt(n,"start"))]}),bells:n=>{if(n.met.peace)return{text:n.met.peace===1?"There are lights on Larkmoor at night now. Cook fires. I used to dread lights. Some of theirs would not lay down the sickle, and some of ours would not either. That is your work now.":"Reedgate is ash. We won, and I keep waiting to feel it. There are still bands of them in the reeds, with nothing left to go home to. Mind the bells.",opts:[yt("Continue",()=>Kt(n,"start"))]};let t=n.W.bells.filter(e=>!e.rung).map(e=>({gloam:"Old Hob hangs in Gloamwood, past Kettlebridge. Red Annick holds it. She wore our colours once.",shard:"The Widow is up on Shardfell. Shellbacks: armour like a boat hull. Take an axe, or something that punches through.",fen:"Drowned Tom is in the fen, in the chapel that sank. Do not go alone. I mean that."})[e.id]);return{text:t.length?t.join(" "):"All four, ringing. I did not think I would hear it again. The Mere Host is not beaten, but it can no longer come quietly.",opts:[yt("Continue",()=>Kt(n,"start"))]}}},L2={"Wat Pellow":["I was a barrel maker. Turns out a shield is only a barrel that lost its nerve.","My sister is at Tarry Quay. If you pass, tell them the cough is gone. It is not, but tell them.","You came back for us on the road. I will not forget it."],"Ines Carrow":["Watch their shoulders, not the blade. The blade lies.","Annick taught me to fight. Then one night she took six of us and the pay chest, and went into the wood.","If it comes to it with Annick, do not hesitate. She taught me that as well."],"Dunstan Hale":["Forty years in the Watch and I have been Captain of nothing. Best decision I never made.","I heard the Host sing once, out on the fen. Hundreds of them, in rows, very low. I have not slept near water since.","When I go, give my boots to Wat. He will say no. Insist."]},D2={start(n,t){return{text:(n.bonds[t.name]??0)>2?`There you are. Sit, sit. ${t.name.split(" ")[0]} saved you a place.`:Sp(n,["Off duty? Then you owe somebody a drink.","Long house is warm and the dice are only slightly crooked.","Pull up a stool, soldier."]),opts:[yt("Share a drink (2 coins)",()=>{n.bag.coin-=2;let i=Math.min(2,Math.floor((n.bonds[t.name]??0)/2));n.bonds[t.name]=(n.bonds[t.name]??0)+1,n.drank!==n.day&&(n.drank=n.day,en(n,1.5)),Kt(n,"drink",{i})},n.bag.coin<2),yt("Play Drowned Man's Dice",()=>Kt(n,"dice",{pot:0,rolls:0})),yt("Train together (3 hours)",()=>{if(n.trained===n.day)return Kt(n,"tired");n.trained=n.day,n.clock=(n.clock+3)%24;let i=Ni[n.p.w].skill;Re(n,i,45),Re(n,"athl",15),Kt(n,"trained")}),yt("Sleep in your bunk until morning",()=>{Ru(n),Ue(n),me(n,`Day ${n.day}. You wake rested.`,"good")}),yt("Leave",()=>Ue(n))]}},drink:(n,t)=>({text:L2[t.name][n.talk.i],opts:[yt("Continue",()=>Kt(n,"start"))]}),trained:n=>({text:"Again. Again. Better. Your guard drops when you are pleased with yourself.",opts:[yt("Continue",()=>Kt(n,"start"))]}),tired:n=>({text:"Not twice in one day. I can barely lift this cup.",opts:[yt("Continue",()=>Kt(n,"start"))]}),dice:n=>{let t=n.talk,e=n.talk.bust;return e?{text:`A one. The drowned man takes it all.${e>1?` ${e} coins gone.`:""}`,opts:[yt("Play again",()=>Kt(n,"dice",{pot:0,rolls:0,bust:0})),yt("Enough",()=>Kt(n,"start",{bust:0}))]}:{text:t.rolls?`You rolled a ${t.die}. ${t.pot} coins on the table. Roll a one and you lose them, and 3 of your own.`:"Roll as often as you dare. Every roll adds its number to your pile. Stop, and the pile is yours. Roll a one, and the drowned man takes it, with 3 coins of your own.",opts:[yt("Roll",()=>{let i=1+Math.floor(ne(n)*6);n.ev.push({t:"dice"}),i===1?(n.bag.coin-=3,n.talk={...t,bust:t.pot+3}):n.talk={...t,die:i,pot:t.pot+Math.ceil(i/2),rolls:t.rolls+1}},n.bag.coin<3),yt(t.rolls?`Take the ${t.pot} coins`:"Not today",()=>{n.bag.coin+=t.pot,Kt(n,"start")})]}}},mx=(n,t)=>{let e=n.p.w,i=Math.ceil((1-n.arms[e])*14),s=[];return i>0&&s.push(gr(n,i,()=>{n.arms[e]=1,n.ev.push({t:"hone"})},`Mend your ${Ni[e].name.toLowerCase()}`)),[...s,...t,yt("Leave",()=>Ue(n))]},N2={start:n=>{let t=mr[n.armorLv+1],e=na.filter(i=>n.arms[i]===void 0).slice(0,3).map(i=>gr(n,aa(n,Ni[i].price),()=>{n.arms[i]=1,Re(n,"speech",5)},Ni[i].name));return t&&e.push(gr(n,aa(n,t.price*(n.rank>1?.7:1)),()=>{n.armorLv++,n.p.armor=mr[n.armorLv].v},t.name)),e.push(gr(n,aa(n,6),()=>{n.bag.stone++},"Whetstone")),{text:n.rank>1&&t?"Corporals and up get the Watch allowance on armour. Do not tell me it is not enough. I know it is not enough.":"Steel does not care how brave you are. Keep it sharp, keep it dry, and bring it back.",opts:mx(n,e)}}},k2={start:n=>({text:"Everything here came down the river or across it. Ask me no questions about which.",opts:mx(n,[gr(n,aa(n,9),()=>{n.bag.salve++,Re(n,"speech",2)},"Salve"),gr(n,aa(n,8),()=>{n.bag.arrows+=10},"10 arrows"),gr(n,aa(n,12),()=>{n.bag.bolts+=8},"8 bolts"),gr(n,aa(n,7),()=>{n.bag.stone++},"Whetstone"),yt(`Sell venison (6 coins each, you have ${n.bag.meat})`,()=>{n.bag.coin+=6*n.bag.meat,n.bag.meat=0},!n.bag.meat)])})},U2={start:n=>({text:ki(n)?"I heard it! Right across the valley. My mother used to say a bell is only a promise you can hear.":"The Goodwife is the last of our bells still ringing. The Host came up out of the mere eleven winters ago, when the old sea wall broke. They wear what the water gave them. They are not ghosts. They bleed. People forget that, and run.",opts:[yt("Ask what is worth finding out there",()=>Kt(n,"rumor")),yt("Ask for a blessing",()=>Kt(n,"bless")),yt("Leave",()=>Ue(n))]}),rumor:n=>{let t=n.W.chests.find(e=>!e.open);return{text:t?{0:"The north tower at Kettlebridge. The old garrison left a spear chest under it.",1:"They buried a knight with a fine longsword at Lark Barrow, up on the moor. The dead do not mind sharing.",2:"Annick keeps her takings beside Old Hob.",3:"A crossbowman went up to the Widow and never came down.",4:"The sunken chapel had silver, once.",5:"South of the Gloamwood road a tinker hid his savings. He never went back.",6:"Far west on the moor, a hunter's cache."}[t.id]+" I will mark it for you.":"You have turned over every stone I know of.",opts:[yt('"Thank you, Maud."',()=>{t&&(t.known=!0),Ue(n)})]}},bless:n=>({text:"I have none to give. I have soup. Soup has saved more soldiers.",opts:[yt("Eat the soup",()=>{n.p.hp=n.p.max,n.ev.push({t:"heal"}),Ue(n)})]})},dx={"Hesta Rook":[["Cabbages do not care who holds the river. I like that about them.","My sister is at Kettlebridge. She used to ring their bell for weddings."],["I dug two graves by the north wall and then I came back and thinned the leeks. What else would I do?"],"Turn a bed for her","You turn the bed. She corrects your grip twice, and then not again.","athl"],"Ned Coppin":[["Ash splits clean. Elm fights you. The Captain is elm.","I was nine years in the Watch. Nobody tells you how much of it is carrying."],["I heard you held the line. I was on it, forty paces down. You were too busy to wave."],"Split logs with him","You split until your palms sting. Ned stacks, and counts under his breath, and gives you the last of his cheese.","pole"],"Joan Pell":[["Three coins. Two if you tell me the road is clear, and mean it.","No salt since the quay bell stopped. Folk will eat grey meat and say nothing. That is how you know they are frightened."],["Salt on the table again. You did that, you and the carters. Take an apple."],"Mind the stall a while","You sell eleven apples and a pot. Somebody argues over every one of them.","speech"],"Hugh Dray":[["That wheel has been to Tarry Quay more often than most people here.","I drove with no escort once. Once."],["They burned my brother\u2019s cart and left the horse standing in the road. Who does that? Who unhitches the horse?"],"Help him grease the axles","It is filthy work. He tells you which fords are honest, and what a horse does with its ears before it bolts.","ride"],"Sib Alder":[["There was a light on the fen again. Nobody has business out there with a light.","You walk quieter than the last one. The last one did not come back."],["I found a reed hood in the barley. It was very small. I buried it."],"Walk the hedges with her","She shows you a hare form, a fox run, and the place where somebody lay watching the village two nights ago.","surv"],"Old Gib":[["I rang that bell the winter the river froze. They walked over it. We rang until the rope cut us.","Sit down. You make the place look attacked."],["I knew Ebb\u2019s people when I was a boy. They had the best orchards on the river. Put that in your report."],"Sit with him","He shows you how his sergeant used to hold a guard, slowly, with a walking stick. It is better than yours.","sword"]},F2={start(n,t){let e=dx[t.name],i=[yt("Leave",()=>Ue(n))];return e&&n.met.chore!==n.day&&n.clock>6.4&&n.clock<17&&i.unshift(yt(e[2],()=>{n.met.chore=n.day,n.clock+=1,Re(n,e[4],30),en(n,1),Kt(n,"chore")})),{text:Sp(n,e?e[n.story>2?1:0]:["If the bell goes at night, we bar the door and count heads.","There was a light on the fen again. Nobody has business out there with a light.","My boy wants to join the Watch. Talk him out of it, would you?",n.standing>40?"You are the one who walks the east road. Bless you for it.":"New, are you? Do not let the Captain frighten you."]),opts:i}},chore:(n,t)=>({text:dx[t.name][3],opts:[yt("Continue",()=>Ue(n))]})},z2={start:(n,t)=>({text:t.follow?"Right behind you.":n.rank?"Road is quiet. That is what worries me. Need a hand with something?":"Keep to the road, recruit, and keep your shield up.",opts:[t.follow?yt('"Hold here."',()=>{t.follow=!1,t.home={x:t.x,z:t.z},xs(n).forEach((e,i)=>e.slot=i),Ue(n)}):yt(Vn[n.rank].men?`"Fall in behind me." (${xs(n).length} of ${Vn[n.rank].men})`:'"Come with me." (needs the rank of Watchman)',()=>{lp(n,t)&&(me(n,`${t.name} falls in behind you.`,"good"),Ue(n))},xs(n).length>=Vn[n.rank].men),yt("Ask for news",()=>Kt(n,"news")),yt("Leave",()=>Ue(n))]}),news:n=>({text:n.W.bells.some(t=>!t.rung)?"If you meet a scout on its own, do not laugh. Kill it or hide from it. Once that horn sounds you have a few breaths, no more.":"Quiet since the bells came back. I had forgotten what quiet was for.",opts:[yt("Continue",()=>Kt(n,"start"))]})},gx=n=>n.f.filter(t=>t.toll&&t.hp>0),fx=n=>{for(let t of gx(n))t.truce=!1,t.aware=!0,t.notice=1;Ue(n)},px=n=>{for(let t of gx(n))t.role=void 0,t.home={x:t.x+60,z:t.z+40},t.route=t.home;Ue(n)},O2={start:n=>{let t=Math.min(n.bag.coin,15),e=r=>`${Math.round(r*100)}%`,i=Ap(n,.3),s=Ap(n,.15+xs(n).length*.15+n.rank*.06,"speech");return{text:"Hold there, soldier. This stretch of road belongs to us now. Call it a toll. Call it whatever helps.",opts:[yt(`Pay ${t} coins`,()=>{n.bag.coin-=t,px(n)},t<5),yt(`Persuade: "The Host is a mile off. Go home." (${e(i)})`,()=>{ne(n)<i?(Re(n,"speech",30),en(n,3),Kt(n,"fine")):(Re(n,"speech",8),Kt(n,"no"))}),yt(`Threaten: "Count the bells behind me." (${e(s)})`,()=>{ne(n)<s?(Re(n,"speech",26),Re(n,"lead",10),en(n,3),Kt(n,"fine")):(Re(n,"speech",8),Kt(n,"no"))}),yt("Draw your weapon",()=>fx(n))]}},fine:n=>({text:"All right. All right. I have children, you know. We were never here.",opts:[yt("Let them go",()=>px(n))]}),no:n=>({text:"Nice speech. Lads?",opts:[yt("Fight",()=>fx(n))]})},B2={start:(n,t)=>({text:t.thanked?"I will take the river road next time.":"I thought that was the end of me. Here. It is not much, but it is yours, and I will tell everyone who did it.",opts:[yt(t.thanked?"Leave":"Accept",()=>{t.thanked||(t.thanked=!0,n.bag.coin+=18,en(n,4),n.ev.push({t:"loot"})),Ue(n)}),...t.thanked?[]:[yt('"Keep it. You need it more."',()=>{t.thanked=!0,en(n,8),Re(n,"speech",12),Ue(n)})]]})},H2={start:n=>({text:n.story>3?"I have said it all. You have the look of somebody counting. So had I.":"You want to know where we come from. Everyone asks where, nobody asks why. My village was called Nether Sedge. It had a church, and a goose that bit. Then the wall went.",opts:n.story>3?[yt("Leave",()=>Ue(n))]:[yt('"The sea broke the wall."',()=>Kt(n,"stone")),yt('"You burned half this valley."',()=>Kt(n,"burn"))]}),burn:n=>({text:"We did. I did. I was nineteen, and I had eaten boiled reeds for a year, and you had barns. I do not ask you to like it. Ask me about the wall.",opts:[yt("Ask about the wall",()=>Kt(n,"stone"))]}),stone:n=>({text:"Walls do not break. People stop mending them. There was stone paid for, four hundred loads, and it never came. It was sold, and a captain of the Watch put a name to it. And when we walked to your bridge with the water behind us, it was barred. Three nights. Mother Ebb held the door of a boat over her children until there were none to hold it over. Ask yours who signed.",opts:[yt('"I will ask."',()=>{n.story=4,n.ev.push({t:"save"}),Ue(n)})]})},G2={yield:n=>({text:"Enough. Enough! You fight like one of hers. Did she tell you I stole the pay chest? I did. Look in it some day. There is no silver in it. There is a ledger.",opts:[yt('"Then live, and answer for it."',()=>{n.met.annick=1,en(n,-2),Kt(n,"spared")}),yt('"You killed six of ours." Finish it',()=>{let t=n.f.find(e=>e.id===n.talk.id);t.truce=!1,t.hp=0,t.act={k:"dead",t:0},t.loot={coin:70,weapon:"longsword"},n.met.annick=2,en(n,3),n.ev.push({t:"die",x:t.x,y:t.y,z:t.z,id:t.id,kind:t.kind}),Ue(n),me(n,"In her coat is half a page from a ledger: four hundred loads of stone, sold. The name has been cut away.")})]}),spared:(n,t)=>({text:"Six walked out with me. Walked. Ask Ines what she was told, and who told her. The bell is yours. When the Host comes for Sallow End, and it will, I would like to be standing on the right side of a wall for once.",opts:[yt("Let her go",()=>{t.role=void 0,t.enc=!0,t.keep=!1,t.route={x:t.x-70,z:t.z-60};for(let e of n.f)e.site==="gloam"&&e!==t&&(e.site=void 0,e.enc=!0,e.route={x:e.x-70,z:e.z-60});t.site=void 0,Ue(n)})]}),start:n=>({text:n.story<3?"Eyes front, soldier. I can hear them counting.":n.story<6?"They have given me my old bunk. Nobody has given me my old name.":"I drill the recruits now. I tell them the ledger story first. Then the footwork.",opts:[yt("Leave",()=>Ue(n))]})},V2={start:n=>{let t=Ap(n,.2+(n.met.annick===1?.2:0)+(n.met.told===1?.2:0));return{text:"A Watch coat, alone, and knocking. Say what you want. There are four spears on you.",opts:[yt(`"The stone was sold, and we barred the bridge. I came to say it to her face." (${Math.round(t*100)}%)`,()=>{if(n.parleyDay===n.day)return Kt(n,"wait");if(n.parleyDay=n.day,ne(n)<t){Re(n,"speech",40);let e=n.f.find(i=>i.id===n.talk.id);e.role=void 0,e.enc=!0,Tp(n)}else Re(n,"speech",14),Kt(n,"no")}),yt("Walk away",()=>Ue(n))]}},no:n=>({text:"Pretty. I have heard pretty before, across a bridge. Come back tomorrow and say it again, and we will see if it is still true.",opts:[yt("Walk away",()=>Ue(n))]}),wait:n=>({text:"Tomorrow, I said.",opts:[yt("Walk away",()=>Ue(n))]})},W2={parley:n=>({text:"So. One of you can walk. Eleven years I have practised what I would say to the Watch, and you have gone and said it for me. What is it you have brought? Not sorrow. I have enough to fill the mere.",opts:[yt(`"Larkmoor is empty. It is yours, with the Watch's word and the ledger to prove why."`,()=>{ra(n,1),n.gate.hp=0,Kt(n,"land")}),yt('"An end. Lay down your arms or I open this yard with the ram."',()=>Kt(n,"proud"))]}),land:n=>({text:"High ground. Dry ground. ... There are some who will not come. They have been angry so long it is the only coat they own. You will have to deal with them, and so shall I. But the rest of us are tired, soldier. Go and ring your bells. Tell them what it means this time.",opts:[yt("Give her your hand",()=>Ue(n))]}),proud:(n,t)=>({text:"There it is. There is the bridge again. Then bring your ram.",opts:[yt("Step back",()=>{n.gate.hp=100,t.hp=0,t.act={k:"dead",t:999},n.p.x=236,n.p.z=122,Ue(n)})]}),yield:n=>({text:"Well, then. Do it. I have been drowned before.",opts:[yt('"No. Larkmoor is empty. Take your people and live on it."',()=>{ra(n,1),Kt(n,"land")}),yt("Finish it",()=>{let t=n.f.find(e=>e.id===n.talk.id);t.hp=0,t.act={k:"dead",t:0},ra(n,2),n.ev.push({t:"die",x:t.x,y:t.y,z:t.z,id:t.id,kind:t.kind}),Ue(n),me(n,"Reedgate burns. The road home is very quiet.")})]}),start:n=>({text:"We have planted beans. I do not know if they will take. It is a strange thing, to want to be here in spring.",opts:[yt("Leave",()=>Ue(n))]})},q2={captive:H2,annick:G2,keeper:V2,ebb:W2,captain:P2,mate:D2,smith:N2,trader:k2,elder:U2,folk:F2,patrol:z2,toll:O2,thanks:B2},Sp=(n,t)=>t[Math.floor(n.talk.id*7+n.day+n.duties)%t.length];function Rp(n){let t=n.talk;if(!t)return null;let e=n.f.find(i=>i.id===t.id);return!e||e.hp<=0?(n.talk=null,null):{name:e.name,...q2[t.role][t.node](n,e)}}function xx(n,t){let e=Rp(n),i=e?.opts[t];i&&!i.off&&i.go()}var X2=["motion","garb","horse","deer","rocks"],yx={male_adult_01:1,female_adult_02:1,female_adult_04:1,female_adult_15:1,female_adult_07:1,female_adult_01:1,male_adult_05:1,male_adult_03:1,business_male_07:0,delivery_male_01:0,male_adult_02:1,male_adult_06:1,male_adult_11:0,male_adult_13:0,sports_male_01:0,sports_male_02:0},vx=11,_x=17,mi={},Wn={},co=null,Hs=null,Y2={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array};function $2(n){let t=new DataView(n).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),arr:i=>new Y2[i.t](n,4+t+i.o,i.n)}}var Cp=12,Mx=[];async function Tx(n,t=3){Cp?Cp--:await new Promise(e=>Mx.push(e));try{for(;;)try{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return new Response(await e.arrayBuffer(),{headers:{"content-type":e.headers.get("content-type")??""}})}catch(e){if(!--t)throw e;await new Promise(i=>setTimeout(i,600))}}finally{let e=Mx.shift();e?e():Cp++}}var bx=matchMedia("(pointer:coarse)").matches,wx=async n=>createImageBitmap(await(await Tx(`a/${n}.webp`)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"flipY"});async function Ex(n){let t=[],e=a=>t.push(a.then(o=>(n(++i/t.length),o))),i=0,s=(a,o)=>e(wx(a).then(l=>bx?createImageBitmap(l,{resizeWidth:l.width>>1,resizeHeight:l.height>>1,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"}):l).then(l=>{let c=new Fn(l);c.flipY=!1,c.colorSpace=o?wn:Ii,c.wrapS=c.wrapT=Ls,c.anisotropy=8,c.needsUpdate=!0,Wn[a]=c}));for(let a of[...X2,...Object.keys(yx)])e(Tx(`a/${a}.bin`).then(o=>o.arrayBuffer()).then(o=>{mi[a]=$2(o)}));for(let[a,o]of Object.entries(yx))s(a,!0),s(a+"_n"),o&&s(a+"_h",!0);for(let a of["old1","old2"])s(a,!0),s(a+"_n");for(let a of["hand_m","hand_f","horse","deer"])s(a,!0),s(a+"_n");s("reins",!0),s("fir",!0),s("leaf",!0);for(let a of["rockA","rockB","barrel"])s(a,!0),s(a+"_n");let r=(a,o,l,c=512)=>{let h=new Uint8Array(c*c*4*l),u=new OffscreenCanvas(c,c).getContext("2d",{willReadFrequently:!0});return Promise.all(Array.from({length:l},(d,f)=>wx(a+f+o).then(g=>[f,g]))).then(d=>{for(let[g,y]of d)u.drawImage(y,0,0,c,c),h.set(u.getImageData(0,0,c,c).data,g*c*c*4);let f=new Or(h,c,c,l);return f.wrapS=f.wrapT=Ls,f.magFilter=mn,f.minFilter=Ji,f.generateMipmaps=!0,f.anisotropy=8,f.colorSpace=o?Ii:wn,f.needsUpdate=!0,f})};co={},Hs={},e(r("w","",_x,bx?512:1024).then(a=>{Hs.a=a})),e(r("w","_n",_x).then(a=>{Hs.n=a})),e(r("g","",vx).then(a=>{co.a=a})),e(r("g","_n",vx).then(a=>{co.n=a})),await Promise.all(t)}var we={near:{value:3},time:{value:0},night:{value:0},wet:{value:0},wind:{value:1}};function Z2(n=512){let t=(o,l,c,h)=>{let u=o*c,d=l*c,f=Math.floor(u),g=Math.floor(d),y=u-f,m=d-g,p=M=>M*M*(3-2*M),v=(M,_)=>jt((M%c+c)%c,(_%c+c)%c,h);return(v(f,g)*(1-p(y))+v(f+1,g)*p(y))*(1-p(m))+(v(f,g+1)*(1-p(y))+v(f+1,g+1)*p(y))*p(m)},e=new Float32Array(n*n),i=new Float32Array(n*n);for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=l/n,h=o/n,u=0,d=.5;for(let f=0,g=6;f<6;f++,g*=2,d*=.56)u+=d*t(c,h,g,f);e[o*n+l]=u,i[o*n+l]=t(c,h,4,9)*.6+t(c,h,9,10)*.4}for(let o=0;o<110;o++){let l=jt(o,1)*n,c=jt(o,2)*n,h=2.5+jt(o,3)**3*9,u=Math.ceil(h*1.5);for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){let g=Math.hypot(f,d)/h;if(g>1.5)continue;let y=(Math.round(c+d)%n+n)%n*n+(Math.round(l+f)%n+n)%n;g<.6&&(e[y]+=Math.sqrt(1-(g/.6)**2)*.007*h)}}let s=new Uint8Array(n*n*4),r=(o,l)=>e[(l+n)%n*n+(o+n)%n];for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=(o*n+l)*4,h=u=>Math.max(0,Math.min(255,u));s[c]=h(128+(r(l+1,o)-r(l-1,o))*900),s[c+1]=h(128+(r(l,o+1)-r(l,o-1))*900),s[c+2]=h(e[o*n+l]*255),s[c+3]=h(i[o*n+l]*255)}let a=new $i(s,n,n);return a.wrapS=a.wrapT=Ls,a.magFilter=mn,a.minFilter=Ji,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var J2,oa=()=>J2??=Z2();function Ui(n=.35,t=.8,e={}){let i=new _n({vertexColors:!0,roughness:1,metalness:1,...e});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDet:{value:oa()},uS:{value:n},uB:{value:t},uNight:we.night,uWet:we.wet,tW:{value:Hs.a},tWN:{value:Hs.n}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rmg,tc; varying vec3 vP,vN,vR,vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position; vN=normal; vR=rmg; vT=tc;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tW,tWN; varying vec3 vP,vN,vR,vT; vec3 wn; float wr; uniform sampler2D tDet; uniform float uS,uB,uNight,uWet; uniform mat3 normalMatrix; vec4 dt; vec3 gG;`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 w=pow(abs(normalize(vN)),vec3(4.)); w/=w.x+w.y+w.z; vec3 p=vP*uS; vec4 a=texture2D(tDet,p.zy),b=texture2D(tDet,p.xz),c=texture2D(tDet,p.xy),d=texture2D(tDet,p.zy*3.7),e=texture2D(tDet,p.xz*3.7),f=texture2D(tDet,p.xy*3.7);
          dt=a*w.x+b*w.y+c*w.z; vec4 q=d*w.x+e*w.y+f*w.z; gG=w.x*vec3(0.,a.g+d.g-1.,a.r+d.r-1.)+w.y*vec3(b.r+e.r-1.,0.,b.g+e.g-1.)+w.z*vec3(c.r+f.r-1.,c.g+f.g-1.,0.);
          float k=1.-vR.y*.6; diffuseColor.rgb*=mix(1.,.5+.55*dt.b+.5*q.b,k); diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a),k); diffuseColor.rgb*=1.-uWet*.25; wn=vec3(0.); wr=-1.; if(vT.z>-.5){ vec3 tc=vec3(vT.xy,floor(vT.z+.5)); vec3 al=texture(tW,tc).rgb*3.4; wn=texture(tWN,tc).xyz; wr=wn.z; wn.xy=wn.xy*2.-1.; diffuseColor.rgb=vColor.rgb*al*(.72+.5*dt.b)*mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a)*(1.-uWet*.35); gG*=.25; } }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal-normalMatrix*gG*uB); if(wr>=0.){ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vT.xy),s1=dFdy(vT.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); normal=normalize(T*g*wn.x+B*g*wn.y+normal*sqrt(max(.1,1.-dot(wn.xy,wn.xy)))); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=wr>=0.?clamp(wr+.08-uWet*.35,.2,1.):clamp(vR.x+(dt.b-.5)*.35-uWet*.25,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vR.z>1.5?vec3(.8,.35,.065)*uNight*(vR.z-1.)*2.5:vColor.rgb*vR.z*2.;`)},i.customProgramCacheKey=()=>"stuff",i}var K2=new ee,Rx=new k(1,1,1),Gs=new k,Ax=new k,Q2=new k,j2=new k,Sx=new an,ho=class{constructor(t){this.n=t.length,this.name=t.map(i=>i[0]),this.par=t.map(i=>i[1]),this.ix=Object.fromEntries(this.name.map((i,s)=>[i,s])),this.lp=t.map(i=>new k(i[2],i[3],i[4])),this.lq=t.map(i=>new an(i[5],i[6],i[7],i[8]).normalize()),this.end=t.map((i,s)=>{let r=s+1;for(;r<t.length&&t[r][1]>=s;)r++;return r});let e=new la(this);e.fk(0),this.wp=e.wp,this.wq=e.wq,this.inv=this.wp.map((i,s)=>new ee().compose(i,this.wq[s],Rx).invert())}},la=class{constructor(t){this.b=t,this.lp=t.lp.map(e=>e.clone()),this.lq=t.lq.map(e=>e.clone()),this.wp=t.lp.map(e=>e.clone()),this.wq=t.lq.map(e=>e.clone())}fk(t){let{par:e,end:i}=this.b;for(let s=t+1,r=i[t];s<r;s++){let a=e[s];this.wq[s].multiplyQuaternions(this.wq[a],this.lq[s]),this.wp[s].copy(this.lp[s]).applyQuaternion(this.wq[a]).add(this.wp[a])}}turn(t,e){this.wq[t].premultiply(e),this.fk(t)}aim(t,e,i){Sx.setFromUnitVectors(Q2.copy(e).sub(this.wp[t]).normalize(),j2.copy(i).sub(this.wp[t]).normalize()),this.turn(t,Sx)}limb(t,e,i,s,r){let a=this.lp[e].length(),o=this.lp[i].length(),l=this.wp[t];Gs.copy(s).sub(l);let c=Math.min(Math.max(Gs.length(),Math.abs(a-o)+.02),(a+o)*.9985);Gs.normalize();let h=(a*a-o*o+c*c)/(2*c),u=Math.sqrt(Math.max(0,a*a-h*h));Ax.copy(r).addScaledVector(Gs,-r.dot(Gs)).normalize().multiplyScalar(u).addScaledVector(Gs,h).add(l),this.aim(t,this.wp[e],Ax),this.aim(e,this.wp[i],Gs.multiplyScalar(c).add(l))}},tT=n=>Array.from({length:n},()=>new Ha),uo=class extends $o{constructor(t,e,i){super(tT(e.n),e.inv),this.rig=t,this.girth=i,this.sm=new ee}update(){let{wp:t,wq:e}=this.rig,i=this.girth;for(let s=0;s<t.length;s++)K2.compose(t[s],e[s],i?.[s]??Rx).multiply(this.boneInverses[s]).toArray(this.boneMatrices,s*16);this.boneTexture&&(this.boneTexture.needsUpdate=!0)}},eT=new ei(new k(0,.9,0),2);function ca(n,t,e,i,s=eT){let r=new Yo(n,t);return r.bindMode=Ih,r.bind(e,new ee),r.boundingSphere=s,r.castShadow=r.receiveShadow=!0,i.add(r),r}function xr(n,t){let e=new ke;return e.setAttribute("position",new ue(n.arr(t.p),3)),e.setAttribute("normal",new ue(n.arr(t.n),4,!0)),e.setAttribute("uv",new ue(n.arr(t.u),2)),t.j&&(e.setAttribute("skinIndex",new ue(n.arr(t.j),4)),e.setAttribute("skinWeight",new ue(n.arr(t.w),4,!0))),e.setIndex(new ue(n.arr(t.i),1)),e}var Ip=null,Lp=null;function Cx(n){let t=mi.motion;Lp=t.h.bones.map(e=>n.ix[e]??-1),Ip={};for(let[e,i]of Object.entries(t.h.clips))Ip[e]={n:i.n,fps:i.fps,len:(i.n-1)/i.fps,q:t.arr(i.q),t:t.arr(i.t)};return Ip}function Fu(n,t,e,i,s){let r=(e-Math.floor(e))*(t.n-1),a=Math.floor(r),o=r-a,l=Lp.length,c=t.q,h=a*l*4,u=Math.min(a+1,t.n-1)*l*4;for(let m=0;m<l;m++){let p=Lp[m];if(p<0)continue;let v=h+m*4,M=u+m*4,_=c[v]*c[M]+c[v+1]*c[M+1]+c[v+2]*c[M+2]+c[v+3]*c[M+3]<0?-o:o,S=1-o,T=n.lq[p],x=c[v]*S+c[M]*_,E=c[v+1]*S+c[M+1]*_,b=c[v+2]*S+c[M+2]*_,w=c[v+3]*S+c[M+3]*_,C=1/Math.hypot(x,E,b,w);if(x*=C,E*=C,b*=C,w*=C,i<1){let I=(T.x*x+T.y*E+T.z*b+T.w*w<0?-1:1)*i,P=1-i;x=T.x*P+x*I,E=T.y*P+E*I,b=T.z*P+b*I,w=T.w*P+w*I;let D=1/Math.hypot(x,E,b,w);T.set(x*D,E*D,b*D,w*D)}else T.set(x,E,b,w)}let d=t.t,f=(t.n-1)*3,g=Math.min(a+1,t.n-1)*3,y=d[a*3+2]*(1-o)+d[g+2]*o-d[2]-(d[f+2]-d[2])*(r/(t.n-1));Gs.set(d[a*3]*(1-o)+d[g]*o,d[a*3+1]*(1-o)+d[g+1]*o,Math.abs(y)<.3?y:0),s.lerp(Gs,i)}var nT=[5,3,3,16,2,4,3,3,3,4],iT=[.8,.9,.9,1,.3,1,.8,1.1,.8,1],sT=[1,1,.8,.9,1,.95,.8,1,.75,1],Pp=n=>n.map(t=>t.toFixed(2)).join(",");function Dp(n={}){let t=new _n({roughness:1,metalness:1,side:on,...n});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tA:{value:co.a},tN:{value:co.n},uWet:we.wet,uFp:n.userData?.fp??{value:0}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; attribute float layer; varying vec3 vC; varying vec4 vL; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=tint.rgb; vL=vec4(uv,layer,tint.a); vB=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tA,tN; uniform float uWet,uFp; varying vec3 vC,vB; varying vec4 vL; const float SC[10]=float[](${Pp(nT)}),BU[10]=float[](${Pp(iT)}),RO[10]=float[](${Pp(sT)}); vec3 nn; float mud;`).replace("#include <color_fragment>",`if(uFp>.5&&length(vViewPosition)<.24) discard; int L=int(vL.z+.5); vec3 tc=vec3(vL.xy*SC[L],float(L)); vec4 al=texture(tA,tc); nn=texture(tN,tc).xyz; float soft=L<2||L==9?1.:L==2?.35:L==5?.45:0.; vec3 fo=vec3(vL.xy*vec2(1.6,1.3)+.13,10.); nn.xy+=(texture(tN,fo).xy-.5)*soft*.3; float fh=mix(1.,texture(tA,fo).g*2.3,soft*.45); float big=texture(tA,vec3(vL.xy*.9+.3,7.)).g; vec2 cl=vB.xy*2.3+vB.z; float nz=sin(cl.x*3.1+sin(cl.y*4.7))*sin(cl.y*2.9+sin(cl.x*5.3))*.5+.5;
        diffuseColor.rgb=vC*al.rgb*2.*fh*(.86+.28*nz); mud=clamp(smoothstep(.62,.02,vB.y+(big-.5)*.5)*.75*(1.-vL.w*.6),0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.062,.042)*(.6+big),mud*.8); diffuseColor.rgb*=1.-uWet*.35*(1.-vL.w);`).replace("#include <normal_fragment_maps>","{ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vL.xy),s1=dFdy(vL.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); vec2 k=(nn.xy*2.-1.)*BU[L]*(1.-mud*.5); normal=normalize(T*g*k.x+B*g*k.y+normal*sqrt(max(.05,1.-dot(k,k)))); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(nn.z*RO[L],.95,mud)-uWet*.3,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vL.w*(1.-mud*.8);")},t.customProgramCacheKey=()=>"cloth",t}var Ix=ge.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF","vec3 wr=vec3(.38,.13,.07); vec3 soft=pow(clamp((dot(geometryNormal,directLight.direction)+wr)/(1.+wr),0.,1.),vec3(1.25))*directLight.color; reflectedLight.directDiffuse += soft * diffuseBRDF");Ix.includes("wr=")||console.warn("skin light hook missing");function Np(n,t,e="#fff",i={}){let s=new _n({map:Wn[n],normalMap:Wn[t],normalScale:new pt(.9,.9),roughness:.56,metalness:0,color:e,...i});return s.onBeforeCompile=r=>{r.uniforms.uWet=we.wet,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;`).replace("#include <lights_physical_pars_fragment>",Ix).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.35-dot(diffuseColor.rgb,vec3(.4)))*.5-uWet*.2,.2,1.);")},s.customProgramCacheKey=()=>"skin",s}var Px=(n,t="#fff")=>{let e=new _n({map:Wn[n],color:new zt(t).multiplyScalar(1.5),roughness:.75,envMapIntensity:.35,side:on,alphaTest:.3,alphaToCoverage:!0});return e.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,1.64,0.)),.8));"),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"hair",e};function Dx(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Lx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let g=Lx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Lx(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ue(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var rT=new Float64Array(1),CS=new Int32Array(rT.buffer);function kp(n){let t=n.attributes.position,e=n.attributes.normal,i=n.index.array,s=new k,r=new k,a=new k,o=0;n.computeBoundingBox();let l=n.boundingBox.getCenter(new k);for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]).sub(l),r.fromBufferAttribute(t,i[h+1]).sub(l),a.fromBufferAttribute(t,i[h+2]).sub(l),o+=s.dot(r.cross(a));if(o<0)for(let h=0;h<i.length;h+=3){let u=i[h];i[h]=i[h+1],i[h+1]=u}let c=0;for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]),r.fromBufferAttribute(t,i[h+1]).sub(s),a.fromBufferAttribute(t,i[h+2]).sub(s),r.cross(a),c+=Math.sign(r.x*e.getX(i[h])+r.y*e.getY(i[h])+r.z*e.getZ(i[h]));if(c<0)for(let h=0;h<e.array.length;h++)e.array[h]*=-1;return n}var Nx=(n,t)=>Math.sign(n)*Math.abs(n)**t;function zu(n,t=56,e=48){let i=[1,2,3,4].map(o=>new Ns(n.map(l=>new k(l[0],l[o],0)),!1,"centripetal")),s=[],r=[];for(let o=0;o<=t;o++){let l=o/t,c=i.map(y=>y.getPoint(l)),h=c[0].x,[u,d,f,g]=c.map(y=>y.y);for(let y=0;y<e;y++){let m=y/e*Math.PI*2;s.push(h,u+Math.max(.001,f)*Nx(Math.sin(m),2/g),Math.max(.001,d)*Nx(Math.cos(m),2/g))}}for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,u=c+e,d=h+e;r.push(c,h,u,h,d,u)}let a=new ke;return a.setAttribute("position",new le(s,3)),a.setIndex(r),a.computeVertexNormals(),kp(a)}var Pn=(n,t=64)=>kp(new Wa(new Gr(n.map(e=>new pt(...e))).getPoints(n.length*6),t)),kx=(n,t=64)=>kp(new Wa(n.map(e=>new pt(...e)),t));function fn(n,t,e,i=e,s=12){let r=new k(...n),a=new k(...t),o=a.clone().sub(r),l=new On(i,e,o.length(),s);return l.applyQuaternion(new an().setFromUnitVectors(new k(0,1,0),o.normalize())),l.translate(...r.add(a).multiplyScalar(.5).toArray())}var aT={thatch:10,plaster:11,wood:12,stone:13,pine:14,oak:15,canvas:16};function Ft(n,t,{r:e=.88,m:i=0,g:s=0,p:r=null,q:a=null,s:o=null,t:l=null,uv:c=null,k:h=1}={}){n=n.index?n.toNonIndexed():n;let u=new Float32Array(n.attributes.position.count*3).fill(-1);l&&oT(n,u,aT[l],c,h);for(let m of Object.keys(n.attributes))m!=="position"&&m!=="normal"&&n.deleteAttribute(m);o&&n.scale(...typeof o=="number"?[o,o,o]:o),a&&(n.rotateX(a[0]),n.rotateY(a[1]??0),n.rotateZ(a[2]??0)),r&&n.translate(...r);let d=n.attributes.position.count,f=new zt(t),g=new Float32Array(d*3),y=new Float32Array(d*3);for(let m=0;m<d;m++)g.set([f.r,f.g,f.b],m*3),y.set([e,i,s],m*3);return n.setAttribute("color",new ue(g,3)),n.setAttribute("rmg",new ue(y,3)),n.setAttribute("tc",new ue(u,3)),n}function oT(n,t,e,i,s){let r=n.attributes.position,a=n.attributes.normal,o=n.attributes.uv;if(i){for(let d=0;d<r.count;d++)t.set([o.getX(d)*i[0],o.getY(d)*i[1],e],d*3);return}n.computeBoundingBox();let l=n.boundingBox.getSize(new k).toArray(),c=l.indexOf(Math.max(...l)),h=[0,0,0],u=(l[0]*7.3+l[1]*3.1+l[2]*5.7+Math.abs(n.boundingBox.min.x)*1.7)%1;for(let d=0;d<r.count;d+=3){let f=[0,0,0];for(let _=0;_<3;_++)f[0]+=a.getX(d+_),f[1]+=a.getY(d+_),f[2]+=a.getZ(d+_);let g=f.map(Math.abs),y=g.indexOf(Math.max(...g)),[m,p]=[0,1,2].filter(_=>_!==y),v=m===c?m:p,M=v===m?p:m;for(let _=0;_<3;_++)h[0]=r.getX(d+_),h[1]=r.getY(d+_),h[2]=r.getZ(d+_),t.set([h[M]*s+u,h[v]*s+u*3,e],(d+_)*3)}}var Qe=n=>Dx(n.flat(9).filter(Boolean)),Gt=(n,t,e)=>new Sn(n,t,e),Fi=(n,t=2)=>new cl(n,t),Ee=(n,t,e,i=10,s=!1)=>new On(n,t,e,i,1,s),ui=(n,t,e=16,i=6)=>new Wr(new Ns(n.map(s=>new k(...s))),e,t,i);function He(n,t,e=3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*e*1.7+a*e*2.3+1)*Math.cos(o*e*2.1-a*e)+Math.sin(r*e*4.1+o*e*3.3)*.5,c=Math.hypot(r,a,o)||1,h=1+l*t/c;i.setXYZ(s,r*h,a*h,o*h)}return n.computeVertexNormals(),n}var oe=(n=0,t=0,e=0)=>new k(n,t,e),zp=(...n)=>new zt(...n),ha=(n,t,e)=>[xe(n[0],t[0],e),xe(n[1],t[1],e),xe(n[2],t[2],e)],zi=n=>zp(n).toArray();function Fx(n,t){let e=bi+1,i=t.H,s=e*e,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Uint8Array(s*4),l=new Uint8Array(s*4),c=new Uint8Array(s*4),h={grass:zi("#5b6034"),dry:zi("#857a50"),wood:zi("#6a5439"),fen:zi("#4d4a2c"),mud:zi("#3d3324"),heath:zi("#6d5c48"),rock:zi("#7b766e"),snow:zi("#e6eaf0"),sand:zi("#8a7b60"),wheat:zi("#b0873a"),path:zi("#77644a")};for(let x=0;x<e;x++)for(let E=0;E<e;E++){let b=x*e+E,w=E*Pi-gn,C=x*Pi-gn,I=i[b],P=$g(w,C),D=t.slope(w,C),F=ur(w/22,C/22,3),W=ur(w/7+30,C/7,2),H=t.roadDist(w,C);r.set([w,I,C],b*3);let $={grass:1,dry:0,wood:0,heath:0,mud:0,path:0,rock:0,snow:0,sand:0},V=(St,vt)=>{vt=Vt(vt);for(let qt in $)$[qt]*=1-vt;$[St]+=vt};V("dry",.3+F*.9+W*.5),V("wood",P.east*(1-P.mount)*Vt(.55+F*1.3+W*.8)),V("heath",P.moor*Vt(.35+F*1.5)),V("mud",P.fen*Vt(.75-I*.5+W*.6));let N=(1-P.mount*.55)*(.8+F*.6)*(1-$.wood*.8),B=t.field(w,C);B&&(V("dry",.8),N=1);let X=he(.62,1,D+F*.25),ht=he(42,54,I+F*9)*(1-he(.9,1.5,D)),G=1-he(.15,1.1,I);V("rock",X),V("snow",ht),V(P.fen>.4?"mud":"sand",G*.95),N*=(1-X)*(1-ht)*(1-G);let K=ii.find(St=>Math.hypot(w-St.x,C-St.z)<St.r*.75),nt=Math.max(1-he(1,3.8,H),K?(K.id==="home"?.8:.62)*(1-he(K.r*.2,K.r*.75,Math.hypot(w-K.x,C-K.z)+F*9+W*5)):0);V("path",nt*1.1),K&&V("mud",nt*he(.02,.35,W+F*.5)*.6),N*=1-he(.25,.7,nt);let ct=[0,0,0];for(let St in $)for(let vt=0;vt<3;vt++)ct[vt]+=h[St][vt]*$[St];P.fen>.3&&(ct=ha(ct,h.fen,.4*P.fen));let rt=ha(ha(h.grass,h.dry,Vt(.2+F*.9)),h.fen,P.fen*.5),gt=B?ha(rt,h.wheat,.75):rt;ct=ha(ct,gt,Vt(N,0,1)*.45*(B?.6:1)),a.set(ct,b*3),o.set([$.grass,$.dry,$.wood,$.heath].map(St=>St*255),b*4),l.set([$.mud,$.path,$.rock,$.snow].map(St=>St*255),b*4),c.set([gt[0]**(1/2.2)*255,gt[1]**(1/2.2)*255,gt[2]**(1/2.2)*255,B?255*(1-nt):Vt(N,0,1)*190],b*4)}let u=[];for(let x=0;x<bi;x++)for(let E=0;E<bi;E++){let b=x*e+E,w=b+1,C=b+e,I=C+1;u.push(b,C,w,w,C,I)}let d=new ke;d.setAttribute("position",new ue(r,3)),d.setAttribute("color",new ue(a,3)),d.setAttribute("wa",new ue(o,4,!0)),d.setAttribute("wb",new ue(l,4,!0)),d.setIndex(u),d.computeVertexNormals();let f=new _n({vertexColors:!0,roughness:.96});f.onBeforeCompile=x=>{Object.assign(x.uniforms,{tDet:{value:oa()},tW:{value:Hs.a},tWN:{value:Hs.n},uWet:we.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wa,wb; varying vec4 vA,vB; varying vec3 vW,vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=wa; vB=wb; vW=position; vN2=normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; varying vec4 vA,vB; varying vec3 vW,vN2; uniform sampler2D tDet; uniform sampler2DArray tW,tWN; uniform float uWet; uniform mat3 normalMatrix; vec3 gN; float gR,gP,sumW; vec3 sumC,sumN; float sumR;
      void lay(float w,float L,float sc,vec2 p,vec2 dx,vec2 dy,float br){ if(w<.02) return; vec2 u=p/sc; vec3 c=textureGrad(tW,vec3(u,L),dx/sc,dy/sc).rgb,n=textureGrad(tWN,vec3(u,L),dx/sc,dy/sc).xyz; vec2 k=n.xy*2.-1.;
        vec2 v=vec2(u.y,-u.x)*.37+.21; vec3 c2=textureGrad(tW,vec3(v,L),vec2(dx.y,-dx.x)*.37/sc,vec2(dy.y,-dy.x)*.37/sc).rgb; c=mix(c,c2,br); float h=dot(c,vec3(.33)); float q=pow(w*(.25+h*1.5),2.5)+1e-5; sumC+=c*q; sumN+=vec3(k,0.)*q; sumR+=n.z*q; sumW+=q; }
      vec4 rk(sampler2DArray T,vec3 t,float f){ vec4 a=texture(T,t), b=texture(T,vec3(mat2(.94,.34,-.34,.94)*t.xy*.21+.31,t.z)); return mix(a,b,f*.85); } // far cliffs take the same scan larger and turned, so that it does not repeat`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p); vec4 m1=texture2D(tDet,p*.013),m2=texture2D(tDet,p.yx*.071+.3); vec3 nn=normalize(vN2); float far=smoothstep(12.,90.,length(vViewPosition)), br=clamp(smoothstep(.35,.65,m2.b)*.5+far*.35,0.,.75); sumC=vec3(0.); sumN=vec3(0.); sumR=0.; sumW=0.;
        float rock=max(vB.z,smoothstep(.8,.66,nn.y+(m2.b-.5)*.25)*(1.-vB.w*.5)), o=1.-rock, sand=max(0.,1.-dot(vA,vec4(1.))-dot(vB,vec4(1.)));
        lay(vA.x*o,0.,2.3,p,dx,dy,br); lay(vA.y*o,1.,2.1,p,dx,dy,br); lay(vA.z*o,2.,1.9,p,dx,dy,br); lay(vA.w*o,3.,2.4,p,dx,dy,br); lay(vB.x*o,4.,2.8,p,dx,dy,br); lay(vB.y*o,5.,2.2,p,dx,dy,br*.6); lay(vB.w*o,9.,5.,p,dx,dy,br); lay(sand*o,8.,2.6,p,dx,dy,br); vec3 tilt=vec3(sumN.x,0.,sumN.y)/max(sumW,1e-4)*(1.-far*.5);
        if(rock>.02){ vec3 w=pow(abs(nn),vec3(4.)); w/=w.x+w.y+w.z; float S=7.5, rf=smoothstep(30.,170.,length(vViewPosition)); vec3 c=vec3(0.),n=vec3(0.); float r=0.; vec3 P=vW/S; if(w.x>.03){ vec3 t=vec3(P.zy,6.); c+=rk(tW,t,rf).rgb*w.x; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(0.,k.y*2.-1.,k.x*2.-1.)*w.x; r+=k.z*w.x; } if(w.z>.03){ vec3 t=vec3(P.xy+.37,6.); c+=rk(tW,t,rf).rgb*w.z; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(k.x*2.-1.,k.y*2.-1.,0.)*w.z; r+=k.z*w.z; } if(w.y>.03){ vec3 t=vec3(P.xz*1.4,7.); c+=rk(tW,t,rf).rgb*w.y; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(k.x*2.-1.,0.,k.y*2.-1.)*w.y; r+=k.z*w.y; }
          float away=smoothstep(90.,420.,length(vViewPosition)); if(away>0.){ vec3 a=texture(tW,vec3(P.zy*.13,6.)).rgb*w.x+texture(tW,vec3(P.xy*.13+.37,6.)).rgb*w.z+texture(tW,vec3(P.xz*.17,13.)).rgb*w.y, b=(texture(tWN,vec3(P.zy*.13,6.)).xyz*w.x+texture(tWN,vec3(P.xy*.13+.37,6.)).xyz*w.z+texture(tWN,vec3(P.xz*.17,13.)).xyz*w.y)*2.-1.; c=mix(c,a,away*.85); n=mix(n,vec3(b.x,b.y,b.x)*1.2,away*.85); }
          vec3 t2=vec3(vW.zy*.031+vW.x*.011,13.); vec3 big=texture(tWN,t2).xyz*2.-1.; c*=mix(.75,1.3,texture(tW,t2).g); n+=vec3(big.x,big.y*.6,big.x)*.9*smoothstep(8.,60.,length(vViewPosition)); float q=pow(rock*(.3+dot(c,vec3(.33))*1.5),2.5); float a=q/(q+sumW); sumC=mix(sumC/max(sumW,1e-4),c,a); tilt=mix(tilt,n*1.3,a); sumR=mix(sumR/max(sumW,1e-4),r,a); } else { sumC/=sumW; sumR/=sumW; }
        gN=tilt; gR=sumR; gP=vB.y; diffuseColor.rgb*=sumC*3.5*mix(vec3(.84,.9,.88),vec3(1.16,1.07,.94),m1.b)*(.8+.4*m2.b); float pud=uWet*.9*smoothstep(.5,.3,m2.b+(1.-nn.y)*3.)*clamp(vB.y+vB.x,0.,1.); diffuseColor.rgb*=1.-uWet*.38-pud*.2; gN*=1.-pud*.85; gR=mix(gR,.2,pud);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal+normalMatrix*gN*1.1);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(max(gR,.86),gR,step(gR,.2))-uWet*.18,.1,1.);")};let g=new Se(d,f);g.receiveShadow=!0,g.castShadow=!0,n.add(g);{let b=[],w=[],C=[],I=[],P=[];for(let F=0;F<=44;F++)for(let W=0;W<=420;W++){let H=W/420*6.2832,$=Math.cos(H),V=Math.sin(H),N=340+(F/44)**1.5*1500,B=N/Math.max(Math.abs($),Math.abs(V)),X=xe(B,N*1.12,he(360,700,N)),ht=$*X,G=V*X,K=he(350,760,N),nt=t.height(Vt(ht,-358,358),Vt(G,-358,358))-5*(1-he(345,420,N)),ct=no(ht/430+2,G/430,5),rt=xe(nt,30+ct*330*(.55+.45*Gn(ht/500,G/500+4))+ur(ht/60,G/60,3)*14,K);b.push(ht,rt,G);let gt=he(120,190,rt+ur(ht/50,G/50,2)*50),St=(1-he(70,130,rt))*.9;if(w.push(...ha(ha(h.rock,zi("#3c4430"),St),h.snow,gt)),C.push(St*(1-gt)*255,0,0,0),I.push(0,0,(1-St)*(1-gt)*255,gt*255),W<420&&F<44){let vt=F*421+W;P.push(vt,vt+1,vt+420+1,vt+1,vt+420+2,vt+420+1)}}let D=new ke;D.setAttribute("position",new le(b,3)),D.setAttribute("color",new le(w,3)),D.setAttribute("wa",new ue(new Uint8Array(C),4,!0)),D.setAttribute("wb",new ue(new Uint8Array(I),4,!0)),D.setIndex(P),D.computeVertexNormals(),n.add(new Se(D,f))}let y=new Uint16Array(s);for(let x=0;x<i.length;x++)y[x]=yl.toHalfFloat(i[x]);let m=new $i(y,e,e,Ka,ci);m.magFilter=m.minFilter=mn,m.needsUpdate=!0;let p=new $i(c,e,e);p.colorSpace=wn,p.magFilter=p.minFilter=mn,p.needsUpdate=!0;let v={value:oe()},M={value:oe()},_={value:new Ce},S=Ux(m,p,v,_,86,9e4,6,.0105,3),T=Ux(m,p,M,_,26,6e4,9,.0052,5);return n.add(S,T),{land:g,grass:S,turf:T,uC:v,uN:M,uF:_,map:c,tH:m}}function Ux(n,t,e,i,s,r,a,o,l){let c=[],h=Qi(l);for(let m=0;m<a;m++){let p=h()*6.28,v=Math.sqrt(h())*.17,M=h()*6.28,_=Math.cos(M)*v,S=Math.sin(M)*v,T=.45+h()*.65,x=Math.cos(p),E=Math.sin(p),b=.15+h()*.5,w=o*(.7+h()*.6),C=(I,P)=>[_+x*I*w+E*b*P*P*T,(P-.16*b*P*P)*T,S-E*I*w+x*b*P*P*T];c.push(...C(-1,0),...C(1,0),...C(-.8,.5),...C(1,0),...C(.8,.5),...C(-.8,.5),...C(-.8,.5),...C(.8,.5),...C(0,1))}let u=new xl;u.setAttribute("position",new le(c,3)),u.setAttribute("normal",new le(new Float32Array(c.length).map((m,p)=>p%3===1?1:0),3));let d=new Float32Array(r*3);for(let m=0;m<r;m++)d.set([h(),h(),h()],m*3);u.setAttribute("ofs",new er(d,3)),u.instanceCount=r;let f=new hl({side:on}),g=s<40;f.onBeforeCompile=m=>{Object.assign(m.uniforms,{tH:{value:n},tC:{value:t},uC:e,uF:i,uT:we.time,uWind:we.wind}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ofs; uniform sampler2D tH,tC; uniform vec3 uC; uniform vec4 uF; uniform float uT,uWind; varying vec3 vC;`).replace("#include <begin_vertex>",`const float S=${s.toFixed(1)}; vec2 c=uC.xz+fract(ofs.xy-uC.xz/S+.5)*S-S*.5; vec2 uv2=(c+${(gn+Pi/2).toFixed(3)})/${(Pi*(bi+1)).toFixed(3)}; vec4 k=texture2D(tC,uv2); float h=texture2D(tH,uv2).r; float crop=smoothstep(.8,.92,k.a), dd=distance(c,uC.xz);
        float patchy=sin(c.x*.9+sin(c.y*.7)*1.3)*sin(c.y*.8+sin(c.x*.6)*1.7)*.5+.5; float on=step(fract(ofs.z*7.13),max(k.a*1.35*(.45+.75*patchy),crop${g?"*.35":""}))*(1.-smoothstep(S*.34,S*.5,dd)); float tall=mix((.1+.26*ofs.z*ofs.z+.14*patchy)*(.5+.7*k.a),.78+.2*ofs.z,crop);
        vec3 b=position; float an=ofs.z*6.283, ca=cos(an), sa=sin(an); b.xz=mat2(ca,sa,-sa,ca)*b.xz; float y=clamp(b.y,0.,1.); b.y*=tall*1.15; b.xz*=mix(.9,1.2,crop)*(1.+dd*${g?".03":".02"});
        float gust=sin(c.x*.16+uT*1.5+sin(c.y*.11+uT*.6)*1.6)*.5+.5; b.xz+=vec2(.16,.07)*(gust+.25*sin(uT*5.+ofs.z*40.))*y*y*uWind*tall*1.9;
        vec2 away=c-uF.xy; float tr=1.-smoothstep(.1,.7,length(away)); b.xz+=normalize(away+1e-4)*tr*y*.25; b.y*=1.-tr*.6;
        vec3 transformed=vec3(c.x,h-.02,c.y)+b*on; float v=fract(ofs.z*17.+position.x*3.); vec3 base=k.rgb; vec3 tip=mix(base*vec3(1.1,1.22,.95),mix(vec3(.36,.31,.17),vec3(.5,.36,.13),crop),mix(step(.72,v)*.75,.7,crop)); vC=mix(base*mix(.8,.5,smoothstep(.1,.5,k.a)),tip*(.85+.4*v),smoothstep(0.,.85,y))*(.9+.2*gust*y);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},f.customProgramCacheKey=()=>"grass"+s;let y=new Se(u,f);return y.frustumCulled=!1,y.receiveShadow=!0,y}var Op=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}quad(t,e,i,s,r,a,o,l=0,c=1,h=0,u=1){let d=r%2*.25+(r>3?.5:0),f=r%4>1?0:.5,g=[[l,h],[c,h],[c,u],[l,u]],y=[t,e,i,s];for(let m of[0,1,2,0,2,3]){this.p.push(y[m].x,y[m].y,y[m].z);let p=a(y[m]);this.n.push(p.x,p.y,p.z),this.u.push(d+g[m][0]*.25,f+g[m][1]*.5),this.c.push(o,o,o)}}geo(){let t=new ke;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new le(i,s));return t}},Up=new ti;function Fp(n,t,e,i,s){let r=new Ns(n.map(h=>oe(...h))),a=new Wr(r,i,t,s),o=a.attributes.position,l=oe(),c=oe();for(let h=0;h<=i;h++){r.getPointAt(h/i,c);for(let u=0;u<=s;u++){let d=h*(s+1)+u;l.fromBufferAttribute(o,d).sub(c).multiplyScalar(xe(1,e/t,h/i)).add(c),o.setXYZ(d,l.x,l.y,l.z)}}return a}function lT(n,t,e){let i=Qi(t),s=new Op,r=[],a=(l,c)=>l+i()*(c-l),o=e?5:10;if(n===0){let c=e?0:24;r.push(Ft(Pn([[.34,-.4],[.24,.3],[.2,2],[.12,7],[.02,12.5-.3]],o),"#8a7058",{t:"pine",uv:[1,9]}));for(let h=0;h<c;h++){let u=h/(c-1),d=1.3+u*(12.5-2),f=(1-u)**.8*2.7+.45,g=Math.round((e?5:7.5)-u*3);for(let y=0;y<g;y++){let m=y/g*6.283+h*2.4+a(-.25,.25),p=f*a(.85,1.15),v=p*(e?.62:.46)+.12,M=xe(.32,-.25,u)+a(-.08,.08),_=oe(Math.cos(m),0,Math.sin(m)),S=oe(-_.z,0,_.x),T=oe(0,d,0),x=oe().copy(_).multiplyScalar(p*Math.cos(M)).add(oe(0,d-Math.sin(M)*p,0)),E=P=>oe(P.x,.9+(P.y-d)*.2,P.z).normalize(),b=v*.38,w=.5+u*.4+a(-.06,.1),C=(h+y)%4,I=(P,D)=>P.clone().addScaledVector(S,D*v).add(oe(0,-b,0));e?s.quad(I(T,1).setY(d),I(x,1),I(x,-1),I(T,-1).setY(d),C,E,w):(s.quad(I(T,1),I(x,1),x,T,C,E,w,0,1,0,.5),s.quad(T,x,I(x,-1),I(T,-1),C,E,w,0,1,.5,1))}}for(let h=0;h<3;h++){let u=h*1.05+t,d=oe(Math.cos(u),0,Math.sin(u)).multiplyScalar(e?3.1:2.5),f=oe(0,12.5+.5,0),g=oe(0,e?-.1:.6,0),y=e?1:.8;for(let m of[0,1]){let p=oe().copy(d).multiplyScalar(m?1:-1),v=[m?g:g.clone().add(p),m?g.clone().add(p):g,m?f.clone().add(p):f,m?f:f.clone().add(p)];s.quad(...v,4+(h+t)%4,M=>oe(M.x,1+(M.y-12.5/2)*.1,M.z).normalize(),y,m*.5,m*.5+.5)}}}if(n===1){let l=2.1+i()*.5;r.push(Ft(He(Pn([[.55,-.4],[.34,.15],[.26,.9],[.23,l],[.2,l+.7],[.1,l+2.4]],e?7:14),.03,3),"#7d6f5c",{t:"oak",uv:[1.6,2.4]}));let c=[];for(let u=0;u<7;u++){let d=u*2.4+a(-.3,.3),f=.35+u/7*.9+a(-.1,.1),g=a(2.1,3),y=l-.3+u*.22,m=oe(Math.cos(d)*Math.cos(f),Math.sin(f),Math.sin(d)*Math.cos(f)),p=oe(0,y,0).addScaledVector(m,g*.5).add(oe(a(-.2,.2),.1,a(-.2,.2))),v=oe(0,y,0).addScaledVector(m,g).add(oe(0,.35,0));if(r.push(Ft(Fp([[0,y-.2,0],p.toArray(),v.toArray()],.12-u*.007,.012,e?3:7,e?3:6),"#7d6f5c",{t:"oak",uv:[2,.5]})),c.push([v,a(1.2,1.55)],[p.clone().addScaledVector(m,.5).add(oe(a(-.7,.7),.5,a(-.7,.7))),a(.9,1.25)]),!e)for(let M=0;M<2;M++){let _=v.clone().add(oe(a(-1,1),a(.1,.9),a(-1,1)));r.push(Ft(Fp([p.toArray(),p.clone().lerp(_,.5).add(oe(0,.12,0)).toArray(),_.toArray()],.034,.004,4,4),"#7d6f5c",{t:"oak",uv:[1,.5]}))}}c.push([oe(0,l+3.2,0),1.6]);let h=oe(0,l+1.6,0);for(let[u,d]of c)for(let f=0;f<(e?1:24);f++){let g=i()*2-1,y=i()*6.28,m=Math.sqrt(1-g*g),p=oe(Math.cos(y)*m,g*.75,Math.sin(y)*m).multiplyScalar(d*a(.35,.95)).add(u),v=(e?a(1.6,2):a(1,1.5))*.5;Up.set(a(-.75,.75),i()*6.28,a(-.9,.9),"YXZ");let M=oe(1,0,0).applyEuler(Up).multiplyScalar(v),_=oe(0,1,0).applyEuler(Up).multiplyScalar(v),S=p.distanceTo(h);s.quad(p.clone().sub(M).sub(_),p.clone().add(M).sub(_),p.clone().add(M).add(_),p.clone().sub(M).add(_),f%4,T=>oe().copy(T).sub(h).setY((T.y-h.y)*.9+1.1).normalize(),Vt(.3+S*.17+(p.y-l)*.06,.3,1))}}if(n===1&&e)for(let l=0;l<3;l++){let c=l*1.05+t,h=oe(Math.cos(c),0,Math.sin(c)).multiplyScalar(e?3.9:3.4),u=oe(0,1.5,0),d=oe(0,7.2,0),f=oe(0,3.4,0);s.quad(u.clone().sub(h),u.clone().add(h),d.clone().add(h),d.clone().sub(h),4+(l+t)%4,g=>oe().copy(g).sub(f).setY(g.y-f.y+1).normalize(),e?.95:.7)}if(n===2){let l=(c,h,u,d,f,g,y,m)=>{let p=c+Math.cos(d)*Math.sin(f)*g,v=h+Math.cos(f)*g,M=u+Math.sin(d)*Math.sin(f)*g;if(r.push(Ft(Fp([[c,h,u],[(c+p)/2+a(-.12,.12),(h+v)/2,(u+M)/2+a(-.12,.12)],[p,v,M]],y,m?y*.6:.008,e?3:6,e?5:9),"#837c70",{t:"oak",uv:[Math.max(.5,y*8),g*.6]})),m>(e?1:0))for(let _=0;_<3;_++)l(p,v-.03,M,d+a(-1.4,1.4)+_*2.1,f+a(.1,.6),g*a(.5,.72),y*.58,m-1)};l(0,-.3,0,1,.12,2.9,.22,3);for(let c=0;c<9;c++){let h=i()*6.28,u=a(2.6,4.6),d=oe(Math.cos(h)*a(.3,1.4),u,Math.sin(h)*a(.3,1.4)),f=oe(Math.cos(h*3),0,Math.sin(h*3)).multiplyScalar(.33),g=oe(0,.33,0);s.quad(d.clone().sub(f).sub(g),d.clone().add(f).sub(g),d.clone().add(f).add(g),d.clone().sub(f).add(g),c%4,()=>oe(0,1,0),.6)}}return{bark:Qe(r),leaf:s.geo()}}function zx(n,t){let e=Ui(.9,.8),i=["fir","leaf","leaf"].map((b,w)=>{let C=new _n({map:Wn[b],alphaTest:.33,alphaToCoverage:!0,side:on,vertexColors:!0,roughness:.85});return C.color.set(["#c6cfae","#cfc58e","#9d9a6a"][w]).multiplyScalar(w?1.9:1.8),C.onBeforeCompile=I=>{Object.assign(I.uniforms,{uT:we.time,uWind:we.wind,uNear:we.near}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 { vec4 o=instanceMatrix[3]; float q=position.y*.1; transformed.xz+=vec2(.07,.045)*uWind*sin(uT*1.3+o.x*.3+o.z*.2+position.y*.5)*q*2.+.025*uWind*sin(uT*3.4+position.zx*3.+o.x)*q; }`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNear;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=smoothstep(uNear*.75,uNear*1.2,vViewPosition.z); { vec2 d=fwidth(vMapUv)*vec2(2048.,1024.); diffuseColor.a*=1.+clamp(log2(max(d.x,d.y)),0.,6.)*.14; }`).replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
        { float b=max(0.,dot(normalize(vViewPosition),-directionalLights[0].direction)); float sh=1.; outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.95,1.05,.4)*pow(b,3.)*.1*vColor.r; }
        #endif
        #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"leaf",C}),s=[0,1,2].map(b=>[0,1,2].map(w=>[!1,!0].map(C=>lT(b,20+b*7+w,C)))),r=new Map,a=new ee,o=new an,l=oe(0,1,0),c=zp(),h=48,u=[];t.trees.forEach((b,w)=>{let C=`${Math.floor(b.x/h)},${Math.floor(b.z/h)},${b.type},${w%3}`;(r.get(C)??r.set(C,[]).get(C)).push(b)});for(let[b,w]of r){let[C,I,P,D]=b.split(",").map(Number),F=[[],[]];s[P][D].forEach((W,H)=>{for(let $ of["bark","leaf"]){let V=new Hr(W[$],$==="bark"?e:i[P],w.length);w.forEach((N,B)=>{let X=N.s*(P===1?1.25:1);V.setMatrixAt(B,a.compose(oe(N.x,N.y,N.z),o.setFromAxisAngle(l,N.a),oe(X,X*(.9+jt(B,3)*.25),X))),$==="leaf"&&V.setColorAt(B,c.set("#fff").lerp(zp(P===1?"#e8a24e":"#b8c8a8"),jt(B+C,9)**3*.7).multiplyScalar(.78+jt(B,5)*.4))}),V.castShadow=V.receiveShadow=!0,V.computeBoundingSphere(),V.visible=!!H,n.add(V),F[H].push(V)}}),u.push({x:(C+.5)*h,z:(I+.5)*h,set:F,on:1})}let d=mi.rocks,f=["rock01","rock04","rock06","rock11","rock13"].map((b,w)=>[xr(d,d.h[b+"_a"]),xr(d,d.h[b+"_b"]),w<3?"rockA":"rockB"]),g=Object.fromEntries(["rockA","rockB"].map(b=>[b,new _n({map:Wn[b],normalMap:Wn[b+"_n"],roughness:.9,color:b==="rockA"?"#b9bcc0":"#d5d3cc"})])),y=new Map;t.rocks.forEach((b,w)=>{let C=`${Math.floor(b.x/60)},${Math.floor(b.z/60)},${w%5}`;(y.get(C)??y.set(C,[]).get(C)).push(b)});for(let[b,w]of y){let[C,I,P]=b.split(",").map(Number),D=[0,1].map(F=>{let W=new Hr(f[P][F],g[f[P][2]],w.length);return w.forEach((H,$)=>W.setMatrixAt($,a.compose(oe(H.x,H.y,H.z),o.setFromEuler(new ti(jt($,2)*.3-.15,H.a,jt($,4)*.3-.15)),oe(H.s,H.s*(.9+jt($,7)*.5),H.s)))),W.castShadow=W.receiveShadow=!0,W.computeBoundingSphere(),W.visible=!!F,n.add(W),[W]});u.push({x:(C+.5)*60,z:(I+.5)*60,set:D,on:1})}let m=Qi(5),p=[];for(let b=0;b<9e3&&p.length<2600;b++){let w=(m()*2-1)*330,C=m()<.5?110+m()*210:(m()*2-1)*320,I=C>110&&m()<.6?120+m()*200:Li(C)+(m()<.5?-1:1)*(14+m()*9),P=t.height(I,C);P>-.45&&P<.3&&t.roadDist(I,C)>3&&p.push([I,P,C])}let v=[];for(let b=0;b<16;b++){let w=m()*6.28,C=m()*.4,I=1.1+m()*.9,P=m()*.3,D=new Rn(.022,I,1,3).translate(0,I/2,0),F=D.attributes.position;for(let W=0;W<F.count;W++){let H=F.getY(W)/I;F.setX(W,F.getX(W)*(1-H*.8)),F.setZ(W,H*H*P)}D.computeVertexNormals(),v.push(Ft(D.rotateY(w).translate(Math.cos(w)*C,0,Math.sin(w)*C),["#6f6e3c","#8a7f48","#9b8c58"][b%3])),b%5===0&&v.push(Ft(fn([Math.cos(w)*C,0,Math.sin(w)*C],[Math.cos(w)*C,I+.1,Math.sin(w)*C],.005,.004,4),"#8a7f48"),Ft(Ee(.018,.018,.15,6),"#3d2817",{p:[Math.cos(w)*C,I+.1,Math.sin(w)*C]}))}let M=Ui(.9,.3);M.side=on;let _=new Hr(Qe(v),M,p.length);p.forEach(([b,w,C],I)=>_.setMatrixAt(I,a.compose(oe(b,w,C),o.setFromAxisAngle(l,I),oe(1,.7+jt(I)*.6,1)))),_.frustumCulled=!1,n.add(_);let S=Qe([...Array.from({length:6},(b,w)=>Ft(Gt(.05,.005,.3),"#4d6a34",{q:[-.7,0,0],p:[0,.1,.12]}).rotateY(w*1.05)),...Array.from({length:4},(b,w)=>[Ft(fn([0,0,0],[Math.cos(w*1.6)*.1,.42,Math.sin(w*1.6)*.1],.006),"#587a3c"),Ft(Pn([[.005,.05],[.03,.03],[.045,-.03]],8),"#e0c65a",{r:.6,g:.12,p:[Math.cos(w*1.6)*.1,.42,Math.sin(w*1.6)*.1]})])]),T=Ui(1,.3);return T.side=on,{herbs:t.herbs.map(b=>{let w=new Se(S,T);return w.position.set(b.x,b.y,b.z),w.castShadow=!0,n.add(w),w}),near:(b,w,C)=>{for(let I of u){let P=Math.hypot(I.x-b,I.z-w),D=P<(I.on?C:C+8)?0:1;(D!==I.on||!I.ok)&&(I.on=D,I.ok=!0,I.set[0].forEach(F=>F.visible=!D),I.set[1].forEach(F=>F.visible=!!D))}}}}var ys=(n=0,t=0,e=0)=>new k(n,t,e),ze=(...n)=>new zt(...n),Ou={},j=(n,t,e={})=>(e.t===void 0&&!e.m&&!e.g&&(new zt(t).getHSL(Ou),e={...e,t:Ou.s>.2?"wood":"stone",k:Ou.s>.2?1.1:.55},Ou.s>.2&&(t=new zt(t).multiplyScalar(1.35))),Ft(n,t,e));function Hx(n,t){let e=bi+1,i=new Dn({transparent:!0,depthWrite:!0,uniforms:{tDet:{value:oa()},tH:{value:t},t:we.time,sunD:{value:ys(0,1,0)},sunC:{value:ze()},sky:{value:ze()},hor:{value:ze()},wet:we.wet},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform sampler2D tDet,tH; uniform float t,wet; uniform vec3 sunD,sunC,sky,hor; void main(){ float d=-texture2D(tH,(w.xz+${gn.toFixed(1)}+${(Pi/2).toFixed(3)})/${(Pi*e).toFixed(3)}).r; if(d<-.06) discard;
      vec2 f=vec2(.02,.16)*t; vec3 a=texture2D(tDet,w.xz*.07-f*.12).rgb+texture2D(tDet,w.zx*.16+f.yx*.1).rgb+texture2D(tDet,w.xz*.45-f*.35).rgb*(.6+wet*2.); vec2 g=(a.rg-vec2(1.3+wet))*.5; vec3 v=normalize(cameraPosition-w); float ds=length(cameraPosition-w); vec3 n=normalize(vec3(g.x,1.5+ds*.02,g.y));
      float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); vec3 s=mix(hor,sky,pow(clamp(r.y,0.,1.),.5)); vec3 deep=mix(vec3(.075,.07,.035),vec3(.012,.026,.024),smoothstep(0.,1.6,d))*(hor*.8+.04); vec3 c=mix(deep,s,fr)+sunC*pow(max(dot(r,sunD),0.),420.)*5.+sunC*pow(max(dot(r,sunD),0.),40.)*.08;
      float foam=smoothstep(.16,0.,d+(a.b-1.)*.1)*.25; c=mix(c,hor*.9,foam); gl_FragColor=vec4(c,smoothstep(-.05,.5,d)*.45+.5*smoothstep(.1,1.2,d)+fr*.3); }`}),s=new Se(new Rn(gn*2,gn*2,1,1).rotateX(-Math.PI/2),i);return n.add(s),s.renderOrder=1,s}var ql=(n,t,e,i,s=.5,r="#837c70")=>{let a=Qi(i*1e4|0),o=[],l=.36,c=Math.round(t/l);for(let h=0;h<c;h++){let u=-n/2;for(;u<n/2-.05;){let d=Math.min(n/2-u,.45+a()*.5);(h<c*(1-s)||Math.sin(u*1.3+i*20)*.5+.5>(h/c-(1-s))/s-.15*a())&&o.push(j(He(new Sn(d-.025,l-.02,e*(.94+a()*.1),2,1,2),.014,4),ze(r).multiplyScalar(.78+a()*.36),{p:[u+d/2,h*l+l/2,(a()-.5)*.05]})),u+=d}}return o};function Gx(n,t,e,i,s,r){let l=[],u=(y,m,p,v)=>{let M=m/26,_=(M-.5)*n,S=Math.min(M,1-M)*26,T=-.14*Math.sin(M*Math.PI)-.05*Math.sin(M*9+s*20),x=p*(t/2+.75),E=e+i+.42-p*(i+.42+.75*.55)+.1*Math.sin(p*Math.PI)*1.2+T*(1-p*.6),b=.035*Gn(_*2.1+s*90,x*2.3+y*7)+(p>.97?.05*Gn(_*5,s*50):0),w=v?0:.36*(.7+.3*p);return[_+(S<1?(v?1:0)*.05*Math.sign(.5-M):0),E+b-w,y*(x-(v?0:.1))]};for(let y of[-1,1]){let m=[],p=[],v=(b,w,C,I,P)=>{let D=[b,w,C,I],F=y>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let W of F)m.push(...D[W]),p.push(...P[W])},M=n/26*.55,_=Math.hypot(i,t/2+.75)*.55;for(let b=0;b<26;b++){for(let w=0;w<9;w++){let C=w/9,I=(w+1)/9;v(u(y,b,C,1),u(y,b,I,1),u(y,b+1,I,1),u(y,b+1,C,1),[[b*M,-C*_],[b*M,-I*_],[(b+1)*M,-I*_],[(b+1)*M,-C*_]]),v(u(y,b+1,C,0),u(y,b+1,I,0),u(y,b,I,0),u(y,b,C,0),[[(b+1)*M,C*_],[(b+1)*M,I*_],[b*M,I*_],[b*M,C*_]])}v(u(y,b,1,1),u(y,b,1,0),u(y,b+1,1,0),u(y,b+1,1,1),[[b*M,0],[b*M,-.2],[(b+1)*M,-.2],[(b+1)*M,0]])}for(let b of[0,26])for(let w=0;w<9;w++){let C=w/9,I=(w+1)/9,P=[u(y,b,C,1),u(y,b,C,0),u(y,b,I,0),u(y,b,I,1)],D=[[C*_,0],[C*_,-.2],[I*_,-.2],[I*_,0]];b?v(P[3],P[2],P[1],P[0],[D[3],D[2],D[1],D[0]]):v(...P,D)}let S=new ke;S.setAttribute("position",new le(m,3)),S.setAttribute("uv",new le(p,2));let T=new Map,x=new Float32Array(m.length);S.computeVertexNormals();let E=S.attributes.normal;for(let b=0;b<E.count;b++){let w=[0,1,2].map(I=>Math.round(m[b*3+I]*200)).join();(T.get(w)??T.set(w,ys()).get(w)).add(ys(E.getX(b),E.getY(b),E.getZ(b)))}for(let b=0;b<E.count;b++){let w=T.get([0,1,2].map(P=>Math.round(m[b*3+P]*200)).join()),C=ys(E.getX(b),E.getY(b),E.getZ(b)),I=w.clone().normalize();(C.dot(I)>.8?I:C).toArray(x,b*3)}S.setAttribute("normal",new ue(x,3)),l.push(Ft(S,r,{t:"thatch",uv:[1,1]}))}let d=[];for(let y=0;y<9;y++){let m=(y/8-.5)*2.5;d.push([Math.sin(m)*.62,Math.cos(m)*.5-.28])}let f=new Rn(1,1,26,8),g=f.attributes.position;for(let y=0;y<=8;y++)for(let m=0;m<=26;m++){let p=m/26,v=y*27+m;g.setXYZ(v,(p-.5)*(n+.06),e+i+.38+d[y][1]-.14*Math.sin(p*Math.PI)-.05*Math.sin(p*9+s*20)+.02*Gn(p*30,y),-d[y][0])}f.computeVertexNormals(),l.push(Ft(f,new zt(r).multiplyScalar(.72),{t:"thatch",uv:[n*.5,.8]}));for(let y of[-1,1])for(let m=0;m<12;m++){let p=(m/12-.5)*n,v=e+i+.2-.14*Math.sin((m+.5)/12*Math.PI);l.push(j(fn([p,v+.1,y*.42],[p+n/12,v-.1,y*.6],.016,.016,4),"#57432d"),j(fn([p,v-.1,y*.6],[p+n/12,v+.1,y*.42],.016,.016,4),"#57432d"))}return l}function cT(n){let{w:t,d:e,h:i}=n,s=Qi(n.seed*1e5|0),r=[],a="#3e2c1e",o=["#b5a482","#a8977a","#bcae92"][s()*3|0],l=2.5,c=["#7c6a43","#6f6142","#86734b"][s()*3|0];r.push(ql(t+.15,.8,e+.15,n.seed+.1,0).map(h=>h),j(Gt(t,i,e),o,{p:[0,i/2+.1,0],t:"plaster",k:.5}));for(let h of[-1,1])for(let u of[-1,1])r.push(j(Gt(.2,i,.2),a,{p:[h*t/2,i/2+.1,u*e/2]}));for(let h of[-1,1]){for(let u of[.85,1.9,i])r.push(j(Gt(t+.2,.15,.12),a,{p:[0,u,h*(e/2+.02)]}));for(let u=-t/2+1.4;u<t/2-.5;u+=1.5)r.push(j(Gt(.14,i,.1),a,{p:[u,i/2,h*(e/2+.02)]})),s()<.5&&r.push(j(Gt(.1,1.5,.08),a,{q:[0,0,.7],p:[u+.75,i-.6,h*(e/2+.02)]}))}for(let h of[-1,1]){for(let d of[.85,1.9,i])r.push(j(Gt(.12,.15,e+.2),a,{p:[h*(t/2+.02),d,0]}));let u=new ks;u.moveTo(-e/2,0),u.lineTo(0,l),u.lineTo(e/2,0),r.push(j(new sr(u,{depth:.1,bevelEnabled:!1}).rotateY(Math.PI/2),o,{p:[h*t/2-.05,i+.1,0],t:"plaster",k:.5})),r.push(j(Gt(.1,l,.14),a,{p:[h*(t/2+.03),i+l/2,0]}))}r.push(...Gx(t+1.3,e,i,l,n.seed,c)),r.push(j(Gt(1,1.9,.1),"#4b3321",{p:[t*.18,1.05,e/2+.06]}),j(Fi(.035,1),"#555",{m:.8,r:.5,p:[t*.18+.35,1.05,e/2+.14]}));for(let[h,u]of[[-t*.25,1],[-t*.25,-1],[t*.25,-1]]){r.push(j(Gt(.8,.7,.05),"#3a3d3a",{r:.3,g:1.9,p:[h,1.55,u*(e/2+.03)]}),j(Gt(.05,.7,.08),a,{p:[h,1.55,u*(e/2+.05)]}),j(Gt(.8,.05,.08),a,{p:[h,1.55,u*(e/2+.05)]}));for(let d of[-1,1])r.push(j(Gt(.38,.75,.04),"#5a4a35",{p:[h+d*.62,1.55,u*(e/2+.1)]}))}return r.push(ql(.9,i+l+1,.8,n.seed+.3,0,"#7d7468").map(h=>h.translate(t/2+.3,0,-e*.15))),r}var Vx=(n,t,e,i=.55)=>[j(new Us(i,.055,6,22).rotateY(Math.PI/2),"#4b3523",{p:[n,t,e]}),j(new Us(i+.05,.022,5,22).rotateY(Math.PI/2),"#3c3d3f",{m:.8,r:.55,p:[n,t,e]}),j(Ee(.11,.11,.26,10).rotateZ(1.57),"#4b3523",{p:[n,t,e]}),...Array.from({length:5},(s,r)=>j(Gt(.05,i*2,.07),"#57402b",{q:[r*Math.PI/5,0,0],p:[n,t,e]}))],Ox=(n,t,e,i,s="#8d7c58")=>j(He(zu([[-.46,0,.05,.05,2],[-.43,0,.2,.13,3],[-.3,0,.29,.2,3.2],[0,0,.31,.23,2.8],[.28,0,.25,.19,2.6],[.4,0,.1,.09,2],[.44,0,.05,.05,2],[.54,.01,.12,.07,2],[.56,.01,.02,.02,2]],20,22),.02,6),s,{t:"canvas",k:2,q:[(i%3-1)*.09,i*2.2,0],p:[n,t-.1,e]}),Bu=(n,t,e,i,s,r,a)=>Array.from({length:n},(o,l)=>j(Gt(t,e,i/n-.015),ze(a).multiplyScalar(.82+jt(l*7,t)*.36),{p:[0,s,r+(l+.5)*i/n]})),Wx={cart:()=>({axles:[[-.35,.62,.62]],body:[...Bu(9,1.5,.07,2.7,.82,-1.65,"#6b4f34"),[-1,1].map(n=>[0,1,2].map(t=>j(Gt(.05,.15,2.7),ze("#62482f").multiplyScalar(.85+jt(t,n)*.3),{q:[0,0,-n*.12],p:[n*(.77+t*.02),.95+t*.18,-.3]}))),[-1,1].map(n=>[-1.5,-.3,.95].map(t=>j(Gt(.07,.62,.07),"#4b3523",{q:[0,0,-n*.12],p:[n*.84,1.12,t]}))),[-1.65,1.05].map(n=>j(Gt(1.6,.36,.05),"#5a4029",{p:[0,1.02,n]})),[-1,1].map(n=>j(fn([n*.62,.78,1],[n*.46,1.08,4],.045,.035),"#57402b")),j(Ee(.05,.05,1.7,8).rotateZ(1.57),"#3c3d3f",{m:.6,p:[0,.62,-.35]}),...[[-.4,1.08,-1.2,1],[.35,1.06,-1.25,2],[-.38,1.08,-.5,3],[.38,1.1,-.45,4],[0,1.42,-.9,5],[-.1,1.45,-.3,6],[.35,1.08,.3,7]].map(n=>Ox(...n)),j(Pn([[0,0],[.26,0],[.32,.35],[.26,.7],[0,.7]],14),"#6f5033",{p:[-.35,.86,.5]}),j(Gt(1,.1,.3),"#6b4f34",{p:[0,1.38,1]})]}),sledge:()=>({axles:[],body:[[-1,1].map(n=>j(He(zu([[-1.7,.12,.07,.07,2],[1.2,.12,.07,.07,2],[1.9,.35,.06,.07,2],[2.2,.75,.05,.06,2]],24,12).rotateY(-Math.PI/2),.01,4),"#3f3122",{p:[n*.6,0,0]})),Bu(8,1.45,.07,2.8,.36,-1.5,"#4d3f2c"),[-1,1].map(n=>j(fn([n*.55,.5,1.7],[n*.2,.9,3.4],.025),"#8b7c52",{t:"canvas"})),[[-.35,.66,-1,1],[.35,.66,-1,2],[0,1.08,-.7,3],[-.35,.66,-.2,4],[.36,.66,-.2,5],[0,.68,.6,7]].map(n=>Ox(...n,"#6f6544")),[-.5,.5].map(n=>j(fn([n,.45,-1.4],[n*.4,1.3,-.6],.02),"#8b7c52",{t:"canvas"}))].flat(2)}),ram:()=>({axles:[[-1.3,.5,1],[1.1,.5,1]],body:[[-1,1].map(n=>[j(Gt(.16,.16,3.6),"#4b3523",{p:[n*.85,.62,0]}),[-1.5,1.4].map(t=>j(fn([n*.85,.6,t],[n*.1,2.5,t],.075),"#4b3523")),Bu(7,1.75,.06,3.5,0,-1.75,"#5b4530").map(t=>t.rotateZ(-n*1.06).translate(n*.68,1.86,0))]),j(fn([0,2.5,-1.8],[0,2.5,1.7],.08),"#4b3523"),[-1,.9].map(n=>[-1,1].map(t=>j(fn([t*.04,2.45,n],[t*.22,1.2,n],.018),"#8b7c52",{t:"canvas"})))].flat(4),beam:[j(He(Ee(.25,.29,4.4,12).rotateX(1.57),.02,3),"#4a3725",{p:[0,1.15,.5]}),j(Pn([[0,0],[.33,0],[.33,.4],[.2,.62],[0,.66]],14).rotateX(1.57),"#3a3b3d",{m:.9,r:.5,p:[0,1.15,2.5]}),[-1,.9].map(n=>j(Ee(.285,.285,.09,14).rotateX(1.57),"#3c3d3f",{m:.9,r:.5,p:[0,1.15,n]}))].flat()})},Bx;function qx(n){Bx??=Ui(.33,.85);let t=Wx[n.kind](),e=new pi,i=(a,o=e)=>{let l=new Se(Qe(a),Bx);return l.castShadow=l.receiveShadow=!0,o.add(l),l};i(t.body);let s=t.axles.map(([a,o])=>{let l=i([-.92,.92].flatMap(c=>Vx(c,0,0,o-.05)));return l.position.set(0,o,a),l}),r=t.beam&&i(t.beam);return{g:e,update(a,o){let l=Math.sin(a.yaw),c=Math.cos(a.yaw),h=u=>Math.max(o.ground(a.x+l*u,a.z+c*u),-.4);e.position.set(a.x,(h(1)+h(-1))/2,a.z),e.rotation.set(-Math.atan2(h(1)-h(-1),2),a.yaw,0,"YXZ");for(let u of s)u.rotation.x=a.roll;if(r){let u=a.bash??0;r.position.z=u>2.25?.9:u<.5?.9-u*1.8:-Math.min(1,(u-.5)/1.5)*.9}}}}function Xx(n,t){let e=Math.atan2(kn.z-118,kn.x-268),i=new pi;i.position.set(kn.x,t.height(kn.x,kn.z)-.05,kn.z),i.rotation.y=-e+Math.PI/2;let s=Ui(.33,.85),r=(l,c=i)=>{let h=new Se(Qe(l),s);return h.castShadow=h.receiveShadow=!0,c.add(h),h};r([[-1,1].map(l=>j(He(Ee(.27,.33,6.2,9),.03,2),"#46351f",{p:[l*2.95,3,0]})),j(He(Ee(.2,.22,6.6,9).rotateZ(1.57),.03,2),"#46351f",{p:[0,5.2,0]}),[-1.7,0,1.7].map(l=>j(He(Fi(.2,2),.02,6),"#8f8a78",{p:[l,5.5,0]}))].flat());let a=[-1,1].map(l=>r([Array.from({length:7},(c,h)=>j(Gt(.36,4+jt(h,l)*.4,.16),ze("#4f3b26").multiplyScalar(.8+jt(h*3,l)*.4),{p:[l*(.22+h*.385),2,0]})),[.8,2.9].map(c=>j(Gt(2.7,.24,.14),"#3b2b1b",{p:[l*1.38,c,.13]})),j(Gt(3,.2,.12),"#3b2b1b",{q:[0,0,l*.72],p:[l*1.38,1.85,.14]})].flat()));n.add(i);let o=0;return l=>{o=l>0?0:Math.min(1,o+.035),a.forEach((c,h)=>{c.rotation.set(-o*o*1.5,0,(h?1:-1)*o*.12),c.position.y=o*.12})}}var hT=(n,t,e,i,s,r)=>Array.from({length:r},(a,o)=>{let l=o/r*6.28+n*9,c=.5+jt(o,n*31+e)*.5;return j(new qa(i*.5,7,5).scale(1,.12,.55).translate(i*.42,0,0).rotateZ(c).rotateY(l),ze(s).multiplyScalar(.75+jt(o*3,e*17)*.5),{t:"canvas",k:3,p:[n,t,e]})}),uT={garden:(n,t)=>[[-1.35,0,1.35].map(e=>j(He(Fi(1,3).scale(2.5,.17,.42),.04,3),"#4a3826",{t:"stone",k:1,p:[0,.02,e]})),[-1.35,0,1.35].flatMap((e,i)=>Array.from({length:8},(s,r)=>hT(-2.1+r*.6+jt(r,n)*.12,.17,e+(jt(r,t+i)-.5)*.12,[.34,.24,.4][i],["#5f7f3a","#7d8f45","#4f7040"][i],[8,6,9][i]))),[-1,1].flatMap(e=>Array.from({length:13},(i,s)=>j(fn([-3+s*.5,-.1,e*2.15],[-3+s*.5,.62+jt(s,e)*.12,e*2.15],.025),"#57432d")).concat([.15,.32,.5].map((i,s)=>j(ui(Array.from({length:14},(r,a)=>[-3.1+a*.48,i,e*2.15+(a+s)%2*.07-.035]),.03,5),"#6a5338")))),[0,1,2].map(e=>j(fn([2.2+e*.12,0,.5-e*.5],[2.3,1.75,0],.018),"#8a744e"))].flat(2),wood:()=>Array.from({length:34},(n,t)=>{let e=t<11?0:t<21?1:t<29?2:3,i=t-[0,11,21,29][e];return j(He(Ee(.11,.12,.75+jt(t)*.1,8).rotateX(1.57),.015,6),ze("#6b543b").multiplyScalar(.75+jt(t*5)*.5),{p:[-1.25+i*.245+e*.12,.12+e*.205,jt(t,2)*.08]})}).concat([-1.42,1.42].map(n=>j(fn([n,-.1,0],[n,1.05,0],.05),"#4b3523"))),block:()=>[j(He(Ee(.3,.36,.6,12),.02,5),"#6a5238",{p:[0,.3,0]}),j(fn([.02,.62,0],[.5,1.05,.1],.022),"#7a5f40"),j(Gt(.2,.1,.04),"#55585a",{m:.9,r:.4,q:[0,0,.7],p:[.02,.62,0]}),...Array.from({length:7},(n,t)=>j(Gt(.09,.07,.42),"#a88a5e",{q:[0,t*1.9,.1],p:[Math.cos(t*1.3)*.7,.04,Math.sin(t*1.7)*.6]}))],line:()=>[[-3,3].map(n=>j(fn([n,-.2,0],[n*1.02,2.05,0],.05),"#57432d")),j(ui([[-3.05,2,0],[-1.5,1.88,0],[0,1.84,0],[1.5,1.88,0],[3.05,2,0]],.012,5),"#8b7c52",{t:"canvas"}),[[-2.1,1,1.15,"#b9ae96"],[-.85,.8,.8,"#7a5244"],[.3,1.1,1.3,"#a79b80"],[1.6,.7,.9,"#4f5f62"],[2.4,.5,.7,"#b3a78c"]].map(([n,t,e,i])=>{let s=new Sn(t,e,.012,10,10,1),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=.5-r.getY(a)/e;r.setZ(a,r.getZ(a)+Math.sin(r.getX(a)*9+n*5)*.05*o+o*o*.1),r.setX(a,r.getX(a)*(1-o*.08))}return s.computeVertexNormals(),j(s,i,{t:"canvas",k:2,p:[n,1.86-e/2,0]})})].flat(),hay:n=>[j(He(Pn([[0,2.9],[.25,2.75],[.95,2],[1.5,1.2],[1.65,.7],[1.5,-.1],[0,-.1]],26).scale(1,.85+jt(n)*.25,1),.09,2.4),"#a8904f",{t:"thatch",k:.9}),j(fn([0,1,0],[.05,3.1,0],.04),"#57432d")],stall:()=>[Bu(5,2.6,.05,.9,.86,-.45,"#6b4f34"),[-1,1].flatMap(n=>[-.38,.38].map(t=>j(fn([n*1.2,-.1,t],[n*1.2,t>0?2.15:2.55,t*1.7],.045),"#4b3523"))),j(He(new Sn(2.9,.02,1.9,14,1,8),.05,1.6),"#8a5a3a",{t:"canvas",k:1.4,q:[.28,0,0],p:[0,2.36,0]}),j(Gt(2.5,.6,.04),"#57402b",{p:[0,.55,.4]}),[[-.85,"#7d8f45"],[-.3,"#a5692f"],[.3,"#8c3b2a"]].flatMap(([n,t])=>[j(Pn([[0,0],[.2,0],[.25,.14],[.22,.14],[.18,.03],[0,.03]],14),"#8a744e",{t:"canvas",k:3,p:[n,.89,0]}),...Array.from({length:9},(e,i)=>j(Fi(.062,2),ze(t).multiplyScalar(.75+jt(i,n)*.5),{t:"canvas",k:4,p:[n+Math.cos(i*2.4)*.034*Math.sqrt(i)*1.6,.98+(i<3?.05:0),Math.sin(i*2.4)*.034*Math.sqrt(i)*1.6]}))]),[.8,1.02].map((n,t)=>j(He(Fi(.13,3).scale(1.25,.62,.9),.012,7),"#a87b45",{t:"canvas",k:2,p:[n,.96,t*.22-.1]}))].flat(),wain:()=>{let n=Wx.cart();return[n.body,n.axles.flatMap(([t,e])=>[-.92,.92].flatMap(i=>Vx(i,e,t,e-.05)))].flat(3).map(t=>t)},table:()=>[j(Gt(2,.08,.62),"#6a4d31",{p:[0,.72,0]}),[-1,1].map(n=>j(Gt(.1,.7,.5),"#4b3523",{p:[n*.8,.36,0]})),j(Gt(2,.06,.28),"#6a4d31",{p:[0,.42,.6]}),[-1,1].map(n=>j(Gt(.08,.42,.2),"#4b3523",{p:[n*.8,.21,.6]})),[[-.5,.1],[.35,-.12],[.62,.14]].map(([n,t])=>j(Pn([[0,0],[.045,0],[.05,.1],[.042,.1],[.036,.02],[0,.02]],12),"#77614a",{p:[n,.76,t]})),j(Pn([[0,0],[.06,0],[.12,.05],[.11,.05],[.055,.015],[0,.015]],14),"#8a6a45",{p:[-.1,.76,.02]})].flat(),log:()=>[j(He(Ee(.2,.22,1.3,12).rotateZ(1.57),.025,4),"#5d472f",{p:[0,.24,0]})],bench:()=>[j(Gt(1.5,.07,.32),"#6a4d31",{p:[0,.43,0]}),[-1,1].map(n=>j(Gt(.08,.43,.26),"#4b3523",{p:[n*.6,.21,0]}))].flat()},dT={pale:n=>Array.from({length:Math.round(n.w/.36)},(t,e)=>{let i=Math.round(n.w/.36),s=n.h+jt(e,n.seed*90)*.6,r=.17+jt(e*5,n.seed*50)*.05;return j(He(Pn([[0,-.5],[r,-.5],[r*.94,s-.45],[.02,s],[0,s]],8),.02,3),ze("#4d3b27").multiplyScalar(.72+jt(e*9,n.seed*30)*.5),{q:[(jt(e,3)-.5)*.05,0,(jt(e,4)-.5)*.05],p:[(e+.5)*n.w/i-n.w/2,0,0]})}).concat([1.2,3].map(t=>j(Gt(n.w,.14,.1),"#3b2b1b",{p:[0,t,n.d/2]}))),hut:n=>[j(Gt(n.w,n.h*.8,n.d),"#6d6342",{t:"thatch",k:1.2,p:[0,n.h*.4,0]}),[-1,1].flatMap(t=>[-1,1].map(e=>j(fn([t*n.w/2,-.3,e*n.d/2],[t*n.w/2,n.h,e*n.d/2],.09),"#43321f"))),...Gx(n.w+.9,n.d,n.h*.62,1.5,n.seed,"#63573a"),j(Gt(.95,1.6,.1),"#2a2118",{p:[0,.9,n.d/2+.02]})].flat(),house:cT,wall:n=>ql(n.w,n.h,n.d,n.seed,.65),tower:n=>[0,1,2,3].map(t=>ql(n.w,n.h,.8,n.seed+t*.13,.4).map(e=>e.translate(0,0,n.d/2-.4).rotateY(t*Math.PI/2))),stone:n=>[j(He(new Sn(n.w,n.h+1,n.d,4,8,3),.1,1.4),"#6f6c66",{q:[jt(n.x)*.2-.1,0,jt(n.z)*.2-.1],p:[0,n.h/2-.3,0]})],tent:n=>{let t=[],e=["#6b5f47","#5d5644","#74634a"][n.seed*3|0];for(let i of[-1,1])t.push(j(He(new Sn(.05,2.75,n.d,1,6,8),.04,2),e,{q:[0,0,i*.64],p:[i*.82,n.h/2,0],t:"canvas",k:1.4}));for(let i of[-1,1])t.push(j(fn([-.1,0,i*n.d/2],[.05,n.h+.35,i*n.d/2],.045),"#4a3524"));return t.push(j(fn([0,n.h+.05,-n.d/2-.2],[0,n.h+.05,n.d/2+.2],.04),"#4a3524"),j(Gt(1,.18,2),"#7a6a4c",{t:"canvas",k:2,p:[.2,.12,0]})),t}},fT=()=>j(Pn([[0,.62],[.1,.6],[.2,.54],[.26,.36],[.3,.12],[.4,-.12],[.5,-.24],[.48,-.26],[.36,-.1],[.25,.12],[.2,.4],[0,.5]],30),"#8d6a35",{r:.36,m:.95});function Yx(n,t){let e=Ui(.33,.85),i=(b,w=0,C=0,I=0,P=0)=>{let D=new Se(b,e);return D.position.set(w,C,I),D.rotation.y=P,D.castShadow=D.receiveShadow=!0,n.add(D),D};for(let b of t.boxes)i(Qe(dT[b.type](b)),b.x,b.y-.15,b.z,b.rot);let s=t.bells.map(b=>{let w=[];for(let I of[-1,1])for(let P of[-1,1]){w.push(j(He(new Sn(.75,1,.75,2,2,2),.03,4),"#7f786c",{p:[I*1.5,.4,P*1.5]}),j(Gt(.26,4.4,.26),"#4b3523",{p:[I*1.5,2.9,P*1.5]}));for(let D of[0,1])w.push(j(Gt(.12,1.3,.12),"#4b3523",{q:D?[P*.8,0,0]:[0,0,-I*.8],p:D?[I*1.5,4.6,P*1.05]:[I*1.05,4.6,P*1.5]}))}for(let I of[-1,1])w.push(j(Gt(3.5,.24,.22),"#4b3523",{p:[0,5.05,I*1.5]}),j(Gt(.22,.24,3.5),"#4b3523",{p:[I*1.5,5.05,0]}));w.push(j(Gt(3.3,.3,.3),"#3f2c1d",{p:[0,4.7,0]}));for(let I=0;I<6;I++){let P=2.5-I*.42,D=new On((P-.36)*1.414,P*1.414,.42,4,1).rotateY(Math.PI/4);w.push(j(He(D,.02,5),ze("#54483a").multiplyScalar(.85+I%2*.2),{p:[0,5.35+I*.36,0]}))}return w.push(j(Ee(.02,.04,.9,6),"#6a6a66",{m:.9,r:.4,p:[0,7.7,0]})),i(Qe(w),b.x,b.y,b.z),i(pT.bell??=fT(),b.x,b.y+3.9,b.z)}),r=[],a=(b,w,C,I=0,P=null)=>r.push(b.rotateY(I).translate(w,P??t.height(w,C),C)),o=xr(mi.rocks,mi.rocks.h.rrel01_a),l=new _n({map:Wn.barrel,normalMap:Wn.barrel_n,roughness:.75}),c=()=>Qe([j(Gt(.7,.6,.6),"#765a3a",{p:[0,.3,0]}),[-1,1].map(b=>j(Gt(.74,.08,.64),"#5a4229",{p:[0,.3+b*.24,0]}))]),h=ye("home"),u=ye("quay"),d=ye("bridge");for(let[b,w]of[[h,[[12,-3],[12.7,-3.6],[-8,11],[-12,7],[15,9]]],[u,[[7,3],[7.8,2],[3,-4],[14,4],[15,3]]],[d,[[6,5],[-4,7]]],[ye("gloam"),[[12,1],[-10,4]]]])w.forEach(([C,I],P)=>{if(P%2){let D=new Se(o,l);D.position.set(b.x+C,t.height(b.x+C,b.z+I),b.z+I),D.rotation.y=P,D.castShadow=D.receiveShadow=!0,n.add(D)}else a(c(),b.x+C,b.z+I,P)});let f=Qe([...ql(.8,.8,.3,.4,0).slice(0,0),j(Pn([[.75,0],[.95,0],[.95,.8],[.72,.8],[.72,.1]],16),"#7d766a"),[-1,1].map(b=>j(Gt(.12,2.2,.12),"#4b3523",{p:[b*.85,1.1,0]})),j(Ee(.07,.07,1.8,8).rotateZ(1.57),"#4b3523",{p:[0,1.7,0]}),[-1,1].map(b=>j(Gt(2.3,.07,1),"#5a4a38",{q:[b*.7,0,0],p:[0,2.4,b*.35]}))]);a(f,h.x-9,h.z-13);let g=Qe([j(Ee(.25,.3,.55,10),"#5a432c",{p:[0,.27,0]}),j(Gt(.5,.16,.2),"#3c3d3f",{m:.9,r:.45,p:[0,.7,0]}),j(new ir(.09,.3,8).rotateZ(-1.57),"#3c3d3f",{m:.9,r:.45,p:[.38,.72,0]})]);a(g,h.x-8.6,h.z+9.6,.6);for(let b=0;b<3;b++){let w=Qe([j(Gt(.14,2,.14),"#4b3523",{p:[0,1,0]}),j(Gt(1,.12,.12),"#4b3523",{p:[0,1.5,0]}),j(He(Pn([[0,.9],[.2,.95],[.24,1.3],[.17,1.6],[0,1.7]],12),.01,9),"#9a8352",{t:"canvas",k:3}),j(Fi(.13,1),"#a08a58",{t:"canvas",k:3,p:[0,1.85,0]})]);a(w,h.x+19+b*1.9,h.z-11-b*1.3,1)}for(let[b,w,C,I]of bu)a(Qe(uT[b](w,C)),h.x+w,h.z+C,I);for(let[b,w,C]of[[-142,88,.3],[-258,-2,.1],[-196,126,.05]])for(let I=0;I<12;I++){let P=b+Math.cos(C)*(I*3.3-20)-Math.sin(C)*19,D=w-Math.sin(-C)*(I*3.3-20)-Math.cos(C)*19;t.roadDist(P,D)>3&&a(Qe([j(Gt(.12,1.2,.12),"#57432d",{p:[0,.55,0]}),[.4,.85].map(F=>j(Gt(3.35,.1,.06),"#64503a",{p:[1.65,F,0],q:[0,0,jt(I,F*9)*.04]}))]),P,D,-C)}let y=ms,m=b=>4+1.5*Math.max(0,1-((b-y.x)/y.half)**2);for(let b=-14;b<14;b++){let w=y.x+(b+.5)*2,C=m(w),I=Math.atan2(m(w+1)-m(w-1),2);r.push(j(He(new Sn(2.08,.5,5.6,2,1,4),.012,5),ze("#7c7569").multiplyScalar(.85+jt(b+40)*.25),{q:[0,0,I],p:[w,C-.25,0]}));for(let P of[-1,1])jt(b+50,P+3)>.18&&r.push(j(He(new Sn(2,.85,.42,2,2,1),.02,4),ze("#857e72").multiplyScalar(.8+jt(b,P+9)*.3),{q:[0,0,I],p:[w,C+.4,P*2.75]}))}for(let b of[-21,-7,7,21]){r.push(j(He(new Sn(2.6,9,5.8,3,8,4),.06,2),"#6f695e",{p:[y.x+b,m(y.x+b)-4.9,0]}));for(let w of[-1,1])r.push(j(He(new On(.2,1.5,6.4,4,4),.05,2),"#6a645a",{p:[y.x+b,m(y.x+b)-5,w*3.1]}))}for(let b of[-14,0,14]){let w=m(y.x+b)-6.2,C=new ks,I=P=>m(y.x+b+P)-w-.4;C.moveTo(-7,0),C.lineTo(-7,I(-7));for(let P of[-3.5,0,3.5,7])C.lineTo(P,I(P));C.lineTo(7,0),C.lineTo(5.5,0),C.absarc(0,0,5.5,0,Math.PI,!1),r.push(j(new sr(C,{depth:5.3,bevelEnabled:!1,curveSegments:20}).translate(0,0,-2.65),"#756f64",{p:[y.x+b,w,0],t:"stone",k:.5}));for(let P of[-1,1])for(let D=0;D<17;D++){let F=(D+.5)/17*Math.PI;r.push(j(He(new Sn(.62,.98,.3,2,2,1),.015,5),new zt("#857e72").multiplyScalar(.85+jt(D,b+P)*.3),{q:[0,0,F],p:[y.x+b+Math.cos(F)*5.8,w+Math.sin(F)*5.8,P*2.68]}))}}let p=dr;for(let b=p.x0;b<p.x1;b+=.42)r.push(j(Gt(.38,.08,p.w*2),ze("#6b5a44").multiplyScalar(.8+jt(b*9)*.35),{p:[b+.2,p.y-.04,p.z]}));for(let b=p.x0+1;b<p.x1;b+=4)for(let w of[-1,1])r.push(j(Ee(.12,.14,4.6,7),"#43362a",{p:[b,p.y-1.6,p.z+w*p.w]}));let v=(b,w,C,I)=>{let P=[j(zu([[-2.6,.5,.1,.2,2],[-1.8,.25,.65,.35,2.6],[0,.15,.85,.4,2.8],[1.8,.28,.6,.38,2.5],[2.8,.7,.06,.2,2]],24,16),"#57432f"),j(Gt(3.6,.05,1.1),"#2e231a",{p:[0,.52,0]}),[-1,.2,1.2].map(D=>j(Gt(.25,.06,1.4),"#6d573c",{p:[D,.6,0]}))];I&&P.push(j(Ee(.05,.07,5,8),"#4b3a28",{p:[.3,2.8,0]}),j(He(new Rn(2.6,2.7,8,8),.05,1.5),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.12]}),j(He(new Rn(2.6,2.7,8,8),.05,1.5).rotateY(Math.PI),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.1]})),r.push(Qe(P).rotateY(C).translate(b,-.15,w))};v(66,242.5,.1,!0),v(60,234,-.15),v(74,236,1.5,!0);for(let b of t.fires)r.push(Qe([...Array.from({length:9},(w,C)=>j(He(Fi(.16,1),.03,9),"#6a645b",{p:[Math.cos(C*.7)*.55,.06,Math.sin(C*.7)*.55]})),...Array.from({length:5},(w,C)=>j(fn([Math.cos(C*1.25)*.42,.05,Math.sin(C*1.25)*.42],[Math.cos(C*1.25+2.6)*.1,.42,Math.sin(C*1.25+2.6)*.1],.055),"#2b1d13"))]).translate(b.x,b.y,b.z));i(Qe(r));let M=Qe([j(Gt(.9,.42,.5),"#5d4128",{p:[0,.21,0]}),[-.36,0,.36].map(b=>j(Gt(.07,.44,.53),"#4b4c4e",{m:.9,r:.5,p:[b,.22,0]}))]),_=Qe([j(Ee(.26,.26,.9,14,!1).rotateZ(1.57).scale(1,.55,1),"#6a4a2e"),[-.36,0,.36].map(b=>j(Ee(.27,.27,.07,14).rotateZ(1.57).scale(1,.55,1),"#4b4c4e",{m:.9,r:.5,p:[b,0,0]}))]).translate(0,0,.25),S=t.chests.map(b=>{i(M,b.x,b.y,b.z,b.id);let w=i(_,b.x,b.y+.42,b.z,b.id);return w.translateZ(-.25),w}),T=new Rn(.95,2.3,8,14),x=new _n({map:gT(),side:on,roughness:.9});x.onBeforeCompile=b=>{b.uniforms.uT=we.time,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=(1.15-position.y)/2.3; transformed.z+=sin(uT*2.2+position.y*2.4+modelMatrix[3].x)*.13*q; transformed.x+=sin(uT*1.3+position.y*1.5)*.05*q;`)};let E=[];for(let[b,w]of[["home",[[3,-9],[14,-12],[22,2]]],["quay",[[14,-3]]],["gloam",[[4,-3]]],["shard",[[4,-3]]],["fen",[[4,-3]]]])for(let[C,I]of w){let P=ye(b),D=P.x+C,F=P.z+I,W=t.height(D,F),H=new pi;H.position.set(D,W,F),H.add(Object.assign(new Se(mT.g??=Qe([j(Ee(.04,.05,4.6,8),"#4b3523",{p:[0,2.3,0]}),j(Gt(1.2,.06,.06),"#4b3523",{p:[.5,4.3,0]})]),e),{castShadow:!0}));let $=new Se(T,x);$.position.set(.52,3.1,.03),$.castShadow=!0,H.add($),H.rotation.y=C,n.add(H),E.push({id:b,g:H})}return{bells:s,chests:S,banners:E}}var pT={},mT={};function gT(){let n=document.createElement("canvas");n.width=128,n.height=300;let t=n.getContext("2d");t.fillStyle="#21474a",t.fillRect(0,0,128,300),t.fillStyle="#b3772a",t.fillRect(0,0,8,300),t.fillRect(120,0,8,300),t.beginPath(),t.moveTo(52,78),t.bezierCurveTo(46,120,42,145,28,160),t.lineTo(100,160),t.bezierCurveTo(86,145,82,120,76,78),t.quadraticCurveTo(64,66,52,78),t.fill(),t.beginPath(),t.arc(64,168,8,0,7),t.fill(),t.strokeStyle="#b3772a",t.lineWidth=7;for(let[s,r]of[[196,40],[216,30]]){t.beginPath();for(let a=-r;a<=r;a++)t.lineTo(64+a,s+5*Math.sin(a*.2));t.stroke()}let e=Qi(4);for(let s=0;s<2600;s++)t.fillStyle=`rgba(0,0,0,${e()*.12})`,t.fillRect(e()*128,e()*300,2,1);let i=new Qo(n);return i.colorSpace=wn,i.anisotropy=8,i}function $x(n,t){let e={sunD:{value:ys(0,1,0)},sunC:{value:ze()},top:{value:ze()},hor:{value:ze()},gl:{value:ze()},night:we.night,t:we.time,cover:{value:.4},tDet:{value:oa()}},i=new Dn({side:Bn,depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sunD,sunC,top,hor,gl; uniform float night,t,cover; uniform sampler2D tDet;
      float cl(vec2 p){ return texture2D(tDet,p*.021).b*.62+texture2D(tDet,p*.06+.3).b*.26+texture2D(tDet,p*.17+.7).b*.12; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.), s=max(dot(r,sunD),0.); vec3 c=mix(hor,top,1.-exp(-y*3.4)); c+=gl*pow(s,5.)*.55*(1.-y*.6); c+=sunC*(smoothstep(.99955,.9998,s)*14.+pow(s,350.)*.7)*(1.-night);
        if(night>0.){ vec3 q=r*190.; vec3 i=floor(q); float h=fract(sin(dot(i,vec3(12.99,78.23,37.72)))*43758.5); float k=smoothstep(.42,0.,length(fract(q)-.5))*step(.9955,h); c+=vec3(.8,.88,1.)*k*night*smoothstep(.02,.25,r.y)*(1.+h); float m=max(dot(r,-sunD),0.); c+=vec3(.9,.95,1.)*(smoothstep(.9996,.9998,m)*2.2+pow(m,260.)*.16)*night; }
        if(r.y>.012){ vec2 p=r.xz/(r.y+.11)*2.3+vec2(t*.006,t*.002); float n=cl(p), a=smoothstep(.64-cover*.34,.86-cover*.26,n), f=smoothstep(.012,.2,r.y); float sh=cl(p+sunD.xz/(abs(sunD.y)+.3)*.22); float lit=clamp(.62+(n-sh)*4.2,0.,1.35); vec3 cc=mix(mix(hor,top,.45)*.62,hor*.55+sunC*.34,lit)*(1.-night*.35)*(1.-max(cover-.55,0.)*.5)+gl*pow(s,8.)*.9*(1.-a*.6); c=mix(c,cc,a*f*.93); }
        gl_FragColor=vec4(c,1.); }`}),s=new Se(new qa(10,32,20),i);s.frustumCulled=!1,s.renderOrder=-10,n.add(s);let r=new gl("#fff",3),a=new dl("#fff","#665",1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let o=r.shadow.camera;o.left=o.bottom=-46,o.right=o.top=46,o.near=1,o.far=260,r.shadow.bias=-4e-4,r.shadow.normalBias=.05,n.add(r,r.target,a);let l=new Zo(new ke,new Dn({transparent:!0,depthWrite:!1,uniforms:{c:{value:ys()},t:we.time,a:we.wet,k:e.hor},vertexShader:"attribute vec4 o; uniform vec3 c; uniform float t; void main(){ vec3 p=vec3(o.x,o.y-t*(.62+o.x*.1),o.z); p=fract(p-c/vec3(26.,18.,26.)+.5)-.5; p=c+p*vec3(26.,18.,26.); p.y-=o.w*.55; p.x+=o.w*.06; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float a; uniform vec3 k; void main(){ gl_FragColor=vec4(k*.9+.05,a*.3); }"}));{let p=new Float32Array(20800),v=Qi(8);for(let M=0;M<2600;M++){let _=v(),S=v(),T=v();p.set([_,S,T,0,_,S,T,1],M*8)}l.geometry.setAttribute("o",new ue(p,4)),l.geometry.setAttribute("position",new ue(new Float32Array(2600*6),3))}l.frustumCulled=!1,l.renderOrder=5,n.add(l);let c={day:{top:ze("#3d6a9e").multiplyScalar(.85),hor:ze("#a9bccb").multiplyScalar(1.05),sun:ze("#ffe9cc").multiplyScalar(4.6),gl:ze("#ffe2b0").multiplyScalar(.5)},gold:{top:ze("#33507d").multiplyScalar(.75),hor:ze("#dfa873").multiplyScalar(.95),sun:ze("#ffab5e").multiplyScalar(3.7),gl:ze("#ff9a4a").multiplyScalar(1.3)},night:{top:ze("#14233f").multiplyScalar(1.1),hor:ze("#30445f").multiplyScalar(1.15),sun:ze("#9db8e2").multiplyScalar(1.9),gl:ze("#000")}},h={dir:ys(),col:ze(),fog:ze(),low:0,dens:.002,u:e,sun:r,hemi:a,dome:s,vis:1},u=ze(),d=new ja(t),f=new Ds,g=null,y=-99;return h.update=(m,p,v,M,_)=>{let S=(m-6)/12*Math.PI,T=Math.sin(S),x=he(.12,.5,T),E=he(-.16,.1,T);we.night.value=1-he(-.14,.08,T),h.dir.set(Math.cos(S),T*.92+.02,.46).normalize(),e.sunD.value.copy(h.dir);let b=we.wet.value,w=(V,N)=>N.copy(c.night[V]).lerp(u.copy(c.gold[V]).lerp(c.day[V],x),E);w("top",e.top.value),w("hor",e.hor.value),w("sun",e.sunC.value),w("gl",e.gl.value);let C=(V,N)=>V.lerp(u.setScalar(V.r*.3+V.g*.5+V.b*.2),N);C(e.top.value.multiplyScalar(1-b*.25).lerp(e.hor.value,b*.55),b*.6),C(e.hor.value.multiplyScalar(1-b*.3),b*.7),e.sunC.value.multiplyScalar(1-b*.85),e.gl.value.multiplyScalar(1-b);let I=we.night.value>.5;r.color.copy(e.sunC.value),r.intensity=I?he(.5,.9,we.night.value)*.8:he(-.06,.07,T)*.9;let P=I?ys(-h.dir.x,Math.max(.35,-h.dir.y),-h.dir.z).normalize():ys(h.dir.x,Math.max(.1,h.dir.y),h.dir.z).normalize(),D=92/2048,F=ys(p.x,p.y,p.z);F.x=Math.round(F.x/D)*D,F.z=Math.round(F.z/D)*D,r.target.position.copy(F),r.position.copy(F).addScaledVector(P,120),a.color.copy(e.top.value).lerp(e.hor.value,.5),a.groundColor.copy(e.hor.value).multiply(u.set("#8a7a58")).multiplyScalar(.55),a.intensity=2.7+we.night.value*1.2,h.col.copy(e.sunC.value).multiplyScalar(.32),h.fog.copy(e.hor.value).lerp(e.top.value,.22).multiplyScalar(.86-b*.3);let W=Math.exp(-(((m-6.8)/1.7)**2)),H=Math.min(1,_*.5),$={fen:[.0078,.055],gloam:[.0042,.018],shard:[.0026,0],moor:[.0024,.003],wend:[.0022,.006],hearth:[.0019,.003]}[M];if(h.dens+=($[0]*(1+b*1.2)-h.dens)*H,h.low+=($[1]*(1+W*2.5+we.night.value*.6)-h.low)*H,e.cover.value=.38+.2*Math.sin(we.time.value*.01)+b*.7,l.material.uniforms.c.value.copy(v),l.visible=b>.03,Math.abs(m-y)>.6){y=m,f.add(s);let V=d.fromScene(f,0,.1,50);n.add(s),g?.dispose(),g=V,n.environment=V.texture,n.environmentIntensity=.8}},h}var Hu=class{constructor(t,e=900){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.l=new Float32Array(e),this.m=new Float32Array(e).fill(1),this.g=new Float32Array(e);let i=this.geo=new ke;i.setAttribute("position",new ue(this.p,3)),i.setAttribute("col",new ue(this.c,4)),i.setAttribute("sz",new ue(this.s,1)),this.h={value:800};let s=new Jo(i,new Dn({transparent:!0,depthWrite:!1,uniforms:{h:this.h},vertexShader:"attribute vec4 col; attribute float sz; varying vec4 c; uniform float h; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=sz*h/max(.3,-p.z); }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.15,d)); }"}));s.frustumCulled=!1,s.renderOrder=4,t.add(s)}add(t,e,i,s,r,a,o,l,c,h=1,u=0){let d=this.i=(this.i+1)%this.n;this.p.set([t,e,i],d*3),this.v.set([s,r,a],d*3),this.c.set([...c,h],d*4),this.s[d]=o,this.l[d]=this.m[d]=l,this.g[d]=u}burst(t,e,i,s,r,a,o,l,c=1,h=9){for(let u=0;u<t;u++){let d=Math.random()*6.28,f=Math.random()*2-1,g=Math.sqrt(1-f*f),y=r*(.3+Math.random());this.add(e,i,s,Math.cos(d)*g*y,f*y+r*.3,Math.sin(d)*g*y,a*(.5+Math.random()),o*(.5+Math.random()*.8),l,c,h)}}step(t){for(let e=0;e<this.n;e++){if(this.l[e]<=0)continue;this.l[e]-=t;let i=e*3;this.v[i+1]-=this.g[e]*t,this.g[e]<0&&(this.s[e]*=1+t*.28);for(let s=0;s<3;s++)this.p[i+s]+=this.v[i+s]*t;this.c[e*4+3]*=1-t*1.2/this.m[e],this.l[e]<=0&&(this.s[e]=0)}for(let e of["position","col","sz"])this.geo.attributes[e].needsUpdate=!0}},Zx=()=>new Dn({transparent:!0,depthWrite:!1,side:on,blending:vl,uniforms:{t:we.time,tDet:{value:oa()}},vertexShader:"varying vec2 u; varying float k; void main(){ u=uv; k=modelMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float k; uniform float t; uniform sampler2D tDet; void main(){ float n=texture2D(tDet,vec2(u.x*.22+k,u.y*.16-t*.34)).b+texture2D(tDet,vec2(u.x*.5-k,u.y*.3-t*.6)).b*.5; vec2 p=vec2((u.x-.5)*2.,u.y); p.x+=(n-.75)*.9*u.y; float w=(1.-p.y)*.72*smoothstep(0.,.12,p.y); float f=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.,.3,p.y+n*.35); gl_FragColor=vec4(mix(vec3(2.6,.5,.06),vec3(4.5,2.4,.7),f*f)*f,1.); }"});var yr={r:.34,m:1},Vs={r:.55,m:.9},qe={steel:"#a9adb0",dark:"#4b4d50",wood:"#6a4a2e",leather:"#4a2f1d",ochre:"#b3772a",teal:"#21474a",linen:"#a89a7c",skin:"#b98a6c",bone:"#c9b99a"},xT,yT=()=>xT??=Ui(1.3,.42),Bp=new Map,fo=(n,t)=>(Bp.has(n)||Bp.set(n,t()),Bp.get(n)),po=(n,t)=>{let e=new Se(n,yT());return e.castShadow=e.receiveShadow=!0,t.add(e),e},Hp=(n,t,e,i=qe.steel,s=0)=>{let r=Ee(t*.62,t,n,4);r.scale(1,1,.2),r.translate(0,e+n/2,0);let a=Ee(0,t*.62,t*3.2,4);return a.scale(1,1,.2),a.translate(0,e+n+t*1.6,0),[Ft(r,i,{r:.26,m:1}),Ft(a,i,{r:.26,m:1})]},Qx={sword:()=>[Hp(.72,.029,.07),Ft(ui([[-.11,.085,0],[0,.06,0],[.11,.085,0]],.011),qe.dark,yr),Ft(Ee(.014,.016,.15,8),qe.leather,{p:[0,-.02,0]}),Ft(Pn([[0,-.016],[.017,-.011],[.023,0],[.017,.011],[0,.016]],14),qe.dark,{...yr,p:[0,-.108,0]})],longsword:()=>[Hp(.94,.029,.08),Ft(ui([[-.14,.07,0],[0,.07,0],[.14,.07,0]],.011),qe.dark,yr),Ft(Ee(.014,.017,.27,8),"#2c1f18",{p:[0,-.07,0]}),Ft(Fi(.023,2),qe.dark,{...yr,p:[0,-.22,0]})],spear:()=>[Ft(Ee(.014,.016,2.3,8),qe.wood,{p:[0,.35,0]}),Hp(.2,.034,1.5),Ft(Ee(.02,.024,.14,8),qe.dark,{...yr,p:[0,1.46,0]}),Ft(Ee(.024,.024,.05,8),qe.ochre,{p:[0,1.36,0]})],axe:()=>{let n=new ks;n.moveTo(0,.05),n.quadraticCurveTo(.1,.05,.17,.12),n.quadraticCurveTo(.2,-.02,.14,-.17),n.quadraticCurveTo(.09,-.06,0,-.05);let t=new sr(n,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1});return t.translate(.01,.58,-.006),[Ft(Ee(.015,.018,.98,8),qe.wood,{p:[0,.17,0]}),Ft(t,"#8b8d8f",{r:.38,m:1}),Ft(Gt(.05,.09,.045),qe.dark,{...Vs,p:[0,.58,0]})]},sickle:()=>[Ft(Ee(.014,.018,.26,7),"#5b4b35",{p:[0,.02,0]}),Ft(ui([[0,.14,0],[.03,.32,0],[.14,.46,0],[.27,.47,0],[.35,.4,0]],.013,18,4).scale(1,1,.5),"#7c7f78",{r:.45,m:.9})],lance:()=>[Ft(Ee(.015,.018,2.4,7),"#5b4b35",{p:[0,.4,0]}),[-.055,0,.055].map(n=>Ft(ui([[0,1.5,0],[n,1.62,0],[n*1.15,1.9,0]],.009,8,5),"#6f746c",Vs)),Ft(Ee(.022,.022,.16,7),"#8d7b4f",{p:[0,1.46,0]})],maul:()=>[Ft(Ee(.02,.025,1.25,8),"#4a3c2c",{p:[0,.25,0]}),Ft(ui([[-.27,.62,0],[-.2,.84,0],[0,.93,0],[.2,.84,0],[.27,.62,0]],.035,18,6),"#3e4243",{r:.7,m:.8}),Ft(Fi(.075,1),"#3e4243",{r:.7,m:.8,p:[0,.9,0]})],mast:()=>[Ft(He(Ee(.09,.12,3,9),.02,5),"#4d4032",{p:[0,.8,0]}),Ft(kx([[0,2.2],[.1,2.22],[.05,2.55],[.07,2.3],[0,2.7]],7),"#6a5a45"),[0,.35,.7].map(n=>Ft(new Us(.115,.018,5,12),"#8a7a55",{q:[Math.PI/2],p:[0,1.5+n,0]})),[[.13,1.9],[-.12,2.1],[.1,1.4]].map(([n,t])=>Ft(new ir(.04,.2,6),"#3b3d3d",{...Vs,q:[0,0,n>0?-1.57:1.57],p:[n*1.5,t,0]}))],bow:()=>[Ft(ui([[0,.68,-.17],[0,.6,-.12],[0,.32,0],[0,0,.03],[0,-.32,0],[0,-.6,-.12],[0,-.68,-.17]],.013,28,6),"#7a5430",{r:.6}),Ft(Ee(.018,.018,.14,8),qe.leather,{p:[0,0,.03]})],crossbow:()=>[Ft(Gt(.045,.06,.72),qe.wood,{p:[0,0,.12]}),Ft(ui([[-.36,.03,.28],[-.2,.03,.42],[0,.03,.45],[.2,.03,.42],[.36,.03,.28]],.014,20,6),qe.dark,yr),Ft(ui([[-.06,0,.46],[-.05,-.02,.56],[.05,-.02,.56],[.06,0,.46]],.007),qe.dark,Vs),Ft(Ee(.004,.004,.72,4),qe.linen,{q:[0,0,1.57],p:[0,.035,.27]})]},Jx=(n,t)=>[Ft(new On(t*.8,t+.006,n,10).scale(1,1,.42).translate(0,.085+n/2,0),"#33231a",{r:.6}),Ft(new On(t*.3,t*.86,.09,10).scale(1,1,.5).translate(0,.085+n+.02,0),qe.dark,yr),Ft(new On(t+.009,t+.01,.05,10).scale(1,1,.48).translate(0,.11,0),qe.dark,yr),Ft(new On(t+.009,t+.009,.018,10).scale(1,1,.48).translate(0,.28,0),qe.leather)],Vp={sword:()=>Jx(.78,.032),longsword:()=>Jx(1,.032)},jx={longsword:-.17,spear:.38,axe:-.24,lance:.38,maul:-.26,mast:-.35},Kx=(n,t,e=12,i=16)=>{let s=new Rn(1,1,e,i),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=.5-r.getY(a),l=r.getX(a)*2,c=.28*(1-Math.max(0,(o-.3)/.7)**2.1)+.004,h=l*c;r.setXYZ(a,h,.32-o*.76+(1-o)**6*.025*(1-l*l),n-h*h*.95)}if(s.computeVertexNormals(),t){let a=s.index.array;for(let o=0;o<a.length;o+=3){let l=a[o];a[o]=a[o+1],a[o+1]=l}s.computeVertexNormals()}return s},vT=n=>{let t=n.attributes.position,e=n.attributes.color,i=new zt("#7d6040"),s=new zt,r=o=>{let l=Math.sin(o*127.1+3.7)*43758.5;return l-Math.floor(l)},a=Array.from({length:16},(o,l)=>{let c=(r(l)-.5)*2.2+(l%2?.7:-.7),h=(r(l+40)-.5)*.44,u=.26-r(l+80)*.5;return[h,u,Math.cos(c),Math.sin(c),.04+r(l+120)*.11]});for(let o=0;o<t.count;o++){let l=t.getX(o),c=t.getY(o),h=(.32-c)/.76,u=.28*(1-Math.max(0,(h-.3)/.7)**2.1),d=.5+.5*Math.sin(l*61+3*Math.sin(c*37))*Math.sin(c*53+2*Math.sin(l*29)),f=Math.min(u-Math.abs(l),c+.44,.345-c),g=Math.max(0,1-f/(.015+.035*d))*.8;for(let[y,m,p,v,M]of a){let _=(l-y)*p+(c-m)*v,S=Math.abs((c-m)*p-(l-y)*v);Math.abs(_)<M&&(g=Math.max(g,(1-S/.0075)*(1-Math.abs(_)/M)))}s.fromBufferAttribute(e,o).multiplyScalar((.72+.42*d)*(Math.abs((l+1.07)%.14-.07)<.004?.55:1)).lerp(i,Math.min(.85,Math.max(0,g))),e.setXYZ(o,s.r,s.g,s.b)}return n},Gp=[-1,1].map(n=>Array.from({length:12},(t,e)=>{let i=e/11,s=n*.28*(1-Math.max(0,(i-.3)/.7)**2.1);return[s,.32-i*.76,.01-s*s*.95]})),ty={watch:()=>{let n=Pn([[.02,.1],[.055,.085],[.07,0],[.11,-.075],[.115,-.085]],14).scale(1,1,.18).translate(0,.06,.014);return[vT(Ft(Kx(.02,!1,72,96),qe.teal,{r:.7})),Ft(Kx(-.002,!0),qe.wood,{r:.85}),Gp.map(t=>Ft(ui(t,.009,22,6),qe.dark,Vs)),Ft(ui([Gp[0][0],[0,.345,.01],Gp[1][0]],.009),qe.dark,Vs),Ft(n,qe.ochre,{r:.5,m:.5}),[0,1].map(t=>Ft(ui(Array.from({length:9},(e,i)=>[(i/4-1)*(.13-t*.035),-.11-t*.065+Math.sin(i*Math.PI/2)*.014,.02-((i/4-1)*.12)**2]),.0075,24,5),qe.ochre,{r:.6,m:.3})),Ft(Gt(.07,.2,.012),qe.leather,{p:[0,0,-.03]})]},round:()=>[Ft(Pn([[0,.05],[.1,.045],[.3,.01],[.32,-.01],[0,-.012]],22).rotateX(Math.PI/2),"#5a3a28",{r:.8}),Ft(Fi(.07,2).scale(1,1,.7),qe.dark,{...Vs,p:[0,0,.05]}),Ft(new Us(.31,.012,5,26),qe.dark,Vs)]},ey=[[[.14,.5,-.02],[-.05,.55,-.85]],[[.46,.2,-.12],[.75,.55,-.4]],[[-.28,.22,.12],[-.8,.5,-.35]],[[.3,.02,-.16],[-.08,.04,1]]],ny=[[[.05,.1,.52],[0,.3,1]],[[.1,.1,.55],[.25,.05,1]],[[.05,.1,.55],[-.25,.05,1]],[[.04,.1,.68],[0,.04,1]]],Wp=[[[-.05,-.28,.42],[-.1,-.65,.8]],[[-.3,-.02,.34],[-.95,-.15,.35]],[[.45,-.02,.26],[.95,-.15,.35]],[[.04,.08,.66],[0,.02,1]]],iy=[[[.26,.42,.34],[-1,.12,.15]],[[.32,0,.4],[.12,1,.12]],[[-.24,.02,.42],[-.1,1,.12]],[[.2,-.1,.4],[-.55,-.7,.45]]],sy=[[.25,-.14,.32],[-.12,.8,.62]],ry=[[.22,-.2,.22],[-.1,.3,1]],Gu=()=>Qe([Ft(Ee(.005,.005,.74,5),"#8a6f48").rotateX(Math.PI/2).translate(0,0,.37),Ft(new ir(.012,.05,5),qe.dark,Vs).rotateX(Math.PI/2).translate(0,0,.76),[0,2.1,4.2].map(n=>Ft(Gt(.002,.03,.11),"#d8cfbd").translate(0,.018,.07).rotateZ(n))]);var _e=(n=0,t=0,e=0)=>new k(n,t,e),Ws=_e(0,1,0),xo=_e(0,0,1),vs=_e(1,0,0),gi="#4a3020",Xn="#2b1d14",mo="#c0b292",Ti="#b4b7ba",Zl="#8e9194",ri=(n,t=Xn)=>[["hose",n],["boots",t],["boots_cuff",t]],Xl=(n,t=gi)=>[["hose",n],["shoes",t]],vr=[["belt",Xn],["belt_buckle","#a58a52"],["pouch",gi]],di=[["belt_wide",Xn],["belt_wide_buckle","#a58a52"],["pouch",gi]],ay=n=>[["gambeson",n],["gambeson_skirt",n]],Yl=(n,t)=>[["neck",n],["shirt",n,1],["tunic",t],["tunic_skirt",t]],$l=n=>[["neck",n],["gambeson",n,1],["mail",Zl],["mail_skirt",Zl]],_r=n=>[["neck","#8a7d62"],["gambeson","#6c6049",1],["mail",Zl,1],["surcoat",n],["surcoat_skirt",n]],ua="#2f5f61",Vu="#aab596",qp={you0:{head:["male_adult_01"],wear:[...ay("#8f7c58"),...ri("#3b352c"),...vr,["bracer",gi]],cloak:"#2f4a46"},you1:{head:["male_adult_01"],wear:[..._r(ua),...ri("#3b352c"),...di,["bracer",gi]],cloak:"#2f4a46"},you2:{head:["male_adult_01"],wear:[..._r(ua),["plates","#5b2f22"],["pauldron",Ti],["vambrace",Ti],["elbow",Ti],["greaves",Ti],...ri("#3b352c"),...di],cloak:"#2f4a46"},watchman:{head:["male_adult_11","male_adult_13","sports_male_02","male_adult_06"],wear:[..._r(ua),["plates","#22393a"],["pauldron",Ti],...ri("#3d372d"),...di,["gloves",gi],["coif",Zl],["kettle",Ti]],cap:1},swordsman:{head:["sports_male_01","male_adult_02","male_adult_13","male_adult_11"],wear:[..._r(ua),["vambrace",Ti],...ri("#3d372d"),...di,["gloves",gi],["coif",Zl],["nasal",Ti]],cap:1},captain:{head:["female_adult_02"],f:1,wear:[...$l("#4b463c"),["cuirass","#9da1a4"],["pauldron",Ti],["vambrace",Ti],["elbow",Ti],["greaves",Ti],...ri("#26292a"),...di,["gloves",gi]],cloak:"#7d4f1c"},wat:{head:["male_adult_06"],wear:[..._r(ua),...ri("#3d372d"),...di,["bracer",gi]]},dunstan:{head:["male_adult_02"],wear:[...$l("#6b5c40"),["vambrace",Ti],...ri("#3b3329"),...di]},ines:{head:["female_adult_04"],f:1,wear:[..._r(ua),["bracer",gi],...ri("#332f28"),...di]},folk:{head:["male_adult_03","male_adult_06","male_adult_02"],wear:[...Yl(mo,"#8a7450"),...Xl("#5a4e3c"),...vr]},folk2:{head:["female_adult_07","female_adult_01"],f:1,wear:[["neck",mo],["shirt",mo,1],["gown","#7a5244"],["gown_skirt","#7a5244"],["shoes",gi],...vr,["cap","#b3a78c"]],cap:1},folk3:{head:["male_adult_13","male_adult_03"],wear:[...Yl("#b0a382","#66704e"),...Xl("#40382d"),...vr,["straw","#a98d52"]],cap:1},smith:{head:["business_male_07"],tint:"#d2c6ba",fat:1.12,wear:[["neck","#a89c80"],["shirt","#8d8068"],["shirt_skirt","#8d8068"],...Xl("#3a332a"),...vr,["apron","#3d281a"],["apron_skirt","#3d281a"]]},elder:{head:["female_adult_01"],skin:"old1",f:1,tint:"#efe3da",wear:[["neck",mo],["shirt",mo,1],["gown","#7d4338"],["gown_skirt","#7d4338"],["shoes",Xn],...vr,["hood","#8f826c"]],cap:1},trader:{head:["male_adult_05"],fat:1.1,wear:[...Yl(mo,"#43607f"),...ri("#40382e"),...di,["mantle","#36506e"]]},cutthroat:{head:["delivery_male_01","male_adult_05","sports_male_02"],wear:[...Yl("#7d6f55","#68523a"),["bracer",Xn],...Xl("#332c25",Xn),...di,["hood","#4f3f30"]],cap:1},rider:{head:["sports_male_02","male_adult_05"],wear:[..._r("#5a3324"),["bracer",Xn],...ri("#2c2823",Xn),...di,["hood","#3b2c22"]],cap:1},deserter:{head:["male_adult_13","sports_male_01","delivery_male_01"],wear:[...$l("#54493a"),["bracer",Xn],...ri("#332e28"),...di,["coif","#77756e"],["kettle","#85827a"]],cap:1},poacher:{head:["male_adult_11","male_adult_02"],wear:[...Yl("#776b4c","#566138"),["bracer",gi],...ri("#383023",gi),...vr,["hood","#4a5531"]],cap:1},annick:{head:["female_adult_15"],f:1,wear:[...$l("#4e2a20"),["plates","#4a1d17"],["pauldron","#8a8782"],["vambrace","#8a8782"],...ri("#2a2320"),...di,["gloves",Xn]],cloak:"#48201a"},ebb:{head:["female_adult_07"],skin:"old2",f:1,tint:"#d6d0bc",wear:[...$l("#4a4a36"),["plates","#3a4438"],["rushcape","#85794c"],["vambrace","#4f5a5c"],...ri("#2f2d22"),...di,["hood","#6a6240"]],cap:1,cloak:"#3d4534"},captive:{head:["sports_male_02"],tint:Vu,wear:[["shirt","#8c8266"],["hose_full","#3e3a29"],["shoes","#3a3320"]]},archer:{head:["male_adult_03","male_adult_05","sports_male_01"],wear:[..._r(ua),...ri("#4a4030"),...di,["bracer",gi],["coif","#6a5a40"]],cap:1},militia:{head:["male_adult_06","male_adult_03","male_adult_13"],wear:[...ay("#8a7a58"),...Xl("#4b4234"),...vr,["kettle","#77787a"]],cap:1},scout:{head:["sports_male_02"],tint:Vu,wear:[["shirt","#736a46"],["hose_full","#3e3a29"],["shoes","#3a3320"],["rushes","#8d8152"],["rushcape","#85794c"],["belt",Xn],["reedmask","#9a8c58"],["reedband",Xn]],cap:1},gleaner:{head:["male_adult_13"],tint:Vu,wear:[["shirt","#645a42",1],["tunic","#57513a"],["hose_full","#36322a"],["shoes","#33301f"],["rushes","#756b45"],["rushcape","#6d6442"],["belt_wide",Xn],["reedmask","#82764b"],["reedband",Xn]],cap:1},lancer:{head:["sports_male_01"],tint:Vu,wear:[["gambeson","#39402f"],["gambeson_skirt","#39402f"],["hose","#33322a"],["boots","#2c2b20"],["bracer","#34402f"],["rushcape","#6d6442"],["belt_wide",Xn],["reedmask","#82764b"],["reedband","#34402f"]],cap:1},shellback:{head:["business_male_07"],tint:"#8c9884",fat:1.18,wear:[["gambeson","#2b3138"],["gambeson_skirt","#2b3138"],["hose","#2c2d2a"],["boots","#1f2120"],["shells","#4c5a68"],["shellhelm","#4c5a68"],["vambrace","#4f5a5c"],["greaves","#4f5a5c"],["belt_wide",Xn]],cap:1},hulk:{head:["business_male_07"],tint:"#23281f",fat:1.32,wear:[["shirt","#3d3a30"],["hose_full","#35332d"],["boots","#27251f"],["rushes","#5f573a"],["rushcape","#5a5338"],["belt_wide",Xn],["bracer","#2e2b22"],["gloves","#3a382d"],["shells","#57564a"],["reedmask","#5f573a"]],cap:1}},_T={"Wat Pellow":"wat","Ines Carrow":"ines","Dunstan Hale":"dunstan"},MT={sit:"m_sit_table_idle_neutral_01",work:"m_work_table",crouch:"m_crouch_idle",talk:"m_gestic_talk_neutral_01",listen:"m_gestic_listen_neutral_01"},Ge,Yu,go,cy,da,yo=new Map,Xp=new Map;function hy(){let n=mi.sports_male_01.h.bones;Ge=new ho(n),Yu=Cx(Ge);let t=Ge.ix,e=new la(Ge),i=_e(),s=(r,a)=>(Fu(e,r,a,1,i),e.wp[0].copy(i),e.wq[0].copy(e.lq[0]),e.fk(0),e.wp[t.LFoot].z-e.wp[0].z);go={};for(let[r,a]of Object.entries({walk:"m_walk_neutral",run:"m_run_neutral",sprint:"m_run_fast_01",slow:"m_walk_slow_01",fwalk:"f_walk_neutral",frun:"f_run_neutral"})){let o=Yu[a],l=-9,c=0;for(let h=0;h<40;h++){let u=s(o,h/40);u>l&&(l=u,c=h/40)}go[r]={c:o,off:c,len:o.t[(o.n-1)*3+2]-o.t[2]}}cy=["R","L"].map(r=>{let a=t[r+"Hand"],o=Ge.wp,l=Ge.wq[a].clone().invert(),c=o[t[r+"Finger2"]].clone().sub(o[a]).normalize(),h=o[t[r+"Finger1"]].clone().sub(o[t[r+"Finger4"]]),u=_e();h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(h,c).multiplyScalar(r==="R"?-1:1);let d=_e().crossVectors(c,u).normalize(),f=new an().setFromRotationMatrix(new ee().makeBasis(_e().crossVectors(h,c),h,c)),g=c.clone().multiplyScalar(.085).addScaledVector(u,.028).applyQuaternion(l);return{h:a,inv:f.premultiply(l).invert(),off:g,fingers:[1,2,3,4].flatMap(y=>["","1","2"].map((m,p)=>{let v=t[r+"Finger"+y+m];return{i:v,a:d.clone().applyQuaternion(Ge.wq[v].clone().invert()),g:[1.05,1.35,.75][p],r:[.22,.3,.2][p]}})),thumb:["0","01","02"].map((y,m)=>{let p=t[r+"Finger"+y];return{i:p,a:d.clone().applyQuaternion(Ge.wq[p].clone().invert()),g:[.35,.45,.5][m],r:.1}})}}),da={cloth:Dp(),fp:Dp({userData:{fp:{value:1}}})},da.fp.customProgramCacheKey=()=>"cloth"}var bT=_e(0,.11,.018);function wT(n,t){let e=n.attributes.position,i=_e().copy(t).add(bT);for(let s=0;s<e.count;s++){let r=e.getX(s)-i.x,a=e.getY(s)-i.y,o=e.getZ(s)-i.z;if(a<-.02&&o>-.03||o>.05&&a<.055)continue;let l=Math.hypot(r/.083,a/.108,o/.102);l>1&&e.setXYZ(s,i.x+r/l,i.y+a/l,i.z+o/l)}return n}function Yp(n,t,e){let i=n+t+(e?"^":"");if(!yo.has(i)){let s=mi[n],r=s.h[t],a=r?xr(s,r):null;yo.set(i,a&&e&&t==="head"?wT(a,uy(n).wp[Ge.ix.Head]):a)}return yo.get(i)}var uy=n=>(Xp.has(n)||Xp.set(n,new ho(mi[n].h.bones)),Xp.get(n)),TT=()=>new Set(Ge.name.map((n,t)=>/UpperArm|Forearm|Hand|Finger/.test(n)?t:-1));function $p(n,t,e){let i=n+e;if(yo.has(i))return yo.get(i);let s=mi.garb,r=TT(),a=[],o=0,l=0;for(let[S,T,x]of t.wear){let E=s.h.g[S],b=E[e],w={p:s.arr(b.p),n:s.arr(b.n),u:s.arr(b.u),j:s.arr(b.j),w:s.arr(b.w),i:s.arr(b.i)},C=new zt(T);if(x){let I=D=>{let F=0;for(let W=0;W<4;W++)r.has(w.j[D*4+W])&&(F+=w.w[D*4+W]);return F>150},P=[];for(let D=0;D<w.i.length;D+=3)(I(w.i[D])||I(w.i[D+1])||I(w.i[D+2]))&&P.push(w.i[D],w.i[D+1],w.i[D+2]);w.i=P}a.push([w,C,E]),o+=w.p.length/3,l+=w.i.length}let c=new Float32Array(o*3),h=new Int8Array(o*4),u=new Float32Array(o*2),d=new Uint8Array(o*4),f=new Uint8Array(o*4),g=new Uint8Array(o*4),y=new Float32Array(o),m=new Uint32Array(l),p=0,v=0;for(let[S,T,x]of a){let E=S.p.length/3;c.set(S.p,p*3),h.set(S.n,p*4),u.set(S.u,p*2),d.set(S.j,p*4),f.set(S.w,p*4);for(let b=0;b<E;b++)g[(p+b)*4]=T.r*255,g[(p+b)*4+1]=T.g*255,g[(p+b)*4+2]=T.b*255,g[(p+b)*4+3]=(x.metal||(x.layer===3?.9:0))*255,y[p+b]=x.layer;for(let b of S.i)m[v++]=b+p;p+=E}let M=new ke,_=(S,T,x,E)=>M.setAttribute(S,new ue(T,x,E));return _("position",c,3),_("normal",h,4,!0),_("uv",u,2),_("skinIndex",d,4),_("skinWeight",f,4,!0),_("tint",g,4,!0),_("layer",y,1),M.setIndex(new ue(m,1)),yo.set(i,M),M}var Zp=new Map,ET=(n,t="#fff",e=n)=>{let i=n+t+e;return Zp.has(i)||Zp.set(i,[Np(e,e+"_n",t),Wn[n+"_h"]?Px(n+"_h",t):null]),Zp.get(i)},Jp=new Map,AT=(n,t="#fff")=>{let e=n+t;return Jp.has(e)||Jp.set(e,Np(n?"hand_f":"hand_m",(n?"hand_f":"hand_m")+"_n",t)),Jp.get(e)},xn=15,Mr=15,jp=class{constructor(t,e){let i=this.geo=new ke,s=xn*Mr,r=[],a=new zt(t),o=new Float32Array(s*4),l=new Float32Array(s).fill(1),c=new Float32Array(s*2);this.pos=new Float32Array(s*3),this.p=Array.from({length:s},()=>_e()),this.o=this.p.map(()=>_e()),this.rest=this.p.map(()=>_e());for(let u=0;u<Mr;u++)for(let d=0;d<xn;d++){let f=u*xn+d,g=(d/(xn-1)-.5)*3.5,y=u/(Mr-1),m=Math.cos(d*2.1)*.018*y;this.rest[f].set(Math.sin(g)*(.15+y*.22+m),1.475-y*1.14-.03*Math.abs(Math.sin(g))*(1-y),-.03-Math.cos(g)*(.115+y*.17+m)),o.set([a.r,a.g,a.b,0],f*4),c[f*2]=g*.3,c[f*2+1]=-y*1.14,d<xn-1&&u<Mr-1&&r.push(f,f+xn,f+1,f+1,f+xn,f+xn+1)}i.setAttribute("position",new ue(this.pos,3)),i.setAttribute("tint",new ue(o,4)),i.setAttribute("layer",new ue(l,1)),i.setAttribute("uv",new ue(c,2)),i.setIndex(r),this.links=[];let h=(u,d)=>this.links.push([u,d,this.rest[u].distanceTo(this.rest[d])]);for(let u=0;u<Mr;u++)for(let d=0;d<xn;d++){let f=u*xn+d;u<Mr-1&&h(f,f+xn),d<xn-1&&h(f,f+1),d<xn-1&&u<Mr-1&&(h(f,f+xn+1),h(f+1,f+xn)),u<Mr-2&&h(f,f+2*xn)}this.m=new Se(i,da.cloth),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,e.add(this.m),this.on=!1,this.iv=new ee,this.cap=Array.from({length:9},()=>[_e(),_e(),0])}update(t,e,i,s,r,a){e.updateMatrix();let o=e.matrix,l=Ge.ix,c=l.Spine2,h=fa.copy(Ge.wq[c]).invert().premultiply(t.wq[c]),u=e.scale.y,d=(v,M,_,S)=>{this.cap[v][0].copy(M).applyMatrix4(o),this.cap[v][1].copy(_).applyMatrix4(o),this.cap[v][2]=S*u},f=t.wp,g=Tr.set(0,-.02,-.018);d(0,Ze.copy(f[l.Spine1]).add(g),_s.copy(f[c]).add(g),.175),d(1,Ze.copy(f[0]).add(g),_s.copy(f[l.Spine1]).add(g),.165),d(2,f[l.LThigh],f[l.LCalf],.115),d(3,f[l.RThigh],f[l.RCalf],.115),d(4,f[l.LCalf],f[l.LFoot],.09),d(5,f[l.RCalf],f[l.RFoot],.09),d(6,f[l.LUpperArm],f[l.LForearm],.085),d(7,f[l.RUpperArm],f[l.RForearm],.085),d(8,f[l.LUpperArm],f[l.RUpperArm],.1);let y=(v,M)=>M.copy(this.rest[v]).sub(Ge.wp[c]).applyQuaternion(h).add(f[c]).applyMatrix4(o);(!this.on||this.p[0].distanceToSquared(y(0,Ze))>4)&&(this.p.forEach((v,M)=>{y(M,v),this.o[M].copy(v)}),this.on=!0);let m=Math.min(3,Math.max(1,Math.round(i*60))),p=Math.min(i,.05)/m;for(let v=0;v<m;v++){for(let M=xn;M<this.p.length;M++){let _=this.p[M],S=this.o[M];Ze.copy(_).sub(S).multiplyScalar(.965),S.copy(_),_.add(Ze),_.y-=9.8*p*p;let T=(.5+.5*Math.sin(s*1.3+_.x*.7+_.z))*r*1.6*p*p;_.x+=T,_.z+=T*.5}for(let M=0;M<xn;M++){let _=(v+1)/m;y(M,Ze),this.p[M].lerp(Ze,_),this.o[M].copy(this.p[M])}for(let M=0;M<5;M++){for(let[_,S,T]of this.links){let x=this.p[_],E=this.p[S];Ze.copy(E).sub(x);let b=Ze.length(),w=(b-T*u)/(b||1);_<xn&&S<xn||(_<xn?E.addScaledVector(Ze,-w):(x.addScaledVector(Ze,w*.5),E.addScaledVector(Ze,-w*.5)))}for(let _=xn;_<this.p.length;_++){let S=this.p[_];for(let[T,x,E]of this.cap){Ze.copy(x).sub(T);let b=Vt(_s.copy(S).sub(T).dot(Ze)/Ze.lengthSq());_s.copy(T).addScaledVector(Ze,b),Ze.copy(S).sub(_s);let w=Ze.length();w<E&&S.addScaledVector(Ze,(E-w)/(w||1))}S.y<e.position.y+.03&&!a&&(S.y=e.position.y+.03)}}}this.iv.copy(o).invert();for(let v=0;v<this.p.length;v++)Ze.copy(this.p[v]).applyMatrix4(this.iv).toArray(this.pos,v*3);this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals()}},fa=new an,wr=new an,Wu=new an,Xs=new ti,oy=new ee,qn=_e(),qs=_e(),Kp=_e(),Tr=_e(),Ze=_e(),_s=_e(),ST=_e(),RT=_e(),qu=_e(),Xu=_e(),Qp=_e(),Un=(n,t)=>fa.setFromAxisAngle(n,t),br=(n,t)=>1-Math.exp(-n*t),Jl=class{constructor(t,e=0){let i=t.you?"you"+e:_T[t.name]??t.look??(t.role==="folk"?["folk","folk2","folk3"][t.id%3]:t.role==="thanks"?"folk2":qp[t.role]?t.role:qp[t.kind]?t.kind:"folk"),s=qp[i],r=s.head[t.id%s.head.length],a=uy(r);this.key=i,this.L=s,this.f=s.f,this.g=new pi;let o=this.k=s.fat??1,l=Ge.ix,c=this.r=new la(Ge);if(this.g.scale.setScalar(t.size*(s.f?.94:.985+t.id%5*.008)),s.f)for(let g of["L","R"])c.lp[l[g+"UpperArm"]].multiplyScalar(.86),c.lp[l[g+"Thigh"]].multiplyScalar(1.04);let h=Ge.name.map((g,y)=>{let m=s.f?/UpperArm|Forearm/.test(g)?.87:/Spine2|Clavicle/.test(g)?.9:/Spine1/.test(g)?.88:/Spine/.test(g)||/Calf|Foot/.test(g)?.93:1:/Spine|Pelvis/.test(g)?o:/Arm|Forearm|Thigh|Calf|Clavicle/.test(g)?1+(o-1)*.8:1;return _e(1,m,m)}),u=new uo(c,Ge,h),d=new uo(c,a),f=ET(r,s.tint,s.skin);this.body=ca($p(i,s,"a"),da.cloth,u,this.g),this.key=i,this.head=ca(Yp(r,"head",s.cap),f[0],d,this.g),this.hair=f[1]&&!s.cap?ca(Yp(r,"hair"),f[1],d,this.g):null,this.hair&&(this.hair.receiveShadow=!1),s.wear.some(g=>g[0]==="gloves")||(this.palms=ca(Yp(r,"hands"),AT(s.f,s.tint),d,this.g)),s.cloak&&(this.cloak=new jp(s.cloak,this.g),this.mantle=ca($p(i+"+",{wear:[["mantle",s.cloak]]},"a"),da.cloth,u,this.g)),this.w=null,this.ph=Math.random(),this.hand=_e(-.25,-.1,.3),this.dir=_e(0,.5,.8),this.lh=_e(.25,-.3,.2),this.lean=this.twist=this.cr=this.look=this.sl=0,this.calm=5,this.lv=_e(),this.aw=[0,0],this.hy=0,this.clip=null,this.ct=Math.random()*9,this.from=c.lq.map(g=>g.clone()),this.fromW=0,this.blink=1+Math.random()*4,this.lod="a",this.hips=0,this.fdir=[_e(0,0,1),_e(0,0,1)],this.tp=[_e(),_e()],this.eye=1.68,this.gy=[0,0]}arm(t){let e=t.w,i=t.shield&&t.w==="sword"?t.side==="outlaw"?"round":"watch":null;if(!(this.w===e&&this.sk===i)){this.w=e,this.sk=i,this.wm&&this.g.remove(this.wm),this.sm&&this.g.remove(this.sm),this.sh&&this.g.remove(this.sh),this.sh=Vp[e]&&!t.k.meek?po(fo("h"+e,()=>Qe(Vp[e]())),this.g):null,this.wm=t.k.meek?null:po(fo("w"+e,()=>Qe(Qx[e]())),this.g),this.sm=i?po(fo("s"+i,()=>Qe(ty[i]())),this.g):null,e==="bow"&&(this.str??=[0,1].map(()=>po(fo("str",()=>Ft(Ee(.003,.003,1,4),qe.linen).translate(0,.5,0)),this.g)),this.arrow??=po(fo("arrow",()=>Gu()),this.g));for(let s of this.str??[])s.visible=e==="bow";this.arrow&&(this.arrow.visible=!1)}}play(t){this.clip!==t&&(this.clip=t,this.ct=t.includes("idle")?Math.random()*Yu[t].len:0,this.from.forEach((e,i)=>e.copy(this.r.lq[i])),this.fromW=1)}update(t,e,i={}){this.arm(t);let s=t.act,r=s?.k,a=this.g,o=t.w,l=o==="bow"||o==="crossbow",c=r==="dead",h=this.r,{wp:u,wq:d,lq:f}=h,g=Ge.ix,y=a.scale.y,m=1+(this.k-1)*.8;a.position.set(t.x,t.y,t.z),a.rotation.set(0,t.yaw,0);let p=Math.cos(t.yaw),v=Math.sin(t.yaw),M=this.px??t.x,_=this.pz??t.z;this.px=t.x,this.pz=t.z;let S=(t.x-M)/e,T=(t.z-_)/e,x=Math.abs(S)+Math.abs(T)>30;this.lv.lerp(qn.set(x||t.mount||c?0:(S*p-T*v)/y,0,x||t.mount||c?0:(S*v+T*p)/y),br(e,12));let E=this.lv.length();this.cr+=((t.crouch?1:0)-this.cr)*Math.min(1,e*8),i.fighting||r||t.guard?this.calm=0:this.calm+=e;let b=this.calm>2.5&&!c,w=this.cr,C=i.far>16?"b":"a";if(C!==this.lod&&(this.lod=C,this.body.geometry=$p(this.key,this.L,C)),this.body.material=i.fp?da.fp:da.cloth,this.skipT>0&&i.far>45){this.skipT-=e;return}this.skipT=.05;let I=this.f?{walk:go.fwalk,run:go.frun,sprint:go.sprint}:go,P=he(.05,.7,E),D=he(1.9,3.1,E),F=he(4,5.6,E),W=i.talk?i.talk===2?"m_gestic_listen_neutral_01":this.f?"f_gestic_talk_neutral_01":"m_gestic_talk_neutral_01":t.pose?MT[t.pose]:t.role==="smith"?"m_work_table":t.named||t.role==="patrol"?["m_idle_neutral_02","m_idle_waiting_01",this.f?"f_idle_breathe_01":"m_idle_breathe_01","m_idle_look_around_01","m_idle_waiting_01"][t.id%5]:this.f?"f_idle_breathe_01":"m_idle_breathe_01";this.play(r==="heal"?"m_drink_idle":b&&!t.mount?W:"m_idle_breathe_01"),this.ct+=e;let H=Yu[this.clip];if(Xu.set(0,.9,0),P<1&&(Fu(h,H,this.ct/H.len,1,Xu),this.fromW>0)){this.fromW-=e/.35;let xt=he(0,1,this.fromW);for(let it=0;it<f.length;it++)f[it].slerp(this.from[it],xt)}if(P>0){let xt=xe(xe(I.walk.len,I.run.len,D),I.sprint.len,F)*(E<1.1?.6+.4*E/1.1:1)*(1-.25*w),it=this.lv.z<-.25*E-.05;this.ph+=(it?-1:1)*E/xt*e;let pe=(Ot,$t)=>$t>0&&Fu(h,Ot.c,this.ph+Ot.off,$t,Xu);pe(I.walk,P),pe(I.run,D*P),pe(I.sprint,F*P)}let $=E>.25?Math.atan2(this.lv.x,this.lv.z):0;Math.abs($)>1.75&&($-=Math.sign($)*Math.PI),this.hips+=(Vt($,-1.2,1.2)*P-this.hips)*br(e,9);let V=t.mount&&t.ay!==void 0?Vt(Math.atan2(Math.sin(t.ay-t.yaw),Math.cos(t.ay-t.yaw)),-1.9,1.9):0,N=t.mount&&!c&&(r||t.guard||i.aim||this.armT>0);this.armT=r||t.guard?1.1:Math.max(0,(this.armT??0)-e);let B=b||t.mount||c?0:1-he(.1,1.6,E),X=w*.34+B*.05,ht=0,G=w*.5+D*.03,K=0,nt=o==="spear"||o==="lance"?ry:sy,ct=13,rt=s?s.t:0;if(r==="wind")nt=ey[s.dir],ht=[0,-.55,.6,-.5][s.dir],G-=s.dir===0?.12:0;else if(r==="strike"){let xt=s.t;nt=xt<.115?ny[s.dir]:Wp[s.dir],ct=xt<.115?26:22,ht=xt<.115?[0,.1,-.1,.35][s.dir]:[0,.6,-.5,.4][s.dir],G+=[.3,.12,.12,.22][s.dir]}else r==="rec"?(nt=s.t<.12&&!l?Wp[s.dir]:nt,ct=9):t.guard?(nt=iy[t.gdir],ct=22,G+=.06):r==="stag"?(nt=[[.42,-.1,.05],[.6,.6,-.3]],G-=.3*Math.sin(Math.min(1,rt/.2)*Math.PI*.5),K=.12,ct=20):r==="dodge"&&(G+=.25);l&&(r==="draw"||i.aim)&&(ht=o==="bow"?-.95:-.25),N&&(ht=ht*.6+V*.85),this.twist+=(ht-this.twist)*br(e,18),this.lean+=(G-this.lean)*br(e,12);let gt=br(e,ct);this.hand.lerp(qn.set(-nt[0][0],nt[0][1],nt[0][2]),gt),this.dir.lerp(qn.set(-nt[1][0],nt[1][1],nt[1][2]).normalize(),gt),this.dir.lengthSq()<.05&&(this.dir.z+=.3);let St=0;c&&(St=Vt(s.t/.8),this.fall??=Math.random()<.5?1:-1);let vt=c?Math.sin(Math.min(1,St*1.6)*Math.PI)*.32:0,qt=this.gy,ae=i.ground&&!t.mount&&!c&&i.far<30;for(let xt=0;xt<2;xt++){let it=u[xt?g.LFoot:g.RFoot],pe=ae?Vt(i.ground(t.x+(it.x*p+it.z*v)*y,t.z+(-it.x*v+it.z*p)*y)-t.y,-.4,.4)/y:0;qt[xt]+=(pe-qt[xt])*br(e,16)}let ot=Math.min(0,qt[0],qt[1]);u[0].copy(Xu),u[0].y-=0,d[0].copy(f[0]),t.mount||(u[0].applyAxisAngle(Ws,this.hips),d[0].premultiply(Un(Ws,this.hips))),h.fk(0);let Mt=this.tp,mt=[wr.copy(d[g.RFoot]),Wu.copy(d[g.LFoot])];for(let xt=0;xt<2;xt++){let it=xt?1:-1,pe=Mt[xt].copy(u[xt?g.LFoot:g.RFoot]);pe.y+=qt[xt],B>0&&(pe.x=xe(pe.x,it*.15*m,B),pe.z=xe(pe.z,xt?.2:-.17,B),mt[xt].premultiply(Un(Ws,it*B*(xt?.1:.45)))),(this.f||m>1)&&(pe.x*=this.f?.95:m)}t.mount?(u[0].set(0,.9,0),d[0].copy(f[0]),d[0].premultiply(Un(vs,-.12)),h.fk(0)):(u[0].y+=ot-X-vt,u[0].z-=w*.12,B&&d[0].premultiply(Un(Ws,-.28*B*(l?1.5:1))),d[0].premultiply(Un(vs,this.lean*.25)),h.fk(0));let Ut=this.hips-.28*B*(l?1.5:1),Tt=t.mount?.12:this.lean*.375;for(let xt of[g.Spine1,g.Spine2])Xs.set(Tt,(this.twist-Ut)*.5,K*.3,"YXZ"),h.turn(xt,fa.setFromEuler(Xs));this.look+=((i.look??0)-this.look)*Math.min(1,e*6);let Qt=i.pitch??0;if(Xs.set(-this.lean*.7-Qt*.6+(r==="stag"?-.25:0)+(c?.3*St*this.fall:0),this.look-(l&&this.twist<-.5?0:this.twist*.5),0,"YXZ"),h.turn(g.Head,fa.setFromEuler(Xs)),i.gaze&&this.gazeAt(h,i.gaze),this.facing(h,e,i,c),this.eye=(u[g.Head].y+.105)*y,t.mount||B>0||w>.01||ae||c||this.lean>.02)for(let xt=0;xt<2;xt++){let it=xt?"L":"R",pe=xt?1:-1,Ot=Mt[xt],$t=g[it+"Foot"];t.mount&&(Ot.set(pe*.335,.9-.57,.05),mt[xt].copy(Ge.wq[$t]).premultiply(Un(vs,-.12))),Tr.copy(u[g[it+"Calf"]]).sub(u[g[it+"Thigh"]]),qu.set(t.mount?pe*.55:pe*(.12+w*.25),0,1),t.mount||qu.applyAxisAngle(Ws,this.hips*.8),h.limb(g[it+"Thigh"],g[it+"Calf"],$t,Ot,qu),d[$t].copy(mt[xt]),h.fk($t)}let Dt=ST.set(K*.3,xe(1.31,1.3,B)-X-vt+ot-(this.lean>0?this.lean*.05:0),Math.sin(this.lean)*.3),Yt=[RT,qu.set(0,0,0)],ie=[null,null],Pe=[1,1],z=r==="draw"?s.p??0:0;if(t.mount&&(Dt.y=1.32),t.mount&&!N)Yt[0].set(-.07,1.1,.4),Yt[1].set(.07,1.12,.42),ie[0]=Qp.set(.3,.9,.5).normalize(),ie[1]=_s.set(-.3,.9,.5).normalize();else if(t.k.meek||b||c||r==="heal")Pe=[0,0];else if(r==="hone")Yt[0].set(-.1,Dt.y-.18,.34),Yt[1].set(.12,Dt.y-.12,.36+Math.sin(rt*14)*.12),this.dir.set(.9,.2,.5).normalize(),ie[0]=this.dir;else if(o==="bow"){let xt=r==="draw"||i.aim&&r!=="rec",it=Dt.y+.2;if(xt){let pe=i.fp?.085:0;Yt[1].set(.03+pe,it+Math.sin(Qt)*.5,.6*Math.cos(Qt)),Yt[0].set(-.06+pe,it+.03-Math.sin(Qt)*z*.3,.5-z*.42)}else Yt[1].set(.28,Dt.y-.25,.28),Pe[0]=0;ie[1]=_s.set(0,1,0).applyEuler(Xs.set(-Qt*(xt?1:0),0,xt?.12:.5))}else if(o==="crossbow"){let xt=r==="draw"||i.aim,it=xt?Dt.y+.14:Dt.y-.2;Yt[0].set(-.1,it,.2),Yt[1].set(0,it+Math.sin(Qt)*.3,.5),r==="reload"&&(Yt[0].set(-.08,Dt.y-.2,.2+Math.abs(Math.sin(rt*2.4))*.25),Yt[1].set(.04,Dt.y-.25,.42)),ie[0]=Qp.set(0,.9,.45).normalize()}else{Yt[0].set(this.hand.x*m,Dt.y+this.hand.y,this.hand.z+Dt.z*.6),ie[0]=this.dir;let xt=jx[o];xt!==void 0?(Yt[1].copy(Yt[0]).addScaledVector(this.dir,xt),ie[1]=this.dir):this.sm?(this.lh.lerp(t.guard?qn.set([.04,-.1,.24,.1][t.gdir],[.3,.08,.08,-.1][t.gdir],.42):qn.set(.27,-.02,.27),br(e,16)),Yt[1].set(this.lh.x+(i.fp?.1:0),Dt.y+this.lh.y-(i.fp?.26:0),this.lh.z+Dt.z*.5)):Yt[1].set(.26,Dt.y-.18,.26)}if(N){let xt=o!=="bow"&&o!=="crossbow";for(let it=0;it<2;it++){if(it&&xt&&!(t.guard&&this.sm)){Yt[1].set(.07,1.12,.42),ie[1]=_s.set(-.3,.9,.5).normalize();continue}Yt[it].applyAxisAngle(Ws,V),ie[it]&&(ie[it]=(it?_s:Qp).copy(ie[it]).applyAxisAngle(Ws,V))}xt&&(this.rd=(this.rd??=_e()).copy(this.dir).applyAxisAngle(Ws,V))}let rn=this.hp??=[_e(),_e()];for(let xt=0;xt<2;xt++){let it=xt?"L":"R",pe=xt?1:-1,Ot=cy[xt],$t=g[it+"UpperArm"],L=g[it+"Forearm"],A=Ot.h;this.aw[xt]+=(Pe[xt]-this.aw[xt])*br(e,r==="strike"||r==="wind"?24:9);let q=this.aw[xt],ut=rn[xt].copy(Yt[xt]),st=q>.3||xt===0&&r==="heal";if(q>.01){let lt=this.qa??=[0,1,2].map(()=>new an),wt=[$t,L,A];wt.forEach((kt,U)=>lt[U].copy(d[kt]));let et=Tr.set(pe*.55,-.8,-.4),tt=ie[xt],bt=this.fdir[xt];for(let kt=0;kt<2;kt++)Ze.copy(ut),tt?(qn.copy(tt).normalize(),qs.copy(bt).addScaledVector(qn,-bt.dot(qn)),qs.lengthSq()<.02&&qs.copy(xo).addScaledVector(qn,-qn.z),qs.normalize(),Kp.crossVectors(qn,qs),d[A].setFromRotationMatrix(oy.makeBasis(Kp,qn,qs)).multiply(Ot.inv),Ze.sub(ly.copy(Ot.off).applyQuaternion(d[A])),wr.copy(d[A])):Ze.addScaledVector(bt,-.07),h.limb($t,L,A,Ze,et),bt.copy(u[A]).sub(u[L]).normalize();if(tt&&(d[A].copy(wr),h.fk(A)),q<.99){let kt=he(0,1,q);wt.forEach((U,Q)=>{d[U].slerpQuaternions(lt[Q],Wu.copy(d[U]),kt),h.fk(U)})}}for(let lt of Ot.fingers)d[lt.i].multiplyQuaternions(d[Ge.par[lt.i]],Ge.lq[lt.i]).multiply(Un(lt.a,st?lt.g:lt.r)),u[lt.i].copy(h.lp[lt.i]).applyQuaternion(d[Ge.par[lt.i]]).add(u[Ge.par[lt.i]]);for(let lt of Ot.thumb)d[lt.i].multiplyQuaternions(d[Ge.par[lt.i]],Ge.lq[lt.i]).multiply(Un(lt.a,st?lt.g:lt.r)),u[lt.i].copy(h.lp[lt.i]).applyQuaternion(d[Ge.par[lt.i]]).add(u[Ge.par[lt.i]]);rn[xt].copy(Ot.off).applyQuaternion(d[A]).add(u[A])}if(this.hold(t,i,{stow:b||t.mount&&!N,k:r,w:o,hp:rn,chest:Dt,pitch:Qt,draw:z,dead:c,act:s,rel:N?V:0}),t.mount&&(a.position.y=t.y+(i.seat??1.45)-.9*y+.02),c){let xt=St*St*(3-2*St);a.rotateX(-xt*1.5*this.fall),a.position.y=t.y+xt*.14*y-Math.max(0,s.t-82)*.1}let fe=!!i.fp;this.head.visible=!fe,this.hair&&(this.hair.visible=!fe),this.mantle&&(this.mantle.visible=!fe),this.cloak&&(this.cloak.m.visible=!fe,!fe&&i.far<40&&this.cloak.update(h,a,e,i.t,.6,t.mount))}gazeAt(t,e){let i=Ge.ix,s=this.g,r=-s.rotation.y,a=e.x-s.position.x,o=e.z-s.position.z,l=Tr.set(a*Math.cos(r)+o*Math.sin(r),e.y-s.position.y-this.eye-.13,o*Math.cos(r)-a*Math.sin(r)).normalize();for(let[c,h,u]of[[i.Head,.8,.9],[i.REye,.5,1],[i.LEye,.5,1]]){wr.copy(Ge.wq[c]).invert(),Ze.copy(xo).applyQuaternion(wr).applyQuaternion(t.wq[c]).normalize();let d=Ze.angleTo(l);d<.01||(Wu.setFromUnitVectors(Ze,l),t.turn(c,fa.identity().slerp(Wu,Math.min(u,h/d))))}}facing(t,e,i,s){if(i.far>18)return;let r=Ge.ix;this.blink-=e,this.blink<-.14&&(this.blink=1.5+Math.random()*4);let a=s?.8:this.blink<0?Math.sin(-this.blink/.14*Math.PI):0;if(a)for(let o of["L","R"])t.turn(r[o+"EyeBlinkTop"],Un(Tr.copy(vs).applyQuaternion(wr.copy(Ge.wq[r.Head]).invert()).applyQuaternion(t.wq[r.Head]),a*.55));if(i.talk===1){let o=Math.max(0,Math.sin(i.t*11)*.5+Math.sin(i.t*17.3)*.5)*(.5+.5*Math.sin(i.t*2.1));t.turn(r.MJaw,Un(Tr.copy(vs).applyQuaternion(wr.copy(Ge.wq[r.Head]).invert()).applyQuaternion(t.wq[r.Head]),o*.16))}}hold(t,e,{stow:i,k:s,w:r,hp:a,chest:o,pitch:l,draw:c,dead:h,act:u,rel:d}){let f=this.r.wp,g=f[0].y,y=ly.copy(f[Ge.ix.Spine2]),m=this.k;if(this.sh&&(this.sh.position.set(.215*m+.02,g+.1,.07),this.sh.rotation.set(-2.5,0,.1),this.sh.visible=!e.fp),this.wm){let p=this.wm;if(i||s==="heal")r==="sword"||r==="axe"||r==="sickle"||r==="longsword"?(p.position.set(.215*m+.02,g+.1,.07),p.rotation.set(-2.5,0,.1)):(p.position.set(.02,y.y-.12,y.z-.2*m-.04),p.rotation.set(0,0,.5),r==="crossbow"&&p.rotation.set(1.57,0,.3));else if(r==="bow")p.position.copy(a[1]),p.rotation.set(-l*(s==="draw"||e.aim?1:0),0,s==="draw"||e.aim?.12:.5);else if(r==="crossbow")p.position.copy(a[0]).add(qn.set(.05,.03,.08)),p.rotation.set(s==="draw"||e.aim?-l:.35,0,0);else{p.position.copy(a[0]);let v=qn.copy(t.mount&&this.rd?this.rd:this.dir).normalize(),M=Kp.crossVectors(v,qs.set(.25,.15,1)).normalize();qs.crossVectors(M,v),p.quaternion.setFromRotationMatrix(oy.makeBasis(M,v,qs)),(r==="axe"||r==="sickle")&&p.rotateY(-1.57),h&&p.position.copy(a[0])}p.visible=!(e.fp&&i),d&&(r==="bow"||r==="crossbow")?(p.rotation.order="YXZ",p.rotation.y=d):p.rotation.order="XYZ"}if(r==="bow"&&this.str){let p=this.wm;p.updateMatrix();let v=s==="draw"?a[0].clone():_e(0,0,-.17).applyMatrix4(p.matrix);for(let M=0;M<2;M++){let _=_e(0,M?-.68:.68,-.17).applyMatrix4(p.matrix),S=this.str[M];S.position.copy(_),S.quaternion.setFromUnitVectors(Ws,qn.copy(v).sub(_).normalize()),S.scale.y=_.distanceTo(v)}this.arrow.visible=s==="draw",this.arrow.visible&&(this.arrow.position.copy(v),this.arrow.quaternion.setFromUnitVectors(xo,qn.copy(a[1]).sub(v).normalize()))}if(this.sm){let p=this.sm;i||t.mount&&!t.guard||s==="heal"||h?(p.position.set(0,y.y-.05,y.z-.2*m-(this.cloak?.09:.03)),p.rotation.set(0,Math.PI,0)):(p.position.copy(a[1]).add(qn.set(0,0,.05)),p.rotation.set(-.08,t.guard?[0,-.3,.35,0][t.gdir]:.55,t.guard&&t.gdir===0?1.1:0),t.guard&&t.gdir===0&&p.rotation.set(-.5,0,0))}}},ly=_e(),CT={};function IT(n){return CT[n]??=(()=>{let t=mi[n],e=new ho(t.h.bones),i=Object.entries(t.h).filter(([l])=>/^m\d$/.test(l)).map(([l,c])=>[t.h.mats[+l[1]],xr(t,c)]),s=new _n({map:Wn[n],normalMap:Wn[n+"_n"],roughness:.58,color:n==="horse"?new zt(2.3,2.05,1.85):new zt(.95,.8,.66),side:on}),r=new _n({map:Wn.reins,alphaTest:.4,side:on,roughness:.6}),a=9,o=0;for(let[,l]of i)l.computeBoundingBox(),a=Math.min(a,l.boundingBox.min.y),o=Math.max(o,l.boundingBox.max.y);return{b:e,parts:i,mat:l=>l==="reins"?r:s,low:a,top:o}})()}var PT=new ei(_e(0,1,0),2.6),rR=new an,Er=class{constructor(t){let e=this.a=IT(t?"deer":"horse");this.hart=t,this.g=new pi,this.r=new la(e.b);let i=new uo(this.r,e.b);this.m=e.parts.map(([s,r])=>ca(r,e.mat(s),i,this.g,PT)),this.s=t?1.35:1,this.g.scale.setScalar(this.s),this.ph=Math.random(),this.v=0,this.nk=0,this.seat=1.45,this.lean=0}update(t,e,i){let s=this.g,{b:r}=this.a,a=r.ix,o=this.r,l=this.px??t.x,c=this.pz??t.z,h=this.s;this.px=t.x,this.pz=t.z;let u=Math.min(14,Math.hypot(t.x-l,t.z-c)/e);this.v+=(u-this.v)*Math.min(1,e*7);let d=this.v/h,f=he(5,7.5,d),g=he(1.9,3,d)*(1-f),y=he(.05,.8,d),m=xe(xe(1.75,2.7,g),4.6,f);this.ph+=d/m*e;let p=this.ph*Math.PI*2;s.position.set(t.x,t.y,t.z),s.rotation.set(0,t.yaw,0);let v=Math.atan2(Math.sin(t.yaw-(this.pyaw??t.yaw)),Math.cos(t.yaw-(this.pyaw??t.yaw)))/e;this.pyaw=t.yaw,this.lean+=(Vt(-v*d*.018,-.16,.16)-this.lean)*Math.min(1,e*4);let M=(Math.sin(p*2)*(.012+.03*g)*(1-f)+Math.sin(p)*.065*f)*y,_=Math.sin(p+1.2)*.075*f;for(let F=0;F<r.n;F++)o.lq[F].copy(r.lq[F]),o.lp[F].copy(r.lp[F]);let S=t.id??0,T=1-y;o.wp[0].copy(r.wp[0]),o.wp[0].y+=M-.012*y,o.wq[0].copy(r.wq[0]).premultiply(Un(vs,_)).premultiply(Un(xo,this.lean)),o.fk(0);let x=this.v<.2&&t.graze!==!1?Vt(Math.sin(i*.17+S)*4-1.2):0;this.nk+=(x-this.nk)*Math.min(1,e*1.6);let E=Math.sin(p*(f>.5?1:2)+.6)*(.035+.05*f)*y,b=this.nk*.52+f*.17+E+Math.sin(i*.8+S)*.012*T,w=Math.sin(i*.23+S*2)*.16*T*(1-this.nk)+Vt(v*.12,-.25,.25);for(let[F,W]of[["Spine2",0],["Neck",.34],["Neck1",.33],["Neck2",.33]])if(W){let H=["L","R"].map(V=>a[V+"Clavicle"]),$=F==="Neck"?H.map(V=>[V,o.wp[V].clone(),o.wq[V].clone()]):[];Xs.set(b*3*W,w*W*1.6,0,"YXZ"),o.turn(a[F],fa.setFromEuler(Xs));for(let[V,N,B]of $)o.wp[V].copy(N),o.wq[V].copy(B),o.fk(V)}o.turn(a.Head,Un(vs,-b*.55-f*.12));for(let[F,W]of[["EarL",1],["EarR",-1]])o.turn(a[F],Un(xo,Math.max(0,Math.sin(i*1.3+W*2+S)-.8)*W*1.5-f*.3*W));let C=0;for(let F of["Tail","Tail1","Tail2","Tail3"])F in a&&(C+=.7,Xs.set((F==="Tail"?-.85:-.22)*(a.Tail1?1:0)*(1-f*.55)*(this.hart?0:1),0,0),o.turn(a[F],fa.setFromEuler(Xs)),o.turn(a[F],Un(xo,Math.sin(i*1.9-C)*(.05+.05*T)+Math.sin(p-C)*.05*y)));let I=[.5,0,.25,.75],P=[.5,0,0,.5],D=[.5,.6,.05,.16];if(["LUpperArm LForearm LHand LFinger0","RUpperArm RForearm RHand RFinger0","LThigh LCalf LFoot LToe0","RThigh RCalf RFoot RToe0"].forEach((F,W)=>{let[H,$,V,N]=F.split(" ").map(mt=>a[mt]),B=W>1,X=xe(xe(I[W],P[W],g),D[W],f),ht=((this.ph+X)%1+1)%1,G=xe(.62,.36,Math.max(g*.5,f)),K=ht<G,nt=K?.5-ht/G:-.5+he(0,1,(ht-G)/(1-G)),ct=K?0:Math.sin((ht-G)/(1-G)*Math.PI),rt=Math.min(.62,m*G*.5)*(1+.15*f)*y,gt=_s.copy(r.wp[N]);gt.z+=nt*rt*2*.9+(B?.05:-.02)*f,gt.y+=ct*(.12+.1*g+.2*f)*y+0,o.turn(H,Un(vs,-nt*(.42+.25*f)*y-(B?ct*.12:ct*.2)*y));let St=r.wp[V],vt=r.wp[$],qt=Tr.copy(r.wp[N]).sub(St),ae=(B?-nt*.35-ct*.55:-nt*.3+ct*(1.05+.35*f))*y;qt.applyQuaternion(Un(vs,ae));let ot=Ze.copy(gt).sub(qt);o.aim($,o.wp[V],ot),o.aim(V,o.wp[N],Tr.copy(gt));let Mt=wr.copy(r.wq[N]).premultiply(Un(vs,(K?-nt*.35:ct*(B?1:1.15)+.1)*y));o.wq[N].copy(Mt),o.fk(N)}),this.seat=(this.hart?1:LT)*1+M+Math.sin(p+1.2)*0,t.act?.k==="dead"){let F=he(0,1,t.act.t/.7);s.rotateZ(F*1.5),s.position.y+=F*.16*h}}},LT=1.42;var Fe,Ys,xi,Ql,jl,$u,vo=0,es=0,Kl=!1,_o="calm",Zu=null,DT=0,Ei=n=>440*2**((n-69)/12),Oe=()=>Fe.currentTime;function py(){if(Fe){Fe.resume();return}Fe=new(window.AudioContext||window.webkitAudioContext),Ys=Fe.createGain(),Ys.gain.value=Kl?0:.85;let n=Fe.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,Ys.connect(n),n.connect(Fe.destination),xi=Fe.createGain(),xi.gain.value=.5,xi.connect(Ys),Ql=Fe.createGain(),Ql.gain.value=.8,Ql.connect(Ys),$u=Fe.createBuffer(1,Fe.sampleRate*2,Fe.sampleRate);let t=$u.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=Fe.createBuffer(2,Fe.sampleRate*3,Fe.sampleRate);for(let r=0;r<2;r++){let a=e.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*(1-o/a.length)**3}jl=Fe.createConvolver(),jl.buffer=e;let i=Fe.createGain();i.gain.value=.35,jl.connect(i),i.connect(Ys);let s=(r,a,o)=>{let l=Fe.createBufferSource(),c=Fe.createBiquadFilter(),h=Fe.createGain();return l.buffer=$u,l.loop=!0,c.type=r,c.frequency.value=a,c.Q.value=o,h.gain.value=0,l.connect(c),c.connect(h),h.connect(Ys),l.start(),{b:c,g:h}};Zu={wind:s("bandpass",380,.6),rain:s("highpass",2400,.3),water:s("bandpass",900,.5),fire:s("bandpass",1500,.8)},vo=Oe()+.1,setInterval(zT,40)}function em(){return Kl=!Kl,Ys&&Ys.gain.setTargetAtTime(Kl?0:.85,Oe(),.02),Kl}var nm=n=>{Fe&&(n?Fe.suspend():Fe.resume())};function my(n){if(!Zu||Fe.state!=="running")return;let t=Oe(),e=(i,s)=>Zu[i].g.gain.setTargetAtTime(s,t,.5);e("wind",.025+n.high*.09+Math.sin(t*.31)*.012+n.ride*.05),Zu.wind.b.frequency.setTargetAtTime(330+Math.sin(t*.23)*130+n.ride*300,t,.6),e("rain",n.rain*.1),e("water",n.water*.035),e("fire",n.fire*.035*(.7+Math.random()*.6)),_o=n.fight?"fight":n.night?"night":n.region,DT=n.fight,!n.fight&&!n.rain&&Math.random()<.012&&(n.night?kT(t):NT(t))}var NT=n=>{let t=2400+Math.random()*1700;for(let e=0,i=2+Math.random()*4;e<i;e++)Ie("sine",t*(1+e%2*.16),n+e*.12,.09,.018,{to:t*1.25,rev:.5})},kT=n=>{for(let t=0;t<7;t++)Ie("sine",4300,n+t*.055,.03,.01)};function Ie(n,t,e,i,s,r={}){let a=Fe.createOscillator(),o=Fe.createGain();a.type=n,a.frequency.setValueAtTime(t,e),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,e+(r.td??i)),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),e+(r.at??.004)),o.gain.exponentialRampToValueAtTime(1e-4,e+i);let l=a;if(r.lp){let c=Fe.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r.lp,e),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,e+i*.7),a.connect(c),l=c}if(l.connect(o),o.connect(r.bus??Ql),r.rev){let c=Fe.createGain();c.gain.value=r.rev,o.connect(c),c.connect(jl)}a.start(e),a.stop(e+i+.02)}function yn(n,t,e,i,s,r={}){let a=Fe.createBufferSource(),o=Fe.createBiquadFilter(),l=Fe.createGain();if(a.buffer=$u,a.loop=!0,o.type=i,o.Q.value=r.q??.8,o.frequency.setValueAtTime(s,n),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,n+t),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),n+(r.at??.003)),l.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(o),o.connect(l),l.connect(r.bus??Ql),r.rev){let c=Fe.createGain();c.gain.value=r.rev,l.connect(c),c.connect(jl)}a.start(n,Math.random()),a.stop(n+t+.02)}var Ar=50,dy=[0,null,7,null,9,7,5,null,3,null,5,7,2,null,null,null,0,null,3,5,7,null,10,9,7,null,5,3,2,0,null,null],UT=[0,null,null,1,null,null,3,null,null,null,2,null,-2,null,null,null,0,null,null,5,null,3,null,null,1,null,null,null,-2,null,null,null],FT=[[0,7,12],[-2,5,10],[-5,2,7],[0,7,15]],fy=(n,t,e,i=1.6)=>{Ie("triangle",Ei(n),t,i,e,{bus:xi,rev:.6,lp:2600,lp2:500}),Ie("sine",Ei(n+12),t,i*.4,e*.35,{bus:xi,rev:.4})};function zT(){if(Fe.state==="running")for(vo<Oe()-.4&&(vo=Oe()+.05);vo<Oe()+.15;){let n=_o==="fight",t=_o==="fen"||_o==="night",e=n?.2:t?.46:.37,i=es%32,s=Math.floor(es/8),r=vo,a=FT[s%4],o=Math.floor(es/64)%3!==2;if(es%8===0)for(let l of a)Ie("sawtooth",Ei(Ar-12+l),r,e*9,n?.05:.034,{bus:xi,at:n?.05:.9,lp:n?900:420,rev:.5}),Ie("sine",Ei(Ar-24+a[0]),r,e*9,.07,{bus:xi,at:.6});if(n){let l=[1,0,0,.6,0,.7,1,0][es%8];l&&(Ie("sine",120,r,.3,.6*l,{bus:xi,to:44,td:.12,rev:.2}),yn(r,.09,.2*l,"lowpass",900,{bus:xi})),es%4===2&&yn(r,.05,.09,"highpass",5e3,{bus:xi}),es%2===0&&Ie("sawtooth",Ei(Ar-12+a[0]+(es%8===6?1:0)),r,e*.9,.09,{bus:xi,lp:1100,lp2:250});let c=dy[(es>>1)%32];c!==null&&es%2===0&&s%8>3&&Ie("sawtooth",Ei(Ar+12+c),r,e*2,.045,{bus:xi,at:.03,lp:1900,rev:.6})}else{let l=(t?UT:dy)[i];l!==null&&o&&fy(Ar+12+l,r,t?.1:.14),!t&&i%4===2&&fy(Ar+a[(i>>2)%3],r,.06,1),_o==="moor"&&i%16===0&&Ie("sine",Ei(Ar+24+a[1]),r,e*12,.03,{bus:xi,at:1,rev:.8}),_o==="shard"&&i%8===0&&Ie("triangle",Ei(Ar+19+a[2]),r,e*9,.025,{bus:xi,at:1.2,rev:1})}es++,vo+=e}}var tm={swing(n){let t=Oe();yn(t,n?.34:.2,n?.3:.17,"bandpass",n?260:620,{to:n?900:2100,q:1.3,at:.05})},hit(n){let t=Oe();yn(t,.12,.42,"lowpass",n?1300:800,{to:200}),Ie("sine",130,t,.14,.45,{to:50}),n||tm.clank(.6)},hurt(){let n=Oe();Ie("sawtooth",190,n,.22,.12,{to:110,lp:900}),yn(n,.15,.2,"bandpass",700,{q:2})},clank(n=1){let t=Oe(),e=900+Math.random()*500;for(let i of[1,1.58,2.31,3.17])Ie("square",e*i,t,.1+.12/i,.045*n/i,{lp:7e3,rev:.3});yn(t,.04,.25*n,"highpass",3e3)},block(){let n=Oe();Ie("sine",210,n,.12,.4,{to:90}),yn(n,.09,.35,"bandpass",1100,{q:1.2}),tm.clank(.7)},parry(){let n=Oe();for(let t of[1,1.5,2.76,4.1,5.4])Ie("sine",1180*t,n,.9/t+.15,.13/t,{rev:.8});yn(n,.05,.4,"highpass",4200,{rev:.4})},break(){let n=Oe();yn(n,.3,.5,"lowpass",1500,{to:150}),Ie("sine",100,n,.3,.5,{to:35})},loose(n){let t=Oe();Ie("triangle",n?150:210,t,.16,.35,{to:80}),yn(t,.18,.2,"bandpass",1500,{to:3500,q:1})},thud(){let n=Oe();Ie("sine",180,n,.07,.25,{to:80}),yn(n,.06,.14,"lowpass",1200)},click(){let n=Oe();yn(n,.04,.3,"highpass",2500),Ie("square",300,n+.03,.03,.1)},step(n,t){let e=Oe();yn(e,.09,n?.085:.045,t==="water"?"bandpass":"lowpass",t==="stone"?1500:t==="water"?1200:620,{to:240}),t==="stone"&&yn(e,.025,.05,"highpass",3e3)},hoof(){let n=Oe();Ie("sine",130,n,.07,.22,{to:60}),yn(n,.05,.1,"lowpass",1100)},die(n){let t=Oe();Ie("sawtooth",n?120:170,t,.5,.1,{to:55,lp:700,rev:.3}),yn(t+.3,.25,.35,"lowpass",500)},horn(n=0){let t=Oe();for(let e of[1,2.01,3.02])Ie("sawtooth",146*e,t,2,.12/e*(1-n*.6),{at:.18,lp:800,rev:1});Ie("sawtooth",174,t+.9,1.6,.1*(1-n*.6),{at:.15,lp:700,rev:1})},spot(){let n=Oe();Ie("sine",330,n,.5,.12,{to:350,rev:.6}),Ie("sine",349,n,.5,.12,{rev:.6})},bell(){for(let n=0;n<6;n++){let t=Oe()+n*1.9;for(let[e,i,s]of[[.5,.3,6],[1,.32,5],[1.19,.2,4],[1.5,.15,3.4],[2,.2,3],[2.66,.1,2],[4.1,.05,1]])Ie("sine",196*e,t,s,i*.7*(1-n*.09),{rev:.7});yn(t,.05,.2,"bandpass",2e3)}},skill(){let n=Oe();[0,7,12].forEach((t,e)=>Ie("triangle",Ei(74+t),n+e*.09,.7,.11,{rev:.7}))},rank(){let n=Oe();[0,5,7,12,7,12,17].forEach((t,e)=>{Ie("sawtooth",Ei(62+t),n+e*.2,.6,.07,{at:.04,lp:1800,rev:.6}),Ie("sawtooth",Ei(50+t),n+e*.2,.6,.06,{at:.04,lp:1200,rev:.5})})},loot(){let n=Oe();for(let t=0;t<4;t++)Ie("sine",2600+Math.random()*1600,n+t*.05,.12,.06)},chest(){let n=Oe();Ie("sawtooth",90,n,.4,.1,{to:150,lp:600}),yn(n+.3,.1,.2,"lowpass",900)},pick(){yn(Oe(),.14,.16,"bandpass",2600,{to:1100})},heal(){let n=Oe();[0,3,7].forEach((t,e)=>Ie("sine",Ei(62+t),n+e*.1,.6,.1,{rev:.5}))},hone(){let n=Oe();for(let t=0;t<3;t++)yn(n+t*.22,.18,.16,"bandpass",3800,{to:5600,q:3})},whistle(){let n=Oe();Ie("sine",1500,n,.3,.1,{to:2300,rev:.4}),Ie("sine",2300,n+.32,.25,.1,{to:1700,rev:.4})},dodge(){yn(Oe(),.2,.12,"lowpass",700,{at:.04})},dice(){let n=Oe();for(let t=0;t<5;t++)yn(n+t*.06+Math.random()*.03,.03,.22,"bandpass",1800+Math.random()*900,{q:3})},ui(){Ie("sine",520,Oe(),.05,.05)},over(){let n=Oe();[7,3,2,0].forEach((t,e)=>Ie("triangle",Ei(50+t),n+e*.35,1.2,.18,{rev:.8}))}},gy=new Proxy(tm,{get:(n,t)=>(...e)=>{Fe&&Fe.state==="running"&&n[t](...e)}});var{goal:dm,bars:BT}=Pu,Ty="Oathwatch",So="oathwatch",Je=gy;document.title=Ty;var Ve=n=>document.getElementById(n),Ts=new URLSearchParams(location.search),Rr=matchMedia("(pointer:coarse)").matches||Ts.has("touch");Ve("name").textContent=Ty;Rr&&document.body.classList.add("touch");var Ro={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},de=(n,t={},...e)=>{let i=Object.assign(document.createElement(n),t);return i.append(...e),i},is;try{is=new vu({canvas:Ve("c"),antialias:!1,powerPreference:"high-performance"})}catch{throw Ve("title").hidden=!0,document.body.append(de("div",{id:"err",textContent:"This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."})),new Error("no webgl")}is.shadowMap.enabled=!0;is.shadowMap.type=Xr;is.toneMapping=Ri;is.outputColorSpace=zr;is.info.autoReset=!0;var vn=new Ds,Ne=new jn(60,1,.08,2600),fm=new Du(is),ns=new ku;Ts.has("q")&&(ns.level=Vt(+Ts.get("q")|0,0,Uu.length-1),ns.done=!0,ns.limit=1e9);var cm=document.querySelector("#start .go"),xy=!1;await Ex(n=>{xy||(cm.textContent=`Loading ${Math.round(n*100)}%`)}).catch(n=>{throw xy=!0,cm.textContent="Some of the game did not load. Check your connection and reload the page.",n});hy();cm.textContent="Building the valley\u2026";await new Promise(n=>setTimeout(n,30));var Ye=Yg(),ya=Fx(vn,Ye),HT=Hx(vn,ya.tH),Ey=zx(vn,Ye),im=Yx(vn,Ye),GT=Xx(vn,Ye),Yn=$x(vn,is),$n=new Hu(vn),at=Su(Ye,1,Ro.get(So)),Te="title",fi=2.6,Sr=-.06,ws=Ro.get(So+"View")==="1",Ju=3.6,ai=0,sd=0,ad=0,Ay=-1,Sy="",yy="",To=0,od=0,rd=40,ga=0,ec=0,hm=0,Ku=0,vy=0;Ts.has("hour")&&(at.clock=+Ts.get("hour"));if(Ts.has("at")){let n=ye(Ts.get("at"));n&&(at.p.x=n.x-n.r-12,at.p.z=n.z)}Ts.has("rain")&&(To=od=1,rd=1e9);var VT=Zx(),WT=new Rn(.95,1.35).translate(0,.78,0);for(let n of Ye.fires)for(let t=0;t<3;t++){let e=new Se(WT,VT);e.position.set(n.x,n.y,n.z),e.rotation.y=t*1.05,e.renderOrder=3,vn.add(e)}var qT=[0,1].map(()=>{let n=new ml("#ff8a3a",0,22,1.6);return vn.add(n),n}),Zs=new Map,Qu=new Map,pa=new Map,ld=new Er(!1);vn.add(ld.g);var XT=Gu(),YT=Ui(1,.2),sm=[];function cd(){let n=innerWidth,t=innerHeight,e=Uu[ns.level],i=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*t)),2),s=Math.max(2,Math.round(n*i)),r=Math.max(2,Math.round(t*i));is.setPixelRatio(1),is.setSize(s,r,!1),fm.size(s,r,e),Ne.aspect=n/t,Ne.updateProjectionMatrix(),ya.grass.geometry.instanceCount=[16e3,34e3,56e3,76e3,9e4][ns.level],ya.turf.geometry.instanceCount=[6e3,18e3,32e3,46e3,6e4][ns.level];let a=Math.min(e.shadow,2048);Yn.sun.shadow.mapSize.x!==a&&(Yn.sun.shadow.mapSize.set(a,a),Yn.sun.shadow.map?.dispose(),Yn.sun.shadow.map=null),Ay=ns.level,$n.h.value=r*.9}addEventListener("resize",cd);cd();var ic=new Set,Pt={atk:!1,guard:!1,dir:zl,ax:0,ay:0,sx:0,sy:0,crouch:!1,use:!1,heal:!1,hone:!1,dodge:!1,horse:!1,swap:null},sc=()=>document.pointerLockElement===Ve("c"),Ry=()=>{if(!Rr&&Te==="play"&&!sc())try{Ve("c").requestPointerLock?.()?.catch?.(()=>{})}catch{}},hd=(n,t,e)=>{let i=ga>.5?.55:1;fi-=n*e*i,Sr=Vt(Sr-t*e*i,-1.25,1.1),Pt.ax+=n,Pt.ay+=t,Math.hypot(Pt.ax,Pt.ay)>13&&(Pt.dir=Math.abs(Pt.ax)>Math.abs(Pt.ay)?Pt.ax>0?zl:Eu:Pt.ay<0?ea:zs,Pt.ax*=.2,Pt.ay*=.2)};addEventListener("mousemove",n=>{sc()&&hd(n.movementX,n.movementY,.0022)});Ve("c").addEventListener("mousedown",n=>{if(!(Te!=="play"||Rr)){if(!sc()){Ry();return}n.button===0&&(Pt.atk=!0),n.button===2&&(Pt.guard=!0)}});addEventListener("mouseup",n=>{n.button===0&&(Pt.atk=!1),n.button===2&&(Pt.guard=!1)});addEventListener("contextmenu",n=>n.preventDefault());var Cy=()=>na.filter(n=>at.arms[n]!==void 0),ud=n=>{let t=Cy();Pt.swap=t[(t.indexOf(at.p.w)+n+t.length)%t.length]};addEventListener("wheel",n=>{Te==="play"&&ud(n.deltaY>0?1:-1)},{passive:!0});var dd=()=>{ws=!ws,Ro.set(So+"View",ws?"1":"0")};addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey&&n.code!=="ControlLeft"||n.metaKey)return;let t=n.code;if(["Tab","Space","ArrowUp","ArrowDown","AltLeft"].includes(t)&&Te!=="title"&&n.preventDefault(),t==="KeyN"&&Te!=="title")return void em();if(Te==="talk"){let e=+t.slice(-1);/^(Digit|Numpad)[1-9]$/.test(t)&&mm(e-1),t==="Escape"&&(at.talk=null);return}if(Te==="book"&&["Tab","KeyM","Escape","KeyJ"].includes(t)||Te==="pause"&&t==="Escape")return En("play");if(Te==="dead"&&["Space","Enter","KeyR","KeyE"].includes(t))return pm();Te==="play"&&(ic.add(t),t==="KeyE"&&(Pt.use=!0),t==="KeyQ"&&(Pt.heal=!0),t==="KeyR"&&(Pt.hone=!0),t==="Space"&&(Pt.dodge=!0),t==="KeyH"&&(Pt.horse=!0),t==="KeyC"&&(Pt.crouch=!Pt.crouch),t==="KeyV"&&dd(),(t==="Tab"||t==="KeyM"||t==="KeyJ")&&En("book"),(t==="Escape"||t==="KeyP")&&En("pause"),/^Digit[1-6]$/.test(t)&&(Pt.swap=na[+t.slice(-1)-1]))});addEventListener("keyup",n=>ic.delete(n.code));addEventListener("blur",()=>{ic.clear(),Pt.atk=Pt.guard=!1});document.addEventListener("pointerlockchange",()=>{!sc()&&Te==="play"&&!Rr&&En("pause")});document.addEventListener("visibilitychange",()=>{document.hidden?(Te==="play"&&En("pause"),nm(!0),rc()):nm(!1)});if(Rr){let n=Ve("touch");n.hidden=!1,n.style.display="none";let t=de("div",{id:"stick",hidden:!0},de("i"));n.append(t);let e=null,i=null,s=0,r=0,a=0,o=0,l=(u,d,f,g)=>{let y=de("button",{textContent:u,style:d});y.addEventListener("pointerdown",p=>{p.stopPropagation(),y.classList.add("on"),f(),y.setPointerCapture(p.pointerId),i??=null,y.lx=p.clientX,y.ly=p.clientY}),y.addEventListener("pointermove",p=>{y.classList.contains("on")&&(hd(p.clientX-y.lx,p.clientY-y.ly,.005),y.lx=p.clientX,y.ly=p.clientY)});let m=()=>{y.classList.remove("on"),g?.()};y.addEventListener("pointerup",m),y.addEventListener("pointercancel",m),n.append(y)};l("Strike","right:24px;bottom:96px;width:78px;height:78px",()=>Pt.atk=!0,()=>Pt.atk=!1),l("Guard","right:112px;bottom:52px",()=>Pt.guard=!0,()=>Pt.guard=!1),l("Dodge","right:30px;bottom:22px",()=>Pt.dodge=!0),l("Use","right:116px;bottom:130px",()=>Pt.use=!0),l("Salve","right:34px;bottom:190px;width:52px;height:52px",()=>Pt.heal=!0),l("Arms","right:100px;bottom:206px;width:52px;height:52px",()=>ud(1)),l("Horse","right:12px;top:12px;width:50px;height:50px;font-size:12px",()=>Pt.horse=!0),l("Map","right:70px;top:12px;width:50px;height:50px;font-size:12px",()=>En("book")),l("View","right:128px;top:12px;width:50px;height:50px;font-size:12px",dd),l("Menu","right:186px;top:12px;width:50px;height:50px;font-size:12px",()=>En("pause"));let c=Ve("c");c.addEventListener("pointerdown",u=>{Te==="play"&&(c.setPointerCapture(u.pointerId),u.clientX<innerWidth*.45&&e===null?(e=u.pointerId,s=u.clientX,r=u.clientY,t.hidden=!1,t.style.left=s+"px",t.style.top=r+"px",t.firstChild.style.transform=""):i===null&&(i=u.pointerId,a=u.clientX,o=u.clientY))}),c.addEventListener("pointermove",u=>{if(u.pointerId===e){let d=(u.clientX-s)/48,f=(u.clientY-r)/48,g=Math.max(1,Math.hypot(d,f));Pt.sx=d/g,Pt.sy=f/g,Pt.far=Math.hypot(d,f)>1.5,t.firstChild.style.transform=`translate(${Pt.sx*48}px,${Pt.sy*48}px)`}u.pointerId===i&&(hd(u.clientX-a,u.clientY-o,.005),a=u.clientX,o=u.clientY)});let h=u=>{u.pointerId===e&&(e=null,Pt.sx=Pt.sy=0,Pt.far=!1,t.hidden=!0),u.pointerId===i&&(i=null)};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h)}var _y={b:[]};function $T(n){let t=[...navigator.getGamepads?.()||[]].find(r=>r?.connected&&r.mapping==="standard");if(!t)return null;let e=r=>Math.abs(r)<.16?0:r,i=t.buttons.map(r=>r.pressed),s=r=>i[r]&&!_y.b[r];if(Te==="play")hd(e(t.axes[2])*900*n,e(t.axes[3])*700*n,.003),s(0)&&(Pt.use=!0),s(1)&&(Pt.dodge=!0),s(2)&&(Pt.heal=!0),s(3)&&(Pt.horse=!0),s(4)&&ud(-1),s(5)&&ud(1),s(11)&&(Pt.crouch=!Pt.crouch),s(12)&&dd(),s(8)?En("book"):s(9)&&En("pause");else if(Te==="talk")for(let[r,a]of[[0,0],[2,1],[3,2],[1,3]])s(r)&&mm(a);else Te==="dead"&&s(0)?pm():["book","pause"].includes(Te)&&(s(1)||s(8)||s(9))&&En("play");return _y.b=i,{x:e(t.axes[0]),y:e(t.axes[1]),atk:i[7],guard:i[6],run:i[10]}}var rc=()=>{Te!=="title"&&at.p.hp>0&&Ro.set(So,ip(at))};function En(n){if(n!==Te){Te=n,ic.clear(),Pt.atk=Pt.guard=!1;for(let t of["talk","book","pause","dead"])Ve(t).hidden=n!==t;Ve("title").hidden=n!=="title",Ve("hud").hidden=n==="title",Rr&&(Ve("touch").style.display=n==="play"?"":"none"),n==="play"?(Ry(),Ve("c").focus()):sc()&&document.exitPointerLock(),n==="book"&&QT(),n==="pause"&&Iy(),n==="dead"&&JT()}}function um(n){py(),n&&(Ro.set(So,""),at=Su(Ye,Math.random()*1e6|0),fi=2.6),En("play"),at.met.captain||me(at,"Report to Captain Marrin by the long house table.","good")}function ZT(){let n=Ve("start");n.textContent="";let t=!!Ro.get(So);t&&n.append(de("button",{className:"go",textContent:"Continue",onclick:()=>um(!1)},de("small",{textContent:`  ${Vn[at.rank].name}, day ${at.day}`})));let e=!1,i=de("button",{className:"go",textContent:t?"Start over":"Take the oath",onclick:()=>{if(t&&!e){e=!0,i.textContent="Start over and lose your saved soldier?";return}um(!0)}});n.append(i),n.firstChild.focus()}function JT(){let n=at.killer,t=Ve("dead");t.textContent="",Je.over(),t.append(de("h2",{textContent:"You have fallen"})),n&&t.append(de("p",{textContent:`${n.name} still had ${Math.max(1,Math.round(n.left*100))}% of their strength${n.others>1?`, with ${n.others-1} more standing`:""}.`}),de("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${n.left})"></i>`}));let e=de("button",{className:"btn",textContent:"Get back up",onclick:pm});t.append(e),e.focus()}function pm(){cp(at);for(let[n,t]of Zs)vn.remove(t.g),Zs.delete(n);En("play")}function Iy(){let n=Ve("pause");n.textContent="";let t=Rr?[["Left thumb","Walk. Push further to run."],["Right thumb","Look. Your last swipe picks the side of the blow or guard."],["Strike","Hold to wind up, let go to swing"],["Guard","Raise it just as the blow lands to parry"]]:[["W A S D","Move. Shift runs, C crouches."],["Mouse","Look. Your last flick picks the side: left, right, up, or down to thrust."],["Left button","Hold to wind up, let go to swing. Draws the bow."],["Right button","Guard. Raise it just as the blow lands to parry. It also takes back a wind-up."],["Space","Dodge"],["1 to 6, wheel","Change weapon"],["E","Talk, take, ring, ride"],["Q / R","Use a salve / sharpen your weapon"],["H","Whistle for your horse. In the saddle, ride past and swing: speed adds weight, and a spear pays best."],["V","Third person or first person"],["Tab","Map and soldier's book"],["N","Sound on or off"]],e=de("dl");for(let[s,r]of t)e.append(de("dt",{textContent:s}),de("dd",{textContent:r}));let i=de("button",{className:"btn",textContent:"Return",onclick:()=>En("play")});n.append(de("h2",{textContent:"Resting"}),e,de("p",{textContent:"A shield stops a blow from any side. Change the side you strike from: a repeated cut is read and answered. Without one, match the red mark. The game saves as you go."}),de("div",{className:"btns"},i,de("button",{className:"btn",textContent:ws?"Switch to third person":"Switch to first person",onclick:()=>{dd(),Iy()}}),de("button",{className:"btn",textContent:"Sound on or off",onclick:()=>em()}))),i.focus(),rc()}var ju;function KT(n){let t=bi+1;if(!ju){ju=de("canvas",{width:t,height:t});let c=ju.getContext("2d"),h=c.createImageData(t,t);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=u*t+d,g=Ye.H[f],y=Ye.H[Math.min(f+1,t*t-1)],m=Vt(.78+(g-y)*.16,.45,1.15),p=g<0,v=ya.map,M=[203,184,146];for(let _=0;_<3;_++)h.data[f*4+_]=(p?[92,112,112][_]:xe(M[_],v[f*4+_]*1.25,.42))*(p?1:m);h.data[f*4+3]=255}c.putImageData(h,0,0),c.fillStyle="rgba(40,46,24,.5)";for(let u of Ye.trees)c.fillRect((u.x+gn)/gn/2*t,(u.z+gn)/gn/2*t,1,1)}let e=n.width=n.height=1e3,i=n.getContext("2d"),s=(c,h)=>[(c+gn)/gn/2*e,(h+gn)/gn/2*e];i.imageSmoothingQuality="high",i.drawImage(ju,0,0,e,e),i.font="24px Palatino Linotype, Palatino, Georgia, serif",i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(226,210,172,.85)";let r=(c,h,u,d="#2a1f12")=>{i.strokeText(c,h,u),i.fillStyle=d,i.fillText(c,h,u)};for(let c of ii){let[h,u]=s(c.x,c.z),d=Ye.bells.find(f=>f.id===c.id);i.fillStyle=d?d.rung?"#a5651a":"#7c2416":"#3a2c1a",i.beginPath(),i.arc(h,u,d?9:6,0,7),i.fill(),r(c.name,Vt(h,110,e-110),u-16)}for(let c of Ye.chests)if(c.known&&!c.open){let[h,u]=s(c.x,c.z);r("\xD7",h,u+8,"#7c2416")}let a=dm(at);if(a.x!==void 0){let[c,h]=s(a.x,a.z);i.strokeStyle="#a3301a",i.lineWidth=4,i.beginPath(),i.arc(c,h,24,0,7),i.stroke()}let[o,l]=s(at.p.x,at.p.z);i.save(),i.translate(o,l),i.rotate(Math.PI-fi),i.fillStyle="#14202a",i.strokeStyle="#f2e6c8",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.closePath(),i.stroke(),i.fill(),i.restore()}function QT(){let n=Ve("book"),t=de("canvas");n.textContent="",KT(t);let e=de("div"),i=sa(at),s=(h,...u)=>e.append(de("section",{},de("h2",{textContent:h}),...u)),r=h=>de("p",{textContent:h});s(`${Vn[at.rank].name} of the Watch`,r(`Day ${at.day}. ${at.duties} ${at.duties===1?"duty":"duties"} done, ${ki(at)} of 3 bells retaken, ${at.owed} coins of pay waiting.`),r(`People here ${at.standing<0?"do not trust you":at.standing<10?"do not know you yet":at.standing<45?"are glad when you pass":at.standing<90?"speak well of you":"name their children after you"}.${i?` Next rank: ${i.name}.`:""}`),r(dm(at).text+(at.duty&&!at.duty.done?` Due by the end of day ${at.duty.due}.`:"")),...Object.keys(at.vet).length+at.fallen.length?[r([Object.entries(at.vet).filter(([h])=>!at.fallen.includes(h)).sort((h,u)=>u[1]-h[1]).slice(0,5).map(([h,u])=>`${h}, ${u} felled`).join(". "),at.fallen.length?`Fallen under you: ${at.fallen.join(", ")}.`:""].filter(Boolean).join(". "))]:[]);let a=Object.entries(ro).map(([h,u])=>de("div",{className:"row"},de("span",{textContent:u}),de("span",{textContent:$e(at,h)}),de("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${Vt(at.skill[h].xp/kl(at.skill[h].lv))})"></i>`})));s("Skills",r("They improve with use."),...a);let o=at.bag;s("Pack",r(`${o.coin} coins, ${o.salve} salve, ${o.stone} whetstones, ${o.arrows} arrows, ${o.bolts} bolts, ${o.meat} venison. Wearing: ${mr[at.armorLv].name.toLowerCase()}.`),...Cy().map(h=>de("div",{className:"row"},de("span",{textContent:Ni[h].name}),de("span",{textContent:Math.round(at.arms[h]*100)+"%"}),de("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${at.arms[h]})"></i>`})))),at.herb&&e.lastChild.append(r("One sprig of bellwort."));let l=Di(at,60).length>0;s("Travel",r(l?"Not with enemies close by.":"Ride to a bell of the Watch. It takes time."),de("div",{className:"btns"},...Ye.bells.filter(h=>h.rung).map(h=>de("button",{className:"btn",textContent:ye(h.id).name,disabled:l,onclick:()=>{let u=Math.hypot(h.x-at.p.x,h.z-at.p.z);at.clock+=u/110,at.clock>=24&&(at.clock-=24,at.day++),at.p.mount=!1,at.p.x=h.x+5,at.p.z=h.z+9,at.horse.x=h.x+9,at.horse.z=h.z+10,xs(at).forEach((d,f)=>{d.x=at.p.x+1.5+f,d.z=at.p.z+2}),En("play")}})))),n.append(de("div",{},t),e);let c=de("button",{className:"btn",textContent:"Close",onclick:()=>En("play")});e.append(c),c.focus(),rc()}var rm="";function Py(){let n=Rp(at);if(!n){rm="",Te==="talk"&&En("play");return}Te==="play"&&En("talk");let t=JSON.stringify([at.talk,n.text,n.opts.map(i=>i.label+i.off)]);if(t===rm)return;rm=t;let e=Ve("talk");e.textContent="",e.append(de("h2",{textContent:n.name}),de("p",{textContent:n.text}),...n.opts.map((i,s)=>de("button",{className:"opt",disabled:i.off,onclick:()=>mm(s)},de("kbd",{textContent:s+1}),i.label))),e.querySelector("button:not(:disabled)")?.focus()}var mm=n=>{Je.ui(),xx(at,n),Py()},tc=(n,t="")=>{let e=Ve("log"),i=de("div",{className:t,textContent:n});for(i.onanimationend=()=>i.remove(),e.append(i);e.children.length>5;)e.firstChild.remove()},My=Object.fromEntries(["N","E","S","W"].map((n,t)=>[n,[Math.PI,Math.PI/2,0,-Math.PI/2][t]])),nc=new Map;function td(n,t,e,i){let s=nc.get(n);s||nc.set(n,s=Ve("compass").appendChild(de("span",{className:i}))),s.textContent!==t&&(s.textContent=t);let r=dn(fi,e);s.style.left=50+r/1.15*50+"%",s.style.display=Math.abs(r)<1.2?"":"none",s.seen=!0}var Ly=[...document.querySelectorAll(".dir")],by=[[0,-44],[44,0],[-44,0],[0,44]];Ly.forEach((n,t)=>n.style.transform=`translate(${by[t][0]}px,${by[t][1]}px)`);var ed=(n,t)=>{document.querySelector(n+" i").style.transform=`scaleX(${Vt(t)})`};function jT(){let n=at.p,t=Tn(n);ed(".hp",n.hp/n.max),ed(".st",n.st/100),ed(".wp",at.arms[n.w]??1);let e=`<b>${t.name}</b>${t.ammo?` ${at.bag[t.ammo]} ${t.ammo}`:""}${at.bag.salve?`, ${at.bag.salve} salve`:""}`;Ve("arms").innerHTML!==e&&(Ve("arms").innerHTML=e);let i=at.near&&!(at.p.mount&&at.horse.v>3)?(Rr?"":"<kbd>E</kbd>")+at.near.label:"";Ve("use").innerHTML!==i&&(Ve("use").innerHTML=i);let s=dm(at),r=s.text,a=BT(at),o=a.map(([v,M])=>`<div><span>${v}</span><div class="bar"><i style="transform:scaleX(${Vt(M).toFixed(3)})"></i></div></div>`).join("");Ve("duty").innerHTML!==o&&o!==Ve("duty").v&&(Ve("duty").innerHTML=Ve("duty").v=o),Ve("task").textContent!==r&&(Ve("task").textContent=r);for(let v of nc.values())v.seen=!1;for(let v in My)td(v,v,My[v],"");let l=v=>Math.atan2(v.x-n.x,v.z-n.z);for(let v of ii)Math.hypot(v.x-n.x,v.z-n.z)<190&&Math.hypot(v.x-n.x,v.z-n.z)>v.r&&td(v.id,v.name,l(v),"pl");s.x!==void 0&&Math.hypot(s.x-n.x,s.z-n.z)>5&&td("goal","\u25C6",l(s),"m");for(let v of at.f)v.aware&&v.hp>0&&ts(v,n)&&Math.hypot(v.x-n.x,v.z-n.z)<40&&td("f"+v.id,"\u25CF",l(v),"e");for(let[v,M]of nc)M.seen||(M.remove(),nc.delete(v));let c=n.guard?n.gdir:["wind","strike"].includes(n.act?.k)?n.act.dir:Pt.dir,h=gs(at)&&!t.ammo,u=-1,d=!1,f=9;for(let v of at.f)if(v.hp>0&&v.foe===n.id&&(v.act?.k==="wind"||v.act?.k==="strike"&&!v.act.hit)&&!Tn(v).ammo&&Math.hypot(v.x-n.x,v.z-n.z)<Tn(v).reach+2){let M=v.act.k==="wind"?v.k.wind-v.act.t:0;M<f&&(f=M,u=Ol[v.act.dir],d=M<.12)}Ly.forEach((v,M)=>{v.classList.toggle("my",h&&M===c),v.classList.toggle("in",M===u),v.classList.toggle("now",M===u&&d)}),ec-=1/60;let g=at.f.find(v=>v.id===hm);Ve("foe").hidden=!(g&&ec>0),g&&ec>0&&(Ve("foe").firstChild.textContent=g.name,ed("#foe",g.hp/g.max));let y=Nl(n.x,n.z),m=ii.find(v=>Math.hypot(v.x-n.x,v.z-n.z)<v.r+6),p=m?.name??Zf[y];if(p!==yy){yy=p;let v=Ve("place");v.textContent=p,m&&v.append(de("small",{textContent:Zf[y]})),v.classList.add("on"),clearTimeout(v.t),v.t=setTimeout(()=>v.classList.remove("on"),3200)}Sy=y}var am=[3.2,2.2,1],tE=[.16,.012,.008],eE=[.06,.055,.03];function nE(){let n=at.p;for(let t of at.ev.splice(0)){let e=t.x===void 0?0:Math.hypot(t.x-n.x,t.z-n.z),i=e<32;if(t.t==="say")tc(t.text,t.kind);else if(t.t==="skill")tc(`${ro[t.k]} is now ${t.lv}`,"good"),Je.skill();else if(t.t==="save")rc();else if(t.t==="rank")Je.rank();else if(t.t==="duty")Je.skill();else if(t.t==="won")Je.rank();else if(t.t==="alarm")Je.bell();else if(t.t==="ram"||t.t==="gate"||t.t==="wreck")e<70&&(Je.break(),Je.thud(),$n.burst(t.t==="ram"?14:50,t.x??247,(t.y??n.y)+.8,t.z??121,3,.12,1,[.22,.16,.1],.3,.6),ai=Math.max(ai,t.t==="ram"?.3:.7));else if(t.t==="burn")xa={x:t.x,y:t.y,z:t.z,t:40},Je.loose(!0);else if(t.t==="hit"){if(!i)continue;$n.burst(t.glance?10:16,t.x,t.y,t.z,t.glance?3.5:2,t.glance?.035:.05,.45,t.glance?am:t.host?eE:tE),Je.hit(!t.glance),t.you?(ai=Math.min(1,.3+t.n*.02),sd=.8,Je.hurt()):t.by===n.id&&(hm=t.id,ec=6,ad=.045,ai=Math.max(ai,.14))}else if(t.t==="parry"){if(!i)continue;$n.burst(26,t.x,t.y,t.z,4.5,.035,.4,am),Je.parry(),t.you&&(ad=.12,ai=Math.max(ai,.22),hm=t.by,ec=6)}else if(t.t==="block"||t.t==="clank"){if(!i)continue;$n.burst(9,t.x,t.y,t.z,3,.03,.3,am),Je.block(),t.you&&(ai=Math.max(ai,.25))}else if(t.t==="break")Je.break(),ai=.7;else if(t.t==="fall"||t.t==="trample"||t.t==="rear"){if(!i)continue;t.t==="rear"?Je.break():Je.thud(),$n.burst(14,t.x,t.y+.2,t.z,1.6,.25,.8,[.3,.25,.18],.2,.3),(t.you||t.t!=="fall")&&(ai=Math.max(ai,t.you?.8:.35))}else t.t==="swing"?i&&Je.swing(t.big):t.t==="loose"?i&&Je.loose(t.w==="crossbow"):t.t==="thud"?i&&Je.thud():t.t==="die"?i&&Je.die(t.kind&&Au[t.kind].side==="host"):t.t==="horn"?Je.horn(Vt(e/60)):t.t==="spot"?i&&Je.spot():t.t==="dodge"?t.id===n.id&&Je.dodge():t.t==="head"?tc("Head shot","good"):t.t==="bell"?(Je.bell(),$s={i:Ye.bells.findIndex(s=>s.id===t.id),t:0},tc(`${Ye.bells[$s.i].name} rings again. The Watch takes the post.`,"good"),od=0,t.all&&setTimeout(()=>tc("All the bells answer one another across the valley. Captain Marrin will want to hear it from you.","good"),5e3)):["loot","chest","pick","heal","hone","whistle","click","dice"].includes(t.t)&&Je[t.t]()}}var iE=Ye.boxes.filter(n=>n.type==="house").map(n=>{let t=Math.cos(n.rot),e=Math.sin(n.rot),i=n.w/2+.3,s=-n.d*.15;return{x:n.x+i*t+s*e,y:n.y+n.h+3.7,z:n.z-i*e+s*t}}),Mo=0,xa=null,$s=null,om=0,Ms=new k,bs=new k,Ao=new k,lm=new k,nd=new k,ma=new k,bo=null,Eo={};function sE(n,t){if(Eo.eye){Ne.position.set(...Eo.eye),Ne.lookAt(...Eo.at),Ne.fov=Eo.fov??40,Ne.near=.05,Ne.updateProjectionMatrix(),Eo.each?.(n,t);return}let e=at.p;if(Te==="title"){let f=t*.012+2.2,g=ms.x-19,y=23;Ne.position.set(g+Math.sin(f)*2.5,Ye.ground(g,y)+4.2,y+Math.cos(f)*2.5),Ne.lookAt(ms.x+34,9.5,-26),Ne.fov=50,Ne.updateProjectionMatrix();return}let i=Te==="talk"&&at.talk&&at.f.find(f=>f.id===at.talk.id);if(i){let f=Math.atan2(e.x-i.x,e.z-i.z)+.34,g=i.y+(Zs.get(i.id)?.eye??1.64)*(i.size??1);Ne.position.set(i.x+Math.sin(f)*1.3,g-.02,i.z+Math.cos(f)*1.3),Ne.lookAt(i.x+Math.cos(f)*.02,g-.24,i.z-Math.sin(f)*.02),Ne.fov=44,Ne.near=.1,Ne.updateProjectionMatrix();return}let s=Tn(e),r=s.ammo&&(Pt.guard||e.act?.k==="draw")&&!e.mount;if(ga+=((r?1:0)-ga)*Math.min(1,n*9),Mo+=((!e.mount&&Di(at,7).some(f=>f.aware)?1:0)-Mo)*Math.min(1,n*3),Mo>.3&&!s.ammo&&!e.sprint&&e.hp>0){let f=null,g=4.6;for(let y of at.f)if(y.hp>0&&y.aware&&ts(y,e)){let m=Math.hypot(y.x-e.x,y.z-e.z),p=Math.abs(dn(Math.atan2(y.x-e.x,y.z-e.z),fi));p<1&&m+p*2<g&&(g=m+p*2,f=y)}f&&(fi+=dn(Math.atan2(f.x-e.x,f.z-e.z),fi)*Math.min(1,n*3.2))}let a=fi+(ws||s.ammo?0:Mo*.36);Ao.set(Math.sin(a)*Math.cos(Sr),Math.sin(Sr),Math.cos(a)*Math.cos(Sr));let o=-Math.cos(fi),l=Math.sin(fi),c=Zs.get(e.id),h=(c?.eye??1.64)+(e.mount?1.38:0)+0;bo=bo===null||Math.abs(bo-e.y)>4?e.y:xe(bo,e.y,1-Math.exp(-14*n));let u;if(ws&&e.hp>0)Ms.set(e.x+Math.sin(e.yaw)*.1,bo+(e.mount?2.05:h)+.03,e.z+Math.cos(e.yaw)*.1),u=xe(74,48,ga)+(e.sprint?4:0),Ne.near=.06;else{let f=Te==="talk"?.95:xe(e.mount?.2:xe(.52,.62,Mo),.62,ga),g=xe(e.mount?5.4:xe(3.1,2.9,Mo),1.45,ga);we.near.value=ws?.35:g,Ju+=(g-Ju)*Math.min(1,n*4),nd.set(e.x,bo+(e.mount?2.2:1.62-(e.crouch?.38:0)),e.z),lm.set(nd.x+o*f,nd.y,nd.z+l*f);let y=1;for(let m=1;m<=12;m++){let p=m/12;if(ma.copy(lm).addScaledVector(Ao,-Ju*p),ma.y<Ye.ground(ma.x,ma.z)+.28||Ye.inBox(ma.x,ma.y,ma.z,.25)){y=(m-1)/12;break}}id=y<id?y:xe(id,y,Math.min(1,n*4)),Ms.copy(lm).addScaledVector(Ao,-Ju*id),Ms.y=Math.max(Ms.y,Ye.ground(Ms.x,Ms.z)+.25),u=xe(60,44,ga)+(e.sprint?5:e.mount?at.horse.v*.7:0),Ne.near=.1}ai=Math.max(0,ai-n*2.4);let d=ai*ai*.09;Ms.x+=Math.sin(t*61)*d,Ms.y+=Math.sin(t*73)*d,Ne.position.copy(Ms),Ne.lookAt(bs.copy(Ms).add(Ao)),Ne.fov+=(u-Ne.fov)*Math.min(1,n*8),Ne.updateProjectionMatrix()}var id=1,rE=new On(.022,.03,.62,7).translate(0,.18,0),aE=new _n({color:"#4b3523",roughness:.9}),Dy=[];function oE(n,t,e,i){if(!(n.war&&n.hp>0&&we.night.value>.35&&n.id%3<2&&["gleaner","lancer"].includes(n.kind)&&t.r)){t.torch&&(t.torch.visible=!1);return}t.torch||t.g.add(t.torch=new Se(rE,aE)),t.torch.visible=!0,t.torch.position.copy(t.r.wp[t.r.b.ix.LHand??0]),t.torch.updateWorldMatrix(!0,!1),bs.set(0,.5,0).applyMatrix4(t.torch.matrixWorld),Dy.push({x:bs.x,y:bs.y-1,z:bs.z}),i<90&&Math.random()<e*60&&$n.add(bs.x,bs.y,bs.z,(Math.random()-.5)*.3,.9+Math.random()*.8,(Math.random()-.5)*.3,.07+Math.random()*.08,.26,[4,1.3,.22])}function lE(n,t){let e=at.p,i=new Set,s=gs(at);at.horse.graze=!e.mount,ld.update(at.horse,n,t);for(let[o,l]of pa)!at.f.some(c=>c.id===o)&&!at.carts.some(c=>c.id===o)&&(vn.remove(l.g),pa.delete(o));for(let o of at.f)if(o.horse&&Math.hypot(o.x-e.x,o.z-e.z)<150){let l=pa.get(o.id);l||(l=new Er(!1),pa.set(o.id,l),vn.add(l.g)),l.update(o.horse,n,t)}for(let[o,l]of Qu)at.carts.some(c=>c.id===o)||(vn.remove(l.g),Qu.delete(o));for(let o of at.carts){let l=Qu.get(o.id);if(l||(l=qx(o),Qu.set(o.id,l),vn.add(l.g)),l.update(o,Ye),o.horse){let c=pa.get(o.id);c||(c=new Er(!1),pa.set(o.id,c),vn.add(c.g)),c.update(o.horse,n,t)}}GT(at.gate.hp);for(let o of at.f){let l=Math.hypot(o.x-e.x,o.z-e.z);if(l>130&&!o.you)continue;i.add(o.id);let c=Zs.get(o.id);if(c&&(c.of!==o||o.you&&c.key!=="you"+at.armorLv)&&(vn.remove(c.g),c=null),c||(c=o.k.beast?new Er(!0):new Jl(o,at.armorLv),c.of=o,Zs.set(o.id,c),vn.add(c.g)),o.k.beast)c.update(o,n,t);else{oE(o,c,n,l);let h=Tn(o),u=o.you,d=u&&h.ammo&&(Pt.guard||o.act?.k==="draw");c.update(o,n,{t,far:Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z),ground:Ye.ground,seat:o.you?ld.seat:pa.get(o.id)?.seat,gaze:at.talk?.id===o.id&&Te==="talk"?Ne.position:null,talk:at.talk&&Te==="talk"?o.id===at.talk.id?1:u?2:0:0,fighting:u?s||Pt.atk||Pt.guard:o.aware,pitch:u?Sr:o.pitch??0,aim:d,fp:u&&ws&&Te!=="title"&&o.hp>0,look:u?Vt(dn(fi,o.yaw),-1,1)*(s?0:.8):l<6&&!o.aware&&o.side==="watch"?Vt(dn(Math.atan2(e.x-o.x,e.z-o.z),o.yaw),-1,1):0})}}for(let[o,l]of Zs)i.has(o)||(vn.remove(l.g),Zs.delete(o));for(;sm.length<at.shots.length;){let o=new Se(XT,YT);vn.add(o),sm.push(o)}sm.forEach((o,l)=>{let c=at.shots[l];o.visible=!!c&&!(c.stuck&&c.t>90),o.visible&&(o.position.set(c.x,c.y,c.z),o.lookAt(bs.set(c.x+c.vx,c.y+c.vy,c.z+c.vz)),o.translateZ(-.6))}),Ey.herbs.forEach((o,l)=>o.visible=Ye.herbs[l].on),im.chests.forEach((o,l)=>o.rotation.x+=((Ye.chests[l].open?-1.5:0)-o.rotation.x)*Math.min(1,n*4)),im.banners.forEach(o=>o.g.visible=o.id==="quay"||Ye.bells.find(l=>l.id===o.id)?.rung),$s&&($s.t+=n,im.bells[$s.i].rotation.z=Math.sin($s.t*3.3)*.5*Math.max(0,1-$s.t/13),$s.t>13&&($s=null));let r=[...Ye.fires,...Dy.splice(0)].map(o=>({f:o,d:Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z)})).sort((o,l)=>o.d-l.d);if(qT.forEach((o,l)=>{let c=r[l];o.position.set(c.f.x,c.f.y+1,c.f.z),o.intensity=c.d<70?(9+Math.sin(t*11+l)*1.3+Math.sin(t*23)*.9)*(.35+we.night.value):0}),r[0].d<40&&Math.random()<n*9&&$n.add(r[0].f.x+(Math.random()-.5)*.4,r[0].f.y+.7,r[0].f.z+(Math.random()-.5)*.4,(Math.random()-.5)*.5,1.2+Math.random(),(Math.random()-.5)*.5,.025,1.6,[4,1.3,.25]),r[0].d<60&&Math.random()<n*7&&$n.add(r[0].f.x,r[0].f.y+1.4,r[0].f.z,.25+Math.random()*.2,.7,.1,1.1,4,[.28,.27,.26],.09,-.05),at.clock%24>4)for(let o of iE)Math.random()<n*7&&Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z)<110&&$n.add(o.x+Math.random()*.2,o.y,o.z,.3+Math.random()*.15,.7+Math.random()*.3,.1,.5+Math.random()*.3,7,[.42,.42,.43].map(l=>l*(1-we.night.value*.85)),.16,-.01);if(xa&&(xa.t-=n)>0)for(let o=0;o<3;o++){let l=Math.random,c=xa.x+(l()-.5)*1.4,h=xa.z+(l()-.5)*2.2;$n.add(c,xa.y+.3+l()*.6,h,(l()-.5)*.4,1.6+l()*1.6,(l()-.5)*.4,.06+l()*.1,.9,[4,1.2,.2]),o&&$n.add(c,xa.y+1.8,h,.5+l()*.4,1.3+l(),(l()-.5)*.4,.5,4,[.05,.05,.05],.45)}let a=e.v;if(a>.4&&e.hp>0&&(om+=a*n/(e.mount?1.25:.62+a*.07),om>1)){om=0;let o=e.y<-.1?"water":e.y>Ye.height(e.x,e.z)+.3||Ye.roadDist(e.x,e.z)<2?"stone":"";e.mount?(Je.hoof(),a>6&&$n.burst(3,e.x,e.y+.1,e.z,.8,.3,.9,[.3,.25,.18],.18,.3)):e.crouch||Je.step(a>4,o),o==="water"&&$n.burst(8,e.x,0,e.z,1.4,.05,.4,[.6,.65,.65],.7)}we.night.value>.5&&Sy!=="shard"&&Math.random()<n*7?$n.add(e.x+(Math.random()-.5)*26,e.y+.5+Math.random()*1.6,e.z+(Math.random()-.5)*26,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,.05,3.5,[1.6,2.3,.5]):we.night.value<.3&&Math.random()<n*8&&$n.add(e.x+(Math.random()-.5)*22,e.y+Math.random()*4,e.z+(Math.random()-.5)*22,.35,.02,.15,.022,5,[1.1,1,.75],.55),$n.step(n)}var wo=new k,cE=new zt(.55,.03,.01),wy=performance.now();function Ny(n){requestAnimationFrame(Ny);let t=n-wy,e=Math.min(200,t);wy=n,(!document.hidden&&t<400&&!Ts.has("still")&&ns.frame(e)||Ay!==ns.level)&&cd();let i=Math.min(.05,e/1e3);i<=0||ky(i,e/1e3)}function ky(n,t){we.time.value+=n;let e=we.time.value,i=at.p,s=$T(n);if(Pt.ax*=.9,Pt.ay*=.9,Te==="play"||Te==="talk"||Te==="dead"){let h=T=>ic.has(T)?1:0,u=h("KeyD")+h("ArrowRight")-h("KeyA")-h("ArrowLeft")+Pt.sx+(s?.x??0),d=h("KeyW")+h("ArrowUp")-h("KeyS")-h("ArrowDown")-Pt.sy-(s?.y??0),f=Math.sin(fi),g=Math.cos(fi),y=Tn(i),m=Pt.atk||!!s?.atk,p=Pt.guard||!!s?.guard,v=gs(at),M=h("ShiftLeft")||h("ShiftRight")||Pt.far||s?.run,_={mx:d*f-u*g,mz:d*g+u*f,yaw:fi,pitch:Sr+(y.ammo==="arrows"?.022:.012),dir:Pt.dir,atk:m,guard:p,run:M,crouch:Pt.crouch,face:ws||v&&!M||m||p,use:Pt.use,heal:Pt.heal,hone:Pt.hone,dodge:Pt.dodge,horse:Pt.horse,swap:Pt.swap};M&&Pt.crouch&&(Pt.crouch=!1);for(let T of["use","heal","hone","dodge","horse"])Pt[T]=!1;Pt.swap=null,ad>0&&(ad-=n,n*=.12),Ku+=n;let S=0;for(;Ku>=1/60&&S++<4;)Ku-=1/60,hp(at,_,1/60),_.use=_.heal=_.hone=_.dodge=_.horse=!1,_.swap=null;if(S===0&&(_.use||_.heal||_.hone||_.dodge||_.horse||_.swap))for(let T of["use","heal","hone","dodge","horse","swap"])Pt[T]=_[T];S>4&&(Ku=0),nE(),Py(),i.hp<=0&&at.over&&at.time-at.over>1.1&&Te!=="dead"&&En("dead"),e-vy>20&&!v&&(vy=e,rc())}else if(Te==="title"){at.clock+=n/60;for(let h of at.f)h.v=0}rd-=n,rd<0&&(rd=70+Math.random()*120,od=Math.random()<.28?.5+Math.random()*.5:0),To+=Vt(od-To,-n*.05,n*.05),we.wet.value=To,we.wind.value=.8+To*.9,Te!=="book"&&Te!=="pause"&&lE(n,e),sE(t>.2?.016:Math.min(.05,t),e);let r=Ne.position;ya.uC.value.copy(r).addScaledVector(Ao.set(0,0,-1).applyQuaternion(Ne.quaternion).setY(0).normalize(),30),ya.uN.value.copy(r).addScaledVector(Ao,8),Ey.near(r.x,r.z,[34,44,58,70,84][ns.level]),ya.uF.value.set(i.x,i.z,0,0);let a=Nl(r.x,r.z);Yn.update(at.clock,Te==="title"?bs.set(ms.x-8,3,0):i,r,a,n);let o=HT.material.uniforms;o.sunD.value.copy(Yn.dir),o.sunC.value.copy(Yn.u.sunC.value),o.sky.value.copy(Yn.u.top.value),o.hor.value.copy(Yn.u.hor.value),(Te==="play"||Te==="talk")&&jT(),sd=Math.max(0,sd-t*1.8),Math.floor(e*4)!==Math.floor((e-n)*4)&&my({region:a,fight:Te!=="title"&&gs(at)?1:0,night:we.night.value>.5,rain:To,high:Vt((r.y-14)/35),ride:i.mount?at.horse.v/12:0,water:1-he(8,60,Math.abs(r.x-Li(r.z))),fire:1-he(2,14,Math.min(...Ye.fires.map(h=>Math.hypot(h.x-r.x,h.z-r.z))))}),Ne.updateMatrixWorld(),wo.copy(Yn.dir).multiplyScalar(500).add(r).project(Ne);let l=wo.z<1&&Math.abs(wo.x)<1.5&&Math.abs(wo.y)<1.5&&Yn.dir.y>-.05,c=Te==="play"&&i.hp>0?Vt(.45-i.hp/i.max)*(.9+Math.sin(e*5)*.25):0;fm.render(vn,Ne,{time:e,dens:Yn.dens,low:Yn.low,fogC:Yn.fog,sunCol:Yn.col,sunD:Yn.dir,sun:[wo.x*.5+.5,wo.y*.5+.5],sunOn:l?1:0,sunVis:0,flash:Math.max(sd,c),ca:.003,fade:1,sat:i.hp>0?.94:.4,tint:cE})}ZT();requestAnimationFrame(Ny);Ts.has("dev")&&(window.OW={X:Pu,scene:vn,people:Zs,horse:ld,Person:Jl,Beast:Er,DEV:Eo,get S(){return at},W:Ye,G:up,cam:Ne,tuner:ns,sky:Yn,M:Pt,step:ky,begin:um,setMode:En,set yaw(n){fi=n},set pitch(n){Sr=n},set fp(n){ws=n},info:()=>is.info.render,post:fm});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
