(()=>{var kf=0,Ch=1,Hf=2;var Ls=1,Gf=2,pr=3,is=0,on=1,Je=2,Ds=0,mr=1,Ui=2,Ih=3,Ph=4,dl=5;var Ns=100,Vf=101,Wf=102,Xf=103,qf=104,Yf=200,pl=201,Zf=202,Jf=203,Lh=204,Ma=205,$f=206,Kf=207,jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,No=0,Uo=1,Fo=2,nr=3,Oo=4,Bo=5,zo=6,ko=7,Dh=0,rd=1,ad=2,Gn=0,Nh=1,Uh=2,Fh=3,Oh=4,Bh=5,zh=6,kh=7;var Hh=300,Fi=301,ss=302,Sa=303,ba=304,Zi=1e3,ui=1001,Ho=1002,Be=1003,ml=1004;var Gh=1005;var rn=1006,od=1007;var Oi=1008;var ln=1009,Vh=1010,Wh=1011,gr=1012,gl=1013,ei=1014,cn=1015,Dn=1016,xl=1017,_l=1018,Us=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,ni=1023,fi=1026,_i=1027,vl=1028,yl=1029,rs=1030,Ml=1031;var Sl=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,bl=35840,El=35841,wl=35842,Tl=35843,Al=36196,Rl=37492,Cl=37496,Il=37488,Pl=37489,Ra=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,Ca=36285,jl=36286;var Wr=2300,Go=2301,Lo=2302,xh=2303,_h=2400,vh=2401,yh=2402;var ld=3200;var Ql=0,cd=1,Bi="",_n="srgb",Xr="srgb-linear",qr="linear",be="srgb";var Do=7680;var hd=519,ud=512,fd=513,dd=514,Jh=515,pd=516,md=517,$h=518,Kh=519,gd=35044,jh=35048;var Qh="300 es",Bn=2e3,ir=2001;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($p.Float16Array=Float16Array);function Kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=Yr("canvas");return i.style.display="block",i}var af={},sr=null;function tu(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function _d(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=_d(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=_d(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in af||(af[t]=!0,Vt(...i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd={[No]:No,[Fo]:zo,[Oo]:Oo,[nr]:Bo,[Uo]:Uo,[zo]:Fo,[ko]:ko,[Bo]:nr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,Zr=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function Xc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new I,of=new an,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],w=s[4],S=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*w+l*M,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+u*T,r[4]=c*g+h*w+u*M,r[7]=c*m+h*S+u*x,r[2]=f*_+d*v+p*T,r[5]=f*g+d*w+p*M,r[8]=f*m+d*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Jt,lf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:be,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var pe=em();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=Yr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var im=0,Jc=new I,vn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=rn,a=Oi,o=ni,l=ln,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=xr(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Hh;vn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(d+1)/2,T=(m+1)/2,M=(h+f)/4,x=(u+_)/4,b=(p+g)/4;return w>S&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Wi.crossVectors(n,Cn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Wi.crossVectors(n,Cn)),Wi.normalize(),io.crossVectors(Cn,Wi),s[0]=Wi.x,s[4]=io.x,s[8]=Cn.x,s[1]=Wi.y,s[5]=io.y,s[9]=Cn.y,s[2]=Wi.z,s[6]=io.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],w=n[7],S=n[11],T=n[15],M=s[0],x=s[4],b=s[8],P=s[12],A=s[1],U=s[5],z=s[9],C=s[13],D=s[2],k=s[6],Y=s[10],V=s[14],nt=s[3],Z=s[7],it=s[11],pt=s[15];return r[0]=a*M+o*A+l*D+c*nt,r[4]=a*x+o*U+l*k+c*Z,r[8]=a*b+o*z+l*Y+c*it,r[12]=a*P+o*C+l*V+c*pt,r[1]=h*M+u*A+f*D+d*nt,r[5]=h*x+u*U+f*k+d*Z,r[9]=h*b+u*z+f*Y+d*it,r[13]=h*P+u*C+f*V+d*pt,r[2]=p*M+_*A+g*D+m*nt,r[6]=p*x+_*U+g*k+m*Z,r[10]=p*b+_*z+g*Y+m*it,r[14]=p*P+_*C+g*V+m*pt,r[3]=v*M+w*A+S*D+T*nt,r[7]=v*x+w*U+S*k+T*Z,r[11]=v*b+w*z+S*Y+T*it,r[15]=v*P+w*C+S*V+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=l*d-c*f,w=o*d-c*u,S=o*f-l*u,T=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return e*(_*v-g*w+m*S)-n*(p*v-g*T+m*M)+s*(p*w-_*T+m*x)-r*(p*S-_*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*a,w=e*l-s*a,S=e*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*_-u*p,P=h*g-f*p,A=h*m-d*p,U=u*g-f*_,z=u*m-d*_,C=f*m-d*g,D=v*C-w*z+S*U+T*A-M*P+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(o*C-l*z+c*U)*k,t[1]=(s*z-n*C-r*U)*k,t[2]=(_*x-g*M+m*T)*k,t[3]=(f*M-u*x-d*T)*k,t[4]=(l*A-a*C-c*P)*k,t[5]=(e*C-s*A+r*P)*k,t[6]=(g*S-p*x-m*w)*k,t[7]=(h*x-f*S+d*w)*k,t[8]=(a*z-o*A+c*b)*k,t[9]=(n*A-e*z-r*b)*k,t[10]=(p*M-_*S+m*v)*k,t[11]=(u*S-h*M-d*v)*k,t[12]=(o*P-a*U-l*b)*k,t[13]=(e*U-n*P+s*b)*k,t[14]=(_*w-p*T-g*v)*k,t[15]=(h*T-u*w+f*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,w=l*h,S=l*u,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(d+S)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+w)*x,s[9]=(g-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Bn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ir)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new I,Jn=new me,sm=new I(0,0,0),rm=new I(1,1,1),Wi=new I,io=new I,Cn=new I,hf=new me,uf=new an,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,ff=new I,Vs=new an,Ai=new me,so=new I,Ur=new I,om=new I,lm=new an,df=new I(1,0,0),pf=new I(0,1,0),mf=new I(0,0,1),gf={type:"added"},cm={type:"removed"},Ws={type:"childadded",child:null},$c={type:"childremoved",child:null},Kc=!0,jc=!0,tn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Mn,n=new an,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=jc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ur,so,this.up):Ai.lookAt(so,Ur,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc=t}};tn.DEFAULT_UP=new I(0,1,0);var Qt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=jp(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Qc(a,r,t+1/3),this.g=Qc(a,r,t),this.b=Qc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return pe.workingToColorSpace(pn.copy(this),t),Math.round(se(pn.r*255,0,255))*65536+Math.round(se(pn.g*255,0,255))*256+Math.round(se(pn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=_n){pe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(gs),$n.s===0&&($n.h=gs.h),gs.s===0&&(gs.h=$n.h);let n=Xc($n.h,gs.h,e),s=Xc($n.s,gs.s,e),r=Xc($n.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Tt;Tt.NAMES=Md;var Kr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ji=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new I,Ri=new I,th=new I,Ci=new I,Xs=new I,qs=new I,xf=new I,eh=new I,nh=new I,ih=new I,sh=new Ee,rh=new Ee,ah=new Ee,jr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ri.subVectors(n,e),th.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ri),l=Kn.dot(th),c=Ri.dot(Ri),h=Ri.dot(th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ri.subVectors(t,e),Kn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Kn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),eh.subVectors(t,n);let l=Xs.dot(eh),c=qs.dot(eh);if(l<=0&&c<=0)return e.copy(n);nh.subVectors(t,s);let h=Xs.dot(nh),u=qs.dot(nh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);ih.subVectors(t,r);let d=Xs.dot(ih),p=qs.dot(ih);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(qs,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return xf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(xf,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),ao.subVectors(this.max,Fr),Ys.subVectors(t.a,Fr),Zs.subVectors(t.b,Fr),Js.subVectors(t.c,Fr),!oh(um,Ys,Zs,Js,ao)))return!1;Xi.subVectors(Zs,Ys),qi.subVectors(Js,Zs),xs.subVectors(Ys,Js);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-xs.z,xs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,xs.z,0,-xs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-xs.y,xs.x,0];return oh(e,Ys,Zs,Js,ao)?(oo.crossVectors(Xi,qi),e=[oo.x,oo.y,oo.z],oh(e,Ys,Zs,Js,ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,ro=new pi,Ys=new I,Zs=new I,Js=new I,Xi=new I,qi=new I,xs=new I,Fr=new I,ao=new I,oo=new I,_s=new I,um=[1,0,0,0,1,0,0,0,1];function oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new I,lo=new ct,fm=0,Ze=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?eu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.array)}};var Ss=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bs=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new pi,Or=new I,lh=new I,mi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(lh)),this.expandByPoint(Or.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,On=new me,ch=new tn,$s=new I,In=new pi,Br=new pi,ci=new I,co=new I,ho=new I,Le=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?bs:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,In.min),ho.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(In.min,Br.min),ho.addVectors(In.max,Br.max),In.expandByPoint(co),In.expandByPoint(ho)):(In.expandByPoint(Br.min),In.expandByPoint(Br.max))}In.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ci.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),ci.add($s)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,f=new I,d=new ct,p=new ct,_=new ct,g=new I,m=new I;function v(P,A,U){c[P]=c[A]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(z),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),o[P].add(g),o[A].add(g),o[U].add(g),l[P].add(m),l[A].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,A=w.length;P<A;++P){let U=w[P],z=U.start,C=U.count;for(let D=z,k=Math.min(t.count,z+C);D<k;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new I,T=new I,M=new I,x=new I;function b(P){M.fromBufferAttribute(s,P),x.copy(M);let A=o[P];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),T.crossVectors(x,A);let z=T.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,z)}for(let P=0,A=n.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hh=new I,mm=new I,gm=new Jt,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hh.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,$i=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=mr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Ma,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new I,uh=new I,uo=new I,fo=new I,qo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),fo.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),l=-fo.dot(uo),c=fo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uh).addScaledVector(uo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,S=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,P,A,U,z,C,D,k,Y,V,nt;if(S>=T&&S>=M?(P=l,z=u,k=p,nt=m,l>=0?(x=c,b=h,A=f,U=d,C=_,D=g,Y=v,V=w):(x=h,b=c,A=d,U=f,C=g,D=_,Y=w,V=v)):T>=M?(P=c,z=f,k=_,nt=v,c>=0?(x=h,b=l,A=d,U=u,C=g,D=p,Y=w,V=m):(x=l,b=h,A=u,U=d,C=p,D=g,Y=m,V=w)):(P=h,z=d,k=g,nt=w,h>=0?(x=l,b=c,A=u,U=f,C=p,D=_,Y=m,V=v):(x=c,b=l,A=f,U=u,C=_,D=p,Y=v,V=m)),P===0)return null;let Z=x/P,it=b/P,pt=1/P,It=A-Z*z,qt=U-it*z,$=C-Z*k,O=D-it*k,X=Y-Z*nt,tt=V-it*nt,B=X*O-tt*$,rt=It*tt-qt*X,mt=$*qt-O*It;if(s){if(B<0||rt<0||mt<0)return null}else if((B<0||rt<0||mt<0)&&(B>0||rt>0||mt>0))return null;let st=B+rt+mt;if(st===0)return null;let ht=pt*(B*z+rt*k+mt*nt);return(st>0?ht<0:ht>0)?null:this.at(ht/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_f=new me,vs=new qo,po=new mi,vf=new I,mo=new I,go=new I,xo=new I,yf=new I,Mf=new I,Sf=new I,_o=new ct,vo=new ct,yo=new ct,fh=new Ee,Mo=new Ee,bf=new I,So=new I,he=class extends tn{constructor(t=new Le,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(fh.fromBufferAttribute(a[c],e),o?Mo.addScaledVector(fh,u):Mo.addScaledVector(fh.sub(n),u))}n.add(Mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(po.containsPoint(vs.origin)===!1&&(vs.intersectSphere(po,vf)===null||vs.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),vs.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,T=w;S<T;S+=3){let M=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=bo(this,m,t,n,c,h,u,M,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);s=bo(this,a,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,T=w;S<T;S+=3){let M=S,x=S+1,b=S+2;s=bo(this,m,t,n,c,h,u,M,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=g,w=g+1,S=g+2;s=bo(this,a,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _m(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;So.copy(o),So.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:i}}function bo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,mo),i.getVertexAttribute("position",l,go),i.getVertexAttribute("position",c,xo);let h=_m(i,t,e,n,mo,go,xo,bf);if(h){let u=new I;jr.getBarycoord(bf,mo,go,xo,u),s&&(i.getVertexAttribute("uv",o,_o),i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,yo),h.uv=new ct().addScaledVector(_o,u.x).addScaledVector(vo,u.y).addScaledVector(yo,u.z)),r&&(i.getVertexAttribute("uv1",o,_o),i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,yo),h.uv1=new ct().addScaledVector(_o,u.x).addScaledVector(vo,u.y).addScaledVector(yo,u.z)),a&&(i.getVertexAttribute("normal",o,yf),i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,Sf),h.normal=new I().addScaledVector(yf,u.x).addScaledVector(Mf,u.y).addScaledVector(Sf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};jr.getNormal(mo,go,xo,f.normal),h.face=f,h.barycoord=u}return h}var Es=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new me,Ef=new me,Eo=[],wf=new pi,vm=new me,zr=new he,kr=new mi,Di=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),wf.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),kr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Ef.multiplyMatrices(n,Ks),zr.matrixWorld=Ef,zr.raycast(t,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,vl,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new mi,ym=new ct(.5,.5),wo=new I,ji=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],w=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,m-p,T-v).normalize(),s[1].setComponents(c+a,d+h,m+p,T+v).normalize(),s[2].setComponents(c+o,d+u,m+_,T+w).normalize(),s[3].setComponents(c-o,d-u,m-_,T-w).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,m-g,T-S).normalize();else if(s[4].setComponents(c-l,d-f,m-g,T-S).normalize(),e===Bn)s[5].setComponents(c+l,d+f,m+g,T+S).normalize();else if(e===ir)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=ym.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new me,Yo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends vn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ta=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends vn{constructor(t,e,n=ei,s,r,a,o=Be,l=Be,c,h=fi,u=1){if(h!==fi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends ti{constructor(t,e=ei,n=Fi,s,r,a=Be,o=Be,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function p(_,g,m,v,w,S,T,M,x,b,P){let A=S/x,U=T/b,z=S/2,C=T/2,D=M/2,k=x+1,Y=b+1,V=0,nt=0,Z=new I;for(let it=0;it<Y;it++){let pt=it*U-C;for(let It=0;It<k;It++){let qt=It*A-z;Z[_]=qt*v,Z[g]=pt*w,Z[m]=D,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(It/x),u.push(1-it/b),V+=1}}for(let it=0;it<b;it++)for(let pt=0;pt<x;pt++){let It=f+pt+k*it,qt=f+pt+k*(it+1),$=f+(pt+1)+k*(it+1),O=f+(pt+1)+k*it;l.push(It,qt,O),l.push(qt,$,O),nt+=6}o.addGroup(d,nt,P),d+=nt,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xi=class i extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,g=new I,m=new I;for(let v=0;v<=p;v++){let w=0,S=0,T=0,M=0;if(v<=n){let P=v/n,A=P*Math.PI/2;S=-h-t*Math.cos(A),T=t*Math.sin(A),M=-t*Math.cos(A),w=P*u}else if(v<=n+r){let P=(v-n)/r;S=-h+P*e,T=t,M=0,w=u+P*f}else{let P=(v-n-r)/n,A=P*Math.PI/2;S=h+t*Math.sin(A),T=t*Math.cos(A),M=t*Math.sin(A),w=u+f+P*u}let x=Math.max(0,Math.min(1,w/d)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let P=0;P<=s;P++){let A=P/s,U=A*Math.PI*2,z=Math.sin(U),C=Math.cos(U);m.x=-T*C,m.y=S,m.z=T*z,o.push(m.x,m.y,m.z),g.set(-T*C,M,T*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+b,x)}if(v>0){let P=(v-1)*_;for(let A=0;A<s;A++){let U=P+A,z=P+A+1,C=v*_+A,D=v*_+A+1;a.push(U,z,C),a.push(z,D,C)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ws=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function v(){let S=new I,T=new I,M=0,x=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,U=A*(e-t)+t;for(let z=0;z<=s;z++){let C=z/s,D=C*l+o,k=Math.sin(D),Y=Math.cos(D);T.x=U*k,T.y=-A*n+g,T.z=U*Y,u.push(T.x,T.y,T.z),S.set(k,x,Y).normalize(),f.push(S.x,S.y,S.z),d.push(C,1-A),P.push(p++)}_.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let A=_[P][b],U=_[P+1][b],z=_[P+1][b+1],C=_[P][b+1];(t>0||P!==0)&&(h.push(A,U,C),M+=3),(e>0||P!==r-1)&&(h.push(U,z,C),M+=3)}c.addGroup(m,M,0),m+=M}function w(S){let T=p,M=new ct,x=new I,b=0,P=S===!0?t:e,A=S===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let U=p;for(let z=0;z<=s;z++){let D=z/s*l+o,k=Math.cos(D),Y=Math.sin(D);x.x=P*Y,x.y=g*A,x.z=P*k,u.push(x.x,x.y,x.z),f.push(0,A,0),M.x=k*.5+.5,M.y=Y*.5*A+.5,d.push(M.x,M.y),p++}for(let z=0;z<s;z++){let C=T+z,D=U+z;S===!0?h.push(D,D+1,C):h.push(D+1,D,C),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new I,S=new I,T=new I;for(let M=0;M<e.length;M+=3)d(e[M+0],w),d(e[M+1],S),d(e[M+2],T),l(w,S,T,v)}function l(v,w,S,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let P=v.clone().lerp(S,b/M),A=w.clone().lerp(S,b/M),U=M-b;for(let z=0;z<=U;z++)z===0&&b===M?x[b][z]=P:x[b][z]=P.clone().lerp(A,z/U)}for(let b=0;b<M;b++)for(let P=0;P<2*(M-b)-1;P++){let A=Math.floor(P/2);P%2===0?(f(x[b][A+1]),f(x[b+1][A]),f(x[b][A])):(f(x[b][A+1]),f(x[b+1][A+1]),f(x[b+1][A]))}}function c(v){let w=new I;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(v),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let v=new I;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let S=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(S,1-T)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],S=a[v+2],T=a[v+4],M=Math.max(w,S,T),x=Math.min(w,S,T);M>.9&&x<.1&&(w<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let S=v*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function p(){let v=new I,w=new I,S=new I,T=new I,M=new ct,x=new ct,b=new ct;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(v).add(w).add(S).divideScalar(3);let U=g(T);_(M,A+0,v,U),_(x,A+2,w,U),_(b,A+4,S,U)}}function _(v,w,S,T){T<0&&v.x===1&&(a[w]=v.x-1),S.x===0&&S.z===0&&(a[w]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new me;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Af=new I,Rf=new I,dh=new nu,ph=new nu,mh=new nu,Ni=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),dh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),ph.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),mh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ph.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Mm(i,t){let e=1-i;return e*e*t}function Sm(i,t){return 2*(1-i)*i*t}function bm(i,t){return i*i*t}function Gr(i,t,e,n){return Mm(i,t)+Sm(i,e)+bm(i,n)}function Em(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Tm(i,t){return 3*(1-i)*i*i*t}function Am(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Em(i,t)+wm(i,e)+Tm(i,n)+Am(i,s)}var sa=class extends Pn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Pn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Pn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Pn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Pn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Pn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},As=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Cf(o,l.x,c.x,h.x,u.x),Cf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Ni,CubicBezierCurve:sa,CubicBezierCurve3:Jo,EllipseCurve:or,LineCurve:ra,LineCurve3:$o,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:As}),jo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},la=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new aa(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new sa(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new As(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rs=class extends la{constructor(t){super(t),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}};function Rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ca(r,a,e,o,l,c,0),a}function Sd(i,t,e,n,s){let r;if(s===Wm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=If(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=If(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(ua(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Bm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Im(i,n,s,r):Cm(i)){t.push(l.i,i.i,c.i),ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Pm(Cs(i),t),ca(i,t,e,n,s,r,2)):a===2&&Lm(i,t,e,n,s,r):ca(Cs(i),t,e,n,s,r,1);break}}}function Cm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Hr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),g=Math.max(h,u,f),m=Mh(d,p,t,e,n),v=Mh(_,g,t,e,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=v;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Hr(o,h,l,u,c,f,w.x,w.y)&&Oe(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Hr(o,h,l,u,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Hr(o,h,l,u,c,f,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Hr(o,h,l,u,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&Ed(n,e,e.next,s)&&ha(n,s)&&ha(s,n)&&(t.push(n.i,e.i,s.i),ua(e),ua(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Lm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hm(a,o)){let l=wd(a,o);a=Cs(a,a.next),l=Cs(l,l.next),ca(a,t,e,n,s,r,0),ca(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Sd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(km(c))}s.sort(Nm);for(let r=0;r<s.length;r++)e=Um(s[r],e);return e}function Nm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Um(i,t){let e=Fm(i,t);if(!e)return t;let n=wd(e,i);return Cs(n,n.next),Cs(e,e.next)}function Fm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ha(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Om(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Om(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Bm(i,t,e,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bd(i,t,e,n,s,r,a,o)}function Hm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gm(i,t)&&(ha(i,t)&&ha(t,i)&&Vm(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||lr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function Ed(i,t,e,n){let s=Ao(Oe(i,t,e)),r=Ao(Oe(i,t,n)),a=Ao(Oe(e,n,i)),o=Ao(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&To(i,e,t)||r===0&&To(i,n,t)||a===0&&To(e,i,n)||o===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function Gm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ha(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Vm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=Sh(i.i,i.x,i.y),n=Sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function If(i,t,e,n){let s=Sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bh=class{static triangulate(t,e,n=2){return Rm(t,e,n)}},Ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pf(t),Lf(n,t);let a=t.length;e.forEach(Pf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lf(n,e[l]);let o=bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cr=class i extends Le{constructor(t=new Rs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Xm,w,S=!1,T,M,x,b;if(m){w=m.getSpacedPoints(h),S=!0,f=!1;let K=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,K),M=new I,x=new I,b=new I}f||(g=0,d=0,p=0,_=0);let P=o.extractPoints(c),A=P.shape,U=P.holes;!Ms.isClockWise(A)&&(A=A.reverse());for(let K=0,dt=U.length;K<dt;K++){let ut=U[K];Ms.isClockWise(ut)&&(U[K]=ut.reverse())}function C(K){let ut=10000000000000001e-36,Rt=K[0];for(let St=1;St<=K.length;St++){let Kt=St%K.length,Ot=K[Kt],oe=Ot.x-Rt.x,fe=Ot.y-Rt.y,ve=oe*oe+fe*fe,F=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),Xe=ut*F*F;if(ve<=Xe){K.splice(Kt,1),St--;continue}Rt=Ot}}C(A),U.forEach(C);let D=U.length,k=A;for(let K=0;K<D;K++){let dt=U[K];A=A.concat(dt)}function Y(K,dt,ut){return dt||Ht("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(dt,ut)}let V=A.length;function nt(K,dt,ut){let Rt,St,Kt,Ot=K.x-dt.x,oe=K.y-dt.y,fe=ut.x-K.x,ve=ut.y-K.y,F=Ot*Ot+oe*oe,Xe=Ot*ve-oe*fe;if(Math.abs(Xe)>Number.EPSILON){let le=Math.sqrt(F),Ie=Math.sqrt(fe*fe+ve*ve),gt=dt.x-oe/le,He=dt.y+Ot/le,kt=ut.x-ve/Ie,Yt=ut.y+fe/Ie,R=((kt-gt)*ve-(Yt-He)*fe)/(Ot*ve-oe*fe);Rt=gt+Ot*R-K.x,St=He+oe*R-K.y;let y=Rt*Rt+St*St;if(y<=2)return new ct(Rt,St);Kt=Math.sqrt(y/2)}else{let le=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(oe)===Math.sign(ve)&&(le=!0),le?(Rt=-oe,St=Ot,Kt=Math.sqrt(F)):(Rt=Ot,St=oe,Kt=Math.sqrt(F/2))}return new ct(Rt/Kt,St/Kt)}let Z=[];for(let K=0,dt=k.length,ut=dt-1,Rt=K+1;K<dt;K++,ut++,Rt++)ut===dt&&(ut=0),Rt===dt&&(Rt=0),Z[K]=nt(k[K],k[ut],k[Rt]);let it=[],pt,It=Z.concat();for(let K=0,dt=D;K<dt;K++){let ut=U[K];pt=[];for(let Rt=0,St=ut.length,Kt=St-1,Ot=Rt+1;Rt<St;Rt++,Kt++,Ot++)Kt===St&&(Kt=0),Ot===St&&(Ot=0),pt[Rt]=nt(ut[Rt],ut[Kt],ut[Ot]);it.push(pt),It=It.concat(pt)}let qt;if(g===0)qt=Ms.triangulateShape(k,U);else{let K=[],dt=[];for(let ut=0;ut<g;ut++){let Rt=ut/g,St=d*Math.cos(Rt*Math.PI/2),Kt=p*Math.sin(Rt*Math.PI/2)+_;for(let Ot=0,oe=k.length;Ot<oe;Ot++){let fe=Y(k[Ot],Z[Ot],Kt);rt(fe.x,fe.y,-St),Rt===0&&K.push(fe)}for(let Ot=0,oe=D;Ot<oe;Ot++){let fe=U[Ot];pt=it[Ot];let ve=[];for(let F=0,Xe=fe.length;F<Xe;F++){let le=Y(fe[F],pt[F],Kt);rt(le.x,le.y,-St),Rt===0&&ve.push(le)}Rt===0&&dt.push(ve)}}qt=Ms.triangulateShape(K,dt)}let $=qt.length,O=p+_;for(let K=0;K<V;K++){let dt=f?Y(A[K],It[K],O):A[K];S?(x.copy(T.normals[0]).multiplyScalar(dt.x),M.copy(T.binormals[0]).multiplyScalar(dt.y),b.copy(w[0]).add(x).add(M),rt(b.x,b.y,b.z)):rt(dt.x,dt.y,0)}for(let K=1;K<=h;K++)for(let dt=0;dt<V;dt++){let ut=f?Y(A[dt],It[dt],O):A[dt];S?(x.copy(T.normals[K]).multiplyScalar(ut.x),M.copy(T.binormals[K]).multiplyScalar(ut.y),b.copy(w[K]).add(x).add(M),rt(b.x,b.y,b.z)):rt(ut.x,ut.y,u/h*K)}for(let K=g-1;K>=0;K--){let dt=K/g,ut=d*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+_;for(let St=0,Kt=k.length;St<Kt;St++){let Ot=Y(k[St],Z[St],Rt);rt(Ot.x,Ot.y,u+ut)}for(let St=0,Kt=U.length;St<Kt;St++){let Ot=U[St];pt=it[St];for(let oe=0,fe=Ot.length;oe<fe;oe++){let ve=Y(Ot[oe],pt[oe],Rt);S?rt(ve.x,ve.y+w[h-1].y,w[h-1].x+ut):rt(ve.x,ve.y,u+ut)}}}X(),tt();function X(){let K=s.length/3;if(f){let dt=0,ut=V*dt;for(let Rt=0;Rt<$;Rt++){let St=qt[Rt];mt(St[2]+ut,St[1]+ut,St[0]+ut)}dt=h+g*2,ut=V*dt;for(let Rt=0;Rt<$;Rt++){let St=qt[Rt];mt(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let dt=0;dt<$;dt++){let ut=qt[dt];mt(ut[2],ut[1],ut[0])}for(let dt=0;dt<$;dt++){let ut=qt[dt];mt(ut[0]+V*h,ut[1]+V*h,ut[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function tt(){let K=s.length/3,dt=0;B(k,dt),dt+=k.length;for(let ut=0,Rt=U.length;ut<Rt;ut++){let St=U[ut];B(St,dt),dt+=St.length}n.addGroup(K,s.length/3-K,1)}function B(K,dt){let ut=K.length;for(;--ut>=0;){let Rt=ut,St=ut-1;St<0&&(St=K.length-1);for(let Kt=0,Ot=h+g*2;Kt<Ot;Kt++){let oe=V*Kt,fe=V*(Kt+1),ve=dt+Rt+oe,F=dt+St+oe,Xe=dt+St+fe,le=dt+Rt+fe;st(ve,F,Xe,le)}}}function rt(K,dt,ut){l.push(K),l.push(dt),l.push(ut)}function mt(K,dt,ut){ht(K),ht(dt),ht(ut);let Rt=s.length/3,St=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Bt(St[0]),Bt(St[1]),Bt(St[2])}function st(K,dt,ut,Rt){ht(K),ht(dt),ht(Rt),ht(dt),ht(ut),ht(Rt);let St=s.length/3,Kt=v.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Bt(Kt[0]),Bt(Kt[1]),Bt(Kt[3]),Bt(Kt[1]),Bt(Kt[2]),Bt(Kt[3])}function ht(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Bt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ko[s.type]().fromJSON(s)),new i(n,t.options)}},Xm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(f,1-p),new ct(_,1-m)]:[new ct(o,1-l),new ct(h,1-u),new ct(d,1-p),new ct(g,1-m)]}};function qm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class i extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hr=class i extends Le{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new ct,d=new I,p=new I,_=new I,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let w=n+v*h*s,S=Math.sin(w),T=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*S,u.y=t[M].y,u.z=t[M].x*T,a.push(u.x,u.y,u.z),f.x=v/e,f.y=M/(t.length-1),o.push(f.x,f.y);let x=l[3*M+0]*S,b=l[3*M+1],P=l[3*M+0]*T;c.push(x,b,P)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let S=w+v*t.length,T=S,M=S+t.length,x=S+t.length+1,b=S+1;r.push(T,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},da=class i extends ia{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},wn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let w=v+c*m,S=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;d.push(w,S,M),d.push(S,T,M)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class i extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new I,p=new ct;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,w=v,S=v+n+1,T=v+n+2,M=v+1;o.push(w,S,M),o.push(S,T,M)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wt=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,S=a+w*o,T=t*Math.cos(S),M=Math.sqrt(t*t-T*T),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=s+P*r;u.x=-M*Math.cos(A),u.y=T,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(P+x,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=h[m][v+1],S=h[m][v],T=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&d.push(w,S,M),(m!==n-1||l<Math.PI)&&d.push(S,T,M)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var we=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,S=(s+1)*_+g;l.push(m,v,S),l.push(v,w,S)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ma=class i extends Le{constructor(t=new oa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ct,h=new I,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function _(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){h=t.getPointAt(w/e,h);let S=a.normals[w],T=a.binormals[w];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,b=Math.sin(x),P=-Math.cos(x);l.x=P*S.x+b*T.x,l.y=P*S.y+b*T.y,l.z=P*S.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let T=(s+1)*(w-1)+(S-1),M=(s+1)*w+(S-1),x=(s+1)*w+S,b=(s+1)*(w-1)+S;p.push(T,M,b),p.push(M,x,b)}}function v(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Df(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Td={clone:Fs,merge:mn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends Hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var tl=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-n;break;case yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*n-e;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-d)*g+(1.5+d)*_+.5*p,S=d*g-d*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+w*a[l+T]+S*a[u+T];return r}},il=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},sl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=d*f+p*2,v=u[m],w=u[m+1],S=t*f+p*2,T=h[S],M=h[S+1],x=Km(n,e,v,T,s);r[p]=Ad(x,_,w,M,g)}return r}};function Ad(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $m(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Km(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ad(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$m(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ro(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ro(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ro(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Go;var ts=class extends Ln{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Wr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="color";var ol=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="number";var ll=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ln{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Wr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gh=new me,Ff=new I,Of=new I,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Co=new I,Io=new an,hi=new I,_a=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Io,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Co,Io,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new I,Bf=new ct,zf=new ct,sn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,zf),e.subVectors(zf,Bf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Eh=class extends ur{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Zr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},va=class extends Is{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},wh=class extends ur{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends Is{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ps=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends ur{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ya=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qs=-90,tr=1,dr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new sn(Qs,tr,t,e);r.layers=this.layers,this.add(r);let a=new sn(Qs,tr,t,e);a.layers=this.layers,this.add(a);let o=new sn(Qs,tr,t,e);o.layers=this.layers,this.add(o);let l=new sn(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new sn(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",jm=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Qm="[^"+su.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",ru),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(n)||Po.includes(e.objectIndex)||Po.includes(s)||Po.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Ah;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function au(i,t,e,n){let s=a0(n);switch(e){case Yh:return i*t;case vl:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Al:case Rl:case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Ra:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case ln:case Vh:return{byteLength:1,components:1};case gr:case Wh:case Dn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case ei:case gl:case cn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $d(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ANISOTROPY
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:_0,alphatest_fragment:v0,alphatest_pars_fragment:y0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:b0,batching_vertex:E0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:N0,color_pars_fragment:U0,color_pars_vertex:F0,color_vertex:O0,common:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:H0,emissivemap_fragment:G0,emissivemap_pars_fragment:V0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:ag,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:tg,gradientmap_pars_fragment:eg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:yg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:bg,map_particle_pars_fragment:Eg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ng,normal_pars_vertex:Ug,normal_vertex:Fg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Wg,project_vertex:Xg,dithering_fragment:qg,dithering_pars_fragment:Yg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Kg,shadowmap_vertex:jg,shadowmask_pars_fragment:Qg,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:fx,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:_x,cube_frag:vx,depth_vert:yx,depth_frag:Mx,distance_vert:Sx,distance_frag:bx,equirect_vert:Ex,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Nx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:zx,meshtoon_vert:kx,meshtoon_frag:Hx,points_vert:Gx,points_frag:Vx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:Yx},La=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ds});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=rn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new he(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new La(i,{minFilter:Oi,generateMipmaps:t,type:Dn,colorSpace:Xr,depthBuffer:e})}function yr(i,t,e){return new ze({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:on,blending:Ds,depthTest:!1,depthWrite:!1})}function Cd(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zx=256,Pd=256,Jx=512,cu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),Zx),o=Math.min(2*a,Pd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sc(a,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$x());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),Pd),Jx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $x(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},yi={basic:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:mn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:mn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Tt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:mn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:mn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:mn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:mn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:mn([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:mn([At.lights,At.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};yi.physical={uniforms:mn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var ec={r:0,b:0,g:0},Kx=new me,Kd=new Jt;Kd.set(-1,0,0,0,1,0,0,0,1);function jx(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Fi||x===ss||x===Sa||x===ba)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=t.get(M)}return M}function g(T){let M=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new cu(i)),x.renderTarget=p.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new he(new gi(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Fs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==be,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new he(new wn(2,2),new ze({name:"BackgroundMaterial",uniforms:Fs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,M){T.getRGB(ec,iu(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:m,addToRenderList:v,dispose:S}}function Qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,z,C,D,k){let Y=!1,V=u(U,D,C,z);r!==V&&(r=V,c(r.object)),Y=d(U,D,C,k),Y&&p(U,D,C,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(U,z,C,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,z,C,D){let k=D.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,nt=Y[V];nt===void 0&&(nt={},Y[V]=nt);let Z=nt[C.id];Z===void 0&&(Z={},nt[C.id]=Z);let it=Z[k];return it===void 0&&(it=f(l()),Z[k]=it),it}function f(U){let z=[],C=[],D=[];for(let k=0;k<e;k++)z[k]=0,C[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:D,object:U,attributes:{},index:null}}function d(U,z,C,D){let k=r.attributes,Y=z.attributes,V=0,nt=C.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let pt=k[Z],It=Y[Z];if(It===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(It=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(It=U.instanceColor)),pt===void 0||pt.attribute!==It||It&&pt.data!==It.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(U,z,C,D){let k={},Y=z.attributes,V=0,nt=C.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let pt=Y[Z];pt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(pt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(pt=U.instanceColor));let It={};It.attribute=pt,pt&&pt.data&&(It.data=pt.data),k[Z]=It,V++}r.attributes=k,r.attributesNum=V,r.index=D}function _(){let U=r.newAttributes;for(let z=0,C=U.length;z<C;z++)U[z]=0}function g(U){m(U,0)}function m(U,z){let C=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;C[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),k[U]!==z&&(i.vertexAttribDivisor(U,z),k[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let C=0,D=z.length;C<D;C++)z[C]!==U[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function w(U,z,C,D,k,Y,V){V===!0?i.vertexAttribIPointer(U,z,C,k,Y):i.vertexAttribPointer(U,z,C,D,k,Y)}function S(U,z,C,D){_();let k=D.attributes,Y=C.getAttributes(),V=z.defaultAttributeValues;for(let nt in Y){let Z=Y[nt];if(Z.location>=0){let it=k[nt];if(it===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),it!==void 0){let pt=it.normalized,It=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let $=qt.buffer,O=qt.type,X=qt.bytesPerElement,tt=O===i.INT||O===i.UNSIGNED_INT||it.gpuType===gl;if(it.isInterleavedBufferAttribute){let B=it.data,rt=B.isInterleavedBuffer===!0?B.stride:B.itemSize,mt=it.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let st=0;st<Z.locationSize;st++)m(Z.location+st,B.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let st=0;st<Z.locationSize;st++)g(Z.location+st);i.bindBuffer(i.ARRAY_BUFFER,$);for(let st=0;st<Z.locationSize;st++)w(Z.location+st,It/Z.locationSize,O,pt,rt*X,(mt+It/Z.locationSize*st)*X,tt)}else{if(it.isInstancedBufferAttribute){for(let B=0;B<Z.locationSize;B++)m(Z.location+B,it.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let B=0;B<Z.locationSize;B++)g(Z.location+B);i.bindBuffer(i.ARRAY_BUFFER,$);for(let B=0;B<Z.locationSize;B++)w(Z.location+B,It/Z.locationSize,O,pt,It*X,It/Z.locationSize*B*X,tt)}}else if(V!==void 0){let pt=V[nt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Z.location,pt);break;case 3:i.vertexAttrib3fv(Z.location,pt);break;case 4:i.vertexAttrib4fv(Z.location,pt);break;default:i.vertexAttrib1fv(Z.location,pt)}}}}v()}function T(){P();for(let U in n){let z=n[U];for(let C in z){let D=z[C];for(let k in D){let Y=D[k];for(let V in Y)h(Y[V].object),delete Y[V];delete D[k]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let C in z){let D=z[C];for(let k in D){let Y=D[k];for(let V in Y)h(Y[V].object),delete Y[V];delete D[k]}}delete n[U.id]}function x(U){for(let z in n){let C=n[z];for(let D in C){let k=C[D];if(k[U.id]===void 0)continue;let Y=k[U.id];for(let V in Y)h(Y[V].object),delete Y[V];delete k[U.id]}}}function b(U){for(let z in n){let C=n[z],D=U.isInstancedMesh===!0?U.id:0,k=C[D];if(k!==void 0){for(let Y in k){let V=k[Y];for(let nt in V)h(V[nt].object),delete V[nt];delete k[Y]}delete C[D],Object.keys(C).length===0&&delete n[z]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function t_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ni&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ln&&x!==cn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:T,samples:M}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,S=m.clippingState||null;l.value=S,S=h(p,f,w,d);for(let T=0;T!==w;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=d;w!==_;++w,S+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Ld=256,i_=3,s_=20,jd=256,Qd=16,r_=3,a_=new I,o_=new Tt,vr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=a_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(o_));let g=new dr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,tc(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-i_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-r_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l_(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function c_(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function h_(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function u_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sa||d===ba)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new La(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Sa||d===ba,_=d===Fi||d===ss;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Sa?f.mapping=Fi:d===ba&&(f.mapping=ss),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?bs:Ss,S=new w(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,P=0;b<v;b+=3){let A=x[b+0],U=x[b+1],z=x[b+2];T[P++]=A,T[P++]=U,T[P++]=U,T[P++]=z,T[P++]=z,T[P++]=A}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){let P=x+0,A=x+1,U=x+2;T[b++]=P,T[b++]=A,T[b++]=A,T[b++]=U,T[b++]=U,T[b++]=P}}S.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function p_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*T*4*u),x=new Jr(M,S,T,u);x.type=cn,x.needsUpdate=!0;let b=w*4;for(let A=0;A<u;A++){let U=g[A],z=m[A],C=v[A],D=S*T*4*A;for(let k=0;k<U.count;k++){let Y=k*b;d===!0&&(s.fromBufferAttribute(U,k),M[D+Y+0]=s.x,M[D+Y+1]=s.y,M[D+Y+2]=s.z,M[D+Y+3]=0),p===!0&&(s.fromBufferAttribute(z,k),M[D+Y+4]=s.x,M[D+Y+5]=s.y,M[D+Y+6]=s.z,M[D+Y+7]=0),_===!0&&(s.fromBufferAttribute(C,k),M[D+Y+8]=s.x,M[D+Y+9]=s.y,M[D+Y+10]=s.z,M[D+Y+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ct(S,T)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function x_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var __={[Nh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,u),d=new Ps(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,w=[],S=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){w=M,S=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new yn(x,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ti(x,b),r===!0&&(c.format=_i,c.type=Us)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<w.length;A++){let U=w[A];U.setSize&&U.setSize(x,b),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Gn&&w.length===0)return!1;if(v=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Gn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let P=a,A=o;for(let U=0;U<w.length;U++){let z=w[U];z.enabled!==!1&&(z.render(M,A,P,b),z.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},pe.getTransfer(p)===be&&(u.defines.SRGB_TRANSFER="");let U=__[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tp=new vn,ep=new ti(1,1),np=new ea(1),ip=new Jr,sp=new Xo,rp=new Qr,Dd=[],Nd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),je(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),je(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),je(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Kh,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(ep):r=tp,e.setTexture2D(t||r,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sp,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(np):r=rp,e.setTextureCube(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ip,s)}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return E_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function k_(i,t){i.uniform1fv(this.addr,t)}function H_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function tv(i,t){i.uniform4uiv(this.addr,t)}function ev(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(ep):a=tp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sp,r[a])}function iv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(np):a=rp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ip,r[a])}function rv(i){switch(i){case 5126:return k_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}var hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rv(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function av(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bd(e,c===void 0?new hu(o,i,t):new uu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new fu(o),Bd(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);av(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ov=37297,lv=0;function cv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kd=new Jt;function hv(i){pe._getMatrix(kd,pe.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cv(i.getShaderSource(t),o)}else return r}function uv(i,t){let e=hv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[Nh]:"Linear",[Uh]:"Reinhard",[Fh]:"Cineon",[Oh]:"ACESFilmic",[zh]:"AgX",[kh]:"Neutral",[Bh]:"Custom"};function dv(i,t){let e=fv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new I;function pv(){pe.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(_v,vv)}function vv(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(yv,Mv)}function Mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sv={[Ls]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function bv(i){return Sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ev={[ss]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[i.combine]||"ENVMAP_BLENDING_NONE"}function Rv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),u=Av(e),f=mv(e),d=gv(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pa).join(`
`),g.length>0&&(g+=`
`)):(_=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),g=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?re.tonemapping_pars_fragment:"",e.toneMapping!==Gn?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,uv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=du(a),a=Gd(a,e),a=Vd(a,e),o=du(o),o=Gd(o,e),o=Vd(o,e),a=Wd(a),o=Wd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,w=m+g+o,S=zd(s,s.VERTEX_SHADER,v),T=zd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(T)||"",D=U.trim(),k=z.trim(),Y=C.trim(),V=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let Z=Hd(s,S,"vertex"),it=Hd(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Z+`
`+it)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(k===""||Y==="")&&(nt=!1);nt&&(A.diagnostics={runnable:V,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(S),s.deleteShader(T),x=new _r(s,p),b=xv(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,ov)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var Cv=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Iv(i){return i===rs||i===Ra||i===Ca}function Pv(i,t,e,n,s,r){let a=new $r,o=new pu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,A,U,z){let C=A.fog,D=U.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||k,Y),nt=f[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pt=it!==void 0?it.length:0,It=0;D.morphAttributes.position!==void 0&&(It=1),D.morphAttributes.normal!==void 0&&(It=2),D.morphAttributes.color!==void 0&&(It=3);let qt,$,O,X;if(nt){let wt=yi[nt];qt=wt.vertexShader,$=wt.fragmentShader}else{qt=x.vertexShader,$=x.fragmentShader;let wt=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,wt,ie),O=wt.id,X=ie.id}let tt=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),rt=U.isInstancedMesh===!0,mt=U.isBatchedMesh===!0,st=!!x.map,ht=!!x.matcap,Bt=!!V,K=Bt&&V.isPMREMTexture===!0,dt=!!x.aoMap,ut=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,Kt=!!x.displacementMap,Ot=!!x.emissiveMap,oe=!!x.metalnessMap,fe=!!x.roughnessMap,ve=x.anisotropy>0,F=x.clearcoat>0,Xe=x.diffuseRoughness>0,le=x.dispersion>0,Ie=x.retroreflectivity>0,gt=x.iridescence>0,He=x.sheen>0,kt=x.transmission>0,Yt=ve&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,at=Xe&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,xt=gt&&!!x.iridescenceThicknessMap,vt=He&&!!x.sheenColorMap,j=He&&!!x.sheenRoughnessMap,Q=!!x.specularMap,_t=!!x.specularColorMap,Lt=!!x.specularIntensityMap,L=kt&&!!x.transmissionMap,J=kt&&!!x.thicknessMap,ot=!!x.gradientMap,ft=!!x.alphaMap,bt=x.alphaTest>0,Et=!!x.alphaHash,Gt=!!x.extensions,lt=Gn;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ee=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:$,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:mt,batchingColor:mt&&U._colorsTexture!==null,instancing:rt,instancingColor:rt&&U.instanceColor!==null,instancingMorph:rt&&U.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:ht,envMap:Bt,envMapMode:Bt&&V.mapping,envMapPMREM:K,envMapMaxLod:K?ee.length-1:null,envMapSize:K?ee[0].width:null,aoMap:dt,lightMap:ut,bumpMap:Rt,normalMap:St,displacementMap:Kt,emissiveMap:Ot,normalMapObjectSpace:St&&x.normalMapType===cd,normalMapTangentSpace:St&&x.normalMapType===Ql,packedNormalMap:St&&x.normalMapType===Ql&&Iv(x.normalMap.format),metalnessMap:oe,roughnessMap:fe,anisotropy:ve,anisotropyMap:Yt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Xe,diffuseRoughnessMap:at,dispersion:le,retroreflection:Ie,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:xt,sheen:He,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:_t,specularIntensityMap:Lt,transmission:kt,transmissionMap:L,thicknessMap:J,gradientMap:ot,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:bt,alphaHash:Et,combine:x.combine,mapUv:st&&d(x.map.channel),aoMapUv:dt&&d(x.aoMap.channel),lightMapUv:ut&&d(x.lightMap.channel),bumpMapUv:Rt&&d(x.bumpMap.channel),normalMapUv:St&&d(x.normalMap.channel),displacementMapUv:Kt&&d(x.displacementMap.channel),emissiveMapUv:Ot&&d(x.emissiveMap.channel),metalnessMapUv:oe&&d(x.metalnessMap.channel),roughnessMapUv:fe&&d(x.roughnessMap.channel),anisotropyMapUv:Yt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:_t&&d(x.specularColorMap.channel),specularIntensityMapUv:Lt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(St||ve),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(st||ft),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:B,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:It,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Je,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=f[x.type],P;if(b){let A=yi[b];P=Td.clone(A.uniforms)}else P=x.uniforms;return P}function w(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Rv(i,b,x,s),c.push(P),h.set(b,P)),P}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:M}}function Lv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let w=o(f,d,p,_,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,_,g,m){let v=o(f,d,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||Dv),n.length>1&&n.sort(d||qd),s.length>1&&s.sort(d||qd)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yd,i.set(n,[a])):s>=r.length?(a=new Yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Tt};break;case"SpotLight":e={position:new I,direction:new I,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ov=0;function Bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zv(i){let t=new Uv,e=Fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new me,a=new me;function o(c){let h=0,u=0,f=0,d=0,p=0,_=0,g=0,m=0,v=0,w=0,S=0,T=0,M=0,x=0,b=0,P=0;c.sort(Bv);for(let U=0,z=c.length;U<z;U++){let C=c[U],D=C.color,k=C.intensity,Y=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===rs?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(C.isSunLight){let nt=t.get(C);if(nt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,it=e.get(C);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=V;let pt=Z.getViewportCount();for(let It=0;It<pt;It++)n.sunShadowMatrix[_+It]=Z.getMatrix(It),n.sunShadowCascade[_+It]=Z._cascadeData[It];_+=pt,p++}n.sun[d]=nt,d++}else if(C.isDirectionalLight){let nt=t.get(C);if(nt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,it=e.get(C);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=nt,g++}else if(C.isSpotLight){let nt=t.get(C);nt.position.setFromMatrixPosition(C.matrixWorld),nt.color.copy(D).multiplyScalar(k),nt.distance=Y,nt.coneCos=Math.cos(C.angle),nt.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),nt.decay=C.decay,n.spot[v]=nt;let Z=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Z.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=Z.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=V,x++}v++}else if(C.isRectAreaLight){let nt=t.get(C);nt.color.copy(D).multiplyScalar(k),nt.halfWidth.set(C.width*.5,0,0),nt.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=nt,w++}else if(C.isPointLight){let nt=t.get(C);if(nt.color.copy(C.color).multiplyScalar(C.intensity),nt.distance=C.distance,nt.decay=C.decay,C.castShadow){let Z=C.shadow,it=e.get(C);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,it.shadowCameraNear=Z.camera.near,it.shadowCameraFar=Z.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=nt,m++}else if(C.isHemisphereLight){let nt=t.get(C);nt.skyColor.copy(C.color).multiplyScalar(k),nt.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[S]=nt,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=b,n.version=Ov++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let S=c[v];if(S.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Zd(i){let t=new zv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zd(i),t.set(s,[o])):r>=a.length?(o=new Zd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Vv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Wv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Jd=new me,Ia=new I,lu=new I;function Xv(i,t,e){let n=new ji,s=new ct,r=new ct,a=new Ee,o=new tl,l=new el,c={},h=e.maxTextureSize,u={[is]:on,[on]:is,[Je]:Je},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Hv,fragmentShader:Gv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Le;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let m=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Gf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ds),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){let Y=M[D],V=Y.shadow;if(V===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();s.multiply(nt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===pr){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yn(s.x,s.y,{format:rs,type:Dn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new ti(s.x,s.y,cn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=fi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Be,V.map.depthTexture.magFilter=Be}else Y.isPointLight?(V.map=new La(s.x),V.map.depthTexture=new ea(s.x,ei)):(V.map=new yn(s.x,s.y),V.map.depthTexture=new ti(s.x,s.y,ei)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=fi,this.type===Ls?(V.map.depthTexture.compareFunction=Z?$h:Jh,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Be,V.map.depthTexture.magFilter=Be);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let it=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,b);let pt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let It=0;It<it;It++){let qt=V.getCamera(It);if(Y.isPointLight){let $=V.camera,O=V.matrix,X=Y.distance||$.far;X!==$.far&&($.far=X,$.updateProjectionMatrix()),Ia.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Ia),lu.copy($.position),lu.add(Vv[It]),$.up.copy(Wv[It]),$.lookAt(lu),$.updateMatrixWorld(),O.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Jd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Jd,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,It),i.clear();else{It===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(It);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a)}n=V.getFrustum(It),S(x,b,qt,Y,pt,this.type)}V.isPointLightShadow!==!0&&this.type===pr&&v(V,b),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,U)};function v(M,x){let b=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:rs,type:Dn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function w(M,x,b,P){let A=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)A=U;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=A.uuid,C=x.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let k=D[C];k===void 0&&(k=A.clone(),D[C]=k,x.addEventListener("dispose",T)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,P===pr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=b}return A}function S(M,x,b,P,A,U){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let D=t.update(M),k=M.material;if(Array.isArray(k)){let Y=D.groups;for(let V=0,nt=Y.length;V<nt;V++){let Z=Y[V],it=k[Z.materialIndex];if(it&&it.visible){let pt=w(M,it,P,U);M.onBeforeShadow(i,M,x,b,D,pt,Z),i.renderBufferDirect(b,null,D,pt,M,Z),M.onAfterShadow(i,M,x,b,D,pt,Z)}}}else if(k.visible){let Y=w(M,k,P,U);M.onBeforeShadow(i,M,x,b,D,Y,null),i.renderBufferDirect(b,null,D,Y,M,null),M.onAfterShadow(i,M,x,b,D,Y,null)}}let C=M.children;for(let D=0,k=C.length;D<k;D++)S(C[D],x,b,P,A,U)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function qv(i,t){function e(){let L=!1,J=new Ee,ot=null,ft=new Ee(0,0,0,0);return{setMask:function(bt){ot!==bt&&!L&&(i.colorMask(bt,bt,bt,bt),ot=bt)},setLocked:function(bt){L=bt},setClear:function(bt,Et,Gt,lt,ee){ee===!0&&(bt*=lt,Et*=lt,Gt*=lt),J.set(bt,Et,Gt,lt),ft.equals(J)===!1&&(i.clearColor(bt,Et,Gt,lt),ft.copy(J))},reset:function(){L=!1,ot=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,ot=null,ft=null,bt=null;return{setReversed:function(Et){if(J!==Et){let Gt=t.get("EXT_clip_control");Et?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),J=Et;let lt=bt;bt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(Et){Et?B(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(Et){ot!==Et&&!L&&(i.depthMask(Et),ot=Et)},setFunc:function(Et){if(J&&(Et=yd[Et]),ft!==Et){switch(Et){case No:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){L=Et},setClear:function(Et){bt!==Et&&(bt=Et,J&&(Et=1-Et),i.clearDepth(Et))},reset:function(){L=!1,ot=null,ft=null,bt=null,J=!1}}}function s(){let L=!1,J=null,ot=null,ft=null,bt=null,Et=null,Gt=null,lt=null,ee=null;return{setTest:function(Ft){L||(Ft?B(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!L&&(i.stencilMask(Ft),J=Ft)},setFunc:function(Ft,wt,ie){(ot!==Ft||ft!==wt||bt!==ie)&&(i.stencilFunc(Ft,wt,ie),ot=Ft,ft=wt,bt=ie)},setOp:function(Ft,wt,ie){(Et!==Ft||Gt!==wt||lt!==ie)&&(i.stencilOp(Ft,wt,ie),Et=Ft,Gt=wt,lt=ie)},setLocked:function(Ft){L=Ft},setClear:function(Ft){ee!==Ft&&(i.clearStencil(Ft),ee=Ft)},reset:function(){L=!1,J=null,ot=null,ft=null,bt=null,Et=null,Gt=null,lt=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,T=null,M=null,x=null,b=new Tt(0,0,0),P=0,A=!1,U=null,z=null,C=null,D=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=nt>=2);let it=null,pt={},It=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),$=new Ee().fromArray(It),O=new Ee().fromArray(qt);function X(L,J,ot,ft){let bt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(L,Et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<ot;Gt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(J+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Et}let tt={};tt[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(nr),St(!1),Kt(Ch),B(i.CULL_FACE),ut(Ds);function B(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function rt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function mt(L,J){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[L]===J?!1:(i.bindFramebuffer(L,J),f[L]=J,!0)}function st(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function ht(L,J){let ot=p,ft=!1;if(L){ot=d.get(J),ot===void 0&&(ot=[],d.set(J,ot));let bt=L.textures;if(ot.length!==bt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Gt=bt.length;Et<Gt;Et++)ot[Et]=i.COLOR_ATTACHMENT0+Et;ot.length=bt.length,ft=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ot)}function Bt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let K={[Ns]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};K[Xf]=i.MIN,K[qf]=i.MAX;let dt={[Yf]:i.ZERO,[pl]:i.ONE,[Zf]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,J,ot,ft,bt,Et,Gt,lt,ee,Ft){if(L===Ds){g===!0&&(rt(i.BLEND),g=!1);return}if(g===!1&&(B(i.BLEND),g=!0),L!==dl){if(L!==m||Ft!==A){if((v!==Ns||T!==Ns)&&(i.blendEquation(i.FUNC_ADD),v=Ns,T=Ns),Ft)switch(L){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}w=null,S=null,M=null,x=null,b.set(0,0,0),P=0,m=L,A=Ft}return}bt=bt||J,Et=Et||ot,Gt=Gt||ft,(J!==v||bt!==T)&&(i.blendEquationSeparate(K[J],K[bt]),v=J,T=bt),(ot!==w||ft!==S||Et!==M||Gt!==x)&&(i.blendFuncSeparate(dt[ot],dt[ft],dt[Et],dt[Gt]),w=ot,S=ft,M=Et,x=Gt),(lt.equals(b)===!1||ee!==P)&&(i.blendColor(lt.r,lt.g,lt.b,ee),b.copy(lt),P=ee),m=L,A=!1}function Rt(L,J){L.side===Je?rt(i.CULL_FACE):B(i.CULL_FACE);let ot=L.side===on;J&&(ot=!ot),St(ot),L.blending===mr&&L.transparent===!1?ut(Ds):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(L){U!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),U=L)}function Kt(L){L!==kf?(B(i.CULL_FACE),L!==z&&(L===Ch?i.cullFace(i.BACK):L===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),z=L}function Ot(L){L!==C&&(V&&i.lineWidth(L),C=L)}function oe(L,J,ot){L?(B(i.POLYGON_OFFSET_FILL),(D!==J||k!==ot)&&(D=J,k=ot,a.getReversed()&&(J=-J,ot=-ot),i.polygonOffset(J,ot))):rt(i.POLYGON_OFFSET_FILL)}function fe(L){L?B(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function ve(L){L===void 0&&(L=i.TEXTURE0+Y-1),it!==L&&(i.activeTexture(L),it=L)}function F(L,J,ot){ot===void 0&&(it===null?ot=i.TEXTURE0+Y-1:ot=it);let ft=pt[ot];ft===void 0&&(ft={type:void 0,texture:void 0},pt[ot]=ft),(ft.type!==L||ft.texture!==J)&&(it!==ot&&(i.activeTexture(ot),it=ot),i.bindTexture(L,J||tt[L]),ft.type=L,ft.texture=J)}function Xe(){let L=pt[it];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function gt(){try{i.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function He(){try{i.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function at(){try{i.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function et(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function xt(L,J){u[L]!==J&&(i.pixelStorei(L,J),u[L]=J)}function vt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function j(L){O.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),O.copy(L))}function Q(L,J){let ot=c.get(J);ot===void 0&&(ot=new WeakMap,c.set(J,ot));let ft=ot.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ft,ft),ot.set(L,ft))}function _t(L,J,ot){let bt=c.get(J).get(L);l[bt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ot),l[bt]=ot)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,pt={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,T=null,M=null,x=null,b=new Tt(0,0,0),P=0,A=!1,U=null,z=null,C=null,D=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:rt,bindFramebuffer:mt,getBoundFramebuffer:st,drawBuffers:ht,useProgram:Bt,setBlending:ut,setMaterial:Rt,setFlipSided:St,setCullFace:Kt,setLineWidth:Ot,setPolygonOffset:oe,setScissorTest:fe,activeTexture:ve,bindTexture:F,unbindTexture:Xe,compressedTexImage2D:le,compressedTexImage3D:Ie,texImage2D:H,texImage3D:at,pixelStorei:xt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:R,texStorage3D:y,texSubImage2D:gt,texSubImage3D:He,compressedTexSubImage2D:kt,compressedTexSubImage3D:Yt,scissor:vt,viewport:j,reset:Lt}}function Yv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return g?new OffscreenCanvas(R,y):Yr("canvas")}function v(R,y,H){let at=1,et=Yt(R);if((et.width>H||et.height>H)&&(at=H/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xt=Math.floor(at*et.width),vt=Math.floor(at*et.height);f===void 0&&(f=m(xt,vt));let j=y?m(xt,vt):f;return j.width=xt,j.height=vt,j.getContext("2d").drawImage(R,0,0,xt,vt),Vt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+xt+"x"+vt+")."),j}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function w(R){return R.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,y,H,at,et,xt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),H===i.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),y===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),H===i.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),H===i.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Q=xt?qr:pe.getTransfer(et);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===be?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),H===i.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,y){let H;return R?y===null||y===ei||y===Us?H=i.DEPTH24_STENCIL8:y===cn?H=i.DEPTH32F_STENCIL8:y===gr&&(H=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ei||y===Us?H=i.DEPTH_COMPONENT24:y===cn?H=i.DEPTH_COMPONENT32F:y===gr&&(H=i.DEPTH_COMPONENT16),H}function b(R,y){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Be&&R.minFilter!==rn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),_.register(R,y,y)}function A(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function U(R){C(R.target)}function z(R){D(R.target)}function C(R){R.removeEventListener("dispose",U),A(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",z),A(R),nt(R)}function k(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):C(y))}p.clear(),u.clear()}function Y(R){let y=n.get(R);if(y.__webglInit===void 0)return;let H=R.source,at=d.get(H);if(at){let et=at[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(R),Object.keys(at).length===0&&d.delete(H)}n.remove(R)}function V(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let H=R.source,at=d.get(H);delete at[y.__cacheKey],a.memory.textures--}function nt(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&C(H),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let xt=0;xt<y.__webglFramebuffer[et].length;xt++)i.deleteFramebuffer(y.__webglFramebuffer[et][xt]);else i.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)i.deleteFramebuffer(y.__webglFramebuffer[et]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let at=R.textures;for(let et=0,xt=at.length;et<xt;et++){let vt=n.get(at[et]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(R)}let Z=0;function it(){Z=0}function pt(){return Z}function It(R){Z=R}function qt(){let R=Z;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function $(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function O(R,y){let H=n.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let at=R.image;if(at===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,R,y);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function X(R,y){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,y);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function tt(R,y){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function B(R,y){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Rt(H,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let rt={[Zi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},mt={[Be]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Gh]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},st={[ud]:i.NEVER,[Kh]:i.ALWAYS,[fd]:i.LESS,[Jh]:i.LEQUAL,[dd]:i.EQUAL,[$h]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function ht(R,y){let H=y.magFilter,at=y.minFilter;if(y.type===cn&&y.format!==fi&&y.format!==_i&&t.has("OES_texture_float_linear")===!1&&((H!==Be||at!==Be&&at!==ml)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Be,at=at!==Be&&at!==rn&&y.mipmaps.length>0?ml:Be),i.texParameteri(R,i.TEXTURE_WRAP_S,rt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,rt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,rt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[at]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,st[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Be||y.minFilter!==Gh&&y.minFilter!==Oi||y.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(R,y){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",U),P(y));let at=y.source,et=d.get(at);et===void 0&&(et={},d.set(at,et));let xt=$(y);if(xt!==R.__cacheKey){et[xt]===void 0&&(et[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[xt].usedTimes++;let vt=et[R.__cacheKey];vt!==void 0&&(et[R.__cacheKey].usedTimes--,vt.usedTimes===0&&V(y)),R.__cacheKey=xt,R.__webglTexture=et[xt].texture}return H}function K(R,y,H){return Math.floor(Math.floor(R/H)/y)}function dt(R,y,H,at){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,at,y.data);else{xt.sort((Lt,L)=>Lt.start-L.start);let vt=0;for(let Lt=1;Lt<xt.length;Lt++){let L=xt[vt],J=xt[Lt],ot=L.start+L.count,ft=K(J.start,y.width,4),bt=K(L.start,y.width,4);J.start<=ot+1&&ft===bt&&K(J.start+J.count-1,y.width,4)===ft?L.count=Math.max(L.count,J.start+J.count-L.start):(++vt,xt[vt]=J)}xt.length=vt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Lt=0,L=xt.length;Lt<L;Lt++){let J=xt[Lt],ot=Math.floor(J.start/4),ft=Math.ceil(J.count/4),bt=ot%y.width,Et=Math.floor(ot/y.width),Gt=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,bt,Et,Gt,lt,H,at,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function ut(R,y,H){let at=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=i.TEXTURE_3D);let et=Bt(R,y),xt=y.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+H);let vt=n.get(xt);if(xt.version!==vt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let lt=pe.getPrimaries(pe.workingColorSpace),ee=y.colorSpace===Bi?null:pe.getPrimaries(y.colorSpace),Ft=y.colorSpace===Bi||lt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=kt(y,Q);let _t=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),L=M(y.internalFormat,_t,Lt,y.normalized,y.colorSpace,y.isVideoTexture);ht(at,y);let J,ot=y.mipmaps,ft=y.isVideoTexture!==!0,bt=vt.__version===void 0||et===!0,Et=xt.dataReady,Gt=b(y,Q);if(y.isDepthTexture)L=x(y.format===_i,y.type),bt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,_t,Lt,null));else if(y.isDataTexture)if(ot.length>0){ft&&bt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,ot[0].width,ot[0].height);for(let lt=0,ee=ot.length;lt<ee;lt++)J=ot[lt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,_t,Lt,J.data):e.texImage2D(i.TEXTURE_2D,lt,L,J.width,J.height,0,_t,Lt,J.data);y.generateMipmaps=!1}else ft?(bt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,Q.width,Q.height),Et&&dt(y,Q,_t,Lt)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,_t,Lt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ft&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,L,ot[0].width,ot[0].height,Q.depth);for(let lt=0,ee=ot.length;lt<ee;lt++)if(J=ot[lt],y.format!==ni)if(_t!==null)if(ft){if(Et)if(y.layerUpdates.size>0){let Ft=au(J.width,J.height,y.format,y.type);for(let wt of y.layerUpdates){let ie=J.data.subarray(wt*Ft/J.data.BYTES_PER_ELEMENT,(wt+1)*Ft/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,wt,J.width,J.height,1,_t,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,_t,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,L,J.width,J.height,Q.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,_t,Lt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,L,J.width,J.height,Q.depth,0,_t,Lt,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ft&&bt&&e.texStorage2D(i.TEXTURE_2D,Gt,L,ot[0].width,ot[0].height);for(let lt=0,ee=ot.length;lt<ee;lt++)J=ot[lt],y.format!==ni?_t!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,_t,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,L,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,_t,Lt,J.data):e.texImage2D(i.TEXTURE_2D,lt,L,J.width,J.height,0,_t,Lt,J.data)}else if(y.isDataArrayTexture)if(ft){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,L,Q.width,Q.height,Q.depth),Et)if(y.layerUpdates.size>0){let lt=au(Q.width,Q.height,y.format,y.type);for(let ee of y.layerUpdates){let Ft=Q.data.subarray(ee*lt/Q.data.BYTES_PER_ELEMENT,(ee+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,Q.width,Q.height,1,_t,Lt,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Lt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,_t,Lt,Q.data);else if(y.isData3DTexture)ft?(bt&&e.texStorage3D(i.TEXTURE_3D,Gt,L,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Lt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,_t,Lt,Q.data);else if(y.isFramebufferTexture){if(bt)if(ft)e.texStorage2D(i.TEXTURE_2D,Gt,L,Q.width,Q.height);else{let lt=Q.width,ee=Q.height;for(let Ft=0;Ft<Gt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,lt,ee,0,_t,Lt,null),lt>>=1,ee>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==lt){lt.appendChild(Q),u.add(y),lt.onpaint=ie=>{let qe=ie.changedElements;for(let Yn of u)qe.includes(Yn.image)&&(Yn.needsUpdate=!0)},lt.requestPaint();return}let ee;try{ee=lt.getElementImageDefaultSize(Q)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;lt.requestPaint();return}let Ft=Math.ceil(ee.width),wt=Math.ceil(ee.height);if(Ft===0||wt===0)return;(bt||R.__width!==Ft||R.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ft,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ft&&bt){let lt=Yt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Gt,L,lt.width,lt.height)}for(let lt=0,ee=ot.length;lt<ee;lt++)J=ot[lt],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,_t,Lt,J):e.texImage2D(i.TEXTURE_2D,lt,L,_t,Lt,J);y.generateMipmaps=!1}else if(ft){if(bt){let lt=Yt(Q);e.texStorage2D(i.TEXTURE_2D,Gt,L,lt.width,lt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Lt,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,_t,Lt,Q);w(y)&&y.mipmapsAutoUpdate===!0&&S(at),vt.__version=xt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Rt(R,y,H){if(y.image.length!==6)return;let at=Bt(R,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let xt=n.get(et);if(et.version!==xt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let vt=pe.getPrimaries(pe.workingColorSpace),j=y.colorSpace===Bi?null:pe.getPrimaries(y.colorSpace),Q=y.colorSpace===Bi||vt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=y.isCompressedTexture||y.image[0].isCompressedTexture,Lt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let wt=0;wt<6;wt++)!_t&&!Lt?L[wt]=v(y.image[wt],!0,s.maxCubemapSize):L[wt]=Lt?y.image[wt].image:y.image[wt],L[wt]=kt(y,L[wt]);let J=L[0],ot=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),bt=M(y.internalFormat,ot,ft,y.normalized,y.colorSpace),Et=y.isVideoTexture!==!0,Gt=xt.__version===void 0||at===!0,lt=et.dataReady,ee=b(y,J);ht(i.TEXTURE_CUBE_MAP,y);let Ft;if(y.isDepthTexture){if(bt=x(y.format===_i,y.type),Gt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,J.width,J.height,0,ot,ft,null)}else if(_t){Et&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,bt,J.width,J.height);for(let wt=0;wt<6;wt++){Ft=L[wt].mipmaps;for(let ie=0;ie<Ft.length;ie++){let qe=Ft[ie];y.format!==ni?ot!==null?Et?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,qe.width,qe.height,ot,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,bt,qe.width,qe.height,0,qe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,qe.width,qe.height,ot,ft,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,bt,qe.width,qe.height,0,ot,ft,qe.data)}}}else{if(Ft=y.mipmaps,Et&&Gt){Ft.length>0&&ee++;let wt=Yt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){Et?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,L[wt].width,L[wt].height,ot,ft,L[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,L[wt].width,L[wt].height,0,ot,ft,L[wt].data);for(let ie=0;ie<Ft.length;ie++){let Yn=Ft[ie].image[wt].image;Et?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,Yn.width,Yn.height,ot,ft,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,bt,Yn.width,Yn.height,0,ot,ft,Yn.data)}}else{Et?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ot,ft,L[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,ot,ft,L[wt]);for(let ie=0;ie<Ft.length;ie++){let qe=Ft[ie];Et?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,ot,ft,qe.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,bt,ot,ft,qe.image[wt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xt.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function St(R,y,H,at,et,xt){let vt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=M(H.internalFormat,vt,j,H.normalized,H.colorSpace),_t=n.get(y),Lt=n.get(H);if(Lt.__renderTarget=y,!_t.__hasExternalTextures){let L=Math.max(1,y.width>>xt),J=Math.max(1,y.height>>xt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,xt,Q,L,J,y.depth,0,vt,j,null):e.texImage2D(et,xt,Q,L,J,0,vt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,Lt.__webglTexture,0,Ie(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,Lt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(R,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let at=y.depthTexture,et=at&&at.isDepthTexture?at.type:null,xt=x(y.stencilBuffer,et),vt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),xt,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),xt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,R)}else{let at=y.textures;for(let et=0;et<at.length;et++){let xt=at[et],vt=r.convert(xt.format,xt.colorSpace),j=r.convert(xt.type),Q=M(xt.internalFormat,vt,j,xt.normalized,xt.colorSpace);gt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),Q,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,y,H){let at=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(y.depthTexture);et.__renderTarget=y;let xt=at?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||xt.width!==y.width||xt.height!==y.height)&&(xt.width=y.width,xt.height=y.height,y.depthTexture.needsUpdate=!0),at?B(y.depthTexture,0):O(y.depthTexture,0);let vt=et.__webglTexture,j=Ie(y),Q=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,_t=y.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===fi)gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,vt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,vt,0);else if(y.depthTexture.format===_i)gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,vt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(R){let y=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=at}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)Ot(y.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],R,0):Ot(y.__webglFramebuffer,R,0);else if(H){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=i.createRenderbuffer(),Kt(y.__webglDepthbuffer[at],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Kt(y.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,y,H){let at=n.get(R);y!==void 0&&St(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&oe(R)}function ve(R){let y=R.texture,H=n.get(R),at=n.get(y);R.addEventListener("dispose",z),P(R);let et=R.textures,xt=R.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=y.version,a.memory.textures++),xt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(vt)for(let j=0,Q=et.length;j<Q;j++){let _t=n.get(et[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let _t=r.convert(Q.format,Q.colorSpace),Lt=r.convert(Q.type),L=M(Q.internalFormat,_t,Lt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),J=Ie(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ht(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)St(H.__webglFramebuffer[j][Q],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else St(H.__webglFramebuffer[j],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=et.length;j<Q;j++){let _t=et[j],Lt=n.get(_t),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),ht(L,_t),St(H.__webglFramebuffer,R,_t,i.COLOR_ATTACHMENT0+j,L,0),w(_t)&&S(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),ht(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)St(H.__webglFramebuffer[Q],R,y,i.COLOR_ATTACHMENT0,j,Q);else St(H.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,j,0);w(y)?S(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&oe(R)}function F(R){let y=R.textures;for(let H=0,at=y.length;H<at;H++){let et=y[H];if(w(et)&&et.mipmapsAutoUpdate===!0){let xt=T(R),vt=n.get(et).__webglTexture;e.bindTexture(xt,vt),S(xt),e.unbindTexture()}}}let Xe=[];function le(R){if(R.samples>0){if(gt(R)===!1){let y=R.textures,H=R.width,at=R.height,et=i.COLOR_BUFFER_BIT,xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(R),j=y.length>1;if(j)for(let _t=0;_t<y.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<y.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=n.get(y[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,et,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<y.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=n.get(y[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ie(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function He(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function kt(R,y){let H=R.colorSpace,at=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Xr&&H!==Bi&&(pe.getTransfer(H)===be?(at!==ni||et!==ln)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",H)),y}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=it,this.getTextureUnits=pt,this.setTextureUnits=It,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=B,this.rebindTextures=fe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=St,this.useMultisampledRTT=gt,this.dispose=k}function Zv(i,t){function e(n,s=Bi){let r,a=pe.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===ni)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ea||n===wa||n===Ta||n===Aa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===El||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ra||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Kl||n===Ca||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Jv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new gu,m={},v=e.getContextAttributes(),w=null,S=null,T=[],M=[],x=new ct,b=null,P=null,A=new sn;A.viewport=new Ee;let U=new sn;U.viewport=new Ee;let z=[A,U],C=new fl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let O=T[$];return O===void 0&&(O=new ar,T[$]=O),O.getTargetRaySpace()},this.getControllerGrip=function($){let O=T[$];return O===void 0&&(O=new ar,T[$]=O),O.getGripSpace()},this.getHand=function($){let O=T[$];return O===void 0&&(O=new ar,T[$]=O),O.getHandSpace()};function Y($){let O=M.indexOf($.inputSource);if(O===-1)return;let X=T[O];X!==void 0&&(X.update($.inputSource,$.frame,c||a),X.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<T.length;$++){let O=M[$];O!==null&&(M[$]=null,T[$].disconnect(O))}D=null,k=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,tt=null,B=null;v.depth&&(B=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=v.stencil?_i:fi,tt=v.stencil?Us:ei);let rt={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new yn(f.textureWidth,f.textureHeight,{format:ni,type:ln,depthTexture:new ti(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let X={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new yn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt($){for(let O=0;O<$.removed.length;O++){let X=$.removed[O],tt=M.indexOf(X);tt>=0&&(M[tt]=null,T[tt].disconnect(X))}for(let O=0;O<$.added.length;O++){let X=$.added[O],tt=M.indexOf(X);if(tt===-1){for(let rt=0;rt<T.length;rt++)if(rt>=M.length){M.push(X),tt=rt;break}else if(M[rt]===null){M[rt]=X,tt=rt;break}if(tt===-1)break}let B=T[tt];B&&B.connect(X)}}function Z($,O){O===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(O.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let O=$.near,X=$.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(X=g.depthFar)),C.near=U.near=A.near=O,C.far=U.far=A.far=X,(D!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,k=C.far),C.layers.mask=$.layers.mask|6,A.layers.mask=C.layers.mask&-5,U.layers.mask=C.layers.mask&-3;let tt=$.parent,B=C.cameras;Z(C,tt);for(let rt=0;rt<B.length;rt++)Z(B[rt],tt);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),it($,C,tt)};function it($,O,X){X===null?$.matrix.copy(O.matrixWorld):($.matrix.copy(X.matrixWorld),$.matrix.invert(),$.matrix.multiply(O.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(O.projectionMatrix),$.projectionMatrixInverse.copy(O.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function($){return m[$]};let pt=null;function It($,O){if(h=O.getViewerPose(c||a),p=O,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let tt=!1;X.length!==C.cameras.length&&(C.cameras.length=0,tt=!0);for(let st=0;st<X.length;st++){let ht=X[st],Bt=null;if(d!==null)Bt=d.getViewport(ht);else{let dt=u.getViewSubImage(f,ht);Bt=dt.viewport,st===0&&(t.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(S))}let K=z[st];K===void 0&&(K=new sn,K.layers.enable(st),K.viewport=new Ee,z[st]=K),K.matrix.fromArray(ht.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ht.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),st===0&&(C.matrix.copy(K.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),tt===!0&&C.cameras.push(K)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let st=u.getDepthInformation(X[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(B&&B.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let st=0;st<X.length;st++){let ht=X[st].camera;if(ht){let Bt=m[ht];Bt||(Bt=new na,m[ht]=Bt);let K=u.getCameraImage(ht);Bt.sourceTexture=K}}}}for(let X=0;X<T.length;X++){let tt=M[X],B=T[X];tt!==null&&B!==void 0&&B.update(tt,O,c||a)}pt&&pt($,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let qt=new $d;qt.setAnimationLoop(It),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}},Kv=new me,ap=new Jt;ap.set(-1,0,0,0,1,0,0,0,1);function jv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,iu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,S=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ap),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,t,e,n){let s={},r={};function a(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,w){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=S.length;M<x;M++){let b=S[M];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],M,P,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,S,T){if(f(v,w,S,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let A=x[P],U=_(A,!0);u(A,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function f(v,w,S,T){let M=v.value,x=w+"_"+S;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],P=!1;for(let A=0;A<M.length;A++)d(M[A],b,A)===!0&&(P=!0);return P}return d(M,T,x)}function d(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let T=w[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,T=16;for(let x=0,b=w.length;x<b;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,U=P.length;A<U;A++){let z=P[A],C=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(w[x])||Array.isArray(z.value),k=S;for(let V=0,nt=C.length;V<nt;V++){let Z=C[V],it=_(Z,D),pt=S%T,It=pt%it.boundary,qt=pt+It;S+=It,qt!==0&&T-qt<it.storage&&(S+=T-qt),V===0&&(k=S),S+=it.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((S-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let M=S%T;return M>0&&(S+=T-M),v.__size=S,v.__cache={},this}function _(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function ey(){return vi===null&&(vi=new Es(ty,16,16,rs,Dn),vi.name="DFG_LUT",vi.minFilter=rn,vi.magFilter=rn,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var rc=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Sl,Ml,yl]),m=new Set([ln,ei,gr,Us,xl,_l]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,z=null,C=null,D=null,k=null;this._outputColorSpace=_n;let Y=0,V=0,nt=null,Z=-1,it=null,pt=new Ee,It=new Ee,qt=null,$=new Tt(0),O=0,X=e.width,tt=e.height,B=1,rt=null,mt=null,st=new Ee(0,0,X,tt),ht=new Ee(0,0,X,tt),Bt=!1,K=new ji,dt=new Yo,ut=!1,Rt=!1,St=new me,Kt=new I,Ot=new Ee,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ve(){return nt===null?B:1}let F=n;function Xe(E,N){return e.getContext(E,N)}let le,Ie,gt,He,kt,Yt,R,y,H,at,et,xt,vt,j,Q,_t,Lt,L,J,ot,ft,bt,Et;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let N="webgl2";if(F=Xe(N,E),F===null)throw Xe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ht("WebGLRenderer: "+E.message),E}function Gt(){le=new f_(F),le.init(),ft=new Zv(F,le),Ie=new e_(F,le,t,ft),gt=new qv(F,le),Ie.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),C=F.createFramebuffer(),D=F.createFramebuffer(),k=F.createFramebuffer(),He=new m_(F),kt=new Lv,Yt=new Yv(F,le,gt,kt,Ie,ft,He),R=new u_(A),y=new p0(F),bt=new Qx(F,y),H=new d_(F,y,He,bt),at=new x_(F,H,y,bt,He),L=new g_(F,Ie,Yt),Q=new n_(kt),et=new Pv(A,R,le,Ie,bt,Q),xt=new jv(A,kt),vt=new Nv,j=new kv(le),Lt=new jx(A,R,gt,at,p,l),_t=new Xv(A,at,Ie),Et=new Qv(F,He,Ie,gt),J=new t_(F,le,He),ot=new p_(F,le,He),He.programs=et.programs,A.capabilities=Ie,A.extensions=le,A.properties=kt,A.renderLists=vt,A.shadowMap=_t,A.state=gt,A.info=He}_!==ln&&(P=new v_(_,e.width,e.height,o,s,r));let lt=new xu(A,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E===void 0||E===B||(B=E,this.setSize(X,tt,!1))},this.getSize=function(E){return E.set(X,tt)},this.setSize=function(E,N,q=!0){if(lt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,tt=N,e.width=Math.floor(E*B),e.height=Math.floor(N*B),q===!0&&(e.style.width=E+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(X*B,tt*B).floor()},this.setDrawingBufferSize=function(E,N,q){X=E,tt=N,B=q,e.width=Math.floor(E*q),e.height=Math.floor(N*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(_===ln){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(pt)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,N,q,G){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,N,q,G),gt.viewport(pt.copy(st).multiplyScalar(ve()).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,N,q,G){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,N,q,G),gt.scissor(It.copy(ht).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){gt.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,q=!0){let G=0;if(E){let W=!1;if(nt!==null){let yt=nt.texture.format;W=g.has(yt)}if(W){let yt=nt.texture.type,Dt=m.has(yt),Mt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),zt=Mt.r,Xt=Mt.g,de=Mt.b;Dt?(v[0]=zt,v[1]=Xt,v[2]=de,v[3]=Ct,F.clearBufferuiv(F.COLOR,0,v)):(w[0]=zt,w[1]=Xt,w[2]=de,w[3]=Ct,F.clearBufferiv(F.COLOR,0,w))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P!==null&&P.dispose(),Lt.dispose(),vt.dispose(),j.dispose(),Yt.dispose(),kt.dispose(),R.dispose(),at.dispose(),H.dispose(),bt.dispose(),Et.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ju),lt.removeEventListener("sessionend",$u),ds.stop()};function ee(E){E.preventDefault(),tu("WebGLRenderer: Context Lost."),U=!0}function Ft(){tu("WebGLRenderer: Context Restored."),U=!1;let E=He.autoReset,N=_t.enabled,q=_t.autoUpdate,G=_t.needsUpdate,W=_t.type;Gt(),He.autoReset=E,_t.enabled=N,_t.autoUpdate=q,_t.needsUpdate=G,_t.type=W}function wt(E){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){let N=E.target;N.removeEventListener("dispose",ie),qe(N)}function qe(E){Yn(E),kt.remove(E)}function Yn(E){let N=kt.get(E).programs;N!==void 0&&(N.forEach(function(q){et.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,q,G,W,yt){N===null&&(N=oe);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=qp(E,N,q,G,W);gt.setMaterial(G,Dt);let Ct=q.index,zt=1;if(G.wireframe===!0){if(Ct=H.getWireframeAttribute(q),Ct===void 0)return;zt=2}let Xt=q.drawRange,de=q.attributes.position,Ut=Xt.start*zt,ce=(Xt.start+Xt.count)*zt;yt!==null&&(Ut=Math.max(Ut,yt.start*zt),ce=Math.min(ce,(yt.start+yt.count)*zt)),Ct!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,Ct.count)):de!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,de.count));let Ge=ce-Ut;if(Ge<0||Ge===1/0)return;bt.setup(W,G,Mt,q,Ct);let De,Pe=J;if(Ct!==null&&(De=y.get(Ct),Pe=ot,Pe.setIndex(De)),W.isMesh)G.wireframe===!0?(gt.setLineWidth(G.wireframeLinewidth*ve()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(W.isLine){let un=G.linewidth;un===void 0&&(un=1),gt.setLineWidth(un*ve()),W.isLineSegments?Pe.setMode(F.LINES):W.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else W.isPoints?Pe.setMode(F.POINTS):W.isSprite&&Pe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let un=W._multiDrawStarts,Nt=W._multiDrawCounts,xn=W._multiDrawCount,ye=Ct?y.get(Ct).bytesPerElement:1,ps=kt.get(G).currentProgram.getUniforms();for(let fn=0;fn<xn;fn++)ps.setValue(F,"_gl_DrawID",fn),Pe.render(un[fn]/ye,Nt[fn])}else if(W.isInstancedMesh)Pe.renderInstances(Ut,Ge,W.count);else if(q.isInstancedBufferGeometry){let un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,un);Pe.renderInstances(Ut,Ge,Nt)}else Pe.render(Ut,Ge)};function Zu(E,N,q,G){z!==null&&E.isNodeMaterial&&z.setObject(G,E),ut===!0&&Q.setState(E,q,!1),E.transparent===!0&&E.side===Je&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,Nr(E,N,G),E.side=is,E.needsUpdate=!0,Nr(E,N,G),E.side=Je):Nr(E,N,G)}this.compile=function(E,N,q=null){q===null&&(q=E),z!==null&&z.renderStart(E,N,q),M=j.get(q),M.init(N),b.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),E!==q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),ut===!0&&Q.setGlobalState(this.clippingPlanes,N),z!==null&&_t.render(M.state.shadowsArray,q,N);let G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let Mt=yt[Dt];Zu(Mt,q,N,W),G.add(Mt)}else Zu(yt,q,N,W),G.add(yt)}),M=b.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(E,N,q=null){let G=this.compile(E,N,q);return new Promise(W=>{function yt(){if(G.forEach(function(Dt){let Ct=kt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&G.delete(Dt)}),G.size===0){W(E);return}setTimeout(yt,10)}le.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Gc=null;function Wp(E){Gc&&Gc(E)}function Ju(){ds.stop()}function $u(){ds.start()}let ds=new $d;ds.setAnimationLoop(Wp),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(E){Gc=E,lt.setAnimationLoop(E),E===null?ds.stop():ds.start()},lt.addEventListener("sessionstart",Ju),lt.addEventListener("sessionend",$u),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(E,N);let q=lt.enabled===!0&&lt.isPresenting===!0,G=P!==null&&(nt===null||q)&&P.begin(A,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,nt),M=j.get(E,b.length),M.init(N),M.state.textureUnits=Yt.getTextureUnits(),b.push(M),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):K.setFromProjectionMatrix(St,Bn,N.reversedDepth),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),T=vt.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&Vc(Dt,N,-1/0,A.sortObjects)}Vc(E,N,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(rt,mt),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Lt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let W=M.state.shadowsArray;if(_t.render(W,E,N),ut===!0&&Q.endShadows(),(G&&P.hasRenderPass())===!1){let Dt=T.opaque,Mt=T.transmissive;if(M.setupLights(),N.isArrayCamera){let Ct=N.cameras;if(Mt.length>0)for(let zt=0,Xt=Ct.length;zt<Xt;zt++){let de=Ct[zt];ju(Dt,Mt,E,de)}fe&&Lt.render(E);for(let zt=0,Xt=Ct.length;zt<Xt;zt++){let de=Ct[zt];Ku(T,E,de,de.viewport)}}else Mt.length>0&&ju(Dt,Mt,E,N),fe&&Lt.render(E),Ku(T,E,N)}nt!==null&&V===0&&(Yt.updateMultisampleRenderTarget(nt),Yt.updateRenderTargetMipmap(nt)),G&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),bt.resetDefaultState(),Z=-1,it=null,b.pop(),b.length>0?(M=b[b.length-1],Yt.setTextureUnits(M.state.textureUnits),ut===!0&&Q.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,z!==null&&z.renderEnd()};function Vc(E,N,q,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Dt=N.isArrayCamera?dt:K;if(!E.frustumCulled||E.intersectsFrustum(Dt)){G&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let Mt=at.update(E),Ct=E.material;Ct.visible&&T.push(E,Mt,Ct,q,Ot.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Dt=N.isArrayCamera?dt:K;if(!E.frustumCulled||E.intersectsFrustum(Dt)){let Mt=at.update(E),Ct=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ot.copy(Mt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){let zt=Mt.groups;for(let Xt=0,de=zt.length;Xt<de;Xt++){let Ut=zt[Xt],ce=Ct[Ut.materialIndex];ce&&ce.visible&&T.push(E,Mt,ce,q,Ot.z,Ut,N)}}else Ct.visible&&T.push(E,Mt,Ct,q,Ot.z,null,N)}}}let yt=E.children;for(let Dt=0,Mt=yt.length;Dt<Mt;Dt++)Vc(yt[Dt],N,q,G)}function Ku(E,N,q,G){let{opaque:W,transmissive:yt,transparent:Dt}=E;M.setupLightsView(q),ut===!0&&Q.setGlobalState(A.clippingPlanes,q),G&&gt.viewport(pt.copy(G)),W.length>0&&eo(W,N,q),yt.length>0&&eo(yt,N,q),Dt.length>0&&eo(Dt,N,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ju(E,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ut=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new yn(1,1,{generateMipmaps:!0,type:Ut?Dn:ln,minFilter:Oi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let yt=M.state.transmissionRenderTarget[G.id],Dt=G.viewport||pt;yt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Ct=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor($),O=A.getClearAlpha(),O<1&&A.setClearColor(16777215,.5),A.clear(),fe&&Lt.render(q);let Xt=A.toneMapping;A.toneMapping=Gn;let de=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),ut===!0&&Q.setGlobalState(A.clippingPlanes,G),eo(E,q,G),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,Ge=N.length;ce<Ge;ce++){let De=N[ce],{object:Pe,geometry:un,material:Nt,group:xn}=De;if(Nt.side===Je&&Pe.layers.test(G.layers)){let ye=Nt.side;Nt.side=on,Nt.needsUpdate=!0,Qu(Pe,q,G,un,Nt,xn),Nt.side=ye,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}A.setRenderTarget(Mt,Ct,zt),A.setClearColor($,O),de!==void 0&&(G.viewport=de),A.toneMapping=Xt}function eo(E,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,yt=E.length;W<yt;W++){let Dt=E[W],{object:Mt,geometry:Ct,group:zt}=Dt,Xt=Dt.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),Mt.layers.test(q.layers)&&Qu(Mt,N,q,Ct,Xt,zt)}}function Qu(E,N,q,G,W,yt){z!==null&&W.isNodeMaterial&&z.setObject(E,W),E.onBeforeRender(A,N,q,G,W,yt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,N,q,G,E,yt),W.transparent===!0&&W.side===Je&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,E,yt),W.side=is,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,E,yt),W.side=Je):A.renderBufferDirect(q,N,G,W,E,yt),E.onAfterRender(A,N,q,G,W,yt)}function tf(E){let N=0;for(let q of E)q.texture!==null&&N++;return N}function Nr(E,N,q){N.isScene!==!0&&(N=oe);let G=kt.get(E),W=M.state.lights,yt=M.state.shadowsArray,Dt=W.state.version,Mt=et.getParameters(E,W.state,yt,N,q,M.state.lightProbeGridArray),Ct=et.getProgramCacheKey(Mt),zt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ie),zt=new Map,G.programs=zt,G.programVariants=new Map);let de=zt.get(Ct);if(de!==void 0){if(G.currentProgram===de&&G.lightsStateVersion===Dt)return nf(E,Mt),de}else Mt.uniforms=et.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,q,Mt),E.onBeforeCompile(Mt,A),de=et.acquireProgram(Mt,Ct),zt.set(Ct,de),G.uniforms=Mt.uniforms;let Ut=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),nf(E,Mt),G.needsLights=Zp(E),G.lightsStateVersion=Dt,G.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.sunLights.value=W.state.sun,Ut.sunLightShadows.value=W.state.sunShadow,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.sunShadowMatrix.value=W.state.sunShadowMatrix,Ut.sunShadowCascade.value=W.state.sunShadowCascade,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=tf(M.state.lightProbeGridArray),G.currentProgram=de,G.uniformsList=null,de}function Xp(E,N,q,G,W){let yt=kt.get(E),Dt=yt.currentProgram.id+","+G+","+W,Mt=yt.programVariants.get(Dt);return Mt===void 0?(Mt=Nr(E,N,q),yt.programVariants.set(Dt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=W),Mt}function ef(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function nf(E,N){let q=kt.get(E);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function qp(E,N,q,G,W){N.isScene!==!0&&(N=oe),Yt.resetTextureUnits();let yt=N.fog,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,Mt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:pe.workingColorSpace,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=R.get(G.envMap||Dt,Ct),Xt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,de=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ut=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,Ge=!!q.morphAttributes.color,De=Gn;G.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(De=A.toneMapping);let Pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,un=Pe!==void 0?Pe.length:0,Nt=kt.get(G),xn=M.state.lights;if(ut===!0&&(Rt===!0||E!==it)){let Ne=E===it&&G.id===Z;Q.setState(G,E,Ne)}let ye=!1,ps=!1;G.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==xn.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==zt||G.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==de||Nt.morphTargets!==Ut||Nt.morphNormals!==ce||Nt.morphColors!==Ge||Nt.morphTargetsCount!==un||Nt.numLightProbeGrids!==tf(M.state.lightProbeGridArray)?ye=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==De)&&(ps=!0):(ye=!0,Nt.__version=G.version);let fn=Nt.currentProgram;(ye===!0||ps===!0)&&(fn=ps===!0?Xp(G,N,W,Mt,De):Nr(G,N,W),z&&G.isNodeMaterial&&z.onUpdateProgram(G,fn,Nt));let no=!1,Vi=!1,ms=!1,xe=fn.getUniforms(),Qe=Nt.uniforms;if(gt.useProgram(fn.program)&&(no=!0,Vi=!0,ms=!0),G.id!==Z&&(Z=G.id,Vi=!0),no||it!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(F,"projectionMatrix",E.projectionMatrix),xe.setValue(F,"viewMatrix",E.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(F,Kt.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,Vi=!0,ms=!0)}if(Nt.needsLights&&(xn.state.sunShadowMap.length>0&&xe.setValue(F,"sunShadowMap",xn.state.sunShadowMap,Yt),xn.state.directionalShadowMap.length>0&&xe.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,Yt),xn.state.spotShadowMap.length>0&&xe.setValue(F,"spotShadowMap",xn.state.spotShadowMap,Yt),xn.state.pointShadowMap.length>0&&xe.setValue(F,"pointShadowMap",xn.state.pointShadowMap,Yt)),W.isSkinnedMesh){xe.setOptional(F,W,"bindMatrix"),xe.setOptional(F,W,"bindMatrixInverse");let Ne=W.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(F,"boneTexture",Ne.boneTexture,Yt))}W.isBatchedMesh&&(xe.setOptional(F,W,"batchingTexture"),xe.setValue(F,"batchingTexture",W._matricesTexture,Yt),xe.setOptional(F,W,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",W._indirectTexture,Yt),xe.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",W._colorsTexture,Yt));let Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&L.update(W,q,fn),(Vi||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,xe.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Qe.envMapIntensity.value=N.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=ey()),Vi){if(xe.setValue(F,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&Yp(Qe,ms),yt&&G.fog===!0&&xt.refreshFogUniforms(Qe,yt),xt.refreshMaterialUniforms(Qe,G,B,tt,M.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ne=S,$e=0;for(let li of M.state.lightProbeGridArray)li.texture!==null&&(Ne.textures[$e]=li.texture,Ne.min[$e]=li.boundingBox.min,Ne.max[$e]=li.boundingBox.max,Ne.resolution[$e]=li.resolution,Ne.intensity[$e]=li.intensity,$e++);for(let li in Ne)Ne[li].length=$e;Qe.probesSH.value=Ne.textures,Qe.probesMin.value=Ne.min,Qe.probesMax.value=Ne.max,Qe.probesResolution.value=Ne.resolution,Qe.probesIntensity.value=Ne.intensity}_r.upload(F,ef(Nt),Qe,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_r.upload(F,ef(Nt),Qe,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(F,"center",W.center),xe.setValue(F,"modelViewMatrix",W.modelViewMatrix),xe.setValue(F,"normalMatrix",W.normalMatrix),xe.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ne=G.uniformsGroups;for(let $e=0,li=Ne.length;$e<li;$e++){let rf=Ne[$e];Et.update(rf,fn),Et.bind(rf,fn)}}return fn}function Yp(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Zp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,N,q){let G=kt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=N,kt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let q=kt.get(E);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,q=0){nt=E,Y=N,V=q;let G=null,W=!1,yt=!1;if(E){let Mt=kt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),pt.copy(E.viewport),It.copy(E.scissor),qt=E.scissorTest,gt.viewport(pt),gt.scissor(It),gt.setScissorTest(qt),Z=-1;return}else if(Mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Yt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(Mt.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let zt=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?G=zt[N][q]:G=zt[N],W=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?G=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[q]:G=zt,pt.copy(E.viewport),It.copy(E.scissor),qt=E.scissorTest}else pt.copy(st).multiplyScalar(B).round(),It.copy(ht).multiplyScalar(B).round(),qt=Bt;if(q!==0&&(G=C),gt.bindFramebuffer(F.FRAMEBUFFER,G)&&gt.drawBuffers(E,G),gt.viewport(pt),gt.scissor(It),gt.setScissorTest(qt),W){let Mt=kt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,q)}else if(yt){let Mt=N;for(let Ct=0;Ct<E.textures.length;Ct++){let zt=kt.get(E.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,q,Mt)}}else if(E!==null&&q!==0){let Mt=kt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,q)}Z=-1};function sf(E){let N=kt.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=Ie.textureFormatReadable(E.format),N.__typeReadable=Ie.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,q,G,W,yt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let zt=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);try{let Xt=E.textures[Mt],de=Xt.format,Ut=Xt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ce=sf(Xt);if(ce.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&q>=0&&q<=E.height-W&&F.readPixels(N,q,G,W,ft.convert(de),ft.convert(Ut),yt)}finally{gt.bindFramebuffer(F.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,N,q,G,W,yt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(N>=0&&N<=E.width-G&&q>=0&&q<=E.height-W){let zt=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let Xt=E.textures[Mt],de=Xt.format,Ut=Xt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ce=sf(Xt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(N,q,G,W,ft.convert(de),ft.convert(Ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(F.READ_FRAMEBUFFER,zt);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vd(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ge),F.deleteSync(De),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,q=0){let G=Math.pow(2,-q),W=Math.floor(E.image.width*G),yt=Math.floor(E.image.height*G),Dt=N!==null?N.x:0,Mt=N!==null?N.y:0;Yt.setTexture2D(E,0),gt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Dt,Mt,W,yt),gt.unbindTexture()},this.copyTextureToTexture=function(E,N,q=null,G=null,W=0,yt=0){let Dt,Mt,Ct,zt,Xt,de,Ut,ce,Ge,De=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(q!==null)Dt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Xt=q.min.y,de=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-W);Dt=Math.floor(E.width*xe),Mt=Math.floor(E.height*xe),E.isDataArrayTexture?Ct=De.depth:E.isData3DTexture?Ct=Math.floor(De.depth*xe):Ct=1,zt=0,Xt=0,de=0}G!==null?(Ut=G.x,ce=G.y,Ge=G.z):(Ut=0,ce=0,Ge=0);let Pe=ft.convert(N.format),un=ft.convert(N.type),Nt;N.isData3DTexture?(Yt.setTexture3D(N,0),Nt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Yt.setTexture2DArray(N,0),Nt=F.TEXTURE_2D_ARRAY):(Yt.setTexture2D(N,0),Nt=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let xn=gt.getParameter(F.UNPACK_ROW_LENGTH),ye=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),ps=gt.getParameter(F.UNPACK_SKIP_PIXELS),fn=gt.getParameter(F.UNPACK_SKIP_ROWS),no=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let Vi=E.isDataArrayTexture||E.isData3DTexture,ms=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let xe=kt.get(E),Qe=kt.get(N),Zn=kt.get(xe.__renderTarget),Ne=kt.get(Qe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Zn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<Ct;$e++)Vi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,W,de+$e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,yt,Ge+$e)),F.blitFramebuffer(zt,Xt,zt+Dt,Xt+Mt,Ut,ce,Ut+Dt,ce+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||kt.has(E)){let xe=kt.get(E),Qe=kt.get(N);gt.bindFramebuffer(F.READ_FRAMEBUFFER,D),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Zn=0;Zn<Ct;Zn++)Vi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,W,de+Zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,W),ms?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,yt,Ge+Zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,yt),W!==0?F.blitFramebuffer(zt,Xt,zt+Dt,Xt+Mt,Ut,ce,Ut+Dt,ce+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):ms?F.copyTexSubImage3D(Nt,yt,Ut,ce,Ge+Zn,zt,Xt,Dt,Mt):F.copyTexSubImage2D(Nt,yt,Ut,ce,zt,Xt,Dt,Mt);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ms?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Nt,yt,Ut,ce,Ge,Dt,Mt,Ct,Pe,un,De.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,yt,Ut,ce,Ge,De.width,De.height,Ct,Pe,De.data):F.texSubImage3D(Nt,yt,Ut,ce,Ge,Dt,Mt,Ct,Pe,un,De):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Ut,ce,Dt,Mt,Pe,un,De.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Ut,ce,De.width,De.height,Pe,De.data):F.texSubImage2D(F.TEXTURE_2D,yt,Ut,ce,Dt,Mt,Pe,un,De);gt.pixelStorei(F.UNPACK_ROW_LENGTH,xn),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,ps),gt.pixelStorei(F.UNPACK_SKIP_ROWS,fn),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,no),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Nt),gt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){Y=0,V=0,nt=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var $t=i=>new Tt(i),Da=[{top:$t("#050a26"),mid:$t("#4b3a8f"),hor:$t("#ff9d73"),sunCol:$t("#ffcf9c"),sunI:6.5,fill:$t("#9db4ff"),fillI:1.5,ground:$t("#b8a5a8"),haze:$t("#c98088"),hazeD:.0041,accent:$t("#ffc860"),neb:$t("#7a4dff"),lava:0,sun:[-.33,.235,-.91],earth:[.34,.21,-.91],earthR:62},{top:$t("#020817"),mid:$t("#0d3c70"),hor:$t("#43d3d0"),sunCol:$t("#c9f0ff"),sunI:5.2,fill:$t("#5aa0ff"),fillI:1.7,ground:$t("#7f94b4"),haze:$t("#2b8fa8"),hazeD:.0056,accent:$t("#4df3ff"),neb:$t("#17d0c0"),lava:0,sun:[.3,.25,-.92],earth:[-.3,.25,-.92],earthR:40},{top:$t("#08051f"),mid:$t("#3f1f7d"),hor:$t("#ff6aa8"),sunCol:$t("#ffc0b8"),sunI:5.4,fill:$t("#9a8cff"),fillI:1.8,ground:$t("#a294b6"),haze:$t("#a84d94"),hazeD:.005,accent:$t("#ff7ccb"),neb:$t("#ff4fa0"),lava:0,sun:[-.24,.23,-.94],earth:[.36,.23,-.9],earthR:48},{top:$t("#0e0308"),mid:$t("#5a1524"),hor:$t("#ff7426"),sunCol:$t("#ffb070"),sunI:5.8,fill:$t("#c07a9a"),fillI:1.5,ground:$t("#80605c"),haze:$t("#a83c1e"),hazeD:.0059,accent:$t("#ff8a3a"),neb:$t("#ff4a20"),lava:1,sun:[.26,.22,-.94],earth:[-.32,.26,-.91],earthR:36},{top:$t("#020f12"),mid:$t("#124a52"),hor:$t("#86f7a8"),sunCol:$t("#e2ffd2"),sunI:5,fill:$t("#6fc0ff"),fillI:1.8,ground:$t("#7d8798"),haze:$t("#35967a"),hazeD:.0056,accent:$t("#9bff9a"),neb:$t("#a04dff"),lava:0,sun:[-.36,.24,-.9],earth:[.3,.2,-.93],earthR:70}];Da.forEach(i=>{i.sun=new I(...i.sun).normalize(),i.earth=new I(...i.earth).normalize()});var op=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,e.clone?e.clone():e]));function _u(i,t,e){for(let n in i){let s=i[n];s.lerp?s.lerp(t[n],e):i[n]+=(t[n]-s)*e}}function up(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let p=lp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function lp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var fp=new Float64Array(1),cp=new Int32Array(fp.buffer);function dp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),u=0;for(let M of n){let x=M.itemSize;for(let b=0;b<r;b++)for(let P=0;P<x;P++){let A=Math.trunc(M.getComponent(b,P)*l+c)+0;h[b*s+u+P]=A===A?A:.5}u+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),_=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(a),v=0;for(let M=0;M<a;M++){let x=e?e.getX(M):M,b=_[x];if(b===4294967295){let P=x*s,A=-2128831035;for(let z=0;z<s;z++)fp[0]=h[P+z],A^=cp[0]^cp[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let U=A&d;for(;;){let z=p[U];if(z===4294967295){g[v]=x,b=v++,p[U]=x;break}let C=z*s,D=!0;for(let k=0;k<s;k++)if(h[C+k]!==h[P+k]){D=!1;break}if(D){b=_[z];break}U=U+1&d}_[x]=b}m[M]=b}let w=g.subarray(0,v),S=new Map,T=i.clone();for(let M in i.attributes)T.setAttribute(M,hp(i.attributes[M],w,S));for(let M in i.morphAttributes)T.morphAttributes[M]=i.morphAttributes[M].map(x=>hp(x,w,S));return T.setIndex(v>65535?new bs(m.buffer,1):new Ss(m,1)),T}function hp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var nn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),en=(i,t,e)=>i+(t-i)*e,vu=(i,t,e)=>{let n=nn((e-i)/(t-i));return n*n*(3-2*n)},ke=(i,t,e,n)=>en(i,t,1-Math.exp(-e*n));function Re(i,t=0,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,873357470);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>16,1597334677),((n^n>>>15)>>>0)/4294967296}function as(i){let t=0;return()=>Re(i,++t,77)}var Na=i=>i*i*i*(i*(i*6-15)+10);function os(i,t){let e=Math.floor(i),n=Math.floor(t),s=Na(i-e),r=Na(t-n);return en(en(Re(e,n),Re(e+1,n),s),en(Re(e,n+1),Re(e+1,n+1),s),r)*2-1}function lc(i,t,e){let n=Math.floor(e),s=Na(e-n),r=Math.floor(i),a=Math.floor(t),o=Na(i-r),l=Na(t-a),c=h=>en(en(Re(r,a,h),Re(r+1,a,h),o),en(Re(r,a+1,h),Re(r+1,a+1,h),o),l);return en(c(n),c(n+1),s)*2-1}function yu(i,t,e=4){let n=.5,s=0;for(let r=0;r<e;r++)s+=n*os(i,t),i=i*2.03+17.1,t=t*2.03-9.7,n*=.5;return s}function Mu(i,t,e=5){let n=.5,s=0,r=1;for(let a=0;a<e;a++){let o=1-Math.abs(os(i,t)),l=o*o*r;s+=n*l,r=nn(l*1.6),i=i*2.07+5.3,t=t*2.07+11.9,n*=.5}return s}var Me=150,Ua=Array.from({length:20},(i,t)=>String(t+1)),Sn={minV:9,baseV:13,maxV:19,jumpV:11.8,gravity:26},Nn=[{name:"Peach Dunes",sub:"Every beacon is out. Take the last star home.",from:0,to:4,par:58},{name:"Crystal Rift",sub:"The saucers have noticed your star",from:4,to:8,par:58},{name:"Neon Hollow",sub:"So they put the beacons out",from:8,to:12,par:58},{name:"Ember Fields",sub:"They really want that star back",from:12,to:16,par:58},{name:"Lantern Garden",sub:"Only the mothership is left",from:16,to:20,par:66}],mp=(i,t)=>t===1?[1/0,1/0,26,21,17][i]:Math.max(9,18-i-(t-2)*2),gp=(i,t,e)=>({scout:[1,2,3,4,5],bomber:[2,3,5,7,9],dart:[2,3,4,5,6]})[i][t]+Math.min(6,(e-1)*2),Fa=i=>{let t=Math.floor(i/Me),e=Nn.findIndex(n=>t<n.to);return e<0?Nn.length-1:e},pp=[["crater","rock","crater","rock"],["crater","rock","bigrock","mine","wide"],["mine","crater","tank","bigrock","wide"],["roller","wide","bigrock","mine","roller","crater"],["wide","tank","mine","roller","bigrock","crater"]],cc=[["scout"],["scout","bomber"],["bomber","dart","scout"],["dart","bomber"],["dart","bomber","scout"]],Su={crater:1.7,wide:2.5,rock:.75,bigrock:1.25,mine:.6,tank:1.2,roller:1.1};function xp(i=7){let t=as(i),e=[],n=[];return Nn.forEach((s,r)=>{let a=s.from*Me,o=s.to*Me,l=a+(r?70:46),c="";for(;l<o-26;){let h=(l-a)/(o-a),u;do u=pp[r][Math.floor(t()*pp[r].length)];while(u===c&&t()<.7);c=u;let f=(l%Me+Me)%Me;f<7?l+=7-f:f>Me-7&&(l+=Me-f+7),e.push({type:u,x:l,r:Su[u],stage:r}),l+=en(30,21,Math.min(1,r/4+h*.25))+t()*en(16,9,r/4)}for(let h=s.from;h<s.to;h++){if(h===0)continue;if(r===4&&h===s.to-1){n.push({x:h*Me+24,type:"boss",n:1,stage:r});continue}n.push({x:h*Me+14+t()*12,type:cc[r][Math.floor(t()*cc[r].length)],n:2+Math.floor(r/2)+(t()<.4?1:0),stage:r}),r>0&&n.push({x:h*Me+66+t()*16,type:cc[r][Math.floor(t()*cc[r].length)],n:1+Math.floor(t()*2+r/3),stage:r})}}),{ground:e,waves:n,dust:sy(e,as(i+1e3))}}var ny=Sn.jumpV**2/2/Sn.gravity,iy=Sn.baseV*Sn.jumpV/Sn.gravity;function sy(i,t){let e=[],n=(Nn.at(-1).to-1)*Me;return i.forEach((s,r)=>{if(s.x>n)return;if(s.type!=="roller"&&t()<.55)for(let o of[-.6,-.3,0,.3,.6])e.push({x:s.x+o*iy,y:1.1+ny*(1-o*o)});let a=i[r+1];if(a&&t()<.4)for(let o of[-2,0,2])e.push({x:(s.x+a.x)/2+o,y:1.1})}),e.sort((s,r)=>s.x-r.x)}var An={time:{value:0},lava:{value:0},lavaCol:{value:new Tt("#ff5a14")},dust:{value:new Tt("#aaa")},holes:{value:Array.from({length:8},()=>new ct(1e6,1))}};function _p(i=512){let t=(o,l,c,h)=>{let u=o*c,f=l*c,d=Math.floor(u),p=Math.floor(f),_=u-d,g=f-p,m=w=>w*w*(3-2*w),v=(w,S)=>Re((w%c+c)%c,(S%c+c)%c,h);return(v(d,p)*(1-m(_))+v(d+1,p)*m(_))*(1-m(g))+(v(d,p+1)*(1-m(_))+v(d+1,p+1)*m(_))*m(g)},e=new Float32Array(i*i),n=new Float32Array(i*i);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=l/i,h=o/i,u=0,f=.5;for(let d=0,p=6;d<6;d++,p*=2,f*=.56)u+=f*t(c,h,p,d);e[o*i+l]=u,n[o*i+l]=t(c,h,4,9)*.6+t(c,h,9,10)*.4}for(let o=0;o<150;o++){let l=Re(o,1)*i,c=Re(o,2)*i,h=3+Re(o,3)**3*26,u=Re(o,4)<.45,f=Math.ceil(h*1.5);for(let d=-f;d<=f;d++)for(let p=-f;p<=f;p++){let _=Math.hypot(p,d)/h;if(_>1.5)continue;let g=(Math.round(c+d)%i+i)%i*i+(Math.round(l+p)%i+i)%i;e[g]+=u?_<.6?Math.sqrt(1-(_/.6)**2)*.012*h*.6:0:(_<1?(_*_-1)*.011*h:0)+Math.exp(-(((_-1.05)/.18)**2))*.004*h}}let s=new Uint8Array(i*i*4),r=(o,l)=>e[(l+i)%i*i+(o+i)%i];for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=(o*i+l)*4,h=u=>Math.max(0,Math.min(255,u));s[c]=h(128+(r(l+1,o)-r(l-1,o))*900),s[c+1]=h(128+(r(l,o+1)-r(l,o-1))*900),s[c+2]=h(e[o*i+l]*255),s[c+3]=h(n[o*i+l]*255)}let a=new Es(s,i,i);return a.wrapS=a.wrapT=Zi,a.magFilter=rn,a.minFilter=Oi,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var hc;function Sr({world:i=!1,scale:t=.16,bump:e=.9,vertexColors:n=!1,color:s="#ffffff",roughness:r=.95,rim:a=null}={}){hc??=_p();let o=new Hn({color:s,roughness:r,metalness:0,vertexColors:n});return o.onBeforeCompile=l=>{Object.assign(l.uniforms,{tDet:{value:hc},uScale:{value:t},uBump:{value:e},uTime:An.time,uLava:An.lava,uLavaCol:An.lavaCol,uHoles:An.holes,uRim:{value:a}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP,vN;`).replace("#include <project_vertex>",`#include <project_vertex>
 vP=${i?"(modelMatrix*vec4(transformed,1.)).xyz":"position"}; vN=normal;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vP,vN; uniform sampler2D tDet; uniform float uScale,uBump,uTime,uLava; uniform vec3 uLavaCol,uRim; uniform vec2 uHoles[8]; float lip=0.; uniform mat3 normalMatrix;
      vec4 dA,dB; vec3 gG;
      void det(){ vec3 w=pow(abs(normalize(vN)),vec3(4.)); w/=w.x+w.y+w.z; vec3 p=vP*uScale;
        vec4 y1=texture2D(tDet,p.xz),y2=texture2D(tDet,p.zx*4.7+.3);
        ${i?"dA=y1; dB=y2; gG=vec3(y1.r-.5,0.,y1.g-.5)*1.3+vec3(y2.g-.5,0.,y2.r-.5);":`vec4 z1=texture2D(tDet,p.xy),z2=texture2D(tDet,p.yx*4.7),x1=texture2D(tDet,p.zy),x2=texture2D(tDet,p.yz*4.7);
        dA=y1*w.y+z1*w.z+x1*w.x; dB=y2*w.y+z2*w.z+x2*w.x;
        gG=w.y*(vec3(y1.r-.5,0.,y1.g-.5)*1.3+vec3(y2.g-.5,0.,y2.r-.5))+w.z*(vec3(z1.rg-.5,0.)*1.3+vec3(z2.gr-.5,0.))+w.x*(vec3(0.,x1.g-.5,x1.r-.5)*1.3+vec3(0.,x2.rg-.5));`} }`).replace("#include <color_fragment>",`#include <color_fragment>
        det(); diffuseColor.rgb*=.62+.5*dA.b+.22*dB.b; diffuseColor.rgb*=mix(vec3(.86,.9,1.06),vec3(1.12,1.02,.92),dA.a);
        ${i?`if(abs(vP.z)<5.) for(int i=0;i<8;i++){ vec2 c=uHoles[i]; float d=length(vec2((vP.x-c.x)/c.y,vP.z/max(2.1,c.y*.95)))+(dA.b-.5)*.12; // same outline as holeDepth
          diffuseColor.rgb*=mix(.05,1.,smoothstep(.72,.98,d)); lip=max(lip,smoothstep(.92,1.04,d)*(1.-smoothstep(1.1,1.3,d))); }
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.8),lip*.6);`:""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float fd=1.; normal=normalize(normal-normalMatrix*gG*uBump*fd); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${i?`totalEmissiveRadiance+=vec3(1.,.8,.52)*lip*.32; if(uLava>0.){ vec2 q=vP.xz*.055; float n=texture2D(tDet,q*.35).a+texture2D(tDet,q).a*.35; float off=smoothstep(3.4,7.5,abs(vP.z+.5));
          float k=1.-smoothstep(0.,.030+.03*texture2D(tDet,q*3.).a,abs(fract(n*3.2)-.5)); float pul=.7+.3*sin(uTime*1.3+vP.x*.2+n*9.);
          totalEmissiveRadiance+=uLavaCol*k*k*off*uLava*pul*5.; diffuseColor.rgb*=1.-k*.8*off*uLava; }`:""}${a?"totalEmissiveRadiance+=uRim*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.2)*.9;":""}`)},o.customProgramCacheKey=()=>"lunar"+i+!!a,o}function ls(i,t=1,e=.7){return hc??=_p(),i.onBeforeCompile=n=>{Object.assign(n.uniforms,{tDet:{value:hc},uH:{value:t},uDust:{value:e},uDustC:An.dust}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vWn=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vWn; uniform sampler2D tDet; uniform float uH,uDust; uniform vec3 uDustC;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 wn=normalize(vWn), wa=abs(wn); wa/=wa.x+wa.y+wa.z; vec3 wq=vWp*.4; vec4 wd=texture2D(tDet,wq.xz)*wa.y+texture2D(tDet,wq.xy)*wa.z+texture2D(tDet,wq.zy)*wa.x;
        float du=clamp(uDust*((1.-smoothstep(0.,uH,vWp.y))*.95+smoothstep(.5,1.,wn.y)*.4)*(.35+1.2*wd.a),0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb*(.66+.6*wd.b),uDustC*(.7+.5*wd.b),du)*mix(.5,1.,smoothstep(-.1,uH*.5,vWp.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor+.25*(wd.b-.5),.96,du);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-du;`)},i.customProgramCacheKey=()=>"weather",i}function Se(i,t=3){return new kn({color:new Tt(i).multiplyScalar(t)})}function Vn(i,t=2,e=2.5,n=.04){return new ze({transparent:!0,depthWrite:!1,blending:Ui,side:Je,uniforms:{c:{value:new Tt(i)},k:{value:t},t:An.time,a:{value:1}},vertexShader:"varying vec3 n,e; varying vec2 u; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec3 n,e; varying vec2 u; uniform vec3 c; uniform float k,t,a; void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(e))),${e.toFixed(2)}); gl_FragColor=vec4(c*k*(f+${n.toFixed(3)})*a,1.); }`})}function uc(i,t=1,e=!1){let n=Vn(i,t);return n.fragmentShader="varying vec3 n,e; varying vec2 u; uniform vec3 c; uniform float k,t,a; void main(){ float y="+(e?"1.-u.y":"u.y")+"; float f=pow(abs(dot(normalize(n),normalize(e))),1.6)*y*y; gl_FragColor=vec4(c*k*f*a"+(e?"+vec3(k*.5)*f*f*y*y":"")+",1.); }",n}var Oa=new I;function Wn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(t),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Xn=class i extends gi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new I,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[v+0]=Wn(_,c,"z","y",r,n),d[v+1]=1-Wn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-Wn(_,c,"z","y",r,n),d[v+1]=1-Wn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-Wn(_,c,"x","z",r,t),d[v+1]=Wn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Wn(_,c,"x","z",r,t),d[v+1]=1-Wn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Wn(_,c,"x","y",r,t),d[v+1]=1-Wn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=Wn(_,c,"x","y",r,t),d[v+1]=1-Wn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function bu(i){let t=i.attributes.position,e=i.attributes.normal,n=i.index.array,s=new I,r=new I,a=new I,o=0;i.computeBoundingBox();let l=i.boundingBox.getCenter(new I);for(let h=0;h<n.length;h+=3)s.fromBufferAttribute(t,n[h]).sub(l),r.fromBufferAttribute(t,n[h+1]).sub(l),a.fromBufferAttribute(t,n[h+2]).sub(l),o+=s.dot(r.cross(a));if(o<0)for(let h=0;h<n.length;h+=3){let u=n[h];n[h]=n[h+1],n[h+1]=u}let c=0;for(let h=0;h<n.length;h+=3)s.fromBufferAttribute(t,n[h]),r.fromBufferAttribute(t,n[h+1]).sub(s),a.fromBufferAttribute(t,n[h+2]).sub(s),r.cross(a),c+=Math.sign(r.x*e.getX(n[h])+r.y*e.getY(n[h])+r.z*e.getZ(n[h]));if(c<0)for(let h=0;h<e.array.length;h++)e.array[h]*=-1;return i}var vp=(i,t)=>Math.sign(i)*Math.abs(i)**t;function zi(i,t=56,e=48){let n=[1,2,3,4].map(o=>new Ni(i.map(l=>new I(l[0],l[o],0)),!1,"centripetal")),s=[],r=[];for(let o=0;o<=t;o++){let l=o/t,c=n.map(_=>_.getPoint(l)),h=c[0].x,[u,f,d,p]=c.map(_=>_.y);for(let _=0;_<e;_++){let g=_/e*Math.PI*2;s.push(h,u+Math.max(.001,d)*vp(Math.sin(g),2/p),Math.max(.001,f)*vp(Math.cos(g),2/p))}}for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,u=c+e,f=h+e;r.push(c,h,u,h,f,u)}let a=new Le;return a.setAttribute("position",new Zt(s,3)),a.setIndex(r),a.computeVertexNormals(),bu(a)}var ii=(i,t=64)=>bu(new hr(new As(i.map(e=>new ct(...e))).getPoints(i.length*6),t)),br=(i,t=64)=>bu(new hr(i.map(e=>new ct(...e)),t)),Pt=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(new me().compose(new I(t,e,n),new an().setFromEuler(new Mn(s,r,a)),typeof o=="number"?new I(o,o,o):new I(...o)));function ge(i){return up(i.map(t=>{let e=t.index?t.toNonIndexed():t;for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);return e.attributes.uv||e.setAttribute("uv",new Zt(new Float32Array(e.attributes.position.count*2),2)),e}))}function ue(i,t,e,n=e,s=12){let r=new I(...i),a=new I(...t),o=a.clone().sub(r),l=new Ae(n,e,o.length(),s);return l.applyQuaternion(new an().setFromUnitVectors(new I(0,1,0),o.normalize())),l.translate(...r.add(a).multiplyScalar(.5).toArray())}function Fe(i,t,e,n=!0){let s=new he(i,t);return s.castShadow=n,s.receiveShadow=!0,e?.add(s),s}var Ve=(i,t,e,n,s,r,a=12)=>Array.from({length:a+1},(o,l)=>{let c=(s+(r-s)*l/a)*Math.PI/180;return[i+Math.cos(c)*e,t+Math.sin(c)*n]}),ry={0:[Ve(.5,.7,.5,.7,0,360,28)],1:[[[.1,1.1],[.45,1.4],[.45,0]]],2:[[...Ve(.46,.98,.44,.42,165,-35),[0,0],[.92,0]]],3:[[...Ve(.42,1.06,.4,.34,140,-90),...Ve(.42,.37,.46,.37,90,-140)]],4:[[[.7,0],[.7,1.4],[0,.45],[1,.45]]],5:[[[.82,1.4],[.14,1.4],[.06,.8],...Ve(.42,.45,.46,.45,115,-145)]],6:[[[.72,1.4],[.1,.62]],Ve(.47,.44,.44,.44,0,360,24)],7:[[[0,1.4],[.9,1.4],[.35,0]]],8:[Ve(.46,1.05,.37,.34,0,360,22),Ve(.46,.37,.45,.37,0,360,24)],9:[Ve(.47,.96,.44,.44,0,360,24),[[.84,.78],[.22,0]]],A:[[[0,0],[.5,1.4],[1,0]],[[.2,.48],[.8,.48]]],B:[[[0,0],[0,1.4],[.45,1.4],...Ve(.45,1.07,.38,.33,90,-90),[0,.74]],[[.5,.74],...Ve(.5,.37,.45,.37,90,-90),[0,0]]],C:[Ve(.55,.7,.55,.7,50,310,20)],D:[[[0,0],[0,1.4],[.35,1.4],...Ve(.35,.7,.62,.7,90,-90,16),[0,0]]],E:[[[.85,1.4],[0,1.4],[0,0],[.85,0]],[[0,.72],[.7,.72]]],F:[[[.85,1.4],[0,1.4],[0,0]],[[0,.72],[.7,.72]]],G:[[...Ve(.55,.7,.55,.7,50,325,20),[1.03,.62],[.62,.62]]],H:[[[0,0],[0,1.4]],[[.95,0],[.95,1.4]],[[0,.7],[.95,.7]]],I:[[[.2,0],[.2,1.4]]],J:[[[.75,1.4],...Ve(.38,.4,.37,.4,0,-170)]],K:[[[0,0],[0,1.4]],[[.9,1.4],[0,.6]],[[.3,.86],[.95,0]]],L:[[[0,1.4],[0,0],[.8,0]]],M:[[[0,0],[.06,1.4],[.6,.45],[1.14,1.4],[1.2,0]]],N:[[[0,0],[0,1.4],[.95,0],[.95,1.4]]],O:[Ve(.58,.7,.58,.7,0,360,28)],P:[[[0,0],[0,1.4],[.45,1.4],...Ve(.45,1.02,.42,.38,90,-90),[0,.64]]],Q:[Ve(.58,.7,.58,.7,0,360,28),[[.7,.4],[1.1,-.05]]],R:[[[0,0],[0,1.4],[.45,1.4],...Ve(.45,1.02,.42,.38,90,-90),[0,.64]],[[.45,.64],[.92,0]]],S:[[...Ve(.5,1.04,.42,.36,35,250),...Ve(.5,.36,.45,.36,75,-145)]],T:[[[0,1.4],[1,1.4]],[[.5,1.4],[.5,0]]],U:[[[0,1.4],...Ve(.48,.48,.48,.48,180,360,16),[.96,1.4]]],V:[[[0,1.4],[.5,0],[1,1.4]]],W:[[[0,1.4],[.32,0],[.65,1],[.98,0],[1.3,1.4]]],X:[[[0,0],[.95,1.4]],[[0,1.4],[.95,0]]],Y:[[[0,1.4],[.5,.7],[1,1.4]],[[.5,.7],[.5,0]]],Z:[[[0,1.4],[.95,1.4],[0,0],[.95,0]]]};function Ba(i,t=.17,e=.42){let n=[],s=0;for(let r of i){if(r===" "){s+=.75;continue}let a=0;for(let o of ry[r])for(let l=0;l<o.length;l++)a=Math.max(a,o[l][0]),n.push(new Wt(t,18,14).translate(s+o[l][0],o[l][1],0)),l&&Math.hypot(o[l][0]-o[l-1][0],o[l][1]-o[l-1][1])>.001&&n.push(ue([s+o[l-1][0],o[l-1][1],0],[s+o[l][0],o[l][1],0],t,t,18));s+=a+e}return ge(n).translate(-(s-e)/2,0,0)}var bn={far:{}},Er=[];function ay(i,t=64,e=128){let n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d"),r=as(i);s.fillStyle="#000",s.fillRect(0,0,t,e);for(let o=3;o<e-3;o+=6)for(let l=2;l<t;l+=5)if(r()<.42){let c=r();s.fillStyle=c<.6?"#ffcf8a":c<.85?"#9fe6ff":"#ff7ccb",s.globalAlpha=.35+r()*.65,s.fillRect(l,o,3,2.6)}let a=new ta(n);return a.colorSpace=_n,a.wrapS=a.wrapT=Zi,a.anisotropy=8,a}var ki=(i,t=.5,e=0,n={})=>new Hn({color:i,roughness:t,metalness:e,...n});function yp(i){let t=(O,X,tt,B,rt,mt,st=0,ht=0,Bt=!0)=>{let K=new Qt;for(let[dt,ut]of X){let Rt=new he(dt,ut);Rt.castShadow=Bt&&!ut.transparent,Rt.receiveShadow=!ut.transparent,K.add(Rt)}return K.position.set(tt,B,rt),K.scale.setScalar(mt),K.rotation.set(0,st,ht),O.add(K),K},e=ls(ki("#e9e4da",.5)),n=ls(ki("#3a3c48",.5,.5)),s=ls(ki("#e7a53a",.34,.95)),r=ls(ki("#aab0bd",.38,.8)),a=new Wt(1,40,10,0,Math.PI*2,0,Math.PI/2);{let O=a.attributes.position;for(let X=0;X<O.count;X++){let tt=O.getX(X),B=O.getZ(X),rt=O.getY(X),mt=Math.atan2(B,tt),st=1+.16*Math.sin(mt*3+1)+.09*Math.sin(mt*7);O.setXYZ(X,tt*st,rt*rt*.17-.03,B*st)}a.computeVertexNormals()}let o=(O,X,tt,B,rt)=>t(O,[[a,i.moundMat]],X,tt,B,rt,X*7,0,!1),l=[0,1,2,3].flatMap(O=>{let X=O*Math.PI/2+.78,tt=Math.cos(X),B=Math.sin(X);return[ue([tt*.8,1.2,B*.8],[tt*1.9,.12,B*1.9],.06),ue([tt*.7,.7,B*.7],[tt*1.6,.5,B*1.6],.045),Pt(new Ae(.34,.4,.09,20),tt*1.95,.06,B*1.95)]}),c=[[ge([new Ae(1.05,1.15,.85,8).translate(0,1.15,0)]),s],[ge(l),r],[ge([Pt(new Xn(1.35,1.1,1.3,5,.28),0,2.15,0),Pt(new Ae(.42,.42,.5,24),0,2.2,.62,Math.PI/2),Pt(new Wt(.32,20,14),.75,2.3,0)]),e],[ge([Pt(new Ae(.62,.35,.5,24,1,!0),0,.6,0),Pt(new Ae(.3,.3,.04,24),0,2.2,.89,Math.PI/2),ue([.2,2.7,0],[.5,3.7,0],.025),Pt(new Xn(.3,.26,.05,2,.02),-.42,2.36,.65),...[0,1,2,3,4].map(O=>ue([.98+O*.13,1.35-O*.24,1.12+O*.14],[1.22+O*.13,1.35-O*.24,.88+O*.14],.02)),...[.86,1.15,1.44].map(O=>new Ae(1.13,1.13,.025,8).translate(0,O,0))]),n]],h=O=>Pt(O,0,2.15,0,.95,0,-.32),u=(O,X,tt)=>new we(O,tt,6,56).rotateX(Math.PI/2).translate(0,X,0),f=(O,X)=>Array.from({length:O},(tt,B)=>{let rt=B/O*Math.PI*2;return X(Math.cos(rt),Math.sin(rt))}),d=[[h(ii([[.02,-.05],[.5,.03],[1,.27],[1.28,.55],[1.31,.6],[1.27,.61],[.98,.35],[.5,.12],[.02,.05]],64)),e],[h(ge([u(1.3,.6,.03),u(.74,.09,.035),...f(12,(O,X)=>ue([O*.16,-.12,X*.16],[O*1.16,.37,X*1.16],.024)),...f(3,(O,X)=>ue([O*1.22,.58,X*1.22],[O*.08,1.28,X*.08],.022)),Pt(new Ae(.24,.3,.26,24),0,-.16,0)])),r],[h(ge([u(.62,.185,.009),u(.96,.345,.009),...f(12,(O,X)=>ue([O*.12,.062,X*.12],[O*.62,.183,X*.62],.008)),...f(12,(O,X)=>ue([O*.62,.183,X*.62],[O*1.2,.545,X*1.2],.008)),Pt(new Ae(.09,.14,.24,20),0,1.24,0)])),n],[ge([br([[0,.2],[.62,.2],[.7,.14],[.78,-.3]],8),Pt(new Xn(.55,.62,.42,3,.05),1.05,.28,.25,0,.3)]),e],[ge([br([[.24,.2],[.24,.34],[.15,.42],[.1,1.6],[.17,1.66],[.17,1.86],[0,1.86]],28),...f(4,(O,X)=>ue([O*.52,.18,X*.52],[O*.1,1.05,X*.1],.032)),Pt(new Xn(.42,.36,.3,3,.04),0,1.95,-.12)]),r],[ge([...[.14,.24,.34,.44].map(O=>Pt(new gi(.36,.03,.02),1.12,O,.46,0,.3)),ue([.8,.05,.3],[.2,.3,.1],.025)]),n],[new Wt(.045,12,10).translate(1.05,.64,.25),Se("#ff4d5a",6)]],p=new wn(1.5,.95,16,6);for(let O=0;O<p.attributes.position.count;O++)p.attributes.position.setZ(O,Math.sin(p.attributes.position.getX(O)*5)*.06);p.computeVertexNormals();let _=[[ue([0,0,0],[0,2.6,0],.035),r],[p.translate(.77,2.1,0),ki("#ff5d73",.8,0,{side:Je})]];bn[0]=(O,X,tt,B,rt)=>{let mt=(ht,Bt,K,dt=0)=>{let ut=X+B()*tt,Rt=rt(ut,Bt)-.05;t(O,ht,ut,Rt,Bt,K,ht===d?(B()-.5)*1.5:B()*6,dt),o(O,ut,Rt,Bt,ht===_?.45:K*(ht===d?1.15:1.5))},st=B();st<.3?mt(c,-9-B()*7,1.35):st<.55?mt(d,-7-B()*9,1.3):st<.75&&mt(_,-5.5-B()*3,1)};let g=(O,X)=>{let tt=ge([new Ae(X*.86,X*.62,O,6,1).translate(0,O/2,0),new Ae(.02,X*.86,X*1.7,6,1).translate(0,O+X*.85,0)]);return tt.computeVertexNormals(),tt},m=O=>ge(Array.from({length:9},(X,tt)=>{let B=tt*2.4,rt=tt?.35+Re(O,tt)*.6:0,mt=(1.7-rt)*(.8+Re(O,tt,2));return Pt(g(mt,.13+Re(O,tt,3)*.17),Math.cos(B)*rt,-.15,Math.sin(B)*rt,Math.sin(B)*rt*.75,0,-Math.cos(B)*rt*.75)})),v=(O,X)=>{let tt=new Tn({color:O,emissive:X,emissiveIntensity:.55,roughness:.12,metalness:0,clearcoat:1,flatShading:!0,iridescence:.7,iridescenceIOR:1.6});return tt.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position.y;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <emissivemap_fragment>","float fz=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.); totalEmissiveRadiance*=(.25+fz*2.4)+smoothstep(1.2,-.1,vH)*2.6;")},tt},w=[v("#2ab7d8","#12b9e6"),v("#6a5cff","#5a3cff"),v("#21d6a6","#10d69a")],S=[1,2,3,4].map(m),T=(O,X,tt,B,rt,mt)=>t(O,[[S[Math.floor(mt()*4)],w[Math.floor(mt()*3)]]],X,tt,B,rt,mt()*6);bn[1]=(O,X,tt,B,rt)=>{for(let mt=0;mt<7;mt++){let st=X+B()*tt,ht=-7-B()**1.2*17;T(O,st,rt(st,ht),ht,.2+B()*.5+-ht*.06,B)}if(B()<.6){let mt=X+B()*tt;T(O,mt,rt(mt,6.5)-.1,5.5+B()*2,.4+B()*.3,B)}},bn.far[1]=(O,X,tt,B,rt)=>{for(let mt=0;mt<9;mt++){let st=X+B()*tt,ht=-32-B()*60;T(O,st,rt(st,ht)-.5,ht,4+B()*8,B)}};let M=[1,2,3].map(O=>{let X=ay(O);return ki("#6b6488",.35,.55,{emissive:"#ffffff",emissiveMap:X,emissiveIntensity:2.6})}),x=(O,X)=>{let tt=br(O,40),B=tt.attributes.uv;for(let rt=0;rt<B.count;rt++)B.setXY(rt,B.getX(rt)*X,B.getY(rt));return tt},b=[[[x([[0,0],[1,0],[.95,3],[.82,6],[.6,8.4],[.32,9.6],[0,10]],3),M[0]],[ue([0,10,0],[0,12.4,0],.05,.015),r],[new Wt(.12,12,8).translate(0,12.4,0),Se("#ff4466",8)]],[[x([[0,0],[.7,0],[.7,5.4],[1.25,6],[1.25,6.7],[.7,7.2],[.25,7.5],[0,7.5]],3),M[1]],[Pt(new we(1.32,.05,8,48),0,6.35,0,Math.PI/2),Se("#7fe9ff",4)]],[[x([[0,0],[1.4,0],[1.4,2.2],[1.05,2.2],[1.05,4.6],[.7,4.6],[.7,7.4],[0,7.4]],4),M[2]],[Pt(new we(.72,.045,8,48),0,7.4,0,Math.PI/2),Se("#ff7ccb",4)]]],P=new Tn({color:"#9fd8ff",transparent:!0,opacity:.2,roughness:.03,metalness:0,clearcoat:1,depthWrite:!1}),A=[];for(let O=0;O<26;O++){let X=O*2.4,tt=Math.sqrt(O/26)*.82;A.push(new Wt(.07+Re(O,3)*.1,10,8).translate(Math.cos(X)*tt,.12,Math.sin(X)*tt))}let U=[0,1,2,3].map(O=>Pt(new we(1.005,.012,6,40,Math.PI),0,0,0,0,O*Math.PI/4)),z=[[new Wt(1,48,24,0,Math.PI*2,0,Math.PI/2),P],[new Ae(1.05,1.12,.16,48).translate(0,0,0),e],[ge(U),r],[ge(A),ki("#3f9a55",.8,0,{emissive:"#2a8a48",emissiveIntensity:.35})],[Pt(new we(1.06,.018,6,64),0,.09,0,Math.PI/2),Se("#ffd28a",4)]];bn[2]=(O,X,tt,B,rt)=>{if(B()<.6){let mt=X+B()*tt,st=-13-B()*8,ht=2.4+B()*1.6;t(O,z,mt,rt(mt,st),st,ht,B()*6),o(O,mt,rt(mt,st),st,ht*1.35)}for(let mt=0;mt<2;mt++){let st=X+B()*tt,ht=-5;t(O,C,st,rt(st,ht),ht,1),o(O,st,rt(st,ht),ht,.4)}};let C=[[ge([ue([0,0,0],[0,1.9,0],.045,.03),Pt(new Ae(.13,.17,.1,16),0,.05,0)]),n],[new Wt(.12,16,12).translate(0,1.98,0),Se("#ffd9a0",7)]];bn.far[2]=(O,X,tt,B,rt)=>{for(let mt=0;mt<13;mt++){let st=X+B()*tt,ht=-34-B()*42,Bt=1.5+B()*2.1;t(O,b[Math.floor(B()*3)],st,Math.min(rt(st,ht),3)-1,ht,Bt,B()*6,0,!1)}for(let mt=0;mt<2;mt++){let st=X+B()*tt,ht=-30-B()*12;t(O,z,st,rt(st,ht)-.4,ht,5+B()*4,0,0,!1)}};let D=ls(ki("#3b2c30",.95),1.4,.5),k=[[ii([[1.9,-.2],[1.3,.55],[.8,1.5],[.52,2.2],[.4,2.25],[.3,1.9],[.02,1.6]],28),D],[new Ae(.38,.3,.05,24).translate(0,1.95,0),Se("#ff5a14",9)]];{let O=k[0][0].attributes.position;for(let X=0;X<O.count;X++){let tt=O.getX(X),B=O.getY(X),rt=O.getZ(X),mt=Math.atan2(rt,tt),st=1+.13*Math.sin(mt*5+B*2)+.08*Math.sin(mt*11-B*4);O.setXYZ(X,tt*st,B,rt*st)}k[0][0].computeVertexNormals()}let Y=[[Pt(zi([[0,0,.55,.55,2],[1.2,.12,.4,.42,2],[2.4,.5,.2,.2,2],[3.2,.95,.01,.01,2]],24,14),0,0,0,0,0,Math.PI/2),ls(ki("#352830",.45,.2),1,.6)]];bn[3]=(O,X,tt,B,rt)=>{if(B()<.8){let mt=X+B()*tt,st=-8-B()*12,ht=.9+B()*.9,Bt=rt(mt,st)-.2;t(O,k,mt,Bt,st,ht,B()*6),Er.push([mt,Bt+2.2*ht,st,ht]),Er.length>24&&Er.shift()}for(let mt=0;mt<3;mt++){let st=X+B()*tt,ht=-7.5-B()*14;t(O,Y,st,rt(st,ht)-.3,ht,.5+B()*.9,B()*6)}},bn.far[3]=(O,X,tt,B,rt)=>{for(let mt=0;mt<3;mt++){let st=X+B()*tt,ht=-40-B()*50;t(O,k,st,rt(st,ht)-2,ht,4+B()*5,B()*6,0,!1)}};let V=O=>{let X=Array.from({length:6},(ht,Bt)=>new I(Math.sin(Bt*.8+O)*.12*Bt,Bt*.55,Math.cos(Bt*.9+O*2)*.12*Bt));X.push(X[5].clone().add(new I(Math.cos(O)*.5,.1,Math.sin(O)*.4)),X[5].clone().add(new I(Math.cos(O)*.75,-.3,Math.sin(O)*.6)));let tt=new ma(new Ni(X),48,.12,12),B=tt.attributes.position,rt=tt.attributes.uv,mt=new Ni(X),st=new I;for(let ht=0;ht<B.count;ht++){let Bt=rt.getX(ht);mt.getPointAt(Bt,st);let K=1.7-1.3*Bt;B.setXYZ(ht,st.x+(B.getX(ht)-st.x)*K,st.y+(B.getY(ht)-st.y)*K,st.z+(B.getZ(ht)-st.z)*K)}return tt.computeVertexNormals(),[tt,X[7]]},nt=ls(new Tn({color:"#2c5a66",roughness:.4,sheen:1,sheenColor:"#7dffd0",sheenRoughness:.4,clearcoat:.5}),.7,.75),Z=[Se("#7dff9e",5),Se("#ff7af0",5),Se("#6fd8ff",5)],it=["#7dff9e","#ff7af0","#6fd8ff"].map(O=>Vn(O,1.3,1.6,.12)),pt=[1,2.3,4].map((O,X)=>{let[tt,B]=V(O);return[[tt,nt],[new Wt(.15,18,14).translate(...B),Z[X]],[new Wt(.34,24,18).translate(...B),it[X]]]}),It=ii([[.02,1.62],[.6,1.5],[1.05,1.15],[1.15,.92],[.95,.95],[.4,1.12],[.12,1.1]],40),qt=O=>[[ge([ue([0,-.2,0],[0,1.2,0],.2,.12,16)]),nt],[It,new Tn({color:["#b04cff","#ff4f9a","#2ec4b6"][O],roughness:.25,clearcoat:1,emissive:["#7a1cff","#ff2a7a","#12b9a6"][O],emissiveIntensity:.4})],[Pt(new we(.72,.05,10,40),0,1.04,0,Math.PI/2),Z[(O+1)%3]]],$=[0,1,2].map(qt);bn[4]=(O,X,tt,B,rt)=>{for(let mt=0;mt<8;mt++){let st=X+B()*tt,ht=-7-B()*16;t(O,B()<.5?pt[Math.floor(B()*3)]:$[Math.floor(B()*3)],st,rt(st,ht),ht,.5+B()*.8-ht*.03,B()*6),o(O,st,rt(st,ht),ht,.6-ht*.02)}},bn.far[4]=(O,X,tt,B,rt)=>{for(let mt=0;mt<10;mt++){let st=X+B()*tt,ht=-32-B()*50;t(O,B()<.6?$[Math.floor(B()*3)]:pt[Math.floor(B()*3)],st,rt(st,ht)-1,ht,4+B()*7,B()*6,0,!1)}}}var qn=[],Rn=i=>.42*Math.sin(i*.045)+.2*Math.sin(i*.113+1.3)+.045*Math.sin(i*.7),fc=new Map;function oy(i,t,e,n){let s=(i+5e3)*8192+(t+4e3)+(n<1?1e9:0),r=fc.get(s);if(r!==void 0)return r;fc.size>6e4&&fc.clear();let a=(.7+Re(i,t,6)**2*3.6)*n,o=(i+.2+Re(i,t,7)*.6)*e,l=(t+.2+Re(i,t,8)*.6)*e;return r=Re(i,t,5+e|0)>.62||Math.abs(l)<a*1.35+2.9?null:{r:a,cx:o,cz:l},fc.set(s,r),r}function ly(i,t){let e=0;for(let[n,s]of[[8.5,1],[3.1,.34]]){if(s<1&&t<-28)continue;let r=Math.floor(i/n),a=Math.floor(t/n);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=oy(o,l,n,s);if(!c)continue;let h=i-c.cx,u=t-c.cz,f=c.r*1.7,d=h*h+u*u;if(d>f*f)continue;let p=Math.sqrt(d)/c.r;e+=(p<1?(p*p-1)*.42:0)*c.r*.75+Math.exp(-(((p-1.04)/.2)**2))*.17*c.r}}return e}function cy(i,t){let e=0;for(let n of qn){let s=(i-n.x)/n.r;if(Math.abs(s)>1.8)continue;let r=Math.hypot(s,(t-n.z)/Math.max(2.1,n.r*.95))*(1+.07*os(i*1.7+9,t*1.7)),a=Math.min(1.9,n.r*.85)*(n.k??1);r<1.7&&(e+=(r<1?-(1-r**3)*a:0)+Math.exp(-(((r-1.06)/.16)**2))*.17*(n.k??1))}return e}function Un(i,t){let e=Math.abs(t),n=vu(2.4,8,e),s=Rn(i)*(1-n*.5)+yu(i*.33,t*.33,4)*en(.12,.85,n);if(t<0){let r=Math.max(0,-t-4);s+=(yu(i*.045+40,t*.045,3)+.16)*Math.min(1,r/26)*7.5+r*.02,t<-40&&(s+=Mu(i*.017,t*.017,4)*vu(-40,-110,t)*22)}else s-=Math.max(0,t-3.2)*.2;return s+ly(i,t)+(e<6?cy(i,t):0)}var mc=[];for(let i=52;i>11;i-=2)mc.push(i);for(let i=11;i>-27;)mc.push(i),i-=i>4.5?.34:i>-5?.21:.21+(-5-i)*.03;mc.push(-27);var Mp=[];for(let i=0;i<=60;i++)Mp.push(en(-25.5,-150,(i/60)**1.35));var cs={w:24,cols:104,zs:mc,drop:0},za={w:72,cols:60,zs:Mp,drop:.25},dc=class{constructor(t,e){this.s=t;let n=t.cols+1,s=t.zs.length,r=this.geo=new Le;this.pos=new Float32Array(n*s*3),this.nor=new Float32Array(n*s*3),r.setAttribute("position",new Ze(this.pos,3)),r.setAttribute("normal",new Ze(this.nor,3));let a=[];for(let c=0;c<s-1;c++)for(let h=0;h<t.cols;h++){let u=c*n+h,f=u+n;a.push(u,u+1,f,u+1,f+1,f)}let o=t.zs[0],l=t.zs.at(-1);r.boundingSphere=new mi(new I(t.w/2,0,(o+l)/2),Math.hypot(t.w/2,(o-l)/2,40)),r.setIndex(a),this.mesh=new he(r,e),this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.key=null,this.props=new Qt}row(t,e=-1e9,n=1e9){let{w:s,cols:r,zs:a,drop:o}=this.s,l=r+1,c=s/r,h=a[t],u=this.key*s,f=Math.max(0,Math.floor((e-u)/c)),d=Math.min(r,Math.ceil((n-u)/c)),p=this.H??=new Float32Array(a.length*(r+3));for(let _=f-1;_<=d+1;_++){let g=Un(u+_*c,h)-o;if(p[t*(r+3)+_+1]=g,_<0||_>r)continue;let m=(t*l+_)*3;this.pos[m]=_*c,this.pos[m+1]=g,this.pos[m+2]=h}}normals(){let{w:t,cols:e,zs:n}=this.s,s=e+1,r=e+3,a=t/e,o=this.H,l=n.length-1;for(let c=0;c<=l;c++){let h=Math.max(0,c-1),u=Math.min(l,c+1),f=n[u]-n[h];for(let d=0;d<s;d++){let p=(o[c*r+d+2]-o[c*r+d])/(2*a),_=(o[u*r+d+1]-o[h*r+d+1])/f,g=1/Math.hypot(p,1,_),m=(c*s+d)*3;this.nor[m]=-p*g,this.nor[m+1]=g,this.nor[m+2]=-_*g}}}*build(t,e){this.key=t,this.mesh.visible=!1;for(let n=0;n<this.s.zs.length;n++)this.row(n),yield;this.commit(),this.mesh.position.x=t*this.s.w,this.mesh.visible=!0,e?.(this)}commit(){this.normals(),this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0}patch(t,e){if(!(this.key===null||t+e<this.key*this.s.w||t-e>(this.key+1)*this.s.w)){for(let n=0;n<this.s.zs.length;n++)Math.abs(this.s.zs[n])<7&&this.row(n,t-e,t+e);this.commit()}}};function hs(i,t=12){let e=new fa(1,t);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=dp(e,1e-4);let n=e.attributes.position,s=new I,r=Array.from({length:7},(a,o)=>new I(Re(i,o,1)-.5,Re(i,o,2)-.4,Re(i,o,3)-.5).normalize());for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);let o=i*13.7,l=1+.26*lc(s.x*1.3+o,s.y*1.3,s.z*1.3)+.1*lc(s.x*3.1,s.y*3.1+o,s.z*3.1)+.035*lc(s.x*8,s.y*8,s.z*8+o);for(let c of r){let h=s.dot(c)*l;h>.74&&(l*=en(1,.74/h,.8))}s.multiplyScalar(l),s.y*=.86,n.setXYZ(a,s.x,s.y,s.z)}return e.computeVertexNormals(),e}function hy(){let i=new ze({side:on,depthWrite:!1,uniforms:{top:{value:new Tt},mid:{value:new Tt},hor:{value:new Tt},neb:{value:new Tt},sunC:{value:new Tt},sun:{value:new I},t:An.time,disc:{value:1}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,hor,neb,sunC,sun; uniform float t,disc;
      float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float f(vec3 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+3.1; a*=.5; } return s; }
      vec3 star(vec3 v,float sc,float th){ vec3 p=v*sc,i=floor(p); float r=h(i+7.); if(r<th) return vec3(0.); vec3 o=vec3(h(i),h(i+3.),h(i+5.))*.6+.2; float l=length(fract(p)-o), b=fract(r*917.); 
        float tw=.75+.25*sin(t*(1.+b*3.)+b*40.); return mix(vec3(1.,.78,.6),vec3(.65,.8,1.),b)*exp(-l*l*140.)*(1.+b*b*b*9.)*tw; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.);
        vec3 c=mix(hor,mid,smoothstep(0.,.24,y)); c=mix(c,top,smoothstep(.12,.62,y)); c*=mix(.62,1.,smoothstep(.0,.06,y));
        vec3 q=v*2.6+vec3(0.,t*.002,0.); float a=f(q+f(q*1.7)*1.4), b=f(q*2.3+8.); float band=exp(-pow(dot(v,normalize(vec3(.35,.8,.5)))*2.6-.35,2.)*2.2);
        c+=neb*pow(a,2.6)*2.1*band*smoothstep(.03,.4,y); c+=mix(neb.brg,hor,.5)*pow(b,4.)*1.3*band*smoothstep(.05,.5,y);
        float st=smoothstep(.02,.3,y); c+=(star(v,90.,.93)+star(v,190.,.94)*.55+star(v,34.,.975)*2.2)*st*(.45+band*1.1);
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,8.)*.12+pow(s,70.)*.22+pow(s,700.)*.5)+sunC*disc*smoothstep(.99975,.99988,s)*30.;
        gl_FragColor=vec4(c,1.); }`}),t=new he(new Wt(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function uy(){let i=new Qt,t={sun:{value:new I},t:An.time},e=new he(new Wt(1,96,64),new ze({uniforms:t,fog:!1,vertexShader:"varying vec3 p,n,e; void main(){ p=position; vec4 w=modelMatrix*vec4(position,1.); n=normalize(mat3(modelMatrix)*normal); e=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 p,n,e; uniform vec3 sun; uniform float t;
      float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float N(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float f(vec3 p){ float a=.5,s=0.; for(int i=0;i<7;i++){ s+=a*N(p); p=p*2.05+1.7; a*=.52; } return s; }
      void main(){ float a=t*.012; vec3 q=vec3(p.x*cos(a)-p.z*sin(a),p.y,p.x*sin(a)+p.z*cos(a)); vec3 nn=normalize(n), ee=normalize(e);
        float c=f(q*1.7+4.), land=smoothstep(.52,.55,c), lat=abs(q.y); 
        vec3 sea=mix(vec3(.006,.035,.12),vec3(.02,.17,.27),smoothstep(.40,.53,c)); vec3 l=mix(vec3(.05,.15,.045),vec3(.30,.22,.10),smoothstep(.54,.68,c+.1*N(q*9.))); 
        l=mix(l,vec3(.8,.85,.9),smoothstep(.72,.86,lat+.15*N(q*5.))); vec3 col=mix(sea,l,land);
        vec3 w=q*2.4; w+=.55*vec3(f(w*1.4+t*.004),f(w*1.4+9.),f(w*1.4+4.)); float cl=smoothstep(.50,.78,f(w*1.25+2.)); 
        vec3 L=normalize(sun+vec3(.0,.35,1.15)); float d=dot(nn,L), day=smoothstep(-.12,.5,d); 
        col=mix(col,vec3(.93),cl*.92); vec3 r=reflect(-L,nn); float sp=pow(max(dot(r,ee),0.),30.)*(1.-land)*(1.-cl);
        vec3 o=col*(day*1.55+.012)+sp*vec3(1.,.85,.6)*.9; o+=vec3(1.,.62,.25)*land*(1.-cl)*smoothstep(.55,.9,N(q*30.)*.5+N(q*90.)*.5)*(1.-smoothstep(-.15,.1,d))*1.3;
        float fr=pow(1.-max(dot(nn,ee),0.),2.6); o+=vec3(.22,.55,1.)*fr*(.12+day*1.7); gl_FragColor=vec4(o,1.); }`})),n=new he(new wn(3.4,3.4),new ze({transparent:!0,depthWrite:!1,blending:Ui,fog:!1,vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ float r=length(u)*1.7; float g=r<1.?0.:exp(-(r-1.)*8.)*smoothstep(1.7,1.1,r); g*=.45+.55*smoothstep(-1.,1.,(u.y)); gl_FragColor=vec4(vec3(.16,.42,1.)*g*.95,1.); }"}));return i.add(e,n),i.userData={u:t,halo:n},i}var pc=class{constructor(t){this.scene=t,this.ground=Sr({world:!0,scale:.15,bump:2.3}),this.rockMat=Sr({scale:.55,bump:1.7,color:"#a79aa3"}),this.moundMat=Sr({scale:.4,bump:1.8}),this.rim=new Tt,this.laneMat=Sr({scale:.55,bump:1.7,rim:this.rim}),this.near=Array.from({length:8},()=>new dc(cs,this.ground)),this.far=Array.from({length:6},()=>new dc(za,this.ground)),[...this.near,...this.far].forEach(e=>t.add(e.mesh,e.props)),this.rocks=[1,2,3,4].map(e=>hs(e,7)),this.pebbles=[1,2,3,4].map(e=>hs(e,2)),this.bigRocks=[5,6,7].map(e=>hs(e,14)),this.queue=[],this.sky=hy(),this.earth=uy(),t.add(this.sky,this.earth),this.mountains=[[-175,26,.03,1],[-240,42,.024,2],[-330,66,.016,3]].map(([e,n,s,r])=>this.range(e,n,s,r)),yp(this)}range(t,e,n,s){let l=new wn(640,1,420,26),c=l.attributes.position;for(let f=0;f<c.count;f++){let d=c.getX(f),p=c.getY(f)+.5,_=(d+640/2)/640*Math.PI*2,g=640/(Math.PI*2),m=Mu(Math.cos(_)*g*n+s*30,Math.sin(_)*g*n+p*.9,6);c.setXYZ(f,d,-9+p*e*(.22+m*1.35),-p*34+m*10)}l.computeVertexNormals();let h=Sr({world:!0,scale:.02,bump:2.2}),u=new Qt;u.position.z=t;for(let f of[0,1]){let d=new he(l,h);d.position.x=f*640,d.frustumCulled=!1,u.add(d)}return this.scene.add(u),{grp:u,m:h,W:640,z:t}}reset(t,e=[]){for(this.near.forEach(n=>{if(n.mesh.visible)for(let s of e)n.patch(s.x,s.r*1.9)}),this.update(t);this.queue.length;)this.pump(50)}want(t,e,n,s,r,a){let o=Math.floor((n-s)/e.w),l=o+t.length-1;for(let c=o;c<=Math.min(l,Math.floor((n+r)/e.w));c++){if(t.some(u=>u.key===c))continue;let h=t.find(u=>u.key===null||u.key<o||u.key>l);h&&(h.props.clear(),h.key=c,h.mesh.visible=!1,this.queue.push(h.build(c,a)))}}pump(t=2.2){let e=performance.now();for(;this.queue.length&&performance.now()-e<t;)this.queue[0].next().done&&this.queue.shift()}update(t){let e=qn.filter(n=>Math.abs(n.x-t)<50);An.holes.value.forEach((n,s)=>e[s]?n.set(e[s].x,e[s].r):n.set(1e6,1)),this.want(this.near,cs,t,48,120,n=>this.dress(n)),this.want(this.far,za,t,150,230,n=>this.dressFar(n)),this.pump();for(let n of this.mountains)n.grp.position.x=Math.floor((t-n.W*.5)/n.W+.5)*n.W}addHole(t,e){let n={x:t,r:e,z:0,k:1};return qn.push(n),this.near.forEach(s=>s.key!==null&&s.mesh.visible&&s.patch(t,e*1.9)),n}dress(t){let e=as(t.key*7+3),n=t.props,s=t.key*cs.w,r=new me,a=new an,o=new Mn;this.rocks.forEach((c,h)=>{let f=[],d=[];for(let p=0;p<34;p++){let _=s+e()*cs.w,g=e()<.25,m=g?3+e()*6:-3-e()**1.5*22,v=(.05+e()**5*.8)*(g?.55:1);p>24&&(m=(e()-.5)*5.4,v=.025+e()*.05),r.compose(new I(_,Un(_,m)+v*.25,m),a.setFromEuler(o.set(e()*6,e()*6,e()*6)),new I(v,v*(.7+e()*.5),v)),(v<.08?d:f).push(r.clone())}for(let[p,_]of[[c,f],[this.pebbles[h],d]])if(_.length){let g=new Di(p,this.rockMat,_.length);g.castShadow=g.receiveShadow=!0,_.forEach((m,v)=>g.setMatrixAt(v,m)),n.add(g)}});let l=Fa(s+cs.w/2);for(let c=0;c<2;c++)if(e()<.75){let h=new he(this.bigRocks[Math.floor(e()*3)],this.rockMat),u=s+e()*cs.w,f=-8-e()*16,d=.7+e()*1.7;h.position.set(u,Un(u,f)+d*.3,f),h.rotation.set(e(),e()*6,e()),h.scale.setScalar(d),h.castShadow=h.receiveShadow=!0,n.add(h)}if(e()<.55){let c=new he(this.bigRocks[Math.floor(e()*3)],this.rockMat),h=s+e()*cs.w,u=.55+e()*.6;c.position.set(h,Un(h,9)-.15,8.4+e()),c.rotation.y=e()*6,c.scale.setScalar(u),n.add(c)}bn[l]?.(n,s,cs.w,e,Un)}dressFar(t){let e=as(t.key*31+9),n=t.key*za.w;bn.far[Fa(n+za.w/2)]?.(t.props,n,za.w,e,(s,r)=>Un(s,r)-.25)}apply(t,e){let n=this.sky.material.uniforms;n.top.value.copy(t.top),n.mid.value.copy(t.mid),n.hor.value.copy(t.hor),n.neb.value.copy(t.neb),n.sunC.value.copy(t.sunCol),n.sun.value.copy(t.sun),this.ground.color.copy(t.ground),this.moundMat.color.copy(t.ground).multiplyScalar(.95),this.rockMat.color.copy(t.ground).multiplyScalar(.92),this.laneMat.color.copy(t.ground).lerp(new Tt("#ffffff"),.35),this.rim.copy(t.accent),this.mountains.forEach((a,o)=>a.m.color.copy(t.ground).lerp(t.mid,.25+o*.1)),An.lava.value=t.lava;let s=this.earth;s.position.copy(e.position).addScaledVector(t.earth,560),s.scale.setScalar(t.earthR),s.userData.u.sun.value.copy(t.sun),s.userData.halo.quaternion.copy(e.quaternion)}};var Si=(i,t={})=>new Tn({color:i,roughness:.38,metalness:.08,clearcoat:1,clearcoatRoughness:.05,...t}),si=(i,t=.5,e=0,n={})=>new Hn({color:i,roughness:t,metalness:e,...n}),gc={};function wr(){return gc.pink||Object.assign(gc,{pink:Si("#f0386b"),cream:Si("#fff0dc",{roughness:.45}),sun:Si("#f2a01c",{roughness:.5,clearcoat:.45,clearcoatRoughness:.25}),steel:si("#a9aeb8",.42,.75),teal:Si("#12a9a6"),dark:si("#23242e",.45,.7),chrome:si("#dfe4ee",.12,1),gold:si("#ffb84a",.22,1),rubber:si("#4a4955",.78),glass:new Tn({color:"#cfeeff",transparent:!0,opacity:.17,roughness:.02,clearcoat:1,depthWrite:!1,envMapIntensity:2.2}),skin:si("#f2b08a",.55),eye:Si("#ffffff",{roughness:.2}),iris:si("#2f7fd8",.2),pupil:si("#0a0a12",.1),suit:si("#f7f2ea",.7),alien:Si("#7be06a",{roughness:.45,sheen:1,sheenColor:new Tt("#d0ff9a")})}),gc}function ka(i,t,e,n,s,r){let a=wr(),o=new Qt;o.position.set(n,s,r),e.add(o),Fe(new Wt(i,24,18),a.eye,o,!1);let l=new Qt;return o.add(l),Fe(Pt(new Wt(i*.62,20,14),i*.47,0,0),t,l,!1),Fe(Pt(new Wt(i*.38,16,12),i*.76,0,0),a.pupil,l,!1),Fe(Pt(new Wt(i*.13,8,8),i*1,i*.3,i*.22),Se("#ffffff",1.6),l,!1),o.userData.look=l,o}var En=.7,xc=[-1.95,-.1,1.85],Ha=xc.map(i=>i*En),_c=.66;function fy(){let i=wr(),t=new Qt,e=[],n=Pt(ii([[.36,-.2],[.46,-.3],[.58,-.27],[.625,-.12],[.632,0],[.625,.12],[.58,.27],[.46,.3],[.36,.2]],56),0,0,0,Math.PI/2);for(let s=0;s<20;s++)for(let r of[-1,1])e.push(Pt(new Xn(.12,.075,.25,2,.028),0,0,0).rotateY(r*.45).translate(0,.635,r*.14).rotateZ((s+(r>0?.5:0))/20*Math.PI*2));Fe(ge([n,...e]),i.rubber,t);for(let s of[-1,1]){Fe(Pt(br([[0,.05],[.12,.06],[.2,.02],[.32,-.02],[.38,.06],[.42,.03],[.4,-.06]],48),0,0,s*.2,s*Math.PI/2),i.steel,t);let r=[];for(let a=0;a<6;a++){let o=a/6*Math.PI*2;r.push(Pt(new Ae(.052,.052,.03,16),Math.cos(o)*.25,Math.sin(o)*.25,s*.205,Math.PI/2))}Fe(ge(r),i.dark,t,!1),Fe(Pt(new Wt(.1,20,12),0,0,s*.235,0,0,0,[1,1,.55]),i.dark,t,!1),Fe(Pt(new we(.4,.018,8,48),0,0,s*.245),i.gold,t,!1)}return t}function bp(){let i=wr(),t=new Qt,e=new Qt;t.add(e);let n=(C,D,k=e,Y=!0)=>Fe(C,D,k,Y),s=(C,D,k,Y,V,nt,Z=0,it=.05)=>Pt(new Xn(C,D,k,3,it),Y,V,nt,0,0,Z);n(ge([s(5,.24,1.05,-.05,.94,0),s(4.3,.16,1.5,-.05,1.1,0),...[-1,1].flatMap(C=>[ue([-1.95,.75,C*.72],[-.9,1,C*.72],.085),ue([-.9,1,C*.72],[-.1,.75,C*.72],.085),ue([-.9,1,C*.72],[1.85,.78,C*.72],.07)])]),i.dark),n(zi([[-.72,1.55,.02,.02,7],[-.7,1.55,.86,.42,7],[.2,1.55,.9,.44,7],[1.2,1.5,.88,.38,6],[1.9,1.38,.8,.27,6],[2.42,1.25,.7,.17,5],[2.46,1.25,.02,.02,5]],64,56),i.sun),n(ge([s(1.75,.5,1.66,-1.62,1.42,0,0,.07)]),i.sun),n(ge([s(1.56,.08,1.42,-1.62,1.68,0),...[-1,1].map(C=>s(.5,.2,.05,-1.2,1.42,C*.84)),...[-1,1].map(C=>s(.5,.2,.05,-2,1.42,C*.84))]),i.dark),n(ge([-1,1].flatMap(C=>[s(.018,.62,.02,-.28,1.55,C*.9,0,.005),s(.018,.56,.02,.72,1.52,C*.905,0,.005),s(1,.018,.02,.22,1.3,C*.9,0,.005),s(.2,.05,.06,.5,1.62,C*.92,0,.015),s(.6,.03,.42,1.55,1.745,C*.38,-.15,.01)])),i.dark,e,!1);for(let C of xc)for(let D of[-1,1])n(Pt(new we(.79,.055,10,28,Math.PI*.62),C,.72,D*1.12,0,0,Math.PI*.19,[1,1,4.6]),i.teal);n(ge([-1,1].flatMap(C=>[ue([2.5,.75,C*.3],[2.66,1.4,C*.3],.035),ue([2.4,.95,C*.3],[2.6,1.05,C*.3],.03)]).concat([ue([2.54,.9,-.8],[2.54,.9,.8],.06),ue([2.64,1.36,-.55],[2.64,1.36,.55],.035)])),i.steel);let r=.5,a=1.92,o=new Qt;o.position.set(r,a,0),e.add(o),n(Pt(new we(.78,.085,16,56),0,0,0,Math.PI/2,0,0,[1.12,1,1]),i.cream,o),n(Pt(new Ae(.76,.6,.22,40),0,-.1,0,0,0,0,[1.12,1,1]),i.dark,o);let l=n(Pt(new Wt(.79,56,32,0,Math.PI*2,0,Math.PI/2),0,0,0,0,0,0,[1.12,1.18,1]),i.glass,o,!1);l.renderOrder=5;let c=n(Pt(new Wt(.795,48,28,0,Math.PI*2,0,Math.PI/2),0,0,0,0,0,0,[1.12,1.18,1]),Vn("#a8e4ff",.5,3,0),o,!1);c.renderOrder=6,n(ge([-.62,.55].map(C=>Pt(new we(.86,.042,10,40,Math.PI),C,-.06,0,0,Math.PI/2,0,[1,1.12,1])).concat([-1,1].flatMap(C=>[ue([-.62,.72,C*.5],[.55,.72,C*.5],.036),ue([.55,.72,C*.5],[1.12,0,C*.72],.036)]))),i.dark,o),n(s(.1,.13,.9,.6,.98,0),i.dark,o),n(ge([-.3,-.1,.1,.3].map(C=>s(.03,.08,.14,.66,.98,C,0,.012))),Se("#fff0cc",3),o,!1);let h=new Qt;h.position.set(-.08,-.02,0),o.add(h),n(Pt(new Wt(.36,28,20),0,-.02,0,0,0,0,[.95,.85,1.1]),i.suit,h);let u=new Qt;u.position.set(.02,.43,0),h.add(u),n(new Wt(.27,32,24),i.skin,u),n(Pt(new Wt(.292,32,20,0,Math.PI*2,0,Math.PI*.5),-.03,.035,0,0,0,.5),i.teal,u),n(Pt(new we(.29,.03,8,40),0,0,0,Math.PI/2,0,0).rotateZ(.5).translate(-.03,.035,0),i.dark,u);for(let C of[-1,1])n(Pt(new Ae(.1,.1,.07,24),-.05,0,C*.27,Math.PI/2),i.teal,u);let f=[-1,1].map(C=>ka(.07,i.iris,u,.215,.03,C*.09)),d=[-1,1].map(C=>{let D=n(Pt(new xi(.017,.09,4,8),0,0,0,Math.PI/2),si("#6b3a22",.8),u,!1);return D.position.set(.265,.15,C*.1),D});n(Pt(new Wt(.045,14,10),.285,-.045,0),i.skin,u,!1);let p=n(Pt(new we(.09,.017,8,20,Math.PI),0,0,0,0,Math.PI/2,Math.PI),si("#7a2b2b",.6),u,!1);p.position.set(.245,-.1,0),u.rotation.y=-.45;for(let C of[-1,1])n(new xi(.075,.3,6,12).rotateZ(1.1).translate(.28,.1,C*.3),i.suit,h);n(Pt(new we(.17,.025,10,32),.45,.13,0,0,Math.PI/2-.35,0),i.dark,h);let _=new ns("#ffd9b0",.55,3,1.6);_.position.set(.62,.62,.55),o.add(_);let g=[-1,1].map(C=>{let D=new Qt;D.position.set(2.34,1.3,C*.47),D.rotation.y=-C*.12,e.add(D),n(s(.2,.3,.36,0,0,0,0,.05),i.dark,D),n(s(.06,.36,.42,.06,0,0,0,.03),i.steel,D);let k=n(s(.05,.2,.27,.1,0,0,0,.03),Se("#ffeec4",3),D,!1),Y=n(Pt(new Ae(.17,1.5,7,32,1,!0).translate(0,-3.5,0),.2,0,0,0,0,Math.PI/2-.05),uc("#ffe2a8",.16),D,!1);return{g:D,l:k,bm:Y}});n(ge([Pt(new Ae(.075,.1,.62,20),2.72,1.1,0,0,0,-Math.PI/2),Pt(new Ae(.12,.12,.16,20),3.02,1.1,0,0,0,-Math.PI/2)]),i.dark),n(Pt(new we(.115,.025,8,28),3.1,1.1,0,0,Math.PI/2),Se("#59f3ff",5),e,!1);let m=new Qt;m.position.set(-.98,1.86,0),e.add(m),n(ii([[.02,.3],[.24,.26],[.38,.1],[.42,-.04]],40),i.teal,m),n(Pt(new we(.41,.05,12,40),0,0,0,Math.PI/2),i.chrome,m),n(ge([-1,1].flatMap(C=>[ue([0,.2,C*.13],[.05,.86,C*.13],.055,.05,16),ue([.045,.78,C*.13],[.055,.94,C*.13],.08,.08,16)])),i.dark,m);for(let C of[-1,1])n(Pt(new we(.075,.018,8,24),.057,.95,C*.13,Math.PI/2),Se("#59f3ff",5),m,!1);for(let C of[-1,1])n(Pt(ii([[.12,0],[.16,.16],[.25,.34],[.27,.36],[.22,.34],[.1,.05]],32),-2.42,1.36,C*.42,0,0,Math.PI/2),i.steel);n(ge([-1,1].flatMap(C=>[[-2.35,0],[-1.45,0]].map(([D])=>ue([D,1.7,C*.62],[D+(D<-2?.12:-.12),2.75,C*.5],.038)).concat([ue([-2.23,2.75,C*.5],[-1.57,2.75,C*.5],.038)])).concat([ue([-2.23,2.75,-.5],[-2.23,2.75,.5],.038),ue([-1.57,2.75,-.5],[-1.57,2.75,.5],.038)])),i.dark),n(ge([-1,1].map(C=>Pt(new xi(.13,.42,6,18),-.62,1.86,C*.72,0,0,0))),i.gold);let v=new Qt;v.position.set(-1.9,2.25,0),e.add(v);let w=new Rs;for(let C=0;C<10;C++){let D=C/10*Math.PI*2+Math.PI/2,k=C%2?.16:.32;w[C?"lineTo":"moveTo"](Math.cos(D)*k,Math.sin(D)*k)}n(new cr(w,{depth:.14,bevelThickness:.07,bevelSize:.07,bevelSegments:6}).translate(0,0,-.07),Si("#ffd76a",{emissive:"#ff9d1f",emissiveIntensity:1.1}),v),n(new Wt(.47,32,20),Vn("#ffcf70",.7,2.6,.02),v,!1);let S=new ns("#ffb84a",2.6,5,1.7);v.add(S),n(ii([[.02,.06],[.3,.08],[.46,.2],[.5,.2],[.42,0],[.3,-.16]],40).translate(-1.9,1.76,0),i.teal);let T=[-1,1].map(C=>{let D=n(Pt(new Ts(.2,1,24,1,!0).translate(0,.5,0),0,0,0,0,0,Math.PI/2),uc("#58b8ff",6,!0),e,!1);return D.position.set(-2.76,1.36,C*.42),D.scale.setScalar(.01),D}),M=xc.flatMap(C=>[-1,1].map(D=>{let k=n(new Ts(.2,1,20,1,!0).rotateX(Math.PI).translate(0,-.5,0),uc("#6fd2ff",6,!0),e,!1);return k.position.set(C+.9,.85,D*.5),k.scale.setScalar(.01),k})),x=new Qt;x.position.set(-2.4,1.7,-.7),e.add(x),n(ue([0,0,0],[0,1.25,0],.022,.012),i.chrome,x);let b=n(new Wt(.075,18,14).translate(0,1.28,0),Se("#ff4d6d",6),x,!1);{let C=new Rs;for(let D=0;D<10;D++){let k=D/10*Math.PI*2+Math.PI/2,Y=D%2?.1:.21;C[D?"lineTo":"moveTo"](Math.cos(k)*Y,Math.sin(k)*Y)}n(new cr(C,{depth:.03,bevelSize:.015,bevelThickness:.015}).translate(.22,1.6,.9),i.cream,e,!1)}let P=xc.flatMap(C=>[-1,1].map(D=>{let k=new Qt;k.position.set(C,_c,D*1.12),t.add(k);let Y=fy();k.add(Y);let V=n(ue([0,0,-D*.2],[0,.45,-D*.5],.075,.06),i.dark,k);return{p:k,w:Y,x:C,s:D,arm:V,y:0,vy:0}})),A=new va("#ffe6b8",90,26,.5,.7,1.6);return A.position.set(2.3,1.5,0),A.target.position.set(10,-.5,0),e.add(A,A.target),t.scale.setScalar(En),{show:C=>{t.traverse(D=>{D.isMesh&&(D.layers.mask=C?1:0)})},root:t,body:e,parcel:v,wheels:P,turret:m,turretY:m.position.y,parcelY:v.position.y,ant:x,tip:b,eyes:f,brows:d,mouth:p,head:u,pilot:h,lamps:g,jets:T,lifters:M,glass:l,spot:A}}function wu(i){let t=wr(),e=new Qt,n={scout:["#7a5cff","#59f3ff",.66],bomber:["#ff8a2a","#ffd23f",.84],dart:["#e8304f","#ff5a8a",.6],boss:["#3a2a66","#ff4fd8",2.5]}[i],s=Si(n[0],{metalness:.45,roughness:.28,iridescence:.5}),r=new Qt;e.add(r);let a=(d,p,_=r,g=!0)=>Fe(d,p,_,g);if(i==="dart"){a(zi([[-1.5,0,.02,.02,2],[-1.25,0,.3,.24,2.2],[-.2,0,.44,.32,2.2],[.9,.05,.36,.26,2.2],[1.25,.06,.02,.02,2]],40,32),s);for(let d of[-1,1])a(Pt(zi([[-.5,0,.02,.02,2],[-.4,0,.28,.05,2],[.5,0,.4,.05,2],[.7,0,.02,.02,2]],16,16),.45,0,d*.62,d*.35,d*.5,0),t.dark);a(Pt(zi([[0,0,.05,.02,2],[.5,.35,.05,.22,2],[1,.62,.02,.05,2]],14,14),.35,.15,0),t.dark),a(Pt(new Wt(.16,20,14),1.22,.06,0),Se(n[1],7),r,!1)}else{if(a(ii([[.02,.36],[.5,.34],[.95,.16],[1.38,0],[1.42,-.06],[1.3,-.12],[.8,-.3],[.35,-.4],[.02,-.41]],72),s),a(Pt(new we(1.4,.055,12,72),0,-.04,0,Math.PI/2),t.chrome),a(Pt(new we(.6,.07,12,48),0,.33,0,Math.PI/2),t.gold),a(Pt(new Wt(.36,28,16,0,Math.PI*2,0,Math.PI/2),0,-.36,0,Math.PI),Se(n[1],4),r,!1),a(Pt(new we(.44,.06,10,40),0,-.36,0,Math.PI/2),t.dark),i==="bomber")for(let d of[-1,1])a(Pt(new xi(.17,.5,8,18),0,-.32,d*.85,0,0,Math.PI/2),t.dark);if(i==="boss")for(let d=0;d<12;d++){let p=d/12*Math.PI*2;a(Pt(zi([[0,0,.09,.05,2.4],[.5,-.02,.07,.05,2.4],[.9,-.12,.02,.02,2]],12,12),Math.cos(p)*1.25,-.04,Math.sin(p)*1.25,0,-p,0),t.gold)}}let o=new Qt;i==="dart"?(o.position.set(-.3,.24,0),o.scale.setScalar(.62)):o.position.y=.34,r.add(o);let l=new Qt;l.position.y=.2,o.add(l),a(Pt(new Wt(.27,28,20),0,0,0,0,0,0,[.95,.9,1.05]),t.alien,l),a(Pt(new Wt(.2,20,14),0,-.2,0),t.alien,o);let c=i==="bomber"?[ka(.1,t.gold,l,-.2,.05,-.12),ka(.1,t.gold,l,-.2,.05,.12)]:[ka(.15,i==="dart"?t.pink:t.gold,l,-.17,.05,.04)];c.forEach(d=>d.userData.look.rotation.y=Math.PI);for(let d of[-1,1])a(ue([0,.2,d*.08],[.02,.42,d*.17],.018),t.alien,l,!1),a(new Wt(.045,12,10).translate(.02,.43,d*.17),Se(n[1],4),l,!1);l.rotation.y=.5;let h=a(new Wt(.58,40,22,0,Math.PI*2,0,Math.PI/2),t.glass,o,!1),u=a(new Wt(.585,32,18,0,Math.PI*2,0,Math.PI/2),Vn(n[1],.7,2.6,.02),o,!1);h.renderOrder=5,u.renderOrder=6;let f=i==="dart"?[]:Array.from({length:10},(d,p)=>{let _=p/10*Math.PI*2,g=a(new Wt(.075,12,10),Se(n[1],5),r,!1);return g.position.set(Math.cos(_)*1.12,.12,Math.sin(_)*1.12),g});return e.scale.setScalar(n[2]),{root:e,body:r,head:l,lights:f,eyes:c,color:n[1],hull:s}}var Sp,Eu;function Tu(i,t){let e=wr(),n=new Qt,s={root:n},r=(o,l,c=n,h=!0)=>Fe(o,l,c,h);Sp??=[11,12,13].map(o=>hs(o,18)),Eu??=[21,22,23].map(o=>hs(o,14));let a=o=>o[Math.floor(Math.random()*o.length)];if(i==="rock"||i==="bigrock"||i==="roller"){let o=i!=="rock",l=r(a(o?Sp:Eu),t),c={rock:.72,bigrock:1.22,roller:1.05}[i];if(l.scale.set(c,c,c),l.rotation.y=Math.random()*6,l.position.y=c*.62,s.spin=l,s.r=c,i!=="roller")for(let h=0;h<4;h++){let u=r(a(Eu),t),f=.12+Math.random()*.2;u.scale.setScalar(f),u.position.set((Math.random()-.5)*c*3,f*.4,.5+Math.random()*c),u.rotation.set(Math.random()*6,Math.random()*6,0)}}else if(i==="mine"){let o=new Qt;o.position.y=.42,n.add(o),r(new Wt(.42,36,26),Si("#3b3550",{metalness:.6}),o),r(new we(.43,.05,10,40).rotateX(Math.PI/2),e.gold,o);let l=[];for(let[c,h]of[[0,1],[.95,6]])for(let u=0;u<h;u++){let f=u/h*6.283;l.push(new Ts(.075,.26,14).translate(0,.5,0).rotateZ(c).rotateY(f))}r(ge(l),e.chrome,o),s.eye=r(Pt(new Wt(.12,18,14),0,.1,.36),Se("#ff2a4a",1),o,!1),s.spin2=o}else if(i==="tank"){let o=new Qt;n.add(o),r(zi([[-1.05,.72,.02,.02,2.4],[-.95,.72,.6,.26,2.8],[0,.78,.78,.36,2.8],[.9,.72,.6,.26,2.8],[1.05,.72,.02,.02,2.4]],40,36),Si("#7a3fd0",{metalness:.4}),o);for(let c of[-1,1]){r(Pt(new Xn(2.1,.56,.42,6,.27),0,.33,c*.68),e.rubber,o);let h=[];for(let u=-1;u<=1;u++)h.push(Pt(new Ae(.2,.2,.46,24),u*.62,.33,c*.68,Math.PI/2));r(ge(h),e.gold,o)}let l=new Qt;l.position.set(-.1,1.2,0),o.add(l),r(Pt(new Wt(.46,36,24),0,0,0,0,0,0,[1,.85,1]),e.alien,l),s.eye=ka(.24,e.pink,l,-.24,.1,.1),s.eye.userData.look.rotation.y=Math.PI-0,l.rotation.y=.35,r(ge([ue([-.3,-.12,0],[-1.05,-.05,0],.09,.08,18),ue([-1,-.055,0],[-1.18,-.04,0],.13,.13,18)]),e.dark,l),s.head=l}return s}function Ep(i,t){let e=wr(),n=new Qt,s=Se(t,1.9),r=4.3,a=new we(r,.2,18,72,Math.PI);Fe(a,e.cream,n),Fe(new we(r,.05,8,72,Math.PI).translate(0,0,.19),s,n,!1),Fe(new we(r-.19,.04,8,72,Math.PI),s,n,!1);for(let c of[-1,1])Fe(ii([[.02,.55],[.35,.5],[.5,.2],[.62,-.3]],36).translate(c*r,0,0),e.pink,n),Fe(new we(.47,.05,10,36).rotateX(Math.PI/2).translate(c*r,.24,0),e.chrome,n,!1);let o=new Qt;o.position.y=r+.55,n.add(o),Fe(Ba(i,.19).translate(0,-.35,0),s,o,!1),Fe(new Wt(1.15,40,28),Vn(t,.8,2.2,.05),o,!1);let l=Fe(new ws(r-.2,64,0,Math.PI),new ze({transparent:!0,depthWrite:!1,side:Je,blending:Ui,uniforms:{c:{value:new Tt(t)},a:{value:.35}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 c; uniform float a; void main(){ float r=length(p.xy)/4.1; float l=.5+.5*sin(p.y*22.); gl_FragColor=vec4(c*a*(pow(r,5.)*1.4+.05*l),1.); }"}),n,!1);return n.rotation.y=.62,n.userData={plate:o,film:l,gl:s},n}var Ga=[{id:"fire",name:"Firepower",levels:[["Twin cannon","Start every run with double bolts.",60],["Fan cannon","Start with diagonal shots too.",130],["Plasma","Start with big bolts that hit twice as hard.",240],["Star rockets","Start with homing rockets.",380],["Supernova","Start with everything, in every colour.",600]]},{id:"jump",name:"Jump",levels:[["Second hop","Jump again in mid-air.",90],["Glide","Hold jump to float down.",200],["Star stomp","A third hop, and landings smash nearby rocks.",400]]},{id:"boost",name:"Boost",levels:[["Hot start","Boost kicks in quicker and goes faster.",70],["Ram plate","Boost straight through rocks.",180],["Afterburner","Faster still, and tanks break too.",360]]},{id:"shield",name:"Star shield",levels:[["Star shield","Takes one hit. Every beacon recharges it.",150]]},{id:"magnet",name:"Dust magnet",levels:[["Dust magnet","Pulls in stardust from all around.",110]]},{id:"spare",name:"Spare rover",levels:[["Spare rover","One extra rover, next run only.",50]]}],vc=(i,t,e)=>Number.isFinite(i)?Math.min(e,Math.max(t,Math.floor(i))):t,yc=class{constructor(t){let e;try{e=JSON.parse(t)||{}}catch{e={}}this.dust=vc(e.dust,0,999999),this.night=vc(e.night,1,999),this.far=vc(e.far,0,99999),this.lv={};for(let n of Ga)this.lv[n.id]=vc(e.lv?.[n.id],0,n.levels.length)}toString(){let{dust:t,night:e,far:n,lv:s}=this;return JSON.stringify({dust:t,night:e,far:n,lv:s})}reach(t){this.far=Math.max(this.far,Math.floor(t))}won(){this.night++,this.far=0}earn(t){this.dust=Math.min(999999,this.dust+t)}next(t){let e=Ga.find(s=>s.id===t),n=e?.levels[this.lv[t]];return n&&{name:n[0],does:n[1],cost:n[2]}}buy(t){let e=this.next(t);return!e||this.dust<e.cost?!1:(this.dust-=e.cost,this.lv[t]++,!0)}goal(){let t=Ga.filter(e=>e.id!=="spare").map(e=>this.next(e.id)).filter(Boolean).sort((e,n)=>e.cost-n.cost)[0];return t?t.cost>this.dust?`${t.cost-this.dust} more stardust buys ${t.name}.`:`You can afford ${t.name}.`:"Every upgrade is yours."}};var Au=2600,jt=(i,t)=>i+Math.random()*(t-i),Mc=class{constructor(t){this.scene=t,this.i=0,this.p=Array.from({length:Au},()=>({life:0}));let e=this.geo=new ya;e.setAttribute("position",new Zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let n=(r,a)=>{let o=new Ki(new Float32Array(Au*a),a);return o.setUsage(jh),e.setAttribute(r,o),o};this.aPos=n("iPos",4),this.aCol=n("iCol",4),this.aFx=n("iFx",4),this.aVel=n("iVel",3),e.instanceCount=0,this.u={sun:{value:new I(0,1,0)},sunC:{value:new Tt},amb:{value:new Tt}};let s=new ze({transparent:!0,depthWrite:!1,uniforms:this.u,blending:dl,blendSrc:pl,blendDst:Ma,vertexShader:`attribute vec4 iPos,iCol,iFx; attribute vec3 iVel; varying vec2 u; varying vec4 c,f; varying mat2 rm; void main(){ u=position.xy; c=iCol; f=iFx; vec4 p=viewMatrix*vec4(iPos.xyz,1.); vec2 q=position.xy; 
        if(iFx.w>0.){ vec2 d=(viewMatrix*vec4(iVel,0.)).xy; float l=length(d); d=l>1e-3?d/l:vec2(1.,0.); q=d*q.x*(1.+iFx.w*l)+vec2(-d.y,d.x)*q.y; rm=mat2(1.); } else { float s=sin(iFx.x),k=cos(iFx.x); rm=mat2(k,s,-s,k); }
        p.xy+=q*iPos.w; gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec2 u; varying vec4 c,f; varying mat2 rm; uniform vec3 sun,sunC,amb;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 x){ vec2 i=floor(x),k=fract(x); k=k*k*(3.-2.*k); return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y); }
        void main(){ float r=length(u); if(r>1.) discard;
          if(f.w>0.){ float a=pow(1.-r,1.8); gl_FragColor=vec4(c.rgb*a*c.a*f.y,0.); return; } // spark
          vec2 q=rm*u*1.5+f.z*40.; float w=n(q*1.6)*.55+n(q*3.4)*.3+n(q*7.)*.15; float dens=smoothstep(1.,.1,r+(w-.5)*1.05)*c.a;
          float z=sqrt(max(0.,1.-r*r)); vec3 N=normalize(vec3(u+(w-.5)*.9,z+.25)); vec3 S=(viewMatrix*vec4(sun,0.)).xyz; float l=clamp(dot(N,S)*.5+.5,0.,1.); 
          vec3 col=c.rgb*(amb+sunC*(l*l*1.1+pow(clamp(-S.z*.5+.5,0.,1.),2.)*(1.-dens)*.35)); 
          float ht=clamp(f.y*(.45+w*1.15)*(1.15-r*.55),0.,1.6); vec3 fire=mix(vec3(.8,.05,.005),vec3(1.,.27,.02),smoothstep(.15,.7,ht)); fire=mix(fire,vec3(1.,.58,.16),smoothstep(.85,1.5,ht))*ht*(.3+ht)*1.15;
          gl_FragColor=vec4((col*(1.-min(1.,ht))+fire)*dens,dens*(1.-min(.1,ht*.1))); }`});this.mesh=new he(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.dn=180,this.debris=new Di(hs(31,3),new Hn({roughness:.8}),this.dn),this.debris.castShadow=!0,this.debris.frustumCulled=!1,this.d=Array.from({length:this.dn},()=>({life:0,p:new I,v:new I,r:new Mn,w:new I,s:0})),this.di=0,t.add(this.debris);for(let r=0;r<this.dn;r++)this.debris.setColorAt(r,new Tt("#888"));this.rings=Array.from({length:8},()=>{let r=new he(new Wt(1,40,24),Vn("#fff",1.6,5,0));return r.visible=!1,r.renderOrder=7,t.add(r),{m:r,t:1}}),this.ri=0,this.lights=Array.from({length:5},()=>{let r=new ns("#fff",0,30,1.7);return t.add(r),{l:r,t:0,d:1,k:0}}),this.li=0,this.waves=[],this.wi=0,this.shake=0,this.flash=0,this.m4=new me,this.q=new an,this.v=new I,this.black=new Tt(0)}add(t){let e=this.p[this.i=(this.i+1)%Au];return Object.assign(e,{x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.2,s1:null,life:1,col:[1,1,1],a:1,heat:0,g:0,drag:0,spark:0,rot:jt(0,6),spin:jt(-.6,.6),seed:Math.random(),delay:0},t),e.t=0,e.s1??=e.s,e}light(t,e,n,s,r,a=.4){let o=this.lights[this.li=(this.li+1)%this.lights.length];o.l.position.set(t,e,n),o.l.color.set(s),o.k=r,o.d=a,o.t=a}ring(t,e,n,s,r=6,a=.55){let o=this.rings[this.ri=(this.ri+1)%8];o.m.position.set(t,e,n),o.m.material.uniforms.c.value.set(s),o.r=r,o.d=a,o.t=0,o.m.visible=!0}wave(t,e,n,s=1){this.waves.push({p:new I(t,e,n),t:0,k:s}),this.waves.length>4&&this.waves.shift()}sparks(t,e,n,s,r,a=9,o=[0,0,0],l=.05){let c=new Tt(s);for(let h=0;h<r;h++){let u=jt(0,6.28),f=jt(-1,1),d=Math.sqrt(1-f*f),p=a*jt(.25,1.15);this.add({x:t,y:e,z:n,vx:Math.cos(u)*d*p+o[0],vy:Math.sin(u)*d*p+o[1],vz:f*p*.8+o[2],s:l*jt(.6,1.6),s1:.005,life:jt(.3,1),col:[c.r,c.g,c.b],heat:9,spark:.13,g:-11,drag:.9})}}dust(t,e,n,s=1,r=1,a=this.dustCol,o=[0,0,0]){for(let l=0;l<s;l++)this.add({x:t+jt(-.2,.2),y:e+jt(0,.12),z:n+jt(-.2,.2),vx:o[0]+jt(-1,1)*r,vy:o[1]+jt(.3,1.7)*r,vz:o[2]+jt(-.8,.8)*r,s:jt(.12,.26)*r,s1:jt(.5,1.15)*r,life:jt(.6,1.5),col:a,a:jt(.18,.42),g:-1.4,drag:1.3})}chunks(t,e,n,s,r,a=1,o=0){let l=new Tt(r);for(let c=0;c<s;c++){let h=this.di=(this.di+1)%this.dn,u=this.d[h];u.life=jt(1.6,3),u.p.set(t+jt(-.4,.4)*a,e+jt(-.2,.5)*a,n+jt(-.4,.4)*a),u.v.set(jt(-6,6)*a+o,jt(3,10)*a,jt(-4,6.5)*a),u.w.set(jt(-9,9),jt(-9,9),jt(-9,9)),u.s=jt(.05,.24)*a,this.debris.setColorAt(h,l)}this.debris.instanceColor.needsUpdate=!0}boom(t,e,n,s=1,r="#ffb060",a=0){for(let o=0;o<16*s+6;o++){let l=jt(0,6.28),c=jt(.6,4.4)*s;this.add({x:t+Math.cos(l)*.2*s,y:e+Math.sin(l)*.2*s,z:n+jt(-.3,.3),vx:Math.cos(l)*c+a,vy:Math.sin(l)*c+1.2,vz:jt(-1.5,1.5)*s,s:jt(.3,.6)*s,s1:jt(1,1.9)*s,life:jt(.55,1.25),col:[.15,.13,.14],a:.85,heat:jt(.95,1.45),drag:2.4,g:1.2})}for(let o=0;o<7*s;o++)this.add({x:t+jt(-.5,.5)*s,y:e+jt(0,.6)*s,z:n+jt(-.4,.2),vx:jt(-1.2,1.2)*s+a*.6,vy:jt(.8,2.6),vz:jt(-.5,.5),s:.4*s,s1:jt(1.3,2.4)*s,life:jt(1.4,2.6),col:[.2,.18,.2],a:.5,heat:.35,drag:1.4,g:.5,delay:.08});this.sparks(t,e,n,r,34*s,13*Math.sqrt(s),[a,3,0]),this.ring(t,e,n,r,4.6*s),this.light(t,e+.5,n+1.5,r,42*s,.5),this.wave(t,e,n,Math.min(1.5,.6*s)),this.shake=Math.max(this.shake,.34*s),this.flash=Math.max(this.flash,.05*s)}update(t,e){let n=0,s=this.aPos.array,r=this.aCol.array,a=this.aFx.array,o=this.aVel.array;for(let l of this.p){if(l.life<=0)continue;if(l.delay>0){l.delay-=t;continue}l.t+=t;let c=l.t/l.life;if(c>=1){l.life=0;continue}let h=Math.exp(-l.drag*t);if(l.vx*=h,l.vz*=h,l.vy=l.vy*h+l.g*t,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.rot+=l.spin*t,l.spark&&l.vy<0){let d=e(l.x,l.z);l.y<d+.03&&(l.y=d+.03,l.vy*=-.45,l.vx*=.7)}let u=n*4,f=1-(1-c)**3;s[u]=l.x,s[u+1]=l.y,s[u+2]=l.z,s[u+3]=l.spark?l.s*(1-c*.7):l.s+(l.s1-l.s)*f,r[u]=l.col[0],r[u+1]=l.col[1],r[u+2]=l.col[2],r[u+3]=l.a*(l.spark?1-c*c:Math.min(1,c*9)*(1-c)**1.25),a[u]=l.rot,a[u+1]=l.spark?l.heat:l.heat*(1-c*1.25),a[u+2]=l.seed,a[u+3]=l.spark,o[n*3]=l.vx,o[n*3+1]=l.vy,o[n*3+2]=l.vz,n++}this.geo.instanceCount=n,this.aPos.needsUpdate=this.aCol.needsUpdate=this.aFx.needsUpdate=this.aVel.needsUpdate=!0,this.d.forEach((l,c)=>{if(l.life>0){l.life-=t,l.v.y-=15*t,l.p.addScaledVector(l.v,t);let u=e(l.p.x,l.p.z)+l.s*.5;l.p.y<u&&(l.p.y=u,l.v.y=Math.abs(l.v.y)*.32,l.v.x*=.6,l.v.z*=.6,l.w.multiplyScalar(.6)),l.r.x+=l.w.x*t,l.r.y+=l.w.y*t,l.r.z+=l.w.z*t}let h=l.life>0?l.s*Math.min(1,l.life*2.5):0;this.debris.setMatrixAt(c,this.m4.compose(l.p,this.q.setFromEuler(l.r),this.v.setScalar(h)))}),this.debris.instanceMatrix.needsUpdate=!0;for(let l of this.rings)if(l.m.visible){if(l.t+=t/l.d,l.t>=1){l.m.visible=!1;continue}let c=1-(1-l.t)**3;l.m.scale.setScalar(l.r*c+.01),l.m.material.uniforms.a.value=(1-l.t)**2}for(let l of this.lights)l.t=Math.max(0,l.t-t),l.l.intensity=l.k*(l.t/l.d)**2;this.waves=this.waves.filter(l=>(l.t+=t*1.7)<1),this.shake*=Math.exp(-4.2*t),this.flash*=Math.exp(-9*t)}},Va=class{constructor(t,e){this.n=260,this.z=e,this.head=0,this.lastX=-1e9;let n=this.g=new Le;this.pos=new Float32Array(this.n*6),this.al=new Float32Array(this.n*2),this.uv=new Float32Array(this.n*4),n.setAttribute("position",new Ze(this.pos,3)),n.setAttribute("al",new Ze(this.al,1)),n.setAttribute("uv",new Ze(this.uv,2));let s=[];for(let a=0;a<this.n-1;a++){let o=a*2;s.push(o,o+2,o+1,o+1,o+2,o+3)}n.setIndex(s),this.pts=[];let r=new ze({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Je,vertexShader:"attribute float al; varying float a; varying vec2 u; void main(){ a=al; u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float a; varying vec2 u; void main(){ float e=smoothstep(0.,.18,u.y)*smoothstep(1.,.82,u.y); float t=smoothstep(.35,.5,abs(fract(u.x*3.6+abs(u.y-.5)*1.1)-.5)*1.4); gl_FragColor=vec4(vec3(.02,.015,.03),a*e*(.26+.34*t)); }"});this.mesh=new he(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh)}clear(){this.pts=[]}push(t,e,n){if(t-this.lastX<.3&&t>this.lastX)return;this.lastX=t,this.pts.push([t,e?1:0]),this.pts.length>this.n&&this.pts.shift();let s=this.pts.length;this.pts.forEach(([r,a],o)=>{for(let l of[0,1]){let c=o*2+l,h=this.z+(l-.5)*.56;this.pos[c*3]=r,this.pos[c*3+1]=n(r,h)+.022,this.pos[c*3+2]=h,this.al[c]=a*Math.min(1,o/60),this.uv[c*2]=r,this.uv[c*2+1]=l}}),this.g.setDrawRange(0,Math.max(0,s-1)*6);for(let r in this.g.attributes)this.g.attributes[r].needsUpdate=!0}};var ne,Hi,Sc,Xa,qa,Iu,dy,Ru=0,Tr=0,Wa=!1,Ar,wp=0,Tp=1,ri=i=>440*2**((i-69)/12);function Pu(){if(ne){ne.resume();return}ne=new(window.AudioContext||window.webkitAudioContext),Hi=ne.createGain(),Hi.gain.value=Wa?0:.8;let i=ne.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,i.attack.value=.004,Hi.connect(i),i.connect(ne.destination),Sc=ne.createGain(),Sc.gain.value=.42,Sc.connect(Hi),Xa=ne.createGain(),Xa.gain.value=.8,Xa.connect(Hi),Iu=ne.createBuffer(1,ne.sampleRate*2,ne.sampleRate);let t=Iu.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=Math.random()*2-1;let e=ne.createBuffer(2,ne.sampleRate*2.6,ne.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=(Math.random()*2-1)*(1-h/c.length)**3.2}qa=ne.createConvolver(),qa.buffer=e;let n=ne.createGain();n.gain.value=.32,qa.connect(n),n.connect(Hi);let s=ne.createOscillator(),r=ne.createOscillator(),a=ne.createBiquadFilter(),o=ne.createGain();s.type="sawtooth",r.type="triangle",a.type="lowpass",a.frequency.value=260,o.gain.value=0,s.connect(a),r.connect(a),a.connect(o),o.connect(Hi),s.start(),r.start(),Ar={eo:s,e2:r,ef:a,eg:o},Tr=ne.currentTime+.05,dy=setInterval(xy,25)}var Lu=i=>{wp=i},Ap=i=>{Tp=i};function Rp(){return Wa=!Wa,Hi&&Hi.gain.setTargetAtTime(Wa?0:.8,ne.currentTime,.02),Wa}function Cp(i){ne&&(i?ne.suspend():ne.resume())}function Ip(i,t,e){if(!Ar)return;let n=ne.currentTime,s=34+i*3.1+(t?16:0);Ar.eo.frequency.setTargetAtTime(s,n,.06),Ar.e2.frequency.setTargetAtTime(s*2.01,n,.06),Ar.ef.frequency.setTargetAtTime(160+i*16,n,.08),Ar.eg.gain.setTargetAtTime(e?.075:0,n,.1)}function Ce(i,t,e,n,s,r={}){let a=ne.createOscillator(),o=ne.createGain();a.type=i,a.frequency.setValueAtTime(t,e),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,e+(r.td??n)),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s,e+(r.at??.004)),o.gain.exponentialRampToValueAtTime(1e-4,e+n);let l=a;if(r.lp){let c=ne.createBiquadFilter();c.type="lowpass",c.Q.value=r.q??1,c.frequency.setValueAtTime(r.lp,e),r.lp2&&c.frequency.exponentialRampToValueAtTime(r.lp2,e+n*.7),a.connect(c),l=c}if(l.connect(o),o.connect(r.bus??Xa),r.rev){let c=ne.createGain();c.gain.value=r.rev,o.connect(c),c.connect(qa)}a.start(e),a.stop(e+n+.02)}function bi(i,t,e,n,s,r={}){let a=ne.createBufferSource(),o=ne.createBiquadFilter(),l=ne.createGain();if(a.buffer=Iu,a.loop=!0,o.type=n,o.Q.value=r.q??.8,o.frequency.setValueAtTime(s,i),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,i+t),l.gain.setValueAtTime(e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o),o.connect(l),l.connect(r.bus??Xa),r.rev){let c=ne.createGain();c.gain.value=r.rev,l.connect(c),c.connect(qa)}a.start(i,Math.random()),a.stop(i+t+.02)}var py=[{bpm:112,root:40,ch:[0,0,5,3],minor:0},{bpm:104,root:38,ch:[0,3,-2,5],minor:1},{bpm:120,root:41,ch:[0,-4,3,-2],minor:1},{bpm:126,root:36,ch:[0,0,1,-2],minor:1},{bpm:118,root:43,ch:[0,-5,2,-3],minor:1}],Cu=[0,null,null,0,null,12,null,10,0,null,7,null,10,null,11,null],my=[12,null,15,null,17,null,null,19,null,17,null,15,null,null,10,null],gy=[null,null,22,null,19,null,17,19,null,null,15,null,17,null,12,null];function xy(){if(ne.state==="running")for(Tr<ne.currentTime-.3&&(Tr=ne.currentTime+.05);Tr<ne.currentTime+.12;){let i=py[wp],t=60/i.bpm/4,e=Ru%16,n=Math.floor(Ru/16),s=Tr+(e%2?t*.16:0),r=i.root+i.ch[n%4],a={bus:Sc};Cu[e]!==null&&(Ce("sawtooth",ri(r+Cu[e]),s,t*1.5,.42,{...a,lp:900+Tp*700,lp2:130,q:7}),Ce("sine",ri(r+Cu[e]),s,t*1.6,.4,a)),(e===0||e===8||e===10&&n%2)&&Ce("sine",150,s,.26,.95,{...a,to:42,td:.1}),(e===4||e===12)&&(bi(s,.19,.42,"bandpass",1900,{...a,q:.7,rev:.25}),Ce("triangle",210,s,.1,.32,{...a,to:130})),bi(s,e%4===2?.13:.035,e%2?.07:.13,"highpass",8200,a);let o=i.minor?3:4;if(e===0)for(let c of[0,o,7,10,14])Ce("sawtooth",ri(r+24+c)*(1+(c%3-1)*.002),s,t*15.5,.032,{...a,at:.5,lp:1100,lp2:500,rev:.7});if([3,6,11,14].includes(e))for(let c of[o,7,10])Ce("square",ri(r+24+c),s,.07,.045,{...a,lp:2400,rev:.3});let l=n%8<4?my:gy;if(n%16>=4&&l[e]!==null){let c=ri(i.root+24+l[e]);Ce("square",c,s,t*1.8,.055,{...a,lp:2600,lp2:900,rev:.55}),Ce("sine",c*2,s,t*1.4,.05,{...a,rev:.6})}Ru++,Tr+=t}}var hn=()=>ne.currentTime,Te=new Proxy({empty(){let i=hn();Ce("square",220,i,.18,.1,{to:70,lp:1200}),bi(i,.2,.1,"highpass",3500)},dust(i){let t=hn(),e=ri(79+[0,2,4,7,9,12,14,16][Math.min(i,7)]);Ce("sine",e,t,.16,.12,{rev:.3}),Ce("triangle",e*2,t,.08,.04)},shield(){let i=hn();Ce("sine",900,i,.5,.25,{to:160,rev:.6}),bi(i,.3,.25,"bandpass",2400,{to:500,rev:.4})},shoot(){let i=hn();Ce("square",1500,i,.12,.09,{to:260,lp:5e3}),Ce("sine",2300,i,.09,.09,{to:500})},jump(){let i=hn();bi(i,.45,.32,"bandpass",500,{to:2200,q:1.2}),Ce("sine",170,i,.32,.25,{to:520})},land(){let i=hn();Ce("sine",120,i,.2,.5,{to:45}),bi(i,.22,.2,"lowpass",700)},hit(){let i=hn();Ce("triangle",700,i,.08,.2,{to:300}),bi(i,.06,.16,"highpass",3e3)},boom(i=1){let t=hn();Ce("sine",130,t,.7*i,.75,{to:28,rev:.3}),bi(t,.65*i,.6,"lowpass",2600,{to:90,rev:.5}),bi(t,.08,.3,"highpass",2500)},crumble(){let i=hn();for(let t=0;t<5;t++)bi(i+t*.035,.1,.24,"bandpass",500+Math.random()*1100,{q:2});Ce("sine",110,i,.2,.4,{to:50})},bomb(){Ce("sine",1300,hn(),.7,.07,{to:330,rev:.2})},beep(){Ce("sine",1500,hn(),.05,.06)},letter(){let i=hn();[0,4,7,12].forEach((t,e)=>Ce("triangle",ri(76+t),i+e*.065,.4,.16,{rev:.6}))},clear(){let i=hn();[0,4,7,12,7,12,16,19].forEach((t,e)=>{Ce("triangle",ri(67+t),i+e*.12,.6,.2,{rev:.7}),Ce("square",ri(55+t),i+e*.12,.3,.06,{lp:2e3,rev:.4})})},over(){let i=hn();[7,5,3,0].forEach((t,e)=>Ce("triangle",ri(55+t),i+e*.24,.7,.24,{rev:.7}))},tick(){Ce("sine",880,hn(),.04,.07)},extra(){let i=hn();[0,7,12,16,19,24].forEach((t,e)=>Ce("sine",ri(72+t),i+e*.05,.4,.14,{rev:.6}))},laser(){Ce("sawtooth",620,hn(),.24,.09,{to:110,lp:2400,rev:.2})}},{get:(i,t)=>(...e)=>{ne&&ne.state==="running"&&i[t](...e)}});var Ya=6.5,Os=["#59f3ff","#59f3ff","#7dffa8","#b07bff","#ff6ad5","#ffffff"],Ec=["#59f3ff","#7dffa8","#b07bff","#ff6ad5","#fff27a"],vy=["","Twin cannon","Fan cannon","Plasma","Star rockets","Supernova"],yy=[Sn.maxV,21,21,23.5],Du={rock:100,bigrock:200,roller:250,tank:500,scout:200,bomber:300,dart:400,boss:1e4,bomb:50,bolt:50},Ei=Nn.at(-1).to,Pp="moonvibepatrol.save",wc={scout:1,bomber:2,dart:3,tank:3,boss:40,beacon:5},Lp=["rock","bigrock","roller"],Dp=16,Tc=class{constructor(t,e,n){Object.assign(this,{scene:t,world:e,ui:n,state:"title",input:{l:0,r:0,jump:0,fire:0},demo:!0,score:0,lives:3,best:+(localStorage.getItem("moonvibepatrol.best")||localStorage.getItem("cometcourier.best")||0),stage:0,letter:0,time:0,stageTime:0,slow:1,obs:[],foes:[],shots:[],arches:[],cam:{x:0,y:0},pool:{}}),this.fx=new Mc(t),this.fx.dustCol=[.7,.62,.66],this.tracks=[new Va(t,1.12*En),new Va(t,-1.12*En)],this.rv=bp(),t.add(this.rv.root),this.p={x:0,y:0,vy:0,v:Sn.baseV,air:!1,inv:0,cool:0,pitch:0,pv:0,sq:0,sv:0,ant:0,av:0,blink:2,thr:0,airT:0},this.boltG=new xi(.055,.75,6,12),this.mats={p:Os.map(s=>Se(s,7)),rb:Ec.map(s=>Se(s,7)),e:Se("#ff3d6a",7),b:Se("#ffb13d",5),hit:new kn({color:new Tt(6,6,6)})},this.garage=new yc(localStorage.getItem(Pp)),this.dust=[],this.run=0,this.streak=0,this.dustM=new Di(new da(.2).scale(.8,1.25,.8),Se("#ffd45e",3.2),64),this.coolM=this.dustM.material,this.hotM=Se("#ff6ad5",5),this.dustM.frustumCulled=!1,this.dustM.count=0,this.dustO=new tn,t.add(this.dustM),this.bubble=new he(new Wt(1,40,28).scale(2.5,1.75,1.6),Vn("#6fe0ff",1.1,2.4,.03)),this.bubble.renderOrder=7,this.bubbleK=0,t.add(this.bubble),this.bombG=new Wt(.17,20,14),this.markG=new pa(.72,.9,40).rotateX(-Math.PI/2),this.mats.mark=new kn({color:new Tt("#ff7a2a").multiplyScalar(2.2),transparent:!0,opacity:.8,depthWrite:!1,depthTest:!1}),this.begin(0,!0)}begin(t=0,e=!1){this.demo=e,this.score=0,this.lives=3,this.nextLife=1e4,this.state=e?"title":"play",this.night=e?1:this.garage.night,this.course=xp(6+this.night),this.run=0,this.full=this.charge=1/0,this.spent=!1,!e&&this.night===1&&t===0&&this.later(4,()=>{this.state==="play"&&this.ui.toast("Stardust counts <b>double</b> while you boost")}),!e&&this.garage.lv.spare&&(this.lives++,this.garage.lv.spare=0,this.save()),this.shield=this.lv("shield")>0,this.letter=Nn[t].from,this.stage=t,this.stageTime=0,this.bossDead=!1,this.finishX=Ei*Me,this.spawnAt(this.letter*Me),e||this.ui.stage(Nn[t],t+1),Lu(t)}lv(t){return this.demo?0:this.garage.lv[t]}get fire(){return this.demo?0:Math.min(5,this.garage.lv.fire+this.stage)}save(){try{localStorage.setItem(Pp,this.garage)}catch{}}earn(t){this.demo||(this.garage.earn(t),this.run+=t)}take(t,e){let n=this.pool[t]?.pop()??Object.assign(e(),{key:t});for(let s of["gone","done","lock","py","on","kick","hit"])delete n[s];return n.root.visible=!0,this.scene.add(n.root),n}drop(t){this.scene.remove(t.root),t.key&&(this.pool[t.key]??=[]).push(t)}prewarm(){let t=[];for(let s of["scout","bomber","dart","boss","scout","bomber","dart","scout"])t.push(this.take(s,()=>wu(s)));for(let s of["rock","bigrock","roller","mine","tank"])t.push(this.take(s,()=>Tu(s,this.world.laneMat)));for(let s=1;s<=Ei;s++)t.push(this.gate(s));let e=new Qt,n=()=>.1;this.bubble.visible=!0,this.bubble.scale.setScalar(1),this.bubble.position.set(this.p.x,2,0);for(let s=0;s<5;s++)bn[s]?.(e,this.p.x,10,n,()=>0),bn.far[s]?.(e,this.p.x,10,n,()=>0);return Er.length=0,this.scene.add(e),t.forEach(s=>{s.root.position.set(this.p.x+5,2,-3),s.root.traverse(r=>{r.frustumCulled=!1})}),this.shot("p",this.p.x,3,0,0,1),this.shot("e",this.p.x,3,0,0,1),this.shot("bomb",this.p.x,3,0,0,1),this.fx.ring(this.p.x,2,0,"#fff",.1),()=>{this.scene.remove(e),t.forEach(s=>{s.root.traverse(r=>{r.frustumCulled=!0}),this.drop(s)}),this.shots.forEach(s=>this.scene.remove(s.root)),this.shots.length=0}}gate(t){let e=this.take("gate"+t,()=>({root:Ep(Ua[t-1],["#ffc860","#4df3ff","#ff7ccb","#ff8a3a","#9bff9a"][Fa(t*Me-1)])}));return e.root.userData.film.material.uniforms.a.value=.35,e}clearAll(){for(let t of[this.obs,this.foes,this.shots,this.arches])t.forEach(e=>this.drop(e)),t.length=0;qn.length=0,this.tracks.forEach(t=>t.clear())}spawnAt(t){let e=[...qn];this.clearAll(),Object.assign(this.p,{x:t,y:Rn(t),vy:0,v:Sn.baseV,air:!1,inv:2,dead:!1,pitch:0}),this.rv.show(!0),this.boss=null,this.bossDead=!1,this.ui.boss(0);let n=t+(t===this.letter*Me&&this.letter?26:12);this.gi=this.course.ground.findIndex(s=>s.x>n),this.gi<0&&(this.gi=this.course.ground.length),this.wi=this.course.waves.findIndex(s=>s.x>t-2),this.wi<0&&(this.wi=this.course.waves.length),this.nextArch=Math.floor(t/Me)+(t%Me>1?1:0)||1,this.letter&&t===this.letter*Me&&(this.nextArch=this.letter+1),this.di=this.course.dust.findIndex(s=>s.x>t+4),this.di<0&&(this.di=this.course.dust.length),this.dust.length=0,this.streak=0,this.world.reset(t+6,e),this.cam.x=t,this.cam.y=Rn(t)}addScore(t,e,n,s=0){this.demo||(this.score+=t,e!==void 0&&this.ui.pop(t,e,n,s),this.score>=this.nextLife&&(this.nextLife+=15e3,this.lives=Math.min(6,this.lives+1),Te.extra(),this.ui.toast("Extra rover")))}spawnGround(t){let e=Rn(t.x);if(t.type==="crater"||t.type==="wide"){let s=this.world.addHole(t.x,t.r);this.obs.push({type:"hole",x:t.x,r:t.r,h:s,root:new Qt});return}let n=this.take(t.type,()=>Tu(t.type,this.world.laneMat));n.root.position.set(t.x,Un(t.x,0)-.05,0),this.obs.push(Object.assign(n,{type:t.type,x:t.x,r:t.r,y:e,hp:{rock:1,bigrock:3,roller:2,tank:4,mine:99}[t.type],t:Math.random()*3,cool:.8}))}spawnFoe(t,e,n){let s=this.take(t,()=>wu(t)),r=t==="dart"?1:e%2?-1:1;Object.assign(s,{type:t,t:-e*.55,side:r,hp:t==="boss"?46:gp(t,this.stage,this.night),ox:r*24,oy:11,tx:en(-2,9,n>1?e/(n-1):.6),ty:7.2+e%2*1.5,cool:1.6+Math.random()*1.5,ph:e*1.7,vx:0,hitT:0}),t==="boss"&&(Object.assign(s,{ox:34,oy:14,tx:6.5,ty:8.3,hp:s.hp=Math.round((s.hp+this.fire*14)*Math.min(1.6,.85+this.night*.15)),max:s.hp}),this.boss=s,this.ui.boss(1)),s.max=s.hp,s.root.position.set(this.p.x+s.ox,12,0),this.foes.push(s)}shot(t,e,n,s,r,a){let o=t==="bomb",l=new he(o?this.bombG:this.boltG,o?this.mats.b:t!=="p"?this.mats.e:this.fire===5?this.mats.rb[this.hue=((this.hue||0)+1)%Ec.length]:this.mats.p[this.fire]),c=o?new Qt:l,h=o&&new he(this.markG,this.mats.mark);o&&c.add(l,h),c.position.set(e,n,0),o||(c.rotation.z=Math.atan2(r,s)-Math.PI/2),this.scene.add(c);let u={root:c,ball:l,mark:h,kind:t,vx:s,vy:r,life:a,dmg:t==="p"&&this.fire>2?2:1};return t==="p"&&c.scale.setScalar([1,1,1.1,1.6,1.6,1.8][this.fire]),this.shots.push(u),u}target(t){let e=null,n=26;for(let s of this.foes)if(s.t>0&&!s.gone){let r=Math.hypot(s.root.position.x-t.x,s.root.position.y-t.y);r<n&&(n=r,e=s.root.position)}if(e)return e;for(let s of this.obs)!s.gone&&s.type!=="hole"&&s.type!=="mine"&&s.x>t.x&&s.x-t.x<n&&(n=s.x-t.x,e={x:s.x,y:s.y+.7});return e}bot(){let t=this.p,e={l:0,r:0,jump:t.air&&t.vy>0?1:0,fire:1};if(t.air)return e;for(let n of this.obs){if(n.x<t.x-1)continue;let s=t.v+(n.type==="roller"?4:0);n.type==="hole"?n.x-n.r*.62-(t.x+Ha.at(-1))<t.v*.09+.25&&(e.jump=1):n.x-(t.x+1.3+n.r*.7)<s*.17+.2&&(e.jump=1)}for(let n of this.shots)n.kind==="e"&&n.root.position.x>t.x&&n.root.position.y<t.y+2.2&&n.root.position.x-t.x<2.6+(t.v-n.vx)*.16&&(e.jump=1);for(let n of this.foes)n.lock&&n.vx<-4&&n.ox>.5&&n.ox<2.6-n.vx*.16&&n.oy<3&&(e.jump=1);for(let n of this.shots)if(n.kind==="bomb"){let s=(n.vy+Math.sqrt(n.vy*n.vy+2*Ya*Math.max(0,n.root.position.y-t.y-.9)))/Ya,r=n.root.position.x-t.x+(n.vx-t.v)*s;if(Math.abs(r)<2.1&&s<1.3){r>0?e.l=1:e.r=1;break}}return e}update(t){this.slow=ke(this.slow,this.slowTo??1,7,t);let e=t*this.slow;this.time+=e;let n=this.p,s=this.state==="play",r=s||this.demo||this.state==="clear"||this.state==="win",a=this.demo||this.auto||this.state==="clear"||this.state==="win"?this.bot():this.input;(this.state==="clear"||this.state==="win")&&(a.fire=this.state==="clear"?this.input.fire:0),this.state==="dead"&&(this.deadT-=t,this.input.jump||this.input.fire?this.letGo&&this.deadT<1.9&&(this.deadT=0):this.letGo=!0,this.deadT<1.35&&(this.slowTo=1),this.deadT<=0&&(this.lives<=0?(this.state="over",this.record(),this.ui.over(this),Te.over()):(this.ui.wipe(()=>{this.spawnAt(this.letter*Me),this.state="play"}),this.state="wipe"))),this.state==="clear"&&(this.clearT-=t)<=0&&(this.state="play",this.stageTime=0,this.ui.stage(Nn[this.stage],this.stage+1)),s&&(this.stageTime+=e),r&&!n.dead&&this.drive(e,a),this.spawner(),this.obstacles(e),this.enemies(e),this.projectiles(e),this.stardust(e),this.archways(e),this.animate(e,a,r),this.fx.update(e,(l,c)=>Un(l,c)),this.world.update(n.x+6),this.vent(e),this.camera(t);let o=r&&!n.dead;Ip(n.v,n.air,o&&!this.demo),Ap(this.foes.length?1.6:.8)}drive(t,e){let n=this.p,s=this.lv("boost"),r=e.r?yy[s]:e.l?Sn.minV:Sn.baseV;n.thr=ke(n.thr,e.r?1:e.l?-1:0,6,t),n.v=ke(n.v,r,n.air?.6:e.r&&s?4.5:2.6,t),n.x+=n.v*t,n.inv=Math.max(0,n.inv-t);let a=Rn(n.x),o=e.jump&&!this.wasJump;if(this.jumpBuf=o?.12:Math.max(0,(this.jumpBuf||0)-t),(this.demo||this.auto||this.state!=="play")&&(this.jumpBuf=e.jump?.05:0),this.wasJump=e.jump,!n.air&&this.jumpBuf>0){n.air=!0,n.hop=[0,1,1,2][this.lv("jump")],n.airT=0,n.vy=Sn.jumpV,this.jumpBuf=0,n.sv=3.2,Te.jump();for(let c of Ha)this.fx.dust(n.x+c,a+.1,1,4,1,void 0,[-2,.6,1.6]);this.fx.light(n.x,a+.6,1,"#6fd2ff",60,.4)}else n.air&&o&&n.hop>0&&n.airT>.05&&(n.hop--,n.vy=Sn.jumpV*.85,this.jumpBuf=0,n.sv=2.4,Te.jump(),this.fx.ring(n.x,n.y+.4,0,"#6fd2ff",2.2),this.fx.light(n.x,n.y+.4,1,"#6fd2ff",60,.3));if(n.air){n.airT+=t;let c=Sn.gravity*(n.vy>0&&!e.jump?1.9:1);if(n.y+=n.vy*t-c*t*t/2,n.vy-=c*t,this.lv("jump")>1&&e.jump&&n.vy<-3.2&&(n.vy=-3.2),n.y<=a&&n.vy<0){n.air=!1,n.y=a,n.sv=Math.max(-7,n.vy*.42),n.vy=0,Te.land(),this.lv("jump")>2&&this.stomp(),this.fx.shake=Math.max(this.fx.shake,.09);for(let h of Ha)this.fx.dust(n.x+h,a+.1,1.1,5,1.15,void 0,[2,.4,1.8])}}else n.y=a;let l=this.demo?1/0:mp(this.stage,this.night);if(l!==this.full&&(l<this.full&&this.state!=="title"&&this.later(7.5,()=>{this.state==="play"&&this.ui.toast("Cannon charge is running low. <b>Fire in bursts.</b>")}),this.full=this.charge=l,this.spent=!1),n.cool-=t,n.rest=e.fire&&!this.spent?0:(n.rest||0)+t,l<1/0&&n.rest>.25&&(this.charge=Math.min(l,this.charge+l/1.6*t),this.charge>l*.5&&(this.spent=!1)),e.fire&&n.cool<=0&&!this.spent){n.cool=.19,--this.charge<1&&(this.spent=!0,this.demo||Te.empty());let c=n.x+3.15*En,h=n.y+1.1*En;this.shot("p",c,h,n.v+32,0,.62),this.shot("p",n.x-.93*En,n.y+2.9*En,n.v*.96,30,.6),this.muzzle=1,n.pv+=.35,this.volley(c,h);let u=this.fire===5?Ec[this.hue||0]:Os[this.fire];this.fx.light(c,h,.8,u,36+this.fire*14,.09),this.fx.sparks(c,h,0,u,3+this.fire*2,4,[n.v+5,0,0],.03),this.demo||Te.shoot()}}volley(t,e){let n=this.p,s=this.fire;if(s>0&&(this.shot("p",t-.4,e+.55,n.v+32,0,.62),this.shot("p",n.x-.93*En-.6,n.y+2.6*En,n.v*.96,30,.6)),s>1&&(this.shot("p",t-.5,e+.6,n.v+27,13,.6),this.shot("p",t-1.2,e+1,n.v+17,25,.6)),s>4&&(this.shot("p",t-.4,e+.6,n.v+30,6,.6),this.shot("p",n.x-1,n.y+2,n.v-9,27,.6)),s>3&&this.time>(this.rocketAt||0)){this.rocketAt=this.time+(s>4?.55:.8);for(let r of s>4?[-1,1]:[0])Object.assign(this.shot("p",n.x-1.1,n.y+2.1,n.v-4+r*4,13,1.7),{home:0,dmg:3})}}stomp(){let t=this.p;this.fx.ring(t.x,t.y+.3,0,"#ffd45e",7),this.fx.wave(t.x,t.y+.5,0,.35);for(let e of this.obs)!e.gone&&Lp.includes(e.type)&&Math.abs(e.x-t.x)<8&&(e.hp=1,this.hitObs(e,e.x,e.y+.8))}get far(){let t=Ei*Me,e=this.p.x;return this.boss?t-Me:this.bossDead?t-Math.max(1,this.finishX-e):Math.min(t-1,e)}close(){return this.boss?`The mothership had ${Math.ceil(this.boss.hp/this.boss.max*100)}% left`:`Beacon ${this.letter+1} was ${Math.ceil((this.letter+1)*Me-this.far)} m ahead`}die(t){let e=this.p;if(this.state!=="play"||e.dead||e.inv>0||this.auto==="god"){this.auto==="god"&&e.inv<=0&&this.state==="play"&&(this.wouldDie=(this.wouldDie||0)+1,(this.deaths??=[]).push(t+"@"+(e.x|0)),e.inv=1);return}if(this.shield){this.shield=!1,e.inv=1.6,t==="hole"&&(e.air=!0,e.hop=[0,1,1,2][this.lv("jump")],e.airT=0,e.vy=Sn.jumpV);let r=e.y+1;this.fx.ring(e.x,r,0,"#6fe0ff",5),this.fx.wave(e.x,r,0,.3),this.fx.sparks(e.x,r,0,"#6fe0ff",40,9,[e.v,2,0]),this.fx.shake=.4,Te.shield(),this.ui.toast("Shield down. Next beacon recharges it.");return}e.dead=!0,this.garage.reach(this.far),this.save(),this.lives--,this.state="dead",this.deadT=2.3,this.letGo=!1,this.lives>0&&this.ui.toast(`${this.close()}. <b>Jump to go again.</b>`),this.slowTo=.22,this.slow=.22,this.rv.show(!1);let n=e.y+1.2,s=e.v*.5;this.fx.boom(e.x,n,.3,1.9,"#ffb060",s),this.fx.boom(e.x-1.4,n,0,1.1,"#ff6a8a",s),this.fx.chunks(e.x,n,.4,22,"#ffb01f",1.1,s),this.fx.chunks(e.x,n,.4,14,"#12a9a6",.9,s),this.fx.chunks(e.x,n,.4,16,"#2a2a33",1,s),this.fx.flash=.22,this.fx.shake=.9,Te.boom(1.5)}spawner(){let t=this.p,e=this.course;for(;this.gi<e.ground.length&&e.ground[this.gi].x<t.x+62;)this.spawnGround(e.ground[this.gi++]);if(this.boss&&this.gi>=e.ground.length){let n=e.ground.at(-1).x;n<t.x+60&&e.ground.push({type:["crater","rock","mine"][Math.floor(Math.random()*3)],x:Math.max(n,t.x+30)+30,r:0,stage:4});let s=e.ground.at(-1);s.r||=Su[s.type]}for(;this.wi<e.waves.length&&e.waves[this.wi].x<t.x;){let n=e.waves[this.wi++];if(this.state!=="clear"){let s=n.n+(n.type==="boss"?0:Math.min(3,this.night-1));for(let r=0;r<s;r++)this.spawnFoe(n.type,r,s)}}for(this.boss&&(this.finishX=Math.max(Ei*Me,t.x+70));this.nextArch*Me<t.x+90&&this.nextArch<=Ei;){let n=this.nextArch===Ei?this.finishX:this.nextArch*Me;if(this.nextArch===Ei&&this.boss)break;let s=this.gate(this.nextArch);s.root.position.set(n,Rn(n)-.1,0),this.arches.push(Object.assign(s,{x:n,n:this.nextArch})),this.nextArch++}}hitObs(t,e,n,s=1){if(t.type==="mine"){this.fx.sparks(e,n,0,"#ffd27a",8,6);return}if(t.hp-=s,this.fx.sparks(e,n,.2,"#ffd9a0",9,7,[-3,1,1]),t.type!=="tank"&&(this.fx.chunks(e,n,.2,3,"#8f858c",.6,-1),this.fx.dust(e,n,.3,2,.9)),Te.hit(),t.kick=1,t.hp>0)return;t.gone=!0;let r=t.y+t.r;this.addScore(Du[t.type],t.x,r+1),wc[t.type]&&this.earn(wc[t.type]),t.type==="tank"?(this.fx.boom(t.x,r,0,1.35,"#b88aff",2),this.fx.chunks(t.x,r,.3,16,"#7a3fd0",1,2),Te.boom(1)):(this.fx.chunks(t.x,r,.2,t.type==="rock"?16:30,"#8f858c",t.r*.95,4),this.fx.dust(t.x,r,.2,t.type==="rock"?12:22,1.5*Math.sqrt(t.r),void 0,[4,1,.6]),this.fx.shake=Math.max(this.fx.shake,.14*t.r),this.fx.light(t.x,r,1.5,"#ffd9a0",40,.2),Te.crumble())}obstacles(t){let e=this.p;for(let n of this.obs){if(n.t+=t,n.type==="roller"){n.x-=4*t,n.y=Rn(n.x),n.root.position.set(n.x,n.y,0),n.spin.rotation.set(0,0,n.spin.rotation.z+4/n.r*t),n.spin.position.y=n.r*.85,Math.random()<14*t&&this.fx.dust(n.x+.5,n.y,.4,1,.8);for(let r of qn)Math.abs(r.x-n.x)<.5&&!n.gone&&(n.gone=!0,this.fx.dust(n.x,n.y,0,14,1.4),Te.crumble())}if(n.type==="mine"){let r=nn(1-(n.x-e.x)/22),a=Math.sin(n.t*en(5,22,r))>0;a&&!n.on&&r>.2&&r<1&&!this.demo&&Te.beep(),n.on=a,n.eye.material.color.set("#ff2a4a").multiplyScalar(a?9:.6),n.spin2.position.y=.42+Math.sin(n.t*2)*.03}if(n.type==="tank"){n.kick=ke(n.kick||0,0,9,t),n.head.position.x=-.1+n.kick*.15,n.eye.userData.look.rotation.z=.2*Math.sin(n.t*2),n.cool-=t;let r=n.x-e.x;n.cool<=0&&r<21&&r>8&&(n.cool=1.7,n.kick=1,this.shot("e",n.x-1.3,n.y+1.15,-9,0,2.4),this.fx.light(n.x-1.4,n.y+1.2,.8,"#ff3d6a",50,.15),this.fx.sparks(n.x-1.3,n.y+1.15,0,"#ff3d6a",8,5,[-4,0,0]),this.demo||Te.laser())}if(n.gone||e.dead)continue;if(n.type==="hole"){if(!e.air){for(let r of Ha)if(Math.abs(e.x+r-n.x)<n.r*.62){this.die("hole");break}}!n.done&&e.x-1.8>n.x+n.r&&(n.done=!0,this.state==="play"&&this.addScore(n.r>2?80:50,e.x,e.y+3.2));continue}let s=n.type==="mine"?.95:n.type==="tank"?1.75:n.r*1.42;if(Math.abs(n.x-e.x)<1.3+n.r*.7&&e.y-n.y+.35<s){if(e.v>Dp&&this.lv("boost")>1&&(Lp.includes(n.type)||n.type==="tank"&&this.lv("boost")>2)){n.hp=1,this.hitObs(n,n.x,n.y+1),this.fx.shake=Math.max(this.fx.shake,.3);continue}n.type==="mine"&&(n.gone=!0,this.fx.boom(n.x,n.y+.6,.3,1.3,"#ff6a4a"),Te.boom(1)),this.die(n.type),(this.state==="clear"||this.demo)&&(n.hp=1,n.type!=="mine"&&this.hitObs(n,n.x,n.y+1))}else!n.done&&e.x-1.8>n.x+n.r&&(n.done=!0,this.state==="play"&&this.addScore(80,e.x,e.y+3.2))}for(this.obs=this.obs.filter(n=>!n.gone&&n.x>e.x-34?!0:(this.drop(n),!1));qn.length&&qn[0].x<e.x-60;)qn.shift()}enemies(t){let e=this.p;for(let n of this.foes){if(n.t+=t,n.t<0)continue;let s=n.t,r=n.root.position,a=Rn(e.x),o=n.type==="boss",l=n.tx+Math.sin(s*.9+n.ph)*(o?5:4.2),c=n.ty+Math.sin(s*1.7+n.ph)*(o?.6:.8),h=!o&&s>11;if(h&&(l=n.side*34,c=12),n.type==="dart"&&!h){let d=(s+n.ph)%4.8;d>2.2&&d<4?(n.lock=!0,l=d<2.9?8.5:8.5-(d-2.9)*17,c=d<3.7?.8:6):n.lock=null,d>1.6&&d<2.2?(l=6.5,n.warn||(n.warn=!0,this.demo||Te.beep()),n.hitT=Math.sin(s*50)>0?.08:0):n.warn=!1}let u=n.ox,f=n.type==="dart"?3.6:1.9;if(n.ox=ke(n.ox,l,f,t),n.oy=ke(n.oy,c,f,t),n.vx=ke(n.vx,(n.ox-u)/Math.max(t,1e-4),8,t),r.set(e.x+n.ox,a+n.oy,o?-1.5:0),n.body.rotation.z=n.type==="dart"?0:nn(-n.vx*.045,-.5,.5)*(o?.3:1),n.type==="dart"?(n.body.rotation.y=Math.PI,n.body.rotation.z=nn((n.oy-(n.py??n.oy))/Math.max(t,1e-4)*-.06,-.8,.8),n.py=n.oy,n.body.rotation.x=Math.sin(s*3)*.15,Math.random()<40*t&&this.fx.add({x:r.x+1.2,y:r.y,z:0,vx:e.v+6,vy:0,s:.16,s1:.4,life:.4,col:[.2,.1,.12],heat:1.2,a:.6})):n.body.rotation.y=Math.sin(s*1.3)*.25,n.head.rotation.z=Math.sin(s*3+n.ph)*.08,n.lights.forEach((d,p)=>d.scale.setScalar(.55+.75*Math.max(0,Math.sin(s*7-p*.63*(o?2:1))))),n.hitT=Math.max(0,n.hitT-t),n.hull.emissive.setScalar(n.hitT*7),n.hp<=n.max/2&&Math.random()<22*t&&(this.fx.sparks(r.x,r.y,.4,"#ffb13d",2,4,[e.v,1,0],.04),this.fx.add({x:r.x,y:r.y+.3,z:.2,vx:e.v*.6,vy:1.4,s:.25,s1:.9,life:.7,col:[.1,.09,.11],a:.5})),n.cool-=t,n.cool<=0&&!h&&s>1&&!e.dead&&n.type!=="dart"){n.cool=o?n.hp<n.max*.5?.95:1.4:n.type==="bomber"?2.6:3.3,n.eyes.forEach(p=>p.scale.setScalar(1.35));let d=r.y-(o?1.2:.4);if(o)for(let p of[-1,1])this.shot("bomb",r.x+p*1.9,d,e.v+(Math.random()-.42)*7,1);else this.shot("bomb",r.x,d,e.v+nn(-n.ox*.35+1,-3,3),.5);this.fx.light(r.x,d,.8,n.color,40,.2),this.demo||Te.bomb()}n.eyes.forEach(d=>d.scale.setScalar(ke(d.scale.x,1,5,t))),n.type==="dart"&&Math.abs(n.ox-.1)<1.7&&n.oy<e.y-a+1.75&&n.oy>e.y-a-.1&&(this.kill(n),this.die("dart")),h&&Math.abs(n.ox)>28&&(n.gone=!0)}this.foes=this.foes.filter(n=>n.gone?(this.drop(n),!1):!0)}kill(t){t.gone=!0;let e=t.root.position,n=t.type==="boss";if(this.addScore(Du[t.type],e.x,e.y+1),this.earn(wc[t.type]),this.fx.boom(e.x,e.y,0,n?3:t.type==="bomber"?1.5:1.15,t.color,this.p.v*.8),this.fx.chunks(e.x,e.y,0,n?60:14,"#"+t.hull.color.getHexString(),n?2:.9,this.p.v*.7),Te.boom(n?2:.8),n){this.boss=null,this.bossDead=!0,this.ui.boss(0),this.finishX=Math.max(Ei*Me,this.p.x+60),this.slow=.15,this.fx.flash=.35,this.fx.shake=1.2;for(let s=0;s<8;s++)this.later(.12+s*.13,()=>this.fx.boom(this.p.x+6+(Math.random()-.5)*9,this.p.y+8+(Math.random()-.5)*4,0,1.4,t.color,this.p.v))}}later(t,e){(this.queue??=[]).push({t:this.time+t,f:e})}projectiles(t){this.queue=(this.queue||[]).filter(n=>n.t>this.time?!0:(n.f(),!1));let e=this.p;for(let n of this.shots){let s=n.root.position;if(n.life-=t,n.kind==="bomb"){n.vy-=Ya*t,n.life=1,Math.random()<50*t&&this.fx.sparks(s.x,s.y,0,"#ffb13d",1,1,[n.vx*.6,1,0],.05),n.ball.scale.setScalar(1+.2*Math.sin(this.time*30));let r=Rn(s.x),a=(n.vy+Math.sqrt(n.vy*n.vy+2*Ya*Math.max(0,s.y-r)))/Ya,o=s.x+n.vx*a;n.mark.position.set(o-s.x,Un(o,0)+.06-s.y,0),n.mark.scale.setScalar(.75+.5*a)}if(s.x+=n.vx*t,s.y+=n.vy*t,n.life<=0){n.gone=!0;continue}if(n.home!==void 0){n.home+=t;let r=n.home>.18&&this.target(s);if(r){let a=r.x+(this.foes.length?this.p.v*.05:0)-s.x,o=r.y-s.y,l=Math.hypot(a,o)||1,c=1-Math.exp(-9*t);n.vx+=(a/l*34+e.v*.6-n.vx)*c,n.vy+=(o/l*34-n.vy)*c}n.root.rotation.z=Math.atan2(n.vy,n.vx-e.v*.6)-Math.PI/2,Math.random()<70*t&&this.fx.sparks(s.x,s.y,0,this.fire===5?Ec[Math.random()*5|0]:Os[4],1,2,[e.v*.5,0,0],.06),s.y<Rn(s.x)&&(n.gone=!0)}if(n.kind==="p"){for(let r of this.obs)if(!r.gone&&r.type!=="hole"&&Math.abs(r.x-s.x)<r.r*.85+.35&&s.y-r.y<(r.type==="mine"?.95:r.type==="tank"?1.8:r.r*1.55)){this.hitObs(r,s.x,s.y,n.dmg),n.home!==void 0&&this.fx.boom(s.x,s.y,0,.6,Os[4],e.v*.6),n.gone=!0;break}if(n.gone)continue;for(let r of this.foes){let a=r.type==="boss"?3.6:r.type==="bomber"?1.35:1.1;if(r.t>0&&Math.abs(r.root.position.x-s.x)<a&&Math.abs(r.root.position.y-s.y)<(r.type==="boss"?1.5:.7)){n.gone=!0,r.hp-=n.dmg,r.hitT=.12,n.home!==void 0&&this.fx.boom(s.x,s.y,0,.6,Os[4],e.v*.6),this.fx.sparks(s.x,s.y,.3,r.color,10,8,[e.v,-2,1]),Te.hit(),r.type==="boss"&&(this.ui.boss(r.hp/r.max),this.fx.shake=Math.max(this.fx.shake,.05)),r.hp<=0&&this.kill(r);break}}if(n.gone)continue;for(let r of this.shots)if(r.kind!=="p"&&!r.gone&&Math.abs(r.root.position.x-s.x)<.75&&Math.abs(r.root.position.y-s.y)<.75){r.gone=n.gone=!0,this.fx.boom(s.x,s.y,0,.5,"#ffc870",e.v*.8),this.addScore(Du[r.kind==="e"?"bolt":"bomb"],s.x,s.y),Te.hit();break}}else{if(!e.dead&&Math.abs(s.x-e.x)<1.45&&s.y>e.y+.25&&s.y<e.y+1.5){n.gone=!0,this.fx.boom(s.x,s.y,.3,.8,"#ff8a4a",e.v),this.die(n.kind);continue}let r=Un(s.x,0);n.kind==="bomb"&&s.y<r+.15&&(n.gone=!0,this.fx.boom(s.x,r+.2,0,.95,"#ffb13d"),this.fx.dust(s.x,r,.4,14,1.6),this.fx.chunks(s.x,r,.2,10,"#8f858c",.7),this.demo||Te.boom(.6),this.stage>0&&s.x>e.x+11&&!this.obs.some(a=>Math.abs(a.x-s.x)<17)&&!this.arches.some(a=>Math.abs(a.x-s.x)<8)&&this.spawnGround({type:"crater",x:s.x,r:1.45}))}}this.shots=this.shots.filter(n=>n.gone?(this.scene.remove(n.root),!1):!0)}stardust(t){let e=this.p,n=this.course.dust,s=this.lv("magnet")?7.5:0,r=e.y+1.1,a=this.dustO,o=e.v>Dp&&!this.demo;for(o!==this.hot&&(this.hot=o,this.dustM.material=o?this.hotM:this.coolM);this.di<n.length&&n[this.di].x<e.x+40;){let l=n[this.di++];this.dust.length<64&&this.dust.push({x:l.x,y:Rn(l.x)+l.y})}this.dust=this.dust.filter(l=>{let c=e.x-l.x,h=r-l.y,u=Math.hypot(c,h);if(e.dead)return!0;if(u<s&&(l.held=!0),l.held){let f=Math.min(1,(e.v+16)*t/Math.max(u,.01));l.x+=c*f,l.y+=h*f}return Math.abs(c)<1.7&&Math.abs(h)<1.4?(this.fx.sparks(l.x,l.y,.3,"#ffd45e",6,4,[e.v,1,0],.03),this.earn(o?2:1),o&&this.ui.pop(2,l.x,l.y+1,0),this.demo||Te.dust(this.streak++),!1):c>6?(l.held||(this.streak=0),c<24):!0}),this.dustM.count=this.dust.length,this.dust.forEach((l,c)=>{a.position.set(l.x,l.y+Math.sin(this.time*3+l.x)*.07,0),a.rotation.y=this.time*3+l.x,a.updateMatrix(),this.dustM.setMatrixAt(c,a.matrix)}),this.dustM.instanceMatrix.needsUpdate=!0,this.bubbleK=ke(this.bubbleK,this.shield&&!e.dead?1:0,9,t),this.bubble.visible=this.bubbleK>.02,this.bubble.position.set(e.x+.1,r+.15,0),this.bubble.scale.setScalar(this.bubbleK*(1+Math.sin(this.time*4)*.015))}archways(t){for(let e of this.arches){let n=e.root.userData;n.plate.rotation.y=Math.sin(this.time*.9)*.35-.62,n.plate.position.y=4.9+Math.sin(this.time*2)*.09,e.hit&&(e.hit+=t,n.film.material.uniforms.a.value=.35+3*Math.exp(-e.hit*5)),!e.hit&&this.p.x>e.x&&!this.p.dead&&(e.hit=.001,this.fx.ring(e.x,this.p.y+2,0,"#fff",7),this.fx.sparks(e.x,this.p.y+3.5,0,"#"+n.film.material.uniforms.c.value.getHexString(),40,10,[this.p.v,2,0]),this.fx.wave(e.x,this.p.y+2,0,.4),this.state==="play"&&this.reach(e.n))}this.arches=this.arches.filter(e=>e.x>this.p.x-40?!0:(this.drop(e),!1))}reach(t){this.letter=t,this.addScore(500,this.p.x,this.p.y+4),this.earn(wc.beacon),this.shield=this.lv("shield")>0,t===Ei&&this.garage.won(),this.save();let e=Nn[this.stage];if(t<e.to){Te.letter(),this.ui.letter(Ua[t-1]);return}let n=Math.round(this.stageTime),s=Math.max(0,e.par+12-n)*100+1e3;if(this.addScore(s),this.foes.forEach(a=>{a.t=Math.max(a.t,11)}),Te.clear(),t===Ei){this.state="win",this.record(),this.ui.win(this,s);for(let a=0;a<26;a++)this.later(.3+a*.4,()=>this.fx.boom(this.p.x+4+(Math.random()-.5)*18,this.p.y+7+Math.random()*4,-4,1.1,["#ffc860","#4df3ff","#ff7ccb","#9bff9a"][a%4],this.p.v));return}this.state="clear",this.clearT=4.4;let r=this.fire;this.stage++,Lu(this.stage),this.ui.clear(e,this.stage,n,e.par,s),this.fire>r&&this.later(4.6,()=>{this.ui.toast(`Firepower up: <b>${vy[this.fire]}</b>`),this.fx.ring(this.p.x,this.p.y+1.2,0,Os[this.fire],6),this.fx.light(this.p.x,this.p.y+1.5,1.5,Os[this.fire],90,.5),Te.extra()})}record(){this.save(),this.score>this.best?(this.best=this.score,localStorage.setItem("moonvibepatrol.best",this.best),this.newBest=!0):this.newBest=!1}vent(t){for(let[e,n,s,r]of Er)Math.abs(e-this.p.x-6)<34&&(Math.random()<5*t&&this.fx.add({x:e,y:n,z:s,vx:.5,vy:2.2*r,vz:0,s:.35*r,s1:1.7*r,life:3.2,col:[.16,.12,.13],a:.42,heat:.55,drag:.35}),Math.random()<5*t&&this.fx.sparks(e,n,s,"#ff7a2a",2,3*r,[.4,5*r,0],.045));(this.stage===4||this.stage===1)&&Math.random()<16*t&&this.fx.add({x:this.p.x+6+(Math.random()-.5)*34,y:this.p.y+Math.random()*7,z:-Math.random()*14,vx:.3,vy:.35,s:.035,s1:.03,life:4,col:this.stage===4?[.5,1,.55]:[.3,.9,1],heat:5,spark:.001}),this.stage===3&&Math.random()<22*t&&this.fx.add({x:this.p.x+6+(Math.random()-.5)*36,y:this.p.y+Math.random()*2,z:3-Math.random()*16,vx:-1.2,vy:1.6+Math.random(),s:.035,s1:.01,life:3.5,col:[1,.4,.1],heat:8,spark:.05})}animate(t,e,n){let s=this.p,r=this.rv,a=this.time,o=n&&!s.dead?s.v:0;if(s.dead)return;let l=0,c=0,h=s.y;r.root.position.set(s.x,h,0),r.parcel.rotation.y=this.time*1.6,r.parcel.position.y=r.parcelY+Math.sin(this.time*2.4)*.05,r.wheels.forEach((T,M)=>{let x=s.x+T.x*En,b=Un(x,T.s*1.12*En),P=s.air?Math.min(0,Math.max(-.26,b-h))+0:nn(b-h,-.7,.5);T.y=ke(T.y,P,s.air?9:26,t),T.p.position.y=_c+(s.air?Math.max(T.y,b-h):T.y)/En,T.w.rotation.z-=o/(_c*En)*t,M>3&&(l+=T.y/2),M<2&&(c+=T.y/2),!s.air&&o&&T.s>0&&Math.random()<o*1.3*t&&this.fx.dust(x-.35,b+.08,T.s*.8,1,.42+o*.03,void 0,[-o*.12,.5,.5]),!s.air&&o&&Math.random()<o*.25*t&&this.fx.chunks(x-.3,b+.06,T.s*.8,1,"#8f858c",.22,-1.5)});let u=s.air?nn(s.vy*.022,-.2,.24):Math.atan2(l-c,2.7)+s.thr*.035;s.pv+=(-(s.pitch-u)*95-s.pv*11)*t,s.pitch+=s.pv*t,s.sv+=(-s.sq*150-s.sv*11)*t,s.sq=nn(s.sq+s.sv*t,-.34,.3),r.body.position.y=s.sq+(s.air?0:(l+c)*.35)+Math.sin(a*27)*.006*o/13,r.body.rotation.z=s.pitch;let f=s.sq*.35;r.body.scale.set(1-f*.5,1+f,1-f*.4),r.body.rotation.x=Math.sin(a*3.1)*.012,s.av+=(-(s.ant-(-s.pitch*1.6-s.sq*1.2-(s.v-9)*.02))*130-s.av*4)*t,s.ant+=s.av*t,r.ant.rotation.z=s.ant,r.tip.visible=Math.sin(a*6)>-.4,this.muzzle=ke(this.muzzle||0,0,16,t),r.turret.position.y=r.turretY-this.muzzle*.09,r.turret.scale.setScalar(1+this.fire*.09);let d=Math.max(0,s.thr)*(1+this.lv("boost")*.35)*(.85+.15*Math.sin(a*70)),p=s.air&&s.vy>0?1:s.air?.25:0;r.jets.forEach(T=>T.scale.set(.8+d*.5,Math.max(.01,.25+d*1.9),.8+d*.5).multiplyScalar(o?1:.01)),r.lifters.forEach((T,M)=>{let x=ke(T.scale.y,p*(1+.25*Math.sin(a*60+M)),16,t);T.scale.set(.6+x*.5,Math.max(.01,x),.6+x*.5)}),d>.4&&Math.random()<60*t&&this.fx.sparks(s.x-2.1,s.y+.95,(Math.random()<.5?-1:1)*.3,"#58b8ff",1,2,[-4,0,0],.04);let _=null,g=1e9;for(let T of this.foes){let M=Math.abs(T.ox);T.t>0&&M<g&&M<14&&(g=M,_=[T.ox,T.oy])}let m=this.obs.find(T=>T.x>s.x+2&&T.x<s.x+13&&!T.gone);!_&&m&&(_=[m.x-s.x,.3]);let v=_?Math.atan2(_[1]-1.7,Math.max(1,_[0])):Math.sin(a*.6)*.1,w=_?-.3:-.55+Math.sin(a*.45)*.3;r.head.rotation.y=ke(r.head.rotation.y,w,7,t),r.head.rotation.z=ke(r.head.rotation.z,nn(v*.6,-.3,.7),7,t)+s.sv*.004,r.pilot.position.y=-.02-s.sq*.35,r.pilot.rotation.z=-s.pitch*.5,s.blink-=t,s.blink<0&&(s.blink=1.8+Math.random()*3);let S=s.blink<.11?.1:s.air?1.18:1;r.eyes.forEach(T=>{T.scale.y=ke(T.scale.y,S,30,t),T.userData.look.rotation.z=nn(v*.5,-.35,.5)}),r.brows.forEach(T=>{T.position.y=ke(T.position.y,s.air?.2:_?.135:.16,12,t)}),r.mouth.scale.set(1,s.air?1.5:_?.3:1,1),r.show(!(s.inv>0&&this.state==="play"&&!this.auto&&Math.sin(a*38)>.55)),this.tracks.forEach(T=>T.push(s.x-1.4,!s.air,Un))}camera(t){let e=this.p,n=this.cam;n.x=e.x,n.y=ke(n.y,Rn(e.x)+(e.air?(e.y-Rn(e.x))*.16:0),5,t),n.lead=ke(n.lead||0,e.thr,2,t)}};var My="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ac=`uniform sampler2D tDepth; uniform mat4 pInv; 
vec3 vpos(vec2 u){ vec4 p=pInv*vec4(vec3(u,textureLod(tDepth,u,0.).r)*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,Rc=class{constructor(t){this.r=t,this.cam=new Ps(-1,1,1,-1,0,1),this.quad=new he(new wn(2,2)),this.quad.frustumCulled=!1,this.scene=new Ji,this.scene.add(this.quad),this.waves=Array.from({length:4},()=>new Ee(0,0,0,0));let e=(s,r)=>new ze({vertexShader:My,fragmentShader:s,uniforms:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,{value:o}])),depthTest:!1,depthWrite:!1}),n=()=>new ct;this.ao=e(`varying vec2 v; uniform mat4 proj; uniform vec2 res; ${Ac}
      void main(){ vec3 p=vpos(v); if(-p.z>90.){ gl_FragColor=vec4(1.); return; }
        vec3 n=normalize(cross(dFdx(p),dFdy(p))); float rot=ign(gl_FragCoord.xy)*6.2832, occ=0.;
        float R=1.1, sr=R*proj[1][1]/-p.z*.5; 
        for(int i=0;i<14;i++){ float t=(float(i)+.5)/14., a=rot+float(i)*2.39996; 
          vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*sr*t; vec3 d=vpos(v+o)-p; float l=dot(d,d);
          occ+=max(0.,dot(d,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.,0.,l)*(.25+t); }
        gl_FragColor=vec4(vec3(clamp(1.-occ*.22,0.,1.)),1.); }`,{tDepth:null,pInv:null,proj:null,res:n()}),this.aoBlur=e("varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++) s+=texture2D(t,v+(vec2(x,y)+.5)*px).r; gl_FragColor=vec4(vec3(s/16.),1.); }",{t:null,px:n()}),this.dof=e(`varying vec2 v; uniform sampler2D t,tAO; uniform vec2 res; uniform float focus,amt,aoAmt,fogY,time; uniform vec3 fogC; uniform mat4 camW; ${Ac}
      float coc(float z){ float c=(z-focus)/z; return clamp(c<0.?-c*40.-6.:c*5.2-2.2,0.,c<0.?13.:2.5)*amt*res.y/1080.; }
      vec3 S(vec2 u){ return min(textureLod(t,u,0.).rgb*mix(1.,textureLod(tAO,u,0.).r,aoAmt),vec3(40.)); }
      void main(){ float z=-vpos(v).z, cc=coc(z); vec3 c=S(v); float tot=1., rad=.6, a=ign(gl_FragCoord.xy)*6.28; float mx=16.*amt*res.y/1080.;
        if(amt>0.) for(int i=0;i<44;i++){ rad+=.62*mx/16./max(rad*.11,.6); float on=step(rad,mx); a+=2.39996;
          vec2 u=v+vec2(cos(a),sin(a))*rad/res; float sz=-vpos(u).z, sc=coc(sz); if(sz>z) sc=clamp(sc,0.,cc*2.);
          float m=smoothstep(rad-.7,rad+.7,sc); c+=mix(c/tot,S(u),m)*on; tot+=on; }
        c/=tot; if(z<450.){ // aerial haze: starts behind the lane, pools near the ground and drifts
          vec3 w=(camW*vec4(vpos(v),1.)).xyz; float d=max(0.,z-focus-2.), h=exp(-max(0.,w.y-fogY)*.17), n=.8+.2*sin(w.x*.11+time*.22+1.7*sin(w.z*.13+w.y*.4));
          c=mix(c,fogC,min((1.-exp(-d*.017))*(.3+.7*h*n),.6)); }
        gl_FragColor=vec4(c,1.); }`,{fogC:null,fogY:0,time:0,camW:null,t:null,tAO:null,tDepth:null,pInv:null,res:n(),focus:20,amt:1,aoAmt:1}),this.down=e(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float thr;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*px).rgb,vec3(30.)); return c; }
      void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)); vec3 c=s(vec2(0));
        vec3 r=a*.15+b*.06+c*.16; if(thr>0.){ float l=max(r.r,max(r.g,r.b)); r*=smoothstep(thr*.55,thr*1.9,l); r/=1.+l*.04; } gl_FragColor=vec4(r,1.); }`,{t:null,px:n(),thr:0}),this.up=e(`varying vec2 v; uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(t,v+vec2(x,y)*px).rgb*float((2-abs(x))*(2-abs(y)))/16.; gl_FragColor=vec4(texture2D(b,v).rgb+c*k,1.); }`,{t:null,b:null,px:n(),k:1}),this.rays=e(`varying vec2 v; uniform sampler2D t; uniform vec2 sun; uniform float on; ${Ac}
      void main(){ vec2 d=(sun-v)/64.; vec2 u=v+d*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
        for(int i=0;i<64;i++){ float sky=step(.99999,texture2D(tDepth,u).r); vec2 q=u-sun; q.x*=1.7; c+=min(texture2D(t,u).rgb,vec3(3.))*sky*w*exp(-dot(q,q)*16.); w*=.972; u+=d; }
        gl_FragColor=vec4(c/64.*on,1.); }`,{t:null,tDepth:null,pInv:null,sun:n(),on:1}),this.final=e(`varying vec2 v; uniform sampler2D t,tB,tR; uniform vec2 res,sun; uniform float time,flash,ca,fade,sat,sunOn,bloomK; uniform vec4 waves[4]; uniform vec3 tint,sunCol; ${Ac}
      vec3 aces(vec3 x){ mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
        x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
      void main(){ vec2 u=v, as=vec2(res.x/res.y,1.); 
        for(int i=0;i<4;i++){ vec4 w=waves[i]; if(w.w<=0.) continue; vec2 d=(v-w.xy)*as; float l=length(d), k=smoothstep(.07,0.,abs(l-w.z)); u-=d/max(l,1e-3)/as*k*w.w*.045; }
        vec2 c=u-.5; float r2=dot(c,c); vec2 o=c*r2*ca;
        vec3 col=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);
        vec3 bl=texture2D(tB,u).rgb; col+=bl*bloomK; col+=texture2D(tR,u).rgb*sunCol*.62;
        if(sunOn>0.){ vec2 s=sun-.5, p=v-.5; vec3 f=vec3(0.); // soft lens ghosts and an anamorphic streak
          for(int i=0;i<5;i++){ float k=-.35-float(i)*.33; float R=.03+.028*float(i*i%5); float l=length((p-s*k)*as); f+=smoothstep(R,R*.82,l)*(.35+.65*smoothstep(0.,R,l))*mix(vec3(1.,.5,.3),vec3(.3,.7,1.),fract(float(i)*.37))*.022; }
          vec2 q=(v-sun)*as; f+=sunCol*exp(-abs(q.y)*220.)*exp(-abs(q.x)*3.4)*.22; col+=f*sunOn; }
        col=col*(1.+flash*1.4)+tint*flash*.16; 
        col*=1.-smoothstep(.12,.95,r2*1.9)*.62; 
        col=aces(col*1.12); 
        float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,sat); 
        col=mix(col,col*col*(3.-2.*col),.42); col+=vec3(-.004,0.,.012)*(1.-l);
        col=mix(col*12.92,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        col+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453)-.5  )*.012;
        gl_FragColor=vec4(col*fade,1.); }`,{t:null,tB:null,tR:null,tDepth:null,pInv:null,res:n(),sun:n(),time:0,flash:0,ca:.03,fade:1,sat:1.1,sunOn:1,bloomK:.5,waves:this.waves,tint:new Tt(1,.8,.6),sunCol:new Tt}),this.targets=[]}size(t,e,n){this.targets.forEach(r=>{r.depthTexture?.dispose(),r.dispose()}),this.targets=[];let s=(r,a,o={})=>{let l=new yn(Math.max(1,r|0),Math.max(1,a|0),{type:Dn,depthBuffer:!1,...o});return this.targets.push(l),l};this.w=t,this.h=e,this.q=n,this.main=s(t,e,{depthBuffer:!0,samples:n.aa,depthTexture:new ti(t,e,cn)}),this.dofRT=s(t,e),this.aoA=s(t/2,e/2,{type:ln}),this.aoB=s(t/2,e/2,{type:ln}),this.raysRT=s(t/4,e/4),this.mips=[],this.ups=[];for(let r=1;r<=6;r++)this.mips.push(s(t>>r,e>>r)),r<6&&this.ups.push(s(t>>r,e>>r))}pass(t,e,n){for(let s in n){let r=t.uniforms[s];r.value?.isVector2&&Array.isArray(n[s])?r.value.set(...n[s]):r.value=n[s]}this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n){let{w:s,h:r}=this,a=this.main.depthTexture,o=e.projectionMatrixInverse;this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(t,e),this.q.ao&&(this.pass(this.ao,this.aoA,{tDepth:a,pInv:o,proj:e.projectionMatrix,res:[s,r]}),this.pass(this.aoBlur,this.aoB,{t:this.aoA.texture,px:[2/s,2/r]})),this.pass(this.dof,this.dofRT,{t:this.main.texture,tAO:this.aoB.texture,aoAmt:this.q.ao?.9:0,tDepth:a,pInv:o,res:[s,r],fogC:n.fogC,fogY:n.fogY,time:n.time,camW:e.matrixWorld,focus:n.focus,amt:this.q.dof?n.dof:0});let l=this.dofRT;this.mips.forEach((c,h)=>{this.pass(this.down,c,{t:l.texture,px:[1/l.width,1/l.height],thr:h?0:1.15}),l=c});for(let c=4;c>=0;c--)this.pass(this.up,this.ups[c],{t:l.texture,b:this.mips[c].texture,px:[1/l.width,1/l.height],k:.95}),l=this.ups[c];this.q.rays&&this.pass(this.rays,this.raysRT,{t:this.dofRT.texture,tDepth:a,pInv:o,sun:n.sun,on:n.sunOn}),this.pass(this.final,null,{t:this.dofRT.texture,tB:l.texture,tR:this.raysRT.texture,tDepth:a,pInv:o,res:[s,r],sun:n.sun,sunOn:n.sunOn*n.sunVis,time:n.time,flash:n.flash,ca:n.ca,fade:n.fade,sat:n.sat,tint:n.tint,sunCol:n.sunCol})}};var Pc=[{px:45e4,aa:0,ao:!1,dof:!1,rays:!1,shadow:1024},{px:9e5,aa:0,ao:!1,dof:!1,rays:!0,shadow:2048},{px:15e5,aa:4,ao:!0,dof:!1,rays:!0,shadow:2048},{px:24e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096},{px:52e5,aa:4,ao:!0,dof:!0,rays:!0,shadow:4096}],Cc=19.5,Ic=class{level=Pc.length-1;done=!1;limit=Cc;seen=[];buf=[];sum=0;wait=500;set(t){let e=t!==this.level;return this.level=t,e&&(this.wait=250),e}frame(t){if(this.wait>0)return this.wait-=t,!1;this.buf.push(t),this.sum+=t;let[e,n]=this.done?[90,3e3]:[24,600];if(this.buf.length<e&&(this.sum<n||this.buf.length<4))return!1;let s=this.buf.sort((l,c)=>l-c).slice(0,Math.max(3,Math.floor(this.buf.length*.9))),r=s.reduce((l,c)=>l+c)/s.length;if(this.buf=[],this.sum=0,this.done)return r>this.limit&&this.level>0&&this.set(this.level-1);if(this.seen.push({level:this.level,m:r}),r>Cc&&this.level>0)return this.set(r>100?0:Math.max(0,this.level-(r>45?2:1)));let a=Math.min(...this.seen.map(l=>l.m)),o=r<=Cc?{level:this.level,m:r}:this.seen.find(l=>l.m<=a*1.1);return this.done=!0,this.limit=Math.max(Cc,o.m*1.25),this.set(o.level)}};var te=i=>document.querySelector(i),Ka=new URLSearchParams(location.search),Ti;try{Ti=new rc({canvas:te("#c"),powerPreference:"high-performance",antialias:!1,stencil:!1})}catch{throw te("#load").textContent="This game needs WebGL 2. Please turn on hardware acceleration in your browser.",new Error("WebGL 2 unavailable")}Ti.shadowMap.enabled=!0;Ti.shadowMap.type=Ls;Ti.toneMapping=Gn;Ti.setClearColor(0);var oi=new Ji,We=new sn(38,1,.5,1200);oi.add(We);oi.fog=new Kr(0,.007);var gn=new fr("#fff",5);gn.castShadow=!0;Object.assign(gn.shadow.camera,{left:-36,right:40,top:20,bottom:-20,near:1,far:130});gn.shadow.bias=-4e-4;gn.shadow.normalBias=.035;gn.shadow.radius=2.2;oi.add(gn,gn.target);var Lr=new fr("#fff",1),Oc=new xa("#fff","#444",.5);oi.add(Lr,Lr.target,Oc);var Pr=new pc(oi),Bc=new Rc(Ti),Fn=(i,t)=>te(i).classList.toggle("on",t),us=i=>i.toLocaleString("en-US"),Gi=new I,Za=(i,t)=>{i.innerHTML=t,i.classList.remove("go"),i.offsetWidth,i.classList.add("go")},ku={pop(i,t,e,n){Gi.set(t,e,n).project(We);let s=document.createElement("i");s.className="pop",s.textContent="+"+i,s.style.left=(Gi.x*.5+.5)*100+"%",s.style.top=(.5-Gi.y*.5)*100+"%",te("#pops").append(s),setTimeout(()=>s.remove(),900)},toast(i){Za(te("#toast"),i)},letter(i){Za(te("#toast"),`Beacon <b>${i}</b>`)},stage(i,t){Za(te("#banner"),`<small>${ae.night>1?`Night ${ae.night}, sector`:"Sector"} ${t}</small><strong>${i.name}</strong><em>${i.sub}</em>`),te("#course").innerHTML="<u></u>"+Array.from({length:i.to-i.from},(e,n)=>`<b style="left:${(n+1)/(i.to-i.from)*100}%">${Ua[i.from+n]}</b>`).join("")},clear(i,t,e,n,s){Za(te("#tally"),`<small>Sector ${t} clear</small><strong>${i.name}</strong><p><span>Your time</span><b>${e}s</b></p><p><span>Target</span><b>${n}s</b></p><p><span>Bonus</span><b>+${us(s)}</b></p>`)},boss(i){Fn("#boss",i>0),te("#boss i").style.width=i*100+"%"},wipe(i){ks=0,setTimeout(()=>{i(),ks=1},420)},over(i){Np("Parcel lost",`${i.letter} of 20 beacons lit. ${i.close()}.`,i),te("#again").textContent="Try again"},win(i,t){setTimeout(()=>{Np("The lights are back on","All 20 beacons lit, and your star is home. But another star just fell, and the saucers saw it too.",i),te("#again").textContent=`Start night ${i.garage.night}`},5200),Za(te("#banner"),"<small>Beacon 20</small><strong>Special delivery</strong><em>Signed for</em>")}};function Np(i,t,e){Object.keys(e.input).forEach(r=>e.input[r]=0),te("#end h2").textContent=i,te("#end p").textContent=t,te("#end .s").textContent=us(e.score),te("#end .b").textContent=e.newBest?"New best score":"Best "+us(e.best);let n=te("#run"),s=r=>r/(Nn.at(-1).to*Me)*100+"%";n.hidden=e.state==="win",n.querySelector("u").style.width=s(e.far),n.querySelector("b").style.left=s(e.garage.far),n.querySelector("span").textContent=e.garage.far>Math.floor(e.far)?"The line marks your furthest":"Your furthest yet",Gu(),Hu=performance.now(),Fn("#end",!0),te("#end").scrollTop=0,Fn("#hud",!1),ku.boss(0),te("#again").focus({preventScroll:!0})}var Hu=0;function Gu(){let i=ae.garage,t=ae.demo?"":`+${us(ae.run)} this run. `;document.querySelectorAll(".purse").forEach(e=>{e.innerHTML=`<b>${us(i.dust)} stardust.</b> ${t}${i.goal()}`}),document.querySelectorAll(".cards").forEach(e=>{e.innerHTML=Ga.map(n=>{let s=i.next(n.id),r=i.lv[n.id],a=n.levels.length,o=s&&i.dust>=s.cost;return`<button data-buy="${n.id}" class="${o?"can":""}" ${o?"":"disabled"}><small><i>${a>1?n.name:"Gear"}</i>${a>1?`<i>${r}/${a}</i>`:""}</small><strong>${s?s.name:n.levels[a-1][0]}</strong><em>${s?s.does:n.id==="spare"?"Packed for your next run.":n.levels[a-1][1]}</em><span>${s?`${s.cost} stardust`:n.id==="spare"?"Ready":"Complete"}</span></button>`}).join("")})}function Vu(){let i=ae.garage;te("#best").textContent=ae.best?"Best "+us(ae.best):"",te("#tale").textContent=i.night>1?`Night ${i.night}. Another star has fallen, and the beacons are dark again. Get it home before the saucers do.`:"The saucers have put out the moon\u2019s 20 beacons. You have the last fallen star. Drive it home and light them all again."}var ja=0,ks=1,fs=!1,ae=new Tc(oi,Pr,ku),zs=new Qt;{let i=new Tn({color:"#ffd08a",roughness:.2,metalness:.8,clearcoat:1,emissive:"#ff9a4a",emissiveIntensity:.16,envMapIntensity:2}),t=new Tn({color:"#f0386b",roughness:.25,metalness:.15,clearcoat:1,clearcoatRoughness:.04,emissive:"#ff1f5e",emissiveIntensity:.32,envMapIntensity:1.8}),e=Fe(Ba("MOON VIBE",.2,.52),i,zs,!1),n=Fe(Ba("PATROL",.2,.52),t,zs,!1);e.position.y=.95,n.position.y=-.95,e.scale.set(.72,1.05,1.3),n.scale.set(1,1.05,1.3)}We.add(zs);var Sy=new vr(Ti),kc=new Ji,zp=Pr.sky.clone();kc.add(zp);zp.scale.setScalar(50);var kp=new he(new ws(60,32).rotateX(-Math.PI/2).translate(0,-4,0),new kn);kc.add(kp);var Nu=(i,t,e,n,s,r)=>{let a=new he(new wn(i,t),new kn({color:new Tt(r,r,r),side:Je}));return a.position.set(e,n,s),a.lookAt(0,0,0),kc.add(a),a},Uu=[Nu(26,7,4,20,14,3.6),Nu(5,16,24,8,12,2.4),Nu(5,14,-26,7,6,1.6)],Up;function by(){let i=Pr.sky.material.uniforms.disc;i.value=0,kp.material.color.copy(_e.ground).multiplyScalar(.3).lerp(_e.haze,.25),Uu[0].material.color.copy(_e.sunCol).multiplyScalar(3.4),Uu[1].material.color.copy(_e.fill).multiplyScalar(2.6),Uu[2].material.color.copy(_e.hor).multiplyScalar(2.2);let t=Sy.fromScene(kc,.02,.1,120);i.value=1,oi.environment=t.texture,Up?.dispose(),Up=t}var Ey=new Tt("#fff4e6"),Hp=new Tt,_e=op(Da[0]),Bs=0,Ja=0,zc=!0,ai=new I,Lc=new I,Fu=new I,Ir=new I,Ou=new I,Rr=new I,Dc=new I;function to(i,t){if(ae.stage!==Ja&&(Ja=ae.stage,Bs=3.2),t)_u(_e,Da[Ja],1),Bs=0,zc=!0;else if(Bs>0){let n=Bs;Bs-=i,_u(_e,Da[Ja],nn(i/Math.max(n,i))),(Math.floor(n*2)!==Math.floor(Bs*2)||Bs<=0)&&(zc=!0)}_e.sun.normalize(),_e.earth.normalize(),Hp.copy(_e.haze).lerp(_e.hor,.3).multiplyScalar(.8),An.dust.value.copy(_e.ground).multiplyScalar(.8),oi.fog.color.copy(_e.haze).multiplyScalar(.62),oi.fog.density=_e.hazeD,gn.color.copy(_e.sunCol),gn.intensity=_e.sunI,Lr.color.copy(_e.fill).lerp(Ey,.45),Lr.intensity=_e.fillI*1.9,Oc.color.copy(_e.mid).lerp(_e.hor,.35),Oc.groundColor.copy(_e.ground).multiplyScalar(.5),Oc.intensity=.45,oi.environmentIntensity=.5;let e=ae.fx;e.u.sun.value.copy(ai),e.u.sunC.value.copy(_e.sunCol).multiplyScalar(_e.sunI*.32),e.u.amb.value.copy(_e.haze).lerp(_e.fill,.4).multiplyScalar(.55),e.dustCol=[_e.ground.r*.95,_e.ground.g*.95,_e.ground.b*.95]}function wy(i,t){ai.copy(_e.sun),ai.y=.62,ai.z*=.72,ai.x*=1.25,ai.normalize(),Lc.set(0,1,0).cross(ai).normalize(),Fu.copy(ai).cross(Lc);let e=Ir.set(i+2,t,-5),n=76/gn.shadow.mapSize.x*2,s=Math.round(e.dot(Lc)/n)*n,r=Math.round(e.dot(Fu)/n)*n,a=e.dot(ai);e.set(0,0,0).addScaledVector(Lc,s).addScaledVector(Fu,r).addScaledVector(ai,a),gn.target.position.copy(e),gn.position.copy(e).addScaledVector(ai,64),Lr.target.position.set(i,t,0),Lr.position.set(i+9,t+11,16)}var wi=1,Nc=38,Cr={p:new I,l:new I};function Ty(i,t){let e=ae,n=e.p,s=e.cam,r=e.state==="title";wi=ke(wi,r?1:0,2.2,i);let a=wi<.002?0:wi*wi*(3-2*wi),o=We.aspect,l=nn(1.62/o,1,3.2);if(Cr.p.set(s.x+5.9+s.lead*.9,s.y+4.4+(l-1)*5,19.6*l+s.lead*.6),Cr.l.set(s.x+6.5+s.lead*1.2,s.y+4.75+(l-1)*1.8,0),e.state==="win"){let u=Math.min(1,e.winT=(e.winT||0)+i*.2);Cr.p.lerp(Ir.set(s.x+6,s.y+2,8.2),u),Cr.l.lerp(Ir.set(s.x+.8,s.y+2.4,0),u)}else e.winT=0;if(Rr.copy(Cr.p),Ou.copy(Cr.l),a){let u=Math.sin(t*.13)*.16;Rr.lerp(Ir.set(s.x+5+u*5,s.y+1.35+Math.sin(t*.21)*.2,7.1*(.6+.4*l)),a),Ou.lerp(Ir.set(s.x+.4,s.y+2.35,0),a)}let c=e.fx.shake;Rr.x+=os(t*17,1)*c,Rr.y+=os(t*19,7)*c,We.position.copy(Rr),We.lookAt(Ou),We.rotation.z+=os(t*14,3)*c*.05-s.lead*.006,Nc=ke(Nc,38+Math.max(0,s.lead)*4+(r?2:0),3,i),Math.abs(We.fov-Nc)>.001&&(We.fov=Nc,We.updateProjectionMatrix()),We.updateMatrixWorld();let h=Math.min(1,o/1.25);return zs.visible=wi>.02,zs.position.set(-1.5*h*(o>1?1:0),(o>1?1.75:2.75)+(1-wi)*7,-11.5),zs.scale.setScalar(.6*h),zs.rotation.set(-.06+Math.sin(t*.7)*.025,.2+Math.sin(t*.5)*.07,0),Rr.distanceTo(Ir.set(n.x+(r?1:3),n.y+1,.5))}var Qa=new Ic;Pc[Ka.get("q")]&&(Qa.level=+Ka.get("q"));var Fp=0,Op=0;function Hc(){let i=innerWidth,t=innerHeight,e=Pc[Qa.level],n=Math.min(devicePixelRatio||1,2,Math.sqrt(e.px/(i*t)));document.body.dataset.quality=Qa.level,gn.shadow.mapSize.x!==e.shadow&&(gn.shadow.mapSize.set(e.shadow,e.shadow/2),gn.shadow.map?.dispose(),gn.shadow.map=null),Ti.setPixelRatio(n),Ti.setSize(i,t,!1),Fp=Math.floor(i*n),Op=Math.floor(t*n),Bc.size(Fp,Op,e),We.aspect=i/t,We.updateProjectionMatrix()}addEventListener("resize",Hc);var Bu=0,zu=0,Bp={};function Uc(i,t){Bp[i]!==t&&(Bp[i]=t,te("#"+i).textContent=t)}function Wu(i){if(Bu+=i,!fs){An.time.value+=i;let s=Math.ceil(i*24-1e-6);for(let r=0;r<s;r++)ae.update(i/s)}ja=ke(ja,ks,9,i);let t=ae,e=Ja;to(i,t.demo&&e!==t.stage);let n=Ty(fs?0:i,Bu);if(wy(t.p.x+6,t.cam.y),Pr.sky.position.copy(We.position),Pr.sky.scale.setScalar(600),Pr.apply(_e,We),!t.demo){Uc("score",us(t.score)),Uc("dust",us(t.garage.dust)),Uc("lives",String(t.lives)),Uc("time",String(Math.floor(t.stageTime)));let s=Nn[t.stage],r=te("#course u");r&&(r.style.width=nn((t.p.x/Me-s.from)/(s.to-s.from))*100+"%")}{let s=te("#charge"),r=t.state==="play"&&t.full<1/0;s.classList.toggle("on",r),r&&(Gi.set(t.p.x,t.p.y+3.5,0).project(We),s.style.left=(Gi.x*.5+.5)*100+"%",s.style.top=(.5-Gi.y*.5)*100+"%",s.classList.toggle("spent",t.spent),s.firstChild.style.width=nn(t.charge/t.full)*100+"%")}return n}function Xu(i){zc&&(by(),zc=!1),Dc.copy(We.position).addScaledVector(_e.sun,500).project(We);let t=Dc.x*.5+.5,e=Dc.y*.5+.5,n=Dc.z<1?1:0,s=nn((.62-Math.max(Math.abs(t-.5),Math.abs(e-.5)))*6);Bc.waves.forEach((a,o)=>{let l=ae.fx.waves[o];if(!l){a.w=0;return}Gi.copy(l.p).project(We),a.set(Gi.x*.5+.5,Gi.y*.5+.5,l.t*.55,l.k*(1-l.t)**1.5)});let r=ae.state==="dead"?1:0;Bc.render(oi,We,{focus:i,dof:We.aspect<1?0:1,sun:[t,e],sunOn:n,sunVis:s,fogC:Hp,fogY:ae.cam.y,time:Bu,flash:ae.fx.flash,ca:.006+Math.max(0,ae.cam.lead||0)*.05+ae.fx.shake*.03+r*.012,fade:ja,sat:1.12-r*.2-(fs?.5:0),tint:_e.sunCol,sunCol:_e.sunCol})}function Gp(i){requestAnimationFrame(Gp);let t=(i-zu)/1e3;zu=i,!document.hidden&&(Xu(Wu(Math.min(t,.1))),!fs&&!Ka.has("q")&&Qa.frame(t*1e3)&&Hc())}var $a={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"jump",ArrowUp:"jump",KeyW:"jump",KeyJ:"fire",KeyZ:"fire",KeyF:"fire",KeyX:"fire",ControlLeft:"fire"};function qu(i=0){Pu(),Fn("#title",!1),Fn("#end",!1),Fn("#hud",!0),ks=0,ae.state="wipe",document.activeElement?.blur(),setTimeout(()=>{ae.begin(i),to(0,!0),ks=1},380)}function Dr(i){i&&ae.state!=="play"&&ae.state!=="clear"||(fs=i,Fn("#pause",i),Cp(i),i?te("#resume").focus():document.activeElement?.blur())}var Fc=i=>te(i).classList.contains("on");addEventListener("keydown",i=>{if(i.repeat&&$a[i.code]){i.preventDefault();return}if(i.code==="KeyM"){Vp();return}if(i.code==="KeyP"||i.code==="Escape"){Dr(!fs);return}if(i.code==="Escape"&&Fc("#garage")){Yu(!1);return}if(!(fs||Fc("#garage")||Fc("#end")&&performance.now()-Hu<800||i.target.closest?.("button")&&(i.code==="Enter"||i.code==="Space"))){if((ae.state==="title"||Fc("#end"))&&(i.code==="Enter"||i.code==="Space")){i.preventDefault(),qu();return}$a[i.code]&&(ae.input[$a[i.code]]=1,i.preventDefault())}});addEventListener("keyup",i=>{$a[i.code]&&(ae.input[$a[i.code]]=0)});addEventListener("blur",()=>{Object.keys(ae.input).forEach(i=>ae.input[i]=0),Dr(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Dr(!0)});te("#c").addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&(ae.input.fire=1)});addEventListener("pointerup",i=>{i.pointerType==="mouse"&&(ae.input.fire=0)});document.querySelectorAll("[data-k]").forEach(i=>{let t=e=>n=>{n.preventDefault(),ae.input[i.dataset.k]=e,i.classList.toggle("dn",!!e)};i.addEventListener("pointerdown",t(1));for(let e of["pointerup","pointercancel","pointerleave"])i.addEventListener(e,t(0))});var Vp=()=>{te("#mute").setAttribute("aria-pressed",Rp())};te("#mute").onclick=i=>{Vp(),i.currentTarget.blur()};te("#pbtn").onclick=()=>Dr(!fs);te("#play").onclick=()=>qu();te("#again").onclick=()=>{performance.now()-Hu>800&&qu()};te("#resume").onclick=()=>Dr(!1);te("#quit").onclick=()=>{Dr(!1),ae.save(),Fn("#hud",!1),ku.boss(0),Fn("#title",!0),ae.begin(0,!0),Vu(),to(0,!0)};var Yu=i=>{Gu(),Fn("#garage",i),Fn("#title",!i),Vu(),te(i?"#back":"#play").focus({preventScroll:!0})};te("#shop").onclick=()=>Yu(!0);te("#back").onclick=()=>Yu(!1);document.querySelectorAll(".cards").forEach(i=>i.addEventListener("click",t=>{let e=t.target.closest("[data-buy]")?.dataset.buy;!e||!ae.garage.buy(e)||(ae.save(),Pu(),Te.extra(),Gu(),(i.querySelector(`[data-buy="${e}"]:not(:disabled)`)||(i.closest("#end")?te("#again"):te("#back"))).focus({preventScroll:!0}))}));Vu();matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch");Hc();to(0,!0);{let i=ae.prewarm();for(wi of[0,1])Xu(Wu(0));i()}te("#load").remove();Fn("#title",!0);Ka.has("debug")?Object.assign(window,{G:ae,dbg:{tick:Wu,draw:Xu,begin(i){ae.begin(i),to(0,!0),te("#title").style.display="none",Fn("#hud",!0),ja=ks=1,wi=0},setFade(i){ja=ks=i},camera:We,renderer:Ti,holes:qn,post:Bc,setQ(i){Qa.level=i,Hc()}}}):requestAnimationFrame(i=>{zu=i,Gp(i)});Ka.has("debug")&&(window.READY=!0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
