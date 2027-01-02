var Wy=Object.defineProperty;var Im=(n,t)=>{for(var e in t)Wy(n,e,{get:t[e],enumerable:!0})};var b0=0,lf=1,w0=2;var Xr=1,T0=2,Za=3,cr=0,Nn=1,ln=2,Yr=0,Ja=1,Ml=2,cf=3,hf=4,E0=5;var $r=100,A0=101,S0=102,R0=103,C0=104,I0=200,P0=201,L0=202,D0=203,uf=204,df=205,N0=206,k0=207,U0=208,F0=209,z0=210,O0=211,B0=212,H0=213,G0=214,qc=0,Xc=1,Yc=2,ka=3,$c=4,Zc=5,Jc=6,Kc=7,Ih=0,V0=1,W0=2,Ri=0,ff=1,pf=2,mf=3,gf=4,xf=5,yf=6,vf=7,$d="attached",Ph="detached",_f=300,Os=301,hr=302,bl=303,wl=304,Ns=1e3,cs=1001,Qc=1002,un=1003,Lh=1004;var Mf=1005;var gn=1006,q0=1007;var Ki=1008;var Gn=1009,bf=1010,wf=1011,Ka=1012,Dh=1013,Qi=1014,kn=1015,ci=1016,Nh=1017,kh=1018,Zr=1020,Tf=35902,Ef=35899,Af=1021,Sf=1022,Ci=1023,us=1026,fs=1027,Qa=1028,Uh=1029,ur=1030,Fh=1031;var zh=1033,Tl=33776,El=33777,Al=33778,Sl=33779,Oh=35840,Bh=35841,Hh=35842,Gh=35843,Vh=36196,Wh=37492,qh=37496,Xh=37488,Yh=37489,Rl=37490,$h=37491,Zh=37808,Jh=37809,Kh=37810,Qh=37811,jh=37812,tu=37813,eu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,du=36283,fu=36284,Cl=36285,pu=36286;var Wo=2300,jc=2301,Vc=2302,Zd=2303,Jd=2400,Kd=2401,Qd=2402;var X0=3200;var Il=0,Y0=1,Ii="",Tn="srgb",Fr="srgb-linear",qo="linear",Xe="srgb";var Wc=7680;var $0=519,Z0=512,J0=513,K0=514,Rf=515,Q0=516,j0=517,Cf=518,If=519,tg=35044;var Pf="300 es",Si=2e3,Ua=2001;function qy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Xy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xy.Float16Array=Float16Array);function Yy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eg(){let n=Xo("canvas");return n.style.display="block",n}var Pm={},Fa=null;function Lf(...n){let t="THREE."+n.shift();Fa?Fa("log",t,...n):console.log(t,...n)}function ng(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=ng(n);let t="THREE."+n.shift();if(Fa)Fa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=ng(n);let t="THREE."+n.shift();if(Fa)Fa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hs(...n){let t=n.join(" ");t in Pm||(Pm[t]=!0,Jt(...n))}function ig(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var sg={[qc]:qc,[Yc]:Jc,[$c]:$c,[ka]:Zc,[Xc]:Xc,[Jc]:Yc,[Kc]:Kc,[Zc]:ka},ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,th=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function $y(n,t){return(n%t+t)%t}function vd(n,t,e){return(1-e)*n+e*t}function mu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zy(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jy(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*y;p<0&&(d=-d,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _d.copy(this).projectOnVector(t),this.sub(_d)}reflect(t){return this.sub(_d.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_d=new k,Lm=new on,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],p=s[3],m=s[6],v=s[1],_=s[4],M=s[7],S=s[2],w=s[5],x=s[8];return r[0]=a*y+o*v+l*S,r[3]=a*p+o*_+l*w,r[6]=a*m+o*M+l*x,r[1]=c*y+h*v+u*S,r[4]=c*p+h*_+u*w,r[7]=c*m+h*M+u*x,r[2]=d*y+f*v+g*S,r[5]=d*p+f*_+g*w,r[8]=d*m+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Md.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Md.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Md.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Md=new ue,Dm=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ky(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=Na(s.r),s.g=Na(s.g),s.b=Na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:t,whitePoint:i,transfer:qo,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var De=Ky();function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _a,eh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_a===void 0&&(_a=Xo("canvas")),_a.width=t.width,_a.height=t.height;let s=_a.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_a}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qy=0,za=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bd(s[a].image)):r.push(bd(s[a]))}else r=bd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var jy=0,wd=new k,On=class n extends ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=gn,a=Ki,o=Ci,l=Gn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Jr(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wd).x}get height(){return this.source.getSize(wd).y}get depth(){return this.source.getSize(wd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=_f;On.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,S=(m+1)/2,w=(h+d)/4,x=(u+y)/4,E=(g+p)/4;return _>M&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=x/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new za(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends nh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zr=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ma.setFromMatrixColumn(t,0).length(),r=1/Ma.setFromMatrixColumn(t,1).length(),a=1/Ma.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tv,t,ev)}lookAt(t,e,i){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Qs.crossVectors(i,yi),Qs.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Qs.crossVectors(i,yi)),Qs.normalize(),hc.crossVectors(yi,Qs),s[0]=Qs.x,s[4]=hc.x,s[8]=yi.x,s[1]=Qs.y,s[5]=hc.y,s[9]=yi.y,s[2]=Qs.z,s[6]=hc.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],p=i[10],m=i[14],v=i[3],_=i[7],M=i[11],S=i[15],w=s[0],x=s[4],E=s[8],b=s[12],T=s[1],C=s[5],I=s[9],P=s[13],N=s[2],F=s[6],V=s[10],O=s[14],Z=s[3],q=s[7],D=s[11],z=s[15];return r[0]=a*w+o*T+l*N+c*Z,r[4]=a*x+o*C+l*F+c*q,r[8]=a*E+o*I+l*V+c*D,r[12]=a*b+o*P+l*O+c*z,r[1]=h*w+u*T+d*N+f*Z,r[5]=h*x+u*C+d*F+f*q,r[9]=h*E+u*I+d*V+f*D,r[13]=h*b+u*P+d*O+f*z,r[2]=g*w+y*T+p*N+m*Z,r[6]=g*x+y*C+p*F+m*q,r[10]=g*E+y*I+p*V+m*D,r[14]=g*b+y*P+p*O+m*z,r[3]=v*w+_*T+M*N+S*Z,r[7]=v*x+_*C+M*F+S*q,r[11]=v*E+_*I+M*V+S*D,r[15]=v*b+_*P+M*O+S*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,_=o*f-c*u,M=o*d-l*u,S=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return e*(y*v-p*_+m*M)-i*(g*v-p*S+m*w)+s*(g*_-y*S+m*x)-r*(g*M-y*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],v=e*o-i*a,_=e*l-s*a,M=e*c-r*a,S=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=h*y-u*g,b=h*p-d*g,T=h*m-f*g,C=u*p-d*y,I=u*m-f*y,P=d*m-f*p,N=v*P-_*I+M*C+S*T-w*b+x*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(o*P-l*I+c*C)*F,t[1]=(s*I-i*P-r*C)*F,t[2]=(y*x-p*w+m*S)*F,t[3]=(d*w-u*x-f*S)*F,t[4]=(l*T-a*P-c*b)*F,t[5]=(e*P-s*T+r*b)*F,t[6]=(p*M-g*x-m*_)*F,t[7]=(h*x-d*M+f*_)*F,t[8]=(a*I-o*T+c*E)*F,t[9]=(i*T-e*I-r*E)*F,t[10]=(g*w-y*M+m*v)*F,t[11]=(u*M-h*w-f*v)*F,t[12]=(o*b-a*C-l*E)*F,t[13]=(e*C-i*b+s*E)*F,t[14]=(y*_-g*S-p*v)*F,t[15]=(h*S-u*_+d*v)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,p=a*u,m=o*u,v=l*c,_=l*h,M=l*u,S=i.x,w=i.y,x=i.z;return s[0]=(1-(y+m))*S,s[1]=(f+M)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+_)*x,s[9]=(p-v)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ma.set(s[0],s[1],s[2]).length(),o=Ma.set(s[4],s[5],s[6]).length(),l=Ma.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,h=1/o,u=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,e.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ua)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Si)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ua)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ma=new k,Gi=new ne,tv=new k(0,0,0),ev=new k(1,1,1),Qs=new k,hc=new k,yi=new k,km=new ne,Um=new on,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return km.makeRotationFromQuaternion(t),this.setFromRotationMatrix(km,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Um.setFromEuler(this),this.setFromQuaternion(Um,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nv=0,Fm=new k,ba=new on,Ss=new ne,uc=new k,Lo=new k,iv=new k,sv=new on,zm=new k(1,0,0),Om=new k(0,1,0),Bm=new k(0,0,1),Hm={type:"added"},rv={type:"removed"},wa={type:"childadded",child:null},Td={type:"childremoved",child:null},Ed=!0,Ad=!0,Bn=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new jn,i=new on,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new ue}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Ed,this.matrixWorldAutoUpdate=Ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.multiply(ba),this}rotateOnWorldAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.premultiply(ba),this}rotateX(t){return this.rotateOnAxis(zm,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Fm.copy(t).applyQuaternion(this.quaternion),this.position.add(Fm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zm,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uc.copy(t):uc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Lo,uc,this.up):Ss.lookAt(uc,Lo,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(Ss),this.quaternion.premultiply(ba.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hm),wa.child=t,this.dispatchEvent(wa),wa.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rv),Td.child=t,this.dispatchEvent(Td),Td.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hm),wa.child=t,this.dispatchEvent(wa),wa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,iv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,sv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad=t}};Bn.DEFAULT_UP=new k(0,1,0);var pi=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(av)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Sd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=$y(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Sd(a,r,t+1/3),this.g=Sd(a,r,t),this.b=Sd(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=rg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return De.workingToColorSpace(Kn.copy(this),t),Math.round(we(Kn.r*255,0,255))*65536+Math.round(we(Kn.g*255,0,255))*256+Math.round(we(Kn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Kn.copy(this),e);let i=Kn.r,s=Kn.g,r=Kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Tn){De.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,i=Kn.g,s=Kn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Pr),Vi.s===0&&(Vi.h=Pr.h),Pr.s===0&&(Pr.h=Vi.h);let i=vd(Vi.h,Pr.h,e),s=vd(Vi.s,Pr.s,e),r=vd(Vi.l,Pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Bt;Bt.NAMES=rg;var ks=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new k,Rs=new k,Rd=new k,Cs=new k,Ta=new k,Ea=new k,Gm=new k,Cd=new k,Id=new k,Pd=new k,Ld=new Ce,Dd=new Ce,Nd=new Ce,$o=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wi.subVectors(s,e),Rs.subVectors(i,e),Rd.subVectors(t,e);let a=Wi.dot(Wi),o=Wi.dot(Rs),l=Wi.dot(Rd),c=Rs.dot(Rs),h=Rs.dot(Rd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cs.x),l.addScaledVector(a,Cs.y),l.addScaledVector(o,Cs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ld.setScalar(0),Dd.setScalar(0),Nd.setScalar(0),Ld.fromBufferAttribute(t,e),Dd.fromBufferAttribute(t,i),Nd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ld,r.x),a.addScaledVector(Dd,r.y),a.addScaledVector(Nd,r.z),a}static isFrontFacing(t,e,i,s){return Wi.subVectors(i,e),Rs.subVectors(t,e),Wi.cross(Rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Wi.cross(Rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,i),Ea.subVectors(r,i),Cd.subVectors(t,i);let l=Ta.dot(Cd),c=Ea.dot(Cd);if(l<=0&&c<=0)return e.copy(i);Id.subVectors(t,s);let h=Ta.dot(Id),u=Ea.dot(Id);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ta,a);Pd.subVectors(t,r);let f=Ta.dot(Pd),g=Ea.dot(Pd);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ea,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Gm.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Gm,o);let m=1/(p+y+d);return a=y*m,o=d*m,e.copy(i).addScaledVector(Ta,a).addScaledVector(Ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),fc.subVectors(this.max,Do),Aa.subVectors(t.a,Do),Sa.subVectors(t.b,Do),Ra.subVectors(t.c,Do),!kd(ov,Aa,Sa,Ra,fc)))return!1;js.subVectors(Sa,Aa),tr.subVectors(Ra,Sa),Lr.subVectors(Aa,Ra);let e=[0,-js.z,js.y,0,-tr.z,tr.y,0,-Lr.z,Lr.y,js.z,0,-js.x,tr.z,0,-tr.x,Lr.z,0,-Lr.x,-js.y,js.x,0,-tr.y,tr.x,0,-Lr.y,Lr.x,0];return kd(e,Aa,Sa,Ra,fc)?(pc.crossVectors(js,tr),e=[pc.x,pc.y,pc.z],kd(e,Aa,Sa,Ra,fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Is=[new k,new k,new k,new k,new k,new k,new k,new k],qi=new k,dc=new Yi,Aa=new k,Sa=new k,Ra=new k,js=new k,tr=new k,Lr=new k,Do=new k,fc=new k,pc=new k,Dr=new k,ov=[1,0,0,0,1,0,0,0,1];function kd(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Dr.fromArray(n,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=t.dot(Dr),c=e.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wn=new k,mc=new mt,lv=0,fe=class extends ds{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tg,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Df(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jy(t,this.array)}};var Ba=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},cv=new Yi,No=new k,Ud=new k,ti=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Ud)),this.expandByPoint(No.copy(t.center).sub(Ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hv=0,Ai=new ne,Fd=new Bn,Ca=new k,vi=new Yi,ko=new Yi,os=new k,gc=new k,xc=new k,ke=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qy(t)?Ha:Ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Fd.lookAt(t),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,vi.min),xc.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(xc)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ko.setFromBufferAttribute(o),this.morphTargetsRelative?(gc.addVectors(vi.min,ko.min),xc.addVectors(vi.max,ko.max),vi.expandByPoint(gc),vi.expandByPoint(xc)):(vi.expandByPoint(ko.min),vi.expandByPoint(ko.max))}vi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)os.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(os));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)os.fromBufferAttribute(o,c),l&&(Ca.fromBufferAttribute(t,c),os.add(Ca)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new k,l[b]=new k;let h=new k,u=new k,d=new k,f=new mt,g=new mt,y=new mt,p=new k,m=new k;function v(b,T,C){c[b]=c[T]=c[C]=1,h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(I),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(I),o[b].add(p),o[T].add(p),o[C].add(p),l[b].add(m),l[T].add(m),l[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let b=0,T=_.length;b<T;++b){let C=_[b],I=C.start,P=C.count;for(let N=I,F=Math.min(t.count,I+P);N<F;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new k,S=new k,w=new k,x=new k;function E(b){w.fromBufferAttribute(s,b),x.copy(w);let T=o[b];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),S.crossVectors(x,T);let I=S.dot(l[b])<0?-1:1;a.setXYZW(b,M.x,M.y,M.z,I)}for(let b=0,T=i.count;b<T;++b)c[b]&&E(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)os.fromBufferAttribute(t,e),os.normalize(),t.setXYZ(e,os.x,os.y,os.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new fe(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zd=new k,uv=new k,dv=new ue,Xi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zd.subVectors(i,e).cross(uv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(zd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dv.getNormalMatrix(t),s=this.coplanarPoint(zd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fv=0,$i=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ja,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uf,this.blendDst=df,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ps=new k,Od=new k,yc=new k,vc=new k,Or=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ps.copy(this.origin).addScaledVector(this.direction,e),Ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Od.copy(t).add(e).multiplyScalar(.5),yc.copy(e).sub(t).normalize(),vc.copy(this.origin).sub(Od);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yc),o=vc.dot(this.direction),l=-vc.dot(yc),c=vc.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Od).addScaledVector(yc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ps.subVectors(t.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ps)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,_=i.z-a.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(h),x,E,b,T,C,I,P,N,F,V,O,Z;if(M>=S&&M>=w?(b=l,I=u,F=g,Z=m,l>=0?(x=c,E=h,T=d,C=f,P=y,N=p,V=v,O=_):(x=h,E=c,T=f,C=d,P=p,N=y,V=_,O=v)):S>=w?(b=c,I=d,F=y,Z=v,c>=0?(x=h,E=l,T=f,C=u,P=p,N=g,V=_,O=m):(x=l,E=h,T=u,C=f,P=g,N=p,V=m,O=_)):(b=h,I=f,F=p,Z=_,h>=0?(x=l,E=c,T=u,C=d,P=g,N=y,V=m,O=v):(x=c,E=l,T=d,C=u,P=y,N=g,V=v,O=m)),b===0)return null;let q=x/b,D=E/b,z=1/b,W=T-q*I,ht=C-D*I,G=P-q*F,K=N-D*F,et=V-q*Z,lt=O-D*Z,st=et*K-lt*G,xt=W*lt-ht*et,Ut=G*ht-K*W;if(s){if(st<0||xt<0||Ut<0)return null}else if((st<0||xt<0||Ut<0)&&(st>0||xt>0||Ut>0))return null;let Tt=st+xt+Ut;if(Tt===0)return null;let Rt=z*(st*I+xt*F+Ut*Z);return(Tt>0?Rt<0:Rt>0)?null:this.at(Rt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ga=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vm=new ne,Nr=new Or,_c=new ti,Wm=new k,Mc=new k,bc=new k,wc=new k,qm=new k,Xm=new k,Ym=new k,Tc=new mt,Ec=new mt,Ac=new mt,Bd=new Ce,Sc=new Ce,$m=new k,Rc=new k,Ee=class extends Bn{constructor(t=new ke,e=new Ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Sc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Bd.fromBufferAttribute(a[c],e),o?Sc.addScaledVector(Bd,u):Sc.addScaledVector(Bd.sub(i),u))}i.add(Sc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),Nr.copy(t.ray).recast(t.near),!(_c.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(_c,Wm)===null||Nr.origin.distanceToSquared(Wm)>(t.far-t.near)**2))&&(Vm.copy(r).invert(),Nr.copy(t.ray).applyMatrix4(Vm),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,S=_;M<S;M+=3){let w=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Cc(this,m,t,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=o.getX(p),_=o.getX(p+1),M=o.getX(p+2);s=Cc(this,a,t,i,c,h,u,v,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,S=_;M<S;M+=3){let w=M,x=M+1,E=M+2;s=Cc(this,m,t,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=p,_=p+1,M=p+2;s=Cc(this,a,t,i,c,h,u,v,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pv(n,t,e,i,s,r,a,o){let l;if(t.side===Nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===cr,o),l===null)return null;Rc.copy(o),Rc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rc);return c<e.near||c>e.far?null:{distance:c,point:Rc.clone(),object:n}}function Cc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Mc),n.getVertexAttribute("position",l,bc),n.getVertexAttribute("position",c,wc);let h=pv(n,t,e,i,Mc,bc,wc,$m);if(h){let u=new k;$o.getBarycoord($m,Mc,bc,wc,u),s&&(n.getVertexAttribute("uv",o,Tc),n.getVertexAttribute("uv",l,Ec),n.getVertexAttribute("uv",c,Ac),h.uv=new mt().addScaledVector(Tc,u.x).addScaledVector(Ec,u.y).addScaledVector(Ac,u.z)),r&&(n.getVertexAttribute("uv1",o,Tc),n.getVertexAttribute("uv1",l,Ec),n.getVertexAttribute("uv1",c,Ac),h.uv1=new mt().addScaledVector(Tc,u.x).addScaledVector(Ec,u.y).addScaledVector(Ac,u.z)),a&&(n.getVertexAttribute("normal",o,qm),n.getVertexAttribute("normal",l,Xm),n.getVertexAttribute("normal",c,Ym),h.normal=new k().addScaledVector(qm,u.x).addScaledVector(Xm,u.y).addScaledVector(Ym,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};$o.getNormal(Mc,bc,wc,d.normal),h.face=d,h.barycoord=u}return h}var Uo=new Ce,Zm=new Ce,Jm=new Ce,Km=new Ce,Fo=new Ce,Ic=new k,Hd=new ti,Qm=new ne,Gd=new Or,Zo=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$d,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ic),this.boundingBox.expandByPoint(Ic)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ic),this.boundingSphere.expandByPoint(Ic)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hd.copy(this.boundingSphere),Hd.applyMatrix4(s),t.ray.intersectsSphere(Hd)!==!1&&(Qm.copy(s).invert(),Gd.copy(t.ray).applyMatrix4(Qm),!(this.boundingBox!==null&&Gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Fo.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Fo),i.x=Fo.x,i.y=Fo.y,i.z=Fo.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ph?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zm.fromBufferAttribute(s.attributes.skinIndex,t),Jm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Uo.copy(e),e.set(0,0,0,0)):(Uo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jm.getComponent(r);if(a!==0){let o=Zm.getComponent(r);Km.copy(Uo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Km,a)}}return e.isVector4&&(e.w=Uo.w),e.applyMatrix4(this.bindMatrixInverse)}},Va=class extends Bn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zi=class extends On{constructor(t=null,e=1,i=1,s,r,a,o,l,c=un,h=un,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jm=new ne,mv=new ne,Jo=class n{constructor(t=[],e=[]){this.uuid=Jr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ne;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:mv;jm.multiplyMatrices(o,e[r]),jm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Zi(e,t,t,Ci,kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Jt("Skeleton: No bone found with UUID:",r),a=new Va),this.bones.push(a),this.boneInverses.push(new ne().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},nr=class extends fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ia=new ne,t0=new ne,Pc=[],e0=new Yi,gv=new ne,zo=new Ee,Oo=new ti,Br=class extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ia),e0.copy(t.boundingBox).applyMatrix4(Ia),this.boundingBox.union(e0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ia),Oo.copy(t.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),t.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ia),t0.multiplyMatrices(i,Ia),zo.matrixWorld=t0,zo.raycast(t,Pc);for(let a=0,o=Pc.length;a<o;a++){let l=Pc[a];l.instanceId=r,l.object=this,e.push(l)}Pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,Qa,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new ti,xv=new mt(.5,.5),Lc=new k,ir=class{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-g,S-v).normalize(),s[1].setComponents(c+a,f+h,m+g,S+v).normalize(),s[2].setComponents(c+o,f+u,m+y,S+_).normalize(),s[3].setComponents(c-o,f-u,m-y,S-_).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,S-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,S-M).normalize(),e===Si)s[5].setComponents(c+l,f+d,m+p,S+M).normalize();else if(e===Ua)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=xv.distanceTo(t.center);return kr.radius=.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lc.x=s.normal.x>0?t.max.x:t.min.x,Lc.y=s.normal.y>0?t.max.y:t.min.y,Lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n0=new ne,sh=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];n0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ir),i[s].setFromProjectionMatrix(n0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ir),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var rh=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ah=new k,oh=new k,i0=new ne,Bo=new Or,Dc=new ti,Vd=new k,s0=new k,lh=class extends Bn{constructor(t=new ke,e=new rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ah.fromBufferAttribute(e,s-1),oh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ah.distanceTo(oh);t.setAttribute("lineDistance",new he(i,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;i0.copy(s).invert(),Bo.copy(t.ray).applyMatrix4(i0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),v=h.getX(y+1),_=Nc(this,t,Bo,l,m,v,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Nc(this,t,Bo,l,y,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=Nc(this,t,Bo,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Nc(this,t,Bo,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ah.fromBufferAttribute(o,s),oh.fromBufferAttribute(o,r),e.distanceSqToSegment(ah,oh,Vd,s0)>i)return;Vd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vd);if(!(c<t.near||c>t.far))return{distance:c,point:s0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var r0=new k,a0=new k,Ko=class extends lh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)r0.fromBufferAttribute(e,s),a0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+r0.distanceTo(a0);t.setAttribute("lineDistance",new he(i,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ch=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},o0=new ne,jd=new Or,kc=new ti,Uc=new k,Qo=class extends Bn{constructor(t=new ke,e=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,t.ray.intersectsSphere(kc)===!1)return;o0.copy(s).invert(),jd.copy(t.ray).applyMatrix4(o0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);Uc.fromBufferAttribute(u,p),l0(Uc,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)Uc.fromBufferAttribute(u,g),l0(Uc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function l0(n,t,e,i,s,r,a){let o=jd.distanceSqToPoint(n);if(o<e){let l=new k;jd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends On{constructor(t=[],e=Os,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends On{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends On{constructor(t,e,i=Qi,s,r,a,o=un,l=un,c,h=us,u=1){if(h!==us&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},el=class extends Ji{constructor(t,e=Qi,i=Os,s,r,a=un,o=un,l,c=us){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nl=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(y,p,m,v,_,M,S,w,x,E,b){let T=M/x,C=S/E,I=M/2,P=S/2,N=w/2,F=x+1,V=E+1,O=0,Z=0,q=new k;for(let D=0;D<V;D++){let z=D*C-P;for(let W=0;W<F;W++){let ht=W*T-I;q[y]=ht*v,q[p]=z*_,q[m]=N,c.push(q.x,q.y,q.z),q[y]=0,q[p]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(W/x),u.push(1-D/E),O+=1}}for(let D=0;D<E;D++)for(let z=0;z<x;z++){let W=d+z+F*D,ht=d+z+F*(D+1),G=d+(z+1)+F*(D+1),K=d+(z+1)+F*D;l.push(W,ht,K),l.push(ht,G,K),Z+=6}o.addGroup(f,Z,b),f+=Z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hn=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=i/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function v(){let M=new k,S=new k,w=0,x=(e-t)/i;for(let E=0;E<=r;E++){let b=[],T=E/r,C=T*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,N=P*l+o,F=Math.sin(N),V=Math.cos(N);S.x=C*F,S.y=-T*i+p,S.z=C*V,u.push(S.x,S.y,S.z),M.set(F,x,V).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-T),b.push(g++)}y.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let T=y[b][E],C=y[b+1][E],I=y[b+1][E+1],P=y[b][E+1];(t>0||b!==0)&&(h.push(T,C,P),w+=3),(e>0||b!==r-1)&&(h.push(C,I,P),w+=3)}c.addGroup(m,w,0),m+=w}function _(M){let S=g,w=new mt,x=new k,E=0,b=M===!0?t:e,T=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let N=I/s*l+o,F=Math.cos(N),V=Math.sin(N);x.x=b*V,x.y=p*T,x.z=b*F,u.push(x.x,x.y,x.z),d.push(0,T,0),w.x=F*.5+.5,w.y=V*.5*T+.5,f.push(w.x,w.y),g++}for(let I=0;I<s;I++){let P=S+I,N=C+I;M===!0?h.push(N,N+1,P):h.push(N+1,N,P),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sr=class n extends Hn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hh=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,M=new k,S=new k;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],M),f(e[w+2],S),l(_,M,S,v)}function l(v,_,M,S){let w=S+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let b=v.clone().lerp(M,E/w),T=_.clone().lerp(M,E/w),C=w-E;for(let I=0;I<=C;I++)I===0&&E===w?x[E][I]=b:x[E][I]=b.clone().lerp(T,I/C)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){let T=Math.floor(b/2);b%2===0?(d(x[E][T+1]),d(x[E+1][T]),d(x[E][T])):(d(x[E][T+1]),d(x[E+1][T+1]),d(x[E+1][T]))}}function c(v){let _=new k;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(M,1-S)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],M=a[v+2],S=a[v+4],w=Math.max(_,M,S),x=Math.min(_,M,S);w>.9&&x<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let v=new k,_=new k,M=new k,S=new k,w=new mt,x=new mt,E=new mt;for(let b=0,T=0;b<r.length;b+=9,T+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),w.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),S.copy(v).add(_).add(M).divideScalar(3);let C=p(S);y(w,T+0,v,C),y(x,T+2,_,C),y(E,T+4,M,C)}}function y(v,_,M,S){S<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new ne;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(we(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends Wa{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var c0=new k,h0=new k,Wd=new Nf,qd=new Nf,Xd=new Nf,Us=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(h0.subVectors(s[0],s[1]).add(s[0]),c=h0);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(c0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=c0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Wd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,p),qd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,p),Xd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Wd.calc(l),qd.calc(l),Xd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function u0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function yv(n,t){let e=1-n;return e*e*t}function vv(n,t){return 2*(1-n)*n*t}function _v(n,t){return n*n*t}function Go(n,t,e,i){return yv(n,t)+vv(n,e)+_v(n,i)}function Mv(n,t){let e=1-n;return e*e*e*t}function bv(n,t){let e=1-n;return 3*e*e*n*t}function wv(n,t){return 3*(1-n)*n*n*t}function Tv(n,t){return n*n*n*t}function Vo(n,t,e,i,s){return Mv(n,t)+bv(n,e)+wv(n,i)+Tv(n,s)}var il=class extends _i{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vo(t,s.x,r.x,a.x,o.x),Vo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends _i{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vo(t,s.x,r.x,a.x,o.x),Vo(t,s.y,r.y,a.y,o.y),Vo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends _i{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends _i{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends _i{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Go(t,s.x,r.x,a.x),Go(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends _i{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Go(t,s.x,r.x,a.x),Go(t,s.y,r.y,a.y),Go(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(u0(o,l.x,c.x,h.x,u.x),u0(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:Us,CubicBezierCurve:il,CubicBezierCurve3:dh,EllipseCurve:Wa,LineCurve:sl,LineCurve3:fh,QuadraticBezierCurve:rl,QuadraticBezierCurve3:al,SplineCurve:Hr}),mh=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ol=class extends mh{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sl(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new rl(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new il(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Hr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Wa(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fs=class extends ol{constructor(t){super(t),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ol().fromJSON(s))}return this}};function Ev(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ag(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Iv(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ll(r,a,e,o,l,c,0),a}function ag(n,t,e,i,s){let r;if(s===Hv(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=d0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=d0(a/i|0,n[a],n[a+1],r);return r&&qa(r,r.next)&&(hl(r),r=r.next),r}function Gr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qa(e,e.next)||hn(e.prev,e,e.next)===0)){if(hl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ll(n,t,e,i,s,r,a){if(!n)return;!a&&r&&kv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sv(n,i,s,r):Av(n)){t.push(l.i,n.i,c.i),hl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rv(Gr(n),t),ll(n,t,e,i,s,r,2)):a===2&&Cv(n,t,e,i,s,r):ll(Gr(n),t,e,i,s,r,1);break}}}function Av(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ho(s,o,r,l,a,c,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sv(n,t,e,i){let s=n.prev,r=n,a=n.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),m=tf(f,g,t,e,i),v=tf(y,p,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=m&&M&&M.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ho(o,h,l,u,c,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Ho(o,h,l,u,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ho(o,h,l,u,c,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Ho(o,h,l,u,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qa(i,s)&&lg(i,e,e.next,s)&&cl(i,s)&&cl(s,i)&&(t.push(i.i,e.i,s.i),hl(e),hl(e.next),e=n=s),e=e.next}while(e!==n);return Gr(e)}function Cv(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zv(a,o)){let l=cg(a,o);a=Gr(a,a.next),l=Gr(l,l.next),ll(a,t,e,i,s,r,0),ll(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Iv(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ag(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fv(c))}s.sort(Pv);for(let r=0;r<s.length;r++)e=Lv(s[r],e);return e}function Pv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lv(n,t){let e=Dv(n,t);if(!e)return t;let i=cg(e,n);return Gr(i,i.next),Gr(e,e.next)}function Dv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(qa(n,e))return e;do{if(qa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&og(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);cl(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Nv(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Nv(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function kv(n,t,e,i){let s=n;do s.z===0&&(s.z=tf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Uv(s)}function Uv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function tf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function og(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ho(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&og(n,t,e,i,s,r,a,o)}function zv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ov(n,t)&&(cl(n,t)&&cl(t,n)&&Bv(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||qa(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qa(n,t){return n.x===t.x&&n.y===t.y}function lg(n,t,e,i){let s=zc(hn(n,t,e)),r=zc(hn(n,t,i)),a=zc(hn(e,i,n)),o=zc(hn(e,i,t));return!!(s!==r&&a!==o||s===0&&Fc(n,e,t)||r===0&&Fc(n,i,t)||a===0&&Fc(e,n,i)||o===0&&Fc(e,t,i))}function Fc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zc(n){return n>0?1:n<0?-1:0}function Ov(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function cl(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function Bv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cg(n,t){let e=ef(n.i,n.x,n.y),i=ef(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function d0(n,t,e,i){let s=ef(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ef(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hv(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var nf=class{static triangulate(t,e,i=2){return Ev(t,e,i)}},Ur=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];f0(t),p0(i,t);let a=t.length;e.forEach(f0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,p0(i,e[l]);let o=nf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function f0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function p0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var rr=class n extends ke{constructor(t=new Fs([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Gv,_,M=!1,S,w,x,E;if(m){_=m.getSpacedPoints(h),M=!0,d=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,rt),w=new k,x=new k,E=new k}d||(p=0,f=0,g=0,y=0);let b=o.extractPoints(c),T=b.shape,C=b.holes;!Ur.isClockWise(T)&&(T=T.reverse());for(let rt=0,yt=C.length;rt<yt;rt++){let pt=C[rt];Ur.isClockWise(pt)&&(C[rt]=pt.reverse())}function P(rt){let pt=10000000000000001e-36,Ft=rt[0];for(let bt=1;bt<=rt.length;bt++){let Kt=bt%rt.length,Dt=rt[Kt],$t=Dt.x-Ft.x,se=Dt.y-Ft.y,Pe=$t*$t+se*se,B=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Ft.x),Math.abs(Ft.y)),an=pt*B*B;if(Pe<=an){rt.splice(Kt,1),bt--;continue}Ft=Dt}}P(T),C.forEach(P);let N=C.length,F=T;for(let rt=0;rt<N;rt++){let yt=C[rt];T=T.concat(yt)}function V(rt,yt,pt){return yt||ee("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(yt,pt)}let O=T.length;function Z(rt,yt,pt){let Ft,bt,Kt,Dt=rt.x-yt.x,$t=rt.y-yt.y,se=pt.x-rt.x,Pe=pt.y-rt.y,B=Dt*Dt+$t*$t,an=Dt*Pe-$t*se;if(Math.abs(an)>Number.EPSILON){let pe=Math.sqrt(B),gt=Math.sqrt(se*se+Pe*Pe),at=yt.x-$t/pe,me=yt.y+Dt/pe,Ht=pt.x-Pe/gt,Zt=pt.y+se/gt,L=((Ht-at)*Pe-(Zt-me)*se)/(Dt*Pe-$t*se);Ft=at+Dt*L-rt.x,bt=me+$t*L-rt.y;let A=Ft*Ft+bt*bt;if(A<=2)return new mt(Ft,bt);Kt=Math.sqrt(A/2)}else{let pe=!1;Dt>Number.EPSILON?se>Number.EPSILON&&(pe=!0):Dt<-Number.EPSILON?se<-Number.EPSILON&&(pe=!0):Math.sign($t)===Math.sign(Pe)&&(pe=!0),pe?(Ft=-$t,bt=Dt,Kt=Math.sqrt(B)):(Ft=Dt,bt=$t,Kt=Math.sqrt(B/2))}return new mt(Ft/Kt,bt/Kt)}let q=[];for(let rt=0,yt=F.length,pt=yt-1,Ft=rt+1;rt<yt;rt++,pt++,Ft++)pt===yt&&(pt=0),Ft===yt&&(Ft=0),q[rt]=Z(F[rt],F[pt],F[Ft]);let D=[],z,W=q.concat();for(let rt=0,yt=N;rt<yt;rt++){let pt=C[rt];z=[];for(let Ft=0,bt=pt.length,Kt=bt-1,Dt=Ft+1;Ft<bt;Ft++,Kt++,Dt++)Kt===bt&&(Kt=0),Dt===bt&&(Dt=0),z[Ft]=Z(pt[Ft],pt[Kt],pt[Dt]);D.push(z),W=W.concat(z)}let ht;if(p===0)ht=Ur.triangulateShape(F,C);else{let rt=[],yt=[];for(let pt=0;pt<p;pt++){let Ft=pt/p,bt=f*Math.cos(Ft*Math.PI/2),Kt=g*Math.sin(Ft*Math.PI/2)+y;for(let Dt=0,$t=F.length;Dt<$t;Dt++){let se=V(F[Dt],q[Dt],Kt);xt(se.x,se.y,-bt),Ft===0&&rt.push(se)}for(let Dt=0,$t=N;Dt<$t;Dt++){let se=C[Dt];z=D[Dt];let Pe=[];for(let B=0,an=se.length;B<an;B++){let pe=V(se[B],z[B],Kt);xt(pe.x,pe.y,-bt),Ft===0&&Pe.push(pe)}Ft===0&&yt.push(Pe)}}ht=Ur.triangulateShape(rt,yt)}let G=ht.length,K=g+y;for(let rt=0;rt<O;rt++){let yt=d?V(T[rt],W[rt],K):T[rt];M?(x.copy(S.normals[0]).multiplyScalar(yt.x),w.copy(S.binormals[0]).multiplyScalar(yt.y),E.copy(_[0]).add(x).add(w),xt(E.x,E.y,E.z)):xt(yt.x,yt.y,0)}for(let rt=1;rt<=h;rt++)for(let yt=0;yt<O;yt++){let pt=d?V(T[yt],W[yt],K):T[yt];M?(x.copy(S.normals[rt]).multiplyScalar(pt.x),w.copy(S.binormals[rt]).multiplyScalar(pt.y),E.copy(_[rt]).add(x).add(w),xt(E.x,E.y,E.z)):xt(pt.x,pt.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){let yt=rt/p,pt=f*Math.cos(yt*Math.PI/2),Ft=g*Math.sin(yt*Math.PI/2)+y;for(let bt=0,Kt=F.length;bt<Kt;bt++){let Dt=V(F[bt],q[bt],Ft);xt(Dt.x,Dt.y,u+pt)}for(let bt=0,Kt=C.length;bt<Kt;bt++){let Dt=C[bt];z=D[bt];for(let $t=0,se=Dt.length;$t<se;$t++){let Pe=V(Dt[$t],z[$t],Ft);M?xt(Pe.x,Pe.y+_[h-1].y,_[h-1].x+pt):xt(Pe.x,Pe.y,u+pt)}}}et(),lt();function et(){let rt=s.length/3;if(d){let yt=0,pt=O*yt;for(let Ft=0;Ft<G;Ft++){let bt=ht[Ft];Ut(bt[2]+pt,bt[1]+pt,bt[0]+pt)}yt=h+p*2,pt=O*yt;for(let Ft=0;Ft<G;Ft++){let bt=ht[Ft];Ut(bt[0]+pt,bt[1]+pt,bt[2]+pt)}}else{for(let yt=0;yt<G;yt++){let pt=ht[yt];Ut(pt[2],pt[1],pt[0])}for(let yt=0;yt<G;yt++){let pt=ht[yt];Ut(pt[0]+O*h,pt[1]+O*h,pt[2]+O*h)}}i.addGroup(rt,s.length/3-rt,0)}function lt(){let rt=s.length/3,yt=0;st(F,yt),yt+=F.length;for(let pt=0,Ft=C.length;pt<Ft;pt++){let bt=C[pt];st(bt,yt),yt+=bt.length}i.addGroup(rt,s.length/3-rt,1)}function st(rt,yt){let pt=rt.length;for(;--pt>=0;){let Ft=pt,bt=pt-1;bt<0&&(bt=rt.length-1);for(let Kt=0,Dt=h+p*2;Kt<Dt;Kt++){let $t=O*Kt,se=O*(Kt+1),Pe=yt+Ft+$t,B=yt+bt+$t,an=yt+bt+se,pe=yt+Ft+se;Tt(Pe,B,an,pe)}}}function xt(rt,yt,pt){l.push(rt),l.push(yt),l.push(pt)}function Ut(rt,yt,pt){Rt(rt),Rt(yt),Rt(pt);let Ft=s.length/3,bt=v.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);Ot(bt[0]),Ot(bt[1]),Ot(bt[2])}function Tt(rt,yt,pt,Ft){Rt(rt),Rt(yt),Rt(Ft),Rt(yt),Rt(pt),Rt(Ft);let bt=s.length/3,Kt=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);Ot(Kt[0]),Ot(Kt[1]),Ot(Kt[3]),Ot(Kt[1]),Ot(Kt[2]),Ot(Kt[3])}function Rt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function Ot(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ph[s.type]().fromJSON(s)),new n(i,t.options)}},Gv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(d,1-g),new mt(y,1-m)]:[new mt(o,1-l),new mt(h,1-u),new mt(f,1-g),new mt(p,1-m)]}};function Vv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ul=class n extends hh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Xa=class n extends ke{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new mt,f=new k,g=new k,y=new k,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*S,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let x=l[3*w+0]*M,E=l[3*w+1],b=l[3*w+0]*S;c.push(x,E,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let M=_+v*t.length,S=M,w=M+t.length,x=M+t.length+1,E=M+1;r.push(S,w,E),r.push(x,E,w)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Rn=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let _=0;_<c;_++){let M=_*u-r;g.push(M,-v,0),y.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,M=v+c*(m+1),S=v+1+c*(m+1),w=v+1+c*m;f.push(_,M,w),f.push(M,S,w)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vr=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let v=[],_=m/i,M=a+_*o,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let b=E/e,T=s+b*r;u.x=-w*Math.cos(T),u.y=S,u.z=w*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(b+x,1-_),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],M=h[m][v],S=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(_,M,w),(m!==i-1||l<Math.PI)&&f.push(M,S,w)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zs=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,f=new k,g=new k;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,_=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wr=class n extends ke{constructor(t=new al(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new mt,h=new k,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function y(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),m()}function p(_){h=t.getPointAt(_/e,h);let M=a.normals[_],S=a.binormals[_];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,E=Math.sin(x),b=-Math.cos(x);l.x=b*M.x+E*S.x,l.y=b*M.y+E*S.y,l.z=b*M.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),w=(s+1)*_+(M-1),x=(s+1)*_+M,E=(s+1)*(_-1)+M;g.push(S,w,E),g.push(w,x,E)}}function v(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ph[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(m0(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(m0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Kr(n[e]);for(let s in i)t[s]=i[s]}return t}function m0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var hg={clone:Kr,merge:ei},qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=Wv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gh=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mn=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dl=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xh=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yh=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jd,endingEnd:Jd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kd:r=t,o=2*e-i;break;case Qd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kd:a=t,l=2*i-e;break;case Qd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-f)*p+(1.5+f)*y+.5*g,M=f*p-f*y;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[c+S]+_*a[l+S]+M*a[u+S];return r}},_h=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Mh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bh=class extends ar{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],_=u[m+1],M=t*d+g*2,S=h[M],w=h[M+1],x=$v(i,e,v,S,s);r[g]=ug(x,y,_,w,p)}return r}};function ug(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Yv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $v(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ug(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Yv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oc(t.settings)&&(i.settings={inTangents:Pa(t.settings.inTangents,Array),outTangents:Pa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case Vc:e=this.InterpolantFactoryMethodSmooth;break;case Zd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oc(this.settings)&&(g0(this.settings.inTangents,t),g0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oc(this.settings)&&(x0(this.settings.inTangents,t),x0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function g0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function x0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=jc;var or=class extends Mi{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Wo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};wh.prototype.ValueTypeName="color";var Th=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Th.prototype.ValueTypeName="number";var Eh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},fl=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Mi{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Wo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Ah.prototype.ValueTypeName="vector";var Sh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dg=new Sh,Rh=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pl=class extends Ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yd=new ne,y0=new k,v0=new k,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;y0.setFromMatrixPosition(t.matrixWorld),e.position.copy(y0),v0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(v0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ua||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bc=new k,Hc=new on,ls=new k,gl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,Hc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Hc,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Bc,Hc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Hc,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},er=new k,_0=new mt,M0=new mt,Qn=class extends gl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=th*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return th*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,_0,M0),e.subVectors(M0,_0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yd*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sf=class extends ml{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},xl=class extends Ya{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qr=class extends gl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rf=class extends ml{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new rf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vl=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var La=-90,Da=1,$a=class extends Bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(La,Da,t,e);s.layers=this.layers,this.add(s);let r=new Qn(La,Da,t,e);r.layers=this.layers,this.add(r);let a=new Qn(La,Da,t,e);a.layers=this.layers,this.add(a);let o=new Qn(La,Da,t,e);o.layers=this.layers,this.add(o);let l=new Qn(La,Da,t,e);l.layers=this.layers,this.add(l);let c=new Qn(La,Da,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ch=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uf="\\[\\]\\.:\\/",Zv=new RegExp("["+Uf+"]","g"),Ff="[^"+Uf+"]",Jv="[^"+Uf.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",Ff),Qv=/(WCOD+)?/.source.replace("WCOD",Jv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),e_=new RegExp("^"+Kv+Qv+jv+t_+"$"),n_=["material","materials","bones","map"],Gc=["__proto__","constructor","prototype"],af=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(t){let e=e_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gc.includes(i)||Gc.includes(e.objectIndex)||Gc.includes(s)||Gc.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=af;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yE=new Float32Array(1);var of=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ls=i_();function i_(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function s_(n){Math.abs(n)>65504&&Jt("DataUtils.toHalfFloat(): Value out of range."),n=we(n,-65504,65504),Ls.floatView[0]=n;let t=Ls.uint32View[0],e=t>>23&511;return Ls.baseTable[e]+((t&8388607)>>Ls.shiftTable[e])}function r_(n){let t=n>>10;return Ls.uint32View[0]=Ls.mantissaTable[Ls.offsetTable[t]+(n&1023)]+Ls.exponentTable[t],Ls.floatView[0]}var _l=class{static toHalfFloat(t){return s_(t)}static fromHalfFloat(t){return r_(t)}};function zf(n,t,e,i){let s=a_(i);switch(e){case Af:return n*t;case Qa:return n*t/s.components*s.byteLength;case Uh:return n*t/s.components*s.byteLength;case ur:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case Sf:return n*t*3/s.components*s.byteLength;case Ci:return n*t*4/s.components*s.byteLength;case zh:return n*t*4/s.components*s.byteLength;case Tl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bh:case Gh:return Math.max(n,16)*Math.max(t,8)/4;case Oh:case Hh:return Math.max(n,8)*Math.max(t,8)/2;case Vh:case Wh:case Xh:case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qh:case Rl:case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case cu:case hu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case du:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a_(n){switch(n){case Gn:case bf:return{byteLength:1,components:1};case Ka:case wf:case ci:return{byteLength:2,components:1};case Nh:case kh:return{byteLength:2,components:4};case Qi:case Dh:case kn:return{byteLength:4,components:1};case Tf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ng(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],p=d[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let p=d[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var m_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,C_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a1=`#ifdef USE_ANISOTROPY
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
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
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
#endif`,d1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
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
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,nM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mM=`uniform sampler2D t2D;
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform float backgroundBlurriness;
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`#include <common>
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
}`,MM=`#if DEPTH_PACKING == 3200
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
}`,bM=`#define DISTANCE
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
}`,wM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`uniform float scale;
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
}`,SM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 diffuse;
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
}`,IM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,LM=`#define MATCAP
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
}`,DM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,kM=`#define NORMAL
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
}`,UM=`#define PHONG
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
}`,FM=`#define PHONG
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
}`,zM=`#define STANDARD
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
}`,OM=`#define STANDARD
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
}`,BM=`#define TOON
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
}`,HM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,VM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,qM=`uniform vec3 color;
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
}`,XM=`uniform float rotation;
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
}`,YM=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:m_,alphahash_pars_fragment:g_,alphamap_fragment:x_,alphamap_pars_fragment:y_,alphatest_fragment:v_,alphatest_pars_fragment:__,aomap_fragment:M_,aomap_pars_fragment:b_,batching_pars_vertex:w_,batching_vertex:T_,begin_vertex:E_,beginnormal_vertex:A_,bsdfs:S_,iridescence_fragment:R_,bumpmap_pars_fragment:C_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:D_,color_fragment:N_,color_pars_fragment:k_,color_pars_vertex:U_,color_vertex:F_,common:z_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:H_,emissivemap_fragment:G_,emissivemap_pars_fragment:V_,colorspace_fragment:W_,colorspace_pars_fragment:q_,envmap_fragment:X_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:$_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:a1,envmap_vertex:J_,fog_vertex:K_,fog_pars_vertex:Q_,fog_fragment:j_,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:h1,lights_physical_fragment:u1,lights_physical_pars_fragment:d1,lights_fragment_begin:f1,lights_fragment_maps:p1,lights_fragment_end:m1,lightprobes_pars_fragment:g1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:_1,map_fragment:M1,map_pars_fragment:b1,map_particle_fragment:w1,map_particle_pars_fragment:T1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:A1,morphinstance_vertex:S1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:I1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:N1,normal_pars_vertex:k1,normal_vertex:U1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:H1,opaque_fragment:G1,packing:V1,premultiplied_alpha_fragment:W1,project_vertex:q1,dithering_fragment:X1,dithering_pars_fragment:Y1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:j1,skinbase_vertex:tM,skinning_pars_vertex:eM,skinning_vertex:nM,skinnormal_vertex:iM,specularmap_fragment:sM,specularmap_pars_fragment:rM,tonemapping_fragment:aM,tonemapping_pars_fragment:oM,transmission_fragment:lM,transmission_pars_fragment:cM,uv_pars_fragment:hM,uv_pars_vertex:uM,uv_vertex:dM,worldpos_vertex:fM,background_vert:pM,background_frag:mM,backgroundCube_vert:gM,backgroundCube_frag:xM,cube_vert:yM,cube_frag:vM,depth_vert:_M,depth_frag:MM,distance_vert:bM,distance_frag:wM,equirect_vert:TM,equirect_frag:EM,linedashed_vert:AM,linedashed_frag:SM,meshbasic_vert:RM,meshbasic_frag:CM,meshlambert_vert:IM,meshlambert_frag:PM,meshmatcap_vert:LM,meshmatcap_frag:DM,meshnormal_vert:NM,meshnormal_frag:kM,meshphong_vert:UM,meshphong_frag:FM,meshphysical_vert:zM,meshphysical_frag:OM,meshtoon_vert:BM,meshtoon_frag:HM,points_vert:GM,points_frag:VM,shadow_vert:WM,shadow_frag:qM,sprite_vert:XM,sprite_frag:YM},Dl=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Yr});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=gn),new $a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $a(1,10,null),this._boxMesh=new Ee(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Os||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vu(n,t,e){return new Dl(n,{minFilter:Ki,generateMipmaps:t,type:ci,colorSpace:Fr,depthBuffer:e})}function eo(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Nn,blending:Yr,depthTest:!1,depthWrite:!1})}function fg(n){return eo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pg(n){return eo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $M=256,mg=256,ZM=512,Hf=class{constructor(t){this._cubeMapGenerator=new yu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(mu(6/r),16),$M),o=Math.min(2*a,mg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=vu(a,!1,!1),i.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=JM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Os||t.mapping===hr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mu(s),mg),ZM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function JM(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ms={basic:{uniforms:ei([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:ei([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:ei([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:ei([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:ei([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:ei([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:ei([Lt.points,Lt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:ei([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:ei([Lt.common,Lt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:ei([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:ei([Lt.sprite,Lt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:ei([Lt.common,Lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:ei([Lt.lights,Lt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ms.physical={uniforms:ei([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var gu={r:0,b:0,g:0},KM=new ne,kg=new ue;kg.set(-1,0,0,0,1,0,0,0,1);function QM(n,t,e,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Os||x===hr||x===bl||x===wl)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(S):w=t.get(w)}return w}function p(S){let w=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let E=S.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==E){let b=w.image;if(!(b&&(w.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;g===null&&(g=new Hf(n)),x.renderTarget=g.fromTexture(w,E,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(S){let w=!1,x=y(S);x===null?_(a,o):x&&x.isColor&&(_(x,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ee(new Sn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Kr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(KM.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=De.getTransfer(x.colorSpace)!==Xe,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ee(new Rn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Kr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=De.getTransfer(x.colorSpace)!==Xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,w){S.getRGB(gu,kf(n)),e.buffers.color.setClear(gu.r,gu.g,gu.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:m,addToRenderList:v,dispose:M}}function jM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,I,P,N,F){let V=!1,O=u(C,N,P,I);r!==O&&(r=O,c(r.object)),V=f(C,N,P,F),V&&g(C,N,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(C,I,P,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,I,P,N){let F=N.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let O=C.isInstancedMesh===!0?C.id:0,Z=V[O];Z===void 0&&(Z={},V[O]=Z);let q=Z[P.id];q===void 0&&(q={},Z[P.id]=q);let D=q[F];return D===void 0&&(D=d(l()),q[F]=D),D}function d(C){let I=[],P=[],N=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:N,object:C,attributes:{},index:null}}function f(C,I,P,N){let F=r.attributes,V=I.attributes,O=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let z=F[q],W=V[q];if(W===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),z===void 0||z.attribute!==W||W&&z.data!==W.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(C,I,P,N){let F={},V=I.attributes,O=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let z=V[q];z===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));let W={};W.attribute=z,z&&z.data&&(W.data=z.data),F[q]=W,O++}r.attributes=F,r.attributesNum=O,r.index=N}function y(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function p(C){m(C,0)}function m(C,I){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),F[C]!==I&&(n.vertexAttribDivisor(C,I),F[C]=I)}function v(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,N=I.length;P<N;P++)I[P]!==C[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function _(C,I,P,N,F,V,O){O===!0?n.vertexAttribIPointer(C,I,P,F,V):n.vertexAttribPointer(C,I,P,N,F,V)}function M(C,I,P,N){y();let F=N.attributes,V=P.getAttributes(),O=I.defaultAttributeValues;for(let Z in V){let q=V[Z];if(q.location>=0){let D=F[Z];if(D===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(D=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(D=C.instanceColor)),D!==void 0){let z=D.normalized,W=D.itemSize,ht=t.get(D);if(ht===void 0)continue;let G=ht.buffer,K=ht.type,et=ht.bytesPerElement,lt=K===n.INT||K===n.UNSIGNED_INT||D.gpuType===Dh;if(D.isInterleavedBufferAttribute){let st=D.data,xt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Ut=D.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)m(q.location+Tt,st.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)p(q.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Tt=0;Tt<q.locationSize;Tt++)_(q.location+Tt,W/q.locationSize,K,z,xt*et,(Ut+W/q.locationSize*Tt)*et,lt)}else{if(D.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)m(q.location+st,D.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let st=0;st<q.locationSize;st++)p(q.location+st);n.bindBuffer(n.ARRAY_BUFFER,G);for(let st=0;st<q.locationSize;st++)_(q.location+st,W/q.locationSize,K,z,W*et,W/q.locationSize*st*et,lt)}}else if(O!==void 0){let z=O[Z];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(q.location,z);break;case 3:n.vertexAttrib3fv(q.location,z);break;case 4:n.vertexAttrib4fv(q.location,z);break;default:n.vertexAttrib1fv(q.location,z)}}}}v()}function S(){b();for(let C in i){let I=i[C];for(let P in I){let N=I[P];for(let F in N){let V=N[F];for(let O in V)h(V[O].object),delete V[O];delete N[F]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let P in I){let N=I[P];for(let F in N){let V=N[F];for(let O in V)h(V[O].object),delete V[O];delete N[F]}}delete i[C.id]}function x(C){for(let I in i){let P=i[I];for(let N in P){let F=P[N];if(F[C.id]===void 0)continue;let V=F[C.id];for(let O in V)h(V[O].object),delete V[O];delete F[C.id]}}}function E(C){for(let I in i){let P=i[I],N=C.isInstancedMesh===!0?C.id:0,F=P[N];if(F!==void 0){for(let V in F){let O=F[V];for(let Z in O)h(O[Z].object),delete O[Z];delete F[V]}delete P[N],Object.keys(P).length===0&&delete i[I]}}}function b(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function tb(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eb(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==kn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function nb(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Xi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,_=v*4,M=m.clippingState||null;l.value=M,M=h(g,d,_,f);for(let S=0;S!==_;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,M=f;_!==y;++_,M+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var gg=256,ib=3,sb=20,Ug=256,Fg=16,rb=3,ab=new k,ob=new Bt,to=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ab}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(ob));let p=new $a(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gg,mu(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===hr?this._setSize(t.image.length===0?gg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=vu(t,!1,!1),i=Math.log2(t)-ib;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lb(),this._integrationMaterial=cb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-rb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ug*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function lb(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ug}u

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
	`)}function cb(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fg}},`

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
	`)}function hb(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sb}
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
	`)}function ub(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===bl||f===wl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Dl(g.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===bl||f===wl,y=f===Os||f===hr;if(g||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new to(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new to(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===bl?d.mapping=Os:f===wl&&(d.mapping=hr),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function db(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function fb(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],n.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,_=p.count>=65535?Ha:Ba,M=new _(Math.ceil(v/3)*6,1),S=M.array;if(y!==null){let x=y.array;m=y.version;for(let E=0,b=0;E<v;E+=3){let T=x[E+0],C=x[E+1],I=x[E+2];S[b++]=T,S[b++]=C,S[b++]=C,S[b++]=I,S[b++]=I,S[b++]=T}}else{m=p.version;for(let x=0,E=0;x<v;x+=3){let b=x+0,T=x+1,C=x+2;S[E++]=b,S[E++]=T,S[E++]=T,S[E++]=C,S[E++]=C,S[E++]=b}}M.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function pb(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gb(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let M=o.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*u),x=new zr(w,M,S,u);x.type=kn,x.needsUpdate=!0;let E=_*4;for(let T=0;T<u;T++){let C=p[T],I=m[T],P=v[T],N=M*S*4*T;for(let F=0;F<C.count;F++){let V=F*E;f===!0&&(s.fromBufferAttribute(C,F),w[N+V+0]=s.x,w[N+V+1]=s.y,w[N+V+2]=s.z,w[N+V+3]=0),g===!0&&(s.fromBufferAttribute(I,F),w[N+V+4]=s.x,w[N+V+5]=s.y,w[N+V+6]=s.z,w[N+V+7]=0),y===!0&&(s.fromBufferAttribute(P,F),w[N+V+8]=s.x,w[N+V+9]=s.y,w[N+V+10]=s.z,w[N+V+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new mt(M,S)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function xb(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yb={[ff]:"LINEAR_TONE_MAPPING",[pf]:"REINHARD_TONE_MAPPING",[mf]:"CINEON_TONE_MAPPING",[gf]:"ACES_FILMIC_TONE_MAPPING",[yf]:"AGX_TONE_MAPPING",[vf]:"NEUTRAL_TONE_MAPPING",[xf]:"CUSTOM_TONE_MAPPING"};function vb(n,t,e,i,s,r){let a=new li(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,u),f=new qr(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,v=null,_=[],M=!1,S=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let E=0;E<_.length;E++){let b=_[E];b.setSize&&b.setSize(w,x)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let x=a.width,E=a.height;_.length>0&&o===null&&(o=new li(x,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new li(x,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&_.some(T=>T.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ji(x,E),r===!0&&(c.format=fs,c.type=Zr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let T=0;T<_.length;T++){let C=_[T];C.setSize&&C.setSize(x,E),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,x){if(p||w.toneMapping===Ri&&_.length===0)return!1;if(v=x,x!==null){let E=x.width,b=x.height;(a.width!==E||a.height!==b)&&this.setSize(E,b)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ri,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,p=!0;let x=performance.now(),E=(x-S)/1e3;S=x;let b=a,T=o;for(let C=0;C<_.length;C++){let I=_[C];I.enabled!==!1&&(I.render(w,T,b,E),I.needsSwap!==!1&&(b=T,T=T===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,u.defines={},De.getTransfer(g)===Xe&&(u.defines.SRGB_TRANSFER="");let C=yb[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(v),w.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zg=new On,Og=new Ji(1,1),Bg=new el(1),Hg=new zr,Gg=new ih,Vg=new jo,xg=[],yg=[],vg=new Float32Array(16),_g=new Float32Array(9),Mg=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xg[s];if(r===void 0&&(r=new Float32Array(s),xg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mu(n,t){let e=yg[t];e===void 0&&(e=new Int32Array(t),yg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _b(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function Tb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),In(e,i)}}function Eb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;_g.set(i),n.uniformMatrix3fv(this.addr,!1,_g),In(e,i)}}function Ab(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;vg.set(i),n.uniformMatrix4fv(this.addr,!1,vg),In(e,i)}}function Sb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function Pb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function Db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function Nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function bu(n){return n.version===0&&(n.compareFunction=If,n.needsUpdate=!0),n}function kb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bu(Og):r=zg,e.setTexture2D(t||r,s)}function Ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gg,s)}function Fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bu(Bg):r=Vg,e.setTextureCube(t||r,s)}function zb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hg,s)}function Ob(n){switch(n){case 5126:return _b;case 35664:return Mb;case 35665:return bb;case 35666:return wb;case 35674:return Tb;case 35675:return Eb;case 35676:return Ab;case 5124:case 35670:return Sb;case 35667:case 35671:return Rb;case 35668:case 35672:return Cb;case 35669:case 35673:return Ib;case 5125:return Pb;case 36294:return Lb;case 36295:return Db;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return zb}}function Bb(n,t){n.uniform1fv(this.addr,t)}function Hb(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function Gb(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function Vb(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function Wb(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qb(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xb(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yb(n,t){n.uniform1iv(this.addr,t)}function $b(n,t){n.uniform2iv(this.addr,t)}function Zb(n,t){n.uniform3iv(this.addr,t)}function Jb(n,t){n.uniform4iv(this.addr,t)}function Kb(n,t){n.uniform1uiv(this.addr,t)}function Qb(n,t){n.uniform2uiv(this.addr,t)}function jb(n,t){n.uniform3uiv(this.addr,t)}function tw(n,t){n.uniform4uiv(this.addr,t)}function ew(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bu(Og):a=zg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function nw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gg,r[a])}function iw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bu(Bg):a=Vg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hg,r[a])}function rw(n){switch(n){case 5126:return Bb;case 35664:return Hb;case 35665:return Gb;case 35666:return Vb;case 35674:return Wb;case 35675:return qb;case 35676:return Xb;case 5124:case 35670:return Yb;case 35667:case 35671:return $b;case 35668:case 35672:return Zb;case 35669:case 35673:return Jb;case 5125:return Kb;case 36294:return Qb;case 36295:return jb;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return nw;case 35680:case 36300:case 36308:case 36293:return iw;case 36289:case 36303:case 36311:case 36292:return sw}}var Gf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ob(e.type)}},Vf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rw(e.type)}},Wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Of=/(\w+)(\])?(\[|\.)?/g;function bg(n,t){n.seq.push(t),n.map[t.id]=t}function aw(n,t,e){let i=n.name,s=i.length;for(Of.lastIndex=0;;){let r=Of.exec(i),a=Of.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bg(e,c===void 0?new Gf(o,n,t):new Vf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Wf(o),bg(e,u)),e=u}}}var ja=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);aw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function wg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ow=37297,lw=0;function cw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tg=new ue;function hw(n){De._getMatrix(Tg,De.workingColorSpace,n);let t=`mat3( ${Tg.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case qo:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Eg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cw(n.getShaderSource(t),o)}else return r}function uw(n,t){let e=hw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dw={[ff]:"Linear",[pf]:"Reinhard",[mf]:"Cineon",[gf]:"ACESFilmic",[yf]:"AgX",[vf]:"Neutral",[xf]:"Custom"};function fw(n,t){let e=dw[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xu=new k;function pw(){De.getLuminanceCoefficients(xu);let n=xu.x.toFixed(4),t=xu.y.toFixed(4),e=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function gw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ll(n){return n!==""}function Ag(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(n){return n.replace(yw,vw)}function vw(n,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qf(e)}var _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(_w,Mw)}function Mw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var bw={[Xr]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function ww(n){return bw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tw={[hr]:"ENVMAP_MODE_REFRACTION"};function Ew(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Aw={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[V0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};function Sw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Aw[n.combine]||"ENVMAP_BLENDING_NONE"}function Rw(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ww(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ew(e),u=Sw(e),d=mw(e),f=gw(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ll).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ll).join(`
`),p.length>0&&(p+=`
`)):(y=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),p=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?fw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,uw("linearToOutputTexel",e.outputColorSpace),pw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),a=qf(a),a=Ag(a,e),a=Sg(a,e),o=qf(o),o=Ag(o,e),o=Sg(o,e),a=Rg(a),o=Rg(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,_=m+p+o,M=wg(s,s.VERTEX_SHADER,v),S=wg(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",N=C.trim(),F=I.trim(),V=P.trim(),O=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,S);else{let q=Eg(s,M,"vertex"),D=Eg(s,S,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+q+`
`+D)}else N!==""?Jt("WebGLProgram: Program Info Log:",N):(F===""||V==="")&&(Z=!1);Z&&(T.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:y},fragmentShader:{log:V,prefix:p}})}s.deleteShader(M),s.deleteShader(S),x=new ja(s,g),E=xw(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,ow)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var Cw=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yf(t),e.set(t,i)),i}},Yf=class{constructor(t){this.id=Cw++,this.code=t,this.usedTimes=0}};function Iw(n){return n===ur||n===Rl||n===Cl}function Pw(n,t,e,i,s,r){let a=new Yo,o=new Xf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,b,T,C,I){let P=T.fog,N=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||F,V),Z=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let D=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,z=D!==void 0?D.length:0,W=0;N.morphAttributes.position!==void 0&&(W=1),N.morphAttributes.normal!==void 0&&(W=2),N.morphAttributes.color!==void 0&&(W=3);let ht,G,K,et;if(Z){let It=ms[Z];ht=It.vertexShader,G=It.fragmentShader}else{ht=x.vertexShader,G=x.fragmentShader;let It=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,It,be),K=It.id,et=be.id}let lt=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),xt=C.isInstancedMesh===!0,Ut=C.isBatchedMesh===!0,Tt=!!x.map,Rt=!!x.matcap,Ot=!!O,rt=Ot&&O.isPMREMTexture===!0,yt=!!x.aoMap,pt=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,Kt=!!x.displacementMap,Dt=!!x.emissiveMap,$t=!!x.metalnessMap,se=!!x.roughnessMap,Pe=x.anisotropy>0,B=x.clearcoat>0,an=x.diffuseRoughness>0,pe=x.dispersion>0,gt=x.retroreflectivity>0,at=x.iridescence>0,me=x.sheen>0,Ht=x.transmission>0,Zt=Pe&&!!x.anisotropyMap,L=B&&!!x.clearcoatMap,A=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,ut=an&&!!x.diffuseRoughnessMap,ot=at&&!!x.iridescenceMap,ct=at&&!!x.iridescenceThicknessMap,wt=me&&!!x.sheenColorMap,nt=me&&!!x.sheenRoughnessMap,tt=!!x.specularMap,Mt=!!x.specularColorMap,kt=!!x.specularIntensityMap,U=Ht&&!!x.transmissionMap,Q=Ht&&!!x.thicknessMap,dt=!!x.gradientMap,_t=!!x.alphaMap,St=x.alphaTest>0,Ct=!!x.alphaHash,re=!!x.extensions,ft=Ri;x.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let _e=rt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:G,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ut,batchingColor:Ut&&C._colorsTexture!==null,instancing:xt,instancingColor:xt&&C.instanceColor!==null,instancingMorph:xt&&C.morphTexture!==null,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Tt,matcap:Rt,envMap:Ot,envMapMode:Ot&&O.mapping,envMapPMREM:rt,envMapMaxLod:rt?_e.length-1:null,envMapSize:rt?_e[0].width:null,aoMap:yt,lightMap:pt,bumpMap:Ft,normalMap:bt,displacementMap:Kt,emissiveMap:Dt,normalMapObjectSpace:bt&&x.normalMapType===Y0,normalMapTangentSpace:bt&&x.normalMapType===Il,packedNormalMap:bt&&x.normalMapType===Il&&Iw(x.normalMap.format),metalnessMap:$t,roughnessMap:se,anisotropy:Pe,anisotropyMap:Zt,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:an,diffuseRoughnessMap:ut,dispersion:pe,retroreflection:gt,iridescence:at,iridescenceMap:ot,iridescenceThicknessMap:ct,sheen:me,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:tt,specularColorMap:Mt,specularIntensityMap:kt,transmission:Ht,transmissionMap:U,thicknessMap:Q,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Ja&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:St,alphaHash:Ct,combine:x.combine,mapUv:Tt&&f(x.map.channel),aoMapUv:yt&&f(x.aoMap.channel),lightMapUv:pt&&f(x.lightMap.channel),bumpMapUv:Ft&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:Kt&&f(x.displacementMap.channel),emissiveMapUv:Dt&&f(x.emissiveMap.channel),metalnessMapUv:$t&&f(x.metalnessMap.channel),roughnessMapUv:se&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:Mt&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(bt||Pe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Tt||_t),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:W,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&De.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&De.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function y(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)E.push(b),E.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(p(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=d[x.type],b;if(E){let T=ms[E];b=hg.clone(T.uniforms)}else b=x.uniforms;return b}function _(x,E){let b=h.get(E);return b!==void 0?++b.usedTimes:(b=new Rw(n,E,x,s),c.push(b),h.set(E,b)),b}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function Lw(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ig(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,p,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,y,p,m,v){v.reversedDepth===!0&&(p=-p);let _=o(d,f,g,y,p,m);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(d,f,g,y,p,m){let v=o(d,f,g,y,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Dw),i.length>1&&i.sort(f||Ig),s.length>1&&s.sort(f||Ig)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Nw(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Pg,n.set(i,[a])):s>=r.length?(a=new Pg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function kw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Uw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fw=0;function zw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ow(n){let t=new kw,e=Uw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,p=0,m=0,v=0,_=0,M=0,S=0,w=0,x=0,E=0,b=0;c.sort(zw);for(let C=0,I=c.length;C<I;C++){let P=c[C],N=P.color,F=P.intensity,V=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ur?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,D=e.get(P);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=D,i.sunShadowMap[g]=O;let z=q.getViewportCount();for(let W=0;W<z;W++)i.sunShadowMatrix[y+W]=q.getMatrix(W),i.sunShadowCascade[y+W]=q._cascadeData[W];y+=z,g++}i.sun[f]=Z,f++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,D=e.get(P);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,i.directionalShadow[p]=D,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=P.shadow.matrix,S++}i.directional[p]=Z,p++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(N).multiplyScalar(F),Z.distance=V,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[v]=Z;let q=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,q.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=O,x++}v++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(N).multiplyScalar(F),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=Z,_++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let q=P.shadow,D=e.get(P);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,D.shadowCameraNear=q.camera.near,D.shadowCameraFar=q.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=Z,m++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(F),Z.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[M]=Z,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,T.sunLength=f,T.directionalLength=p,T.pointLength=m,T.spotLength=v,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=E,i.version=Fw++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(M.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Lg(n){let t=new Ow(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bw(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lg(n),t.set(s,[o])):r>=a.length?(o=new Lg(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gw=`uniform sampler2D shadow_pass;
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
}`,Vw=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ww=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Dg=new ne,Pl=new k,Bf=new k;function qw(n,t,e){let i=new ir,s=new mt,r=new mt,a=new Ce,o=new xh,l=new yh,c={},h=e.maxTextureSize,u={[cr]:Nn,[Nn]:cr,[ln]:ln},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Hw,fragmentShader:Gw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ee(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let m=this.type;this.render=function(w,x,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===T0&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let b=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Yr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){let V=w[N],O=V.shadow;if(O===void 0){Jt("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Za){if(V.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new li(s.x,s.y,{format:ur,type:ci,minFilter:gn,magFilter:gn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Ji(s.x,s.y,kn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=us,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un}else V.isPointLight?(O.map=new Dl(s.x),O.map.depthTexture=new el(s.x,Qi)):(O.map=new li(s.x,s.y),O.map.depthTexture=new Ji(s.x,s.y,Qi)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=us,this.type===Xr?(O.map.depthTexture.compareFunction=q?Cf:Rf,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let D=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,E);let z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let W=0;W<D;W++){let ht=O.getCamera(W);if(V.isPointLight){let G=O.camera,K=O.matrix,et=V.distance||G.far;et!==G.far&&(G.far=et,G.updateProjectionMatrix()),Pl.setFromMatrixPosition(V.matrixWorld),G.position.copy(Pl),Bf.copy(G.position),Bf.add(Vw[W]),G.up.copy(Ww[W]),G.lookAt(Bf),G.updateMatrixWorld(),K.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Dg.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dg,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,W),n.clear();else{W===0&&(n.setRenderTarget(O.map),n.clear());let G=O.getViewport(W);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}i=O.getFrustum(W),M(x,E,ht,V,z,this.type)}O.isPointLightShadow!==!0&&this.type===Za&&v(O,E),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,T,C)};function v(w,x){let E=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new li(s.x,s.y,{format:ur,type:ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,f,y,null)}function _(w,x,E,b){let T=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,P=x.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let F=N[P];F===void 0&&(F=T.clone(),N[P]=F,x.addEventListener("dispose",S)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,b===Za?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=E}return T}function M(w,x,E,b,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Za)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let N=t.update(w),F=w.material;if(Array.isArray(F)){let V=N.groups;for(let O=0,Z=V.length;O<Z;O++){let q=V[O],D=F[q.materialIndex];if(D&&D.visible){let z=_(w,D,b,C);w.onBeforeShadow(n,w,x,E,N,z,q),n.renderBufferDirect(E,null,N,z,w,q),w.onAfterShadow(n,w,x,E,N,z,q)}}}else if(F.visible){let V=_(w,F,b,C);w.onBeforeShadow(n,w,x,E,N,V,null),n.renderBufferDirect(E,null,N,V,w,null),w.onAfterShadow(n,w,x,E,N,V,null)}}let P=w.children;for(let N=0,F=P.length;N<F;N++)M(P[N],x,E,b,T,C)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let b=c[E],T=w.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function Xw(n,t){function e(){let U=!1,Q=new Ce,dt=null,_t=new Ce(0,0,0,0);return{setMask:function(St){dt!==St&&!U&&(n.colorMask(St,St,St,St),dt=St)},setLocked:function(St){U=St},setClear:function(St,Ct,re,ft,_e){_e===!0&&(St*=ft,Ct*=ft,re*=ft),Q.set(St,Ct,re,ft),_t.equals(Q)===!1&&(n.clearColor(St,Ct,re,ft),_t.copy(Q))},reset:function(){U=!1,dt=null,_t.set(-1,0,0,0)}}}function i(){let U=!1,Q=!1,dt=null,_t=null,St=null;return{setReversed:function(Ct){if(Q!==Ct){let re=t.get("EXT_clip_control");Ct?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Q=Ct;let ft=St;St=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Ct){Ct?st(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!U&&(n.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(Q&&(Ct=sg[Ct]),_t!==Ct){switch(Ct){case qc:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case Yc:n.depthFunc(n.LESS);break;case ka:n.depthFunc(n.LEQUAL);break;case $c:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case Kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){St!==Ct&&(St=Ct,Q&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,dt=null,_t=null,St=null,Q=!1}}}function s(){let U=!1,Q=null,dt=null,_t=null,St=null,Ct=null,re=null,ft=null,_e=null;return{setTest:function(Yt){U||(Yt?st(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(Yt){Q!==Yt&&!U&&(n.stencilMask(Yt),Q=Yt)},setFunc:function(Yt,It,be){(dt!==Yt||_t!==It||St!==be)&&(n.stencilFunc(Yt,It,be),dt=Yt,_t=It,St=be)},setOp:function(Yt,It,be){(Ct!==Yt||re!==It||ft!==be)&&(n.stencilOp(Yt,It,be),Ct=Yt,re=It,ft=be)},setLocked:function(Yt){U=Yt},setClear:function(Yt){_e!==Yt&&(n.clearStencil(Yt),_e=Yt)},reset:function(){U=!1,Q=null,dt=null,_t=null,St=null,Ct=null,re=null,ft=null,_e=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,_=null,M=null,S=null,w=null,x=null,E=new Bt(0,0,0),b=0,T=!1,C=null,I=null,P=null,N=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Z>=2);let D=null,z={},W=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),G=new Ce().fromArray(W),K=new Ce().fromArray(ht);function et(U,Q,dt,_t){let St=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<dt;re++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(Q+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Ct}let lt={};lt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(ka),bt(!1),Kt(lf),st(n.CULL_FACE),pt(Yr);function st(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function xt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ut(U,Q){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Q&&d[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),d[n.DRAW_FRAMEBUFFER]=Q,d[n.READ_FRAMEBUFFER]=Q,!0):d[U]===Q?!1:(n.bindFramebuffer(U,Q),d[U]=Q,!0)}function Tt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Rt(U,Q){let dt=g,_t=!1;if(U){dt=f.get(Q),dt===void 0&&(dt=[],f.set(Q,dt));let St=U.textures;if(dt.length!==St.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,re=St.length;Ct<re;Ct++)dt[Ct]=n.COLOR_ATTACHMENT0+Ct;dt.length=St.length,_t=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(dt)}function Ot(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let rt={[$r]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[S0]:n.FUNC_REVERSE_SUBTRACT};rt[R0]=n.MIN,rt[C0]=n.MAX;let yt={[I0]:n.ZERO,[P0]:n.ONE,[L0]:n.SRC_COLOR,[uf]:n.SRC_ALPHA,[z0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[df]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[O0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[H0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(U,Q,dt,_t,St,Ct,re,ft,_e,Yt){if(U===Yr){p===!0&&(xt(n.BLEND),p=!1);return}if(p===!1&&(st(n.BLEND),p=!0),U!==E0){if(U!==m||Yt!==T){if((v!==$r||S!==$r)&&(n.blendEquation(n.FUNC_ADD),v=$r,S=$r),Yt)switch(U){case Ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFunc(n.ONE,n.ONE);break;case cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cf:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}_=null,M=null,w=null,x=null,E.set(0,0,0),b=0,m=U,T=Yt}return}St=St||Q,Ct=Ct||dt,re=re||_t,(Q!==v||St!==S)&&(n.blendEquationSeparate(rt[Q],rt[St]),v=Q,S=St),(dt!==_||_t!==M||Ct!==w||re!==x)&&(n.blendFuncSeparate(yt[dt],yt[_t],yt[Ct],yt[re]),_=dt,M=_t,w=Ct,x=re),(ft.equals(E)===!1||_e!==b)&&(n.blendColor(ft.r,ft.g,ft.b,_e),E.copy(ft),b=_e),m=U,T=!1}function Ft(U,Q){U.side===ln?xt(n.CULL_FACE):st(n.CULL_FACE);let dt=U.side===Nn;Q&&(dt=!dt),bt(dt),U.blending===Ja&&U.transparent===!1?pt(Yr):pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function Kt(U){U!==b0?(st(n.CULL_FACE),U!==I&&(U===lf?n.cullFace(n.BACK):U===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),I=U}function Dt(U){U!==P&&(O&&n.lineWidth(U),P=U)}function $t(U,Q,dt){U?(st(n.POLYGON_OFFSET_FILL),(N!==Q||F!==dt)&&(N=Q,F=dt,a.getReversed()&&(Q=-Q,dt=-dt),n.polygonOffset(Q,dt))):xt(n.POLYGON_OFFSET_FILL)}function se(U){U?st(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=n.TEXTURE0+V-1),D!==U&&(n.activeTexture(U),D=U)}function B(U,Q,dt){dt===void 0&&(D===null?dt=n.TEXTURE0+V-1:dt=D);let _t=z[dt];_t===void 0&&(_t={type:void 0,texture:void 0},z[dt]=_t),(_t.type!==U||_t.texture!==Q)&&(D!==dt&&(n.activeTexture(dt),D=dt),n.bindTexture(U,Q||lt[U]),_t.type=U,_t.texture=Q)}function an(){let U=z[D];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function at(){try{n.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function me(){try{n.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function X(){try{n.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function ut(){try{n.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ct(U,Q){u[U]!==Q&&(n.pixelStorei(U,Q),u[U]=Q)}function wt(U){G.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function nt(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function tt(U,Q){let dt=c.get(Q);dt===void 0&&(dt=new WeakMap,c.set(Q,dt));let _t=dt.get(U);_t===void 0&&(_t=n.getUniformBlockIndex(Q,U.name),n.uniformBlockBinding(Q,_t,_t),dt.set(U,_t))}function Mt(U,Q,dt){let St=c.get(Q).get(U);l[St]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,dt),l[St]=dt)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},D=null,z={},d={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,_=null,M=null,S=null,w=null,x=null,E=new Bt(0,0,0),b=0,T=!1,C=null,I=null,P=null,N=null,F=null,G.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:xt,bindFramebuffer:Ut,getBoundFramebuffer:Tt,drawBuffers:Rt,useProgram:Ot,setBlending:pt,setMaterial:Ft,setFlipSided:bt,setCullFace:Kt,setLineWidth:Dt,setPolygonOffset:$t,setScissorTest:se,activeTexture:Pe,bindTexture:B,unbindTexture:an,compressedTexImage2D:pe,compressedTexImage3D:gt,texImage2D:X,texImage3D:ut,pixelStorei:ct,getParameter:ot,updateUBOMapping:tt,uniformBlockBinding:Mt,texStorage2D:L,texStorage3D:A,texSubImage2D:at,texSubImage3D:me,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:wt,viewport:nt,reset:kt}}function Yw(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return p?new OffscreenCanvas(L,A):Xo("canvas")}function v(L,A,X){let ut=1,ot=Zt(L);if((ot.width>X||ot.height>X)&&(ut=X/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(ut*ot.width),wt=Math.floor(ut*ot.height);d===void 0&&(d=m(ct,wt));let nt=A?m(ct,wt):d;return nt.width=ct,nt.height=wt,nt.getContext("2d").drawImage(L,0,0,ct,wt),Jt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+ct+"x"+wt+")."),nt}else return"data"in L&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function _(L){return L.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,A,X,ut,ot,ct=!1){if(L!==null){if(n[L]!==void 0)return n[L];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;ut&&(wt=t.get("EXT_texture_norm16"),wt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),X===n.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),A===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),X===n.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),A===n.RGB&&(X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),X===n.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),A===n.RGBA){let tt=ct?qo:De.getTransfer(ot);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=tt===Xe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),X===n.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(L,A){let X;return L?A===null||A===Qi||A===Zr?X=n.DEPTH24_STENCIL8:A===kn?X=n.DEPTH32F_STENCIL8:A===Ka&&(X=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qi||A===Zr?X=n.DEPTH_COMPONENT24:A===kn?X=n.DEPTH_COMPONENT32F:A===Ka&&(X=n.DEPTH_COMPONENT16),X}function E(L,A){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){let A=new WeakRef(L);i.get(L).__ref=A,g.add(A),y.register(L,A,A)}function T(L){let A=i.get(L).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function C(L){P(L.target)}function I(L){N(L.target)}function P(L){L.removeEventListener("dispose",C),T(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function N(L){L.removeEventListener("dispose",I),T(L),Z(L)}function F(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):P(A))}g.clear(),u.clear()}function V(L){let A=i.get(L);if(A.__webglInit===void 0)return;let X=L.source,ut=f.get(X);if(ut){let ot=ut[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&O(L),Object.keys(ut).length===0&&f.delete(X)}i.remove(L)}function O(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let X=L.source,ut=f.get(X);delete ut[A.__cacheKey],a.memory.textures--}function Z(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&P(X),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let ct=0;ct<A.__webglFramebuffer[ot].length;ct++)n.deleteFramebuffer(A.__webglFramebuffer[ot][ct]);else n.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)n.deleteFramebuffer(A.__webglFramebuffer[ot]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=L.textures;for(let ot=0,ct=ut.length;ot<ct;ot++){let wt=i.get(ut[ot]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(ut[ot])}i.remove(L)}let q=0;function D(){q=0}function z(){return q}function W(L){q=L}function ht(){let L=q;return L>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function G(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function K(L,A){let X=i.get(L);if(L.isVideoTexture&&me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ut=L.image;if(ut===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(X,L,A);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function et(L,A){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){pt(X,L,A);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function lt(L,A){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){pt(X,L,A);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function st(L,A){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Ft(X,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}let xt={[Ns]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},Ut={[un]:n.NEAREST,[Lh]:n.NEAREST_MIPMAP_NEAREST,[Mf]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[q0]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},Tt={[Z0]:n.NEVER,[If]:n.ALWAYS,[J0]:n.LESS,[Rf]:n.LEQUAL,[K0]:n.EQUAL,[Cf]:n.GEQUAL,[Q0]:n.GREATER,[j0]:n.NOTEQUAL};function Rt(L,A){let X=A.magFilter,ut=A.minFilter;if(A.type===kn&&A.format!==us&&A.format!==fs&&t.has("OES_texture_float_linear")===!1&&((X!==un||ut!==un&&ut!==Lh)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=un,ut=ut!==un&&ut!==gn&&A.mipmaps.length>0?Lh:un),n.texParameteri(L,n.TEXTURE_WRAP_S,xt[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,xt[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,xt[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ut[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ut[ut]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Mf&&A.minFilter!==Ki||A.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ot(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),b(A));let ut=A.source,ot=f.get(ut);ot===void 0&&(ot={},f.set(ut,ot));let ct=G(A);if(ct!==L.__cacheKey){ot[ct]===void 0&&(ot[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[ct].usedTimes++;let wt=ot[L.__cacheKey];wt!==void 0&&(ot[L.__cacheKey].usedTimes--,wt.usedTimes===0&&O(A)),L.__cacheKey=ct,L.__webglTexture=ot[ct].texture}return X}function rt(L,A,X){return Math.floor(Math.floor(L/X)/A)}function yt(L,A,X,ut){let ct=L.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,X,ut,A.data);else{ct.sort((kt,U)=>kt.start-U.start);let wt=0;for(let kt=1;kt<ct.length;kt++){let U=ct[wt],Q=ct[kt],dt=U.start+U.count,_t=rt(Q.start,A.width,4),St=rt(U.start,A.width,4);Q.start<=dt+1&&_t===St&&rt(Q.start+Q.count-1,A.width,4)===_t?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++wt,ct[wt]=Q)}ct.length=wt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let kt=0,U=ct.length;kt<U;kt++){let Q=ct[kt],dt=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),St=dt%A.width,Ct=Math.floor(dt/A.width),re=_t,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,St,Ct,re,ft,X,ut,A.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function pt(L,A,X){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);let ot=Ot(L,A),ct=A.source;e.bindTexture(ut,L.__webglTexture,n.TEXTURE0+X);let wt=i.get(ct);if(ct.version!==wt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ft=De.getPrimaries(De.workingColorSpace),_e=A.colorSpace===Ii?null:De.getPrimaries(A.colorSpace),Yt=A.colorSpace===Ii||ft===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=v(A.image,!1,s.maxTextureSize);tt=Ht(A,tt);let Mt=r.convert(A.format,A.colorSpace),kt=r.convert(A.type),U=w(A.internalFormat,Mt,kt,A.normalized,A.colorSpace,A.isVideoTexture);Rt(ut,A);let Q,dt=A.mipmaps,_t=A.isVideoTexture!==!0,St=wt.__version===void 0||ot===!0,Ct=ct.dataReady,re=E(A,tt);if(A.isDepthTexture)U=x(A.format===fs,A.type),St&&(_t?e.texStorage2D(n.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,Mt,kt,null));else if(A.isDataTexture)if(dt.length>0){_t&&St&&e.texStorage2D(n.TEXTURE_2D,re,U,dt[0].width,dt[0].height);for(let ft=0,_e=dt.length;ft<_e;ft++)Q=dt[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,Mt,kt,Q.data);A.generateMipmaps=!1}else _t?(St&&e.texStorage2D(n.TEXTURE_2D,re,U,tt.width,tt.height),Ct&&yt(A,tt,Mt,kt)):e.texImage2D(n.TEXTURE_2D,0,U,tt.width,tt.height,0,Mt,kt,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,U,dt[0].width,dt[0].height,tt.depth);for(let ft=0,_e=dt.length;ft<_e;ft++)if(Q=dt[ft],A.format!==Ci)if(Mt!==null)if(_t){if(Ct)if(A.layerUpdates.size>0){let Yt=zf(Q.width,Q.height,A.format,A.type);for(let It of A.layerUpdates){let be=Q.data.subarray(It*Yt/Q.data.BYTES_PER_ELEMENT,(It+1)*Yt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,It,Q.width,Q.height,1,Mt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,tt.depth,Mt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,U,Q.width,Q.height,tt.depth,0,Q.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,tt.depth,Mt,kt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,U,Q.width,Q.height,tt.depth,0,Mt,kt,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_t&&St&&e.texStorage2D(n.TEXTURE_2D,re,U,dt[0].width,dt[0].height);for(let ft=0,_e=dt.length;ft<_e;ft++)Q=dt[ft],A.format!==Ci?Mt!==null?_t?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,Q.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,U,Q.width,Q.height,0,Mt,kt,Q.data)}else if(A.isDataArrayTexture)if(_t){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,U,tt.width,tt.height,tt.depth),Ct)if(A.layerUpdates.size>0){let ft=zf(tt.width,tt.height,A.format,A.type);for(let _e of A.layerUpdates){let Yt=tt.data.subarray(_e*ft/tt.data.BYTES_PER_ELEMENT,(_e+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,tt.width,tt.height,1,Mt,kt,Yt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,kt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,Mt,kt,tt.data);else if(A.isData3DTexture)_t?(St&&e.texStorage3D(n.TEXTURE_3D,re,U,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,kt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,Mt,kt,tt.data);else if(A.isFramebufferTexture){if(St)if(_t)e.texStorage2D(n.TEXTURE_2D,re,U,tt.width,tt.height);else{let ft=tt.width,_e=tt.height;for(let Yt=0;Yt<re;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,U,ft,_e,0,Mt,kt,null),ft>>=1,_e>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ft){ft.appendChild(tt),u.add(A),ft.onpaint=be=>{let bn=be.changedElements;for(let Bi of u)bn.includes(Bi.image)&&(Bi.needsUpdate=!0)},ft.requestPaint();return}let _e;try{_e=ft.getElementImageDefaultSize(tt)}catch(be){if(be.name!=="InvalidStateError")throw be;ft.requestPaint();return}let Yt=Math.ceil(_e.width),It=Math.ceil(_e.height);if(Yt===0||It===0)return;(St||L.__width!==Yt||L.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Yt,It,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Yt,L.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Yt,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(_t&&St){let ft=Zt(dt[0]);e.texStorage2D(n.TEXTURE_2D,re,U,ft.width,ft.height)}for(let ft=0,_e=dt.length;ft<_e;ft++)Q=dt[ft],_t?Ct&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt,kt,Q):e.texImage2D(n.TEXTURE_2D,ft,U,Mt,kt,Q);A.generateMipmaps=!1}else if(_t){if(St){let ft=Zt(tt);e.texStorage2D(n.TEXTURE_2D,re,U,ft.width,ft.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,kt,tt)}else e.texImage2D(n.TEXTURE_2D,0,U,Mt,kt,tt);_(A)&&A.mipmapsAutoUpdate===!0&&M(ut),wt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ft(L,A,X){if(A.image.length!==6)return;let ut=Ot(L,A),ot=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let ct=i.get(ot);if(ot.version!==ct.__version||ut===!0){e.activeTexture(n.TEXTURE0+X);let wt=De.getPrimaries(De.workingColorSpace),nt=A.colorSpace===Ii?null:De.getPrimaries(A.colorSpace),tt=A.colorSpace===Ii||wt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,kt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let It=0;It<6;It++)!Mt&&!kt?U[It]=v(A.image[It],!0,s.maxCubemapSize):U[It]=kt?A.image[It].image:A.image[It],U[It]=Ht(A,U[It]);let Q=U[0],dt=r.convert(A.format,A.colorSpace),_t=r.convert(A.type),St=w(A.internalFormat,dt,_t,A.normalized,A.colorSpace),Ct=A.isVideoTexture!==!0,re=ct.__version===void 0||ut===!0,ft=ot.dataReady,_e=E(A,Q);Rt(n.TEXTURE_CUBE_MAP,A);let Yt;if(A.isDepthTexture){if(St=x(A.format===fs,A.type),re)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,Q.width,Q.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,St,Q.width,Q.height,0,dt,_t,null)}else if(Mt){Ct&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,St,Q.width,Q.height);for(let It=0;It<6;It++){Yt=U[It].mipmaps;for(let be=0;be<Yt.length;be++){let bn=Yt[be];A.format!==Ci?dt!==null?Ct?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be,0,0,bn.width,bn.height,dt,bn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be,St,bn.width,bn.height,0,bn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be,0,0,bn.width,bn.height,dt,_t,bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be,St,bn.width,bn.height,0,dt,_t,bn.data)}}}else{if(Yt=A.mipmaps,Ct&&re){Yt.length>0&&_e++;let It=Zt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,St,It.width,It.height)}for(let It=0;It<6;It++)if(kt){Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,U[It].width,U[It].height,dt,_t,U[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,St,U[It].width,U[It].height,0,dt,_t,U[It].data);for(let be=0;be<Yt.length;be++){let Bi=Yt[be].image[It].image;Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be+1,0,0,Bi.width,Bi.height,dt,_t,Bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be+1,St,Bi.width,Bi.height,0,dt,_t,Bi.data)}}else{Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,dt,_t,U[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,St,dt,_t,U[It]);for(let be=0;be<Yt.length;be++){let bn=Yt[be];Ct?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be+1,0,0,dt,_t,bn.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,be+1,St,dt,_t,bn.image[It])}}}_(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ct.__version=ot.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function bt(L,A,X,ut,ot,ct){let wt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),tt=w(X.internalFormat,wt,nt,X.normalized,X.colorSpace),Mt=i.get(A),kt=i.get(X);if(kt.__renderTarget=A,!Mt.__hasExternalTextures){let U=Math.max(1,A.width>>ct),Q=Math.max(1,A.height>>ct);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,ct,tt,U,Q,A.depth,0,wt,nt,null):e.texImage2D(ot,ct,tt,U,Q,0,wt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,ot,kt.__webglTexture,0,gt(A)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,ot,kt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(L,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let ut=A.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,ct=x(A.stencilBuffer,ot),wt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(A),ct,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(A),ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ct,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let ut=A.textures;for(let ot=0;ot<ut.length;ot++){let ct=ut[ot],wt=r.convert(ct.format,ct.colorSpace),nt=r.convert(ct.type),tt=w(ct.internalFormat,wt,nt,ct.normalized,ct.colorSpace);at(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(A),tt,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(A),tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(L,A,X){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(A.depthTexture);ot.__renderTarget=A;let ct=ut?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||ct.width!==A.width||ct.height!==A.height)&&(ct.width=A.width,ct.height=A.height,A.depthTexture.needsUpdate=!0),ut?st(A.depthTexture,0):K(A.depthTexture,0);let wt=ot.__webglTexture,nt=gt(A),tt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Mt=A.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===us)at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,tt,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,tt,wt,0);else if(A.depthTexture.format===fs)at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,tt,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(L){let A=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=ut}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)Dt(A.__webglFramebuffer[ut],L,ut);else L.texture.mipmaps.length>0?Dt(A.__webglFramebuffer[0],L,0):Dt(A.__webglFramebuffer,L,0);else if(X){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),Kt(A.__webglDepthbuffer[ut],L,!1);else{let ot=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ct)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Kt(A.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,A,X){let ut=i.get(L);A!==void 0&&bt(ut.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&$t(L)}function Pe(L){let A=L.texture,X=i.get(L),ut=i.get(A);L.addEventListener("dispose",I),b(L);let ot=L.textures,ct=L.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,a.memory.textures++),ct){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let tt=0;tt<A.mipmaps.length;tt++)X.__webglFramebuffer[nt][tt]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(wt)for(let nt=0,tt=ot.length;nt<tt;nt++){let Mt=i.get(ot[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&at(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<ot.length;nt++){let tt=ot[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Mt=r.convert(tt.format,tt.colorSpace),kt=r.convert(tt.type),U=w(tt.internalFormat,Mt,kt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),Q=gt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)bt(X.__webglFramebuffer[nt][tt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,tt);else bt(X.__webglFramebuffer[nt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,tt=ot.length;nt<tt;nt++){let Mt=ot[nt],kt=i.get(Mt),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,kt.__webglTexture),Rt(U,Mt),bt(X.__webglFramebuffer,L,Mt,n.COLOR_ATTACHMENT0+nt,U,0),_(Mt)&&M(U)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),Rt(nt,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)bt(X.__webglFramebuffer[tt],L,A,n.COLOR_ATTACHMENT0,nt,tt);else bt(X.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,nt,0);_(A)?M(nt):A.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&$t(L)}function B(L){let A=L.textures;for(let X=0,ut=A.length;X<ut;X++){let ot=A[X];if(_(ot)&&ot.mipmapsAutoUpdate===!0){let ct=S(L),wt=i.get(ot).__webglTexture;e.bindTexture(ct,wt),M(ct),e.unbindTexture()}}}let an=[];function pe(L){if(L.samples>0){if(at(L)===!1){let A=L.textures,X=L.width,ut=L.height,ot=n.COLOR_BUFFER_BIT,ct=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),nt=A.length>1;if(nt)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let kt=i.get(A[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,X,ut,0,0,X,ut,ot,n.NEAREST),l===!0&&(an.length=0,an.push(n.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&an.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let kt=i.get(A[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function gt(L){return Math.min(s.maxSamples,L.samples)}function at(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function me(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ht(L,A){let X=L.colorSpace,ut=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Fr&&X!==Ii&&(De.getTransfer(X)===Xe?(ut!==Ci||ot!==Gn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",X)),A}function Zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=D,this.getTextureUnits=z,this.setTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=lt,this.setTextureCube=st,this.rebindTextures=se,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=at,this.dispose=F}function $w(n,t){function e(i,s=Ii){let r,a=De.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bf)return n.BYTE;if(i===wf)return n.SHORT;if(i===Ka)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Sf)return n.RGB;if(i===Ci)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Qa)return n.RED;if(i===Uh)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===zh)return n.RGBA_INTEGER;if(i===Tl||i===El||i===Al||i===Sl)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===Bh||i===Hh||i===Gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===Wh||i===qh||i===Xh||i===Yh||i===Rl||i===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vh||i===Wh)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xh)return r.COMPRESSED_R11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rl)return r.COMPRESSED_RG11_EAC;if(i===$h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Jh||i===Kh||i===Qh||i===jh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lu)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cu||i===hu||i===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cu)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===du||i===fu||i===Cl||i===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new nl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:Zw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends ds{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new $f,m={},v=e.getContextAttributes(),_=null,M=null,S=[],w=[],x=new mt,E=null,b=null,T=new Qn;T.viewport=new Ce;let C=new Qn;C.viewport=new Ce;let I=[T,C],P=new Ch,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=S[G];return K===void 0&&(K=new Oa,S[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=S[G];return K===void 0&&(K=new Oa,S[G]=K),K.getGripSpace()},this.getHand=function(G){let K=S[G];return K===void 0&&(K=new Oa,S[G]=K),K.getHandSpace()};function V(G){let K=w.indexOf(G.inputSource);if(K===-1)return;let et=S[K];et!==void 0&&(et.update(G.inputSource,G.frame,c||a),et.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<S.length;G++){let K=w[G];K!==null&&(w[G]=null,S[G].disconnect(K))}N=null,F=null,p.reset();for(let G in m)delete m[G];if(t.setRenderTarget(_),f=null,d=null,u=null,s=null,M=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),b!==null){let G=b.camera;G.fov=b.fov,G.zoom=b.zoom,G.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,lt=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?fs:us,lt=v.stencil?Zr:Qi);let xt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new li(d.textureWidth,d.textureHeight,{format:Ci,type:Gn,depthTexture:new Ji(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new li(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(G){for(let K=0;K<G.removed.length;K++){let et=G.removed[K],lt=w.indexOf(et);lt>=0&&(w[lt]=null,S[lt].disconnect(et))}for(let K=0;K<G.added.length;K++){let et=G.added[K],lt=w.indexOf(et);if(lt===-1){for(let xt=0;xt<S.length;xt++)if(xt>=w.length){w.push(et),lt=xt;break}else if(w[xt]===null){w[xt]=et,lt=xt;break}if(lt===-1)break}let st=S[lt];st&&st.connect(et)}}function q(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,et=G.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(et=p.depthFar)),P.near=C.near=T.near=K,P.far=C.far=T.far=et,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=G.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let lt=G.parent,st=P.cameras;q(P,lt);for(let xt=0;xt<st.length;xt++)q(st[xt],lt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),b===null&&G.isPerspectiveCamera&&(b={camera:G,fov:G.fov,zoom:G.zoom}),D(G,P,lt)};function D(G,K,et){et===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(et.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=th*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(G){return m[G]};let z=null;function W(G,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;et.length!==P.cameras.length&&(P.cameras.length=0,lt=!0);for(let Tt=0;Tt<et.length;Tt++){let Rt=et[Tt],Ot=null;if(f!==null)Ot=f.getViewport(Rt);else{let yt=u.getViewSubImage(d,Rt);Ot=yt.viewport,Tt===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let rt=I[Tt];rt===void 0&&(rt=new Qn,rt.layers.enable(Tt),rt.viewport=new Ce,I[Tt]=rt),rt.matrix.fromArray(Rt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Rt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Tt===0&&(P.matrix.copy(rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),lt===!0&&P.cameras.push(rt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Tt=u.getDepthInformation(et[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(Tt,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Tt=0;Tt<et.length;Tt++){let Rt=et[Tt].camera;if(Rt){let Ot=m[Rt];Ot||(Ot=new nl,m[Rt]=Ot);let rt=u.getCameraImage(Rt);Ot.sourceTexture=rt}}}}for(let et=0;et<S.length;et++){let lt=w[et],st=S[et];lt!==null&&st!==void 0&&st.update(lt,K,c||a)}z&&z(G,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let ht=new Ng;ht.setAnimationLoop(W),this.setAnimationLoop=function(G){z=G},this.dispose=function(){}}},Kw=new ne,Wg=new ue;Wg.set(-1,0,0,0,1,0,0,0,1);function Qw(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,kf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,M=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Kw.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jw(n,t,e,i){let s={},r={};function a(v,_){let M=_.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let _=n.createBuffer(),M=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,x=M.length;w<x;w++){let E=M[w];if(Array.isArray(E))for(let b=0,T=E.length;b<T;b++)h(E[b],w,b,S);else h(E,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,_,M,S){if(d(v,_,M,S)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let b=0;b<x.length;b++){let T=x[b],C=y(T,!0);u(T,v.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function u(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function d(v,_,M,S){let w=v.value,x=_+"_"+M;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let E=S[x],b=!1;for(let T=0;T<w.length;T++)f(w[T],E,T)===!0&&(b=!0);return b}return f(w,S,x)}function f(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let S=_[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let _=v.uniforms,M=0,S=16;for(let x=0,E=_.length;x<E;x++){let b=Array.isArray(_[x])?_[x]:[_[x]];for(let T=0,C=b.length;T<C;T++){let I=b[T],P=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(_[x])||Array.isArray(I.value),F=M;for(let O=0,Z=P.length;O<Z;O++){let q=P[O],D=y(q,N),z=M%S,W=z%D.boundary,ht=z+W;M+=W,ht!==0&&S-ht<D.storage&&(M+=S-ht),O===0&&(F=M),M+=D.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let w=M%S;return w>0&&(M+=S-w),v.__size=M,v.__cache={},this}function y(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let _=v.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var t2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function e2(){return ps===null&&(ps=new Zi(t2,16,16,ur,ci),ps.name="DFG_LUT",ps.minFilter=gn,ps.magFilter=gn,ps.wrapS=cs,ps.wrapT=cs,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var _u=class{constructor(t={}){let{canvas:e=eg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,p=new Set([zh,Fh,Uh]),m=new Set([Gn,Qi,Ka,Zr,Nh,kh]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,x=[],E=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,P=null,N=null,F=null;this._outputColorSpace=Tn;let V=0,O=0,Z=null,q=-1,D=null,z=new Ce,W=new Ce,ht=null,G=new Bt(0),K=0,et=e.width,lt=e.height,st=1,xt=null,Ut=null,Tt=new Ce(0,0,et,lt),Rt=new Ce(0,0,et,lt),Ot=!1,rt=new ir,yt=new sh,pt=!1,Ft=!1,bt=new ne,Kt=new k,Dt=new Ce,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Pe(){return Z===null?st:1}let B=i;function an(R,H){return e.getContext(R,H)}let pe,gt,at,me,Ht,Zt,L,A,X,ut,ot,ct,wt,nt,tt,Mt,kt,U,Q,dt,_t,St,Ct;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",It,!1),B===null){let H="webgl2";if(B=an(H,R),B===null)throw an(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ee("WebGLRenderer: "+R.message),R}function re(){pe=new db(B),pe.init(),_t=new $w(B,pe),gt=new eb(B,pe,t,_t),at=new Xw(B,pe),gt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),P=B.createFramebuffer(),N=B.createFramebuffer(),F=B.createFramebuffer(),me=new mb(B),Ht=new Lw,Zt=new Yw(B,pe,at,Ht,gt,_t,me),L=new ub(T),A=new p_(B),St=new jM(B,A),X=new fb(B,A,me,St),ut=new xb(B,X,A,St,me),U=new gb(B,gt,Zt),tt=new nb(Ht),ot=new Pw(T,L,pe,gt,St,tt),ct=new Qw(T,Ht),wt=new Nw,nt=new Bw(pe),kt=new QM(T,L,at,ut,g,l),Mt=new qw(T,ut,gt),Ct=new jw(B,me,gt,at),Q=new tb(B,pe,me),dt=new pb(B,pe,me),me.programs=ot.programs,T.capabilities=gt,T.extensions=pe,T.properties=Ht,T.renderLists=wt,T.shadowMap=Mt,T.state=at,T.info=me}y!==Gn&&(b=new vb(y,e.width,e.height,o,s,r));let ft=new Zf(T,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R===void 0||R===st||(st=R,this.setSize(et,lt,!1))},this.getSize=function(R){return R.set(et,lt)},this.setSize=function(R,H,J=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=R,lt=H,e.width=Math.floor(R*st),e.height=Math.floor(H*st),J===!0&&(e.style.width=R+"px",e.style.height=H+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(et*st,lt*st).floor()},this.setDrawingBufferSize=function(R,H,J){et=R,lt=H,st=J,e.width=Math.floor(R*J),e.height=Math.floor(H*J),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(y===Gn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,H,J,Y){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,H,J,Y),at.viewport(z.copy(Tt).multiplyScalar(Pe()).round())},this.getScissor=function(R){return R.copy(Rt)},this.setScissor=function(R,H,J,Y){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,H,J,Y),at.scissor(W.copy(Rt).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(R){at.setScissorTest(Ot=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){Ut=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let Y=0;if(R){let $=!1;if(Z!==null){let Et=Z.texture.format;$=p.has(Et)}if($){let Et=Z.texture.type,Gt=m.has(Et),At=kt.getClearColor(),Nt=kt.getClearAlpha(),Qt=At.r,ae=At.g,Le=At.b;Gt?(v[0]=Qt,v[1]=ae,v[2]=Le,v[3]=Nt,B.clearBufferuiv(B.COLOR,0,v)):(_[0]=Qt,_[1]=ae,_[2]=Le,_[3]=Nt,B.clearBufferiv(B.COLOR,0,_))}else Y|=B.COLOR_BUFFER_BIT}H&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),b!==null&&b.dispose(),kt.dispose(),wt.dispose(),nt.dispose(),Zt.dispose(),Ht.dispose(),L.dispose(),ut.dispose(),X.dispose(),St.dispose(),Ct.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",_m),ft.removeEventListener("sessionend",Mm),Rr.stop()};function _e(R){R.preventDefault(),Lf("WebGLRenderer: Context Lost."),C=!0}function Yt(){Lf("WebGLRenderer: Context Restored."),C=!1;let R=me.autoReset,H=Mt.enabled,J=Mt.autoUpdate,Y=Mt.needsUpdate,$=Mt.type;re(),me.autoReset=R,Mt.enabled=H,Mt.autoUpdate=J,Mt.needsUpdate=Y,Mt.type=$}function It(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function be(R){let H=R.target;H.removeEventListener("dispose",be),bn(H)}function bn(R){Bi(R),Ht.remove(R)}function Bi(R){let H=Ht.get(R).programs;H!==void 0&&(H.forEach(function(J){ot.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,Y,$,Et){H===null&&(H=$t);let Gt=$.isMesh&&$.matrixWorld.determinantAffine()<0,At=Hy(R,H,J,Y,$);at.setMaterial(Y,Gt);let Nt=J.index,Qt=1;if(Y.wireframe===!0){if(Nt=X.getWireframeAttribute(J),Nt===void 0)return;Qt=2}let ae=J.drawRange,Le=J.attributes.position,Xt=ae.start*Qt,Se=(ae.start+ae.count)*Qt;Et!==null&&(Xt=Math.max(Xt,Et.start*Qt),Se=Math.min(Se,(Et.start+Et.count)*Qt)),Nt!==null?(Xt=Math.max(Xt,0),Se=Math.min(Se,Nt.count)):Le!=null&&(Xt=Math.max(Xt,0),Se=Math.min(Se,Le.count));let mn=Se-Xt;if(mn<0||mn===1/0)return;St.setup($,Y,At,J,Nt);let tn,Ke=Q;if(Nt!==null&&(tn=A.get(Nt),Ke=dt,Ke.setIndex(tn)),$.isMesh)Y.wireframe===!0?(at.setLineWidth(Y.wireframeLinewidth*Pe()),Ke.setMode(B.LINES)):Ke.setMode(B.TRIANGLES);else if($.isLine){let $n=Y.linewidth;$n===void 0&&($n=1),at.setLineWidth($n*Pe()),$.isLineSegments?Ke.setMode(B.LINES):$.isLineLoop?Ke.setMode(B.LINE_LOOP):Ke.setMode(B.LINE_STRIP)}else $.isPoints?Ke.setMode(B.POINTS):$.isSprite&&Ke.setMode(B.TRIANGLES);if($.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ke.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $n=$._multiDrawStarts,Vt=$._multiDrawCounts,oi=$._multiDrawCount,We=Nt?A.get(Nt).bytesPerElement:1,Cr=Ht.get(Y).currentProgram.getUniforms();for(let Zn=0;Zn<oi;Zn++)Cr.setValue(B,"_gl_DrawID",Zn),Ke.render($n[Zn]/We,Vt[Zn])}else if($.isInstancedMesh)Ke.renderInstances(Xt,mn,$.count);else if(J.isInstancedBufferGeometry){let $n=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,$n);Ke.renderInstances(Xt,mn,Vt)}else Ke.render(Xt,mn)};function vm(R,H,J,Y){I!==null&&R.isNodeMaterial&&I.setObject(Y,R),pt===!0&&tt.setState(R,J,!1),R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,Po(R,H,Y),R.side=cr,R.needsUpdate=!0,Po(R,H,Y),R.side=ln):Po(R,H,Y)}this.compile=function(R,H,J=null){J===null&&(J=R),I!==null&&I.renderStart(R,H,J),w=nt.get(J),w.init(H),E.push(w),J.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),R!==J&&R.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ft=this.localClippingEnabled,pt=tt.init(this.clippingPlanes,Ft),pt===!0&&tt.setGlobalState(this.clippingPlanes,H),I!==null&&Mt.render(w.state.shadowsArray,J,H);let Y=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Et=$.material;if(Et)if(Array.isArray(Et))for(let Gt=0;Gt<Et.length;Gt++){let At=Et[Gt];vm(At,J,H,$),Y.add(At)}else vm(Et,J,H,$),Y.add(Et)}),w=E.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(R,H,J=null){let Y=this.compile(R,H,J);return new Promise($=>{function Et(){if(Y.forEach(function(Gt){let Nt=Ht.get(Gt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Gt)}),Y.size===0){$(R);return}setTimeout(Et,10)}pe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let gd=null;function Oy(R){gd&&gd(R)}function _m(){Rr.stop()}function Mm(){Rr.start()}let Rr=new Ng;Rr.setAnimationLoop(Oy),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(R){gd=R,ft.setAnimationLoop(R),R===null?Rr.stop():Rr.start()},ft.addEventListener("sessionstart",_m),ft.addEventListener("sessionend",Mm),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,H);let J=ft.enabled===!0&&ft.isPresenting===!0,Y=b!==null&&(Z===null||J)&&b.begin(T,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(H),H=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,H,Z),w=nt.get(R,E.length),w.init(H),w.state.textureUnits=Zt.getTextureUnits(),E.push(w),bt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?yt.setFromArrayCamera(H):rt.setFromProjectionMatrix(bt,Si,H.reversedDepth),Ft=this.localClippingEnabled,pt=tt.init(this.clippingPlanes,Ft),S=wt.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Gt=T.xr.getDepthSensingMesh();Gt!==null&&xd(Gt,H,-1/0,T.sortObjects)}xd(R,H,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&S.sort(xt,Ut),se=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,se&&kt.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),pt===!0&&tt.beginShadows();let $=w.state.shadowsArray;if(Mt.render($,R,H),pt===!0&&tt.endShadows(),(Y&&b.hasRenderPass())===!1){let Gt=S.opaque,At=S.transmissive;if(w.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(At.length>0)for(let Qt=0,ae=Nt.length;Qt<ae;Qt++){let Le=Nt[Qt];wm(Gt,At,R,Le)}se&&kt.render(R);for(let Qt=0,ae=Nt.length;Qt<ae;Qt++){let Le=Nt[Qt];bm(S,R,Le,Le.viewport)}}else At.length>0&&wm(Gt,At,R,H),se&&kt.render(R),bm(S,R,H)}Z!==null&&O===0&&(Zt.updateMultisampleRenderTarget(Z),Zt.updateRenderTargetMipmap(Z)),Y&&b.end(T),R.isScene===!0&&R.onAfterRender(T,R,H),St.resetDefaultState(),q=-1,D=null,E.pop(),E.length>0?(w=E[E.length-1],Zt.setTextureUnits(w.state.textureUnits),pt===!0&&tt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function xd(R,H,J,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Gt=H.isArrayCamera?yt:rt;if(!R.frustumCulled||R.intersectsFrustum(Gt)){Y&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(bt);let At=ut.update(R),Nt=R.material;Nt.visible&&S.push(R,At,Nt,J,Dt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Gt=H.isArrayCamera?yt:rt;if(!R.frustumCulled||R.intersectsFrustum(Gt)){let At=ut.update(R),Nt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(bt)),Array.isArray(Nt)){let Qt=At.groups;for(let ae=0,Le=Qt.length;ae<Le;ae++){let Xt=Qt[ae],Se=Nt[Xt.materialIndex];Se&&Se.visible&&S.push(R,At,Se,J,Dt.z,Xt,H)}}else Nt.visible&&S.push(R,At,Nt,J,Dt.z,null,H)}}}let Et=R.children;for(let Gt=0,At=Et.length;Gt<At;Gt++)xd(Et[Gt],H,J,Y)}function bm(R,H,J,Y){let{opaque:$,transmissive:Et,transparent:Gt}=R;w.setupLightsView(J),pt===!0&&tt.setGlobalState(T.clippingPlanes,J),Y&&at.viewport(z.copy(Y)),$.length>0&&lc($,H,J),Et.length>0&&lc(Et,H,J),Gt.length>0&&lc(Gt,H,J),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function wm(R,H,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Xt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new li(1,1,{generateMipmaps:!0,type:Xt?ci:Gn,minFilter:Ki,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Et=w.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||z;Et.setSize(Gt.z*T.transmissionResolutionScale,Gt.w*T.transmissionResolutionScale);let At=T.getRenderTarget(),Nt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(Et),T.getClearColor(G),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),se&&kt.render(J);let ae=T.toneMapping;T.toneMapping=Ri;let Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),pt===!0&&tt.setGlobalState(T.clippingPlanes,Y),lc(R,J,Y),Zt.updateMultisampleRenderTarget(Et),Zt.updateRenderTargetMipmap(Et),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Se=0,mn=H.length;Se<mn;Se++){let tn=H[Se],{object:Ke,geometry:$n,material:Vt,group:oi}=tn;if(Vt.side===ln&&Ke.layers.test(Y.layers)){let We=Vt.side;Vt.side=Nn,Vt.needsUpdate=!0,Tm(Ke,J,Y,$n,Vt,oi),Vt.side=We,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Zt.updateMultisampleRenderTarget(Et),Zt.updateRenderTargetMipmap(Et))}T.setRenderTarget(At,Nt,Qt),T.setClearColor(G,K),Le!==void 0&&(Y.viewport=Le),T.toneMapping=ae}function lc(R,H,J){let Y=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Et=R.length;$<Et;$++){let Gt=R[$],{object:At,geometry:Nt,group:Qt}=Gt,ae=Gt.material;ae.allowOverride===!0&&Y!==null&&(ae=Y),At.layers.test(J.layers)&&Tm(At,H,J,Nt,ae,Qt)}}function Tm(R,H,J,Y,$,Et){I!==null&&$.isNodeMaterial&&I.setObject(R,$),R.onBeforeRender(T,H,J,Y,$,Et),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(T,H,J,Y,R,Et),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=Nn,$.needsUpdate=!0,T.renderBufferDirect(J,H,Y,$,R,Et),$.side=cr,$.needsUpdate=!0,T.renderBufferDirect(J,H,Y,$,R,Et),$.side=ln):T.renderBufferDirect(J,H,Y,$,R,Et),R.onAfterRender(T,H,J,Y,$,Et)}function Em(R){let H=0;for(let J of R)J.texture!==null&&H++;return H}function Po(R,H,J){H.isScene!==!0&&(H=$t);let Y=Ht.get(R),$=w.state.lights,Et=w.state.shadowsArray,Gt=$.state.version,At=ot.getParameters(R,$.state,Et,H,J,w.state.lightProbeGridArray),Nt=ot.getProgramCacheKey(At),Qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,ae),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",be),Qt=new Map,Y.programs=Qt,Y.programVariants=new Map);let Le=Qt.get(Nt);if(Le!==void 0){if(Y.currentProgram===Le&&Y.lightsStateVersion===Gt)return Sm(R,At),Le}else At.uniforms=ot.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,J,At),R.onBeforeCompile(At,T),Le=ot.acquireProgram(At,Nt),Qt.set(Nt,Le),Y.uniforms=At.uniforms;let Xt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=tt.uniform),Sm(R,At),Y.needsLights=Vy(R),Y.lightsStateVersion=Gt,Y.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.sunLights.value=$.state.sun,Xt.sunLightShadows.value=$.state.sunShadow,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.sunShadowMatrix.value=$.state.sunShadowMatrix,Xt.sunShadowCascade.value=$.state.sunShadowCascade,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Em(w.state.lightProbeGridArray),Y.currentProgram=Le,Y.uniformsList=null,Le}function By(R,H,J,Y,$){let Et=Ht.get(R),Gt=Et.currentProgram.id+","+Y+","+$,At=Et.programVariants.get(Gt);return At===void 0?(At=Po(R,H,J),Et.programVariants.set(Gt,At)):(Et.currentProgram=At,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=$),At}function Am(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=ja.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Sm(R,H){let J=Ht.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Hy(R,H,J,Y,$){H.isScene!==!0&&(H=$t),Zt.resetTextureUnits();let Et=H.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,At=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:De.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Qt=L.get(Y.envMap||Gt,Nt),ae=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Le=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xt=!!J.morphAttributes.position,Se=!!J.morphAttributes.normal,mn=!!J.morphAttributes.color,tn=Ri;Y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(tn=T.toneMapping);let Ke=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,$n=Ke!==void 0?Ke.length:0,Vt=Ht.get(Y),oi=w.state.lights;if(pt===!0&&(Ft===!0||R!==D)){let nn=R===D&&Y.id===q;tt.setState(Y,R,nn)}let We=!1,Cr=!1;Y.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==oi.state.version||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==Qt||Y.fog===!0&&Vt.fog!==Et||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==tt.numPlanes||Vt.numIntersection!==tt.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==Le||Vt.morphTargets!==Xt||Vt.morphNormals!==Se||Vt.morphColors!==mn||Vt.morphTargetsCount!==$n||Vt.numLightProbeGrids!==Em(w.state.lightProbeGridArray)?We=!0:(Vt.outputColorSpace!==At||Vt.toneMapping!==tn)&&(Cr=!0):(We=!0,Vt.__version=Y.version);let Zn=Vt.currentProgram;(We===!0||Cr===!0)&&(Zn=Cr===!0?By(Y,H,$,At,tn):Po(Y,H,$),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Zn,Vt));let cc=!1,Ks=!1,Ir=!1,He=Zn.getUniforms(),Ln=Vt.uniforms;if(at.useProgram(Zn.program)&&(cc=!0,Ks=!0,Ir=!0),Y.id!==q&&(q=Y.id,Ks=!0),cc||D!==R){at.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(B,"projectionMatrix",R.projectionMatrix),He.setValue(B,"viewMatrix",R.matrixWorldInverse);let An=He.map.cameraPosition;An!==void 0&&An.setValue(B,Kt.setFromMatrixPosition(R.matrixWorld)),gt.logarithmicDepthBuffer&&He.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&He.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,Ks=!0,Ir=!0)}if(Vt.needsLights&&(oi.state.sunShadowMap.length>0&&He.setValue(B,"sunShadowMap",oi.state.sunShadowMap,Zt),oi.state.directionalShadowMap.length>0&&He.setValue(B,"directionalShadowMap",oi.state.directionalShadowMap,Zt),oi.state.spotShadowMap.length>0&&He.setValue(B,"spotShadowMap",oi.state.spotShadowMap,Zt),oi.state.pointShadowMap.length>0&&He.setValue(B,"pointShadowMap",oi.state.pointShadowMap,Zt)),$.isSkinnedMesh){He.setOptional(B,$,"bindMatrix"),He.setOptional(B,$,"bindMatrixInverse");let nn=$.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),He.setValue(B,"boneTexture",nn.boneTexture,Zt))}$.isBatchedMesh&&(He.setOptional(B,$,"batchingTexture"),He.setValue(B,"batchingTexture",$._matricesTexture,Zt),He.setOptional(B,$,"batchingIdTexture"),He.setValue(B,"batchingIdTexture",$._indirectTexture,Zt),He.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&He.setValue(B,"batchingColorTexture",$._colorsTexture,Zt));let Hi=J.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&U.update($,J,Zn),(Ks||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,He.setValue(B,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Ln.envMapIntensity.value=H.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=e2()),Ks){if(He.setValue(B,"toneMappingExposure",T.toneMappingExposure),Vt.needsLights&&Gy(Ln,Ir),Et&&Y.fog===!0&&ct.refreshFogUniforms(Ln,Et),ct.refreshMaterialUniforms(Ln,Y,st,lt,w.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let nn=M,An=0;for(let as of w.state.lightProbeGridArray)as.texture!==null&&(nn.textures[An]=as.texture,nn.min[An]=as.boundingBox.min,nn.max[An]=as.boundingBox.max,nn.resolution[An]=as.resolution,nn.intensity[An]=as.intensity,An++);for(let as in nn)nn[as].length=An;Ln.probesSH.value=nn.textures,Ln.probesMin.value=nn.min,Ln.probesMax.value=nn.max,Ln.probesResolution.value=nn.resolution,Ln.probesIntensity.value=nn.intensity}ja.upload(B,Am(Vt),Ln,Zt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ja.upload(B,Am(Vt),Ln,Zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&He.setValue(B,"center",$.center),He.setValue(B,"modelViewMatrix",$.modelViewMatrix),He.setValue(B,"normalMatrix",$.normalMatrix),He.setValue(B,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let nn=Y.uniformsGroups;for(let An=0,as=nn.length;An<as;An++){let Cm=nn[An];Ct.update(Cm,Zn),Ct.bind(Cm,Zn)}}return Zn}function Gy(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Vy(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,H,J){let Y=Ht.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=H,Ht.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let J=Ht.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){Z=R,V=H,O=J;let Y=null,$=!1,Et=!1;if(R){let At=Ht.get(R);if(At.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(B.FRAMEBUFFER,At.__webglFramebuffer),z.copy(R.viewport),W.copy(R.scissor),ht=R.scissorTest,at.viewport(z),at.scissor(W),at.setScissorTest(ht),q=-1;return}else if(At.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(At.__hasExternalTextures)Zt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(At.__boundDepthTexture!==ae){if(ae!==null&&Ht.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);let Qt=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?Y=Qt[H][J]:Y=Qt[H],$=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?Y=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?Y=Qt[J]:Y=Qt,z.copy(R.viewport),W.copy(R.scissor),ht=R.scissorTest}else z.copy(Tt).multiplyScalar(st).round(),W.copy(Rt).multiplyScalar(st).round(),ht=Ot;if(J!==0&&(Y=P),at.bindFramebuffer(B.FRAMEBUFFER,Y)&&at.drawBuffers(R,Y),at.viewport(z),at.scissor(W),at.setScissorTest(ht),$){let At=Ht.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,J)}else if(Et){let At=H;for(let Nt=0;Nt<R.textures.length;Nt++){let Qt=Ht.get(R.textures[Nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Nt,Qt.__webglTexture,J,At)}}else if(R!==null&&J!==0){let At=Ht.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,J)}q=-1};function Rm(R){let H=Ht.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=gt.textureFormatReadable(R.format),H.__typeReadable=gt.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,J,Y,$,Et,Gt,At=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Qt=at.getBoundFramebuffer(B.READ_FRAMEBUFFER);at.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);try{let ae=R.textures[At],Le=ae.format,Xt=ae.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let Se=Rm(ae);if(Se.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-$&&B.readPixels(H,J,Y,$,_t.convert(Le),_t.convert(Xt),Et)}finally{at.bindFramebuffer(B.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,Y,$,Et,Gt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-$){let Qt=at.getBoundFramebuffer(B.READ_FRAMEBUFFER);at.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);let ae=R.textures[At],Le=ae.format,Xt=ae.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let Se=Rm(ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(H,J,Y,$,_t.convert(Le),_t.convert(Xt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(B.READ_FRAMEBUFFER,Qt);let tn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ig(B,tn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mn),B.deleteSync(tn),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){let Y=Math.pow(2,-J),$=Math.floor(R.image.width*Y),Et=Math.floor(R.image.height*Y),Gt=H!==null?H.x:0,At=H!==null?H.y:0;Zt.setTexture2D(R,0),at.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Gt,At,$,Et),at.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,Y=null,$=0,Et=0){let Gt,At,Nt,Qt,ae,Le,Xt,Se,mn,tn=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(J!==null)Gt=J.max.x-J.min.x,At=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Qt=J.min.x,ae=J.min.y,Le=J.isBox3?J.min.z:0;else{let He=Math.pow(2,-$);Gt=Math.floor(R.width*He),At=Math.floor(R.height*He),R.isDataArrayTexture?Nt=tn.depth:R.isData3DTexture?Nt=Math.floor(tn.depth*He):Nt=1,Qt=0,ae=0,Le=0}Y!==null?(Xt=Y.x,Se=Y.y,mn=Y.z):(Xt=0,Se=0,mn=0);let Ke=_t.convert(H.format),$n=_t.convert(H.type),Vt;H.isData3DTexture?(Zt.setTexture3D(H,0),Vt=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Zt.setTexture2DArray(H,0),Vt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(H,0),Vt=B.TEXTURE_2D),at.activeTexture(B.TEXTURE0),at.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),at.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),at.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let oi=at.getParameter(B.UNPACK_ROW_LENGTH),We=at.getParameter(B.UNPACK_IMAGE_HEIGHT),Cr=at.getParameter(B.UNPACK_SKIP_PIXELS),Zn=at.getParameter(B.UNPACK_SKIP_ROWS),cc=at.getParameter(B.UNPACK_SKIP_IMAGES);at.pixelStorei(B.UNPACK_ROW_LENGTH,tn.width),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tn.height),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Qt),at.pixelStorei(B.UNPACK_SKIP_ROWS,ae),at.pixelStorei(B.UNPACK_SKIP_IMAGES,Le);let Ks=R.isDataArrayTexture||R.isData3DTexture,Ir=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let He=Ht.get(R),Ln=Ht.get(H),Hi=Ht.get(He.__renderTarget),nn=Ht.get(Ln.__renderTarget);at.bindFramebuffer(B.READ_FRAMEBUFFER,Hi.__webglFramebuffer),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let An=0;An<Nt;An++)Ks&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,$,Le+An),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(H).__webglTexture,Et,mn+An)),B.blitFramebuffer(Qt,ae,Qt+Gt,ae+At,Xt,Se,Xt+Gt,Se+At,B.DEPTH_BUFFER_BIT,B.NEAREST);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Ht.has(R)){let He=Ht.get(R),Ln=Ht.get(H);at.bindFramebuffer(B.READ_FRAMEBUFFER,N),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Hi=0;Hi<Nt;Hi++)Ks?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,$,Le+Hi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,He.__webglTexture,$),Ir?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,Et,mn+Hi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,Et),$!==0?B.blitFramebuffer(Qt,ae,Qt+Gt,ae+At,Xt,Se,Xt+Gt,Se+At,B.COLOR_BUFFER_BIT,B.NEAREST):Ir?B.copyTexSubImage3D(Vt,Et,Xt,Se,mn+Hi,Qt,ae,Gt,At):B.copyTexSubImage2D(Vt,Et,Xt,Se,Qt,ae,Gt,At);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ir?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Vt,Et,Xt,Se,mn,Gt,At,Nt,Ke,$n,tn.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Et,Xt,Se,mn,tn.width,tn.height,Nt,Ke,tn.data):B.texSubImage3D(Vt,Et,Xt,Se,mn,Gt,At,Nt,Ke,$n,tn):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Xt,Se,Gt,At,Ke,$n,tn.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Xt,Se,tn.width,tn.height,Ke,tn.data):B.texSubImage2D(B.TEXTURE_2D,Et,Xt,Se,Gt,At,Ke,$n,tn);at.pixelStorei(B.UNPACK_ROW_LENGTH,oi),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,We),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Cr),at.pixelStorei(B.UNPACK_SKIP_ROWS,Zn),at.pixelStorei(B.UNPACK_SKIP_IMAGES,cc),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),at.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){V=0,O=0,Z=null,at.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Nu={};Im(Nu,{DUTIES:()=>oo,GATE:()=>Fn,HAUL:()=>mp,MUSTER:()=>is,ORDERS:()=>Sp,SLOT:()=>pp,addCart:()=>Lu,assault:()=>hx,assign:()=>Gl,bars:()=>D2,cartFor:()=>xp,dutyDone:()=>Hs,fallen:()=>bp,finish:()=>ra,goal:()=>L2,hitCart:()=>gp,inside:()=>ro,parley:()=>Ap,settle:()=>_p,shut:()=>yp,siege:()=>Ep,startBattle:()=>Du,stepWar:()=>Mp,warUses:()=>wp,yields:()=>vp});var qt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ye=(n,t,e)=>n+(t-n)*e,le=(n,t,e)=>{let i=qt((e-n)/(t-n));return i*i*(3-2*i)};function te(n,t=0,e=0){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,873357470);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,1597334677),((i^i>>>15)>>>0)/4294967296}function ji(n){let t=0;return()=>te(n,++t,77)}var qg=n=>n*n*n*(n*(n*6-15)+10);function Vn(n,t){let e=Math.floor(n),i=Math.floor(t),s=qg(n-e),r=qg(t-i);return ye(ye(te(e,i),te(e+1,i),s),ye(te(e,i+1),te(e+1,i+1),s),r)*2-1}function dr(n,t,e=4){let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Vn(n,t),n=n*2.03+17.1,t=t*2.03-9.7,i*=.5;return s}function io(n,t,e=5){let i=.5,s=0,r=1;for(let a=0;a<e;a++){let o=1-Math.abs(Vn(n,t)),l=o*o*r;s+=i*l,r=qt(l*1.6),n=n*2.07+5.3,t=t*2.07+11.9,i*=.5}return s}var wu=[["garden",19,13,0,0],["garden",-23,-2,.2,0],["wood",-22,12.4,.5,1.3],["block",-19.6,11,0,.5],["line",5,20.6,.1,0],["hay",25.5,18.5,0,1.9],["hay",-28,15,0,1.7],["hay",-25.6,17.4,0,1.5],["stall",-2.5,-15,.15,1.5],["wain",20.5,-2.6,2.2,1.5],["table",13,-10.4,1.57,.3],["table",9,-12.9,3.14,.3],["log",6.9,-6.9,-2.1,0],["log",8.6,-5.5,3.3,0],["log",11.3,-6.4,2.2,0],["bench",12.2,21.9,3.5,0],["bench",-10.7,-24.1,.5,0]],Jf=(n,t)=>[n,t,Math.atan2(9-n,-8-t),"sit"],Xg=[Jf(6.9,-6.9),Jf(8.6,-5.5),Jf(11.3,-6.4),[13.6,-10.9,-1.57,"sit"],[13.6,-9.9,-1.57,"sit"],[8.5,-13.5,0,"sit"],[9.6,-13.5,0,"sit"],[6.2,-9.6,1,"talk"],[7.4,-10.8,-.9,"listen"]],Kf=[{name:"Hesta Rook",look:"folk2",day:[[19,10.9,0,"crouch"],[5.4,19.8,.1,"work"],[20.6,15.2,3.1,"crouch"]]},{name:"Ned Coppin",look:"folk",day:[[-19.9,10.2,.3,"work"],[-21,10.9,.5,"work"],[-8,-11.6,2.8,null]]},{name:"Joan Pell",look:"folk2",day:[[-2.3,-16.2,.15,null]]},{name:"Hugh Dray",look:"folk3",day:[[-3.3,-13.2,2.9,"talk"],[19,-4.4,.6,"work"]]},{name:"Sib Alder",look:"folk2",day:[[-2,-13.1,3.6,"listen"],[-22.6,-4.4,.2,"crouch"],[-8.2,-14.9,.2,null]]},{name:"Old Gib",look:"folk",day:[[12.3,21.8,3.5,"sit"]]}],Yg={"Wat Pellow":1,"Ines Carrow":3,"Dunstan Hale":5};function Tu(n,t,e,i){let s=o=>[i.x+o[0],i.z+o[1],o[2],o[3]],r=t+(te(n.seat,7)-.5)*.8;if(n.name in Yg)return r>18&&r<22.5?s(Xg[Yg[n.name]]):void 0;let a=Kf[n.seat];if(a)return r>6.4&&r<18?s(a.day[Math.floor((e+n.seat*17)/50)%a.day.length]):r>=18&&r<21.5?s(Xg[[0,2,4,7,8,6][n.seat]]):null}var Eu=n=>{let t=Math.cos(n.rot),e=Math.sin(n.rot),i=n.w*.18,s=n.d/2+.75;return{x:n.x+i*t+s*e,z:n.z-i*e+s*t}};var xn=360,bi=288,Pi=2*xn/bi,jr=330,ts=bi+1,Li=n=>30+45*Math.sin(n*.011)+20*Math.sin(n*.027+1),Qr=Li(0),xs={x:Qr,z:0,half:28,w:2.6},fr={x0:50,x1:69,z:238,w:1.5,y:1.1},ni=[{id:"home",name:"Sallow End",x:-200,z:50,r:46,y:8,safe:!0,bell:"the Goodwife"},{id:"quay",name:"Tarry Quay",x:34,z:236,r:26,y:2.6,safe:!0},{id:"bridge",name:"Kettlebridge",x:Qr+46,z:-4,r:20,y:5},{id:"gloam",name:"Hob's Clearing",x:190,z:-40,r:20,y:10,bell:"Old Hob"},{id:"shard",name:"The Widow's Shelf",x:206,z:-226,r:19,y:47,bell:"the Widow"},{id:"fen",name:"The Sunken Chapel",x:222,z:218,r:20,y:1.5,bell:"Drowned Tom"},{id:"reed",name:"Reedgate",x:268,z:118,r:27,y:2.4},{id:"barrow",name:"The Shearers",x:-176,z:-226,r:15,y:21}],ge=n=>ni.find(t=>t.id===n),ys=[[[-200,50],[-150,46],[-95,20],[-40,10],[Qr-28,0,4]],[[Qr+28,0,4],[Qr+60,-4],[120,-2],[152,-24],[190,-40]],[[190,-40],[214,-78,13],[188,-118,21],[222,-150,29],[184,-182,38],[206,-226]],[[120,-2,8],[134,50],[122,104],[156,150,1.6],[190,176,1.3],[222,218]],[[156,150,1.6],[205,128,1.8],[268,118]],[[-150,46],[-112,110],[-52,168],[-4,214],[34,236]],[[-200,50],[-206,-20],[-178,-90],[-204,-160],[-176,-226]]],Au=(n,t)=>1-le(95,165,Math.hypot(n-222,t-222)),Nl=(n,t)=>1-le(70,185,Math.hypot(n-215,t+240)),kl=(n,t)=>le(-60,-170,t)*(1-le(-60,0,n-Li(t)+20));function $g(n,t){let e=Au(n,t),i=Nl(n,t),s=kl(n,t),r=7.5+dr(n/150,t/150,3)*15+dr(n/36+9,t/36,3)*2.6;r+=s*(9+io(n/120,t/120,3)*14)+i*(12+io(n/92+3,t/92,5)*62),r=Math.max(r,1.8+r*.1),r=ye(r,.55+Vn(n/15,t/15)*1.15+Vn(n/5,t/5)*.28,e);let a=le(290,350,Math.max(Math.abs(n),Math.abs(t))+Vn(n/40,t/40)*12);return r+=a*(16+io(n/150+5,t/150,5)*52),ye(-2.8,r,le(7,26,Math.abs(n-Li(t))))}function n2(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],a=qt(((n-e[0])*s+(t-e[1])*r)/(s*s+r*r));return[Math.hypot(n-e[0]-s*a,t-e[1]-r*a),a]}function Zg(n=7){for(let D of ys)for(let z of D)z[2]??=ni.find(W=>W.x===z[0]&&W.z===z[1])?.y??Math.max(1.4,$g(z[0],z[1]));let t=new Float32Array(ts*ts),e=new Float32Array(ts*ts);for(let D=0;D<ts;D++)for(let z=0;z<ts;z++){let W=z*Pi-xn,ht=D*Pi-xn,G=$g(W,ht),K=99,et=0;for(let Ut of ni){let Tt=Math.hypot(W-Ut.x,ht-Ut.z);Tt<Ut.r*1.7&&(G=ye(Ut.y+Vn(W/9,ht/9)*.12,G,le(Ut.r*.85,Ut.r*1.7,Tt)))}let lt=W+Vn(W/11,ht/11)*2.5,st=ht+Vn(W/11+40,ht/11)*2.5;for(let Ut of ys)for(let Tt=1;Tt<Ut.length;Tt++){let[Rt,Ot]=n2(lt,st,Ut[Tt-1],Ut[Tt]);Rt<K&&(K=Rt,et=ye(Ut[Tt-1][2],Ut[Tt][2],Ot*Ot*(3-2*Ot)))}let xt=le(20,27,Math.abs(W-Li(ht)));G=ye(G,et,(1-le(3.2,12,K))*xt),t[D*ts+z]=G,e[D*ts+z]=xt>.5?K:99}let i=(D,z,W)=>{let ht=qt((z+xn)/Pi,0,bi-.001),G=qt((W+xn)/Pi,0,bi-.001),K=ht|0,et=G|0,lt=ht-K,st=G-et,xt=et*ts+K,Ut=D[xt],Tt=D[xt+1],Rt=D[xt+ts],Ot=D[xt+ts+1];return lt+st<1?Ut+(Tt-Ut)*lt+(Rt-Ut)*st:Ot+(Rt-Ot)*(1-lt)+(Tt-Ot)*(1-st)},s=(D,z)=>i(t,D,z),r=(D,z)=>i(e,D,z),a=(D,z)=>Math.abs(z-xs.z)<xs.w&&Math.abs(D-Qr)<xs.half+1?4+1.5*Math.max(0,1-((D-Qr)/xs.half)**2):-99,o=(D,z)=>D>fr.x0&&D<fr.x1&&Math.abs(z-fr.z)<fr.w?fr.y:-99,l=(D,z)=>Math.max(s(D,z),a(D,z),o(D,z)),c=(D,z)=>Math.hypot(s(D+1.2,z)-s(D-1.2,z),s(D,z+1.2)-s(D,z-1.2))/2.4,h=ji(n),u=[],d=[],f=[],g=[],y=[],p=[],m=new Map,v=(D,z,W)=>ni.some(ht=>Math.hypot(D-ht.x,z-ht.z)<ht.r*W),_=[[-142,88,40,34,.3],[-262,104,44,36,-.2],[-258,-2,36,40,.1],[-120,-12,44,26,-.25],[-196,126,46,30,.05]],M=(D,z)=>_.some(([W,ht,G,K,et])=>{let lt=D-W,st=z-ht;return Math.abs(lt*Math.cos(et)+st*Math.sin(et))<G/2&&Math.abs(st*Math.cos(et)-lt*Math.sin(et))<K/2}),S=new Set;for(let D=0;D<11e3;D++){let z=(h()*2-1)*345,W=(h()*2-1)*345,ht=h(),G=s(z,W),K=Au(z,W),et=Nl(z,W),lt=kl(z,W),st=z>Li(W)+15,xt=Vn(z/28+50,W/28)*.5+.5,Ut=st?.55+.5*xt:.03+.3*xt**4;if(Ut=ye(Ut,.05+.1*xt,lt),Ut=ye(Ut,.3*xt,et),Ut=ye(Ut,.14,K),ht>Ut||G<.5||G>52||r(z,W)<4.5||v(z,W,1.02)||c(z,W)>.85||M(z,W))continue;let Tt=Math.round(z/2.8)+","+Math.round(W/2.8);if(S.has(Tt))continue;S.add(Tt);let Rt=K>.45?2:et>.25||G>20||st&&Vn(z/60,W/60+7)>.12?0:1;u.push({x:z,z:W,y:G,s:.8+h()*.6,a:h()*6.28,type:Rt,r:Rt===1?.42:.32})}for(let D=0;D<1500;D++){let z=(h()*2-1)*345,W=(h()*2-1)*345,ht=Nl(z,W)+kl(z,W)*.4,G=s(z,W);if(h()>.05+ht*.7||G<-1||r(z,W)<5||v(z,W,1))continue;let K=.4+h()**3*2.4;d.push({x:z,z:W,y:G,s:K,a:h()*6.28,r:K*.8})}for(let D=0;D<900&&g.length<90;D++){let z=(h()*2-1)*320,W=(h()*2-1)*320;s(z,W)>.5&&c(z,W)<.5&&r(z,W)>2&&r(z,W)<45&&!M(z,W)&&g.push({x:z,z:W,y:s(z,W),on:!0})}let w=(D,z,W,ht,G,K,et)=>f.push({type:D,x:z,z:W,w:ht,d:G,rot:K,h:et,y:s(z,W),seed:te(z,W)}),x=(D,z,W,ht,G,K)=>{for(let[et,lt,st=1]of W){let xt=et*Math.PI/180;w(z,D.x+Math.cos(xt)*lt,D.z+Math.sin(xt)*lt,ht*st,G,-xt+Math.PI/2+(z==="house"?Math.PI:0),K)}},E=ge("home"),b=ge("quay"),T=ge("bridge"),C=ge("gloam"),I=ge("shard"),P=ge("fen"),N=ge("barrow");x(E,"house",[[14,31],[62,29,1.2],[96,31],[132,28],[168,32,1.25],[206,30],[244,31,1.1],[306,29],[330,38]],8,6,3),x(b,"house",[[70,17],[115,19,1.15],[165,18],[310,17]],7,5.4,2.8),x(T,"wall",[[28,15,1.2],[60,16],[110,15,.7],[200,13,.6],[246,15],[290,15,1.3],[326,16]],7,1.1,3.2),w("tower",T.x+4,T.z-19,5,5,.2,7),w("tower",T.x-2,T.z+19,5,5,-.1,4.5),x(I,"wall",[[40,13],[150,13],[320,13,.8]],6,1,2.4),x(P,"wall",[[20,12],[75,12,1.2],[140,12,.8],[265,12],[320,12,1.1]],7,1,4.2),x(C,"tent",[[25,12],[75,13],[320,12],[255,13]],3.4,3.8,2.2);{let D=ge("reed");x(D,"pale",Array.from({length:24},(z,W)=>[W*15+6,21]).filter(([z])=>Math.abs(z-173.5)>10),5.7,.5,4.3),x(D,"hut",[[20,12],[80,13],[290,13]],5,4,2.3)}x(N,"stone",Array.from({length:9},(D,z)=>[z*40+12,11]),1.5,.8,3.4);for(let[D,z,W]of[[C,5,6],[E,9,-8],[b,2,3],[T,3,2],[I,6,5],[ge("reed"),-4,5]])y.push({x:D.x+z,z:D.z+W,y:s(D.x+z,D.z+W)});let F=[{id:0,x:T.x+5,z:T.z-13.5,loot:{weapon:"spear",coin:14}},{id:1,x:N.x,z:N.z,loot:{weapon:"longsword",coin:30}},{id:2,x:C.x+11,z:C.z-2,loot:{arrows:14,coin:35,salve:1}},{id:3,x:I.x-9,z:I.z-3,loot:{weapon:"crossbow",bolts:12,coin:30}},{id:4,x:P.x+7,z:P.z+5,loot:{salve:3,coin:60}},{id:5,x:168,z:96,loot:{coin:40,stone:2,bolts:6}},{id:6,x:-262,z:-120,loot:{coin:25,arrows:10,salve:1}}].map(D=>({...D,y:l(D.x,D.z),open:!1})),V=ni.filter(D=>D.bell).map(D=>({id:D.id,name:D.bell,x:D.x,z:D.z,y:s(D.x,D.z),rung:D.id==="home"})),O=(D,z,W,ht)=>{let G=[D,z,W,ht],K=W+1;for(let et=Math.floor((D-K)/8);et<=Math.floor((D+K)/8);et++)for(let lt=Math.floor((z-K)/8);lt<=Math.floor((z+K)/8);lt++){let st=et*1e3+lt;m.has(st)?m.get(st).push(G):m.set(st,[G])}};for(let[,D,z,,W]of wu)W&&O(E.x+D,E.z+z,W);for(let D of u)O(D.x,D.z,D.r);for(let D of d)D.s>.6&&O(D.x,D.z,D.r);for(let D of y)O(D.x,D.z,.7);for(let D of F)O(D.x,D.z,.5);for(let D of V)for(let[z,W]of[[-1,-1],[1,-1],[-1,1],[1,1]])O(D.x+z*1.5,D.z+W*1.5,.38);return{H:t,height:s,ground:l,slope:c,roadDist:r,field:M,trees:u,rocks:d,boxes:f,herbs:g,fires:y,chests:F,bells:V,push:(D,z)=>{for(let[W,ht,G]of m.get(Math.floor(D.x/8)*1e3+Math.floor(D.z/8))??[]){let K=D.x-W,et=D.z-ht,lt=Math.hypot(K,et),st=G+z;lt<st&&lt>1e-4&&(D.x=W+K/lt*st,D.z=ht+et/lt*st)}for(let W of f){let ht=D.x-W.x,G=D.z-W.z;if(ht*ht+G*G>120)continue;let K=Math.cos(W.rot),et=Math.sin(W.rot),lt=ht*K-G*et,st=ht*et+G*K,xt=W.w/2+z-Math.abs(lt),Ut=W.d/2+z-Math.abs(st);xt<=0||Ut<=0||(xt<Ut?lt+=Math.sign(lt||1)*xt:st+=Math.sign(st||1)*Ut,D.x=W.x+lt*K+st*et,D.z=W.z-lt*et+st*K)}},inBox:(D,z,W,ht=0)=>f.some(G=>{let K=D-G.x,et=W-G.z;if(K*K+et*et>120||z>G.y+G.h+ht)return!1;let lt=Math.cos(G.rot),st=Math.sin(G.rot);return Math.abs(K*lt-et*st)<G.w/2+ht&&Math.abs(K*st+et*lt)<G.d/2+ht})}}var Qf={hearth:"Sallowfold",moor:"Larkmoor",wend:"The Saltwend",gloam:"Crakewood",shard:"Widowfell",fen:"The Drowned Fen"};function Ul(n,t){return Au(n,t)>.45?"fen":Nl(n,t)>.35?"shard":Math.abs(n-Li(t))<32?"wend":n>Li(t)?"gloam":kl(n,t)>.5?"moor":"hearth"}var Jg=(n,t)=>({fen:Au(n,t),mount:Nl(n,t),moor:kl(n,t),east:le(10,40,n-Li(t))});var fp={};Im(fp,{ARMOR:()=>mr,ARSENAL:()=>na,DUTIES:()=>oo,KINDS:()=>Cu,LEFT:()=>Ru,MIRROR:()=>Hl,RANKS:()=>Un,RIGHT:()=>Bl,SKILLS:()=>ao,THRUST:()=>Bs,UP:()=>ea,WEAPONS:()=>Ni,angDiff:()=>dn,assign:()=>Gl,bellsWon:()=>ki,canPromote:()=>lp,encounter:()=>tp,enlist:()=>cp,facing:()=>ia,foesNear:()=>Di,followers:()=>es,gain:()=>Re,hostile:()=>ns,inFight:()=>vs,lv:()=>Ze,muster:()=>up,newGame:()=>Iu,nextRank:()=>sa,night:()=>rp,parryWindow:()=>ex,post:()=>ip,rand:()=>ie,relost:()=>np,report:()=>op,retry:()=>hp,saveOf:()=>sp,say:()=>de,sleep:()=>Pu,spawn:()=>Qe,standing:()=>en,steed:()=>pr,step:()=>dp,strikeDamage:()=>so,take:()=>jf,unseat:()=>ap,weaponOf:()=>En,xpNeed:()=>Fl});var ea=0,Bl=1,Ru=2,Bs=3,Hl=[0,2,1,3],dn=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),rn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),wi=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),Ni={sword:{name:"Arming sword",skill:"sword",dmg:25,reach:1.75,spd:1.12,cost:13,pen:.12,thrust:.36,guard:1,shield:!0,price:40},longsword:{name:"Longsword",skill:"sword",dmg:34,reach:2.1,spd:1,cost:17,pen:.18,thrust:.3,guard:1.15,price:110},spear:{name:"Spear",skill:"pole",dmg:27,reach:2.75,spd:.95,cost:14,pen:.3,thrust:.32,guard:.8,price:60},axe:{name:"War axe",skill:"pole",dmg:36,reach:1.7,spd:.84,cost:20,pen:.5,thrust:0,guard:.75,price:75},bow:{name:"Hunting bow",skill:"bow",dmg:44,ammo:"arrows",speed:46,draw:.95,pen:.3,price:50},crossbow:{name:"Crossbow",skill:"bow",dmg:68,ammo:"bolts",speed:62,draw:.25,reload:2.8,pen:.78,price:140},sickle:{name:"Reed sickle",skill:"sword",dmg:21,reach:1.55,spd:1.05,cost:12,pen:.1,thrust:.1,guard:.6},lance:{name:"Eel lance",skill:"pole",dmg:24,reach:2.8,spd:.9,cost:14,pen:.35,thrust:.25,guard:.8},maul:{name:"Anchor maul",skill:"pole",dmg:38,reach:1.9,spd:.7,cost:20,pen:.6,thrust:0,guard:1},mast:{name:"Broken mast",skill:"pole",dmg:52,reach:3.5,spd:.68,cost:16,pen:.6,thrust:0,guard:1.4}},na=["sword","longsword","spear","axe","bow","crossbow"],mr=[{name:"Padded coat",v:.15},{name:"Mail shirt",v:.34,price:120},{name:"Coat of plates",v:.5,price:260}],ao={sword:"Swordsmanship",bow:"Archery",pole:"Polearms and axes",athl:"Athletics",ride:"Riding",surv:"Survival",speech:"Speech",lead:"Leadership",stealth:"Stealth"},Fl=n=>12+n*3,Un=[{name:"Recruit",pay:6,men:0},{name:"Watchman",pay:10,men:1,duties:2,standing:10,bells:0},{name:"Corporal",pay:15,men:2,duties:5,standing:25,bells:1},{name:"Sergeant",pay:24,men:4,duties:9,standing:45,bells:2},{name:"Lieutenant",pay:38,men:6,duties:15,standing:70,bells:3,story:3},{name:"Captain",pay:60,men:8,duties:25,standing:100,bells:3,story:6}],Cu={watchman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"spear",block:.45,wind:.55,cd:1.5,spd:4.5},swordsman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"sword",shield:!0,block:.55,wind:.5,cd:1.5,spd:4.5},archer:{name:"Archer",side:"watch",hp:72,armor:.2,w:"bow",block:0,wind:1.1,cd:1.9,spd:4.5},militia:{name:"Villager in arms",side:"watch",hp:62,armor:.05,w:"spear",block:.25,wind:.7,cd:1.9,spd:4.3},captive:{name:"Prisoner",side:"watch",hp:60,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4,meek:!0},folk:{name:"Villager",side:"watch",hp:40,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4.2,meek:!0},cutthroat:{name:"Outlaw",side:"outlaw",hp:62,armor:.1,w:"axe",block:.2,wind:.66,cd:1.7,spd:4.6,coin:9},deserter:{name:"Deserter",side:"outlaw",hp:78,armor:.3,w:"sword",shield:!0,block:.5,wind:.58,cd:1.5,spd:4.5,coin:14},poacher:{name:"Poacher",side:"outlaw",hp:48,armor:.05,w:"bow",block:0,wind:1.25,cd:2.2,spd:4.4,coin:8},annick:{name:"Red Annick",side:"outlaw",hp:150,armor:.42,w:"longsword",block:.6,wind:.5,cd:1.1,spd:4.7,coin:70,poise:1},rider:{name:"Horse thief",side:"outlaw",hp:74,armor:.22,w:"sword",block:.2,wind:.5,cd:.9,spd:4.6,coin:18,horse:!0},scout:{name:"Gleaner scout",side:"host",hp:42,armor:0,w:"sickle",block:.15,wind:.55,cd:1.4,spd:5.5,coin:6,horn:!0},gleaner:{name:"Gleaner",side:"host",hp:56,armor:.05,w:"sickle",block:.2,wind:.55,cd:.95,spd:5,coin:5},lancer:{name:"Eel lancer",side:"host",hp:74,armor:.22,w:"lance",block:.35,wind:.7,cd:1.7,spd:4,coin:10,rank:!0},shellback:{name:"Shellback",side:"host",hp:105,armor:.82,w:"maul",block:.1,wind:.85,cd:2,spd:3.3,coin:20,poise:1},hulk:{name:"Mastbearer",side:"host",hp:300,armor:.5,w:"mast",block:0,wind:1.05,cd:1.5,spd:3.5,coin:90,poise:2,size:1.3},ebb:{name:"Mother Ebb",side:"host",hp:230,armor:.5,w:"longsword",block:.6,wind:.5,cd:1,spd:4.5,coin:0,poise:1},hart:{name:"Hart",side:"wild",hp:36,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:9,meek:!0,beast:!0}},i2={gloam:[["cutthroat",6,6],["deserter",-5,5],["poacher",-8,-6],["annick",1,5]],shard:[["shellback",4,4],["gleaner",-6,3],["shellback",-4,-6]],fen:[["lancer",7,-2],["lancer",7,2],["gleaner",-6,6],["hulk",0,5]]},s2=["lancer","shellback","gleaner","gleaner"],ep=["Tam Birch","Alys Venn","Corin Shaw","Nell Harrow","Hob Lister","Edda Marsh","Piers Cotter","Joan Thrale","Perrin Oake","Sabra Flint","Colm Rudd","Hesper Lyle","Jory Teague","Bettany Crake","Anselm Roe"],ie=n=>te(n.seed,++n.rn,5),Qg=(n,t)=>t[Math.floor(ie(n)*t.length)],Ze=(n,t)=>n.skill[t].lv;function Re(n,t,e){let i=n.skill[t];if(!(i.lv>=100))for(i.xp+=e;i.xp>=Fl(i.lv)&&i.lv<100;)i.xp-=Fl(i.lv),i.lv++,n.ev.push({t:"skill",k:t,lv:i.lv})}var de=(n,t,e="")=>n.ev.push({t:"say",text:t,kind:e}),en=(n,t)=>{n.standing=qt(n.standing+t,-50,200)};function Qe(n,t,e,i,s={}){let r=Cu[t],a={x:e,z:i};n.W.push(a,.4);let o={id:++n.ids,kind:t,k:r,side:r.side,name:r.name,x:a.x,z:a.z,y:n.W.ground(a.x,a.z),yaw:ie(n)*6.28,v:0,hp:r.hp,max:r.hp,st:100,armor:r.armor,w:r.w,shield:!!r.shield,size:r.size??1,home:{x:a.x,z:a.z},act:null,guard:!1,gdir:0,gT:-9,gOff:-9,cd:.5+ie(n),notice:0,aware:!1,orbit:ie(n)<.5?-1:1,stT:0,poiseT:0,think:0,mount:!!r.horse,...s};return r.horse&&(o.horse={x:o.x,z:o.z,y:o.y,yaw:o.yaw,v:0}),n.f.push(o),o}var Su=n=>Qg(n,ep.filter(t=>!n.fallen.includes(t)&&!n.f.some(e=>e.name===t)))??"Watchman",np=(n,t)=>{n.met["lost_"+t]=1,jg(n,t)};function jg(n,t){let e=ge(t);for(let[i,s,r]of n.met["lost_"+t]||t==="gloam"&&n.met.annick?s2.map((a,o)=>[a,o*4-6,o%2?5:-5]):i2[t])Qe(n,i,e.x+s,e.z+r,{site:t})}function Iu(n,t=1,e=null){let i={W:n,seed:t,rn:0,ids:0,time:0,clock:8.2,day:1,f:[],shots:[],ev:[],talk:null,lock:0,encT:40,near:null,skill:{},standing:0,rank:0,duties:0,owed:0,offences:0,duty:null,bonds:{},met:{},kills:0,story:0,safeT:0,hornT:0,over:0,killer:null,carts:[],gate:{hp:100},battle:null,blowT:0,same:0,alarm:null,order:null,vet:{},fallen:[]};for(let r in ao)i.skill[r]={lv:5,xp:0};i.bag={coin:12,salve:2,stone:1,arrows:16,bolts:0,meat:0},i.arms={sword:1,bow:1},i.armorLv=0;for(let r of n.bells)r.rung=r.id==="home";for(let r of n.chests)r.open=!1;for(let r of n.herbs)r.on=!0;e&&o2(i,e);let s=ge("home");return i.p=Qe(i,"swordsman",s.x+4,s.z+7,{name:"You",you:!0,hp:100,max:100,w:i.arms.sword?"sword":Object.keys(i.arms)[0],yaw:2.6,armor:mr[i.armorLv].v,pitch:0,mount:!1}),i.safe={x:i.p.x,z:i.p.z},i.horse={x:s.x+14,z:s.z+1,y:8,yaw:1,v:0,come:!1},a2(i),_p(i),i.seenDay=i.day,i.story===2&&(i.story=1),i}var r2=[["captain","Captain Ysolde Marrin","home",4,-6,"swordsman"],["mate","Wat Pellow","home",11,-6,"watchman"],["mate","Ines Carrow","home",9,-11,"swordsman"],["mate","Dunstan Hale","home",7,-9,"watchman"],["smith","Osk the smith","home",-10,9,"folk"],["elder","Maud Tarrow","home",-6,-5,"folk"],["trader","Bram Sallow","quay",5,1,"folk"],["folk","Ferryman","quay",-6,6,"folk"]];function a2(n){for(let[e,i,s,r,a,o]of r2){let l=ge(s);Qe(n,o,l.x+r,l.z+a,{role:e,name:i,named:!0})}let t=n.W.boxes.filter(e=>e.type==="house"&&rn(e,ge("home"))<50).map(Eu);n.indoors=[],Kf.forEach((e,i)=>{let s=t[i%t.length],r=Tu({name:e.name,seat:i},n.clock,0,ge("home"));Qe(n,"folk",r?r[0]:s.x,r?r[1]:s.z,{role:"folk",name:e.name,look:e.look,named:!0,seat:i,door:s})});for(let e of n.W.bells)e.rung?e.id!=="home"&&ip(n,e.id):jg(n,e.id);up(n);for(let e=0;e<12;e++){let i=-300+ie(n)*580,s=-280+ie(n)*560;n.W.height(i,s)>.8&&!ni.some(r=>Math.hypot(r.x-i,r.z-s)<r.r+15)&&Qe(n,"hart",i,s)}}var ip=(n,t)=>{let e=ge(t);Qe(n,"watchman",e.x+4,e.z+4,{role:"patrol",name:Su(n),keep:!0}),Qe(n,"swordsman",e.x-4,e.z+3,{role:"patrol",name:Su(n),keep:!0})},sp=n=>JSON.stringify({v:1,skill:n.skill,bag:n.bag,arms:n.arms,armorLv:n.armorLv,standing:n.standing,rank:n.rank,duties:n.duties,owed:n.owed,offences:n.offences,bonds:n.bonds,met:n.met,kills:n.kills,story:n.story,vet:n.vet,fallen:n.fallen,lastRaid:n.lastRaid??0,clock:n.clock,day:n.day,bells:n.W.bells.filter(t=>t.rung).map(t=>t.id),chests:n.W.chests.filter(t=>t.open).map(t=>t.id)});function o2(n,t){let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object"||e.v!==1)return;let i=(a,o,l,c)=>Number.isFinite(a)?qt(a,o,l):c,s=(a,o,l,c)=>Math.floor(i(a,o,l,c));for(let a in ao)n.skill[a]={lv:s(e.skill?.[a]?.lv,1,100,5),xp:i(e.skill?.[a]?.xp,0,400,0)};for(let a in n.bag)n.bag[a]=s(e.bag?.[a],0,99999,n.bag[a]);let r={};for(let a of na)Number.isFinite(e.arms?.[a])&&(r[a]=qt(e.arms[a],0,1));r.sword!==void 0&&(n.arms=r),n.armorLv=s(e.armorLv,0,mr.length-1,0),n.rank=s(e.rank,0,Un.length-1,0),n.standing=i(e.standing,-50,200,0),n.day=s(e.day,1,1e6,1),n.clock=i(e.clock,0,23.99,8);for(let a of["duties","owed","offences","kills","story"])n[a]=s(e[a],0,1e6,0);Array.isArray(e.fallen)&&(n.fallen=e.fallen.filter(a=>ep.includes(a)).slice(0,60)),n.lastRaid=s(e.lastRaid,0,1e6,0);for(let a of["bonds","met","vet"])if(e[a]&&typeof e[a]=="object")for(let[o,l]of Object.entries(e[a]).slice(0,50))Number.isFinite(l)&&(n[a][o]=l);for(let a of n.W.bells)Array.isArray(e.bells)&&e.bells.includes(a.id)&&(a.rung=!0);for(let a of n.W.chests)a.open=Array.isArray(e.chests)&&e.chests.includes(a.id)}var rp=n=>{let t=n.clock;return t<5||t>20.5?1:t<7?(7-t)/2:t>18.5?(t-18.5)/2:0},ns=(n,t)=>n.side!==t.side&&n.side!=="wild"&&t.side!=="wild"&&!n.truce&&!t.truce,cn=n=>n.hp>0,Di=(n,t,e=n.p)=>n.f.filter(i=>cn(i)&&ns(i,n.p)&&rn(i,e)<t),vs=n=>n.f.some(t=>cn(t)&&t.aware&&ns(t,n.p)&&rn(t,n.p)<45),En=n=>Ni[n.w],l2=(n,t)=>t.you?n.arms[t.w]??1:1,ta=(n,t,e)=>{if(t.you&&n.arms[t.w]!==void 0){let i=n.arms[t.w];n.arms[t.w]=Math.max(0,i-e),i>.25&&n.arms[t.w]<=.25&&de(n,`Your ${Ni[t.w].name.toLowerCase()} is badly worn. Use a whetstone.`,"warn")}},zl=(n,t)=>{n.st=Math.max(0,n.st-t),n.stT=.55},ia=n=>n.mount?n.ay??n.yaw:n.yaw,pr=(n,t)=>t.you?n.horse:t.horse;function so({dmg:n,pen:t,armor:e,mult:i=1}){return n*i*(1-e*(1-Math.min(1,t)))}function Ol(n,t,e,i,s,r){if(e.down)return;if(e.hp-=i,n.ev.push({t:"hit",x:e.x,y:e.y+1.2*e.size,z:e.z,n:i,glance:!r,id:e.id,by:t?.id,you:e.you,host:e.side==="host"}),t&&t.side!==e.side&&cn(e)&&(e.aware=!0,e.truce=!1,e.foe=t.id,tx(n,e)),t?.you&&e.side==="watch"&&h2(n,e),e.named&&e.side==="watch"&&e.hp<6&&(e.hp=6,n.battle&&!e.down)){e.down=e.truce=!0,e.aware=!1,e.act=null,de(n,`${e.name} is hurt and out of the fight.`,"warn");return}if(vp(n,t,e)){e.act=null,e.guard=!1;return}if(e.hp<=0)return u2(n,t,e);if(e.mount){e.you&&Re(n,"ride",4),i>15+(e.you?Ze(n,"ride")*.2:0)&&ap(n,e);return}let a=e.k.poise??0;n.time>e.poiseT&&(a===0||i>(a===1?24:60))&&!(e.you&&e.act?.k==="strike")&&(e.act={k:"stag",t:0,d:e.you?.3:.42,dir:s},e.poiseT=n.time+1.1,e.guard=!1)}function ap(n,t){let e=pr(n,t);t.mount&&(t.mount=!1,Object.assign(e,{x:t.x+Math.sin(t.yaw)*1.5,z:t.z+Math.cos(t.yaw)*1.5,yaw:t.yaw,v:0,bolt:t.you?1.2:5}),t.guard=!1,t.act={k:"stag",t:0,d:1.15},t.poiseT=n.time+1.4,n.ev.push({t:"fall",x:t.x,y:t.y,z:t.z,you:t.you}),t.you&&de(n,"You are thrown from the saddle.","warn"))}function c2(n,t,e,i){let s=Math.sin(t.yaw),r=Math.cos(t.yaw);for(let a of n.f){if(a===t||!cn(a)||!ns(t,a)||a.mount||n.time<(a.trT??0))continue;let o=a.x-t.x,l=a.z-t.z,c=o*s+l*r,h=Math.abs(o*r-l*s);if(En(a).skill==="pole"&&En(a).reach>2.5&&a.aware&&!["stag","rec","strike"].includes(a.act?.k)&&Math.abs(dn(wi(a,t),a.yaw))<.6&&c>0&&c<3&&h<.9){a.trT=n.time+2,e.v=0,n.ev.push({t:"rear",x:t.x,y:t.y,z:t.z}),Ol(n,a,t,so({dmg:30,pen:.5,armor:t.armor}),Bs,!0),cn(t)&&ap(n,t),t.you&&de(n,"Braced spears stop a horse. Take them from the side.","tip");return}if(c<-.3||c>1.7||h>.85||a.size>=1.3){a.size>=1.3&&c>0&&c<2&&h<1.3&&(e.v*=.5);continue}a.trT=n.time+1.2;let f=e.v*1.9;e.v*=.74,Ol(n,t,a,so({dmg:f,pen:.6,armor:a.armor}),Bs,!0),cn(a)&&(a.act={k:"stag",t:0,d:1.3},a.guard=!1,a.x+=r*.7*Math.sign(o*r-l*s||1),a.z-=s*.7*Math.sign(o*r-l*s||1)),t.you&&Re(n,"ride",9),n.ev.push({t:"trample",x:a.x,y:a.y,z:a.z})}}function h2(n,t){n.time<(n.offT??0)||(n.offT=n.time+4,n.offences++,en(n,-12),de(n,`You struck ${t.name}. Captain Marrin will hear of this.`,"warn"))}function u2(n,t,e){if(e.hp=0,e.act={k:"dead",t:0},e.guard=!1,e.mount&&(Object.assign(pr(n,e),{v:0,bolt:e.you?0:5}),e.mount=!1),n.ev.push({t:"die",x:e.x,y:e.y,z:e.z,id:e.id,kind:e.kind}),e.you){n.over=n.time,n.killer=t?{name:t.name,left:t.hp/t.max,others:Di(n,40).length}:null,e.mount=!1;return}(e.side==="host"||e.side==="outlaw")&&(e.loot={coin:Math.round((e.k.coin??0)*(.6+ie(n)*.8))},e.w==="axe"&&n.arms.axe===void 0&&(e.loot.weapon="axe"),e.w==="bow"&&(e.loot.arrows=6),ie(n)<.18&&(e.loot.stone=1),ie(n)<.15&&(e.loot.salve=1),ie(n)<.05&&(e.loot.coin+=40)),e.kind==="hart"&&(e.loot={meat:1+Math.floor(Ze(n,"surv")/30)}),t&&(t.you||t.follow)&&ns(e,n.p)&&(n.kills++,en(n,e.k.poise?2:.5),t.follow&&(Re(n,"lead",5),n.vet[t.name]=(n.vet[t.name]??0)+1)),e.kind==="annick"&&e.side==="outlaw"&&(n.met.annick=2),e.kind==="ebb"&&n.story===5&&ra(n,2),(n.duty?.target===e.id||n.duty?.targets?.includes(e.id)&&n.duty.targets.every(i=>!cn(n.f.find(s=>s.id===i)??{hp:0})))&&Hs(n),e.follow&&e.named!==!0&&(ep.includes(e.name)&&n.fallen.push(e.name),en(n,-2),de(n,`${e.name} has fallen.`,"warn"))}function tx(n,t){for(let e of n.f)e!==t&&cn(e)&&e.side===t.side&&!e.aware&&!e.down&&!e.you&&rn(e,t)<20&&(e.aware=!0,e.notice=1,e.truce=!1)}function d2(n,t,e){let i=En(t),s=e.dir===Bs,r=ia(t),a=(t.mount?.5:0)+i.reach*(t.size>1?1.1:1)+(s?.35:0)+.35,o=s?.3:e.dir===ea?.5:.95,l=0,c=n.f.filter(h=>h!==t&&cn(h)&&!(h.side===t.side&&!(t.you&&rn(h,t)<1.5&&Math.abs(dn(wi(t,h),r))<.25&&!h.follow))&&rn(t,h)<a+.3*(h.size-1)&&Math.abs(dn(wi(t,h),r))<o+(t.mount?.35:0)&&Math.abs(h.y-t.y)<2.2&&!(h.truce&&!t.you)).sort((h,u)=>rn(t,h)-rn(t,u));for(let h of c)if(l>=(s||e.dir===ea?1:2)||(l++,f2(n,t,h,e,i)))break;if(!l&&gp(n,t,i,a)&&(l=1,t.you&&ta(n,t,.01)),!l&&t.you){let h=Math.min(a,1.6),u=t.x+Math.sin(r)*h,d=t.z+Math.cos(r)*h;n.W.inBox(u,t.y+1,d)&&(n.ev.push({t:"clank",x:u,y:t.y+1.2,z:d}),ta(n,t,.01))}}var ex=(n,t)=>.24+(t.you?Ze(n,En(t).skill)*.0012:0);function f2(n,t,e,i,s){if(e.act?.k==="dodge"&&e.act.t<.28)return e.you&&Re(n,"athl",3),!1;let r=Math.abs(dn(wi(e,t),ia(e)))<1.15,a=e.gdir===Hl[i.dir],o=t.you?1+Ze(n,s.skill)*.006:1,l=t.you&&!e.aware&&!e.follow&&e.side!=="watch"?2.6+Ze(n,"stealth")*.01:1,c=.45+.55*l2(n,t),h=t.st<=1?.6:1,u=e.act?.k==="stag"&&e.act.parried?1.35:1,d=t.mount?1+Math.max(0,pr(n,t).v-3)*(i.dir===Bs&&s.skill==="pole"?.12:.06):1,f=o*(1+.5*(i.charge??0))*l*c*h*u*d*(i.dir===ea?1.15:i.dir===Bs?.95:1),g=s.pen+(i.dir===Bs?s.thrust:0),y=En(e),p=e.shield&&(!e.you||y.shield),m={x:(t.x+e.x)/2,y:e.y+1.35,z:(t.z+e.z)/2};if(e.guard&&r&&!y.ammo){let S=n.time-e.gT,w=y.skill;if(S<ex(n,e)&&e.gOk&&(a||p)&&t.size<1.5)return t.act={k:"stag",t:0,d:t.k.poise?.75:1.05,parried:!0},zl(t,22),e.st=Math.min(100,e.st+14),e.cd=Math.min(e.cd,.15),ta(n,e,.003),e.you&&Re(n,w,9),n.ev.push({t:"parry",...m,you:e.you,by:t.id}),!0;let x=(a?1:p?1.45:9)/(p?1.5:y.guard);if(x<5){let E=s.dmg*f*.85*x*(e.you?1-Ze(n,w)*.003:1);return zl(e,E),ta(n,e,.008),ta(n,t,.006),e.you&&Re(n,w,3),n.ev.push({t:"block",...m,you:e.you}),e.st>0?(t.you?(e.cd=Math.min(e.cd,.1),n.blowT=0,n.same>1&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,de(n,"They have read that cut. Strike from another side.","tip"))):t.cd+=.15,!0):(e.guard=!1,e.act={k:"stag",t:0,d:.95},n.ev.push({t:"break",...m}),Ol(n,t,e,so({dmg:s.dmg,pen:g,armor:e.armor,mult:f*.55}),i.dir,!0),!0)}}let v=s.dmg*f,_=so({dmg:s.dmg,pen:g,armor:e.armor,mult:f}),M=_>v*.5;return ta(n,t,.005+e.armor*.014),t.you&&ns(t,e)&&(Re(n,s.skill,M?6:3),t.mount&&Re(n,"ride",6)),l>1&&Re(n,"stealth",14),!M&&t.you&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,de(n,"Your blade skids off the plate. Thrust, or use an axe or crossbow.","tip")),Ol(n,t,e,_,i.dir,M),!1}function p2(n,t,e,i,s){let r=En(t),a=r.speed*(.45+.55*s),o=t.you?.03*(1-Ze(n,"bow")/110)*(t.mount?3-Ze(n,"ride")*.018:t.v>1?2:1)*(1.6-s*.6):.032,l=e+(ie(n)-.5)*2*o,c=i+(ie(n)-.5)*2*o;n.shots.push({id:++n.ids,by:t.id,w:t.w,x:t.x-Math.cos(e)*.12,y:t.y+(t.mount?2.3:1.5),z:t.z+Math.sin(e)*.12,vx:Math.sin(l)*Math.cos(c)*a,vy:Math.sin(c)*a,vz:Math.cos(l)*Math.cos(c)*a,t:0,charge:s}),n.ev.push({t:"loose",x:t.x,y:t.y,z:t.z,w:t.w}),ta(n,t,.006)}function m2(n,t){for(let e of n.shots)if(e.t+=t,!e.stuck)for(let i=0;i<4&&!e.stuck;i++){let s=t/4;if(e.vy-=9.8*s,e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s,n.gate.hp>0&&ro(e)!==(e.in??=ro(e))&&e.y<n.W.height(e.x,e.z)+4.3){e.stuck=!0,e.t=0;break}let r=n.f.find(o=>o.id===e.by),a=n.f.find(o=>o.id!==e.by&&cn(o)&&!(r&&r.side===o.side)&&Math.hypot(o.x-e.x,o.z-e.z)<.42*o.size&&e.y>o.y&&e.y<o.y+(o.mount?2.75:1.85*o.size));if(a){let o=Ni[e.w],l=e.y>g2(a),c=r?.you,h=Math.abs(dn(Math.atan2(-e.vx,-e.vz),ia(a)))<.9;if(e.stuck=!0,e.t=99,a.guard&&h&&a.shield&&(!a.you||En(a).shield)){zl(a,14),n.ev.push({t:"block",x:e.x,y:e.y,z:e.z,you:a.you});break}let u=c&&!a.aware?2:1,d=(.35+.65*e.charge)*(c?1+Ze(n,"bow")*.006:.55)*(l?1.7:1)*u,f=so({dmg:o.dmg,pen:o.pen,armor:a.armor,mult:d});c&&(Re(n,"bow",l?14:9),u>1&&Re(n,"stealth",8),l&&n.ev.push({t:"head"})),Ol(n,r,a,f,3,f>o.dmg*d*.5)}else(e.y<n.W.height(e.x,e.z)||n.W.inBox(e.x,e.y,e.z))&&(e.stuck=!0,e.t=0,n.ev.push({t:"thud",x:e.x,y:e.y,z:e.z}))}n.shots=n.shots.filter(e=>e.stuck?e.t<20:e.t<5)}var g2=n=>n.y+(n.mount?2.45:1.5*n.size);function Kg(n,t,e,i){let s=En(t),r=t.act;r&&(r.t+=i),t.stT-=i,t.stT<=0&&!t.sprint&&(t.st=Math.min(100,t.st+i*(t.guard?7:19)*(t.you?1+Ze(n,"athl")*.006:1))),r?.k==="stag"?r.t>r.d&&(t.act=null):r?.k==="dodge"?r.t>.42&&(t.act=null):r?.k==="rec"?r.t>.3/s.spd&&(t.act=null):r?.k==="strike"?(!r.hit&&r.t>.1/s.spd&&(r.hit=!0,d2(n,t,r)),t.act===r&&r.t>.24/s.spd&&(t.act={k:"rec",t:0,dir:r.dir})):r?.k==="heal"?r.t>1.3&&(t.act=null,t.hp=Math.min(t.max,t.hp+42+Ze(n,"surv")*.3),n.ev.push({t:"heal"})):r?.k==="reload"?r.t>s.reload*(1-Ze(n,"bow")*.004)&&(t.act=null,t.loaded=!0,n.ev.push({t:"click"})):r?.k==="hone"&&r.t>2&&(t.act=null,n.arms[t.w]=Math.min(1,n.arms[t.w]+.5),n.ev.push({t:"hone"}));let a=t.act,o=!a,l=o||a.k==="wind"||a.k==="draw";if(e.dodge&&l&&t.st>8&&!t.mount){let x=Math.hypot(e.mx,e.mz),E=x>.1?e.mx/x:-Math.sin(t.yaw),b=x>.1?e.mz/x:-Math.cos(t.yaw);t.act={k:"dodge",t:0,dx:E,dz:b},t.guard=!1,zl(t,19*(t.you?1-Ze(n,"athl")*.004:1)),n.ev.push({t:"dodge",id:t.id})}let c=!!e.guard&&!s.ammo&&(!t.act||t.act.k==="wind");if(c&&!t.guard&&(t.gT=n.time,t.gOk=n.time-t.gOff>.3,t.act?.k==="wind"&&(t.act=null)),!c&&t.guard&&(t.gOff=n.time),t.guard=c,c&&e.dir!==t.gdir&&(t.gdir=e.dir,t.gT=t.gOk&&n.time-t.gT<.5?t.gT:Math.max(t.gT,n.time-1)),!t.guard){if(s.ammo){let x=!t.you||n.bag[s.ammo]>0;s.reload&&!t.loaded&&o&&x&&t.you&&(t.act={k:"reload",t:0}),e.atk&&o&&!t.held&&t.st>4&&(!s.reload||t.loaded)&&(t.held=!0,x?t.act={k:"draw",t:0}:de(n,`No ${s.ammo} left.`,"warn")),e.atk||(t.held=!1);let E=t.act,b=s.draw/(t.you?1+Ze(n,"bow")*.008:1);E?.k==="draw"&&(E.p=qt(E.t/b),t.stT=.4,t.you&&s.ammo==="arrows"&&(t.st=Math.max(0,t.st-i*5)),e.atk||(t.act={k:"rec",t:0,dir:0},E.p>.25&&(p2(n,t,ia(t),t.pitch??0,E.p),t.you&&n.bag[s.ammo]--,t.loaded=!1)))}else{e.atk&&o&&!t.held&&t.st>2&&(t.act={k:"wind",t:0,dir:e.dir},t.held=!0,t.you&&(n.same=e.dir===n.lastDir?Math.min(4,n.same+1):0,n.lastDir=e.dir),n.ev.push({t:"wind",id:t.id})),e.atk||(t.held=!1);let x=t.act;if(x?.k==="wind"){let E=t.you?.27/s.spd:t.k.wind;x.t>E&&(!e.atk||!t.you)&&(t.act={k:"strike",t:0,dir:x.dir,charge:t.you?qt((x.t-E)/.7):0},zl(t,s.cost*(1+t.act.charge*.4)),n.ev.push({t:"swing",id:t.id,x:t.x,y:t.y,z:t.z,big:t.size>1.3}))}}e.heal&&o&&t.you&&(n.bag.salve>0&&t.hp<t.max?(n.bag.salve--,t.act={k:"heal",t:0}):n.bag.salve<=0&&de(n,"No salve left. Gather bellwort or buy some.","warn")),e.hone&&o&&t.you&&!t.mount&&(n.bag.stone>0&&n.arms[t.w]<.95?(n.bag.stone--,t.act={k:"hone",t:0}):n.bag.stone<=0&&de(n,"No whetstone. Osk the smith can mend it.","warn"))}let h=e.mx,u=e.mz,d=Math.hypot(h,u);d>1&&(h/=d,u/=d,d=1);let f=t.act?.k,g=t.y<-.35;t.crouch=!!e.crouch&&!t.mount,t.sprint=!!e.run&&d>.5&&t.st>1&&!t.guard&&!f&&!t.crouch&&!t.mount;let y=t.crouch?1.9:t.guard||f==="wind"||f==="draw"?2:f==="strike"?1.3:f==="rec"||f==="heal"||f==="reload"||f==="hone"?1.5:t.sprint?6.9:t.you?4.3:t.k.spd;e.slow&&(y=Math.min(y,1.5)),e.pace&&(y=Math.min(y,e.pace)),(f==="stag"||f==="dead")&&(y=0),g&&(y*=.5),t.sprint&&t.you&&(t.st=Math.max(0,t.st-i*9*(1-Ze(n,"athl")*.005)),t.stT=.3,Re(n,"athl",i*.55)),t.you&&(t.crouch&&d>.2&&Di(n,30).some(x=>!x.aware)&&Re(n,"stealth",i*1.3),y*=1+Ze(n,"athl")*.0015);let p=h*y,m=u*y;if(f==="dodge"){let x=7.4*(1-t.act.t/.55);p=t.act.dx*x,m=t.act.dz*x}if(f==="strike"&&d>.1&&t.act.t<.15&&(p+=Math.sin(t.yaw)*1.6,m+=Math.cos(t.yaw)*1.6),f==="stag"&&t.act.t<.15&&(p=-Math.sin(t.yaw)*2,m=-Math.cos(t.yaw)*2),t.mount){let x=pr(n,t),E=t.you?Ze(n,"ride"):20;e.run&&d>.5&&t.you&&Re(n,"ride",i*.5);let b=f==="stag"||f==="dead"?0:d*(e.run?11.8+E*.02:7.5);if(t.ay=t.yaw+qt(dn(e.yaw,t.yaw),-2.3,2.3),x.v+=qt(b-x.v,-12*i,6*i),d>.1){let T=(2.3+E*.012)*(x.v>9?.8:1)*i;t.yaw+=qt(dn(Math.atan2(h,u),t.yaw),-T,T)}p=Math.sin(t.yaw)*x.v,m=Math.cos(t.yaw)*x.v,g&&(p*=.5,m*=.5)}let v=(x,E)=>{let b=Math.hypot(x-t.x,E-t.z);return Math.abs(x)<jr&&Math.abs(E)<jr&&(b<1e-5||(n.W.ground(x,E)-Math.max(t.y,-1.2))/b<1.15+(t.you?Ze(n,"athl")*.006:.2))},_=t.x,M=t.z,S=t.x+p*i,w=t.z+m*i;if(v(S,w)?(t.x=S,t.z=w):v(S,t.z)?t.x=S:v(t.x,w)?t.z=w:t.mount&&(pr(n,t).v=0),t.mount&&pr(n,t).v>6&&c2(n,t,pr(n,t),i),n.W.push(t,t.mount?.7:.34*t.size),n.gate.hp>0&&rn(t,Fn)<3.7){let x=t.x-268,E=t.z-118,b=Math.hypot(x,E),T=t.mount?1.3:.85;if(Math.abs(b-21)<T){let C=21+(Math.hypot(_-268,M-118)<21?-T:T);t.x=268+x/b*C,t.z=118+E/b*C}}if(t.x=qt(t.x,-jr,jr),t.z=qt(t.z,-jr,jr),t.v=Math.min(14,Math.hypot(t.x-_,t.z-M)/i),t.y=Math.max(n.W.ground(t.x,t.z),-1.2),!t.mount&&f!=="stag"&&f!=="strike"){let x=e.face||f||t.guard?e.yaw:d>.1?Math.atan2(h,u):t.yaw;t.yaw+=qt(dn(x,t.yaw),-i*(t.you?14:6/t.size),i*(t.you?14:6/t.size))}}var nx={mx:0,mz:0,yaw:0,dir:0};function x2(n,t,e,i){let s=t.k,r={...nx,yaw:t.yaw,dir:t.act?.dir??0};t.cd-=e,t.think-=e;let a=(_,M,S,w=.6)=>{let x=_-t.x,E=M-t.z,b=Math.hypot(x,E);return b>w&&(r.mx=x/b,r.mz=E/b,r.run=S,r.slow=!S&&b<6&&!t.aware&&!t.follow),b};if(t.think<=0){t.think=.25+ie(n)*.1;let _=null,M=1e9,S=rp(n);for(let w of n.f){if(w===t||!cn(w)||!(ns(t,w)||s.side==="wild"&&w.you))continue;let x=rn(t,w);if(x>42||yp(n,t,w))continue;if(w.you&&!t.aware){let b=Math.abs(dn(wi(t,w),t.yaw))>1.5,T=30*(w.crouch?.5-Ze(n,"stealth")*.003:w.v>5?1.15:1)*(1-S*.35)*(b?.45:1);if(x<T?t.notice+=(.28+.9*(1-x/T))*(w.crouch?.55:1):t.notice=Math.max(0,t.notice-.06),t.notice<1)continue;s.beast||n.ev.push({t:"spot",id:t.id,x:t.x,y:t.y,z:t.z})}let E=x*(w.id===t.foe?.6:1)*(w.you?.9:1)*(s.meek?1:1+(i.get(w.id)??0)*.12);x<34&&E<M&&(M=E,_=w)}_&&!t.aware&&(t.aware=!0,s.meek||tx(n,t)),_||(t.aware=!1,t.notice=Math.min(t.notice,.5),!t.you&&!t.down&&!t.site&&(t.hp=Math.min(t.max,t.hp+.5))),t.foe=_?.id??0}let o=t.foe?n.f.find(_=>_.id===t.foe&&cn(_)):null;t.pose=null;let l=s.side!=="wild"&&!s.meek&&!t.truce&&(!o||t.wreck&&rn(t,o)>3)&&(t.wreck||t.war||t.aware||s.side==="watch")?xp(n,t):null;if(l&&s.side!=="watch"){let _=a(l.x,l.z,!0,2.2),M=t.act?.k;return r.yaw=wi(t,l),r.face=_<4,M==="wind"?r.atk=!0:!M&&_<2.7&&t.cd<=0&&(r.atk=!0,t.held=!1,r.dir=ea,t.cd=s.cd+.6),r}if(!o||t.truce){if(t.war){let _=ge(n.battle?.at??"home");return a(_.x+Math.cos(t.id)*3,_.z+Math.sin(t.id)*3,!0,2),r}if(t.escort){let _=n.carts.find(M=>M.id===t.escort);if(_){let M=_.kind==="sledge"?mp:pp,[S,w]=M[t.slot%M.length],x=Math.cos(_.yaw),E=Math.sin(_.yaw),b=a(_.x+S*x+w*E,_.z-S*E+w*x,!0,.35);return r.slow=!1,r.run=b>5,r.pace=b>5?9:_.v+qt(b-.3,0,2),r}}if(t.follow){let _=n.p.yaw+2.5+t.slot*1.25;return a(n.p.x+Math.sin(_)*(2.4+t.slot*.3),n.p.z+Math.cos(_)*(2.4+t.slot*.3),rn(t,n.p)>7,.9)>90&&(t.x=n.p.x-Math.sin(n.p.yaw)*6,t.z=n.p.z-Math.cos(n.p.yaw)*6),n.p.mount&&rn(t,n.p)>9&&(t.x+=r.mx*e*5,t.z+=r.mz*e*5),r}if(t.route)return a(t.route.x,t.route.z,!1,3)<3.2?t.route=null:r.slow=!0,r;if(t.named&&n.talk?.id!==t.id){let _=Tu(t,n.battle?23:n.clock,n.time,ge("home"));if(_===null)return a(t.door.x,t.door.z,!!n.battle,.8)<1?t.inside=!0:r.slow=!n.battle,r;if(_){let M=a(_[0],_[1],!1,.3);if(r.slow=!0,M<.6){let S=Math.min(1,e*5);t.x+=(_[0]-t.x)*S,t.z+=(_[1]-t.z)*S,r.mx=r.mz=0,r.yaw=_[2],r.face=!0,t.pose=M<.25?_[3]:null}return r}}if(t.idleT=(t.idleT??ie(n)*8)-e,t.idleT<0){t.idleT=5+ie(n)*9;let _=t.named?1.5:5;t.goal={x:t.home.x+(ie(n)-.5)*_*2,z:t.home.z+(ie(n)-.5)*_*2}}return n.talk?.id===t.id?(r.yaw=wi(t,n.p),r.face=!0):t.goal&&a(t.goal.x,t.goal.z,rn(t,t.home)>15,.8),r}let c=rn(t,o),h=En(t),u=wi(t,o);if(r.yaw=u,r.face=!0,t.mount){if(!t.pass||n.time>t.pass.t||Math.hypot(t.pass.x-t.x,t.pass.z-t.z)<3){let S=t.pass&&!t.pass.out&&c<9,w=S?t.yaw+(ie(n)-.5)*.8:u+t.orbit*Math.min(.5,1.5/c),x=S?17:c+3;t.pass={x:t.x+Math.sin(w)*x,z:t.z+Math.cos(w)*x,t:n.time+(S?2.6:1.1),out:S}}let _=wi(t,t.pass);r.mx=Math.sin(_),r.mz=Math.cos(_),r.run=c>7||t.pass.out;let M=dn(u,t.yaw);return t.act?.k==="wind"?r.atk=!0:!t.act&&t.cd<=0&&c<h.reach+.5+t.horse.v*s.wind*.8&&Math.abs(M)<1.2&&t.st>h.cost&&(r.atk=!0,t.held=!1,r.dir=M<0?Bl:Ru,t.cd=s.cd+ie(n)),r}if(s.meek)return r.mx=-Math.sin(u),r.mz=-Math.cos(u),r.run=!0,r.face=!1,r;if(s.horn&&t.hornT!==-1){if(t.hornT=(t.hornT??7.5)-e,t.hornT<=0)t.hornT=-1,n.ev.push({t:"horn",x:t.x,y:t.y,z:t.z}),de(n,"A reed horn answers in the distance. More are coming.","warn"),n.raid={t:9,x:t.x,z:t.z};else if(c>3.2)return r.mx=-Math.sin(u+t.orbit*.35),r.mz=-Math.cos(u+t.orbit*.35),r.run=t.st>20,r.face=!1,r}if(t.site&&rn(t,t.home)>60)return t.aware=!1,t.foe=0,t.goal=t.home,r;let d=t.act?.k;if(h.ammo){let _=c/(h.speed*.95);return t.pitch=Math.atan2(o.y+1.1-t.y-1.5+4.9*_*_,c),d==="draw"?(r.yaw=wi(t,{x:o.x+(o.vx??0)*_*.6,z:o.z+(o.vz??0)*_*.6}),r.atk=t.act.t<s.wind,r.atk||(t.cd=s.cd+ie(n)),r):(c<9?(r.mx=-Math.sin(u),r.mz=-Math.cos(u)):c>26?a(o.x,o.z,!0):(r.mx=Math.cos(u)*t.orbit*.4,r.mz=-Math.sin(u)*t.orbit*.4,t.cd<=0&&(r.atk=!0)),r)}let f=o.act;(f?.k==="wind"||f?.k==="strike")&&c<En(o).reach+1.2&&Math.abs(dn(wi(o,t),o.yaw))<.6&&!d&&(t.seenAct!==f&&f.k==="wind"&&(t.seenAct=f,t.willBlock=ie(n)<Math.min(.8,s.block+(o.you&&s.block?n.same*.17:0))*(t.st>15?1:.3),t.blockDir=ie(n)<.85?Hl[f.dir]:0),t.willBlock&&(f.k==="strike"||f.t>.18)&&(r.guard=!0,r.dir=t.blockDir));let y=i.get(o.id)??0,p=h.reach*.88+.25*t.size,m=y<(o.you?2:3)||d==="wind";if(d==="wind")return r.atk=!0,r.mx=Math.sin(u)*(c>p?1:0),r.mz=Math.cos(u)*(c>p?1:0),r;let v=m&&t.cd<.35?p:h.reach+1.3;if(c>v+.3){let _=c<9&&!s.rank?t.orbit*.45:0;r.mx=Math.sin(u+_),r.mz=Math.cos(u+_),r.run=c>7&&t.st>25,c<9&&!r.run&&(r.slow=c<3.2)}else{let _=t.orbit*(s.rank?.15:.55),M=c<v-.5?-.8:0;r.mx=Math.cos(u)*_+Math.sin(u)*M,r.mz=-Math.sin(u)*_+Math.cos(u)*M,r.slow=!0,ie(n)<e*.25&&(t.orbit*=-1)}if(!r.guard&&!d&&t.cd<=0&&m&&c<p+.45&&t.st>h.cost&&!(o.you&&n.time<n.blowT)){o.you&&(n.blowT=n.time+s.wind+.12-n.rank*.07+ie(n)*.3),r.atk=!0,t.held=!1;let _=ie(n);r.dir=s.w==="lance"||s.w==="spear"?_<.6?3:_<.8?0:1:t.size>1.3?_<.4?0:_<.7?1:2:_<.3?0:_<.6?1:_<.9?2:h.thrust?3:0,t.cd=s.cd*(.75+ie(n)*.7),i.set(o.id,y+1)}return r}function op(n){let t=n.duty;return n.duty=null,n.duties++,n.owed+=t.pay,en(n,6),Re(n,"lead",8),t.pay}var ki=n=>n.W.bells.filter(t=>t.rung).length-1,sa=n=>Un[n.rank+1],lp=n=>{let t=sa(n);return!!t&&n.duties>=t.duties&&n.standing>=t.standing&&ki(n)>=t.bells&&n.story>=(t.story??0)&&!n.offences},es=n=>n.f.filter(t=>t.follow&&cn(t));function cp(n,t){let e=es(n);return e.length>=Un[n.rank].men?!1:(t.follow=!0,t.route=null,t.slot=e.length,t.escort=0,t.max=t.k.hp+Math.min(40,(n.vet[t.name]??0)*4),t.hp=t.max,Re(n,"lead",12),!0)}var y2=(n,t)=>{let e=[],i=(s,r,a,o)=>{let l=Math.hypot(s.x-t.x,s.z-t.z);l<r&&e.push({q:l,label:a,run:o,x:s.x,z:s.z})};if(t.mount)return[{q:0,label:"Dismount",run:()=>{t.mount=!1,n.horse.x=t.x,n.horse.z=t.z,n.horse.yaw=t.yaw,n.horse.v=0,t.x+=Math.cos(t.yaw)*1.3,t.z-=Math.sin(t.yaw)*1.3}}];for(let s of n.f)s!==t&&(cn(s)?s.role&&!s.aware&&i(s,2.6,`Speak with ${s.name}`,()=>{n.talk={id:s.id,role:s.role,node:"start"}}):s.loot&&i(s,2.2,s.kind==="hart"?"Take the meat":`Search ${s.name}`,()=>{jf(n,s.loot),s.kind==="hart"&&Re(n,"surv",14),s.loot=null}));for(let s of n.W.chests)s.open||i(s,2.2,"Open the chest",()=>{s.open=!0,jf(n,s.loot),n.ev.push({t:"chest",x:s.x,y:s.y,z:s.z})});for(let s of n.W.herbs)s.on&&i(s,1.9,"Gather bellwort",()=>{s.on=!1,n.herb=(n.herb??0)+1+(Ze(n,"surv")>=30?1:0),Re(n,"surv",10),n.ev.push({t:"pick"}),n.herb>=2?(n.herb-=2,n.bag.salve++,de(n,"You press the bellwort into a salve.","good")):de(n,"Bellwort. One more makes a salve.")});wp(n,t,i);for(let s of n.W.bells)s.rung||i(s,4,Di(n,32,s).length?"The bell is still guarded":`Ring ${s.name}`,()=>{Di(n,32,s).length||v2(n,s)});if(vs(n)||i(n.horse,2.8,"Ride",()=>{t.mount=!0,t.x=n.horse.x,t.z=n.horse.z,t.yaw=n.horse.yaw,n.horse.v=0,n.horse.come=!1,t.act=null}),n.bag.meat>0&&!vs(n))for(let s of n.W.fires)i(s,2.6,"Cook and eat",()=>{n.bag.meat--,t.hp=Math.min(t.max,t.hp+45),Re(n,"surv",8),n.ev.push({t:"heal"})});return e};function jf(n,t){let e=[];for(let[i,s]of Object.entries(t))s&&(i==="weapon"?n.arms[s]===void 0?(n.arms[s]=.8,e.push(Ni[s].name)):(n.bag.coin+=15,e.push("15 coins")):(n.bag[i]+=s,e.push(`${s} ${{coin:"coins",salve:"salve",stone:"whetstone",meat:"venison"}[i]??i}`)));n.ev.push({t:"loot"}),de(n,e.length?"Found: "+e.join(", "):"Nothing of use.","good")}function v2(n,t){t.rung=!0,n.lastRaid=n.day,en(n,n.met["lost_"+t.id]?6:12),n.owed+=25,n.p.hp=n.p.max,ip(n,t.id),n.safe={x:n.p.x,z:n.p.z},n.ev.push({t:"bell",id:t.id,x:t.x,y:t.y,z:t.z,all:n.W.bells.every(e=>e.rung)}),n.ev.push({t:"save"})}var _2={hearth:["patrol","outlaws","riders","peddler","scout","rescue"],moor:["outlaws","riders","scout","patrol","raid"],wend:["toll","scout","peddler","rescue"],gloam:["outlaws","scout","raid","toll","patrol","rescue"],shard:["raid","scout","outlaws"],fen:["raid","raid","scout","scout"]};function tp(n,t,e,i){let s=(o,l=0,c={})=>Qe(n,o,e+Math.cos(l*2.2)*2*Math.min(l,2),i+Math.sin(l*2.2)*2*Math.min(l,2),{enc:!0,...c}),r=n.rank+ki(n),a={x:n.p.x,z:n.p.z};if(t==="outlaws")s("cutthroat"),(r>0||ie(n)<.4)&&s(ie(n)<.5?"poacher":"deserter",1),r>2&&s("cutthroat",2);else if(t==="riders")s("rider"),r>2&&s("rider",1);else if(t==="scout")s("scout");else if(t==="raid")s("gleaner"),s("gleaner",1),r>0&&s("lancer",2),r>2&&s("shellback",3);else if(t==="patrol")for(let o=0;o<2;o++)s(o?"swordsman":"watchman",o,{role:"patrol",name:Su(n),route:a});else if(t==="peddler")s("folk",0,{role:"trader",name:"Peddler",route:a});else if(t==="toll")for(let o=0;o<3;o++)s(o?"cutthroat":"deserter",o,{role:o?void 0:"toll",name:o?"Outlaw":"Toll-taker",truce:!0,toll:!0});else t==="rescue"&&(s("folk",0,{role:"thanks",name:"Traveller"}),s("cutthroat",1),r>1&&s("cutthroat",2));n.last=t}function M2(n,t){let e=n.p;if(n.battle||n.duty?.cart||n.duty?.type==="watch"&&n.duty.t)return;if(n.raid&&(n.raid.t-=t)<0){let c=ie(n)*6.28,h=e.x+Math.cos(c)*34,u=e.z+Math.sin(c)*34;tp(n,"raid",qt(h,-300,300),qt(u,-300,300));for(let d of n.f.slice(-3))d.enc&&d.side==="host"&&(d.aware=!0,d.notice=1,d.foe=e.id);n.raid=null}let i=ni.some(c=>Math.hypot(c.x-e.x,c.z-e.z)<c.r+24),s=!Di(n,50).length;if(!i&&s&&e.v>1&&(n.encT-=t*(1+rp(n)*.4)),n.encT>0)return;n.encT=32+ie(n)*38;let r=e.yaw+(ie(n)-.5)*.9,a=e.x+Math.sin(r)*44,o=e.z+Math.cos(r)*44;if(Math.abs(a)>300||Math.abs(o)>300||n.W.height(a,o)<.4||n.W.slope(a,o)>.7){n.encT=4;return}let l=_2[Ul(e.x,e.z)].filter(c=>c!==n.last&&!(n.met.peace&&(c==="raid"||c==="scout"&&ie(n)<.6)));tp(n,Qg(n,l),a,o)}function hp(n){let t=n.p;n.over=0,n.killer=null,Object.assign(t,{hp:t.max,st:100,act:null,guard:!1,x:n.safe.x,z:n.safe.z,mount:!1}),t.y=n.W.ground(t.x,t.z),n.shots=[],n.raid=null,n.encT=40,n.f=n.f.filter(s=>!s.enc);for(let s of n.f)cn(s)&&(s.aware=!1,s.notice=0,s.foe=0,!s.you&&!s.follow&&(s.x=s.home.x,s.z=s.home.z,s.hp=s.site?Math.max(s.hp,s.max*.5):s.max));let e=n.W.bells.find(s=>!s.rung&&rn(s,t)<90);e&&!n.battle&&!n.duty&&Un[n.rank].men>es(n).length&&de(n,`${e.name.replace("the ","The ")} is not a place to go alone. There are soldiers at Sallow End who would follow you.`,"tip"),bp(n),t.y=n.W.ground(t.x,t.z),es(n).forEach((s,r)=>{s.x=t.x+1.5+r,s.z=t.z+1.5,s.hp=s.max,s.slot=r})}function up(n){let t=ge("home"),e=n.f.filter(i=>i.role==="patrol"&&cn(i)&&!i.follow&&!i.lent&&rn(i,t)<40).length;for(let i=e;i<2;i++)Qe(n,i?"swordsman":"watchman",t.x+9+i*2.5,t.z+4,{role:"patrol",name:Su(n),keep:!0})}function Pu(n,t=7){n.clock>=t&&n.day++,n.clock=t,n.p.hp=n.p.max,n.p.st=100,up(n);for(let e of n.W.herbs)e.on=!0;n.ev.push({t:"save"})}function dp(n,t,e){if(!n.battle||n.battle.rest>5)for(let o of n.f)o.down&&(o.down=o.truce=!1,o.hp=o.max*.5);let i=n.p;if(n.time+=e,n.clock+=e/50,n.clock>=24&&(n.clock-=24,n.day++),cn(i)){let o=n.talk;if(t.swap&&n.arms[t.swap]!==void 0&&t.swap!==i.w&&(!i.act||["draw","wind","reload"].includes(i.act.k))&&(i.w=t.swap,i.act=null,i.guard=!1,i.loaded=!1,n.ev.push({t:"swap"})),i.pitch=t.pitch??0,t.atk&&!i.held&&!En(i).ammo){let d=null,f=99,g=i.mount?1.5+n.horse.v*.55:1.5,y=i.mount?1.7:.6;for(let p of n.f)if(cn(p)&&ns(p,i)){let m=rn(p,i),v=Math.abs(dn(wi(i,p),t.yaw));m<En(i).reach+g&&v<y&&m+v*2<f&&(f=m+v*2,d=p)}i.aim=d?.id??0}let l=i.aim&&["wind","strike"].includes(i.act?.k)?n.f.find(d=>d.id===i.aim&&cn(d)):null,c=i.x,h=i.z;Kg(n,i,o?{...nx,yaw:i.yaw}:l?{...t,yaw:wi(i,l)}:t,e),i.vx=(i.x-c)/e,i.vz=(i.z-h)/e,t.horse&&!i.mount&&(n.horse.come=!0,n.ev.push({t:"whistle"}),rn(n.horse,i)>60&&(n.horse.x=i.x-Math.sin(t.yaw)*40,n.horse.z=i.z-Math.cos(t.yaw)*40));let u=o?[]:y2(n,i).sort((d,f)=>d.q-f.q);n.near=u[0]??null,t.use&&n.near&&n.near.run(),!vs(n)&&!Di(n,45).length?(n.safeT+=e,n.safeT>3&&i.y>-.3&&(n.safeT=1,n.safe={x:i.x,z:i.z})):n.safeT=0,!vs(n)&&i.hp<i.max*.5&&(i.hp=Math.min(i.max*.5,i.hp+e*.8)),Mp(n,e);for(let d of n.f)d.toll&&d.truce&&d.role==="toll"&&!n.talk&&rn(d,i)<5&&!d.asked?(d.asked=!0,n.talk={id:d.id,role:"toll",node:"start"}):d.toll&&d.truce&&d.role==="toll"&&!d.asked&&rn(d,i)<26&&(d.route={x:i.x,z:i.z});M2(n,e)}else i.act.t+=e,n.near=null;let s=n.horse;if(i.mount)s.x=i.x,s.z=i.z,s.yaw=i.yaw;else if(s.bolt>0)s.bolt-=e,s.v=8,s.x+=Math.sin(s.yaw)*8*e,s.z+=Math.cos(s.yaw)*8*e,n.W.push(s,.6);else if(s.come){let o=i.x-s.x,l=i.z-s.z,c=Math.hypot(o,l);c<3?(s.come=!1,s.v=0):(s.v=Math.min(10,c),s.yaw+=qt(dn(Math.atan2(o,l),s.yaw),-4*e,4*e),s.x+=o/c*s.v*e,s.z+=l/c*s.v*e,n.W.push(s,.6))}else s.v=0;s.y=Math.max(n.W.ground(s.x,s.z),-1);for(let o of n.f)if(o.horse){let l=o.horse;o.mount?(l.x=o.x,l.z=o.z,l.yaw=o.yaw):l.bolt>0?(l.bolt-=e,l.v=9,l.yaw+=Math.sin(n.time+o.id)*e*.5,l.x+=Math.sin(l.yaw)*9*e,l.z+=Math.cos(l.yaw)*9*e,n.W.push(l,.6)):l.v=0,l.y=Math.max(n.W.ground(l.x,l.z),-1)}let r=new Map;for(let o of n.f)cn(o)&&o.foe&&(o.act?.k==="wind"||o.act?.k==="strike")&&r.set(o.foe,(r.get(o.foe)??0)+1);let a=o=>o.war||o.escort||rn(o,i)<110;for(let o of n.f)if(!o.you){if(!cn(o)){o.act.t+=e;continue}a(o)&&Kg(n,o,x2(n,o,e,r),e)}for(let o=0;o<n.f.length;o++){let l=n.f[o];if(!(!cn(l)||!a(l)))for(let c=o+1;c<n.f.length;c++){let h=n.f[c];if(!cn(h))continue;let u=h.x-l.x,d=h.z-l.z,f=.42*(l.size+h.size),g=u*u+d*d;if(g<f*f&&g>1e-6){let y=Math.sqrt(g),p=(f-y)/2,m=h.size>1.3||l.named?1.6:1;l.x-=u/y*p*m,l.z-=d/y*p*m,h.x+=u/y*p*(2-m),h.z+=d/y*p*(2-m)}}}m2(n,e);for(let o of n.f)o.inside&&n.indoors.push(o);n.f=n.f.filter(o=>!o.inside),n.indoors=n.indoors.filter(o=>n.battle||!Tu(o,n.clock,n.time,ge("home"))?!0:(o.inside=!1,o.x=o.door.x,o.z=o.door.z,n.f.push(o),!1)),n.f=n.f.filter(o=>o.you||(cn(o)?!(o.enc&&!o.follow&&rn(o,i)>110):o.act.t<90&&rn(o,i)<160||o.act.t<2))}var hi=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),ii=n=>n.hp>0,Vl=(n,t)=>t[Math.floor(ie(n)*t.length)],lo=n=>n.rank+ki(n),ql=n=>n.map(([t,e])=>({x:t,z:e})),ix=[...ql(ys[0]),...ql(ys[1]).slice(0,2)],sx={quay:()=>ql(ys[5]),bridge:()=>ix,gloam:()=>[...ix,...ql(ys[1]).slice(2)],fen:()=>ql(ys[3]).reverse()},Fn={x:247.3,z:121.3},is={x:212,z:126.5};function Lu(n,t){let e=t.path[0],i=t.path[1],s=Math.atan2(i.x-e.x,i.z-e.z),r=t.path.slice(1).reduce((o,l,c)=>o+hi(l,t.path[c]),0),a={id:++n.ids,x:e.x,z:e.z,y:0,yaw:s,v:0,i:1,gone:0,len:r,hp:100,max:100,speed:2.5,roll:0,...t};return a.kind==="cart"&&(a.horse={id:a.id,x:e.x,z:e.z,y:0,yaw:s,v:0,graze:!1}),n.carts.push(a),a}var Tp=(n,t,e,i={})=>e.map((s,r)=>Qe(n,s,t.x+(r%2?2:-2),t.z+1+r,{escort:t.id,slot:r,keep:!0,...i})),pp=[[-2,.4],[2,.4],[-2,-2.4],[2,-2.4],[-2.2,3],[2.2,3],[0,-4]],mp=[[-.45,3.6],[.45,3.6],[-1.9,0],[1.9,0]],ax=(n,t,e)=>n.f.filter(i=>ii(i)&&i.side!==t.side&&i.side!=="wild"&&!i.truce&&hi(i,t)<e);function b2(n,t,e){let i=t.path[t.i],s=t.side==="watch"?ax(n,t,t.kind==="ram"?5:13).length||hi(n.p,t)>50||t.kind==="ram"&&!n.f.some(a=>ii(a)&&a.side==="watch"&&hi(a,t)<6):!n.f.some(a=>a.escort===t.id&&ii(a))||n.f.some(a=>a.escort===t.id&&ii(a)&&a.aware),r=i&&!s&&!t.stop?t.speed:0;if(t.v+=qt(r-t.v,-4*e,1.5*e),i){let a=Math.atan2(i.x-t.x,i.z-t.z);t.yaw+=qt(dn(a,t.yaw),-1.1*e,1.1*e),t.x+=Math.sin(a)*t.v*e,t.z+=Math.cos(a)*t.v*e,t.gone+=t.v*e,t.roll+=t.v*e/.55,hi(t,i)<1&&t.i++}t.y=Math.max(n.W.ground(t.x,t.z),-.4),t.horse&&(t.horse.x=t.x+Math.sin(t.yaw)*3.1,t.horse.z=t.z+Math.cos(t.yaw)*3.1,t.horse.y=Math.max(n.W.ground(t.horse.x,t.horse.z),-.6),t.horse.yaw=t.yaw,t.horse.v=t.v);for(let a of n.f)if(ii(a))for(let o of t.horse?[-.6,.7,3.1]:[-.9,.9]){let l=t.x+Math.sin(t.yaw)*o,c=t.z+Math.cos(t.yaw)*o,h=Math.hypot(a.x-l,a.z-c),u=o>2?.9:1.25;h<u&&h>1e-4&&(a.x=l+(a.x-l)/h*u,a.z=c+(a.z-c)/h*u)}}function gp(n,t,e,i){let s=ia(t),r=(a,o)=>hi(t,a)<i+o&&Math.abs(dn(Math.atan2(a.x-t.x,a.z-t.z),s))<1;for(let a of n.carts)if(a.side!==t.side&&r(a,1.3))return a.hp-=e.dmg*(t.you?.5:.28),n.ev.push({t:"clank",x:a.x,y:a.y+1,z:a.z}),!0;return!1}var xp=(n,t)=>{let e=null,i=42;for(let s of n.carts)if(s.side!==t.side&&!(s.side==="host"&&t.side==="watch")){let r=hi(t,s);r<i&&(i=r,e=s)}return e},oo={patrol:{name:"Patrol",line:n=>`Walk the road to ${n.name} and see that it is clear.`},scout:{name:"Hunt a scout",line:n=>`A Gleaner scout was seen near ${n.name}. Stop it before it sounds its horn.`},clear:{name:"Break up a camp",line:(n,t)=>t.duties<3?`An outlaw is robbing travellers near ${n.name}. Put an end to it.`:`Outlaws are robbing travellers near ${n.name}. Put an end to it.`},escort:{name:"Guard a supply cart",line:n=>`Bring the cart safely to ${n.name}. It waits on the road east of the village and goes no faster than its horse.`},raid:{name:"Burn a sledge train",line:()=>"The Host hauls grain and iron north out of the fen by sledge. Kill the haulers, then burn the load before it reaches the crossroads."},watch:{name:"Stand the night watch",line:n=>`Take the dark hours at ${n.name}. Stay within sight of the bell until you are relieved.`}},rx=(n,t)=>ni.filter(e=>e.id!=="reed"&&(n.W.bells.find(i=>i.id===e.id)?.rung??!0)&&t(e));function Gl(n,t){let e=["patrol","scout","clear","watch"];n.duties>1&&e.push("escort","escort"),n.rank>0&&e.push("raid");let i=t??(n.duties===0?"patrol":Vl(n,e.filter(o=>o!==n.lastDuty))),s=["quay","bridge",...n.W.bells.find(o=>o.id==="gloam").rung?["gloam"]:[]],r=n.duties===0&&!t?ge("bridge"):i==="escort"?ge(Vl(n,s)):i==="raid"?ge("fen"):i==="watch"?Vl(n,rx(n,o=>o.bell)):Vl(n,rx(n,o=>!o.safe)),a={type:i,at:r.id,x:r.x,z:r.z,done:!1,text:oo[i].line(r,n),due:n.day+2,pay:12+n.rank*6+{patrol:0,watch:6,scout:10,clear:10,escort:20,raid:24}[i]};if(n.lastDuty=i,i==="scout"||i==="clear"){for(let l=0;l<40;l++){let c=ie(n)*6.28,h=45+ie(n)*25,u=r.x+Math.cos(c)*h,d=r.z+Math.sin(c)*h;if(Math.abs(u)<300&&Math.abs(d)<300&&n.W.height(u,d)>.6&&n.W.slope(u,d)<.5){a.x=u,a.z=d;break}}let o=i==="scout"?["scout"]:n.rank>1?["cutthroat","deserter","poacher","cutthroat"]:n.duties<3?["cutthroat"]:["cutthroat","deserter"];a.targets=o.map((l,c)=>Qe(n,l,a.x+c*2.5,a.z+c,{keep:!0}).id)}if(i==="escort"){let o=sx[r.id](),l=Lu(n,{kind:"cart",side:"watch",path:[{x:-152,z:46.5},...o.slice(o[1].x===-150?2:1)],amb:ie(n)<.5?[.45]:[.3,.7]});a.cart=l.id,a.x=l.x,a.z=l.z,Tp(n,l,["watchman","swordsman"].slice(0,n.rank>1?1:2),{role:"patrol",name:"Cart guard"}),Qe(n,"folk",l.x,l.z+2,{role:"folk",name:"Drover",escort:l.id,slot:6,keep:!0})}if(i==="raid"){let o=Lu(n,{kind:"sledge",side:"host",path:sx.fen().slice(1),speed:1.35});a.cart=o.id,a.x=o.x,a.z=o.z,Tp(n,o,["gleaner","gleaner","gleaner",...lo(n)>2?["lancer"]:[],...lo(n)>4?["shellback"]:[],...n.f.filter(l=>l.follow&&ii(l)).map(()=>"gleaner")],{})}return n.duty=a,a}function Hs(n){n.duty.done=!0,n.ev.push({t:"duty"}),de(n,"Duty done. Report to Captain Marrin in Sallow End.","good")}function Wl(n,t,e){let i=n.duty;if(i){co(n,i.cart);for(let s of i.targets??[]){let r=n.f.find(a=>a.id===s);r&&(r.enc=!0)}n.duty=null,en(n,-5),e&&n.offences++,de(n,t,"warn")}}function co(n,t){if(t){n.carts=n.carts.filter(e=>e.id!==t);for(let e of n.f)e.escort===t&&(e.escort=0,e.enc=!0,e.home={x:e.x,z:e.z})}}function w2(n,t){let e=n.duty,i=n.p;if(!e||e.done)return;let s=e.cart&&n.carts.find(r=>r.id===e.cart);if(n.day>e.due&&!n.battle)return Wl(n,"Your duty is overdue. Captain Marrin has noticed.",!0);if(e.type==="patrol"&&Math.hypot(e.x-i.x,e.z-i.z)<16)return Hs(n);if(e.type==="escort"){if(!s||s.hp<=0)return n.ev.push({t:"wreck",x:e.x,y:i.y,z:e.z}),Wl(n,"The cart is lost, and the village with one less week of bread.");if(e.x=s.x,e.z=s.z,s.amb.length&&s.gone/s.len>s.amb[0]){s.amb.shift();let r=ie(n)<.45,a=2+Math.min(2,Math.ceil(lo(n)/2)),o=ie(n)<.5?1:-1;de(n,r?"Reeds move where there is no water. Ambush!":"A tree lies across the road. Ambush!","warn");for(let l=0;l<a;l++){let c=s.yaw+o*(.7+l*.25);Qe(n,r?l===2?"lancer":"gleaner":["cutthroat","deserter","poacher","cutthroat"][l],s.x+Math.sin(c)*(17+l),s.z+Math.cos(c)*(17+l),{enc:!0,aware:!0,notice:1,wreck:l%2===0})}}if(!s.path[s.i])return e.pay=Math.round(e.pay*(.6+.4*s.hp/s.max)),co(n,s.id),de(n,"The cart is in. The drover lifts a hand to you and says nothing, which is high praise."),Hs(n)}if(e.type==="raid"){if(!s)return Hs(n);if(e.x=s.x,e.z=s.z,s.hp<=0)return ox(n,s),Hs(n);if(!s.path[s.i])return Wl(n,"The sledges have crossed. The Host eats well tonight.")}if(e.type==="watch"){let r=Math.hypot(e.x-i.x,e.z-i.z),a=n.clock>20||n.clock<5;if(r<16&&a)e.t||de(n,"You take the watch. Listen more than you look."),e.t=(e.t??0)+t,e.away=0;else if(e.t&&(e.away=(e.away??0)+t,r>34&&e.away>14))return Wl(n,"You left your post in the dark. That is a flogging matter in a worse company than this.",!0);if(e.t>22&&!e.came){e.came=!0;let o=ie(n),l=ie(n)*6.28,c=h=>Qe(n,h,e.x+Math.cos(l)*34,e.z+Math.sin(l)*34,{enc:!0,route:{x:e.x,z:e.z}});o<.3?de(n,"A branch cracks beyond the light. Nothing follows it."):o<.65?c("scout"):o<.85||n.rank<1?(c("cutthroat"),lo(n)>1&&c("poacher")):(c("gleaner"),c("gleaner"),lo(n)>3&&c("lancer"))}if(e.t>62&&!Di(n,40).length)return n.clock=5.5,n.clock<12&&n.day++,de(n,"Grey light. Somebody puts a cup in your hands and takes your place.","good"),Hs(n)}}function ox(n,t){n.ev.push({t:"burn",x:t.x,y:t.y,z:t.z}),n.bag.coin+=15+Math.floor(ie(n)*15),co(n,t.id),en(n,2)}var T2={home:[60,-4],gloam:[-36,18],shard:[-18,42],fen:[-44,-28]};function Du(n,t){n.battle={i:0,rest:5,lose:0,...t},n.alarm=null,n.raid=null,n.f=n.f.filter(e=>!(e.enc&&!e.follow&&e.side!=="watch")),n.ev.push({t:"alarm",at:t.at})}var E2=n=>{let t=lo(n);return[["gleaner","gleaner","scout",...t>3?["lancer"]:[]],["gleaner","lancer",...t>2?["gleaner"]:[],...t>4?["shellback"]:[]]]},A2=[["gleaner","gleaner","gleaner","gleaner","scout"],["lancer","lancer","lancer","gleaner","gleaner"],["shellback","shellback","gleaner","gleaner","gleaner","gleaner"],["hulk","lancer","lancer","shellback","gleaner","gleaner"]];function lx(n,t,e,i){e.forEach((s,r)=>{let a=Qe(n,s,i.x+r%3*2.6-2.6,i.z+Math.floor(r/3)*2.8,{war:!0,keep:!0,hornT:-1});t.stakes&&(a.hp*=.72)}),n.ev.push({t:"horn",x:i.x,y:n.p.y,z:i.z})}var Xl=n=>n.f.filter(t=>t.war&&ii(t)&&!t.truce);function S2(n,t){let e=n.battle;if(!e)return;if(e.kind==="gate")return I2(n,e,t);let i=ge(e.at),s=Xl(n),r=T2[e.at],a={x:i.x+r[0],z:i.z+r[1]};if(e.rest>0){if((e.rest-=t)<=0){{let c=[...e.waves[e.i]],h=n.f.filter(u=>ii(u)&&u.side==="watch"&&!u.you&&!u.k.meek&&hi(u,i)<40).length;if(e.siege)for(let u=0;u<Math.round(h*.1);u++)c.push(u%4===3?"lancer":"gleaner");lx(n,e,c,a)}de(n,e.i?"Here they come again.":"They are on the road. Hold the bell!","warn")}return}let o=s.some(c=>hi(c,i)<6.5),l=n.f.some(c=>ii(c)&&c.side==="watch"&&!c.k.meek&&c.hp>c.max*.2&&hi(c,i)<9);if(e.lose=qt(e.lose+(o&&!l?t:-t*.4),0,20),e.lose>=20)return C2(n);if(!s.length)if(e.i++,e.i<e.waves.length){if(e.rest=e.siege?15:10,e.lose=0,de(n,"They draw back. Drink, sharpen, breathe.","good"),e.siege&&!ii(n.p))return}else R2(n)}function R2(n){let t=n.battle;n.battle=null,n.ev.push({t:"won"}),Re(n,"lead",40),en(n,t.siege?20:8),n.owed+=t.siege?80:30+n.rank*8;for(let e of n.f)e.lent&&ii(e)&&(e.enc=!0,e.route={x:e.x+60,z:e.z+40});t.siege?(n.story=3,fx(n),de(n,"The Host breaks and runs for the river. Sallow End stands.","good")):de(n,`${ge(t.at).name} holds.`,"good"),n.ev.push({t:"save"})}function C2(n){let t=n.battle;n.battle=null;for(let e of Xl(n))e.enc=!0;if(t.siege){de(n,"They cut the bell rope and burn what they can carry. Captain Marrin pulls the line back to the long house. It is not over.","warn"),n.f=n.f.filter(e=>!e.war),n.p.hp=Math.max(n.p.hp,40),n.story=1,en(n,-6);return}cx(n,t.at)}function cx(n,t){let e=n.W.bells.find(i=>i.id===t);e.rung=!1,en(n,-6),n.f=n.f.filter(i=>!(i.war||i.keep&&i.role==="patrol"&&hi(i,ge(t))<40&&!i.follow)),np(n,t),de(n,`${e.name.replace("the ","The ")} falls silent. The Host has ${ge(t).name}.`,"warn"),n.ev.push({t:"save"})}function Ep(n){let t=ge("home");n.story=2,n.clock=19.4,n.p.hp=n.p.max;let e=(i,s,r,a,o)=>{for(let l=0;l<s;l++)Qe(n,i,t.x+r+l%2*2,t.z+a+l*2.2,{lent:!0,keep:!0,name:o,role:"patrol"})};e("watchman",1+ki(n),14,-2,"Watchman"),n.met.archers&&e("archer",3,6,6,"Quay archer"),n.met.militia&&e("militia",4,10,2,"Villager in arms"),n.met.annick===1&&Qe(n,"annick",t.x+8,t.z+2,{side:"watch",lent:!0,keep:!0,name:"Red Annick",role:"annick"}),Du(n,{kind:"hold",siege:!0,at:"home",waves:A2,rest:9,stakes:!!n.met.stakes}),de(n,"The Goodwife rings the alarm. Torches on the east road, in rows.","warn")}var ro=n=>Math.hypot(n.x-268,n.z-118)<20.3,yp=(n,t,e)=>n.gate.hp>0&&ro(t)!==ro(e);function hx(n){Du(n,{kind:"gate",at:"reed",rest:12,sortie:0}),ux(n),n.p.x=is.x-6,n.p.z=is.z-3.5;for(let t=0;t<2+(n.met.archers?2:0);t++)Qe(n,t<2?"watchman":"archer",is.x-4-t*2,is.z+4,{lent:!0,keep:!0,name:"Watchman",role:"patrol",escort:n.battle.ram,slot:2+t});n.met.annick===1&&Qe(n,"annick",is.x,is.z-5,{side:"watch",lent:!0,keep:!0,name:"Red Annick",role:"annick",escort:n.battle.ram,slot:5}),de(n,"The ram goes forward. Keep them off it until the gate is down.","warn")}function ux(n){let t=Lu(n,{kind:"ram",side:"watch",path:[{x:207,z:128},{x:228,z:124.2},{x:Fn.x-3.6,z:Fn.z+.4}],speed:1.5,hp:320,max:320});n.battle.ram=t.id,Tp(n,t,["swordsman","swordsman"],{lent:!0,role:"patrol",name:"Watchman"});for(let e of n.f)e.lent&&ii(e)&&!e.escort&&(e.escort=t.id,e.slot=2)}function I2(n,t,e){let i=n.carts.find(r=>r.id===t.ram),s=Xl(n);if(n.gate.hp>0){if(i&&i.hp<=0&&(n.ev.push({t:"wreck",x:i.x,y:i.y,z:i.z}),co(n,i.id),t.again=14,de(n,"The ram is kindling. They are bringing up another.","warn")),!i&&(t.again-=e)<0&&ux(n),i&&!i.path[i.i]&&(i.bash=(i.bash??0)+e,n.f.some(a=>ii(a)&&a.side==="watch"&&hi(a,i)<6)||(i.bash=Math.min(i.bash,1.5)),i.bash>2.6&&(i.bash=0,n.gate.hp-=11,n.ev.push({t:"ram",x:Fn.x,y:n.p.y+1.5,z:Fn.z}))),(t.rest-=e)<0&&s.length<7&&t.sortie<6){t.rest=11;let r=[["gleaner","gleaner","gleaner"],["gleaner","lancer","lancer"],["gleaner","gleaner","shellback"],["lancer","lancer","gleaner"],["shellback","gleaner"],["gleaner","lancer","gleaner"]][t.sortie++],a=t.sortie%2?1:-1;lx(n,t,r,{x:252,z:118+a*25}),de(n,"They are coming round the wall!","warn")}n.gate.hp<=0&&(n.gate.hp=0,n.ev.push({t:"gate"}),de(n,"The gate is down! Inside!","good"),i&&(i.stop=!0,co(n,i.id)),t.ebb=dx(n,!0).id);return}for(let r of n.f)r.lent&&(r.escort=0)}function dx(n,t){let e=t?{war:!0,keep:!0,aware:!0,notice:1}:{truce:!0,keep:!0};if(t)for(let[i,s,r]of[["shellback",262,116],["lancer",264,122],["lancer",264,113],["gleaner",270,126],["shellback",266,124],["gleaner",272,112],["gleaner",274,122]])Qe(n,i,s,r,{...e,hornT:-1});return Qe(n,"ebb",270,118,{...e,role:"ebb",name:"Mother Ebb"})}function Ap(n){n.gate.hp=0,n.ev.push({t:"gate"});let t=dx(n,!1);n.p.x=258,n.p.z=119.5,t.yaw=-1.57,n.talk={id:t.id,role:"ebb",node:"parley"}}function ra(n,t){n.met.peace=t,n.story=6,n.battle=null;for(let e of n.f)if(e.war||e.role==="ebb"||e.lent){if(!ii(e))continue;e.truce=!0,e.war=!1,(e.role!=="ebb"||t===2)&&(e.enc=!0)}en(n,25),n.owed+=120,Re(n,"lead",80),n.ev.push({t:"won"},{t:"save"})}function vp(n,t,e){if(!t?.you&&!t?.follow&&!t?.lent)return!1;if(e.kind==="annick"&&e.side==="outlaw"&&!n.met.annick&&e.hp<e.max*.35){e.hp=Math.max(e.hp,12);for(let i of n.f)i.site==="gloam"&&(i.truce=!0,i.aware=!1);return n.talk={id:e.id,role:"annick",node:"yield"},!0}if(e.kind==="ebb"&&e.side==="host"&&n.story===5&&e.hp<e.max*.3){e.hp=Math.max(e.hp,12);for(let i of Xl(n))i.truce=!0,i.aware=!1;return e.truce=!0,n.talk={id:e.id,role:"ebb",node:"yield"},!0}return!1}var Sp={road:"Walk the east road and hang what you find",drill:"Drill the recruits until they stop flinching",grain:"Bring grain up from the Quay"};function P2(n){if(n.owed+=Math.ceil(Un[n.rank].pay/3),n.order){let e=ie(n)<.55+Ze(n,"lead")*.005,i=n.order;if(n.order=null,e){if(en(n,3),Re(n,"lead",22),i==="grain"&&n.bag.salve++,i==="drill")for(let s of n.f)s.follow&&(s.max+=6,s.hp=s.max);de(n,{road:"Your patrol is back, whole, with two outlaws fewer on the road.",drill:"The recruits no longer close their eyes when they swing.",grain:"The grain came in, with a jar of salve for your trouble."}[i],"good")}else en(n,-1),de(n,{road:"Your patrol came back carrying one of its own. He will live.",drill:"A recruit broke a wrist at drill. The others saw.",grain:"The grain cart came back empty. Nobody saw anything."}[i],"warn")}let t=n.W.bells.filter(e=>e.rung&&e.id!=="home");if(n.rank>0&&t.length&&!n.battle&&!n.alarm&&n.story!==2&&n.day-(n.lastRaid??0)>(n.met.peace?5:2)&&ie(n)<.4){n.lastRaid=n.day;let e=Vl(n,t);n.alarm={at:e.id,t:260},n.ev.push({t:"alarm",at:e.id}),de(n,`${e.name.replace("the ","The ")} is ringing the alarm. ${ge(e.id).name} is under attack.`,"warn")}}function fx(n){let t=ge("home"),e=i=>n.f.some(s=>s.role===i);n.story>=3&&n.story<5&&!e("captive")&&Qe(n,"captive",t.x+15,t.z-9,{role:"captive",name:"Tobit Sedge",named:!0,keep:!0}),n.met.annick===1&&n.story>=3&&!e("annick")&&Qe(n,"annick",t.x-2,t.z-12,{side:"watch",role:"annick",name:"Red Annick",named:!0,keep:!0}),n.met.peace===1&&!e("ebb")&&Qe(n,"ebb",-168,-150,{side:"watch",role:"ebb",name:"Mother Ebb",named:!0,keep:!0}),n.story>=6&&(n.gate.hp=0)}var _p=fx;function Mp(n,t){if(n.seenDay!==n.day){let i=n.seenDay===void 0;n.seenDay=n.day,i||P2(n)}for(let i of n.carts)b2(n,i,t);w2(n,t),S2(n,t);let e=n.alarm;if(e){let i=ge(e.at);hi(n.p,i)<62?Du(n,{kind:"hold",at:e.at,waves:E2(n),rest:4}):!n.talk&&(e.t-=t)<0&&(n.alarm=null,cx(n,e.at))}}function bp(n){let t=n.battle;if(n.duty&&!n.duty.done&&["escort","raid","watch"].includes(n.duty.type)){let e=ge("home");n.p.x=e.x+4,n.p.z=e.z+7,Wl(n,"You were carried home. The duty went on without you, and badly.")}if(t)if(n.f=n.f.filter(e=>!e.war),n.p.hp=n.p.max,t.kind==="gate"){for(let e of n.carts)e.kind==="ram"&&co(n,e.id);n.f=n.f.filter(e=>!e.lent),n.battle=null,n.gate.hp=100,n.p.x=is.x-6,n.p.z=is.z+1}else{let e=ge(t.at);t.rest=7,t.lose=0,n.p.x=e.x+4,n.p.z=e.z+5;for(let r of n.f)r.side==="watch"&&(r.hp=r.max,r.down=r.truce=!1);let i=t.waves[t.i],s=i.lastIndexOf("gleaner");i.length>3&&s>=0&&(t.waves=t.waves.map(r=>r===i?i.filter((a,o)=>o!==s):r))}}var wp=(n,t,e)=>{let i=n.duty;i&&!i.done&&i.type==="watch"&&!i.t&&n.clock>=5&&n.clock<=20&&e(i,9,"Wait for dark",()=>{n.clock=20.2});for(let s of n.carts)s.side==="host"&&e(s,4,ax(n,{...s,side:"host"},0).length||n.f.some(r=>ii(r)&&r.side==="host"&&hi(r,s)<14)?"The sledge is still guarded":"Burn the sledge",()=>{n.f.some(r=>ii(r)&&r.side==="host"&&hi(r,s)<14)||(ox(n,s),i?.cart===s.id&&Hs(n))});n.story===5&&!n.battle&&n.gate.hp>0&&(e(is,6,"Call up the ram",()=>hx(n)),e(Fn,7,"Call out to the gate",()=>{let s=n.f.find(r=>r.role==="keeper")??Qe(n,"gleaner",Fn.x+3,Fn.z,{role:"keeper",name:"Voice at the gate",truce:!0,keep:!0});n.talk={id:s.id,role:"keeper",node:"start"}}))};function L2(n){let t=n.battle,e=n.f.find(a=>a.role==="captain"),i=a=>ge(a),s=(a,o)=>({x:a?.x,z:a?.z,text:o});if(t)return t.kind==="gate"?n.gate.hp>0?s(n.carts.find(a=>a.id===t.ram)??Fn,"Keep the ram moving, and the Host off it"):s(i("reed"),"Find Mother Ebb inside Reedgate"):s(i(t.at),t.rest>0?`Hold ${i(t.at).name}. They are gathering`:`Hold ${i(t.at).name}. ${Xl(n).length} still standing`);if(n.alarm)return s(i(n.alarm.at),`${i(n.alarm.at).name} is under attack. Get there`);let r=n.duty;return r?r.done?s(e,"Report to Captain Marrin"):s(r,r.type==="watch"&&r.t?"Keep the watch":r.text):n.met.captain?n.story===1?s(e,"The Host is coming. Make ready with Captain Marrin"):n.story===3?s(n.f.find(a=>a.role==="captive"),"Speak with the prisoner in Sallow End"):n.story===4?s(e,"Ask Captain Marrin about the wall"):n.story===5?s(is,"End it at Reedgate, by ram or by word"):n.story===0&&n.W.bells.every(a=>a.rung)?s(e,"All the bells ring. Tell Captain Marrin"):s(null,"Ask Captain Marrin for an assignment, or go your own way"):s(e,"Report to Captain Marrin")}function D2(n){let t=n.battle,e=n.duty,i=[],s=n.carts.find(r=>r.id===(t?.ram??e?.cart));return t&&t.kind!=="gate"&&t.waves.length>1&&i.push([`Attack ${Math.min(t.i+1,t.waves.length)} of ${t.waves.length}`,1-t.lose/20]),t?.kind==="gate"&&n.gate.hp>0&&i.push(["The gate",n.gate.hp/100]),s&&s.side==="watch"&&i.push([s.kind==="ram"?"The ram":"The cart",s.hp/s.max]),e?.type==="watch"&&e.t&&!e.done&&i.push(["Until dawn",qt(e.t/62)]),i}var N2="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",ku=`uniform sampler2D tDepth; uniform mat4 pInv; 
vec3 vpos(vec2 u){ vec4 p=pInv*vec4(vec3(u,textureLod(tDepth,u,0.).r)*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,Uu=class{constructor(t){this.r=t,this.cam=new qr(-1,1,1,-1,0,1),this.quad=new Ee(new Rn(2,2)),this.quad.frustumCulled=!1,this.scene=new ks,this.scene.add(this.quad),this.waves=Array.from({length:4},()=>new Ce(0,0,0,0));let e=(s,r)=>new Dn({vertexShader:N2,fragmentShader:s,uniforms:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,{value:o}])),depthTest:!1,depthWrite:!1}),i=()=>new mt;this.ao=e(`varying vec2 v; uniform mat4 proj; uniform vec2 res; ${ku}
      void main(){ vec3 p=vpos(v); if(-p.z>70.){ gl_FragColor=vec4(1.); return; }
        vec3 n=normalize(cross(dFdx(p),dFdy(p))); float rot=ign(gl_FragCoord.xy)*6.2832, occ=0.;
        float R=1.1, sr=R*proj[1][1]/-p.z*.5; 
        for(int i=0;i<14;i++){ float t=(float(i)+.5)/14., a=rot+float(i)*2.39996; 
          vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*sr*t; vec3 d=vpos(v+o)-p; float l=dot(d,d);
          occ+=max(0.,dot(d,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.,0.,l)*(.25+t); }
        gl_FragColor=vec4(vec3(clamp(1.-occ*.22,0.,1.)),1.); }`,{tDepth:null,pInv:null,proj:null,res:i()}),this.aoBlur=e("varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++) s+=texture2D(t,v+(vec2(x,y)+.5)*px).r; gl_FragColor=vec4(vec3(s/16.),1.); }",{t:null,px:i()}),this.haze=e(`varying vec2 v; uniform sampler2D t,tAO; uniform float aoAmt,dens,low,time; uniform vec3 fogC,sunC,sunD,eye; uniform mat4 camW; ${ku}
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
      void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(t,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)))/16.; gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.); }`,{t:null,b:null,px:i(),k:1}),this.rays=e(`varying vec2 v; uniform sampler2D t; uniform vec2 sun; uniform float on; ${ku}
      void main(){ vec2 d=(sun-v)/64.; vec2 u=v+d*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
        for(int i=0;i<64;i++){ float sky=step(.9999999,texture2D(tDepth,u).r); vec2 q=u-sun; q.x*=1.7; c+=min(texture2D(t,u).rgb,vec3(3.))*sky*w*exp(-dot(q,q)*16.); w*=.972; u+=d; }
        gl_FragColor=vec4(c/64.*on,1.); }`,{t:null,tDepth:null,pInv:null,sun:i(),on:1}),this.final=e(`varying vec2 v; uniform sampler2D t,tB,tR; uniform vec2 res,sun; uniform float time,flash,ca,fade,sat,sunOn,bloomK; uniform vec4 waves[4]; uniform vec3 tint,sunCol; ${ku}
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
        gl_FragColor=vec4(col*fade,1.); }`,{t:null,tB:null,tR:null,tDepth:null,pInv:null,res:i(),sun:i(),time:0,flash:0,ca:.03,fade:1,sat:1.1,sunOn:1,bloomK:.5,waves:this.waves,tint:new Bt(1,.8,.6),sunCol:new Bt}),this.targets=[]}size(t,e,i){this.targets.forEach(r=>{r.depthTexture?.dispose(),r.dispose()}),this.targets=[];let s=(r,a,o={})=>{let l=new li(Math.max(1,r|0),Math.max(1,a|0),{type:ci,depthBuffer:!1,...o});return this.targets.push(l),l};this.w=t,this.h=e,this.q=i,this.main=s(t,e,{depthBuffer:!0,samples:i.aa,depthTexture:new Ji(t,e,kn)}),this.dofRT=s(t,e),this.aoA=s(t/2,e/2,{type:Gn}),this.aoB=s(t/2,e/2,{type:Gn}),this.raysRT=s(t/4,e/4),this.mips=[],this.ups=[];for(let r=1;r<=6;r++)this.mips.push(s(t>>r,e>>r)),r<6&&this.ups.push(s(t>>r,e>>r))}pass(t,e,i){for(let s in i){let r=t.uniforms[s];r.value?.isVector2&&Array.isArray(i[s])?r.value.set(...i[s]):r.value=i[s]}this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i){let{w:s,h:r}=this,a=this.main.depthTexture,o=e.projectionMatrixInverse;this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(t,e),this.q.ao&&(this.pass(this.ao,this.aoA,{tDepth:a,pInv:o,proj:e.projectionMatrix,res:[s,r]}),this.pass(this.aoBlur,this.aoB,{t:this.aoA.texture,px:[2/s,2/r]})),this.pass(this.haze,this.dofRT,{t:this.main.texture,tAO:this.aoB.texture,aoAmt:this.q.ao?.85:0,tDepth:a,pInv:o,dens:i.dens,low:i.low,time:i.time,fogC:i.fogC,sunC:i.sunCol,sunD:i.sunD,eye:e.position,camW:e.matrixWorld});let l=this.dofRT;this.mips.forEach((c,h)=>{this.pass(this.down,c,{t:l.texture,px:[1/l.width,1/l.height],thr:h?0:1.3}),l=c});for(let c=4;c>=0;c--)this.pass(this.up,this.ups[c],{t:l.texture,b:this.mips[c].texture,px:[1/l.width,1/l.height],k:.95}),l=this.ups[c];this.q.rays&&this.pass(this.rays,this.raysRT,{t:this.dofRT.texture,tDepth:a,pInv:o,sun:i.sun,on:i.sunOn}),this.pass(this.final,null,{t:this.dofRT.texture,tB:l.texture,tR:this.raysRT.texture,tDepth:a,pInv:o,res:[s,r],sun:i.sun,sunOn:i.sunOn*i.sunVis,time:i.time,flash:i.flash,ca:i.ca,fade:i.fade,sat:i.sat,tint:i.tint,sunCol:i.sunCol})}};var Ou=[{px:45e4,aa:0,ao:!1,dof:!1,rays:!1,shadow:1024},{px:9e5,aa:0,ao:!1,dof:!1,rays:!0,shadow:2048},{px:15e5,aa:2,ao:!0,dof:!1,rays:!0,shadow:2048},{px:24e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096},{px:52e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096}],Fu=19.5,zu=class{level=Ou.length-1;done=!1;limit=Fu;seen=[];buf=[];sum=0;wait=500;set(t){let e=t!==this.level;return this.level=t,e&&(this.wait=250),e}frame(t){if(this.wait>0)return this.wait-=t,!1;this.buf.push(t),this.sum+=t;let[e,i]=this.done?[90,3e3]:[24,600];if(this.buf.length<e&&(this.sum<i||this.buf.length<4))return!1;let s=this.buf.sort((l,c)=>l-c).slice(0,Math.max(3,Math.floor(this.buf.length*.9))),r=s.reduce((l,c)=>l+c)/s.length;if(this.buf=[],this.sum=0,this.done){let l=this.drop;if(this.drop=null,l&&r>l.m*.9)return this.limit=l.m*1.25,this.set(l.level);let c=this.slow;return this.slow=r>this.limit,!this.slow||!c||!this.level?!1:(this.drop={level:this.level,m:r},this.set(this.level-1))}if(this.seen.push({level:this.level,m:r}),r>Fu&&this.level>0)return this.set(r>100?0:Math.max(0,this.level-(r>45?2:1)));let a=Math.min(...this.seen.map(l=>l.m)),o=r<=Fu?{level:this.level,m:r}:this.seen.find(l=>l.m<=a*1.1);return this.done=!0,this.limit=Math.max(Fu,o.m*1.25),this.set(o.level)}};var Ue=n=>{n.talk=null},jt=(n,t,e={})=>{n.talk={...n.talk,...e,node:t}},vt=(n,t,e=!1)=>({label:n,go:t,off:e}),gr=(n,t,e,i)=>vt(`${i} (${t} coins)`,()=>{n.bag.coin-=t,e(),n.ev.push({t:"loot"})},n.bag.coin<t),aa=(n,t)=>Math.max(1,Math.round(t*(1-Ze(n,"speech")*.003)*(n.standing>60?.9:1))),Rp=(n,t,e="speech")=>Math.min(.95,t+Ze(n,e)*.008+Math.max(0,n.standing)*.001),k2={start(n){let t=n.duty?.done,e=sa(n),i=[];if(n.offences)return{text:`Put your hands where I can see them. I have ${n.offences===1?"a complaint":n.offences+" complaints"} against you from our own people. The Watch does not do that. You will pay for it, in coin or in labour.`,opts:[vt(`Pay the fine (${n.offences*15} coins)`,()=>{n.bag.coin-=n.offences*15,n.offences=0,jt(n,"fined")},n.bag.coin<n.offences*15),vt("Dig latrines for a day",()=>{n.offences=0,n.owed=Math.floor(n.owed/2),Pu(n,19),jt(n,"dug")}),vt("Leave",()=>Ue(n))]};if(t&&i.push(vt("Report the duty done",()=>{let s=(n.arms[n.p.w]??1)<.4,r=op(n);s&&(n.owed=Math.max(0,n.owed-5),en(n,-2)),jt(n,"paid",{pay:r,worn:s})})),n.duty?t||i.push(vt("Ask about my duty",()=>jt(n,"duty"))):i.push(vt("Ask for an assignment",()=>{Gl(n),jt(n,"duty")})),n.owed&&i.push(vt(`Collect ${n.owed} coins of pay`,()=>{n.bag.coin+=n.owed,n.owed=0,n.ev.push({t:"loot"}),jt(n,"start")})),n.story===0&&n.W.bells.every(s=>s.rung)&&i.unshift(vt('"All four bells are ringing, Captain."',()=>{n.story=1,n.duty=n.duty?.done?n.duty:null,jt(n,"council")})),n.story===1&&i.unshift(vt("Make ready for the Host",()=>jt(n,"ready"))),n.story===4&&i.unshift(vt('"Who sold the stone for the sea wall?"',()=>jt(n,"wall"))),n.rank>2&&!n.order&&i.push(vt("Give the day's orders",()=>jt(n,"orders"))),lp(n)?i.unshift(vt('"You wanted to see me, Captain?"',()=>{n.rank++,n.owed+=Un[n.rank].pay*2,n.ev.push({t:"rank"},{t:"save"}),jt(n,"rank")})):e&&i.push(vt("Ask about promotion",()=>jt(n,"when"))),i.push(vt(n.W.bells.every(s=>s.rung)?"Ask how the valley stands":"Ask about the silent bells",()=>jt(n,"bells")),vt('"Captain."',()=>Ue(n))),!n.met.captain)for(let s of i){let r=s.go;s.go=()=>{n.met.captain=1,r()}}return{text:n.met.captain?Cp(n,["Well? I have a province to hold and a pen that leaks.","You are still upright. Good. That puts you ahead of most.","Stand easy. What is it?"]):"So you are the new one. I am Captain Marrin. You will sleep in the long house, eat what you are given, and walk where I send you. In return the Watch pays you, feeds you, and buries you decently. Three of our bells have gone silent. Until they ring, every village east of the river is blind.",opts:i}},duty:n=>({text:`${oo[n.duty.type].name}. ${n.duty.text} ${n.duty.pay} coins when it is done. It is on your map.`,opts:[vt('"At once, Captain."',()=>Ue(n))]}),paid:n=>({text:`Good. ${n.talk.pay} coins on the ledger. People sleep better for it, and some of them will even say so.${n.talk.worn?" Now show me that blade. No. That is a saw. Five coins docked, and Osk before supper.":""}`,opts:[vt("Continue",()=>jt(n,"start"))]}),fined:n=>({text:"Then it is settled. Do not make me write your name in that column again.",opts:[vt("Continue",()=>jt(n,"start"))]}),dug:n=>({text:"You smell of honest work. Half your back pay is forfeit as well. We are square.",opts:[vt("Continue",()=>jt(n,"start"))]}),rank:n=>({text:`I do not promote people for being good with a blade. I promote the ones who come back, and bring others back with them. Kneel. Rise, ${Un[n.rank].name}. ${Un[n.rank].men===1?"You may take one soldier":`You may take ${Un[n.rank].men} soldiers`} along, if they will follow you.`,opts:[vt('"Thank you, Captain."',()=>Ue(n))]}),when:n=>{let t=sa(n),e=[];return n.duties<t.duties&&e.push(`${t.duties-n.duties} more ${t.duties-n.duties===1?"duty":"duties"} done`),n.standing<t.standing&&e.push("a better name among the people here"),ki(n)<t.bells&&e.push(`${t.bells-ki(n)} more of our bells back`),n.story<(t.story??0)&&e.push(t.story===3?"you stand when the Host comes for this village":"this war ended, one way or the other"),{text:`${t.name}? I would want to see ${e.join(", and ")}. Skill does not come into it. I have buried skill.`,opts:[vt('"Understood."',()=>jt(n,"start"))]}},council:n=>({text:"I heard. So did they. The Host has stopped raiding, and that is worse. They are gathering at Reedgate, every one of them, and there is one village worth burning on this side of the river. We have two days, perhaps. You have earned a say in how we spend them.",opts:[vt('"Then let us spend them well."',()=>jt(n,"ready"))]}),ready:n=>{let t=n.met,e=(t.archers??0)+(t.militia??0)+(t.stakes??0),i=(s,r,a)=>vt(t[s]?`${r} (done)`:r,()=>{t[s]=1,n.clock=9,n.day++,n.ev.push({t:"save"}),jt(n,"ready",{then:a})},!!t[s]||e>1);return{text:n.talk.then??(e>1?"That is all the time we have. When you are ready, I will have the Goodwife rung, and then there is no more getting ready.":`There is time for ${e?"one more thing":"two things, and no more"}. What first?`),opts:[i("archers","Send to Tarry Quay for archers","Three came. Bram says they are the three he can spare, and that he wants them back."),i("militia","Put spears in the villagers' hands","Four stepped forward. Osk found spears. Nobody found the right words, so we drilled."),i("stakes","Cut stakes and dig the road","The east road is a hedge now. They will bleed on it before they reach us."),vt("Ring the alarm",()=>{Ue(n),Ep(n)}),vt('"Not yet."',()=>Ue(n))]}},wall:n=>({text:"Close the door. I was quartermaster. The wall wanted four hundred loads of stone, and the lords wanted a cheaper winter. I signed for the stone, and I signed for the sale of it. When the sea came through, the fen people walked three nights to Kettlebridge, and I was ordered to bar it. I barred it. I have counted them every night since. That is who the Host is. Now you know what you are wearing.",opts:[vt('"The whole Watch will hear this."',()=>{n.met.told=1,en(n,6),n.story=5,jt(n,"told")}),vt('"Nobody will hear it from me. But it ends."',()=>{n.met.told=2,n.owed+=60,n.story=5,jt(n,"kept")})]}),told:n=>({text:"Good. I have been waiting eleven years for someone with the stomach to say it. I will stand in the yard and read out the ledger myself. Then go to Reedgate and end this. Take the ram, or take the truth. I no longer get to choose which.",opts:[vt('"I will see it ended."',()=>Ue(n))]}),kept:n=>({text:"That is a kindness, and I do not think it is a good one. End it, then. The ram is on the road below Reedgate. Or walk up and knock. You would be the first of us who did.",opts:[vt('"I will see it ended."',()=>Ue(n))]}),orders:n=>({text:"The chair is hard and the candle is short. What are they doing today?",opts:[...Object.entries(Sp).map(([t,e])=>vt(e,()=>{n.order=t,jt(n,"ordered")})),vt("Later",()=>jt(n,"start"))]}),ordered:n=>({text:"Done. You will hear in the morning how it went. That is the worst part of the rank. You are not there.",opts:[vt("Continue",()=>jt(n,"start"))]}),bells:n=>{if(n.met.peace)return{text:n.met.peace===1?"There are lights on Larkmoor at night now. Cook fires. I used to dread lights. Some of theirs would not lay down the sickle, and some of ours would not either. That is your work now.":"Reedgate is ash. We won, and I keep waiting to feel it. There are still bands of them in the reeds, with nothing left to go home to. Mind the bells.",opts:[vt("Continue",()=>jt(n,"start"))]};let t=n.W.bells.filter(e=>!e.rung).map(e=>({gloam:"Old Hob hangs in Crakewood, past Kettlebridge. Red Annick holds it. She wore our colours once.",shard:"The Widow is up on Widowfell. Shellbacks: armour like a boat hull. Take an axe, or something that punches through.",fen:"Drowned Tom is in the fen, in the chapel that sank. Do not go alone. I mean that."})[e.id]);return{text:t.length?t.join(" "):"All four, ringing. I did not think I would hear it again. The Mere Host is not beaten, but it can no longer come quietly.",opts:[vt("Continue",()=>jt(n,"start"))]}}},U2={"Wat Pellow":["I was a barrel maker. Turns out a shield is only a barrel that lost its nerve.","My sister is at Tarry Quay. If you pass, tell them the cough is gone. It is not, but tell them.","You came back for us on the road. I will not forget it."],"Ines Carrow":["Watch their shoulders, not the blade. The blade lies.","Annick taught me to fight. Then one night she took six of us and the pay chest, and went into the wood.","If it comes to it with Annick, do not hesitate. She taught me that as well."],"Dunstan Hale":["Forty years in the Watch and I have been Captain of nothing. Best decision I never made.","I heard the Host sing once, out on the fen. Hundreds of them, in rows, very low. I have not slept near water since.","When I go, give my boots to Wat. He will say no. Insist."]},F2={start(n,t){return{text:(n.bonds[t.name]??0)>2?`There you are. Sit, sit. ${t.name.split(" ")[0]} saved you a place.`:Cp(n,["Off duty? Then you owe somebody a drink.","Long house is warm and the dice are only slightly crooked.","Pull up a stool, soldier."]),opts:[vt("Share a drink (2 coins)",()=>{n.bag.coin-=2;let i=Math.min(2,Math.floor((n.bonds[t.name]??0)/2));n.bonds[t.name]=(n.bonds[t.name]??0)+1,n.drank!==n.day&&(n.drank=n.day,en(n,1.5)),jt(n,"drink",{i})},n.bag.coin<2),vt("Play Drowned Man's Dice",()=>jt(n,"dice",{pot:0,rolls:0})),vt("Train together (3 hours)",()=>{if(n.trained===n.day)return jt(n,"tired");n.trained=n.day,n.clock=(n.clock+3)%24;let i=Ni[n.p.w].skill;Re(n,i,45),Re(n,"athl",15),jt(n,"trained")}),vt("Sleep in your bunk until morning",()=>{Pu(n),Ue(n),de(n,`Day ${n.day}. You wake rested.`,"good")}),vt("Leave",()=>Ue(n))]}},drink:(n,t)=>({text:U2[t.name][n.talk.i],opts:[vt("Continue",()=>jt(n,"start"))]}),trained:n=>({text:"Again. Again. Better. Your guard drops when you are pleased with yourself.",opts:[vt("Continue",()=>jt(n,"start"))]}),tired:n=>({text:"Not twice in one day. I can barely lift this cup.",opts:[vt("Continue",()=>jt(n,"start"))]}),dice:n=>{let t=n.talk,e=n.talk.bust;return e?{text:`A one. The drowned man takes it all.${e>1?` ${e} coins gone.`:""}`,opts:[vt("Play again",()=>jt(n,"dice",{pot:0,rolls:0,bust:0})),vt("Enough",()=>jt(n,"start",{bust:0}))]}:{text:t.rolls?`You rolled a ${t.die}. ${t.pot} coins on the table. Roll a one and you lose them, and 3 of your own.`:"Roll as often as you dare. Every roll adds its number to your pile. Stop, and the pile is yours. Roll a one, and the drowned man takes it, with 3 coins of your own.",opts:[vt("Roll",()=>{let i=1+Math.floor(ie(n)*6);n.ev.push({t:"dice"}),i===1?(n.bag.coin-=3,n.talk={...t,bust:t.pot+3}):n.talk={...t,die:i,pot:t.pot+Math.ceil(i/2),rolls:t.rolls+1}},n.bag.coin<3),vt(t.rolls?`Take the ${t.pot} coins`:"Not today",()=>{n.bag.coin+=t.pot,jt(n,"start")})]}}},xx=(n,t)=>{let e=n.p.w,i=Math.ceil((1-n.arms[e])*14),s=[];return i>0&&s.push(gr(n,i,()=>{n.arms[e]=1,n.ev.push({t:"hone"})},`Mend your ${Ni[e].name.toLowerCase()}`)),[...s,...t,vt("Leave",()=>Ue(n))]},z2={start:n=>{let t=mr[n.armorLv+1],e=na.filter(i=>n.arms[i]===void 0).slice(0,3).map(i=>gr(n,aa(n,Ni[i].price),()=>{n.arms[i]=1,Re(n,"speech",5)},Ni[i].name));return t&&e.push(gr(n,aa(n,t.price*(n.rank>1?.7:1)),()=>{n.armorLv++,n.p.armor=mr[n.armorLv].v},t.name)),e.push(gr(n,aa(n,6),()=>{n.bag.stone++},"Whetstone")),{text:n.rank>1&&t?"Corporals and up get the Watch allowance on armour. Do not tell me it is not enough. I know it is not enough.":"Steel does not care how brave you are. Keep it sharp, keep it dry, and bring it back.",opts:xx(n,e)}}},O2={start:n=>({text:"Everything here came down the river or across it. Ask me no questions about which.",opts:xx(n,[gr(n,aa(n,9),()=>{n.bag.salve++,Re(n,"speech",2)},"Salve"),gr(n,aa(n,8),()=>{n.bag.arrows+=10},"10 arrows"),gr(n,aa(n,12),()=>{n.bag.bolts+=8},"8 bolts"),gr(n,aa(n,7),()=>{n.bag.stone++},"Whetstone"),vt(`Sell venison (6 coins each, you have ${n.bag.meat})`,()=>{n.bag.coin+=6*n.bag.meat,n.bag.meat=0},!n.bag.meat)])})},B2={start:n=>({text:ki(n)?"I heard it! Right across the valley. My mother used to say a bell is only a promise you can hear.":"The Goodwife is the last of our bells still ringing. The Host came up out of the mere eleven winters ago, when the old sea wall broke. They wear what the water gave them. They are not ghosts. They bleed. People forget that, and run.",opts:[vt("Ask what is worth finding out there",()=>jt(n,"rumor")),vt("Ask for a blessing",()=>jt(n,"bless")),vt("Leave",()=>Ue(n))]}),rumor:n=>{let t=n.W.chests.find(e=>!e.open);return{text:t?{0:"The north tower at Kettlebridge. The old garrison left a spear chest under it.",1:"A tax collector in a hurry hid a fine longsword among the Shearers, the standing stones up on the moor. He was not in enough of a hurry.",2:"Annick keeps her takings beside Old Hob.",3:"A crossbowman went up to the Widow and never came down.",4:"The sunken chapel had silver, once.",5:"South of the Crakewood road a tinker hid his savings. He never went back.",6:"Far west on the moor, a hunter's cache."}[t.id]+" I will mark it for you.":"You have turned over every stone I know of.",opts:[vt('"Thank you, Maud."',()=>{t&&(t.known=!0),Ue(n)})]}},bless:n=>({text:"I have none to give. I have soup. Soup has saved more soldiers.",opts:[vt("Eat the soup",()=>{n.p.hp=n.p.max,n.ev.push({t:"heal"}),Ue(n)})]})},px={"Hesta Rook":[["Cabbages do not care who holds the river. I like that about them.","My sister is at Kettlebridge. She used to ring their bell for weddings."],["I dug two graves by the north wall and then I came back and thinned the leeks. What else would I do?"],"Turn a bed for her","You turn the bed. She corrects your grip twice, and then not again.","athl"],"Ned Coppin":[["Ash splits clean. Elm fights you. The Captain is elm.","I was nine years in the Watch. Nobody tells you how much of it is carrying."],["I heard you held the line. I was on it, forty paces down. You were too busy to wave."],"Split logs with him","You split until your palms sting. Ned stacks, and counts under his breath, and gives you the last of his cheese.","pole"],"Joan Pell":[["Three coins. Two if you tell me the road is clear, and mean it.","No salt since the quay bell stopped. Folk will eat grey meat and say nothing. That is how you know they are frightened."],["Salt on the table again. You did that, you and the carters. Take an apple."],"Mind the stall a while","You sell eleven apples and a pot. Somebody argues over every one of them.","speech"],"Hugh Dray":[["That wheel has been to Tarry Quay more often than most people here.","I drove with no escort once. Once."],["They burned my brother\u2019s cart and left the horse standing in the road. Who does that? Who unhitches the horse?"],"Help him grease the axles","It is filthy work. He tells you which fords are honest, and what a horse does with its ears before it bolts.","ride"],"Sib Alder":[["There was a light on the fen again. Nobody has business out there with a light.","You walk quieter than the last one. The last one did not come back."],["I found a reed hood in the barley. It was very small. I buried it."],"Walk the hedges with her","She shows you a hare form, a fox run, and the place where somebody lay watching the village two nights ago.","surv"],"Old Gib":[["I rang that bell the winter the river froze. They walked over it. We rang until the rope cut us.","Sit down. You make the place look attacked."],["I knew Ebb\u2019s people when I was a boy. They had the best orchards on the river. Put that in your report."],"Sit with him","He shows you how his sergeant used to hold a guard, slowly, with a walking stick. It is better than yours.","sword"]},H2={start(n,t){let e=px[t.name],i=[vt("Leave",()=>Ue(n))];return e&&n.met.chore!==n.day&&n.clock>6.4&&n.clock<17&&i.unshift(vt(e[2],()=>{n.met.chore=n.day,n.clock+=1,Re(n,e[4],30),en(n,1),jt(n,"chore")})),{text:Cp(n,e?e[n.story>2?1:0]:["If the bell goes at night, we bar the door and count heads.","There was a light on the fen again. Nobody has business out there with a light.","My boy wants to join the Watch. Talk him out of it, would you?",n.standing>40?"You are the one who walks the east road. Bless you for it.":"New, are you? Do not let the Captain frighten you."]),opts:i}},chore:(n,t)=>({text:px[t.name][3],opts:[vt("Continue",()=>Ue(n))]})},G2={start:(n,t)=>({text:n.battle?"Talk after. Shields up!":t.follow?"Right behind you.":n.rank?"Road is quiet. That is what worries me. Need a hand with something?":"Keep to the road, recruit, and keep your shield up.",opts:[t.follow?vt('"Hold here."',()=>{t.follow=!1,t.home={x:t.x,z:t.z},es(n).forEach((e,i)=>e.slot=i),Ue(n)}):vt(Un[n.rank].men?`"Fall in behind me." (${es(n).length} of ${Un[n.rank].men})`:'"Come with me." (needs the rank of Watchman)',()=>{cp(n,t)&&(de(n,`${t.name} falls in behind you.`,"good"),Ue(n))},es(n).length>=Un[n.rank].men),vt("Ask for news",()=>jt(n,"news")),vt("Leave",()=>Ue(n))]}),news:n=>({text:n.W.bells.some(t=>!t.rung)?"If you meet a scout on its own, do not laugh. Kill it or hide from it. Once that horn sounds you have a few breaths, no more.":"Quiet since the bells came back. I had forgotten what quiet was for.",opts:[vt("Continue",()=>jt(n,"start"))]})},yx=n=>n.f.filter(t=>t.toll&&t.hp>0),mx=n=>{for(let t of yx(n))t.truce=!1,t.aware=!0,t.notice=1;Ue(n)},gx=n=>{for(let t of yx(n))t.role=void 0,t.home={x:t.x+60,z:t.z+40},t.route=t.home;Ue(n)},V2={start:n=>{let t=Math.min(n.bag.coin,15),e=r=>`${Math.round(r*100)}%`,i=Rp(n,.3),s=Rp(n,.15+es(n).length*.15+n.rank*.06,"speech");return{text:"Hold there, soldier. This stretch of road belongs to us now. Call it a toll. Call it whatever helps.",opts:[vt(`Pay ${t} coins`,()=>{n.bag.coin-=t,gx(n)},t<5),vt(`Persuade: "The Host is a mile off. Go home." (${e(i)})`,()=>{ie(n)<i?(Re(n,"speech",30),en(n,3),jt(n,"fine")):(Re(n,"speech",8),jt(n,"no"))}),vt(`Threaten: "Count the bells behind me." (${e(s)})`,()=>{ie(n)<s?(Re(n,"speech",26),Re(n,"lead",10),en(n,3),jt(n,"fine")):(Re(n,"speech",8),jt(n,"no"))}),vt("Draw your weapon",()=>mx(n))]}},fine:n=>({text:"All right. All right. I have children, you know. We were never here.",opts:[vt("Let them go",()=>gx(n))]}),no:n=>({text:"Nice speech. Lads?",opts:[vt("Fight",()=>mx(n))]})},W2={start:(n,t)=>({text:t.thanked?"I will take the river road next time.":"I thought that was the end of me. Here. It is not much, but it is yours, and I will tell everyone who did it.",opts:[vt(t.thanked?"Leave":"Accept",()=>{t.thanked||(t.thanked=!0,n.bag.coin+=18,en(n,4),n.ev.push({t:"loot"})),Ue(n)}),...t.thanked?[]:[vt('"Keep it. You need it more."',()=>{t.thanked=!0,en(n,8),Re(n,"speech",12),Ue(n)})]]})},q2={start:n=>({text:n.story>3?"I have said it all. You have the look of somebody counting. So had I.":"You want to know where we come from. Everyone asks where, nobody asks why. My village was called Nether Sedge. It had a church, and a goose that bit. Then the wall went.",opts:n.story>3?[vt("Leave",()=>Ue(n))]:[vt('"The sea broke the wall."',()=>jt(n,"stone")),vt('"You burned half this valley."',()=>jt(n,"burn"))]}),burn:n=>({text:"We did. I did. I was nineteen, and I had eaten boiled reeds for a year, and you had barns. I do not ask you to like it. Ask me about the wall.",opts:[vt("Ask about the wall",()=>jt(n,"stone"))]}),stone:n=>({text:"Walls do not break. People stop mending them. There was stone paid for, four hundred loads, and it never came. It was sold, and a captain of the Watch put a name to it. And when we walked to your bridge with the water behind us, it was barred. Three nights. Mother Ebb held the door of a boat over her children until there were none to hold it over. Ask yours who signed.",opts:[vt('"I will ask."',()=>{n.story=4,n.ev.push({t:"save"}),Ue(n)})]})},X2={yield:n=>({text:"Enough. Enough! You fight like one of hers. Did she tell you I stole the pay chest? I did. Look in it some day. There is no silver in it. There is a ledger.",opts:[vt('"Then live, and answer for it."',()=>{n.met.annick=1,en(n,-2),jt(n,"spared")}),vt('"You killed six of ours." Finish it',()=>{let t=n.f.find(e=>e.id===n.talk.id);t.truce=!1,t.hp=0,t.act={k:"dead",t:0},t.loot={coin:70,weapon:"longsword"},n.met.annick=2,en(n,3),n.ev.push({t:"die",x:t.x,y:t.y,z:t.z,id:t.id,kind:t.kind}),Ue(n),de(n,"In her coat is half a page from a ledger: four hundred loads of stone, sold. The name has been cut away.")})]}),spared:(n,t)=>({text:"Six walked out with me. Walked. Ask Ines what she was told, and who told her. The bell is yours. When the Host comes for Sallow End, and it will, I would like to be standing on the right side of a wall for once.",opts:[vt("Let her go",()=>{t.role=void 0,t.enc=!0,t.keep=!1,t.route={x:t.x-70,z:t.z-60};for(let e of n.f)e.site==="gloam"&&e!==t&&(e.site=void 0,e.enc=!0,e.route={x:e.x-70,z:e.z-60});t.site=void 0,Ue(n)})]}),start:n=>({text:n.story<3?"Eyes front, soldier. I can hear them counting.":n.story<6?"They have given me my old bunk. Nobody has given me my old name.":"I drill the recruits now. I tell them the ledger story first. Then the footwork.",opts:[vt("Leave",()=>Ue(n))]})},Y2={start:n=>{let t=Rp(n,.2+(n.met.annick===1?.2:0)+(n.met.told===1?.2:0));return{text:"A Watch coat, alone, and knocking. Say what you want. There are four spears on you.",opts:[vt(`"The stone was sold, and we barred the bridge. I came to say it to her face." (${Math.round(t*100)}%)`,()=>{if(n.parleyDay===n.day)return jt(n,"wait");if(n.parleyDay=n.day,ie(n)<t){Re(n,"speech",40);let e=n.f.find(i=>i.id===n.talk.id);e.role=void 0,e.enc=!0,Ap(n)}else Re(n,"speech",14),jt(n,"no")}),vt("Walk away",()=>Ue(n))]}},no:n=>({text:"Pretty. I have heard pretty before, across a bridge. Come back tomorrow and say it again, and we will see if it is still true.",opts:[vt("Walk away",()=>Ue(n))]}),wait:n=>({text:"Tomorrow, I said.",opts:[vt("Walk away",()=>Ue(n))]})},$2={parley:n=>({text:"So. One of you can walk. Eleven years I have practised what I would say to the Watch, and you have gone and said it for me. What is it you have brought? Not sorrow. I have enough to fill the mere.",opts:[vt(`"Larkmoor is empty. It is yours, with the Watch's word and the ledger to prove why."`,()=>{ra(n,1),n.gate.hp=0,jt(n,"land")}),vt('"An end. Lay down your arms or I open this yard with the ram."',()=>jt(n,"proud"))]}),land:n=>({text:"High ground. Dry ground. ... There are some who will not come. They have been angry so long it is the only coat they own. You will have to deal with them, and so shall I. But the rest of us are tired, soldier. Go and ring your bells. Tell them what it means this time.",opts:[vt("Give her your hand",()=>Ue(n))]}),proud:(n,t)=>({text:"There it is. There is the bridge again. Then bring your ram.",opts:[vt("Step back",()=>{n.gate.hp=100,t.hp=0,t.act={k:"dead",t:999},n.p.x=236,n.p.z=122,Ue(n)})]}),yield:n=>({text:"Well, then. Do it. I have been drowned before.",opts:[vt('"No. Larkmoor is empty. Take your people and live on it."',()=>{ra(n,1),jt(n,"land")}),vt("Finish it",()=>{let t=n.f.find(e=>e.id===n.talk.id);t.hp=0,t.act={k:"dead",t:0},ra(n,2),n.ev.push({t:"die",x:t.x,y:t.y,z:t.z,id:t.id,kind:t.kind}),Ue(n),de(n,"Reedgate burns. The road home is very quiet.")})]}),start:n=>({text:"We have planted beans. I do not know if they will take. It is a strange thing, to want to be here in spring.",opts:[vt("Leave",()=>Ue(n))]})},Z2={captive:q2,annick:X2,keeper:Y2,ebb:$2,captain:k2,mate:F2,smith:z2,trader:O2,elder:B2,folk:H2,patrol:G2,toll:V2,thanks:W2},Cp=(n,t)=>t[Math.floor(n.talk.id*7+n.day+n.duties)%t.length];function vx(n){let t=n.met,e=n.fallen.length;return{title:t.peace===1?"The long way up to Larkmoor":"The fire at Reedgate",lines:[t.peace===1?"They went up in the rain, with their pots and their doors on their backs. Nobody barred the bridge. By the first frost there was smoke on the moor, and a goose that bit.":"The palisade burned for two days. Those who got out went back into the water they came from. Nobody in the valley speaks of it as a victory, though all of them sleep.",t.told===2?"The ledger stayed shut. Captain Marrin never thanked you for it, and never again asked you to lie.":"Captain Marrin read the ledger aloud in the yard, all four hundred loads of it, and then asked who would still follow. It took a while. Most of them did.",t.annick===1?"Red Annick has her old bunk by the door. She still sleeps in her boots.":t.annick===2?"Red Annick lies at Hob\u2019s Clearing. Somebody puts a bell flower there. It is not you, and you have not asked.":"",e?`${e} who walked behind you ${e===1?"is":"are"} written in the long house: ${n.fallen.slice(-6).join(", ")}.`:"Everyone who walked behind you walked home.","The bells still need ringing, and the road still needs walking. You are on the list for tomorrow."].filter(Boolean)}}function Bu(n){let t=n.talk;if(!t)return null;let e=n.f.find(i=>i.id===t.id);return!e||e.hp<=0?(n.talk=null,null):{name:e.name,...Z2[t.role][t.node](n,e)}}function Ip(n,t){let e=Bu(n),i=e?.opts[t];i&&!i.off&&i.go()}var J2=["motion","garb","horse","deer","rocks"],_x={male_adult_01:1,female_adult_02:1,female_adult_04:1,female_adult_15:1,female_adult_07:1,female_adult_01:1,male_adult_05:1,male_adult_03:1,business_male_07:0,delivery_male_01:0,male_adult_02:1,male_adult_06:1,male_adult_11:0,male_adult_13:0,sports_male_01:0,sports_male_02:0},Mx=11,bx=17,mi={},Wn={},ho=null,Gs=null,K2={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array};function Q2(n){let t=new DataView(n).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),arr:i=>new K2[i.t](n,4+t+i.o,i.n)}}var Pp=12,wx=[];async function Ax(n,t=3){Pp?Pp--:await new Promise(e=>wx.push(e));try{for(;;)try{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return new Response(await e.arrayBuffer(),{headers:{"content-type":e.headers.get("content-type")??""}})}catch(e){if(!--t)throw e;await new Promise(i=>setTimeout(i,600))}}finally{let e=wx.shift();e?e():Pp++}}var Tx=matchMedia("(pointer:coarse)").matches,Ex=async n=>createImageBitmap(await(await Ax(`a/${n}.webp`)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"flipY"});async function Sx(n){let t=[],e=a=>t.push(a.then(o=>(n(++i/t.length),o))),i=0,s=(a,o)=>e(Ex(a).then(l=>Tx?createImageBitmap(l,{resizeWidth:l.width>>1,resizeHeight:l.height>>1,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"}):l).then(l=>{let c=new On(l);c.flipY=!1,c.colorSpace=o?Tn:Ii,c.wrapS=c.wrapT=Ns,c.anisotropy=8,c.needsUpdate=!0,Wn[a]=c}));for(let a of[...J2,...Object.keys(_x)])e(Ax(`a/${a}.bin`).then(o=>o.arrayBuffer()).then(o=>{mi[a]=Q2(o)}));for(let[a,o]of Object.entries(_x))s(a,!0),s(a+"_n"),o&&s(a+"_h",!0);for(let a of["old1","old2"])s(a,!0),s(a+"_n");for(let a of["hand_m","hand_f","horse","deer"])s(a,!0),s(a+"_n");s("reins",!0),s("fir",!0),s("leaf",!0);for(let a of["rockA","rockB","barrel"])s(a,!0),s(a+"_n");let r=(a,o,l,c=512)=>{let h=new Uint8Array(c*c*4*l),u=new OffscreenCanvas(c,c).getContext("2d",{willReadFrequently:!0});return Promise.all(Array.from({length:l},(d,f)=>Ex(a+f+o).then(g=>[f,g]))).then(d=>{for(let[g,y]of d)u.drawImage(y,0,0,c,c),h.set(u.getImageData(0,0,c,c).data,g*c*c*4);let f=new zr(h,c,c,l);return f.wrapS=f.wrapT=Ns,f.magFilter=gn,f.minFilter=Ki,f.generateMipmaps=!0,f.anisotropy=8,f.colorSpace=o?Ii:Tn,f.needsUpdate=!0,f})};ho={},Gs={},e(r("w","",bx,Tx?512:1024).then(a=>{Gs.a=a})),e(r("w","_n",bx).then(a=>{Gs.n=a})),e(r("g","",Mx).then(a=>{ho.a=a})),e(r("g","_n",Mx).then(a=>{ho.n=a})),await Promise.all(t)}var Te={near:{value:3},time:{value:0},night:{value:0},wet:{value:0},wind:{value:1}};function j2(n=512){let t=(o,l,c,h)=>{let u=o*c,d=l*c,f=Math.floor(u),g=Math.floor(d),y=u-f,p=d-g,m=_=>_*_*(3-2*_),v=(_,M)=>te((_%c+c)%c,(M%c+c)%c,h);return(v(f,g)*(1-m(y))+v(f+1,g)*m(y))*(1-m(p))+(v(f,g+1)*(1-m(y))+v(f+1,g+1)*m(y))*m(p)},e=new Float32Array(n*n),i=new Float32Array(n*n);for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=l/n,h=o/n,u=0,d=.5;for(let f=0,g=6;f<6;f++,g*=2,d*=.56)u+=d*t(c,h,g,f);e[o*n+l]=u,i[o*n+l]=t(c,h,4,9)*.6+t(c,h,9,10)*.4}for(let o=0;o<110;o++){let l=te(o,1)*n,c=te(o,2)*n,h=2.5+te(o,3)**3*9,u=Math.ceil(h*1.5);for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){let g=Math.hypot(f,d)/h;if(g>1.5)continue;let y=(Math.round(c+d)%n+n)%n*n+(Math.round(l+f)%n+n)%n;g<.6&&(e[y]+=Math.sqrt(1-(g/.6)**2)*.007*h)}}let s=new Uint8Array(n*n*4),r=(o,l)=>e[(l+n)%n*n+(o+n)%n];for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=(o*n+l)*4,h=u=>Math.max(0,Math.min(255,u));s[c]=h(128+(r(l+1,o)-r(l-1,o))*900),s[c+1]=h(128+(r(l,o+1)-r(l,o-1))*900),s[c+2]=h(e[o*n+l]*255),s[c+3]=h(i[o*n+l]*255)}let a=new Zi(s,n,n);return a.wrapS=a.wrapT=Ns,a.magFilter=gn,a.minFilter=Ki,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var tT,oa=()=>tT??=j2();function Ui(n=.35,t=.8,e={}){let i=new Mn({vertexColors:!0,roughness:1,metalness:1,...e});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDet:{value:oa()},uS:{value:n},uB:{value:t},uNight:Te.night,uWet:Te.wet,tW:{value:Gs.a},tWN:{value:Gs.n}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rmg,tc; varying vec3 vP,vN,vR,vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position; vN=normal; vR=rmg; vT=tc;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tW,tWN; varying vec3 vP,vN,vR,vT; vec3 wn; float wr; uniform sampler2D tDet; uniform float uS,uB,uNight,uWet; uniform mat3 normalMatrix; vec4 dt; vec3 gG;`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 w=pow(abs(normalize(vN)),vec3(4.)); w/=w.x+w.y+w.z; vec3 p=vP*uS; vec4 a=texture2D(tDet,p.zy),b=texture2D(tDet,p.xz),c=texture2D(tDet,p.xy),d=texture2D(tDet,p.zy*3.7),e=texture2D(tDet,p.xz*3.7),f=texture2D(tDet,p.xy*3.7);
          dt=a*w.x+b*w.y+c*w.z; vec4 q=d*w.x+e*w.y+f*w.z; gG=w.x*vec3(0.,a.g+d.g-1.,a.r+d.r-1.)+w.y*vec3(b.r+e.r-1.,0.,b.g+e.g-1.)+w.z*vec3(c.r+f.r-1.,c.g+f.g-1.,0.);
          float k=1.-vR.y*.6; diffuseColor.rgb*=mix(1.,.5+.55*dt.b+.5*q.b,k); diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a),k); diffuseColor.rgb*=1.-uWet*.25; wn=vec3(0.); wr=-1.; if(vT.z>-.5){ vec3 tc=vec3(vT.xy,floor(vT.z+.5)); vec3 al=texture(tW,tc).rgb*3.4; wn=texture(tWN,tc).xyz; wr=wn.z; wn.xy=wn.xy*2.-1.; diffuseColor.rgb=vColor.rgb*al*(.72+.5*dt.b)*mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a)*(1.-uWet*.35); gG*=.25; } }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal-normalMatrix*gG*uB); if(wr>=0.){ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vT.xy),s1=dFdy(vT.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); normal=normalize(T*g*wn.x+B*g*wn.y+normal*sqrt(max(.1,1.-dot(wn.xy,wn.xy)))); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=wr>=0.?clamp(wr+.08-uWet*.35,.2,1.):clamp(vR.x+(dt.b-.5)*.35-uWet*.25,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vR.z>1.5?vec3(.8,.35,.065)*uNight*(vR.z-1.)*2.5:vColor.rgb*vR.z*2.;`)},i.customProgramCacheKey=()=>"stuff",i}var eT=new ne,Ix=new k(1,1,1),Vs=new k,Rx=new k,nT=new k,iT=new k,Cx=new on,uo=class{constructor(t){this.n=t.length,this.name=t.map(i=>i[0]),this.par=t.map(i=>i[1]),this.ix=Object.fromEntries(this.name.map((i,s)=>[i,s])),this.lp=t.map(i=>new k(i[2],i[3],i[4])),this.lq=t.map(i=>new on(i[5],i[6],i[7],i[8]).normalize()),this.end=t.map((i,s)=>{let r=s+1;for(;r<t.length&&t[r][1]>=s;)r++;return r});let e=new la(this);e.fk(0),this.wp=e.wp,this.wq=e.wq,this.inv=this.wp.map((i,s)=>new ne().compose(i,this.wq[s],Ix).invert())}},la=class{constructor(t){this.b=t,this.lp=t.lp.map(e=>e.clone()),this.lq=t.lq.map(e=>e.clone()),this.wp=t.lp.map(e=>e.clone()),this.wq=t.lq.map(e=>e.clone())}fk(t){let{par:e,end:i}=this.b;for(let s=t+1,r=i[t];s<r;s++){let a=e[s];this.wq[s].multiplyQuaternions(this.wq[a],this.lq[s]),this.wp[s].copy(this.lp[s]).applyQuaternion(this.wq[a]).add(this.wp[a])}}turn(t,e){this.wq[t].premultiply(e),this.fk(t)}aim(t,e,i){Cx.setFromUnitVectors(nT.copy(e).sub(this.wp[t]).normalize(),iT.copy(i).sub(this.wp[t]).normalize()),this.turn(t,Cx)}limb(t,e,i,s,r){let a=this.lp[e].length(),o=this.lp[i].length(),l=this.wp[t];Vs.copy(s).sub(l);let c=Math.min(Math.max(Vs.length(),Math.abs(a-o)+.02),(a+o)*.9985);Vs.normalize();let h=(a*a-o*o+c*c)/(2*c),u=Math.sqrt(Math.max(0,a*a-h*h));Rx.copy(r).addScaledVector(Vs,-r.dot(Vs)).normalize().multiplyScalar(u).addScaledVector(Vs,h).add(l),this.aim(t,this.wp[e],Rx),this.aim(e,this.wp[i],Vs.multiplyScalar(c).add(l))}},sT=n=>Array.from({length:n},()=>new Va),fo=class extends Jo{constructor(t,e,i){super(sT(e.n),e.inv),this.rig=t,this.girth=i,this.sm=new ne}update(){let{wp:t,wq:e}=this.rig,i=this.girth;for(let s=0;s<t.length;s++)eT.compose(t[s],e[s],i?.[s]??Ix).multiply(this.boneInverses[s]).toArray(this.boneMatrices,s*16);this.boneTexture&&(this.boneTexture.needsUpdate=!0)}},rT=new ti(new k(0,.9,0),2);function ca(n,t,e,i,s=rT){let r=new Zo(n,t);return r.bindMode=Ph,r.bind(e,new ne),r.boundingSphere=s,r.castShadow=r.receiveShadow=!0,i.add(r),r}function xr(n,t){let e=new ke;return e.setAttribute("position",new fe(n.arr(t.p),3)),e.setAttribute("normal",new fe(n.arr(t.n),4,!0)),e.setAttribute("uv",new fe(n.arr(t.u),2)),t.j&&(e.setAttribute("skinIndex",new fe(n.arr(t.j),4)),e.setAttribute("skinWeight",new fe(n.arr(t.w),4,!0))),e.setIndex(new fe(n.arr(t.i),1)),e}var Lp=null,Np=null;function Px(n){let t=mi.motion;Np=t.h.bones.map(e=>n.ix[e]??-1),Lp={};for(let[e,i]of Object.entries(t.h.clips))Lp[e]={n:i.n,fps:i.fps,len:(i.n-1)/i.fps,q:t.arr(i.q),t:t.arr(i.t)};return Lp}function Hu(n,t,e,i,s){let r=(e-Math.floor(e))*(t.n-1),a=Math.floor(r),o=r-a,l=Np.length,c=t.q,h=a*l*4,u=Math.min(a+1,t.n-1)*l*4;for(let p=0;p<l;p++){let m=Np[p];if(m<0)continue;let v=h+p*4,_=u+p*4,M=c[v]*c[_]+c[v+1]*c[_+1]+c[v+2]*c[_+2]+c[v+3]*c[_+3]<0?-o:o,S=1-o,w=n.lq[m],x=c[v]*S+c[_]*M,E=c[v+1]*S+c[_+1]*M,b=c[v+2]*S+c[_+2]*M,T=c[v+3]*S+c[_+3]*M,C=1/Math.hypot(x,E,b,T);if(x*=C,E*=C,b*=C,T*=C,i<1){let I=(w.x*x+w.y*E+w.z*b+w.w*T<0?-1:1)*i,P=1-i;x=w.x*P+x*I,E=w.y*P+E*I,b=w.z*P+b*I,T=w.w*P+T*I;let N=1/Math.hypot(x,E,b,T);w.set(x*N,E*N,b*N,T*N)}else w.set(x,E,b,T)}let d=t.t,f=(t.n-1)*3,g=Math.min(a+1,t.n-1)*3,y=d[a*3+2]*(1-o)+d[g+2]*o-d[2]-(d[f+2]-d[2])*(r/(t.n-1));Vs.set(d[a*3]*(1-o)+d[g]*o,d[a*3+1]*(1-o)+d[g+1]*o,Math.abs(y)<.3?y:0),s.lerp(Vs,i)}var aT=[5,3,3,16,2,4,3,3,3,4],oT=[.8,.9,.9,1,.3,1,.8,1.1,.8,1],lT=[1,1,.8,.9,1,.95,.8,1,.75,1],Dp=n=>n.map(t=>t.toFixed(2)).join(",");var kp=n=>`{ float hk=1.-.85*(${n}); material.specularF90*=hk; material.specularColor*=hk; material.specularColorBlended*=hk; }`;function Up(n={}){let t=new Mn({roughness:1,metalness:1,side:ln,...n});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tA:{value:ho.a},tN:{value:ho.n},uWet:Te.wet,uFp:n.userData?.fp??{value:0}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; attribute float layer; varying vec3 vC; varying vec4 vL; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=tint.rgb; vL=vec4(uv,layer,tint.a); vB=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tA,tN; uniform float uWet,uFp; varying vec3 vC,vB; varying vec4 vL; const float SC[10]=float[](${Dp(aT)}),BU[10]=float[](${Dp(oT)}),RO[10]=float[](${Dp(lT)}); vec3 nn; float mud;`).replace("#include <color_fragment>",`if(uFp>.5&&length(vViewPosition)<.24) discard; int L=int(vL.z+.5); vec3 tc=vec3(vL.xy*SC[L],float(L)); vec4 al=texture(tA,tc); nn=texture(tN,tc).xyz; float soft=L<2||L==9?1.:L==2?.35:L==5?.45:0.; vec3 fo=vec3(vL.xy*vec2(1.6,1.3)+.13,10.); nn.xy+=(texture(tN,fo).xy-.5)*soft*.3; float fh=mix(1.,texture(tA,fo).g*2.3,soft*.45); float big=texture(tA,vec3(vL.xy*.9+.3,7.)).g; vec2 cl=vB.xy*2.3+vB.z; float nz=sin(cl.x*3.1+sin(cl.y*4.7))*sin(cl.y*2.9+sin(cl.x*5.3))*.5+.5;
        diffuseColor.rgb=vC*al.rgb*2.*fh*(.86+.28*nz); mud=clamp(smoothstep(.62,.02,vB.y+(big-.5)*.5)*.75*(1.-vL.w*.6),0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.062,.042)*(.6+big),mud*.8); diffuseColor.rgb*=1.-uWet*.35*(1.-vL.w);`).replace("#include <normal_fragment_maps>","{ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vL.xy),s1=dFdy(vL.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); vec2 k=(nn.xy*2.-1.)*BU[L]*(1.-mud*.5); normal=normalize(T*g*k.x+B*g*k.y+normal*sqrt(max(.05,1.-dot(k,k)))); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(nn.z*RO[L],.95,mud)-uWet*.3,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vL.w*(1.-mud*.8);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${kp("L<2||L==5||L==9?.65:mud*.8")}`)},t.customProgramCacheKey=()=>"cloth",t}var Lx=xe.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF","vec3 wr=vec3(.38,.13,.07); vec3 soft=pow(clamp((dot(geometryNormal,directLight.direction)+wr)/(1.+wr),0.,1.),vec3(1.25))*directLight.color; reflectedLight.directDiffuse += soft * diffuseBRDF");Lx.includes("wr=")||console.warn("skin light hook missing");function Fp(n,t,e="#fff",i={}){let s=new Mn({map:Wn[n],normalMap:Wn[t],normalScale:new mt(.9,.9),roughness:.56,metalness:0,color:e,...i});return s.onBeforeCompile=r=>{r.uniforms.uWet=Te.wet,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;`).replace("#include <lights_physical_pars_fragment>",Lx).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.35-dot(diffuseColor.rgb,vec3(.4)))*.5-uWet*.2,.2,1.);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${kp("1.-smoothstep(.02,.1,dot(diffuseColor.rgb,vec3(.33)))")}`)},s.customProgramCacheKey=()=>"skin",s}var Dx=(n,t="#fff")=>{let e=new Mn({map:Wn[n],color:new Bt(t).multiplyScalar(1.3),roughness:.6,envMapIntensity:.35,side:ln,alphaTest:.3,alphaToCoverage:!0});return e.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,1.64,0.)),.8));"),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${kp("1.")}`)},e.customProgramCacheKey=()=>"hair",e};function kx(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let g=Nx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Nx(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new fe(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var cT=new Float64Array(1),US=new Int32Array(cT.buffer);function zp(n){let t=n.attributes.position,e=n.attributes.normal,i=n.index.array,s=new k,r=new k,a=new k,o=0;n.computeBoundingBox();let l=n.boundingBox.getCenter(new k);for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]).sub(l),r.fromBufferAttribute(t,i[h+1]).sub(l),a.fromBufferAttribute(t,i[h+2]).sub(l),o+=s.dot(r.cross(a));if(o<0)for(let h=0;h<i.length;h+=3){let u=i[h];i[h]=i[h+1],i[h+1]=u}let c=0;for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]),r.fromBufferAttribute(t,i[h+1]).sub(s),a.fromBufferAttribute(t,i[h+2]).sub(s),r.cross(a),c+=Math.sign(r.x*e.getX(i[h])+r.y*e.getY(i[h])+r.z*e.getZ(i[h]));if(c<0)for(let h=0;h<e.array.length;h++)e.array[h]*=-1;return n}var Ux=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Gu(n,t=56,e=48){let i=[1,2,3,4].map(o=>new Us(n.map(l=>new k(l[0],l[o],0)),!1,"centripetal")),s=[],r=[];for(let o=0;o<=t;o++){let l=o/t,c=i.map(y=>y.getPoint(l)),h=c[0].x,[u,d,f,g]=c.map(y=>y.y);for(let y=0;y<e;y++){let p=y/e*Math.PI*2;s.push(h,u+Math.max(.001,f)*Ux(Math.sin(p),2/g),Math.max(.001,d)*Ux(Math.cos(p),2/g))}}for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,u=c+e,d=h+e;r.push(c,h,u,h,d,u)}let a=new ke;return a.setAttribute("position",new he(s,3)),a.setIndex(r),a.computeVertexNormals(),zp(a)}var Pn=(n,t=64)=>zp(new Xa(new Hr(n.map(e=>new mt(...e))).getPoints(n.length*6),t)),Fx=(n,t=64)=>zp(new Xa(n.map(e=>new mt(...e)),t));function fn(n,t,e,i=e,s=12){let r=new k(...n),a=new k(...t),o=a.clone().sub(r),l=new Hn(i,e,o.length(),s);return l.applyQuaternion(new on().setFromUnitVectors(new k(0,1,0),o.normalize())),l.translate(...r.add(a).multiplyScalar(.5).toArray())}var hT={thatch:10,plaster:11,wood:12,stone:13,pine:14,oak:15,canvas:16};function zt(n,t,{r:e=.88,m:i=0,g:s=0,p:r=null,q:a=null,s:o=null,t:l=null,uv:c=null,k:h=1}={}){n=n.index?n.toNonIndexed():n;let u=new Float32Array(n.attributes.position.count*3).fill(-1);l&&uT(n,u,hT[l],c,h);for(let p of Object.keys(n.attributes))p!=="position"&&p!=="normal"&&n.deleteAttribute(p);o&&n.scale(...typeof o=="number"?[o,o,o]:o),a&&(n.rotateX(a[0]),n.rotateY(a[1]??0),n.rotateZ(a[2]??0)),r&&n.translate(...r);let d=n.attributes.position.count,f=new Bt(t),g=new Float32Array(d*3),y=new Float32Array(d*3);for(let p=0;p<d;p++)g.set([f.r,f.g,f.b],p*3),y.set([e,i,s],p*3);return n.setAttribute("color",new fe(g,3)),n.setAttribute("rmg",new fe(y,3)),n.setAttribute("tc",new fe(u,3)),n}function uT(n,t,e,i,s){let r=n.attributes.position,a=n.attributes.normal,o=n.attributes.uv;if(i){for(let d=0;d<r.count;d++)t.set([o.getX(d)*i[0],o.getY(d)*i[1],e],d*3);return}n.computeBoundingBox();let l=n.boundingBox.getSize(new k).toArray(),c=l.indexOf(Math.max(...l)),h=[0,0,0],u=(l[0]*7.3+l[1]*3.1+l[2]*5.7+Math.abs(n.boundingBox.min.x)*1.7)%1;for(let d=0;d<r.count;d+=3){let f=[0,0,0];for(let M=0;M<3;M++)f[0]+=a.getX(d+M),f[1]+=a.getY(d+M),f[2]+=a.getZ(d+M);let g=f.map(Math.abs),y=g.indexOf(Math.max(...g)),[p,m]=[0,1,2].filter(M=>M!==y),v=p===c?p:m,_=v===p?m:p;for(let M=0;M<3;M++)h[0]=r.getX(d+M),h[1]=r.getY(d+M),h[2]=r.getZ(d+M),t.set([h[_]*s+u,h[v]*s+u*3,e],(d+M)*3)}}var je=n=>kx(n.flat(9).filter(Boolean)),Wt=(n,t,e)=>new Sn(n,t,e),Fi=(n,t=2)=>new ul(n,t),Ae=(n,t,e,i=10,s=!1)=>new Hn(n,t,e,i,1,s),ui=(n,t,e=16,i=6)=>new Wr(new Us(n.map(s=>new k(...s))),e,t,i);function Ge(n,t,e=3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*e*1.7+a*e*2.3+1)*Math.cos(o*e*2.1-a*e)+Math.sin(r*e*4.1+o*e*3.3)*.5,c=Math.hypot(r,a,o)||1,h=1+l*t/c;i.setXYZ(s,r*h,a*h,o*h)}return n.computeVertexNormals(),n}var ce=(n=0,t=0,e=0)=>new k(n,t,e),Hp=(...n)=>new Bt(...n),ha=(n,t,e)=>[ye(n[0],t[0],e),ye(n[1],t[1],e),ye(n[2],t[2],e)],zi=n=>Hp(n).toArray();function Ox(n,t){let e=bi+1,i=t.H,s=e*e,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Uint8Array(s*4),l=new Uint8Array(s*4),c=new Uint8Array(s*4),h={grass:zi("#5b6034"),dry:zi("#857a50"),wood:zi("#6a5439"),fen:zi("#4d4a2c"),mud:zi("#3d3324"),heath:zi("#6d5c48"),rock:zi("#7b766e"),snow:zi("#e6eaf0"),sand:zi("#8a7b60"),wheat:zi("#b0873a"),path:zi("#77644a")},u=new Map,d=b=>(u.has(b)||u.set(b,t.boxes.filter(T=>T.type==="house"&&Math.hypot(T.x-b.x,T.z-b.z)<b.r).map(Eu).map(T=>[T.x-b.x,T.z-b.z,(T.x-b.x)**2+(T.z-b.z)**2||1])),u.get(b));for(let b=0;b<e;b++)for(let T=0;T<e;T++){let C=b*e+T,I=T*Pi-xn,P=b*Pi-xn,N=i[C],F=Jg(I,P),V=t.slope(I,P),O=dr(I/22,P/22,3),Z=dr(I/7+30,P/7,2),q=t.roadDist(I,P);r.set([I,N,P],C*3);let D={grass:1,dry:0,wood:0,heath:0,mud:0,path:0,rock:0,snow:0,sand:0},z=(Rt,Ot)=>{Ot=qt(Ot);for(let rt in D)D[rt]*=1-Ot;D[Rt]+=Ot};z("dry",.3+O*.9+Z*.5),z("wood",F.east*(1-F.mount)*qt(.55+O*1.3+Z*.8)),z("heath",F.moor*qt(.35+O*1.5)),z("mud",F.fen*qt(.75-N*.5+Z*.6));let W=(1-F.mount*.55)*(.8+O*.6)*(1-D.wood*.8),ht=t.field(I,P);ht&&(z("dry",.8),W=1);let G=le(.62,1,V+O*.25),K=le(42,54,N+O*9)*(1-le(.9,1.5,V)),et=1-le(.15,1.1,N);z("rock",G),z("snow",K),z(F.fen>.4?"mud":"sand",et*.95),W*=(1-G)*(1-K)*(1-et);let lt=ni.find(Rt=>Math.hypot(I-Rt.x,P-Rt.z)<Rt.r*.75),st=1-le(1,3.8,q);if(lt){let Rt=d(lt).reduce((rt,[yt,pt,Ft])=>{let bt=qt(((I-lt.x)*yt+(P-lt.z)*pt)/Ft,0,1),Kt=Math.hypot(I-lt.x-yt*bt,P-lt.z-pt*bt);return Math.min(rt,Kt)},99),Ot=Math.hypot(I-lt.x,P-lt.z)+O*7+Z*5;st=Math.max(st,(lt.id==="home"?.85:.7)*Math.max(1-le(lt.r*.13,lt.r*.36,Ot),1-le(1.2,3.6,Rt+Z*3)))}z("path",st*1.1),lt&&z("mud",st*le(.02,.35,Z+O*.5)*.6),W*=1-le(.25,.7,st);let xt=[0,0,0];for(let Rt in D)for(let Ot=0;Ot<3;Ot++)xt[Ot]+=h[Rt][Ot]*D[Rt];F.fen>.3&&(xt=ha(xt,h.fen,.4*F.fen));let Ut=ha(ha(h.grass,h.dry,qt(.2+O*.9)),h.fen,F.fen*.5),Tt=ht?ha(Ut,h.wheat,.75):Ut;xt=ha(xt,Tt,qt(W,0,1)*.45*(ht?.6:1)),a.set(xt,C*3),o.set([D.grass,D.dry,D.wood,D.heath].map(Rt=>Rt*255),C*4),l.set([D.mud,D.path,D.rock,D.snow].map(Rt=>Rt*255),C*4),c.set([Tt[0]**(1/2.2)*255,Tt[1]**(1/2.2)*255,Tt[2]**(1/2.2)*255,ht?255*(1-st):qt(W,0,1)*190],C*4)}let f=[];for(let b=0;b<bi;b++)for(let T=0;T<bi;T++){let C=b*e+T,I=C+1,P=C+e,N=P+1;f.push(C,P,I,I,P,N)}let g=new ke;g.setAttribute("position",new fe(r,3)),g.setAttribute("color",new fe(a,3)),g.setAttribute("wa",new fe(o,4,!0)),g.setAttribute("wb",new fe(l,4,!0)),g.setIndex(f),g.computeVertexNormals();let y=new Mn({vertexColors:!0,roughness:.96});y.onBeforeCompile=b=>{Object.assign(b.uniforms,{tDet:{value:oa()},tW:{value:Gs.a},tWN:{value:Gs.n},uWet:Te.wet}),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wa,wb; varying vec4 vA,vB; varying vec3 vW,vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=wa; vB=wb; vW=position; vN2=normal;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; varying vec4 vA,vB; varying vec3 vW,vN2; uniform sampler2D tDet; uniform sampler2DArray tW,tWN; uniform float uWet; uniform mat3 normalMatrix; vec3 gN; float gR,gP,sumW; vec3 sumC,sumN; float sumR;
      void lay(float w,float L,float sc,vec2 p,vec2 dx,vec2 dy,float br){ if(w<.02) return; vec2 u=p/sc; vec3 c=textureGrad(tW,vec3(u,L),dx/sc,dy/sc).rgb,n=textureGrad(tWN,vec3(u,L),dx/sc,dy/sc).xyz; vec2 k=n.xy*2.-1.;
        if(br>.03){ vec2 v=vec2(u.y,-u.x)*.37+.21; vec3 c2=textureGrad(tW,vec3(v,L),vec2(dx.y,-dx.x)*.37/sc,vec2(dy.y,-dy.x)*.37/sc).rgb; c=mix(c,c2,br); } float h=dot(c,vec3(.33)); float q=pow(w*(.25+h*1.5),2.5)+1e-5; sumC+=c*q; sumN+=vec3(k,0.)*q; sumR+=n.z*q; sumW+=q; }
      vec4 rk(sampler2DArray T,vec3 t,float f){ vec2 dx=dFdx(t.xy), dy=dFdy(t.xy); vec4 a=vec4(0.); if(f<.99) a=textureGrad(T,t,dx,dy); if(f<.01) return a; const mat2 m=mat2(.94,.34,-.34,.94)*.21; return mix(a,textureGrad(T,vec3(m*t.xy+.31,t.z),m*dx,m*dy),f); } // far cliffs take the same scan larger and turned, so that it does not repeat`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p); vec4 m1=texture2D(tDet,p*.013),m2=texture2D(tDet,p.yx*.071+.3); vec3 nn=normalize(vN2); float far=smoothstep(12.,90.,length(vViewPosition)), br=clamp(smoothstep(.35,.65,m2.b)*.5+far*.35,0.,.75); sumC=vec3(0.); sumN=vec3(0.); sumR=0.; sumW=0.;
        float rock=max(vB.z,smoothstep(.8,.66,nn.y+(m2.b-.5)*.25)*(1.-vB.w*.5)), o=1.-rock, sand=max(0.,1.-dot(vA,vec4(1.))-dot(vB,vec4(1.)));
        lay(vA.x*o,0.,2.3,p,dx,dy,br); lay(vA.y*o,1.,2.1,p,dx,dy,br); lay(vA.z*o,2.,1.9,p,dx,dy,br); lay(vA.w*o,3.,2.4,p,dx,dy,br); lay(vB.x*o,4.,2.8,p,dx,dy,br); lay(vB.y*o,5.,2.2,p,dx,dy,br*.6); lay(vB.w*o,9.,5.,p,dx,dy,br); lay(sand*o,8.,2.6,p,dx,dy,br); vec3 tilt=vec3(sumN.x,0.,sumN.y)/max(sumW,1e-4)*(1.-far*.5);
        if(rock>.02){ vec3 w=pow(abs(nn),vec3(4.)); w/=w.x+w.y+w.z; float S=7.5, rf=smoothstep(30.,170.,length(vViewPosition)); vec3 c=vec3(0.),n=vec3(0.); float r=0.; vec3 P=vW/S; if(w.x>.03){ vec3 t=vec3(P.zy,6.); c+=rk(tW,t,rf).rgb*w.x; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(0.,k.y*2.-1.,k.x*2.-1.)*w.x; r+=k.z*w.x; } if(w.z>.03){ vec3 t=vec3(P.xy+.37,6.); c+=rk(tW,t,rf).rgb*w.z; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(k.x*2.-1.,k.y*2.-1.,0.)*w.z; r+=k.z*w.z; } if(w.y>.03){ vec3 t=vec3(P.xz*1.4,7.); c+=rk(tW,t,rf).rgb*w.y; vec3 k=rk(tWN,t,rf).xyz; n+=vec3(k.x*2.-1.,0.,k.y*2.-1.)*w.y; r+=k.z*w.y; }
          float away=smoothstep(90.,420.,length(vViewPosition)); if(away>0.){ vec3 a=texture(tW,vec3(P.zy*.13,6.)).rgb*w.x+texture(tW,vec3(P.xy*.13+.37,6.)).rgb*w.z+texture(tW,vec3(P.xz*.17,13.)).rgb*w.y, b=(texture(tWN,vec3(P.zy*.13,6.)).xyz*w.x+texture(tWN,vec3(P.xy*.13+.37,6.)).xyz*w.z+texture(tWN,vec3(P.xz*.17,13.)).xyz*w.y)*2.-1.; c=mix(c,a,away*.85); n=mix(n,vec3(b.x,b.y,b.x)*1.2,away*.85); }
          vec3 t2=vec3(vW.zy*.031+vW.x*.011,13.); vec3 big=texture(tWN,t2).xyz*2.-1.; c*=mix(.75,1.3,texture(tW,t2).g); n+=vec3(big.x,big.y*.6,big.x)*.9*smoothstep(8.,60.,length(vViewPosition)); float q=pow(rock*(.3+dot(c,vec3(.33))*1.5),2.5); float a=q/(q+sumW); sumC=mix(sumC/max(sumW,1e-4),c,a); tilt=mix(tilt,n*1.3,a); sumR=mix(sumR/max(sumW,1e-4),r,a); } else { sumC/=sumW; sumR/=sumW; }
        gN=tilt; gR=sumR; gP=vB.y; diffuseColor.rgb*=sumC*3.5*mix(vec3(.84,.9,.88),vec3(1.16,1.07,.94),m1.b)*(.8+.4*m2.b); float pud=uWet*.9*smoothstep(.5,.3,m2.b+(1.-nn.y)*3.)*clamp(vB.y+vB.x,0.,1.); diffuseColor.rgb*=1.-uWet*.38-pud*.2; gN*=1.-pud*.85; gR=mix(gR,.2,pud);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal+normalMatrix*gN*1.1);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(max(gR,.86),gR,step(gR,.2))-uWet*.18,.1,1.);")};let p=new Ee(g,y);p.receiveShadow=!0,p.castShadow=!0,n.add(p);{let C=[],I=[],P=[],N=[],F=[];for(let O=0;O<=44;O++)for(let Z=0;Z<=420;Z++){let q=Z/420*6.2832,D=Math.cos(q),z=Math.sin(q),W=340+(O/44)**1.5*1500,ht=W/Math.max(Math.abs(D),Math.abs(z)),G=ye(ht,W*1.12,le(360,700,W)),K=D*G,et=z*G,lt=le(350,760,W),st=t.height(qt(K,-358,358),qt(et,-358,358))-5*(1-le(345,420,W)),xt=io(K/430+2,et/430,5),Ut=ye(st,30+xt*330*(.55+.45*Vn(K/500,et/500+4))+dr(K/60,et/60,3)*14,lt);C.push(K,Ut,et);let Tt=le(120,190,Ut+dr(K/50,et/50,2)*50),Rt=(1-le(70,130,Ut))*.9;if(I.push(...ha(ha(h.rock,zi("#3c4430"),Rt),h.snow,Tt)),P.push(Rt*(1-Tt)*255,0,0,0),N.push(0,0,(1-Rt)*(1-Tt)*255,Tt*255),Z<420&&O<44){let Ot=O*421+Z;F.push(Ot,Ot+1,Ot+420+1,Ot+1,Ot+420+2,Ot+420+1)}}let V=new ke;V.setAttribute("position",new he(C,3)),V.setAttribute("color",new he(I,3)),V.setAttribute("wa",new fe(new Uint8Array(P),4,!0)),V.setAttribute("wb",new fe(new Uint8Array(N),4,!0)),V.setIndex(F),V.computeVertexNormals(),n.add(new Ee(V,y))}let m=new Uint16Array(s);for(let b=0;b<i.length;b++)m[b]=_l.toHalfFloat(i[b]);let v=new Zi(m,e,e,Qa,ci);v.magFilter=v.minFilter=gn,v.needsUpdate=!0;let _=new Zi(c,e,e);_.colorSpace=Tn,_.magFilter=_.minFilter=gn,_.needsUpdate=!0;let M={value:ce()},S={value:ce()},w={value:new Ce},x=zx(v,_,M,w,86,9e4,6,.0105,3),E=zx(v,_,S,w,26,6e4,9,.0052,5);return n.add(x,E),{land:p,grass:x,turf:E,uC:M,uN:S,uF:w,map:c,tH:v}}function zx(n,t,e,i,s,r,a,o,l){let c=[],h=ji(l);for(let p=0;p<a;p++){let m=h()*6.28,v=Math.sqrt(h())*.17,_=h()*6.28,M=Math.cos(_)*v,S=Math.sin(_)*v,w=.45+h()*.65,x=Math.cos(m),E=Math.sin(m),b=.15+h()*.5,T=o*(.7+h()*.6),C=(I,P)=>[M+x*I*T+E*b*P*P*w,(P-.16*b*P*P)*w,S-E*I*T+x*b*P*P*w];c.push(...C(-1,0),...C(1,0),...C(-.8,.5),...C(1,0),...C(.8,.5),...C(-.8,.5),...C(-.8,.5),...C(.8,.5),...C(0,1))}let u=new vl;u.setAttribute("position",new he(c,3)),u.setAttribute("normal",new he(new Float32Array(c.length).map((p,m)=>m%3===1?1:0),3));let d=new Float32Array(r*3);for(let p=0;p<r;p++)d.set([h(),h(),h()],p*3);u.setAttribute("ofs",new nr(d,3)),u.instanceCount=r;let f=new dl({side:ln}),g=s<40;f.onBeforeCompile=p=>{Object.assign(p.uniforms,{tH:{value:n},tC:{value:t},uC:e,uF:i,uT:Te.time,uWind:Te.wind}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ofs; uniform sampler2D tH,tC; uniform vec3 uC; uniform vec4 uF; uniform float uT,uWind; varying vec3 vC;`).replace("#include <begin_vertex>",`const float S=${s.toFixed(1)}; vec2 c=uC.xz+fract(ofs.xy-uC.xz/S+.5)*S-S*.5; vec2 uv2=(c+${(xn+Pi/2).toFixed(3)})/${(Pi*(bi+1)).toFixed(3)}; vec4 k=texture2D(tC,uv2); float h=texture2D(tH,uv2).r; float crop=smoothstep(.8,.92,k.a), dd=distance(c,uC.xz);
        float patchy=sin(c.x*.9+sin(c.y*.7)*1.3)*sin(c.y*.8+sin(c.x*.6)*1.7)*.5+.5; float on=step(fract(ofs.z*7.13),max(k.a*1.35*(.45+.75*patchy),crop${g?"*.35":""}))*(1.-smoothstep(S*.34,S*.5,dd)); float tall=mix((.1+.26*ofs.z*ofs.z+.14*patchy)*(.5+.7*k.a),.78+.2*ofs.z,crop);
        vec3 b=position; float an=ofs.z*6.283, ca=cos(an), sa=sin(an); b.xz=mat2(ca,sa,-sa,ca)*b.xz; float y=clamp(b.y,0.,1.); b.y*=tall*1.15; b.xz*=mix(.9,1.2,crop)*(1.+dd*${g?".03":".02"});
        float gust=sin(c.x*.16+uT*1.5+sin(c.y*.11+uT*.6)*1.6)*.5+.5; b.xz+=vec2(.16,.07)*(gust+.25*sin(uT*5.+ofs.z*40.))*y*y*uWind*tall*1.9;
        vec2 away=c-uF.xy; float tr=1.-smoothstep(.1,.7,length(away)); b.xz+=normalize(away+1e-4)*tr*y*.25; b.y*=1.-tr*.6;
        vec3 transformed=vec3(c.x,h-.02,c.y)+b*on; float v=fract(ofs.z*17.+position.x*3.); vec3 base=k.rgb; vec3 tip=mix(base*vec3(1.1,1.22,.95),mix(vec3(.36,.31,.17),vec3(.5,.36,.13),crop),mix(step(.72,v)*.75,.7,crop)); vC=mix(base*mix(.8,.5,smoothstep(.1,.5,k.a)),tip*(.85+.4*v),smoothstep(0.,.85,y))*(.9+.2*gust*y);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},f.customProgramCacheKey=()=>"grass"+s;let y=new Ee(u,f);return y.frustumCulled=!1,y.receiveShadow=!0,y}var Gp=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}quad(t,e,i,s,r,a,o,l=0,c=1,h=0,u=1){let d=r%2*.25+(r>3?.5:0),f=r%4>1?0:.5,g=[[l,h],[c,h],[c,u],[l,u]],y=[t,e,i,s];for(let p of[0,1,2,0,2,3]){this.p.push(y[p].x,y[p].y,y[p].z);let m=a(y[p]);this.n.push(m.x,m.y,m.z),this.u.push(d+g[p][0]*.25,f+g[p][1]*.5),this.c.push(o,o,o)}}geo(){let t=new ke;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new he(i,s));return t}},Op=new jn;function Bp(n,t,e,i,s){let r=new Us(n.map(h=>ce(...h))),a=new Wr(r,i,t,s),o=a.attributes.position,l=ce(),c=ce();for(let h=0;h<=i;h++){r.getPointAt(h/i,c);for(let u=0;u<=s;u++){let d=h*(s+1)+u;l.fromBufferAttribute(o,d).sub(c).multiplyScalar(ye(1,e/t,h/i)).add(c),o.setXYZ(d,l.x,l.y,l.z)}}return a}function dT(n,t,e){let i=ji(t),s=new Gp,r=[],a=(l,c)=>l+i()*(c-l),o=e?5:10;if(n===0){let c=e?0:24;r.push(zt(Pn([[.34,-.4],[.24,.3],[.2,2],[.12,7],[.02,12.5-.3]],o),"#8a7058",{t:"pine",uv:[1,9]}));for(let h=0;h<c;h++){let u=h/(c-1),d=1.3+u*(12.5-2),f=(1-u)**.8*2.7+.45,g=Math.round((e?5:7.5)-u*3);for(let y=0;y<g;y++){let p=y/g*6.283+h*2.4+a(-.25,.25),m=f*a(.85,1.15),v=m*(e?.62:.46)+.12,_=ye(.32,-.25,u)+a(-.08,.08),M=ce(Math.cos(p),0,Math.sin(p)),S=ce(-M.z,0,M.x),w=ce(0,d,0),x=ce().copy(M).multiplyScalar(m*Math.cos(_)).add(ce(0,d-Math.sin(_)*m,0)),E=P=>ce(P.x,.9+(P.y-d)*.2,P.z).normalize(),b=v*.38,T=.5+u*.4+a(-.06,.1),C=(h+y)%4,I=(P,N)=>P.clone().addScaledVector(S,N*v).add(ce(0,-b,0));e?s.quad(I(w,1).setY(d),I(x,1),I(x,-1),I(w,-1).setY(d),C,E,T):(s.quad(I(w,1),I(x,1),x,w,C,E,T,0,1,0,.5),s.quad(w,x,I(x,-1),I(w,-1),C,E,T,0,1,.5,1))}}for(let h=0;h<3;h++){let u=h*1.05+t,d=ce(Math.cos(u),0,Math.sin(u)).multiplyScalar(e?3.1:2.5),f=ce(0,12.5+.5,0),g=ce(0,e?-.1:.6,0),y=e?1:.8;for(let p of[0,1]){let m=ce().copy(d).multiplyScalar(p?1:-1),v=[p?g:g.clone().add(m),p?g.clone().add(m):g,p?f.clone().add(m):f,p?f:f.clone().add(m)];s.quad(...v,4+(h+t)%4,_=>ce(_.x,1+(_.y-12.5/2)*.1,_.z).normalize(),y,p*.5,p*.5+.5)}}}if(n===1){let l=2.1+i()*.5;r.push(zt(Ge(Pn([[.55,-.4],[.34,.15],[.26,.9],[.23,l],[.2,l+.7],[.1,l+2.4]],e?7:14),.03,3),"#7d6f5c",{t:"oak",uv:[1.6,2.4]}));let c=[];for(let u=0;u<7;u++){let d=u*2.4+a(-.3,.3),f=.35+u/7*.9+a(-.1,.1),g=a(2.1,3),y=l-.3+u*.22,p=ce(Math.cos(d)*Math.cos(f),Math.sin(f),Math.sin(d)*Math.cos(f)),m=ce(0,y,0).addScaledVector(p,g*.5).add(ce(a(-.2,.2),.1,a(-.2,.2))),v=ce(0,y,0).addScaledVector(p,g).add(ce(0,.35,0));if(r.push(zt(Bp([[0,y-.2,0],m.toArray(),v.toArray()],.12-u*.007,.012,e?3:7,e?3:6),"#7d6f5c",{t:"oak",uv:[2,.5]})),c.push([v,a(1.2,1.55)],[m.clone().addScaledVector(p,.5).add(ce(a(-.7,.7),.5,a(-.7,.7))),a(.9,1.25)]),!e)for(let _=0;_<2;_++){let M=v.clone().add(ce(a(-1,1),a(.1,.9),a(-1,1)));r.push(zt(Bp([m.toArray(),m.clone().lerp(M,.5).add(ce(0,.12,0)).toArray(),M.toArray()],.034,.004,4,4),"#7d6f5c",{t:"oak",uv:[1,.5]}))}}c.push([ce(0,l+3.2,0),1.6]);let h=ce(0,l+1.6,0);for(let[u,d]of c)for(let f=0;f<(e?1:24);f++){let g=i()*2-1,y=i()*6.28,p=Math.sqrt(1-g*g),m=ce(Math.cos(y)*p,g*.75,Math.sin(y)*p).multiplyScalar(d*a(.35,.95)).add(u),v=(e?a(1.6,2):a(1,1.5))*.5;Op.set(a(-.75,.75),i()*6.28,a(-.9,.9),"YXZ");let _=ce(1,0,0).applyEuler(Op).multiplyScalar(v),M=ce(0,1,0).applyEuler(Op).multiplyScalar(v),S=m.distanceTo(h);s.quad(m.clone().sub(_).sub(M),m.clone().add(_).sub(M),m.clone().add(_).add(M),m.clone().sub(_).add(M),f%4,w=>ce().copy(w).sub(h).setY((w.y-h.y)*.9+1.1).normalize(),qt(.3+S*.17+(m.y-l)*.06,.3,1))}}if(n===1&&e)for(let l=0;l<3;l++){let c=l*1.05+t,h=ce(Math.cos(c),0,Math.sin(c)).multiplyScalar(e?3.9:3.4),u=ce(0,1.5,0),d=ce(0,7.2,0),f=ce(0,3.4,0);s.quad(u.clone().sub(h),u.clone().add(h),d.clone().add(h),d.clone().sub(h),4+(l+t)%4,g=>ce().copy(g).sub(f).setY(g.y-f.y+1).normalize(),e?.95:.7)}if(n===2){let l=(c,h,u,d,f,g,y,p)=>{let m=c+Math.cos(d)*Math.sin(f)*g,v=h+Math.cos(f)*g,_=u+Math.sin(d)*Math.sin(f)*g;if(r.push(zt(Bp([[c,h,u],[(c+m)/2+a(-.12,.12),(h+v)/2,(u+_)/2+a(-.12,.12)],[m,v,_]],y,p?y*.6:.008,e?3:6,e?5:9),"#837c70",{t:"oak",uv:[Math.max(.5,y*8),g*.6]})),p>(e?1:0))for(let M=0;M<3;M++)l(m,v-.03,_,d+a(-1.4,1.4)+M*2.1,f+a(.1,.6),g*a(.5,.72),y*.58,p-1)};l(0,-.3,0,1,.12,2.9,.22,3);for(let c=0;c<9;c++){let h=i()*6.28,u=a(2.6,4.6),d=ce(Math.cos(h)*a(.3,1.4),u,Math.sin(h)*a(.3,1.4)),f=ce(Math.cos(h*3),0,Math.sin(h*3)).multiplyScalar(.33),g=ce(0,.33,0);s.quad(d.clone().sub(f).sub(g),d.clone().add(f).sub(g),d.clone().add(f).add(g),d.clone().sub(f).add(g),c%4,()=>ce(0,1,0),.6)}}return{bark:je(r),leaf:s.geo()}}function Bx(n,t){let e=Ui(.9,.8),i=["fir","leaf","leaf"].map((b,T)=>{let C=new Mn({map:Wn[b],alphaTest:.33,alphaToCoverage:!0,side:ln,vertexColors:!0,roughness:.85});return C.color.set(["#c6cfae","#cfc58e","#9d9a6a"][T]).multiplyScalar(T?1.9:1.8),C.onBeforeCompile=I=>{Object.assign(I.uniforms,{uT:Te.time,uWind:Te.wind,uNear:Te.near}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 { vec4 o=instanceMatrix[3]; float q=position.y*.1; transformed.xz+=vec2(.07,.045)*uWind*sin(uT*1.3+o.x*.3+o.z*.2+position.y*.5)*q*2.+.025*uWind*sin(uT*3.4+position.zx*3.+o.x)*q; }`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNear;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=smoothstep(uNear*.75,uNear*1.2,vViewPosition.z); { vec2 d=fwidth(vMapUv)*vec2(2048.,1024.); diffuseColor.a*=1.+clamp(log2(max(d.x,d.y)),0.,6.)*.14; }`).replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
        { float b=max(0.,dot(normalize(vViewPosition),-directionalLights[0].direction)); float sh=1.; outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.95,1.05,.4)*pow(b,3.)*.1*vColor.r; }
        #endif
        #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"leaf",C}),s=[0,1,2].map(b=>[0,1,2].map(T=>[!1,!0].map(C=>dT(b,20+b*7+T,C)))),r=new Map,a=new ne,o=new on,l=ce(0,1,0),c=Hp(),h=48,u=[];t.trees.forEach((b,T)=>{let C=`${Math.floor(b.x/h)},${Math.floor(b.z/h)},${b.type},${T%3}`;(r.get(C)??r.set(C,[]).get(C)).push(b)});for(let[b,T]of r){let[C,I,P,N]=b.split(",").map(Number),F=[[],[]];s[P][N].forEach((V,O)=>{for(let Z of["bark","leaf"]){let q=new Br(V[Z],Z==="bark"?e:i[P],T.length);T.forEach((D,z)=>{let W=D.s*(P===1?1.25:1);q.setMatrixAt(z,a.compose(ce(D.x,D.y,D.z),o.setFromAxisAngle(l,D.a),ce(W,W*(.9+te(z,3)*.25),W))),Z==="leaf"&&q.setColorAt(z,c.set("#fff").lerp(Hp(P===1?"#e8a24e":"#b8c8a8"),te(z+C,9)**3*.7).multiplyScalar(.78+te(z,5)*.4))}),q.castShadow=q.receiveShadow=!0,q.computeBoundingSphere(),q.visible=!!O,n.add(q),F[O].push(q)}}),u.push({x:(C+.5)*h,z:(I+.5)*h,set:F,on:1})}let d=mi.rocks,f=["rock01","rock04","rock06","rock11","rock13"].map((b,T)=>[xr(d,d.h[b+"_a"]),xr(d,d.h[b+"_b"]),T<3?"rockA":"rockB"]),g=Object.fromEntries(["rockA","rockB"].map(b=>[b,new Mn({map:Wn[b],normalMap:Wn[b+"_n"],roughness:.9,color:b==="rockA"?"#b9bcc0":"#d5d3cc"})])),y=new Map;t.rocks.forEach((b,T)=>{let C=`${Math.floor(b.x/60)},${Math.floor(b.z/60)},${T%5}`;(y.get(C)??y.set(C,[]).get(C)).push(b)});for(let[b,T]of y){let[C,I,P]=b.split(",").map(Number),N=[0,1].map(F=>{let V=new Br(f[P][F],g[f[P][2]],T.length);return T.forEach((O,Z)=>V.setMatrixAt(Z,a.compose(ce(O.x,O.y,O.z),o.setFromEuler(new jn(te(Z,2)*.3-.15,O.a,te(Z,4)*.3-.15)),ce(O.s,O.s*(.9+te(Z,7)*.5),O.s)))),V.castShadow=V.receiveShadow=!0,V.computeBoundingSphere(),V.visible=!!F,n.add(V),[V]});u.push({x:(C+.5)*60,z:(I+.5)*60,set:N,on:1})}let p=ji(5),m=[];for(let b=0;b<9e3&&m.length<2600;b++){let T=(p()*2-1)*330,C=p()<.5?110+p()*210:(p()*2-1)*320,I=C>110&&p()<.6?120+p()*200:Li(C)+(p()<.5?-1:1)*(14+p()*9),P=t.height(I,C);P>-.45&&P<.3&&t.roadDist(I,C)>3&&m.push([I,P,C])}let v=[];for(let b=0;b<16;b++){let T=p()*6.28,C=p()*.4,I=1.1+p()*.9,P=p()*.3,N=new Rn(.022,I,1,3).translate(0,I/2,0),F=N.attributes.position;for(let V=0;V<F.count;V++){let O=F.getY(V)/I;F.setX(V,F.getX(V)*(1-O*.8)),F.setZ(V,O*O*P)}N.computeVertexNormals(),v.push(zt(N.rotateY(T).translate(Math.cos(T)*C,0,Math.sin(T)*C),["#6f6e3c","#8a7f48","#9b8c58"][b%3])),b%5===0&&v.push(zt(fn([Math.cos(T)*C,0,Math.sin(T)*C],[Math.cos(T)*C,I+.1,Math.sin(T)*C],.005,.004,4),"#8a7f48"),zt(Ae(.018,.018,.15,6),"#3d2817",{p:[Math.cos(T)*C,I+.1,Math.sin(T)*C]}))}let _=Ui(.9,.3);_.side=ln;let M=new Br(je(v),_,m.length);m.forEach(([b,T,C],I)=>M.setMatrixAt(I,a.compose(ce(b,T,C),o.setFromAxisAngle(l,I),ce(1,.7+te(I)*.6,1)))),M.frustumCulled=!1,n.add(M);let S=je([...Array.from({length:6},(b,T)=>zt(Wt(.05,.005,.3),"#4d6a34",{q:[-.7,0,0],p:[0,.1,.12]}).rotateY(T*1.05)),...Array.from({length:4},(b,T)=>[zt(fn([0,0,0],[Math.cos(T*1.6)*.1,.42,Math.sin(T*1.6)*.1],.006),"#587a3c"),zt(Pn([[.005,.05],[.03,.03],[.045,-.03]],8),"#e0c65a",{r:.6,g:.12,p:[Math.cos(T*1.6)*.1,.42,Math.sin(T*1.6)*.1]})])]),w=Ui(1,.3);return w.side=ln,{herbs:t.herbs.map(b=>{let T=new Ee(S,w);return T.position.set(b.x,b.y,b.z),T.castShadow=!0,n.add(T),T}),near:(b,T,C)=>{for(let I of u){let P=Math.hypot(I.x-b,I.z-T),N=P<(I.on?C:C+8)?0:1;(N!==I.on||!I.ok)&&(I.on=N,I.ok=!0,I.set[0].forEach(F=>F.visible=!N),I.set[1].forEach(F=>F.visible=!!N))}}}}var _s=(n=0,t=0,e=0)=>new k(n,t,e),ze=(...n)=>new Bt(...n),Vu={},j=(n,t,e={})=>(e.t===void 0&&!e.m&&!e.g&&(new Bt(t).getHSL(Vu),e={...e,t:Vu.s>.2?"wood":"stone",k:Vu.s>.2?1.1:.55},Vu.s>.2&&(t=new Bt(t).multiplyScalar(1.35))),zt(n,t,e));function Vx(n,t){let e=bi+1,i=new Dn({transparent:!0,depthWrite:!0,uniforms:{tDet:{value:oa()},tH:{value:t},t:Te.time,sunD:{value:_s(0,1,0)},sunC:{value:ze()},sky:{value:ze()},hor:{value:ze()},wet:Te.wet},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform sampler2D tDet,tH; uniform float t,wet; uniform vec3 sunD,sunC,sky,hor; void main(){ float d=-texture2D(tH,(w.xz+${xn.toFixed(1)}+${(Pi/2).toFixed(3)})/${(Pi*e).toFixed(3)}).r; if(d<-.06) discard;
      vec2 f=vec2(.02,.16)*t; vec3 a=texture2D(tDet,w.xz*.07-f*.12).rgb+texture2D(tDet,w.zx*.16+f.yx*.1).rgb+texture2D(tDet,w.xz*.45-f*.35).rgb*(.6+wet*2.); vec2 g=(a.rg-vec2(1.3+wet))*.5; vec3 v=normalize(cameraPosition-w); float ds=length(cameraPosition-w); vec3 n=normalize(vec3(g.x,1.5+ds*.02,g.y));
      float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); vec3 s=mix(hor,sky,pow(clamp(r.y,0.,1.),.5)); vec3 deep=mix(vec3(.075,.07,.035),vec3(.012,.026,.024),smoothstep(0.,1.6,d))*(hor*.8+.04); vec3 c=mix(deep,s,fr)+sunC*pow(max(dot(r,sunD),0.),420.)*5.+sunC*pow(max(dot(r,sunD),0.),40.)*.08;
      float foam=smoothstep(.16,0.,d+(a.b-1.)*.1)*.25; c=mix(c,hor*.9,foam); gl_FragColor=vec4(c,smoothstep(-.05,.5,d)*.45+.5*smoothstep(.1,1.2,d)+fr*.3); }`}),s=new Ee(new Rn(xn*2,xn*2,1,1).rotateX(-Math.PI/2),i);return n.add(s),s.renderOrder=1,s}var Yl=(n,t,e,i,s=.5,r="#837c70")=>{let a=ji(i*1e4|0),o=[],l=.36,c=Math.round(t/l);for(let h=0;h<c;h++){let u=-n/2;for(;u<n/2-.05;){let d=Math.min(n/2-u,.45+a()*.5);(h<c*(1-s)||Math.sin(u*1.3+i*20)*.5+.5>(h/c-(1-s))/s-.15*a())&&o.push(j(Ge(new Sn(d-.025,l-.02,e*(.94+a()*.1),2,1,2),.014,4),ze(r).multiplyScalar(.78+a()*.36),{p:[u+d/2,h*l+l/2,(a()-.5)*.05]})),u+=d}}return o};function Wx(n,t,e,i,s,r){let l=[],u=(y,p,m,v)=>{let _=p/26,M=(_-.5)*n,S=Math.min(_,1-_)*26,w=-.14*Math.sin(_*Math.PI)-.05*Math.sin(_*9+s*20),x=m*(t/2+.75),E=e+i+.42-m*(i+.42+.75*.55)+.1*Math.sin(m*Math.PI)*1.2+w*(1-m*.6),b=.035*Vn(M*2.1+s*90,x*2.3+y*7)+(m>.97?.05*Vn(M*5,s*50):0),T=v?0:.36*(.7+.3*m);return[M+(S<1?(v?1:0)*.05*Math.sign(.5-_):0),E+b-T,y*(x-(v?0:.1))]};for(let y of[-1,1]){let p=[],m=[],v=(b,T,C,I,P)=>{let N=[b,T,C,I],F=y>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let V of F)p.push(...N[V]),m.push(...P[V])},_=n/26*.55,M=Math.hypot(i,t/2+.75)*.55;for(let b=0;b<26;b++){for(let T=0;T<9;T++){let C=T/9,I=(T+1)/9;v(u(y,b,C,1),u(y,b,I,1),u(y,b+1,I,1),u(y,b+1,C,1),[[b*_,-C*M],[b*_,-I*M],[(b+1)*_,-I*M],[(b+1)*_,-C*M]]),v(u(y,b+1,C,0),u(y,b+1,I,0),u(y,b,I,0),u(y,b,C,0),[[(b+1)*_,C*M],[(b+1)*_,I*M],[b*_,I*M],[b*_,C*M]])}v(u(y,b,1,1),u(y,b,1,0),u(y,b+1,1,0),u(y,b+1,1,1),[[b*_,0],[b*_,-.2],[(b+1)*_,-.2],[(b+1)*_,0]])}for(let b of[0,26])for(let T=0;T<9;T++){let C=T/9,I=(T+1)/9,P=[u(y,b,C,1),u(y,b,C,0),u(y,b,I,0),u(y,b,I,1)],N=[[C*M,0],[C*M,-.2],[I*M,-.2],[I*M,0]];b?v(P[3],P[2],P[1],P[0],[N[3],N[2],N[1],N[0]]):v(...P,N)}let S=new ke;S.setAttribute("position",new he(p,3)),S.setAttribute("uv",new he(m,2));let w=new Map,x=new Float32Array(p.length);S.computeVertexNormals();let E=S.attributes.normal;for(let b=0;b<E.count;b++){let T=[0,1,2].map(I=>Math.round(p[b*3+I]*200)).join();(w.get(T)??w.set(T,_s()).get(T)).add(_s(E.getX(b),E.getY(b),E.getZ(b)))}for(let b=0;b<E.count;b++){let T=w.get([0,1,2].map(P=>Math.round(p[b*3+P]*200)).join()),C=_s(E.getX(b),E.getY(b),E.getZ(b)),I=T.clone().normalize();(C.dot(I)>.8?I:C).toArray(x,b*3)}S.setAttribute("normal",new fe(x,3)),l.push(zt(S,r,{t:"thatch",uv:[1,1]}))}let d=[];for(let y=0;y<9;y++){let p=(y/8-.5)*2.5;d.push([Math.sin(p)*.62,Math.cos(p)*.5-.28])}let f=new Rn(1,1,26,8),g=f.attributes.position;for(let y=0;y<=8;y++)for(let p=0;p<=26;p++){let m=p/26,v=y*27+p;g.setXYZ(v,(m-.5)*(n+.06),e+i+.38+d[y][1]-.14*Math.sin(m*Math.PI)-.05*Math.sin(m*9+s*20)+.02*Vn(m*30,y),-d[y][0])}f.computeVertexNormals(),l.push(zt(f,new Bt(r).multiplyScalar(.72),{t:"thatch",uv:[n*.5,.8]}));for(let y of[-1,1])for(let p=0;p<12;p++){let m=(p/12-.5)*n,v=e+i+.2-.14*Math.sin((p+.5)/12*Math.PI);l.push(j(fn([m,v+.1,y*.42],[m+n/12,v-.1,y*.6],.016,.016,4),"#57432d"),j(fn([m,v-.1,y*.6],[m+n/12,v+.1,y*.42],.016,.016,4),"#57432d"))}return l}function fT(n){let{w:t,d:e,h:i}=n,s=ji(n.seed*1e5|0),r=[],a="#3e2c1e",o=["#b5a482","#a8977a","#bcae92"][s()*3|0],l=2.5,c=["#7c6a43","#6f6142","#86734b"][s()*3|0];r.push(Yl(t+.15,.8,e+.15,n.seed+.1,0).map(h=>h),j(Wt(t,i,e),o,{p:[0,i/2+.1,0],t:"plaster",k:.5}));for(let h of[-1,1])for(let u of[-1,1])r.push(j(Wt(.2,i,.2),a,{p:[h*t/2,i/2+.1,u*e/2]}));for(let h of[-1,1]){for(let u of[.85,1.9,i])r.push(j(Wt(t+.2,.15,.12),a,{p:[0,u,h*(e/2+.02)]}));for(let u=-t/2+1.4;u<t/2-.5;u+=1.5)r.push(j(Wt(.14,i,.1),a,{p:[u,i/2,h*(e/2+.02)]})),s()<.5&&r.push(j(Wt(.1,1.5,.08),a,{q:[0,0,.7],p:[u+.75,i-.6,h*(e/2+.02)]}))}for(let h of[-1,1]){for(let d of[.85,1.9,i])r.push(j(Wt(.12,.15,e+.2),a,{p:[h*(t/2+.02),d,0]}));let u=new Fs;u.moveTo(-e/2,0),u.lineTo(0,l),u.lineTo(e/2,0),r.push(j(new rr(u,{depth:.1,bevelEnabled:!1}).rotateY(Math.PI/2),o,{p:[h*t/2-.05,i+.1,0],t:"plaster",k:.5})),r.push(j(Wt(.1,l,.14),a,{p:[h*(t/2+.03),i+l/2,0]}))}r.push(...Wx(t+1.3,e,i,l,n.seed,c)),r.push(j(Wt(1,1.9,.1),"#4b3321",{p:[t*.18,1.05,e/2+.06]}),j(Fi(.035,1),"#555",{m:.8,r:.5,p:[t*.18+.35,1.05,e/2+.14]}));for(let[h,u]of[[-t*.25,1],[-t*.25,-1],[t*.25,-1]]){r.push(j(Wt(.8,.7,.05),"#3a3d3a",{r:.3,g:1.9,p:[h,1.55,u*(e/2+.03)]}),j(Wt(.05,.7,.08),a,{p:[h,1.55,u*(e/2+.05)]}),j(Wt(.8,.05,.08),a,{p:[h,1.55,u*(e/2+.05)]}));for(let d of[-1,1])r.push(j(Wt(.38,.75,.04),"#5a4a35",{p:[h+d*.62,1.55,u*(e/2+.1)]}))}return r.push(Yl(.9,i+l+1,.8,n.seed+.3,0,"#7d7468").map(h=>h.translate(t/2+.3,0,-e*.15))),r}var qx=(n,t,e,i=.55)=>[j(new zs(i,.055,6,22).rotateY(Math.PI/2),"#4b3523",{p:[n,t,e]}),j(new zs(i+.05,.022,5,22).rotateY(Math.PI/2),"#3c3d3f",{m:.8,r:.55,p:[n,t,e]}),j(Ae(.11,.11,.26,10).rotateZ(1.57),"#4b3523",{p:[n,t,e]}),...Array.from({length:5},(s,r)=>j(Wt(.05,i*2,.07),"#57402b",{q:[r*Math.PI/5,0,0],p:[n,t,e]}))],Hx=(n,t,e,i,s="#8d7c58")=>j(Ge(Gu([[-.46,0,.05,.05,2],[-.43,0,.2,.13,3],[-.3,0,.29,.2,3.2],[0,0,.31,.23,2.8],[.28,0,.25,.19,2.6],[.4,0,.1,.09,2],[.44,0,.05,.05,2],[.54,.01,.12,.07,2],[.56,.01,.02,.02,2]],20,22),.02,6),s,{t:"canvas",k:2,q:[(i%3-1)*.09,i*2.2,0],p:[n,t-.1,e]}),Wu=(n,t,e,i,s,r,a)=>Array.from({length:n},(o,l)=>j(Wt(t,e,i/n-.015),ze(a).multiplyScalar(.82+te(l*7,t)*.36),{p:[0,s,r+(l+.5)*i/n]})),Xx={cart:()=>({axles:[[-.35,.62,.62]],body:[...Wu(9,1.5,.07,2.7,.82,-1.65,"#6b4f34"),[-1,1].map(n=>[0,1,2].map(t=>j(Wt(.05,.15,2.7),ze("#62482f").multiplyScalar(.85+te(t,n)*.3),{q:[0,0,-n*.12],p:[n*(.77+t*.02),.95+t*.18,-.3]}))),[-1,1].map(n=>[-1.5,-.3,.95].map(t=>j(Wt(.07,.62,.07),"#4b3523",{q:[0,0,-n*.12],p:[n*.84,1.12,t]}))),[-1.65,1.05].map(n=>j(Wt(1.6,.36,.05),"#5a4029",{p:[0,1.02,n]})),[-1,1].map(n=>j(fn([n*.62,.78,1],[n*.46,1.08,4],.045,.035),"#57402b")),j(Ae(.05,.05,1.7,8).rotateZ(1.57),"#3c3d3f",{m:.6,p:[0,.62,-.35]}),...[[-.4,1.08,-1.2,1],[.35,1.06,-1.25,2],[-.38,1.08,-.5,3],[.38,1.1,-.45,4],[0,1.42,-.9,5],[-.1,1.45,-.3,6],[.35,1.08,.3,7]].map(n=>Hx(...n)),j(Pn([[0,0],[.26,0],[.32,.35],[.26,.7],[0,.7]],14),"#6f5033",{p:[-.35,.86,.5]}),j(Wt(1,.1,.3),"#6b4f34",{p:[0,1.38,1]})]}),sledge:()=>({axles:[],body:[[-1,1].map(n=>j(Ge(Gu([[-1.7,.12,.07,.07,2],[1.2,.12,.07,.07,2],[1.9,.35,.06,.07,2],[2.2,.75,.05,.06,2]],24,12).rotateY(-Math.PI/2),.01,4),"#3f3122",{p:[n*.6,0,0]})),Wu(8,1.45,.07,2.8,.36,-1.5,"#4d3f2c"),[-1,1].map(n=>j(fn([n*.55,.5,1.7],[n*.2,.9,3.4],.025),"#8b7c52",{t:"canvas"})),[[-.35,.66,-1,1],[.35,.66,-1,2],[0,1.08,-.7,3],[-.35,.66,-.2,4],[.36,.66,-.2,5],[0,.68,.6,7]].map(n=>Hx(...n,"#6f6544")),[-.5,.5].map(n=>j(fn([n,.45,-1.4],[n*.4,1.3,-.6],.02),"#8b7c52",{t:"canvas"}))].flat(2)}),ram:()=>({axles:[[-1.3,.5,1],[1.1,.5,1]],body:[[-1,1].map(n=>[j(Wt(.16,.16,3.6),"#4b3523",{p:[n*.85,.62,0]}),[-1.5,1.4].map(t=>j(fn([n*.85,.6,t],[n*.1,2.5,t],.075),"#4b3523")),Wu(7,1.75,.06,3.5,0,-1.75,"#5b4530").map(t=>t.rotateZ(-n*1.06).translate(n*.68,1.86,0))]),j(fn([0,2.5,-1.8],[0,2.5,1.7],.08),"#4b3523"),[-1,.9].map(n=>[-1,1].map(t=>j(fn([t*.04,2.45,n],[t*.22,1.2,n],.018),"#8b7c52",{t:"canvas"})))].flat(4),beam:[j(Ge(Ae(.25,.29,4.4,12).rotateX(1.57),.02,3),"#4a3725",{p:[0,1.15,.5]}),j(Pn([[0,0],[.33,0],[.33,.4],[.2,.62],[0,.66]],14).rotateX(1.57),"#3a3b3d",{m:.9,r:.5,p:[0,1.15,2.5]}),[-1,.9].map(n=>j(Ae(.285,.285,.09,14).rotateX(1.57),"#3c3d3f",{m:.9,r:.5,p:[0,1.15,n]}))].flat()})},Gx;function Yx(n){Gx??=Ui(.33,.85);let t=Xx[n.kind](),e=new pi,i=(a,o=e)=>{let l=new Ee(je(a),Gx);return l.castShadow=l.receiveShadow=!0,o.add(l),l};i(t.body);let s=t.axles.map(([a,o])=>{let l=i([-.92,.92].flatMap(c=>qx(c,0,0,o-.05)));return l.position.set(0,o,a),l}),r=t.beam&&i(t.beam);return{g:e,update(a,o){let l=Math.sin(a.yaw),c=Math.cos(a.yaw),h=u=>Math.max(o.ground(a.x+l*u,a.z+c*u),-.4);e.position.set(a.x,(h(1)+h(-1))/2,a.z),e.rotation.set(-Math.atan2(h(1)-h(-1),2),a.yaw,0,"YXZ");for(let u of s)u.rotation.x=a.roll;if(r){let u=a.bash??0;r.position.z=u>2.25?.9:u<.5?.9-u*1.8:-Math.min(1,(u-.5)/1.5)*.9}}}}function $x(n,t){let e=Math.atan2(Fn.z-118,Fn.x-268),i=new pi;i.position.set(Fn.x,t.height(Fn.x,Fn.z)-.05,Fn.z),i.rotation.y=-e+Math.PI/2;let s=Ui(.33,.85),r=(l,c=i)=>{let h=new Ee(je(l),s);return h.castShadow=h.receiveShadow=!0,c.add(h),h};r([[-1,1].map(l=>j(Ge(Ae(.27,.33,6.2,9),.03,2),"#46351f",{p:[l*2.95,3,0]})),j(Ge(Ae(.2,.22,6.6,9).rotateZ(1.57),.03,2),"#46351f",{p:[0,5.2,0]}),[-1.7,0,1.7].map(l=>j(Ge(Fi(.2,2),.02,6),"#8f8a78",{p:[l,5.5,0]}))].flat());let a=[-1,1].map(l=>r([Array.from({length:7},(c,h)=>j(Wt(.36,4+te(h,l)*.4,.16),ze("#4f3b26").multiplyScalar(.8+te(h*3,l)*.4),{p:[l*(.22+h*.385),2,0]})),[.8,2.9].map(c=>j(Wt(2.7,.24,.14),"#3b2b1b",{p:[l*1.38,c,.13]})),j(Wt(3,.2,.12),"#3b2b1b",{q:[0,0,l*.72],p:[l*1.38,1.85,.14]})].flat()));n.add(i);let o=0;return l=>{o=l>0?0:Math.min(1,o+.035),a.forEach((c,h)=>{c.rotation.set(-o*o*1.5,0,(h?1:-1)*o*.12),c.position.y=o*.12})}}var pT=(n,t,e,i,s,r)=>Array.from({length:r},(a,o)=>{let l=o/r*6.28+n*9,c=.5+te(o,n*31+e)*.5;return j(new Vr(i*.5,7,5).scale(1,.12,.55).translate(i*.42,0,0).rotateZ(c).rotateY(l),ze(s).multiplyScalar(.75+te(o*3,e*17)*.5),{t:"canvas",k:3,p:[n,t,e]})}),mT={garden:(n,t)=>[[-1.35,0,1.35].map(e=>j(Ge(Fi(1,3).scale(2.5,.17,.42),.04,3),"#4a3826",{t:"stone",k:1,p:[0,.02,e]})),[-1.35,0,1.35].flatMap((e,i)=>Array.from({length:8},(s,r)=>pT(-2.1+r*.6+te(r,n)*.12,.17,e+(te(r,t+i)-.5)*.12,[.34,.24,.4][i],["#5f7f3a","#7d8f45","#4f7040"][i],[8,6,9][i]))),[-1,1].flatMap(e=>Array.from({length:13},(i,s)=>j(fn([-3+s*.5,-.1,e*2.15],[-3+s*.5,.62+te(s,e)*.12,e*2.15],.025),"#57432d")).concat([.15,.32,.5].map((i,s)=>j(ui(Array.from({length:14},(r,a)=>[-3.1+a*.48,i,e*2.15+(a+s)%2*.07-.035]),.03,5),"#6a5338")))),[0,1,2].map(e=>j(fn([2.2+e*.12,0,.5-e*.5],[2.3,1.75,0],.018),"#8a744e"))].flat(2),wood:()=>Array.from({length:34},(n,t)=>{let e=t<11?0:t<21?1:t<29?2:3,i=t-[0,11,21,29][e];return j(Ge(Ae(.11,.12,.75+te(t)*.1,8).rotateX(1.57),.015,6),ze("#6b543b").multiplyScalar(.75+te(t*5)*.5),{p:[-1.25+i*.245+e*.12,.12+e*.205,te(t,2)*.08]})}).concat([-1.42,1.42].map(n=>j(fn([n,-.1,0],[n,1.05,0],.05),"#4b3523"))),block:()=>[j(Ge(Ae(.3,.36,.6,12),.02,5),"#6a5238",{p:[0,.3,0]}),j(fn([.02,.62,0],[.5,1.05,.1],.022),"#7a5f40"),j(Wt(.2,.1,.04),"#55585a",{m:.9,r:.4,q:[0,0,.7],p:[.02,.62,0]}),...Array.from({length:7},(n,t)=>j(Wt(.09,.07,.42),"#a88a5e",{q:[0,t*1.9,.1],p:[Math.cos(t*1.3)*.7,.04,Math.sin(t*1.7)*.6]}))],line:()=>[[-3,3].map(n=>j(fn([n,-.2,0],[n*1.02,2.05,0],.05),"#57432d")),j(ui([[-3.05,2,0],[-1.5,1.88,0],[0,1.84,0],[1.5,1.88,0],[3.05,2,0]],.012,5),"#8b7c52",{t:"canvas"}),[[-2.1,1,1.15,"#b9ae96"],[-.85,.8,.8,"#7a5244"],[.3,1.1,1.3,"#a79b80"],[1.6,.7,.9,"#4f5f62"],[2.4,.5,.7,"#b3a78c"]].map(([n,t,e,i])=>{let s=new Sn(t,e,.012,10,10,1),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=.5-r.getY(a)/e;r.setZ(a,r.getZ(a)+Math.sin(r.getX(a)*9+n*5)*.05*o+o*o*.1),r.setX(a,r.getX(a)*(1-o*.08))}return s.computeVertexNormals(),j(s,i,{t:"canvas",k:2,p:[n,1.86-e/2,0]})})].flat(),hay:n=>[j(Ge(Pn([[0,2.9],[.25,2.75],[.95,2],[1.5,1.2],[1.65,.7],[1.5,-.1],[0,-.1]],26).scale(1,.85+te(n)*.25,1),.09,2.4),"#a8904f",{t:"thatch",k:.9}),j(fn([0,1,0],[.05,3.1,0],.04),"#57432d")],stall:()=>[Wu(5,2.6,.05,.9,.86,-.45,"#6b4f34"),[-1,1].flatMap(n=>[-.38,.38].map(t=>j(fn([n*1.2,-.1,t],[n*1.2,t>0?2.15:2.55,t*1.7],.045),"#4b3523"))),j(Ge(new Sn(2.9,.02,1.9,14,1,8),.05,1.6),"#8a5a3a",{t:"canvas",k:1.4,q:[.28,0,0],p:[0,2.36,0]}),j(Wt(2.5,.6,.04),"#57402b",{p:[0,.55,.4]}),[[-.85,"#7d8f45"],[-.3,"#a5692f"],[.3,"#8c3b2a"]].flatMap(([n,t])=>[j(Pn([[0,0],[.2,0],[.25,.14],[.22,.14],[.18,.03],[0,.03]],14),"#8a744e",{t:"canvas",k:3,p:[n,.89,0]}),...Array.from({length:9},(e,i)=>j(Fi(.062,2),ze(t).multiplyScalar(.75+te(i,n)*.5),{t:"canvas",k:4,p:[n+Math.cos(i*2.4)*.034*Math.sqrt(i)*1.6,.98+(i<3?.05:0),Math.sin(i*2.4)*.034*Math.sqrt(i)*1.6]}))]),[.8,1.02].map((n,t)=>j(Ge(Fi(.13,3).scale(1.25,.62,.9),.012,7),"#a87b45",{t:"canvas",k:2,p:[n,.96,t*.22-.1]}))].flat(),wain:()=>{let n=Xx.cart();return[n.body,n.axles.flatMap(([t,e])=>[-.92,.92].flatMap(i=>qx(i,e,t,e-.05)))].flat(3).map(t=>t)},table:()=>[j(Wt(2,.08,.62),"#6a4d31",{p:[0,.72,0]}),[-1,1].map(n=>j(Wt(.1,.7,.5),"#4b3523",{p:[n*.8,.36,0]})),j(Wt(2,.06,.28),"#6a4d31",{p:[0,.42,.6]}),[-1,1].map(n=>j(Wt(.08,.42,.2),"#4b3523",{p:[n*.8,.21,.6]})),[[-.5,.1],[.35,-.12],[.62,.14]].map(([n,t])=>j(Pn([[0,0],[.045,0],[.05,.1],[.042,.1],[.036,.02],[0,.02]],12),"#77614a",{p:[n,.76,t]})),j(Pn([[0,0],[.06,0],[.12,.05],[.11,.05],[.055,.015],[0,.015]],14),"#8a6a45",{p:[-.1,.76,.02]})].flat(),log:()=>[j(Ge(Ae(.2,.22,1.3,12).rotateZ(1.57),.025,4),"#5d472f",{p:[0,.24,0]})],bench:()=>[j(Wt(1.5,.07,.32),"#6a4d31",{p:[0,.43,0]}),[-1,1].map(n=>j(Wt(.08,.43,.26),"#4b3523",{p:[n*.6,.21,0]}))].flat()},gT={pale:n=>Array.from({length:Math.round(n.w/.36)},(t,e)=>{let i=Math.round(n.w/.36),s=n.h+te(e,n.seed*90)*.6,r=.17+te(e*5,n.seed*50)*.05;return j(Ge(Pn([[0,-.5],[r,-.5],[r*.94,s-.45],[.02,s],[0,s]],8),.02,3),ze("#4d3b27").multiplyScalar(.72+te(e*9,n.seed*30)*.5),{q:[(te(e,3)-.5)*.05,0,(te(e,4)-.5)*.05],p:[(e+.5)*n.w/i-n.w/2,0,0]})}).concat([1.2,3].map(t=>j(Wt(n.w,.14,.1),"#3b2b1b",{p:[0,t,n.d/2]}))),hut:n=>[j(Wt(n.w,n.h*.8,n.d),"#6d6342",{t:"thatch",k:1.2,p:[0,n.h*.4,0]}),[-1,1].flatMap(t=>[-1,1].map(e=>j(fn([t*n.w/2,-.3,e*n.d/2],[t*n.w/2,n.h,e*n.d/2],.09),"#43321f"))),...Wx(n.w+.9,n.d,n.h*.62,1.5,n.seed,"#63573a"),j(Wt(.95,1.6,.1),"#2a2118",{p:[0,.9,n.d/2+.02]})].flat(),house:fT,wall:n=>Yl(n.w,n.h,n.d,n.seed,.65),tower:n=>[0,1,2,3].map(t=>Yl(n.w,n.h,.8,n.seed+t*.13,.4).map(e=>e.translate(0,0,n.d/2-.4).rotateY(t*Math.PI/2))),stone:n=>[j(Ge(new Sn(n.w,n.h+1,n.d,4,8,3),.1,1.4),"#6f6c66",{q:[te(n.x)*.2-.1,0,te(n.z)*.2-.1],p:[0,n.h/2-.3,0]})],tent:n=>{let t=[],e=["#6b5f47","#5d5644","#74634a"][n.seed*3|0];for(let i of[-1,1])t.push(j(Ge(new Sn(.05,2.75,n.d,1,6,8),.04,2),e,{q:[0,0,i*.64],p:[i*.82,n.h/2,0],t:"canvas",k:1.4}));for(let i of[-1,1])t.push(j(fn([-.1,0,i*n.d/2],[.05,n.h+.35,i*n.d/2],.045),"#4a3524"));return t.push(j(fn([0,n.h+.05,-n.d/2-.2],[0,n.h+.05,n.d/2+.2],.04),"#4a3524"),j(Wt(1,.18,2),"#7a6a4c",{t:"canvas",k:2,p:[.2,.12,0]})),t}},xT=()=>j(Pn([[0,.62],[.1,.6],[.2,.54],[.26,.36],[.3,.12],[.4,-.12],[.5,-.24],[.48,-.26],[.36,-.1],[.25,.12],[.2,.4],[0,.5]],30),"#8d6a35",{r:.36,m:.95});function Zx(n,t){let e=Ui(.33,.85),i=(b,T=0,C=0,I=0,P=0)=>{let N=new Ee(b,e);return N.position.set(T,C,I),N.rotation.y=P,N.castShadow=N.receiveShadow=!0,n.add(N),N};for(let b of t.boxes)i(je(gT[b.type](b)),b.x,b.y-.15,b.z,b.rot);let s=t.bells.map(b=>{let T=[];for(let I of[-1,1])for(let P of[-1,1]){T.push(j(Ge(new Sn(.75,1,.75,2,2,2),.03,4),"#7f786c",{p:[I*1.5,.4,P*1.5]}),j(Wt(.26,4.4,.26),"#4b3523",{p:[I*1.5,2.9,P*1.5]}));for(let N of[0,1])T.push(j(Wt(.12,1.3,.12),"#4b3523",{q:N?[P*.8,0,0]:[0,0,-I*.8],p:N?[I*1.5,4.6,P*1.05]:[I*1.05,4.6,P*1.5]}))}for(let I of[-1,1])T.push(j(Wt(3.5,.24,.22),"#4b3523",{p:[0,5.05,I*1.5]}),j(Wt(.22,.24,3.5),"#4b3523",{p:[I*1.5,5.05,0]}));T.push(j(Wt(3.3,.3,.3),"#3f2c1d",{p:[0,4.7,0]}));for(let I=0;I<6;I++){let P=2.5-I*.42,N=new Hn((P-.36)*1.414,P*1.414,.42,4,1).rotateY(Math.PI/4);T.push(j(Ge(N,.02,5),ze("#54483a").multiplyScalar(.85+I%2*.2),{p:[0,5.35+I*.36,0]}))}return T.push(j(Ae(.02,.04,.9,6),"#6a6a66",{m:.9,r:.4,p:[0,7.7,0]})),i(je(T),b.x,b.y,b.z),i(yT.bell??=xT(),b.x,b.y+3.9,b.z)}),r=[],a=(b,T,C,I=0,P=null)=>r.push(b.rotateY(I).translate(T,P??t.height(T,C),C)),o=xr(mi.rocks,mi.rocks.h.rrel01_a),l=new Mn({map:Wn.barrel,normalMap:Wn.barrel_n,roughness:.75}),c=()=>je([j(Wt(.7,.6,.6),"#765a3a",{p:[0,.3,0]}),[-1,1].map(b=>j(Wt(.74,.08,.64),"#5a4229",{p:[0,.3+b*.24,0]}))]),h=ge("home"),u=ge("quay"),d=ge("bridge");for(let[b,T]of[[h,[[12,-3],[12.7,-3.6],[-8,11],[-12,7],[15,9]]],[u,[[7,3],[7.8,2],[3,-4],[14,4],[15,3]]],[d,[[6,5],[-4,7]]],[ge("gloam"),[[12,1],[-10,4]]]])T.forEach(([C,I],P)=>{if(P%2){let N=new Ee(o,l);N.position.set(b.x+C,t.height(b.x+C,b.z+I),b.z+I),N.rotation.y=P,N.castShadow=N.receiveShadow=!0,n.add(N)}else a(c(),b.x+C,b.z+I,P)});let f=je([...Yl(.8,.8,.3,.4,0).slice(0,0),j(Pn([[.75,0],[.95,0],[.95,.8],[.72,.8],[.72,.1]],16),"#7d766a"),[-1,1].map(b=>j(Wt(.12,2.2,.12),"#4b3523",{p:[b*.85,1.1,0]})),j(Ae(.07,.07,1.8,8).rotateZ(1.57),"#4b3523",{p:[0,1.7,0]}),[-1,1].map(b=>j(Wt(2.3,.07,1),"#5a4a38",{q:[b*.7,0,0],p:[0,2.4,b*.35]}))]);a(f,h.x-9,h.z-13);let g=je([j(Ae(.25,.3,.55,10),"#5a432c",{p:[0,.27,0]}),j(Wt(.5,.16,.2),"#3c3d3f",{m:.9,r:.45,p:[0,.7,0]}),j(new sr(.09,.3,8).rotateZ(-1.57),"#3c3d3f",{m:.9,r:.45,p:[.38,.72,0]})]);a(g,h.x-8.6,h.z+9.6,.6);for(let b=0;b<3;b++){let T=je([j(Wt(.14,2,.14),"#4b3523",{p:[0,1,0]}),j(Wt(1,.12,.12),"#4b3523",{p:[0,1.5,0]}),j(Ge(Pn([[0,.9],[.2,.95],[.24,1.3],[.17,1.6],[0,1.7]],12),.01,9),"#9a8352",{t:"canvas",k:3}),j(Fi(.13,1),"#a08a58",{t:"canvas",k:3,p:[0,1.85,0]})]);a(T,h.x+19+b*1.9,h.z-11-b*1.3,1)}for(let[b,T,C,I]of wu)a(je(mT[b](T,C)),h.x+T,h.z+C,I);for(let[b,T,C]of[[-142,88,.3],[-258,-2,.1],[-196,126,.05]])for(let I=0;I<12;I++){let P=b+Math.cos(C)*(I*3.3-20)-Math.sin(C)*19,N=T-Math.sin(-C)*(I*3.3-20)-Math.cos(C)*19;t.roadDist(P,N)>3&&a(je([j(Wt(.12,1.2,.12),"#57432d",{p:[0,.55,0]}),[.4,.85].map(F=>j(Wt(3.35,.1,.06),"#64503a",{p:[1.65,F,0],q:[0,0,te(I,F*9)*.04]}))]),P,N,-C)}let y=xs,p=b=>4+1.5*Math.max(0,1-((b-y.x)/y.half)**2);for(let b=-14;b<14;b++){let T=y.x+(b+.5)*2,C=p(T),I=Math.atan2(p(T+1)-p(T-1),2);r.push(j(Ge(new Sn(2.08,.5,5.6,2,1,4),.012,5),ze("#7c7569").multiplyScalar(.85+te(b+40)*.25),{q:[0,0,I],p:[T,C-.25,0]}));for(let P of[-1,1])te(b+50,P+3)>.18&&r.push(j(Ge(new Sn(2,.85,.42,2,2,1),.02,4),ze("#857e72").multiplyScalar(.8+te(b,P+9)*.3),{q:[0,0,I],p:[T,C+.4,P*2.75]}))}for(let b of[-21,-7,7,21]){r.push(j(Ge(new Sn(2.6,9,5.8,3,8,4),.06,2),"#6f695e",{p:[y.x+b,p(y.x+b)-4.9,0]}));for(let T of[-1,1])r.push(j(Ge(new Hn(.2,1.5,6.4,4,4),.05,2),"#6a645a",{p:[y.x+b,p(y.x+b)-5,T*3.1]}))}for(let b of[-14,0,14]){let T=p(y.x+b)-6.2,C=new Fs,I=P=>p(y.x+b+P)-T-.4;C.moveTo(-7,0),C.lineTo(-7,I(-7));for(let P of[-3.5,0,3.5,7])C.lineTo(P,I(P));C.lineTo(7,0),C.lineTo(5.5,0),C.absarc(0,0,5.5,0,Math.PI,!1),r.push(j(new rr(C,{depth:5.3,bevelEnabled:!1,curveSegments:20}).translate(0,0,-2.65),"#756f64",{p:[y.x+b,T,0],t:"stone",k:.5}));for(let P of[-1,1])for(let N=0;N<17;N++){let F=(N+.5)/17*Math.PI;r.push(j(Ge(new Sn(.62,.98,.3,2,2,1),.015,5),new Bt("#857e72").multiplyScalar(.85+te(N,b+P)*.3),{q:[0,0,F],p:[y.x+b+Math.cos(F)*5.8,T+Math.sin(F)*5.8,P*2.68]}))}}let m=fr;for(let b=m.x0;b<m.x1;b+=.42)r.push(j(Wt(.38,.08,m.w*2),ze("#6b5a44").multiplyScalar(.8+te(b*9)*.35),{p:[b+.2,m.y-.04,m.z]}));for(let b=m.x0+1;b<m.x1;b+=4)for(let T of[-1,1])r.push(j(Ae(.12,.14,4.6,7),"#43362a",{p:[b,m.y-1.6,m.z+T*m.w]}));let v=(b,T,C,I)=>{let P=[j(Gu([[-2.6,.5,.1,.2,2],[-1.8,.25,.65,.35,2.6],[0,.15,.85,.4,2.8],[1.8,.28,.6,.38,2.5],[2.8,.7,.06,.2,2]],24,16),"#57432f"),j(Wt(3.6,.05,1.1),"#2e231a",{p:[0,.52,0]}),[-1,.2,1.2].map(N=>j(Wt(.25,.06,1.4),"#6d573c",{p:[N,.6,0]}))];I&&P.push(j(Ae(.05,.07,5,8),"#4b3a28",{p:[.3,2.8,0]}),j(Ge(new Rn(2.6,2.7,8,8),.05,1.5),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.12]}),j(Ge(new Rn(2.6,2.7,8,8),.05,1.5).rotateY(Math.PI),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.1]})),r.push(je(P).rotateY(C).translate(b,-.15,T))};v(66,242.5,.1,!0),v(60,234,-.15),v(74,236,1.5,!0);for(let b of t.fires)r.push(je([...Array.from({length:9},(T,C)=>j(Ge(Fi(.16,1),.03,9),"#6a645b",{p:[Math.cos(C*.7)*.55,.06,Math.sin(C*.7)*.55]})),...Array.from({length:5},(T,C)=>j(fn([Math.cos(C*1.25)*.42,.05,Math.sin(C*1.25)*.42],[Math.cos(C*1.25+2.6)*.1,.42,Math.sin(C*1.25+2.6)*.1],.055),"#2b1d13"))]).translate(b.x,b.y,b.z));i(je(r));let _=je([j(Wt(.9,.42,.5),"#5d4128",{p:[0,.21,0]}),[-.36,0,.36].map(b=>j(Wt(.07,.44,.53),"#4b4c4e",{m:.9,r:.5,p:[b,.22,0]}))]),M=je([j(Ae(.26,.26,.9,14,!1).rotateZ(1.57).scale(1,.55,1),"#6a4a2e"),[-.36,0,.36].map(b=>j(Ae(.27,.27,.07,14).rotateZ(1.57).scale(1,.55,1),"#4b4c4e",{m:.9,r:.5,p:[b,0,0]}))]).translate(0,0,.25),S=t.chests.map(b=>{i(_,b.x,b.y,b.z,b.id);let T=i(M,b.x,b.y+.42,b.z,b.id);return T.translateZ(-.25),T}),w=new Rn(.95,2.3,8,14),x=new Mn({map:_T(),side:ln,roughness:.9});x.onBeforeCompile=b=>{b.uniforms.uT=Te.time,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=(1.15-position.y)/2.3; transformed.z+=sin(uT*2.2+position.y*2.4+modelMatrix[3].x)*.13*q; transformed.x+=sin(uT*1.3+position.y*1.5)*.05*q;`)};let E=[];for(let[b,T]of[["home",[[3,-9],[14,-12],[22,2]]],["quay",[[14,-3]]],["gloam",[[4,-3]]],["shard",[[4,-3]]],["fen",[[4,-3]]]])for(let[C,I]of T){let P=ge(b),N=P.x+C,F=P.z+I,V=t.height(N,F),O=new pi;O.position.set(N,V,F),O.add(Object.assign(new Ee(vT.g??=je([j(Ae(.04,.05,4.6,8),"#4b3523",{p:[0,2.3,0]}),j(Wt(1.2,.06,.06),"#4b3523",{p:[.5,4.3,0]})]),e),{castShadow:!0}));let Z=new Ee(w,x);Z.position.set(.52,3.1,.03),Z.castShadow=!0,O.add(Z),O.rotation.y=C,n.add(O),E.push({id:b,g:O})}return{bells:s,chests:S,banners:E}}var yT={},vT={};function _T(){let n=document.createElement("canvas");n.width=128,n.height=300;let t=n.getContext("2d");t.fillStyle="#21474a",t.fillRect(0,0,128,300),t.fillStyle="#b3772a",t.fillRect(0,0,8,300),t.fillRect(120,0,8,300),t.beginPath(),t.moveTo(52,78),t.bezierCurveTo(46,120,42,145,28,160),t.lineTo(100,160),t.bezierCurveTo(86,145,82,120,76,78),t.quadraticCurveTo(64,66,52,78),t.fill(),t.beginPath(),t.arc(64,168,8,0,7),t.fill(),t.strokeStyle="#b3772a",t.lineWidth=7;for(let[s,r]of[[196,40],[216,30]]){t.beginPath();for(let a=-r;a<=r;a++)t.lineTo(64+a,s+5*Math.sin(a*.2));t.stroke()}let e=ji(4);for(let s=0;s<2600;s++)t.fillStyle=`rgba(0,0,0,${e()*.12})`,t.fillRect(e()*128,e()*300,2,1);let i=new tl(n);return i.colorSpace=Tn,i.anisotropy=8,i}function Jx(n,t){let e={sunD:{value:_s(0,1,0)},sunC:{value:ze()},top:{value:ze()},hor:{value:ze()},gl:{value:ze()},night:Te.night,t:Te.time,cover:{value:.4},tDet:{value:oa()}},i=new Dn({side:Nn,depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sunD,sunC,top,hor,gl; uniform float night,t,cover; uniform sampler2D tDet;
      float cl(vec2 p){ return texture2D(tDet,p*.021).b*.62+texture2D(tDet,p*.06+.3).b*.26+texture2D(tDet,p*.17+.7).b*.12; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.), s=max(dot(r,sunD),0.); vec3 c=mix(hor,top,1.-exp(-y*3.4)); c+=gl*pow(s,5.)*.55*(1.-y*.6); c+=sunC*(smoothstep(.99955,.9998,s)*14.+pow(s,350.)*.7)*(1.-night);
        if(night>0.){ vec3 q=r*190.; vec3 i=floor(q); float h=fract(sin(dot(i,vec3(12.99,78.23,37.72)))*43758.5); float k=smoothstep(.42,0.,length(fract(q)-.5))*step(.9955,h); c+=vec3(.8,.88,1.)*k*night*smoothstep(.02,.25,r.y)*(1.+h); float m=max(dot(r,-sunD),0.); c+=vec3(.9,.95,1.)*(smoothstep(.9996,.9998,m)*2.2+pow(m,260.)*.16)*night; }
        if(r.y>.012){ vec2 p=r.xz/(r.y+.11)*2.3+vec2(t*.006,t*.002); float n=cl(p), a=smoothstep(.64-cover*.34,.86-cover*.26,n), f=smoothstep(.012,.2,r.y); float sh=cl(p+sunD.xz/(abs(sunD.y)+.3)*.22); float lit=clamp(.62+(n-sh)*4.2,0.,1.35); vec3 cc=mix(mix(hor,top,.45)*.62,hor*.55+sunC*.34,lit)*(1.-night*.35)*(1.-max(cover-.55,0.)*.5)+gl*pow(s,8.)*.9*(1.-a*.6); c=mix(c,cc,a*f*.93); }
        gl_FragColor=vec4(c,1.); }`}),s=new Ee(new Vr(10,32,20),i);s.frustumCulled=!1,s.renderOrder=-10,n.add(s);let r=new yl("#fff",3),a=new pl("#fff","#665",1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let o=r.shadow.camera;o.left=o.bottom=-46,o.right=o.top=46,o.near=1,o.far=260,r.shadow.bias=-4e-4,r.shadow.normalBias=.05,n.add(r,r.target,a);let l=new Ko(new ke,new Dn({transparent:!0,depthWrite:!1,uniforms:{c:{value:_s()},t:Te.time,a:Te.wet,k:e.hor},vertexShader:"attribute vec4 o; uniform vec3 c; uniform float t; void main(){ vec3 p=vec3(o.x,o.y-t*(.62+o.x*.1),o.z); p=fract(p-c/vec3(26.,18.,26.)+.5)-.5; p=c+p*vec3(26.,18.,26.); p.y-=o.w*.55; p.x+=o.w*.06; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float a; uniform vec3 k; void main(){ gl_FragColor=vec4(k*.9+.05,a*.3); }"}));{let M=new Float32Array(20800),S=ji(8);for(let w=0;w<2600;w++){let x=S(),E=S(),b=S();M.set([x,E,b,0,x,E,b,1],w*8)}l.geometry.setAttribute("o",new fe(M,4)),l.geometry.setAttribute("position",new fe(new Float32Array(2600*6),3))}l.frustumCulled=!1,l.renderOrder=5,n.add(l);let c={day:{top:ze("#3d6a9e").multiplyScalar(.85),hor:ze("#a9bccb").multiplyScalar(1.05),sun:ze("#ffe9cc").multiplyScalar(4.6),gl:ze("#ffe2b0").multiplyScalar(.5)},gold:{top:ze("#33507d").multiplyScalar(.75),hor:ze("#dfa873").multiplyScalar(.95),sun:ze("#ffab5e").multiplyScalar(3.7),gl:ze("#ff9a4a").multiplyScalar(1.3)},night:{top:ze("#14233f").multiplyScalar(1.1),hor:ze("#30445f").multiplyScalar(1.15),sun:ze("#9db8e2").multiplyScalar(1.9),gl:ze("#000")}},h={dir:_s(),col:ze(),fog:ze(),low:0,dens:.002,u:e,sun:r,hemi:a,dome:s,vis:1},u=ze(),d=new to(t),f=new ks,g=(_,M,S)=>{let w=new Ee(new Vr(_,32,8,0,7,M,S),new Ga({side:Nn}));return f.add(w),w.material.color},y=g(9,1.57,1.58),p=g(9,1.47,.1),m=null,v=-99;return h.update=(_,M,S,w,x)=>{let E=(_-6)/12*Math.PI,b=Math.sin(E),T=le(.12,.5,b),C=le(-.16,.1,b);Te.night.value=1-le(-.14,.08,b),h.dir.set(Math.cos(E),b*.92+.02,.46).normalize(),e.sunD.value.copy(h.dir);let I=Te.wet.value,P=(W,ht)=>ht.copy(c.night[W]).lerp(u.copy(c.gold[W]).lerp(c.day[W],T),C);P("top",e.top.value),P("hor",e.hor.value),P("sun",e.sunC.value),P("gl",e.gl.value);let N=(W,ht)=>W.lerp(u.setScalar(W.r*.3+W.g*.5+W.b*.2),ht);N(e.top.value.multiplyScalar(1-I*.25).lerp(e.hor.value,I*.55),I*.6),N(e.hor.value.multiplyScalar(1-I*.3),I*.7),e.sunC.value.multiplyScalar(1-I*.85),e.gl.value.multiplyScalar(1-I);let F=Te.night.value>.5;r.color.copy(e.sunC.value),r.intensity=F?le(.5,.9,Te.night.value)*.8:le(-.06,.07,b)*.9;let V=F?_s(-h.dir.x,Math.max(.35,-h.dir.y),-h.dir.z).normalize():_s(h.dir.x,Math.max(.1,h.dir.y),h.dir.z).normalize(),O=92/2048,Z=_s(M.x,M.y,M.z);Z.x=Math.round(Z.x/O)*O,Z.z=Math.round(Z.z/O)*O,r.target.position.copy(Z),r.position.copy(Z).addScaledVector(V,120),a.color.copy(e.top.value).lerp(e.hor.value,.5),a.groundColor.copy(e.hor.value).multiply(u.set("#8a7a58")).multiplyScalar(.55),a.intensity=2.7+Te.night.value*1.2,h.col.copy(e.sunC.value).multiplyScalar(.32),h.fog.copy(e.hor.value).lerp(e.top.value,.22).multiplyScalar(.86-I*.3);let q=Math.exp(-(((_-6.8)/1.7)**2)),D=Math.min(1,x*.5),z={fen:[.0054,.027],gloam:[.0042,.018],shard:[.0026,0],moor:[.0024,.003],wend:[.0022,.006],hearth:[.0019,.003]}[w];if(h.dens+=(z[0]*(1+I*1.2)-h.dens)*D,h.low+=(z[1]*(1+q*2.5+Te.night.value*.6)-h.low)*D,e.cover.value=.38+.2*Math.sin(Te.time.value*.01)+I*.7,l.material.uniforms.c.value.copy(S),l.visible=I>.03,Math.abs(_-v)>.6){v=_,y.copy(e.sunC.value).multiplyScalar(r.intensity*V.y*.32).add(e.hor.value).multiply(u.set("#857c62")),p.copy(y).multiplyScalar(.35),f.add(s);let W=d.fromScene(f,0,.1,50);n.add(s),m?.dispose(),m=W,n.environment=W.texture,n.environmentIntensity=1.05}},h}var qu=class{constructor(t,e=900){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.l=new Float32Array(e),this.m=new Float32Array(e).fill(1),this.g=new Float32Array(e);let i=this.geo=new ke;i.setAttribute("position",new fe(this.p,3)),i.setAttribute("col",new fe(this.c,4)),i.setAttribute("sz",new fe(this.s,1)),this.h={value:800};let s=new Qo(i,new Dn({transparent:!0,depthWrite:!1,uniforms:{h:this.h},vertexShader:"attribute vec4 col; attribute float sz; varying vec4 c; uniform float h; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=sz*h/max(.3,-p.z); }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.15,d)); }"}));s.frustumCulled=!1,s.renderOrder=4,t.add(s)}add(t,e,i,s,r,a,o,l,c,h=1,u=0){let d=this.i=(this.i+1)%this.n;this.p.set([t,e,i],d*3),this.v.set([s,r,a],d*3),this.c.set([...c,h],d*4),this.s[d]=o,this.l[d]=this.m[d]=l,this.g[d]=u}burst(t,e,i,s,r,a,o,l,c=1,h=9){for(let u=0;u<t;u++){let d=Math.random()*6.28,f=Math.random()*2-1,g=Math.sqrt(1-f*f),y=r*(.3+Math.random());this.add(e,i,s,Math.cos(d)*g*y,f*y+r*.3,Math.sin(d)*g*y,a*(.5+Math.random()),o*(.5+Math.random()*.8),l,c,h)}}step(t){for(let e=0;e<this.n;e++){if(this.l[e]<=0)continue;this.l[e]-=t;let i=e*3;this.v[i+1]-=this.g[e]*t,this.g[e]<0&&(this.s[e]*=1+t*.28);for(let s=0;s<3;s++)this.p[i+s]+=this.v[i+s]*t;this.c[e*4+3]*=1-t*1.2/this.m[e],this.l[e]<=0&&(this.s[e]=0)}for(let e of["position","col","sz"])this.geo.attributes[e].needsUpdate=!0}},Kx=()=>new Dn({transparent:!0,depthWrite:!1,side:ln,blending:Ml,uniforms:{t:Te.time,tDet:{value:oa()}},vertexShader:"varying vec2 u; varying float k; void main(){ u=uv; k=modelMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float k; uniform float t; uniform sampler2D tDet; void main(){ float n=texture2D(tDet,vec2(u.x*.22+k,u.y*.16-t*.34)).b+texture2D(tDet,vec2(u.x*.5-k,u.y*.3-t*.6)).b*.5; vec2 p=vec2((u.x-.5)*2.,u.y); p.x+=(n-.75)*.9*u.y; float w=(1.-p.y)*.72*smoothstep(0.,.12,p.y); float f=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.,.3,p.y+n*.35); gl_FragColor=vec4(mix(vec3(2.6,.5,.06),vec3(4.5,2.4,.7),f*f)*f,1.); }"});var yr={r:.34,m:1},Ws={r:.55,m:.9},qe={steel:"#a9adb0",dark:"#4b4d50",wood:"#6a4a2e",leather:"#4a2f1d",ochre:"#b3772a",teal:"#21474a",linen:"#a89a7c",skin:"#b98a6c",bone:"#c9b99a"},MT,bT=()=>MT??=Ui(1.3,.42),Vp=new Map,po=(n,t)=>(Vp.has(n)||Vp.set(n,t()),Vp.get(n)),mo=(n,t)=>{let e=new Ee(n,bT());return e.castShadow=e.receiveShadow=!0,t.add(e),e},Wp=(n,t,e,i=qe.steel,s=0)=>{let r=Ae(t*.62,t,n,4);r.scale(1,1,.2),r.translate(0,e+n/2,0);let a=Ae(0,t*.62,t*3.2,4);return a.scale(1,1,.2),a.translate(0,e+n+t*1.6,0),[zt(r,i,{r:.26,m:1}),zt(a,i,{r:.26,m:1})]},ty={sword:()=>[Wp(.72,.029,.07),zt(ui([[-.11,.085,0],[0,.06,0],[.11,.085,0]],.011),qe.dark,yr),zt(Ae(.014,.016,.15,8),qe.leather,{p:[0,-.02,0]}),zt(Pn([[0,-.016],[.017,-.011],[.023,0],[.017,.011],[0,.016]],14),qe.dark,{...yr,p:[0,-.108,0]})],longsword:()=>[Wp(.94,.029,.08),zt(ui([[-.14,.07,0],[0,.07,0],[.14,.07,0]],.011),qe.dark,yr),zt(Ae(.014,.017,.27,8),"#2c1f18",{p:[0,-.07,0]}),zt(Fi(.023,2),qe.dark,{...yr,p:[0,-.22,0]})],spear:()=>[zt(Ae(.014,.016,2.3,8),qe.wood,{p:[0,.35,0]}),Wp(.2,.034,1.5),zt(Ae(.02,.024,.14,8),qe.dark,{...yr,p:[0,1.46,0]}),zt(Ae(.024,.024,.05,8),qe.ochre,{p:[0,1.36,0]})],axe:()=>{let n=new Fs;n.moveTo(0,.05),n.quadraticCurveTo(.1,.05,.17,.12),n.quadraticCurveTo(.2,-.02,.14,-.17),n.quadraticCurveTo(.09,-.06,0,-.05);let t=new rr(n,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1});return t.translate(.01,.58,-.006),[zt(Ae(.015,.018,.98,8),qe.wood,{p:[0,.17,0]}),zt(t,"#8b8d8f",{r:.38,m:1}),zt(Wt(.05,.09,.045),qe.dark,{...Ws,p:[0,.58,0]})]},sickle:()=>[zt(Ae(.014,.018,.26,7),"#5b4b35",{p:[0,.02,0]}),zt(ui([[0,.14,0],[.03,.32,0],[.14,.46,0],[.27,.47,0],[.35,.4,0]],.013,18,4).scale(1,1,.5),"#7c7f78",{r:.45,m:.9})],lance:()=>[zt(Ae(.015,.018,2.4,7),"#5b4b35",{p:[0,.4,0]}),[-.055,0,.055].map(n=>zt(ui([[0,1.5,0],[n,1.62,0],[n*1.15,1.9,0]],.009,8,5),"#6f746c",Ws)),zt(Ae(.022,.022,.16,7),"#8d7b4f",{p:[0,1.46,0]})],maul:()=>[zt(Ae(.02,.025,1.25,8),"#4a3c2c",{p:[0,.25,0]}),zt(ui([[-.27,.62,0],[-.2,.84,0],[0,.93,0],[.2,.84,0],[.27,.62,0]],.035,18,6),"#3e4243",{r:.7,m:.8}),zt(Fi(.075,1),"#3e4243",{r:.7,m:.8,p:[0,.9,0]})],mast:()=>[zt(Ge(Ae(.09,.12,3,9),.02,5),"#4d4032",{p:[0,.8,0]}),zt(Fx([[0,2.2],[.1,2.22],[.05,2.55],[.07,2.3],[0,2.7]],7),"#6a5a45"),[0,.35,.7].map(n=>zt(new zs(.115,.018,5,12),"#8a7a55",{q:[Math.PI/2],p:[0,1.5+n,0]})),[[.13,1.9],[-.12,2.1],[.1,1.4]].map(([n,t])=>zt(new sr(.04,.2,6),"#3b3d3d",{...Ws,q:[0,0,n>0?-1.57:1.57],p:[n*1.5,t,0]}))],bow:()=>[zt(ui([[0,.68,-.17],[0,.6,-.12],[0,.32,0],[0,0,.03],[0,-.32,0],[0,-.6,-.12],[0,-.68,-.17]],.013,28,6),"#7a5430",{r:.6}),zt(Ae(.018,.018,.14,8),qe.leather,{p:[0,0,.03]})],crossbow:()=>[zt(Wt(.045,.06,.72),qe.wood,{p:[0,0,.12]}),zt(ui([[-.36,.03,.28],[-.2,.03,.42],[0,.03,.45],[.2,.03,.42],[.36,.03,.28]],.014,20,6),qe.dark,yr),zt(ui([[-.06,0,.46],[-.05,-.02,.56],[.05,-.02,.56],[.06,0,.46]],.007),qe.dark,Ws),zt(Ae(.004,.004,.72,4),qe.linen,{q:[0,0,1.57],p:[0,.035,.27]})]},Qx=(n,t)=>[zt(new Hn(t*.8,t+.006,n,10).scale(1,1,.42).translate(0,.085+n/2,0),"#33231a",{r:.6}),zt(new Hn(t*.3,t*.86,.09,10).scale(1,1,.5).translate(0,.085+n+.02,0),qe.dark,yr),zt(new Hn(t+.009,t+.01,.05,10).scale(1,1,.48).translate(0,.11,0),qe.dark,yr),zt(new Hn(t+.009,t+.009,.018,10).scale(1,1,.48).translate(0,.28,0),qe.leather)],Xp={sword:()=>Qx(.78,.032),longsword:()=>Qx(1,.032)},ey={longsword:-.17,spear:.38,axe:-.24,lance:.38,maul:-.26,mast:-.35},jx=(n,t,e=12,i=16)=>{let s=new Rn(1,1,e,i),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=.5-r.getY(a),l=r.getX(a)*2,c=.28*(1-Math.max(0,(o-.3)/.7)**2.1)+.004,h=l*c;r.setXYZ(a,h,.32-o*.76+(1-o)**6*.025*(1-l*l),n-h*h*.95)}if(s.computeVertexNormals(),t){let a=s.index.array;for(let o=0;o<a.length;o+=3){let l=a[o];a[o]=a[o+1],a[o+1]=l}s.computeVertexNormals()}return s},wT=n=>{let t=n.attributes.position,e=n.attributes.color,i=new Bt("#7d6040"),s=new Bt,r=o=>{let l=Math.sin(o*127.1+3.7)*43758.5;return l-Math.floor(l)},a=Array.from({length:16},(o,l)=>{let c=(r(l)-.5)*2.2+(l%2?.7:-.7),h=(r(l+40)-.5)*.44,u=.26-r(l+80)*.5;return[h,u,Math.cos(c),Math.sin(c),.04+r(l+120)*.11]});for(let o=0;o<t.count;o++){let l=t.getX(o),c=t.getY(o),h=(.32-c)/.76,u=.28*(1-Math.max(0,(h-.3)/.7)**2.1),d=.5+.5*Math.sin(l*61+3*Math.sin(c*37))*Math.sin(c*53+2*Math.sin(l*29)),f=Math.min(u-Math.abs(l),c+.44,.345-c),g=Math.max(0,1-f/(.015+.035*d))*.8;for(let[y,p,m,v,_]of a){let M=(l-y)*m+(c-p)*v,S=Math.abs((c-p)*m-(l-y)*v);Math.abs(M)<_&&(g=Math.max(g,(1-S/.0075)*(1-Math.abs(M)/_)))}s.fromBufferAttribute(e,o).multiplyScalar((.72+.42*d)*(Math.abs((l+1.07)%.14-.07)<.004?.55:1)).lerp(i,Math.min(.85,Math.max(0,g))),e.setXYZ(o,s.r,s.g,s.b)}return n},qp=[-1,1].map(n=>Array.from({length:12},(t,e)=>{let i=e/11,s=n*.28*(1-Math.max(0,(i-.3)/.7)**2.1);return[s,.32-i*.76,.01-s*s*.95]})),ny={watch:()=>{let n=Pn([[.02,.1],[.055,.085],[.07,0],[.11,-.075],[.115,-.085]],14).scale(1,1,.18).translate(0,.06,.014);return[wT(zt(jx(.02,!1,72,96),qe.teal,{r:.7})),zt(jx(-.002,!0),qe.wood,{r:.85}),qp.map(t=>zt(ui(t,.009,22,6),qe.dark,Ws)),zt(ui([qp[0][0],[0,.345,.01],qp[1][0]],.009),qe.dark,Ws),zt(n,qe.ochre,{r:.5,m:.5}),[0,1].map(t=>zt(ui(Array.from({length:9},(e,i)=>[(i/4-1)*(.13-t*.035),-.11-t*.065+Math.sin(i*Math.PI/2)*.014,.02-((i/4-1)*.12)**2]),.0075,24,5),qe.ochre,{r:.6,m:.3})),zt(Wt(.07,.2,.012),qe.leather,{p:[0,0,-.03]})]},round:()=>[zt(Pn([[0,.05],[.1,.045],[.3,.01],[.32,-.01],[0,-.012]],22).rotateX(Math.PI/2),"#5a3a28",{r:.8}),zt(Fi(.07,2).scale(1,1,.7),qe.dark,{...Ws,p:[0,0,.05]}),zt(new zs(.31,.012,5,26),qe.dark,Ws)]},iy=[[[.14,.5,-.02],[-.05,.55,-.85]],[[.46,.2,-.12],[.75,.55,-.4]],[[-.28,.22,.12],[-.8,.5,-.35]],[[.3,.02,-.16],[-.08,.04,1]]],sy=[[[.05,.1,.52],[0,.3,1]],[[.1,.1,.55],[.25,.05,1]],[[.05,.1,.55],[-.25,.05,1]],[[.04,.1,.68],[0,.04,1]]],Yp=[[[-.05,-.28,.42],[-.1,-.65,.8]],[[-.3,-.02,.34],[-.95,-.15,.35]],[[.45,-.02,.26],[.95,-.15,.35]],[[.04,.08,.66],[0,.02,1]]],ry=[[[.26,.42,.34],[-1,.12,.15]],[[.32,0,.4],[.12,1,.12]],[[-.24,.02,.42],[-.1,1,.12]],[[.2,-.1,.4],[-.55,-.7,.45]]],ay=[[.25,-.14,.32],[-.12,.8,.62]],oy=[[.22,-.2,.22],[-.1,.3,1]],Xu=()=>je([zt(Ae(.005,.005,.74,5),"#8a6f48").rotateX(Math.PI/2).translate(0,0,.37),zt(new sr(.012,.05,5),qe.dark,Ws).rotateX(Math.PI/2).translate(0,0,.76),[0,2.1,4.2].map(n=>zt(Wt(.002,.03,.11),"#d8cfbd").translate(0,.018,.07).rotateZ(n))]);var Me=(n=0,t=0,e=0)=>new k(n,t,e),qs=Me(0,1,0),yo=Me(0,0,1),Ys=Me(1,0,0),gi="#4a3020",Xn="#2b1d14",go="#c0b292",Ti="#b4b7ba",Ql="#8e9194",si=(n,t=Xn)=>[["hose",n],["boots",t],["boots_cuff",t]],$l=(n,t=gi)=>[["hose",n],["shoes",t]],vr=[["belt",Xn],["belt_buckle","#a58a52"],["pouch",gi]],di=[["belt_wide",Xn],["belt_wide_buckle","#a58a52"],["pouch",gi]],ly=n=>[["gambeson",n],["gambeson_skirt",n]],Zl=(n,t)=>[["neck",n],["shirt",n,1],["tunic",t],["tunic_skirt",t]],Jl=n=>[["neck",n],["gambeson",n,1],["mail",Ql],["mail_skirt",Ql]],_r=n=>[["neck","#8a7d62"],["gambeson","#6c6049",1],["mail",Ql,1],["surcoat",n],["surcoat_skirt",n]],ua="#3a7274",Yu="#cbc8c4",$p={you0:{head:["male_adult_01"],wear:[...ly("#8f7c58"),...si("#3b352c"),...vr,["bracer",gi]],cloak:"#3a5c56"},you1:{head:["male_adult_01"],wear:[..._r(ua),...si("#3b352c"),...di,["bracer",gi]],cloak:"#3a5c56"},you2:{head:["male_adult_01"],wear:[..._r(ua),["plates","#5b2f22"],["pauldron",Ti],["vambrace",Ti],["elbow",Ti],["greaves",Ti],...si("#3b352c"),...di],cloak:"#3a5c56"},watchman:{head:["male_adult_11","male_adult_13","sports_male_02","male_adult_06"],wear:[..._r(ua),["plates","#22393a"],["pauldron",Ti],...si("#3d372d"),...di,["gloves",gi],["coif",Ql],["kettle",Ti]],cap:1},swordsman:{head:["sports_male_01","male_adult_02","male_adult_13","male_adult_11"],wear:[..._r(ua),["vambrace",Ti],...si("#3d372d"),...di,["gloves",gi],["coif",Ql],["nasal",Ti]],cap:1},captain:{head:["female_adult_02"],f:1,wear:[...Jl("#4b463c"),["cuirass","#9da1a4"],["pauldron",Ti],["vambrace",Ti],["elbow",Ti],["greaves",Ti],...si("#26292a"),...di,["gloves",gi]],cloak:"#7d4f1c"},wat:{head:["male_adult_06"],wear:[..._r(ua),...si("#3d372d"),...di,["bracer",gi]]},dunstan:{head:["male_adult_02"],wear:[...Jl("#6b5c40"),["vambrace",Ti],...si("#3b3329"),...di]},ines:{head:["female_adult_04"],f:1,wear:[..._r(ua),["bracer",gi],...si("#332f28"),...di]},folk:{head:["male_adult_03","male_adult_06","male_adult_02"],wear:[...Zl(go,"#8a7450"),...$l("#5a4e3c"),...vr]},folk2:{head:["female_adult_07","female_adult_01"],f:1,wear:[["neck",go],["shirt",go,1],["gown","#7a5244"],["gown_skirt","#7a5244"],["shoes",gi],...vr,["cap","#b3a78c"]],cap:1},folk3:{head:["male_adult_13","male_adult_03"],wear:[...Zl("#b0a382","#66704e"),...$l("#40382d"),...vr,["straw","#a98d52"]],cap:1},smith:{head:["business_male_07"],tint:"#d2c6ba",fat:1.12,wear:[["neck","#a89c80"],["shirt","#8d8068"],["shirt_skirt","#8d8068"],...$l("#3a332a"),...vr,["apron","#3d281a"],["apron_skirt","#3d281a"]]},elder:{head:["female_adult_01"],skin:"old1",f:1,tint:"#efe3da",wear:[["neck",go],["shirt",go,1],["gown","#7d4338"],["gown_skirt","#7d4338"],["shoes",Xn],...vr,["hood","#8f826c"]],cap:1},trader:{head:["male_adult_05"],fat:1.1,wear:[...Zl(go,"#43607f"),...si("#40382e"),...di,["mantle","#36506e"]]},cutthroat:{head:["delivery_male_01","male_adult_05","sports_male_02"],wear:[...Zl("#7d6f55","#68523a"),["bracer",Xn],...$l("#332c25",Xn),...di,["hood","#4f3f30"]],cap:1},rider:{head:["sports_male_02","male_adult_05"],wear:[..._r("#5a3324"),["bracer",Xn],...si("#2c2823",Xn),...di,["hood","#3b2c22"]],cap:1},deserter:{head:["male_adult_13","sports_male_01","delivery_male_01"],wear:[...Jl("#54493a"),["bracer",Xn],...si("#332e28"),...di,["coif","#77756e"],["kettle","#85827a"]],cap:1},poacher:{head:["male_adult_11","male_adult_02"],wear:[...Zl("#776b4c","#566138"),["bracer",gi],...si("#383023",gi),...vr,["hood","#4a5531"]],cap:1},annick:{head:["female_adult_15"],f:1,wear:[...Jl("#4e2a20"),["plates","#4a1d17"],["pauldron","#8a8782"],["vambrace","#8a8782"],...si("#2a2320"),...di,["gloves",Xn]],cloak:"#48201a"},ebb:{head:["female_adult_07"],skin:"old2",f:1,tint:"#d6d0bc",wear:[...Jl("#4a4a36"),["plates","#3a4438"],["rushcape","#85794c"],["vambrace","#4f5a5c"],...si("#2f2d22"),...di,["hood","#6a6240"]],cap:1,cloak:"#3d4534"},captive:{head:["sports_male_02"],tint:Yu,wear:[["shirt","#8c8266"],["hose_full","#3e3a29"],["shoes","#3a3320"]]},archer:{head:["male_adult_03","male_adult_05","sports_male_01"],wear:[..._r(ua),...si("#4a4030"),...di,["bracer",gi],["coif","#6a5a40"]],cap:1},militia:{head:["male_adult_06","male_adult_03","male_adult_13"],wear:[...ly("#8a7a58"),...$l("#4b4234"),...vr,["kettle","#77787a"]],cap:1},scout:{head:["sports_male_02"],tint:Yu,wear:[["shirt","#736a46"],["hose_full","#3e3a29"],["shoes","#3a3320"],["rushes","#8d8152"],["rushcape","#85794c"],["belt",Xn],["reedmask","#9a8c58"],["reedband",Xn]],cap:1},gleaner:{head:["male_adult_13"],tint:Yu,wear:[["shirt","#645a42",1],["tunic","#57513a"],["hose_full","#36322a"],["shoes","#33301f"],["rushes","#756b45"],["rushcape","#6d6442"],["belt_wide",Xn],["reedmask","#82764b"],["reedband",Xn]],cap:1},lancer:{head:["sports_male_01"],tint:Yu,wear:[["gambeson","#39402f"],["gambeson_skirt","#39402f"],["hose","#33322a"],["boots","#2c2b20"],["bracer","#34402f"],["rushcape","#6d6442"],["belt_wide",Xn],["reedmask","#82764b"],["reedband","#34402f"]],cap:1},shellback:{head:["business_male_07"],tint:"#b4b0ab",fat:1.18,wear:[["gambeson","#2b3138"],["gambeson_skirt","#2b3138"],["hose","#2c2d2a"],["boots","#1f2120"],["shells","#4c5a68"],["shellhelm","#4c5a68"],["vambrace","#4f5a5c"],["greaves","#4f5a5c"],["belt_wide",Xn]],cap:1},hulk:{head:["business_male_07"],tint:"#a39e98",fat:1.32,wear:[["shirt","#3d3a30"],["hose_full","#35332d"],["boots","#27251f"],["rushes","#5f573a"],["rushcape","#5a5338"],["belt_wide",Xn],["bracer","#2e2b22"],["gloves","#3a382d"],["shells","#57564a"],["reedmask","#5f573a"]],cap:1}},TT={"Wat Pellow":"wat","Ines Carrow":"ines","Dunstan Hale":"dunstan"},ET={sit:"m_sit_table_idle_neutral_01",work:"m_work_table",crouch:"m_crouch_idle",talk:"m_gestic_talk_neutral_01",listen:"m_gestic_listen_neutral_01"},Ve,Ju,xo,uy,fa,vo=new Map,Zp=new Map;function dy(){let n=mi.sports_male_01.h.bones;Ve=new uo(n),Ju=Px(Ve);let t=Ve.ix,e=new la(Ve),i=Me(),s=(r,a)=>(Hu(e,r,a,1,i),e.wp[0].copy(i),e.wq[0].copy(e.lq[0]),e.fk(0),e.wp[t.LFoot].z-e.wp[0].z);xo={};for(let[r,a]of Object.entries({walk:"m_walk_neutral",run:"m_run_neutral",sprint:"m_run_fast_01",slow:"m_walk_slow_01",fwalk:"f_walk_neutral",frun:"f_run_neutral"})){let o=Ju[a],l=-9,c=0;for(let h=0;h<40;h++){let u=s(o,h/40);u>l&&(l=u,c=h/40)}xo[r]={c:o,off:c,len:o.t[(o.n-1)*3+2]-o.t[2]}}uy=["R","L"].map(r=>{let a=t[r+"Hand"],o=Ve.wp,l=Ve.wq[a].clone().invert(),c=o[t[r+"Finger2"]].clone().sub(o[a]).normalize(),h=o[t[r+"Finger1"]].clone().sub(o[t[r+"Finger4"]]),u=Me();h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(h,c).multiplyScalar(r==="R"?-1:1);let d=Me().crossVectors(c,u).normalize(),f=new on().setFromRotationMatrix(new ne().makeBasis(Me().crossVectors(h,c),h,c)),g=c.clone().multiplyScalar(.085).addScaledVector(u,.028).applyQuaternion(l);return{h:a,inv:f.premultiply(l).invert(),off:g,fingers:[1,2,3,4].flatMap(y=>["","1","2"].map((p,m)=>{let v=t[r+"Finger"+y+p];return{i:v,a:d.clone().applyQuaternion(Ve.wq[v].clone().invert()),g:[1.05,1.35,.75][m],r:[.22,.3,.2][m]}})),thumb:["0","01","02"].map((y,p)=>{let m=t[r+"Finger"+y];return{i:m,a:d.clone().applyQuaternion(Ve.wq[m].clone().invert()),g:[.35,.45,.5][p],r:.1}})}}),fa={cloth:Up(),fp:Up({userData:{fp:{value:1}}})},fa.fp.customProgramCacheKey=()=>"cloth"}var AT=Me(0,.11,.018);function ST(n,t){let e=n.attributes.position,i=Me().copy(t).add(AT);for(let s=0;s<e.count;s++){let r=e.getX(s)-i.x,a=e.getY(s)-i.y,o=e.getZ(s)-i.z;if(a<-.02&&o>-.03||o>.05&&a<.055)continue;let l=Math.hypot(r/.083,a/.108,o/.102);l>1&&e.setXYZ(s,i.x+r/l,i.y+a/l,i.z+o/l)}return n}function Jp(n,t,e){let i=n+t+(e?"^":"");if(!vo.has(i)){let s=mi[n],r=s.h[t],a=r?xr(s,r):null;vo.set(i,a&&e&&t==="head"?ST(a,fy(n).wp[Ve.ix.Head]):a)}return vo.get(i)}var fy=n=>(Zp.has(n)||Zp.set(n,new uo(mi[n].h.bones)),Zp.get(n)),RT=()=>new Set(Ve.name.map((n,t)=>/UpperArm|Forearm|Hand|Finger/.test(n)?t:-1));function Kp(n,t,e){let i=n+e;if(vo.has(i))return vo.get(i);let s=mi.garb,r=RT(),a=[],o=0,l=0;for(let[S,w,x]of t.wear){let E=s.h.g[S],b=E[e],T={p:s.arr(b.p),n:s.arr(b.n),u:s.arr(b.u),j:s.arr(b.j),w:s.arr(b.w),i:s.arr(b.i)},C=new Bt(w);if(x){let I=N=>{let F=0;for(let V=0;V<4;V++)r.has(T.j[N*4+V])&&(F+=T.w[N*4+V]);return F>150},P=[];for(let N=0;N<T.i.length;N+=3)(I(T.i[N])||I(T.i[N+1])||I(T.i[N+2]))&&P.push(T.i[N],T.i[N+1],T.i[N+2]);T.i=P}a.push([T,C,E]),o+=T.p.length/3,l+=T.i.length}let c=new Float32Array(o*3),h=new Int8Array(o*4),u=new Float32Array(o*2),d=new Uint8Array(o*4),f=new Uint8Array(o*4),g=new Uint8Array(o*4),y=new Float32Array(o),p=new Uint32Array(l),m=0,v=0;for(let[S,w,x]of a){let E=S.p.length/3;c.set(S.p,m*3),h.set(S.n,m*4),u.set(S.u,m*2),d.set(S.j,m*4),f.set(S.w,m*4);for(let b=0;b<E;b++)g[(m+b)*4]=w.r*255,g[(m+b)*4+1]=w.g*255,g[(m+b)*4+2]=w.b*255,g[(m+b)*4+3]=(x.metal||(x.layer===3?.9:0))*255,y[m+b]=x.layer;for(let b of S.i)p[v++]=b+m;m+=E}let _=new ke,M=(S,w,x,E)=>_.setAttribute(S,new fe(w,x,E));return M("position",c,3),M("normal",h,4,!0),M("uv",u,2),M("skinIndex",d,4),M("skinWeight",f,4,!0),M("tint",g,4,!0),M("layer",y,1),_.setIndex(new fe(p,1)),vo.set(i,_),_}var Qp=new Map,CT=(n,t="#fff",e=n)=>{let i=n+t+e;return Qp.has(i)||Qp.set(i,[Fp(e,e+"_n",t),Wn[n+"_h"]?Dx(n+"_h",t):null]),Qp.get(i)},jp=new Map,IT=(n,t="#fff")=>{let e=n+t;return jp.has(e)||jp.set(e,Fp(n?"hand_f":"hand_m",(n?"hand_f":"hand_m")+"_n",t)),jp.get(e)},yn=15,Mr=15,nm=class{constructor(t,e){let i=this.geo=new ke,s=yn*Mr,r=[],a=new Bt(t),o=new Float32Array(s*4),l=new Float32Array(s).fill(1),c=new Float32Array(s*2);this.pos=new Float32Array(s*3),this.p=Array.from({length:s},()=>Me()),this.o=this.p.map(()=>Me()),this.rest=this.p.map(()=>Me());for(let u=0;u<Mr;u++)for(let d=0;d<yn;d++){let f=u*yn+d,g=(d/(yn-1)-.5)*3.5,y=u/(Mr-1),p=Math.cos(d*2.1)*.018*y;this.rest[f].set(Math.sin(g)*(.15+y*.22+p),1.475-y*1.14-.03*Math.abs(Math.sin(g))*(1-y),-.03-Math.cos(g)*(.115+y*.17+p)),o.set([a.r,a.g,a.b,0],f*4),c[f*2]=g*.3,c[f*2+1]=-y*1.14,d<yn-1&&u<Mr-1&&r.push(f,f+yn,f+1,f+1,f+yn,f+yn+1)}i.setAttribute("position",new fe(this.pos,3)),i.setAttribute("tint",new fe(o,4)),i.setAttribute("layer",new fe(l,1)),i.setAttribute("uv",new fe(c,2)),i.setIndex(r),this.links=[];let h=(u,d)=>this.links.push([u,d,this.rest[u].distanceTo(this.rest[d])]);for(let u=0;u<Mr;u++)for(let d=0;d<yn;d++){let f=u*yn+d;u<Mr-1&&h(f,f+yn),d<yn-1&&h(f,f+1),d<yn-1&&u<Mr-1&&(h(f,f+yn+1),h(f+1,f+yn)),u<Mr-2&&h(f,f+2*yn)}this.m=new Ee(i,fa.cloth),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,e.add(this.m),this.on=!1,this.iv=new ne,this.cap=Array.from({length:9},()=>[Me(),Me(),0])}update(t,e,i,s,r,a){e.updateMatrix();let o=e.matrix,l=Ve.ix,c=l.Spine2,h=pa.copy(Ve.wq[c]).invert().premultiply(t.wq[c]),u=e.scale.y,d=(v,_,M,S)=>{this.cap[v][0].copy(_).applyMatrix4(o),this.cap[v][1].copy(M).applyMatrix4(o),this.cap[v][2]=S*u},f=t.wp,g=wr.set(0,-.02,-.018);d(0,Ye.copy(f[l.Spine1]).add(g),Ms.copy(f[c]).add(g),.175),d(1,Ye.copy(f[0]).add(g),Ms.copy(f[l.Spine1]).add(g),.165),d(2,f[l.LThigh],f[l.LCalf],.115),d(3,f[l.RThigh],f[l.RCalf],.115),d(4,f[l.LCalf],f[l.LFoot],.09),d(5,f[l.RCalf],f[l.RFoot],.09),d(6,f[l.LUpperArm],f[l.LForearm],.085),d(7,f[l.RUpperArm],f[l.RForearm],.085),d(8,f[l.LUpperArm],f[l.RUpperArm],.1);let y=(v,_)=>_.copy(this.rest[v]).sub(Ve.wp[c]).applyQuaternion(h).add(f[c]).applyMatrix4(o);(!this.on||this.p[0].distanceToSquared(y(0,Ye))>4)&&(this.p.forEach((v,_)=>{y(_,v),this.o[_].copy(v)}),this.on=!0);let p=Math.min(3,Math.max(1,Math.round(i*60))),m=Math.min(i,.05)/p;for(let v=0;v<p;v++){for(let _=yn;_<this.p.length;_++){let M=this.p[_],S=this.o[_];Ye.copy(M).sub(S).multiplyScalar(.965),S.copy(M),M.add(Ye),M.y-=9.8*m*m;let w=(.5+.5*Math.sin(s*1.3+M.x*.7+M.z))*r*1.6*m*m;M.x+=w,M.z+=w*.5}for(let _=0;_<yn;_++){let M=(v+1)/p;y(_,Ye),this.p[_].lerp(Ye,M),this.o[_].copy(this.p[_])}for(let _=0;_<5;_++){for(let[M,S,w]of this.links){let x=this.p[M],E=this.p[S];Ye.copy(E).sub(x);let b=Ye.length(),T=(b-w*u)/(b||1);M<yn&&S<yn||(M<yn?E.addScaledVector(Ye,-T):(x.addScaledVector(Ye,T*.5),E.addScaledVector(Ye,-T*.5)))}for(let M=yn;M<this.p.length;M++){let S=this.p[M];for(let[w,x,E]of this.cap){Ye.copy(x).sub(w);let b=qt(Ms.copy(S).sub(w).dot(Ye)/Ye.lengthSq());Ms.copy(w).addScaledVector(Ye,b),Ye.copy(S).sub(Ms);let T=Ye.length();T<E&&S.addScaledVector(Ye,(E-T)/(T||1))}S.y<e.position.y+.03&&!a&&(S.y=e.position.y+.03)}}}this.iv.copy(o).invert();for(let v=0;v<this.p.length;v++)Ye.copy(this.p[v]).applyMatrix4(this.iv).toArray(this.pos,v*3);this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals()}},pa=new on,da=new on,Kl=new on,$s=new jn,cy=new ne,qn=Me(),Xs=Me(),tm=Me(),wr=Me(),Ye=Me(),Ms=Me(),PT=Me(),LT=Me(),$u=Me(),Zu=Me(),em=Me(),DT={captain:["angry",.4],folk:["smile",.7],captive:["worry",1],thanks:["smile",1],trader:["smile",.8],ebb:["angry",.8],toll:["angry",.7],keeper:["worry",.6],annick:["worry",.5]},ri=(n,t)=>pa.setFromAxisAngle(n,t),br=(n,t)=>1-Math.exp(-n*t),jl=class{constructor(t,e=0){let i=t.you?"you"+e:TT[t.name]??t.look??(t.role==="folk"?["folk","folk2","folk3"][t.id%3]:t.role==="thanks"?"folk2":$p[t.role]?t.role:$p[t.kind]?t.kind:"folk"),s=$p[i],r=s.head[t.id%s.head.length],a=fy(r);this.key=i,this.L=s,this.f=s.f,this.g=new pi;let o=this.k=s.fat??1,l=Ve.ix,c=this.r=new la(Ve);if(this.g.scale.setScalar(t.size*(s.f?.94:.985+t.id%5*.008)),s.f)for(let g of["L","R"])c.lp[l[g+"UpperArm"]].multiplyScalar(.86),c.lp[l[g+"Thigh"]].multiplyScalar(1.04);let h=Ve.name.map((g,y)=>{let p=s.f?/UpperArm|Forearm/.test(g)?.87:/Spine2|Clavicle/.test(g)?.9:/Spine1/.test(g)?.88:/Spine/.test(g)||/Calf|Foot/.test(g)?.93:1:/Spine|Pelvis/.test(g)?o:/Arm|Forearm|Thigh|Calf|Clavicle/.test(g)?1+(o-1)*.8:1;return Me(1,p,p)}),u=new fo(c,Ve,h),d=new fo(c,a),f=CT(r,s.tint,s.skin);this.body=ca(Kp(i,s,"a"),fa.cloth,u,this.g),this.key=i,this.head=ca(Jp(r,"head",s.cap),f[0],d,this.g),this.hair=f[1]&&!s.cap?ca(Jp(r,"hair"),f[1],d,this.g):null,this.hair&&(this.hair.receiveShadow=!1),s.wear.some(g=>g[0]==="gloves")||(this.palms=ca(Jp(r,"hands"),IT(s.f,s.tint),d,this.g)),s.cloak&&(this.cloak=new nm(s.cloak,this.g),this.mantle=ca(Kp(i+"+",{wear:[["mantle",s.cloak]]},"a"),fa.cloth,u,this.g)),this.w=null,this.ph=Math.random(),this.hand=Me(-.25,-.1,.3),this.dir=Me(0,.5,.8),this.lh=Me(.25,-.3,.2),this.lean=this.twist=this.cr=this.look=this.sl=0,this.calm=5,this.lv=Me(),this.aw=[0,0],this.hy=0,this.clip=null,this.ct=Math.random()*9,this.from=c.lq.map(g=>g.clone()),this.fromW=0,this.blink=1+Math.random()*4,this.ph0=Math.random(),this.mood={angry:0,pain:0,smile:0,worry:0,bare:0},this.lod="a",this.hips=0,this.fdir=[Me(0,0,1),Me(0,0,1)],this.tp=[Me(),Me()],this.eye=1.68,this.gy=[0,0]}arm(t){let e=t.w,i=t.shield&&t.w==="sword"?t.side==="outlaw"?"round":"watch":null;if(!(this.w===e&&this.sk===i)){this.w=e,this.sk=i,this.wm&&this.g.remove(this.wm),this.sm&&this.g.remove(this.sm),this.sh&&this.g.remove(this.sh),this.sh=Xp[e]&&!t.k.meek?mo(po("h"+e,()=>je(Xp[e]())),this.g):null,this.wm=t.k.meek?null:mo(po("w"+e,()=>je(ty[e]())),this.g),this.sm=i?mo(po("s"+i,()=>je(ny[i]())),this.g):null,e==="bow"&&(this.str??=[0,1].map(()=>mo(po("str",()=>zt(Ae(.003,.003,1,4),qe.linen).translate(0,.5,0)),this.g)),this.arrow??=mo(po("arrow",()=>Xu()),this.g));for(let s of this.str??[])s.visible=e==="bow";this.arrow&&(this.arrow.visible=!1)}}play(t){this.clip!==t&&(this.clip=t,this.ct=t.includes("idle")?Math.random()*Ju[t].len:0,this.from.forEach((e,i)=>e.copy(this.r.lq[i])),this.fromW=1)}update(t,e,i={}){this.arm(t);let s=t.act,r=s?.k,a=this.g,o=t.w,l=o==="bow"||o==="crossbow",c=r==="dead",h=this.r,{wp:u,wq:d,lq:f}=h,g=Ve.ix,y=a.scale.y,p=1+(this.k-1)*.8;a.position.set(t.x,t.y,t.z),a.rotation.set(0,t.yaw,0);let m=Math.cos(t.yaw),v=Math.sin(t.yaw),_=this.px??t.x,M=this.pz??t.z;this.px=t.x,this.pz=t.z;let S=(t.x-_)/e,w=(t.z-M)/e,x=Math.abs(S)+Math.abs(w)>30;this.lv.lerp(qn.set(x||t.mount||c?0:(S*m-w*v)/y,0,x||t.mount||c?0:(S*v+w*m)/y),br(e,12));let E=this.lv.length();this.cr+=((t.crouch?1:0)-this.cr)*Math.min(1,e*8),i.fighting||r||t.guard?this.calm=0:this.calm+=e;let b=this.calm>2.5&&!c,T=this.cr,C=i.far>16?"b":"a";if(C!==this.lod&&(this.lod=C,this.body.geometry=Kp(this.key,this.L,C)),this.body.material=i.fp?fa.fp:fa.cloth,this.skipT>0&&i.far>45){this.skipT-=e;return}this.skipT=.05;let I=this.f?{walk:xo.fwalk,run:xo.frun,sprint:xo.sprint}:xo,P=le(.05,.7,E),N=le(1.9,3.1,E),F=le(4,5.6,E),V=i.talk?i.talk===2?"m_gestic_listen_neutral_01":this.f?"f_gestic_talk_neutral_01":"m_gestic_talk_neutral_01":t.pose?ET[t.pose]:t.role==="smith"?"m_work_table":t.named||t.role==="patrol"?["m_idle_neutral_02","m_idle_waiting_01",this.f?"f_idle_breathe_01":"m_idle_breathe_01","m_idle_look_around_01","m_idle_waiting_01"][t.id%5]:this.f?"f_idle_breathe_01":"m_idle_breathe_01";this.play(r==="heal"?"m_drink_idle":b&&!t.mount?V:"m_idle_breathe_01"),this.ct+=e;let O=Ju[this.clip];if(Zu.set(0,.9,0),P<1&&(Hu(h,O,this.ct/O.len,1,Zu),this.fromW>0)){this.fromW-=e/.35;let gt=le(0,1,this.fromW);for(let at=0;at<f.length;at++)f[at].slerp(this.from[at],gt)}if(P>0){let gt=ye(ye(I.walk.len,I.run.len,N),I.sprint.len,F)*(E<1.1?.6+.4*E/1.1:1)*(1-.25*T),at=this.lv.z<-.25*E-.05;this.ph+=(at?-1:1)*E/gt*e;let me=(Ht,Zt)=>Zt>0&&Hu(h,Ht.c,this.ph+Ht.off,Zt,Zu);me(I.walk,P),me(I.run,N*P),me(I.sprint,F*P)}let Z=E>.25?Math.atan2(this.lv.x,this.lv.z):0;Math.abs(Z)>1.75&&(Z-=Math.sign(Z)*Math.PI),this.hips+=(qt(Z,-1.2,1.2)*P-this.hips)*br(e,9);let q=t.mount&&t.ay!==void 0?qt(Math.atan2(Math.sin(t.ay-t.yaw),Math.cos(t.ay-t.yaw)),-1.9,1.9):0,D=t.mount&&!c&&(r||t.guard||i.aim||this.armT>0);this.armT=r||t.guard?1.1:Math.max(0,(this.armT??0)-e);let z=b||t.mount||c?0:1-le(.1,1.6,E),W=T*.34+z*.05,ht=0,G=T*.5+N*.03,K=0,et=o==="spear"||o==="lance"?oy:ay,lt=13,st=s?s.t:0;if(r==="wind")et=iy[s.dir],ht=[0,-.55,.6,-.5][s.dir],G-=s.dir===0?.12:0;else if(r==="strike"){let gt=s.t;et=gt<.115?sy[s.dir]:Yp[s.dir],lt=gt<.115?26:22,ht=gt<.115?[0,.1,-.1,.35][s.dir]:[0,.6,-.5,.4][s.dir],G+=[.3,.12,.12,.22][s.dir]}else r==="rec"?(et=s.t<.12&&!l?Yp[s.dir]:et,lt=9):t.guard?(et=ry[t.gdir],lt=22,G+=.06):r==="stag"?(et=[[.42,-.1,.05],[.6,.6,-.3]],G-=.3*Math.sin(Math.min(1,st/.2)*Math.PI*.5),K=.12,lt=20):r==="dodge"&&(G+=.25);l&&(r==="draw"||i.aim)&&(ht=o==="bow"?-.95:-.25),D&&(ht=ht*.6+q*.85),this.twist+=(ht-this.twist)*br(e,18),this.lean+=(G-this.lean)*br(e,12);let xt=br(e,lt);this.hand.lerp(qn.set(-et[0][0],et[0][1],et[0][2]),xt),this.dir.lerp(qn.set(-et[1][0],et[1][1],et[1][2]).normalize(),xt),this.dir.lengthSq()<.05&&(this.dir.z+=.3);let Ut=0;c&&(Ut=qt(s.t/.8),this.fall??=Math.random()<.5?1:-1);let Tt=c?Math.sin(Math.min(1,Ut*1.6)*Math.PI)*.32:0,Rt=this.gy,Ot=i.ground&&!t.mount&&!c&&i.far<30;for(let gt=0;gt<2;gt++){let at=u[gt?g.LFoot:g.RFoot],me=Ot?qt(i.ground(t.x+(at.x*m+at.z*v)*y,t.z+(-at.x*v+at.z*m)*y)-t.y,-.4,.4)/y:0;Rt[gt]+=(me-Rt[gt])*br(e,16)}let rt=Math.min(0,Rt[0],Rt[1]);u[0].copy(Zu),u[0].y-=0,d[0].copy(f[0]),t.mount||(u[0].applyAxisAngle(qs,this.hips),d[0].premultiply(ri(qs,this.hips))),h.fk(0);let yt=this.tp,pt=[da.copy(d[g.RFoot]),Kl.copy(d[g.LFoot])];for(let gt=0;gt<2;gt++){let at=gt?1:-1,me=yt[gt].copy(u[gt?g.LFoot:g.RFoot]);me.y+=Rt[gt],z>0&&(me.x=ye(me.x,at*.15*p,z),me.z=ye(me.z,gt?.2:-.17,z),pt[gt].premultiply(ri(qs,at*z*(gt?.1:.45)))),(this.f||p>1)&&(me.x*=this.f?.95:p)}t.mount?(u[0].set(0,.9,0),d[0].copy(f[0]),d[0].premultiply(ri(Ys,-.12)),h.fk(0)):(u[0].y+=rt-W-Tt,u[0].z-=T*.12,z&&d[0].premultiply(ri(qs,-.28*z*(l?1.5:1))),d[0].premultiply(ri(Ys,this.lean*.25)),h.fk(0));let Ft=this.hips-.28*z*(l?1.5:1),bt=t.mount?.12:this.lean*.375;for(let gt of[g.Spine1,g.Spine2])$s.set(bt,(this.twist-Ft)*.5,K*.3,"YXZ"),h.turn(gt,pa.setFromEuler($s));this.look+=((i.look??0)-this.look)*Math.min(1,e*6);let Kt=i.pitch??0;if($s.set(-this.lean*.7-Kt*.6+(r==="stag"?-.25:0)+(c?.3*Ut*this.fall:0),this.look-(l&&this.twist<-.5?0:this.twist*.5),0,"YXZ"),h.turn(g.Head,pa.setFromEuler($s)),i.gaze&&this.gazeAt(h,i.gaze),this.facing(h,e,i,c,t,r),this.eye=(u[g.Head].y+.105)*y,t.mount||z>0||T>.01||Ot||c||this.lean>.02)for(let gt=0;gt<2;gt++){let at=gt?"L":"R",me=gt?1:-1,Ht=yt[gt],Zt=g[at+"Foot"];t.mount&&(Ht.set(me*.335,.9-.57,.05),pt[gt].copy(Ve.wq[Zt]).premultiply(ri(Ys,-.12))),wr.copy(u[g[at+"Calf"]]).sub(u[g[at+"Thigh"]]),$u.set(t.mount?me*.55:me*(.12+T*.25),0,1),t.mount||$u.applyAxisAngle(qs,this.hips*.8),h.limb(g[at+"Thigh"],g[at+"Calf"],Zt,Ht,$u),d[Zt].copy(pt[gt]),h.fk(Zt)}let Dt=PT.set(K*.3,ye(1.31,1.3,z)-W-Tt+rt-(this.lean>0?this.lean*.05:0),Math.sin(this.lean)*.3),$t=[LT,$u.set(0,0,0)],se=[null,null],Pe=[1,1],B=r==="draw"?s.p??0:0;if(t.mount&&(Dt.y=1.32),t.mount&&!D)$t[0].set(-.07,1.1,.4),$t[1].set(.07,1.12,.42),se[0]=em.set(.3,.9,.5).normalize(),se[1]=Ms.set(-.3,.9,.5).normalize();else if(t.k.meek||b||c||r==="heal")Pe=[0,0];else if(r==="hone")$t[0].set(-.1,Dt.y-.18,.34),$t[1].set(.12,Dt.y-.12,.36+Math.sin(st*14)*.12),this.dir.set(.9,.2,.5).normalize(),se[0]=this.dir;else if(o==="bow"){let gt=r==="draw"||i.aim&&r!=="rec",at=Dt.y+.2;if(gt){let me=i.fp?.085:0;$t[1].set(.03+me,at+Math.sin(Kt)*.5,.6*Math.cos(Kt)),$t[0].set(-.06+me,at+.03-Math.sin(Kt)*B*.3,.5-B*.42)}else $t[1].set(.28,Dt.y-.25,.28),Pe[0]=0;se[1]=Ms.set(0,1,0).applyEuler($s.set(-Kt*(gt?1:0),0,gt?.12:.5))}else if(o==="crossbow"){let gt=r==="draw"||i.aim,at=gt?Dt.y+.14:Dt.y-.2;$t[0].set(-.1,at,.2),$t[1].set(0,at+Math.sin(Kt)*.3,.5),r==="reload"&&($t[0].set(-.08,Dt.y-.2,.2+Math.abs(Math.sin(st*2.4))*.25),$t[1].set(.04,Dt.y-.25,.42)),se[0]=em.set(0,.9,.45).normalize()}else{$t[0].set(this.hand.x*p,Dt.y+this.hand.y,this.hand.z+Dt.z*.6),se[0]=this.dir;let gt=ey[o];gt!==void 0?($t[1].copy($t[0]).addScaledVector(this.dir,gt),se[1]=this.dir):this.sm?(this.lh.lerp(t.guard?qn.set([.04,-.1,.24,.1][t.gdir],[.3,.08,.08,-.1][t.gdir],.42):qn.set(.27,-.02,.27),br(e,16)),$t[1].set(this.lh.x+(i.fp?.1:0),Dt.y+this.lh.y-(i.fp?.26:0),this.lh.z+Dt.z*.5)):$t[1].set(.26,Dt.y-.18,.26)}if(D){let gt=o!=="bow"&&o!=="crossbow";for(let at=0;at<2;at++){if(at&&gt&&!(t.guard&&this.sm)){$t[1].set(.07,1.12,.42),se[1]=Ms.set(-.3,.9,.5).normalize();continue}$t[at].applyAxisAngle(qs,q),se[at]&&(se[at]=(at?Ms:em).copy(se[at]).applyAxisAngle(qs,q))}gt&&(this.rd=(this.rd??=Me()).copy(this.dir).applyAxisAngle(qs,q))}let an=this.hp??=[Me(),Me()];for(let gt=0;gt<2;gt++){let at=gt?"L":"R",me=gt?1:-1,Ht=uy[gt],Zt=g[at+"UpperArm"],L=g[at+"Forearm"],A=Ht.h;this.aw[gt]+=(Pe[gt]-this.aw[gt])*br(e,r==="strike"||r==="wind"?24:9);let X=this.aw[gt],ut=an[gt].copy($t[gt]),ot=X>.3||gt===0&&r==="heal";if(X>.01){let ct=this.qa??=[0,1,2].map(()=>new on),wt=[Zt,L,A];wt.forEach((kt,U)=>ct[U].copy(d[kt]));let nt=wr.set(me*.55,-.8,-.4),tt=se[gt],Mt=this.fdir[gt];for(let kt=0;kt<2;kt++)Ye.copy(ut),tt?(qn.copy(tt).normalize(),Xs.copy(Mt).addScaledVector(qn,-Mt.dot(qn)),Xs.lengthSq()<.02&&Xs.copy(yo).addScaledVector(qn,-qn.z),Xs.normalize(),tm.crossVectors(qn,Xs),d[A].setFromRotationMatrix(cy.makeBasis(tm,qn,Xs)).multiply(Ht.inv),Ye.sub(hy.copy(Ht.off).applyQuaternion(d[A])),da.copy(d[A])):Ye.addScaledVector(Mt,-.07),h.limb(Zt,L,A,Ye,nt),Mt.copy(u[A]).sub(u[L]).normalize();if(tt&&(d[A].copy(da),h.fk(A)),X<.99){let kt=le(0,1,X);wt.forEach((U,Q)=>{d[U].slerpQuaternions(ct[Q],Kl.copy(d[U]),kt),h.fk(U)})}}for(let ct of Ht.fingers)d[ct.i].multiplyQuaternions(d[Ve.par[ct.i]],Ve.lq[ct.i]).multiply(ri(ct.a,ot?ct.g:ct.r)),u[ct.i].copy(h.lp[ct.i]).applyQuaternion(d[Ve.par[ct.i]]).add(u[Ve.par[ct.i]]);for(let ct of Ht.thumb)d[ct.i].multiplyQuaternions(d[Ve.par[ct.i]],Ve.lq[ct.i]).multiply(ri(ct.a,ot?ct.g:ct.r)),u[ct.i].copy(h.lp[ct.i]).applyQuaternion(d[Ve.par[ct.i]]).add(u[Ve.par[ct.i]]);an[gt].copy(Ht.off).applyQuaternion(d[A]).add(u[A])}if(this.hold(t,i,{stow:b||t.mount&&!D,k:r,w:o,hp:an,chest:Dt,pitch:Kt,draw:B,dead:c,act:s,rel:D?q:0}),t.mount&&(a.position.y=t.y+(i.seat??1.45)-.9*y+.02),c){let gt=Ut*Ut*(3-2*Ut);a.rotateX(-gt*1.5*this.fall),a.position.y=t.y+gt*.14*y-Math.max(0,s.t-82)*.1}let pe=!!i.fp;this.head.visible=!pe,this.hair&&(this.hair.visible=!pe),this.mantle&&(this.mantle.visible=!pe),this.cloak&&(this.cloak.m.visible=!pe,!pe&&i.far<40&&this.cloak.update(h,a,e,i.t,.6,t.mount))}gazeAt(t,e){let i=Ve.ix,s=this.g,r=-s.rotation.y,a=e.x-s.position.x,o=e.z-s.position.z,l=wr.set(a*Math.cos(r)+o*Math.sin(r),e.y-s.position.y-this.eye-.13,o*Math.cos(r)-a*Math.sin(r)).normalize();for(let[c,h,u]of[[i.Head,.8,.9],[i.REye,.5,1],[i.LEye,.5,1]]){da.copy(Ve.wq[c]).invert(),Ye.copy(yo).applyQuaternion(da).applyQuaternion(t.wq[c]).normalize();let d=Ye.angleTo(l);d<.01||(Kl.setFromUnitVectors(Ye,l),t.turn(c,pa.identity().slerp(Kl,Math.min(u,h/d))))}}facing(t,e,i,s,r,a){if(i.far>18)return;let o=Ve.ix,l=da.copy(Ve.wq[o.Head]).invert().premultiply(t.wq[o.Head]),c=i.talk===1?Math.max(0,Math.sin(i.t*11)*.5+Math.sin(i.t*17.3)*.5)*(.5+.5*Math.sin(i.t*2.1)):0;wr.copy(Ys).applyQuaternion(l);let h=DT[r.role]??(r.named?["smile",.8]:null),u=.5+.5*Math.sin(i.t*.31+this.ph0*9),d={angry:0,pain:0,smile:0,worry:0,bare:0};s||(a==="stag"?d.pain=1:i.fighting||a==="wind"||a==="strike"?(d.angry=.8,d.bare=a==="strike"?1:a==="wind"?.4:0,r.hp<35&&(d.pain=.35)):h&&(d[h[0]]=h[1]*(i.talk?.6+.5*u:.35*u)));let f=this.mood;for(let b in f)f[b]+=(d[b]-f[b])*Math.min(1,e*(d[b]>f[b]?11:3));let g=i.talk===1?Math.max(0,Math.sin(i.t*1.7)*Math.sin(i.t*.9+1))*4:0,y=i.talk===1?Math.sin(i.t*7.3)*c*3:0,p=(b,T,C,I)=>{for(let P of["R","L"]){let N=o[P+b];t.wp[N].add(Ye.set(T,C,P==="L"?I:-I).multiplyScalar(.0016).applyQuaternion(t.wq[o.Head]))}},m=(b,T,C)=>t.wp[o[b]].add(Ye.set(T,C,0).multiplyScalar(.0016).applyQuaternion(t.wq[o.Head])),{angry:v,pain:_,smile:M,worry:S,bare:w}=f;p("InnerEyebrow",-6*v-5*_+6*S+g,v+_,-3*v-3*_-2*S),m("MMiddleEyebrow",-5*v-4*_+3*S+g*.7,v+_),p("OuterEyebrow",2*v-2*_-2*S+M+g*.8,0,0),p("Cheek",v+5*_+4*M+2*w,2*M+_,M),p("EyeBlinkBottom",v+3*_+1.6*M,0,0),p("MouthCorner",-2*v+_+5*M-3*S+w,-2*M,5*_+5*M+2*w+y),p("Caninus",5*_+2*M+5*w+v,0,_+M),p("Upperlip",4*_+M+4*w,0,y*.4),m("MUpperLip",3*_+3*w,0),m("MNose",_+w+.6*v,0),this.blink-=e,this.blink<-.14&&(this.blink=1.5+Math.random()*4);let x=Math.min(1,(s?.8:this.blink<0?Math.sin(-this.blink/.14*Math.PI):0)+_*.7+v*.16+M*.12);x>.01&&p("EyeBlinkTop",-7.2*x,.8*Math.sin(x*Math.PI),0);let E=c*.16+_*.1+w*.13+(s?.12:0);E>.002&&t.turn(o.MJaw,Kl.setFromAxisAngle(wr,E))}hold(t,e,{stow:i,k:s,w:r,hp:a,chest:o,pitch:l,draw:c,dead:h,act:u,rel:d}){let f=this.r.wp,g=f[0].y,y=hy.copy(f[Ve.ix.Spine2]),p=this.k;if(this.sh&&(this.sh.position.set(.215*p+.02,g+.1,.07),this.sh.rotation.set(-2.5,0,.1),this.sh.visible=!e.fp),this.wm){let m=this.wm;if(i||s==="heal")r==="sword"||r==="axe"||r==="sickle"||r==="longsword"?(m.position.set(.215*p+.02,g+.1,.07),m.rotation.set(-2.5,0,.1)):(m.position.set(.02,y.y-.12,y.z-.2*p-.04),m.rotation.set(0,0,.5),r==="crossbow"&&m.rotation.set(1.57,0,.3));else if(r==="bow")m.position.copy(a[1]),m.rotation.set(-l*(s==="draw"||e.aim?1:0),0,s==="draw"||e.aim?.12:.5);else if(r==="crossbow")m.position.copy(a[0]).add(qn.set(.05,.03,.08)),m.rotation.set(s==="draw"||e.aim?-l:.35,0,0);else{m.position.copy(a[0]);let v=qn.copy(t.mount&&this.rd?this.rd:this.dir).normalize(),_=tm.crossVectors(v,Xs.set(.25,.15,1)).normalize();Xs.crossVectors(_,v),m.quaternion.setFromRotationMatrix(cy.makeBasis(_,v,Xs)),(r==="axe"||r==="sickle")&&m.rotateY(-1.57),h&&m.position.copy(a[0])}m.visible=!(e.fp&&i),d&&(r==="bow"||r==="crossbow")?(m.rotation.order="YXZ",m.rotation.y=d):m.rotation.order="XYZ"}if(r==="bow"&&this.str){let m=this.wm;m.updateMatrix();let v=s==="draw"?a[0].clone():Me(0,0,-.17).applyMatrix4(m.matrix);for(let _=0;_<2;_++){let M=Me(0,_?-.68:.68,-.17).applyMatrix4(m.matrix),S=this.str[_];S.position.copy(M),S.quaternion.setFromUnitVectors(qs,qn.copy(v).sub(M).normalize()),S.scale.y=M.distanceTo(v)}this.arrow.visible=s==="draw",this.arrow.visible&&(this.arrow.position.copy(v),this.arrow.quaternion.setFromUnitVectors(yo,qn.copy(a[1]).sub(v).normalize()))}if(this.sm){let m=this.sm;i||t.mount&&!t.guard||s==="heal"||h?(m.position.set(0,y.y-.05,y.z-.2*p-(this.cloak?.09:.03)),m.rotation.set(0,Math.PI,0)):(m.position.copy(a[1]).add(qn.set(0,0,.05)),m.rotation.set(-.08,t.guard?[0,-.3,.35,0][t.gdir]:.55,t.guard&&t.gdir===0?1.1:0),t.guard&&t.gdir===0&&m.rotation.set(-.5,0,0))}}},hy=Me(),NT={};function kT(n){return NT[n]??=(()=>{let t=mi[n],e=new uo(t.h.bones),i=Object.entries(t.h).filter(([l])=>/^m\d$/.test(l)).map(([l,c])=>[t.h.mats[+l[1]],xr(t,c)]),s=new Mn({map:Wn[n],normalMap:Wn[n+"_n"],roughness:.58,color:n==="horse"?new Bt(2.3,2.05,1.85):new Bt(.95,.8,.66),side:ln}),r=new Mn({map:Wn.reins,alphaTest:.4,side:ln,roughness:.6}),a=9,o=0;for(let[,l]of i)l.computeBoundingBox(),a=Math.min(a,l.boundingBox.min.y),o=Math.max(o,l.boundingBox.max.y);return{b:e,parts:i,mat:l=>l==="reins"?r:s,low:a,top:o}})()}var UT=new ti(Me(0,1,0),2.6),fR=new on,Tr=class{constructor(t){let e=this.a=kT(t?"deer":"horse");this.hart=t,this.g=new pi,this.r=new la(e.b);let i=new fo(this.r,e.b);this.m=e.parts.map(([s,r])=>ca(r,e.mat(s),i,this.g,UT)),this.s=t?1.35:1,this.g.scale.setScalar(this.s),this.ph=Math.random(),this.v=0,this.nk=0,this.seat=1.45,this.lean=0}update(t,e,i){let s=this.g,{b:r}=this.a,a=r.ix,o=this.r,l=this.px??t.x,c=this.pz??t.z,h=this.s;this.px=t.x,this.pz=t.z;let u=Math.min(14,Math.hypot(t.x-l,t.z-c)/e);this.v+=(u-this.v)*Math.min(1,e*7);let d=this.v/h,f=le(5,7.5,d),g=le(1.9,3,d)*(1-f),y=le(.05,.8,d),p=ye(ye(1.75,2.7,g),4.6,f);this.ph+=d/p*e;let m=this.ph*Math.PI*2;s.position.set(t.x,t.y,t.z),s.rotation.set(0,t.yaw,0);let v=Math.atan2(Math.sin(t.yaw-(this.pyaw??t.yaw)),Math.cos(t.yaw-(this.pyaw??t.yaw)))/e;this.pyaw=t.yaw,this.lean+=(qt(-v*d*.018,-.16,.16)-this.lean)*Math.min(1,e*4);let _=(Math.sin(m*2)*(.012+.03*g)*(1-f)+Math.sin(m)*.065*f)*y,M=Math.sin(m+1.2)*.075*f;for(let F=0;F<r.n;F++)o.lq[F].copy(r.lq[F]),o.lp[F].copy(r.lp[F]);let S=t.id??0,w=1-y;o.wp[0].copy(r.wp[0]),o.wp[0].y+=_-.012*y,o.wq[0].copy(r.wq[0]).premultiply(ri(Ys,M)).premultiply(ri(yo,this.lean)),o.fk(0);let x=this.v<.2&&t.graze!==!1?qt(Math.sin(i*.17+S)*4-1.2):0;this.nk+=(x-this.nk)*Math.min(1,e*1.6);let E=Math.sin(m*(f>.5?1:2)+.6)*(.035+.05*f)*y,b=this.nk*.52+f*.17+E+Math.sin(i*.8+S)*.012*w,T=Math.sin(i*.23+S*2)*.16*w*(1-this.nk)+qt(v*.12,-.25,.25);for(let[F,V]of[["Spine2",0],["Neck",.34],["Neck1",.33],["Neck2",.33]])if(V){let O=["L","R"].map(q=>a[q+"Clavicle"]),Z=F==="Neck"?O.map(q=>[q,o.wp[q].clone(),o.wq[q].clone()]):[];$s.set(b*3*V,T*V*1.6,0,"YXZ"),o.turn(a[F],pa.setFromEuler($s));for(let[q,D,z]of Z)o.wp[q].copy(D),o.wq[q].copy(z),o.fk(q)}o.turn(a.Head,ri(Ys,-b*.55-f*.12));for(let[F,V]of[["EarL",1],["EarR",-1]])o.turn(a[F],ri(yo,Math.max(0,Math.sin(i*1.3+V*2+S)-.8)*V*1.5-f*.3*V));let C=0;for(let F of["Tail","Tail1","Tail2","Tail3"])F in a&&(C+=.7,$s.set((F==="Tail"?-.85:-.22)*(a.Tail1?1:0)*(1-f*.55)*(this.hart?0:1),0,0),o.turn(a[F],pa.setFromEuler($s)),o.turn(a[F],ri(yo,Math.sin(i*1.9-C)*(.05+.05*w)+Math.sin(m-C)*.05*y)));let I=[.5,0,.25,.75],P=[.5,0,0,.5],N=[.5,.6,.05,.16];if(["LUpperArm LForearm LHand LFinger0","RUpperArm RForearm RHand RFinger0","LThigh LCalf LFoot LToe0","RThigh RCalf RFoot RToe0"].forEach((F,V)=>{let[O,Z,q,D]=F.split(" ").map(pt=>a[pt]),z=V>1,W=ye(ye(I[V],P[V],g),N[V],f),ht=((this.ph+W)%1+1)%1,G=ye(.62,.36,Math.max(g*.5,f)),K=ht<G,et=K?.5-ht/G:-.5+le(0,1,(ht-G)/(1-G)),lt=K?0:Math.sin((ht-G)/(1-G)*Math.PI),st=Math.min(.62,p*G*.5)*(1+.15*f)*y,xt=Ms.copy(r.wp[D]);xt.z+=et*st*2*.9+(z?.05:-.02)*f,xt.y+=lt*(.12+.1*g+.2*f)*y+0,o.turn(O,ri(Ys,-et*(.42+.25*f)*y-(z?lt*.12:lt*.2)*y));let Ut=r.wp[q],Tt=r.wp[Z],Rt=wr.copy(r.wp[D]).sub(Ut),Ot=(z?-et*.35-lt*.55:-et*.3+lt*(1.05+.35*f))*y;Rt.applyQuaternion(ri(Ys,Ot));let rt=Ye.copy(xt).sub(Rt);o.aim(Z,o.wp[q],rt),o.aim(q,o.wp[D],wr.copy(xt));let yt=da.copy(r.wq[D]).premultiply(ri(Ys,(K?-et*.35:lt*(z?1:1.15)+.1)*y));o.wq[D].copy(yt),o.fk(D)}),this.seat=(this.hart?1:FT)*1+_+Math.sin(m+1.2)*0,t.act?.k==="dead"){let F=le(0,1,t.act.t/.7);s.rotateZ(F*1.5),s.position.y+=F*.16*h}}},FT=1.42;var Fe,Zs,xi,ec,nc,Ku,_o=0,ss=0,tc=!1,Mo="calm",Qu=null,zT=0,Ei=n=>440*2**((n-69)/12),Oe=()=>Fe.currentTime;function gy(){if(Fe){Fe.resume();return}Fe=new(window.AudioContext||window.webkitAudioContext),Zs=Fe.createGain(),Zs.gain.value=tc?0:.85;let n=Fe.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,Zs.connect(n),n.connect(Fe.destination),xi=Fe.createGain(),xi.gain.value=.5,xi.connect(Zs),ec=Fe.createGain(),ec.gain.value=.8,ec.connect(Zs),Ku=Fe.createBuffer(1,Fe.sampleRate*2,Fe.sampleRate);let t=Ku.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=Fe.createBuffer(2,Fe.sampleRate*3,Fe.sampleRate);for(let r=0;r<2;r++){let a=e.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*(1-o/a.length)**3}nc=Fe.createConvolver(),nc.buffer=e;let i=Fe.createGain();i.gain.value=.35,nc.connect(i),i.connect(Zs);let s=(r,a,o)=>{let l=Fe.createBufferSource(),c=Fe.createBiquadFilter(),h=Fe.createGain();return l.buffer=Ku,l.loop=!0,c.type=r,c.frequency.value=a,c.Q.value=o,h.gain.value=0,l.connect(c),c.connect(h),h.connect(Zs),l.start(),{b:c,g:h}};Qu={wind:s("bandpass",380,.6),rain:s("highpass",2400,.3),water:s("bandpass",900,.5),fire:s("bandpass",1500,.8)},_o=Oe()+.1,setInterval(VT,40)}function sm(){return tc=!tc,Zs&&Zs.gain.setTargetAtTime(tc?0:.85,Oe(),.02),tc}var rm=n=>{Fe&&(n?Fe.suspend():Fe.resume())};function xy(n){if(!Qu||Fe.state!=="running")return;let t=Oe(),e=(i,s)=>Qu[i].g.gain.setTargetAtTime(s,t,.5);e("wind",.025+n.high*.09+Math.sin(t*.31)*.012+n.ride*.05),Qu.wind.b.frequency.setTargetAtTime(330+Math.sin(t*.23)*130+n.ride*300,t,.6),e("rain",n.rain*.1),e("water",n.water*.035),e("fire",n.fire*.035*(.7+Math.random()*.6)),Mo=n.fight?"fight":n.night?"night":n.region,zT=n.fight,!n.fight&&!n.rain&&Math.random()<.012&&(n.night?BT(t):OT(t))}var OT=n=>{let t=2400+Math.random()*1700;for(let e=0,i=2+Math.random()*4;e<i;e++)Ie("sine",t*(1+e%2*.16),n+e*.12,.09,.018,{to:t*1.25,rev:.5})},BT=n=>{for(let t=0;t<7;t++)Ie("sine",4300,n+t*.055,.03,.01)};function Ie(n,t,e,i,s,r={}){let a=Fe.createOscillator(),o=Fe.createGain();a.type=n,a.frequency.setValueAtTime(t,e),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,e+(r.td??i)),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),e+(r.at??.004)),o.gain.exponentialRampToValueAtTime(1e-4,e+i);let l=a;if(r.lp){let c=Fe.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r.lp,e),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,e+i*.7),a.connect(c),l=c}if(l.connect(o),o.connect(r.bus??ec),r.rev){let c=Fe.createGain();c.gain.value=r.rev,o.connect(c),c.connect(nc)}a.start(e),a.stop(e+i+.02)}function vn(n,t,e,i,s,r={}){let a=Fe.createBufferSource(),o=Fe.createBiquadFilter(),l=Fe.createGain();if(a.buffer=Ku,a.loop=!0,o.type=i,o.Q.value=r.q??.8,o.frequency.setValueAtTime(s,n),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,n+t),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),n+(r.at??.003)),l.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(o),o.connect(l),l.connect(r.bus??ec),r.rev){let c=Fe.createGain();c.gain.value=r.rev,l.connect(c),c.connect(nc)}a.start(n,Math.random()),a.stop(n+t+.02)}var Er=50,py=[0,null,7,null,9,7,5,null,3,null,5,7,2,null,null,null,0,null,3,5,7,null,10,9,7,null,5,3,2,0,null,null],HT=[0,null,null,1,null,null,3,null,null,null,2,null,-2,null,null,null,0,null,null,5,null,3,null,null,1,null,null,null,-2,null,null,null],GT=[[0,7,12],[-2,5,10],[-5,2,7],[0,7,15]],my=(n,t,e,i=1.6)=>{Ie("triangle",Ei(n),t,i,e,{bus:xi,rev:.6,lp:2600,lp2:500}),Ie("sine",Ei(n+12),t,i*.4,e*.35,{bus:xi,rev:.4})};function VT(){if(Fe.state==="running")for(_o<Oe()-.4&&(_o=Oe()+.05);_o<Oe()+.15;){let n=Mo==="fight",t=Mo==="fen"||Mo==="night",e=n?.2:t?.46:.37,i=ss%32,s=Math.floor(ss/8),r=_o,a=GT[s%4],o=Math.floor(ss/64)%3!==2;if(ss%8===0)for(let l of a)Ie("sawtooth",Ei(Er-12+l),r,e*9,n?.05:.034,{bus:xi,at:n?.05:.9,lp:n?900:420,rev:.5}),Ie("sine",Ei(Er-24+a[0]),r,e*9,.07,{bus:xi,at:.6});if(n){let l=[1,0,0,.6,0,.7,1,0][ss%8];l&&(Ie("sine",120,r,.3,.6*l,{bus:xi,to:44,td:.12,rev:.2}),vn(r,.09,.2*l,"lowpass",900,{bus:xi})),ss%4===2&&vn(r,.05,.09,"highpass",5e3,{bus:xi}),ss%2===0&&Ie("sawtooth",Ei(Er-12+a[0]+(ss%8===6?1:0)),r,e*.9,.09,{bus:xi,lp:1100,lp2:250});let c=py[(ss>>1)%32];c!==null&&ss%2===0&&s%8>3&&Ie("sawtooth",Ei(Er+12+c),r,e*2,.045,{bus:xi,at:.03,lp:1900,rev:.6})}else{let l=(t?HT:py)[i];l!==null&&o&&my(Er+12+l,r,t?.1:.14),!t&&i%4===2&&my(Er+a[(i>>2)%3],r,.06,1),Mo==="moor"&&i%16===0&&Ie("sine",Ei(Er+24+a[1]),r,e*12,.03,{bus:xi,at:1,rev:.8}),Mo==="shard"&&i%8===0&&Ie("triangle",Ei(Er+19+a[2]),r,e*9,.025,{bus:xi,at:1.2,rev:1})}ss++,_o+=e}}var im={swing(n){let t=Oe();vn(t,n?.34:.2,n?.3:.17,"bandpass",n?260:620,{to:n?900:2100,q:1.3,at:.05})},hit(n){let t=Oe();vn(t,.12,.42,"lowpass",n?1300:800,{to:200}),Ie("sine",130,t,.14,.45,{to:50}),n||im.clank(.6)},hurt(){let n=Oe();Ie("sawtooth",190,n,.22,.12,{to:110,lp:900}),vn(n,.15,.2,"bandpass",700,{q:2})},clank(n=1){let t=Oe(),e=900+Math.random()*500;for(let i of[1,1.58,2.31,3.17])Ie("square",e*i,t,.1+.12/i,.045*n/i,{lp:7e3,rev:.3});vn(t,.04,.25*n,"highpass",3e3)},block(){let n=Oe();Ie("sine",210,n,.12,.4,{to:90}),vn(n,.09,.35,"bandpass",1100,{q:1.2}),im.clank(.7)},parry(){let n=Oe();for(let t of[1,1.5,2.76,4.1,5.4])Ie("sine",1180*t,n,.9/t+.15,.13/t,{rev:.8});vn(n,.05,.4,"highpass",4200,{rev:.4})},break(){let n=Oe();vn(n,.3,.5,"lowpass",1500,{to:150}),Ie("sine",100,n,.3,.5,{to:35})},loose(n){let t=Oe();Ie("triangle",n?150:210,t,.16,.35,{to:80}),vn(t,.18,.2,"bandpass",1500,{to:3500,q:1})},thud(){let n=Oe();Ie("sine",180,n,.07,.25,{to:80}),vn(n,.06,.14,"lowpass",1200)},click(){let n=Oe();vn(n,.04,.3,"highpass",2500),Ie("square",300,n+.03,.03,.1)},step(n,t){let e=Oe();vn(e,.09,n?.085:.045,t==="water"?"bandpass":"lowpass",t==="stone"?1500:t==="water"?1200:620,{to:240}),t==="stone"&&vn(e,.025,.05,"highpass",3e3)},hoof(){let n=Oe();Ie("sine",130,n,.07,.22,{to:60}),vn(n,.05,.1,"lowpass",1100)},die(n){let t=Oe();Ie("sawtooth",n?120:170,t,.5,.1,{to:55,lp:700,rev:.3}),vn(t+.3,.25,.35,"lowpass",500)},horn(n=0){let t=Oe();for(let e of[1,2.01,3.02])Ie("sawtooth",146*e,t,2,.12/e*(1-n*.6),{at:.18,lp:800,rev:1});Ie("sawtooth",174,t+.9,1.6,.1*(1-n*.6),{at:.15,lp:700,rev:1})},spot(){let n=Oe();Ie("sine",330,n,.5,.12,{to:350,rev:.6}),Ie("sine",349,n,.5,.12,{rev:.6})},bell(){for(let n=0;n<6;n++){let t=Oe()+n*1.9;for(let[e,i,s]of[[.5,.3,6],[1,.32,5],[1.19,.2,4],[1.5,.15,3.4],[2,.2,3],[2.66,.1,2],[4.1,.05,1]])Ie("sine",196*e,t,s,i*.7*(1-n*.09),{rev:.7});vn(t,.05,.2,"bandpass",2e3)}},skill(){let n=Oe();[0,7,12].forEach((t,e)=>Ie("triangle",Ei(74+t),n+e*.09,.7,.11,{rev:.7}))},rank(){let n=Oe();[0,5,7,12,7,12,17].forEach((t,e)=>{Ie("sawtooth",Ei(62+t),n+e*.2,.6,.07,{at:.04,lp:1800,rev:.6}),Ie("sawtooth",Ei(50+t),n+e*.2,.6,.06,{at:.04,lp:1200,rev:.5})})},loot(){let n=Oe();for(let t=0;t<4;t++)Ie("sine",2600+Math.random()*1600,n+t*.05,.12,.06)},chest(){let n=Oe();Ie("sawtooth",90,n,.4,.1,{to:150,lp:600}),vn(n+.3,.1,.2,"lowpass",900)},pick(){vn(Oe(),.14,.16,"bandpass",2600,{to:1100})},heal(){let n=Oe();[0,3,7].forEach((t,e)=>Ie("sine",Ei(62+t),n+e*.1,.6,.1,{rev:.5}))},hone(){let n=Oe();for(let t=0;t<3;t++)vn(n+t*.22,.18,.16,"bandpass",3800,{to:5600,q:3})},whistle(){let n=Oe();Ie("sine",1500,n,.3,.1,{to:2300,rev:.4}),Ie("sine",2300,n+.32,.25,.1,{to:1700,rev:.4})},dodge(){vn(Oe(),.2,.12,"lowpass",700,{at:.04})},dice(){let n=Oe();for(let t=0;t<5;t++)vn(n+t*.06+Math.random()*.03,.03,.22,"bandpass",1800+Math.random()*900,{q:3})},ui(){Ie("sine",520,Oe(),.05,.05)},over(){let n=Oe();[7,3,2,0].forEach((t,e)=>Ie("triangle",Ei(50+t),n+e*.35,1.2,.18,{rev:.8}))}},yy=new Proxy(im,{get:(n,t)=>(...e)=>{Fe&&Fe.state==="running"&&n[t](...e)}});var{goal:mm,bars:qT}=Nu,Sy="Oathwatch",Ro="oathwatch",Je=yy;document.title=Sy;var Be=n=>document.getElementById(n),As=new URLSearchParams(location.search),Sr=matchMedia("(pointer:coarse)").matches||As.has("touch");Be("name").textContent=Sy;Sr&&document.body.classList.add("touch");var Co={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},oe=(n,t={},...e)=>{let i=Object.assign(document.createElement(n),t);return i.append(...e),i},rs;try{rs=new _u({canvas:Be("c"),antialias:!1,powerPreference:"high-performance"})}catch{throw Be("title").hidden=!0,document.body.append(oe("div",{id:"err",textContent:"This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."})),new Error("no webgl")}rs.shadowMap.enabled=!0;rs.shadowMap.type=Xr;rs.toneMapping=Ri;rs.outputColorSpace=Fr;rs.info.autoReset=!0;var _n=new ks,Ne=new Qn(60,1,.08,2600),gm=new Uu(rs),Oi=new zu;As.has("q")&&(Oi.level=qt(+As.get("q")|0,0,Ou.length-1),Oi.done=!0,Oi.limit=1e9);var dm=document.querySelector("#start .go"),vy=!1;await Sx(n=>{vy||(dm.textContent=`Loading ${Math.round(n*100)}%`)}).catch(n=>{throw vy=!0,dm.textContent="Some of the game did not load. Check your connection and reload the page.",n});dy();dm.textContent="Building the valley\u2026";await new Promise(n=>setTimeout(n,30));var $e=Zg(),va=Ox(_n,$e),XT=Vx(_n,va.tH),Ry=Bx(_n,$e),am=Zx(_n,$e),YT=$x(_n,$e),zn=Jx(_n,rs),Yn=new qu(_n),it=Iu($e,1,Co.get(Ro)),ve="title",fi=2.6,Ar=-.06,Es=Co.get(Ro+"View")==="1",ju=3.6,ai=0,od=0,cd=0,Cy=-1,Iy="",_y="",Eo=0,hd=0,ld=40,xa=0,sc=0,fm=0,td=0,My=0;As.has("hour")&&(it.clock=+As.get("hour"));if(As.has("at")){let n=ge(As.get("at"));n&&(it.p.x=n.x-n.r-12,it.p.z=n.z)}As.has("rain")&&(Eo=hd=1,ld=1e9);var $T=Kx(),ZT=new Rn(.95,1.35).translate(0,.78,0);for(let n of $e.fires)for(let t=0;t<3;t++){let e=new Ee(ZT,$T);e.position.set(n.x,n.y,n.z),e.rotation.y=t*1.05,e.renderOrder=3,_n.add(e)}var JT=[0,1].map(()=>{let n=new xl("#ff8a3a",0,22,1.6);return _n.add(n),n}),Ts=new Map,ed=new Map,ma=new Map,ud=new Tr(!1);_n.add(ud.g);var KT=Xu(),QT=Ui(1,.2),om=[],by=!1;function dd(){let n=innerWidth,t=innerHeight,e=Ou[Oi.level],i=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*t)),2),s=Math.max(2,Math.round(n*i)),r=Math.max(2,Math.round(t*i));rs.setPixelRatio(1),rs.setSize(s,r,!1),gm.size(s,r,e),Ne.aspect=n/t,Ne.updateProjectionMatrix(),va.grass.geometry.instanceCount=[16e3,34e3,56e3,76e3,9e4][Oi.level],va.turf.geometry.instanceCount=[6e3,18e3,32e3,46e3,6e4][Oi.level];let a=Math.min(e.shadow,2048);zn.sun.shadow.mapSize.x!==a&&(zn.sun.shadow.mapSize.set(a,a),zn.sun.shadow.map?.dispose(),zn.sun.shadow.map=null),Cy=Oi.level,Yn.h.value=r*.9}addEventListener("resize",dd);dd();var ac=new Set,Pt={atk:!1,guard:!1,dir:Bl,ax:0,ay:0,sx:0,sy:0,crouch:!1,use:!1,heal:!1,hone:!1,dodge:!1,horse:!1,swap:null},oc=()=>document.pointerLockElement===Be("c"),Py=()=>{if(!Sr&&ve==="play"&&!oc())try{Be("c").requestPointerLock?.()?.catch?.(()=>{})}catch{}},fd=(n,t,e)=>{let i=xa>.5?.55:1;fi-=n*e*i,Ar=qt(Ar-t*e*i,-1.25,1.1),Pt.ax+=n,Pt.ay+=t,Math.hypot(Pt.ax,Pt.ay)>13&&(Pt.dir=Math.abs(Pt.ax)>Math.abs(Pt.ay)?Pt.ax>0?Bl:Ru:Pt.ay<0?ea:Bs,Pt.ax*=.2,Pt.ay*=.2)};addEventListener("mousemove",n=>{oc()&&fd(n.movementX,n.movementY,.0022)});Be("c").addEventListener("mousedown",n=>{if(!(ve!=="play"||Sr)){if(!oc()){Py();return}n.button===0&&(Pt.atk=!0),n.button===2&&(Pt.guard=!0)}});addEventListener("mouseup",n=>{n.button===0&&(Pt.atk=!1),n.button===2&&(Pt.guard=!1)});addEventListener("contextmenu",n=>n.preventDefault());var Ly=()=>na.filter(n=>it.arms[n]!==void 0),pd=n=>{let t=Ly();Pt.swap=t[(t.indexOf(it.p.w)+n+t.length)%t.length]};addEventListener("wheel",n=>{ve==="play"&&pd(n.deltaY>0?1:-1)},{passive:!0});var md=()=>{Es=!Es,Co.set(Ro+"View",Es?"1":"0")};addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey&&n.code!=="ControlLeft"||n.metaKey)return;let t=n.code;if(["Tab","Space","ArrowUp","ArrowDown","AltLeft"].includes(t)&&ve!=="title"&&n.preventDefault(),t==="KeyN"&&ve!=="title")return void sm();if(ve==="talk"){let e=+t.slice(-1);/^(Digit|Numpad)[1-9]$/.test(t)&&ym(e-1),t==="Escape"&&(it.talk=null);return}if(ve==="book"&&["Tab","KeyM","Escape","KeyJ"].includes(t)||ve==="pause"&&t==="Escape")return pn("play");if(ve==="dead"&&["Space","Enter","KeyR","KeyE"].includes(t))return xm();ve==="play"&&(ac.add(t),t==="KeyE"&&(Pt.use=!0),t==="KeyQ"&&(Pt.heal=!0),t==="KeyR"&&(Pt.hone=!0),t==="Space"&&(Pt.dodge=!0),t==="KeyH"&&(Pt.horse=!0),t==="KeyC"&&(Pt.crouch=!Pt.crouch),t==="KeyV"&&md(),(t==="Tab"||t==="KeyM"||t==="KeyJ")&&pn("book"),(t==="Escape"||t==="KeyP")&&pn("pause"),/^Digit[1-6]$/.test(t)&&(Pt.swap=na[+t.slice(-1)-1]))});addEventListener("keyup",n=>ac.delete(n.code));addEventListener("blur",()=>{ac.clear(),Pt.atk=Pt.guard=!1});document.addEventListener("pointerlockchange",()=>{!oc()&&ve==="play"&&!Sr&&pn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden?(ve==="play"&&pn("pause"),rm(!0),Io()):rm(!1)});if(Sr){let n=Be("touch");n.hidden=!1,n.style.display="none";let t=oe("div",{id:"stick",hidden:!0},oe("i"));n.append(t);let e=null,i=null,s=0,r=0,a=0,o=0,l=(u,d,f,g)=>{let y=oe("button",{textContent:u,style:d});y.addEventListener("pointerdown",m=>{m.stopPropagation(),y.classList.add("on"),f(),y.setPointerCapture(m.pointerId),i??=null,y.lx=m.clientX,y.ly=m.clientY}),y.addEventListener("pointermove",m=>{y.classList.contains("on")&&(fd(m.clientX-y.lx,m.clientY-y.ly,.005),y.lx=m.clientX,y.ly=m.clientY)});let p=()=>{y.classList.remove("on"),g?.()};y.addEventListener("pointerup",p),y.addEventListener("pointercancel",p),n.append(y)};l("Strike","right:24px;bottom:96px;width:78px;height:78px",()=>Pt.atk=!0,()=>Pt.atk=!1),l("Guard","right:112px;bottom:52px",()=>Pt.guard=!0,()=>Pt.guard=!1),l("Dodge","right:30px;bottom:22px",()=>Pt.dodge=!0),l("Use","right:116px;bottom:130px",()=>Pt.use=!0),l("Salve","right:34px;bottom:190px;width:52px;height:52px",()=>Pt.heal=!0),l("Arms","right:100px;bottom:206px;width:52px;height:52px",()=>pd(1)),l("Horse","right:12px;top:12px;width:50px;height:50px;font-size:12px",()=>Pt.horse=!0),l("Map","right:70px;top:12px;width:50px;height:50px;font-size:12px",()=>pn("book")),l("View","right:128px;top:12px;width:50px;height:50px;font-size:12px",md),l("Menu","right:186px;top:12px;width:50px;height:50px;font-size:12px",()=>pn("pause"));let c=Be("c");c.addEventListener("pointerdown",u=>{ve==="play"&&(c.setPointerCapture(u.pointerId),u.clientX<innerWidth*.45&&e===null?(e=u.pointerId,s=u.clientX,r=u.clientY,t.hidden=!1,t.style.left=s+"px",t.style.top=r+"px",t.firstChild.style.transform=""):i===null&&(i=u.pointerId,a=u.clientX,o=u.clientY))}),c.addEventListener("pointermove",u=>{if(u.pointerId===e){let d=(u.clientX-s)/48,f=(u.clientY-r)/48,g=Math.max(1,Math.hypot(d,f));Pt.sx=d/g,Pt.sy=f/g,Pt.far=Math.hypot(d,f)>1.5,t.firstChild.style.transform=`translate(${Pt.sx*48}px,${Pt.sy*48}px)`}u.pointerId===i&&(fd(u.clientX-a,u.clientY-o,.005),a=u.clientX,o=u.clientY)});let h=u=>{u.pointerId===e&&(e=null,Pt.sx=Pt.sy=0,Pt.far=!1,t.hidden=!0),u.pointerId===i&&(i=null)};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h)}var jT=0,wy={b:[]};function tE(n){let t=[...navigator.getGamepads?.()||[]].find(r=>r?.connected&&r.mapping==="standard");if(!t)return null;let e=r=>Math.abs(r)<.16?0:r,i=t.buttons.map(r=>r.pressed),s=r=>i[r]&&!wy.b[r];if(ve==="play")fd(e(t.axes[2])*900*n,e(t.axes[3])*700*n,.003),s(0)&&(Pt.use=!0),s(1)&&(Pt.dodge=!0),s(2)&&(Pt.heal=!0),s(3)&&(Pt.horse=!0),s(4)&&pd(-1),s(5)&&pd(1),s(11)&&(Pt.crouch=!Pt.crouch),s(12)&&md(),s(8)?pn("book"):s(9)&&pn("pause");else if(ve==="talk")for(let[r,a]of[[0,0],[2,1],[3,2],[1,3]])s(r)&&ym(a);else ve==="dead"&&s(0)?xm():(ve==="end"&&s(0)||["book","pause"].includes(ve)&&(s(1)||s(8)||s(9)))&&pn("play");return wy.b=i,{x:e(t.axes[0]),y:e(t.axes[1]),atk:i[7],guard:i[6],run:i[10]}}var Io=()=>{ve!=="title"&&it.p.hp>0&&Co.set(Ro,sp(it))};function pn(n){if(n!==ve){ve=n,ac.clear(),Pt.atk=Pt.guard=!1;for(let t of["talk","book","pause","dead","end"])Be(t).hidden=n!==t;Be("title").hidden=n!=="title",Be("hud").hidden=n==="title",Sr&&(Be("touch").style.display=n==="play"?"":"none"),n==="play"?(Py(),Be("c").focus()):oc()&&document.exitPointerLock(),n==="book"&&rE(),n==="pause"&&Dy(),n==="dead"&&iE(),n==="end"&&nE()}}function pm(n){gy(),n&&(Co.set(Ro,""),it=Iu($e,Math.random()*1e6|0),fi=2.6),pn("play"),it.met.captain||de(it,"Report to Captain Marrin by the long house table.","good")}function eE(){let n=Be("start");n.textContent="";let t=!!Co.get(Ro);t&&n.append(oe("button",{className:"go",textContent:"Continue",onclick:()=>pm(!1)},oe("small",{textContent:`  ${Un[it.rank].name}, day ${it.day}`})));let e=!1,i=oe("button",{className:"go",textContent:t?"Start over":"Take the oath",onclick:()=>{if(t&&!e){e=!0,i.textContent="Start over and lose your saved soldier?";return}pm(!0)}});n.append(i),n.firstChild.focus()}function nE(){let n=vx(it),t=oe("button",{className:"btn",textContent:"Go on",onclick:()=>pn("play")});it.met.ended=1,Io(),Be("end").replaceChildren(oe("h2",{textContent:n.title}),...n.lines.map(e=>oe("p",{textContent:e})),t),t.focus()}function iE(){let n=it.killer,t=Be("dead");t.textContent="",Je.over(),t.append(oe("h2",{textContent:"You have fallen"})),n&&t.append(oe("p",{textContent:`${n.name} still had ${Math.max(1,Math.round(n.left*100))}% of their strength${n.others>1?`, with ${n.others-1} more standing`:""}.`}),oe("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${n.left})"></i>`}));let e=oe("button",{className:"btn",textContent:"Get back up",onclick:xm});t.append(e),e.focus()}function xm(){hp(it);for(let[n,t]of Ts)_n.remove(t.g),Ts.delete(n);pn("play")}function Dy(){let n=Be("pause");n.textContent="";let t=Sr?[["Left thumb","Walk. Push further to run."],["Right thumb","Look. Your last swipe picks the side of the blow or guard."],["Strike","Hold to wind up, let go to swing"],["Guard","Raise it just as the blow lands to parry"]]:[["W A S D","Move. Shift runs, C crouches."],["Mouse","Look. Your last flick picks the side: left, right, up, or down to thrust."],["Left button","Hold to wind up, let go to swing. Draws the bow."],["Right button","Guard. Raise it just as the blow lands to parry. It also takes back a wind-up."],["Space","Dodge"],["1 to 6, wheel","Change weapon"],["E","Talk, take, ring, ride"],["Q / R","Use a salve / sharpen your weapon"],["H","Whistle for your horse. In the saddle, ride past and swing: speed adds weight, and a spear pays best."],["V","Third person or first person"],["Tab","Map and soldier's book"],["N","Sound on or off"]],e=oe("dl");for(let[s,r]of t)e.append(oe("dt",{textContent:s}),oe("dd",{textContent:r}));let i=oe("button",{className:"btn",textContent:"Return",onclick:()=>pn("play")});n.append(oe("h2",{textContent:"Resting"}),e,oe("p",{textContent:"A shield stops a blow from any side. Change the side you strike from: a repeated cut is read and answered. Without one, match the red mark. The game saves as you go."}),oe("div",{className:"btns"},i,oe("button",{className:"btn",textContent:Es?"Switch to third person":"Switch to first person",onclick:()=>{md(),Dy()}}),oe("button",{className:"btn",textContent:"Sound on or off",onclick:()=>sm()}))),i.focus(),Io()}var nd;function sE(n){let t=bi+1;if(!nd){nd=oe("canvas",{width:t,height:t});let c=nd.getContext("2d"),h=c.createImageData(t,t);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=u*t+d,g=$e.H[f],y=$e.H[Math.min(f+1,t*t-1)],p=qt(.78+(g-y)*.16,.45,1.15),m=g<0,v=va.map,_=[203,184,146];for(let M=0;M<3;M++)h.data[f*4+M]=(m?[92,112,112][M]:ye(_[M],v[f*4+M]*1.25,.42))*(m?1:p);h.data[f*4+3]=255}c.putImageData(h,0,0),c.fillStyle="rgba(40,46,24,.5)";for(let u of $e.trees)c.fillRect((u.x+xn)/xn/2*t,(u.z+xn)/xn/2*t,1,1)}let e=n.width=n.height=1e3,i=n.getContext("2d"),s=(c,h)=>[(c+xn)/xn/2*e,(h+xn)/xn/2*e];i.imageSmoothingQuality="high",i.drawImage(nd,0,0,e,e),i.font="24px Palatino Linotype, Palatino, Georgia, serif",i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(226,210,172,.85)";let r=(c,h,u,d="#2a1f12")=>{i.strokeText(c,h,u),i.fillStyle=d,i.fillText(c,h,u)};for(let c of ni){let[h,u]=s(c.x,c.z),d=$e.bells.find(f=>f.id===c.id);i.fillStyle=d?d.rung?"#a5651a":"#7c2416":"#3a2c1a",i.beginPath(),i.arc(h,u,d?9:6,0,7),i.fill(),r(c.name,qt(h,110,e-110),u-16)}for(let c of $e.chests)if(c.known&&!c.open){let[h,u]=s(c.x,c.z);r("\xD7",h,u+8,"#7c2416")}let a=mm(it);if(a.x!==void 0){let[c,h]=s(a.x,a.z);i.strokeStyle="#a3301a",i.lineWidth=4,i.beginPath(),i.arc(c,h,24,0,7),i.stroke()}let[o,l]=s(it.p.x,it.p.z);i.save(),i.translate(o,l),i.rotate(Math.PI-fi),i.fillStyle="#14202a",i.strokeStyle="#f2e6c8",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.closePath(),i.stroke(),i.fill(),i.restore()}function rE(){let n=Be("book"),t=oe("canvas");n.textContent="",sE(t);let e=oe("div"),i=sa(it),s=(h,...u)=>e.append(oe("section",{},oe("h2",{textContent:h}),...u)),r=h=>oe("p",{textContent:h});s(`${Un[it.rank].name} of the Watch`,r(`Day ${it.day}. ${it.duties} ${it.duties===1?"duty":"duties"} done, ${ki(it)} of 3 bells retaken, ${it.owed} coins of pay waiting.`),r(`People here ${it.standing<0?"do not trust you":it.standing<10?"do not know you yet":it.standing<45?"are glad when you pass":it.standing<90?"speak well of you":"name their children after you"}.${i?` Next rank: ${i.name}.`:""}`),r(mm(it).text+(it.duty&&!it.duty.done?` Due by the end of day ${it.duty.due}.`:"")),...Object.keys(it.vet).length+it.fallen.length?[r([Object.entries(it.vet).filter(([h])=>!it.fallen.includes(h)).sort((h,u)=>u[1]-h[1]).slice(0,5).map(([h,u])=>`${h}, ${u} felled`).join(". "),it.fallen.length?`Fallen under you: ${it.fallen.join(", ")}.`:""].filter(Boolean).join(". "))]:[]);let a=Object.entries(ao).map(([h,u])=>oe("div",{className:"row"},oe("span",{textContent:u}),oe("span",{textContent:Ze(it,h)}),oe("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${qt(it.skill[h].xp/Fl(it.skill[h].lv))})"></i>`})));s("Skills",r("They improve with use."),...a);let o=it.bag;s("Pack",r(`${o.coin} coins, ${o.salve} salve, ${o.stone} whetstones, ${o.arrows} arrows, ${o.bolts} bolts, ${o.meat} venison. Wearing: ${mr[it.armorLv].name.toLowerCase()}.`),...Ly().map(h=>oe("div",{className:"row"},oe("span",{textContent:Ni[h].name}),oe("span",{textContent:Math.round(it.arms[h]*100)+"%"}),oe("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${it.arms[h]})"></i>`})))),it.herb&&e.lastChild.append(r("One sprig of bellwort."));let l=Di(it,60).length>0;s("Travel",r(l?"Not with enemies close by.":"Ride to a bell of the Watch. It takes time."),oe("div",{className:"btns"},...$e.bells.filter(h=>h.rung).map(h=>oe("button",{className:"btn",textContent:ge(h.id).name,disabled:l,onclick:()=>{let u=Math.hypot(h.x-it.p.x,h.z-it.p.z);it.clock+=u/110,it.clock>=24&&(it.clock-=24,it.day++),it.p.mount=!1,it.p.x=h.x+5,it.p.z=h.z+9,it.horse.x=h.x+9,it.horse.z=h.z+10,es(it).forEach((d,f)=>{d.x=it.p.x+1.5+f,d.z=it.p.z+2}),pn("play")}})))),n.append(oe("div",{},t),e);let c=oe("button",{className:"btn",textContent:"Close",onclick:()=>pn("play")});e.append(c),c.focus(),Io()}var lm="";function Ny(){let n=Bu(it);if(!n){lm="",ve==="talk"&&pn("play");return}ve==="play"&&pn("talk");let t=JSON.stringify([it.talk,n.text,n.opts.map(i=>i.label+i.off)]);if(t===lm)return;lm=t;let e=Be("talk");e.textContent="",e.append(oe("h2",{textContent:n.name}),oe("p",{textContent:n.text}),...n.opts.map((i,s)=>oe("button",{className:"opt",disabled:i.off,onclick:()=>ym(s)},oe("kbd",{textContent:s+1}),i.label))),e.querySelector("button:not(:disabled)")?.focus()}var ym=n=>{Je.ui(),Ip(it,n),Ny()},ic=(n,t="")=>{let e=Be("log"),i=oe("div",{className:t,textContent:n});for(i.onanimationend=()=>i.remove(),e.append(i);e.children.length>5;)e.firstChild.remove()},Ty=Object.fromEntries(["N","E","S","W"].map((n,t)=>[n,[Math.PI,Math.PI/2,0,-Math.PI/2][t]])),rc=new Map;function id(n,t,e,i){let s=rc.get(n);s||rc.set(n,s=Be("compass").appendChild(oe("span",{className:i}))),s.textContent!==t&&(s.textContent=t);let r=dn(fi,e);s.style.left=50+r/1.15*50+"%",s.style.display=Math.abs(r)<1.2?"":"none",s.seen=!0}var ky=[...document.querySelectorAll(".dir")],Ey=[[0,-44],[44,0],[-44,0],[0,44]];ky.forEach((n,t)=>n.style.transform=`translate(${Ey[t][0]}px,${Ey[t][1]}px)`);var sd=(n,t)=>{document.querySelector(n+" i").style.transform=`scaleX(${qt(t)})`};function aE(){let n=it.p,t=En(n);sd(".hp",n.hp/n.max),sd(".st",n.st/100),sd(".wp",it.arms[n.w]??1);let e=`<b>${t.name}</b>${t.ammo?` ${it.bag[t.ammo]} ${t.ammo}`:""}${it.bag.salve?`, ${it.bag.salve} salve`:""}`;Be("arms").innerHTML!==e&&(Be("arms").innerHTML=e);let i=it.near&&!(it.p.mount&&it.horse.v>3)?(Sr?"":"<kbd>E</kbd>")+it.near.label:"";Be("use").innerHTML!==i&&(Be("use").innerHTML=i);let s=mm(it),r=s.text,a=qT(it),o=a.map(([v,_])=>`<div><span>${v}</span><div class="bar"><i style="transform:scaleX(${qt(_).toFixed(3)})"></i></div></div>`).join("");Be("duty").innerHTML!==o&&o!==Be("duty").v&&(Be("duty").innerHTML=Be("duty").v=o),Be("task").textContent!==r&&(Be("task").textContent=r);for(let v of rc.values())v.seen=!1;for(let v in Ty)id(v,v,Ty[v],"");let l=v=>Math.atan2(v.x-n.x,v.z-n.z);for(let v of ni)Math.hypot(v.x-n.x,v.z-n.z)<190&&Math.hypot(v.x-n.x,v.z-n.z)>v.r&&id(v.id,v.name,l(v),"pl");s.x!==void 0&&Math.hypot(s.x-n.x,s.z-n.z)>5&&id("goal","\u25C6",l(s),"m");for(let v of it.f)v.aware&&v.hp>0&&ns(v,n)&&Math.hypot(v.x-n.x,v.z-n.z)<40&&id("f"+v.id,"\u25CF",l(v),"e");for(let[v,_]of rc)_.seen||(_.remove(),rc.delete(v));let c=n.guard?n.gdir:["wind","strike"].includes(n.act?.k)?n.act.dir:Pt.dir,h=vs(it)&&!t.ammo,u=-1,d=!1,f=9;for(let v of it.f)if(v.hp>0&&v.foe===n.id&&(v.act?.k==="wind"||v.act?.k==="strike"&&!v.act.hit)&&!En(v).ammo&&Math.hypot(v.x-n.x,v.z-n.z)<En(v).reach+2){let _=v.act.k==="wind"?v.k.wind-v.act.t:0;_<f&&(f=_,u=Hl[v.act.dir],d=_<.12)}ky.forEach((v,_)=>{v.classList.toggle("my",h&&_===c),v.classList.toggle("in",_===u),v.classList.toggle("now",_===u&&d)}),sc-=1/60;let g=it.f.find(v=>v.id===fm);Be("foe").hidden=!(g&&sc>0),g&&sc>0&&(Be("foe").firstChild.textContent=g.name,sd("#foe",g.hp/g.max));let y=Ul(n.x,n.z),p=ni.find(v=>Math.hypot(v.x-n.x,v.z-n.z)<v.r+6),m=p?.name??Qf[y];if(m!==_y){_y=m;let v=Be("place");v.textContent=m,p&&v.append(oe("small",{textContent:Qf[y]})),v.classList.add("on"),clearTimeout(v.t),v.t=setTimeout(()=>v.classList.remove("on"),3200)}Iy=y}var cm=[3.2,2.2,1],oE=[.16,.012,.008],lE=[.06,.055,.03];function cE(){let n=it.p;for(let t of it.ev.splice(0)){let e=t.x===void 0?0:Math.hypot(t.x-n.x,t.z-n.z),i=e<32;if(t.t==="say")ic(t.text,t.kind);else if(t.t==="skill")ic(`${ao[t.k]} is now ${t.lv}`,"good"),Je.skill();else if(t.t==="save")Io();else if(t.t==="rank")Je.rank();else if(t.t==="duty")Je.skill();else if(t.t==="won")Je.rank();else if(t.t==="alarm")Je.bell();else if(t.t==="ram"||t.t==="gate"||t.t==="wreck")e<70&&(Je.break(),Je.thud(),Yn.burst(t.t==="ram"?14:50,t.x??247,(t.y??n.y)+.8,t.z??121,3,.12,1,[.22,.16,.1],.3,.6),ai=Math.max(ai,t.t==="ram"?.3:.7));else if(t.t==="burn")ya={x:t.x,y:t.y,z:t.z,t:40},Je.loose(!0);else if(t.t==="hit"){if(!i)continue;Yn.burst(t.glance?10:16,t.x,t.y,t.z,t.glance?3.5:2,t.glance?.035:.05,.45,t.glance?cm:t.host?lE:oE),Je.hit(!t.glance),t.you?(ai=Math.min(1,.3+t.n*.02),od=.8,Je.hurt()):t.by===n.id&&(fm=t.id,sc=6,cd=.045,ai=Math.max(ai,.14))}else if(t.t==="parry"){if(!i)continue;Yn.burst(26,t.x,t.y,t.z,4.5,.035,.4,cm),Je.parry(),t.you&&(cd=.12,ai=Math.max(ai,.22),fm=t.by,sc=6)}else if(t.t==="block"||t.t==="clank"){if(!i)continue;Yn.burst(9,t.x,t.y,t.z,3,.03,.3,cm),Je.block(),t.you&&(ai=Math.max(ai,.25))}else if(t.t==="break")Je.break(),ai=.7;else if(t.t==="fall"||t.t==="trample"||t.t==="rear"){if(!i)continue;t.t==="rear"?Je.break():Je.thud(),Yn.burst(14,t.x,t.y+.2,t.z,1.6,.25,.8,[.3,.25,.18],.2,.3),(t.you||t.t!=="fall")&&(ai=Math.max(ai,t.you?.8:.35))}else t.t==="swing"?i&&Je.swing(t.big):t.t==="loose"?i&&Je.loose(t.w==="crossbow"):t.t==="thud"?i&&Je.thud():t.t==="die"?i&&Je.die(t.kind&&Cu[t.kind].side==="host"):t.t==="horn"?Je.horn(qt(e/60)):t.t==="spot"?i&&Je.spot():t.t==="dodge"?t.id===n.id&&Je.dodge():t.t==="head"?ic("Head shot","good"):t.t==="bell"?(Je.bell(),Js={i:$e.bells.findIndex(s=>s.id===t.id),t:0},ic(`${$e.bells[Js.i].name.replace("the ","The ")} rings again. The Watch takes the post.`,"good"),hd=0,t.all&&setTimeout(()=>ic("All the bells answer one another across the valley. Captain Marrin will want to hear it from you.","good"),5e3)):["loot","chest","pick","heal","hone","whistle","click","dice"].includes(t.t)&&Je[t.t]()}}var hE=$e.boxes.filter(n=>n.type==="house").map(n=>{let t=Math.cos(n.rot),e=Math.sin(n.rot),i=n.w/2+.3,s=-n.d*.15;return{x:n.x+i*t+s*e,y:n.y+n.h+3.7,z:n.z-i*e+s*t}}),bo=0,ya=null,Js=null,hm=0,bs=new k,ws=new k,So=new k,um=new k,rd=new k,ga=new k,wo=null,Ao={};function uE(n,t){let e=Ts.get(it.p.id);if(e&&(e.g.visible=!0),Ao.eye){Ne.position.set(...Ao.eye),Ne.lookAt(...Ao.at),Ne.fov=Ao.fov??40,Ne.near=.05,Ne.updateProjectionMatrix(),Ao.each?.(n,t);return}let i=it.p;if(ve==="title"){let g=t*.012+2.2,y=xs.x-19,p=23;Ne.position.set(y+Math.sin(g)*2.5,$e.ground(y,p)+4.2,p+Math.cos(g)*2.5),Ne.lookAt(xs.x+34,9.5,-26),Ne.fov=50,Ne.updateProjectionMatrix();return}let s=ve==="talk"&&it.talk&&it.f.find(g=>g.id===it.talk.id);if(s){let g=Math.atan2(i.x-s.x,i.z-s.z)+.34,y=s.y+(Ts.get(s.id)?.eye??1.64)*(s.size??1);Ne.position.set(s.x+Math.sin(g)*1.3,y-.02,s.z+Math.cos(g)*1.3),Ne.lookAt(s.x+Math.cos(g)*.02,y-.24,s.z-Math.sin(g)*.02),Ne.fov=44,Ne.near=.1,Ne.updateProjectionMatrix(),e&&(e.g.visible=!1);return}let r=En(i),a=r.ammo&&(Pt.guard||i.act?.k==="draw")&&!i.mount;if(xa+=((a?1:0)-xa)*Math.min(1,n*9),bo+=((!i.mount&&Di(it,7).some(g=>g.aware)?1:0)-bo)*Math.min(1,n*3),bo>.3&&!r.ammo&&!i.sprint&&i.hp>0){let g=null,y=4.6;for(let p of it.f)if(p.hp>0&&p.aware&&ns(p,i)){let m=Math.hypot(p.x-i.x,p.z-i.z),v=Math.abs(dn(Math.atan2(p.x-i.x,p.z-i.z),fi));v<1&&m+v*2<y&&(y=m+v*2,g=p)}g&&(fi+=dn(Math.atan2(g.x-i.x,g.z-i.z),fi)*Math.min(1,n*3.2))}let o=fi+(Es||r.ammo?0:bo*.36);So.set(Math.sin(o)*Math.cos(Ar),Math.sin(Ar),Math.cos(o)*Math.cos(Ar));let l=-Math.cos(fi),c=Math.sin(fi),h=Ts.get(i.id),u=(h?.eye??1.64)+(i.mount?1.38:0)+0;wo=wo===null||Math.abs(wo-i.y)>4?i.y:ye(wo,i.y,1-Math.exp(-14*n));let d;if(Es&&i.hp>0)bs.set(i.x+Math.sin(i.yaw)*.1,wo+(i.mount?2.05:u)+.03,i.z+Math.cos(i.yaw)*.1),d=ye(74,48,xa)+(i.sprint?4:0),Ne.near=.06;else{let g=ve==="talk"?.95:ye(i.mount?.2:ye(.52,.62,bo),.62,xa),y=ye(i.mount?5.4:ye(3.1,2.9,bo),1.45,xa);Te.near.value=Es?.35:y,ju+=(y-ju)*Math.min(1,n*4),rd.set(i.x,wo+(i.mount?2.2:1.62-(i.crouch?.38:0)),i.z),um.set(rd.x+l*g,rd.y,rd.z+c*g);let p=1;for(let m=1;m<=12;m++){let v=m/12;if(ga.copy(um).addScaledVector(So,-ju*v),ga.y<$e.ground(ga.x,ga.z)+.28||$e.inBox(ga.x,ga.y,ga.z,.25)){p=(m-1)/12;break}}ad=p<ad?p:ye(ad,p,Math.min(1,n*4)),bs.copy(um).addScaledVector(So,-ju*ad),bs.y=Math.max(bs.y,$e.ground(bs.x,bs.z)+.25),d=ye(60,44,xa)+(i.sprint?5:i.mount?it.horse.v*.7:0),Ne.near=.1}ai=Math.max(0,ai-n*2.4);let f=ai*ai*.09;bs.x+=Math.sin(t*61)*f,bs.y+=Math.sin(t*73)*f,Ne.position.copy(bs),Ne.lookAt(ws.copy(bs).add(So)),Ne.fov+=(d-Ne.fov)*Math.min(1,n*8),Ne.updateProjectionMatrix()}var ad=1,dE=new Hn(.022,.03,.62,7).translate(0,.18,0),fE=new Mn({color:"#4b3523",roughness:.9}),Uy=[];function pE(n,t,e,i){if(!(n.war&&n.hp>0&&Te.night.value>.35&&n.id%3<2&&["gleaner","lancer"].includes(n.kind)&&t.r)){t.torch&&(t.torch.visible=!1);return}t.torch||t.g.add(t.torch=new Ee(dE,fE)),t.torch.visible=!0,t.torch.position.copy(t.r.wp[t.r.b.ix.LHand??0]),t.torch.updateWorldMatrix(!0,!1),ws.set(0,.5,0).applyMatrix4(t.torch.matrixWorld),Uy.push({x:ws.x,y:ws.y-1,z:ws.z}),i<90&&Math.random()<e*60&&Yn.add(ws.x,ws.y,ws.z,(Math.random()-.5)*.3,.9+Math.random()*.8,(Math.random()-.5)*.3,.07+Math.random()*.08,.26,[4,1.3,.22])}function mE(n,t){let e=it.p,i=new Set,s=vs(it);it.horse.graze=!e.mount,ud.update(it.horse,n,t);for(let[o,l]of ma)!it.f.some(c=>c.id===o)&&!it.carts.some(c=>c.id===o)&&(_n.remove(l.g),ma.delete(o));for(let o of it.f)if(o.horse&&Math.hypot(o.x-e.x,o.z-e.z)<150){let l=ma.get(o.id);l||(l=new Tr(!1),ma.set(o.id,l),_n.add(l.g)),l.update(o.horse,n,t)}for(let[o,l]of ed)it.carts.some(c=>c.id===o)||(_n.remove(l.g),ed.delete(o));for(let o of it.carts){let l=ed.get(o.id);if(l||(l=Yx(o),ed.set(o.id,l),_n.add(l.g)),l.update(o,$e),o.horse){let c=ma.get(o.id);c||(c=new Tr(!1),ma.set(o.id,c),_n.add(c.g)),c.update(o.horse,n,t)}}YT(it.gate.hp);for(let o of it.f){let l=Math.hypot(o.x-e.x,o.z-e.z);if(l>130&&!o.you)continue;i.add(o.id);let c=Ts.get(o.id);if(c&&(c.of!==o||o.you&&c.key!=="you"+it.armorLv)&&(_n.remove(c.g),c=null),c||(c=o.k.beast?new Tr(!0):new jl(o,it.armorLv),c.of=o,Ts.set(o.id,c),_n.add(c.g)),o.k.beast)c.update(o,n,t);else{pE(o,c,n,l);let h=En(o),u=o.you,d=u&&h.ammo&&(Pt.guard||o.act?.k==="draw");c.update(o,n,{t,far:Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z),ground:$e.ground,seat:o.you?ud.seat:ma.get(o.id)?.seat,gaze:it.talk?.id===o.id&&ve==="talk"?Ne.position:null,talk:it.talk&&ve==="talk"?o.id===it.talk.id?1:u?2:0:0,fighting:u?s||Pt.atk||Pt.guard:o.aware,pitch:u?Ar:o.pitch??0,aim:d,fp:u&&Es&&ve!=="title"&&o.hp>0,look:u?qt(dn(fi,o.yaw),-1,1)*(s?0:.8):l<6&&!o.aware&&o.side==="watch"?qt(dn(Math.atan2(e.x-o.x,e.z-o.z),o.yaw),-1,1):0})}}for(let[o,l]of Ts)i.has(o)||(_n.remove(l.g),Ts.delete(o));for(;om.length<it.shots.length;){let o=new Ee(KT,QT);_n.add(o),om.push(o)}om.forEach((o,l)=>{let c=it.shots[l];o.visible=!!c&&!(c.stuck&&c.t>90),o.visible&&(o.position.set(c.x,c.y,c.z),o.lookAt(ws.set(c.x+c.vx,c.y+c.vy,c.z+c.vz)),o.translateZ(-.6))}),Ry.herbs.forEach((o,l)=>o.visible=$e.herbs[l].on),am.chests.forEach((o,l)=>o.rotation.x+=(($e.chests[l].open?-1.5:0)-o.rotation.x)*Math.min(1,n*4)),am.banners.forEach(o=>o.g.visible=o.id==="quay"||$e.bells.find(l=>l.id===o.id)?.rung),Js&&(Js.t+=n,am.bells[Js.i].rotation.z=Math.sin(Js.t*3.3)*.5*Math.max(0,1-Js.t/13),Js.t>13&&(Js=null));let r=[...$e.fires,...Uy.splice(0)].map(o=>({f:o,d:Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z)})).sort((o,l)=>o.d-l.d);if(JT.forEach((o,l)=>{let c=r[l];o.position.set(c.f.x,c.f.y+1,c.f.z),o.intensity=c.d<70?(9+Math.sin(t*11+l)*1.3+Math.sin(t*23)*.9)*(.35+Te.night.value):0}),r[0].d<40&&Math.random()<n*9&&Yn.add(r[0].f.x+(Math.random()-.5)*.4,r[0].f.y+.7,r[0].f.z+(Math.random()-.5)*.4,(Math.random()-.5)*.5,1.2+Math.random(),(Math.random()-.5)*.5,.025,1.6,[4,1.3,.25]),r[0].d<60&&Math.random()<n*7&&Yn.add(r[0].f.x,r[0].f.y+1.4,r[0].f.z,.25+Math.random()*.2,.7,.1,1.1,4,[.28,.27,.26],.09,-.05),it.clock%24>4)for(let o of hE)Math.random()<n*7&&Math.hypot(o.x-Ne.position.x,o.z-Ne.position.z)<110&&Yn.add(o.x+Math.random()*.2,o.y,o.z,.3+Math.random()*.15,.7+Math.random()*.3,.1,.5+Math.random()*.3,7,[.42,.42,.43].map(l=>l*(1-Te.night.value*.85)),.16,-.01);if(ya&&(ya.t-=n)>0)for(let o=0;o<3;o++){let l=Math.random,c=ya.x+(l()-.5)*1.4,h=ya.z+(l()-.5)*2.2;Yn.add(c,ya.y+.3+l()*.6,h,(l()-.5)*.4,1.6+l()*1.6,(l()-.5)*.4,.06+l()*.1,.9,[4,1.2,.2]),o&&Yn.add(c,ya.y+1.8,h,.5+l()*.4,1.3+l(),(l()-.5)*.4,.5,4,[.05,.05,.05],.45)}let a=e.v;if(a>.4&&e.hp>0&&(hm+=a*n/(e.mount?1.25:.62+a*.07),hm>1)){hm=0;let o=e.y<-.1?"water":e.y>$e.height(e.x,e.z)+.3||$e.roadDist(e.x,e.z)<2?"stone":"";e.mount?(Je.hoof(),a>6&&Yn.burst(3,e.x,e.y+.1,e.z,.8,.3,.9,[.3,.25,.18],.18,.3)):e.crouch||Je.step(a>4,o),o==="water"&&Yn.burst(8,e.x,0,e.z,1.4,.05,.4,[.6,.65,.65],.7)}Te.night.value>.5&&Iy!=="shard"&&Math.random()<n*7?Yn.add(e.x+(Math.random()-.5)*26,e.y+.5+Math.random()*1.6,e.z+(Math.random()-.5)*26,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,.05,3.5,[1.6,2.3,.5]):Te.night.value<.3&&Math.random()<n*8&&Yn.add(e.x+(Math.random()-.5)*22,e.y+Math.random()*4,e.z+(Math.random()-.5)*22,.35,.02,.15,.022,5,[1.1,1,.75],.55),Yn.step(n)}var To=new k,gE=new Bt(.55,.03,.01),Ay=performance.now();function Fy(n){requestAnimationFrame(Fy);let t=n-Ay,e=Math.min(200,t);Ay=n,(!document.hidden&&t<400&&!As.has("still")&&Oi.frame(e)||Cy!==Oi.level)&&dd();let i=Math.min(.05,e/1e3);i<=0||zy(i,e/1e3)}function zy(n,t){Te.time.value+=n;let e=Te.time.value,i=it.p,s=tE(n);if(Pt.ax*=.9,Pt.ay*=.9,ve==="play"||ve==="talk"||ve==="dead"){let h=w=>ac.has(w)?1:0,u=h("KeyD")+h("ArrowRight")-h("KeyA")-h("ArrowLeft")+Pt.sx+(s?.x??0),d=h("KeyW")+h("ArrowUp")-h("KeyS")-h("ArrowDown")-Pt.sy-(s?.y??0),f=Math.sin(fi),g=Math.cos(fi),y=En(i),p=Pt.atk||!!s?.atk,m=Pt.guard||!!s?.guard,v=vs(it),_=h("ShiftLeft")||h("ShiftRight")||Pt.far||s?.run,M={mx:d*f-u*g,mz:d*g+u*f,yaw:fi,pitch:Ar+(y.ammo==="arrows"?.022:.012),dir:Pt.dir,atk:p,guard:m,run:_,crouch:Pt.crouch,face:Es||v&&!_||p||m,use:Pt.use,heal:Pt.heal,hone:Pt.hone,dodge:Pt.dodge,horse:Pt.horse,swap:Pt.swap};_&&Pt.crouch&&(Pt.crouch=!1);for(let w of["use","heal","hone","dodge","horse"])Pt[w]=!1;Pt.swap=null,cd>0&&(cd-=n,n*=.12),td+=n;let S=0;for(;td>=1/60&&S++<4;)td-=1/60,dp(it,M,1/60),M.use=M.heal=M.hone=M.dodge=M.horse=!1,M.swap=null;if(S===0&&(M.use||M.heal||M.hone||M.dodge||M.horse||M.swap))for(let w of["use","heal","hone","dodge","horse","swap"])Pt[w]=M[w];S>4&&(td=0),cE(),Ny(),i.hp<=0&&it.over&&it.time-it.over>1.1&&ve!=="dead"&&pn("dead"),it.met.peace&&!it.met.ended&&ve==="play"&&!it.talk&&!v&&(jT+=n)>3&&pn("end"),e-My>20&&!v&&(My=e,Io())}else if(ve==="title"){it.clock+=n/60;for(let h of it.f)h.v=0}ld-=n,ld<0&&(ld=70+Math.random()*120,hd=Math.random()<.28?.5+Math.random()*.5:0),Eo+=qt(hd-Eo,-n*.05,n*.05),Te.wet.value=Eo,Te.wind.value=.8+Eo*.9,ve!=="book"&&ve!=="pause"&&mE(n,e),uE(t>.2?.016:Math.min(.05,t),e);let r=Ne.position;va.uC.value.copy(r).addScaledVector(So.set(0,0,-1).applyQuaternion(Ne.quaternion).setY(0).normalize(),30),va.uN.value.copy(r).addScaledVector(So,8),Ry.near(r.x,r.z,[34,44,58,70,84][Oi.level]),va.uF.value.set(i.x,i.z,0,0);let a=Ul(r.x,r.z);zn.update(it.clock,ve==="title"?ws.set(xs.x-8,3,0):i,r,a,n);let o=XT.material.uniforms;o.sunD.value.copy(zn.dir),o.sunC.value.copy(zn.u.sunC.value),o.sky.value.copy(zn.u.top.value),o.hor.value.copy(zn.u.hor.value),(ve==="play"||ve==="talk")&&aE(),od=Math.max(0,od-t*1.8),Math.floor(e*4)!==Math.floor((e-n)*4)&&xy({region:a,fight:ve!=="title"&&vs(it)?1:0,night:Te.night.value>.5,rain:Eo,high:qt((r.y-14)/35),ride:i.mount?it.horse.v/12:0,water:1-le(8,60,Math.abs(r.x-Li(r.z))),fire:1-le(2,14,Math.min(...$e.fires.map(h=>Math.hypot(h.x-r.x,h.z-r.z))))}),Ne.updateMatrixWorld(),To.copy(zn.dir).multiplyScalar(500).add(r).project(Ne);let l=To.z<1&&Math.abs(To.x)<1.5&&Math.abs(To.y)<1.5&&zn.dir.y>-.05,c=ve==="play"&&i.hp>0?qt(.45-i.hp/i.max)*(.9+Math.sin(e*5)*.25):0;{let h=zn.sun.shadow;h.autoUpdate=Oi.level>2,(by=!by)&&(h.needsUpdate=!0)}gm.render(_n,Ne,{time:e,dens:zn.dens,low:zn.low,fogC:zn.fog,sunCol:zn.col,sunD:zn.dir,sun:[To.x*.5+.5,To.y*.5+.5],sunOn:l?1:0,sunVis:0,flash:Math.max(od,c),ca:.003,fade:1,sat:i.hp>0?.94:.4,tint:gE})}eE();requestAnimationFrame(Fy);As.has("dev")&&(window.OW={X:{...Nu,talkNow:Bu,choose:Ip,ROADS:ys},scene:_n,people:Ts,horse:ud,Person:jl,Beast:Tr,DEV:Ao,get S(){return it},W:$e,G:fp,cam:Ne,tuner:Oi,sky:zn,M:Pt,step:zy,begin:pm,setMode:pn,set yaw(n){fi=n},set pitch(n){Ar=n},set fp(n){Es=n},info:()=>rs.info.render,post:gm});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
