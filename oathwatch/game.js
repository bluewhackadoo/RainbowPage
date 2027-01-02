var Tx=Object.defineProperty;var Ax=(n,t)=>{for(var e in t)Tx(n,e,{get:t[e],enumerable:!0})};var bm=0,Ad=1,wm=2;var Lr=1,Sm=2,Co=3,Js=0,Ln=1,Qe=2,Dr=0,Io=1,nl=2,Rd=3,Cd=4,Em=5;var Nr=100,Tm=101,Am=102,Rm=103,Cm=104,Im=200,Pm=201,Lm=202,Dm=203,Id=204,Pd=205,Nm=206,Um=207,Fm=208,Om=209,km=210,Bm=211,zm=212,Hm=213,Gm=214,xc=0,_c=1,yc=2,mo=3,vc=4,Mc=5,bc=6,wc=7,ih=0,Vm=1,Wm=2,gi=0,Ld=1,Dd=2,Nd=3,Ud=4,Fd=5,Od=6,kd=7,pd="attached",sh="detached",Bd=300,Ss=301,Ks=302,il=303,sl=304,vs=1e3,Qi=1001,Sc=1002,tn=1003,rh=1004;var zd=1005;var rn=1006,Xm=1007;var ki=1008;var Dn=1009,Hd=1010,Gd=1011,Po=1012,oh=1013,Bi=1014,Sn=1015,Jn=1016,ah=1017,lh=1018,Ur=1020,Vd=35902,Wd=35899,Xd=1021,qd=1022,xi=1023,ts=1026,ns=1027,Lo=1028,ch=1029,Qs=1030,hh=1031;var uh=1033,rl=33776,ol=33777,al=33778,ll=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,xh=37492,_h=37496,yh=37488,vh=37489,cl=37490,Mh=37491,bh=37808,wh=37809,Sh=37810,Eh=37811,Th=37812,Ah=37813,Rh=37814,Ch=37815,Ih=37816,Ph=37817,Lh=37818,Dh=37819,Nh=37820,Uh=37821,Fh=36492,Oh=36494,kh=36495,Bh=36283,zh=36284,hl=36285,Hh=36286;var Sa=2300,Ec=2301,mc=2302,md=2303,gd=2400,xd=2401,_d=2402;var qm=3200;var ul=0,Ym=1,_i="",fn="srgb",Sr="srgb-linear",Ea="linear",Be="srgb";var gc=7680;var $m=519,Zm=512,Jm=513,Km=514,Yd=515,Qm=516,jm=517,$d=518,Zd=519,t0=35044;var Jd="300 es",pi=2e3,go=2001;function Rx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cx.Float16Array=Float16Array);function Ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){let n=Ta("canvas");return n.style.display="block",n}var Pp={},xo=null;function Kd(...n){let t="THREE."+n.shift();xo?xo("log",t,...n):console.log(t,...n)}function n0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=n0(n);let t="THREE."+n.shift();if(xo)xo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=n0(n);let t="THREE."+n.shift();if(xo)xo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ji(...n){let t=n.join(" ");t in Pp||(Pp[t]=!0,Yt(...n))}function i0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var s0={[xc]:xc,[yc]:bc,[vc]:vc,[mo]:Mc,[_c]:_c,[bc]:yc,[wc]:wc,[Mc]:mo},es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ku=Math.PI/180,Tc=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Px(n,t){return(n%t+t)%t}function Bu(n,t,e){return(1-e)*n+e*t}function Gh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*_;p<0&&(u=-u,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+_*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new U,Lp=new Ke,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],y=s[1],b=s[4],M=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*p+a*b+l*E,r[6]=o*g+a*M+l*x,r[1]=c*_+h*y+d*A,r[4]=c*p+h*b+d*E,r[7]=c*g+h*M+d*x,r[2]=u*_+f*y+m*A,r[5]=u*p+f*b+m*E,r[8]=u*g+f*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(t,e)),this}rotate(t){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-t)),this}translate(t,e){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hu=new re,Dp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nx(){let n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:t,whitePoint:i,transfer:Ea,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Se=Nx();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jr===void 0&&(jr=Ta("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ux=0,_o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Fx=0,Vu=new U,Cn=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=rn,o=ki,a=xi,l=Dn,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Fr(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Bd;Cn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,A=(g+1)/2,E=(h+u)/4,x=(d+_)/4,S=(m+p)/4;return b>M&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Er=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,_,p)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),r=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ox,t,kx)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Bs.crossVectors(i,ii),Bs.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Bs.crossVectors(i,ii)),Bs.normalize(),Fl.crossVectors(ii,Bs),s[0]=Bs.x,s[4]=Fl.x,s[8]=ii.x,s[1]=Bs.y,s[5]=Fl.y,s[9]=ii.y,s[2]=Bs.z,s[6]=Fl.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],y=i[3],b=i[7],M=i[11],A=i[15],E=s[0],x=s[4],S=s[8],v=s[12],w=s[1],C=s[5],I=s[9],P=s[13],D=s[2],O=s[6],W=s[10],H=s[14],$=s[3],G=s[7],N=s[11],V=s[15];return r[0]=o*E+a*w+l*D+c*$,r[4]=o*x+a*C+l*O+c*G,r[8]=o*S+a*I+l*W+c*N,r[12]=o*v+a*P+l*H+c*V,r[1]=h*E+d*w+u*D+f*$,r[5]=h*x+d*C+u*O+f*G,r[9]=h*S+d*I+u*W+f*N,r[13]=h*v+d*P+u*H+f*V,r[2]=m*E+_*w+p*D+g*$,r[6]=m*x+_*C+p*O+g*G,r[10]=m*S+_*I+p*W+g*N,r[14]=m*v+_*P+p*H+g*V,r[3]=y*E+b*w+M*D+A*$,r[7]=y*x+b*C+M*O+A*G,r[11]=y*S+b*I+M*W+A*N,r[15]=y*v+b*P+M*H+A*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=l*f-c*u,b=a*f-c*d,M=a*u-l*d,A=o*f-c*h,E=o*u-l*h,x=o*d-a*h;return e*(_*y-p*b+g*M)-i*(m*y-p*A+g*E)+s*(m*b-_*A+g*x)-r*(m*M-_*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*a-i*o,b=e*l-s*o,M=e*c-r*o,A=i*l-s*a,E=i*c-r*a,x=s*c-r*l,S=h*_-d*m,v=h*p-u*m,w=h*g-f*m,C=d*p-u*_,I=d*g-f*_,P=u*g-f*p,D=y*P-b*I+M*C+A*w-E*v+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*P-l*I+c*C)*O,t[1]=(s*I-i*P-r*C)*O,t[2]=(_*x-p*E+g*A)*O,t[3]=(u*E-d*x-f*A)*O,t[4]=(l*w-o*P-c*v)*O,t[5]=(e*P-s*w+r*v)*O,t[6]=(p*M-m*x-g*b)*O,t[7]=(h*x-u*M+f*b)*O,t[8]=(o*I-a*w+c*S)*O,t[9]=(i*w-e*I-r*S)*O,t[10]=(m*E-_*M+g*y)*O,t[11]=(d*M-h*E-f*y)*O,t[12]=(a*v-o*C-l*S)*O,t[13]=(e*C-i*v+s*S)*O,t[14]=(_*b-m*A-p*y)*O,t[15]=(h*A-d*b+u*y)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,_=o*h,p=o*d,g=a*d,y=l*c,b=l*h,M=l*d,A=i.x,E=i.y,x=i.z;return s[0]=(1-(_+g))*A,s[1]=(f+M)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(u+g))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(m+b)*x,s[9]=(p-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=to.set(s[0],s[1],s[2]).length(),a=to.set(s[4],s[5],s[6]).length(),l=to.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,h=1/a,d=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===go)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===pi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===go)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},to=new U,Ci=new Qt,Ox=new U(0,0,0),kx=new U(1,1,1),Bs=new U,Fl=new U,ii=new U,Up=new Qt,Fp=new Ke,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Up.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Up,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,Op=new U,eo=new Ke,fs=new Qt,Ol=new U,da=new U,zx=new U,Hx=new Ke,kp=new U(1,0,0),Bp=new U(0,1,0),zp=new U(0,0,1),Hp={type:"added"},Gx={type:"removed"},no={type:"childadded",child:null},Wu={type:"childremoved",child:null},Xu=!0,qu=!0,In=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Vn,i=new Ke,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new re}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Xu,this.matrixWorldAutoUpdate=qu,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(kp,t)}rotateY(t){return this.rotateOnAxis(Bp,t)}rotateZ(t){return this.rotateOnAxis(zp,t)}translateOnAxis(t,e){return Op.copy(t).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kp,t)}translateY(t){return this.translateOnAxis(Bp,t)}translateZ(t){return this.translateOnAxis(zp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ol.copy(t):Ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(da,Ol,this.up):fs.lookAt(Ol,da,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(fs),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hp),no.child=t,this.dispatchEvent(no),no.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gx),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hp),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu=t}};In.DEFAULT_UP=new U(0,1,0);var mi=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Yu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Px(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yu(o,r,t+1/3),this.g=Yu(o,r,t),this.b=Yu(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=r0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Se.workingToColorSpace(Hn.copy(this),t),Math.round(me(Hn.r*255,0,255))*65536+Math.round(me(Hn.g*255,0,255))*256+Math.round(me(Hn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=fn){Se.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(_r),Ii.s===0&&(Ii.h=_r.h),_r.s===0&&(_r.h=Ii.h);let i=Bu(Ii.h,_r.h,e),s=Bu(Ii.s,_r.s,e),r=Bu(Ii.l,_r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new zt;zt.NAMES=r0;var Ms=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new U,ps=new U,$u=new U,ms=new U,io=new U,so=new U,Gp=new U,Zu=new U,Ju=new U,Ku=new U,Qu=new ve,ju=new ve,td=new ve,Ra=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),ps.subVectors(i,e),$u.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(ps),l=Pi.dot($u),c=ps.dot(ps),h=ps.dot($u),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qu.setScalar(0),ju.setScalar(0),td.setScalar(0),Qu.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,i),td.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(td,r.z),o}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),ps.subVectors(t,e),Pi.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Pi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;io.subVectors(s,i),so.subVectors(r,i),Zu.subVectors(t,i);let l=io.dot(Zu),c=so.dot(Zu);if(l<=0&&c<=0)return e.copy(i);Ju.subVectors(t,s);let h=io.dot(Ju),d=so.dot(Ju);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(io,o);Ku.subVectors(t,r);let f=io.dot(Ku),m=so.dot(Ku);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(so,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Gp.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Gp,a);let g=1/(p+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(io,o).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(t.matrixWorld),this.union(kl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),Bl.subVectors(this.max,fa),ro.subVectors(t.a,fa),oo.subVectors(t.b,fa),ao.subVectors(t.c,fa),!ed(Wx,ro,oo,ao,Bl)))return!1;zs.subVectors(oo,ro),Hs.subVectors(ao,oo),yr.subVectors(ro,ao);let e=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-yr.z,yr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,yr.z,0,-yr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-yr.y,yr.x,0];return ed(e,ro,oo,ao,Bl)?(zl.crossVectors(zs,Hs),e=[zl.x,zl.y,zl.z],ed(e,ro,oo,ao,Bl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new U,new U,new U,new U,new U,new U,new U,new U],Li=new U,kl=new Ni,ro=new U,oo=new U,ao=new U,zs=new U,Hs=new U,yr=new U,fa=new U,Bl=new U,zl=new U,vr=new U,Wx=[1,0,0,0,1,0,0,0,1];function ed(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=t.dot(vr),c=e.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new U,Hl=new ft,Xx=0,ae=class extends es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=t0,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Qd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hl.fromBufferAttribute(this,e),Hl.applyMatrix3(t),this.setXY(e,Hl.x,Hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dx(t,this.array)}};var vo=class extends ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mo=class extends ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},qx=new Ni,pa=new U,nd=new U,Wn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(nd)),this.expandByPoint(pa.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yx=0,fi=new Qt,id=new In,lo=new U,si=new Ni,ma=new Ni,Ji=new U,Gl=new U,Vl=new U,Te=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rx(t)?Mo:vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return id.lookAt(t),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,si.min),Vl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Vl)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Gl.addVectors(si.min,ma.min),Vl.addVectors(si.max,ma.max),si.expandByPoint(Gl),si.expandByPoint(Vl)):(si.expandByPoint(ma.min),si.expandByPoint(ma.max))}si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ji));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ji.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(t,c),Ji.add(lo)),s=Math.max(s,i.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let v=0;v<i.count;v++)a[v]=new U,l[v]=new U;let h=new U,d=new U,u=new U,f=new ft,m=new ft,_=new ft,p=new U,g=new U;function y(v,w,C){c[v]=c[w]=c[C]=1,h.fromBufferAttribute(i,v),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,C),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(I),a[v].add(p),a[w].add(p),a[C].add(p),l[v].add(g),l[w].add(g),l[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let v=0,w=b.length;v<w;++v){let C=b[v],I=C.start,P=C.count;for(let D=I,O=Math.min(t.count,I+P);D<O;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new U,A=new U,E=new U,x=new U;function S(v){E.fromBufferAttribute(s,v),x.copy(E);let w=a[v];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,w);let I=A.dot(l[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,I)}for(let v=0,w=i.count;v<w;++v)c[v]&&S(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ji.fromBufferAttribute(t,e),Ji.normalize(),t.setXYZ(e,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new ae(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sd=new U,$x=new U,Zx=new re,Di=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sd.subVectors(i,e).cross($x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zx.getNormalMatrix(t),s=this.coplanarPoint(sd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jx=0,Ui=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Io,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new U,rd=new U,Wl=new U,Xl=new U,Tr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rd.copy(t).add(e).multiplyScalar(.5),Wl.copy(e).sub(t).normalize(),Xl.copy(this.origin).sub(rd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wl),a=Xl.dot(this.direction),l=-Xl.dot(Wl),c=Xl.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rd).addScaledVector(Wl,u),f}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,y=i.y-o.y,b=i.z-o.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),x,S,v,w,C,I,P,D,O,W,H,$;if(M>=A&&M>=E?(v=l,I=d,O=m,$=g,l>=0?(x=c,S=h,w=u,C=f,P=_,D=p,W=y,H=b):(x=h,S=c,w=f,C=u,P=p,D=_,W=b,H=y)):A>=E?(v=c,I=u,O=_,$=y,c>=0?(x=h,S=l,w=f,C=d,P=p,D=m,W=b,H=g):(x=l,S=h,w=d,C=f,P=m,D=p,W=g,H=b)):(v=h,I=f,O=p,$=b,h>=0?(x=l,S=c,w=d,C=u,P=m,D=_,W=g,H=y):(x=c,S=l,w=u,C=d,P=_,D=m,W=y,H=g)),v===0)return null;let G=x/v,N=S/v,V=1/v,Y=w-G*I,lt=C-N*I,z=P-G*O,K=D-N*O,rt=W-G*$,at=H-N*$,nt=rt*K-at*z,pt=Y*at-lt*rt,Et=z*lt-K*Y;if(s){if(nt<0||pt<0||Et<0)return null}else if((nt<0||pt<0||Et<0)&&(nt>0||pt>0||Et>0))return null;let gt=nt+pt+Et;if(gt===0)return null;let Xt=V*(nt*I+pt*O+Et*$);return(gt>0?Xt<0:Xt>0)?null:this.at(Xt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ic=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vp=new Qt,Mr=new Tr,ql=new Wn,Wp=new U,Yl=new U,$l=new U,Zl=new U,Xp=new U,qp=new U,Yp=new U,Jl=new ft,Kl=new ft,Ql=new ft,od=new ve,jl=new ve,$p=new U,tc=new U,Ae=class extends In{constructor(t=new Te,e=new Ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){jl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(od.fromBufferAttribute(o[c],e),a?jl.addScaledVector(od,d):jl.addScaledVector(od.sub(i),d))}i.add(jl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(ql.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ql,Wp)===null||Mr.origin.distanceToSquared(Wp)>(t.far-t.near)**2))&&(Vp.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=b;M<A;M+=3){let E=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=ec(this,g,t,i,c,h,d,E,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=ec(this,o,t,i,c,h,d,y,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=b;M<A;M+=3){let E=M,x=M+1,S=M+2;s=ec(this,g,t,i,c,h,d,E,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=p,b=p+1,M=p+2;s=ec(this,o,t,i,c,h,d,y,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Kx(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Js,a),l===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(tc);return c<e.near||c>e.far?null:{distance:c,point:tc.clone(),object:n}}function ec(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Yl),n.getVertexAttribute("position",l,$l),n.getVertexAttribute("position",c,Zl);let h=Kx(n,t,e,i,Yl,$l,Zl,$p);if(h){let d=new U;Ra.getBarycoord($p,Yl,$l,Zl,d),s&&(n.getVertexAttribute("uv",a,Jl),n.getVertexAttribute("uv",l,Kl),n.getVertexAttribute("uv",c,Ql),h.uv=new ft().addScaledVector(Jl,d.x).addScaledVector(Kl,d.y).addScaledVector(Ql,d.z)),r&&(n.getVertexAttribute("uv1",a,Jl),n.getVertexAttribute("uv1",l,Kl),n.getVertexAttribute("uv1",c,Ql),h.uv1=new ft().addScaledVector(Jl,d.x).addScaledVector(Kl,d.y).addScaledVector(Ql,d.z)),o&&(n.getVertexAttribute("normal",a,Xp),n.getVertexAttribute("normal",l,qp),n.getVertexAttribute("normal",c,Yp),h.normal=new U().addScaledVector(Xp,d.x).addScaledVector(qp,d.y).addScaledVector(Yp,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};Ra.getNormal(Yl,$l,Zl,u.normal),h.face=u,h.barycoord=d}return h}var ga=new ve,Zp=new ve,Jp=new ve,Kp=new ve,xa=new ve,nc=new U,ad=new Wn,Qp=new Qt,ld=new Tr,Ca=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pd,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,nc),this.boundingSphere.expandByPoint(nc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(s),t.ray.intersectsSphere(ad)!==!1&&(Qp.copy(s).invert(),ld.copy(t.ray).applyMatrix4(Qp),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ld)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(xa.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,xa),i.x=xa.x,i.y=xa.y,i.z=xa.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zp.fromBufferAttribute(s.attributes.skinIndex,t),Jp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ga.copy(e),e.set(0,0,0,0)):(ga.set(e.x,e.y,e.z,1),e.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Jp.getComponent(r);if(o!==0){let a=Zp.getComponent(r);Kp.copy(ga).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Kp,o)}}return e.isVector4&&(e.w=ga.w),e.applyMatrix4(this.bindMatrixInverse)}},bo=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fi=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=tn,h=tn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jp=new Qt,Qx=new Qt,Ia=class n{constructor(t=[],e=[]){this.uuid=Fr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Qx;jp.multiplyMatrices(a,e[r]),jp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Fi(e,t,t,xi,Sn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Yt("Skeleton: No bone found with UUID:",r),o=new bo),this.bones.push(o),this.boneInverses.push(new Qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Vs=class extends ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},co=new Qt,tm=new Qt,ic=[],em=new Ni,jx=new Qt,_a=new Ae,ya=new Wn,Ar=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,co),em.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(em)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,co),ya.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,co),tm.multiplyMatrices(i,co),_a.matrixWorld=tm,_a.raycast(t,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=r,l.object=this,e.push(l)}ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(s*this.count),s,this.count,Lo,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new Wn,t_=new ft(.5,.5),sc=new U,Ws=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,g-m,A-y).normalize(),s[1].setComponents(c+o,f+h,g+m,A+y).normalize(),s[2].setComponents(c+a,f+d,g+_,A+b).normalize(),s[3].setComponents(c-a,f-d,g-_,A-b).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,g-p,A-M).normalize();else if(s[4].setComponents(c-l,f-u,g-p,A-M).normalize(),e===pi)s[5].setComponents(c+l,f+u,g+p,A+M).normalize();else if(e===go)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=t_.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sc.x=s.normal.x>0?t.max.x:t.min.x,sc.y=s.normal.y>0?t.max.y:t.min.y,sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new Qt,Pc=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(nm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Lc=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dc=new U,Nc=new U,im=new Qt,va=new Tr,rc=new Wn,cd=new U,sm=new U,Uc=class extends In{constructor(t=new Te,e=new Lc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Dc.fromBufferAttribute(e,s-1),Nc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Dc.distanceTo(Nc);t.setAttribute("lineDistance",new se(i,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;im.copy(s).invert(),va.copy(t.ray).applyMatrix4(im);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){let g=h.getX(_),y=h.getX(_+1),b=oc(this,t,va,l,g,y,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(f),g=oc(this,t,va,l,_,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){let g=oc(this,t,va,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=oc(this,t,va,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Dc.fromBufferAttribute(a,s),Nc.fromBufferAttribute(a,r),e.distanceSqToSegment(Dc,Nc,cd,sm)>i)return;cd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cd);if(!(c<t.near||c>t.far))return{distance:c,point:sm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var rm=new U,om=new U,Pa=class extends Uc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rm.fromBufferAttribute(e,s),om.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rm.distanceTo(om);t.setAttribute("lineDistance",new se(i,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fc=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},am=new Qt,yd=new Tr,ac=new Wn,lc=new U,La=class extends In{constructor(t=new Te,e=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,t.ray.intersectsSphere(ac)===!1)return;am.copy(s).invert(),yd.copy(t.ray).applyMatrix4(am);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,_=f;m<_;m++){let p=c.getX(m);lc.fromBufferAttribute(d,p),lm(lc,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,_=f;m<_;m++)lc.fromBufferAttribute(d,m),lm(lc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lm(n,t,e,i,s,r,o){let a=yd.distanceSqToPoint(n);if(a<e){let l=new U;yd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends Cn{constructor(t=[],e=Ss,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Na=class extends Cn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Cn{constructor(t,e,i=Bi,s,r,o,a=tn,l=tn,c,h=ts,d=1){if(h!==ts&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends Oi{constructor(t,e=Bi,i=Ss,s,r,o=tn,a=tn,l,c=ts){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function m(_,p,g,y,b,M,A,E,x,S,v){let w=M/x,C=A/S,I=M/2,P=A/2,D=E/2,O=x+1,W=S+1,H=0,$=0,G=new U;for(let N=0;N<W;N++){let V=N*C-P;for(let Y=0;Y<O;Y++){let lt=Y*w-I;G[_]=lt*y,G[p]=V*b,G[g]=D,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[g]=E>0?1:-1,h.push(G.x,G.y,G.z),d.push(Y/x),d.push(1-N/S),H+=1}}for(let N=0;N<S;N++)for(let V=0;V<x;V++){let Y=u+V+O*N,lt=u+V+O*(N+1),z=u+(V+1)+O*(N+1),K=u+(V+1)+O*N;l.push(Y,lt,K),l.push(lt,z,K),$+=6}a.addGroup(f,$,v),f+=$,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],p=i/2,g=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function y(){let M=new U,A=new U,E=0,x=(e-t)/i;for(let S=0;S<=r;S++){let v=[],w=S/r,C=w*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,D=P*l+a,O=Math.sin(D),W=Math.cos(D);A.x=C*O,A.y=-w*i+p,A.z=C*W,d.push(A.x,A.y,A.z),M.set(O,x,W).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-w),v.push(m++)}_.push(v)}for(let S=0;S<s;S++)for(let v=0;v<r;v++){let w=_[v][S],C=_[v+1][S],I=_[v+1][S+1],P=_[v][S+1];(t>0||v!==0)&&(h.push(w,C,P),E+=3),(e>0||v!==r-1)&&(h.push(C,I,P),E+=3)}c.addGroup(g,E,0),g+=E}function b(M){let A=m,E=new ft,x=new U,S=0,v=M===!0?t:e,w=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*w,0),u.push(0,w,0),f.push(.5,.5),m++;let C=m;for(let I=0;I<=s;I++){let D=I/s*l+a,O=Math.cos(D),W=Math.sin(D);x.x=v*W,x.y=p*w,x.z=v*O,d.push(x.x,x.y,x.z),u.push(0,w,0),E.x=O*.5+.5,E.y=W*.5*w+.5,f.push(E.x,E.y),m++}for(let I=0;I<s;I++){let P=A+I,D=C+I;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xs=class n extends Zn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oc=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new U,M=new U,A=new U;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],M),f(e[E+2],A),l(b,M,A,y)}function l(y,b,M,A){let E=A+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let v=y.clone().lerp(M,S/E),w=b.clone().lerp(M,S/E),C=E-S;for(let I=0;I<=C;I++)I===0&&S===E?x[S][I]=v:x[S][I]=v.clone().lerp(w,I/C)}for(let S=0;S<E;S++)for(let v=0;v<2*(E-S)-1;v++){let w=Math.floor(v/2);v%2===0?(u(x[S][w+1]),u(x[S+1][w]),u(x[S][w])):(u(x[S][w+1]),u(x[S+1][w+1]),u(x[S+1][w]))}}function c(y){let b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=p(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(M,1-A)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],A=o[y+4],E=Math.max(b,M,A),x=Math.min(b,M,A);E>.9&&x<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){let y=new U,b=new U,M=new U,A=new U,E=new ft,x=new ft,S=new ft;for(let v=0,w=0;v<r.length;v+=9,w+=6){y.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),E.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),S.set(o[w+4],o[w+5]),A.copy(y).add(b).add(M).divideScalar(3);let C=p(A);_(E,w+0,y,C),_(x,w+2,b,C),_(S,w+4,M,C)}}function _(y,b,M,A){A<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new Qt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kc=class extends wo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var cm=new U,hm=new U,hd=new jd,ud=new jd,dd=new jd,bs=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(hm.subVectors(s[0],s[1]).add(s[0]),c=hm);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),hd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,p),ud.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,p),dd.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ud.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dd.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(hd.calc(l),ud.calc(l),dd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function um(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function e_(n,t){let e=1-n;return e*e*t}function n_(n,t){return 2*(1-n)*n*t}function i_(n,t){return n*n*t}function ba(n,t,e,i){return e_(n,t)+n_(n,e)+i_(n,i)}function s_(n,t){let e=1-n;return e*e*e*t}function r_(n,t){let e=1-n;return 3*e*e*n*t}function o_(n,t){return 3*(1-n)*n*n*t}function a_(n,t){return n*n*n*t}function wa(n,t,e,i,s){return s_(n,t)+r_(n,e)+o_(n,i)+a_(n,s)}var Oa=class extends ri{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends ri{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y),wa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends ri{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends ri{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends ri{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ba(t,s.x,r.x,o.x),ba(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends ri{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ba(t,s.x,r.x,o.x),ba(t,s.y,r.y,o.y),ba(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(um(a,l.x,c.x,h.x,d.x),um(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:bs,CubicBezierCurve:Oa,CubicBezierCurve3:Bc,EllipseCurve:wo,LineCurve:ka,LineCurve3:zc,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:za,SplineCurve:Rr}),Gc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ka(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ba(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Oa(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new wo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ws=class extends Ha{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function l_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=o0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=f_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ga(r,o,e,a,l,c,0),o}function o0(n,t,e,i,s){let r;if(s===S_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dm(o/i|0,n[o],n[o+1],r);return r&&So(r,r.next)&&(Wa(r),r=r.next),r}function Cr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(So(e,e.next)||je(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ga(n,t,e,i,s,r,o){if(!n)return;!o&&r&&__(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?h_(n,i,s,r):c_(n)){t.push(l.i,n.i,c.i),Wa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=u_(Cr(n),t),Ga(n,t,e,i,s,r,2)):o===2&&d_(n,t,e,i,s,r):Ga(Cr(n),t,e,i,s,r,1);break}}}function c_(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ma(s,a,r,l,o,c,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),_=Math.max(a,l,c),p=Math.max(h,d,u),g=vd(f,m,t,e,i),y=vd(_,p,t,e,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Ma(a,h,l,d,c,u,b.x,b.y)&&je(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Ma(a,h,l,d,c,u,M.x,M.y)&&je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Ma(a,h,l,d,c,u,b.x,b.y)&&je(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Ma(a,h,l,d,c,u,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function u_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!So(i,s)&&l0(i,e,e.next,s)&&Va(i,s)&&Va(s,i)&&(t.push(i.i,e.i,s.i),Wa(e),Wa(e.next),e=n=s),e=e.next}while(e!==n);return Cr(e)}function d_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M_(o,a)){let l=c0(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Ga(o,t,e,i,s,r,0),Ga(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function f_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=o0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(v_(c))}s.sort(p_);for(let r=0;r<s.length;r++)e=m_(s[r],e);return e}function p_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function m_(n,t){let e=g_(n,t);if(!e)return t;let i=c0(e,n);return Cr(i,i.next),Cr(e,e.next)}function g_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(So(n,e))return e;do{if(So(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&a0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Va(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&x_(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function x_(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function __(n,t,e,i){let s=n;do s.z===0&&(s.z=vd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y_(s)}function y_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function vd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function v_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function a0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ma(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&a0(n,t,e,i,s,r,o,a)}function M_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!b_(n,t)&&(Va(n,t)&&Va(t,n)&&w_(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||So(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function So(n,t){return n.x===t.x&&n.y===t.y}function l0(n,t,e,i){let s=hc(je(n,t,e)),r=hc(je(n,t,i)),o=hc(je(e,i,n)),a=hc(je(e,i,t));return!!(s!==r&&o!==a||s===0&&cc(n,e,t)||r===0&&cc(n,i,t)||o===0&&cc(e,n,i)||a===0&&cc(e,t,i))}function cc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function hc(n){return n>0?1:n<0?-1:0}function b_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&l0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Va(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function w_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function c0(n,t){let e=Md(n.i,n.x,n.y),i=Md(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dm(n,t,e,i){let s=Md(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Md(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bd=class{static triangulate(t,e,i=2){return l_(t,e,i)}},wr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];fm(t),pm(i,t);let o=t.length;e.forEach(fm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,pm(i,e[l]);let a=bd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var qs=class n extends Te{constructor(t=new ws([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:E_,b,M=!1,A,E,x,S;if(g){b=g.getSpacedPoints(h),M=!0,u=!1;let st=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,st),E=new U,x=new U,S=new U}u||(p=0,f=0,m=0,_=0);let v=a.extractPoints(c),w=v.shape,C=v.holes;!wr.isClockWise(w)&&(w=w.reverse());for(let st=0,yt=C.length;st<yt;st++){let mt=C[st];wr.isClockWise(mt)&&(C[st]=mt.reverse())}function P(st){let mt=10000000000000001e-36,Pt=st[0];for(let dt=1;dt<=st.length;dt++){let Ht=dt%st.length,Ft=st[Ht],he=Ft.x-Pt.x,fe=Ft.y-Pt.y,be=he*he+fe*fe,k=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),bt=mt*k*k;if(be<=bt){st.splice(Ht,1),dt--;continue}Pt=Ft}}P(w),C.forEach(P);let D=C.length,O=w;for(let st=0;st<D;st++){let yt=C[st];w=w.concat(yt)}function W(st,yt,mt){return yt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(yt,mt)}let H=w.length;function $(st,yt,mt){let Pt,dt,Ht,Ft=st.x-yt.x,he=st.y-yt.y,fe=mt.x-st.x,be=mt.y-st.y,k=Ft*Ft+he*he,bt=Ft*be-he*fe;if(Math.abs(bt)>Number.EPSILON){let Nt=Math.sqrt(k),jt=Math.sqrt(fe*fe+be*be),ut=yt.x-he/Nt,Le=yt.y+Ft/Nt,qt=mt.x-be/jt,Wt=mt.y+fe/jt,L=((qt-ut)*be-(Wt-Le)*fe)/(Ft*be-he*fe);Pt=ut+Ft*L-st.x,dt=Le+he*L-st.y;let T=Pt*Pt+dt*dt;if(T<=2)return new ft(Pt,dt);Ht=Math.sqrt(T/2)}else{let Nt=!1;Ft>Number.EPSILON?fe>Number.EPSILON&&(Nt=!0):Ft<-Number.EPSILON?fe<-Number.EPSILON&&(Nt=!0):Math.sign(he)===Math.sign(be)&&(Nt=!0),Nt?(Pt=-he,dt=Ft,Ht=Math.sqrt(k)):(Pt=Ft,dt=he,Ht=Math.sqrt(k/2))}return new ft(Pt/Ht,dt/Ht)}let G=[];for(let st=0,yt=O.length,mt=yt-1,Pt=st+1;st<yt;st++,mt++,Pt++)mt===yt&&(mt=0),Pt===yt&&(Pt=0),G[st]=$(O[st],O[mt],O[Pt]);let N=[],V,Y=G.concat();for(let st=0,yt=D;st<yt;st++){let mt=C[st];V=[];for(let Pt=0,dt=mt.length,Ht=dt-1,Ft=Pt+1;Pt<dt;Pt++,Ht++,Ft++)Ht===dt&&(Ht=0),Ft===dt&&(Ft=0),V[Pt]=$(mt[Pt],mt[Ht],mt[Ft]);N.push(V),Y=Y.concat(V)}let lt;if(p===0)lt=wr.triangulateShape(O,C);else{let st=[],yt=[];for(let mt=0;mt<p;mt++){let Pt=mt/p,dt=f*Math.cos(Pt*Math.PI/2),Ht=m*Math.sin(Pt*Math.PI/2)+_;for(let Ft=0,he=O.length;Ft<he;Ft++){let fe=W(O[Ft],G[Ft],Ht);pt(fe.x,fe.y,-dt),Pt===0&&st.push(fe)}for(let Ft=0,he=D;Ft<he;Ft++){let fe=C[Ft];V=N[Ft];let be=[];for(let k=0,bt=fe.length;k<bt;k++){let Nt=W(fe[k],V[k],Ht);pt(Nt.x,Nt.y,-dt),Pt===0&&be.push(Nt)}Pt===0&&yt.push(be)}}lt=wr.triangulateShape(st,yt)}let z=lt.length,K=m+_;for(let st=0;st<H;st++){let yt=u?W(w[st],Y[st],K):w[st];M?(x.copy(A.normals[0]).multiplyScalar(yt.x),E.copy(A.binormals[0]).multiplyScalar(yt.y),S.copy(b[0]).add(x).add(E),pt(S.x,S.y,S.z)):pt(yt.x,yt.y,0)}for(let st=1;st<=h;st++)for(let yt=0;yt<H;yt++){let mt=u?W(w[yt],Y[yt],K):w[yt];M?(x.copy(A.normals[st]).multiplyScalar(mt.x),E.copy(A.binormals[st]).multiplyScalar(mt.y),S.copy(b[st]).add(x).add(E),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,d/h*st)}for(let st=p-1;st>=0;st--){let yt=st/p,mt=f*Math.cos(yt*Math.PI/2),Pt=m*Math.sin(yt*Math.PI/2)+_;for(let dt=0,Ht=O.length;dt<Ht;dt++){let Ft=W(O[dt],G[dt],Pt);pt(Ft.x,Ft.y,d+mt)}for(let dt=0,Ht=C.length;dt<Ht;dt++){let Ft=C[dt];V=N[dt];for(let he=0,fe=Ft.length;he<fe;he++){let be=W(Ft[he],V[he],Pt);M?pt(be.x,be.y+b[h-1].y,b[h-1].x+mt):pt(be.x,be.y,d+mt)}}}rt(),at();function rt(){let st=s.length/3;if(u){let yt=0,mt=H*yt;for(let Pt=0;Pt<z;Pt++){let dt=lt[Pt];Et(dt[2]+mt,dt[1]+mt,dt[0]+mt)}yt=h+p*2,mt=H*yt;for(let Pt=0;Pt<z;Pt++){let dt=lt[Pt];Et(dt[0]+mt,dt[1]+mt,dt[2]+mt)}}else{for(let yt=0;yt<z;yt++){let mt=lt[yt];Et(mt[2],mt[1],mt[0])}for(let yt=0;yt<z;yt++){let mt=lt[yt];Et(mt[0]+H*h,mt[1]+H*h,mt[2]+H*h)}}i.addGroup(st,s.length/3-st,0)}function at(){let st=s.length/3,yt=0;nt(O,yt),yt+=O.length;for(let mt=0,Pt=C.length;mt<Pt;mt++){let dt=C[mt];nt(dt,yt),yt+=dt.length}i.addGroup(st,s.length/3-st,1)}function nt(st,yt){let mt=st.length;for(;--mt>=0;){let Pt=mt,dt=mt-1;dt<0&&(dt=st.length-1);for(let Ht=0,Ft=h+p*2;Ht<Ft;Ht++){let he=H*Ht,fe=H*(Ht+1),be=yt+Pt+he,k=yt+dt+he,bt=yt+dt+fe,Nt=yt+Pt+fe;gt(be,k,bt,Nt)}}}function pt(st,yt,mt){l.push(st),l.push(yt),l.push(mt)}function Et(st,yt,mt){Xt(st),Xt(yt),Xt(mt);let Pt=s.length/3,dt=y.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);ne(dt[0]),ne(dt[1]),ne(dt[2])}function gt(st,yt,mt,Pt){Xt(st),Xt(yt),Xt(Pt),Xt(yt),Xt(mt),Xt(Pt);let dt=s.length/3,Ht=y.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);ne(Ht[0]),ne(Ht[1]),ne(Ht[3]),ne(Ht[1]),ne(Ht[2]),ne(Ht[3])}function Xt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ne(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return T_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hc[s.type]().fromJSON(s)),new n(i,t.options)}},E_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-d),new ft(u,1-m),new ft(_,1-g)]:[new ft(a,1-l),new ft(h,1-d),new ft(f,1-m),new ft(p,1-g)]}};function T_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xa=class n extends Oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Eo=class n extends Te{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new U,u=new ft,f=new U,m=new U,_=new U,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=e;y++){let b=i+y*h*s,M=Math.sin(b),A=Math.cos(b);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*M,d.y=t[E].y,d.z=t[E].x*A,o.push(d.x,d.y,d.z),u.x=y/e,u.y=E/(t.length-1),a.push(u.x,u.y);let x=l[3*E+0]*M,S=l[3*E+1],v=l[3*E+0]*A;c.push(x,S,v)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let M=b+y*t.length,A=M,E=M+t.length,x=M+t.length+1,S=M+1;r.push(A,E,S),r.push(x,S,E)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xn=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-y,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let b=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;f.push(b,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qa=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let y=[],b=g/i,M=o+b*a,A=t*Math.cos(M),E=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let v=S/e,w=s+v*r;d.x=-E*Math.cos(w),d.y=A,d.z=E*Math.sin(w),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(v+x,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=h[g][y+1],M=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&f.push(b,M,E),(g!==i-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var To=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new U,f=new U,m=new U;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ir=class n extends Te{constructor(t=new za(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ft,h=new U,d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),y(),g()}function p(b){h=t.getPointAt(b/e,h);let M=o.normals[b],A=o.binormals[b];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,S=Math.sin(x),v=-Math.cos(x);l.x=v*M.x+S*A.x,l.y=v*M.y+S*A.y,l.z=v*M.z+S*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let A=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),x=(s+1)*b+M,S=(s+1)*(b-1)+M;m.push(A,E,S),m.push(E,x,S)}}function y(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(mm(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(mm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let s in i)t[s]=i[s]}return t}function mm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function A_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var h0={clone:Or,merge:Xn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=A_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vc=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wc=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ho(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-i;break;case _d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*i-e;break;case _d:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*_+.5*m,M=f*p-f*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+b*o[l+A]+M*o[d+A];return r}},Yc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},$c=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends Ys{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=f*u+m*2,y=d[g],b=d[g+1],M=t*u+m*2,A=h[M],E=h[M+1],x=P_(i,e,y,A,s);r[m]=u0(x,_,b,E,p)}return r}};function u0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function I_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function P_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=u0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=I_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),uc(t.settings)&&(i.settings={inTangents:ho(t.settings.inTangents,Array),outTangents:ho(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break;case md:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;uc(this.settings)&&(gm(this.settings.inTangents,t),gm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;uc(this.settings)&&(xm(this.settings.inTangents,t),xm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ix(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function xm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ec;var $s=class extends oi{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Sa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Jc.prototype.ValueTypeName="color";var Kc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Kc.prototype.ValueTypeName="number";var Qc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},$a=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends oi{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Sa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};jc.prototype.ValueTypeName="vector";var th=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new th,eh=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends Ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fd=new Qt,_m=new U,ym=new U,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_m.setFromMatrixPosition(t.matrixWorld),e.position.copy(_m),ym.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ym),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===go||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dc=new U,fc=new Ke,Ki=new U,Ka=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dc,fc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(dc,fc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new U,vm=new ft,Mm=new ft,Gn=class extends Ka{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ku*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,vm,Mm),e.subVectors(Mm,vm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ku*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wd=class extends Ja{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends Ao{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pr=class extends Ka{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sd=class extends Ja{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Sd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tl=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uo=-90,fo=1,Ro=class extends In{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(uo,fo,t,e);s.layers=this.layers,this.add(s);let r=new Gn(uo,fo,t,e);r.layers=this.layers,this.add(r);let o=new Gn(uo,fo,t,e);o.layers=this.layers,this.add(o);let a=new Gn(uo,fo,t,e);a.layers=this.layers,this.add(a);let l=new Gn(uo,fo,t,e);l.layers=this.layers,this.add(l);let c=new Gn(uo,fo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nh=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",L_=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",D_="[^"+ef.replace("\\.","")+"]",N_=/((?:WC+[\/:])*)/.source.replace("WC",nf),U_=/(WCOD+)?/.source.replace("WCOD",D_),F_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),O_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),k_=new RegExp("^"+N_+U_+F_+O_+"$"),B_=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],Ed=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(t){let e=k_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(i)||pc.includes(e.objectIndex)||pc.includes(s)||pc.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Ed;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ES=new Float32Array(1);var Td=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var _s=z_();function z_(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function H_(n){Math.abs(n)>65504&&Yt("DataUtils.toHalfFloat(): Value out of range."),n=me(n,-65504,65504),_s.floatView[0]=n;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function G_(n){let t=n>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(n&1023)]+_s.exponentTable[t],_s.floatView[0]}var el=class{static toHalfFloat(t){return H_(t)}static fromHalfFloat(t){return G_(t)}};function sf(n,t,e,i){let s=V_(i);switch(e){case Xd:return n*t;case Lo:return n*t/s.components*s.byteLength;case ch:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case hh:return n*t*2/s.components*s.byteLength;case qd:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case uh:return n*t*4/s.components*s.byteLength;case rl:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case al:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(n,16)*Math.max(t,8)/4;case dh:case ph:return Math.max(n,8)*Math.max(t,8)/2;case gh:case xh:case yh:case vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _h:case cl:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fh:case Oh:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bh:case zh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hl:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V_(n){switch(n){case Dn:case Hd:return{byteLength:1,components:1};case Po:case Gd:case Jn:return{byteLength:2,components:1};case ah:case lh:return{byteLength:2,components:4};case Bi:case oh:case Sn:return{byteLength:4,components:1};case Vd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K_(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let _=u[f],p=u[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let p=u[m];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j_=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sy=`#ifdef USE_AOMAP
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
#endif`,ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oy=`#ifdef USE_BATCHING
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
#endif`,ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uy=`#ifdef USE_IRIDESCENCE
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
#endif`,dy=`#ifdef USE_BUMPMAP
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,My=`#define PI 3.141592653589793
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
} // validated`,by=`vec3 transformedNormal = objectNormal;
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
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ky=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vy=`#ifdef USE_ANISOTROPY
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
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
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
#endif`,Zy=`uniform sampler2D dfgLUT;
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
}`,Jy=`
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,av=`#if defined( USE_POINTS_UV )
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
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,Mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fv=`float getShadowMask() {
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
}`,Ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,S1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Q_,alphahash_pars_fragment:j_,alphamap_fragment:ty,alphamap_pars_fragment:ey,alphatest_fragment:ny,alphatest_pars_fragment:iy,aomap_fragment:sy,aomap_pars_fragment:ry,batching_pars_vertex:oy,batching_vertex:ay,begin_vertex:ly,beginnormal_vertex:cy,bsdfs:hy,iridescence_fragment:uy,bumpmap_pars_fragment:dy,clipping_planes_fragment:fy,clipping_planes_pars_fragment:py,clipping_planes_pars_vertex:my,clipping_planes_vertex:gy,color_fragment:xy,color_pars_fragment:_y,color_pars_vertex:yy,color_vertex:vy,common:My,defaultnormal_vertex:by,displacementmap_pars_vertex:wy,displacementmap_vertex:Sy,emissivemap_fragment:Ey,emissivemap_pars_fragment:Ty,colorspace_fragment:Ay,colorspace_pars_fragment:Ry,envmap_fragment:Cy,envmap_common_pars_fragment:Iy,envmap_pars_fragment:Py,envmap_pars_vertex:Ly,envmap_physical_pars_fragment:Vy,envmap_vertex:Dy,fog_vertex:Ny,fog_pars_vertex:Uy,fog_fragment:Fy,fog_pars_fragment:Oy,gradientmap_pars_fragment:ky,lightmap_pars_fragment:By,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Hy,lights_pars_begin:Gy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:qy,lights_phong_pars_fragment:Yy,lights_physical_fragment:$y,lights_physical_pars_fragment:Zy,lights_fragment_begin:Jy,lights_fragment_maps:Ky,lights_fragment_end:Qy,lightprobes_pars_fragment:jy,logdepthbuf_fragment:tv,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:nv,logdepthbuf_vertex:iv,map_fragment:sv,map_pars_fragment:rv,map_particle_fragment:ov,map_particle_pars_fragment:av,metalnessmap_fragment:lv,metalnessmap_pars_fragment:cv,morphinstance_vertex:hv,morphcolor_vertex:uv,morphnormal_vertex:dv,morphtarget_pars_vertex:fv,morphtarget_vertex:pv,normal_fragment_begin:mv,normal_fragment_maps:gv,normal_pars_fragment:xv,normal_pars_vertex:_v,normal_vertex:yv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:Mv,clearcoat_normal_fragment_maps:bv,clearcoat_pars_fragment:wv,iridescence_pars_fragment:Sv,opaque_fragment:Ev,packing:Tv,premultiplied_alpha_fragment:Av,project_vertex:Rv,dithering_fragment:Cv,dithering_pars_fragment:Iv,roughnessmap_fragment:Pv,roughnessmap_pars_fragment:Lv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Uv,shadowmask_pars_fragment:Fv,skinbase_vertex:Ov,skinning_pars_vertex:kv,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:Hv,specularmap_pars_fragment:Gv,tonemapping_fragment:Vv,tonemapping_pars_fragment:Wv,transmission_fragment:Xv,transmission_pars_fragment:qv,uv_pars_fragment:Yv,uv_pars_vertex:$v,uv_vertex:Zv,worldpos_vertex:Jv,background_vert:Kv,background_frag:Qv,backgroundCube_vert:jv,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distance_vert:r1,distance_frag:o1,equirect_vert:a1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:d1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:v1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:w1,meshtoon_frag:S1,points_vert:E1,points_frag:T1,shadow_vert:A1,shadow_frag:R1,sprite_vert:C1,sprite_frag:I1},pl=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Dr});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=rn),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new Ae(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ss||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(n,t,e){return new pl(n,{minFilter:ki,generateMipmaps:t,type:Jn,colorSpace:Sr,depthBuffer:e})}function Uo(n,t,e){return new wn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Ln,blending:Dr,depthTest:!1,depthWrite:!1})}function f0(n){return Uo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(n){return Uo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P1=256,m0=256,L1=512,af=class{constructor(t){this._cubeMapGenerator=new Xh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Gh(6/r),16),P1),a=Math.min(2*o,m0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=qh(o,!1,!1),i.texture.minFilter=rn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ss||t.mapping===Ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gh(s),m0),L1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D1(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ss={basic:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Xn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Xn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Xn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Xn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Xn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Xn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Xn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Xn([It.lights,It.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ss.physical={uniforms:Xn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Vh={r:0,b:0,g:0},N1=new Qt,U0=new re;U0.set(-1,0,0,0,1,0,0,0,1);function U1(n,t,e,i,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function _(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Ss||x===Ks||x===il||x===sl)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(A):E=t.get(E)}return E}function p(A){let E=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){let v=E.image;if(!(v&&(E.isCubeTexture===!0?v.length===6&&v.includes(void 0)===!1:v.height>0)))return null;m===null&&(m=new af(n)),x.renderTarget=m.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let E=!1,x=_(A);x===null?b(o,a):x&&x.isColor&&(b(x,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,E){let x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ae(new Pn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Or(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,v,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Be,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ae(new xn(2,2),new wn({name:"BackgroundMaterial",uniforms:Or(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Se.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,E){A.getRGB(Vh,tf(n)),e.buffers.color.setClear(Vh.r,Vh.g,Vh.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:g,addToRenderList:y,dispose:M}}function F1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,I,P,D,O){let W=!1,H=d(C,D,P,I);r!==H&&(r=H,c(r.object)),W=f(C,D,P,O),W&&m(C,D,P,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(C,I,P,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function d(C,I,P,D){let O=D.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let H=C.isInstancedMesh===!0?C.id:0,$=W[H];$===void 0&&($={},W[H]=$);let G=$[P.id];G===void 0&&(G={},$[P.id]=G);let N=G[O];return N===void 0&&(N=u(l()),G[O]=N),N}function u(C){let I=[],P=[],D=[];for(let O=0;O<e;O++)I[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,I,P,D){let O=r.attributes,W=I.attributes,H=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let V=O[G],Y=W[G];if(Y===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function m(C,I,P,D){let O={},W=I.attributes,H=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let V=W[G];V===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),O[G]=Y,H++}r.attributes=O,r.attributesNum=H,r.index=D}function _(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function p(C){g(C,0)}function g(C,I){let P=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;P[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),O[C]!==I&&(n.vertexAttribDivisor(C,I),O[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==C[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function b(C,I,P,D,O,W,H){H===!0?n.vertexAttribIPointer(C,I,P,O,W):n.vertexAttribPointer(C,I,P,D,O,W)}function M(C,I,P,D){_();let O=D.attributes,W=P.getAttributes(),H=I.defaultAttributeValues;for(let $ in W){let G=W[$];if(G.location>=0){let N=O[$];if(N===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),N!==void 0){let V=N.normalized,Y=N.itemSize,lt=t.get(N);if(lt===void 0)continue;let z=lt.buffer,K=lt.type,rt=lt.bytesPerElement,at=K===n.INT||K===n.UNSIGNED_INT||N.gpuType===oh;if(N.isInterleavedBufferAttribute){let nt=N.data,pt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Et=N.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let gt=0;gt<G.locationSize;gt++)g(G.location+gt,nt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let gt=0;gt<G.locationSize;gt++)p(G.location+gt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let gt=0;gt<G.locationSize;gt++)b(G.location+gt,Y/G.locationSize,K,V,pt*rt,(Et+Y/G.locationSize*gt)*rt,at)}else{if(N.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt,N.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let nt=0;nt<G.locationSize;nt++)b(G.location+nt,Y/G.locationSize,K,V,Y*rt,Y/G.locationSize*nt*rt,at)}}else if(H!==void 0){let V=H[$];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(G.location,V);break;case 3:n.vertexAttrib3fv(G.location,V);break;case 4:n.vertexAttrib4fv(G.location,V);break;default:n.vertexAttrib1fv(G.location,V)}}}}y()}function A(){v();for(let C in i){let I=i[C];for(let P in I){let D=I[P];for(let O in D){let W=D[O];for(let H in W)h(W[H].object),delete W[H];delete D[O]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let P in I){let D=I[P];for(let O in D){let W=D[O];for(let H in W)h(W[H].object),delete W[H];delete D[O]}}delete i[C.id]}function x(C){for(let I in i){let P=i[I];for(let D in P){let O=P[D];if(O[C.id]===void 0)continue;let W=O[C.id];for(let H in W)h(W[H].object),delete W[H];delete O[C.id]}}}function S(C){for(let I in i){let P=i[I],D=C.isInstancedMesh===!0?C.id:0,O=P[D];if(O!==void 0){for(let W in O){let H=O[W];for(let $ in H)h(H[$].object),delete H[$];delete O[W]}delete P[D],Object.keys(P).length===0&&delete i[I]}}}function v(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function O1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Sn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:E}}function B1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Di,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,b=y*4,M=g.clippingState||null;l.value=M,M=h(m,u,b,f);for(let A=0;A!==b;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,M=f;b!==_;++b,M+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var g0=256,z1=3,H1=20,F0=256,O0=16,G1=3,V1=new U,W1=new zt,No=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=V1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(W1));let p=new Ro(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(g0,Gh(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ks?this._setSize(t.image.length===0?g0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qh(t,!1,!1),i=Math.log2(t)-z1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=q1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/O0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-G1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(F0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function X1(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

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
	`)}function q1(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function Y1(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function $1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===il||f===sl)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new pl(m.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===il||f===sl,_=f===Ss||f===Ks;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new No(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new No(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===il?u.mapping=Ss:f===sl&&(u.mapping=Ks),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Z1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,b=p.count>=65535?Mo:vo,M=new b(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,v=0;S<y;S+=3){let w=x[S+0],C=x[S+1],I=x[S+2];A[v++]=w,A[v++]=C,A[v++]=C,A[v++]=I,A[v++]=I,A[v++]=w}}else{g=p.version;for(let x=0,S=0;x<y;x+=3){let v=x+0,w=x+1,C=x+2;A[S++]=v,A[S++]=w,A[S++]=w,A[S++]=C,A[S++]=C,A[S++]=v}}M.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function K1(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j1(n,t,e){let i=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let v=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*d),x=new Er(E,M,A,d);x.type=Sn,x.needsUpdate=!0;let S=b*4;for(let w=0;w<d;w++){let C=p[w],I=g[w],P=y[w],D=M*A*4*w;for(let O=0;O<C.count;O++){let W=O*S;f===!0&&(s.fromBufferAttribute(C,O),E[D+W+0]=s.x,E[D+W+1]=s.y,E[D+W+2]=s.z,E[D+W+3]=0),m===!0&&(s.fromBufferAttribute(I,O),E[D+W+4]=s.x,E[D+W+5]=s.y,E[D+W+6]=s.z,E[D+W+7]=0),_===!0&&(s.fromBufferAttribute(P,O),E[D+W+8]=s.x,E[D+W+9]=s.y,E[D+W+10]=s.z,E[D+W+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ft(M,A)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function tM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var eM={[Ld]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Fd]:"CUSTOM_TONE_MAPPING"};function nM(n,t,e,i,s,r){let o=new $n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(h,d),f=new Pr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,b=[],M=!1,A=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let S=0;S<b.length;S++){let v=b[S];v.setSize&&v.setSize(E,x)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new $n(x,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(x,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&b.some(w=>w.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Oi(x,S),r===!0&&(c.format=ns,c.type=Ur)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(x,S),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,x){if(p||E.toneMapping===gi&&b.length===0)return!1;if(y=x,x!==null){let S=x.width,v=x.height;(o.width!==S||o.height!==v)&&this.setSize(S,v)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,p=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let v=o,w=a;for(let C=0;C<b.length;C++){let I=b[C];I.enabled!==!1&&(I.render(E,w,v,S),I.needsSwap!==!1&&(v=w,w=w===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,d.defines={},Se.getTransfer(m)===Be&&(d.defines.SRGB_TRANSFER="");let C=eM[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var k0=new Cn,B0=new Oi(1,1),z0=new Ua(1),H0=new Er,G0=new Cc,V0=new Da,x0=[],_0=[],y0=new Float32Array(16),v0=new Float32Array(9),M0=new Float32Array(4);function Fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $h(n,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function iM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function rM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function aM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;M0.set(i),n.uniformMatrix2fv(this.addr,!1,M0),vn(e,i)}}function lM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;v0.set(i),n.uniformMatrix3fv(this.addr,!1,v0),vn(e,i)}}function cM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;y0.set(i),n.uniformMatrix4fv(this.addr,!1,y0),vn(e,i)}}function hM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function uM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function dM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function fM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function pM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function gM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function xM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function Zh(n){return n.version===0&&(n.compareFunction=Zd,n.needsUpdate=!0),n}function _M(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zh(B0):r=k0,e.setTexture2D(t||r,s)}function yM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||G0,s)}function vM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zh(z0):r=V0,e.setTextureCube(t||r,s)}function MM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||H0,s)}function bM(n){switch(n){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return dM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return MM}}function wM(n,t){n.uniform1fv(this.addr,t)}function SM(n,t){let e=Fo(t,this.size,2);n.uniform2fv(this.addr,e)}function EM(n,t){let e=Fo(t,this.size,3);n.uniform3fv(this.addr,e)}function TM(n,t){let e=Fo(t,this.size,4);n.uniform4fv(this.addr,e)}function AM(n,t){let e=Fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function RM(n,t){let e=Fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function CM(n,t){let e=Fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function IM(n,t){n.uniform1iv(this.addr,t)}function PM(n,t){n.uniform2iv(this.addr,t)}function LM(n,t){n.uniform3iv(this.addr,t)}function DM(n,t){n.uniform4iv(this.addr,t)}function NM(n,t){n.uniform1uiv(this.addr,t)}function UM(n,t){n.uniform2uiv(this.addr,t)}function FM(n,t){n.uniform3uiv(this.addr,t)}function OM(n,t){n.uniform4uiv(this.addr,t)}function kM(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Zh(B0):o=k0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function BM(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||G0,r[o])}function zM(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Zh(z0):o=V0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function HM(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||H0,r[o])}function GM(n){switch(n){case 5126:return wM;case 35664:return SM;case 35665:return EM;case 35666:return TM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}var lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bM(e.type)}},cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=GM(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rf=/(\w+)(\])?(\[|\.)?/g;function b0(n,t){n.seq.push(t),n.map[t.id]=t}function VM(n,t,e){let i=n.name,s=i.length;for(rf.lastIndex=0;;){let r=rf.exec(i),o=rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){b0(e,c===void 0?new lf(a,n,t):new cf(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new hf(a),b0(e,d)),e=d}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);VM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function w0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var WM=37297,XM=0;function qM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var S0=new re;function YM(n){Se._getMatrix(S0,Se.workingColorSpace,n);let t=`mat3( ${S0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Ea:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function E0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+qM(n.getShaderSource(t),a)}else return r}function $M(n,t){let e=YM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ZM={[Ld]:"Linear",[Dd]:"Reinhard",[Nd]:"Cineon",[Ud]:"ACESFilmic",[Od]:"AgX",[kd]:"Neutral",[Fd]:"Custom"};function JM(n,t){let e=ZM[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new U;function KM(){Se.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function jM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fl(n){return n!==""}function T0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function A0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(n){return n.replace(eb,nb)}function nb(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uf(e)}var ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(n){return n.replace(ib,sb)}function sb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var rb={[Lr]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function ob(n){return rb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ab={[Ks]:"ENVMAP_MODE_REFRACTION"};function lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cb={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Wm]:"ENVMAP_BLENDING_ADD"};function hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cb[n.combine]||"ENVMAP_BLENDING_NONE"}function ub(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ob(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lb(e),d=hb(e),u=QM(e),f=jM(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fl).join(`
`),p.length>0&&(p+=`
`)):(_=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),p=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ue.tonemapping_pars_fragment:"",e.toneMapping!==gi?JM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,$M("linearToOutputTexel",e.outputColorSpace),KM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fl).join(`
`)),o=uf(o),o=T0(o,e),o=A0(o,e),a=uf(a),a=T0(a,e),a=A0(a,e),o=R0(o),a=R0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,b=g+p+a,M=w0(s,s.VERTEX_SHADER,y),A=w0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",D=C.trim(),O=I.trim(),W=P.trim(),H=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,A);else{let G=E0(s,M,"vertex"),N=E0(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+G+`
`+N)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(O===""||W==="")&&($=!1);$&&(w.diagnostics={runnable:H,programLog:D,vertexShader:{log:O,prefix:_},fragmentShader:{log:W,prefix:p}})}s.deleteShader(M),s.deleteShader(A),x=new Do(s,m),S=tb(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(m,WM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=XM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var db=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ff(t),e.set(t,i)),i}},ff=class{constructor(t){this.id=db++,this.code=t,this.usedTimes=0}};function fb(n){return n===Qs||n===cl||n===hl}function pb(n,t,e,i,s,r){let o=new Aa,a=new df,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,v,w,C,I){let P=w.fog,D=C.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||O,W),$=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=N!==void 0?N.length:0,Y=0;D.morphAttributes.position!==void 0&&(Y=1),D.morphAttributes.normal!==void 0&&(Y=2),D.morphAttributes.color!==void 0&&(Y=3);let lt,z,K,rt;if($){let Rt=ss[$];lt=Rt.vertexShader,z=Rt.fragmentShader}else{lt=x.vertexShader,z=x.fragmentShader;let Rt=a.getVertexShaderStage(x),pe=a.getFragmentShaderStage(x);a.update(x,Rt,pe),K=Rt.id,rt=pe.id}let at=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),pt=C.isInstancedMesh===!0,Et=C.isBatchedMesh===!0,gt=!!x.map,Xt=!!x.matcap,ne=!!H,st=ne&&H.isPMREMTexture===!0,yt=!!x.aoMap,mt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,Ht=!!x.displacementMap,Ft=!!x.emissiveMap,he=!!x.metalnessMap,fe=!!x.roughnessMap,be=x.anisotropy>0,k=x.clearcoat>0,bt=x.diffuseRoughness>0,Nt=x.dispersion>0,jt=x.retroreflectivity>0,ut=x.iridescence>0,Le=x.sheen>0,qt=x.transmission>0,Wt=be&&!!x.anisotropyMap,L=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,et=bt&&!!x.diffuseRoughnessMap,it=ut&&!!x.iridescenceMap,vt=ut&&!!x.iridescenceThicknessMap,Mt=Le&&!!x.sheenColorMap,j=Le&&!!x.sheenRoughnessMap,Q=!!x.specularMap,xt=!!x.specularColorMap,Ot=!!x.specularIntensityMap,F=qt&&!!x.transmissionMap,tt=qt&&!!x.thicknessMap,ct=!!x.gradientMap,_t=!!x.alphaMap,Tt=x.alphaTest>0,At=!!x.alphaHash,te=!!x.extensions,ht=gi;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ht=n.toneMapping);let de=st?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Vt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:z,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Et,batchingColor:Et&&C._colorsTexture!==null,instancing:pt,instancingColor:pt&&C.instanceColor!==null,instancingMorph:pt&&C.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:Xt,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:st,envMapMaxLod:st?de.length-1:null,envMapSize:st?de[0].width:null,aoMap:yt,lightMap:mt,bumpMap:Pt,normalMap:dt,displacementMap:Ht,emissiveMap:Ft,normalMapObjectSpace:dt&&x.normalMapType===Ym,normalMapTangentSpace:dt&&x.normalMapType===ul,packedNormalMap:dt&&x.normalMapType===ul&&fb(x.normalMap.format),metalnessMap:he,roughnessMap:fe,anisotropy:be,anisotropyMap:Wt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:bt,diffuseRoughnessMap:et,dispersion:Nt,retroreflection:jt,iridescence:ut,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:Le,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:xt,specularIntensityMap:Ot,transmission:qt,transmissionMap:F,thicknessMap:tt,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Io&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Tt,alphaHash:At,combine:x.combine,mapUv:gt&&f(x.map.channel),aoMapUv:yt&&f(x.aoMap.channel),lightMapUv:mt&&f(x.lightMap.channel),bumpMapUv:Pt&&f(x.bumpMap.channel),normalMapUv:dt&&f(x.normalMap.channel),displacementMapUv:Ht&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:he&&f(x.metalnessMap.channel),roughnessMapUv:fe&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ot&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(dt||be),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(gt||_t),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&Se.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&Se.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let v in x.defines)S.push(v),S.push(x.defines[v]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=u[x.type],v;if(S){let w=ss[S];v=h0.clone(w.uniforms)}else v=x.uniforms;return v}function b(x,S){let v=h.get(S);return v!==void 0?++v.usedTimes:(v=new ub(n,S,x,s),c.push(v),h.set(S,v)),v}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function mb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function I0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function P0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,_,p,g){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,f,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let b=a(u,f,m,_,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,_,p,g){let y=a(u,f,m,_,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||gb),i.length>1&&i.sort(f||I0),s.length>1&&s.sort(f||I0)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function xb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new P0,n.set(i,[o])):s>=r.length?(o=new P0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _b(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var vb=0;function Mb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bb(n){let t=new _b,e=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Qt,o=new Qt;function a(c){let h=0,d=0,u=0,f=0,m=0,_=0,p=0,g=0,y=0,b=0,M=0,A=0,E=0,x=0,S=0,v=0;c.sort(Mb);for(let C=0,I=c.length;C<I;C++){let P=c[C],D=P.color,O=P.intensity,W=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Qs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*O,d+=D.g*O,u+=D.b*O;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,N=e.get(P);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=N,i.sunShadowMap[m]=H;let V=G.getViewportCount();for(let Y=0;Y<V;Y++)i.sunShadowMatrix[_+Y]=G.getMatrix(Y),i.sunShadowCascade[_+Y]=G._cascadeData[Y];_+=V,m++}i.sun[f]=$,f++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,N=e.get(P);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=P.shadow.matrix,A++}i.directional[p]=$,p++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(D).multiplyScalar(O),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let G=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&v++),i.spotLightMatrix[y]=G.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=H,x++}y++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(D).multiplyScalar(O),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=$,b++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let G=P.shadow,N=e.get(P);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(O),$.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[M]=$,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==m||w.numDirectionalShadows!==A||w.numPointShadows!==E||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-v,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=v,w.sunLength=f,w.directionalLength=p,w.pointLength=g,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=m,w.numDirectionalShadows=A,w.numPointShadows=E,w.numSpotShadows=x,w.numSpotMaps=S,i.version=vb++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function L0(n){let t=new bb(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new L0(n),t.set(s,[a])):r>=o.length?(a=new L0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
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
}`,Tb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ab=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],D0=new Qt,dl=new U,of=new U;function Rb(n,t,e){let i=new Ws,s=new ft,r=new ft,o=new ve,a=new Wc,l=new Xc,c={},h=e.maxTextureSize,d={[Js]:Ln,[Ln]:Js,[Qe]:Qe},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Sb,fragmentShader:Eb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Te;m.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(E,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Sm&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let v=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Dr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=E.length;D<O;D++){let W=E[D],H=W.shadow;if(H===void 0){Yt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Co){if(W.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new $n(s.x,s.y,{format:Qs,type:Jn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Oi(s.x,s.y,Sn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ts,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else W.isPointLight?(H.map=new pl(s.x),H.map.depthTexture=new Ua(s.x,Bi)):(H.map=new $n(s.x,s.y),H.map.depthTexture=new Oi(s.x,s.y,Bi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ts,this.type===Lr?(H.map.depthTexture.compareFunction=G?$d:Yd,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let N=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,S);let V=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Y=0;Y<N;Y++){let lt=H.getCamera(Y);if(W.isPointLight){let z=H.camera,K=H.matrix,rt=W.distance||z.far;rt!==z.far&&(z.far=rt,z.updateProjectionMatrix()),dl.setFromMatrixPosition(W.matrixWorld),z.position.copy(dl),of.copy(z.position),of.add(Tb[Y]),z.up.copy(Ab[Y]),z.lookAt(of),z.updateMatrixWorld(),K.makeTranslation(-dl.x,-dl.y,-dl.z),D0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(D0,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(H.map),n.clear());let z=H.getViewport(Y);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),I.viewport(o)}i=H.getFrustum(Y),M(x,S,lt,W,V,this.type)}H.isPointLightShadow!==!0&&this.type===Co&&y(H,S),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(v,w,C)};function y(E,x){let S=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(s.x,s.y,{format:Qs,type:Jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,f,_,null)}function b(E,x,S,v){let w=null,C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=w.uuid,P=x.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let O=D[P];O===void 0&&(O=w.clone(),D[P]=O,x.addEventListener("dispose",A)),w=O}if(w.visible=x.visible,w.wireframe=x.wireframe,v===Co?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=S}return w}function M(E,x,S,v,w,C){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Co)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let W=D.groups;for(let H=0,$=W.length;H<$;H++){let G=W[H],N=O[G.materialIndex];if(N&&N.visible){let V=b(E,N,v,C);E.onBeforeShadow(n,E,x,S,D,V,G),n.renderBufferDirect(S,null,D,V,E,G),E.onAfterShadow(n,E,x,S,D,V,G)}}}else if(O.visible){let W=b(E,O,v,C);E.onBeforeShadow(n,E,x,S,D,W,null),n.renderBufferDirect(S,null,D,W,E,null),E.onAfterShadow(n,E,x,S,D,W,null)}}let P=E.children;for(let D=0,O=P.length;D<O;D++)M(P[D],x,S,v,w,C)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let v=c[S],w=E.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}function Cb(n,t){function e(){let F=!1,tt=new ve,ct=null,_t=new ve(0,0,0,0);return{setMask:function(Tt){ct!==Tt&&!F&&(n.colorMask(Tt,Tt,Tt,Tt),ct=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,At,te,ht,de){de===!0&&(Tt*=ht,At*=ht,te*=ht),tt.set(Tt,At,te,ht),_t.equals(tt)===!1&&(n.clearColor(Tt,At,te,ht),_t.copy(tt))},reset:function(){F=!1,ct=null,_t.set(-1,0,0,0)}}}function i(){let F=!1,tt=!1,ct=null,_t=null,Tt=null;return{setReversed:function(At){if(tt!==At){let te=t.get("EXT_clip_control");At?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),tt=At;let ht=Tt;Tt=null,this.setClear(ht)}},getReversed:function(){return tt},setTest:function(At){At?nt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(At){ct!==At&&!F&&(n.depthMask(At),ct=At)},setFunc:function(At){if(tt&&(At=s0[At]),_t!==At){switch(At){case xc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case mo:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=At}},setLocked:function(At){F=At},setClear:function(At){Tt!==At&&(Tt=At,tt&&(At=1-At),n.clearDepth(At))},reset:function(){F=!1,ct=null,_t=null,Tt=null,tt=!1}}}function s(){let F=!1,tt=null,ct=null,_t=null,Tt=null,At=null,te=null,ht=null,de=null;return{setTest:function(Vt){F||(Vt?nt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!F&&(n.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,Rt,pe){(ct!==Vt||_t!==Rt||Tt!==pe)&&(n.stencilFunc(Vt,Rt,pe),ct=Vt,_t=Rt,Tt=pe)},setOp:function(Vt,Rt,pe){(At!==Vt||te!==Rt||ht!==pe)&&(n.stencilOp(Vt,Rt,pe),At=Vt,te=Rt,ht=pe)},setLocked:function(Vt){F=Vt},setClear:function(Vt){de!==Vt&&(n.clearStencil(Vt),de=Vt)},reset:function(){F=!1,tt=null,ct=null,_t=null,Tt=null,At=null,te=null,ht=null,de=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,b=null,M=null,A=null,E=null,x=null,S=new zt(0,0,0),v=0,w=!1,C=null,I=null,P=null,D=null,O=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let N=null,V={},Y=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),z=new ve().fromArray(Y),K=new ve().fromArray(lt);function rt(F,tt,ct,_t){let Tt=new Uint8Array(4),At=n.createTexture();n.bindTexture(F,At),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ct;te++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(tt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return At}let at={};at[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(mo),dt(!1),Ht(Ad),nt(n.CULL_FACE),mt(Dr);function nt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function pt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Et(F,tt){return F===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===tt&&u[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),u[n.DRAW_FRAMEBUFFER]=tt,u[n.READ_FRAMEBUFFER]=tt,!0):u[F]===tt?!1:(n.bindFramebuffer(F,tt),u[F]=tt,!0)}function gt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),u[F]||null}function Xt(F,tt){let ct=m,_t=!1;if(F){ct=f.get(tt),ct===void 0&&(ct=[],f.set(tt,ct));let Tt=F.textures;if(ct.length!==Tt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let At=0,te=Tt.length;At<te;At++)ct[At]=n.COLOR_ATTACHMENT0+At;ct.length=Tt.length,_t=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ct)}function ne(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let st={[Nr]:n.FUNC_ADD,[Tm]:n.FUNC_SUBTRACT,[Am]:n.FUNC_REVERSE_SUBTRACT};st[Rm]=n.MIN,st[Cm]=n.MAX;let yt={[Im]:n.ZERO,[Pm]:n.ONE,[Lm]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[km]:n.SRC_ALPHA_SATURATE,[Fm]:n.DST_COLOR,[Nm]:n.DST_ALPHA,[Dm]:n.ONE_MINUS_SRC_COLOR,[Pd]:n.ONE_MINUS_SRC_ALPHA,[Om]:n.ONE_MINUS_DST_COLOR,[Um]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[zm]:n.ONE_MINUS_CONSTANT_COLOR,[Hm]:n.CONSTANT_ALPHA,[Gm]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(F,tt,ct,_t,Tt,At,te,ht,de,Vt){if(F===Dr){p===!0&&(pt(n.BLEND),p=!1);return}if(p===!1&&(nt(n.BLEND),p=!0),F!==Em){if(F!==g||Vt!==w){if((y!==Nr||A!==Nr)&&(n.blendEquation(n.FUNC_ADD),y=Nr,A=Nr),Vt)switch(F){case Io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}b=null,M=null,E=null,x=null,S.set(0,0,0),v=0,g=F,w=Vt}return}Tt=Tt||tt,At=At||ct,te=te||_t,(tt!==y||Tt!==A)&&(n.blendEquationSeparate(st[tt],st[Tt]),y=tt,A=Tt),(ct!==b||_t!==M||At!==E||te!==x)&&(n.blendFuncSeparate(yt[ct],yt[_t],yt[At],yt[te]),b=ct,M=_t,E=At,x=te),(ht.equals(S)===!1||de!==v)&&(n.blendColor(ht.r,ht.g,ht.b,de),S.copy(ht),v=de),g=F,w=!1}function Pt(F,tt){F.side===Qe?pt(n.CULL_FACE):nt(n.CULL_FACE);let ct=F.side===Ln;tt&&(ct=!ct),dt(ct),F.blending===Io&&F.transparent===!1?mt(Dr):mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;a.setTest(_t),_t&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function Ht(F){F!==bm?(nt(n.CULL_FACE),F!==I&&(F===Ad?n.cullFace(n.BACK):F===wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),I=F}function Ft(F){F!==P&&(H&&n.lineWidth(F),P=F)}function he(F,tt,ct){F?(nt(n.POLYGON_OFFSET_FILL),(D!==tt||O!==ct)&&(D=tt,O=ct,o.getReversed()&&(tt=-tt,ct=-ct),n.polygonOffset(tt,ct))):pt(n.POLYGON_OFFSET_FILL)}function fe(F){F?nt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function be(F){F===void 0&&(F=n.TEXTURE0+W-1),N!==F&&(n.activeTexture(F),N=F)}function k(F,tt,ct){ct===void 0&&(N===null?ct=n.TEXTURE0+W-1:ct=N);let _t=V[ct];_t===void 0&&(_t={type:void 0,texture:void 0},V[ct]=_t),(_t.type!==F||_t.texture!==tt)&&(N!==ct&&(n.activeTexture(ct),N=ct),n.bindTexture(F,tt||at[F]),_t.type=F,_t.texture=tt)}function bt(){let F=V[N];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function jt(){try{n.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ut(){try{n.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Le(){try{n.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function X(){try{n.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function et(){try{n.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function it(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function vt(F,tt){d[F]!==tt&&(n.pixelStorei(F,tt),d[F]=tt)}function Mt(F){z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function j(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Q(F,tt){let ct=c.get(tt);ct===void 0&&(ct=new WeakMap,c.set(tt,ct));let _t=ct.get(F);_t===void 0&&(_t=n.getUniformBlockIndex(tt,F.name),n.uniformBlockBinding(tt,_t,_t),ct.set(F,_t))}function xt(F,tt,ct){let Tt=c.get(tt).get(F);l[Tt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,ct),l[Tt]=ct)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},N=null,V={},u={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,b=null,M=null,A=null,E=null,x=null,S=new zt(0,0,0),v=0,w=!1,C=null,I=null,P=null,D=null,O=null,z.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:Et,getBoundFramebuffer:gt,drawBuffers:Xt,useProgram:ne,setBlending:mt,setMaterial:Pt,setFlipSided:dt,setCullFace:Ht,setLineWidth:Ft,setPolygonOffset:he,setScissorTest:fe,activeTexture:be,bindTexture:k,unbindTexture:bt,compressedTexImage2D:Nt,compressedTexImage3D:jt,texImage2D:X,texImage3D:et,pixelStorei:vt,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:xt,texStorage2D:L,texStorage3D:T,texSubImage2D:ut,texSubImage3D:Le,compressedTexSubImage2D:qt,compressedTexSubImage3D:Wt,scissor:Mt,viewport:j,reset:Ot}}function Ib(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):Ta("canvas")}function y(L,T,X){let et=1,it=Wt(L);if((it.width>X||it.height>X)&&(et=X/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(et*it.width),Mt=Math.floor(et*it.height);u===void 0&&(u=g(vt,Mt));let j=T?g(vt,Mt):u;return j.width=vt,j.height=Mt,j.getContext("2d").drawImage(L,0,0,vt,Mt),Yt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+Mt+")."),j}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function b(L){return L.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,T,X,et,it,vt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Mt;et&&(Mt=t.get("EXT_texture_norm16"),Mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),X===n.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),T===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),X===n.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),X===n.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=vt?Ea:Se.getTransfer(it);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=Q===Be?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),X===n.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(L,T){let X;return L?T===null||T===Bi||T===Ur?X=n.DEPTH24_STENCIL8:T===Sn?X=n.DEPTH32F_STENCIL8:T===Po&&(X=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===Ur?X=n.DEPTH_COMPONENT24:T===Sn?X=n.DEPTH_COMPONENT32F:T===Po&&(X=n.DEPTH_COMPONENT16),X}function S(L,T){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function v(L){let T=new WeakRef(L);i.get(L).__ref=T,m.add(T),_.register(L,T,T)}function w(L){let T=i.get(L).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function C(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",C),w(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function D(L){L.removeEventListener("dispose",I),w(L),$(L)}function O(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}m.clear(),d.clear()}function W(L){let T=i.get(L);if(T.__webglInit===void 0)return;let X=L.source,et=f.get(X);if(et){let it=et[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(L),Object.keys(et).length===0&&f.delete(X)}i.remove(L)}function H(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let X=L.source,et=f.get(X);delete et[T.__cacheKey],o.memory.textures--}function $(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&P(X),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let vt=0;vt<T.__webglFramebuffer[it].length;vt++)n.deleteFramebuffer(T.__webglFramebuffer[it][vt]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=L.textures;for(let it=0,vt=et.length;it<vt;it++){let Mt=i.get(et[it]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(et[it])}i.remove(L)}let G=0;function N(){G=0}function V(){return G}function Y(L){G=L}function lt(){let L=G;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function K(L,T){let X=i.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let et=L.image;if(et===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function rt(L,T){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){mt(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function at(L,T){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){mt(X,L,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function nt(L,T){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Pt(X,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let pt={[vs]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},Et={[tn]:n.NEAREST,[rh]:n.NEAREST_MIPMAP_NEAREST,[zd]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Xm]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},gt={[Zm]:n.NEVER,[Zd]:n.ALWAYS,[Jm]:n.LESS,[Yd]:n.LEQUAL,[Km]:n.EQUAL,[$d]:n.GEQUAL,[Qm]:n.GREATER,[jm]:n.NOTEQUAL};function Xt(L,T){let X=T.magFilter,et=T.minFilter;if(T.type===Sn&&T.format!==ts&&T.format!==ns&&t.has("OES_texture_float_linear")===!1&&((X!==tn||et!==tn&&et!==rh)&&ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=tn,et=et!==tn&&et!==rn&&T.mipmaps.length>0?rh:tn),n.texParameteri(L,n.TEXTURE_WRAP_S,pt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,pt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,pt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Et[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Et[et]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==zd&&T.minFilter!==ki||T.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),v(T));let et=T.source,it=f.get(et);it===void 0&&(it={},f.set(et,it));let vt=z(T);if(vt!==L.__cacheKey){it[vt]===void 0&&(it[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[vt].usedTimes++;let Mt=it[L.__cacheKey];Mt!==void 0&&(it[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(T)),L.__cacheKey=vt,L.__webglTexture=it[vt].texture}return X}function st(L,T,X){return Math.floor(Math.floor(L/X)/T)}function yt(L,T,X,et){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,et,T.data);else{vt.sort((Ot,F)=>Ot.start-F.start);let Mt=0;for(let Ot=1;Ot<vt.length;Ot++){let F=vt[Mt],tt=vt[Ot],ct=F.start+F.count,_t=st(tt.start,T.width,4),Tt=st(F.start,T.width,4);tt.start<=ct+1&&_t===Tt&&st(tt.start+tt.count-1,T.width,4)===_t?F.count=Math.max(F.count,tt.start+tt.count-F.start):(++Mt,vt[Mt]=tt)}vt.length=Mt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,F=vt.length;Ot<F;Ot++){let tt=vt[Ot],ct=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Tt=ct%T.width,At=Math.floor(ct/T.width),te=_t,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At),e.texSubImage2D(n.TEXTURE_2D,0,Tt,At,te,ht,X,et,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function mt(L,T,X){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);let it=ne(L,T),vt=T.source;e.bindTexture(et,L.__webglTexture,n.TEXTURE0+X);let Mt=i.get(vt);if(vt.version!==Mt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=Se.getPrimaries(Se.workingColorSpace),de=T.colorSpace===_i?null:Se.getPrimaries(T.colorSpace),Vt=T.colorSpace===_i||ht===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=qt(T,Q);let xt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),F=E(T.internalFormat,xt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);Xt(et,T);let tt,ct=T.mipmaps,_t=T.isVideoTexture!==!0,Tt=Mt.__version===void 0||it===!0,At=vt.dataReady,te=S(T,Q);if(T.isDepthTexture)F=x(T.format===ns,T.type),Tt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,F,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,Ot,null));else if(T.isDataTexture)if(ct.length>0){_t&&Tt&&e.texStorage2D(n.TEXTURE_2D,te,F,ct[0].width,ct[0].height);for(let ht=0,de=ct.length;ht<de;ht++)tt=ct[ht],_t?At&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,Ot,tt.data):e.texImage2D(n.TEXTURE_2D,ht,F,tt.width,tt.height,0,xt,Ot,tt.data);T.generateMipmaps=!1}else _t?(Tt&&e.texStorage2D(n.TEXTURE_2D,te,F,Q.width,Q.height),At&&yt(T,Q,xt,Ot)):e.texImage2D(n.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,Ot,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,F,ct[0].width,ct[0].height,Q.depth);for(let ht=0,de=ct.length;ht<de;ht++)if(tt=ct[ht],T.format!==xi)if(xt!==null)if(_t){if(At)if(T.layerUpdates.size>0){let Vt=sf(tt.width,tt.height,T.format,T.type);for(let Rt of T.layerUpdates){let pe=tt.data.subarray(Rt*Vt/tt.data.BYTES_PER_ELEMENT,(Rt+1)*Vt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,Rt,tt.width,tt.height,1,xt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,Q.depth,xt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,F,tt.width,tt.height,Q.depth,0,tt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,Q.depth,xt,Ot,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,F,tt.width,tt.height,Q.depth,0,xt,Ot,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Tt&&e.texStorage2D(n.TEXTURE_2D,te,F,ct[0].width,ct[0].height);for(let ht=0,de=ct.length;ht<de;ht++)tt=ct[ht],T.format!==xi?xt!==null?_t?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,F,tt.width,tt.height,0,tt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?At&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,tt.width,tt.height,xt,Ot,tt.data):e.texImage2D(n.TEXTURE_2D,ht,F,tt.width,tt.height,0,xt,Ot,tt.data)}else if(T.isDataArrayTexture)if(_t){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,F,Q.width,Q.height,Q.depth),At)if(T.layerUpdates.size>0){let ht=sf(Q.width,Q.height,T.format,T.type);for(let de of T.layerUpdates){let Vt=Q.data.subarray(de*ht/Q.data.BYTES_PER_ELEMENT,(de+1)*ht/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,Q.width,Q.height,1,xt,Ot,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,Ot,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,xt,Ot,Q.data);else if(T.isData3DTexture)_t?(Tt&&e.texStorage3D(n.TEXTURE_3D,te,F,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,Ot,Q.data)):e.texImage3D(n.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,xt,Ot,Q.data);else if(T.isFramebufferTexture){if(Tt)if(_t)e.texStorage2D(n.TEXTURE_2D,te,F,Q.width,Q.height);else{let ht=Q.width,de=Q.height;for(let Vt=0;Vt<te;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,F,ht,de,0,xt,Ot,null),ht>>=1,de>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ht=n.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ht){ht.appendChild(Q),d.add(T),ht.onpaint=pe=>{let un=pe.changedElements;for(let Ai of d)un.includes(Ai.image)&&(Ai.needsUpdate=!0)},ht.requestPaint();return}let de;try{de=ht.getElementImageDefaultSize(Q)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ht.requestPaint();return}let Vt=Math.ceil(de.width),Rt=Math.ceil(de.height);if(Vt===0||Rt===0)return;(Tt||L.__width!==Vt||L.__height!==Rt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Rt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Vt,L.__height=Rt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Vt,height:Rt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(_t&&Tt){let ht=Wt(ct[0]);e.texStorage2D(n.TEXTURE_2D,te,F,ht.width,ht.height)}for(let ht=0,de=ct.length;ht<de;ht++)tt=ct[ht],_t?At&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,xt,Ot,tt):e.texImage2D(n.TEXTURE_2D,ht,F,xt,Ot,tt);T.generateMipmaps=!1}else if(_t){if(Tt){let ht=Wt(Q);e.texStorage2D(n.TEXTURE_2D,te,F,ht.width,ht.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ot,Q)}else e.texImage2D(n.TEXTURE_2D,0,F,xt,Ot,Q);b(T)&&T.mipmapsAutoUpdate===!0&&M(et),Mt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Pt(L,T,X){if(T.image.length!==6)return;let et=ne(L,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let vt=i.get(it);if(it.version!==vt.__version||et===!0){e.activeTexture(n.TEXTURE0+X);let Mt=Se.getPrimaries(Se.workingColorSpace),j=T.colorSpace===_i?null:Se.getPrimaries(T.colorSpace),Q=T.colorSpace===_i||Mt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Rt=0;Rt<6;Rt++)!xt&&!Ot?F[Rt]=y(T.image[Rt],!0,s.maxCubemapSize):F[Rt]=Ot?T.image[Rt].image:T.image[Rt],F[Rt]=qt(T,F[Rt]);let tt=F[0],ct=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Tt=E(T.internalFormat,ct,_t,T.normalized,T.colorSpace),At=T.isVideoTexture!==!0,te=vt.__version===void 0||et===!0,ht=it.dataReady,de=S(T,tt);Xt(n.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(Tt=x(T.format===ns,T.type),te)if(At)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,tt.width,tt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,tt.width,tt.height,0,ct,_t,null)}else if(xt){At&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Tt,tt.width,tt.height);for(let Rt=0;Rt<6;Rt++){Vt=F[Rt].mipmaps;for(let pe=0;pe<Vt.length;pe++){let un=Vt[pe];T.format!==xi?ct!==null?At?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,un.width,un.height,ct,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,Tt,un.width,un.height,0,un.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,un.width,un.height,ct,_t,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,Tt,un.width,un.height,0,ct,_t,un.data)}}}else{if(Vt=T.mipmaps,At&&te){Vt.length>0&&de++;let Rt=Wt(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Tt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Ot){At?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,F[Rt].width,F[Rt].height,ct,_t,F[Rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,F[Rt].width,F[Rt].height,0,ct,_t,F[Rt].data);for(let pe=0;pe<Vt.length;pe++){let Ai=Vt[pe].image[Rt].image;At?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,Ai.width,Ai.height,ct,_t,Ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,Tt,Ai.width,Ai.height,0,ct,_t,Ai.data)}}else{At?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct,_t,F[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,ct,_t,F[Rt]);for(let pe=0;pe<Vt.length;pe++){let un=Vt[pe];At?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,ct,_t,un.image[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,Tt,ct,_t,un.image[Rt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),vt.__version=it.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function dt(L,T,X,et,it,vt){let Mt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=E(X.internalFormat,Mt,j,X.normalized,X.colorSpace),xt=i.get(T),Ot=i.get(X);if(Ot.__renderTarget=T,!xt.__hasExternalTextures){let F=Math.max(1,T.width>>vt),tt=Math.max(1,T.height>>vt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,Q,F,tt,T.depth,0,Mt,j,null):e.texImage2D(it,vt,Q,F,tt,0,Mt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,it,Ot.__webglTexture,0,jt(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,it,Ot.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(L,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let et=T.depthTexture,it=et&&et.isDepthTexture?et.type:null,vt=x(T.stencilBuffer,it),Mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(T),vt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(T),vt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,vt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,L)}else{let et=T.textures;for(let it=0;it<et.length;it++){let vt=et[it],Mt=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),Q=E(vt.internalFormat,Mt,j,vt.normalized,vt.colorSpace);ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(T),Q,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(L,T,X){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let vt=et?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),et?nt(T.depthTexture,0):K(T.depthTexture,0);let Mt=it.__webglTexture,j=jt(T),Q=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,xt=T.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,Q,Mt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xt,Q,Mt,0);else if(T.depthTexture.format===ns)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,Q,Mt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xt,Q,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(L){let T=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=et}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let et=0;et<6;et++)Ft(T.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],L,0):Ft(T.__webglFramebuffer,L,0);else if(X){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),Ht(T.__webglDepthbuffer[et],L,!1);else{let it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ht(T.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,T,X){let et=i.get(L);T!==void 0&&dt(et.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&he(L)}function be(L){let T=L.texture,X=i.get(L),et=i.get(T);L.addEventListener("dispose",I),v(L);let it=L.textures,vt=L.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,o.memory.textures++),vt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let j=0,Q=it.length;j<Q;j++){let xt=i.get(it[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let xt=r.convert(Q.format,Q.colorSpace),Ot=r.convert(Q.type),F=E(Q.internalFormat,xt,Ot,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),tt=jt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)dt(X.__webglFramebuffer[j][Q],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else dt(X.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,Q=it.length;j<Q;j++){let xt=it[j],Ot=i.get(xt),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Ot.__webglTexture),Xt(F,xt),dt(X.__webglFramebuffer,L,xt,n.COLOR_ATTACHMENT0+j,F,0),b(xt)&&M(F)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,et.__webglTexture),Xt(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)dt(X.__webglFramebuffer[Q],L,T,n.COLOR_ATTACHMENT0,j,Q);else dt(X.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,j,0);b(T)?M(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&he(L)}function k(L){let T=L.textures;for(let X=0,et=T.length;X<et;X++){let it=T[X];if(b(it)&&it.mipmapsAutoUpdate===!0){let vt=A(L),Mt=i.get(it).__webglTexture;e.bindTexture(vt,Mt),M(vt),e.unbindTexture()}}}let bt=[];function Nt(L){if(L.samples>0){if(ut(L)===!1){let T=L.textures,X=L.width,et=L.height,it=n.COLOR_BUFFER_BIT,vt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(L),j=T.length>1;if(j)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Ot=i.get(T[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,X,et,0,0,X,et,it,n.NEAREST),l===!0&&(bt.length=0,bt.push(n.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bt.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Ot=i.get(T[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function jt(L){return Math.min(s.maxSamples,L.samples)}function ut(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qt(L,T){let X=L.colorSpace,et=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Sr&&X!==_i&&(Se.getTransfer(X)===Be?(et!==xi||it!==Dn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",X)),T}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=N,this.getTextureUnits=V,this.setTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=rt,this.setTexture3D=at,this.setTextureCube=nt,this.rebindTextures=fe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ut,this.dispose=O}function Pb(n,t){function e(i,s=_i){let r,o=Se.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hd)return n.BYTE;if(i===Gd)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===oh)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Xd)return n.ALPHA;if(i===qd)return n.RGB;if(i===xi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Lo)return n.RED;if(i===ch)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===uh)return n.RGBA_INTEGER;if(i===rl||i===ol||i===al||i===ll)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===fh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gh||i===xh||i===_h||i===yh||i===vh||i===cl||i===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gh||i===xh)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_h)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yh)return r.COMPRESSED_R11_EAC;if(i===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===cl)return r.COMPRESSED_RG11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bh||i===wh||i===Sh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===Uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Th)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ah)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ch)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ph)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fh||i===Oh||i===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fh)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bh||i===zh||i===hl||i===Hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:Lb,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new pf,g={},y=e.getContextAttributes(),b=null,M=null,A=[],E=[],x=new ft,S=null,v=null,w=new Gn;w.viewport=new ve;let C=new Gn;C.viewport=new ve;let I=[w,C],P=new nh,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=A[z];return K===void 0&&(K=new yo,A[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=A[z];return K===void 0&&(K=new yo,A[z]=K),K.getGripSpace()},this.getHand=function(z){let K=A[z];return K===void 0&&(K=new yo,A[z]=K),K.getHandSpace()};function W(z){let K=E.indexOf(z.inputSource);if(K===-1)return;let rt=A[K];rt!==void 0&&(rt.update(z.inputSource,z.frame,c||o),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let z=0;z<A.length;z++){let K=E[z];K!==null&&(E[z]=null,A[z].disconnect(K))}D=null,O=null,p.reset();for(let z in g)delete g[z];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),v!==null){let z=v.camera;z.fov=v.fov,z.zoom=v.zoom,z.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,at=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=y.stencil?ns:ts,at=y.stencil?Ur:Bi);let pt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new $n(u.textureWidth,u.textureHeight,{format:xi,type:Dn,depthTexture:new Oi(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new $n(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(z){for(let K=0;K<z.removed.length;K++){let rt=z.removed[K],at=E.indexOf(rt);at>=0&&(E[at]=null,A[at].disconnect(rt))}for(let K=0;K<z.added.length;K++){let rt=z.added[K],at=E.indexOf(rt);if(at===-1){for(let pt=0;pt<A.length;pt++)if(pt>=E.length){E.push(rt),at=pt;break}else if(E[pt]===null){E[pt]=rt,at=pt;break}if(at===-1)break}let nt=A[at];nt&&nt.connect(rt)}}function G(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,rt=z.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),P.near=C.near=w.near=K,P.far=C.far=w.far=rt,(D!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=z.layers.mask|6,w.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let at=z.parent,nt=P.cameras;G(P,at);for(let pt=0;pt<nt.length;pt++)G(nt[pt],at);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),v===null&&z.isPerspectiveCamera&&(v={camera:z,fov:z.fov,zoom:z.zoom}),N(z,P,at)};function N(z,K,rt){rt===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Tc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(z){return g[z]};let V=null;function Y(z,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let at=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let gt=0;gt<rt.length;gt++){let Xt=rt[gt],ne=null;if(f!==null)ne=f.getViewport(Xt);else{let yt=d.getViewSubImage(u,Xt);ne=yt.viewport,gt===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let st=I[gt];st===void 0&&(st=new Gn,st.layers.enable(gt),st.viewport=new ve,I[gt]=st),st.matrix.fromArray(Xt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Xt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ne.x,ne.y,ne.width,ne.height),gt===0&&(P.matrix.copy(st.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push(st)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let gt=d.getDepthInformation(rt[0]);gt&&gt.isValid&&gt.texture&&p.init(gt,s.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let gt=0;gt<rt.length;gt++){let Xt=rt[gt].camera;if(Xt){let ne=g[Xt];ne||(ne=new Fa,g[Xt]=ne);let st=d.getCameraImage(Xt);ne.sourceTexture=st}}}}for(let rt=0;rt<A.length;rt++){let at=E[rt],nt=A[rt];at!==null&&nt!==void 0&&nt.update(at,K,c||o)}V&&V(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let lt=new N0;lt.setAnimationLoop(Y),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},Nb=new Qt,W0=new re;W0.set(-1,0,0,0,1,0,0,0,1);function Ub(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,tf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,M=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(W0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fb(n,t,e,i){let s={},r={};function o(y,b){let M=b.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,b){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let A=b.program;i.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=n.createBuffer(),M=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,x=M.length;E<x;E++){let S=M[E];if(Array.isArray(S))for(let v=0,w=S.length;v<w;v++)h(S[v],E,v,A);else h(S,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,M,A){if(u(y,b,M,A)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let v=0;v<x.length;v++){let w=x[v],C=_(w,!0);d(w,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function d(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function u(y,b,M,A){let E=y.value,x=b+"_"+M;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let S=A[x],v=!1;for(let w=0;w<E.length;w++)f(E[w],S,w)===!0&&(v=!0);return v}return f(E,A,x)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let A=b[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let b=y.uniforms,M=0,A=16;for(let x=0,S=b.length;x<S;x++){let v=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,C=v.length;w<C;w++){let I=v[w],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[x])||Array.isArray(I.value),O=M;for(let H=0,$=P.length;H<$;H++){let G=P[H],N=_(G,D),V=M%A,Y=V%N.boundary,lt=V+Y;M+=Y,lt!==0&&A-lt<N.storage&&(M+=A-lt),H===0&&(O=M),M+=N.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((M-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let b=y.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function kb(){return is===null&&(is=new Fi(Ob,16,16,Qs,Jn),is.name="DFG_LUT",is.minFilter=rn,is.magFilter=rn,is.wrapS=Qi,is.wrapT=Qi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Yh=class{constructor(t={}){let{canvas:e=e0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=f,p=new Set([uh,hh,ch]),g=new Set([Dn,Bi,Po,Ur,ah,lh]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],S=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,I=null,P=null,D=null,O=null;this._outputColorSpace=fn;let W=0,H=0,$=null,G=-1,N=null,V=new ve,Y=new ve,lt=null,z=new zt(0),K=0,rt=e.width,at=e.height,nt=1,pt=null,Et=null,gt=new ve(0,0,rt,at),Xt=new ve(0,0,rt,at),ne=!1,st=new Ws,yt=new Pc,mt=!1,Pt=!1,dt=new Qt,Ht=new U,Ft=new ve,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function be(){return $===null?nt:1}let k=i;function bt(R,B){return e.getContext(R,B)}let Nt,jt,ut,Le,qt,Wt,L,T,X,et,it,vt,Mt,j,Q,xt,Ot,F,tt,ct,_t,Tt,At;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),k===null){let B="webgl2";if(k=bt(B,R),k===null)throw bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(R){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Kt("WebGLRenderer: "+R.message),R}function te(){Nt=new Z1(k),Nt.init(),_t=new Pb(k,Nt),jt=new k1(k,Nt,t,_t),ut=new Cb(k,Nt),jt.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),P=k.createFramebuffer(),D=k.createFramebuffer(),O=k.createFramebuffer(),Le=new Q1(k),qt=new mb,Wt=new Ib(k,Nt,ut,qt,jt,_t,Le),L=new $1(w),T=new K_(k),Tt=new F1(k,T),X=new J1(k,T,Le,Tt),et=new tM(k,X,T,Tt,Le),F=new j1(k,jt,Wt),Q=new B1(qt),it=new pb(w,L,Nt,jt,Tt,Q),vt=new Ub(w,qt),Mt=new xb,j=new wb(Nt),Ot=new U1(w,L,ut,et,m,l),xt=new Rb(w,et,jt),At=new Fb(k,Le,jt,ut),tt=new O1(k,Nt,Le),ct=new K1(k,Nt,Le),Le.programs=it.programs,w.capabilities=jt,w.extensions=Nt,w.properties=qt,w.renderLists=Mt,w.shadowMap=xt,w.state=ut,w.info=Le}_!==Dn&&(v=new nM(_,e.width,e.height,a,s,r));let ht=new mf(w,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(R){R===void 0||R===nt||(nt=R,this.setSize(rt,at,!1))},this.getSize=function(R){return R.set(rt,at)},this.setSize=function(R,B,J=!0){if(ht.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=R,at=B,e.width=Math.floor(R*nt),e.height=Math.floor(B*nt),J===!0&&(e.style.width=R+"px",e.style.height=B+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(rt*nt,at*nt).floor()},this.setDrawingBufferSize=function(R,B,J){rt=R,at=B,nt=J,e.width=Math.floor(R*J),e.height=Math.floor(B*J),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(_===Dn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,B,J,q){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,B,J,q),ut.viewport(V.copy(gt).multiplyScalar(be()).round())},this.getScissor=function(R){return R.copy(Xt)},this.setScissor=function(R,B,J,q){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,B,J,q),ut.scissor(Y.copy(Xt).multiplyScalar(be()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(R){ut.setScissorTest(ne=R)},this.setOpaqueSort=function(R){pt=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,J=!0){let q=0;if(R){let Z=!1;if($!==null){let wt=$.texture.format;Z=p.has(wt)}if(Z){let wt=$.texture.type,kt=g.has(wt),St=Ot.getClearColor(),Lt=Ot.getClearAlpha(),$t=St.r,ee=St.g,we=St.b;kt?(y[0]=$t,y[1]=ee,y[2]=we,y[3]=Lt,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=$t,b[1]=ee,b[2]=we,b[3]=Lt,k.clearBufferiv(k.COLOR,0,b))}else q|=k.COLOR_BUFFER_BIT}B&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),v!==null&&v.dispose(),Ot.dispose(),Mt.dispose(),j.dispose(),Wt.dispose(),qt.dispose(),L.dispose(),et.dispose(),X.dispose(),Tt.dispose(),At.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Mp),ht.removeEventListener("sessionend",bp),mr.stop()};function de(R){R.preventDefault(),Kd("WebGLRenderer: Context Lost."),C=!0}function Vt(){Kd("WebGLRenderer: Context Restored."),C=!1;let R=Le.autoReset,B=xt.enabled,J=xt.autoUpdate,q=xt.needsUpdate,Z=xt.type;te(),Le.autoReset=R,xt.enabled=B,xt.autoUpdate=J,xt.needsUpdate=q,xt.type=Z}function Rt(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let B=R.target;B.removeEventListener("dispose",pe),un(B)}function un(R){Ai(R),qt.remove(R)}function Ai(R){let B=qt.get(R).programs;B!==void 0&&(B.forEach(function(J){it.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,J,q,Z,wt){B===null&&(B=he);let kt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=wx(R,B,J,q,Z);ut.setMaterial(q,kt);let Lt=J.index,$t=1;if(q.wireframe===!0){if(Lt=X.getWireframeAttribute(J),Lt===void 0)return;$t=2}let ee=J.drawRange,we=J.attributes.position,Gt=ee.start*$t,ye=(ee.start+ee.count)*$t;wt!==null&&(Gt=Math.max(Gt,wt.start*$t),ye=Math.min(ye,(wt.start+wt.count)*$t)),Lt!==null?(Gt=Math.max(Gt,0),ye=Math.min(ye,Lt.count)):we!=null&&(Gt=Math.max(Gt,0),ye=Math.min(ye,we.count));let sn=ye-Gt;if(sn<0||sn===1/0)return;Tt.setup(Z,q,St,J,Lt);let Ye,Ve=tt;if(Lt!==null&&(Ye=T.get(Lt),Ve=ct,Ve.setIndex(Ye)),Z.isMesh)q.wireframe===!0?(ut.setLineWidth(q.wireframeLinewidth*be()),Ve.setMode(k.LINES)):Ve.setMode(k.TRIANGLES);else if(Z.isLine){let kn=q.linewidth;kn===void 0&&(kn=1),ut.setLineWidth(kn*be()),Z.isLineSegments?Ve.setMode(k.LINES):Z.isLineLoop?Ve.setMode(k.LINE_LOOP):Ve.setMode(k.LINE_STRIP)}else Z.isPoints?Ve.setMode(k.POINTS):Z.isSprite&&Ve.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let kn=Z._multiDrawStarts,Bt=Z._multiDrawCounts,Yn=Z._multiDrawCount,Fe=Lt?T.get(Lt).bytesPerElement:1,gr=qt.get(q).currentProgram.getUniforms();for(let Bn=0;Bn<Yn;Bn++)gr.setValue(k,"_gl_DrawID",Bn),Ve.render(kn[Bn]/Fe,Bt[Bn])}else if(Z.isInstancedMesh)Ve.renderInstances(Gt,sn,Z.count);else if(J.isInstancedBufferGeometry){let kn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,kn);Ve.renderInstances(Gt,sn,Bt)}else Ve.render(Gt,sn)};function vp(R,B,J,q){I!==null&&R.isNodeMaterial&&I.setObject(q,R),mt===!0&&Q.setState(R,J,!1),R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,ua(R,B,q),R.side=Js,R.needsUpdate=!0,ua(R,B,q),R.side=Qe):ua(R,B,q)}this.compile=function(R,B,J=null){J===null&&(J=R),I!==null&&I.renderStart(R,B,J),E=j.get(J),E.init(B),S.push(E),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),R!==J&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Pt=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,Pt),mt===!0&&Q.setGlobalState(this.clippingPlanes,B),I!==null&&xt.render(E.state.shadowsArray,J,B);let q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let wt=Z.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){let St=wt[kt];vp(St,J,B,Z),q.add(St)}else vp(wt,J,B,Z),q.add(wt)}),E=S.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(R,B,J=null){let q=this.compile(R,B,J);return new Promise(Z=>{function wt(){if(q.forEach(function(kt){let Lt=qt.get(kt).currentProgram;(Lt===void 0||Lt.isReady())&&q.delete(kt)}),q.size===0){Z(R);return}setTimeout(wt,10)}Nt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Fu=null;function Mx(R){Fu&&Fu(R)}function Mp(){mr.stop()}function bp(){mr.start()}let mr=new N0;mr.setAnimationLoop(Mx),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(R){Fu=R,ht.setAnimationLoop(R),R===null?mr.stop():mr.start()},ht.addEventListener("sessionstart",Mp),ht.addEventListener("sessionend",bp),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,B);let J=ht.enabled===!0&&ht.isPresenting===!0,q=v!==null&&($===null||J)&&v.begin(w,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(B),B=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,B,$),E=j.get(R,S.length),E.init(B),E.state.textureUnits=Wt.getTextureUnits(),S.push(E),dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?yt.setFromArrayCamera(B):st.setFromProjectionMatrix(dt,pi,B.reversedDepth),Pt=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,Pt),A=Mt.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&Ou(kt,B,-1/0,w.sortObjects)}Ou(R,B,0,w.sortObjects),A.finish(),I!==null&&I.updateLights(E.state.lightsArray),w.sortObjects===!0&&A.sort(pt,Et),fe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,fe&&Ot.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),mt===!0&&Q.beginShadows();let Z=E.state.shadowsArray;if(xt.render(Z,R,B),mt===!0&&Q.endShadows(),(q&&v.hasRenderPass())===!1){let kt=A.opaque,St=A.transmissive;if(E.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(St.length>0)for(let $t=0,ee=Lt.length;$t<ee;$t++){let we=Lt[$t];Sp(kt,St,R,we)}fe&&Ot.render(R);for(let $t=0,ee=Lt.length;$t<ee;$t++){let we=Lt[$t];wp(A,R,we,we.viewport)}}else St.length>0&&Sp(kt,St,R,B),fe&&Ot.render(R),wp(A,R,B)}$!==null&&H===0&&(Wt.updateMultisampleRenderTarget($),Wt.updateRenderTargetMipmap($)),q&&v.end(w),R.isScene===!0&&R.onAfterRender(w,R,B),Tt.resetDefaultState(),G=-1,N=null,S.pop(),S.length>0?(E=S[S.length-1],Wt.setTextureUnits(E.state.textureUnits),mt===!0&&Q.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function Ou(R,B,J,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let kt=B.isArrayCamera?yt:st;if(!R.frustumCulled||R.intersectsFrustum(kt)){q&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let St=et.update(R),Lt=R.material;Lt.visible&&A.push(R,St,Lt,J,Ft.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let kt=B.isArrayCamera?yt:st;if(!R.frustumCulled||R.intersectsFrustum(kt)){let St=et.update(R),Lt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ft.copy(St.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Lt)){let $t=St.groups;for(let ee=0,we=$t.length;ee<we;ee++){let Gt=$t[ee],ye=Lt[Gt.materialIndex];ye&&ye.visible&&A.push(R,St,ye,J,Ft.z,Gt,B)}}else Lt.visible&&A.push(R,St,Lt,J,Ft.z,null,B)}}}let wt=R.children;for(let kt=0,St=wt.length;kt<St;kt++)Ou(wt[kt],B,J,q)}function wp(R,B,J,q){let{opaque:Z,transmissive:wt,transparent:kt}=R;E.setupLightsView(J),mt===!0&&Q.setGlobalState(w.clippingPlanes,J),q&&ut.viewport(V.copy(q)),Z.length>0&&Nl(Z,B,J),wt.length>0&&Nl(wt,B,J),kt.length>0&&Nl(kt,B,J),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Sp(R,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Gt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new $n(1,1,{generateMipmaps:!0,type:Gt?Jn:Dn,minFilter:ki,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let wt=E.state.transmissionRenderTarget[q.id],kt=q.viewport||V;wt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let St=w.getRenderTarget(),Lt=w.getActiveCubeFace(),$t=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(z),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Ot.render(J);let ee=w.toneMapping;w.toneMapping=gi;let we=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),mt===!0&&Q.setGlobalState(w.clippingPlanes,q),Nl(R,J,q),Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ye=0,sn=B.length;ye<sn;ye++){let Ye=B[ye],{object:Ve,geometry:kn,material:Bt,group:Yn}=Ye;if(Bt.side===Qe&&Ve.layers.test(q.layers)){let Fe=Bt.side;Bt.side=Ln,Bt.needsUpdate=!0,Ep(Ve,J,q,kn,Bt,Yn),Bt.side=Fe,Bt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Wt.updateMultisampleRenderTarget(wt),Wt.updateRenderTargetMipmap(wt))}w.setRenderTarget(St,Lt,$t),w.setClearColor(z,K),we!==void 0&&(q.viewport=we),w.toneMapping=ee}function Nl(R,B,J){let q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,wt=R.length;Z<wt;Z++){let kt=R[Z],{object:St,geometry:Lt,group:$t}=kt,ee=kt.material;ee.allowOverride===!0&&q!==null&&(ee=q),St.layers.test(J.layers)&&Ep(St,B,J,Lt,ee,$t)}}function Ep(R,B,J,q,Z,wt){I!==null&&Z.isNodeMaterial&&I.setObject(R,Z),R.onBeforeRender(w,B,J,q,Z,wt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,B,J,q,R,wt),Z.transparent===!0&&Z.side===Qe&&Z.forceSinglePass===!1?(Z.side=Ln,Z.needsUpdate=!0,w.renderBufferDirect(J,B,q,Z,R,wt),Z.side=Js,Z.needsUpdate=!0,w.renderBufferDirect(J,B,q,Z,R,wt),Z.side=Qe):w.renderBufferDirect(J,B,q,Z,R,wt),R.onAfterRender(w,B,J,q,Z,wt)}function Tp(R){let B=0;for(let J of R)J.texture!==null&&B++;return B}function ua(R,B,J){B.isScene!==!0&&(B=he);let q=qt.get(R),Z=E.state.lights,wt=E.state.shadowsArray,kt=Z.state.version,St=it.getParameters(R,Z.state,wt,B,J,E.state.lightProbeGridArray),Lt=it.getProgramCacheKey(St),$t=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,ee),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",pe),$t=new Map,q.programs=$t,q.programVariants=new Map);let we=$t.get(Lt);if(we!==void 0){if(q.currentProgram===we&&q.lightsStateVersion===kt)return Rp(R,St),we}else St.uniforms=it.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,J,St),R.onBeforeCompile(St,w),we=it.acquireProgram(St,Lt),$t.set(Lt,we),q.uniforms=St.uniforms;let Gt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=Q.uniform),Rp(R,St),q.needsLights=Ex(R),q.lightsStateVersion=kt,q.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Tp(E.state.lightProbeGridArray),q.currentProgram=we,q.uniformsList=null,we}function bx(R,B,J,q,Z){let wt=qt.get(R),kt=wt.currentProgram.id+","+q+","+Z,St=wt.programVariants.get(kt);return St===void 0?(St=ua(R,B,J),wt.programVariants.set(kt,St)):(wt.currentProgram=St,wt.uniformsList=null,wt.outputColorSpace=q,wt.toneMapping=Z),St}function Ap(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Do.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Rp(R,B){let J=qt.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function wx(R,B,J,q,Z){B.isScene!==!0&&(B=he),Wt.resetTextureUnits();let wt=B.fog,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,St=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Se.workingColorSpace,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$t=L.get(q.envMap||kt,Lt),ee=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,we=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Gt=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,sn=!!J.morphAttributes.color,Ye=gi;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ye=w.toneMapping);let Ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,kn=Ve!==void 0?Ve.length:0,Bt=qt.get(q),Yn=E.state.lights;if(mt===!0&&(Pt===!0||R!==N)){let $e=R===N&&q.id===G;Q.setState(q,R,$e)}let Fe=!1,gr=!1;q.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Yn.state.version||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==$t||q.fog===!0&&Bt.fog!==wt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Q.numPlanes||Bt.numIntersection!==Q.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==we||Bt.morphTargets!==Gt||Bt.morphNormals!==ye||Bt.morphColors!==sn||Bt.morphTargetsCount!==kn||Bt.numLightProbeGrids!==Tp(E.state.lightProbeGridArray)?Fe=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==Ye)&&(gr=!0):(Fe=!0,Bt.__version=q.version);let Bn=Bt.currentProgram;(Fe===!0||gr===!0)&&(Bn=gr===!0?bx(q,B,Z,St,Ye):ua(q,B,Z),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Bn,Bt));let Ul=!1,ks=!1,xr=!1,De=Bn.getUniforms(),bn=Bt.uniforms;if(ut.useProgram(Bn.program)&&(Ul=!0,ks=!0,xr=!0),q.id!==G&&(G=q.id,ks=!0),Ul||N!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(k,"projectionMatrix",R.projectionMatrix),De.setValue(k,"viewMatrix",R.matrixWorldInverse);let gn=De.map.cameraPosition;gn!==void 0&&gn.setValue(k,Ht.setFromMatrixPosition(R.matrixWorld)),jt.logarithmicDepthBuffer&&De.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&De.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,ks=!0,xr=!0)}if(Bt.needsLights&&(Yn.state.sunShadowMap.length>0&&De.setValue(k,"sunShadowMap",Yn.state.sunShadowMap,Wt),Yn.state.directionalShadowMap.length>0&&De.setValue(k,"directionalShadowMap",Yn.state.directionalShadowMap,Wt),Yn.state.spotShadowMap.length>0&&De.setValue(k,"spotShadowMap",Yn.state.spotShadowMap,Wt),Yn.state.pointShadowMap.length>0&&De.setValue(k,"pointShadowMap",Yn.state.pointShadowMap,Wt)),Z.isSkinnedMesh){De.setOptional(k,Z,"bindMatrix"),De.setOptional(k,Z,"bindMatrixInverse");let $e=Z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),De.setValue(k,"boneTexture",$e.boneTexture,Wt))}Z.isBatchedMesh&&(De.setOptional(k,Z,"batchingTexture"),De.setValue(k,"batchingTexture",Z._matricesTexture,Wt),De.setOptional(k,Z,"batchingIdTexture"),De.setValue(k,"batchingIdTexture",Z._indirectTexture,Wt),De.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&De.setValue(k,"batchingColorTexture",Z._colorsTexture,Wt));let Ri=J.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&F.update(Z,J,Bn),(ks||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,De.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=kb()),ks){if(De.setValue(k,"toneMappingExposure",w.toneMappingExposure),Bt.needsLights&&Sx(bn,xr),wt&&q.fog===!0&&vt.refreshFogUniforms(bn,wt),vt.refreshMaterialUniforms(bn,q,nt,at,E.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let $e=M,gn=0;for(let Zi of E.state.lightProbeGridArray)Zi.texture!==null&&($e.textures[gn]=Zi.texture,$e.min[gn]=Zi.boundingBox.min,$e.max[gn]=Zi.boundingBox.max,$e.resolution[gn]=Zi.resolution,$e.intensity[gn]=Zi.intensity,gn++);for(let Zi in $e)$e[Zi].length=gn;bn.probesSH.value=$e.textures,bn.probesMin.value=$e.min,bn.probesMax.value=$e.max,bn.probesResolution.value=$e.resolution,bn.probesIntensity.value=$e.intensity}Do.upload(k,Ap(Bt),bn,Wt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Do.upload(k,Ap(Bt),bn,Wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&De.setValue(k,"center",Z.center),De.setValue(k,"modelViewMatrix",Z.modelViewMatrix),De.setValue(k,"normalMatrix",Z.normalMatrix),De.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let $e=q.uniformsGroups;for(let gn=0,Zi=$e.length;gn<Zi;gn++){let Ip=$e[gn];At.update(Ip,Bn),At.bind(Ip,Bn)}}return Bn}function Sx(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Ex(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,B,J){let q=qt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qt.get(R.texture).__webglTexture=B,qt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let J=qt.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){$=R,W=B,H=J;let q=null,Z=!1,wt=!1;if(R){let St=qt.get(R);if(St.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),V.copy(R.viewport),Y.copy(R.scissor),lt=R.scissorTest,ut.viewport(V),ut.scissor(Y),ut.setScissorTest(lt),G=-1;return}else if(St.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(St.__hasExternalTextures)Wt.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(St.__boundDepthTexture!==ee){if(ee!==null&&qt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let $t=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[B])?q=$t[B][J]:q=$t[B],Z=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?q=qt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?q=$t[J]:q=$t,V.copy(R.viewport),Y.copy(R.scissor),lt=R.scissorTest}else V.copy(gt).multiplyScalar(nt).round(),Y.copy(Xt).multiplyScalar(nt).round(),lt=ne;if(J!==0&&(q=P),ut.bindFramebuffer(k.FRAMEBUFFER,q)&&ut.drawBuffers(R,q),ut.viewport(V),ut.scissor(Y),ut.setScissorTest(lt),Z){let St=qt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,J)}else if(wt){let St=B;for(let Lt=0;Lt<R.textures.length;Lt++){let $t=qt.get(R.textures[Lt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Lt,$t.__webglTexture,J,St)}}else if(R!==null&&J!==0){let St=qt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,J)}G=-1};function Cp(R){let B=qt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=jt.textureFormatReadable(R.format),B.__typeReadable=jt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,J,q,Z,wt,kt,St=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let $t=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);try{let ee=R.textures[St],we=ee.format,Gt=ee.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let ye=Cp(ee);if(ye.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&J>=0&&J<=R.height-Z&&k.readPixels(B,J,q,Z,_t.convert(we),_t.convert(Gt),wt)}finally{ut.bindFramebuffer(k.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,B,J,q,Z,wt,kt,St=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=R.width-q&&J>=0&&J<=R.height-Z){let $t=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let ee=R.textures[St],we=ee.format,Gt=ee.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let ye=Cp(ee);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,sn),k.bufferData(k.PIXEL_PACK_BUFFER,wt.byteLength,k.STREAM_READ),k.readPixels(B,J,q,Z,_t.convert(we),_t.convert(Gt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(k.READ_FRAMEBUFFER,$t);let Ye=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await i0(k,Ye,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,sn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,wt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(sn),k.deleteSync(Ye),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(R.image.width*q),wt=Math.floor(R.image.height*q),kt=B!==null?B.x:0,St=B!==null?B.y:0;Wt.setTexture2D(R,0),ut.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,kt,St,Z,wt),ut.unbindTexture()},this.copyTextureToTexture=function(R,B,J=null,q=null,Z=0,wt=0){let kt,St,Lt,$t,ee,we,Gt,ye,sn,Ye=R.isCompressedTexture?R.mipmaps[wt]:R.image;if(J!==null)kt=J.max.x-J.min.x,St=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,$t=J.min.x,ee=J.min.y,we=J.isBox3?J.min.z:0;else{let De=Math.pow(2,-Z);kt=Math.floor(R.width*De),St=Math.floor(R.height*De),R.isDataArrayTexture?Lt=Ye.depth:R.isData3DTexture?Lt=Math.floor(Ye.depth*De):Lt=1,$t=0,ee=0,we=0}q!==null?(Gt=q.x,ye=q.y,sn=q.z):(Gt=0,ye=0,sn=0);let Ve=_t.convert(B.format),kn=_t.convert(B.type),Bt;B.isData3DTexture?(Wt.setTexture3D(B,0),Bt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Bt=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Bt=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Yn=ut.getParameter(k.UNPACK_ROW_LENGTH),Fe=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),gr=ut.getParameter(k.UNPACK_SKIP_PIXELS),Bn=ut.getParameter(k.UNPACK_SKIP_ROWS),Ul=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Ye.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ye.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),ut.pixelStorei(k.UNPACK_SKIP_ROWS,ee),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,we);let ks=R.isDataArrayTexture||R.isData3DTexture,xr=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let De=qt.get(R),bn=qt.get(B),Ri=qt.get(De.__renderTarget),$e=qt.get(bn.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let gn=0;gn<Lt;gn++)ks&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,Z,we+gn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(B).__webglTexture,wt,sn+gn)),k.blitFramebuffer($t,ee,$t+kt,ee+St,Gt,ye,Gt+kt,ye+St,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||qt.has(R)){let De=qt.get(R),bn=qt.get(B);ut.bindFramebuffer(k.READ_FRAMEBUFFER,D),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Ri=0;Ri<Lt;Ri++)ks?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.__webglTexture,Z,we+Ri):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,Z),xr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,wt,sn+Ri):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,wt),Z!==0?k.blitFramebuffer($t,ee,$t+kt,ee+St,Gt,ye,Gt+kt,ye+St,k.COLOR_BUFFER_BIT,k.NEAREST):xr?k.copyTexSubImage3D(Bt,wt,Gt,ye,sn+Ri,$t,ee,kt,St):k.copyTexSubImage2D(Bt,wt,Gt,ye,$t,ee,kt,St);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xr?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Bt,wt,Gt,ye,sn,kt,St,Lt,Ve,kn,Ye.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,wt,Gt,ye,sn,Ye.width,Ye.height,Lt,Ve,Ye.data):k.texSubImage3D(Bt,wt,Gt,ye,sn,kt,St,Lt,Ve,kn,Ye):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,wt,Gt,ye,kt,St,Ve,kn,Ye.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,wt,Gt,ye,Ye.width,Ye.height,Ve,Ye.data):k.texSubImage2D(k.TEXTURE_2D,wt,Gt,ye,kt,St,Ve,kn,Ye);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Yn),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,gr),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Bn),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Ul),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Bt),ut.unbindTexture()},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,ut.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Bb="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Jh=`uniform sampler2D tDepth; uniform mat4 pInv; 
vec3 vpos(vec2 u){ vec4 p=pInv*vec4(vec3(u,textureLod(tDepth,u,0.).r)*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,Kh=class{constructor(t){this.r=t,this.cam=new Pr(-1,1,1,-1,0,1),this.quad=new Ae(new xn(2,2)),this.quad.frustumCulled=!1,this.scene=new Ms,this.scene.add(this.quad),this.waves=Array.from({length:4},()=>new ve(0,0,0,0));let e=(s,r)=>new wn({vertexShader:Bb,fragmentShader:s,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}])),depthTest:!1,depthWrite:!1}),i=()=>new ft;this.ao=e(`varying vec2 v; uniform mat4 proj; uniform vec2 res; ${Jh}
      void main(){ vec3 p=vpos(v); if(-p.z>70.){ gl_FragColor=vec4(1.); return; }
        vec3 n=normalize(cross(dFdx(p),dFdy(p))); float rot=ign(gl_FragCoord.xy)*6.2832, occ=0.;
        float R=1.1, sr=R*proj[1][1]/-p.z*.5; 
        for(int i=0;i<14;i++){ float t=(float(i)+.5)/14., a=rot+float(i)*2.39996; 
          vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*sr*t; vec3 d=vpos(v+o)-p; float l=dot(d,d);
          occ+=max(0.,dot(d,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.,0.,l)*(.25+t); }
        gl_FragColor=vec4(vec3(clamp(1.-occ*.22,0.,1.)),1.); }`,{tDepth:null,pInv:null,proj:null,res:i()}),this.aoBlur=e("varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++) s+=texture2D(t,v+(vec2(x,y)+.5)*px).r; gl_FragColor=vec4(vec3(s/16.),1.); }",{t:null,px:i()}),this.haze=e(`varying vec2 v; uniform sampler2D t,tAO; uniform float aoAmt,dens,low,time; uniform vec3 fogC,sunC,sunD,eye; uniform mat4 camW; ${Jh}
      void main(){ vec3 c=texture2D(t,v).rgb; c=min(c,vec3(40.)); float raw=textureLod(tDepth,v,0.).r; vec3 p=vpos(v); float d=length(p);
        if(raw<.9999999){ c*=mix(1.,textureLod(tAO,v,0.).r,aoAmt);
          vec3 w=(camW*vec4(p,1.)).xyz, r=(w-eye)/d; float s=max(dot(r,sunD),0.);
          float fd=min(d,300.)+max(d-300.,0.)*.22, far=1.-exp(-pow(fd*dens,1.35)); // distance haze, then mist lying in the low ground
          float y0=eye.y, y1=w.y, k=.16, a=abs(y1-y0)<.05?exp(-k*max(y0,0.)):(exp(-k*max(y0,0.))-exp(-k*max(y1,0.)))/(k*(y1-y0)); float n=.75+.25*sin(w.x*.05+time*.12+1.7*sin(w.z*.043)); float mist=1.-exp(-d*low*max(a,0.)*n);
          vec3 f=mix(fogC,sunC,pow(s,7.)*.55); c=mix(c,f,clamp(1.-(1.-far)*(1.-mist),0.,.97)); }
        gl_FragColor=vec4(c,1.); }`,{t:null,tAO:null,tDepth:null,pInv:null,aoAmt:1,dens:.002,low:0,time:0,fogC:null,sunC:null,sunD:null,eye:null,camW:null}),this.down=e(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float thr;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*px).rgb,vec3(30.)); return c; }
      void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)); vec3 c=s(vec2(0));
        vec3 r=a*.15+b*.06+c*.16; if(thr>0.){ float l=max(r.r,max(r.g,r.b)); r*=smoothstep(thr*.55,thr*1.9,l); r/=1.+l*.04; } gl_FragColor=vec4(r,1.); }`,{t:null,px:i(),thr:0}),this.up=e(`varying vec2 v; uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(t,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)))/16.; gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.); }`,{t:null,b:null,px:i(),k:1}),this.rays=e(`varying vec2 v; uniform sampler2D t; uniform vec2 sun; uniform float on; ${Jh}
      void main(){ vec2 d=(sun-v)/64.; vec2 u=v+d*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
        for(int i=0;i<64;i++){ float sky=step(.9999999,texture2D(tDepth,u).r); vec2 q=u-sun; q.x*=1.7; c+=min(texture2D(t,u).rgb,vec3(3.))*sky*w*exp(-dot(q,q)*16.); w*=.972; u+=d; }
        gl_FragColor=vec4(c/64.*on,1.); }`,{t:null,tDepth:null,pInv:null,sun:i(),on:1}),this.final=e(`varying vec2 v; uniform sampler2D t,tB,tR; uniform vec2 res,sun; uniform float time,flash,ca,fade,sat,sunOn,bloomK; uniform vec4 waves[4]; uniform vec3 tint,sunCol; ${Jh}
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
        gl_FragColor=vec4(col*fade,1.); }`,{t:null,tB:null,tR:null,tDepth:null,pInv:null,res:i(),sun:i(),time:0,flash:0,ca:.03,fade:1,sat:1.1,sunOn:1,bloomK:.5,waves:this.waves,tint:new zt(1,.8,.6),sunCol:new zt}),this.targets=[]}size(t,e,i){this.targets.forEach(r=>{r.depthTexture?.dispose(),r.dispose()}),this.targets=[];let s=(r,o,a={})=>{let l=new $n(Math.max(1,r|0),Math.max(1,o|0),{type:Jn,depthBuffer:!1,...a});return this.targets.push(l),l};this.w=t,this.h=e,this.q=i,this.main=s(t,e,{depthBuffer:!0,samples:i.aa,depthTexture:new Oi(t,e,Sn)}),this.dofRT=s(t,e),this.aoA=s(t/2,e/2,{type:Dn}),this.aoB=s(t/2,e/2,{type:Dn}),this.raysRT=s(t/4,e/4),this.mips=[],this.ups=[];for(let r=1;r<=6;r++)this.mips.push(s(t>>r,e>>r)),r<6&&this.ups.push(s(t>>r,e>>r))}pass(t,e,i){for(let s in i){let r=t.uniforms[s];r.value?.isVector2&&Array.isArray(i[s])?r.value.set(...i[s]):r.value=i[s]}this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i){let{w:s,h:r}=this,o=this.main.depthTexture,a=e.projectionMatrixInverse;this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(t,e),this.q.ao&&(this.pass(this.ao,this.aoA,{tDepth:o,pInv:a,proj:e.projectionMatrix,res:[s,r]}),this.pass(this.aoBlur,this.aoB,{t:this.aoA.texture,px:[2/s,2/r]})),this.pass(this.haze,this.dofRT,{t:this.main.texture,tAO:this.aoB.texture,aoAmt:this.q.ao?.85:0,tDepth:o,pInv:a,dens:i.dens,low:i.low,time:i.time,fogC:i.fogC,sunC:i.sunCol,sunD:i.sunD,eye:e.position,camW:e.matrixWorld});let l=this.dofRT;this.mips.forEach((c,h)=>{this.pass(this.down,c,{t:l.texture,px:[1/l.width,1/l.height],thr:h?0:1.3}),l=c});for(let c=4;c>=0;c--)this.pass(this.up,this.ups[c],{t:l.texture,b:this.mips[c].texture,px:[1/l.width,1/l.height],k:.95}),l=this.ups[c];this.q.rays&&this.pass(this.rays,this.raysRT,{t:this.dofRT.texture,tDepth:o,pInv:a,sun:i.sun,on:i.sunOn}),this.pass(this.final,null,{t:this.dofRT.texture,tB:l.texture,tR:this.raysRT.texture,tDepth:o,pInv:a,res:[s,r],sun:i.sun,sunOn:i.sunOn*i.sunVis,time:i.time,flash:i.flash,ca:i.ca,fade:i.fade,sat:i.sat,tint:i.tint,sunCol:i.sunCol})}};var tu=[{px:45e4,aa:0,ao:!1,dof:!1,rays:!1,shadow:1024},{px:9e5,aa:0,ao:!1,dof:!1,rays:!0,shadow:2048},{px:15e5,aa:4,ao:!0,dof:!1,rays:!0,shadow:2048},{px:24e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096},{px:52e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096}],Qh=19.5,jh=class{level=tu.length-1;done=!1;limit=Qh;seen=[];buf=[];sum=0;wait=500;set(t){let e=t!==this.level;return this.level=t,e&&(this.wait=250),e}frame(t){if(this.wait>0)return this.wait-=t,!1;this.buf.push(t),this.sum+=t;let[e,i]=this.done?[90,3e3]:[24,600];if(this.buf.length<e&&(this.sum<i||this.buf.length<4))return!1;let s=this.buf.sort((l,c)=>l-c).slice(0,Math.max(3,Math.floor(this.buf.length*.9))),r=s.reduce((l,c)=>l+c)/s.length;if(this.buf=[],this.sum=0,this.done)return r>this.limit&&this.level>0&&this.set(this.level-1);if(this.seen.push({level:this.level,m:r}),r>Qh&&this.level>0)return this.set(r>100?0:Math.max(0,this.level-(r>45?2:1)));let o=Math.min(...this.seen.map(l=>l.m)),a=r<=Qh?{level:this.level,m:r}:this.seen.find(l=>l.m<=o*1.1);return this.done=!0,this.limit=Math.max(Qh,a.m*1.25),this.set(a.level)}};var Zt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ge=(n,t,e)=>n+(t-n)*e,le=(n,t,e)=>{let i=Zt((e-n)/(t-n));return i*i*(3-2*i)};function Oe(n,t=0,e=0){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,873357470);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,1597334677),((i^i>>>15)>>>0)/4294967296}function zi(n){let t=0;return()=>Oe(n,++t,77)}var X0=n=>n*n*n*(n*(n*6-15)+10);function Nn(n,t){let e=Math.floor(n),i=Math.floor(t),s=X0(n-e),r=X0(t-i);return ge(ge(Oe(e,i),Oe(e+1,i),s),ge(Oe(e,i+1),Oe(e+1,i+1),s),r)*2-1}function js(n,t,e=4){let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Nn(n,t),n=n*2.03+17.1,t=t*2.03-9.7,i*=.5;return s}function Oo(n,t,e=5){let i=.5,s=0,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(Nn(n,t)),l=a*a*r;s+=i*l,r=Zt(l*1.6),n=n*2.07+5.3,t=t*2.07+11.9,i*=.5}return s}var on=360,ai=288,yi=2*on/ai,Br=330,Hi=ai+1,vi=n=>30+45*Math.sin(n*.011)+20*Math.sin(n*.027+1),kr=vi(0),Gi={x:kr,z:0,half:28,w:2.6},tr={x0:50,x1:69,z:238,w:1.5,y:1.1},Kn=[{id:"home",name:"Sallow End",x:-200,z:50,r:46,y:8,safe:!0,bell:"the Goodwife"},{id:"quay",name:"Tarry Quay",x:34,z:236,r:26,y:2.6,safe:!0},{id:"bridge",name:"Kettlebridge",x:kr+46,z:-4,r:20,y:5},{id:"gloam",name:"Hob's Clearing",x:190,z:-40,r:20,y:10,bell:"Old Hob"},{id:"shard",name:"The Widow's Shelf",x:206,z:-226,r:19,y:47,bell:"the Widow"},{id:"fen",name:"The Sunken Chapel",x:222,z:218,r:20,y:1.5,bell:"Drowned Tom"},{id:"barrow",name:"Lark Barrow",x:-176,z:-226,r:15,y:21}],en=n=>Kn.find(t=>t.id===n),q0=[[[-200,50],[-150,46],[-95,20],[-40,10],[kr-28,0,4]],[[kr+28,0,4],[kr+60,-4],[120,-2],[152,-24],[190,-40]],[[190,-40],[214,-78,13],[188,-118,21],[222,-150,29],[184,-182,38],[206,-226]],[[120,-2,8],[134,50],[122,104],[156,150,1.6],[190,176,1.3],[222,218]],[[-150,46],[-112,110],[-52,168],[-4,214],[34,236]],[[-200,50],[-206,-20],[-178,-90],[-204,-160],[-176,-226]]],eu=(n,t)=>1-le(95,165,Math.hypot(n-222,t-222)),ml=(n,t)=>1-le(70,185,Math.hypot(n-215,t+240)),gl=(n,t)=>le(-60,-170,t)*(1-le(-60,0,n-vi(t)+20));function Y0(n,t){let e=eu(n,t),i=ml(n,t),s=gl(n,t),r=7.5+js(n/150,t/150,3)*15+js(n/36+9,t/36,3)*2.6;r+=s*(9+Oo(n/120,t/120,3)*14)+i*(12+Oo(n/92+3,t/92,5)*62),r=Math.max(r,1.8+r*.1),r=ge(r,.55+Nn(n/15,t/15)*1.15+Nn(n/5,t/5)*.28,e);let o=le(290,350,Math.max(Math.abs(n),Math.abs(t))+Nn(n/40,t/40)*12);return r+=o*(16+Oo(n/150+5,t/150,5)*52),ge(-2.8,r,le(7,26,Math.abs(n-vi(t))))}function zb(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],o=Zt(((n-e[0])*s+(t-e[1])*r)/(s*s+r*r));return[Math.hypot(n-e[0]-s*o,t-e[1]-r*o),o]}function $0(n=7){for(let N of q0)for(let V of N)V[2]??=Kn.find(Y=>Y.x===V[0]&&Y.z===V[1])?.y??Math.max(1.4,Y0(V[0],V[1]));let t=new Float32Array(Hi*Hi),e=new Float32Array(Hi*Hi);for(let N=0;N<Hi;N++)for(let V=0;V<Hi;V++){let Y=V*yi-on,lt=N*yi-on,z=Y0(Y,lt),K=99,rt=0;for(let Et of Kn){let gt=Math.hypot(Y-Et.x,lt-Et.z);gt<Et.r*1.7&&(z=ge(Et.y+Nn(Y/9,lt/9)*.12,z,le(Et.r*.85,Et.r*1.7,gt)))}let at=Y+Nn(Y/11,lt/11)*2.5,nt=lt+Nn(Y/11+40,lt/11)*2.5;for(let Et of q0)for(let gt=1;gt<Et.length;gt++){let[Xt,ne]=zb(at,nt,Et[gt-1],Et[gt]);Xt<K&&(K=Xt,rt=ge(Et[gt-1][2],Et[gt][2],ne*ne*(3-2*ne)))}let pt=le(20,27,Math.abs(Y-vi(lt)));z=ge(z,rt,(1-le(3.2,12,K))*pt),t[N*Hi+V]=z,e[N*Hi+V]=pt>.5?K:99}let i=(N,V,Y)=>{let lt=Zt((V+on)/yi,0,ai-.001),z=Zt((Y+on)/yi,0,ai-.001),K=lt|0,rt=z|0,at=lt-K,nt=z-rt,pt=rt*Hi+K,Et=N[pt],gt=N[pt+1],Xt=N[pt+Hi],ne=N[pt+Hi+1];return at+nt<1?Et+(gt-Et)*at+(Xt-Et)*nt:ne+(Xt-ne)*(1-at)+(gt-ne)*(1-nt)},s=(N,V)=>i(t,N,V),r=(N,V)=>i(e,N,V),o=(N,V)=>Math.abs(V-Gi.z)<Gi.w&&Math.abs(N-kr)<Gi.half+1?4+1.5*Math.max(0,1-((N-kr)/Gi.half)**2):-99,a=(N,V)=>N>tr.x0&&N<tr.x1&&Math.abs(V-tr.z)<tr.w?tr.y:-99,l=(N,V)=>Math.max(s(N,V),o(N,V),a(N,V)),c=(N,V)=>Math.hypot(s(N+1.2,V)-s(N-1.2,V),s(N,V+1.2)-s(N,V-1.2))/2.4,h=zi(n),d=[],u=[],f=[],m=[],_=[],p=[],g=new Map,y=(N,V,Y)=>Kn.some(lt=>Math.hypot(N-lt.x,V-lt.z)<lt.r*Y),b=[[-142,88,40,34,.3],[-262,104,44,36,-.2],[-258,-2,36,40,.1],[-120,-12,44,26,-.25],[-196,126,46,30,.05]],M=(N,V)=>b.some(([Y,lt,z,K,rt])=>{let at=N-Y,nt=V-lt;return Math.abs(at*Math.cos(rt)+nt*Math.sin(rt))<z/2&&Math.abs(nt*Math.cos(rt)-at*Math.sin(rt))<K/2}),A=new Set;for(let N=0;N<11e3;N++){let V=(h()*2-1)*345,Y=(h()*2-1)*345,lt=h(),z=s(V,Y),K=eu(V,Y),rt=ml(V,Y),at=gl(V,Y),nt=V>vi(Y)+15,pt=Nn(V/28+50,Y/28)*.5+.5,Et=nt?.55+.5*pt:.03+.3*pt**4;if(Et=ge(Et,.05+.1*pt,at),Et=ge(Et,.3*pt,rt),Et=ge(Et,.14,K),lt>Et||z<.5||z>52||r(V,Y)<4.5||y(V,Y,1.02)||c(V,Y)>.85||M(V,Y))continue;let gt=Math.round(V/2.8)+","+Math.round(Y/2.8);if(A.has(gt))continue;A.add(gt);let Xt=K>.45?2:rt>.25||z>20||nt&&Nn(V/60,Y/60+7)>.12?0:1;d.push({x:V,z:Y,y:z,s:.8+h()*.6,a:h()*6.28,type:Xt,r:Xt===1?.42:.32})}for(let N=0;N<1500;N++){let V=(h()*2-1)*345,Y=(h()*2-1)*345,lt=ml(V,Y)+gl(V,Y)*.4,z=s(V,Y);if(h()>.05+lt*.7||z<-1||r(V,Y)<5||y(V,Y,1))continue;let K=.4+h()**3*2.4;u.push({x:V,z:Y,y:z,s:K,a:h()*6.28,r:K*.8})}for(let N=0;N<900&&m.length<90;N++){let V=(h()*2-1)*320,Y=(h()*2-1)*320;s(V,Y)>.5&&c(V,Y)<.5&&r(V,Y)>2&&r(V,Y)<45&&!M(V,Y)&&m.push({x:V,z:Y,y:s(V,Y),on:!0})}let E=(N,V,Y,lt,z,K,rt)=>f.push({type:N,x:V,z:Y,w:lt,d:z,rot:K,h:rt,y:s(V,Y),seed:Oe(V,Y)}),x=(N,V,Y,lt,z,K)=>{for(let[rt,at,nt=1]of Y){let pt=rt*Math.PI/180;E(V,N.x+Math.cos(pt)*at,N.z+Math.sin(pt)*at,lt*nt,z,-pt+Math.PI/2,K)}},S=en("home"),v=en("quay"),w=en("bridge"),C=en("gloam"),I=en("shard"),P=en("fen"),D=en("barrow");x(S,"house",[[14,31],[62,29,1.2],[96,31],[132,28],[168,32,1.25],[206,30],[244,31,1.1],[306,29],[330,38]],8,6,3),x(v,"house",[[70,17],[115,19,1.15],[165,18],[310,17]],7,5.4,2.8),x(w,"wall",[[28,15,1.2],[60,16],[110,15,.7],[200,13,.6],[246,15],[290,15,1.3],[326,16]],7,1.1,3.2),E("tower",w.x+4,w.z-19,5,5,.2,7),E("tower",w.x-2,w.z+19,5,5,-.1,4.5),x(I,"wall",[[40,13],[150,13],[320,13,.8]],6,1,2.4),x(P,"wall",[[20,12],[75,12,1.2],[140,12,.8],[265,12],[320,12,1.1]],7,1,4.2),x(C,"tent",[[25,12],[75,13],[320,12],[255,13]],3.4,3.8,2.2),x(D,"stone",Array.from({length:9},(N,V)=>[V*40+12,11]),1.5,.8,3.4);for(let[N,V,Y]of[[C,5,6],[S,9,-8],[v,2,3],[w,3,2],[I,6,5]])_.push({x:N.x+V,z:N.z+Y,y:s(N.x+V,N.z+Y)});let O=[{id:0,x:w.x+5,z:w.z-13.5,loot:{weapon:"spear",coin:14}},{id:1,x:D.x,z:D.z,loot:{weapon:"longsword",coin:30}},{id:2,x:C.x+11,z:C.z-2,loot:{arrows:14,coin:35,salve:1}},{id:3,x:I.x-9,z:I.z-3,loot:{weapon:"crossbow",bolts:12,coin:30}},{id:4,x:P.x+7,z:P.z+5,loot:{salve:3,coin:60}},{id:5,x:168,z:96,loot:{coin:40,stone:2,bolts:6}},{id:6,x:-262,z:-120,loot:{coin:25,arrows:10,salve:1}}].map(N=>({...N,y:l(N.x,N.z),open:!1})),W=Kn.filter(N=>N.bell).map(N=>({id:N.id,name:N.bell,x:N.x,z:N.z,y:s(N.x,N.z),rung:N.id==="home"})),H=(N,V,Y,lt)=>{let z=[N,V,Y,lt],K=Y+1;for(let rt=Math.floor((N-K)/8);rt<=Math.floor((N+K)/8);rt++)for(let at=Math.floor((V-K)/8);at<=Math.floor((V+K)/8);at++){let nt=rt*1e3+at;g.has(nt)?g.get(nt).push(z):g.set(nt,[z])}};for(let N of d)H(N.x,N.z,N.r);for(let N of u)N.s>.6&&H(N.x,N.z,N.r);for(let N of _)H(N.x,N.z,.7);for(let N of O)H(N.x,N.z,.5);for(let N of W)for(let[V,Y]of[[-1,-1],[1,-1],[-1,1],[1,1]])H(N.x+V*1.5,N.z+Y*1.5,.38);return{H:t,height:s,ground:l,slope:c,roadDist:r,field:M,trees:d,rocks:u,boxes:f,herbs:m,fires:_,chests:O,bells:W,push:(N,V)=>{for(let[Y,lt,z]of g.get(Math.floor(N.x/8)*1e3+Math.floor(N.z/8))??[]){let K=N.x-Y,rt=N.z-lt,at=Math.hypot(K,rt),nt=z+V;at<nt&&at>1e-4&&(N.x=Y+K/at*nt,N.z=lt+rt/at*nt)}for(let Y of f){let lt=N.x-Y.x,z=N.z-Y.z;if(lt*lt+z*z>120)continue;let K=Math.cos(Y.rot),rt=Math.sin(Y.rot),at=lt*K-z*rt,nt=lt*rt+z*K,pt=Y.w/2+V-Math.abs(at),Et=Y.d/2+V-Math.abs(nt);pt<=0||Et<=0||(pt<Et?at+=Math.sign(at||1)*pt:nt+=Math.sign(nt||1)*Et,N.x=Y.x+at*K+nt*rt,N.z=Y.z-at*rt+nt*K)}},inBox:(N,V,Y,lt=0)=>f.some(z=>{let K=N-z.x,rt=Y-z.z;if(K*K+rt*rt>120||V>z.y+z.h+lt)return!1;let at=Math.cos(z.rot),nt=Math.sin(z.rot);return Math.abs(K*at-rt*nt)<z.w/2+lt&&Math.abs(K*nt+rt*at)<z.d/2+lt})}}var gf={hearth:"Hearthfold",moor:"Larkmoor",wend:"The Saltwend",gloam:"Gloamwood",shard:"Shardfell",fen:"The Drowned Fen"};function xl(n,t){return eu(n,t)>.45?"fen":ml(n,t)>.35?"shard":Math.abs(n-vi(t))<32?"wend":n>vi(t)?"gloam":gl(n,t)>.5?"moor":"hearth"}var Z0=(n,t)=>({fen:eu(n,t),mount:ml(n,t),moor:gl(n,t),east:le(10,40,n-vi(t))});var If={};Ax(If,{ARMOR:()=>er,ARSENAL:()=>zr,DUTIES:()=>ou,KINDS:()=>su,LEFT:()=>Mf,MIRROR:()=>vl,RANKS:()=>jn,RIGHT:()=>iu,SKILLS:()=>Go,THRUST:()=>zo,UP:()=>Bo,WEAPONS:()=>bi,angDiff:()=>Qn,assign:()=>Sf,bellsWon:()=>Rs,canPromote:()=>Tf,encounter:()=>vf,enlist:()=>Af,foesNear:()=>Ts,followers:()=>as,gain:()=>We,hostile:()=>As,inFight:()=>Vi,lv:()=>nn,newGame:()=>ru,nextRank:()=>Hr,night:()=>wf,parryWindow:()=>eg,rand:()=>Re,report:()=>Ef,retry:()=>Rf,saveOf:()=>bf,say:()=>En,sleep:()=>au,spawn:()=>Es,standing:()=>Mi,step:()=>Cf,strikeDamage:()=>nu,take:()=>yf,weaponOf:()=>Tn,xpNeed:()=>_l});var Bo=0,iu=1,Mf=2,zo=3,vl=[0,2,1,3],Qn=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),pn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),os=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),bi={sword:{name:"Arming sword",skill:"sword",dmg:25,reach:1.75,spd:1.12,cost:13,pen:.12,thrust:.22,guard:1,shield:!0,price:40},longsword:{name:"Longsword",skill:"sword",dmg:34,reach:2.1,spd:1,cost:17,pen:.18,thrust:.3,guard:1.15,price:110},spear:{name:"Spear",skill:"pole",dmg:27,reach:2.75,spd:.95,cost:14,pen:.3,thrust:.32,guard:.8,price:60},axe:{name:"War axe",skill:"pole",dmg:36,reach:1.7,spd:.84,cost:20,pen:.5,thrust:0,guard:.75,price:75},bow:{name:"Hunting bow",skill:"bow",dmg:44,ammo:"arrows",speed:46,draw:.95,pen:.3,price:50},crossbow:{name:"Crossbow",skill:"bow",dmg:68,ammo:"bolts",speed:62,draw:.25,reload:2.8,pen:.78,price:140},sickle:{name:"Reed sickle",skill:"sword",dmg:21,reach:1.55,spd:1.05,cost:12,pen:.1,thrust:.1,guard:.6},lance:{name:"Eel lance",skill:"pole",dmg:24,reach:2.8,spd:.9,cost:14,pen:.35,thrust:.25,guard:.8},maul:{name:"Anchor maul",skill:"pole",dmg:38,reach:1.9,spd:.7,cost:20,pen:.6,thrust:0,guard:1},mast:{name:"Broken mast",skill:"pole",dmg:52,reach:3.5,spd:.68,cost:16,pen:.6,thrust:0,guard:1.4}},zr=["sword","longsword","spear","axe","bow","crossbow"],er=[{name:"Padded coat",v:.15},{name:"Mail shirt",v:.34,price:120},{name:"Coat of plates",v:.5,price:260}],Go={sword:"Swordsmanship",bow:"Archery",pole:"Polearms and axes",athl:"Athletics",surv:"Survival",speech:"Speech",lead:"Leadership",stealth:"Stealth"},_l=n=>12+n*3,jn=[{name:"Recruit",pay:6,men:0},{name:"Watchman",pay:10,men:1,duties:2,standing:10,bells:0},{name:"Corporal",pay:15,men:2,duties:5,standing:25,bells:1},{name:"Sergeant",pay:24,men:4,duties:9,standing:45,bells:2},{name:"Lieutenant",pay:38,men:6,duties:15,standing:70,bells:3},{name:"Captain",pay:60,men:8,duties:25,standing:100,bells:3}],su={watchman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"spear",block:.45,wind:.55,cd:1.5,spd:4.5},swordsman:{name:"Watchman",side:"watch",hp:95,armor:.36,w:"sword",shield:!0,block:.55,wind:.5,cd:1.5,spd:4.5},folk:{name:"Villager",side:"watch",hp:40,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:4.2,meek:!0},cutthroat:{name:"Outlaw",side:"outlaw",hp:62,armor:.1,w:"axe",block:.2,wind:.66,cd:1.7,spd:4.6,coin:9},deserter:{name:"Deserter",side:"outlaw",hp:78,armor:.3,w:"sword",shield:!0,block:.5,wind:.58,cd:1.5,spd:4.5,coin:14},poacher:{name:"Poacher",side:"outlaw",hp:48,armor:.05,w:"bow",block:0,wind:1.25,cd:2.2,spd:4.4,coin:8},annick:{name:"Red Annick",side:"outlaw",hp:150,armor:.42,w:"longsword",block:.6,wind:.5,cd:1.1,spd:4.7,coin:70,poise:1},scout:{name:"Gleaner scout",side:"host",hp:42,armor:0,w:"sickle",block:.15,wind:.55,cd:1.4,spd:5.5,coin:6,horn:!0},gleaner:{name:"Gleaner",side:"host",hp:56,armor:.05,w:"sickle",block:.2,wind:.55,cd:.95,spd:5,coin:5},lancer:{name:"Eel lancer",side:"host",hp:74,armor:.22,w:"lance",block:.35,wind:.7,cd:1.7,spd:4,coin:10,rank:!0},shellback:{name:"Shellback",side:"host",hp:105,armor:.82,w:"maul",block:.1,wind:.85,cd:2,spd:3.3,coin:20,poise:1},hulk:{name:"Silt hulk",side:"host",hp:300,armor:.5,w:"mast",block:0,wind:1.05,cd:1.5,spd:3.5,coin:90,poise:2,size:1.65},hart:{name:"Hart",side:"wild",hp:36,armor:0,w:"sickle",block:0,wind:1,cd:9,spd:9,meek:!0,beast:!0}},K0={gloam:[["cutthroat",6,6],["deserter",-5,5],["poacher",-8,-6],["annick",1,5]],shard:[["shellback",4,4],["gleaner",-6,3],["shellback",-4,-6]],fen:[["lancer",7,-2],["lancer",7,2],["gleaner",-6,6],["hulk",0,5]]},xf=["Wat Pellow","Ines Carrow","Dunstan Hale","Perrin Oake","Sabra Flint","Colm Rudd","Hesper Lyle","Jory Teague","Bettany Crake","Anselm Roe"],Re=n=>Oe(n.seed,++n.rn,5),Ho=(n,t)=>t[Math.floor(Re(n)*t.length)],nn=(n,t)=>n.skill[t].lv;function We(n,t,e){let i=n.skill[t];if(!(i.lv>=100))for(i.xp+=e;i.xp>=_l(i.lv)&&i.lv<100;)i.xp-=_l(i.lv),i.lv++,n.ev.push({t:"skill",k:t,lv:i.lv})}var En=(n,t,e="")=>n.ev.push({t:"say",text:t,kind:e}),Mi=(n,t)=>{n.standing=Zt(n.standing+t,-50,200)};function Es(n,t,e,i,s={}){let r=su[t],o={x:e,z:i};n.W.push(o,.4);let a={id:++n.ids,kind:t,k:r,side:r.side,name:r.name,x:o.x,z:o.z,y:n.W.ground(o.x,o.z),yaw:Re(n)*6.28,v:0,hp:r.hp,max:r.hp,st:100,armor:r.armor,w:r.w,shield:!!r.shield,size:r.size??1,home:{x:o.x,z:o.z},act:null,guard:!1,gdir:0,gT:-9,gOff:-9,cd:.5+Re(n),notice:0,aware:!1,orbit:Re(n)<.5?-1:1,stT:0,poiseT:0,think:0,...s};return n.f.push(a),a}function Q0(n,t){let e=en(t);for(let[i,s,r]of K0[t])Es(n,i,e.x+s,e.z+r,{site:t})}function ru(n,t=1,e=null){let i={W:n,seed:t,rn:0,ids:0,time:0,clock:8.2,day:1,f:[],shots:[],ev:[],talk:null,lock:0,encT:40,near:null,skill:{},standing:0,rank:0,duties:0,owed:0,offences:0,duty:null,bonds:{},met:{},kills:0,story:0,safeT:0,hornT:0,over:0,killer:null};for(let r in Go)i.skill[r]={lv:5,xp:0};i.bag={coin:12,salve:2,stone:1,arrows:16,bolts:0,meat:0},i.arms={sword:1,bow:1},i.armorLv=0;for(let r of n.bells)r.rung=r.id==="home";for(let r of n.chests)r.open=!1;for(let r of n.herbs)r.on=!0;e&&Vb(i,e);let s=en("home");return i.p=Es(i,"swordsman",s.x+4,s.z+7,{name:"You",you:!0,hp:100,max:100,w:i.arms.sword?"sword":Object.keys(i.arms)[0],yaw:2.6,armor:er[i.armorLv].v,pitch:0,mount:!1}),i.safe={x:i.p.x,z:i.p.z},i.horse={x:s.x+14,z:s.z+1,y:8,yaw:1,v:0,come:!1},Gb(i),i}var Hb=[["captain","Captain Ysolde Marrin","home",4,-6,"swordsman"],["mate","Wat Pellow","home",11,-6,"watchman"],["mate","Ines Carrow","home",9,-11,"swordsman"],["mate","Dunstan Hale","home",7,-9,"watchman"],["smith","Osk the smith","home",-10,9,"folk"],["elder","Maud Tarrow","home",-6,-5,"folk"],["folk","Villager","home",-14,-8,"folk"],["folk","Villager","home",2,17,"folk"],["trader","Bram Sallow","quay",5,1,"folk"],["folk","Ferryman","quay",-6,6,"folk"]];function Gb(n){for(let[t,e,i,s,r,o]of Hb){let a=en(i);Es(n,o,a.x+s,a.z+r,{role:t,name:e,named:!0})}for(let t of n.W.bells)t.rung?t.id!=="home"&&j0(n,t.id):Q0(n,t.id);for(let t=0;t<12;t++){let e=-300+Re(n)*580,i=-280+Re(n)*560;n.W.height(e,i)>.8&&!Kn.some(s=>Math.hypot(s.x-e,s.z-i)<s.r+15)&&Es(n,"hart",e,i)}}var j0=(n,t)=>{let e=en(t);Es(n,"watchman",e.x+4,e.z+4,{role:"patrol",name:Ho(n,xf),keep:!0}),Es(n,"swordsman",e.x-4,e.z+3,{role:"patrol",name:Ho(n,xf),keep:!0})},bf=n=>JSON.stringify({v:1,skill:n.skill,bag:n.bag,arms:n.arms,armorLv:n.armorLv,standing:n.standing,rank:n.rank,duties:n.duties,owed:n.owed,offences:n.offences,bonds:n.bonds,met:n.met,kills:n.kills,story:n.story,clock:n.clock,day:n.day,bells:n.W.bells.filter(t=>t.rung).map(t=>t.id),chests:n.W.chests.filter(t=>t.open).map(t=>t.id)});function Vb(n,t){let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object"||e.v!==1)return;let i=(o,a,l,c)=>Number.isFinite(o)?Zt(o,a,l):c,s=(o,a,l,c)=>Math.floor(i(o,a,l,c));for(let o in Go)n.skill[o]={lv:s(e.skill?.[o]?.lv,1,100,5),xp:i(e.skill?.[o]?.xp,0,400,0)};for(let o in n.bag)n.bag[o]=s(e.bag?.[o],0,99999,n.bag[o]);let r={};for(let o of zr)Number.isFinite(e.arms?.[o])&&(r[o]=Zt(e.arms[o],0,1));r.sword!==void 0&&(n.arms=r),n.armorLv=s(e.armorLv,0,er.length-1,0),n.rank=s(e.rank,0,jn.length-1,0),n.standing=i(e.standing,-50,200,0),n.day=s(e.day,1,1e6,1),n.clock=i(e.clock,0,23.99,8);for(let o of["duties","owed","offences","kills","story"])n[o]=s(e[o],0,1e6,0);for(let o of["bonds","met"])if(e[o]&&typeof e[o]=="object")for(let[a,l]of Object.entries(e[o]).slice(0,50))Number.isFinite(l)&&(n[o][a]=l);for(let o of n.W.bells)Array.isArray(e.bells)&&e.bells.includes(o.id)&&(o.rung=!0);for(let o of n.W.chests)o.open=Array.isArray(e.chests)&&e.chests.includes(o.id)}var wf=n=>{let t=n.clock;return t<5||t>20.5?1:t<7?(7-t)/2:t>18.5?(t-18.5)/2:0},As=(n,t)=>n.side!==t.side&&n.side!=="wild"&&t.side!=="wild"&&!n.truce&&!t.truce,cn=n=>n.hp>0,Ts=(n,t,e=n.p)=>n.f.filter(i=>cn(i)&&As(i,n.p)&&pn(i,e)<t),Vi=n=>n.f.some(t=>cn(t)&&t.aware&&As(t,n.p)&&pn(t,n.p)<45),Tn=n=>bi[n.w],Wb=(n,t)=>t.you?n.arms[t.w]??1:1,ko=(n,t,e)=>{if(t.you&&n.arms[t.w]!==void 0){let i=n.arms[t.w];n.arms[t.w]=Math.max(0,i-e),i>.25&&n.arms[t.w]<=.25&&En(n,`Your ${bi[t.w].name.toLowerCase()} is badly worn. Use a whetstone.`,"warn")}},yl=(n,t)=>{n.st=Math.max(0,n.st-t),n.stT=.55};function nu({dmg:n,pen:t,armor:e,mult:i=1}){return n*i*(1-e*(1-Math.min(1,t)))}function _f(n,t,e,i,s,r){if(e.hp-=i,n.ev.push({t:"hit",x:e.x,y:e.y+1.2*e.size,z:e.z,n:i,glance:!r,id:e.id,by:t?.id,you:e.you,host:e.side==="host"}),t&&t.side!==e.side&&cn(e)&&(e.aware=!0,e.truce=!1,e.foe=t.id,tg(n,e)),t?.you&&e.side==="watch"&&Xb(n,e),e.hp<=0)return qb(n,t,e);if(e.mount){e.mount=!1,n.horse.x=e.x+1.5,n.horse.z=e.z,e.act={k:"stag",t:0,d:1};return}let o=e.k.poise??0;n.time>e.poiseT&&(o===0||i>(o===1?24:60))&&!(e.you&&e.act?.k==="strike")&&(e.act={k:"stag",t:0,d:e.you?.3:.42,dir:s},e.poiseT=n.time+1.1,e.guard=!1)}function Xb(n,t){n.time<(n.offT??0)||(n.offT=n.time+4,n.offences++,Mi(n,-12),En(n,`You struck ${t.name}. Captain Marrin will hear of this.`,"warn"))}function qb(n,t,e){if(e.hp=0,e.act={k:"dead",t:0},e.guard=!1,n.ev.push({t:"die",x:e.x,y:e.y,z:e.z,id:e.id,kind:e.kind}),e.you){n.over=n.time,n.killer=t?{name:t.name,left:t.hp/t.max,others:Ts(n,40).length}:null,e.mount=!1;return}(e.side==="host"||e.side==="outlaw")&&(e.loot={coin:Math.round((e.k.coin??0)*(.6+Re(n)*.8))},e.w==="axe"&&n.arms.axe===void 0&&(e.loot.weapon="axe"),e.w==="bow"&&(e.loot.arrows=6),Re(n)<.18&&(e.loot.stone=1),Re(n)<.15&&(e.loot.salve=1),Re(n)<.05&&(e.loot.coin+=40)),e.kind==="hart"&&(e.loot={meat:1+Math.floor(nn(n,"surv")/30)}),t&&(t.you||t.follow)&&As(e,n.p)&&(n.kills++,Mi(n,e.k.poise?2:.5),t.follow&&We(n,"lead",5)),(n.duty?.target===e.id||n.duty?.targets?.includes(e.id)&&n.duty.targets.every(i=>!cn(n.f.find(s=>s.id===i)??{hp:0})))&&ig(n),e.follow&&e.named!==!0&&(Mi(n,-2),En(n,`${e.name} has fallen.`,"warn"))}function tg(n,t){for(let e of n.f)e!==t&&cn(e)&&e.side===t.side&&!e.aware&&!e.you&&pn(e,t)<20&&(e.aware=!0,e.notice=1,e.truce=!1)}function Yb(n,t,e){let i=Tn(t),s=e.dir===zo,r=i.reach*(t.size>1?1.1:1)+(s?.35:0)+.35,o=s?.3:e.dir===Bo?.5:.95,a=0,l=n.f.filter(c=>c!==t&&cn(c)&&!(c.side===t.side&&!(t.you&&pn(c,t)<1.5&&Math.abs(Qn(os(t,c),t.yaw))<.25&&!c.follow))&&pn(t,c)<r+.3*(c.size-1)&&Math.abs(Qn(os(t,c),t.yaw))<o&&Math.abs(c.y-t.y)<2.2&&!(c.truce&&!t.you)).sort((c,h)=>pn(t,c)-pn(t,h));for(let c of l)if(a>=(s||e.dir===Bo?1:2)||(a++,$b(n,t,c,e,i)))break;if(!a&&t.you){let c=Math.min(r,1.6),h=t.x+Math.sin(t.yaw)*c,d=t.z+Math.cos(t.yaw)*c;n.W.inBox(h,t.y+1,d)&&(n.ev.push({t:"clank",x:h,y:t.y+1.2,z:d}),ko(n,t,.01))}}var eg=(n,t)=>.24+(t.you?nn(n,Tn(t).skill)*.0012:0);function $b(n,t,e,i,s){if(e.act?.k==="dodge"&&e.act.t<.28)return e.you&&We(n,"athl",3),!1;let r=Math.abs(Qn(os(e,t),e.yaw))<1.15,o=e.gdir===vl[i.dir],a=t.you?1+nn(n,s.skill)*.006:1,l=t.you&&!e.aware&&!e.follow&&e.side!=="watch"?2.6+nn(n,"stealth")*.01:1,c=.45+.55*Wb(n,t),h=t.st<=1?.6:1,d=e.act?.k==="stag"&&e.act.parried?1.35:1,u=a*(1+.5*(i.charge??0))*l*c*h*d*(i.dir===Bo?1.15:i.dir===zo?.95:1),f=s.pen+(i.dir===zo?s.thrust:0),m=Tn(e),_=e.shield&&(!e.you||m.shield),p={x:(t.x+e.x)/2,y:e.y+1.35,z:(t.z+e.z)/2};if(e.guard&&r&&!m.ammo){let M=n.time-e.gT,A=m.skill;if(M<eg(n,e)&&e.gOk&&(o||_)&&t.size<1.5)return t.act={k:"stag",t:0,d:t.k.poise?.75:1.05,parried:!0},yl(t,22),e.st=Math.min(100,e.st+14),e.cd=Math.min(e.cd,.15),ko(n,e,.003),e.you&&We(n,A,9),n.ev.push({t:"parry",...p,you:e.you,by:t.id}),!0;let E=(o?1:_?1.45:9)/(_?1.5:m.guard);if(E<5){let x=s.dmg*u*.85*E*(e.you?1-nn(n,A)*.003:1);return yl(e,x),ko(n,e,.008),ko(n,t,.006),e.you&&We(n,A,3),n.ev.push({t:"block",...p,you:e.you}),e.st>0?(t.you||(t.cd+=.15),!0):(e.guard=!1,e.act={k:"stag",t:0,d:.95},n.ev.push({t:"break",...p}),_f(n,t,e,nu({dmg:s.dmg,pen:f,armor:e.armor,mult:u*.55}),i.dir,!0),!0)}}let g=s.dmg*u,y=nu({dmg:s.dmg,pen:f,armor:e.armor,mult:u}),b=y>g*.5;return ko(n,t,.005+e.armor*.014),t.you&&As(t,e)&&We(n,s.skill,b?6:3),l>1&&We(n,"stealth",14),!b&&t.you&&n.time>(n.tipT??0)&&(n.tipT=n.time+25,En(n,"Your blade skids off the plate. Thrust, or use an axe or crossbow.","tip")),_f(n,t,e,y,i.dir,b),!1}function Zb(n,t,e,i,s){let r=Tn(t),o=r.speed*(.45+.55*s),a=t.you?.03*(1-nn(n,"bow")/110)*(t.v>1?2:1)*(1.6-s*.6):.032,l=e+(Re(n)-.5)*2*a,c=i+(Re(n)-.5)*2*a;n.shots.push({id:++n.ids,by:t.id,w:t.w,x:t.x-Math.cos(e)*.12,y:t.y+1.5,z:t.z+Math.sin(e)*.12,vx:Math.sin(l)*Math.cos(c)*o,vy:Math.sin(c)*o,vz:Math.cos(l)*Math.cos(c)*o,t:0,charge:s}),n.ev.push({t:"loose",x:t.x,y:t.y,z:t.z,w:t.w}),ko(n,t,.006)}function Jb(n,t){for(let e of n.shots)if(e.t+=t,!e.stuck)for(let i=0;i<4&&!e.stuck;i++){let s=t/4;e.vy-=9.8*s,e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s;let r=n.f.find(a=>a.id===e.by),o=n.f.find(a=>a.id!==e.by&&cn(a)&&!(r&&r.side===a.side)&&Math.hypot(a.x-e.x,a.z-e.z)<.42*a.size&&e.y>a.y&&e.y<a.y+1.85*a.size);if(o){let a=bi[e.w],l=e.y>Kb(o),c=r?.you,h=Math.abs(Qn(Math.atan2(-e.vx,-e.vz),o.yaw))<.9;if(e.stuck=!0,e.t=99,o.guard&&h&&o.shield&&(!o.you||Tn(o).shield)){yl(o,14),n.ev.push({t:"block",x:e.x,y:e.y,z:e.z,you:o.you});break}let d=c&&!o.aware?2:1,u=(.35+.65*e.charge)*(c?1+nn(n,"bow")*.006:.55)*(l?1.7:1)*d,f=nu({dmg:a.dmg,pen:a.pen,armor:o.armor,mult:u});c&&(We(n,"bow",l?14:9),d>1&&We(n,"stealth",8),l&&n.ev.push({t:"head"})),_f(n,r,o,f,3,f>a.dmg*u*.5)}else(e.y<n.W.height(e.x,e.z)||n.W.inBox(e.x,e.y,e.z))&&(e.stuck=!0,e.t=0,n.ev.push({t:"thud",x:e.x,y:e.y,z:e.z}))}n.shots=n.shots.filter(e=>e.stuck?e.t<20:e.t<5)}var Kb=n=>n.y+1.5*n.size;function J0(n,t,e,i){let s=Tn(t),r=t.act;r&&(r.t+=i),t.stT-=i,t.stT<=0&&!t.sprint&&(t.st=Math.min(100,t.st+i*(t.guard?7:19)*(t.you?1+nn(n,"athl")*.006:1))),r?.k==="stag"?r.t>r.d&&(t.act=null):r?.k==="dodge"?r.t>.42&&(t.act=null):r?.k==="rec"?r.t>.3/s.spd&&(t.act=null):r?.k==="strike"?(!r.hit&&r.t>.1/s.spd&&(r.hit=!0,Yb(n,t,r)),t.act===r&&r.t>.24/s.spd&&(t.act={k:"rec",t:0,dir:r.dir})):r?.k==="heal"?r.t>1.3&&(t.act=null,t.hp=Math.min(t.max,t.hp+42+nn(n,"surv")*.3),n.ev.push({t:"heal"})):r?.k==="reload"?r.t>s.reload*(1-nn(n,"bow")*.004)&&(t.act=null,t.loaded=!0,n.ev.push({t:"click"})):r?.k==="hone"&&r.t>2&&(t.act=null,n.arms[t.w]=Math.min(1,n.arms[t.w]+.5),n.ev.push({t:"hone"}));let o=t.act,a=!o,l=a||o.k==="wind"||o.k==="draw";if(e.dodge&&l&&t.st>8&&!t.mount){let x=Math.hypot(e.mx,e.mz),S=x>.1?e.mx/x:-Math.sin(t.yaw),v=x>.1?e.mz/x:-Math.cos(t.yaw);t.act={k:"dodge",t:0,dx:S,dz:v},t.guard=!1,yl(t,19*(t.you?1-nn(n,"athl")*.004:1)),n.ev.push({t:"dodge",id:t.id})}let c=!!e.guard&&!t.mount&&!s.ammo&&(!t.act||t.act.k==="wind");if(c&&!t.guard&&(t.gT=n.time,t.gOk=n.time-t.gOff>.3,t.act?.k==="wind"&&(t.act=null)),!c&&t.guard&&(t.gOff=n.time),t.guard=c,c&&e.dir!==t.gdir&&(t.gdir=e.dir,t.gT=t.gOk&&n.time-t.gT<.5?t.gT:Math.max(t.gT,n.time-1)),!t.mount&&!t.guard){if(s.ammo){let x=!t.you||n.bag[s.ammo]>0;s.reload&&!t.loaded&&a&&x&&t.you&&(t.act={k:"reload",t:0}),e.atk&&a&&!t.held&&t.st>4&&(!s.reload||t.loaded)&&(t.held=!0,x?t.act={k:"draw",t:0}:En(n,`No ${s.ammo} left.`,"warn")),e.atk||(t.held=!1);let S=t.act,v=s.draw/(t.you?1+nn(n,"bow")*.008:1);S?.k==="draw"&&(S.p=Zt(S.t/v),t.stT=.4,t.you&&s.ammo==="arrows"&&(t.st=Math.max(0,t.st-i*5)),e.atk||(t.act={k:"rec",t:0,dir:0},S.p>.25&&(Zb(n,t,t.yaw,t.pitch??0,S.p),t.you&&n.bag[s.ammo]--,t.loaded=!1)))}else{e.atk&&a&&!t.held&&t.st>2&&(t.act={k:"wind",t:0,dir:e.dir},t.held=!0,n.ev.push({t:"wind",id:t.id})),e.atk||(t.held=!1);let x=t.act;if(x?.k==="wind"){let S=t.you?.27/s.spd:t.k.wind;x.t>S&&(!e.atk||!t.you)&&(t.act={k:"strike",t:0,dir:x.dir,charge:t.you?Zt((x.t-S)/.7):0},yl(t,s.cost*(1+t.act.charge*.4)),n.ev.push({t:"swing",id:t.id,x:t.x,y:t.y,z:t.z,big:t.size>1.3}))}}e.heal&&a&&t.you&&(n.bag.salve>0&&t.hp<t.max?(n.bag.salve--,t.act={k:"heal",t:0}):n.bag.salve<=0&&En(n,"No salve left. Gather bellwort or buy some.","warn")),e.hone&&a&&t.you&&(n.bag.stone>0&&n.arms[t.w]<.95?(n.bag.stone--,t.act={k:"hone",t:0}):n.bag.stone<=0&&En(n,"No whetstone. Osk the smith can mend it.","warn"))}let h=e.mx,d=e.mz,u=Math.hypot(h,d);u>1&&(h/=u,d/=u,u=1);let f=t.act?.k,m=t.y<-.35;t.crouch=!!e.crouch&&!t.mount,t.sprint=!!e.run&&u>.5&&t.st>1&&!t.guard&&!f&&!t.crouch&&!t.mount;let _=t.crouch?1.9:t.guard||f==="wind"||f==="draw"?2:f==="strike"?1.3:f==="rec"||f==="heal"||f==="reload"||f==="hone"?1.5:t.sprint?6.9:t.you?4.3:t.k.spd;e.slow&&(_=Math.min(_,1.5)),(f==="stag"||f==="dead")&&(_=0),m&&(_*=.5),t.sprint&&t.you&&(t.st=Math.max(0,t.st-i*9*(1-nn(n,"athl")*.005)),t.stT=.3,We(n,"athl",i*.55)),t.you&&(t.crouch&&u>.2&&Ts(n,30).some(x=>!x.aware)&&We(n,"stealth",i*1.3),_*=1+nn(n,"athl")*.0015);let p=h*_,g=d*_;if(f==="dodge"){let x=7.4*(1-t.act.t/.55);p=t.act.dx*x,g=t.act.dz*x}if(f==="strike"&&u>.1&&t.act.t<.15&&(p+=Math.sin(t.yaw)*1.6,g+=Math.cos(t.yaw)*1.6),f==="stag"&&t.act.t<.15&&(p=-Math.sin(t.yaw)*2,g=-Math.cos(t.yaw)*2),t.mount){let x=n.horse,S=u*(e.run?12.5:7.5);x.v+=Zt(S-x.v,-12*i,6*i),u>.1&&(t.yaw+=Zt(Qn(Math.atan2(h,d),t.yaw),-2.4*i,2.4*i)),p=Math.sin(t.yaw)*x.v,g=Math.cos(t.yaw)*x.v,m&&(p*=.5,g*=.5)}let y=(x,S)=>{let v=Math.hypot(x-t.x,S-t.z);return Math.abs(x)<Br&&Math.abs(S)<Br&&(v<1e-5||(n.W.ground(x,S)-Math.max(t.y,-1.2))/v<1.15+(t.you?nn(n,"athl")*.006:.2))},b=t.x,M=t.z,A=t.x+p*i,E=t.z+g*i;if(y(A,E)?(t.x=A,t.z=E):y(A,t.z)?t.x=A:y(t.x,E)?t.z=E:t.mount&&(n.horse.v=0),n.W.push(t,t.mount?.7:.34*t.size),t.x=Zt(t.x,-Br,Br),t.z=Zt(t.z,-Br,Br),t.v=Math.min(14,Math.hypot(t.x-b,t.z-M)/i),t.y=Math.max(n.W.ground(t.x,t.z),-1.2),!t.mount&&f!=="stag"&&f!=="strike"){let x=e.face||f||t.guard?e.yaw:u>.1?Math.atan2(h,d):t.yaw;t.yaw+=Zt(Qn(x,t.yaw),-i*(t.you?14:6/t.size),i*(t.you?14:6/t.size))}}var ng={mx:0,mz:0,yaw:0,dir:0};function Qb(n,t,e,i){let s=t.k,r={...ng,yaw:t.yaw,dir:t.act?.dir??0};t.cd-=e,t.think-=e;let o=(y,b,M,A=.6)=>{let E=y-t.x,x=b-t.z,S=Math.hypot(E,x);return S>A&&(r.mx=E/S,r.mz=x/S,r.run=M,r.slow=!M&&S<6&&!t.aware&&!t.follow),S};if(t.think<=0){t.think=.25+Re(n)*.1;let y=null,b=1e9,M=wf(n);for(let A of n.f){if(A===t||!cn(A)||!(As(t,A)||s.side==="wild"&&A.you))continue;let E=pn(t,A);if(E>42)continue;if(A.you&&!t.aware){let S=Math.abs(Qn(os(t,A),t.yaw))>1.5,v=30*(A.crouch?.5-nn(n,"stealth")*.003:A.v>5?1.15:1)*(1-M*.35)*(S?.45:1);if(E<v?t.notice+=(.28+.9*(1-E/v))*(A.crouch?.55:1):t.notice=Math.max(0,t.notice-.06),t.notice<1)continue;!s.beast&&!n.p.mount&&n.ev.push({t:"spot",id:t.id,x:t.x,y:t.y,z:t.z})}let x=E*(A.id===t.foe?.6:1)*(A.you?.9:1)*(s.meek?1:1+(i.get(A.id)??0)*.12);E<34&&x<b&&(b=x,y=A)}y&&!t.aware&&(t.aware=!0,s.meek||tg(n,t)),y||(t.aware=!1,t.notice=Math.min(t.notice,.5),t.you||(t.hp=Math.min(t.max,t.hp+.5))),t.foe=y?.id??0}let a=t.foe?n.f.find(y=>y.id===t.foe&&cn(y)):null;if(!a||t.truce){if(t.follow){let y=n.p.yaw+2.5+t.slot*1.25;return o(n.p.x+Math.sin(y)*(2.4+t.slot*.3),n.p.z+Math.cos(y)*(2.4+t.slot*.3),pn(t,n.p)>7,.9)>90&&(t.x=n.p.x-Math.sin(n.p.yaw)*6,t.z=n.p.z-Math.cos(n.p.yaw)*6),n.p.mount&&pn(t,n.p)>9&&(t.x+=r.mx*e*5,t.z+=r.mz*e*5),r}if(t.route)return o(t.route.x,t.route.z,!1,3)<3.2?t.route=null:r.slow=!0,r;if(t.idleT=(t.idleT??Re(n)*8)-e,t.idleT<0){t.idleT=5+Re(n)*9;let y=t.named?1.5:5;t.goal={x:t.home.x+(Re(n)-.5)*y*2,z:t.home.z+(Re(n)-.5)*y*2}}return n.talk?.id===t.id?(r.yaw=os(t,n.p),r.face=!0):t.goal&&o(t.goal.x,t.goal.z,pn(t,t.home)>15,.8),r}let l=pn(t,a),c=Tn(t),h=os(t,a);if(r.yaw=h,r.face=!0,s.meek)return r.mx=-Math.sin(h),r.mz=-Math.cos(h),r.run=!0,r.face=!1,r;if(s.horn&&t.hornT!==-1){if(t.hornT=(t.hornT??7.5)-e,t.hornT<=0)t.hornT=-1,n.ev.push({t:"horn",x:t.x,y:t.y,z:t.z}),En(n,"A reed horn answers in the distance. More are coming.","warn"),n.raid={t:9,x:t.x,z:t.z};else if(l>3.2)return r.mx=-Math.sin(h+t.orbit*.35),r.mz=-Math.cos(h+t.orbit*.35),r.run=t.st>20,r.face=!1,r}if(t.site&&pn(t,t.home)>60)return t.aware=!1,t.foe=0,t.goal=t.home,r;let d=t.act?.k;if(c.ammo){let y=l/(c.speed*.95);return t.pitch=Math.atan2(a.y+1.1-t.y-1.5+4.9*y*y,l),d==="draw"?(r.yaw=os(t,{x:a.x+(a.vx??0)*y*.6,z:a.z+(a.vz??0)*y*.6}),r.atk=t.act.t<s.wind,r.atk||(t.cd=s.cd+Re(n)),r):(l<9?(r.mx=-Math.sin(h),r.mz=-Math.cos(h)):l>26?o(a.x,a.z,!0):(r.mx=Math.cos(h)*t.orbit*.4,r.mz=-Math.sin(h)*t.orbit*.4,t.cd<=0&&(r.atk=!0)),r)}let u=a.act;(u?.k==="wind"||u?.k==="strike")&&l<Tn(a).reach+1.2&&Math.abs(Qn(os(a,t),a.yaw))<.6&&!d&&(t.seenAct!==u&&u.k==="wind"&&(t.seenAct=u,t.willBlock=Re(n)<s.block*(t.st>15?1:.3),t.blockDir=Re(n)<.85?vl[u.dir]:0),t.willBlock&&(u.k==="strike"||u.t>.18)&&(r.guard=!0,r.dir=t.blockDir));let m=i.get(a.id)??0,_=c.reach*.88+.25*t.size,p=m<(a.you?2:3)||d==="wind";if(d==="wind")return r.atk=!0,r.mx=Math.sin(h)*(l>_?1:0),r.mz=Math.cos(h)*(l>_?1:0),r;let g=p&&t.cd<.35?_:c.reach+1.3;if(l>g+.3){let y=l<9&&!s.rank?t.orbit*.45:0;r.mx=Math.sin(h+y),r.mz=Math.cos(h+y),r.run=l>7&&t.st>25,l<9&&!r.run&&(r.slow=l<3.2)}else{let y=t.orbit*(s.rank?.15:.55),b=l<g-.5?-.8:0;r.mx=Math.cos(h)*y+Math.sin(h)*b,r.mz=-Math.sin(h)*y+Math.cos(h)*b,r.slow=!0,Re(n)<e*.25&&(t.orbit*=-1)}if(!r.guard&&!d&&t.cd<=0&&p&&l<_+.45&&t.st>c.cost){r.atk=!0,t.held=!1;let y=Re(n);r.dir=s.w==="lance"||s.w==="spear"?y<.6?3:y<.8?0:1:t.size>1.3?y<.4?0:y<.7?1:2:y<.3?0:y<.6?1:y<.9?2:c.thrust?3:0,t.cd=s.cd*(.75+Re(n)*.7),i.set(a.id,m+1)}return r}var ou={patrol:{name:"Patrol",line:n=>`Walk the road to ${n.name} and see that it is clear.`},scout:{name:"Hunt a scout",line:n=>`A Gleaner scout was seen near ${n.name}. Stop it before it sounds its horn.`},clear:{name:"Break up a camp",line:n=>`Outlaws are robbing travellers near ${n.name}. Put an end to it.`}};function Sf(n){let t=n.duties===0?"patrol":Ho(n,["patrol","scout","clear"]),e=n.duties===0?en("bridge"):Ho(n,Kn.filter(s=>!s.safe&&(n.W.bells.find(r=>r.id===s.id)?.rung??!0))),i={type:t,at:e.id,x:e.x,z:e.z,done:!1,text:ou[t].line(e),pay:12+n.rank*6+(t==="patrol"?0:10)};if(t!=="patrol"){for(let r=0;r<40;r++){let o=Re(n)*6.28,a=45+Re(n)*25,l=e.x+Math.cos(o)*a,c=e.z+Math.sin(o)*a;if(Math.abs(l)<300&&Math.abs(c)<300&&n.W.height(l,c)>.6&&n.W.slope(l,c)<.5){i.x=l,i.z=c;break}}let s=t==="scout"?["scout"]:n.rank>1?["cutthroat","deserter","poacher"]:["cutthroat","deserter"];i.targets=s.map((r,o)=>Es(n,r,i.x+o*2.5,i.z+o,{keep:!0}).id)}return n.duty=i,i}function ig(n){n.duty.done=!0,n.ev.push({t:"duty"}),En(n,"Duty done. Report to Captain Marrin in Sallow End.","good")}function Ef(n){let t=n.duty;return n.duty=null,n.duties++,n.owed+=t.pay,Mi(n,6),We(n,"lead",8),t.pay}var Rs=n=>n.W.bells.filter(t=>t.rung).length-1,Hr=n=>jn[n.rank+1],Tf=n=>{let t=Hr(n);return!!t&&n.duties>=t.duties&&n.standing>=t.standing&&Rs(n)>=t.bells&&!n.offences},as=n=>n.f.filter(t=>t.follow&&cn(t));function Af(n,t){let e=as(n);return e.length>=jn[n.rank].men?!1:(t.follow=!0,t.route=null,t.slot=e.length,We(n,"lead",12),!0)}var jb=(n,t)=>{let e=[],i=(s,r,o,a)=>{let l=Math.hypot(s.x-t.x,s.z-t.z);l<r&&e.push({q:l,label:o,run:a,x:s.x,z:s.z})};if(t.mount)return[{q:0,label:"Dismount",run:()=>{t.mount=!1,n.horse.x=t.x,n.horse.z=t.z,n.horse.yaw=t.yaw,n.horse.v=0,t.x+=Math.cos(t.yaw)*1.3,t.z-=Math.sin(t.yaw)*1.3}}];for(let s of n.f)s!==t&&(cn(s)?s.role&&!s.aware&&i(s,2.6,`Speak with ${s.name}`,()=>{n.talk={id:s.id,role:s.role,node:"start"}}):s.loot&&i(s,2.2,s.kind==="hart"?"Take the meat":`Search ${s.name}`,()=>{yf(n,s.loot),s.kind==="hart"&&We(n,"surv",14),s.loot=null}));for(let s of n.W.chests)s.open||i(s,2.2,"Open the chest",()=>{s.open=!0,yf(n,s.loot),n.ev.push({t:"chest",x:s.x,y:s.y,z:s.z})});for(let s of n.W.herbs)s.on&&i(s,1.9,"Gather bellwort",()=>{s.on=!1,n.herb=(n.herb??0)+1+(nn(n,"surv")>=30?1:0),We(n,"surv",10),n.ev.push({t:"pick"}),n.herb>=2?(n.herb-=2,n.bag.salve++,En(n,"You press the bellwort into a salve.","good")):En(n,"Bellwort. One more makes a salve.")});for(let s of n.W.bells)s.rung||i(s,4,Ts(n,32,s).length?"The bell is still guarded":`Ring ${s.name}`,()=>{Ts(n,32,s).length||tw(n,s)});if(Vi(n)||i(n.horse,2.8,"Ride",()=>{t.mount=!0,t.x=n.horse.x,t.z=n.horse.z,t.yaw=n.horse.yaw,n.horse.v=0,n.horse.come=!1,t.act=null}),n.bag.meat>0&&!Vi(n))for(let s of n.W.fires)i(s,2.6,"Cook and eat",()=>{n.bag.meat--,t.hp=Math.min(t.max,t.hp+45),We(n,"surv",8),n.ev.push({t:"heal"})});return e};function yf(n,t){let e=[];for(let[i,s]of Object.entries(t))s&&(i==="weapon"?n.arms[s]===void 0?(n.arms[s]=.8,e.push(bi[s].name)):(n.bag.coin+=15,e.push("15 coins")):(n.bag[i]+=s,e.push(`${s} ${{coin:"coins",salve:"salve",stone:"whetstone",meat:"venison"}[i]??i}`)));n.ev.push({t:"loot"}),En(n,e.length?"Found: "+e.join(", "):"Nothing of use.","good")}function tw(n,t){t.rung=!0,Mi(n,12),n.owed+=25,n.p.hp=n.p.max,j0(n,t.id),n.safe={x:n.p.x,z:n.p.z},n.ev.push({t:"bell",id:t.id,x:t.x,y:t.y,z:t.z,all:n.W.bells.every(e=>e.rung)}),n.ev.push({t:"save"})}var ew={hearth:["patrol","outlaws","peddler","scout","rescue"],moor:["outlaws","scout","patrol","raid"],wend:["toll","scout","peddler","rescue"],gloam:["outlaws","scout","raid","toll","patrol","rescue"],shard:["raid","scout","outlaws"],fen:["raid","raid","scout","scout"]};function vf(n,t,e,i){let s=(a,l=0,c={})=>Es(n,a,e+Math.cos(l*2.2)*2*Math.min(l,2),i+Math.sin(l*2.2)*2*Math.min(l,2),{enc:!0,...c}),r=n.rank+Rs(n),o={x:n.p.x,z:n.p.z};if(t==="outlaws")s("cutthroat"),(r>0||Re(n)<.4)&&s(Re(n)<.5?"poacher":"deserter",1),r>2&&s("cutthroat",2);else if(t==="scout")s("scout");else if(t==="raid")s("gleaner"),s("gleaner",1),r>0&&s("lancer",2),r>2&&s("shellback",3);else if(t==="patrol")for(let a=0;a<2;a++)s(a?"swordsman":"watchman",a,{role:"patrol",name:Ho(n,xf),route:o});else if(t==="peddler")s("folk",0,{role:"trader",name:"Peddler",route:o});else if(t==="toll")for(let a=0;a<3;a++)s(a?"cutthroat":"deserter",a,{role:a?void 0:"toll",name:a?"Outlaw":"Toll-taker",truce:!0,toll:!0});else t==="rescue"&&(s("folk",0,{role:"thanks",name:"Traveller"}),s("cutthroat",1),r>1&&s("cutthroat",2));n.last=t}function nw(n,t){let e=n.p;if(n.raid&&(n.raid.t-=t)<0){let c=Re(n)*6.28,h=e.x+Math.cos(c)*34,d=e.z+Math.sin(c)*34;vf(n,"raid",Zt(h,-300,300),Zt(d,-300,300));for(let u of n.f.slice(-3))u.enc&&u.side==="host"&&(u.aware=!0,u.notice=1,u.foe=e.id);n.raid=null}let i=Kn.some(c=>Math.hypot(c.x-e.x,c.z-e.z)<c.r+24),s=!Ts(n,50).length;if(!i&&s&&e.v>1&&(n.encT-=t*(1+wf(n)*.4)),n.encT>0)return;n.encT=32+Re(n)*38;let r=e.yaw+(Re(n)-.5)*.9,o=e.x+Math.sin(r)*44,a=e.z+Math.cos(r)*44;if(Math.abs(o)>300||Math.abs(a)>300||n.W.height(o,a)<.4||n.W.slope(o,a)>.7){n.encT=4;return}let l=ew[xl(e.x,e.z)].filter(c=>c!==n.last);vf(n,Ho(n,l),o,a)}function Rf(n){let t=n.p;n.over=0,n.killer=null,Object.assign(t,{hp:t.max,st:100,act:null,guard:!1,x:n.safe.x,z:n.safe.z,mount:!1}),t.y=n.W.ground(t.x,t.z),n.shots=[],n.raid=null,n.encT=40,n.f=n.f.filter(s=>!s.enc&&!(s.site&&cn(s)===!1));let e=new Set(n.f.filter(s=>s.site).map(s=>s.site));for(let s in K0)n.W.bells.find(r=>r.id===s).rung||(n.f=n.f.filter(r=>r.site!==s),Q0(n,s));for(let s of n.f)cn(s)&&(s.aware=!1,s.notice=0,s.foe=0,!s.you&&!s.follow&&(s.x=s.home.x,s.z=s.home.z,s.hp=s.max));as(n).forEach((s,r)=>{s.x=t.x+1.5+r,s.z=t.z+1.5,s.hp=s.max,s.slot=r})}function au(n,t=7){n.clock>=t&&n.day++,n.clock=t,n.p.hp=n.p.max,n.p.st=100;for(let e of n.W.herbs)e.on=!0;n.ev.push({t:"save"})}function Cf(n,t,e){let i=n.p;if(n.time+=e,n.clock+=e/50,n.clock>=24&&(n.clock-=24,n.day++),cn(i)){let a=n.talk;if(t.swap&&n.arms[t.swap]!==void 0&&t.swap!==i.w&&(!i.act||["draw","wind","reload"].includes(i.act.k))&&(i.w=t.swap,i.act=null,i.guard=!1,i.loaded=!1,n.ev.push({t:"swap"})),i.pitch=t.pitch??0,t.atk&&!i.held&&!Tn(i).ammo){let f=null,m=9;for(let _ of n.f)if(cn(_)&&As(_,i)){let p=pn(_,i),g=Math.abs(Qn(os(i,_),t.yaw));p<Tn(i).reach+1.5&&g<.6&&p+g*2<m&&(m=p+g*2,f=_)}i.aim=f?.id??0}let l=i.aim&&["wind","strike"].includes(i.act?.k)?n.f.find(f=>f.id===i.aim&&cn(f)):null,c=i.x,h=i.z;J0(n,i,a?{...ng,yaw:i.yaw}:l?{...t,yaw:os(i,l)}:t,e),i.vx=(i.x-c)/e,i.vz=(i.z-h)/e,t.horse&&!i.mount&&(n.horse.come=!0,n.ev.push({t:"whistle"}),pn(n.horse,i)>60&&(n.horse.x=i.x-Math.sin(t.yaw)*40,n.horse.z=i.z-Math.cos(t.yaw)*40));let d=a?[]:jb(n,i).sort((f,m)=>f.q-m.q);n.near=d[0]??null,t.use&&n.near&&n.near.run(),!Vi(n)&&!Ts(n,28).length?(n.safeT+=e,n.safeT>3&&i.y>-.3&&(n.safeT=1,n.safe={x:i.x,z:i.z})):n.safeT=0,!Vi(n)&&i.hp<i.max*.5&&(i.hp=Math.min(i.max*.5,i.hp+e*.8));let u=n.duty;u&&!u.done&&u.type==="patrol"&&Math.hypot(u.x-i.x,u.z-i.z)<16&&ig(n);for(let f of n.f)f.toll&&f.truce&&f.role==="toll"&&!n.talk&&pn(f,i)<5&&!f.asked?(f.asked=!0,n.talk={id:f.id,role:"toll",node:"start"}):f.toll&&f.truce&&f.role==="toll"&&!f.asked&&pn(f,i)<26&&(f.route={x:i.x,z:i.z});nw(n,e)}else i.act.t+=e,n.near=null;let s=n.horse;if(i.mount)s.x=i.x,s.z=i.z,s.yaw=i.yaw;else if(s.come){let a=i.x-s.x,l=i.z-s.z,c=Math.hypot(a,l);c<3?(s.come=!1,s.v=0):(s.v=Math.min(10,c),s.yaw+=Zt(Qn(Math.atan2(a,l),s.yaw),-4*e,4*e),s.x+=a/c*s.v*e,s.z+=l/c*s.v*e,n.W.push(s,.6))}else s.v=0;s.y=Math.max(n.W.ground(s.x,s.z),-1);let r=new Map;for(let a of n.f)cn(a)&&a.foe&&(a.act?.k==="wind"||a.act?.k==="strike")&&r.set(a.foe,(r.get(a.foe)??0)+1);let o=a=>pn(a,i)<110;for(let a of n.f)if(!a.you){if(!cn(a)){a.act.t+=e;continue}o(a)&&J0(n,a,Qb(n,a,e,r),e)}for(let a=0;a<n.f.length;a++){let l=n.f[a];if(!(!cn(l)||!o(l)))for(let c=a+1;c<n.f.length;c++){let h=n.f[c];if(!cn(h))continue;let d=h.x-l.x,u=h.z-l.z,f=.42*(l.size+h.size),m=d*d+u*u;if(m<f*f&&m>1e-6){let _=Math.sqrt(m),p=(f-_)/2,g=h.size>1.3||l.named?1.6:1;l.x-=d/_*p*g,l.z-=u/_*p*g,h.x+=d/_*p*(2-g),h.z+=u/_*p*(2-g)}}}Jb(n,e),n.f=n.f.filter(a=>a.you||(cn(a)?!(a.enc&&!a.follow&&pn(a,i)>130):a.act.t<90&&pn(a,i)<160||a.act.t<2))}var An=n=>{n.talk=null},Ue=(n,t,e={})=>{n.talk={...n.talk,...e,node:t}},Jt=(n,t,e=!1)=>({label:n,go:t,off:e}),nr=(n,t,e,i)=>Jt(`${i} (${t} coins)`,()=>{n.bag.coin-=t,e(),n.ev.push({t:"loot"})},n.bag.coin<t),Gr=(n,t)=>Math.max(1,Math.round(t*(1-nn(n,"speech")*.003)*(n.standing>60?.9:1))),sg=(n,t,e="speech")=>Math.min(.95,t+nn(n,e)*.008+Math.max(0,n.standing)*.001),iw={start(n){let t=n.duty?.done,e=Hr(n),i=[];return n.offences?{text:`Put your hands where I can see them. I have ${n.offences===1?"a complaint":n.offences+" complaints"} against you from our own people. The Watch does not do that. You will pay for it, in coin or in labour.`,opts:[Jt(`Pay the fine (${n.offences*15} coins)`,()=>{n.bag.coin-=n.offences*15,n.offences=0,Ue(n,"fined")},n.bag.coin<n.offences*15),Jt("Dig latrines for a day",()=>{n.offences=0,n.owed=Math.floor(n.owed/2),au(n,19),Ue(n,"dug")}),Jt("Leave",()=>An(n))]}:(t&&i.push(Jt("Report the duty done",()=>{let s=Ef(n);Ue(n,"paid",{pay:s})})),n.duty?t||i.push(Jt("Ask about my duty",()=>Ue(n,"duty"))):i.push(Jt("Ask for an assignment",()=>{Sf(n),Ue(n,"duty")})),n.owed&&i.push(Jt(`Collect ${n.owed} coins of pay`,()=>{n.bag.coin+=n.owed,n.owed=0,n.ev.push({t:"loot"}),Ue(n,"start")})),Tf(n)?i.unshift(Jt('"You wanted to see me, Captain?"',()=>{n.rank++,n.owed+=jn[n.rank].pay*2,n.ev.push({t:"rank"},{t:"save"}),Ue(n,"rank")})):e&&i.push(Jt("Ask about promotion",()=>Ue(n,"when"))),i.push(Jt("Ask about the silent bells",()=>Ue(n,"bells")),Jt('"Captain."',()=>An(n))),{text:n.met.captain?Pf(n,["Well? I have a province to hold and a pen that leaks.","You are still upright. Good. That puts you ahead of most.","Stand easy. What is it?"]):"So you are the new one. I am Captain Marrin. You will sleep in the long house, eat what you are given, and walk where I send you. In return the Watch pays you, feeds you, and buries you decently. Three of our bells have gone silent. Until they ring, every village east of the river is blind.",opts:(n.met.captain=1,i)})},duty:n=>({text:`${ou[n.duty.type].name}. ${n.duty.text} ${n.duty.pay} coins when it is done. It is on your map.`,opts:[Jt('"At once, Captain."',()=>An(n))]}),paid:n=>({text:`Good. ${n.talk.pay} coins on the ledger. People sleep better for it, and some of them will even say so.`,opts:[Jt("Continue",()=>Ue(n,"start"))]}),fined:n=>({text:"Then it is settled. Do not make me write your name in that column again.",opts:[Jt("Continue",()=>Ue(n,"start"))]}),dug:n=>({text:"You smell of honest work. Half your back pay is forfeit as well. We are square.",opts:[Jt("Continue",()=>Ue(n,"start"))]}),rank:n=>({text:`I do not promote people for being good with a blade. I promote the ones who come back, and bring others back with them. Kneel. Rise, ${jn[n.rank].name}. ${jn[n.rank].men===1?"You may take one soldier":`You may take ${jn[n.rank].men} soldiers`} along, if they will follow you.`,opts:[Jt('"Thank you, Captain."',()=>An(n))]}),when:n=>{let t=Hr(n),e=[];return n.duties<t.duties&&e.push(`${t.duties-n.duties} more ${t.duties-n.duties===1?"duty":"duties"} done`),n.standing<t.standing&&e.push("a better name among the people here"),Rs(n)<t.bells&&e.push(`${t.bells-Rs(n)} more of our bells back`),{text:`${t.name}? I would want to see ${e.join(", and ")}. Skill does not come into it. I have buried skill.`,opts:[Jt('"Understood."',()=>Ue(n,"start"))]}},bells:n=>{let t=n.W.bells.filter(e=>!e.rung).map(e=>({gloam:"Old Hob hangs in Gloamwood, past Kettlebridge. Red Annick holds it. She wore our colours once.",shard:"The Widow is up on Shardfell. Shellbacks: armour like a boat hull. Take an axe, or something that punches through.",fen:"Drowned Tom is in the fen, in the chapel that sank. Do not go alone. I mean that."})[e.id]);return{text:t.length?t.join(" "):"All four, ringing. I did not think I would hear it again. The Mere Host is not beaten, but it can no longer come quietly.",opts:[Jt("Continue",()=>Ue(n,"start"))]}}},sw={"Wat Pellow":["I was a barrel maker. Turns out a shield is only a barrel that lost its nerve.","My sister is at Tarry Quay. If you pass, tell them the cough is gone. It is not, but tell them.","You came back for us on the road. I will not forget it."],"Ines Carrow":["Watch their shoulders, not the blade. The blade lies.","Annick taught me to fight. Then one night she took six of us and the pay chest, and went into the wood.","If it comes to it with Annick, do not hesitate. She taught me that as well."],"Dunstan Hale":["Forty years in the Watch and I have been Captain of nothing. Best decision I never made.","I heard the Host sing once, out on the fen. Hundreds of them, in rows, very low. I have not slept near water since.","When I go, give my boots to Wat. He will say no. Insist."]},rw={start(n,t){return{text:(n.bonds[t.name]??0)>2?`There you are. Sit, sit. ${t.name.split(" ")[0]} saved you a place.`:Pf(n,["Off duty? Then you owe somebody a drink.","Long house is warm and the dice are only slightly crooked.","Pull up a stool, soldier."]),opts:[Jt("Share a drink (2 coins)",()=>{n.bag.coin-=2;let i=Math.min(2,Math.floor((n.bonds[t.name]??0)/2));n.bonds[t.name]=(n.bonds[t.name]??0)+1,n.drank!==n.day&&(n.drank=n.day,Mi(n,1.5)),Ue(n,"drink",{i})},n.bag.coin<2),Jt("Play Drowned Man's Dice",()=>Ue(n,"dice",{pot:0,rolls:0})),Jt("Train together (3 hours)",()=>{if(n.trained===n.day)return Ue(n,"tired");n.trained=n.day,n.clock=(n.clock+3)%24;let i=bi[n.p.w].skill;We(n,i,45),We(n,"athl",15),Ue(n,"trained")}),Jt("Sleep in your bunk until morning",()=>{au(n),An(n),En(n,`Day ${n.day}. You wake rested.`,"good")}),Jt("Leave",()=>An(n))]}},drink:(n,t)=>({text:sw[t.name][n.talk.i],opts:[Jt("Continue",()=>Ue(n,"start"))]}),trained:n=>({text:"Again. Again. Better. Your guard drops when you are pleased with yourself.",opts:[Jt("Continue",()=>Ue(n,"start"))]}),tired:n=>({text:"Not twice in one day. I can barely lift this cup.",opts:[Jt("Continue",()=>Ue(n,"start"))]}),dice:n=>{let t=n.talk,e=n.talk.bust;return e?{text:`A one. The drowned man takes it all.${e>1?` ${e} coins gone.`:""}`,opts:[Jt("Play again",()=>Ue(n,"dice",{pot:0,rolls:0,bust:0})),Jt("Enough",()=>Ue(n,"start",{bust:0}))]}:{text:t.rolls?`You rolled a ${t.die}. ${t.pot} coins on the table. Roll a one and you lose them, and 3 of your own.`:"Roll as often as you dare. Every roll adds its number to your pile. Stop, and the pile is yours. Roll a one, and the drowned man takes it, with 3 coins of your own.",opts:[Jt("Roll",()=>{let i=1+Math.floor(Re(n)*6);n.ev.push({t:"dice"}),i===1?(n.bag.coin-=3,n.talk={...t,bust:t.pot+3}):n.talk={...t,die:i,pot:t.pot+Math.ceil(i/2),rolls:t.rolls+1}},n.bag.coin<3),Jt(t.rolls?`Take the ${t.pot} coins`:"Not today",()=>{n.bag.coin+=t.pot,Ue(n,"start")})]}}},ag=(n,t)=>{let e=n.p.w,i=Math.ceil((1-n.arms[e])*14),s=[];return i>0&&s.push(nr(n,i,()=>{n.arms[e]=1,n.ev.push({t:"hone"})},`Mend your ${bi[e].name.toLowerCase()}`)),[...s,...t,Jt("Leave",()=>An(n))]},ow={start:n=>{let t=er[n.armorLv+1],e=zr.filter(i=>n.arms[i]===void 0).slice(0,3).map(i=>nr(n,Gr(n,bi[i].price),()=>{n.arms[i]=1,We(n,"speech",5)},bi[i].name));return t&&e.push(nr(n,Gr(n,t.price*(n.rank>1?.7:1)),()=>{n.armorLv++,n.p.armor=er[n.armorLv].v},t.name)),e.push(nr(n,Gr(n,6),()=>{n.bag.stone++},"Whetstone")),{text:n.rank>1&&t?"Corporals and up get the Watch allowance on armour. Do not tell me it is not enough. I know it is not enough.":"Steel does not care how brave you are. Keep it sharp, keep it dry, and bring it back.",opts:ag(n,e)}}},aw={start:n=>({text:"Everything here came down the river or across it. Ask me no questions about which.",opts:ag(n,[nr(n,Gr(n,9),()=>{n.bag.salve++,We(n,"speech",2)},"Salve"),nr(n,Gr(n,8),()=>{n.bag.arrows+=10},"10 arrows"),nr(n,Gr(n,12),()=>{n.bag.bolts+=8},"8 bolts"),nr(n,Gr(n,7),()=>{n.bag.stone++},"Whetstone"),Jt(`Sell venison (6 coins each, you have ${n.bag.meat})`,()=>{n.bag.coin+=6*n.bag.meat,n.bag.meat=0},!n.bag.meat)])})},lw={start:n=>({text:Rs(n)?"I heard it! Right across the valley. My mother used to say a bell is only a promise you can hear.":"The Goodwife is the last of our bells still ringing. The Host came up out of the mere eleven winters ago, when the old sea wall broke. They wear what the water gave them. They are not ghosts. They bleed. People forget that, and run.",opts:[Jt("Ask what is worth finding out there",()=>Ue(n,"rumor")),Jt("Ask for a blessing",()=>Ue(n,"bless")),Jt("Leave",()=>An(n))]}),rumor:n=>{let t=n.W.chests.find(e=>!e.open);return{text:t?{0:"The north tower at Kettlebridge. The old garrison left a spear chest under it.",1:"They buried a knight with a fine longsword at Lark Barrow, up on the moor. The dead do not mind sharing.",2:"Annick keeps her takings beside Old Hob.",3:"A crossbowman went up to the Widow and never came down.",4:"The sunken chapel had silver, once.",5:"South of the Gloamwood road a tinker hid his savings. He never went back.",6:"Far west on the moor, a hunter's cache."}[t.id]+" I will mark it for you.":"You have turned over every stone I know of.",opts:[Jt('"Thank you, Maud."',()=>{t&&(t.known=!0),An(n)})]}},bless:n=>({text:"I have none to give. I have soup. Soup has saved more soldiers.",opts:[Jt("Eat the soup",()=>{n.p.hp=n.p.max,n.ev.push({t:"heal"}),An(n)})]})},cw={start:n=>({text:Pf(n,["If the bell goes at night, we bar the door and count heads.","There was a light on the fen again. Nobody has business out there with a light.","My boy wants to join the Watch. Talk him out of it, would you?",n.standing>40?"You are the one who walks the east road. Bless you for it.":"New, are you? Do not let the Captain frighten you."]),opts:[Jt("Leave",()=>An(n))]})},hw={start:(n,t)=>({text:t.follow?"Right behind you.":n.rank?"Road is quiet. That is what worries me. Need a hand with something?":"Keep to the road, recruit, and keep your shield up.",opts:[t.follow?Jt('"Hold here."',()=>{t.follow=!1,t.home={x:t.x,z:t.z},as(n).forEach((e,i)=>e.slot=i),An(n)}):Jt(jn[n.rank].men?`"Fall in behind me." (${as(n).length} of ${jn[n.rank].men})`:'"Come with me." (needs the rank of Watchman)',()=>{Af(n,t)&&(En(n,`${t.name} falls in behind you.`,"good"),An(n))},as(n).length>=jn[n.rank].men),Jt("Ask for news",()=>Ue(n,"news")),Jt("Leave",()=>An(n))]}),news:n=>({text:n.W.bells.some(t=>!t.rung)?"If you meet a scout on its own, do not laugh. Kill it or hide from it. Once that horn sounds you have a few breaths, no more.":"Quiet since the bells came back. I had forgotten what quiet was for.",opts:[Jt("Continue",()=>Ue(n,"start"))]})},lg=n=>n.f.filter(t=>t.toll&&t.hp>0),rg=n=>{for(let t of lg(n))t.truce=!1,t.aware=!0,t.notice=1;An(n)},og=n=>{for(let t of lg(n))t.role=void 0,t.home={x:t.x+60,z:t.z+40},t.route=t.home;An(n)},uw={start:n=>{let t=Math.min(n.bag.coin,15),e=r=>`${Math.round(r*100)}%`,i=sg(n,.3),s=sg(n,.15+as(n).length*.15+n.rank*.06,"speech");return{text:"Hold there, soldier. This stretch of road belongs to us now. Call it a toll. Call it whatever helps.",opts:[Jt(`Pay ${t} coins`,()=>{n.bag.coin-=t,og(n)},t<5),Jt(`Persuade: "The Host is a mile off. Go home." (${e(i)})`,()=>{Re(n)<i?(We(n,"speech",30),Mi(n,3),Ue(n,"fine")):(We(n,"speech",8),Ue(n,"no"))}),Jt(`Threaten: "Count the bells behind me." (${e(s)})`,()=>{Re(n)<s?(We(n,"speech",26),We(n,"lead",10),Mi(n,3),Ue(n,"fine")):(We(n,"speech",8),Ue(n,"no"))}),Jt("Draw your weapon",()=>rg(n))]}},fine:n=>({text:"All right. All right. I have children, you know. We were never here.",opts:[Jt("Let them go",()=>og(n))]}),no:n=>({text:"Nice speech. Lads?",opts:[Jt("Fight",()=>rg(n))]})},dw={start:(n,t)=>({text:t.thanked?"I will take the river road next time.":"I thought that was the end of me. Here. It is not much, but it is yours, and I will tell everyone who did it.",opts:[Jt(t.thanked?"Leave":"Accept",()=>{t.thanked||(t.thanked=!0,n.bag.coin+=18,Mi(n,4),n.ev.push({t:"loot"})),An(n)}),...t.thanked?[]:[Jt('"Keep it. You need it more."',()=>{t.thanked=!0,Mi(n,8),We(n,"speech",12),An(n)})]]})},fw={captain:iw,mate:rw,smith:ow,trader:aw,elder:lw,folk:cw,patrol:hw,toll:uw,thanks:dw},Pf=(n,t)=>t[Math.floor(n.talk.id*7+n.day+n.duties)%t.length];function Lf(n){let t=n.talk;if(!t)return null;let e=n.f.find(i=>i.id===t.id);return!e||e.hp<=0?(n.talk=null,null):{name:e.name,...fw[t.role][t.node](n,e)}}function cg(n,t){let e=Lf(n),i=e?.opts[t];i&&!i.off&&i.go()}var pw=["motion","garb","horse","deer","rocks"],hg={male_adult_01:1,female_adult_02:1,female_adult_04:1,female_adult_15:1,female_adult_07:1,female_adult_01:1,male_adult_05:1,male_adult_03:1,business_male_07:0,delivery_male_01:0,male_adult_02:1,male_adult_06:1,male_adult_11:0,male_adult_13:0,sports_male_01:0,sports_male_02:0},ug=11,dg=17,ei={},Un={},Vo=null,Cs=null,mw={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array};function gw(n){let t=new DataView(n).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),arr:i=>new mw[i.t](n,4+t+i.o,i.n)}}var Df=12,fg=[];async function gg(n,t=3){Df?Df--:await new Promise(e=>fg.push(e));try{for(;;)try{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return new Response(await e.arrayBuffer(),{headers:{"content-type":e.headers.get("content-type")??""}})}catch(e){if(!--t)throw e;await new Promise(i=>setTimeout(i,600))}}finally{let e=fg.shift();e?e():Df++}}var pg=matchMedia("(pointer:coarse)").matches,mg=async n=>createImageBitmap(await(await gg(`a/${n}.webp`)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"flipY"});async function xg(n){let t=[],e=o=>t.push(o.then(a=>(n(++i/t.length),a))),i=0,s=(o,a)=>e(mg(o).then(l=>pg?createImageBitmap(l,{resizeWidth:l.width>>1,resizeHeight:l.height>>1,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"}):l).then(l=>{let c=new Cn(l);c.flipY=!1,c.colorSpace=a?fn:_i,c.wrapS=c.wrapT=vs,c.anisotropy=8,c.needsUpdate=!0,Un[o]=c}));for(let o of[...pw,...Object.keys(hg)])e(gg(`a/${o}.bin`).then(a=>a.arrayBuffer()).then(a=>{ei[o]=gw(a)}));for(let[o,a]of Object.entries(hg))s(o,!0),s(o+"_n"),a&&s(o+"_h",!0);for(let o of["hand_m","hand_f","horse","deer"])s(o,!0),s(o+"_n");s("reins",!0),s("fir",!0),s("leaf",!0);for(let o of["rockA","rockB","barrel"])s(o,!0),s(o+"_n");let r=(o,a,l,c=512)=>{let h=new Uint8Array(c*c*4*l),d=new OffscreenCanvas(c,c).getContext("2d",{willReadFrequently:!0});return Promise.all(Array.from({length:l},(u,f)=>mg(o+f+a).then(m=>[f,m]))).then(u=>{for(let[m,_]of u)d.drawImage(_,0,0,c,c),h.set(d.getImageData(0,0,c,c).data,m*c*c*4);let f=new Er(h,c,c,l);return f.wrapS=f.wrapT=vs,f.magFilter=rn,f.minFilter=ki,f.generateMipmaps=!0,f.anisotropy=8,f.colorSpace=a?_i:fn,f.needsUpdate=!0,f})};Vo={},Cs={},e(r("w","",dg,pg?512:1024).then(o=>{Cs.a=o})),e(r("w","_n",dg).then(o=>{Cs.n=o})),e(r("g","",ug).then(o=>{Vo.a=o})),e(r("g","_n",ug).then(o=>{Vo.n=o})),await Promise.all(t)}var Ee={time:{value:0},night:{value:0},wet:{value:0},wind:{value:1}};function xw(n=512){let t=(a,l,c,h)=>{let d=a*c,u=l*c,f=Math.floor(d),m=Math.floor(u),_=d-f,p=u-m,g=b=>b*b*(3-2*b),y=(b,M)=>Oe((b%c+c)%c,(M%c+c)%c,h);return(y(f,m)*(1-g(_))+y(f+1,m)*g(_))*(1-g(p))+(y(f,m+1)*(1-g(_))+y(f+1,m+1)*g(_))*g(p)},e=new Float32Array(n*n),i=new Float32Array(n*n);for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=l/n,h=a/n,d=0,u=.5;for(let f=0,m=6;f<6;f++,m*=2,u*=.56)d+=u*t(c,h,m,f);e[a*n+l]=d,i[a*n+l]=t(c,h,4,9)*.6+t(c,h,9,10)*.4}for(let a=0;a<110;a++){let l=Oe(a,1)*n,c=Oe(a,2)*n,h=2.5+Oe(a,3)**3*9,d=Math.ceil(h*1.5);for(let u=-d;u<=d;u++)for(let f=-d;f<=d;f++){let m=Math.hypot(f,u)/h;if(m>1.5)continue;let _=(Math.round(c+u)%n+n)%n*n+(Math.round(l+f)%n+n)%n;m<.6&&(e[_]+=Math.sqrt(1-(m/.6)**2)*.007*h)}}let s=new Uint8Array(n*n*4),r=(a,l)=>e[(l+n)%n*n+(a+n)%n];for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=(a*n+l)*4,h=d=>Math.max(0,Math.min(255,d));s[c]=h(128+(r(l+1,a)-r(l-1,a))*900),s[c+1]=h(128+(r(l,a+1)-r(l,a-1))*900),s[c+2]=h(e[a*n+l]*255),s[c+3]=h(i[a*n+l]*255)}let o=new Fi(s,n,n);return o.wrapS=o.wrapT=vs,o.magFilter=rn,o.minFilter=ki,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var _w,Vr=()=>_w??=xw();function ls(n=.35,t=.8,e={}){let i=new _n({vertexColors:!0,roughness:1,metalness:1,...e});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDet:{value:Vr()},uS:{value:n},uB:{value:t},uNight:Ee.night,uWet:Ee.wet,tW:{value:Cs.a},tWN:{value:Cs.n}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rmg,tc; varying vec3 vP,vN,vR,vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position; vN=normal; vR=rmg; vT=tc;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tW,tWN; varying vec3 vP,vN,vR,vT; vec3 wn; float wr; uniform sampler2D tDet; uniform float uS,uB,uNight,uWet; uniform mat3 normalMatrix; vec4 dt; vec3 gG;`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 w=pow(abs(normalize(vN)),vec3(4.)); w/=w.x+w.y+w.z; vec3 p=vP*uS; vec4 a=texture2D(tDet,p.zy),b=texture2D(tDet,p.xz),c=texture2D(tDet,p.xy),d=texture2D(tDet,p.zy*3.7),e=texture2D(tDet,p.xz*3.7),f=texture2D(tDet,p.xy*3.7);
          dt=a*w.x+b*w.y+c*w.z; vec4 q=d*w.x+e*w.y+f*w.z; gG=w.x*vec3(0.,a.g+d.g-1.,a.r+d.r-1.)+w.y*vec3(b.r+e.r-1.,0.,b.g+e.g-1.)+w.z*vec3(c.r+f.r-1.,c.g+f.g-1.,0.);
          float k=1.-vR.y*.6; diffuseColor.rgb*=mix(1.,.5+.55*dt.b+.5*q.b,k); diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a),k); diffuseColor.rgb*=1.-uWet*.25; wn=vec3(0.); wr=-1.; if(vT.z>-.5){ vec3 tc=vec3(vT.xy,floor(vT.z+.5)); vec3 al=texture(tW,tc).rgb*3.4; wn=texture(tWN,tc).xyz; wr=wn.z; wn.xy=wn.xy*2.-1.; diffuseColor.rgb=vColor.rgb*al*(.72+.5*dt.b)*mix(vec3(.9,.93,1.03),vec3(1.1,1.02,.92),dt.a)*(1.-uWet*.35); gG*=.25; } }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal-normalMatrix*gG*uB); if(wr>=0.){ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vT.xy),s1=dFdy(vT.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); normal=normalize(T*g*wn.x+B*g*wn.y+normal*sqrt(max(.1,1.-dot(wn.xy,wn.xy)))); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=wr>=0.?clamp(wr+.08-uWet*.35,.2,1.):clamp(vR.x+(dt.b-.5)*.35-uWet*.25,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vColor.rgb*(vR.z>1.5?uNight*(vR.z-1.)*2.5:vR.z*2.);`)},i.customProgramCacheKey=()=>"stuff",i}var yw=new Qt,vg=new U(1,1,1),Is=new U,_g=new U,vw=new U,Mw=new U,yg=new Ke,Wo=class{constructor(t){this.n=t.length,this.name=t.map(i=>i[0]),this.par=t.map(i=>i[1]),this.ix=Object.fromEntries(this.name.map((i,s)=>[i,s])),this.lp=t.map(i=>new U(i[2],i[3],i[4])),this.lq=t.map(i=>new Ke(i[5],i[6],i[7],i[8]).normalize()),this.end=t.map((i,s)=>{let r=s+1;for(;r<t.length&&t[r][1]>=s;)r++;return r});let e=new Wr(this);e.fk(0),this.wp=e.wp,this.wq=e.wq,this.inv=this.wp.map((i,s)=>new Qt().compose(i,this.wq[s],vg).invert())}},Wr=class{constructor(t){this.b=t,this.lp=t.lp.map(e=>e.clone()),this.lq=t.lq.map(e=>e.clone()),this.wp=t.lp.map(e=>e.clone()),this.wq=t.lq.map(e=>e.clone())}fk(t){let{par:e,end:i}=this.b;for(let s=t+1,r=i[t];s<r;s++){let o=e[s];this.wq[s].multiplyQuaternions(this.wq[o],this.lq[s]),this.wp[s].copy(this.lp[s]).applyQuaternion(this.wq[o]).add(this.wp[o])}}turn(t,e){this.wq[t].premultiply(e),this.fk(t)}aim(t,e,i){yg.setFromUnitVectors(vw.copy(e).sub(this.wp[t]).normalize(),Mw.copy(i).sub(this.wp[t]).normalize()),this.turn(t,yg)}limb(t,e,i,s,r){let o=this.lp[e].length(),a=this.lp[i].length(),l=this.wp[t];Is.copy(s).sub(l);let c=Math.min(Math.max(Is.length(),Math.abs(o-a)+.02),(o+a)*.9985);Is.normalize();let h=(o*o-a*a+c*c)/(2*c),d=Math.sqrt(Math.max(0,o*o-h*h));_g.copy(r).addScaledVector(Is,-r.dot(Is)).normalize().multiplyScalar(d).addScaledVector(Is,h).add(l),this.aim(t,this.wp[e],_g),this.aim(e,this.wp[i],Is.multiplyScalar(c).add(l))}},bw=n=>Array.from({length:n},()=>new bo),Xo=class extends Ia{constructor(t,e,i){super(bw(e.n),e.inv),this.rig=t,this.girth=i,this.sm=new Qt}update(){let{wp:t,wq:e}=this.rig,i=this.girth;for(let s=0;s<t.length;s++)yw.compose(t[s],e[s],i?.[s]??vg).multiply(this.boneInverses[s]).toArray(this.boneMatrices,s*16);this.boneTexture&&(this.boneTexture.needsUpdate=!0)}},ww=new Wn(new U(0,.9,0),2);function Xr(n,t,e,i,s=ww){let r=new Ca(n,t);return r.bindMode=sh,r.bind(e,new Qt),r.boundingSphere=s,r.castShadow=r.receiveShadow=!0,i.add(r),r}function ir(n,t){let e=new Te;return e.setAttribute("position",new ae(n.arr(t.p),3)),e.setAttribute("normal",new ae(n.arr(t.n),4,!0)),e.setAttribute("uv",new ae(n.arr(t.u),2)),t.j&&(e.setAttribute("skinIndex",new ae(n.arr(t.j),4)),e.setAttribute("skinWeight",new ae(n.arr(t.w),4,!0))),e.setIndex(new ae(n.arr(t.i),1)),e}var Nf=null,Ff=null;function Mg(n){let t=ei.motion;Ff=t.h.bones.map(e=>n.ix[e]??-1),Nf={};for(let[e,i]of Object.entries(t.h.clips))Nf[e]={n:i.n,fps:i.fps,len:(i.n-1)/i.fps,q:t.arr(i.q),t:t.arr(i.t)};return Nf}function lu(n,t,e,i,s){let r=(e-Math.floor(e))*(t.n-1),o=Math.floor(r),a=r-o,l=Ff.length,c=t.q,h=o*l*4,d=Math.min(o+1,t.n-1)*l*4;for(let p=0;p<l;p++){let g=Ff[p];if(g<0)continue;let y=h+p*4,b=d+p*4,M=c[y]*c[b]+c[y+1]*c[b+1]+c[y+2]*c[b+2]+c[y+3]*c[b+3]<0?-a:a,A=1-a,E=n.lq[g],x=c[y]*A+c[b]*M,S=c[y+1]*A+c[b+1]*M,v=c[y+2]*A+c[b+2]*M,w=c[y+3]*A+c[b+3]*M,C=1/Math.hypot(x,S,v,w);if(x*=C,S*=C,v*=C,w*=C,i<1){let I=(E.x*x+E.y*S+E.z*v+E.w*w<0?-1:1)*i,P=1-i;x=E.x*P+x*I,S=E.y*P+S*I,v=E.z*P+v*I,w=E.w*P+w*I;let D=1/Math.hypot(x,S,v,w);E.set(x*D,S*D,v*D,w*D)}else E.set(x,S,v,w)}let u=t.t,f=(t.n-1)*3,m=Math.min(o+1,t.n-1)*3,_=u[o*3+2]*(1-a)+u[m+2]*a-u[2]-(u[f+2]-u[2])*(r/(t.n-1));Is.set(u[o*3]*(1-a)+u[m]*a,u[o*3+1]*(1-a)+u[m+1]*a,Math.abs(_)<.3?_:0),s.lerp(Is,i)}var Sw=[5,3,3,16,2,4,3,3,3,4],Ew=[.8,.9,.9,1,.3,1,.8,1.1,.8,1],Tw=[1,1,.8,.9,1,.95,.8,1,.75,1],Uf=n=>n.map(t=>t.toFixed(2)).join(",");function Of(n={}){let t=new _n({roughness:1,metalness:1,side:Qe,...n});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tA:{value:Vo.a},tN:{value:Vo.n},uWet:Ee.wet,uFp:n.userData?.fp??{value:0}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; attribute float layer; varying vec3 vC; varying vec4 vL; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=tint.rgb; vL=vec4(uv,layer,tint.a); vB=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray tA,tN; uniform float uWet,uFp; varying vec3 vC,vB; varying vec4 vL; const float SC[10]=float[](${Uf(Sw)}),BU[10]=float[](${Uf(Ew)}),RO[10]=float[](${Uf(Tw)}); vec3 nn; float mud;`).replace("#include <color_fragment>",`if(uFp>.5&&length(vViewPosition)<.24) discard; int L=int(vL.z+.5); vec3 tc=vec3(vL.xy*SC[L],float(L)); vec4 al=texture(tA,tc); nn=texture(tN,tc).xyz; float soft=L<2||L==9?1.:L==2?.35:L==5?.45:0.; vec3 fo=vec3(vL.xy*vec2(1.6,1.3)+.13,10.); nn.xy+=(texture(tN,fo).xy-.5)*soft*.3; float fh=mix(1.,texture(tA,fo).g*2.3,soft*.45); float big=texture(tA,vec3(vL.xy*.9+.3,7.)).g; vec2 cl=vB.xy*2.3+vB.z; float nz=sin(cl.x*3.1+sin(cl.y*4.7))*sin(cl.y*2.9+sin(cl.x*5.3))*.5+.5;
        diffuseColor.rgb=vC*al.rgb*2.*fh*(.86+.28*nz); mud=clamp(smoothstep(.62,.02,vB.y+(big-.5)*.5)*.75*(1.-vL.w*.6),0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.062,.042)*(.6+big),mud*.8); diffuseColor.rgb*=1.-uWet*.35*(1.-vL.w);`).replace("#include <normal_fragment_maps>","{ vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vL.xy),s1=dFdy(vL.xy); vec3 a1=cross(q1,normal),a0=cross(normal,q0),T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float d=max(dot(T,T),dot(B,B)),g=d==0.?0.:inversesqrt(d); vec2 k=(nn.xy*2.-1.)*BU[L]*(1.-mud*.5); normal=normalize(T*g*k.x+B*g*k.y+normal*sqrt(max(.05,1.-dot(k,k)))); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(nn.z*RO[L],.95,mud)-uWet*.3,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vL.w*(1.-mud*.8);")},t.customProgramCacheKey=()=>"cloth",t}var bg=ue.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF","vec3 wr=vec3(.38,.13,.07); vec3 soft=pow(clamp((dot(geometryNormal,directLight.direction)+wr)/(1.+wr),0.,1.),vec3(1.25))*directLight.color; reflectedLight.directDiffuse += soft * diffuseBRDF");bg.includes("wr=")||console.warn("skin light hook missing");function kf(n,t,e="#fff",i={}){let s=new _n({map:Un[n],normalMap:Un[t],normalScale:new ft(.9,.9),roughness:.56,metalness:0,color:e,...i});return s.onBeforeCompile=r=>{r.uniforms.uWet=Ee.wet,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;`).replace("#include <lights_physical_pars_fragment>",bg).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.35-dot(diffuseColor.rgb,vec3(.4)))*.5-uWet*.2,.2,1.);")},s.customProgramCacheKey=()=>"skin",s}var wg=(n,t="#fff")=>{let e=new _n({map:Un[n],color:new zt(t).multiplyScalar(1.5),roughness:.75,envMapIntensity:.35,side:Qe,alphaTest:.3,alphaToCoverage:!0});return e.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,1.64,0.)),.8));"),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"hair",e};function Eg(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Sg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);let m=Sg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ae(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Aw=new Float64Array(1),N2=new Int32Array(Aw.buffer);function Bf(n){let t=n.attributes.position,e=n.attributes.normal,i=n.index.array,s=new U,r=new U,o=new U,a=0;n.computeBoundingBox();let l=n.boundingBox.getCenter(new U);for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]).sub(l),r.fromBufferAttribute(t,i[h+1]).sub(l),o.fromBufferAttribute(t,i[h+2]).sub(l),a+=s.dot(r.cross(o));if(a<0)for(let h=0;h<i.length;h+=3){let d=i[h];i[h]=i[h+1],i[h+1]=d}let c=0;for(let h=0;h<i.length;h+=3)s.fromBufferAttribute(t,i[h]),r.fromBufferAttribute(t,i[h+1]).sub(s),o.fromBufferAttribute(t,i[h+2]).sub(s),r.cross(o),c+=Math.sign(r.x*e.getX(i[h])+r.y*e.getY(i[h])+r.z*e.getZ(i[h]));if(c<0)for(let h=0;h<e.array.length;h++)e.array[h]*=-1;return n}var Tg=(n,t)=>Math.sign(n)*Math.abs(n)**t;function Ag(n,t=56,e=48){let i=[1,2,3,4].map(a=>new bs(n.map(l=>new U(l[0],l[a],0)),!1,"centripetal")),s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=i.map(_=>_.getPoint(l)),h=c[0].x,[d,u,f,m]=c.map(_=>_.y);for(let _=0;_<e;_++){let p=_/e*Math.PI*2;s.push(h,d+Math.max(.001,f)*Tg(Math.sin(p),2/m),Math.max(.001,u)*Tg(Math.cos(p),2/m))}}for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e,d=c+e,u=h+e;r.push(c,h,d,h,u,d)}let o=new Te;return o.setAttribute("position",new se(s,3)),o.setIndex(r),o.computeVertexNormals(),Bf(o)}var wi=(n,t=64)=>Bf(new Eo(new Rr(n.map(e=>new ft(...e))).getPoints(n.length*6),t)),Rg=(n,t=64)=>Bf(new Eo(n.map(e=>new ft(...e)),t));function Ps(n,t,e,i=e,s=12){let r=new U(...n),o=new U(...t),a=o.clone().sub(r),l=new Zn(i,e,a.length(),s);return l.applyQuaternion(new Ke().setFromUnitVectors(new U(0,1,0),a.normalize())),l.translate(...r.add(o).multiplyScalar(.5).toArray())}var Rw={thatch:10,plaster:11,wood:12,stone:13,pine:14,oak:15,canvas:16};function Ut(n,t,{r:e=.88,m:i=0,g:s=0,p:r=null,q:o=null,s:a=null,t:l=null,uv:c=null,k:h=1}={}){n=n.index?n.toNonIndexed():n;let d=new Float32Array(n.attributes.position.count*3).fill(-1);l&&Cw(n,d,Rw[l],c,h);for(let p of Object.keys(n.attributes))p!=="position"&&p!=="normal"&&n.deleteAttribute(p);a&&n.scale(...typeof a=="number"?[a,a,a]:a),o&&(n.rotateX(o[0]),n.rotateY(o[1]??0),n.rotateZ(o[2]??0)),r&&n.translate(...r);let u=n.attributes.position.count,f=new zt(t),m=new Float32Array(u*3),_=new Float32Array(u*3);for(let p=0;p<u;p++)m.set([f.r,f.g,f.b],p*3),_.set([e,i,s],p*3);return n.setAttribute("color",new ae(m,3)),n.setAttribute("rmg",new ae(_,3)),n.setAttribute("tc",new ae(d,3)),n}function Cw(n,t,e,i,s){let r=n.attributes.position,o=n.attributes.normal,a=n.attributes.uv;if(i){for(let u=0;u<r.count;u++)t.set([a.getX(u)*i[0],a.getY(u)*i[1],e],u*3);return}n.computeBoundingBox();let l=n.boundingBox.getSize(new U).toArray(),c=l.indexOf(Math.max(...l)),h=[0,0,0],d=(l[0]*7.3+l[1]*3.1+l[2]*5.7+Math.abs(n.boundingBox.min.x)*1.7)%1;for(let u=0;u<r.count;u+=3){let f=[0,0,0];for(let M=0;M<3;M++)f[0]+=o.getX(u+M),f[1]+=o.getY(u+M),f[2]+=o.getZ(u+M);let m=f.map(Math.abs),_=m.indexOf(Math.max(...m)),[p,g]=[0,1,2].filter(M=>M!==_),y=p===c?p:g,b=y===p?g:p;for(let M=0;M<3;M++)h[0]=r.getX(u+M),h[1]=r.getY(u+M),h[2]=r.getZ(u+M),t.set([h[b]*s+d,h[y]*s+d*3,e],(u+M)*3)}}var Je=n=>Eg(n.flat(9).filter(Boolean)),oe=(n,t,e)=>new Pn(n,t,e),sr=(n,t=2)=>new Xa(n,t),ze=(n,t,e,i=10,s=!1)=>new Zn(n,t,e,i,1,s),Wi=(n,t,e=16,i=6)=>new Ir(new bs(n.map(s=>new U(...s))),e,t,i);function Mn(n,t,e=3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),l=Math.sin(r*e*1.7+o*e*2.3+1)*Math.cos(a*e*2.1-o*e)+Math.sin(r*e*4.1+a*e*3.3)*.5,c=Math.hypot(r,o,a)||1,h=1+l*t/c;i.setXYZ(s,r*h,o*h,a*h)}return n.computeVertexNormals(),n}var ie=(n=0,t=0,e=0)=>new U(n,t,e),Gf=(...n)=>new zt(...n),qr=(n,t,e)=>[ge(n[0],t[0],e),ge(n[1],t[1],e),ge(n[2],t[2],e)],Si=n=>Gf(n).toArray();function Ig(n,t){let e=ai+1,i=t.H,s=e*e,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Uint8Array(s*4),l=new Uint8Array(s*4),c=new Uint8Array(s*4),h={grass:Si("#5b6034"),dry:Si("#857a50"),wood:Si("#6a5439"),fen:Si("#4d4a2c"),mud:Si("#3d3324"),heath:Si("#6d5c48"),rock:Si("#7b766e"),snow:Si("#e6eaf0"),sand:Si("#8a7b60"),wheat:Si("#b0873a"),path:Si("#77644a")};for(let x=0;x<e;x++)for(let S=0;S<e;S++){let v=x*e+S,w=S*yi-on,C=x*yi-on,I=i[v],P=Z0(w,C),D=t.slope(w,C),O=js(w/22,C/22,3),W=js(w/7+30,C/7,2),H=t.roadDist(w,C);r.set([w,I,C],v*3);let $={grass:1,dry:0,wood:0,heath:0,mud:0,path:0,rock:0,snow:0,sand:0},G=(Et,gt)=>{gt=Zt(gt);for(let Xt in $)$[Xt]*=1-gt;$[Et]+=gt};G("dry",.3+O*.9+W*.5),G("wood",P.east*(1-P.mount)*Zt(.55+O*1.3+W*.8)),G("heath",P.moor*Zt(.35+O*1.5)),G("mud",P.fen*Zt(.75-I*.5+W*.6));let N=(1-P.mount*.55)*(.8+O*.6)*(1-$.wood*.8),V=t.field(w,C);V&&(G("dry",.8),N=1);let Y=le(.62,1,D+O*.25),lt=le(42,54,I+O*9)*(1-le(.9,1.5,D)),z=1-le(.15,1.1,I);G("rock",Y),G("snow",lt),G(P.fen>.4?"mud":"sand",z*.95),N*=(1-Y)*(1-lt)*(1-z);let K=Kn.find(Et=>Math.hypot(w-Et.x,C-Et.z)<Et.r*.75),rt=Math.max(1-le(1,3.8,H),K?(K.id==="home"?.8:.62)*(1-le(K.r*.2,K.r*.75,Math.hypot(w-K.x,C-K.z))):0);G("path",rt*1.1),N*=1-le(.25,.7,rt);let at=[0,0,0];for(let Et in $)for(let gt=0;gt<3;gt++)at[gt]+=h[Et][gt]*$[Et];P.fen>.3&&(at=qr(at,h.fen,.4*P.fen));let nt=qr(qr(h.grass,h.dry,Zt(.2+O*.9)),h.fen,P.fen*.5),pt=V?qr(nt,h.wheat,.75):nt;at=qr(at,pt,Zt(N,0,1)*.45*(V?.6:1)),o.set(at,v*3),a.set([$.grass,$.dry,$.wood,$.heath].map(Et=>Et*255),v*4),l.set([$.mud,$.path,$.rock,$.snow].map(Et=>Et*255),v*4),c.set([pt[0]**(1/2.2)*255,pt[1]**(1/2.2)*255,pt[2]**(1/2.2)*255,V?255*(1-rt):Zt(N,0,1)*190],v*4)}let d=[];for(let x=0;x<ai;x++)for(let S=0;S<ai;S++){let v=x*e+S,w=v+1,C=v+e,I=C+1;d.push(v,C,w,w,C,I)}let u=new Te;u.setAttribute("position",new ae(r,3)),u.setAttribute("color",new ae(o,3)),u.setAttribute("wa",new ae(a,4,!0)),u.setAttribute("wb",new ae(l,4,!0)),u.setIndex(d),u.computeVertexNormals();let f=new _n({vertexColors:!0,roughness:.96});f.onBeforeCompile=x=>{Object.assign(x.uniforms,{tDet:{value:Vr()},tW:{value:Cs.a},tWN:{value:Cs.n},uWet:Ee.wet}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wa,wb; varying vec4 vA,vB; varying vec3 vW,vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=wa; vB=wb; vW=position; vN2=normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; varying vec4 vA,vB; varying vec3 vW,vN2; uniform sampler2D tDet; uniform sampler2DArray tW,tWN; uniform float uWet; uniform mat3 normalMatrix; vec3 gN; float gR,gP,sumW; vec3 sumC,sumN; float sumR;
      void lay(float w,float L,float sc,vec2 p,vec2 dx,vec2 dy,float br){ if(w<.02) return; vec2 u=p/sc; vec3 c=textureGrad(tW,vec3(u,L),dx/sc,dy/sc).rgb,n=textureGrad(tWN,vec3(u,L),dx/sc,dy/sc).xyz; vec2 k=n.xy*2.-1.;
        vec2 v=vec2(u.y,-u.x)*.37+.21; vec3 c2=textureGrad(tW,vec3(v,L),vec2(dx.y,-dx.x)*.37/sc,vec2(dy.y,-dy.x)*.37/sc).rgb; c=mix(c,c2,br); float h=dot(c,vec3(.33)); float q=pow(w*(.25+h*1.5),2.5)+1e-5; sumC+=c*q; sumN+=vec3(k,0.)*q; sumR+=n.z*q; sumW+=q; }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p); vec4 m1=texture2D(tDet,p*.013),m2=texture2D(tDet,p.yx*.071+.3); vec3 nn=normalize(vN2); float far=smoothstep(12.,90.,length(vViewPosition)), br=clamp(smoothstep(.35,.65,m2.b)*.5+far*.35,0.,.75); sumC=vec3(0.); sumN=vec3(0.); sumR=0.; sumW=0.;
        float rock=max(vB.z,smoothstep(.8,.66,nn.y+(m2.b-.5)*.25)*(1.-vB.w*.5)), o=1.-rock, sand=max(0.,1.-dot(vA,vec4(1.))-dot(vB,vec4(1.)));
        lay(vA.x*o,0.,2.3,p,dx,dy,br); lay(vA.y*o,1.,2.1,p,dx,dy,br); lay(vA.z*o,2.,1.9,p,dx,dy,br); lay(vA.w*o,3.,2.4,p,dx,dy,br); lay(vB.x*o,4.,2.8,p,dx,dy,br); lay(vB.y*o,5.,2.2,p,dx,dy,br*.6); lay(vB.w*o,9.,5.,p,dx,dy,br); lay(sand*o,8.,2.6,p,dx,dy,br); vec3 tilt=vec3(sumN.x,0.,sumN.y)/max(sumW,1e-4)*(1.-far*.5);
        if(rock>.02){ vec3 w=pow(abs(nn),vec3(4.)); w/=w.x+w.y+w.z; float S=7.5; vec3 c=vec3(0.),n=vec3(0.); float r=0.; vec3 P=vW/S; if(w.x>.03){ vec3 t=vec3(P.zy,6.); c+=texture(tW,t).rgb*w.x; vec3 k=texture(tWN,t).xyz; n+=vec3(0.,k.y*2.-1.,k.x*2.-1.)*w.x; r+=k.z*w.x; } if(w.z>.03){ vec3 t=vec3(P.xy+.37,6.); c+=texture(tW,t).rgb*w.z; vec3 k=texture(tWN,t).xyz; n+=vec3(k.x*2.-1.,k.y*2.-1.,0.)*w.z; r+=k.z*w.z; } if(w.y>.03){ vec3 t=vec3(P.xz*1.4,7.); c+=texture(tW,t).rgb*w.y; vec3 k=texture(tWN,t).xyz; n+=vec3(k.x*2.-1.,0.,k.y*2.-1.)*w.y; r+=k.z*w.y; }
          float away=smoothstep(90.,420.,length(vViewPosition)); if(away>0.){ vec3 a=texture(tW,vec3(P.zy*.13,6.)).rgb*w.x+texture(tW,vec3(P.xy*.13+.37,6.)).rgb*w.z+texture(tW,vec3(P.xz*.17,13.)).rgb*w.y, b=(texture(tWN,vec3(P.zy*.13,6.)).xyz*w.x+texture(tWN,vec3(P.xy*.13+.37,6.)).xyz*w.z+texture(tWN,vec3(P.xz*.17,13.)).xyz*w.y)*2.-1.; c=mix(c,a,away*.85); n=mix(n,vec3(b.x,b.y,b.x)*1.2,away*.85); }
          vec3 t2=vec3(vW.zy*.031+vW.x*.011,13.); vec3 big=texture(tWN,t2).xyz*2.-1.; c*=mix(.75,1.3,texture(tW,t2).g); n+=vec3(big.x,big.y*.6,big.x)*.9*smoothstep(8.,60.,length(vViewPosition)); float q=pow(rock*(.3+dot(c,vec3(.33))*1.5),2.5); float a=q/(q+sumW); sumC=mix(sumC/max(sumW,1e-4),c,a); tilt=mix(tilt,n*1.3,a); sumR=mix(sumR/max(sumW,1e-4),r,a); } else { sumC/=sumW; sumR/=sumW; }
        gN=tilt; gR=sumR; gP=vB.y; diffuseColor.rgb*=sumC*3.5*mix(vec3(.84,.9,.88),vec3(1.16,1.07,.94),m1.b)*(.8+.4*m2.b); float pud=uWet*.9*smoothstep(.5,.3,m2.b+(1.-nn.y)*3.)*clamp(vB.y+vB.x,0.,1.); diffuseColor.rgb*=1.-uWet*.38-pud*.2; gN*=1.-pud*.85; gR=mix(gR,.2,pud);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(normal+normalMatrix*gN*1.1);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(mix(max(gR,.86),gR,step(gR,.2))-uWet*.18,.1,1.);")};let m=new Ae(u,f);m.receiveShadow=!0,m.castShadow=!0,n.add(m);{let v=[],w=[],C=[],I=[],P=[];for(let O=0;O<=44;O++)for(let W=0;W<=420;W++){let H=W/420*6.2832,$=Math.cos(H),G=Math.sin(H),N=340+(O/44)**1.5*1500,V=N/Math.max(Math.abs($),Math.abs(G)),Y=ge(V,N*1.12,le(360,700,N)),lt=$*Y,z=G*Y,K=le(350,760,N),rt=t.height(Zt(lt,-358,358),Zt(z,-358,358))-5*(1-le(345,420,N)),at=Oo(lt/430+2,z/430,5),nt=ge(rt,30+at*330*(.55+.45*Nn(lt/500,z/500+4))+js(lt/60,z/60,3)*14,K);v.push(lt,nt,z);let pt=le(120,190,nt+js(lt/50,z/50,2)*50),Et=(1-le(70,130,nt))*.9;if(w.push(...qr(qr(h.rock,Si("#3c4430"),Et),h.snow,pt)),C.push(Et*(1-pt)*255,0,0,0),I.push(0,0,(1-Et)*(1-pt)*255,pt*255),W<420&&O<44){let gt=O*421+W;P.push(gt,gt+1,gt+420+1,gt+1,gt+420+2,gt+420+1)}}let D=new Te;D.setAttribute("position",new se(v,3)),D.setAttribute("color",new se(w,3)),D.setAttribute("wa",new ae(new Uint8Array(C),4,!0)),D.setAttribute("wb",new ae(new Uint8Array(I),4,!0)),D.setIndex(P),D.computeVertexNormals(),n.add(new Ae(D,f))}let _=new Uint16Array(s);for(let x=0;x<i.length;x++)_[x]=el.toHalfFloat(i[x]);let p=new Fi(_,e,e,Lo,Jn);p.magFilter=p.minFilter=rn,p.needsUpdate=!0;let g=new Fi(c,e,e);g.colorSpace=fn,g.magFilter=g.minFilter=rn,g.needsUpdate=!0;let y={value:ie()},b={value:ie()},M={value:new ve},A=Cg(p,g,y,M,86,9e4,6,.0105,3),E=Cg(p,g,b,M,26,6e4,9,.0052,5);return n.add(A,E),{land:m,grass:A,turf:E,uC:y,uN:b,uF:M,map:c,tH:p}}function Cg(n,t,e,i,s,r,o,a,l){let c=[],h=zi(l);for(let p=0;p<o;p++){let g=h()*6.28,y=Math.sqrt(h())*.17,b=h()*6.28,M=Math.cos(b)*y,A=Math.sin(b)*y,E=.45+h()*.65,x=Math.cos(g),S=Math.sin(g),v=.15+h()*.5,w=a*(.7+h()*.6),C=(I,P)=>[M+x*I*w+S*v*P*P*E,(P-.16*v*P*P)*E,A-S*I*w+x*v*P*P*E];c.push(...C(-1,0),...C(1,0),...C(-.8,.5),...C(1,0),...C(.8,.5),...C(-.8,.5),...C(-.8,.5),...C(.8,.5),...C(0,1))}let d=new tl;d.setAttribute("position",new se(c,3)),d.setAttribute("normal",new se(new Float32Array(c.length).map((p,g)=>g%3===1?1:0),3));let u=new Float32Array(r*3);for(let p=0;p<r;p++)u.set([h(),h(),h()],p*3);d.setAttribute("ofs",new Vs(u,3)),d.instanceCount=r;let f=new Ya({side:Qe}),m=s<40;f.onBeforeCompile=p=>{Object.assign(p.uniforms,{tH:{value:n},tC:{value:t},uC:e,uF:i,uT:Ee.time,uWind:Ee.wind}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ofs; uniform sampler2D tH,tC; uniform vec3 uC; uniform vec4 uF; uniform float uT,uWind; varying vec3 vC;`).replace("#include <begin_vertex>",`const float S=${s.toFixed(1)}; vec2 c=uC.xz+fract(ofs.xy-uC.xz/S+.5)*S-S*.5; vec2 uv2=(c+${(on+yi/2).toFixed(3)})/${(yi*(ai+1)).toFixed(3)}; vec4 k=texture2D(tC,uv2); float h=texture2D(tH,uv2).r; float crop=smoothstep(.8,.92,k.a), dd=distance(c,uC.xz);
        float patchy=sin(c.x*.9+sin(c.y*.7)*1.3)*sin(c.y*.8+sin(c.x*.6)*1.7)*.5+.5; float on=step(fract(ofs.z*7.13),max(k.a*1.35*(.45+.75*patchy),crop${m?"*.35":""}))*(1.-smoothstep(S*.34,S*.5,dd)); float tall=mix((.1+.26*ofs.z*ofs.z+.14*patchy)*(.5+.7*k.a),.78+.2*ofs.z,crop);
        vec3 b=position; float an=ofs.z*6.283, ca=cos(an), sa=sin(an); b.xz=mat2(ca,sa,-sa,ca)*b.xz; float y=clamp(b.y,0.,1.); b.y*=tall*1.15; b.xz*=mix(.9,1.2,crop)*(1.+dd*${m?".03":".02"});
        float gust=sin(c.x*.16+uT*1.5+sin(c.y*.11+uT*.6)*1.6)*.5+.5; b.xz+=vec2(.16,.07)*(gust+.25*sin(uT*5.+ofs.z*40.))*y*y*uWind*tall*1.9;
        vec2 away=c-uF.xy; float tr=1.-smoothstep(.1,.7,length(away)); b.xz+=normalize(away+1e-4)*tr*y*.25; b.y*=1.-tr*.6;
        vec3 transformed=vec3(c.x,h-.02,c.y)+b*on; float v=fract(ofs.z*17.+position.x*3.); vec3 base=k.rgb; vec3 tip=mix(base*vec3(1.1,1.22,.95),mix(vec3(.36,.31,.17),vec3(.5,.36,.13),crop),mix(step(.72,v)*.75,.7,crop)); vC=mix(base*mix(.8,.5,smoothstep(.1,.5,k.a)),tip*(.85+.4*v),smoothstep(0.,.85,y))*(.9+.2*gust*y);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},f.customProgramCacheKey=()=>"grass"+s;let _=new Ae(d,f);return _.frustumCulled=!1,_.receiveShadow=!0,_}var Vf=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}quad(t,e,i,s,r,o,a,l=0,c=1,h=0,d=1){let u=r%2*.25+(r>3?.5:0),f=r%4>1?0:.5,m=[[l,h],[c,h],[c,d],[l,d]],_=[t,e,i,s];for(let p of[0,1,2,0,2,3]){this.p.push(_[p].x,_[p].y,_[p].z);let g=o(_[p]);this.n.push(g.x,g.y,g.z),this.u.push(u+m[p][0]*.25,f+m[p][1]*.5),this.c.push(a,a,a)}}geo(){let t=new Te;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new se(i,s));return t}},zf=new Vn;function Hf(n,t,e,i,s){let r=new bs(n.map(h=>ie(...h))),o=new Ir(r,i,t,s),a=o.attributes.position,l=ie(),c=ie();for(let h=0;h<=i;h++){r.getPointAt(h/i,c);for(let d=0;d<=s;d++){let u=h*(s+1)+d;l.fromBufferAttribute(a,u).sub(c).multiplyScalar(ge(1,e/t,h/i)).add(c),a.setXYZ(u,l.x,l.y,l.z)}}return o}function Iw(n,t,e){let i=zi(t),s=new Vf,r=[],o=(l,c)=>l+i()*(c-l),a=e?5:10;if(n===0){let c=e?0:24;r.push(Ut(wi([[.34,-.4],[.24,.3],[.2,2],[.12,7],[.02,12.5-.3]],a),"#8a7058",{t:"pine",uv:[1,9]}));for(let h=0;h<c;h++){let d=h/(c-1),u=1.3+d*(12.5-2),f=(1-d)**.8*2.7+.45,m=Math.round((e?5:7.5)-d*3);for(let _=0;_<m;_++){let p=_/m*6.283+h*2.4+o(-.25,.25),g=f*o(.85,1.15),y=g*(e?.62:.46)+.12,b=ge(.32,-.25,d)+o(-.08,.08),M=ie(Math.cos(p),0,Math.sin(p)),A=ie(-M.z,0,M.x),E=ie(0,u,0),x=ie().copy(M).multiplyScalar(g*Math.cos(b)).add(ie(0,u-Math.sin(b)*g,0)),S=P=>ie(P.x,.9+(P.y-u)*.2,P.z).normalize(),v=y*.38,w=.5+d*.4+o(-.06,.1),C=(h+_)%4,I=(P,D)=>P.clone().addScaledVector(A,D*y).add(ie(0,-v,0));e?s.quad(I(E,1).setY(u),I(x,1),I(x,-1),I(E,-1).setY(u),C,S,w):(s.quad(I(E,1),I(x,1),x,E,C,S,w,0,1,0,.5),s.quad(E,x,I(x,-1),I(E,-1),C,S,w,0,1,.5,1))}}for(let h=0;h<3;h++){let d=h*1.05+t,u=ie(Math.cos(d),0,Math.sin(d)).multiplyScalar(e?3.1:2.5),f=ie(0,12.5+.5,0),m=ie(0,e?-.1:.6,0),_=e?1:.8;for(let p of[0,1]){let g=ie().copy(u).multiplyScalar(p?1:-1),y=[p?m:m.clone().add(g),p?m.clone().add(g):m,p?f.clone().add(g):f,p?f:f.clone().add(g)];s.quad(...y,4+(h+t)%4,b=>ie(b.x,1+(b.y-12.5/2)*.1,b.z).normalize(),_,p*.5,p*.5+.5)}}}if(n===1){let l=2.1+i()*.5;r.push(Ut(Mn(wi([[.55,-.4],[.34,.15],[.26,.9],[.23,l],[.2,l+.7],[.1,l+2.4]],e?7:14),.03,3),"#7d6f5c",{t:"oak",uv:[1.6,2.4]}));let c=[];for(let d=0;d<7;d++){let u=d*2.4+o(-.3,.3),f=.35+d/7*.9+o(-.1,.1),m=o(2.1,3),_=l-.3+d*.22,p=ie(Math.cos(u)*Math.cos(f),Math.sin(f),Math.sin(u)*Math.cos(f)),g=ie(0,_,0).addScaledVector(p,m*.5).add(ie(o(-.2,.2),.1,o(-.2,.2))),y=ie(0,_,0).addScaledVector(p,m).add(ie(0,.35,0));if(r.push(Ut(Hf([[0,_-.2,0],g.toArray(),y.toArray()],.12-d*.007,.012,e?3:7,e?3:6),"#7d6f5c",{t:"oak",uv:[2,.5]})),c.push([y,o(1.2,1.55)],[g.clone().addScaledVector(p,.5).add(ie(o(-.7,.7),.5,o(-.7,.7))),o(.9,1.25)]),!e)for(let b=0;b<2;b++){let M=y.clone().add(ie(o(-1,1),o(.1,.9),o(-1,1)));r.push(Ut(Hf([g.toArray(),g.clone().lerp(M,.5).add(ie(0,.12,0)).toArray(),M.toArray()],.034,.004,4,4),"#7d6f5c",{t:"oak",uv:[1,.5]}))}}c.push([ie(0,l+3.2,0),1.6]);let h=ie(0,l+1.6,0);for(let[d,u]of c)for(let f=0;f<(e?1:24);f++){let m=i()*2-1,_=i()*6.28,p=Math.sqrt(1-m*m),g=ie(Math.cos(_)*p,m*.75,Math.sin(_)*p).multiplyScalar(u*o(.35,.95)).add(d),y=(e?o(1.6,2):o(1,1.5))*.5;zf.set(o(-.75,.75),i()*6.28,o(-.9,.9),"YXZ");let b=ie(1,0,0).applyEuler(zf).multiplyScalar(y),M=ie(0,1,0).applyEuler(zf).multiplyScalar(y),A=g.distanceTo(h);s.quad(g.clone().sub(b).sub(M),g.clone().add(b).sub(M),g.clone().add(b).add(M),g.clone().sub(b).add(M),f%4,E=>ie().copy(E).sub(h).setY((E.y-h.y)*.9+1.1).normalize(),Zt(.3+A*.17+(g.y-l)*.06,.3,1))}}if(n===1&&e)for(let l=0;l<3;l++){let c=l*1.05+t,h=ie(Math.cos(c),0,Math.sin(c)).multiplyScalar(e?3.9:3.4),d=ie(0,1.5,0),u=ie(0,7.2,0),f=ie(0,3.4,0);s.quad(d.clone().sub(h),d.clone().add(h),u.clone().add(h),u.clone().sub(h),4+(l+t)%4,m=>ie().copy(m).sub(f).setY(m.y-f.y+1).normalize(),e?.95:.7)}if(n===2){let l=(c,h,d,u,f,m,_,p)=>{let g=c+Math.cos(u)*Math.sin(f)*m,y=h+Math.cos(f)*m,b=d+Math.sin(u)*Math.sin(f)*m;if(r.push(Ut(Hf([[c,h,d],[(c+g)/2+o(-.12,.12),(h+y)/2,(d+b)/2+o(-.12,.12)],[g,y,b]],_,p?_*.6:.008,e?3:6,e?5:9),"#837c70",{t:"oak",uv:[Math.max(.5,_*8),m*.6]})),p>(e?1:0))for(let M=0;M<3;M++)l(g,y-.03,b,u+o(-1.4,1.4)+M*2.1,f+o(.1,.6),m*o(.5,.72),_*.58,p-1)};l(0,-.3,0,1,.12,2.9,.22,3);for(let c=0;c<9;c++){let h=i()*6.28,d=o(2.6,4.6),u=ie(Math.cos(h)*o(.3,1.4),d,Math.sin(h)*o(.3,1.4)),f=ie(Math.cos(h*3),0,Math.sin(h*3)).multiplyScalar(.33),m=ie(0,.33,0);s.quad(u.clone().sub(f).sub(m),u.clone().add(f).sub(m),u.clone().add(f).add(m),u.clone().sub(f).add(m),c%4,()=>ie(0,1,0),.6)}}return{bark:Je(r),leaf:s.geo()}}function Pg(n,t){let e=ls(.9,.8),i=["fir","leaf","leaf"].map((v,w)=>{let C=new _n({map:Un[v],alphaTest:.33,alphaToCoverage:!0,side:Qe,vertexColors:!0,roughness:.85});return C.color.set(["#c6cfae","#cfc58e","#9d9a6a"][w]).multiplyScalar(w?1.9:1.8),C.onBeforeCompile=I=>{Object.assign(I.uniforms,{uT:Ee.time,uWind:Ee.wind}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 { vec4 o=instanceMatrix[3]; float q=position.y*.1; transformed.xz+=vec2(.07,.045)*uWind*sin(uT*1.3+o.x*.3+o.z*.2+position.y*.5)*q*2.+.025*uWind*sin(uT*3.4+position.zx*3.+o.x)*q; }`),I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { vec2 d=fwidth(vMapUv)*vec2(2048.,1024.); diffuseColor.a*=1.+clamp(log2(max(d.x,d.y)),0.,6.)*.14; }`).replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
        { float b=max(0.,dot(normalize(vViewPosition),-directionalLights[0].direction)); float sh=1.; outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.95,1.05,.4)*pow(b,3.)*.1*vColor.r; }
        #endif
        #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"leaf",C}),s=[0,1,2].map(v=>[0,1,2].map(w=>[!1,!0].map(C=>Iw(v,20+v*7+w,C)))),r=new Map,o=new Qt,a=new Ke,l=ie(0,1,0),c=Gf(),h=48,d=[];t.trees.forEach((v,w)=>{let C=`${Math.floor(v.x/h)},${Math.floor(v.z/h)},${v.type},${w%3}`;(r.get(C)??r.set(C,[]).get(C)).push(v)});for(let[v,w]of r){let[C,I,P,D]=v.split(",").map(Number),O=[[],[]];s[P][D].forEach((W,H)=>{for(let $ of["bark","leaf"]){let G=new Ar(W[$],$==="bark"?e:i[P],w.length);w.forEach((N,V)=>{let Y=N.s*(P===1?1.25:1);G.setMatrixAt(V,o.compose(ie(N.x,N.y,N.z),a.setFromAxisAngle(l,N.a),ie(Y,Y*(.9+Oe(V,3)*.25),Y))),$==="leaf"&&G.setColorAt(V,c.set("#fff").lerp(Gf(P===1?"#e8a24e":"#b8c8a8"),Oe(V+C,9)**3*.7).multiplyScalar(.78+Oe(V,5)*.4))}),G.castShadow=G.receiveShadow=!0,G.computeBoundingSphere(),G.visible=!!H,n.add(G),O[H].push(G)}}),d.push({x:(C+.5)*h,z:(I+.5)*h,set:O,on:1})}let u=ei.rocks,f=["rock01","rock04","rock06","rock11","rock13"].map((v,w)=>[ir(u,u.h[v+"_a"]),ir(u,u.h[v+"_b"]),w<3?"rockA":"rockB"]),m=Object.fromEntries(["rockA","rockB"].map(v=>[v,new _n({map:Un[v],normalMap:Un[v+"_n"],roughness:.9,color:v==="rockA"?"#b9bcc0":"#d5d3cc"})])),_=new Map;t.rocks.forEach((v,w)=>{let C=`${Math.floor(v.x/60)},${Math.floor(v.z/60)},${w%5}`;(_.get(C)??_.set(C,[]).get(C)).push(v)});for(let[v,w]of _){let[C,I,P]=v.split(",").map(Number),D=[0,1].map(O=>{let W=new Ar(f[P][O],m[f[P][2]],w.length);return w.forEach((H,$)=>W.setMatrixAt($,o.compose(ie(H.x,H.y,H.z),a.setFromEuler(new Vn(Oe($,2)*.3-.15,H.a,Oe($,4)*.3-.15)),ie(H.s,H.s*(.9+Oe($,7)*.5),H.s)))),W.castShadow=W.receiveShadow=!0,W.computeBoundingSphere(),W.visible=!!O,n.add(W),[W]});d.push({x:(C+.5)*60,z:(I+.5)*60,set:D,on:1})}let p=zi(5),g=[];for(let v=0;v<9e3&&g.length<2600;v++){let w=(p()*2-1)*330,C=p()<.5?110+p()*210:(p()*2-1)*320,I=C>110&&p()<.6?120+p()*200:vi(C)+(p()<.5?-1:1)*(14+p()*9),P=t.height(I,C);P>-.45&&P<.3&&t.roadDist(I,C)>3&&g.push([I,P,C])}let y=[];for(let v=0;v<16;v++){let w=p()*6.28,C=p()*.4,I=1.1+p()*.9,P=p()*.3,D=new xn(.022,I,1,3).translate(0,I/2,0),O=D.attributes.position;for(let W=0;W<O.count;W++){let H=O.getY(W)/I;O.setX(W,O.getX(W)*(1-H*.8)),O.setZ(W,H*H*P)}D.computeVertexNormals(),y.push(Ut(D.rotateY(w).translate(Math.cos(w)*C,0,Math.sin(w)*C),["#6f6e3c","#8a7f48","#9b8c58"][v%3])),v%5===0&&y.push(Ut(Ps([Math.cos(w)*C,0,Math.sin(w)*C],[Math.cos(w)*C,I+.1,Math.sin(w)*C],.005,.004,4),"#8a7f48"),Ut(ze(.018,.018,.15,6),"#3d2817",{p:[Math.cos(w)*C,I+.1,Math.sin(w)*C]}))}let b=ls(.9,.3);b.side=Qe;let M=new Ar(Je(y),b,g.length);g.forEach(([v,w,C],I)=>M.setMatrixAt(I,o.compose(ie(v,w,C),a.setFromAxisAngle(l,I),ie(1,.7+Oe(I)*.6,1)))),M.frustumCulled=!1,n.add(M);let A=Je([...Array.from({length:6},(v,w)=>Ut(oe(.05,.005,.3),"#4d6a34",{q:[-.7,0,0],p:[0,.1,.12]}).rotateY(w*1.05)),...Array.from({length:4},(v,w)=>[Ut(Ps([0,0,0],[Math.cos(w*1.6)*.1,.42,Math.sin(w*1.6)*.1],.006),"#587a3c"),Ut(wi([[.005,.05],[.03,.03],[.045,-.03]],8),"#e0c65a",{r:.6,g:.12,p:[Math.cos(w*1.6)*.1,.42,Math.sin(w*1.6)*.1]})])]),E=ls(1,.3);return E.side=Qe,{herbs:t.herbs.map(v=>{let w=new Ae(A,E);return w.position.set(v.x,v.y,v.z),w.castShadow=!0,n.add(w),w}),near:(v,w,C)=>{for(let I of d){let P=Math.hypot(I.x-v,I.z-w),D=P<(I.on?C:C+8)?0:1;(D!==I.on||!I.ok)&&(I.on=D,I.ok=!0,I.set[0].forEach(O=>O.visible=!D),I.set[1].forEach(O=>O.visible=!!D))}}}}var cs=(n=0,t=0,e=0)=>new U(n,t,e),Xe=(...n)=>new zt(...n),cu={},Dt=(n,t,e={})=>(e.t===void 0&&!e.m&&!e.g&&(new zt(t).getHSL(cu),e={...e,t:cu.s>.2?"wood":"stone",k:cu.s>.2?1.1:.55},cu.s>.2&&(t=new zt(t).multiplyScalar(1.35))),Ut(n,t,e));function Lg(n,t){let e=ai+1,i=new wn({transparent:!0,depthWrite:!0,uniforms:{tDet:{value:Vr()},tH:{value:t},t:Ee.time,sunD:{value:cs(0,1,0)},sunC:{value:Xe()},sky:{value:Xe()},hor:{value:Xe()},wet:Ee.wet},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform sampler2D tDet,tH; uniform float t,wet; uniform vec3 sunD,sunC,sky,hor; void main(){ float d=-texture2D(tH,(w.xz+${on.toFixed(1)}+${(yi/2).toFixed(3)})/${(yi*e).toFixed(3)}).r; if(d<-.06) discard;
      vec2 f=vec2(.02,.16)*t; vec3 a=texture2D(tDet,w.xz*.07-f*.12).rgb+texture2D(tDet,w.zx*.16+f.yx*.1).rgb+texture2D(tDet,w.xz*.45-f*.35).rgb*(.6+wet*2.); vec2 g=(a.rg-vec2(1.3+wet))*.5; vec3 v=normalize(cameraPosition-w); float ds=length(cameraPosition-w); vec3 n=normalize(vec3(g.x,1.5+ds*.02,g.y));
      float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); vec3 s=mix(hor,sky,pow(clamp(r.y,0.,1.),.5)); vec3 deep=mix(vec3(.075,.07,.035),vec3(.012,.026,.024),smoothstep(0.,1.6,d))*(hor*.8+.04); vec3 c=mix(deep,s,fr)+sunC*pow(max(dot(r,sunD),0.),420.)*5.+sunC*pow(max(dot(r,sunD),0.),40.)*.08;
      float foam=smoothstep(.16,0.,d+(a.b-1.)*.1)*.25; c=mix(c,hor*.9,foam); gl_FragColor=vec4(c,smoothstep(-.05,.5,d)*.45+.5*smoothstep(.1,1.2,d)+fr*.3); }`}),s=new Ae(new xn(on*2,on*2,1,1).rotateX(-Math.PI/2),i);return n.add(s),s.renderOrder=1,s}var Ml=(n,t,e,i,s=.5,r="#837c70")=>{let o=zi(i*1e4|0),a=[],l=.36,c=Math.round(t/l);for(let h=0;h<c;h++){let d=-n/2;for(;d<n/2-.05;){let u=Math.min(n/2-d,.45+o()*.5);(h<c*(1-s)||Math.sin(d*1.3+i*20)*.5+.5>(h/c-(1-s))/s-.15*o())&&a.push(Dt(Mn(new Pn(u-.025,l-.02,e*(.94+o()*.1),2,1,2),.014,4),Xe(r).multiplyScalar(.78+o()*.36),{p:[d+u/2,h*l+l/2,(o()-.5)*.05]})),d+=u}}return a};function Pw(n,t,e,i,s,r){let l=[],d=(_,p,g,y)=>{let b=p/26,M=(b-.5)*n,A=Math.min(b,1-b)*26,E=-.14*Math.sin(b*Math.PI)-.05*Math.sin(b*9+s*20),x=g*(t/2+.75),S=e+i+.42-g*(i+.42+.75*.55)+.1*Math.sin(g*Math.PI)*1.2+E*(1-g*.6),v=.035*Nn(M*2.1+s*90,x*2.3+_*7)+(g>.97?.05*Nn(M*5,s*50):0),w=y?0:.36*(.7+.3*g);return[M+(A<1?(y?1:0)*.05*Math.sign(.5-b):0),S+v-w,_*(x-(y?0:.1))]};for(let _ of[-1,1]){let p=[],g=[],y=(v,w,C,I,P)=>{let D=[v,w,C,I],O=_>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let W of O)p.push(...D[W]),g.push(...P[W])},b=n/26*.55,M=Math.hypot(i,t/2+.75)*.55;for(let v=0;v<26;v++){for(let w=0;w<9;w++){let C=w/9,I=(w+1)/9;y(d(_,v,C,1),d(_,v,I,1),d(_,v+1,I,1),d(_,v+1,C,1),[[v*b,-C*M],[v*b,-I*M],[(v+1)*b,-I*M],[(v+1)*b,-C*M]]),y(d(_,v+1,C,0),d(_,v+1,I,0),d(_,v,I,0),d(_,v,C,0),[[(v+1)*b,C*M],[(v+1)*b,I*M],[v*b,I*M],[v*b,C*M]])}y(d(_,v,1,1),d(_,v,1,0),d(_,v+1,1,0),d(_,v+1,1,1),[[v*b,0],[v*b,-.2],[(v+1)*b,-.2],[(v+1)*b,0]])}for(let v of[0,26])for(let w=0;w<9;w++){let C=w/9,I=(w+1)/9,P=[d(_,v,C,1),d(_,v,C,0),d(_,v,I,0),d(_,v,I,1)],D=[[C*M,0],[C*M,-.2],[I*M,-.2],[I*M,0]];v?y(P[3],P[2],P[1],P[0],[D[3],D[2],D[1],D[0]]):y(...P,D)}let A=new Te;A.setAttribute("position",new se(p,3)),A.setAttribute("uv",new se(g,2));let E=new Map,x=new Float32Array(p.length);A.computeVertexNormals();let S=A.attributes.normal;for(let v=0;v<S.count;v++){let w=[0,1,2].map(I=>Math.round(p[v*3+I]*200)).join();(E.get(w)??E.set(w,cs()).get(w)).add(cs(S.getX(v),S.getY(v),S.getZ(v)))}for(let v=0;v<S.count;v++){let w=E.get([0,1,2].map(P=>Math.round(p[v*3+P]*200)).join()),C=cs(S.getX(v),S.getY(v),S.getZ(v)),I=w.clone().normalize();(C.dot(I)>.8?I:C).toArray(x,v*3)}A.setAttribute("normal",new ae(x,3)),l.push(Ut(A,r,{t:"thatch",uv:[1,1]}))}let u=[];for(let _=0;_<9;_++){let p=(_/8-.5)*2.5;u.push([Math.sin(p)*.62,Math.cos(p)*.5-.28])}let f=new xn(1,1,26,8),m=f.attributes.position;for(let _=0;_<=8;_++)for(let p=0;p<=26;p++){let g=p/26,y=_*27+p;m.setXYZ(y,(g-.5)*(n+.06),e+i+.38+u[_][1]-.14*Math.sin(g*Math.PI)-.05*Math.sin(g*9+s*20)+.02*Nn(g*30,_),-u[_][0])}f.computeVertexNormals(),l.push(Ut(f,new zt(r).multiplyScalar(.72),{t:"thatch",uv:[n*.5,.8]}));for(let _ of[-1,1])for(let p=0;p<12;p++){let g=(p/12-.5)*n,y=e+i+.2-.14*Math.sin((p+.5)/12*Math.PI);l.push(Dt(Ps([g,y+.1,_*.42],[g+n/12,y-.1,_*.6],.016,.016,4),"#57432d"),Dt(Ps([g,y-.1,_*.6],[g+n/12,y+.1,_*.42],.016,.016,4),"#57432d"))}return l}function Lw(n){let{w:t,d:e,h:i}=n,s=zi(n.seed*1e5|0),r=[],o="#3e2c1e",a=["#b5a482","#a8977a","#bcae92"][s()*3|0],l=2.5,c=["#7c6a43","#6f6142","#86734b"][s()*3|0];r.push(Ml(t+.15,.8,e+.15,n.seed+.1,0).map(h=>h),Dt(oe(t,i,e),a,{p:[0,i/2+.1,0],t:"plaster",k:.5}));for(let h of[-1,1])for(let d of[-1,1])r.push(Dt(oe(.2,i,.2),o,{p:[h*t/2,i/2+.1,d*e/2]}));for(let h of[-1,1]){for(let d of[.85,1.9,i])r.push(Dt(oe(t+.2,.15,.12),o,{p:[0,d,h*(e/2+.02)]}));for(let d=-t/2+1.4;d<t/2-.5;d+=1.5)r.push(Dt(oe(.14,i,.1),o,{p:[d,i/2,h*(e/2+.02)]})),s()<.5&&r.push(Dt(oe(.1,1.5,.08),o,{q:[0,0,.7],p:[d+.75,i-.6,h*(e/2+.02)]}))}for(let h of[-1,1]){for(let u of[.85,1.9,i])r.push(Dt(oe(.12,.15,e+.2),o,{p:[h*(t/2+.02),u,0]}));let d=new ws;d.moveTo(-e/2,0),d.lineTo(0,l),d.lineTo(e/2,0),r.push(Dt(new qs(d,{depth:.1,bevelEnabled:!1}).rotateY(Math.PI/2),a,{p:[h*t/2-.05,i+.1,0],t:"plaster",k:.5})),r.push(Dt(oe(.1,l,.14),o,{p:[h*(t/2+.03),i+l/2,0]}))}r.push(...Pw(t+1.3,e,i,l,n.seed,c)),r.push(Dt(oe(1,1.9,.1),"#4b3321",{p:[t*.18,1.05,e/2+.06]}),Dt(sr(.035,1),"#555",{m:.8,r:.5,p:[t*.18+.35,1.05,e/2+.14]}));for(let[h,d]of[[-t*.25,1],[-t*.25,-1],[t*.25,-1]]){r.push(Dt(oe(.8,.7,.05),"#e8a048",{g:1.9,p:[h,1.55,d*(e/2+.03)],r:.5}),Dt(oe(.05,.7,.08),o,{p:[h,1.55,d*(e/2+.05)]}),Dt(oe(.8,.05,.08),o,{p:[h,1.55,d*(e/2+.05)]}));for(let u of[-1,1])r.push(Dt(oe(.38,.75,.04),"#5a4a35",{p:[h+u*.62,1.55,d*(e/2+.1)]}))}return r.push(Ml(.9,i+l+1,.8,n.seed+.3,0,"#7d7468").map(h=>h.translate(t/2+.3,0,-e*.15))),r}var Dw={house:Lw,wall:n=>Ml(n.w,n.h,n.d,n.seed,.65),tower:n=>[0,1,2,3].map(t=>Ml(n.w,n.h,.8,n.seed+t*.13,.4).map(e=>e.translate(0,0,n.d/2-.4).rotateY(t*Math.PI/2))),stone:n=>[Dt(Mn(new Pn(n.w,n.h+1,n.d,4,8,3),.1,1.4),"#6f6c66",{q:[Oe(n.x)*.2-.1,0,Oe(n.z)*.2-.1],p:[0,n.h/2-.3,0]})],tent:n=>{let t=[],e=["#6b5f47","#5d5644","#74634a"][n.seed*3|0];for(let i of[-1,1])t.push(Dt(Mn(new Pn(.05,2.75,n.d,1,6,8),.04,2),e,{q:[0,0,i*.64],p:[i*.82,n.h/2,0],t:"canvas",k:1.4}));for(let i of[-1,1])t.push(Dt(Ps([-.1,0,i*n.d/2],[.05,n.h+.35,i*n.d/2],.045),"#4a3524"));return t.push(Dt(Ps([0,n.h+.05,-n.d/2-.2],[0,n.h+.05,n.d/2+.2],.04),"#4a3524"),Dt(oe(1,.18,2),"#7a6a4c",{t:"canvas",k:2,p:[.2,.12,0]})),t}},Nw=()=>Dt(wi([[0,.62],[.1,.6],[.2,.54],[.26,.36],[.3,.12],[.4,-.12],[.5,-.24],[.48,-.26],[.36,-.1],[.25,.12],[.2,.4],[0,.5]],30),"#8d6a35",{r:.36,m:.95});function Dg(n,t){let e=ls(.33,.85),i=(v,w=0,C=0,I=0,P=0)=>{let D=new Ae(v,e);return D.position.set(w,C,I),D.rotation.y=P,D.castShadow=D.receiveShadow=!0,n.add(D),D};for(let v of t.boxes)i(Je(Dw[v.type](v)),v.x,v.y-.15,v.z,v.rot);let s=t.bells.map(v=>{let w=[];for(let I of[-1,1])for(let P of[-1,1]){w.push(Dt(Mn(new Pn(.75,1,.75,2,2,2),.03,4),"#7f786c",{p:[I*1.5,.4,P*1.5]}),Dt(oe(.26,4.4,.26),"#4b3523",{p:[I*1.5,2.9,P*1.5]}));for(let D of[0,1])w.push(Dt(oe(.12,1.3,.12),"#4b3523",{q:D?[P*.8,0,0]:[0,0,-I*.8],p:D?[I*1.5,4.6,P*1.05]:[I*1.05,4.6,P*1.5]}))}for(let I of[-1,1])w.push(Dt(oe(3.5,.24,.22),"#4b3523",{p:[0,5.05,I*1.5]}),Dt(oe(.22,.24,3.5),"#4b3523",{p:[I*1.5,5.05,0]}));w.push(Dt(oe(3.3,.3,.3),"#3f2c1d",{p:[0,4.7,0]}));for(let I=0;I<6;I++){let P=2.5-I*.42,D=new Zn((P-.36)*1.414,P*1.414,.42,4,1).rotateY(Math.PI/4);w.push(Dt(Mn(D,.02,5),Xe("#54483a").multiplyScalar(.85+I%2*.2),{p:[0,5.35+I*.36,0]}))}return w.push(Dt(ze(.02,.04,.9,6),"#6a6a66",{m:.9,r:.4,p:[0,7.7,0]})),i(Je(w),v.x,v.y,v.z),i(Uw.bell??=Nw(),v.x,v.y+3.9,v.z)}),r=[],o=(v,w,C,I=0,P=null)=>r.push(v.rotateY(I).translate(w,P??t.height(w,C),C)),a=ir(ei.rocks,ei.rocks.h.rrel01_a),l=new _n({map:Un.barrel,normalMap:Un.barrel_n,roughness:.75}),c=()=>Je([Dt(oe(.7,.6,.6),"#765a3a",{p:[0,.3,0]}),[-1,1].map(v=>Dt(oe(.74,.08,.64),"#5a4229",{p:[0,.3+v*.24,0]}))]),h=en("home"),d=en("quay"),u=en("bridge");for(let[v,w]of[[h,[[12,-3],[12.7,-3.6],[-8,11],[-12,7],[15,9]]],[d,[[7,3],[7.8,2],[3,-4],[14,4],[15,3]]],[u,[[6,5],[-4,7]]],[en("gloam"),[[12,1],[-10,4]]]])w.forEach(([C,I],P)=>{if(P%2){let D=new Ae(a,l);D.position.set(v.x+C,t.height(v.x+C,v.z+I),v.z+I),D.rotation.y=P,D.castShadow=D.receiveShadow=!0,n.add(D)}else o(c(),v.x+C,v.z+I,P)});let f=Je([...Ml(.8,.8,.3,.4,0).slice(0,0),Dt(wi([[.75,0],[.95,0],[.95,.8],[.72,.8],[.72,.1]],16),"#7d766a"),[-1,1].map(v=>Dt(oe(.12,2.2,.12),"#4b3523",{p:[v*.85,1.1,0]})),Dt(ze(.07,.07,1.8,8).rotateZ(1.57),"#4b3523",{p:[0,1.7,0]}),[-1,1].map(v=>Dt(oe(2.3,.07,1),"#5a4a38",{q:[v*.7,0,0],p:[0,2.4,v*.35]}))]);o(f,h.x-9,h.z-13);let m=Je([Dt(ze(.25,.3,.55,10),"#5a432c",{p:[0,.27,0]}),Dt(oe(.5,.16,.2),"#3c3d3f",{m:.9,r:.45,p:[0,.7,0]}),Dt(new Xs(.09,.3,8).rotateZ(-1.57),"#3c3d3f",{m:.9,r:.45,p:[.38,.72,0]})]);o(m,h.x-8.6,h.z+9.6,.6);for(let v=0;v<3;v++){let w=Je([Dt(oe(.14,2,.14),"#4b3523",{p:[0,1,0]}),Dt(oe(1,.12,.12),"#4b3523",{p:[0,1.5,0]}),Dt(Mn(wi([[0,.9],[.2,.95],[.24,1.3],[.17,1.6],[0,1.7]],12),.01,9),"#9a8352",{t:"canvas",k:3}),Dt(sr(.13,1),"#a08a58",{t:"canvas",k:3,p:[0,1.85,0]})]);o(w,h.x+19+v*1.9,h.z-11-v*1.3,1)}for(let v of[-1,1])o(Je([Dt(oe(2,.08,.5),"#6a4d31",{p:[0,.72,0]}),[-1,1].map(w=>Dt(oe(.1,.7,.4),"#4b3523",{p:[w*.8,.36,0]})),Dt(oe(2,.06,.28),"#6a4d31",{p:[0,.42,.6]}),[-1,1].map(w=>Dt(oe(.08,.42,.2),"#4b3523",{p:[w*.8,.21,.6]}))]),h.x+9,h.z-10.5+v*1.8,v>0?0:Math.PI);for(let[v,w,C]of[[-142,88,.3],[-258,-2,.1],[-196,126,.05]])for(let I=0;I<12;I++){let P=v+Math.cos(C)*(I*3.3-20)-Math.sin(C)*19,D=w-Math.sin(-C)*(I*3.3-20)-Math.cos(C)*19;t.roadDist(P,D)>3&&o(Je([Dt(oe(.12,1.2,.12),"#57432d",{p:[0,.55,0]}),[.4,.85].map(O=>Dt(oe(3.35,.1,.06),"#64503a",{p:[1.65,O,0],q:[0,0,Oe(I,O*9)*.04]}))]),P,D,-C)}let _=Gi,p=v=>4+1.5*Math.max(0,1-((v-_.x)/_.half)**2);for(let v=-14;v<14;v++){let w=_.x+(v+.5)*2,C=p(w),I=Math.atan2(p(w+1)-p(w-1),2);r.push(Dt(Mn(new Pn(2.08,.5,5.6,2,1,4),.012,5),Xe("#7c7569").multiplyScalar(.85+Oe(v+40)*.25),{q:[0,0,I],p:[w,C-.25,0]}));for(let P of[-1,1])Oe(v+50,P+3)>.18&&r.push(Dt(Mn(new Pn(2,.85,.42,2,2,1),.02,4),Xe("#857e72").multiplyScalar(.8+Oe(v,P+9)*.3),{q:[0,0,I],p:[w,C+.4,P*2.75]}))}for(let v of[-21,-7,7,21]){r.push(Dt(Mn(new Pn(2.6,9,5.8,3,8,4),.06,2),"#6f695e",{p:[_.x+v,p(_.x+v)-4.9,0]}));for(let w of[-1,1])r.push(Dt(Mn(new Zn(.2,1.5,6.4,4,4),.05,2),"#6a645a",{p:[_.x+v,p(_.x+v)-5,w*3.1]}))}for(let v of[-14,0,14]){let w=p(_.x+v)-6.2,C=new ws,I=P=>p(_.x+v+P)-w-.4;C.moveTo(-7,0),C.lineTo(-7,I(-7));for(let P of[-3.5,0,3.5,7])C.lineTo(P,I(P));C.lineTo(7,0),C.lineTo(5.5,0),C.absarc(0,0,5.5,0,Math.PI,!1),r.push(Dt(new qs(C,{depth:5.3,bevelEnabled:!1,curveSegments:20}).translate(0,0,-2.65),"#756f64",{p:[_.x+v,w,0],t:"stone",k:.5}));for(let P of[-1,1])for(let D=0;D<17;D++){let O=(D+.5)/17*Math.PI;r.push(Dt(Mn(new Pn(.62,.98,.3,2,2,1),.015,5),new zt("#857e72").multiplyScalar(.85+Oe(D,v+P)*.3),{q:[0,0,O],p:[_.x+v+Math.cos(O)*5.8,w+Math.sin(O)*5.8,P*2.68]}))}}let g=tr;for(let v=g.x0;v<g.x1;v+=.42)r.push(Dt(oe(.38,.08,g.w*2),Xe("#6b5a44").multiplyScalar(.8+Oe(v*9)*.35),{p:[v+.2,g.y-.04,g.z]}));for(let v=g.x0+1;v<g.x1;v+=4)for(let w of[-1,1])r.push(Dt(ze(.12,.14,4.6,7),"#43362a",{p:[v,g.y-1.6,g.z+w*g.w]}));let y=(v,w,C,I)=>{let P=[Dt(Ag([[-2.6,.5,.1,.2,2],[-1.8,.25,.65,.35,2.6],[0,.15,.85,.4,2.8],[1.8,.28,.6,.38,2.5],[2.8,.7,.06,.2,2]],24,16),"#57432f"),Dt(oe(3.6,.05,1.1),"#2e231a",{p:[0,.52,0]}),[-1,.2,1.2].map(D=>Dt(oe(.25,.06,1.4),"#6d573c",{p:[D,.6,0]}))];I&&P.push(Dt(ze(.05,.07,5,8),"#4b3a28",{p:[.3,2.8,0]}),Dt(Mn(new xn(2.6,2.7,8,8),.05,1.5),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.12]}),Dt(Mn(new xn(2.6,2.7,8,8),.05,1.5).rotateY(Math.PI),"#9c8d6c",{t:"canvas",k:1,p:[.3,3.6,.1]})),r.push(Je(P).rotateY(C).translate(v,-.15,w))};y(66,242.5,.1,!0),y(60,234,-.15),y(74,236,1.5,!0);for(let v of t.fires)r.push(Je([...Array.from({length:9},(w,C)=>Dt(Mn(sr(.16,1),.03,9),"#6a645b",{p:[Math.cos(C*.7)*.55,.06,Math.sin(C*.7)*.55]})),...Array.from({length:5},(w,C)=>Dt(Ps([Math.cos(C*1.25)*.42,.05,Math.sin(C*1.25)*.42],[Math.cos(C*1.25+2.6)*.1,.42,Math.sin(C*1.25+2.6)*.1],.055),"#2b1d13"))]).translate(v.x,v.y,v.z));i(Je(r));let b=Je([Dt(oe(.9,.42,.5),"#5d4128",{p:[0,.21,0]}),[-.36,0,.36].map(v=>Dt(oe(.07,.44,.53),"#4b4c4e",{m:.9,r:.5,p:[v,.22,0]}))]),M=Je([Dt(ze(.26,.26,.9,14,!1).rotateZ(1.57).scale(1,.55,1),"#6a4a2e"),[-.36,0,.36].map(v=>Dt(ze(.27,.27,.07,14).rotateZ(1.57).scale(1,.55,1),"#4b4c4e",{m:.9,r:.5,p:[v,0,0]}))]).translate(0,0,.25),A=t.chests.map(v=>{i(b,v.x,v.y,v.z,v.id);let w=i(M,v.x,v.y+.42,v.z,v.id);return w.translateZ(-.25),w}),E=new xn(.95,2.3,8,14),x=new _n({map:Ow(),side:Qe,roughness:.9});x.onBeforeCompile=v=>{v.uniforms.uT=Ee.time,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=(1.15-position.y)/2.3; transformed.z+=sin(uT*2.2+position.y*2.4+modelMatrix[3].x)*.13*q; transformed.x+=sin(uT*1.3+position.y*1.5)*.05*q;`)};let S=[];for(let[v,w]of[["home",[[3,-9],[14,-12],[22,2]]],["quay",[[14,-3]]],["gloam",[[4,-3]]],["shard",[[4,-3]]],["fen",[[4,-3]]]])for(let[C,I]of w){let P=en(v),D=P.x+C,O=P.z+I,W=t.height(D,O),H=new mi;H.position.set(D,W,O),H.add(Object.assign(new Ae(Fw.g??=Je([Dt(ze(.04,.05,4.6,8),"#4b3523",{p:[0,2.3,0]}),Dt(oe(1.2,.06,.06),"#4b3523",{p:[.5,4.3,0]})]),e),{castShadow:!0}));let $=new Ae(E,x);$.position.set(.52,3.1,.03),$.castShadow=!0,H.add($),H.rotation.y=C,n.add(H),S.push({id:v,g:H})}return{bells:s,chests:A,banners:S}}var Uw={},Fw={};function Ow(){let n=document.createElement("canvas");n.width=128,n.height=300;let t=n.getContext("2d");t.fillStyle="#21474a",t.fillRect(0,0,128,300),t.fillStyle="#b3772a",t.fillRect(0,0,8,300),t.fillRect(120,0,8,300),t.beginPath(),t.moveTo(52,78),t.bezierCurveTo(46,120,42,145,28,160),t.lineTo(100,160),t.bezierCurveTo(86,145,82,120,76,78),t.quadraticCurveTo(64,66,52,78),t.fill(),t.beginPath(),t.arc(64,168,8,0,7),t.fill(),t.fillRect(61,185,6,80),t.fillRect(46,198,36,6);let e=zi(4);for(let s=0;s<2600;s++)t.fillStyle=`rgba(0,0,0,${e()*.12})`,t.fillRect(e()*128,e()*300,2,1);let i=new Na(n);return i.colorSpace=fn,i.anisotropy=8,i}function Ng(n,t){let e={sunD:{value:cs(0,1,0)},sunC:{value:Xe()},top:{value:Xe()},hor:{value:Xe()},gl:{value:Xe()},night:Ee.night,t:Ee.time,cover:{value:.4},tDet:{value:Vr()}},i=new wn({side:Ln,depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sunD,sunC,top,hor,gl; uniform float night,t,cover; uniform sampler2D tDet;
      float cl(vec2 p){ return texture2D(tDet,p*.021).b*.62+texture2D(tDet,p*.06+.3).b*.26+texture2D(tDet,p*.17+.7).b*.12; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.), s=max(dot(r,sunD),0.); vec3 c=mix(hor,top,1.-exp(-y*3.4)); c+=gl*pow(s,5.)*.55*(1.-y*.6); c+=sunC*(smoothstep(.99955,.9998,s)*14.+pow(s,350.)*.7)*(1.-night);
        if(night>0.){ vec3 q=r*190.; vec3 i=floor(q); float h=fract(sin(dot(i,vec3(12.99,78.23,37.72)))*43758.5); float k=smoothstep(.42,0.,length(fract(q)-.5))*step(.9955,h); c+=vec3(.8,.88,1.)*k*night*smoothstep(.02,.25,r.y)*(1.+h); float m=max(dot(r,-sunD),0.); c+=vec3(.9,.95,1.)*(smoothstep(.9996,.9998,m)*2.2+pow(m,260.)*.16)*night; }
        if(r.y>.012){ vec2 p=r.xz/(r.y+.11)*2.3+vec2(t*.006,t*.002); float n=cl(p), a=smoothstep(.64-cover*.34,.86-cover*.26,n), f=smoothstep(.012,.2,r.y); float sh=cl(p+sunD.xz/(abs(sunD.y)+.3)*.22); float lit=clamp(.62+(n-sh)*4.2,0.,1.35); vec3 cc=mix(mix(hor,top,.45)*.62,hor*.55+sunC*.34,lit)*(1.-night*.35)*(1.-max(cover-.55,0.)*.5)+gl*pow(s,8.)*.9*(1.-a*.6); c=mix(c,cc,a*f*.93); }
        gl_FragColor=vec4(c,1.); }`}),s=new Ae(new qa(10,32,20),i);s.frustumCulled=!1,s.renderOrder=-10,n.add(s);let r=new ja("#fff",3),o=new Za("#fff","#665",1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let a=r.shadow.camera;a.left=a.bottom=-46,a.right=a.top=46,a.near=1,a.far=260,r.shadow.bias=-4e-4,r.shadow.normalBias=.05,n.add(r,r.target,o);let l=new Pa(new Te,new wn({transparent:!0,depthWrite:!1,uniforms:{c:{value:cs()},t:Ee.time,a:Ee.wet,k:e.hor},vertexShader:"attribute vec4 o; uniform vec3 c; uniform float t; void main(){ vec3 p=vec3(o.x,o.y-t*(.62+o.x*.1),o.z); p=fract(p-c/vec3(26.,18.,26.)+.5)-.5; p=c+p*vec3(26.,18.,26.); p.y-=o.w*.55; p.x+=o.w*.06; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float a; uniform vec3 k; void main(){ gl_FragColor=vec4(k*.9+.05,a*.3); }"}));{let g=new Float32Array(20800),y=zi(8);for(let b=0;b<2600;b++){let M=y(),A=y(),E=y();g.set([M,A,E,0,M,A,E,1],b*8)}l.geometry.setAttribute("o",new ae(g,4)),l.geometry.setAttribute("position",new ae(new Float32Array(2600*6),3))}l.frustumCulled=!1,l.renderOrder=5,n.add(l);let c={day:{top:Xe("#3d6a9e").multiplyScalar(.85),hor:Xe("#a9bccb").multiplyScalar(1.05),sun:Xe("#ffe9cc").multiplyScalar(4.6),gl:Xe("#ffe2b0").multiplyScalar(.5)},gold:{top:Xe("#33507d").multiplyScalar(.75),hor:Xe("#dfa873").multiplyScalar(.95),sun:Xe("#ffab5e").multiplyScalar(3.7),gl:Xe("#ff9a4a").multiplyScalar(1.3)},night:{top:Xe("#14233f").multiplyScalar(1.1),hor:Xe("#30445f").multiplyScalar(1.15),sun:Xe("#9db8e2").multiplyScalar(1.9),gl:Xe("#000")}},h={dir:cs(),col:Xe(),fog:Xe(),low:0,dens:.002,u:e,sun:r,hemi:o,dome:s,vis:1},d=Xe(),u=new No(t),f=new Ms,m=null,_=-99;return h.update=(p,g,y,b,M)=>{let A=(p-6)/12*Math.PI,E=Math.sin(A),x=le(.12,.5,E),S=le(-.16,.1,E);Ee.night.value=1-le(-.14,.08,E),h.dir.set(Math.cos(A),E*.92+.02,.46).normalize(),e.sunD.value.copy(h.dir);let v=Ee.wet.value,w=(G,N)=>N.copy(c.night[G]).lerp(d.copy(c.gold[G]).lerp(c.day[G],x),S);w("top",e.top.value),w("hor",e.hor.value),w("sun",e.sunC.value),w("gl",e.gl.value);let C=(G,N)=>G.lerp(d.setScalar(G.r*.3+G.g*.5+G.b*.2),N);C(e.top.value.multiplyScalar(1-v*.25).lerp(e.hor.value,v*.55),v*.6),C(e.hor.value.multiplyScalar(1-v*.3),v*.7),e.sunC.value.multiplyScalar(1-v*.85),e.gl.value.multiplyScalar(1-v);let I=Ee.night.value>.5;r.color.copy(e.sunC.value),r.intensity=I?le(.5,.9,Ee.night.value)*.8:le(-.06,.07,E)*.9;let P=I?cs(-h.dir.x,Math.max(.35,-h.dir.y),-h.dir.z).normalize():cs(h.dir.x,Math.max(.1,h.dir.y),h.dir.z).normalize(),D=92/2048,O=cs(g.x,g.y,g.z);O.x=Math.round(O.x/D)*D,O.z=Math.round(O.z/D)*D,r.target.position.copy(O),r.position.copy(O).addScaledVector(P,120),o.color.copy(e.top.value).lerp(e.hor.value,.5),o.groundColor.copy(e.hor.value).multiply(d.set("#8a7a58")).multiplyScalar(.55),o.intensity=2.7+Ee.night.value*1.2,h.col.copy(e.sunC.value).multiplyScalar(.32),h.fog.copy(e.hor.value).lerp(e.top.value,.22).multiplyScalar(.86-v*.3);let W=Math.exp(-(((p-6.8)/1.7)**2)),H=Math.min(1,M*.5),$={fen:[.0078,.055],gloam:[.0042,.018],shard:[.0026,0],moor:[.0024,.003],wend:[.0022,.006],hearth:[.0019,.003]}[b];if(h.dens+=($[0]*(1+v*1.2)-h.dens)*H,h.low+=($[1]*(1+W*2.5+Ee.night.value*.6)-h.low)*H,e.cover.value=.38+.2*Math.sin(Ee.time.value*.01)+v*.7,l.material.uniforms.c.value.copy(y),l.visible=v>.03,Math.abs(p-_)>.6){_=p,f.add(s);let G=u.fromScene(f,0,.1,50);n.add(s),m?.dispose(),m=G,n.environment=G.texture,n.environmentIntensity=.8}},h}var hu=class{constructor(t,e=900){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.l=new Float32Array(e),this.m=new Float32Array(e).fill(1),this.g=new Float32Array(e);let i=this.geo=new Te;i.setAttribute("position",new ae(this.p,3)),i.setAttribute("col",new ae(this.c,4)),i.setAttribute("sz",new ae(this.s,1)),this.h={value:800};let s=new La(i,new wn({transparent:!0,depthWrite:!1,uniforms:{h:this.h},vertexShader:"attribute vec4 col; attribute float sz; varying vec4 c; uniform float h; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=sz*h/max(.3,-p.z); }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.15,d)); }"}));s.frustumCulled=!1,s.renderOrder=4,t.add(s)}add(t,e,i,s,r,o,a,l,c,h=1,d=0){let u=this.i=(this.i+1)%this.n;this.p.set([t,e,i],u*3),this.v.set([s,r,o],u*3),this.c.set([...c,h],u*4),this.s[u]=a,this.l[u]=this.m[u]=l,this.g[u]=d}burst(t,e,i,s,r,o,a,l,c=1,h=9){for(let d=0;d<t;d++){let u=Math.random()*6.28,f=Math.random()*2-1,m=Math.sqrt(1-f*f),_=r*(.3+Math.random());this.add(e,i,s,Math.cos(u)*m*_,f*_+r*.3,Math.sin(u)*m*_,o*(.5+Math.random()),a*(.5+Math.random()*.8),l,c,h)}}step(t){for(let e=0;e<this.n;e++){if(this.l[e]<=0)continue;this.l[e]-=t;let i=e*3;this.v[i+1]-=this.g[e]*t;for(let s=0;s<3;s++)this.p[i+s]+=this.v[i+s]*t;this.c[e*4+3]*=1-t*1.2/this.m[e],this.l[e]<=0&&(this.s[e]=0)}for(let e of["position","col","sz"])this.geo.attributes[e].needsUpdate=!0}},Ug=()=>new wn({transparent:!0,depthWrite:!1,side:Qe,blending:nl,uniforms:{t:Ee.time,tDet:{value:Vr()}},vertexShader:"varying vec2 u; varying float k; void main(){ u=uv; k=modelMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float k; uniform float t; uniform sampler2D tDet; void main(){ float n=texture2D(tDet,vec2(u.x*.22+k,u.y*.16-t*.34)).b+texture2D(tDet,vec2(u.x*.5-k,u.y*.3-t*.6)).b*.5; vec2 p=vec2((u.x-.5)*2.,u.y); p.x+=(n-.75)*.9*u.y; float w=(1.-p.y)*.72*smoothstep(0.,.12,p.y); float f=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.,.3,p.y+n*.35); gl_FragColor=vec4(mix(vec3(2.6,.5,.06),vec3(4.5,2.4,.7),f*f)*f,1.); }"});var rr={r:.34,m:1},Ls={r:.55,m:.9},ke={steel:"#a9adb0",dark:"#4b4d50",wood:"#6a4a2e",leather:"#4a2f1d",ochre:"#b3772a",teal:"#21474a",linen:"#a89a7c",skin:"#b98a6c",bone:"#c9b99a"},kw,Bw=()=>kw??=ls(1.3,.42),Wf=new Map,qo=(n,t)=>(Wf.has(n)||Wf.set(n,t()),Wf.get(n)),Yo=(n,t)=>{let e=new Ae(n,Bw());return e.castShadow=e.receiveShadow=!0,t.add(e),e},Xf=(n,t,e,i=ke.steel,s=0)=>{let r=ze(t*.62,t,n,4);r.scale(1,1,.2),r.translate(0,e+n/2,0);let o=ze(0,t*.62,t*3.2,4);return o.scale(1,1,.2),o.translate(0,e+n+t*1.6,0),[Ut(r,i,{r:.26,m:1}),Ut(o,i,{r:.26,m:1})]},kg={sword:()=>[Xf(.72,.029,.07),Ut(Wi([[-.11,.085,0],[0,.06,0],[.11,.085,0]],.011),ke.dark,rr),Ut(ze(.014,.016,.15,8),ke.leather,{p:[0,-.02,0]}),Ut(wi([[0,-.016],[.017,-.011],[.023,0],[.017,.011],[0,.016]],14),ke.dark,{...rr,p:[0,-.108,0]})],longsword:()=>[Xf(.94,.029,.08),Ut(Wi([[-.14,.07,0],[0,.07,0],[.14,.07,0]],.011),ke.dark,rr),Ut(ze(.014,.017,.27,8),"#2c1f18",{p:[0,-.07,0]}),Ut(sr(.023,2),ke.dark,{...rr,p:[0,-.22,0]})],spear:()=>[Ut(ze(.014,.016,2.3,8),ke.wood,{p:[0,.35,0]}),Xf(.2,.034,1.5),Ut(ze(.02,.024,.14,8),ke.dark,{...rr,p:[0,1.46,0]}),Ut(ze(.024,.024,.05,8),ke.ochre,{p:[0,1.36,0]})],axe:()=>{let n=new ws;n.moveTo(0,.05),n.quadraticCurveTo(.1,.05,.17,.12),n.quadraticCurveTo(.2,-.02,.14,-.17),n.quadraticCurveTo(.09,-.06,0,-.05);let t=new qs(n,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1});return t.translate(.01,.58,-.006),[Ut(ze(.015,.018,.98,8),ke.wood,{p:[0,.17,0]}),Ut(t,"#8b8d8f",{r:.38,m:1}),Ut(oe(.05,.09,.045),ke.dark,{...Ls,p:[0,.58,0]})]},sickle:()=>[Ut(ze(.014,.018,.26,7),"#5b4b35",{p:[0,.02,0]}),Ut(Wi([[0,.14,0],[.03,.32,0],[.14,.46,0],[.27,.47,0],[.35,.4,0]],.013,18,4).scale(1,1,.5),"#7c7f78",{r:.45,m:.9})],lance:()=>[Ut(ze(.015,.018,2.4,7),"#5b4b35",{p:[0,.4,0]}),[-.055,0,.055].map(n=>Ut(Wi([[0,1.5,0],[n,1.62,0],[n*1.15,1.9,0]],.009,8,5),"#6f746c",Ls)),Ut(ze(.022,.022,.16,7),"#8d7b4f",{p:[0,1.46,0]})],maul:()=>[Ut(ze(.02,.025,1.25,8),"#4a3c2c",{p:[0,.25,0]}),Ut(Wi([[-.27,.62,0],[-.2,.84,0],[0,.93,0],[.2,.84,0],[.27,.62,0]],.035,18,6),"#3e4243",{r:.7,m:.8}),Ut(sr(.075,1),"#3e4243",{r:.7,m:.8,p:[0,.9,0]})],mast:()=>[Ut(Mn(ze(.09,.12,3,9),.02,5),"#4d4032",{p:[0,.8,0]}),Ut(Rg([[0,2.2],[.1,2.22],[.05,2.55],[.07,2.3],[0,2.7]],7),"#6a5a45"),[0,.35,.7].map(n=>Ut(new To(.115,.018,5,12),"#8a7a55",{q:[Math.PI/2],p:[0,1.5+n,0]})),[[.13,1.9],[-.12,2.1],[.1,1.4]].map(([n,t])=>Ut(new Xs(.04,.2,6),"#3b3d3d",{...Ls,q:[0,0,n>0?-1.57:1.57],p:[n*1.5,t,0]}))],bow:()=>[Ut(Wi([[0,.68,-.17],[0,.6,-.12],[0,.32,0],[0,0,.03],[0,-.32,0],[0,-.6,-.12],[0,-.68,-.17]],.013,28,6),"#7a5430",{r:.6}),Ut(ze(.018,.018,.14,8),ke.leather,{p:[0,0,.03]})],crossbow:()=>[Ut(oe(.045,.06,.72),ke.wood,{p:[0,0,.12]}),Ut(Wi([[-.36,.03,.28],[-.2,.03,.42],[0,.03,.45],[.2,.03,.42],[.36,.03,.28]],.014,20,6),ke.dark,rr),Ut(Wi([[-.06,0,.46],[-.05,-.02,.56],[.05,-.02,.56],[.06,0,.46]],.007),ke.dark,Ls),Ut(ze(.004,.004,.72,4),ke.linen,{q:[0,0,1.57],p:[0,.035,.27]})]},Fg=(n,t)=>[Ut(new Zn(t*.8,t+.006,n,10).scale(1,1,.42).translate(0,.085+n/2,0),"#33231a",{r:.6}),Ut(new Zn(t*.3,t*.86,.09,10).scale(1,1,.5).translate(0,.085+n+.02,0),ke.dark,rr),Ut(new Zn(t+.009,t+.01,.05,10).scale(1,1,.48).translate(0,.11,0),ke.dark,rr),Ut(new Zn(t+.009,t+.009,.018,10).scale(1,1,.48).translate(0,.28,0),ke.leather)],Yf={sword:()=>Fg(.78,.032),longsword:()=>Fg(1,.032)},Bg={longsword:-.17,spear:.38,axe:-.24,lance:.38,maul:-.26,mast:-.35},Og=(n,t)=>{let s=new xn(1,1,12,16),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=.5-r.getY(o),l=r.getX(o)*2,c=.28*(1-Math.max(0,(a-.3)/.7)**2.1)+.004,h=l*c;r.setXYZ(o,h,.32-a*.76+(1-a)**6*.025*(1-l*l),n-h*h*.95)}if(s.computeVertexNormals(),t){let o=s.index.array;for(let a=0;a<o.length;a+=3){let l=o[a];o[a]=o[a+1],o[a+1]=l}s.computeVertexNormals()}return s},qf=[-1,1].map(n=>Array.from({length:12},(t,e)=>{let i=e/11,s=n*.28*(1-Math.max(0,(i-.3)/.7)**2.1);return[s,.32-i*.76,.01-s*s*.95]})),zg={watch:()=>{let n=wi([[.02,.1],[.055,.085],[.07,0],[.11,-.075],[.115,-.085]],14).scale(1,1,.18).translate(0,.06,.014);return[Ut(Og(.02),ke.teal,{r:.7}),Ut(Og(-.002,!0),ke.wood,{r:.85}),qf.map(t=>Ut(Wi(t,.009,22,6),ke.dark,Ls)),Ut(Wi([qf[0][0],[0,.345,.01],qf[1][0]],.009),ke.dark,Ls),Ut(n,ke.ochre,{r:.5,m:.5}),Ut(oe(.022,.2,.006),ke.ochre,{p:[0,-.16,.022],r:.7}),Ut(oe(.07,.2,.012),ke.leather,{p:[0,0,-.03]})]},round:()=>[Ut(wi([[0,.05],[.1,.045],[.3,.01],[.32,-.01],[0,-.012]],22).rotateX(Math.PI/2),"#5a3a28",{r:.8}),Ut(sr(.07,2).scale(1,1,.7),ke.dark,{...Ls,p:[0,0,.05]}),Ut(new To(.31,.012,5,26),ke.dark,Ls)]},Hg=[[[.14,.5,-.02],[-.05,.55,-.85]],[[.46,.2,-.12],[.75,.55,-.4]],[[-.28,.22,.12],[-.8,.5,-.35]],[[.3,.02,-.16],[-.08,.04,1]]],Gg=[[[.05,.1,.52],[0,.3,1]],[[.1,.1,.55],[.25,.05,1]],[[.05,.1,.55],[-.25,.05,1]],[[.04,.1,.68],[0,.04,1]]],$f=[[[-.05,-.28,.42],[-.1,-.65,.8]],[[-.3,-.02,.34],[-.95,-.15,.35]],[[.45,-.02,.26],[.95,-.15,.35]],[[.04,.08,.66],[0,.02,1]]],Vg=[[[.26,.42,.34],[-1,.12,.15]],[[.32,0,.4],[.12,1,.12]],[[-.24,.02,.42],[-.1,1,.12]],[[.2,-.1,.4],[-.55,-.7,.45]]],Wg=[[.25,-.14,.32],[-.12,.8,.62]],Xg=[[.22,-.2,.22],[-.1,.3,1]],uu=()=>Je([Ut(ze(.005,.005,.74,5),"#8a6f48").rotateX(Math.PI/2).translate(0,0,.37),Ut(new Xs(.012,.05,5),ke.dark,Ls).rotateX(Math.PI/2).translate(0,0,.76),[0,2.1,4.2].map(n=>Ut(oe(.002,.03,.11),"#d8cfbd").translate(0,.018,.07).rotateZ(n))]);var xe=(n=0,t=0,e=0)=>new U(n,t,e),$o=xe(0,1,0),jo=xe(0,0,1),hs=xe(1,0,0),hi="#4a3020",ti="#2b1d14",Zo="#c0b292",li="#b4b7ba",wl="#8e9194",ci=(n,t=ti)=>[["hose",n],["boots",t],["boots_cuff",t]],du=(n,t=hi)=>[["hose",n],["shoes",t]],Yr=[["belt",ti],["belt_buckle","#a58a52"],["pouch",hi]],Ei=[["belt_wide",ti],["belt_wide_buckle","#a58a52"],["pouch",hi]],zw=n=>[["gambeson",n],["gambeson_skirt",n]],bl=(n,t)=>[["neck",n],["shirt",n,1],["tunic",t],["tunic_skirt",t]],fu=n=>[["neck",n],["gambeson",n,1],["mail",wl],["mail_skirt",wl]],Jo=n=>[["neck","#8a7d62"],["gambeson","#6c6049",1],["mail",wl,1],["surcoat",n],["surcoat_skirt",n]],Ko="#2f5f61",Zf="#aab596",Jf={you0:{head:["male_adult_01"],wear:[...zw("#8f7c58"),...ci("#3b352c"),...Yr,["bracer",hi]],cloak:"#2f4a46"},you1:{head:["male_adult_01"],wear:[...Jo(Ko),...ci("#3b352c"),...Ei,["bracer",hi]],cloak:"#2f4a46"},you2:{head:["male_adult_01"],wear:[...Jo(Ko),["plates","#5b2f22"],["pauldron",li],["vambrace",li],["elbow",li],["greaves",li],...ci("#3b352c"),...Ei],cloak:"#2f4a46"},watchman:{head:["male_adult_11","male_adult_13","sports_male_02","male_adult_06"],wear:[...Jo(Ko),["plates","#22393a"],["pauldron",li],...ci("#3d372d"),...Ei,["gloves",hi],["coif",wl],["kettle",li]],cap:1},swordsman:{head:["sports_male_01","male_adult_02","male_adult_13","male_adult_11"],wear:[...Jo(Ko),["vambrace",li],...ci("#3d372d"),...Ei,["gloves",hi],["coif",wl],["nasal",li]],cap:1},captain:{head:["female_adult_02"],f:1,wear:[...fu("#4b463c"),["cuirass","#9da1a4"],["pauldron",li],["vambrace",li],["elbow",li],["greaves",li],...ci("#26292a"),...Ei,["gloves",hi]],cloak:"#7d4f1c"},wat:{head:["male_adult_06"],wear:[...Jo(Ko),...ci("#3d372d"),...Ei,["bracer",hi]]},dunstan:{head:["male_adult_02"],wear:[...fu("#6b5c40"),["vambrace",li],...ci("#3b3329"),...Ei]},ines:{head:["female_adult_04"],f:1,wear:[...Jo(Ko),["bracer",hi],...ci("#332f28"),...Ei]},folk:{head:["male_adult_03","male_adult_06","male_adult_02"],wear:[...bl(Zo,"#8a7450"),...du("#5a4e3c"),...Yr]},folk2:{head:["female_adult_07","female_adult_01"],f:1,wear:[["neck",Zo],["shirt",Zo,1],["gown","#7a5244"],["gown_skirt","#7a5244"],["shoes",hi],...Yr,["cap","#b3a78c"]],cap:1},folk3:{head:["male_adult_13","male_adult_03"],wear:[...bl("#b0a382","#66704e"),...du("#40382d"),...Yr,["straw","#a98d52"]],cap:1},smith:{head:["business_male_07"],tint:"#d2c6ba",fat:1.12,wear:[["neck","#a89c80"],["shirt","#8d8068"],["shirt_skirt","#8d8068"],...du("#3a332a"),...Yr,["apron","#3d281a"],["apron_skirt","#3d281a"]]},elder:{head:["female_adult_01"],f:1,tint:"#efe3da",wear:[["neck",Zo],["shirt",Zo,1],["gown","#7d4338"],["gown_skirt","#7d4338"],["shoes",ti],...Yr,["hood","#8f826c"]],cap:1},trader:{head:["male_adult_05"],fat:1.1,wear:[...bl(Zo,"#43607f"),...ci("#40382e"),...Ei,["mantle","#36506e"]]},cutthroat:{head:["delivery_male_01","male_adult_05","sports_male_02"],wear:[...bl("#7d6f55","#68523a"),["bracer",ti],...du("#332c25",ti),...Ei,["hood","#4f3f30"]],cap:1},deserter:{head:["male_adult_13","sports_male_01","delivery_male_01"],wear:[...fu("#54493a"),["bracer",ti],...ci("#332e28"),...Ei,["coif","#77756e"],["kettle","#85827a"]],cap:1},poacher:{head:["male_adult_11","male_adult_02"],wear:[...bl("#776b4c","#566138"),["bracer",hi],...ci("#383023",hi),...Yr,["hood","#4a5531"]],cap:1},annick:{head:["female_adult_15"],f:1,wear:[...fu("#4e2a20"),["plates","#4a1d17"],["pauldron","#8a8782"],["vambrace","#8a8782"],...ci("#2a2320"),...Ei,["gloves",ti]],cloak:"#48201a"},scout:{head:["sports_male_02"],tint:Zf,wear:[["shirt","#736a46"],["hose_full","#3e3a29"],["shoes","#3a3320"],["rushes","#8d8152"],["rushcape","#85794c"],["belt",ti],["reedmask","#9a8c58"],["reedband",ti]],cap:1},gleaner:{head:["male_adult_13"],tint:Zf,wear:[["shirt","#645a42",1],["tunic","#57513a"],["hose_full","#36322a"],["shoes","#33301f"],["rushes","#756b45"],["rushcape","#6d6442"],["belt_wide",ti],["reedmask","#82764b"],["reedband",ti]],cap:1},lancer:{head:["sports_male_01"],tint:Zf,wear:[["gambeson","#39402f"],["gambeson_skirt","#39402f"],["hose","#33322a"],["boots","#2c2b20"],["bracer","#34402f"],["rushcape","#6d6442"],["belt_wide",ti],["reedmask","#82764b"],["reedband","#34402f"]],cap:1},shellback:{head:["business_male_07"],tint:"#8c9884",fat:1.18,wear:[["gambeson","#2b3138"],["gambeson_skirt","#2b3138"],["hose","#2c2d2a"],["boots","#1f2120"],["shells","#4c5a68"],["shellhelm","#4c5a68"],["vambrace","#4f5a5c"],["greaves","#4f5a5c"],["belt_wide",ti]],cap:1},hulk:{head:["business_male_07"],tint:"#23281f",fat:1.32,wear:[["shirt","#3d3a30"],["hose_full","#35332d"],["boots","#27251f"],["rushes","#5f573a"],["rushcape","#5a5338"],["belt_wide",ti],["bracer","#2e2b22"],["gloves","#3a382d"],["shells","#57564a"],["reedmask","#5f573a"]],cap:1}},Hw={"Wat Pellow":"wat","Ines Carrow":"ines","Dunstan Hale":"dunstan"},Ne,xu,Qo,Zg,$r,ta=new Map,Kf=new Map;function Jg(){let n=ei.sports_male_01.h.bones;Ne=new Wo(n),xu=Mg(Ne);let t=Ne.ix,e=new Wr(Ne),i=xe(),s=(r,o)=>(lu(e,r,o,1,i),e.wp[0].copy(i),e.wq[0].copy(e.lq[0]),e.fk(0),e.wp[t.LFoot].z-e.wp[0].z);Qo={};for(let[r,o]of Object.entries({walk:"m_walk_neutral",run:"m_run_neutral",sprint:"m_run_fast_01",slow:"m_walk_slow_01",fwalk:"f_walk_neutral",frun:"f_run_neutral"})){let a=xu[o],l=-9,c=0;for(let h=0;h<40;h++){let d=s(a,h/40);d>l&&(l=d,c=h/40)}Qo[r]={c:a,off:c,len:a.t[(a.n-1)*3+2]-a.t[2]}}Zg=["R","L"].map(r=>{let o=t[r+"Hand"],a=Ne.wp,l=Ne.wq[o].clone().invert(),c=a[t[r+"Finger2"]].clone().sub(a[o]).normalize(),h=a[t[r+"Finger1"]].clone().sub(a[t[r+"Finger4"]]),d=xe();h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(h,c).multiplyScalar(r==="R"?-1:1);let u=xe().crossVectors(c,d).normalize(),f=new Ke().setFromRotationMatrix(new Qt().makeBasis(xe().crossVectors(h,c),h,c)),m=c.clone().multiplyScalar(.085).addScaledVector(d,.028).applyQuaternion(l);return{h:o,inv:f.premultiply(l).invert(),off:m,fingers:[1,2,3,4].flatMap(_=>["","1","2"].map((p,g)=>{let y=t[r+"Finger"+_+p];return{i:y,a:u.clone().applyQuaternion(Ne.wq[y].clone().invert()),g:[1.05,1.35,.75][g],r:[.22,.3,.2][g]}})),thumb:["0","01","02"].map((_,p)=>{let g=t[r+"Finger"+_];return{i:g,a:u.clone().applyQuaternion(Ne.wq[g].clone().invert()),g:[.35,.45,.5][p],r:.1}})}}),$r={cloth:Of(),fp:Of({userData:{fp:{value:1}}})},$r.fp.customProgramCacheKey=()=>"cloth"}var Gw=xe(0,.11,.018);function Vw(n,t){let e=n.attributes.position,i=xe().copy(t).add(Gw);for(let s=0;s<e.count;s++){let r=e.getX(s)-i.x,o=e.getY(s)-i.y,a=e.getZ(s)-i.z;if(o<-.02&&a>-.03||a>.05&&o<.055)continue;let l=Math.hypot(r/.083,o/.108,a/.102);l>1&&e.setXYZ(s,i.x+r/l,i.y+o/l,i.z+a/l)}return n}function Qf(n,t,e){let i=n+t+(e?"^":"");if(!ta.has(i)){let s=ei[n],r=s.h[t],o=r?ir(s,r):null;ta.set(i,o&&e&&t==="head"?Vw(o,Kg(n).wp[Ne.ix.Head]):o)}return ta.get(i)}var Kg=n=>(Kf.has(n)||Kf.set(n,new Wo(ei[n].h.bones)),Kf.get(n)),Ww=()=>new Set(Ne.name.map((n,t)=>/UpperArm|Forearm|Hand|Finger/.test(n)?t:-1));function jf(n,t,e){let i=n+e;if(ta.has(i))return ta.get(i);let s=ei.garb,r=Ww(),o=[],a=0,l=0;for(let[A,E,x]of t.wear){let S=s.h.g[A],v=S[e],w={p:s.arr(v.p),n:s.arr(v.n),u:s.arr(v.u),j:s.arr(v.j),w:s.arr(v.w),i:s.arr(v.i)},C=new zt(E);if(x){let I=D=>{let O=0;for(let W=0;W<4;W++)r.has(w.j[D*4+W])&&(O+=w.w[D*4+W]);return O>150},P=[];for(let D=0;D<w.i.length;D+=3)(I(w.i[D])||I(w.i[D+1])||I(w.i[D+2]))&&P.push(w.i[D],w.i[D+1],w.i[D+2]);w.i=P}o.push([w,C,S]),a+=w.p.length/3,l+=w.i.length}let c=new Float32Array(a*3),h=new Int8Array(a*4),d=new Float32Array(a*2),u=new Uint8Array(a*4),f=new Uint8Array(a*4),m=new Uint8Array(a*4),_=new Float32Array(a),p=new Uint32Array(l),g=0,y=0;for(let[A,E,x]of o){let S=A.p.length/3;c.set(A.p,g*3),h.set(A.n,g*4),d.set(A.u,g*2),u.set(A.j,g*4),f.set(A.w,g*4);for(let v=0;v<S;v++)m[(g+v)*4]=E.r*255,m[(g+v)*4+1]=E.g*255,m[(g+v)*4+2]=E.b*255,m[(g+v)*4+3]=(x.metal||(x.layer===3?.9:0))*255,_[g+v]=x.layer;for(let v of A.i)p[y++]=v+g;g+=S}let b=new Te,M=(A,E,x,S)=>b.setAttribute(A,new ae(E,x,S));return M("position",c,3),M("normal",h,4,!0),M("uv",d,2),M("skinIndex",u,4),M("skinWeight",f,4,!0),M("tint",m,4,!0),M("layer",_,1),b.setIndex(new ae(p,1)),ta.set(i,b),b}var tp=new Map,Xw=(n,t="#fff")=>{let e=n+t;return tp.has(e)||tp.set(e,[kf(n,n+"_n",t),Un[n+"_h"]?wg(n+"_h",t):null]),tp.get(e)},ep=new Map,qw=(n,t="#fff")=>{let e=n+t;return ep.has(e)||ep.set(e,kf(n?"hand_f":"hand_m",(n?"hand_f":"hand_m")+"_n",t)),ep.get(e)},an=15,or=15,ip=class{constructor(t,e){let i=this.geo=new Te,s=an*or,r=[],o=new zt(t),a=new Float32Array(s*4),l=new Float32Array(s).fill(1),c=new Float32Array(s*2);this.pos=new Float32Array(s*3),this.p=Array.from({length:s},()=>xe()),this.o=this.p.map(()=>xe()),this.rest=this.p.map(()=>xe());for(let d=0;d<or;d++)for(let u=0;u<an;u++){let f=d*an+u,m=(u/(an-1)-.5)*3.5,_=d/(or-1),p=Math.cos(u*2.1)*.018*_;this.rest[f].set(Math.sin(m)*(.15+_*.22+p),1.475-_*1.14-.03*Math.abs(Math.sin(m))*(1-_),-.03-Math.cos(m)*(.115+_*.17+p)),a.set([o.r,o.g,o.b,0],f*4),c[f*2]=m*.3,c[f*2+1]=-_*1.14,u<an-1&&d<or-1&&r.push(f,f+an,f+1,f+1,f+an,f+an+1)}i.setAttribute("position",new ae(this.pos,3)),i.setAttribute("tint",new ae(a,4)),i.setAttribute("layer",new ae(l,1)),i.setAttribute("uv",new ae(c,2)),i.setIndex(r),this.links=[];let h=(d,u)=>this.links.push([d,u,this.rest[d].distanceTo(this.rest[u])]);for(let d=0;d<or;d++)for(let u=0;u<an;u++){let f=d*an+u;d<or-1&&h(f,f+an),u<an-1&&h(f,f+1),u<an-1&&d<or-1&&(h(f,f+an+1),h(f+1,f+an)),d<or-2&&h(f,f+2*an)}this.m=new Ae(i,$r.cloth),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,e.add(this.m),this.on=!1,this.iv=new Qt,this.cap=Array.from({length:9},()=>[xe(),xe(),0])}update(t,e,i,s,r,o){e.updateMatrix();let a=e.matrix,l=Ne.ix,c=l.Spine2,h=Zr.copy(Ne.wq[c]).invert().premultiply(t.wq[c]),d=e.scale.y,u=(y,b,M,A)=>{this.cap[y][0].copy(b).applyMatrix4(a),this.cap[y][1].copy(M).applyMatrix4(a),this.cap[y][2]=A*d},f=t.wp,m=cr.set(0,-.02,-.018);u(0,Ge.copy(f[l.Spine1]).add(m),hr.copy(f[c]).add(m),.175),u(1,Ge.copy(f[0]).add(m),hr.copy(f[l.Spine1]).add(m),.165),u(2,f[l.LThigh],f[l.LCalf],.115),u(3,f[l.RThigh],f[l.RCalf],.115),u(4,f[l.LCalf],f[l.LFoot],.09),u(5,f[l.RCalf],f[l.RFoot],.09),u(6,f[l.LUpperArm],f[l.LForearm],.085),u(7,f[l.RUpperArm],f[l.RForearm],.085),u(8,f[l.LUpperArm],f[l.RUpperArm],.1);let _=(y,b)=>b.copy(this.rest[y]).sub(Ne.wp[c]).applyQuaternion(h).add(f[c]).applyMatrix4(a);(!this.on||this.p[0].distanceToSquared(_(0,Ge))>4)&&(this.p.forEach((y,b)=>{_(b,y),this.o[b].copy(y)}),this.on=!0);let p=Math.min(3,Math.max(1,Math.round(i*60))),g=Math.min(i,.05)/p;for(let y=0;y<p;y++){for(let b=an;b<this.p.length;b++){let M=this.p[b],A=this.o[b];Ge.copy(M).sub(A).multiplyScalar(.965),A.copy(M),M.add(Ge),M.y-=9.8*g*g;let E=(.5+.5*Math.sin(s*1.3+M.x*.7+M.z))*r*1.6*g*g;M.x+=E,M.z+=E*.5}for(let b=0;b<an;b++){let M=(y+1)/p;_(b,Ge),this.p[b].lerp(Ge,M),this.o[b].copy(this.p[b])}for(let b=0;b<5;b++){for(let[M,A,E]of this.links){let x=this.p[M],S=this.p[A];Ge.copy(S).sub(x);let v=Ge.length(),w=(v-E*d)/(v||1);M<an&&A<an||(M<an?S.addScaledVector(Ge,-w):(x.addScaledVector(Ge,w*.5),S.addScaledVector(Ge,-w*.5)))}for(let M=an;M<this.p.length;M++){let A=this.p[M];for(let[E,x,S]of this.cap){Ge.copy(x).sub(E);let v=Zt(hr.copy(A).sub(E).dot(Ge)/Ge.lengthSq());hr.copy(E).addScaledVector(Ge,v),Ge.copy(A).sub(hr);let w=Ge.length();w<S&&A.addScaledVector(Ge,(S-w)/(w||1))}A.y<e.position.y+.03&&!o&&(A.y=e.position.y+.03)}}}this.iv.copy(a).invert();for(let y=0;y<this.p.length;y++)Ge.copy(this.p[y]).applyMatrix4(this.iv).toArray(this.pos,y*3);this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals()}},Zr=new Ke,lr=new Ke,pu=new Ke,Ns=new Vn,qg=new Qt,Fn=xe(),Ds=xe(),np=xe(),cr=xe(),Ge=xe(),hr=xe(),Yw=xe(),$w=xe(),mu=xe(),gu=xe(),Yg=xe(),Rn=(n,t)=>Zr.setFromAxisAngle(n,t),ar=(n,t)=>1-Math.exp(-n*t),Sl=class{constructor(t,e=0){let i=t.you?"you"+e:Hw[t.name]??(t.role==="folk"?["folk","folk2","folk3"][t.id%3]:t.role==="thanks"?"folk2":Jf[t.role]?t.role:Jf[t.kind]?t.kind:"folk"),s=Jf[i],r=s.head[t.id%s.head.length],o=Kg(r);this.key=i,this.L=s,this.f=s.f,this.g=new mi;let a=this.k=s.fat??1,l=Ne.ix,c=this.r=new Wr(Ne);if(this.g.scale.setScalar(t.size*(s.f?.94:.985+t.id%5*.008)),s.f)for(let m of["L","R"])c.lp[l[m+"UpperArm"]].multiplyScalar(.86),c.lp[l[m+"Thigh"]].multiplyScalar(1.04);let h=Ne.name.map((m,_)=>{let p=s.f?/UpperArm|Forearm/.test(m)?.87:/Spine2|Clavicle/.test(m)?.9:/Spine1/.test(m)?.88:/Spine/.test(m)||/Calf|Foot/.test(m)?.93:1:/Spine|Pelvis/.test(m)?a:/Arm|Forearm|Thigh|Calf|Clavicle/.test(m)?1+(a-1)*.8:1;return xe(1,p,p)}),d=new Xo(c,Ne,h),u=new Xo(c,o),f=Xw(r,s.tint);this.body=Xr(jf(i,s,"a"),$r.cloth,d,this.g),this.key=i,this.head=Xr(Qf(r,"head",s.cap),f[0],u,this.g),this.hair=f[1]&&!s.cap?Xr(Qf(r,"hair"),f[1],u,this.g):null,this.hair&&(this.hair.receiveShadow=!1),s.wear.some(m=>m[0]==="gloves")||(this.palms=Xr(Qf(r,"hands"),qw(s.f,s.tint),u,this.g)),s.cloak&&(this.cloak=new ip(s.cloak,this.g),this.mantle=Xr(jf(i+"+",{wear:[["mantle",s.cloak]]},"a"),$r.cloth,d,this.g)),this.w=null,this.ph=Math.random(),this.hand=xe(-.25,-.1,.3),this.dir=xe(0,.5,.8),this.lh=xe(.25,-.3,.2),this.lean=this.twist=this.cr=this.look=this.sl=0,this.calm=5,this.lv=xe(),this.aw=[0,0],this.hy=0,this.clip=null,this.ct=Math.random()*9,this.from=c.lq.map(m=>m.clone()),this.fromW=0,this.blink=1+Math.random()*4,this.lod="a",this.hips=0,this.fdir=[xe(0,0,1),xe(0,0,1)],this.tp=[xe(),xe()],this.eye=1.68,this.gy=[0,0]}arm(t){let e=t.w,i=t.shield&&t.w==="sword"?t.side==="outlaw"?"round":"watch":null;if(!(this.w===e&&this.sk===i)){this.w=e,this.sk=i,this.wm&&this.g.remove(this.wm),this.sm&&this.g.remove(this.sm),this.sh&&this.g.remove(this.sh),this.sh=Yf[e]&&!t.k.meek?Yo(qo("h"+e,()=>Je(Yf[e]())),this.g):null,this.wm=t.k.meek?null:Yo(qo("w"+e,()=>Je(kg[e]())),this.g),this.sm=i?Yo(qo("s"+i,()=>Je(zg[i]())),this.g):null,e==="bow"&&(this.str??=[0,1].map(()=>Yo(qo("str",()=>Ut(ze(.003,.003,1,4),ke.linen).translate(0,.5,0)),this.g)),this.arrow??=Yo(qo("arrow",()=>uu()),this.g));for(let s of this.str??[])s.visible=e==="bow";this.arrow&&(this.arrow.visible=!1)}}play(t){this.clip!==t&&(this.clip=t,this.ct=t.includes("idle")?Math.random()*xu[t].len:0,this.from.forEach((e,i)=>e.copy(this.r.lq[i])),this.fromW=1)}update(t,e,i={}){this.arm(t);let s=t.act,r=s?.k,o=this.g,a=t.w,l=a==="bow"||a==="crossbow",c=r==="dead",h=this.r,{wp:d,wq:u,lq:f}=h,m=Ne.ix,_=o.scale.y,p=1+(this.k-1)*.8;o.position.set(t.x,t.y,t.z),o.rotation.set(0,t.yaw,0);let g=Math.cos(t.yaw),y=Math.sin(t.yaw),b=this.px??t.x,M=this.pz??t.z;this.px=t.x,this.pz=t.z;let A=(t.x-b)/e,E=(t.z-M)/e,x=Math.abs(A)+Math.abs(E)>30;this.lv.lerp(Fn.set(x||t.mount||c?0:(A*g-E*y)/_,0,x||t.mount||c?0:(A*y+E*g)/_),ar(e,12));let S=this.lv.length();this.cr+=((t.crouch?1:0)-this.cr)*Math.min(1,e*8),i.fighting||r||t.guard?this.calm=0:this.calm+=e;let v=this.calm>2.5&&!c,w=this.cr,C=i.far>16?"b":"a";if(C!==this.lod&&(this.lod=C,this.body.geometry=jf(this.key,this.L,C)),this.body.material=i.fp?$r.fp:$r.cloth,this.skipT>0&&i.far>45){this.skipT-=e;return}this.skipT=.05;let I=this.f?{walk:Qo.fwalk,run:Qo.frun,sprint:Qo.sprint}:Qo,P=le(.05,.7,S),D=le(1.9,3.1,S),O=le(4,5.6,S),W=i.talk?i.talk===2?"m_gestic_listen_neutral_01":this.f?"f_gestic_talk_neutral_01":"m_gestic_talk_neutral_01":t.role==="smith"?"m_work_table":t.named||t.role==="patrol"?["m_idle_neutral_02","m_idle_waiting_01",this.f?"f_idle_breathe_01":"m_idle_breathe_01","m_idle_look_around_01","m_idle_waiting_01"][t.id%5]:this.f?"f_idle_breathe_01":"m_idle_breathe_01";this.play(r==="heal"?"m_drink_idle":v&&!t.mount?W:"m_idle_breathe_01"),this.ct+=e;let H=xu[this.clip];if(gu.set(0,.9,0),P<1&&(lu(h,H,this.ct/H.len,1,gu),this.fromW>0)){this.fromW-=e/.35;let bt=le(0,1,this.fromW);for(let Nt=0;Nt<f.length;Nt++)f[Nt].slerp(this.from[Nt],bt)}if(P>0){let bt=ge(ge(I.walk.len,I.run.len,D),I.sprint.len,O)*(S<1.1?.6+.4*S/1.1:1)*(1-.25*w),Nt=this.lv.z<-.25*S-.05;this.ph+=(Nt?-1:1)*S/bt*e;let jt=(ut,Le)=>Le>0&&lu(h,ut.c,this.ph+ut.off,Le,gu);jt(I.walk,P),jt(I.run,D*P),jt(I.sprint,O*P)}let $=S>.25?Math.atan2(this.lv.x,this.lv.z):0;Math.abs($)>1.75&&($-=Math.sign($)*Math.PI),this.hips+=(Zt($,-1.2,1.2)*P-this.hips)*ar(e,9);let G=v||t.mount||c?0:1-le(.1,1.6,S),N=w*.34+G*.05,V=0,Y=w*.5+D*.03,lt=0,z=a==="spear"||a==="lance"?Xg:Wg,K=13,rt=s?s.t:0;if(r==="wind")z=Hg[s.dir],V=[0,-.55,.6,-.5][s.dir],Y-=s.dir===0?.12:0;else if(r==="strike"){let bt=s.t;z=bt<.115?Gg[s.dir]:$f[s.dir],K=bt<.115?26:22,V=bt<.115?[0,.1,-.1,.35][s.dir]:[0,.6,-.5,.4][s.dir],Y+=[.3,.12,.12,.22][s.dir]}else r==="rec"?(z=s.t<.12&&!l?$f[s.dir]:z,K=9):t.guard?(z=Vg[t.gdir],K=22,Y+=.06):r==="stag"?(z=[[.42,-.1,.05],[.6,.6,-.3]],Y-=.3*Math.sin(Math.min(1,rt/.2)*Math.PI*.5),lt=.12,K=20):r==="dodge"&&(Y+=.25);l&&(r==="draw"||i.aim)&&(V=a==="bow"?-.95:-.25),this.twist+=(V-this.twist)*ar(e,18),this.lean+=(Y-this.lean)*ar(e,12);let at=ar(e,K);this.hand.lerp(Fn.set(-z[0][0],z[0][1],z[0][2]),at),this.dir.lerp(Fn.set(-z[1][0],z[1][1],z[1][2]).normalize(),at),this.dir.lengthSq()<.05&&(this.dir.z+=.3);let nt=0;c&&(nt=Zt(s.t/.8),this.fall??=Math.random()<.5?1:-1);let pt=c?Math.sin(Math.min(1,nt*1.6)*Math.PI)*.32:0,Et=this.gy,gt=i.ground&&!t.mount&&!c&&i.far<30;for(let bt=0;bt<2;bt++){let Nt=d[bt?m.LFoot:m.RFoot],jt=gt?Zt(i.ground(t.x+(Nt.x*g+Nt.z*y)*_,t.z+(-Nt.x*y+Nt.z*g)*_)-t.y,-.4,.4)/_:0;Et[bt]+=(jt-Et[bt])*ar(e,16)}let Xt=Math.min(0,Et[0],Et[1]);d[0].copy(gu),d[0].y-=0,u[0].copy(f[0]),t.mount||(d[0].applyAxisAngle($o,this.hips),u[0].premultiply(Rn($o,this.hips))),h.fk(0);let ne=this.tp,st=[lr.copy(u[m.RFoot]),pu.copy(u[m.LFoot])];for(let bt=0;bt<2;bt++){let Nt=bt?1:-1,jt=ne[bt].copy(d[bt?m.LFoot:m.RFoot]);jt.y+=Et[bt],G>0&&(jt.x=ge(jt.x,Nt*.15*p,G),jt.z=ge(jt.z,bt?.2:-.17,G),st[bt].premultiply(Rn($o,Nt*G*(bt?.1:.45)))),(this.f||p>1)&&(jt.x*=this.f?.95:p)}t.mount?(d[0].set(0,.9,0),u[0].copy(f[0]),u[0].premultiply(Rn(hs,-.12)),h.fk(0)):(d[0].y+=Xt-N-pt,d[0].z-=w*.12,G&&u[0].premultiply(Rn($o,-.28*G*(l?1.5:1))),u[0].premultiply(Rn(hs,this.lean*.25)),h.fk(0));let yt=this.hips-.28*G*(l?1.5:1),mt=t.mount?.12:this.lean*.375;for(let bt of[m.Spine1,m.Spine2])Ns.set(mt,(this.twist-yt)*.5,lt*.3,"YXZ"),h.turn(bt,Zr.setFromEuler(Ns));this.look+=((i.look??0)-this.look)*Math.min(1,e*6);let Pt=i.pitch??0;if(Ns.set(-this.lean*.7-Pt*.6+(r==="stag"?-.25:0)+(c?.3*nt*this.fall:0),this.look-(l&&this.twist<-.5?0:this.twist*.5),0,"YXZ"),h.turn(m.Head,Zr.setFromEuler(Ns)),i.gaze&&this.gazeAt(h,i.gaze),this.facing(h,e,i,c),this.eye=(d[m.Head].y+.105)*_,t.mount||G>0||w>.01||gt||c||this.lean>.02)for(let bt=0;bt<2;bt++){let Nt=bt?"L":"R",jt=bt?1:-1,ut=ne[bt],Le=m[Nt+"Foot"];t.mount&&(ut.set(jt*.335,.9-.57,.05),st[bt].copy(Ne.wq[Le]).premultiply(Rn(hs,-.12))),cr.copy(d[m[Nt+"Calf"]]).sub(d[m[Nt+"Thigh"]]),mu.set(t.mount?jt*.55:jt*(.12+w*.25),0,1),t.mount||mu.applyAxisAngle($o,this.hips*.8),h.limb(m[Nt+"Thigh"],m[Nt+"Calf"],Le,ut,mu),u[Le].copy(st[bt]),h.fk(Le)}let dt=Yw.set(lt*.3,ge(1.31,1.3,G)-N-pt+Xt-(this.lean>0?this.lean*.05:0),Math.sin(this.lean)*.3),Ht=[$w,mu.set(0,0,0)],Ft=[null,null],he=[1,1],fe=r==="draw"?s.p??0:0;if(t.mount)dt.y=1.32,Ht[0].set(-.07,1.1,.4),Ht[1].set(.07,1.12,.42),Ft[0]=Yg.set(.3,.9,.5).normalize(),Ft[1]=hr.set(-.3,.9,.5).normalize();else if(t.k.meek||v||c||r==="heal")he=[0,0];else if(r==="hone")Ht[0].set(-.1,dt.y-.18,.34),Ht[1].set(.12,dt.y-.12,.36+Math.sin(rt*14)*.12),this.dir.set(.9,.2,.5).normalize(),Ft[0]=this.dir;else if(a==="bow"){let bt=r==="draw"||i.aim&&r!=="rec",Nt=dt.y+.2;if(bt){let jt=i.fp?.085:0;Ht[1].set(.03+jt,Nt+Math.sin(Pt)*.5,.6*Math.cos(Pt)),Ht[0].set(-.06+jt,Nt+.03-Math.sin(Pt)*fe*.3,.5-fe*.42)}else Ht[1].set(.28,dt.y-.25,.28),he[0]=0;Ft[1]=hr.set(0,1,0).applyEuler(Ns.set(-Pt*(bt?1:0),0,bt?.12:.5))}else if(a==="crossbow"){let bt=r==="draw"||i.aim,Nt=bt?dt.y+.14:dt.y-.2;Ht[0].set(-.1,Nt,.2),Ht[1].set(0,Nt+Math.sin(Pt)*.3,.5),r==="reload"&&(Ht[0].set(-.08,dt.y-.2,.2+Math.abs(Math.sin(rt*2.4))*.25),Ht[1].set(.04,dt.y-.25,.42)),Ft[0]=Yg.set(0,.9,.45).normalize()}else{Ht[0].set(this.hand.x*p,dt.y+this.hand.y,this.hand.z+dt.z*.6),Ft[0]=this.dir;let bt=Bg[a];bt!==void 0?(Ht[1].copy(Ht[0]).addScaledVector(this.dir,bt),Ft[1]=this.dir):this.sm?(this.lh.lerp(t.guard?Fn.set([.04,-.1,.24,.1][t.gdir],[.3,.08,.08,-.1][t.gdir],.42):Fn.set(.27,-.02,.27),ar(e,16)),Ht[1].set(this.lh.x+(i.fp?.1:0),dt.y+this.lh.y-(i.fp?.26:0),this.lh.z+dt.z*.5)):Ht[1].set(.26,dt.y-.18,.26)}let be=this.hp??=[xe(),xe()];for(let bt=0;bt<2;bt++){let Nt=bt?"L":"R",jt=bt?1:-1,ut=Zg[bt],Le=m[Nt+"UpperArm"],qt=m[Nt+"Forearm"],Wt=ut.h;this.aw[bt]+=(he[bt]-this.aw[bt])*ar(e,r==="strike"||r==="wind"?24:9);let L=this.aw[bt],T=be[bt].copy(Ht[bt]),X=L>.3||bt===0&&r==="heal";if(L>.01){let et=this.qa??=[0,1,2].map(()=>new Ke),it=[Le,qt,Wt];it.forEach((Q,xt)=>et[xt].copy(u[Q]));let vt=cr.set(jt*.55,-.8,-.4),Mt=Ft[bt],j=this.fdir[bt];for(let Q=0;Q<2;Q++)Ge.copy(T),Mt?(Fn.copy(Mt).normalize(),Ds.copy(j).addScaledVector(Fn,-j.dot(Fn)),Ds.lengthSq()<.02&&Ds.copy(jo).addScaledVector(Fn,-Fn.z),Ds.normalize(),np.crossVectors(Fn,Ds),u[Wt].setFromRotationMatrix(qg.makeBasis(np,Fn,Ds)).multiply(ut.inv),Ge.sub($g.copy(ut.off).applyQuaternion(u[Wt])),lr.copy(u[Wt])):Ge.addScaledVector(j,-.07),h.limb(Le,qt,Wt,Ge,vt),j.copy(d[Wt]).sub(d[qt]).normalize();if(Mt&&(u[Wt].copy(lr),h.fk(Wt)),L<.99){let Q=le(0,1,L);it.forEach((xt,Ot)=>{u[xt].slerpQuaternions(et[Ot],pu.copy(u[xt]),Q),h.fk(xt)})}}for(let et of ut.fingers)u[et.i].multiplyQuaternions(u[Ne.par[et.i]],Ne.lq[et.i]).multiply(Rn(et.a,X?et.g:et.r)),d[et.i].copy(h.lp[et.i]).applyQuaternion(u[Ne.par[et.i]]).add(d[Ne.par[et.i]]);for(let et of ut.thumb)u[et.i].multiplyQuaternions(u[Ne.par[et.i]],Ne.lq[et.i]).multiply(Rn(et.a,X?et.g:et.r)),d[et.i].copy(h.lp[et.i]).applyQuaternion(u[Ne.par[et.i]]).add(d[Ne.par[et.i]]);be[bt].copy(ut.off).applyQuaternion(u[Wt]).add(d[Wt])}if(this.hold(t,i,{stow:v,k:r,w:a,hp:be,chest:dt,pitch:Pt,draw:fe,dead:c,act:s}),t.mount&&(o.position.y=t.y+(i.seat??1.45)-.9*_+.02),c){let bt=nt*nt*(3-2*nt);o.rotateX(-bt*1.5*this.fall),o.position.y=t.y+bt*.14*_-Math.max(0,s.t-82)*.1}let k=!!i.fp;this.head.visible=!k,this.hair&&(this.hair.visible=!k),this.mantle&&(this.mantle.visible=!k),this.cloak&&(this.cloak.m.visible=!k,!k&&i.far<40&&this.cloak.update(h,o,e,i.t,.6,t.mount))}gazeAt(t,e){let i=Ne.ix,s=this.g,r=-s.rotation.y,o=e.x-s.position.x,a=e.z-s.position.z,l=cr.set(o*Math.cos(r)+a*Math.sin(r),e.y-s.position.y-this.eye-.13,a*Math.cos(r)-o*Math.sin(r)).normalize();for(let[c,h,d]of[[i.Head,.8,.9],[i.REye,.5,1],[i.LEye,.5,1]]){lr.copy(Ne.wq[c]).invert(),Ge.copy(jo).applyQuaternion(lr).applyQuaternion(t.wq[c]).normalize();let u=Ge.angleTo(l);u<.01||(pu.setFromUnitVectors(Ge,l),t.turn(c,Zr.identity().slerp(pu,Math.min(d,h/u))))}}facing(t,e,i,s){if(i.far>18)return;let r=Ne.ix;this.blink-=e,this.blink<-.14&&(this.blink=1.5+Math.random()*4);let o=s?.8:this.blink<0?Math.sin(-this.blink/.14*Math.PI):0;if(o)for(let a of["L","R"])t.turn(r[a+"EyeBlinkTop"],Rn(cr.copy(hs).applyQuaternion(lr.copy(Ne.wq[r.Head]).invert()).applyQuaternion(t.wq[r.Head]),o*.55));if(i.talk===1){let a=Math.max(0,Math.sin(i.t*11)*.5+Math.sin(i.t*17.3)*.5)*(.5+.5*Math.sin(i.t*2.1));t.turn(r.MJaw,Rn(cr.copy(hs).applyQuaternion(lr.copy(Ne.wq[r.Head]).invert()).applyQuaternion(t.wq[r.Head]),a*.16))}}hold(t,e,{stow:i,k:s,w:r,hp:o,chest:a,pitch:l,draw:c,dead:h,act:d}){let u=this.r.wp,f=u[0].y,m=$g.copy(u[Ne.ix.Spine2]),_=this.k;if(this.sh&&(this.sh.position.set(.215*_+.02,f+.1,.07),this.sh.rotation.set(-2.5,0,.1),this.sh.visible=!e.fp),this.wm){let p=this.wm;if(i||s==="heal"||t.mount)r==="sword"||r==="axe"||r==="sickle"||r==="longsword"?(p.position.set(.215*_+.02,f+.1,.07),p.rotation.set(-2.5,0,.1)):(p.position.set(.02,m.y-.12,m.z-.2*_-.04),p.rotation.set(0,0,.5),r==="crossbow"&&p.rotation.set(1.57,0,.3));else if(r==="bow")p.position.copy(o[1]),p.rotation.set(-l*(s==="draw"||e.aim?1:0),0,s==="draw"||e.aim?.12:.5);else if(r==="crossbow")p.position.copy(o[0]).add(Fn.set(.05,.03,.08)),p.rotation.set(s==="draw"||e.aim?-l:.35,0,0);else{p.position.copy(o[0]);let g=Fn.copy(this.dir).normalize(),y=np.crossVectors(g,Ds.set(.25,.15,1)).normalize();Ds.crossVectors(y,g),p.quaternion.setFromRotationMatrix(qg.makeBasis(y,g,Ds)),(r==="axe"||r==="sickle")&&p.rotateY(-1.57),h&&p.position.copy(o[0])}p.visible=!(e.fp&&i)}if(r==="bow"&&this.str){let p=this.wm;p.updateMatrix();let g=s==="draw"?o[0].clone():xe(0,0,-.17).applyMatrix4(p.matrix);for(let y=0;y<2;y++){let b=xe(0,y?-.68:.68,-.17).applyMatrix4(p.matrix),M=this.str[y];M.position.copy(b),M.quaternion.setFromUnitVectors($o,Fn.copy(g).sub(b).normalize()),M.scale.y=b.distanceTo(g)}this.arrow.visible=s==="draw",this.arrow.visible&&(this.arrow.position.copy(g),this.arrow.quaternion.setFromUnitVectors(jo,Fn.copy(o[1]).sub(g).normalize()))}if(this.sm){let p=this.sm;i||t.mount||s==="heal"||h?(p.position.set(0,m.y-.05,m.z-.2*_-(this.cloak?.09:.03)),p.rotation.set(0,Math.PI,0)):(p.position.copy(o[1]).add(Fn.set(0,0,.05)),p.rotation.set(-.08,t.guard?[0,-.3,.35,0][t.gdir]:.55,t.guard&&t.gdir===0?1.1:0),t.guard&&t.gdir===0&&p.rotation.set(-.5,0,0))}}},$g=xe(),Zw={};function Jw(n){return Zw[n]??=(()=>{let t=ei[n],e=new Wo(t.h.bones),i=Object.entries(t.h).filter(([l])=>/^m\d$/.test(l)).map(([l,c])=>[t.h.mats[+l[1]],ir(t,c)]),s=new _n({map:Un[n],normalMap:Un[n+"_n"],roughness:.58,color:n==="horse"?new zt(2.3,2.05,1.85):new zt(.95,.8,.66),side:Qe}),r=new _n({map:Un.reins,alphaTest:.4,side:Qe,roughness:.6}),o=9,a=0;for(let[,l]of i)l.computeBoundingBox(),o=Math.min(o,l.boundingBox.min.y),a=Math.max(a,l.boundingBox.max.y);return{b:e,parts:i,mat:l=>l==="reins"?r:s,low:o,top:a}})()}var Kw=new Wn(xe(0,1,0),2.6),cA=new Ke,ea=class{constructor(t){let e=this.a=Jw(t?"deer":"horse");this.hart=t,this.g=new mi,this.r=new Wr(e.b);let i=new Xo(this.r,e.b);this.m=e.parts.map(([s,r])=>Xr(r,e.mat(s),i,this.g,Kw)),this.s=t?1.35:1,this.g.scale.setScalar(this.s),this.ph=Math.random(),this.v=0,this.nk=0,this.seat=1.45,this.lean=0}update(t,e,i){let s=this.g,{b:r}=this.a,o=r.ix,a=this.r,l=this.px??t.x,c=this.pz??t.z,h=this.s;this.px=t.x,this.pz=t.z;let d=Math.min(14,Math.hypot(t.x-l,t.z-c)/e);this.v+=(d-this.v)*Math.min(1,e*7);let u=this.v/h,f=le(5,7.5,u),m=le(1.9,3,u)*(1-f),_=le(.05,.8,u),p=ge(ge(1.75,2.7,m),4.6,f);this.ph+=u/p*e;let g=this.ph*Math.PI*2;s.position.set(t.x,t.y,t.z),s.rotation.set(0,t.yaw,0);let y=Math.atan2(Math.sin(t.yaw-(this.pyaw??t.yaw)),Math.cos(t.yaw-(this.pyaw??t.yaw)))/e;this.pyaw=t.yaw,this.lean+=(Zt(-y*u*.018,-.16,.16)-this.lean)*Math.min(1,e*4);let b=(Math.sin(g*2)*(.012+.03*m)*(1-f)+Math.sin(g)*.065*f)*_,M=Math.sin(g+1.2)*.075*f;for(let O=0;O<r.n;O++)a.lq[O].copy(r.lq[O]),a.lp[O].copy(r.lp[O]);let A=t.id??0,E=1-_;a.wp[0].copy(r.wp[0]),a.wp[0].y+=b-.012*_,a.wq[0].copy(r.wq[0]).premultiply(Rn(hs,M)).premultiply(Rn(jo,this.lean)),a.fk(0);let x=this.v<.2&&t.graze!==!1?Zt(Math.sin(i*.17+A)*4-1.2):0;this.nk+=(x-this.nk)*Math.min(1,e*1.6);let S=Math.sin(g*(f>.5?1:2)+.6)*(.035+.05*f)*_,v=this.nk*.52+f*.17+S+Math.sin(i*.8+A)*.012*E,w=Math.sin(i*.23+A*2)*.16*E*(1-this.nk)+Zt(y*.12,-.25,.25);for(let[O,W]of[["Spine2",0],["Neck",.34],["Neck1",.33],["Neck2",.33]])if(W){let H=["L","R"].map(G=>o[G+"Clavicle"]),$=O==="Neck"?H.map(G=>[G,a.wp[G].clone(),a.wq[G].clone()]):[];Ns.set(v*3*W,w*W*1.6,0,"YXZ"),a.turn(o[O],Zr.setFromEuler(Ns));for(let[G,N,V]of $)a.wp[G].copy(N),a.wq[G].copy(V),a.fk(G)}a.turn(o.Head,Rn(hs,-v*.55-f*.12));for(let[O,W]of[["EarL",1],["EarR",-1]])a.turn(o[O],Rn(jo,Math.max(0,Math.sin(i*1.3+W*2+A)-.8)*W*1.5-f*.3*W));let C=0;for(let O of["Tail","Tail1","Tail2","Tail3"])O in o&&(C+=.7,Ns.set((O==="Tail"?-.85:-.22)*(o.Tail1?1:0)*(1-f*.55)*(this.hart?0:1),0,0),a.turn(o[O],Zr.setFromEuler(Ns)),a.turn(o[O],Rn(jo,Math.sin(i*1.9-C)*(.05+.05*E)+Math.sin(g-C)*.05*_)));let I=[.5,0,.25,.75],P=[.5,0,0,.5],D=[.5,.6,.05,.16];if(["LUpperArm LForearm LHand LFinger0","RUpperArm RForearm RHand RFinger0","LThigh LCalf LFoot LToe0","RThigh RCalf RFoot RToe0"].forEach((O,W)=>{let[H,$,G,N]=O.split(" ").map(mt=>o[mt]),V=W>1,Y=ge(ge(I[W],P[W],m),D[W],f),lt=((this.ph+Y)%1+1)%1,z=ge(.62,.36,Math.max(m*.5,f)),K=lt<z,rt=K?.5-lt/z:-.5+le(0,1,(lt-z)/(1-z)),at=K?0:Math.sin((lt-z)/(1-z)*Math.PI),nt=Math.min(.62,p*z*.5)*(1+.15*f)*_,pt=hr.copy(r.wp[N]);pt.z+=rt*nt*2*.9+(V?.05:-.02)*f,pt.y+=at*(.12+.1*m+.2*f)*_+0,a.turn(H,Rn(hs,-rt*(.42+.25*f)*_-(V?at*.12:at*.2)*_));let Et=r.wp[G],gt=r.wp[$],Xt=cr.copy(r.wp[N]).sub(Et),ne=(V?-rt*.35-at*.55:-rt*.3+at*(1.05+.35*f))*_;Xt.applyQuaternion(Rn(hs,ne));let st=Ge.copy(pt).sub(Xt);a.aim($,a.wp[G],st),a.aim(G,a.wp[N],cr.copy(pt));let yt=lr.copy(r.wq[N]).premultiply(Rn(hs,(K?-rt*.35:at*(V?1:1.15)+.1)*_));a.wq[N].copy(yt),a.fk(N)}),this.seat=(this.hart?1:Qw)*1+b+Math.sin(g+1.2)*0,t.act?.k==="dead"){let O=le(0,1,t.act.t/.7);s.rotateZ(O*1.5),s.position.y+=O*.16*h}}},Qw=1.42;var Ce,Us,ni,Tl,Al,_u,na=0,Xi=0,El=!1,ia="calm",yu=null,jw=0,ui=n=>440*2**((n-69)/12),Ie=()=>Ce.currentTime;function tx(){if(Ce){Ce.resume();return}Ce=new(window.AudioContext||window.webkitAudioContext),Us=Ce.createGain(),Us.gain.value=El?0:.85;let n=Ce.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,Us.connect(n),n.connect(Ce.destination),ni=Ce.createGain(),ni.gain.value=.5,ni.connect(Us),Tl=Ce.createGain(),Tl.gain.value=.8,Tl.connect(Us),_u=Ce.createBuffer(1,Ce.sampleRate*2,Ce.sampleRate);let t=_u.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=Ce.createBuffer(2,Ce.sampleRate*3,Ce.sampleRate);for(let r=0;r<2;r++){let o=e.getChannelData(r);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(1-a/o.length)**3}Al=Ce.createConvolver(),Al.buffer=e;let i=Ce.createGain();i.gain.value=.35,Al.connect(i),i.connect(Us);let s=(r,o,a)=>{let l=Ce.createBufferSource(),c=Ce.createBiquadFilter(),h=Ce.createGain();return l.buffer=_u,l.loop=!0,c.type=r,c.frequency.value=o,c.Q.value=a,h.gain.value=0,l.connect(c),c.connect(h),h.connect(Us),l.start(),{b:c,g:h}};yu={wind:s("bandpass",380,.6),rain:s("highpass",2400,.3),water:s("bandpass",900,.5),fire:s("bandpass",1500,.8)},na=Ie()+.1,setInterval(sS,40)}function rp(){return El=!El,Us&&Us.gain.setTargetAtTime(El?0:.85,Ie(),.02),El}var op=n=>{Ce&&(n?Ce.suspend():Ce.resume())};function ex(n){if(!yu||Ce.state!=="running")return;let t=Ie(),e=(i,s)=>yu[i].g.gain.setTargetAtTime(s,t,.5);e("wind",.025+n.high*.09+Math.sin(t*.31)*.012+n.ride*.05),yu.wind.b.frequency.setTargetAtTime(330+Math.sin(t*.23)*130+n.ride*300,t,.6),e("rain",n.rain*.1),e("water",n.water*.035),e("fire",n.fire*.035*(.7+Math.random()*.6)),ia=n.fight?"fight":n.night?"night":n.region,jw=n.fight,!n.fight&&!n.rain&&Math.random()<.012&&(n.night?eS(t):tS(t))}var tS=n=>{let t=2400+Math.random()*1700;for(let e=0,i=2+Math.random()*4;e<i;e++)Me("sine",t*(1+e%2*.16),n+e*.12,.09,.018,{to:t*1.25,rev:.5})},eS=n=>{for(let t=0;t<7;t++)Me("sine",4300,n+t*.055,.03,.01)};function Me(n,t,e,i,s,r={}){let o=Ce.createOscillator(),a=Ce.createGain();o.type=n,o.frequency.setValueAtTime(t,e),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,e+(r.td??i)),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),e+(r.at??.004)),a.gain.exponentialRampToValueAtTime(1e-4,e+i);let l=o;if(r.lp){let c=Ce.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r.lp,e),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,e+i*.7),o.connect(c),l=c}if(l.connect(a),a.connect(r.bus??Tl),r.rev){let c=Ce.createGain();c.gain.value=r.rev,a.connect(c),c.connect(Al)}o.start(e),o.stop(e+i+.02)}function ln(n,t,e,i,s,r={}){let o=Ce.createBufferSource(),a=Ce.createBiquadFilter(),l=Ce.createGain();if(o.buffer=_u,o.loop=!0,a.type=i,a.Q.value=r.q??.8,a.frequency.setValueAtTime(s,n),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,n+t),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),n+(r.at??.003)),l.gain.exponentialRampToValueAtTime(1e-4,n+t),o.connect(a),a.connect(l),l.connect(r.bus??Tl),r.rev){let c=Ce.createGain();c.gain.value=r.rev,l.connect(c),c.connect(Al)}o.start(n,Math.random()),o.stop(n+t+.02)}var ur=50,Qg=[0,null,7,null,9,7,5,null,3,null,5,7,2,null,null,null,0,null,3,5,7,null,10,9,7,null,5,3,2,0,null,null],nS=[0,null,null,1,null,null,3,null,null,null,2,null,-2,null,null,null,0,null,null,5,null,3,null,null,1,null,null,null,-2,null,null,null],iS=[[0,7,12],[-2,5,10],[-5,2,7],[0,7,15]],jg=(n,t,e,i=1.6)=>{Me("triangle",ui(n),t,i,e,{bus:ni,rev:.6,lp:2600,lp2:500}),Me("sine",ui(n+12),t,i*.4,e*.35,{bus:ni,rev:.4})};function sS(){if(Ce.state==="running")for(na<Ie()-.4&&(na=Ie()+.05);na<Ie()+.15;){let n=ia==="fight",t=ia==="fen"||ia==="night",e=n?.2:t?.46:.37,i=Xi%32,s=Math.floor(Xi/8),r=na,o=iS[s%4],a=Math.floor(Xi/64)%3!==2;if(Xi%8===0)for(let l of o)Me("sawtooth",ui(ur-12+l),r,e*9,n?.05:.034,{bus:ni,at:n?.05:.9,lp:n?900:420,rev:.5}),Me("sine",ui(ur-24+o[0]),r,e*9,.07,{bus:ni,at:.6});if(n){let l=[1,0,0,.6,0,.7,1,0][Xi%8];l&&(Me("sine",120,r,.3,.6*l,{bus:ni,to:44,td:.12,rev:.2}),ln(r,.09,.2*l,"lowpass",900,{bus:ni})),Xi%4===2&&ln(r,.05,.09,"highpass",5e3,{bus:ni}),Xi%2===0&&Me("sawtooth",ui(ur-12+o[0]+(Xi%8===6?1:0)),r,e*.9,.09,{bus:ni,lp:1100,lp2:250});let c=Qg[(Xi>>1)%32];c!==null&&Xi%2===0&&s%8>3&&Me("sawtooth",ui(ur+12+c),r,e*2,.045,{bus:ni,at:.03,lp:1900,rev:.6})}else{let l=(t?nS:Qg)[i];l!==null&&a&&jg(ur+12+l,r,t?.1:.14),!t&&i%4===2&&jg(ur+o[(i>>2)%3],r,.06,1),ia==="moor"&&i%16===0&&Me("sine",ui(ur+24+o[1]),r,e*12,.03,{bus:ni,at:1,rev:.8}),ia==="shard"&&i%8===0&&Me("triangle",ui(ur+19+o[2]),r,e*9,.025,{bus:ni,at:1.2,rev:1})}Xi++,na+=e}}var sp={swing(n){let t=Ie();ln(t,n?.34:.2,n?.3:.17,"bandpass",n?260:620,{to:n?900:2100,q:1.3,at:.05})},hit(n){let t=Ie();ln(t,.12,.42,"lowpass",n?1300:800,{to:200}),Me("sine",130,t,.14,.45,{to:50}),n||sp.clank(.6)},hurt(){let n=Ie();Me("sawtooth",190,n,.22,.12,{to:110,lp:900}),ln(n,.15,.2,"bandpass",700,{q:2})},clank(n=1){let t=Ie(),e=900+Math.random()*500;for(let i of[1,1.58,2.31,3.17])Me("square",e*i,t,.1+.12/i,.045*n/i,{lp:7e3,rev:.3});ln(t,.04,.25*n,"highpass",3e3)},block(){let n=Ie();Me("sine",210,n,.12,.4,{to:90}),ln(n,.09,.35,"bandpass",1100,{q:1.2}),sp.clank(.7)},parry(){let n=Ie();for(let t of[1,1.5,2.76,4.1,5.4])Me("sine",1180*t,n,.9/t+.15,.13/t,{rev:.8});ln(n,.05,.4,"highpass",4200,{rev:.4})},break(){let n=Ie();ln(n,.3,.5,"lowpass",1500,{to:150}),Me("sine",100,n,.3,.5,{to:35})},loose(n){let t=Ie();Me("triangle",n?150:210,t,.16,.35,{to:80}),ln(t,.18,.2,"bandpass",1500,{to:3500,q:1})},thud(){let n=Ie();Me("sine",180,n,.07,.25,{to:80}),ln(n,.06,.14,"lowpass",1200)},click(){let n=Ie();ln(n,.04,.3,"highpass",2500),Me("square",300,n+.03,.03,.1)},step(n,t){let e=Ie();ln(e,.09,n?.085:.045,t==="water"?"bandpass":"lowpass",t==="stone"?1500:t==="water"?1200:620,{to:240}),t==="stone"&&ln(e,.025,.05,"highpass",3e3)},hoof(){let n=Ie();Me("sine",130,n,.07,.22,{to:60}),ln(n,.05,.1,"lowpass",1100)},die(n){let t=Ie();Me("sawtooth",n?120:170,t,.5,.1,{to:55,lp:700,rev:.3}),ln(t+.3,.25,.35,"lowpass",500)},horn(n=0){let t=Ie();for(let e of[1,2.01,3.02])Me("sawtooth",146*e,t,2,.12/e*(1-n*.6),{at:.18,lp:800,rev:1});Me("sawtooth",174,t+.9,1.6,.1*(1-n*.6),{at:.15,lp:700,rev:1})},spot(){let n=Ie();Me("sine",330,n,.5,.12,{to:350,rev:.6}),Me("sine",349,n,.5,.12,{rev:.6})},bell(){for(let n=0;n<6;n++){let t=Ie()+n*1.9;for(let[e,i,s]of[[.5,.3,6],[1,.32,5],[1.19,.2,4],[1.5,.15,3.4],[2,.2,3],[2.66,.1,2],[4.1,.05,1]])Me("sine",196*e,t,s,i*.7*(1-n*.09),{rev:.7});ln(t,.05,.2,"bandpass",2e3)}},skill(){let n=Ie();[0,7,12].forEach((t,e)=>Me("triangle",ui(74+t),n+e*.09,.7,.11,{rev:.7}))},rank(){let n=Ie();[0,5,7,12,7,12,17].forEach((t,e)=>{Me("sawtooth",ui(62+t),n+e*.2,.6,.07,{at:.04,lp:1800,rev:.6}),Me("sawtooth",ui(50+t),n+e*.2,.6,.06,{at:.04,lp:1200,rev:.5})})},loot(){let n=Ie();for(let t=0;t<4;t++)Me("sine",2600+Math.random()*1600,n+t*.05,.12,.06)},chest(){let n=Ie();Me("sawtooth",90,n,.4,.1,{to:150,lp:600}),ln(n+.3,.1,.2,"lowpass",900)},pick(){ln(Ie(),.14,.16,"bandpass",2600,{to:1100})},heal(){let n=Ie();[0,3,7].forEach((t,e)=>Me("sine",ui(62+t),n+e*.1,.6,.1,{rev:.5}))},hone(){let n=Ie();for(let t=0;t<3;t++)ln(n+t*.22,.18,.16,"bandpass",3800,{to:5600,q:3})},whistle(){let n=Ie();Me("sine",1500,n,.3,.1,{to:2300,rev:.4}),Me("sine",2300,n+.32,.25,.1,{to:1700,rev:.4})},dodge(){ln(Ie(),.2,.12,"lowpass",700,{at:.04})},dice(){let n=Ie();for(let t=0;t<5;t++)ln(n+t*.06+Math.random()*.03,.03,.22,"bandpass",1800+Math.random()*900,{q:3})},ui(){Me("sine",520,Ie(),.05,.05)},over(){let n=Ie();[7,3,2,0].forEach((t,e)=>Me("triangle",ui(50+t),n+e*.35,1.2,.18,{rev:.8}))}},nx=new Proxy(sp,{get:(n,t)=>(...e)=>{Ce&&Ce.state==="running"&&n[t](...e)}});var hx="Oathwatch",ca="oathwatch",hn=nx;document.title=hx;var He=n=>document.getElementById(n),ds=new URLSearchParams(location.search),pr=matchMedia("(pointer:coarse)").matches||ds.has("touch");He("name").textContent=hx;pr&&document.body.classList.add("touch");var ha={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},ce=(n,t={},...e)=>{let i=Object.assign(document.createElement(n),t);return i.append(...e),i},$i;try{$i=new Yh({canvas:He("c"),antialias:!1,powerPreference:"high-performance"})}catch{throw He("title").hidden=!0,document.body.append(ce("div",{id:"err",textContent:"This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."})),new Error("no webgl")}$i.shadowMap.enabled=!0;$i.shadowMap.type=Lr;$i.toneMapping=gi;$i.outputColorSpace=Sr;$i.info.autoReset=!0;var qn=new Ms,Pe=new Gn(60,1,.08,2600),gp=new Kh($i),Yi=new jh;ds.has("q")&&(Yi.level=Zt(+ds.get("q")|0,0,tu.length-1),Yi.done=!0,Yi.limit=1e9);var fp=document.querySelector("#start .go"),ix=!1;await xg(n=>{ix||(fp.textContent=`Loading ${Math.round(n*100)}%`)}).catch(n=>{throw ix=!0,fp.textContent="Some of the game did not load. Check your connection and reload the page.",n});Jg();fp.textContent="Building the valley\u2026";await new Promise(n=>setTimeout(n,30));var qe=$0(),Qr=Ig(qn,qe),oS=Lg(qn,Qr.tH),ux=Pg(qn,qe),ap=Dg(qn,qe),On=Ng(qn,$i),qi=new hu(qn),ot=ru(qe,1,ha.get(ca)),_e="title",di=2.6,dr=-.06,fr=ha.get(ca+"View")==="1",vu=3.6,Ti=0,Au=0,Cu=0,dx=-1,fx="",sx="",oa=0,Iu=0,Ru=40,Kr=0,Cl=0,pp=0,Mu=0,rx=0;ds.has("hour")&&(ot.clock=+ds.get("hour"));if(ds.has("at")){let n=en(ds.get("at"));n&&(ot.p.x=n.x-n.r-12,ot.p.z=n.z)}ds.has("rain")&&(oa=Iu=1,Ru=1e9);var aS=Ug(),lS=new xn(.95,1.35).translate(0,.78,0);for(let n of qe.fires)for(let t=0;t<3;t++){let e=new Ae(lS,aS);e.position.set(n.x,n.y,n.z),e.rotation.y=t*1.05,e.renderOrder=3,qn.add(e)}var cS=[0,1].map(()=>{let n=new Qa("#ff8a3a",0,22,1.6);return qn.add(n),n}),Os=new Map,Pu=new ea(!1);qn.add(Pu.g);var hS=uu(),uS=ls(1,.2),lp=[];function Lu(){let n=innerWidth,t=innerHeight,e=tu[Yi.level],i=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*t)),2),s=Math.max(2,Math.round(n*i)),r=Math.max(2,Math.round(t*i));$i.setPixelRatio(1),$i.setSize(s,r,!1),gp.size(s,r,e),Pe.aspect=n/t,Pe.updateProjectionMatrix(),Qr.grass.geometry.instanceCount=[16e3,34e3,56e3,76e3,9e4][Yi.level],Qr.turf.geometry.instanceCount=[6e3,18e3,32e3,46e3,6e4][Yi.level];let o=Math.min(e.shadow,2048);On.sun.shadow.mapSize.x!==o&&(On.sun.shadow.mapSize.set(o,o),On.sun.shadow.map?.dispose(),On.sun.shadow.map=null),dx=Yi.level,qi.h.value=r*.9}addEventListener("resize",Lu);Lu();var Pl=new Set,Ct={atk:!1,guard:!1,dir:iu,ax:0,ay:0,sx:0,sy:0,crouch:!1,use:!1,heal:!1,hone:!1,dodge:!1,horse:!1,swap:null},Ll=()=>document.pointerLockElement===He("c"),px=()=>{if(!pr&&_e==="play"&&!Ll())try{He("c").requestPointerLock?.()?.catch?.(()=>{})}catch{}},Du=(n,t,e)=>{let i=Kr>.5?.55:1;di-=n*e*i,dr=Zt(dr-t*e*i,-1.25,1.1),Ct.ax+=n,Ct.ay+=t,Math.hypot(Ct.ax,Ct.ay)>13&&(Ct.dir=Math.abs(Ct.ax)>Math.abs(Ct.ay)?Ct.ax>0?iu:Mf:Ct.ay<0?Bo:zo,Ct.ax*=.2,Ct.ay*=.2)};addEventListener("mousemove",n=>{Ll()&&Du(n.movementX,n.movementY,.0022)});He("c").addEventListener("mousedown",n=>{if(!(_e!=="play"||pr)){if(!Ll()){px();return}n.button===0&&(Ct.atk=!0),n.button===2&&(Ct.guard=!0)}});addEventListener("mouseup",n=>{n.button===0&&(Ct.atk=!1),n.button===2&&(Ct.guard=!1)});addEventListener("contextmenu",n=>n.preventDefault());var mx=()=>zr.filter(n=>ot.arms[n]!==void 0),Nu=n=>{let t=mx();Ct.swap=t[(t.indexOf(ot.p.w)+n+t.length)%t.length]};addEventListener("wheel",n=>{_e==="play"&&Nu(n.deltaY>0?1:-1)},{passive:!0});var Uu=()=>{fr=!fr,ha.set(ca+"View",fr?"1":"0")};addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey&&n.code!=="ControlLeft"||n.metaKey)return;let t=n.code;if(["Tab","Space","ArrowUp","ArrowDown","AltLeft"].includes(t)&&_e!=="title"&&n.preventDefault(),t==="KeyN"&&_e!=="title")return void rp();if(_e==="talk"){let e=+t.slice(-1);/^(Digit|Numpad)[1-9]$/.test(t)&&_p(e-1),t==="Escape"&&(ot.talk=null);return}if(_e==="book"&&["Tab","KeyM","Escape","KeyJ"].includes(t)||_e==="pause"&&t==="Escape")return mn("play");if(_e==="dead"&&["Space","Enter","KeyR","KeyE"].includes(t))return xp();_e==="play"&&(Pl.add(t),t==="KeyE"&&(Ct.use=!0),t==="KeyQ"&&(Ct.heal=!0),t==="KeyR"&&(Ct.hone=!0),t==="Space"&&(Ct.dodge=!0),t==="KeyH"&&(Ct.horse=!0),t==="KeyC"&&(Ct.crouch=!Ct.crouch),t==="KeyV"&&Uu(),(t==="Tab"||t==="KeyM"||t==="KeyJ")&&mn("book"),(t==="Escape"||t==="KeyP")&&mn("pause"),/^Digit[1-6]$/.test(t)&&(Ct.swap=zr[+t.slice(-1)-1]))});addEventListener("keyup",n=>Pl.delete(n.code));addEventListener("blur",()=>{Pl.clear(),Ct.atk=Ct.guard=!1});document.addEventListener("pointerlockchange",()=>{!Ll()&&_e==="play"&&!pr&&mn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden?(_e==="play"&&mn("pause"),op(!0),Dl()):op(!1)});if(pr){let n=He("touch");n.hidden=!1,n.style.display="none";let t=ce("div",{id:"stick",hidden:!0},ce("i"));n.append(t);let e=null,i=null,s=0,r=0,o=0,a=0,l=(d,u,f,m)=>{let _=ce("button",{textContent:d,style:u});_.addEventListener("pointerdown",g=>{g.stopPropagation(),_.classList.add("on"),f(),_.setPointerCapture(g.pointerId),i??=null,_.lx=g.clientX,_.ly=g.clientY}),_.addEventListener("pointermove",g=>{_.classList.contains("on")&&(Du(g.clientX-_.lx,g.clientY-_.ly,.005),_.lx=g.clientX,_.ly=g.clientY)});let p=()=>{_.classList.remove("on"),m?.()};_.addEventListener("pointerup",p),_.addEventListener("pointercancel",p),n.append(_)};l("Strike","right:24px;bottom:96px;width:78px;height:78px",()=>Ct.atk=!0,()=>Ct.atk=!1),l("Guard","right:112px;bottom:52px",()=>Ct.guard=!0,()=>Ct.guard=!1),l("Dodge","right:30px;bottom:22px",()=>Ct.dodge=!0),l("Use","right:116px;bottom:130px",()=>Ct.use=!0),l("Salve","right:34px;bottom:190px;width:52px;height:52px",()=>Ct.heal=!0),l("Arms","right:100px;bottom:206px;width:52px;height:52px",()=>Nu(1)),l("Horse","right:12px;top:12px;width:50px;height:50px;font-size:12px",()=>Ct.horse=!0),l("Map","right:70px;top:12px;width:50px;height:50px;font-size:12px",()=>mn("book")),l("View","right:128px;top:12px;width:50px;height:50px;font-size:12px",Uu),l("Menu","right:186px;top:12px;width:50px;height:50px;font-size:12px",()=>mn("pause"));let c=He("c");c.addEventListener("pointerdown",d=>{_e==="play"&&(c.setPointerCapture(d.pointerId),d.clientX<innerWidth*.45&&e===null?(e=d.pointerId,s=d.clientX,r=d.clientY,t.hidden=!1,t.style.left=s+"px",t.style.top=r+"px",t.firstChild.style.transform=""):i===null&&(i=d.pointerId,o=d.clientX,a=d.clientY))}),c.addEventListener("pointermove",d=>{if(d.pointerId===e){let u=(d.clientX-s)/48,f=(d.clientY-r)/48,m=Math.max(1,Math.hypot(u,f));Ct.sx=u/m,Ct.sy=f/m,Ct.far=Math.hypot(u,f)>1.5,t.firstChild.style.transform=`translate(${Ct.sx*48}px,${Ct.sy*48}px)`}d.pointerId===i&&(Du(d.clientX-o,d.clientY-a,.005),o=d.clientX,a=d.clientY)});let h=d=>{d.pointerId===e&&(e=null,Ct.sx=Ct.sy=0,Ct.far=!1,t.hidden=!0),d.pointerId===i&&(i=null)};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h)}var ox={b:[]};function dS(n){let t=[...navigator.getGamepads?.()||[]].find(r=>r?.connected&&r.mapping==="standard");if(!t)return null;let e=r=>Math.abs(r)<.16?0:r,i=t.buttons.map(r=>r.pressed),s=r=>i[r]&&!ox.b[r];if(_e==="play")Du(e(t.axes[2])*900*n,e(t.axes[3])*700*n,.003),s(0)&&(Ct.use=!0),s(1)&&(Ct.dodge=!0),s(2)&&(Ct.heal=!0),s(3)&&(Ct.horse=!0),s(4)&&Nu(-1),s(5)&&Nu(1),s(11)&&(Ct.crouch=!Ct.crouch),s(12)&&Uu(),s(8)?mn("book"):s(9)&&mn("pause");else if(_e==="talk")for(let[r,o]of[[0,0],[2,1],[3,2],[1,3]])s(r)&&_p(o);else _e==="dead"&&s(0)?xp():["book","pause"].includes(_e)&&(s(1)||s(8)||s(9))&&mn("play");return ox.b=i,{x:e(t.axes[0]),y:e(t.axes[1]),atk:i[7],guard:i[6],run:i[10]}}var Dl=()=>{_e!=="title"&&ot.p.hp>0&&ha.set(ca,bf(ot))};function mn(n){if(n!==_e){_e=n,Pl.clear(),Ct.atk=Ct.guard=!1;for(let t of["talk","book","pause","dead"])He(t).hidden=n!==t;He("title").hidden=n!=="title",He("hud").hidden=n==="title",pr&&(He("touch").style.display=n==="play"?"":"none"),n==="play"?(px(),He("c").focus()):Ll()&&document.exitPointerLock(),n==="book"&&gS(),n==="pause"&&gx(),n==="dead"&&pS()}}function mp(n){tx(),n&&(ha.set(ca,""),ot=ru(qe,Math.random()*1e6|0),di=2.6),mn("play"),ot.met.captain||En(ot,"Report to Captain Marrin by the long house table.","good")}function fS(){let n=He("start");n.textContent="";let t=!!ha.get(ca);t&&n.append(ce("button",{className:"go",textContent:"Continue",onclick:()=>mp(!1)},ce("small",{textContent:`  ${jn[ot.rank].name}, day ${ot.day}`})));let e=!1,i=ce("button",{className:"go",textContent:t?"Start over":"Take the oath",onclick:()=>{if(t&&!e){e=!0,i.textContent="Start over and lose your saved soldier?";return}mp(!0)}});n.append(i),n.firstChild.focus()}function pS(){let n=ot.killer,t=He("dead");t.textContent="",hn.over(),t.append(ce("h2",{textContent:"You have fallen"})),n&&t.append(ce("p",{textContent:`${n.name} had ${Math.max(1,Math.round(n.left*100))}% of their strength left${n.others>1?`, with ${n.others-1} more standing`:""}.`}),ce("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${n.left})"></i>`}));let e=ce("button",{className:"btn",textContent:"Get back up",onclick:xp});t.append(e),e.focus()}function xp(){Rf(ot);for(let[n,t]of Os)qn.remove(t.g),Os.delete(n);mn("play")}function gx(){let n=He("pause");n.textContent="";let t=pr?[["Left thumb","Walk. Push further to run."],["Right thumb","Look. Your last swipe picks the side of the blow or guard."],["Strike","Hold to wind up, let go to swing"],["Guard","Raise it just as the blow lands to parry"]]:[["W A S D","Move. Shift runs, C crouches."],["Mouse","Look. Your last flick picks the side: left, right, up, or down to thrust."],["Left button","Hold to wind up, let go to swing. Draws the bow."],["Right button","Guard. Raise it just as the blow lands to parry. It also takes back a wind-up."],["Space","Dodge"],["1 to 6, wheel","Change weapon"],["E","Talk, take, ring, ride"],["Q / R","Use a salve / sharpen your weapon"],["H","Whistle for your horse"],["V","Third person or first person"],["Tab","Map and soldier's book"],["N","Sound on or off"]],e=ce("dl");for(let[s,r]of t)e.append(ce("dt",{textContent:s}),ce("dd",{textContent:r}));let i=ce("button",{className:"btn",textContent:"Return",onclick:()=>mn("play")});n.append(ce("h2",{textContent:"Resting"}),e,ce("p",{textContent:"A shield stops a blow from any side. Without one, match the red mark. The game saves as you go."}),ce("div",{className:"btns"},i,ce("button",{className:"btn",textContent:fr?"Switch to third person":"Switch to first person",onclick:()=>{Uu(),gx()}}),ce("button",{className:"btn",textContent:"Sound on or off",onclick:()=>rp()}))),i.focus(),Dl()}var bu;function mS(n){let t=ai+1;if(!bu){bu=ce("canvas",{width:t,height:t});let l=bu.getContext("2d"),c=l.createImageData(t,t);for(let h=0;h<t;h++)for(let d=0;d<t;d++){let u=h*t+d,f=qe.H[u],m=qe.H[Math.min(u+1,t*t-1)],_=Zt(.78+(f-m)*.16,.45,1.15),p=f<0,g=Qr.map,y=[203,184,146];for(let b=0;b<3;b++)c.data[u*4+b]=(p?[92,112,112][b]:ge(y[b],g[u*4+b]*1.25,.42))*(p?1:_);c.data[u*4+3]=255}l.putImageData(c,0,0),l.fillStyle="rgba(40,46,24,.5)";for(let h of qe.trees)l.fillRect((h.x+on)/on/2*t,(h.z+on)/on/2*t,1,1)}let e=n.width=n.height=1e3,i=n.getContext("2d"),s=(l,c)=>[(l+on)/on/2*e,(c+on)/on/2*e];i.imageSmoothingQuality="high",i.drawImage(bu,0,0,e,e),i.font="24px Palatino Linotype, Palatino, Georgia, serif",i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(226,210,172,.85)";let r=(l,c,h,d="#2a1f12")=>{i.strokeText(l,c,h),i.fillStyle=d,i.fillText(l,c,h)};for(let l of Kn){let[c,h]=s(l.x,l.z),d=qe.bells.find(u=>u.id===l.id);i.fillStyle=d?d.rung?"#a5651a":"#7c2416":"#3a2c1a",i.beginPath(),i.arc(c,h,d?9:6,0,7),i.fill(),r(l.name,Zt(c,110,e-110),h-16)}for(let l of qe.chests)if(l.known&&!l.open){let[c,h]=s(l.x,l.z);r("\xD7",c,h+8,"#7c2416")}if(ot.duty){let l=ot.duty.done?en("home"):ot.duty,[c,h]=s(l.x,l.z);i.strokeStyle="#a3301a",i.lineWidth=4,i.beginPath(),i.arc(c,h,24,0,7),i.stroke()}let[o,a]=s(ot.p.x,ot.p.z);i.save(),i.translate(o,a),i.rotate(Math.PI-di),i.fillStyle="#14202a",i.strokeStyle="#f2e6c8",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.closePath(),i.stroke(),i.fill(),i.restore()}function gS(){let n=He("book"),t=ce("canvas");n.textContent="",mS(t);let e=ce("div"),i=Hr(ot),s=(h,...d)=>e.append(ce("section",{},ce("h2",{textContent:h}),...d)),r=h=>ce("p",{textContent:h});s(`${jn[ot.rank].name} of the Watch`,r(`Day ${ot.day}. ${ot.duties} ${ot.duties===1?"duty":"duties"} done, ${Rs(ot)} of 3 bells retaken, ${ot.owed} coins of pay waiting.`),r(`People here ${ot.standing<0?"do not trust you":ot.standing<10?"do not know you yet":ot.standing<45?"are glad when you pass":ot.standing<90?"speak well of you":"name their children after you"}.${i?` Next rank: ${i.name}.`:""}`),r(ot.duty?ot.duty.done?"Report to Captain Marrin.":ot.duty.text:"No assignment. Captain Marrin gives them out in Sallow End."));let o=Object.entries(Go).map(([h,d])=>ce("div",{className:"row"},ce("span",{textContent:d}),ce("span",{textContent:nn(ot,h)}),ce("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${Zt(ot.skill[h].xp/_l(ot.skill[h].lv))})"></i>`})));s("Skills",r("They improve with use."),...o);let a=ot.bag;s("Pack",r(`${a.coin} coins, ${a.salve} salve, ${a.stone} whetstones, ${a.arrows} arrows, ${a.bolts} bolts, ${a.meat} venison. Wearing: ${er[ot.armorLv].name.toLowerCase()}.`),...mx().map(h=>ce("div",{className:"row"},ce("span",{textContent:bi[h].name}),ce("span",{textContent:Math.round(ot.arms[h]*100)+"%"}),ce("div",{className:"bar",innerHTML:`<i style="transform:scaleX(${ot.arms[h]})"></i>`})))),ot.herb&&e.lastChild.append(r("One sprig of bellwort."));let l=Ts(ot,60).length>0;s("Travel",r(l?"Not with enemies close by.":"Ride to a bell of the Watch. It takes time."),ce("div",{className:"btns"},...qe.bells.filter(h=>h.rung).map(h=>ce("button",{className:"btn",textContent:en(h.id).name,disabled:l,onclick:()=>{let d=Math.hypot(h.x-ot.p.x,h.z-ot.p.z);ot.clock+=d/110,ot.clock>=24&&(ot.clock-=24,ot.day++),ot.p.mount=!1,ot.p.x=h.x+5,ot.p.z=h.z+9,ot.horse.x=h.x+9,ot.horse.z=h.z+10,as(ot).forEach((u,f)=>{u.x=ot.p.x+1.5+f,u.z=ot.p.z+2}),mn("play")}})))),n.append(ce("div",{},t),e);let c=ce("button",{className:"btn",textContent:"Close",onclick:()=>mn("play")});e.append(c),c.focus(),Dl()}var cp="";function xx(){let n=Lf(ot);if(!n){cp="",_e==="talk"&&mn("play");return}_e==="play"&&mn("talk");let t=JSON.stringify([ot.talk,n.text,n.opts.map(i=>i.label+i.off)]);if(t===cp)return;cp=t;let e=He("talk");e.textContent="",e.append(ce("h2",{textContent:n.name}),ce("p",{textContent:n.text}),...n.opts.map((i,s)=>ce("button",{className:"opt",disabled:i.off,onclick:()=>_p(s)},ce("kbd",{textContent:s+1}),i.label))),e.querySelector("button:not(:disabled)")?.focus()}var _p=n=>{hn.ui(),cg(ot,n),xx()},Rl=(n,t="")=>{let e=He("log"),i=ce("div",{className:t,textContent:n});for(i.onanimationend=()=>i.remove(),e.append(i);e.children.length>5;)e.firstChild.remove()},ax=Object.fromEntries(["N","E","S","W"].map((n,t)=>[n,[Math.PI,Math.PI/2,0,-Math.PI/2][t]])),Il=new Map;function wu(n,t,e,i){let s=Il.get(n);s||Il.set(n,s=He("compass").appendChild(ce("span",{className:i}))),s.textContent!==t&&(s.textContent=t);let r=Qn(di,e);s.style.left=50+r/1.15*50+"%",s.style.display=Math.abs(r)<1.2?"":"none",s.seen=!0}var _x=[...document.querySelectorAll(".dir")],lx=[[0,-44],[44,0],[-44,0],[0,44]];_x.forEach((n,t)=>n.style.transform=`translate(${lx[t][0]}px,${lx[t][1]}px)`);var Su=(n,t)=>{document.querySelector(n+" i").style.transform=`scaleX(${Zt(t)})`};function xS(){let n=ot.p,t=Tn(n);Su(".hp",n.hp/n.max),Su(".st",n.st/100),Su(".wp",ot.arms[n.w]??1);let e=`<b>${t.name}</b>${t.ammo?` ${ot.bag[t.ammo]} ${t.ammo}`:""}${ot.bag.salve?`, ${ot.bag.salve} salve`:""}`;He("arms").innerHTML!==e&&(He("arms").innerHTML=e);let i=ot.near?(pr?"":"<kbd>E</kbd>")+ot.near.label:"";He("use").innerHTML!==i&&(He("use").innerHTML=i);let s=ot.duty,r=s?s.done?"Report to Captain Marrin":s.text:ot.met.captain?"Ask Captain Marrin for an assignment, or go your own way":"Report to Captain Marrin";He("task").textContent!==r&&(He("task").textContent=r);for(let y of Il.values())y.seen=!1;for(let y in ax)wu(y,y,ax[y],"");let o=y=>Math.atan2(y.x-n.x,y.z-n.z);for(let y of Kn)Math.hypot(y.x-n.x,y.z-n.z)<190&&Math.hypot(y.x-n.x,y.z-n.z)>y.r&&wu(y.id,y.name,o(y),"pl");let a=ot.f.find(y=>y.role==="captain"),l=s&&!s.done?s:s?.done||!ot.met.captain?a:null;l&&Math.hypot(l.x-n.x,l.z-n.z)>5&&wu("goal","\u25C6",o(l),"m");for(let y of ot.f)y.aware&&y.hp>0&&As(y,n)&&Math.hypot(y.x-n.x,y.z-n.z)<40&&wu("f"+y.id,"\u25CF",o(y),"e");for(let[y,b]of Il)b.seen||(b.remove(),Il.delete(y));let c=n.guard?n.gdir:["wind","strike"].includes(n.act?.k)?n.act.dir:Ct.dir,h=Vi(ot)&&!t.ammo,d=-1,u=!1,f=9;for(let y of ot.f)if(y.hp>0&&y.foe===n.id&&(y.act?.k==="wind"||y.act?.k==="strike"&&!y.act.hit)&&!Tn(y).ammo&&Math.hypot(y.x-n.x,y.z-n.z)<Tn(y).reach+2){let b=y.act.k==="wind"?y.k.wind-y.act.t:0;b<f&&(f=b,d=vl[y.act.dir],u=b<.12)}_x.forEach((y,b)=>{y.classList.toggle("my",h&&b===c),y.classList.toggle("in",b===d),y.classList.toggle("now",b===d&&u)}),Cl-=1/60;let m=ot.f.find(y=>y.id===pp);He("foe").hidden=!(m&&Cl>0),m&&Cl>0&&(He("foe").firstChild.textContent=m.name,Su("#foe",m.hp/m.max));let _=xl(n.x,n.z),p=Kn.find(y=>Math.hypot(y.x-n.x,y.z-n.z)<y.r+6),g=p?.name??gf[_];if(g!==sx){sx=g;let y=He("place");y.textContent=g,p&&y.append(ce("small",{textContent:gf[_]})),y.classList.add("on"),clearTimeout(y.t),y.t=setTimeout(()=>y.classList.remove("on"),3200)}fx=_}var hp=[3.2,2.2,1],_S=[.16,.012,.008],yS=[.06,.055,.03];function vS(){let n=ot.p;for(let t of ot.ev.splice(0)){let e=t.x===void 0?0:Math.hypot(t.x-n.x,t.z-n.z),i=e<32;if(t.t==="say")Rl(t.text,t.kind);else if(t.t==="skill")Rl(`${Go[t.k]} is now ${t.lv}`,"good"),hn.skill();else if(t.t==="save")Dl();else if(t.t==="rank")hn.rank();else if(t.t==="duty")hn.skill();else if(t.t==="hit"){if(!i)continue;qi.burst(t.glance?10:16,t.x,t.y,t.z,t.glance?3.5:2,t.glance?.035:.05,.45,t.glance?hp:t.host?yS:_S),hn.hit(!t.glance),t.you?(Ti=Math.min(1,.3+t.n*.02),Au=.8,hn.hurt()):t.by===n.id&&(pp=t.id,Cl=6,Cu=.045,Ti=Math.max(Ti,.14))}else if(t.t==="parry"){if(!i)continue;qi.burst(26,t.x,t.y,t.z,4.5,.035,.4,hp),hn.parry(),t.you&&(Cu=.12,Ti=Math.max(Ti,.22),pp=t.by,Cl=6)}else if(t.t==="block"||t.t==="clank"){if(!i)continue;qi.burst(9,t.x,t.y,t.z,3,.03,.3,hp),hn.block(),t.you&&(Ti=Math.max(Ti,.25))}else t.t==="break"?(hn.break(),Ti=.7):t.t==="swing"?i&&hn.swing(t.big):t.t==="loose"?i&&hn.loose(t.w==="crossbow"):t.t==="thud"?i&&hn.thud():t.t==="die"?i&&hn.die(t.kind&&su[t.kind].side==="host"):t.t==="horn"?hn.horn(Zt(e/60)):t.t==="spot"?i&&hn.spot():t.t==="dodge"?t.id===n.id&&hn.dodge():t.t==="head"?Rl("Head shot","good"):t.t==="bell"?(hn.bell(),Fs={i:qe.bells.findIndex(s=>s.id===t.id),t:0},Rl(`${qe.bells[Fs.i].name} rings again. The Watch takes the post.`,"good"),Iu=0,t.all&&setTimeout(()=>Rl("All the bells answer one another across the valley. Captain Marrin will want to hear it from you.","good"),5e3)):["loot","chest","pick","heal","hone","whistle","click","dice"].includes(t.t)&&hn[t.t]()}}var Fs=null,up=0,us=new U,yp=new U,la=new U,dp=new U,Eu=new U,Jr=new U,sa=null,aa={};function MS(n,t){if(aa.eye){Pe.position.set(...aa.eye),Pe.lookAt(...aa.at),Pe.fov=aa.fov??40,Pe.near=.05,Pe.updateProjectionMatrix(),aa.each?.(n,t);return}let e=ot.p;if(_e==="title"){let u=t*.012+2.2,f=Gi.x-19,m=23;Pe.position.set(f+Math.sin(u)*2.5,qe.ground(f,m)+4.2,m+Math.cos(u)*2.5),Pe.lookAt(Gi.x+34,9.5,-26),Pe.fov=50,Pe.updateProjectionMatrix();return}let i=_e==="talk"&&ot.talk&&ot.f.find(u=>u.id===ot.talk.id);if(i){let u=Math.atan2(e.x-i.x,e.z-i.z)+.34,f=i.y+(Os.get(i.id)?.eye??1.64)*(i.size??1);Pe.position.set(i.x+Math.sin(u)*1.3,f-.02,i.z+Math.cos(u)*1.3),Pe.lookAt(i.x+Math.cos(u)*.02,f-.24,i.z-Math.sin(u)*.02),Pe.fov=44,Pe.near=.1,Pe.updateProjectionMatrix();return}let s=Tn(e),r=s.ammo&&(Ct.guard||e.act?.k==="draw")&&!e.mount;Kr+=((r?1:0)-Kr)*Math.min(1,n*9),la.set(Math.sin(di)*Math.cos(dr),Math.sin(dr),Math.cos(di)*Math.cos(dr));let o=-Math.cos(di),a=Math.sin(di),l=Os.get(e.id),c=(l?.eye??1.64)+(e.mount?1.38:0)+0;sa=sa===null||Math.abs(sa-e.y)>4?e.y:ge(sa,e.y,1-Math.exp(-14*n));let h;if(fr&&e.hp>0)us.set(e.x+Math.sin(e.yaw)*.1,sa+(e.mount?2.05:c)+.03,e.z+Math.cos(e.yaw)*.1),h=ge(74,48,Kr)+(e.sprint?4:0),Pe.near=.06;else{let u=_e==="talk"?.95:ge(e.mount?.2:.52,.62,Kr),f=ge(e.mount?5.4:Vi(ot)?3.5:3.1,1.45,Kr);vu+=(f-vu)*Math.min(1,n*4),Eu.set(e.x,sa+(e.mount?2.2:1.62-(e.crouch?.38:0)),e.z),dp.set(Eu.x+o*u,Eu.y,Eu.z+a*u);let m=1;for(let _=1;_<=12;_++){let p=_/12;if(Jr.copy(dp).addScaledVector(la,-vu*p),Jr.y<qe.ground(Jr.x,Jr.z)+.28||qe.inBox(Jr.x,Jr.y,Jr.z,.25)){m=(_-1)/12;break}}Tu=m<Tu?m:ge(Tu,m,Math.min(1,n*4)),us.copy(dp).addScaledVector(la,-vu*Tu),us.y=Math.max(us.y,qe.ground(us.x,us.z)+.25),h=ge(60,44,Kr)+(e.sprint?5:e.mount?ot.horse.v*.7:0),Pe.near=.1}Ti=Math.max(0,Ti-n*2.4);let d=Ti*Ti*.09;us.x+=Math.sin(t*61)*d,us.y+=Math.sin(t*73)*d,Pe.position.copy(us),Pe.lookAt(yp.copy(us).add(la)),Pe.fov+=(h-Pe.fov)*Math.min(1,n*8),Pe.updateProjectionMatrix()}var Tu=1;function bS(n,t){let e=ot.p,i=new Set,s=Vi(ot);Pu.update(ot.horse,n,t);for(let a of ot.f){let l=Math.hypot(a.x-e.x,a.z-e.z);if(l>130&&!a.you)continue;i.add(a.id);let c=Os.get(a.id);if(c&&a.you&&c.key!=="you"+ot.armorLv&&(qn.remove(c.g),c=null),c||(c=a.k.beast?new ea(!0):new Sl(a,ot.armorLv),Os.set(a.id,c),qn.add(c.g)),a.k.beast)c.update(a,n,t);else{let h=Tn(a),d=a.you,u=d&&h.ammo&&(Ct.guard||a.act?.k==="draw");c.update(a,n,{t,far:Math.hypot(a.x-Pe.position.x,a.z-Pe.position.z),ground:qe.ground,seat:Pu.seat,gaze:ot.talk?.id===a.id&&_e==="talk"?Pe.position:null,talk:ot.talk&&_e==="talk"?a.id===ot.talk.id?1:d?2:0:0,fighting:d?s||Ct.atk||Ct.guard:a.aware,pitch:d?dr:a.pitch??0,aim:u,fp:d&&fr&&_e!=="title"&&a.hp>0,look:d?Zt(Qn(di,a.yaw),-1,1)*(s?0:.8):l<6&&!a.aware&&a.side==="watch"?Zt(Qn(Math.atan2(e.x-a.x,e.z-a.z),a.yaw),-1,1):0})}}for(let[a,l]of Os)i.has(a)||(qn.remove(l.g),Os.delete(a));for(;lp.length<ot.shots.length;){let a=new Ae(hS,uS);qn.add(a),lp.push(a)}lp.forEach((a,l)=>{let c=ot.shots[l];a.visible=!!c&&!(c.stuck&&c.t>90),a.visible&&(a.position.set(c.x,c.y,c.z),a.lookAt(yp.set(c.x+c.vx,c.y+c.vy,c.z+c.vz)),a.translateZ(-.6))}),ux.herbs.forEach((a,l)=>a.visible=qe.herbs[l].on),ap.chests.forEach((a,l)=>a.rotation.x+=((qe.chests[l].open?-1.5:0)-a.rotation.x)*Math.min(1,n*4)),ap.banners.forEach(a=>a.g.visible=a.id==="quay"||qe.bells.find(l=>l.id===a.id)?.rung),Fs&&(Fs.t+=n,ap.bells[Fs.i].rotation.z=Math.sin(Fs.t*3.3)*.5*Math.max(0,1-Fs.t/13),Fs.t>13&&(Fs=null));let r=qe.fires.map(a=>({f:a,d:Math.hypot(a.x-Pe.position.x,a.z-Pe.position.z)})).sort((a,l)=>a.d-l.d);cS.forEach((a,l)=>{let c=r[l];a.position.set(c.f.x,c.f.y+1,c.f.z),a.intensity=c.d<70?(9+Math.sin(t*11+l)*1.3+Math.sin(t*23)*.9)*(.35+Ee.night.value):0}),r[0].d<40&&Math.random()<n*9&&qi.add(r[0].f.x+(Math.random()-.5)*.4,r[0].f.y+.7,r[0].f.z+(Math.random()-.5)*.4,(Math.random()-.5)*.5,1.2+Math.random(),(Math.random()-.5)*.5,.025,1.6,[4,1.3,.25]),r[0].d<60&&Math.random()<n*7&&qi.add(r[0].f.x,r[0].f.y+1.4,r[0].f.z,.25+Math.random()*.2,.7,.1,1.1,4,[.28,.27,.26],.09,-.05);let o=e.v;if(o>.4&&e.hp>0&&(up+=o*n/(e.mount?1.25:.62+o*.07),up>1)){up=0;let a=e.y<-.1?"water":e.y>qe.height(e.x,e.z)+.3||qe.roadDist(e.x,e.z)<2?"stone":"";e.mount?(hn.hoof(),o>6&&qi.burst(3,e.x,e.y+.1,e.z,.8,.3,.9,[.3,.25,.18],.18,.3)):e.crouch||hn.step(o>4,a),a==="water"&&qi.burst(8,e.x,0,e.z,1.4,.05,.4,[.6,.65,.65],.7)}Ee.night.value>.5&&fx!=="shard"&&Math.random()<n*7?qi.add(e.x+(Math.random()-.5)*26,e.y+.5+Math.random()*1.6,e.z+(Math.random()-.5)*26,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,.05,3.5,[1.6,2.3,.5]):Ee.night.value<.3&&Math.random()<n*8&&qi.add(e.x+(Math.random()-.5)*22,e.y+Math.random()*4,e.z+(Math.random()-.5)*22,.35,.02,.15,.022,5,[1.1,1,.75],.55),qi.step(n)}var ra=new U,wS=new zt(.55,.03,.01),cx=performance.now();function yx(n){requestAnimationFrame(yx);let t=n-cx,e=Math.min(200,t);cx=n,(!document.hidden&&t<400&&!ds.has("still")&&Yi.frame(e)||dx!==Yi.level)&&Lu();let i=Math.min(.05,e/1e3);i<=0||vx(i,e/1e3)}function vx(n,t){Ee.time.value+=n;let e=Ee.time.value,i=ot.p,s=dS(n);if(Ct.ax*=.9,Ct.ay*=.9,_e==="play"||_e==="talk"||_e==="dead"){let h=E=>Pl.has(E)?1:0,d=h("KeyD")+h("ArrowRight")-h("KeyA")-h("ArrowLeft")+Ct.sx+(s?.x??0),u=h("KeyW")+h("ArrowUp")-h("KeyS")-h("ArrowDown")-Ct.sy-(s?.y??0),f=Math.sin(di),m=Math.cos(di),_=Tn(i),p=Ct.atk||!!s?.atk,g=Ct.guard||!!s?.guard,y=Vi(ot),b=h("ShiftLeft")||h("ShiftRight")||Ct.far||s?.run,M={mx:u*f-d*m,mz:u*m+d*f,yaw:di,pitch:dr+(_.ammo==="arrows"?.022:.012),dir:Ct.dir,atk:p,guard:g,run:b,crouch:Ct.crouch,face:fr||y&&!b||p||g,use:Ct.use,heal:Ct.heal,hone:Ct.hone,dodge:Ct.dodge,horse:Ct.horse,swap:Ct.swap};b&&Ct.crouch&&(Ct.crouch=!1);for(let E of["use","heal","hone","dodge","horse"])Ct[E]=!1;Ct.swap=null,Cu>0&&(Cu-=n,n*=.12),Mu+=n;let A=0;for(;Mu>=1/60&&A++<4;)Mu-=1/60,Cf(ot,M,1/60),M.use=M.heal=M.hone=M.dodge=M.horse=!1,M.swap=null;if(A===0&&(M.use||M.heal||M.hone||M.dodge||M.horse||M.swap))for(let E of["use","heal","hone","dodge","horse","swap"])Ct[E]=M[E];A>4&&(Mu=0),vS(),xx(),i.hp<=0&&ot.over&&ot.time-ot.over>1.1&&_e!=="dead"&&mn("dead"),e-rx>20&&!y&&(rx=e,Dl())}else if(_e==="title"){ot.clock+=n/60;for(let h of ot.f)h.v=0}Ru-=n,Ru<0&&(Ru=70+Math.random()*120,Iu=Math.random()<.28?.5+Math.random()*.5:0),oa+=Zt(Iu-oa,-n*.05,n*.05),Ee.wet.value=oa,Ee.wind.value=.8+oa*.9,_e!=="book"&&_e!=="pause"&&bS(n,e),MS(t>.2?.016:Math.min(.05,t),e);let r=Pe.position;Qr.uC.value.copy(r).addScaledVector(la.set(0,0,-1).applyQuaternion(Pe.quaternion).setY(0).normalize(),30),Qr.uN.value.copy(r).addScaledVector(la,8),ux.near(r.x,r.z,[34,44,58,70,84][Yi.level]),Qr.uF.value.set(i.x,i.z,0,0);let o=xl(r.x,r.z);On.update(ot.clock,_e==="title"?yp.set(Gi.x-8,3,0):i,r,o,n);let a=oS.material.uniforms;a.sunD.value.copy(On.dir),a.sunC.value.copy(On.u.sunC.value),a.sky.value.copy(On.u.top.value),a.hor.value.copy(On.u.hor.value),(_e==="play"||_e==="talk")&&xS(),Au=Math.max(0,Au-t*1.8),Math.floor(e*4)!==Math.floor((e-n)*4)&&ex({region:o,fight:_e!=="title"&&Vi(ot)?1:0,night:Ee.night.value>.5,rain:oa,high:Zt((r.y-14)/35),ride:i.mount?ot.horse.v/12:0,water:1-le(8,60,Math.abs(r.x-vi(r.z))),fire:1-le(2,14,Math.min(...qe.fires.map(h=>Math.hypot(h.x-r.x,h.z-r.z))))}),Pe.updateMatrixWorld(),ra.copy(On.dir).multiplyScalar(500).add(r).project(Pe);let l=ra.z<1&&Math.abs(ra.x)<1.5&&Math.abs(ra.y)<1.5&&On.dir.y>-.05,c=_e==="play"&&i.hp>0?Zt(.45-i.hp/i.max)*(.9+Math.sin(e*5)*.25):0;gp.render(qn,Pe,{time:e,dens:On.dens,low:On.low,fogC:On.fog,sunCol:On.col,sunD:On.dir,sun:[ra.x*.5+.5,ra.y*.5+.5],sunOn:l?1:0,sunVis:0,flash:Math.max(Au,c),ca:.003,fade:1,sat:i.hp>0?.94:.4,tint:wS})}fS();requestAnimationFrame(yx);ds.has("dev")&&(window.OW={scene:qn,people:Os,horse:Pu,Person:Sl,Beast:ea,DEV:aa,get S(){return ot},W:qe,G:If,cam:Pe,tuner:Yi,sky:On,M:Ct,step:vx,begin:mp,setMode:mn,set yaw(n){di=n},set pitch(n){dr=n},set fp(n){fr=n},info:()=>$i.info.render,post:gp});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
