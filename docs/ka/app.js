var eu=[3,2.6,2.25,1.9,1.6,1.6],Of=[1.35,2,3],rc=20.5,kf=n=>n.sort((t,e)=>t-e)[n.length>>1],wa=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=eu.map((o,l)=>({pr:Math.min(e,o),low:l===eu.length-1})).filter((o,l,c)=>o.low||!l||o.pr!==c[l-1].pr);let i=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),i(...o)),r.resize=(o,l)=>{let c=r.samples;c>2&&o>innerWidth*2.45&&(r.samples=2),s(o,l),r.samples=c};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||rc,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=rc,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,Of[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let i=kf(this.f);this.f=[],this.judge(i,t)}judge(t,e){let i=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===i){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===rc&&this.from)this.goal=t*1.15,this.good=i;else return this.settle(i,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(i)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Ru=0,Uc=1,Cu=2;var Zr=1,Pu=2,lr=3,Mn=0,gi=1,$e=2,ws=0,cr=1,Fc=2,Oc=3,kc=4,Ts=5;var Es=100,Iu=101,Lu=102,Du=103,Nu=104,As=200,bn=201,Uu=202,Fu=203,Bc=204,is=205,Ou=206,ku=207,Bu=208,zu=209,Hu=210,Vu=211,Gu=212,Wu=213,qu=214,Qa=0,to=1,eo=2,tr=3,io=4,no=5,so=6,ro=7,zc=0,Xu=1,$u=2,Sn=0,Hc=1,Vc=2,Gc=3,Wc=4,qc=5,Xc=6,$c=7;var Yc=300,kn=301,ns=302,Jr=303,Kr=304,er=1e3,pn=1001,ao=1002,Pe=1003,Po=1004;var Zc=1005;var Be=1006,Yu=1007;var Bn=1008;var Pi=1009,Jc=1010,Kc=1011,hr=1012,Io=1013,ji=1014,Ii=1015,Li=1016,Lo=1017,Do=1018,Rs=1020,jc=35902,Qc=35899,th=1021,eh=1022,Qi=1023,gn=1026,wn=1027,No=1028,Uo=1029,ss=1030,Fo=1031;var Oo=1033,jr=33776,Qr=33777,ta=33778,ea=33779,ko=35840,Bo=35841,zo=35842,Ho=35843,Vo=36196,Go=37492,Wo=37496,qo=37488,Xo=37489,ia=37490,$o=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,jo=37812,Qo=37813,tl=37814,el=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,na=36285,fl=36286;var Lr=2300,oo=2301,Ka=2302,Cc=2303,Pc=2400,Ic=2401,Lc=2402;var Zu=3200;var ih=0,Ju=1,zn="",vi="srgb",Dr="srgb-linear",Nr="linear",ye="srgb";var ja=7680;var Ku=519,ju=512,Qu=513,td=514,sa=515,ed=516,id=517,nh=518,sh=519,nd=35044,ki=35048;var rh="300 es",Ui=2e3,Ur=2001;function Bf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function Hf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sd(){let n=Fr("canvas");return n.style.display="block",n}var iu={},ir=null;function ah(...n){let t="THREE."+n.shift();ir?ir("log",t,...n):console.log(t,...n)}function rd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=rd(n);let t="THREE."+n.shift();if(ir)ir("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=rd(n);let t="THREE."+n.shift();if(ir)ir("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function mn(...n){let t=n.join(" ");t in iu||(iu[t]=!0,Xt(...n))}function ad(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var od={[Qa]:Qa,[eo]:so,[io]:io,[tr]:no,[to]:to,[so]:eo,[ro]:ro,[no]:tr},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,lo=180/Math.PI;function ra(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Vf(n,t){return(n%t+t)%t}function oc(n,t,e){return(1-e)*n+e*t}function pl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*y;g<0&&(u=-u,f=-f,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);x=Math.sin(x*_)/b,o=Math.sin(o*_)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new q,nu=new mi,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],y=s[0],g=s[3],x=s[6],_=s[1],b=s[4],v=s[7],M=s[2],S=s[5],p=s[8];return r[0]=a*y+o*_+l*M,r[3]=a*g+o*b+l*S,r[6]=a*x+o*v+l*p,r[1]=c*y+h*_+d*M,r[4]=c*g+h*b+d*S,r[7]=c*x+h*v+d*p,r[2]=u*y+f*_+m*M,r[5]=u*g+f*b+m*S,r[8]=u*x+f*v+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Yt,su=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:Nr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var oe=qf();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=Fr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fn(e[i]/255)*255):e[i]=Fn(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var $f=0,uc=new q,yi=class n extends xn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pn,s=pn,r=Be,a=Bn,o=Qi,l=Pi,c=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ra(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Yc;yi.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,M=(x+1)/2,S=(h+u)/4,p=(d+y)/4,w=(m+g)/4;return b>v&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=p/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=p/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Or=class extends yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,y,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u+y*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,Zf)}lookAt(t,e,i){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),$n.crossVectors(i,Ei),$n.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),$n.crossVectors(i,Ei)),$n.normalize(),Ta.crossVectors(Ei,$n),s[0]=$n.x,s[4]=Ta.x,s[8]=Ei.x,s[1]=$n.y,s[5]=Ta.y,s[9]=Ei.y,s[2]=$n.z,s[6]=Ta.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],y=i[6],g=i[10],x=i[14],_=i[3],b=i[7],v=i[11],M=i[15],S=s[0],p=s[4],w=s[8],I=s[12],P=s[1],D=s[5],N=s[9],R=s[13],A=s[2],U=s[6],B=s[10],O=s[14],V=s[3],G=s[7],J=s[11],at=s[15];return r[0]=a*S+o*P+l*A+c*V,r[4]=a*p+o*D+l*U+c*G,r[8]=a*w+o*N+l*B+c*J,r[12]=a*I+o*R+l*O+c*at,r[1]=h*S+d*P+u*A+f*V,r[5]=h*p+d*D+u*U+f*G,r[9]=h*w+d*N+u*B+f*J,r[13]=h*I+d*R+u*O+f*at,r[2]=m*S+y*P+g*A+x*V,r[6]=m*p+y*D+g*U+x*G,r[10]=m*w+y*N+g*B+x*J,r[14]=m*I+y*R+g*O+x*at,r[3]=_*S+b*P+v*A+M*V,r[7]=_*p+b*D+v*U+M*G,r[11]=_*w+b*N+v*B+M*J,r[15]=_*I+b*R+v*O+M*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],y=t[7],g=t[11],x=t[15],_=l*f-c*u,b=o*f-c*d,v=o*u-l*d,M=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return e*(y*_-g*b+x*v)-i*(m*_-g*M+x*S)+s*(m*b-y*M+x*p)-r*(m*v-y*S+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],y=t[13],g=t[14],x=t[15],_=e*o-i*a,b=e*l-s*a,v=e*c-r*a,M=i*l-s*o,S=i*c-r*o,p=s*c-r*l,w=h*y-d*m,I=h*g-u*m,P=h*x-f*m,D=d*g-u*y,N=d*x-f*y,R=u*x-f*g,A=_*R-b*N+v*D+M*P-S*I+p*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return t[0]=(o*R-l*N+c*D)*U,t[1]=(s*N-i*R-r*D)*U,t[2]=(y*p-g*S+x*M)*U,t[3]=(u*S-d*p-f*M)*U,t[4]=(l*P-a*R-c*I)*U,t[5]=(e*R-s*P+r*I)*U,t[6]=(g*v-m*p-x*b)*U,t[7]=(h*p-u*v+f*b)*U,t[8]=(a*N-o*P+c*w)*U,t[9]=(i*P-e*N-r*w)*U,t[10]=(m*S-y*v+x*_)*U,t[11]=(d*v-h*S-f*_)*U,t[12]=(o*I-a*D-l*w)*U,t[13]=(e*D-i*I+s*w)*U,t[14]=(y*b-m*M-g*_)*U,t[15]=(h*M-d*b+u*_)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,y=a*h,g=a*d,x=o*d,_=l*c,b=l*h,v=l*d,M=i.x,S=i.y,p=i.z;return s[0]=(1-(y+x))*M,s[1]=(f+v)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+x))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+b)*p,s[9]=(g-_)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,d=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ui,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ui)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ur)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ui)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ur)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new q,qi=new ge,Yf=new q(0,0,0),Zf=new q(1,1,1),$n=new q,Ta=new q,Ei=new q,au=new ge,ou=new mi,Oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jf=0,lu=new q,Hs=new mi,In=new ge,Ea=new q,Er=new q,Kf=new q,jf=new mi,cu=new q(1,0,0),hu=new q(0,1,0),uu=new q(0,0,1),du={type:"added"},Qf={type:"removed"},Vs={type:"childadded",child:null},dc={type:"childremoved",child:null},fc=!0,pc=!0,vn=class n extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new Oi,i=new mi,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Yt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=pc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ea.copy(t):Ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Er,Ea,this.up):In.lookAt(Ea,Er,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(In),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc=t}};vn.DEFAULT_UP=new q(0,1,0);var Fi=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},gs={h:0,s:0,l:0};function mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Vf(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=vi){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vi){let i=ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return oe.workingToColorSpace(ri.copy(this),t),Math.round(le(ri.r*255,0,255))*65536+Math.round(le(ri.g*255,0,255))*256+Math.round(le(ri.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ri.copy(this),e);let i=ri.r,s=ri.g,r=ri.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=vi){oe.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,s=ri.b;return t!==vi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(gs),Xi.s===0&&(Xi.h=gs.h),gs.s===0&&(gs.h=Xi.h);let i=oc(Xi.h,gs.h,e),s=oc(Xi.s,gs.s,e),r=oc(Xi.l,gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new $t;$t.NAMES=ld;var On=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new q,Ln=new q,gc=new q,Dn=new q,Gs=new q,Ws=new q,fu=new q,xc=new q,vc=new q,yc=new q,_c=new Qt,Mc=new Qt,bc=new Qt,Br=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),Ln.subVectors(i,e),gc.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Ln),l=$i.dot(gc),c=Ln.dot(Ln),h=Ln.dot(gc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return _c.setScalar(0),Mc.setScalar(0),bc.setScalar(0),_c.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),Ln.subVectors(t,e),$i.cross(Ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),$i.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Ws.subVectors(r,i),xc.subVectors(t,i);let l=Gs.dot(xc),c=Ws.dot(xc);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,s);let h=Gs.dot(vc),d=Ws.dot(vc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Gs,a);yc.subVectors(t,r);let f=Gs.dot(yc),m=Ws.dot(yc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ws,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return fu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(fu,o);let x=1/(g+y+u);return a=y*x,o=u*x,e.copy(i).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Ra.subVectors(this.max,Ar),qs.subVectors(t.a,Ar),Xs.subVectors(t.b,Ar),$s.subVectors(t.c,Ar),!Sc(ep,qs,Xs,$s,Ra)))return!1;Yn.subVectors(Xs,qs),Zn.subVectors($s,Xs),xs.subVectors(qs,$s);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-xs.z,xs.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,xs.z,0,-xs.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-xs.y,xs.x,0];return Sc(e,qs,Xs,$s,Ra)?(Ca.crossVectors(Yn,Zn),e=[Ca.x,Ca.y,Ca.z],Sc(e,qs,Xs,$s,Ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new q,new q,new q,new q,new q,new q,new q,new q],Yi=new q,Aa=new yn,qs=new q,Xs=new q,$s=new q,Yn=new q,Zn=new q,xs=new q,Ar=new q,Ra=new q,Ca=new q,vs=new q,ep=[1,0,0,0,1,0,0,0,1];function Sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vs.fromArray(n,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new q,Pa=new Jt,ip=0,fe=class extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var zr=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hr=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},np=new yn,Rr=new q,wc=new q,_n=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(wc)),this.expandByPoint(Rr.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,Ni=new ge,Tc=new vn,Ys=new q,Ai=new yn,Cr=new yn,dn=new q,Ia=new q,La=new q,Ve=class n extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?Hr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Ai.min),La.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(Ai.min,Cr.min),La.addVectors(Ai.max,Cr.max),Ai.expandByPoint(Ia),Ai.expandByPoint(La)):(Ai.expandByPoint(Cr.min),Ai.expandByPoint(Cr.max))}Ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),dn.add(Ys)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new q,l[I]=new q;let h=new q,d=new q,u=new q,f=new Jt,m=new Jt,y=new Jt,g=new q,x=new q;function _(I,P,D){c[I]=c[P]=c[D]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(N),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(N),o[I].add(g),o[P].add(g),o[D].add(g),l[I].add(x),l[P].add(x),l[D].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,P=b.length;I<P;++I){let D=b[I],N=D.start,R=D.count;for(let A=N,U=Math.min(t.count,N+R);A<U;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new q,M=new q,S=new q,p=new q;function w(I){S.fromBufferAttribute(s,I),p.copy(S);let P=o[I];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),M.crossVectors(p,P);let N=M.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,N)}for(let I=0,P=i.count;I<P;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new fe(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new q,rp=new q,ap=new Yt,Zi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ec.subVectors(i,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ap.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,Ms=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=cr,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=is,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Un=new q,Ac=new q,Da=new q,Na=new q,fo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Na.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Da),o=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ac).addScaledVector(Da,u),f}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);let i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=i.x-a.x,_=i.y-a.y,b=i.z-a.z,v=Math.abs(l),M=Math.abs(c),S=Math.abs(h),p,w,I,P,D,N,R,A,U,B,O,V;if(v>=M&&v>=S?(I=l,N=d,U=m,V=x,l>=0?(p=c,w=h,P=u,D=f,R=y,A=g,B=_,O=b):(p=h,w=c,P=f,D=u,R=g,A=y,B=b,O=_)):M>=S?(I=c,N=u,U=y,V=_,c>=0?(p=h,w=l,P=f,D=d,R=g,A=m,B=b,O=x):(p=l,w=h,P=d,D=f,R=m,A=g,B=x,O=b)):(I=h,N=f,U=g,V=b,h>=0?(p=l,w=c,P=d,D=u,R=m,A=y,B=x,O=_):(p=c,w=l,P=u,D=d,R=y,A=m,B=_,O=x)),I===0)return null;let G=p/I,J=w/I,at=1/I,rt=P-G*N,zt=D-J*N,$=R-G*U,ot=A-J*U,yt=B-G*V,Dt=O-J*V,ht=yt*ot-Dt*$,Ot=rt*Dt-zt*yt,pe=$*zt-ot*rt;if(s){if(ht<0||Ot<0||pe<0)return null}else if((ht<0||Ot<0||pe<0)&&(ht>0||Ot>0||pe>0))return null;let Ut=ht+Ot+pe;if(Ut===0)return null;let he=at*(ht*N+Ot*U+pe*V);return(Ut>0?he<0:he>0)?null:this.at(he/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},po=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new ge,ys=new fo,Ua=new _n,mu=new q,Fa=new q,Oa=new q,ka=new q,gu=new q,xu=new q,vu=new q,Ba=new Jt,za=new Jt,Ha=new Jt,Rc=new Qt,Va=new Qt,yu=new q,Ga=new q,re=class extends vn{constructor(t=new Ve,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Va.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Rc.fromBufferAttribute(a[c],e),o?Va.addScaledVector(Rc,d):Va.addScaledVector(Rc.sub(i),d))}i.add(Va)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Ua.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ua,mu)===null||ys.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=b;v<M;v+=3){let S=o.getX(v),p=o.getX(v+1),w=o.getX(v+2);s=Wa(this,x,t,i,c,h,d,S,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let _=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);s=Wa(this,a,t,i,c,h,d,_,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=b;v<M;v+=3){let S=v,p=v+1,w=v+2;s=Wa(this,x,t,i,c,h,d,S,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let _=g,b=g+1,v=g+2;s=Wa(this,a,t,i,c,h,d,_,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lp(n,t,e,i,s,r,a,o){let l;if(t.side===gi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Mn,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:n}}function Wa(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Fa),n.getVertexAttribute("position",l,Oa),n.getVertexAttribute("position",c,ka);let h=lp(n,t,e,i,Fa,Oa,ka,yu);if(h){let d=new q;Br.getBarycoord(yu,Fa,Oa,ka,d),s&&(n.getVertexAttribute("uv",o,Ba),n.getVertexAttribute("uv",l,za),n.getVertexAttribute("uv",c,Ha),h.uv=new Jt().addScaledVector(Ba,d.x).addScaledVector(za,d.y).addScaledVector(Ha,d.z)),r&&(n.getVertexAttribute("uv1",o,Ba),n.getVertexAttribute("uv1",l,za),n.getVertexAttribute("uv1",c,Ha),h.uv1=new Jt().addScaledVector(Ba,d.x).addScaledVector(za,d.y).addScaledVector(Ha,d.z)),a&&(n.getVertexAttribute("normal",o,gu),n.getVertexAttribute("normal",l,xu),n.getVertexAttribute("normal",c,vu),h.normal=new q().addScaledVector(gu,d.x).addScaledVector(xu,d.y).addScaledVector(vu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};Br.getNormal(Fa,Oa,ka,u.normal),h.face=u,h.barycoord=d}return h}var bs=class extends yi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,h=Pe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new ge,_u=new ge,qa=[],Mu=new yn,cp=new ge,Pr=new re,Ir=new _n,rr=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Mu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Ir.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),_u.multiplyMatrices(i,Zs),Pr.matrixWorld=_u,Pr.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=r,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,No,Ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new _n,hp=new Jt(.5,.5),Xa=new q,Ss=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],_=r[12],b=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,x-m,M-_).normalize(),s[1].setComponents(c+a,f+h,x+m,M+_).normalize(),s[2].setComponents(c+o,f+d,x+y,M+b).normalize(),s[3].setComponents(c-o,f-d,x-y,M-b).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,x-g,M-v).normalize();else if(s[4].setComponents(c-l,f-u,x-g,M-v).normalize(),e===Ui)s[5].setComponents(c+l,f+u,x+g,M+v).normalize();else if(e===Ur)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=hp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new ge,mo=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vr=class extends yi{constructor(t=[],e=kn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ki=class extends yi{constructor(t,e,i=ji,s,r,a,o=Pe,l=Pe,c,h=gn,d=1){if(h!==gn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Ki{constructor(t,e=ji,i=kn,s,r,a=Pe,o=Pe,l,c=gn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function m(y,g,x,_,b,v,M,S,p,w,I){let P=v/p,D=M/w,N=v/2,R=M/2,A=S/2,U=p+1,B=w+1,O=0,V=0,G=new q;for(let J=0;J<B;J++){let at=J*D-R;for(let rt=0;rt<U;rt++){let zt=rt*P-N;G[y]=zt*_,G[g]=at*b,G[x]=A,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[x]=S>0?1:-1,h.push(G.x,G.y,G.z),d.push(rt/p),d.push(1-J/w),O+=1}}for(let J=0;J<w;J++)for(let at=0;at<p;at++){let rt=u+at+U*J,zt=u+at+U*(J+1),$=u+(at+1)+U*(J+1),ot=u+(at+1)+U*J;l.push(rt,zt,ot),l.push(zt,$,ot),V+=6}o.addGroup(f,V,I),f+=V,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qr=class n extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xr=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],g=i/2,x=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2));function _(){let v=new q,M=new q,S=0,p=(e-t)/i;for(let w=0;w<=r;w++){let I=[],P=w/r,D=P*(e-t)+t;for(let N=0;N<=s;N++){let R=N/s,A=R*l+o,U=Math.sin(A),B=Math.cos(A);M.x=D*U,M.y=-P*i+g,M.z=D*B,d.push(M.x,M.y,M.z),v.set(U,p,B).normalize(),u.push(v.x,v.y,v.z),f.push(R,1-P),I.push(m++)}y.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let P=y[I][w],D=y[I+1][w],N=y[I+1][w+1],R=y[I][w+1];(t>0||I!==0)&&(h.push(P,D,R),S+=3),(e>0||I!==r-1)&&(h.push(D,N,R),S+=3)}c.addGroup(x,S,0),x+=S}function b(v){let M=m,S=new Jt,p=new q,w=0,I=v===!0?t:e,P=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*P,0),u.push(0,P,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let A=N/s*l+o,U=Math.cos(A),B=Math.sin(A);p.x=I*B,p.y=g*P,p.z=I*U,d.push(p.x,p.y,p.z),u.push(0,P,0),S.x=U*.5+.5,S.y=B*.5*P+.5,f.push(S.x,S.y),m++}for(let N=0;N<s;N++){let R=M+N,A=D+N;v===!0?h.push(A,A+1,R):h.push(A+1,A,R),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ri=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*u-a;for(let b=0;b<c;b++){let v=b*d-r;m.push(v,-_,0),y.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let b=_+c*x,v=_+c*(x+1),M=_+1+c*(x+1),S=_+1+c*x;f.push(b,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Su(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function up(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var cd={clone:Cs,merge:ai},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},go=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xo=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vo=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $a(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Kn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends Kn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-i;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,l=2*i-e;break;case Lc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,v=f*g-f*y;for(let M=0;M!==o;++M)r[M]=x*a[h+M]+_*a[c+M]+b*a[l+M]+v*a[d+M];return r}},_o=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Mo=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bo=class extends Kn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=f*u+m*2,_=d[x],b=d[x+1],v=t*u+m*2,M=h[v],S=h[v+1],p=mp(i,e,_,M,s);r[m]=hd(p,y,b,S,g)}return r}};function hd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=hd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$a(t.settings)&&(i.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$a(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$a(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let y=e[d+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=oo;var jn=class extends Ci{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Lr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="color";var wo=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};wo.prototype.ValueTypeName="number";var To=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Lr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="vector";var Ao=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new Ao,Ro=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=new q,Za=new mi,fn=new q,Yr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ya,Za,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new q,Eu=new Jt,Au=new Jt,pi=class extends Yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Au),e.subVectors(Au,Eu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ts=class extends Yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var es=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,js=1,or=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pi(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new pi(Ks,js,t,e);r.layers=this.layers,this.add(r);let a=new pi(Ks,js,t,e);a.layers=this.layers,this.add(a);let o=new pi(Ks,js,t,e);o.layers=this.layers,this.add(o);let l=new pi(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new pi(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Co=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",gp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",xp="[^"+ch.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",hh),yp=/(WCOD+)?/.source.replace("WCOD",xp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),bp=new RegExp("^"+vp+yp+_p+Mp+"$"),Sp=["material","materials","bones","map"],Ja=["__proto__","constructor","prototype"],Dc=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(t){let e=bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ja.includes(i)||Ja.includes(e.objectIndex)||Ja.includes(s)||Ja.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Dc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Nc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function uh(n,t,e,i){let s=wp(i);switch(e){case th:return n*t;case No:return n*t/s.components*s.byteLength;case Uo:return n*t/s.components*s.byteLength;case ss:return n*t*2/s.components*s.byteLength;case Fo:return n*t*2/s.components*s.byteLength;case eh:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case Oo:return n*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Ho:return Math.max(n,16)*Math.max(t,8)/4;case ko:case zo:return Math.max(n,8)*Math.max(t,8)/2;case Vo:case Go:case qo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case ia:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case na:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wp(n){switch(n){case Pi:case Jc:return{byteLength:1,components:1};case hr:case Kc:case Li:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case ji:case Io:case Ii:return{byteLength:4,components:1};case jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ap(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let y=u[f],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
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
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,$m=`#ifndef FLAT_SHADED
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
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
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
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`float getShadowMask() {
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
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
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
}`,U0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,tg=`#define TOON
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,ag=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Rp,alphahash_pars_fragment:Cp,alphamap_fragment:Pp,alphamap_pars_fragment:Ip,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Np,aomap_pars_fragment:Up,batching_pars_vertex:Fp,batching_vertex:Op,begin_vertex:kp,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:Hp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Xp,color_fragment:$p,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:Jp,common:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:im,colorspace_fragment:nm,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Em,lights_fragment_maps:Am,lights_fragment_end:Rm,lightprobes_pars_fragment:Cm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Nm,map_pars_fragment:Um,map_particle_fragment:Fm,map_particle_pars_fragment:Om,metalnessmap_fragment:km,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:Hm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Wm,normal_fragment_begin:qm,normal_fragment_maps:Xm,normal_pars_fragment:$m,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:t0,opaque_fragment:e0,packing:i0,premultiplied_alpha_fragment:n0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:_0,transmission_fragment:M0,transmission_pars_fragment:b0,uv_pars_fragment:S0,uv_pars_vertex:w0,uv_vertex:T0,worldpos_vertex:E0,background_vert:A0,background_frag:R0,backgroundCube_vert:C0,backgroundCube_frag:P0,cube_vert:I0,cube_frag:L0,depth_vert:D0,depth_frag:N0,distance_vert:U0,distance_frag:F0,equirect_vert:O0,equirect_frag:k0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:H0,meshbasic_frag:V0,meshlambert_vert:G0,meshlambert_frag:W0,meshmatcap_vert:q0,meshmatcap_frag:X0,meshnormal_vert:$0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:J0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:tg,points_vert:eg,points_frag:ig,shadow_vert:ng,shadow_frag:sg,sprite_vert:rg,sprite_frag:ag},la=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:ws});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Be),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new re(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===kn||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(n,t,e){return new la(n,{minFilter:Bn,generateMipmaps:t,type:Li,colorSpace:Dr,depthBuffer:e})}function dr(n,t,e){return new be({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:gi,blending:ws,depthTest:!1,depthWrite:!1})}function dd(n){return dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(n){return dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var og=256,pd=256,lg=512,ph=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),og),o=Math.min(2*a,pd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=vl(a,!1,!1),i.texture.minFilter=Be);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),pd),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cg(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},En={basic:{uniforms:ai([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:ai([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:ai([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:ai([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:ai([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:ai([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:ai([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:ai([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:ai([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:ai([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:ai([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:ai([bt.common,bt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:ai([bt.lights,bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};En.physical={uniforms:ai([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var ml={r:0,b:0,g:0},hg=new ge,Nd=new Yt;Nd.set(-1,0,0,0,1,0,0,0,1);function ug(n,t,e,i,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let p=S.mapping;(p===kn||p===ns||p===Jr||p===Kr)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(M):S=t.get(S)}return S}function g(M){let S=M.background,p=f.get(M);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(M,p));let w=M.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new ph(n)),p.renderTarget=m.fromTexture(S,w,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function x(M){let S=!1,p=y(M);p===null?b(a,o):p&&p.isColor&&(b(p,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new re(new ar(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Cs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=oe.getTransfer(p.colorSpace)!==ye,(h!==p||d!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new re(new Ri(2,2),new be({name:"BackgroundMaterial",uniforms:Cs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==ye,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,S){M.getRGB(ml,lh(n)),e.buffers.color.setClear(ml.r,ml.g,ml.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:x,addToRenderList:_,dispose:v}}function dg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,N,R,A,U){let B=!1,O=d(D,A,R,N);r!==O&&(r=O,c(r.object)),B=f(D,A,R,U),B&&m(D,A,R,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(D,N,R,A),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,N,R,A){let U=A.wireframe===!0,B=i[N.id];B===void 0&&(B={},i[N.id]=B);let O=D.isInstancedMesh===!0?D.id:0,V=B[O];V===void 0&&(V={},B[O]=V);let G=V[R.id];G===void 0&&(G={},V[R.id]=G);let J=G[U];return J===void 0&&(J=u(l()),G[U]=J),J}function u(D){let N=[],R=[],A=[];for(let U=0;U<e;U++)N[U]=0,R[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:A,object:D,attributes:{},index:null}}function f(D,N,R,A){let U=r.attributes,B=N.attributes,O=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let at=U[G],rt=B[G];if(rt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),at===void 0||at.attribute!==rt||rt&&at.data!==rt.data)return!0;O++}return r.attributesNum!==O||r.index!==A}function m(D,N,R,A){let U={},B=N.attributes,O=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let at=B[G];at===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let rt={};rt.attribute=at,at&&at.data&&(rt.data=at.data),U[G]=rt,O++}r.attributes=U,r.attributesNum=O,r.index=A}function y(){let D=r.newAttributes;for(let N=0,R=D.length;N<R;N++)D[N]=0}function g(D){x(D,0)}function x(D,N){let R=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;R[D]=1,A[D]===0&&(n.enableVertexAttribArray(D),A[D]=1),U[D]!==N&&(n.vertexAttribDivisor(D,N),U[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let R=0,A=N.length;R<A;R++)N[R]!==D[R]&&(n.disableVertexAttribArray(R),N[R]=0)}function b(D,N,R,A,U,B,O){O===!0?n.vertexAttribIPointer(D,N,R,U,B):n.vertexAttribPointer(D,N,R,A,U,B)}function v(D,N,R,A){y();let U=A.attributes,B=R.getAttributes(),O=N.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let J=U[V];if(J===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let at=J.normalized,rt=J.itemSize,zt=t.get(J);if(zt===void 0)continue;let $=zt.buffer,ot=zt.type,yt=zt.bytesPerElement,Dt=ot===n.INT||ot===n.UNSIGNED_INT||J.gpuType===Io;if(J.isInterleavedBufferAttribute){let ht=J.data,Ot=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,pe=J.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)x(G.location+Ut,ht.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)g(G.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ut=0;Ut<G.locationSize;Ut++)b(G.location+Ut,rt/G.locationSize,ot,at,Ot*yt,(pe+rt/G.locationSize*Ut)*yt,Dt)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)x(G.location+ht,J.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ht=0;ht<G.locationSize;ht++)b(G.location+ht,rt/G.locationSize,ot,at,rt*yt,rt/G.locationSize*ht*yt,Dt)}}else if(O!==void 0){let at=O[V];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(G.location,at);break;case 3:n.vertexAttrib3fv(G.location,at);break;case 4:n.vertexAttrib4fv(G.location,at);break;default:n.vertexAttrib1fv(G.location,at)}}}}_()}function M(){I();for(let D in i){let N=i[D];for(let R in N){let A=N[R];for(let U in A){let B=A[U];for(let O in B)h(B[O].object),delete B[O];delete A[U]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let R in N){let A=N[R];for(let U in A){let B=A[U];for(let O in B)h(B[O].object),delete B[O];delete A[U]}}delete i[D.id]}function p(D){for(let N in i){let R=i[N];for(let A in R){let U=R[A];if(U[D.id]===void 0)continue;let B=U[D.id];for(let O in B)h(B[O].object),delete B[O];delete U[D.id]}}}function w(D){for(let N in i){let R=i[N],A=D.isInstancedMesh===!0?D.id:0,U=R[A];if(U!==void 0){for(let B in U){let O=U[B];for(let V in O)h(O[V].object),delete O[V];delete U[B]}delete R[A],Object.keys(R).length===0&&delete i[N]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function fg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Qi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Pi&&p!==Ii&&!w&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:S}}function mg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,v=x.clippingState||null;l.value=v,v=h(m,u,b,f);for(let M=0;M!==b;++M)v[M]=e[M];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,v=f;b!==y;++b,v+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var md=256,gg=3,xg=20,Ud=256,Fd=16,vg=3,yg=new q,_g=new $t,yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(_g));let g=new or(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(md,pl(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ns?this._setSize(t.image.length===0?md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=vl(t,!1,!1),i=Math.log2(t)-gg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mg(),this._integrationMaterial=bg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-vg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Mg(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function bg(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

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
	`)}function Sg(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function wg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Jr||f===Kr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new la(m.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Jr||f===Kr,y=f===kn||f===ns;if(m||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new yl(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new yl(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Jr?u.mapping=kn:f===Kr&&(u.mapping=ns),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Tg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&mn("WebGLRenderer: "+i+" extension not supported."),s}}}function Eg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,b=g.count>=65535?Hr:zr,v=new b(Math.ceil(_/3)*6,1),M=v.array;if(y!==null){let p=y.array;x=y.version;for(let w=0,I=0;w<_;w+=3){let P=p[w+0],D=p[w+1],N=p[w+2];M[I++]=P,M[I++]=D,M[I++]=D,M[I++]=N,M[I++]=N,M[I++]=P}}else{x=g.version;for(let p=0,w=0;p<_;p+=3){let I=p+0,P=p+1,D=p+2;M[w++]=I,M[w++]=P,M[w++]=P,M[w++]=D,M[w++]=D,M[w++]=I}}v.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ag(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Cg(n,t,e){let i=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*d),p=new Or(S,v,M,d);p.type=Ii,p.needsUpdate=!0;let w=b*4;for(let P=0;P<d;P++){let D=g[P],N=x[P],R=_[P],A=v*M*4*P;for(let U=0;U<D.count;U++){let B=U*w;f===!0&&(s.fromBufferAttribute(D,U),S[A+B+0]=s.x,S[A+B+1]=s.y,S[A+B+2]=s.z,S[A+B+3]=0),m===!0&&(s.fromBufferAttribute(N,U),S[A+B+4]=s.x,S[A+B+5]=s.y,S[A+B+6]=s.z,S[A+B+7]=0),y===!0&&(s.fromBufferAttribute(R,U),S[A+B+8]=s.x,S[A+B+9]=s.y,S[A+B+10]=s.z,S[A+B+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new Jt(v,M)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Pg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ig={[Hc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function Lg(n,t,e,i,s,r){let a=new Xe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let d=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new re(h,d),f=new ts(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,_=null,b=[],v=!1,M=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let w=0;w<b.length;w++){let I=b[w];I.setSize&&I.setSize(S,p)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let p=a.width,w=a.height;b.length>0&&o===null&&(o=new Xe(p,w,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(p,w,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ki(p,w),r===!0&&(c.format=wn,c.type=Rs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<b.length;P++){let D=b[P];D.setSize&&D.setSize(p,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===Sn&&b.length===0)return!1;if(_=p,p!==null){let w=p.width,I=p.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return v===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Sn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=x,g=!0;let p=performance.now(),w=(p-M)/1e3;M=p;let I=a,P=o;for(let D=0;D<b.length;D++){let N=b[D];N.enabled!==!1&&(N.render(S,P,I,w),N.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,d.defines={},oe.getTransfer(m)===ye&&(d.defines.SRGB_TRANSFER="");let D=Ig[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Od=new yi,kd=new Ki(1,1),Bd=new Gr(1),zd=new Or,Hd=new uo,Vd=new Vr,gd=[],xd=[],vd=new Float32Array(16),yd=new Float32Array(9),_d=new Float32Array(4);function fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function Og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;_d.set(i),n.uniformMatrix2fv(this.addr,!1,_d),Ze(e,i)}}function kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;yd.set(i),n.uniformMatrix3fv(this.addr,!1,yd),Ze(e,i)}}function Bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;vd.set(i),n.uniformMatrix4fv(this.addr,!1,vd),Ze(e,i)}}function zg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=sh,n.needsUpdate=!0),n}function Yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bl(kd):r=Od,e.setTexture2D(t||r,s)}function Zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function Jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bl(Bd):r=Vd,e.setTextureCube(t||r,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zd,s)}function jg(n){switch(n){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return qg;case 36295:return Xg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(n,t){n.uniform1fv(this.addr,t)}function tx(n,t){let e=fr(t,this.size,2);n.uniform2fv(this.addr,e)}function ex(n,t){let e=fr(t,this.size,3);n.uniform3fv(this.addr,e)}function ix(n,t){let e=fr(t,this.size,4);n.uniform4fv(this.addr,e)}function nx(n,t){let e=fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function sx(n,t){let e=fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rx(n,t){let e=fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ax(n,t){n.uniform1iv(this.addr,t)}function ox(n,t){n.uniform2iv(this.addr,t)}function lx(n,t){n.uniform3iv(this.addr,t)}function cx(n,t){n.uniform4iv(this.addr,t)}function hx(n,t){n.uniform1uiv(this.addr,t)}function ux(n,t){n.uniform2uiv(this.addr,t)}function dx(n,t){n.uniform3uiv(this.addr,t)}function fx(n,t){n.uniform4uiv(this.addr,t)}function px(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bl(kd):a=Od;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hd,r[a])}function gx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bl(Bd):a=Vd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zd,r[a])}function vx(n){switch(n){case 5126:return Qg;case 35664:return tx;case 35665:return ex;case 35666:return ix;case 35674:return nx;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Md(n,t){n.seq.push(t),n.map[t.id]=t}function yx(n,t,e){let i=n.name,s=i.length;for(dh.lastIndex=0;;){let r=dh.exec(i),a=dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(e,c===void 0?new mh(o,n,t):new gh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new xh(o),Md(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function bd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _x=37297,Mx=0;function bx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Sd=new Yt;function Sx(n){oe._getMatrix(Sd,oe.workingColorSpace,n);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Nr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bx(n.getShaderSource(t),o)}else return r}function wx(n,t){let e=Sx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Hc]:"Linear",[Vc]:"Reinhard",[Gc]:"Cineon",[Wc]:"ACESFilmic",[Xc]:"AgX",[$c]:"Neutral",[qc]:"Custom"};function Ex(n,t){let e=Tx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new q;function Ax(){oe.getLuminanceCoefficients(gl);let n=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Cx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Px(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function oa(n){return n!==""}function Td(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(Ix,Lx)}function Lx(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(n){return n.replace(Dx,Nx)}function Nx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ux={[Zr]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Fx(n){return Ux[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[ns]:"ENVMAP_MODE_REFRACTION"};function kx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function zx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[n.combine]||"ENVMAP_BLENDING_NONE"}function Hx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kx(e),d=zx(e),u=Rx(e),f=Cx(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(y=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=vh(a),a=Td(a,e),a=Ed(a,e),o=vh(o),o=Td(o,e),o=Ed(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+a,b=x+g+o,v=bd(s,s.VERTEX_SHADER,_),M=bd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(M)||"",A=D.trim(),U=N.trim(),B=R.trim(),O=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,M);else{let G=wd(s,v,"vertex"),J=wd(s,M,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+G+`
`+J)}else A!==""?Xt("WebGLProgram: Program Info Log:",A):(U===""||B==="")&&(V=!1);V&&(P.diagnostics={runnable:O,programLog:A,vertexShader:{log:U,prefix:y},fragmentShader:{log:B,prefix:g}})}s.deleteShader(v),s.deleteShader(M),p=new ur(s,m),w=Px(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,_x)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=M,this}var Vx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _h(t),e.set(t,i)),i}},_h=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Gx(n){return n===ss||n===ia||n===na}function Wx(n,t,e,i,s,r){let a=new kr,o=new yh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,w,I,P,D,N){let R=P.fog,A=D.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||U,B),V=u[p.type],G=i.precision;p.precision!==null&&(G=i.getMaxPrecision(p.precision),G!==p.precision&&Xt("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let J=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,at=J!==void 0?J.length:0,rt=0;A.morphAttributes.position!==void 0&&(rt=1),A.morphAttributes.normal!==void 0&&(rt=2),A.morphAttributes.color!==void 0&&(rt=3);let zt,$,ot,yt;if(V){let Mt=En[V];zt=Mt.vertexShader,$=Mt.fragmentShader}else{zt=p.vertexShader,$=p.fragmentShader;let Mt=o.getVertexShaderStage(p),ee=o.getFragmentShaderStage(p);o.update(p,Mt,ee),ot=Mt.id,yt=ee.id}let Dt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Ut=!!p.map,he=!!p.matcap,Me=!!O,jt=Me&&O.isPMREMTexture===!0,Le=!!p.aoMap,xe=!!p.lightMap,De=!!p.bumpMap&&p.wireframe===!1,ve=!!p.normalMap,hi=!!p.displacementMap,ke=!!p.emissiveMap,ui=!!p.metalnessMap,xi=!!p.roughnessMap,ei=p.anisotropy>0,k=p.clearcoat>0,di=p.diffuseRoughness>0,we=p.dispersion>0,Ee=p.retroreflectivity>0,pt=p.iridescence>0,We=p.sheen>0,Vt=p.transmission>0,Zt=ei&&!!p.anisotropyMap,C=k&&!!p.clearcoatMap,T=k&&!!p.clearcoatNormalMap,z=k&&!!p.clearcoatRoughnessMap,it=di&&!!p.diffuseRoughnessMap,tt=pt&&!!p.iridescenceMap,ut=pt&&!!p.iridescenceThicknessMap,mt=We&&!!p.sheenColorMap,j=We&&!!p.sheenRoughnessMap,Q=!!p.specularMap,dt=!!p.specularColorMap,Et=!!p.specularIntensityMap,L=Vt&&!!p.transmissionMap,K=Vt&&!!p.thicknessMap,nt=!!p.gradientMap,lt=!!p.alphaMap,vt=p.alphaTest>0,_t=!!p.alphaHash,Gt=!!p.extensions,st=Sn;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=n.toneMapping);let te=jt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Nt={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:$,defines:p.defines,customVertexShaderID:ot,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:he,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:jt,envMapMaxLod:jt?te.length-1:null,envMapSize:jt?te[0].width:null,aoMap:Le,lightMap:xe,bumpMap:De,normalMap:ve,displacementMap:hi,emissiveMap:ke,normalMapObjectSpace:ve&&p.normalMapType===Ju,normalMapTangentSpace:ve&&p.normalMapType===ih,packedNormalMap:ve&&p.normalMapType===ih&&Gx(p.normalMap.format),metalnessMap:ui,roughnessMap:xi,anisotropy:ei,anisotropyMap:Zt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:di,diffuseRoughnessMap:it,dispersion:we,retroreflection:Ee,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:We,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:Et,transmission:Vt,transmissionMap:L,thicknessMap:K,gradientMap:nt,opaque:p.transparent===!1&&p.blending===cr&&p.alphaToCoverage===!1,alphaMap:lt,alphaTest:vt,alphaHash:_t,combine:p.combine,mapUv:Ut&&f(p.map.channel),aoMapUv:Le&&f(p.aoMap.channel),lightMapUv:xe&&f(p.lightMap.channel),bumpMapUv:De&&f(p.bumpMap.channel),normalMapUv:ve&&f(p.normalMap.channel),displacementMapUv:hi&&f(p.displacementMap.channel),emissiveMapUv:ke&&f(p.emissiveMap.channel),metalnessMapUv:ui&&f(p.metalnessMap.channel),roughnessMapUv:xi&&f(p.roughnessMap.channel),anisotropyMapUv:Zt&&f(p.anisotropyMap.channel),clearcoatMapUv:C&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(p.sheenRoughnessMap.channel),specularMapUv:Q&&f(p.specularMap.channel),specularColorMapUv:dt&&f(p.specularColorMap.channel),specularIntensityMapUv:Et&&f(p.specularIntensityMap.channel),transmissionMapUv:L&&f(p.transmissionMap.channel),thicknessMapUv:K&&f(p.thicknessMap.channel),alphaMapUv:lt&&f(p.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(ve||ei),vertexNormals:!!A.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(Ut||lt),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||A.attributes.normal===void 0&&ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===ye,decodeVideoTextureEmissive:ke&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===ye,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===$e,flipSided:p.side===gi,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Gt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&p.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)w.push(I),w.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(w,p),x(w,p)),w.push(p.customProgramCacheKey),w.join()}function g(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function x(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=u[p.type],I;if(w){let P=En[w];I=cd.clone(P.uniforms)}else I=p.uniforms;return I}function b(p,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Hx(n,w,p,s),c.push(I),h.set(w,I)),I}function v(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function M(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:S}}function qx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Xx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,g,x){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,f,m,y,g,x,_){_.reversedDepth===!0&&(g=-g);let b=o(u,f,m,y,g,x);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,y,g,x){let _=o(u,f,m,y,g,x);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Xx),i.length>1&&i.sort(f||Cd),s.length>1&&s.sort(f||Cd)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function $x(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Pd,n.set(i,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new $t};break;case"SpotLight":e={position:new q,direction:new q,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Zx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Jx=0;function Kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jx(n){let t=new Yx,e=Zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0,f=0,m=0,y=0,g=0,x=0,_=0,b=0,v=0,M=0,S=0,p=0,w=0,I=0;c.sort(Kx);for(let D=0,N=c.length;D<N;D++){let R=c[D],A=R.color,U=R.intensity,B=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ss?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=A.r*U,d+=A.g*U,u+=A.b*U;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=O;let at=G.getViewportCount();for(let rt=0;rt<at;rt++)i.sunShadowMatrix[y+rt]=G.getMatrix(rt),i.sunShadowCascade[y+rt]=G._cascadeData[rt];y+=at,m++}i.sun[f]=V,f++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=R.shadow.matrix,M++}i.directional[g]=V,g++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(A).multiplyScalar(U),V.distance=B,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;let G=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,G.updateMatrices(R),R.castShadow&&I++),i.spotLightMatrix[_]=G.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=O,p++}_++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(A).multiplyScalar(U),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=V,b++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=O,i.pointShadowMatrix[x]=R.shadow.matrix,S++}i.point[x]=V,x++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(U),V.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[v]=V,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==v||P.numSunShadows!==m||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==p||P.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=x,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,P.sunLength=f,P.directionalLength=g,P.pointLength=x,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=v,P.numSunShadows=m,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=p,P.numSpotMaps=w,i.version=Jx++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(v.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Id(n){let t=new jx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Id(n),t.set(s,[o])):r>=a.length?(o=new Id(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`,iv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],nv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Ld=new ge,aa=new q,fh=new q;function sv(n,t,e){let i=new Ss,s=new Jt,r=new Jt,a=new Qt,o=new xo,l=new vo,c={},h=e.maxTextureSize,d={[Mn]:gi,[gi]:Mn,[$e]:$e},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new re(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let x=this.type;this.render=function(S,p,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Pu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let I=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=x!==this.type;R&&p.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=S.length;A<U;A++){let B=S[A],O=B.shadow;if(O===void 0){Xt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===lr){if(B.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Xe(s.x,s.y,{format:ss,type:Li,minFilter:Be,magFilter:Be,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Ki(s.x,s.y,Ii),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=gn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe}else B.isPointLight?(O.map=new la(s.x),O.map.depthTexture=new Gr(s.x,ji)):(O.map=new Xe(s.x,s.y),O.map.depthTexture=new Ki(s.x,s.y,ji)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=gn,this.type===Zr?(O.map.depthTexture.compareFunction=G?nh:sa,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,w);let at=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let rt=0;rt<J;rt++){let zt=O.getCamera(rt);if(B.isPointLight){let $=O.camera,ot=O.matrix,yt=B.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),aa.setFromMatrixPosition(B.matrixWorld),$.position.copy(aa),fh.copy($.position),fh.add(iv[rt]),$.up.copy(nv[rt]),$.lookAt(fh),$.updateMatrixWorld(),ot.makeTranslation(-aa.x,-aa.y,-aa.z),Ld.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ld,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(O.map),n.clear());let $=O.getViewport(rt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}i=O.getFrustum(rt),v(p,w,zt,B,at,this.type)}O.isPointLightShadow!==!0&&this.type===lr&&_(O,w),O.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(I,P,D)};function _(S,p){let w=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xe(s.x,s.y,{format:ss,type:Li}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,w,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,w,f,y,null)}function b(S,p,w,I){let P=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=P.uuid,R=p.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let U=A[R];U===void 0&&(U=P.clone(),A[R]=U,p.addEventListener("dispose",M)),P=U}if(P.visible=p.visible,P.wireframe=p.wireframe,I===lr?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:d[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=n.properties.get(P);N.light=w}return P}function v(S,p,w,I,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===lr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let A=t.update(S),U=S.material;if(Array.isArray(U)){let B=A.groups;for(let O=0,V=B.length;O<V;O++){let G=B[O],J=U[G.materialIndex];if(J&&J.visible){let at=b(S,J,I,D);S.onBeforeShadow(n,S,p,w,A,at,G),n.renderBufferDirect(w,null,A,at,S,G),S.onAfterShadow(n,S,p,w,A,at,G)}}}else if(U.visible){let B=b(S,U,I,D);S.onBeforeShadow(n,S,p,w,A,B,null),n.renderBufferDirect(w,null,A,B,S,null),S.onAfterShadow(n,S,p,w,A,B,null)}}let R=S.children;for(let A=0,U=R.length;A<U;A++)v(R[A],p,w,I,P,D)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let I=c[w],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function rv(n,t){function e(){let L=!1,K=new Qt,nt=null,lt=new Qt(0,0,0,0);return{setMask:function(vt){nt!==vt&&!L&&(n.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){L=vt},setClear:function(vt,_t,Gt,st,te){te===!0&&(vt*=st,_t*=st,Gt*=st),K.set(vt,_t,Gt,st),lt.equals(K)===!1&&(n.clearColor(vt,_t,Gt,st),lt.copy(K))},reset:function(){L=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,nt=null,lt=null,vt=null;return{setReversed:function(_t){if(K!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),K=_t;let st=vt;vt=null,this.setClear(st)}},getReversed:function(){return K},setTest:function(_t){_t?ht(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!L&&(n.depthMask(_t),nt=_t)},setFunc:function(_t){if(K&&(_t=od[_t]),lt!==_t){switch(_t){case Qa:n.depthFunc(n.NEVER);break;case to:n.depthFunc(n.ALWAYS);break;case eo:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case io:n.depthFunc(n.EQUAL);break;case no:n.depthFunc(n.GEQUAL);break;case so:n.depthFunc(n.GREATER);break;case ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=_t}},setLocked:function(_t){L=_t},setClear:function(_t){vt!==_t&&(vt=_t,K&&(_t=1-_t),n.clearDepth(_t))},reset:function(){L=!1,nt=null,lt=null,vt=null,K=!1}}}function s(){let L=!1,K=null,nt=null,lt=null,vt=null,_t=null,Gt=null,st=null,te=null;return{setTest:function(Nt){L||(Nt?ht(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Nt){K!==Nt&&!L&&(n.stencilMask(Nt),K=Nt)},setFunc:function(Nt,Mt,ee){(nt!==Nt||lt!==Mt||vt!==ee)&&(n.stencilFunc(Nt,Mt,ee),nt=Nt,lt=Mt,vt=ee)},setOp:function(Nt,Mt,ee){(_t!==Nt||Gt!==Mt||st!==ee)&&(n.stencilOp(Nt,Mt,ee),_t=Nt,Gt=Mt,st=ee)},setLocked:function(Nt){L=Nt},setClear:function(Nt){te!==Nt&&(n.clearStencil(Nt),te=Nt)},reset:function(){L=!1,K=null,nt=null,lt=null,vt=null,_t=null,Gt=null,st=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,g=!1,x=null,_=null,b=null,v=null,M=null,S=null,p=null,w=new $t(0,0,0),I=0,P=!1,D=null,N=null,R=null,A=null,U=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let J=null,at={},rt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),$=new Qt().fromArray(rt),ot=new Qt().fromArray(zt);function yt(L,K,nt,lt){let vt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(L,_t),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<nt;Gt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(K+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return _t}let Dt={};Dt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(tr),ve(!1),hi(Uc),ht(n.CULL_FACE),xe(ws);function ht(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function pe(L,K){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[L]===K?!1:(n.bindFramebuffer(L,K),u[L]=K,!0)}function Ut(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function he(L,K){let nt=m,lt=!1;if(L){nt=f.get(K),nt===void 0&&(nt=[],f.set(K,nt));let vt=L.textures;if(nt.length!==vt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Gt=vt.length;_t<Gt;_t++)nt[_t]=n.COLOR_ATTACHMENT0+_t;nt.length=vt.length,lt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,lt=!0);lt&&n.drawBuffers(nt)}function Me(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let jt={[Es]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Lu]:n.FUNC_REVERSE_SUBTRACT};jt[Du]=n.MIN,jt[Nu]=n.MAX;let Le={[As]:n.ZERO,[bn]:n.ONE,[Uu]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Ou]:n.DST_ALPHA,[Fu]:n.ONE_MINUS_SRC_COLOR,[is]:n.ONE_MINUS_SRC_ALPHA,[zu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Wu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(L,K,nt,lt,vt,_t,Gt,st,te,Nt){if(L===ws){g===!0&&(Ot(n.BLEND),g=!1);return}if(g===!1&&(ht(n.BLEND),g=!0),L!==Ts){if(L!==x||Nt!==P){if((_!==Es||M!==Es)&&(n.blendEquation(n.FUNC_ADD),_=Es,M=Es),Nt)switch(L){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}b=null,v=null,S=null,p=null,w.set(0,0,0),I=0,x=L,P=Nt}return}vt=vt||K,_t=_t||nt,Gt=Gt||lt,(K!==_||vt!==M)&&(n.blendEquationSeparate(jt[K],jt[vt]),_=K,M=vt),(nt!==b||lt!==v||_t!==S||Gt!==p)&&(n.blendFuncSeparate(Le[nt],Le[lt],Le[_t],Le[Gt]),b=nt,v=lt,S=_t,p=Gt),(st.equals(w)===!1||te!==I)&&(n.blendColor(st.r,st.g,st.b,te),w.copy(st),I=te),x=L,P=!1}function De(L,K){L.side===$e?Ot(n.CULL_FACE):ht(n.CULL_FACE);let nt=L.side===gi;K&&(nt=!nt),ve(nt),L.blending===cr&&L.transparent===!1?xe(ws):xe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let lt=L.stencilWrite;o.setTest(lt),lt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ui(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function hi(L){L!==Ru?(ht(n.CULL_FACE),L!==N&&(L===Uc?n.cullFace(n.BACK):L===Cu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),N=L}function ke(L){L!==R&&(O&&n.lineWidth(L),R=L)}function ui(L,K,nt){L?(ht(n.POLYGON_OFFSET_FILL),(A!==K||U!==nt)&&(A=K,U=nt,a.getReversed()&&(K=-K,nt=-nt),n.polygonOffset(K,nt))):Ot(n.POLYGON_OFFSET_FILL)}function xi(L){L?ht(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function ei(L){L===void 0&&(L=n.TEXTURE0+B-1),J!==L&&(n.activeTexture(L),J=L)}function k(L,K,nt){nt===void 0&&(J===null?nt=n.TEXTURE0+B-1:nt=J);let lt=at[nt];lt===void 0&&(lt={type:void 0,texture:void 0},at[nt]=lt),(lt.type!==L||lt.texture!==K)&&(J!==nt&&(n.activeTexture(nt),J=nt),n.bindTexture(L,K||Dt[L]),lt.type=L,lt.texture=K)}function di(){let L=at[J];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function pt(){try{n.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function We(){try{n.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function z(){try{n.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function it(){try{n.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function tt(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function ut(L,K){d[L]!==K&&(n.pixelStorei(L,K),d[L]=K)}function mt(L){$.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function j(L){ot.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function Q(L,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let lt=nt.get(L);lt===void 0&&(lt=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,lt,lt),nt.set(L,lt))}function dt(L,K,nt){let vt=c.get(K).get(L);l[vt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,at={},u={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,_=null,b=null,v=null,M=null,S=null,p=null,w=new $t(0,0,0),I=0,P=!1,D=null,N=null,R=null,A=null,U=null,$.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ot,bindFramebuffer:pe,getBoundFramebuffer:Ut,drawBuffers:he,useProgram:Me,setBlending:xe,setMaterial:De,setFlipSided:ve,setCullFace:hi,setLineWidth:ke,setPolygonOffset:ui,setScissorTest:xi,activeTexture:ei,bindTexture:k,unbindTexture:di,compressedTexImage2D:we,compressedTexImage3D:Ee,texImage2D:z,texImage3D:it,pixelStorei:ut,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:T,texSubImage2D:pt,texSubImage3D:We,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Zt,scissor:mt,viewport:j,reset:Et}}function av(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return g?new OffscreenCanvas(C,T):Fr("canvas")}function _(C,T,z){let it=1,tt=Zt(C);if((tt.width>z||tt.height>z)&&(it=z/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(it*tt.width),mt=Math.floor(it*tt.height);u===void 0&&(u=x(ut,mt));let j=T?x(ut,mt):u;return j.width=ut,j.height=mt,j.getContext("2d").drawImage(C,0,0,ut,mt),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+mt+")."),j}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function b(C){return C.type===Ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,T,z,it,tt,ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),z===n.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),T===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),z===n.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),z===n.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=ut?Nr:oe.getTransfer(tt);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Q===ye?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),z===n.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function p(C,T){let z;return C?T===null||T===ji||T===Rs?z=n.DEPTH24_STENCIL8:T===Ii?z=n.DEPTH32F_STENCIL8:T===hr&&(z=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===Rs?z=n.DEPTH_COMPONENT24:T===Ii?z=n.DEPTH_COMPONENT32F:T===hr&&(z=n.DEPTH_COMPONENT16),z}function w(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==Be?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);i.get(C).__ref=T,m.add(T),y.register(C,T,T)}function P(C){let T=i.get(C).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function D(C){R(C.target)}function N(C){A(C.target)}function R(C){C.removeEventListener("dispose",D),P(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function A(C){C.removeEventListener("dispose",N),P(C),V(C)}function U(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):R(T))}m.clear(),d.clear()}function B(C){let T=i.get(C);if(T.__webglInit===void 0)return;let z=C.source,it=f.get(z);if(it){let tt=it[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(C),Object.keys(it).length===0&&f.delete(z)}i.remove(C)}function O(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let z=C.source,it=f.get(z);delete it[T.__cacheKey],a.memory.textures--}function V(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&R(z),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ut=0;ut<T.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)n.deleteFramebuffer(T.__webglFramebuffer[tt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,ut=it.length;tt<ut;tt++){let mt=i.get(it[tt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(C)}let G=0;function J(){G=0}function at(){return G}function rt(C){G=C}function zt(){let C=G;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ot(C,T){let z=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let it=C.image;if(it===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function yt(C,T){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){xe(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function Dt(C,T){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){xe(z,C,T);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function ht(C,T){let z=i.get(C);if(C.version>0&&z.__version!==C.version){De(z,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}let Ot={[er]:n.REPEAT,[pn]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},pe={[Pe]:n.NEAREST,[Po]:n.NEAREST_MIPMAP_NEAREST,[Zc]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[Yu]:n.LINEAR_MIPMAP_NEAREST,[Bn]:n.LINEAR_MIPMAP_LINEAR},Ut={[ju]:n.NEVER,[sh]:n.ALWAYS,[Qu]:n.LESS,[sa]:n.LEQUAL,[td]:n.EQUAL,[nh]:n.GEQUAL,[ed]:n.GREATER,[id]:n.NOTEQUAL};function he(C,T){let z=T.magFilter,it=T.minFilter;if(T.type===Ii&&T.format!==gn&&T.format!==wn&&t.has("OES_texture_float_linear")===!1&&((z!==Pe||it!==Pe&&it!==Po)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Pe,it=it!==Pe&&it!==Be&&T.mipmaps.length>0?Po:Pe),n.texParameteri(C,n.TEXTURE_WRAP_S,Ot[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ot[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ot[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,pe[z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,pe[it]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==Zc&&T.minFilter!==Bn||T.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),I(T));let it=T.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let ut=$(T);if(ut!==C.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[ut].usedTimes++;let mt=tt[C.__cacheKey];mt!==void 0&&(tt[C.__cacheKey].usedTimes--,mt.usedTimes===0&&O(T)),C.__cacheKey=ut,C.__webglTexture=tt[ut].texture}return z}function jt(C,T,z){return Math.floor(Math.floor(C/z)/T)}function Le(C,T,z,it){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,z,it,T.data);else{ut.sort((Et,L)=>Et.start-L.start);let mt=0;for(let Et=1;Et<ut.length;Et++){let L=ut[mt],K=ut[Et],nt=L.start+L.count,lt=jt(K.start,T.width,4),vt=jt(L.start,T.width,4);K.start<=nt+1&&lt===vt&&jt(K.start+K.count-1,T.width,4)===lt?L.count=Math.max(L.count,K.start+K.count-L.start):(++mt,ut[mt]=K)}ut.length=mt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Et=0,L=ut.length;Et<L;Et++){let K=ut[Et],nt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),vt=nt%T.width,_t=Math.floor(nt/T.width),Gt=lt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,vt,_t,Gt,st,z,it,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function xe(C,T,z){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);let tt=Me(C,T),ut=T.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+z);let mt=i.get(ut);if(ut.version!==mt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=oe.getPrimaries(oe.workingColorSpace),te=T.colorSpace===zn?null:oe.getPrimaries(T.colorSpace),Nt=T.colorSpace===zn||st===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=_(T.image,!1,s.maxTextureSize);Q=Vt(T,Q);let dt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),L=S(T.internalFormat,dt,Et,T.normalized,T.colorSpace,T.isVideoTexture);he(it,T);let K,nt=T.mipmaps,lt=T.isVideoTexture!==!0,vt=mt.__version===void 0||tt===!0,_t=ut.dataReady,Gt=w(T,Q);if(T.isDepthTexture)L=p(T.format===wn,T.type),vt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,dt,Et,null));else if(T.isDataTexture)if(nt.length>0){lt&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,L,nt[0].width,nt[0].height);for(let st=0,te=nt.length;st<te;st++)K=nt[st],lt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,dt,Et,K.data):e.texImage2D(n.TEXTURE_2D,st,L,K.width,K.height,0,dt,Et,K.data);T.generateMipmaps=!1}else lt?(vt&&e.texStorage2D(n.TEXTURE_2D,Gt,L,Q.width,Q.height),_t&&Le(T,Q,dt,Et)):e.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,dt,Et,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,L,nt[0].width,nt[0].height,Q.depth);for(let st=0,te=nt.length;st<te;st++)if(K=nt[st],T.format!==Qi)if(dt!==null)if(lt){if(_t)if(T.layerUpdates.size>0){let Nt=uh(K.width,K.height,T.format,T.type);for(let Mt of T.layerUpdates){let ee=K.data.subarray(Mt*Nt/K.data.BYTES_PER_ELEMENT,(Mt+1)*Nt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Mt,K.width,K.height,1,dt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,Q.depth,dt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,L,K.width,K.height,Q.depth,0,K.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,Q.depth,dt,Et,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,L,K.width,K.height,Q.depth,0,dt,Et,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,L,nt[0].width,nt[0].height);for(let st=0,te=nt.length;st<te;st++)K=nt[st],T.format!==Qi?dt!==null?lt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,st,L,K.width,K.height,0,K.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,dt,Et,K.data):e.texImage2D(n.TEXTURE_2D,st,L,K.width,K.height,0,dt,Et,K.data)}else if(T.isDataArrayTexture)if(lt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,L,Q.width,Q.height,Q.depth),_t)if(T.layerUpdates.size>0){let st=uh(Q.width,Q.height,T.format,T.type);for(let te of T.layerUpdates){let Nt=Q.data.subarray(te*st/Q.data.BYTES_PER_ELEMENT,(te+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,Q.width,Q.height,1,dt,Et,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Et,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,dt,Et,Q.data);else if(T.isData3DTexture)lt?(vt&&e.texStorage3D(n.TEXTURE_3D,Gt,L,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Et,Q.data)):e.texImage3D(n.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,dt,Et,Q.data);else if(T.isFramebufferTexture){if(vt)if(lt)e.texStorage2D(n.TEXTURE_2D,Gt,L,Q.width,Q.height);else{let st=Q.width,te=Q.height;for(let Nt=0;Nt<Gt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,L,st,te,0,dt,Et,null),st>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),d.add(T),st.onpaint=ee=>{let ze=ee.changedElements;for(let Gi of d)ze.includes(Gi.image)&&(Gi.needsUpdate=!0)},st.requestPaint();return}let te;try{te=st.getElementImageDefaultSize(Q)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;st.requestPaint();return}let Nt=Math.ceil(te.width),Mt=Math.ceil(te.height);if(Nt===0||Mt===0)return;(vt||C.__width!==Nt||C.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Nt,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&vt){let st=Zt(nt[0]);e.texStorage2D(n.TEXTURE_2D,Gt,L,st.width,st.height)}for(let st=0,te=nt.length;st<te;st++)K=nt[st],lt?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt,Et,K):e.texImage2D(n.TEXTURE_2D,st,L,dt,Et,K);T.generateMipmaps=!1}else if(lt){if(vt){let st=Zt(Q);e.texStorage2D(n.TEXTURE_2D,Gt,L,st.width,st.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Et,Q)}else e.texImage2D(n.TEXTURE_2D,0,L,dt,Et,Q);b(T)&&T.mipmapsAutoUpdate===!0&&v(it),mt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function De(C,T,z){if(T.image.length!==6)return;let it=Me(C,T),tt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let ut=i.get(tt);if(tt.version!==ut.__version||it===!0){e.activeTexture(n.TEXTURE0+z);let mt=oe.getPrimaries(oe.workingColorSpace),j=T.colorSpace===zn?null:oe.getPrimaries(T.colorSpace),Q=T.colorSpace===zn||mt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Et=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Mt=0;Mt<6;Mt++)!dt&&!Et?L[Mt]=_(T.image[Mt],!0,s.maxCubemapSize):L[Mt]=Et?T.image[Mt].image:T.image[Mt],L[Mt]=Vt(T,L[Mt]);let K=L[0],nt=r.convert(T.format,T.colorSpace),lt=r.convert(T.type),vt=S(T.internalFormat,nt,lt,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Gt=ut.__version===void 0||it===!0,st=tt.dataReady,te=w(T,K);he(n.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(vt=p(T.format===wn,T.type),Gt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,K.width,K.height,0,nt,lt,null)}else if(dt){_t&&Gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,vt,K.width,K.height);for(let Mt=0;Mt<6;Mt++){Nt=L[Mt].mipmaps;for(let ee=0;ee<Nt.length;ee++){let ze=Nt[ee];T.format!==Qi?nt!==null?_t?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,ze.width,ze.height,nt,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,vt,ze.width,ze.height,0,ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,ze.width,ze.height,nt,lt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,vt,ze.width,ze.height,0,nt,lt,ze.data)}}}else{if(Nt=T.mipmaps,_t&&Gt){Nt.length>0&&te++;let Mt=Zt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Et){_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,L[Mt].width,L[Mt].height,nt,lt,L[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,L[Mt].width,L[Mt].height,0,nt,lt,L[Mt].data);for(let ee=0;ee<Nt.length;ee++){let Gi=Nt[ee].image[Mt].image;_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,Gi.width,Gi.height,nt,lt,Gi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,vt,Gi.width,Gi.height,0,nt,lt,Gi.data)}}else{_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,lt,L[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,nt,lt,L[Mt]);for(let ee=0;ee<Nt.length;ee++){let ze=Nt[ee];_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,nt,lt,ze.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,vt,nt,lt,ze.image[Mt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ut.__version=tt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ve(C,T,z,it,tt,ut){let mt=r.convert(z.format,z.colorSpace),j=r.convert(z.type),Q=S(z.internalFormat,mt,j,z.normalized,z.colorSpace),dt=i.get(T),Et=i.get(z);if(Et.__renderTarget=T,!dt.__hasExternalTextures){let L=Math.max(1,T.width>>ut),K=Math.max(1,T.height>>ut);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,Q,L,K,T.depth,0,mt,j,null):e.texImage2D(tt,ut,Q,L,K,0,mt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),pt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,Et.__webglTexture,0,Ee(T)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,Et.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function hi(C,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let it=T.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ut=p(T.stencilBuffer,tt),mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(T),ut,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(T),ut,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ut,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,C)}else{let it=T.textures;for(let tt=0;tt<it.length;tt++){let ut=it[tt],mt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=S(ut.internalFormat,mt,j,ut.normalized,ut.colorSpace);pt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(T),Q,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(C,T,z){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(T.depthTexture);tt.__renderTarget=T;let ut=it?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),it?ht(T.depthTexture,0):ot(T.depthTexture,0);let mt=tt.__webglTexture,j=Ee(T),Q=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,dt=T.depthTexture.format===wn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===gn)pt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,mt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,mt,0);else if(T.depthTexture.format===wn)pt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,mt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ui(C){let T=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=it}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)ke(T.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?ke(T.__webglFramebuffer[0],C,0):ke(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),hi(T.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),hi(T.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xi(C,T,z){let it=i.get(C);T!==void 0&&ve(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ui(C)}function ei(C){let T=C.texture,z=i.get(C),it=i.get(T);C.addEventListener("dispose",N),I(C);let tt=C.textures,ut=C.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,a.memory.textures++),ut){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)z.__webglFramebuffer[j][Q]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let j=0,Q=tt.length;j<Q;j++){let dt=i.get(tt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),L=S(Q.internalFormat,dt,Et,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=Ee(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),hi(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),he(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ve(z.__webglFramebuffer[j][Q],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ve(z.__webglFramebuffer[j],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,Q=tt.length;j<Q;j++){let dt=tt[j],Et=i.get(dt),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Et.__webglTexture),he(L,dt),ve(z.__webglFramebuffer,C,dt,n.COLOR_ATTACHMENT0+j,L,0),b(dt)&&v(L)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),he(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ve(z.__webglFramebuffer[Q],C,T,n.COLOR_ATTACHMENT0,j,Q);else ve(z.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,j,0);b(T)?v(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ui(C)}function k(C){let T=C.textures;for(let z=0,it=T.length;z<it;z++){let tt=T[z];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let ut=M(C),mt=i.get(tt).__webglTexture;e.bindTexture(ut,mt),v(ut),e.unbindTexture()}}}let di=[];function we(C){if(C.samples>0){if(pt(C)===!1){let T=C.textures,z=C.width,it=C.height,tt=n.COLOR_BUFFER_BIT,ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(C),j=T.length>1;if(j)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Et=i.get(T[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,z,it,0,0,z,it,tt,n.NEAREST),l===!0&&(di.length=0,di.push(n.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&di.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Et=i.get(T[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ee(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Vt(C,T){let z=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Dr&&z!==zn&&(oe.getTransfer(z)===ye?(it!==Qi||tt!==Pi)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",z)),T}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=J,this.getTextureUnits=at,this.setTextureUnits=rt,this.setTexture2D=ot,this.setTexture2DArray=yt,this.setTexture3D=Dt,this.setTextureCube=ht,this.rebindTextures=xi,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ui,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pt,this.dispose=U}function ov(n,t){function e(i,s=zn){let r,a=oe.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Lo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jc)return n.BYTE;if(i===Kc)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===Io)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===eh)return n.RGB;if(i===Qi)return n.RGBA;if(i===gn)return n.DEPTH_COMPONENT;if(i===wn)return n.DEPTH_STENCIL;if(i===No)return n.RED;if(i===Uo)return n.RED_INTEGER;if(i===ss)return n.RG;if(i===Fo)return n.RG_INTEGER;if(i===Oo)return n.RGBA_INTEGER;if(i===jr||i===Qr||i===ta||i===ea)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Bo||i===zo||i===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Go||i===Wo||i===qo||i===Xo||i===ia||i===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vo||i===Go)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return r.COMPRESSED_R11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===dl||i===na||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends xn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Mh,x={},_=e.getContextAttributes(),b=null,v=null,M=[],S=[],p=new Jt,w=null,I=null,P=new pi;P.viewport=new Qt;let D=new pi;D.viewport=new Qt;let N=[P,D],R=new Co,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=M[$];return ot===void 0&&(ot=new sr,M[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=M[$];return ot===void 0&&(ot=new sr,M[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=M[$];return ot===void 0&&(ot=new sr,M[$]=ot),ot.getHandSpace()};function B($){let ot=S.indexOf($.inputSource);if(ot===-1)return;let yt=M[ot];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let $=0;$<M.length;$++){let ot=S[$];ot!==null&&(S[$]=null,M[$].disconnect(ot))}A=null,U=null,g.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,v=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Dt=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?wn:gn,Dt=_.stencil?Rs:ji);let Ot={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xe(u.textureWidth,u.textureHeight,{format:Qi,type:Pi,depthTexture:new Ki(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let ot=0;ot<$.removed.length;ot++){let yt=$.removed[ot],Dt=S.indexOf(yt);Dt>=0&&(S[Dt]=null,M[Dt].disconnect(yt))}for(let ot=0;ot<$.added.length;ot++){let yt=$.added[ot],Dt=S.indexOf(yt);if(Dt===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=S.length){S.push(yt),Dt=Ot;break}else if(S[Ot]===null){S[Ot]=yt,Dt=Ot;break}if(Dt===-1)break}let ht=M[Dt];ht&&ht.connect(yt)}}function G($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,yt=$.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),R.near=D.near=P.near=ot,R.far=D.far=P.far=yt,(A!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,U=R.far),R.layers.mask=$.layers.mask|6,P.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;let Dt=$.parent,ht=R.cameras;G(R,Dt);for(let Ot=0;Ot<ht.length;Ot++)G(ht[Ot],Dt);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),J($,R,Dt)};function J($,ot,yt){yt===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=lo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function($){return x[$]};let at=null;function rt($,ot){if(h=ot.getViewerPose(c||a),m=ot,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Dt=!1;yt.length!==R.cameras.length&&(R.cameras.length=0,Dt=!0);for(let Ut=0;Ut<yt.length;Ut++){let he=yt[Ut],Me=null;if(f!==null)Me=f.getViewport(he);else{let Le=d.getViewSubImage(u,he);Me=Le.viewport,Ut===0&&(t.setRenderTargetTextures(v,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(v))}let jt=N[Ut];jt===void 0&&(jt=new pi,jt.layers.enable(Ut),jt.viewport=new Qt,N[Ut]=jt),jt.matrix.fromArray(he.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(he.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ut===0&&(R.matrix.copy(jt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Dt===!0&&R.cameras.push(jt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ut=d.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(ht&&ht.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Ut=0;Ut<yt.length;Ut++){let he=yt[Ut].camera;if(he){let Me=x[he];Me||(Me=new Wr,x[he]=Me);let jt=d.getCameraImage(he);Me.sourceTexture=jt}}}}for(let yt=0;yt<M.length;yt++){let Dt=S[yt],ht=M[yt];Dt!==null&&ht!==void 0&&ht.update(Dt,ot,c||a)}at&&at($,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let zt=new Dd;zt.setAnimationLoop(rt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},hv=new ge,Gd=new Yt;Gd.set(-1,0,0,0,1,0,0,0,1);function uv(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,lh(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&f(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===gi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===gi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===gi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dv(n,t,e,i){let s={},r={};function a(_,b){let v=b.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,b){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let M=b.program;i.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=n.createBuffer(),v=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,p=v.length;S<p;S++){let w=v[S];if(Array.isArray(w))for(let I=0,P=w.length;I<P;I++)h(w[I],S,I,M);else h(w,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,v,M){if(u(_,b,v,M)===!0){let S=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let I=0;I<p.length;I++){let P=p[I],D=y(P,!0);d(P,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function d(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function u(_,b,v,M){let S=_.value,p=b+"_"+v;if(Array.isArray(S)){M[p]===void 0&&(M[p]=[]);let w=M[p],I=!1;for(let P=0;P<S.length;P++)f(S[P],w,P)===!0&&(I=!0);return I}return f(S,M,p)}function f(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let M=b[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function m(_){let b=_.uniforms,v=0,M=16;for(let p=0,w=b.length;p<w;p++){let I=Array.isArray(b[p])?b[p]:[b[p]];for(let P=0,D=I.length;P<D;P++){let N=I[P],R=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(b[p])||Array.isArray(N.value),U=v;for(let O=0,V=R.length;O<V;O++){let G=R[O],J=y(G,A),at=v%M,rt=at%J.boundary,zt=at+rt;v+=rt,zt!==0&&M-zt<J.storage&&(v+=M-zt),O===0&&(U=v),v+=J.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((v-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let b=_.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function pv(){return Tn===null&&(Tn=new bs(fv,16,16,ss,Li),Tn.name="DFG_LUT",Tn.minFilter=Be,Tn.magFilter=Be,Tn.wrapS=pn,Tn.wrapT=pn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var _l=class{constructor(t={}){let{canvas:e=sd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=f,g=new Set([Oo,Fo,Uo]),x=new Set([Pi,ji,hr,Rs,Lo,Do]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,p=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,N=null,R=null,A=null,U=null;this._outputColorSpace=vi;let B=0,O=0,V=null,G=-1,J=null,at=new Qt,rt=new Qt,zt=null,$=new $t(0),ot=0,yt=e.width,Dt=e.height,ht=1,Ot=null,pe=null,Ut=new Qt(0,0,yt,Dt),he=new Qt(0,0,yt,Dt),Me=!1,jt=new Ss,Le=new mo,xe=!1,De=!1,ve=new ge,hi=new q,ke=new Qt,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function ei(){return V===null?ht:1}let k=i;function di(E,F){return e.getContext(E,F)}let we,Ee,pt,We,Vt,Zt,C,T,z,it,tt,ut,mt,j,Q,dt,Et,L,K,nt,lt,vt,_t;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){let F="webgl2";if(k=di(F,E),k===null)throw di(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Wt("WebGLRenderer: "+E.message),E}function Gt(){we=new Tg(k),we.init(),lt=new ov(k,we),Ee=new pg(k,we,t,lt),pt=new rv(k,we),Ee.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),R=k.createFramebuffer(),A=k.createFramebuffer(),U=k.createFramebuffer(),We=new Rg(k),Vt=new qx,Zt=new av(k,we,pt,Vt,Ee,lt,We),C=new wg(P),T=new Ap(k),vt=new dg(k,T),z=new Eg(k,T,We,vt),it=new Pg(k,z,T,vt,We),L=new Cg(k,Ee,Zt),Q=new mg(Vt),tt=new Wx(P,C,we,Ee,vt,Q),ut=new uv(P,Vt),mt=new $x,j=new Qx(we),Et=new ug(P,C,pt,it,m,l),dt=new sv(P,it,Ee),_t=new dv(k,We,Ee,pt),K=new fg(k,we,We),nt=new Ag(k,we,We),We.programs=tt.programs,P.capabilities=Ee,P.extensions=we,P.properties=Vt,P.renderLists=mt,P.shadowMap=dt,P.state=pt,P.info=We}y!==Pi&&(I=new Lg(y,e.width,e.height,o,s,r));let st=new bh(P,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=we.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=we.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){E===void 0||E===ht||(ht=E,this.setSize(yt,Dt,!1))},this.getSize=function(E){return E.set(yt,Dt)},this.setSize=function(E,F,Y=!0){if(st.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=E,Dt=F,e.width=Math.floor(E*ht),e.height=Math.floor(F*ht),Y===!0&&(e.style.width=E+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(yt*ht,Dt*ht).floor()},this.setDrawingBufferSize=function(E,F,Y){yt=E,Dt=F,ht=Y,e.width=Math.floor(E*Y),e.height=Math.floor(F*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(y===Pi){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,F,Y,H){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,F,Y,H),pt.viewport(at.copy(Ut).multiplyScalar(ei()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,F,Y,H){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,F,Y,H),pt.scissor(rt.copy(he).multiplyScalar(ei()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){pt.setScissorTest(Me=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Y=!0){let H=0;if(E){let W=!1;if(V!==null){let gt=V.texture.format;W=g.has(gt)}if(W){let gt=V.texture.type,At=x.has(gt),xt=Et.getClearColor(),St=Et.getClearAlpha(),kt=xt.r,qt=xt.g,ae=xt.b;At?(_[0]=kt,_[1]=qt,_[2]=ae,_[3]=St,k.clearBufferuiv(k.COLOR,0,_)):(b[0]=kt,b[1]=qt,b[2]=ae,b[3]=St,k.clearBufferiv(k.COLOR,0,b))}else H|=k.COLOR_BUFFER_BIT}F&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I!==null&&I.dispose(),Et.dispose(),mt.dispose(),j.dispose(),Zt.dispose(),Vt.dispose(),C.dispose(),it.dispose(),z.dispose(),vt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",qh),st.removeEventListener("sessionend",Xh),fs.stop()};function te(E){E.preventDefault(),ah("WebGLRenderer: Context Lost."),D=!0}function Nt(){ah("WebGLRenderer: Context Restored."),D=!1;let E=We.autoReset,F=dt.enabled,Y=dt.autoUpdate,H=dt.needsUpdate,W=dt.type;Gt(),We.autoReset=E,dt.enabled=F,dt.autoUpdate=Y,dt.needsUpdate=H,dt.type=W}function Mt(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let F=E.target;F.removeEventListener("dispose",ee),ze(F)}function ze(E){Gi(E),Vt.remove(E)}function Gi(E){let F=Vt.get(E).programs;F!==void 0&&(F.forEach(function(Y){tt.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,H,W,gt){F===null&&(F=ui);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Nf(E,F,Y,H,W);pt.setMaterial(H,At);let St=Y.index,kt=1;if(H.wireframe===!0){if(St=z.getWireframeAttribute(Y),St===void 0)return;kt=2}let qt=Y.drawRange,ae=Y.attributes.position,Lt=qt.start*kt,se=(qt.start+qt.count)*kt;gt!==null&&(Lt=Math.max(Lt,gt.start*kt),se=Math.min(se,(gt.start+gt.count)*kt)),St!==null?(Lt=Math.max(Lt,0),se=Math.min(se,St.count)):ae!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ae.count));let Ne=se-Lt;if(Ne<0||Ne===1/0)return;vt.setup(W,H,xt,Y,St);let Ae,Te=K;if(St!==null&&(Ae=T.get(St),Te=nt,Te.setIndex(Ae)),W.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*ei()),Te.setMode(k.LINES)):Te.setMode(k.TRIANGLES);else if(W.isLine){let ii=H.linewidth;ii===void 0&&(ii=1),pt.setLineWidth(ii*ei()),W.isLineSegments?Te.setMode(k.LINES):W.isLineLoop?Te.setMode(k.LINE_LOOP):Te.setMode(k.LINE_STRIP)}else W.isPoints?Te.setMode(k.POINTS):W.isSprite&&Te.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ii=W._multiDrawStarts,Rt=W._multiDrawCounts,fi=W._multiDrawCount,me=St?T.get(St).bytesPerElement:1,ps=Vt.get(H).currentProgram.getUniforms();for(let ni=0;ni<fi;ni++)ps.setValue(k,"_gl_DrawID",ni),Te.render(ii[ni]/me,Rt[ni])}else if(W.isInstancedMesh)Te.renderInstances(Lt,Ne,W.count);else if(Y.isInstancedBufferGeometry){let ii=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,ii);Te.renderInstances(Lt,Ne,Rt)}else Te.render(Lt,Ne)};function Wh(E,F,Y,H){N!==null&&E.isNodeMaterial&&N.setObject(H,E),xe===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=gi,E.needsUpdate=!0,Tr(E,F,H),E.side=Mn,E.needsUpdate=!0,Tr(E,F,H),E.side=$e):Tr(E,F,H)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,F,Y),S=j.get(Y),S.init(F),w.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),De=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,De),xe===!0&&Q.setGlobalState(this.clippingPlanes,F),N!==null&&dt.render(S.state.shadowsArray,Y,F);let H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let xt=gt[At];Wh(xt,Y,F,W),H.add(xt)}else Wh(gt,Y,F,W),H.add(gt)}),S=w.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(E,F,Y=null){let H=this.compile(E,F,Y);return new Promise(W=>{function gt(){if(H.forEach(function(At){let St=Vt.get(At).currentProgram;(St===void 0||St.isReady())&&H.delete(At)}),H.size===0){W(E);return}setTimeout(gt,10)}we.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let nc=null;function Lf(E){nc&&nc(E)}function qh(){fs.stop()}function Xh(){fs.start()}let fs=new Dd;fs.setAnimationLoop(Lf),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(E){nc=E,st.setAnimationLoop(E),E===null?fs.stop():fs.start()},st.addEventListener("sessionstart",qh),st.addEventListener("sessionend",Xh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,F);let Y=st.enabled===!0&&st.isPresenting===!0,H=I!==null&&(V===null||Y)&&I.begin(P,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,F,V),S=j.get(E,w.length),S.init(F),S.state.textureUnits=Zt.getTextureUnits(),w.push(S),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Le.setFromArrayCamera(F):jt.setFromProjectionMatrix(ve,Ui,F.reversedDepth),De=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,De),M=mt.get(E,p.length),M.init(),p.push(M),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=P.xr.getDepthSensingMesh();At!==null&&sc(At,F,-1/0,P.sortObjects)}sc(E,F,0,P.sortObjects),M.finish(),N!==null&&N.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(Ot,pe),xi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xi&&Et.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let W=S.state.shadowsArray;if(dt.render(W,E,F),xe===!0&&Q.endShadows(),(H&&I.hasRenderPass())===!1){let At=M.opaque,xt=M.transmissive;if(S.setupLights(),F.isArrayCamera){let St=F.cameras;if(xt.length>0)for(let kt=0,qt=St.length;kt<qt;kt++){let ae=St[kt];Yh(At,xt,E,ae)}xi&&Et.render(E);for(let kt=0,qt=St.length;kt<qt;kt++){let ae=St[kt];$h(M,E,ae,ae.viewport)}}else xt.length>0&&Yh(At,xt,E,F),xi&&Et.render(E),$h(M,E,F)}V!==null&&O===0&&(Zt.updateMultisampleRenderTarget(V),Zt.updateRenderTargetMipmap(V)),H&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,F),vt.resetDefaultState(),G=-1,J=null,w.pop(),w.length>0?(S=w[w.length-1],Zt.setTextureUnits(S.state.textureUnits),xe===!0&&Q.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?M=p[p.length-1]:M=null,N!==null&&N.renderEnd()};function sc(E,F,Y,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let At=F.isArrayCamera?Le:jt;if(!E.frustumCulled||E.intersectsFrustum(At)){H&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let xt=it.update(E),St=E.material;St.visible&&M.push(E,xt,St,Y,ke.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let At=F.isArrayCamera?Le:jt;if(!E.frustumCulled||E.intersectsFrustum(At)){let xt=it.update(E),St=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),ke.copy(xt.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(St)){let kt=xt.groups;for(let qt=0,ae=kt.length;qt<ae;qt++){let Lt=kt[qt],se=St[Lt.materialIndex];se&&se.visible&&M.push(E,xt,se,Y,ke.z,Lt,F)}}else St.visible&&M.push(E,xt,St,Y,ke.z,null,F)}}}let gt=E.children;for(let At=0,xt=gt.length;At<xt;At++)sc(gt[At],F,Y,H)}function $h(E,F,Y,H){let{opaque:W,transmissive:gt,transparent:At}=E;S.setupLightsView(Y),xe===!0&&Q.setGlobalState(P.clippingPlanes,Y),H&&pt.viewport(at.copy(H)),W.length>0&&ba(W,F,Y),gt.length>0&&ba(gt,F,Y),At.length>0&&ba(At,F,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Yh(E,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Lt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Xe(1,1,{generateMipmaps:!0,type:Lt?Li:Pi,minFilter:Bn,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let gt=S.state.transmissionRenderTarget[H.id],At=H.viewport||at;gt.setSize(At.z*P.transmissionResolutionScale,At.w*P.transmissionResolutionScale);let xt=P.getRenderTarget(),St=P.getActiveCubeFace(),kt=P.getActiveMipmapLevel();P.setRenderTarget(gt),P.getClearColor($),ot=P.getClearAlpha(),ot<1&&P.setClearColor(16777215,.5),P.clear(),xi&&Et.render(Y);let qt=P.toneMapping;P.toneMapping=Sn;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),xe===!0&&Q.setGlobalState(P.clippingPlanes,H),ba(E,Y,H),Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Ne=F.length;se<Ne;se++){let Ae=F[se],{object:Te,geometry:ii,material:Rt,group:fi}=Ae;if(Rt.side===$e&&Te.layers.test(H.layers)){let me=Rt.side;Rt.side=gi,Rt.needsUpdate=!0,Zh(Te,Y,H,ii,Rt,fi),Rt.side=me,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Zt.updateMultisampleRenderTarget(gt),Zt.updateRenderTargetMipmap(gt))}P.setRenderTarget(xt,St,kt),P.setClearColor($,ot),ae!==void 0&&(H.viewport=ae),P.toneMapping=qt}function ba(E,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,gt=E.length;W<gt;W++){let At=E[W],{object:xt,geometry:St,group:kt}=At,qt=At.material;qt.allowOverride===!0&&H!==null&&(qt=H),xt.layers.test(Y.layers)&&Zh(xt,F,Y,St,qt,kt)}}function Zh(E,F,Y,H,W,gt){N!==null&&W.isNodeMaterial&&N.setObject(E,W),E.onBeforeRender(P,F,Y,H,W,gt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(P,F,Y,H,E,gt),W.transparent===!0&&W.side===$e&&W.forceSinglePass===!1?(W.side=gi,W.needsUpdate=!0,P.renderBufferDirect(Y,F,H,W,E,gt),W.side=Mn,W.needsUpdate=!0,P.renderBufferDirect(Y,F,H,W,E,gt),W.side=$e):P.renderBufferDirect(Y,F,H,W,E,gt),E.onAfterRender(P,F,Y,H,W,gt)}function Jh(E){let F=0;for(let Y of E)Y.texture!==null&&F++;return F}function Tr(E,F,Y){F.isScene!==!0&&(F=ui);let H=Vt.get(E),W=S.state.lights,gt=S.state.shadowsArray,At=W.state.version,xt=tt.getParameters(E,W.state,gt,F,Y,S.state.lightProbeGridArray),St=tt.getProgramCacheKey(xt),kt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",ee),kt=new Map,H.programs=kt,H.programVariants=new Map);let ae=kt.get(St);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===At)return jh(E,xt),ae}else xt.uniforms=tt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,xt),E.onBeforeCompile(xt,P),ae=tt.acquireProgram(xt,St),kt.set(St,ae),H.uniforms=xt.uniforms;let Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),jh(E,xt),H.needsLights=Ff(E),H.lightsStateVersion=At,H.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Jh(S.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function Df(E,F,Y,H,W){let gt=Vt.get(E),At=gt.currentProgram.id+","+H+","+W,xt=gt.programVariants.get(At);return xt===void 0?(xt=Tr(E,F,Y),gt.programVariants.set(At,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=W),xt}function Kh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function jh(E,F){let Y=Vt.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Nf(E,F,Y,H,W){F.isScene!==!0&&(F=ui),Zt.resetTextureUnits();let gt=F.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,xt=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:oe.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,kt=C.get(H.envMap||At,St),qt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Ne=!!Y.morphAttributes.color,Ae=Sn;H.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ae=P.toneMapping);let Te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ii=Te!==void 0?Te.length:0,Rt=Vt.get(H),fi=S.state.lights;if(xe===!0&&(De===!0||E!==J)){let Re=E===J&&H.id===G;Q.setState(H,E,Re)}let me=!1,ps=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==fi.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==kt||H.fog===!0&&Rt.fog!==gt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Q.numPlanes||Rt.numIntersection!==Q.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==ae||Rt.morphTargets!==Lt||Rt.morphNormals!==se||Rt.morphColors!==Ne||Rt.morphTargetsCount!==ii||Rt.numLightProbeGrids!==Jh(S.state.lightProbeGridArray)?me=!0:(Rt.outputColorSpace!==xt||Rt.toneMapping!==Ae)&&(ps=!0):(me=!0,Rt.__version=H.version);let ni=Rt.currentProgram;(me===!0||ps===!0)&&(ni=ps===!0?Df(H,F,W,xt,Ae):Tr(H,F,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,ni,Rt));let Sa=!1,Xn=!1,ms=!1,de=ni.getUniforms(),Je=Rt.uniforms;if(pt.useProgram(ni.program)&&(Sa=!0,Xn=!0,ms=!0),H.id!==G&&(G=H.id,Xn=!0),Sa||J!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",E.projectionMatrix),de.setValue(k,"viewMatrix",E.matrixWorldInverse);let qe=de.map.cameraPosition;qe!==void 0&&qe.setValue(k,hi.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Xn=!0,ms=!0)}if(Rt.needsLights&&(fi.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",fi.state.sunShadowMap,Zt),fi.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",fi.state.directionalShadowMap,Zt),fi.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",fi.state.spotShadowMap,Zt),fi.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",fi.state.pointShadowMap,Zt)),W.isSkinnedMesh){de.setOptional(k,W,"bindMatrix"),de.setOptional(k,W,"bindMatrixInverse");let Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),de.setValue(k,"boneTexture",Re.boneTexture,Zt))}W.isBatchedMesh&&(de.setOptional(k,W,"batchingTexture"),de.setValue(k,"batchingTexture",W._matricesTexture,Zt),de.setOptional(k,W,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",W._indirectTexture,Zt),de.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",W._colorsTexture,Zt));let Wi=Y.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&L.update(W,Y,ni),(Xn||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,de.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=pv()),Xn){if(de.setValue(k,"toneMappingExposure",P.toneMappingExposure),Rt.needsLights&&Uf(Je,ms),gt&&H.fog===!0&&ut.refreshFogUniforms(Je,gt),ut.refreshMaterialUniforms(Je,H,ht,Dt,S.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Re=v,qe=0;for(let un of S.state.lightProbeGridArray)un.texture!==null&&(Re.textures[qe]=un.texture,Re.min[qe]=un.boundingBox.min,Re.max[qe]=un.boundingBox.max,Re.resolution[qe]=un.resolution,Re.intensity[qe]=un.intensity,qe++);for(let un in Re)Re[un].length=qe;Je.probesSH.value=Re.textures,Je.probesMin.value=Re.min,Je.probesMax.value=Re.max,Je.probesResolution.value=Re.resolution,Je.probesIntensity.value=Re.intensity}ur.upload(k,Kh(Rt),Je,Zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ur.upload(k,Kh(Rt),Je,Zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(k,"center",W.center),de.setValue(k,"modelViewMatrix",W.modelViewMatrix),de.setValue(k,"normalMatrix",W.normalMatrix),de.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Re=H.uniformsGroups;for(let qe=0,un=Re.length;qe<un;qe++){let tu=Re[qe];_t.update(tu,ni),_t.bind(tu,ni)}}return ni}function Uf(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Ff(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,F,Y){let H=Vt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(E.texture).__webglTexture=F,Vt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Y=Vt.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){V=E,B=F,O=Y;let H=null,W=!1,gt=!1;if(E){let xt=Vt.get(E);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(E.viewport),rt.copy(E.scissor),zt=E.scissorTest,pt.viewport(at),pt.scissor(rt),pt.setScissorTest(zt),G=-1;return}else if(xt.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Zt.rebindTextures(E,Vt.get(E.texture).__webglTexture,Vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Vt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let kt=Vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?H=kt[F][Y]:H=kt[F],W=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?H=Vt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?H=kt[Y]:H=kt,at.copy(E.viewport),rt.copy(E.scissor),zt=E.scissorTest}else at.copy(Ut).multiplyScalar(ht).round(),rt.copy(he).multiplyScalar(ht).round(),zt=Me;if(Y!==0&&(H=R),pt.bindFramebuffer(k.FRAMEBUFFER,H)&&pt.drawBuffers(E,H),pt.viewport(at),pt.scissor(rt),pt.setScissorTest(zt),W){let xt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,Y)}else if(gt){let xt=F;for(let St=0;St<E.textures.length;St++){let kt=Vt.get(E.textures[St]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+St,kt.__webglTexture,Y,xt)}}else if(E!==null&&Y!==0){let xt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,Y)}G=-1};function Qh(E){let F=Vt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ee.textureFormatReadable(E.format),F.__typeReadable=Ee.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Y,H,W,gt,At,xt=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let kt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,St);try{let qt=E.textures[xt],ae=qt.format,Lt=qt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let se=Qh(qt);if(se.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&Y>=0&&Y<=E.height-W&&k.readPixels(F,Y,H,W,lt.convert(ae),lt.convert(Lt),gt)}finally{pt.bindFramebuffer(k.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,H,W,gt,At,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(F>=0&&F<=E.width-H&&Y>=0&&Y<=E.height-W){let kt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,St);let qt=E.textures[xt],ae=qt.format,Lt=qt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let se=Qh(qt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.bufferData(k.PIXEL_PACK_BUFFER,gt.byteLength,k.STREAM_READ),k.readPixels(F,Y,H,W,lt.convert(ae),lt.convert(Lt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);let Ae=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ad(k,Ae,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,gt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ne),k.deleteSync(Ae),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(E.image.width*H),gt=Math.floor(E.image.height*H),At=F!==null?F.x:0,xt=F!==null?F.y:0;Zt.setTexture2D(E,0),pt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,At,xt,W,gt),pt.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,H=null,W=0,gt=0){let At,xt,St,kt,qt,ae,Lt,se,Ne,Ae=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Y!==null)At=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,qt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-W);At=Math.floor(E.width*de),xt=Math.floor(E.height*de),E.isDataArrayTexture?St=Ae.depth:E.isData3DTexture?St=Math.floor(Ae.depth*de):St=1,kt=0,qt=0,ae=0}H!==null?(Lt=H.x,se=H.y,Ne=H.z):(Lt=0,se=0,Ne=0);let Te=lt.convert(F.format),ii=lt.convert(F.type),Rt;F.isData3DTexture?(Zt.setTexture3D(F,0),Rt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Rt=k.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Rt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let fi=pt.getParameter(k.UNPACK_ROW_LENGTH),me=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),ps=pt.getParameter(k.UNPACK_SKIP_PIXELS),ni=pt.getParameter(k.UNPACK_SKIP_ROWS),Sa=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Ae.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ae.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),pt.pixelStorei(k.UNPACK_SKIP_ROWS,qt),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,ae);let Xn=E.isDataArrayTexture||E.isData3DTexture,ms=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let de=Vt.get(E),Je=Vt.get(F),Wi=Vt.get(de.__renderTarget),Re=Vt.get(Je.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Wi.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<St;qe++)Xn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,W,ae+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(F).__webglTexture,gt,Ne+qe)),k.blitFramebuffer(kt,qt,kt+At,qt+xt,Lt,se,Lt+At,se+xt,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Vt.has(E)){let de=Vt.get(E),Je=Vt.get(F);pt.bindFramebuffer(k.READ_FRAMEBUFFER,A),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Wi=0;Wi<St;Wi++)Xn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.__webglTexture,W,ae+Wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,W),ms?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.__webglTexture,gt,Ne+Wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Je.__webglTexture,gt),W!==0?k.blitFramebuffer(kt,qt,kt+At,qt+xt,Lt,se,Lt+At,se+xt,k.COLOR_BUFFER_BIT,k.NEAREST):ms?k.copyTexSubImage3D(Rt,gt,Lt,se,Ne+Wi,kt,qt,At,xt):k.copyTexSubImage2D(Rt,gt,Lt,se,kt,qt,At,xt);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ms?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Rt,gt,Lt,se,Ne,At,xt,St,Te,ii,Ae.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Rt,gt,Lt,se,Ne,Ae.width,Ae.height,St,Te,Ae.data):k.texSubImage3D(Rt,gt,Lt,se,Ne,At,xt,St,Te,ii,Ae):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,gt,Lt,se,At,xt,Te,ii,Ae.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,gt,Lt,se,Ae.width,Ae.height,Te,Ae.data):k.texSubImage2D(k.TEXTURE_2D,gt,Lt,se,At,xt,Te,ii,Ae);pt.pixelStorei(k.UNPACK_ROW_LENGTH,fi),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,ps),pt.pixelStorei(k.UNPACK_SKIP_ROWS,ni),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Sa),gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Rt),pt.unbindTexture()},this.initRenderTarget=function(E){Vt.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var ft=q;var mv=ge;var tn=(n=0,t=0,e=0)=>new ft(n,t,e),Ps=(n,t)=>Array.from({length:n},t),Sl=()=>new Qt,Ct={uSun:{value:tn(1.5,2.1,3.3)},uSD:{value:tn(.46,.56,-.69).normalize()},uSky:{value:tn(.16,.22,.4)},uGnd:{value:tn(.1,.09,.15)},uCam:{value:tn()},uT:{value:0},uSh:{value:null},uSM:{value:new mv},uShK:{value:1},uPr:{value:null},uDet:{value:null},uWall:{value:tn(.5,.5,.6)},uFogC:{value:tn(.05,.08,.16)},uFogK:{value:.1},uFoc:{value:new Qt(.5,.25,1,0)},uPL:{value:Ps(4,()=>new Qt(0,1,0,.001))},uPC:{value:Ps(4,()=>tn())},uVein:{value:Ps(6,()=>new Qt(0,-9,0,.1))},uVK:{value:Ps(6,()=>0)},uBite:{value:Ps(8,()=>new Qt(0,-9,0,0))},uHand:{value:new Qt(0,-9,0,0)},uHandD:{value:new Qt(0,1,.3,1)},uSpot:{value:new Qt(0,-9,0,0)},uSpotD:{value:new Qt(0,-1,0,.9)}},Tl=`float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); return mix(n2(p.xy+z*17.3), n2(p.xy+(z+1.)*17.3), f); }`,Hn=`precision highp sampler2DShadow; uniform vec3 uSun, uSD, uSky, uGnd, uCam, uWall, uFogC; uniform float uT, uShK, uFogK; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform vec4 uPL[4], uFoc; uniform vec3 uPC[4];
${Tl}
float coc(vec3 p){ float d = distance(uCam,p); float c = d < uFoc.x ? -clamp((uFoc.x-d)/(uFoc.x*.62),0.,1.) : clamp((d-uFoc.x-uFoc.y)/(uFoc.x*4.6), 0., 1.); return .5+.5*c*uFoc.z; }
float shadow(vec3 p, vec3 n){ vec4 q = uSM*vec4(p+n*.014,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= .0010; float a = 0., r = h2(gl_FragCoord.xy)*6.283; mat2 R = mat2(cos(r),-sin(r),sin(r),cos(r)); const float k = .0024; a += texture(uSh, c+vec3(R*vec2(-.9,-.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.3,-.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.9,.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(-.3,.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.0,.4)*k,0.)); return mix(1., a*.2, uShK); }
vec3 env(vec3 r, float ro){ float s = mix(.05,.6,ro); vec3 c = mix(uGnd*1.1, uSky*uWall*1.6, smoothstep(-.35,.45,r.y)); vec2 w = vec2(r.x*1.1-.42, r.y-.46); vec2 a = abs(w); float win = smoothstep(.34+s,.34-s,a.x)*smoothstep(.36+s,.36-s,a.y)*step(r.z,.2)*(1.-.8*smoothstep(.02+s*.3,.0,min(a.x,a.y))*(1.-ro)); return c + win*uSun*.42*(1.-ro*.6); }
vec3 lamps(vec3 p, vec3 n, float wrap){ vec3 c = vec3(0.); for (int i=0;i<4;i++){ vec3 d = uPL[i].xyz-p; float r2 = dot(d,d); float k = uPL[i].w; float a = k*k/(r2+k*k*.35); a *= smoothstep(k*6.,k*1.5,sqrt(r2)); c += uPC[i]*a*max(0.,(dot(n,d)/sqrt(r2+1e-4)+wrap)/(1.+wrap)); } return c; }
vec3 fogit(vec3 c, vec3 p){ float d = distance(uCam,p); return mix(c, uFogC, 1.-exp(-uFogK*max(0.,d-.4))); }`,Wd=`attribute vec4 nrm, col, mat, skin; varying vec3 vP, vN, vL, vR; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
#ifdef INST
attribute vec4 aA; attribute vec3 aC;
#else
uniform vec4 aA; uniform vec3 aC;
#endif
#ifdef RIG
uniform vec4 uRp[8], uRa[8];
void bone(int b, float w, inout vec3 p, inout vec3 n){ vec4 a = uRa[b], q = uRp[b]; if (abs(q.w) < .0001 || w < .004) return; if (dot(a.xyz,a.xyz) < .01) { p.z += .030*aA.y*sin(aA.x*1.+a.w)*smoothstep(.40,.0,length(p.xy-q.xy)); return; } float t = abs(q.w) > 50. ? aA.x : q.w*aA.y*sin(aA.x+a.w); t *= w; float s = sin(t), c = cos(t); vec3 k = a.xyz, d = p-q.xyz; p = q.xyz + d*c + cross(k,d)*s + k*dot(k,d)*(1.-c); n = n*c + cross(k,n)*s + k*dot(k,n)*(1.-c); }
#endif
#ifdef BODY
uniform mat4 uB[14];
#endif
#ifdef ABD
uniform float uFull;
#endif
uniform float uT; uniform vec3 uCam;
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vR = n; vC = vec4(col.rgb*col.rgb, col.a); vM = vec4(floor(mat.x*255.+.5), mat.yzw); vUv = uv; vPat = aA.z; vec3 t = aC;
if (vM.x < 3.5 || vM.x > 5.5 && vM.x < 6.5) vC.rgb *= mix(vec3(1.), t, vM.z);
#ifdef ABD
{ float z = clamp(p.z/.52,0.,1.), k = sin(min(1.,z*1.12)*3.1416); p.xy *= 1.+uFull*1.55*k; p.z *= 1.+uFull*.32; p.y -= uFull*.075*k; n.z *= 1.-.4*uFull; n = normalize(n); }
#endif
#ifdef RIG
float w1 = skin.z*1.; int b0 = int(skin.x*255.+.5), b1 = int(skin.y*255.+.5); vec3 p1 = p, n1 = n; bone(b0,1.,p,n); if (w1 > .01) { bone(b1,1.,p1,n1); p = mix(p,p1,w1); n = mix(n,n1,w1); }
#endif
#ifdef BODY
{ float w1 = skin.z; mat4 M = uB[int(skin.x*255.+.5)]*(1.-w1) + uB[int(skin.y*255.+.5)]*w1;
#ifdef HAIR
 p.xyz += nrm.xyz*0.;
#endif
 p = (M*vec4(p,1.)).xyz; n = mat3(M)*n; }
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
vec4 w = M*vec4(p,1.); vN = normalize(mat3(M)*n); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,qd=`${Hn}
uniform sampler2D uPr, uDet; uniform vec4 uFx, uVein[6], uBite[8], uHand, uHandD, uSpot, uSpotD; uniform float uVK[6]; uniform float uEm, uFade; varying vec3 vP, vN, vL, vR; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
#ifdef ABD
uniform float uFull;
#endif
#ifdef FLOOR
uniform float uFl; uniform vec3 uFc, uFd;
#endif
#ifdef WALLP
uniform float uWp; uniform vec3 uWa, uWb, uWc;
#endif
float cap2(vec2 p, vec2 a, vec2 b){ p -= a; b -= a; return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.)); }
float handsdf(vec2 p){ float d = length(p*vec2(1.,.86))-.40; d = min(d, cap2(p,vec2(-.28,.25),vec2(-.40,.86))-.105); d = min(d, cap2(p,vec2(-.09,.32),vec2(-.12,1.02))-.11); d = min(d, cap2(p,vec2(.10,.32),vec2(.15,.99))-.11); d = min(d, cap2(p,vec2(.27,.24),vec2(.40,.80))-.095); d = min(d, cap2(p,vec2(-.28,-.10),vec2(-.72,.34))-.12); return min(d, cap2(p,vec2(0.,-.2),vec2(0.,-1.7))-.24); }
vec3 bump(vec3 n, vec3 x, vec3 y, vec2 dh, float k){ vec3 r1 = cross(y,n), r2 = cross(n,x); float det = dot(x,r1); vec3 g = sign(det)*(dh.x*r1+dh.y*r2)*k; return normalize(abs(det)*n-g); }
vec3 veinmap(vec3 p){ float r = 0., g = 0.; for (int i=0;i<6;i++){ if (uVK[i] < .01) continue; float d = distance(p,uVein[i].xyz)/uVein[i].w; if (d > 1.25) continue; vec3 q = p*34.+float(i)*7.; float a = n3(q), b = n3(q*2.3+4.); float l = smoothstep(.10,.0,abs(a-.5))+.75*smoothstep(.075,.0,abs(b-.5)); float pu = .62+.38*pow(.5+.5*sin(uT*7.-d*4.+float(i)),3.); r += (l*.95+.34)*smoothstep(1.1,.10,d)*uVK[i]*pu; g += smoothstep(.10,.0,abs(d-1.02))*uVK[i]*.35; } return vec3(r,g,0.); }
void main(){
#ifdef SHADOW
gl_FragColor = vec4(1.);
#else
if (uFade < .999 && h2(floor(gl_FragCoord.xy)) > uFade) discard;
vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, ao = vC.a; vec3 alb = vC.rgb, em = vec3(0.), v = normalize(uCam-vP); float me = 0., wrap = 0., sheen = 0., sss = 0., coat = 0.; float dist = distance(uCam,vP); vec3 dx = dFdx(vP), dy = dFdy(vP);
// fine relief, seen only from very near
float near = smoothstep(1.5,.25,dist); vec3 an = abs(vR); float jt = (h2(gl_FragCoord.xy)-.5)*.16; vec3 lx = dFdx(vL), ly = dFdy(vL); vec2 q, qx, qy; if (an.y+jt > max(an.x,an.z)) { q = vL.xz; qx = lx.xz; qy = ly.xz; } else if (an.x+jt > an.z) { q = vL.zy; qx = lx.zy; qy = ly.zy; } else { q = vL.xy; qx = lx.xy; qy = ly.xy; }
#ifdef FLOOR
{ vec2 q = vP.xz; if (uFl < .5) { float x = q.x*5.5; float i = floor(x); float y = q.y*.9+h1(i)*7.; float j = floor(y); vec2 f = vec2(fract(x),fract(y)); float g = n2(vec2(q.x*70.,q.y*3.+i*9.))*.5+n2(vec2(q.x*26.,q.y*1.6+j*3.))*.5; alb = mix(uFc,uFd,g*.55+h2(vec2(i,j))*.45); float w = fwidth(x)*1.2; alb *= 1.-.55*max(smoothstep(.03+w,.0,min(f.x,1.-f.x)),smoothstep(.008+w*.2,.0,min(f.y,1.-f.y))); ro = .30+.2*g; coat = .7; }
 else if (uFl < 1.5) { vec2 t = vec2(q.x/1.45, q.y/.98); vec2 f = fract(t); vec2 id = floor(t); bool fl = mod(id.x+id.y,2.)<.5; float s = fl ? q.y : q.x; float g = n2(vec2(s*220.,(fl?q.x:q.y)*9.))*.6+.4*step(.5,fract(s*52.)); alb = mix(uFc,uFd,g*.5); vec2 e = min(f,1.-f)*vec2(1.45,.98); alb = mix(vec3(.05,.10,.06), alb, smoothstep(.030,.036,min(e.x,e.y))); ro = .7; sheen = .3; }
 else { vec2 g = q*1.7; vec2 f = min(fract(g),1.-fract(g)); float e = min(f.x,f.y); alb = mix(uFc,uFd,step(.5,h2(floor(g)))*.5); alb *= .55+.45*smoothstep(.010,.020,e); if (uFl > 2.5) { float s = fract((q.x+q.y)*2.2); alb = mix(alb, mix(vec3(.75,.42,.03),vec3(.02),step(.5,s)), step(1.35,abs(q.x))*step(abs(q.x),1.62)); } ro = .20; coat = .9; }
 ao *= .45+.55*smoothstep(.0,.6,min(2.5-abs(vP.x),vP.z+2.6)); }
#endif
#ifdef WALLP
{ vec2 q = vUv; if (uWp < .5) { float s = fract(q.x*6.); alb = mix(uWa,uWb,step(.5,s)); vec2 f = fract(vec2(q.x*6.,q.y*3.)+vec2(0.,floor(q.x*6.)*.5))-.5; alb = mix(alb,uWc,smoothstep(.09,.07,length(f*vec2(.5,1.)))*.7); } else if (uWp < 1.5) { alb = mix(uWa,uWb,n2(q*9.)*.6+n2(q*60.)*.4); } else if (uWp < 2.5) { float h = fract(q.y*1.6); alb = uWa*(.86+.14*n2(q*vec2(3.,60.))); alb = mix(alb,uWb,smoothstep(.02,.0,min(h,1.-h))); float g = fract(q.x*1.1); alb = mix(alb,uWb,smoothstep(.012,.0,min(g,1.-g))); } else { vec2 f = fract(q*vec2(1.25,1.25)); vec2 e = min(f,1.-f); alb = mix(uWa,uWb,.4*n2(q*7.)); alb *= .5+.5*smoothstep(.008,.022,min(e.x,e.y)); vec2 r = abs(e-.07); alb = mix(alb,uWc,smoothstep(.020,.014,length(r))); me = .7; ro = .42; }
 alb *= .92+.08*n2(q*140.); ao *= .5+.5*smoothstep(-.05,.7,vP.y)*smoothstep(3.45,2.6,vP.y); if (me < .5) ro = .92; }
#endif
#if !defined(FLOOR) && !defined(WALLP)
if (ty < .5) { coat = .25; } else if (ty < 1.5) { sss = pa > .5 ? .35 : 1.; wrap = .30; coat = pa > .5 ? .9 : .42; 
#ifdef GIANT
 vec2 a = q*21.; vec4 t0 = texture2D(uDet,a), t1 = texture2D(uDet,a+qx*21.), t2 = texture2D(uDet,a+qy*21.); float k = pa > .5 ? .15 : 1.; n = bump(n,dx,dy,vec2(t1.r-t0.r,t2.r-t0.r),.00095*near*k); alb *= 1.-(1.-t0.r)*.20*near*k; vec4 m = texture2D(uDet,q*2.3); alb *= mix(vec3(1.),vec3(1.06,.90,.86),(m.a-.4)*.9*k); ro = mix(ro,ro+.22*(t0.r-.6),near*k);
 for (int i=0;i<8;i++) if (uBite[i].w > .001) { vec3 d = vP-uBite[i].xyz; float r = length(d)/uBite[i].w; if (r < 1.7) { float b = smoothstep(1.,.0,r); n = normalize(n+normalize(d+n*.002)*b*(1.-b)*2.6); alb = mix(alb, alb*vec3(1.35,.42,.38), smoothstep(1.7,.2,r)*.85); alb = mix(alb, vec3(.30,.01,.01), smoothstep(.10,.05,r)); } }
 vec3 vm = veinmap(vP); em += vec3(2.7,.20,.12)*vm.x*.62 + vec3(2.6,.7,.25)*vm.y; alb = mix(alb, vec3(.8,.10,.08), clamp(vm.x*.5,0.,.7));
#endif
}
else if (ty < 2.5) { sheen = .75; wrap = .22; vec2 a = q*22.; float wf = near*(1.-smoothstep(.22,.55,max(length(dFdx(a)),length(dFdy(a)))*32.)); float t0 = texture2D(uDet,a).g; vec2 dh = vec2(texture2D(uDet,a+qx*22.).g, texture2D(uDet,a+qy*22.).g)-t0; n = bump(n,dx,dy,dh,.0042*wf); alb *= mix(.95,.74+.36*t0,wf);
#ifdef PJ
 alb = mix(alb, alb*uFx.rgb, pa*step(.01,uFx.w)); if (uFx.w > 1.5 && pa < .5) { float s = fract(vL.x*(uFx.w > 2.5 ? 34. : 17.)); float w = fwidth(vL.x)*34.; alb = mix(alb, alb*uFx.rgb, smoothstep(.5-w,.5+w,abs(s-.5)*2.)*(uFx.w > 2.5 ? .55 : .9)); }
#endif
}
else if (ty < 3.5) { sheen = .9; wrap = .25; float s = n3(vec3(vL.x*220.,vL.y*50.,vL.z*66.)); alb *= .80+.36*s; if (pa > .5 && vPat > .5) { float k = sin(vL.z*46.+sin(vL.x*22.)*1.6+vL.y*14.); if (vPat < 1.5) alb *= mix(1.,.42,smoothstep(.15,.55,k)); else { float b = n3(vL*13.+vPat*5.); alb = mix(alb, vPat < 2.5 ? vec3(.05,.045,.05) : (b>.62 ? vec3(.55,.22,.05) : vec3(.05,.045,.05)), smoothstep(.50,.56,b)); } } }
else if (ty < 4.5) { me = 1.; vec4 m = texture2D(uDet,q*3.1); ro = clamp(ro+(m.a-.5)*.35,.08,.9); alb *= .82+.3*m.b; } else if (ty < 5.5) { em = alb*(.25+pa*2.6)*uEm; } else if (ty < 6.5) { coat = 1.; }
else if (ty < 7.5) { float g = n3(vec3(vL.x*26.,vL.y*5.,vL.z*26.)), k = n3(vec3(vL.x*140.,vL.y*9.,vL.z*140.)); alb *= .70+.40*g+.18*k; coat = .5; }
else if (ty < 8.5) { alb *= .88+.20*n3(vL*30.); } else if (ty < 9.5) { vec3 t = texture2D(uPr,vUv).rgb; alb *= t; coat = .2; }
else if (ty < 10.5) { wrap = .5; sheen = .3; alb *= .86+.24*n3(vL*24.); em += alb*uSun*.16*max(0.,dot(-n,uSD));
#ifdef ABD
 float z = clamp(vL.z/.52,0.,1.); float fill = smoothstep(.02,.14,uFull*1.25-abs(z-.5)*.35); vec3 bl = mix(vec3(.36,.012,.018),vec3(.95,.05,.03),pow(1.-abs(dot(n,v)),1.4)); alb = mix(alb, bl, fill*(.45+.55*uFull)); float bk = pow(max(0.,dot(-v,uSD)*.5+.5),2.); em += vec3(1.9,.05,.03)*fill*(.10+.55*uFull)*(.35+1.1*bk)*(.8+.2*sin(uT*5.)); coat = .4+.6*fill; ro = mix(ro,.12,fill);
#endif
} else { vec3 t = texture2D(uPr,vUv).rgb; alb = vC.rgb*.5; em = vC.rgb*(.05+pa); coat = .7; }
#endif
#ifdef FACE
alb = mix(alb, vec3(.9,.14,.08), uFx.w*.45*sss);
#endif
float ndl = dot(n,uSD), nl = max((ndl+wrap)/(1.+wrap),0.), nv = max(dot(n,v),.02); float s = ndl > -wrap ? shadow(vP,n) : 0.;
// what is about to land on her
if (uHand.w > .003) { vec2 d = vP.xz-uHand.xz; float c = uHandD.x, e = uHandD.y; d = vec2(d.x*e-d.y*c, d.x*c+d.y*e)/uHandD.z; d.x *= uHandD.w; float so = mix(.55,.05,uHand.w); float k = smoothstep(so,-so*.45,handsdf(d*1.0+vec2(0.,.30)))*smoothstep(.55,.0,abs(vP.y-uHand.y)-.1); float dk = k*uHand.w; s *= 1.-dk; ao *= 1.-.78*dk; }
vec3 h = normalize(v+uSD); float nh = max(dot(n,h),0.), vh = max(dot(v,h),0.); float a = max(ro*ro,.006), a2 = a*a, dd = nh*nh*(a2-1.)+1., D = a2/(3.14159*dd*dd); vec3 F0 = mix(vec3(.04),alb,me); vec3 F = F0+(1.-F0)*pow(1.-vh,5.);
float hy = n.y*.5+.5; vec3 amb = mix(uGnd,uSky,hy); vec3 df = alb*(1.-me); vec3 sun = uSun*nl*s; if (sss > .01) { vec3 k = vec3(1.25,.62,.46); sun = mix(sun, uSun*mix(vec3(s*nl), vec3(smoothstep(-.45,1.,ndl))*k*(.30+.70*s), .42)*1.10, sss); }
vec3 L = lamps(vP,n,max(wrap,.15)); vec3 aoc = mix(vec3(ao), pow(vec3(ao), vec3(.62,.86,1.)), .7); vec3 c = df*(amb*aoc + sun*mix(1.,ao,.35) + L*mix(1.,ao,.5)); c += min(D*.25,18.)*F*uSun*max(ndl,0.)*s*mix(1.,.6,ro);
vec3 rf = reflect(-v,n); float fz = pow(1.-nv,5.); vec3 E = env(rf,ro); if (me > .5) c += E*alb*1.5*ao + L*alb*.8; else c += E*(.04+.96*fz*(1.-ro*.7))*coat*ao; c += sheen*pow(1.-nv,3.)*(alb*.7+.10)*(amb*.8+uSun*.26*s+L*.3)*ao; c += sss*alb*vec3(1.2,.42,.26)*pow(1.-nv,2.6)*(amb*.35+uSun*.26*(.25+.75*s)*smoothstep(-.3,.6,dot(-v,uSD)))*ao;
if (uSpot.w > .01) { vec3 d = vP-uSpot.xyz; float l = length(d); float k = smoothstep(uSpotD.w,uSpotD.w+.012,dot(d/l,uSpotD.xyz)); c += (alb*.9+.05)*vec3(3.4,.55,.35)*k*uSpot.w*max(.15,dot(n,-d/l)); }

#ifdef MQ
float rk = 1.;
#ifdef ABD
rk = 1.-.85*clamp(uFull*2.,0.,1.);
#endif
c += rk*vec3(.50,.72,1.15)*pow(1.-nv,1.7)*.85*(.6+uSun*.2) + alb*.30*uSky;
#endif
c += em*mix(1.,ao,.3); gl_FragColor = vec4(fogit(c,vP),coc(vP));
#endif
}`,ca=[];function oi(n={},t={}){let e={uFx:{value:Sl()},uEm:{value:1},uFade:{value:1},aA:{value:Sl()},aC:{value:tn(1,1,1)},uRp:{value:Ps(8,Sl)},uRa:{value:Ps(8,Sl)},...t},i=new be({uniforms:{...Ct,...e},vertexShader:Wd,fragmentShader:qd,defines:{...n},side:n.TWO?$e:Mn});return i.o=e,i.dm=new be({uniforms:{...Ct,...e},vertexShader:Wd,fragmentShader:qd,defines:{...n,SHADOW:1},side:$e,colorWrite:!1}),i}var _i=n=>(ca.push(n),n),Bi=n=>{let t=ca.indexOf(n);t>=0&&ca.splice(t,1)},wl=class{constructor(t,e=1536){this.r=t;let i=new Ki(e,e);i.compareFunction=sa,i.minFilter=i.magFilter=Be,this.rt=new Xe(e,e,{depthTexture:i,depthBuffer:!0,stencilBuffer:!1}),Ct.uSh.value=i,this.cam=new ts(-1.75,1.75,1.75,-1.75,.5,16),this.sc=new On,this.sc.matrixAutoUpdate=!1,this.at=tn(0,.6,.05)}render(t){let e=this.cam,i=Ct.uSD.value;e.position.copy(this.at).addScaledVector(i,8),e.up.set(0,1,0),e.lookAt(this.at),e.updateMatrixWorld(),e.updateProjectionMatrix(),Ct.uSM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse),t.updateMatrixWorld();let s=this.r,r=[];for(let l of t.children)l.visible&&!ca.includes(l)&&!l.userData.group&&(l.visible=!1,r.push(l));let a=[];for(let l of ca)l.material.dm&&(a.push(l,l.material),l.material=l.material.dm);let o=Ct.uSh.value;Ct.uSh.value=null,s.setRenderTarget(this.rt),s.clear(),s.render(t,e),Ct.uSh.value=o;for(let l=0;l<a.length;l+=2)a[l].material=a[l+1];for(let l of r)l.visible=!0;s.setRenderTarget(null)}},gv=async n=>{let t=await fetch(n);if(!t.ok)throw new Error(n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]!==31||i[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},Ke={},xv={},vv=(n,t)=>{let[e,i,s,r,a,o,l]=t.o,c=t.n,h=new Int16Array(n,e,c*4),d=new Float32Array(c*3),u=t.s/32767;for(let m=0;m<c;m++)d[m*3]=h[m*4]*u,d[m*3+1]=h[m*4+1]*u,d[m*3+2]=h[m*4+2]*u;let f=new Ve;return f.setAttribute("position",new fe(d,3)),f.setAttribute("nrm",new fe(new Int8Array(n,i,c*4),4,!0)),f.setAttribute("col",new fe(new Uint8Array(n,s,c*4),4,!0)),f.setAttribute("mat",new fe(new Uint8Array(n,r,c*4),4,!0)),f.setAttribute("skin",new fe(new Uint8Array(n,a,c*4),4,!0)),f.setAttribute("uv",new fe(new Uint16Array(n,o,c*2),2,!0)),f.setIndex(new fe(t.big?new Uint32Array(n,l,t.i):new Uint16Array(n,l,t.i),1)),f.boundingSphere=new _n(tn((t.lo[0]+t.hi[0])/2,(t.lo[1]+t.hi[1])/2,(t.lo[2]+t.hi[2])/2),Math.hypot(t.hi[0]-t.lo[0],t.hi[1]-t.lo[1],t.hi[2]-t.lo[2])/2*1.4),f},as=n=>xv[n]||=Promise.all([fetch(`data/${n}.json`).then(t=>t.json()),gv(`data/${n}.bin.gz`)]).then(([t,e])=>{for(let i in t.m)Ke[i]={...t.m[i],g:vv(e,t.m[i]),name:i};return{j:t,b:e}}),Xd=()=>{let t=new Uint8Array(1048576),e=new Float32Array(512*512).fill(1),i=(()=>{let u=7;return()=>(u=u*16807%2147483647)/2147483647})(),s=u=>(u%512+512)%512,r=24,a=512/r,o=[];for(let u=0;u<r*r;u++)o.push([(u%r-.15+1.3*i())*a,(Math.floor(u/r)-.15+1.3*i())*a,.2+.8*i()**2]);let l=(u,f)=>o[(f+r)%r*r+(u+r)%r];for(let u=0;u<512;u++)for(let f=0;f<512;f++){let m=Math.floor(f/a),y=Math.floor(u/a),g=1e9,x=1e9,_=1;for(let b=-1;b<2;b++)for(let v=-1;v<2;v++){let M=l(m+v,y+b),S=Math.abs(M[0]-f),p=Math.abs(M[1]-u);S=Math.min(S,512-S),p=Math.min(p,512-p);let w=Math.hypot(S,p);w<g?(x=g,g=w,_=M[2]):w<x&&(x=w)}e[u*512+f]=1-.4*Math.max(0,1-(x-g)/4.6)-.75*_*Math.max(0,1-g/3.6)}let c=(u,f)=>{let m=Array.from({length:u*u},()=>i());return(y,g)=>{let x=y/512*u,_=g/512*u,b=Math.floor(x),v=Math.floor(_),M=x-b,S=_-v,p=M*M*(3-2*M),w=S*S*(3-2*S),I=(P,D)=>m[(D+u)%u*u+(P+u)%u];return(I(b,v)*(1-p)+I(b+1,v)*p)*(1-w)+(I(b,v+1)*(1-p)+I(b+1,v+1)*p)*w}},h=[c(5),c(11),c(23),c(61),c(128)];for(let u=0;u<512;u++)for(let f=0;f<512;f++){let m=u*512+f,y=h[0](f,u)*.5+h[1](f,u)*.3+h[2](f,u)*.2,g=h[3](f,u)*.5+h[4](f,u)*.5,x=16,_=f/512*32,b=u/512*32,v=Math.floor(_)+Math.floor(b)&1,M=_%1-.5,S=b%1-.5,p=v?Math.sqrt(Math.max(0,1-S*S*4))*(.55+.45*Math.cos(M*3.14)):Math.sqrt(Math.max(0,1-M*M*4))*(.55+.45*Math.cos(S*3.14));t[m*4]=Math.max(0,e[m]-.12*g)*255,t[m*4+1]=Math.min(1,p*.86+g*.18)*255,t[m*4+2]=g*255,t[m*4+3]=y*255}let d=new bs(t,512,512);d.wrapS=d.wrapT=er,d.magFilter=Be,d.minFilter=Bn,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,Ct.uDet.value=d};var yv=(n,t)=>{if(n.rig)for(let e in n.rig){let i=n.rig[e];t.uRp.value[+e].set(i[0],i[1],i[2],i[6]),t.uRa.value[+e].set(i[3],i[4],i[5],i[7])}},en=(n,t={})=>{let e=Ke[n],i=oi({...e.rig?{RIG:1}:{},...t});yv(e,i.o);let s=new re(e.g,i);return s.frustumCulled=!1,s.model=e,s.o=i.o,s};var pr=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.b=[],this.f=[],this.k=0}face(t,e,i,s,r=0,a=null,o=null){t.forEach((l,c)=>{this.p.push(...l),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.c.push(i[0]*255,i[1]*255,i[2]*255,(o?o[c]:1)*255),this.m.push(...s,0),this.u.push(...a?a[c]:[0,0]),this.b.push(r)});for(let l=2;l<t.length;l++)this.f.push(this.k,this.k+l-1,this.k+l);this.k+=t.length}box(t,e,i,s,r,a,o,l,c=0){let h=[t-s/2,e-r/2,i-a/2],d=[t+s/2,e+r/2,i+a/2],u=(m,y,g)=>[m?d[0]:h[0],y?d[1]:h[1],g?d[2]:h[2]],f=(m,y)=>this.face(m.map(g=>u(...g)),y,o,l,c);f([[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[0,0,1]),f([[1,0,0],[0,0,0],[0,1,0],[1,1,0]],[0,0,-1]),f([[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[1,0,0]),f([[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[-1,0,0]),f([[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[0,1,0]),f([[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[0,-1,0])}geo(){let t=new Ve,e=fe;return t.setAttribute("position",new _e(this.p,3)),t.setAttribute("nrm",new e(new Int8Array(this.n.map(Math.round)),4,!0)),t.setAttribute("col",new e(new Uint8Array(this.c.map(i=>Math.max(0,Math.min(255,Math.round(i))))),4,!0)),t.setAttribute("mat",new e(new Uint8Array(this.m),4,!0)),t.setAttribute("skin",new e(new Uint8Array(this.k*4),4,!0)),t.setAttribute("uv",new _e(this.u,2)),t.setAttribute("pid",new _e(this.b,1)),t.setIndex(this.f),t}},ha=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},ua={plain:(n=.6,t=0)=>[0,n*255,t*255],cloth:(n=.85,t=0)=>[2,n*255,t*255],metal:(n=.3)=>[4,n*255,0],glow:(n=.5)=>[5,100,n*255],gloss:(n=.2)=>[6,n*255,0],wood:(n=.5)=>[7,n*255,0],plaster:()=>[8,230,0],print:(n=.6)=>[9,n*255,0],screen:(n=.8)=>[11,50,n*255]};var _v="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",El=(n,t)=>new be({vertexShader:_v,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Al=class{constructor(t){this.r=t,this.quad=new re(new Ri(2,2),null),this.quad.frustumCulled=!1,this.scene=new On,this.scene.add(this.quad),this.cam=new ts(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=El(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(2.3,5.2,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new Jt}}),this.down=El(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Jt}}),this.up=El(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new Jt},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new Qt(1,1,1,0)},tint:{value:new q(1,1,1)},lift:{value:new q(0,0,0)},center:{value:new Jt(.5,.52)},exposure:{value:1.12},asp:{value:.5},spd:{value:0},tx:{value:new Jt},shp:{value:.7},edge:{value:new Qt(1,.2,.15,0)},dof:{value:new Qt(.5,.5,.2,1)}},this.comp=El(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
      vec3 aces(vec3 x){ vec3 k = x*.92; vec3 h = 1.-exp(-(k-.62)/.38*1.)*1.; return mix(k, .62+.38*max(h,0.), step(.62,k)); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 d = vUv - center; float r2 = dot(d*vec2(asp*1.6,1.), d*vec2(asp*1.6,1.));
        vec3 c;
        if (blur > .003 || ca > .003) {
          float j = h(gl_FragCoord.xy + time) ; c = vec3(0.); float edge = smoothstep(.02,.34,r2);
          for(int i=0;i<7;i++){ float f = (float(i)+j)/7.; float s = 1. - f*blur*.13*edge; vec2 q = center + d*s; float k = ca*.012*(.25+r2*3.);
            c += vec3(texture2D(t,q+d*k).r, texture2D(t,q).g, texture2D(t,q-d*k).b); }
          c /= 7.;
        } else { c = texture2D(t, vUv).rgb; if (shp > .0) { vec3 n = texture2D(t, vUv+vec2(0.,tx.y)).rgb, s = texture2D(t, vUv-vec2(0.,tx.y)).rgb, e = texture2D(t, vUv+vec2(tx.x,0.)).rgb, w = texture2D(t, vUv-vec2(tx.x,0.)).rgb; vec3 lo = min(c, min(min(n,s),min(e,w))), hi = max(c, max(max(n,s),max(e,w))); c = clamp(c + (c - (n+s+e+w)*.25)*shp, lo, hi); } }
        if (dof.w > .01) { float k0 = texture2D(t,vUv).a*2.-1., k = max(0.,k0), nr = max(0.,-k0); for (int i=0;i<6;i++) { float g = float(i)*1.047+.3; nr = max(nr, -(texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*.009).a*2.-1.)*.85); } nr *= .62; float mx = max(k,nr); if (mx > .03) { vec3 a = c; float W = 1.; float j = h(gl_FragCoord.xy)*6.283; for(int i=0;i<20;i++){ float f = float(i)+.5, r = sqrt(f/20.)*.0155*dof.w; float g = f*2.39996+j; vec4 s = texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*r*mx); float q = s.a*2.-1.; vec3 o = min(s.rgb, vec3(3.4)); float w = q < 0. ? smoothstep(.02,.3,-q) : smoothstep(.0,.2,min(q,max(k,nr*nr))); a += o*w*(1.+dot(o,vec3(.45))); W += w*(1.+dot(o,vec3(.45))); } c = a/W; } }
        if(!(c.r+c.g+c.b < 1e5)) c = vec3(.02); c = max(c, 0.); vec3 bl = texture2D(b, vUv).rgb; c += bl*bloom;
        c *= exposure*tint; c = mix(vec3(dot(c,vec3(.2126,.7152,.0722))), c, sat);
        c = aces(c + lift);
        c *= mix(1., 1.-smoothstep(.10,.66,r2)*.5, vig);
        c = pow(c, vec3(1./2.2));
        c = mix(c, c*c*(3.-2.*c), .16); if(spd > .01){ float a = atan(d.y, d.x*asp*1.0), q = length(d*vec2(asp,1.)); float n = h(vec2(floor(a*46.), floor(time*22.))); float m = h(vec2(floor(a*46.)+.5, 3.)); float ln = smoothstep(.72,1.,n)*smoothstep(.30+.12*m,.62,q)*smoothstep(.5,.1,abs(fract(a*46.)-.5)); c += ln*spd*vec3(1.,.95,.8)*.55; } c = mix(c, c*edge.rgb, smoothstep(.12,.5,length(d*vec2(asp*1.5,1.)))*edge.a);
        c += (h(gl_FragCoord.xy*.7+fract(time)*61.)-.5)*.012;
        c = mix(c, flash.rgb, flash.a);
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e,this.u.tx.value.set(1/t,1/e);let i={type:Li,magFilter:Be,minFilter:Be,depthBuffer:!1};this.main=new Xe(t,e,{...i,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new Xe(Math.max(2,s),Math.max(2,r),i)),a<this.levels-1&&this.p.push(new Xe(Math.max(2,s),Math.max(2,r),i)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let h of i){let d=Math.round(h.x*this.w),u=Math.round(h.y*this.h),f=Math.round(h.w*this.w),m=Math.round(h.h*this.h);r.viewport.set(d,u,f,m),r.scissor.set(d,u,f,m),r.scissorTest=!0,s.setRenderTarget(r);let y=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(h.scene,h.cam),s.shadowMap.autoUpdate=y}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let h=1;h<this.levels;h++){let d=this.d[h-1];this.down.uniforms.t.value=d.texture,this.down.uniforms.px.value.set(.75/d.width,.75/d.height),this.pass(this.down,this.d[h])}let c=this.d[this.levels-1];for(let h=this.levels-2;h>=0;h--)this.up.uniforms.t.value=c.texture,this.up.uniforms.b.value=this.d[h].texture,this.up.uniforms.px.value.set(.6/c.width,.6/c.height),this.up.uniforms.k.value=h===0?.9:1,this.pass(this.up,this.p[h]),c=this.p[h];this.u.t.value=o,this.u.b.value=c.texture,this.pass(this.comp,null),s.autoClear=a}};function Is(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.weighted=i=>{let s=0;for(let a of i)s+=a[1];let r=e()*s;for(let a of i)if((r-=a[1])<=0)return a[0];return i[0][0]},e}var ct=(n,t,e)=>n<t?t:n>e?e:n,Kt=(n,t,e)=>n+(t-n)*e;var Ht=(n,t,e,i)=>Kt(n,t,1-Math.exp(-e*i));var ue=21,je=27,zi=ue*je,Vn=3,ne=(ue-1)*Vn+1,nn=(je-1)*Vn+1,Mi=ne*nn,$d=Array.from({length:Vn},(n,t)=>{let e=t/Vn,i=e*e,s=i*e;return[(-s+2*i-e)/2,(3*s-5*i+2)/2,(-3*s+4*i+e)/2,(s-i)/2]}),Rl=class{constructor(t,e,i){this.w=1.5,this.h=1.35;let s=this.P=new Float32Array(zi*3),r=this.O=new Float32Array(zi*3);this.I=new Float32Array(zi).fill(1),this.C=[];let a=this.w/(ue-1),o=this.h/(je-1);this.dx=a,this.dz=o;let l=(b,v,M)=>{let S=b%ue*a,p=Math.floor(b/ue)*o,w=v%ue*a,I=Math.floor(v/ue)*o;this.C.push(b,v,Math.hypot(S-w,p-I),M)};for(let b=0;b<je;b++)for(let v=0;v<ue;v++){let M=b*ue+v;v<ue-1&&l(M,M+1,1),b<je-1&&l(M,M+ue,1),v<ue-1&&b<je-1&&(l(M,M+ue+1,.6),l(M+1,M+ue,.6)),v<ue-2&&l(M,M+2,.28),b<je-2&&l(M,M+ue*2,.28)}this.C=new Float32Array(this.C),this.home={x:0,y:.9,z:.3},this.pins=new Map,this.wind=[0,0,0],this.bed={y:.47,x:.66,z0:-1,z1:1.02},this.caps=[],this.balls=[],this.level=-1,this.stiff=0,this.off=0,this.wild=0;let c=this.g=new Ve,h=Mi*2;this.vp=new fe(new Float32Array(h*3),3).setUsage(ki),this.vn=new fe(new Float32Array(h*4),4).setUsage(ki),c.setAttribute("position",this.vp),c.setAttribute("nrm",this.vn);let d=new Uint8Array(h*4),u=new Uint8Array(h*4),f=new Float32Array(h*2),m=[],y=new $t(e).convertSRGBToLinear(),g=new $t(i).convertSRGBToLinear();for(let b=0;b<h;b++){let v=b%ne,M=Math.floor(b%Mi/ne),S=b<Mi;f[b*2]=v/(ne-1),f[b*2+1]=M/(nn-1),d.set([255,255,255,255],b*4),u.set([2,216,S?255:0,0],b*4)}for(let b=0;b<nn-1;b++)for(let v=0;v<ne-1;v++){let M=b*ne+v;m.push(M,M+ne,M+1,M+1,M+ne,M+ne+1);let S=M+Mi;m.push(S,S+1,S+ne,S+1,S+ne+1,S+ne)}let x=(b,v)=>m.push(b,v,b+Mi,v,v+Mi,b+Mi);for(let b=0;b<ne-1;b++)x(b+1,b),x((nn-1)*ne+b,(nn-1)*ne+b+1);for(let b=0;b<nn-1;b++)x(b*ne,(b+1)*ne),x((b+1)*ne+ne-1,b*ne+ne-1);c.setAttribute("col",new fe(d,4,!0)),c.setAttribute("mat",new fe(u,4,!0)),c.setAttribute("skin",new fe(new Uint8Array(h*4),4,!0)),c.setAttribute("uv",new fe(f,2)),c.setIndex(m);let _=oi({QUILT:1},{uQa:{value:new q(...new $t(e).toArray())},uQb:{value:new q(...new $t(i).toArray())}});for(let b of[_,_.dm])b.fragmentShader=b.fragmentShader.replace("else if (ty < 2.5) {","else if (ty < 2.5) { { vec2 q = vUv*vec2(5.,4.6); vec2 f = fract(q)-.5; vec2 id = floor(q); float top = vM.z; float edge = min(min(vUv.x,1.-vUv.x)*1.50, min(vUv.y,1.-vUv.y)*1.35); vec3 a = uQa, b = uQb; float d = length(f*vec2(1.,1.)); float mo = smoothstep(.30,.28,d)*(1.-smoothstep(.17,.15,length(f-vec2(.10,-.08)))); float st = smoothstep(.055,.035,min(length(f-vec2(.30,.28)),length(f+vec2(.33,.30)))); float odd = mod(id.x+id.y,2.); alb = mix(a, b, clamp(mo*step(.5,odd)+st*step(odd,.5),0.,1.)); alb = mix(alb, b*vec3(1.,.98,.94), smoothstep(.215,.205,vUv.y)*step(.5,top)*0.+smoothstep(.17,.165,vUv.y)*step(.5,top)); alb = mix(vec3(.93,.89,.80), alb, top); alb = mix(alb, alb*.82, smoothstep(.028,.018,abs(edge-.045))*top); alb *= .88+.12*smoothstep(.0,.10,min(.5-abs(f.x),.5-abs(f.y))); }").replace("uniform sampler2D uPr, uDet;","uniform sampler2D uPr, uDet; uniform vec3 uQa, uQb;");this.m=new re(c,_),this.m.frustumCulled=!1,this.o=_.o,t.add(this.m),_i(this.m),this.nrm=new Float32Array(zi*3),this.reset()}reset(t){let{P:e,O:i,home:s}=this;for(let r=0;r<je;r++)for(let a=0;a<ue;a++){let o=(r*ue+a)*3;e[o]=i[o]=s.x+(a/(ue-1)-.5)*this.w,e[o+1]=i[o+1]=t??s.y,e[o+2]=i[o+2]=s.z+(r/(je-1)-.5)*this.h}}push(t,e,i,s,r,a,o){let l=this.P,c=this.O;for(let h=0;h<zi*3;h+=3){let d=Math.hypot(l[h]-t,l[h+1]-e,l[h+2]-i);if(d<s){let u=1-d/s;c[h]-=r*u/60,c[h+1]-=a*u/60,c[h+2]-=o*u/60}}}near(t,e,i){let s=-1,r=1e9,a=this.P;for(let o=0;o<zi;o++){let l=o*3,c=(a[l]-t)**2+(a[l+1]-e)**2+(a[l+2]-i)**2;c<r&&(r=c,s=o)}return[s,Math.sqrt(r)]}nearXZ(t,e){let i=0,s=1e9,r=this.P;for(let a=0;a<zi;a++){let o=a*3,l=(r[o]-t)**2+(r[o+2]-e)**2;l<s&&(s=l,i=a)}return[i,Math.sqrt(s)]}hold(t,e,i){let s=[],r=this.P;for(let a=0;a<zi;a++){let o=a*3;Math.hypot(r[o]-t,r[o+1]-e,r[o+2]-i)<.2&&s.push([o,r[o]-t,r[o+1]-e,r[o+2]-i])}return this.grab=s.length?{L:s,x:t,y:e,z:i}:null,!!this.grab}step(t,e,i=9.8){for(this.acc=Math.min(.05,(this.acc||0)+t);this.acc>=1/60;)this.acc-=1/60,this.sub(1/60,e,i);this.draw()}sub(t,e,i){this.vcap=2.5+Math.max(0,this.lift||0);let{P:s,O:r,C:a,I:o,wind:l,home:c,bed:h}=this,d=this.stiff>.5?.9:.972,u=zi*3,f=t*t,m=i*f,y=Math.hypot(l[0],l[1],l[2]);for(let _=0,b=0;_<u;_+=3,b++){let v=(s[_]-r[_])*d,M=(s[_+1]-r[_+1])*d,S=(s[_+2]-r[_+2])*d,p=Math.hypot(v,M,S);if(p>.22){let N=.22/p;v*=N,M*=N,S*=N}let w=this.vcap*t;M>w&&(M=w+(M-w)*.25),r[_]=s[_],r[_+1]=s[_+1],r[_+2]=s[_+2];let I=0,P=-m,D=0;if(y>.05){let N=(.65+.6*Math.sin(e*11+s[_]*5+s[_+2]*3)+.35*Math.sin(e*23+b))*f;I+=l[0]*N,P+=(l[1]+y*.32*Math.max(0,Math.sin(e*7+s[_+2]*4+s[_]*2)))*N,D+=l[2]*N}this.level>s[_+1]&&(P+=m*1.55,v*=.93,M*=.9,S*=.93),s[_]+=v+I,s[_+1]+=M+P,s[_+2]+=S+D}if(this.off<=0&&this.back!==0){let _=this.back??0;if(_>0)for(let b=0;b<zi;b++){let v=b*3,M=c.x+(b%ue/(ue-1)-.5)*this.w*.98,S=c.z+(Math.floor(b/ue)/(je-1)-.5)*this.h;s[v]+=(M-s[v])*_,s[v+2]+=(S-s[v+2])*_;let p=c.y+.22*Math.min(1,Math.hypot(M-s[v],S-s[v+2]))*3;s[v+1]<p-.1&&(s[v+1]+=(p-s[v+1])*_*1.4)}}if(this.keep>0)for(let _=0;_<zi;_++){let b=_*3;s[b]+=(c.x+(_%ue/(ue-1)-.5)*this.w-s[b])*this.keep,s[b+2]+=(c.z+(Math.floor(_/ue)/(je-1)-.5)*this.h-s[b+2])*this.keep}let g=this.stiff>.5?7:4,x=a.length;for(let _=0;_<g;_++){for(let b=0;b<x;b+=4){let v=a[b]*3,M=a[b+1]*3,S=s[M]-s[v],p=s[M+1]-s[v+1],w=s[M+2]-s[v+2],I=Math.sqrt(S*S+p*p+w*w)+1e-9,P=a[b+3];this.stiff>.5&&(P=1);let D=(I-a[b+2])/I*.5*P;S*=D,p*=D,w*=D,s[v]+=S,s[v+1]+=p,s[v+2]+=w,s[M]-=S,s[M+1]-=p,s[M+2]-=w}(_&1||_===g-1)&&this.collide()}for(let[_,b]of this.pins)s[_*3]=b[0],s[_*3+1]=b[1],s[_*3+2]=b[2];if(this.grab)for(let[_,b,v,M]of this.grab.L){let S=this.grab;for(let[p,w]of[[0,S.x+b*.8],[1,S.y+v*.8],[2,S.z+M*.8]])s[_+p]+=(w-s[_+p])*.55,r[_+p]=s[_+p]}}collide(){let t=this.P,e=this.O,i=this.bed,s=.036,r=this.k9||=new Float64Array(360),a=0;for(let o of this.caps){let l=o[3]-o[0],c=o[4]-o[1],h=o[5]-o[2];r[a]=o[0],r[a+1]=o[1],r[a+2]=o[2],r[a+3]=l,r[a+4]=c,r[a+5]=h,r[a+6]=1/(l*l+c*c+h*h+1e-9),r[a+7]=o[6]+s,r[a+8]=o[7]?1:0,a+=9}for(let o=0;o<zi;o++){let l=o*3,c=t[l],h=t[l+1],d=t[l+2],u=0;for(let f=0;f<a;f+=9){let m=r[f],y=r[f+1],g=r[f+2],x=r[f+3],_=r[f+4],b=r[f+5],v=((c-m)*x+(h-y)*_+(d-g)*b)*r[f+6];v=v<0?0:v>1?1:v;let M=c-m-x*v,S=h-y-_*v,p=d-g-b*v,w=r[f+7],I=M*M+S*S+p*p;if(I<w*w){let P=Math.sqrt(I),D=(w-P)/(P+1e-6);S<-.02&&!r[f+8]?h+=(w-P)*1.2:(c+=M*D,h+=S*D,d+=p*D),u=.5}}for(let f of this.balls){let m=c-f[0],y=h-f[1],g=d-f[2],x=Math.sqrt(m*m+y*y+g*g),_=f[3];if(x<_){let b=(_-x)/(x+1e-6)*.6;c+=m*b,h+=Math.min(y*b,y>0?9:0)+(y<0?y*b:0)*.6,d+=g*b,u=.3}}if(i.y>0&&Math.abs(c-(i.cx||0))<i.x&&d>i.z0+(i.cz||0)&&d<i.z1+(i.cz||0)&&h<i.y+s){let f=i.y+s-h,m=i.x-Math.abs(c-(i.cx||0)),y=i.z1+(i.cz||0)-d;f<.16||f<Math.min(m,y)+.1?h+=f:m<y?c+=Math.sign(c)*m:d+=y,u=.55}h<s*.7&&(h=s*.7,u=.6),u&&(e[l]+=(c-e[l])*u*.5,e[l+2]+=(d-e[l+2])*u*.5),t[l]=c,t[l+1]=h,t[l+2]=d}}draw(){let{P:t,nrm:e}=this,i=this.vp.array,s=this.vn.array;for(let l=0;l<je;l++)for(let c=0;c<ue;c++){let h=(l*ue+c)*3,d=(l*ue+Math.max(0,c-1))*3,u=(l*ue+Math.min(ue-1,c+1))*3,f=(Math.max(0,l-1)*ue+c)*3,m=(Math.min(je-1,l+1)*ue+c)*3,y=t[u]-t[d],g=t[u+1]-t[d+1],x=t[u+2]-t[d+2],_=t[m]-t[f],b=t[m+1]-t[f+1],v=t[m+2]-t[f+2],M=b*x-v*g,S=v*y-_*x,p=_*g-b*y,w=1/(Math.hypot(M,S,p)+1e-9);e[h]=M*w,e[h+1]=S*w,e[h+2]=p*w}let r=this.ra||=new Float32Array(ne*je*3),a=this.rr||=new Float32Array(Mi*3);for(let l=0;l<je;l++)for(let c=0;c<ne;c++){let h=Math.floor(c/Vn),d=$d[c%Vn],u=(l*ne+c)*3,f=l*ue,m=(f+Math.max(0,h-1))*3,y=(f+h)*3,g=(f+Math.min(ue-1,h+1))*3,x=(f+Math.min(ue-1,h+2))*3;for(let _=0;_<3;_++)r[u+_]=t[m+_]*d[0]+t[y+_]*d[1]+t[g+_]*d[2]+t[x+_]*d[3]}for(let l=0;l<nn;l++){let c=Math.floor(l/Vn),h=$d[l%Vn],d=Math.max(0,c-1)*ne*3,u=c*ne*3,f=Math.min(je-1,c+1)*ne*3,m=Math.min(je-1,c+2)*ne*3,y=l*ne*3;for(let g=0;g<ne*3;g++)a[y+g]=r[d+g]*h[0]+r[u+g]*h[1]+r[f+g]*h[2]+r[m+g]*h[3]}this.puff||=Float32Array.from({length:Mi*2},(l,c)=>{let h=c<Mi,d=c%Mi,u=d%ne,f=Math.floor(d/ne),m=Math.min(u,ne-1-u,f,nn-1-f)/Vn,y=Math.sin(Math.min(1,m)*Math.PI/2);return h?.01+y*(.018+.019*Math.sqrt(Math.abs(Math.sin(u/(ne-1)*5*Math.PI))*Math.abs(Math.sin(f/(nn-1)*5.2*Math.PI)))):-.008-.014*y});let o=this.puff;for(let l=0;l<nn;l++)for(let c=0;c<ne;c++){let h=l*ne+c,d=h*3,u=(c?h-1:h)*3,f=(c<ne-1?h+1:h)*3,m=(l?h-ne:h)*3,y=(l<nn-1?h+ne:h)*3,g=a[f]-a[u],x=a[f+1]-a[u+1],_=a[f+2]-a[u+2],b=a[y]-a[m],v=a[y+1]-a[m+1],M=a[y+2]-a[m+2],S=v*_-M*x,p=M*g-b*_,w=b*x-v*g,I=1/(Math.hypot(S,p,w)+1e-9);S*=I,p*=I,w*=I;for(let P=0;P<2;P++){let D=(h+P*Mi)*3,N=(h+P*Mi)*4,R=o[h+P*Mi],A=P?-1:1;i[D]=a[d]+S*R,i[D+1]=a[d+1]+p*R,i[D+2]=a[d+2]+w*R,s[N]=S*A,s[N+1]=p*A,s[N+2]=w*A}}this.vp.needsUpdate=this.vn.needsUpdate=!0}};var Qe=Math.random,Yd=n=>(n.setAttribute("position",new _e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n),Gn={transparent:!0,depthWrite:!1,side:$e,blending:Ts,blendSrc:bn,blendDst:is,blendSrcAlpha:As,blendDstAlpha:bn},Zd=(n=[.75,.92,1],t=.7)=>new be({uniforms:{...Ct,uC:{value:new ft(...n)},uA:{value:t}},...Gn,vertexShader:"attribute vec4 nrm; varying vec3 vP, vN; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*nrm.xyz); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Hn} uniform vec3 uC; uniform float uA; varying vec3 vP, vN; void main(){ vec3 n = normalize(vN), v = normalize(uCam-vP); if(!gl_FrontFacing) n = -n; float f = pow(1.-max(dot(n,v),0.),2.6); vec3 r = env(reflect(-v,n),.05); float s = pow(max(dot(reflect(-v,n),uSD),0.),160.)*7.; float bk = pow(max(0.,dot(-v,uSD)),6.); vec3 c = uC*(uSky*.5+uSun*(.05+.22*bk)) + r*(.10+f*.9) + uSun*s*.3 + lamps(vP,n,.6)*uC*.25; float a = clamp(uA*(.13+f*1.1)+s*.4,0.,1.); gl_FragColor = vec4(c*a,a); }`}),Cl=class{constructor(t,e=700){this.n=e,this.L=[];let i=Yd(new es);this.A={};for(let s of["a","b","c","d"])this.A[s]=new Ji(new Float32Array(e*4),4).setUsage(ki),i.setAttribute(s,this.A[s]);i.instanceCount=0,this.g=i,this.m=new re(i,new be({uniforms:{...Ct},...Gn,vertexShader:"attribute vec4 a,b,c,d; varying vec2 vQ; varying vec4 vC, vD; varying vec3 vP; void main(){ vQ = position.xy; vC = c; vD = d; vec3 r = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u = vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); vec3 p = a.xyz; float k = d.x; if (k > .5 && k < 1.5 || k > 4.5 && k < 5.5) { vec3 t = b.xyz; float L = length(t)+1e-5; t /= L; vec3 e = normalize(cross(t, cameraPosition-p)); p += t*position.y*L + e*position.x*a.w; } else if (k > 5.5 && k < 6.5) { p += vec3(position.x,0.,position.y)*a.w; } else { float s = sin(b.w), q = cos(b.w); vec2 z = mat2(q,s,-s,q)*position.xy*a.w; p += r*z.x+u*z.y; } vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`${Hn} varying vec2 vQ; varying vec4 vC, vD; varying vec3 vP; void main(){ float k = vD.x, r = length(vQ), a = 0.; vec3 c = vC.rgb; if (k < .5) { float n = n3(vec3(vQ*1.9+vD.y*7., uT*.35+vD.y*3.)); a = smoothstep(1.,.15,r+n*.55-.18)*.55; float bk = pow(max(0.,dot(normalize(vP-uCam),uSD)*.5+.5),2.); c *= uSky*1.3+uSun*(.12+.42*bk)+lamps(vP,vec3(0.,1.,0.),1.)*.5; } else if (k < 1.5) { a = pow(1.-abs(vQ.x),2.)*pow(max(0.,1.-vQ.y*vQ.y),1.2); } else if (k < 2.5) { a = exp(-r*r*7.); } else if (k < 3.5) { a = smoothstep(.16,.0,abs(r-.82))*.9; } else if (k < 4.5) { a = pow(max(0.,1.-r),2.); } else if (k < 5.5) { a = smoothstep(1.,.6,length(vQ*vec2(1.,.9))); c *= .4+.9*smoothstep(.5,-.4,length(vQ-vec2(.25,.3))); } else if (k < 6.5) { a = smoothstep(.22,.0,abs(r-.76))*(.7+.3*n2(vQ*9.)); } else if (k < 7.5) { float s = max(0.,1.-abs(vQ.x*vQ.y)*26.)*max(0.,1.-r); a = s*s+exp(-r*r*22.); } else { a = smoothstep(1.,.2,r); } a *= vC.a; if (a < .003) discard; gl_FragColor = vec4(c*a, a*vD.z); }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift(),this.L.push({k:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.05,s1:null,g:0,dr:1,t:0,l:1,r:0,vr:0,c:[1,1,1],a:1,ad:0,sd:Qe(),len:0,...t})}clear(){this.L.length=0}puff(t,e,i,s=8,r=[.8,.85,1],a=.5,o=.05){for(let l=0;l<s;l++){let c=Qe()*6.28;this.add({k:0,x:t,y:e,z:i,vx:Math.cos(c)*a*Qe(),vy:Qe()*a*.5,vz:Math.sin(c)*a*Qe(),s:o*.5,s1:o*(1.4+Qe()),dr:3.5,l:.5+Qe()*.6,a:.5,c:r,r:Qe()*6})}}spark(t,e,i,s=10,r=[2.6,2.2,1.3],a=1.2,o=.006){for(let l=0;l<s;l++){let c=Qe()*6.28,h=Qe()*1.6-.3;this.add({k:2,x:t,y:e,z:i,vx:Math.cos(c)*Math.cos(h)*a*(.4+Qe()),vy:Math.sin(h)*a*(.4+Qe()),vz:Math.sin(c)*Math.cos(h)*a*(.4+Qe()),s:o*(.7+Qe()),dr:2.6,g:1.2,l:.35+Qe()*.5,c:r,ad:1})}}ring(t,e,i,s,r,a,o=[1,1,1],l=0,c=.8){this.add({k:l?6:3,x:t,y:e,z:i,s,s1:r,l:a,c:o,a:c,ad:.8})}star(t,e,i,s=.12,r=[2.6,2.4,1.8],a=.35){this.add({k:7,x:t,y:e,z:i,s,s1:s*.4,l:a,c:r,ad:1,r:Qe()})}step(t,e){let i=this.L,s=this.A,r=0;for(let a=0;a<i.length;a++){let o=i[a];if(o.t+=t,o.t>=o.l)continue;let l=Math.exp(-o.dr*t);if(o.vx*=l,o.vy=o.vy*l-o.g*t,o.vz*=l,e&&o.k===0){let c=e(o.x,o.y,o.z);o.vx+=c.x*t*6,o.vz+=c.z*t*6}o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.r+=o.vr*t,i[r++]=o}i.length=r;for(let a=0;a<r;a++){let o=i[a],l=o.t/o.l,c=a*4,h=o.s1===null?o.s:Kt(o.s,o.s1,1-(1-l)**2),d=o.k===0?Math.min(1,l*6)*(1-l):1-l*l;s.a.array.set([o.x,o.y,o.z,h],c);let u=o.len||.03,f=Math.hypot(o.vx,o.vy,o.vz)||1e-4;o.k===1||o.k===5?s.b.array.set([o.vx/f*u,o.vy/f*u,o.vz/f*u,0],c):s.b.array.set([0,0,0,o.r],c),s.c.array.set([o.c[0],o.c[1],o.c[2],o.a*d],c),s.d.array.set([o.k,o.sd,1-o.ad,0],c)}this.g.instanceCount=r,this.m.visible=r>0;for(let a in s)s[a].clearUpdateRanges(),s[a].addUpdateRange(0,r*4),s[a].needsUpdate=!0}},Pl=class{constructor(t,e,i=420){let s=Yd(new es),r=new Float32Array(i*4);for(let a=0;a<i*4;a++)r[a]=Qe();s.setAttribute("a",new Ji(r,4)),s.instanceCount=i,this.off={value:new ft},this.k={value:1},this.win={value:new Qt(...e)},this.g=s,this.m=new re(s,new be({uniforms:{...Ct,uOff:this.off,uK:this.k,uWin:this.win},...Gn,vertexShader:"attribute vec4 a; uniform vec3 uCam, uOff, uSD; uniform float uT, uK; uniform vec4 uWin, uFoc; varying vec2 vQ; varying float vA, vS; varying vec3 vP; void main(){ vec3 B = vec3(1.5,1.2,2.2); vec3 q = a.xyz*B + uOff + vec3(sin(uT*.31+a.w*40.),sin(uT*.23+a.w*70.),cos(uT*.27+a.w*90.))*.05; vec3 c = uCam+vec3(0.,.0,-.85); vec3 p = c + mod(q-c+B*.5, B)-B*.5; float d = distance(p,uCam); float z = -2.6; float t = (p.z-z)/-uSD.z; vec2 h = p.xy + uSD.xy*t; vec2 e = abs(h-uWin.xy)/uWin.zw; float lit = smoothstep(1.08,.86,max(e.x,e.y)); vS = lit; float bl = clamp(abs(d-uFoc.x)/uFoc.x,0.,1.6); float s = (.0007+.0011*a.w*a.w)*(1.+bl*4.2); s = max(s, d*.0010); vA = (.13+1.1*lit)*(.35+.65*a.w)/(1.+bl*bl*4.5)*smoothstep(.05,.16,d)*uK; vQ = position.xy; vP = p; vec3 r = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u = vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); gl_Position = projectionMatrix*viewMatrix*vec4(p+(r*position.x+u*position.y)*s,1.); }",fragmentShader:"varying vec2 vQ; varying float vA, vS; varying vec3 vP; void main(){ float r = length(vQ); float a = smoothstep(1.,.35,r)*vA; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.45,.6,1.),vec3(1.5,1.75,2.3),vS)*a,a*.2); }"})),this.m.frustumCulled=!1,this.m.renderOrder=7,t.add(this.m)}step(t,e){this.off.value.x+=e.x*t,this.off.value.y+=(e.y-.012)*t,this.off.value.z+=e.z*t}},Il=class{constructor(t,e){let[i,s,r,a]=e,o=9,l=[],c=[],h=[],d=[],u=Ct.uSD.value.clone().negate();for(let m=0;m<o;m++){let y=(m+.5)/o*2-1;for(let[x,_]of[[-1,0],[1,0],[1,1],[-1,1]]){let b=_*5.2;l.push(i+y*r+u.x*b,s+x*a+u.y*b,-2.58+u.z*b),c.push(x*.5+.5,_),h.push(y)}let g=m*4;d.push(g,g+1,g+2,g,g+2,g+3)}let f=new Ve;f.setAttribute("position",new _e(l,3)),f.setAttribute("uv",new _e(c,2)),f.setAttribute("k",new _e(h,1)),f.setIndex(d),this.k={value:.032},this.m=new re(f,new be({uniforms:{...Ct,uK:this.k},...Gn,vertexShader:"attribute float k; varying vec2 vUv; varying vec3 vP; varying float vK; void main(){ vUv = uv; vK = k; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Hn} uniform float uK; varying vec2 vUv; varying vec3 vP; varying float vK; void main(){ float e = smoothstep(0.,.10,vUv.x)*smoothstep(1.,.90,vUv.x)*(1.-.75*smoothstep(.035,.02,abs(vUv.x-.5)))*(1.-.7*step(abs(vK),.12)); float n = n3(vP*2.2+vec3(uT*.05,-uT*.03,uT*.04)); float d = smoothstep(.10,.9,distance(uCam,vP)); float a = e*smoothstep(1.,.35,vUv.y)*(.45+.9*n)*d*uK; gl_FragColor = vec4(uSun*a,0.); }`})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}},Ll=class{constructor(t){let e=new Xr(.02,1,1,40,1,!0);e.translate(0,-.5,0),e.rotateX(-Math.PI/2),this.m=new re(e,new be({uniforms:{...Ct},...Gn,side:$e,vertexShader:"varying vec3 vP, vN; varying float vL; void main(){ vL = position.z; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = mat3(modelMatrix)*vec3(normal.xy,0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Hn} uniform vec4 uSpot; varying vec3 vP, vN; varying float vL; void main(){ vec3 v = normalize(uCam-vP); float e = pow(clamp(abs(dot(vN/max(length(vN),1e-3),v)),0.,1.),2.2); float n = n3(vP*3.+vec3(uT*.15)); gl_FragColor = vec4(vec3(2.2,.28,.16)*e*(.16+.13*n)*uSpot.w*mix(1.6,.5,vL),0.); }`})),this.m.frustumCulled=!1,this.m.renderOrder=5,this.m.visible=!1,t.add(this.m),this.d=new q}step(){let t=Ct.uSpot.value,e=Ct.uSpotD.value;if(this.m.visible=t.w>.01,!this.m.visible)return;let i=1.9,s=i*Math.tan(Math.acos(Math.min(.9999,e.w+.006)));this.m.position.set(t.x,t.y,t.z),this.m.scale.set(s,s,i),this.d.set(t.x+e.x,t.y+e.y,t.z+e.z),this.m.lookAt(this.d),this.m.updateMatrixWorld()}};var sn={jun:{n:"\u4E38\u4E95 \u307F\u306E\u308B",job:"\u5BDD\u4E0D\u8DB3\u306E\u53D7\u9A13\u751F",boss:0,room:"kodomo",pj:["#8fb6d9","#f3f0e4",0],futon:["#e2703a","#f7e3b5"],hair:"#3a2618",pil:"#f4efe6",fat:0,tip:"\u7720\u308A\u306F\u6DF1\u3044\u3002\u307E\u305A\u306F\u8840\u3092\u5438\u3063\u3066\u3001\u6C34\u8FBA\u306B\u5E30\u308D\u3046"},neda:{n:"\u5BDD\u7530 \u304B\u3048\u308B",job:"\u5BDD\u76F8\u306E\u60AA\u3044\u4F1A\u793E\u54E1",boss:1,room:"oneroom",pj:["#f1efe8","#3c5f8f",2],futon:["#3f6f8f","#e9d9b0"],hair:"#1c1410",pil:"#dfe6ee",fat:.1,tip:"\u9F3B\u304C\u9CF4\u3063\u305F\u3089\u3001\u5BDD\u8FD4\u308A\u306E\u5408\u56F3"},yama:{n:"\u306D\u3080\u308A\u5C71",job:"\u3088\u304F\u98DF\u3079\u308B\u529B\u58EB",boss:0,room:"sumo",pj:["#2a3350","#c9a13c",0],futon:["#7a2f3f","#efd9a0"],hair:"#17120f",pil:"#e8dcc0",fat:1,tip:"\u8840\u306F\u6A2A\u7DB1\u7D1A\u3002\u3044\u3073\u304D\u306E\u98A8\u306B\u6C17\u3092\u3064\u3051\u308D"},haya:{n:"\u901F\u6C34 \u306F\u3084\u3068",job:"\u53CD\u5C04\u795E\u7D4C\u306E\u30A2\u30B9\u30EA\u30FC\u30C8",boss:1,room:"camp",pj:["#e9ecef","#d8322e",1],futon:["#2d6b5a","#f1e6c0"],hair:"#1a1210",pil:"#f4efe6",fat:0,tip:"\u624B\u306F\u4E8C\u5EA6\u304F\u308B\u3002\u3088\u3051\u305F\u76F4\u5F8C\u304C\u3001\u3044\u3061\u3070\u3093\u5371\u306A\u3044"},bou:{n:"\u73CD\u5FF5 \u548C\u5C1A",job:"\u866B\u3082\u6BBA\u3055\u306C\u304A\u574A\u3055\u3093",boss:0,room:"tera",pj:["#ece7da","#5a5f6e",1],futon:["#5b4a86","#dcc98a"],hair:"#3a3430",pil:"#e8dcc0",fat:.05,tip:"\u6728\u9B5A\u306E\u4E09\u62CD\u76EE\u306B\u3001\u624B\u304C\u304F\u308B"},gen:{n:"\u7121\u5FC3\u6D41 \u6E90\u3058\u3044",job:"\u9054\u4EBA\u306E\u304A\u3058\u3044\u3061\u3083\u3093",boss:1,room:"dojo",pj:["#31455f","#1f2d40",0],futon:["#8f6a34","#efe0b8"],hair:"#d9d5ca",pil:"#d9c9a4",fat:0,tip:"\u7BB8\u306F\u3001\u304A\u307E\u3048\u306E\u884C\u304D\u5148\u3092\u8AAD\u3080\u3002\u307E\u3063\u3059\u3050\u98DB\u3076\u306A"},haka:{n:"\u868A\u53D6 \u8CE2\u6CBB \u535A\u58EB",job:"\u868A\u5BFE\u7B56\u3092\u6975\u3081\u305F\u7814\u7A76\u8005",boss:1,room:"lab",pj:["#eef2f3","#7fc8b4",1],futon:["#b9d8d6","#4c8f8a"],hair:"#7c838b",pil:"#eef4f5",fat:0,tip:"\u9752\u3044\u5149\u306F\u3001\u308F\u306A\u3002\u7159\u306E\u4E2D\u3067\u306F\u3001\u97F3\u304C\u3072\u3073\u304F"},robo:{n:"\u5BFE\u868A\u6C7A\u6226\u5175\u5668 \u30AB\u30C8\u30EA\u30AA\u30F3",job:"\u5DE8\u5927\u30ED\u30DC\u30C3\u30C8",boss:1,room:"hangar",pj:["#ffffff","#ffffff",0],futon:["#8a5a22","#e8c46a"],fat:0,hs:1.38,tip:"\u8D64\u3044\u5149\u306B\u5F53\u305F\u308B\u306A\u3002\u3084\u308F\u3089\u304B\u3044\u7BA1\u304B\u3089\u3001\u6CB9\u304C\u5438\u3048\u308B"}},os=(n,t,e,i,s=1,r=0)=>({x:n,y:t,z:e,m:i,s,ry:r}),Dl=(n,t,e,i=.45,s=.5,r=.42)=>({x:n,z:t,y0:e,yaw:e,sw:i,w:s,k:r}),da={kodomo:{top:.49,cur:"#3f5f9a",water:os(1.42,.7,.05,"w_cup",1.35),fan:null},oneroom:{top:.49,cur:"#8a4f3a",water:os(1.42,.7,.05,"w_bowl",1.1),fan:Dl(-1.85,.95,2.05,.5,.45)},sumo:{top:.23,cur:null,water:os(1.42,.39,.05,"w_bowl",1.45),fan:null},camp:{top:.49,cur:"#d9cfae",water:os(1.42,.7,.05,"w_beaker",1.15),fan:Dl(-1.9,1.05,2.1,.6,.75,.5)},tera:{top:.23,cur:null,water:os(1.42,0,.05,"w_tsuku",1.35,3),fan:null},dojo:{top:.23,cur:null,water:os(1.42,0,.05,"w_tsuku",1.35,3),fan:null},lab:{top:.49,cur:null,water:os(1.42,.7,.05,"w_beaker",1.25),fan:Dl(-1.9,1.2,2.2,.35,.6,.45)},hangar:{top:.49,cur:null,water:os(1.42,0,.05,"w_tank",1.7),fan:Dl(-1.95,1.15,2.1,.7,.55,.6)}},Di=["jun","neda","yama","haya","bou","gen","haka","robo"],mr={cheek:[1.15,1.15,"\u307B\u3063\u307A"],brow:[1.05,1,"\u304A\u3067\u3053"],nose:[1.35,1.6,"\u9F3B"],ear:[1.7,2.2,"\u8033\u305F\u3076"],neck:[1.3,1.1,"\u9996\u3059\u3058"],belly:[1.1,.9,"\u304A\u306A\u304B"],arm:[1,.8,"\u3046\u3067"],hand:[.95,1.1,"\u624B"],thigh:[1.1,.75,"\u3075\u3068\u3082\u3082"],shin:[.85,.6,"\u3059\u306D"],foot:[.75,.8,"\u8DB3\u306E\u7532"],sole:[.6,1.5,"\u8DB3\u306E\u3046\u3089"]},Mv=["\u7B2C\u4E00\u591C","\u7B2C\u4E8C\u591C","\u7B2C\u4E09\u591C","\u7B2C\u56DB\u591C","\u7B2C\u4E94\u591C","\u7B2C\u516D\u591C","\u7B2C\u4E03\u591C","\u7B2C\u516B\u591C"],bi=n=>Mv[n]||`\u7B2C${n+1}\u591C`,Jd={jun:"\u76EE\u3056\u307E\u3057\u306F\u3001\u9CF4\u3089\u306A\u3044",neda:"\u59CB\u767A\u306E\u97F3\u304C\u3001\u9060\u304F\u3067\u805E\u3053\u3048\u308B",yama:"\u3061\u3083\u3093\u3053\u306E\u5302\u3044\u304C\u3001\u3057\u3066\u304D\u305F",haya:"\u671D\u306E\u30B8\u30E7\u30AE\u30F3\u30B0\u306E\u6642\u9593\u3060",bou:"\u671D\u306E\u9418\u304C\u3001\u9CF4\u308B",gen:"\u7AF9\u6797\u306B\u3001\u671D\u65E5\u304C\u3055\u3059",haka:"\u5B9F\u9A13\u306F\u3001\u5931\u6557\u306B\u7D42\u308F\u3063\u305F",robo:"\u5145\u96FB\u304C\u3001\u5207\u308C\u305F"},Kd={jun:"\u30AB\u30D5\u30A7\u30A4\u30F3\u304C\u5F37\u3044\u3002\u5C06\u6765\u3078\u306E\u4E0D\u5B89\u304C\u3001\u3042\u3068\u5473\u306B\u6B8B\u308B\u3002",neda:"\u6B8B\u696D\u3068\u3001\u5B89\u3044\u5F01\u5F53\u306E\u5473\u3002\u3088\u304F\u8EE2\u304C\u3055\u308C\u3066\u3044\u3066\u3001\u307E\u308D\u3084\u304B\u3002",yama:"\u6FC3\u539A\u3067\u3001\u7518\u3044\u3002\u3061\u3083\u3093\u3053\u306E\u3060\u3057\u304C\u3001\u3057\u3063\u304B\u308A\u51FA\u3066\u3044\u308B\u3002",haya:"\u3055\u3089\u3055\u3089\u3067\u3001\u98F2\u307F\u3084\u3059\u3044\u3002\u30D7\u30ED\u30C6\u30A4\u30F3\u306E\u9999\u308A\u3002",bou:"\u7CBE\u9032\u6599\u7406\u306E\u3001\u6F84\u3093\u3060\u5473\u3002\u7F6A\u60AA\u611F\u304C\u3001\u3059\u3053\u3057\u3042\u308B\u3002",gen:"\u516B\u5341\u5E74\u3082\u306E\u3002\u529B\u5F37\u304F\u3001\u3057\u3076\u307F\u304C\u3042\u308B\u3002",haka:"\u866B\u3088\u3051\u306E\u85AC\u306E\u5473\u304C\u3059\u308B\u3002\u304F\u305B\u306B\u306A\u308B\u3002",robo:"\u8840\u3067\u306F\u306A\u3044\u3002\u6A5F\u68B0\u6CB9\u3067\u3042\u308B\u3002\u305D\u308C\u3067\u3082\u3001\u5F7C\u5973\u306F\u98F2\u3093\u3060\u3002"},Sh={cheek:"\u3084\u308F\u3089\u304B\u304F\u3001\u6E29\u304B\u3044\u3002\u76EE\u306E\u524D\u306B\u3001\u5DE8\u5927\u306A\u53E3\u304C\u3042\u308B\u3002",brow:"\u898B\u6674\u3089\u3057\u304C\u3088\u3044\u3002\u8003\u3048\u3054\u3068\u306E\u5473\u304C\u3059\u308B\u3002",nose:"\u52E2\u3044\u306F\u3042\u308B\u304C\u3001\u304F\u3057\u3083\u307F\u306E\u304A\u305D\u308C\u3002",ear:"\u6975\u4E0A\u3002\u305F\u3060\u3057\u3001\u7FBD\u97F3\u304C\u3059\u3079\u3066\u805E\u3053\u3048\u3066\u3044\u308B\u3002",neck:"\u592A\u3044\u8840\u7BA1\u304C\u901A\u308B\u3001\u4E00\u7B49\u5730\u3002",belly:"\u5E83\u304F\u3066\u3001\u306E\u3093\u3073\u308A\u3057\u3066\u3044\u308B\u3002\u5BDD\u8FD4\u308A\u306B\u6CE8\u610F\u3002",arm:"\u6BDB\u3092\u304B\u304D\u308F\u3051\u3066\u9032\u3080\u3001\u8349\u539F\u3002",hand:"\u6B66\u5668\u306E\u4E0A\u3067\u3001\u98DF\u4E8B\u3092\u3059\u308B\u3002",thigh:"\u8840\u306F\u8C4A\u304B\u3002\u5E03\u56E3\u306E\u56FD\u5883\u306B\u8FD1\u3044\u3002",shin:"\u304B\u305F\u3044\u3002\u3060\u304C\u3001\u3060\u308C\u3082\u5B88\u3063\u3066\u3044\u306A\u3044\u3002",foot:"\u8FBA\u5883\u306E\u5730\u3002\u305F\u307E\u306B\u3001\u8E74\u3089\u308C\u308B\u3002",sole:"\u76AE\u304C\u539A\u3044\u3002\u3068\u3066\u3082\u3001\u304F\u3059\u3050\u3063\u305F\u3044\u3002"},bv={slap:"\u5E73\u624B",clap:"\u4E21\u624B\u306E\u5E73\u624B",roll:"\u5BDD\u8FD4\u308A",kick:"\u8DB3",rocket:"\u30ED\u30B1\u30C3\u30C8\u30CF\u30F3\u30C9",gas:"\u6BBA\u866B\u30B9\u30D7\u30EC\u30FC",zap:"\u8A98\u86FE\u706F",cat:"\u732B\u30D1\u30F3\u30C1",late:"\u591C\u660E\u3051"},Sv={yama:"\u3064\u3063\u3071\u308A",haya:"\u91D1\u30E1\u30C0\u30EB\u7D1A\u306E\u5E73\u624B",bou:"\u5408\u638C",gen:"\u9054\u4EBA\u306E\u7BB8",haka:"\u96FB\u6483\u30E9\u30B1\u30C3\u30C8",robo:"\u92FC\u306E\u5E73\u624B"},Ls=(n,t)=>n==="slap"&&Sv[t]||bv[n]||"\u4E0D\u660E",wh={slap:["\u868A\u306E\u7FBD\u3070\u305F\u304D\u306F\u30011\u79D2\u306B600\u56DE\u3002","\u5E73\u624B\u306F\u30011\u56DE\u3067\u8DB3\u308A\u305F\u3002"],clap:["\u62CD\u624B\u3067\u9001\u3089\u308C\u305F\u3001","\u6700\u521D\u3067\u6700\u5F8C\u306E\u868A\u3067\u3042\u308B\u3002"],roll:["\u5F7C\u306F\u3001\u306A\u306B\u3082\u77E5\u3089\u306A\u3044\u3002","\u5BDD\u8FD4\u308A\u3092\u6253\u3063\u305F\u3060\u3051\u3067\u3042\u308B\u3002"],kick:["\u8E74\u3063\u305F\u3053\u3068\u3082\u3001","\u672C\u4EBA\u306F\u3001\u304A\u307C\u3048\u3066\u3044\u306A\u3044\u3002"],rocket:["\u868A1\u5339\u306B\u5BFE\u3057\u3001","\u958B\u767A\u8CBB\u306F\u300190\u5104\u5186\u3060\u3063\u305F\u3002"],gas:["\u6709\u52B9\u6210\u5206\u306F\u3001","\u5F7C\u5973\u306E\u305F\u3081\u306B\u914D\u5408\u3055\u308C\u305F\u3002"],zap:["\u3042\u306E\u5149\u306F\u3001","\u6708\u3067\u306F\u306A\u304B\u3063\u305F\u3002"],cat:["\u732B\u306F\u3001\u3059\u3053\u3057\u898B\u3064\u3081\u3066\u304B\u3089\u3001","\u5BDD\u305F\u3002"],late:["\u591C\u306F\u3001\u77ED\u3044\u3002","\u305F\u307E\u3054\u306F\u3001\u305F\u308A\u306A\u304B\u3063\u305F\u3002"]},Nl={red:["\u8D64\u3044\u6708","\u8840\u306E\u91CF\u304C 2\u500D"],cat:["\u732B\u304C \u6765\u305F","\u732B\u30D1\u30F3\u30C1\u306B \u6CE8\u610F"],blackout:["\u505C\u96FB","\u98A8\u304C \u6B62\u307E\u3063\u305F"],ghost:["\u3054\u5148\u7956\u3055\u307E","\u4E00\u5EA6\u3060\u3051 \u5B88\u3063\u3066\u304F\u308C\u308B"],star:["\u6D41\u308C\u661F","\u500D\u7387 +1.5"]},jd=[[0,"\u540D\u3082\u306A\u304D\u4E00\u5339"],[500,"\u591C\u306E\u65B0\u4EBA"],[1500,"\u5BDD\u5BA4\u306E\u65C5\u4EBA"],[3500,"\u8840\u306E\u53CE\u96C6\u5BB6"],[6e3,"\u6708\u4E0B\u306E\u72E9\u4EBA"],[9e3,"\u7720\u308A\u306E\u6575"],[13e3,"\u4F1D\u8AAC\u306E\u7FBD\u97F3"],[19e3,"\u7A2E\u306E\u5E0C\u671B"],[28e3,"\u590F\u306E\u5973\u738B"],[42e3,"\u4EBA\u985E\u306E\u5929\u6575"],[65e3,"\u751F\u614B\u7CFB\u306E\u9802\u70B9"]],ls=n=>jd.filter(t=>n>=t[0]).pop()[1],Qd=n=>jd.find(t=>n<t[0]),gr=[["first","\u6700\u521D\u306E\u4E00\u6EF4","\u8840\u3092\u5438\u3046",n=>n.blood>0],["bank1","\u5C0F\u3055\u306A\u547D","\u305F\u307E\u3054\u3092 \u6C34\u306B\u7523\u3080",n=>n.eggs>0],["full","\u306F\u3061\u304D\u308C\u305D\u3046","\u6E80\u8179\u306B\u306A\u308B",n=>n.full>0],["over","\u6B32\u3070\u308A\u306E\u5831\u3044","\u6E80\u8179\u3092\u3053\u3048\u3066 \u5438\u3044\u7D9A\u3051\u308B",n=>n.over>=1.28],["dodge1","\u7D19\u4E00\u91CD","\u30AE\u30EA\u30AE\u30EA\u56DE\u907F\u3092 \u6C7A\u3081\u308B",n=>n.perf>0],["dodge50","\u98A8\u3092\u8AAD\u3080\u8005","\u30AE\u30EA\u30AE\u30EA\u56DE\u907F\u3092 \u901A\u7B9750\u56DE",n=>n.perf>=50],["mult3","\u6CE2\u306B\u4E57\u308B","\u500D\u7387\u3092 3\u500D\u4EE5\u4E0A\u306B\u3059\u308B",n=>n.mult>=3],["mult6","\u7121\u6575\u306E\u7FBD","\u500D\u7387\u3092 6\u500D\u4EE5\u4E0A\u306B\u3059\u308B",n=>n.mult>=6],["big1","\u5927\u5BB6\u65CF","\u4E00\u5EA6\u306B 1,000\u500B \u7523\u3080",n=>n.big>=1e3],["big3","\u4E00\u65CF\u306E\u7E41\u6804","\u4E00\u5EA6\u306B 3,000\u500B \u7523\u3080",n=>n.big>=3e3],["ear","\u547D\u77E5\u3089\u305A","\u8033\u305F\u3076\u304B\u3089 \u5438\u3046",n=>n.area.ear>0],["nose","\u304F\u3057\u3083\u307F\u5BF8\u524D","\u9F3B\u304B\u3089 \u5438\u3046",n=>n.area.nose>0],["sole","\u304F\u3059\u3050\u308A\u4E0A\u624B","\u8DB3\u306E\u3046\u3089\u304B\u3089 \u5438\u3046",n=>n.area.sole>0],["areas","\u5168\u8EAB\u5236\u8987","12\u304B\u6240\u3059\u3079\u3066\u304B\u3089 \u5438\u3046",n=>Object.keys(n.area).length>=12],["wake","\u8D77\u3053\u3057\u3066\u3057\u307E\u3063\u305F","\u4EBA\u9593\u304C \u76EE\u3092\u3055\u307E\u3059",n=>n.wakes>0],["awake","\u76EE\u306E\u524D\u3067\u4E00\u676F","\u8D77\u304D\u3066\u3044\u308B\u4EBA\u9593\u304B\u3089 \u5438\u3046",n=>n.brave>0],["clean","\u5B8C\u5168\u72AF\u7F6A","\u4E00\u5EA6\u3082\u8D77\u3053\u3055\u305A \u591C\u3092\u3053\u3048\u308B",n=>n.clean>0],["noslap","\u5922\u306E\u4E2D","\u4E00\u5EA6\u3082\u624B\u3092\u51FA\u3055\u308C\u305A\u306B \u591C\u3092\u3053\u3048\u308B",n=>n.quiet>0],["one","\u80CC\u6C34\u306E\u591C","\u811A\u304C2\u672C\u3060\u3051\u3067 \u591C\u3092\u3053\u3048\u308B",n=>n.last>0],["early","\u65E9\u3058\u307E\u3044","20\u79D2\u4EE5\u4E0A\u306E\u3053\u3057\u3066 \u5E30\u308B",n=>n.early>=20],["neda","\u767E\u56DE\u306E\u5BDD\u8FD4\u308A","\u5BDD\u7530 \u304B\u3048\u308B\u306E\u591C\u3092\u3053\u3048\u308B",n=>n.n.neda?.w>0],["haya","\u8A18\u9332\u66F4\u65B0","\u901F\u6C34 \u306F\u3084\u3068\u306E\u591C\u3092\u3053\u3048\u308B",n=>n.n.haya?.w>0],["gen","\u7BB8\u3088\u308A\u901F\u304F","\u6E90\u3058\u3044\u306E\u591C\u3092\u3053\u3048\u308B",n=>n.n.gen?.w>0],["haka","\u8A08\u7B97\u3061\u304C\u3044","\u868A\u53D6\u535A\u58EB\u306E\u591C\u3092\u3053\u3048\u308B",n=>n.n.haka?.w>0],["robo","\u751F\u547D\u306E\u52DD\u5229","\u30AB\u30C8\u30EA\u30AA\u30F3\u306E\u591C\u3092\u3053\u3048\u308B",n=>n.n.robo?.w>0],["end","\u3082\u3046\u3001\u4E00\u5339\u3067\u306F\u306A\u3044","\u516B\u3064\u306E\u591C\u3092 \u3059\u3079\u3066\u3053\u3048\u308B",n=>n.ends>0],["lap","\u7D42\u308F\u3089\u306A\u3044\u590F","\u4E5D\u3064\u76EE\u306E\u591C\u3078 \u9032\u3080",n=>n.far>=9],["rare","\u591C\u306E\u4E8B\u4EF6\u7C3F","5\u3064\u306E \u3081\u305A\u3089\u3057\u3044\u51FA\u6765\u4E8B\u3092\u898B\u308B",n=>Object.keys(n.rare).length>=5],["evo","\u9032\u5316\u306E\u7CFB\u7D71\u6A39","\u9032\u5316\u3092 15\u7A2E\u985E \u898B\u3064\u3051\u308B",n=>Object.keys(n.evo).length>=15],["gene","\u6FC3\u3044\u8840\u7B4B","\u907A\u4F1D\u5B50\u3092 \u5408\u8A0810\u6BB5\u968E \u5F37\u304F\u3059\u308B",n=>Object.values(n.gene).reduce((t,e)=>t+e,0)>=10],["die10","\u5341\u5EA6\u76EE\u306E\u7D76\u6EC5","10\u56DE \u7D76\u6EC5\u3059\u308B",n=>n.dead>=10],["egg","\u5341\u4E07\u306E\u547D","\u305F\u307E\u3054\u3092 \u901A\u7B97 100,000\u500B",n=>n.eggs>=1e5]];var li=ge,Th=Oi,Eh=mi,Rn=(n,t,e)=>new li().makeTranslation(n,t,e),sf=()=>({hx:0,hy:0,hz:0,cx:0,cy:0,cz:0,al:[0,0,0],ar:[0,0,0],fl:[0,0,0],fr:[0,0,0],tl:[0,0,0],tr:[0,0,0],sl:[0,0,0],sr:[0,0,0],nx:0,ny:0,nz:0,py:0,pz:0}),An=n=>({...sf(),...n}),Ah={supine:An({al:[0,-.1,.05],ar:[0,.1,-.05],tl:[0,-.08,0],tr:[0,.08,0],nz:.1}),star:An({al:[0,-1.25,0],ar:[0,1.05,0],fl:[0,-.35,0],fr:[0,.5,0],tl:[0,-.36,0],tr:[0,.36,0],nz:.22,ny:.2}),hero:An({al:[.05,-2.35,.2],fl:[0,-.75,0],ar:[0,.25,0],tl:[0,-.16,0],tr:[-.55,.34,0],sr:[1.05,0,0],nz:.18}),belly:An({al:[-.35,.1,.15],fl:[-.3,1.15,0],ar:[0,.75,0],tl:[0,-.05,0],tr:[-.25,.3,0],sr:[.45,0,0],ny:-.25}),side:An({hz:-.95,cz:-.15,al:[-.5,.2,.8],ar:[-.8,-.35,0],fr:[-.9,.4,0],fl:[-.7,0,0],tl:[-.75,0,0],sl:[1.1,0,0],tr:[-.35,0,0],sr:[.8,0,0],nz:.12,ny:.5}),side2:An({hz:.95,cz:.15,ar:[-.5,-.2,-.8],al:[-.8,.35,0],fl:[-.9,-.4,0],fr:[-.7,0,0],tr:[-.75,0,0],sr:[1.1,0,0],tl:[-.35,0,0],sl:[.8,0,0],nz:-.12,ny:-.5}),run:An({al:[-.6,-.5,0],fl:[-1.1,.4,0],ar:[.1,.9,0],fr:[-1,-.2,0],tl:[-1,-.1,0],sl:[1.4,0,0],tr:[-.15,.15,0],sr:[.5,0,0],nx:-.05}),pray:An({al:[-.55,.25,.1],fl:[-.55,1.15,0],ar:[-.55,-.25,-.1],fr:[-.55,-1.15,0],tl:[0,-.04,0],tr:[0,.04,0]}),attn:An({al:[0,.04,0],ar:[0,-.04,0],tl:[0,0,0],tr:[0,0,0]}),sit:An({hx:0,cx:1.12,al:[-.35,-.45,.1],ar:[-.35,.45,-.1],fl:[-.9,.3,0],fr:[-.9,-.3,0],tl:[0,-.3,0],tr:[0,.3,0],nx:-.3,py:0})},tf={neda:1,haya:.25,gen:.6,haka:.8,yama:.5,bou:.35,jun:.12},ef=(n,t,e,i,s,r,a=1)=>{let o=(u,f,m)=>{let y=f.clone().sub(u),g=y.length()||1e-6;y.divideScalar(g);let x=new ft().crossVectors(m,y).normalize(),_=new ft().crossVectors(y,x);return[new li().makeBasis(x,y,_),g]},[l,c]=o(n,t,s),[h,d]=o(e,i,r);return new li().makeTranslation(e.x,e.y,e.z).multiply(h).multiply(new li().makeScale(a,d/c,a)).multiply(l.transpose()).multiply(Rn(-n.x,-n.y,-n.z))},wv=n=>{let t=new Ri(.196,.062),e={uA:{value:0},uH:{value:0},uL:{value:new Jt},uBl:{value:0}},i=new re(t,new be({uniforms:{...Ct,...e},...Gn,vertexShader:"varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uA, uH, uBl, uT; uniform vec2 uL; varying vec2 vQ; float box(vec2 p, vec2 b){ vec2 d = abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); } void main(){ vec2 c = vec2(.0062); vec2 id = (floor(vQ/c)+.5)*c, f = (vQ-id)/c; float sd = sign(id.x); vec2 p = vec2(abs(id.x)-.052, id.y) - vec2(uL.x*sd,uL.y); float open = mix(.0032+.0125*uH, .0235, uA)*(1.-uBl); float d = box(p, vec2(.0265, max(.0026,open))); d = max(d, uA*(p.y + p.x*-.62 - .0125)); float pu = box(p-vec2(-.004*uA*1.,-.004*uA), vec2(.0062,.0062)); float on = step(d,.0005); on *= 1.-step(pu,.0005)*step(.4,max(uH*.8,uA))*(1.-uBl); float scan = .86+.14*sin(id.y*420.-uT*9.); float dotm = smoothstep(.50,.30,max(abs(f.x),abs(f.y))); vec3 col = mix(mix(vec3(.20,.85,1.25)*(.45+.25*sin(uT*1.6)), vec3(1.9,.95,.18), smoothstep(.25,.6,uH)), vec3(3.2,.26,.12), uA); float haze = exp(-max(d,0.)*95.)*.16; gl_FragColor = vec4(col*(on*dotm*scan+haze+.012*dotm),0.); }"}));return i.position.set(0,.035,.0985),i.renderOrder=2,i.frustumCulled=!1,n.add(i),{m:i,u:e}},nf={},Ul=class n{static async make(t,e){let[i]=await Promise.all([as("head_"+e),as("body_"+e)]);return new n(t,e,i)}constructor(t,e,i){this.who=e;let s=this.W=sn[e],r="head_"+e,a="body_"+e;this.robo=e==="robo",this.scene=t;let o=i.j,l=Ke[r];this.sc=1.5,this.hs=s.hs||1.42;let c=this.hnn=l.n,h=this.hg=l.g.clone();this.bp=l.g.attributes.position.array;let d=l.g.attributes.nrm.array;this.bn=new Float32Array(c*3);for(let M=0;M<c;M++)for(let S=0;S<3;S++)this.bn[M*3+S]=d[M*4+S]/127;h.setAttribute("position",new fe(new Float32Array(this.bp),3).setUsage(ki));let u=new Float32Array(c*4);for(let M=0;M<c;M++)u.set(this.bn.subarray(M*3,M*3+3),M*4);if(h.setAttribute("nrm",new fe(u,4).setUsage(ki)),this.ex={},this.wt={},this.tg={},this.last="",o.exp){this.idx=new Uint16Array(i.b,o.idx[0],o.idx[1]);for(let M in o.exp){let[S,p,w]=o.exp[M];this.ex[M]={p:new Int16Array(i.b,S,o.idx[1]*3),s:p/32767,n:new Int8Array(i.b,w,o.idx[1]*3)}}for(let M in this.ex)this.wt[M]=this.tg[M]=0}if(!this.robo&&!["bou","gen"].includes(e)){let M=h.attributes.position,S=h.attributes.col,p=h.attributes.mat,w=p.array[0],I=0;for(let R=0;R<c;R++)M.getY(R)>M.getY(I)&&(I=R);let P=[0,1,2].map(R=>S.array[I*4+R]),D=[0,1,2].map(R=>p.array[I*4+R]),N=e==="yama"?.108:.1;for(let R=0;R<c;R++){if(p.array[R*4]!==w)continue;let A=M.getY(R),U=M.getZ(R),B=N-1.05*ct(.085-U,0,.2),O=ct((A-B+.01)/.016,0,1);if(!(O<=0)){for(let V=0;V<3;V++)S.array[R*4+V]=Kt(S.array[R*4+V],P[V]*.55,O);if(O>.5)for(let V=0;V<3;V++)p.array[R*4+V]=D[V]}}}let f=new $t(o.skin||"#ffffff"),m=oi({FACE:1,GIANT:1});this.head=new re(h,m),this.head.frustumCulled=!1,this.hfx=m.o.uFx.value,this.hfx.set(0,0,0,0);let y=oi({BODY:1,GIANT:1,PJ:1},{uB:{value:Array.from({length:14},()=>new li)}});this.B=y.o.uB.value;let g=Ke[a].g;this.body=new re(g.clone(),y),this.body.frustumCulled=!1;let x=new $t(s.pj[0]),_=new $t(s.pj[1]);if(!this.robo){let M=this.body.geometry.attributes.col,S=g.attributes.mat,p=new Uint8Array(M.array),w=[f.r,f.g,f.b].map(Math.sqrt),I=[x.r,x.g,x.b].map(Math.sqrt);for(let P=0;P<p.length;P+=4){let D=S.array[P]===1?w:S.array[P]===2?I:S.array[P]===6?w:null;if(D)for(let N=0;N<3;N++)p[P+N]=Math.min(255,p[P+N]*D[N]*(S.array[P]===6?1.06:1))}this.body.geometry.setAttribute("col",new fe(p,4,!0))}y.o.uFx.value.set(_.r/Math.max(.03,x.r),_.g/Math.max(.03,x.g),_.b/Math.max(.03,x.b),s.pj[2]),this.pil=en("pillow2"),this.pil.o.aC.value.set(...new $t(s.pil||"#f4efe6").toArray()),this.root=new Fi,this.root.userData.group=1,this.root.add(this.body,this.head),t.add(this.root,this.pil);for(let M of[this.body,this.head,this.pil])_i(M);this.robo&&(this.pil.visible=!1,this.led=wv(this.head)),tf[e]&&this.hairs(tf[e],new $t(s.hair||"#1c1410")),this.S=[];let b=(M,S)=>{let p=M.attributes.position.array,w=M.attributes.mat.array,I=M.attributes.nrm.array,P=M.attributes.skin.array,D=M.attributes.col.array,N=p.length/3,R=new Set,A=S?.016:.0135;for(let U=0;U<N;U++){if(w[U*4]!==1||S&&this.idx&&U>=i.j.m[r].n||S&&D[U*4]+D[U*4+1]<150)continue;let O=Math.round(p[U*3]/A)+","+Math.round(p[U*3+1]/A)+","+Math.round(p[U*3+2]/A);if(R.has(O))continue;R.add(O);let V=S?1:127;this.S.push({h:S,i:U,p:new ft(p[U*3],p[U*3+1],p[U*3+2]),n:new ft(I[U*4]/V,I[U*4+1]/V,I[U*4+2]/V).normalize(),b0:P[U*4],b1:P[U*4+1],w:P[U*4+2]/255})}},v=nf[e];if(v?(this.S=v.S.map(M=>({...M})),this.X=v.X):(b(g,0),b(h,1)),this.SP=new Float32Array(this.S.length*3),this.SN=new Float32Array(this.S.length*3),!v){let M=g.attributes.position.array,S=g.attributes.mat.array,p=new Map,w=.02,I=(N,R,A)=>Math.round(N/w)+","+Math.round(R/w)+","+Math.round(A/w);this.X=[];let P=new Set;for(let N=0;N<M.length/3;N++){let R=N*3,A=I(M[R],M[R+1],M[R+2]);if(S[N*4]!==1&&(p.has(A)||p.set(A,[]),p.get(A).push(N)),!P.has(A)){P.add(A);let U=g.attributes.skin.array;this.X.push([M[R],M[R+1],M[R+2],U[N*4+2]>127?U[N*4+1]:U[N*4]])}}let D=N=>{if(N.h)return N.p.y<-.115&&N.p.z<.06;for(let R=.006;R<.05;R+=.01){let A=N.p.x+N.n.x*R,U=N.p.y+N.n.y*R,B=N.p.z+N.n.z*R;for(let O of[-w,0,w])for(let V of[-w,0,w])for(let G of[-w,0,w]){let J=p.get(I(A+O,U+V,B+G));if(J)for(let at of J){let rt=at*3;if((M[rt]-A)**2+(M[rt+1]-U)**2+(M[rt+2]-B)**2<22e-5)return!0}}}return!1};this.robo||(this.S=this.S.filter(N=>!D(N))),this.SP=new Float32Array(this.S.length*3),this.SN=new Float32Array(this.S.length*3)}if(!v){for(let M of this.S)M.a=this.area(M);nf[e]={S:this.S.map(M=>({...M})),X:this.X}}this.pose=structuredClone(Ah.supine),this.want=Ah.supine,this.pn="supine",this.vel=structuredClone(sf()),this.kp=22,this.t=0,this.br=0,this.mood={},this.hold=0,this.awake=0,this.base=new ft(0,.5,0),this.y=0,this.vy=0,this.sq=0,this.hn=[0,0],this.hv=[0,0],this.nose=new ft,this.mouth=new ft,this.hp=new ft,this.ears=[new ft,new ft],this.eye=new ft(0,0,9),this.gaze=[0,0],this.caps=[],this.snore=1,this.brk=1,this.leg=[0,0],this.legv=[0,0],this.twitch=0,this.arm=[0,1].map(()=>({w:0,p:new ft,n:new ft(0,-1,0),d:new ft(0,0,1),tool:null,sh:new ft,curl:0,hp:new ft})),this.breath=0;for(let M=0;M<3;M++)this.step(1/60,null)}area(t){if(this.robo)return t.h?"neck":t.b0>=8?"shin":t.b0>=6?"thigh":t.b0>=2&&t.b0<6?"arm":t.p.z<-.2?"neck":"belly";let e=t.p;return t.h?Math.abs(e.x)>.128?"ear":e.y>.075?"brow":e.z>.148&&e.y>-.04?"nose":"cheek":["neck","belly","arm","arm","arm","arm","thigh","thigh","shin","shin","hand","hand",e.y<.1?"sole":"foot",e.y<.1?"sole":"foot"][t.w>.5?t.b1:t.b0]}hairs(t,e){let i=Ke["body_"+this.who].g,s=i.attributes.position.array,r=i.attributes.mat.array,a=i.attributes.nrm.array,o=i.attributes.skin.array,l=s.length/3,c=Is(9),h=[],d=[],u=[],f=[],m=[],y=[],g=[],x=0,_=[e.r,e.g,e.b].map(S=>Math.sqrt(S)*255);for(let S=0;S<1700*t;S++){let p=Math.floor(c()*l);if(r[p*4]!==1)continue;let w=o[p*4],I=w===8||w===9,P=w===4||w===5;if(!I&&!P&&!((w===6||w===7)&&c()<.4))continue;let D=new ft(a[p*4],a[p*4+1],a[p*4+2]).normalize();if(P&&D.y<-.2)continue;let N=new ft(s[p*3],s[p*3+1],s[p*3+2]);N.x+=(c()-.5)*.006,N.z+=(c()-.5)*.006;let R=new ft((c()-.5)*.7+(N.x>0?.25:-.25),0,1).addScaledVector(D,.45).normalize(),A=(.017+.017*c())*(I?1.15:.85),U=new ft().crossVectors(R,D).normalize(),B=[0,.4,.75,1].map(V=>N.clone().addScaledVector(R,A*V).addScaledVector(D,A*(.34*V-.42*V*V)-.001)),O=52e-5+3e-4*c();B.forEach((V,G)=>{for(let J of[-1,1]){let at=O*(1-G/3*.85)*J;h.push(V.x+U.x*at,V.y+U.y*at,V.z+U.z*at),d.push(D.x*127,D.y*127,D.z*127,0),u.push(_[0],_[1],_[2],255),f.push(0,110,0,0),m.push(o[p*4],o[p*4+1],o[p*4+2],0),y.push(0,0)}});for(let V=0;V<3;V++){let G=x+V*2;g.push(G,G+1,G+3,G,G+3,G+2)}x+=8}let b=new Ve,v=fe;b.setAttribute("position",new _e(h,3)),b.setAttribute("nrm",new v(new Int8Array(d.map(Math.round)),4,!0)),b.setAttribute("col",new v(new Uint8Array(u),4,!0)),b.setAttribute("mat",new v(new Uint8Array(f),4,!0)),b.setAttribute("skin",new v(new Uint8Array(m),4,!0)),b.setAttribute("uv",new _e(y,2)),b.setIndex(g);let M=oi({BODY:1,TWO:1},{uB:{value:this.B}});this.hair=new re(b,M),this.hair.frustumCulled=!1,this.root.add(this.hair)}dispose(){for(let t of[this.body,this.head,this.pil])Bi(t);this.scene.remove(this.root,this.pil),this.hg.dispose(),this.body.geometry.dispose(),this.hair?.geometry.dispose();for(let t of this.arm)t.tool&&(Bi(t.tool),this.scene.remove(t.tool))}setPose(t,e=22){this.pn=t,this.want=Ah[t],this.kp=e}feel(t,e=1.2,i=!1){if(this.mood=typeof t=="string"?{[t]:1}:t,this.hold=e,i)for(let s in this.mood)this.wt[s]=this.mood[s]}bump(t){this.vy+=t,this.hv[0]+=t*1.4,this.hv[1]+=(Math.random()-.5)*t*2}kick(t,e){this.legv[t]+=e}step(t,e){this.t+=t;let i=this.pose,s=this.want,r=this.vel,a=Math.max(1,Math.ceil(t*90)),o=t/a,l=(f,m,y,g)=>{g[m]+=((y-f[m])*this.kp-g[m]*2*Math.sqrt(this.kp)*.78)*o,f[m]+=g[m]*o};for(let f=0;f<a;f++){for(let m in i)if(Array.isArray(i[m]))for(let y=0;y<3;y++)l(i[m],y,s[m][y],r[m]);else l(i,m,s[m],r);for(let m=0;m<2;m++)this.hv[m]+=(-this.hn[m]*55-this.hv[m]*6)*o,this.hn[m]=ct(this.hn[m]+this.hv[m]*o,-.9,.9),this.legv[m]+=(-this.leg[m]*60-this.legv[m]*5)*o,this.leg[m]=ct(this.leg[m]+this.legv[m]*o,-.3,1.3);if(this.vy-=9.8*o,this.y+=this.vy*o,this.y<0){let m=this.vy;this.y=0,m<-.8?(this.vy=-m*.28,this.sq=Math.min(.12,-m*.04)):this.vy=0}this.sq*=Math.exp(-9*o)}let c=this.awake;this.br+=t*(c?2.6:1.25)*this.brk;let h=this.breath=Math.sin(this.br),d=ct(h,0,1),u=ct(-h,0,1);if(this.idx){for(let y in this.tg)this.tg[y]=0;if(this.hold>0)this.hold-=t,Object.assign(this.tg,this.mood);else if(c)Object.assign(this.tg,{open:.92,furrow:1.5,grit:.9});else{let y=this.alert||0;this.tg.O=(d*.55+u*.18)*this.snore,this.tg.pucker=u*.4*this.snore,this.tg.puff=u*.5*this.snore,this.tg.smile=.3*(1-y),this.tg.brow=.15+.15*h,this.tg.furrow=ct(y*1.5-.3,0,1),this.tg.half=y>.62?.5+.5*Math.sin(this.t*5):0}(c||this.tg.open)&&this.t%2.6<.12&&(this.tg.open=0);let f="",m=[];for(let y in this.ex)this.wt[y]+=(this.tg[y]-this.wt[y])*(1-Math.exp(-t*(y==="open"?26:11))),Math.abs(this.wt[y])>.012&&(m.push(y),f+=y+Math.round(this.wt[y]*60));f!==this.last&&(this.last=f,this.morph(m))}this.place(h,e),this.skinPts()}morph(t){let e=this.hg.attributes.position,i=this.hg.attributes.nrm,s=e.array,r=i.array,a=this.idx,o=this.bp,l=this.bn,c=t.map(d=>[this.ex[d],this.wt[d]]),h=c.length;for(let d=0;d<a.length;d++){let u=a[d]*3,f=d*3,m=o[u],y=o[u+1],g=o[u+2],x=l[u],_=l[u+1],b=l[u+2];for(let M=0;M<h;M++){let S=c[M][0],p=c[M][1],w=S.s*p,I=p/63.5;m+=S.p[f]*w,y+=S.p[f+1]*w,g+=S.p[f+2]*w,x+=S.n[f]*I,_+=S.n[f+1]*I,b+=S.n[f+2]*I}s[u]=m,s[u+1]=y,s[u+2]=g;let v=a[d]*4;r[v]=x,r[v+1]=_,r[v+2]=b}e.needsUpdate=i.needsUpdate=!0}place(t,e){let i=this.pose,s=Ke["body_"+this.who].joint,r=this.B,a=this.sc,o=this.W.fat||0,l=(R,A,U)=>new li().makeRotationFromEuler(new Th(R,A,U,"YXZ")),c=R=>new ft(...s[R]),h=(R,A)=>Rn(...s[R]).multiply(A).multiply(Rn(-s[R][0],-s[R][1],-s[R][2])),d=h(1,l(i.hx,i.hy,i.hz)),u=1+t*(.03+o*.02),f=d.clone().multiply(h(0,l(i.cx,i.cy,i.cz)));r[0].copy(f).multiply(Rn(0,.115,-.1)).multiply(new li().makeScale(1+t*.008,u,1)).multiply(Rn(0,-.115,.1)),r[1].copy(d).multiply(Rn(0,.06,.1)).multiply(new li().makeScale(1,1+t*(.035+o*.035),1)).multiply(Rn(0,-.06,-.1));let m=(R,A,U,B=0,O=0)=>R.clone().multiply(h(A,l(U[0]+B,U[1],U[2]+O))),y=this.leg;r[6].copy(m(d,6,i.tl,-y[0]*.9)),r[7].copy(m(d,7,i.tr,-y[1]*.9)),r[8].copy(m(r[6],8,i.sl,y[0]*1.2)),r[9].copy(m(r[7],9,i.sr,y[1]*1.2));let g=Math.sin(this.t*2.1)*.04+this.twitch*Math.sin(this.t*40)*.1;r[12].copy(m(r[8],12,[g,-.16,0])),r[13].copy(m(r[9],13,[-g,.16,0]));let x=this.root;x.position.set(this.base.x,this.base.y+this.y-.012*a+i.py+Math.abs(Math.sin(i.hz))*.085*a,this.base.z+i.pz-.05),x.scale.set(a*(1+this.sq*.3),a*(1-this.sq),a),x.updateMatrix();let _=x.matrix.clone().invert();for(let R=0;R<2;R++){let A=this.arm[R],U=c(2+R),B=c(4+R),O=c(10+R),V=m(f,2+R,R?i.ar:i.al),G=m(V,4+R,R?i.fr:i.fl),J=U.clone().applyMatrix4(f),at=B.clone().applyMatrix4(V),rt=O.clone().applyMatrix4(G),zt=new li().extractRotation(G),$=new Eh().setFromRotationMatrix(zt);A.sh.copy(J).applyMatrix4(x.matrix);let ot=1;if(A.w>.002){let ht=A.p.clone().applyMatrix4(_),Ot=A.n.clone().normalize(),pe=A.d.clone().normalize(),Ut=U.distanceTo(B),he=B.distanceTo(O),Me=ht.clone().sub(J),jt=Math.max(.05,Me.length()),Le=(Ut+he)*.995,xe=Math.max(1,jt/Le),De=Ut*xe,ve=he*xe,hi=Me.clone().divideScalar(jt),ke=ct((De*De-ve*ve+jt*jt)/(2*jt),-De,De),ui=Math.sqrt(Math.max(0,De*De-ke*ke)),xi=this.awake?1:0,ei=new ft(R?.8:-.8,xi?-.7:.75,.25);ei.addScaledVector(hi,-ei.dot(hi)).normalize();let k=J.clone().addScaledVector(hi,ke).addScaledVector(ei,ui);at.lerp(k,A.w),rt.lerp(ht,A.w);let di=pe.clone().addScaledVector(Ot,-pe.dot(Ot)).normalize(),we=Ot.clone().negate(),Ee=new ft().crossVectors(we,di);$.slerp(new Eh().setFromRotationMatrix(new li().makeBasis(Ee,we,di)),A.w),ot=Kt(1,A.big||1,A.w)}let yt=new ft(0,1,0),Dt=(ht,Ot)=>{let pe=Ot.clone().sub(ht).normalize();return Math.abs(pe.y)>.92?new ft(0,0,-Math.sign(pe.y)):yt.clone()};r[2+R].copy(A.w>.002?ef(U,B,J,at,yt,Dt(J,at)):V),r[4+R].copy(A.w>.002?ef(B,O,at,rt,yt,Dt(at,rt)):G),r[10+R].copy(new li().compose(rt,$,new ft(ot,ot,ot))).multiply(Rn(-O.x,-O.y,-O.z)),A.hp.set(0,-.012,.085).applyQuaternion($).multiplyScalar(ot).add(rt).applyMatrix4(x.matrix),A.wr=rt.clone().applyMatrix4(x.matrix),A.q=$,A.gr=ot,A.el=at,A.wl=rt,A.shl=J,A.tool&&(A.tool.visible=A.w>.05,A.tool.position.copy(new ft(0,A.toolY??-.03,.085).applyQuaternion($).multiplyScalar(ot).add(rt)).applyMatrix4(x.matrix),A.tool.quaternion.copy($).multiply(new Eh().setFromEuler(new Th(A.toolX||0,0,0))),A.tool.scale.setScalar(a*(A.toolS||1)*Kt(.3,1,A.w)),A.tool.updateMatrixWorld())}let b=ct(i.cx,0,1.2)/1.12,v=f.clone().multiply(Rn(0,.128,-.372)),M=-1.2+i.nx+this.hn[0]*.5+b*.15;if(e&&b>.3){let R=v.clone(),A=e.clone().applyMatrix4(_).sub(new ft().setFromMatrixPosition(R));this.gaze[0]=Ht(this.gaze[0],ct(Math.atan2(A.x,A.z),-1,1),5,1/60),this.gaze[1]=Ht(this.gaze[1],ct(-Math.atan2(A.y,Math.hypot(A.x,A.z))-.15,-.5,.6),5,1/60)}else this.gaze[0]*=.95,this.gaze[1]*=.95;if(v.multiply(new li().makeRotationFromEuler(new Th(M+this.gaze[1],i.ny*.9,0,"XYZ"))).multiply(new li().makeRotationY(this.gaze[0])).multiply(new li().makeRotationZ(-i.nz-this.hn[1]*.5)).multiply(new li().makeScale(this.hs/a,this.hs/a*(1-this.sq*.6),this.hs/a)).multiply(Rn(0,.128,.006+.006*t)).decompose(this.head.position,this.head.quaternion,this.head.scale),this.led){let R=this.led.u,A=1/60;R.uA.value=Ht(R.uA.value,this.awake?1:0,9,A),R.uH.value=Ht(R.uH.value,this.awake?1:ct((this.alert||0)*1.1,0,1),6,A),R.uL.value.set(this.gaze[0]*.012,this.gaze[1]*-.008);let U=this.t%3.7;R.uBl.value=this.awake&&U<.14?1:0}x.updateMatrixWorld(!0);let p=this.hw=this.head.matrixWorld;this.hp.set(0,0,0).applyMatrix4(p),this.nose.set(0,-.02,.19).applyMatrix4(p),this.mouth.set(0,-.075,.155).applyMatrix4(p),this.eye.set(0,.024,.135).applyMatrix4(p),this.ears[0].set(-.155,0,0).applyMatrix4(p),this.ears[1].set(.155,0,0).applyMatrix4(p),this.pil.position.set(this.base.x,this.base.y-.015,this.base.z-.83+0),this.pil.scale.setScalar(1.35);let w=(R,A,U,B)=>new ft(A,U,B).applyMatrix4(R).applyMatrix4(x.matrixWorld),I=(R,A,U,B)=>{let O=w(R,...A),V=w(R,...U);return[O.x,O.y,O.z,V.x,V.y,V.z,B*a]},P=(R,A,U)=>{let B=R.clone().applyMatrix4(x.matrixWorld),O=A.clone().applyMatrix4(x.matrixWorld);return[B.x,B.y,B.z,O.x,O.y,O.z,U*a]},D=this.arm,N=this.robo?1.35:1;this.caps=[I(f,[0,.11,-.21],[0,.11,-.02],.128+o*.045),I(d,[0,.105,.05],[0,.1,.2],.118+o*.075),I(r[6],[-.08,.11,.24],[-.1,.1,.54],.078+o*.02),I(r[7],[.08,.11,.24],[.1,.1,.54],.078+o*.02),I(r[8],[-.1,.1,.54],[-.11,.085,.78],.054*N+o*.015),I(r[9],[.1,.1,.54],[.11,.085,.78],.054*N+o*.015),I(r[12],[-.11,.085,.82],[-.115,.2,.85],.04),I(r[13],[.11,.085,.82],[.115,.2,.85],.04),P(D[0].shl,D[0].el,.056*N),P(D[1].shl,D[1].el,.056*N),P(D[0].el,D[0].wl,.044*N*N),P(D[1].el,D[1].wl,.044*N*N),[...this.hp.toArray(),...w(f,0,.13,-.36).toArray(),.15*this.hs]],D[0].w<.1&&this.caps.push([...D[0].wr.toArray(),...D[0].hp.toArray(),.034*a*N*N]),D[1].w<.1&&this.caps.push([...D[1].wr.toArray(),...D[1].hp.toArray(),.034*a*N*N])}skinPts(){let t=this.S,e=this.SP,i=this.SN,s=this.root.matrixWorld;this.BW||=this.B.map(()=>new li);for(let o=0;o<14;o++)this.BW[o].multiplyMatrices(s,this.B[o]);let r=this.hg.attributes.position.array,a=this.hw.elements;for(let o=0;o<t.length;o++){let l=t[o],c=o*3,h,d,u,f,m=l.n;if(l.h){let g=l.i*3;h=r[g],d=r[g+1],u=r[g+2],f=a,e[c]=f[0]*h+f[4]*d+f[8]*u+f[12],e[c+1]=f[1]*h+f[5]*d+f[9]*u+f[13],e[c+2]=f[2]*h+f[6]*d+f[10]*u+f[14]}else{h=l.p.x,d=l.p.y,u=l.p.z,f=this.BW[l.b0].elements;let g=f[0]*h+f[4]*d+f[8]*u+f[12],x=f[1]*h+f[5]*d+f[9]*u+f[13],_=f[2]*h+f[6]*d+f[10]*u+f[14];if(l.w>.01){let b=this.BW[l.b1].elements,v=l.w;g+=(b[0]*h+b[4]*d+b[8]*u+b[12]-g)*v,x+=(b[1]*h+b[5]*d+b[9]*u+b[13]-x)*v,_+=(b[2]*h+b[6]*d+b[10]*u+b[14]-_)*v}e[c]=g,e[c+1]=x,e[c+2]=_}let y=1/this.sc;i[c]=(f[0]*m.x+f[4]*m.y+f[8]*m.z)*y,i[c+1]=(f[1]*m.x+f[5]*m.y+f[9]*m.z)*y,i[c+2]=(f[2]*m.x+f[6]*m.y+f[10]*m.z)*y}}shell(){let t=this.X,e=t.length,i=this.XP||=new Float32Array(e*3);for(let s=0;s<e;s++){let[r,a,o,l]=t[s],c=this.BW[l].elements,h=s*3;i[h]=c[0]*r+c[4]*a+c[8]*o+c[12],i[h+1]=c[1]*r+c[5]*a+c[9]*o+c[13],i[h+2]=c[2]*r+c[6]*a+c[10]*o+c[14]}return i}nearest(t,e,i,s,r,a){let o=this.SP,l=this.SN,c=-1,h=1e9;for(let d=0,u=0;d<this.S.length;d++,u+=3){let f=o[u]-t,m=o[u+1]-e,y=o[u+2]-i,g=f*f+y*y+m*m*.45;if(g>s*s||l[u+1]<-.25)continue;let x=Math.sqrt(g)+(l[u+1]<.15?.05:0);a&&(x-=a(o[u],o[u+1],o[u+2])),x<h&&(!r||r(o[u],o[u+1],o[u+2],this.S[d]))&&(h=x,c=d)}return c}at(t,e,i){let s=t*3;return e.set(this.SP[s],this.SP[s+1],this.SP[s+2]),i?.set(this.SN[s],this.SN[s+1],this.SN[s+2]).normalize(),e}};var Rh=ge,Ch=mi,rf=Oi,fa=new ft(0,1,0),Tv=`attribute vec4 nrm; attribute float gh; uniform float uFlap, uPh, uSide, uRest; varying vec3 vP, vN; varying vec2 vUv; varying float vG; void main(){ vec3 p = position; p.x *= uSide; vUv = uv; float a = mix(mix(-.62,.86,gh)+.16*sin(uPh*.37+gh*9.), .10, uRest); float yaw = mix(.32, 1.18, uRest); vG = gh;
 float c = cos(-yaw*uSide), s = sin(-yaw*uSide); p.xz = mat2(c,-s,s,c)*p.xz; float t = a*uSide*(.35+.65*smoothstep(0.,.3,uv.x)); c = cos(t); s = sin(t); p.xy = mat2(c,s,-s,c)*p.xy; vec3 n = vec3(-s*uSide*uSide, c, 0.); vec4 w = modelMatrix*vec4(p,1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*n); gl_Position = projectionMatrix*viewMatrix*w; }`,Ev=`${Hn} uniform float uRest, uAl, uHot; varying vec3 vP, vN; varying vec2 vUv; varying float vG; float ln(float d, float w){ return smoothstep(w, w*.25, abs(d)); }
void main(){ vec3 n = normalize(vN), v = normalize(uCam-vP); if (!gl_FrontFacing) n = -n; float x = vUv.x, y = vUv.y*2.-1.; float e = 1.-abs(y); float w = .055; float l = 0.; l = max(l, ln(y-.10+.35*x*x, w)*step(x,.96)); l = max(l, ln(y+.30-.75*max(0.,x-.25), w)*step(.22,x)); l = max(l, ln(y+.62-.35*x, w)*step(.12,x)); l = max(l, ln(y-.52+.18*x, w)*step(.10,x)); l = max(l, ln(y-.78, w)); l = max(l, ln(x-.42-.06*y, .010)*step(-.35,y)*step(y,.45)); l = max(l, ln(x-.66+.05*y, .010)*step(-.5,y)*step(y,.25)); l = max(l, smoothstep(.12,.02,e)); l = max(l, smoothstep(.965,.99,x));
 float th = 5.5+3.*x+2.*y+4.*dot(n,v); vec3 ir = .5+.5*cos(th+vec3(0.,2.1,4.2)); float f = pow(1.-abs(dot(n,v)),2.); vec3 h = normalize(v+uSD); float sp = pow(abs(dot(n,h)),60.)*5.+pow(abs(dot(n,h)),9.)*.7; float bk = pow(max(0.,dot(-v,uSD)*.5+.5),3.); float blur = 1.-uRest;
 vec3 c = (uSky*1.2+.05)*(.25+.4*f) + ir*uSun*(.045+.13*f+.16*bk) + uSun*sp*mix(.22,.5,ir.g); c = mix(c, vec3(.05,.035,.03)+uSun*.05*bk, l*mix(.35,.85,uRest)); c += uHot*vec3(1.5,.35,.1)*(.2+l); float a = clamp(mix(.05+.05*l, .20+.62*l, uRest)+f*.10+sp*.12,0.,1.)*uAl; gl_FragColor = vec4(c*a*mix(1.6,1.,uRest), a); }`,Av="uniform float uSide, uPh; varying vec2 vQ; varying vec3 vP, vN; void main(){ float r = uv.x, a = mix(-.80,1.02,uv.y); vec3 p = vec3(cos(a)*r*.80*uSide, sin(a)*r*.80, .26*r+.10*r*sin(uv.y*3.1416)); vQ = uv; vec4 w = modelMatrix*vec4(p,1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*vec3(-.3*uSide*cos(a),-.3*sin(a),1.)); gl_Position = projectionMatrix*viewMatrix*w; }",Rv=`${Hn} uniform float uPh, uAl, uHot; varying vec2 vQ; varying vec3 vP, vN; void main(){ float r = vQ.x, y = vQ.y; vec3 n = normalize(vN), v = normalize(uCam-vP); if (!gl_FrontFacing) n = -n; float ed = pow(abs(y*2.-1.),3.); float sh = smoothstep(.02,.22,r)*smoothstep(1.,.90,r)*smoothstep(0.,.05,y)*smoothstep(1.,.95,y); float p1 = fract(uPh*.21), g = exp(-pow((y-(.5-.5*cos(p1*6.283)))*7.,2.)), g2 = exp(-pow((y-(.5-.5*cos(p1*6.283+2.4)))*9.,2.)); float st = .5+.5*sin(y*46.+r*3.); float rim = smoothstep(.80,.90,r)*smoothstep(1.,.93,r); vec3 ir = .5+.5*cos(5.+4.5*r+3.*y+3.*dot(n,v)+vec3(0.,2.1,4.2)); float bk = pow(max(0.,dot(-v,uSD)*.5+.5),2.); float a = sh*(.030+.09*ed+.12*g+.07*g2+.035*rim+.02*st*r); vec3 c = uSky*1.3 + mix(vec3(1.),ir*1.5,.42)*uSun*(.16+.45*bk) + uHot*vec3(1.6,.4,.1); gl_FragColor = vec4(c*a*uAl*1.5, a*uAl*.55); }`,af=[[-.055,-.05,-.085],[.055,-.05,-.085],[-.075,-.06,0],[.075,-.06,0],[-.06,-.05,.09],[.06,-.05,.09]],Cv=[[-.4,-.52],[.4,-.52],[-.58,.02],[.58,.02],[-.44,.6],[.44,.6]],xr=class{constructor(t){this.sc=.074,this.g=new Fi,this.g.userData.group=1,t.add(this.g),this.scene=t,this.in=new Fi,this.g.add(this.in);let e=(o,l={},c)=>{let h=new re(Ke[o].g,oi({MQ:1,...l},c));return h.frustumCulled=!1,this.in.add(h),_i(h),h};this.body=e("mq_body"),this.noseM=e("mq_nose"),this.noseM.position.set(0,-.045,-.275),this.full={value:0},this.abd=e("mq_abd",{ABD:1},{uFull:this.full}),this.abd.position.set(0,0,.1);let i=o=>{let l=new rr(Ke[o].g,oi({MQ:1}),6);return l.frustumCulled=!1,l.instanceMatrix.setUsage(ki),this.g.add(l),_i(l),l};this.l1=i("mq_leg1"),this.l2=i("mq_leg2"),this.feet=af.map(()=>new ft),this.lost=0;let s=2,r=new Ri(1,1,12,16),a={transparent:!0,depthWrite:!1,side:$e,blending:Ts,blendSrc:bn,blendDst:is,blendSrcAlpha:As,blendDstAlpha:bn};this.w=[-1,1].map(o=>{let l=Ke.mq_wing.g,c=new es;for(let f of["position","nrm","uv"])c.setAttribute(f,l.attributes[f]);c.setIndex(l.index),c.setAttribute("gh",new Ji(new Float32Array(Array.from({length:s},(f,m)=>m/(s-1))),1)),c.instanceCount=s;let h={...Ct,uFlap:{value:1},uPh:{value:0},uSide:{value:o},uRest:{value:0},uAl:{value:1},uHot:{value:0}},d=new re(c,new be({uniforms:h,vertexShader:Tv,fragmentShader:Ev,transparent:!0,depthWrite:!1,side:$e,blending:Ts,blendSrc:bn,blendDst:is,blendSrcAlpha:As,blendDstAlpha:bn}));d.frustumCulled=!1,d.renderOrder=6,d.position.set(o*.045,.085,-.03),this.in.add(d),d.u=h;let u=new re(r,new be({uniforms:h,vertexShader:Av,fragmentShader:Rv,...a}));return u.frustumCulled=!1,u.renderOrder=6,u.position.copy(d.position),this.in.add(u),d.fan=u,d}),this.up=new ft(0,1,0),this.yaw=0,this.roll=0,this.pitch=0,this.rest=0,this.needle=0,this.t=0,this.q=new Ch,this.p=new ft,this.sq=0,this.hot=0,this.tuck=0}vis(t){this.g.visible=t}step(t,{p:e,vel:i,land:s=0,n:r=fa,full:a=0,suck:o=0,dizzy:l=0,tuck:c=0}){this.t+=t;let h=this.t;this.p.copy(e),this.full.value=Ht(this.full.value,a,6,t);let d=this.full.value;this.rest=Ht(this.rest,s,s?14:30,t),this.up.lerp(s>.5?r:fa,1-Math.exp(-t*14)).normalize(),this.tuck=Ht(this.tuck,c,10,t);let u=Math.hypot(i.x,i.z);if(s<.5&&u>.05){let v=ct(Math.atan2(-i.x,Math.max(.22,-i.z+.3)),-1.15,1.15);this.yaw=Ht(this.yaw,v*.8,7,t)}this.roll=Ht(this.roll,s>.5?0:ct(-i.x*.75,-.7,.7),9,t),this.pitch=Ht(this.pitch,s>.5?.16+.2*o:ct(i.z*.35,-.45,.35)+.34+d*.3,9,t);let f=this.g;f.position.copy(e);let m=(1-this.rest)*Math.sin(h*7.3)*.1;f.scale.setScalar(this.sc);let y=new Ch().setFromUnitVectors(fa,this.up),g=new Ch().setFromAxisAngle(fa,this.yaw+(l?Math.sin(h*5)*l:0));f.quaternion.copy(y).multiply(g),this.q.copy(f.quaternion);let x=Kt(0,.4-.1*o-.22*this.tuck,this.rest);this.sq*=Math.exp(-8*t);let _=o*Math.sin(h*11)*.012;this.in.position.set(0,x+m+_,0),this.in.quaternion.setFromEuler(new rf(-this.pitch*1,0,this.roll,"YXZ")),this.in.scale.set(1+this.sq*.3,1-this.sq*.3,1),this.abd.rotation.x=Kt(.3,-.16+.1*o,this.rest)+d*Kt(.42,.05,this.rest)+Math.sin(h*6)*.02,this.needle=Ht(this.needle,o,12,t),this.noseM.rotation.x=Kt(-.45,-1.02,this.needle)*1,this.noseM.position.y=-.045+this.needle*.012*Math.sin(h*11),this.body.rotation.x=0;for(let v of this.w)v.u.uPh.value=h*53,v.u.uRest.value=ct(this.rest*1.15-.1,0,1),v.geometry.instanceCount=this.rest>.5?1:2,v.fan.visible=this.rest<.6,v.u.uAl.value=this.rest>.5?1:.8,v.u.uHot.value=this.hot;let b=new Rh().compose(this.in.position,this.in.quaternion,new ft(1,1,1));for(let v=0;v<6;v++){let M=new ft(...af[v]).applyMatrix4(b),S=v%2?1:-1,p=v>>1,w=v>=6-this.lost,I=Cv[v],P=new ft(I[0],0,I[1]),D=Math.sin(h*9+v*1.7)*.03,N=p===2?new ft(S*(.34+.05*d),.3+D,.78):p===1?new ft(S*.5,-.42+D,.42):new ft(S*.26,-.4+D,-.34);N.z+=ct(-i.z*0+i.z*-.12,-.2,.2),N.x-=ct(i.x*.22,-.25,.25),c&&P.multiplyScalar(.7);let R=N.lerp(P,this.rest);w&&R.copy(M).addScaledVector(new ft(S*.1,-.05,0),1);let A=w?.1:.42,U=w?.001:.7,B=R.clone().sub(M),O=B.length();O>A+U-.002&&(B.multiplyScalar((A+U-.002)/O),O=A+U-.002,R.copy(M).add(B));let V=ct((A*A-U*U+O*O)/(2*O),-A,A),G=Math.sqrt(Math.max(0,A*A-V*V)),J=B.clone().divideScalar(O),at=new ft(S*.75,1,p===0?-.25:p===2?.35:0);at.addScaledVector(J,-at.dot(J)).normalize();let rt=M.clone().addScaledVector(J,V).addScaledVector(at,G),zt=($,ot,yt,Dt)=>{let ht=yt.clone().sub(ot),Ot=ht.length()||1e-4;ht.divideScalar(Ot);let pe=new ft().crossVectors(fa,ht).normalize(),Ut=new ft().crossVectors(ht,pe);$.setMatrixAt(v,new Rh().makeBasis(pe,Ut,ht).scale(new ft(1,1,Ot)).setPosition(ot))};zt(this.l1,M,rt,A),w?this.l2.setMatrixAt(v,new Rh().makeScale(0,0,0)):zt(this.l2,rt,R,U)}this.l1.instanceMatrix.needsUpdate=this.l2.instanceMatrix.needsUpdate=!0}tip(t){return t.set(0,-.04,-.47).applyEuler(new rf(this.noseM.rotation.x,0,0)).add(this.noseM.position).applyMatrix4(this.in.matrixWorld)}};var Vi=2.5,Ue=-2.6,rn=3.1,Hi=3.4,Ol=[1.12,1.92,.86,.82],Pv={kodomo:[["bed_a",0,0,0],["r0_shelf",-1.75,0,-2.35,.1,1.5],["r0_desk",-1.95,0,-1.35,1.45,1.35],["r0_lamp",-1.95,.865,-1.6,0,1.1,null,"lamp"],["w_saucer",-1.42,.7,-.3,1,1],["table",-1.42,0,-.3],["r0_plant",2.05,0,-2.1,0,1.3],["trophy",-1.7,.865,-1.05,.4,.8],["table",1.42,0,.05],["shoe",1.35,0,1.2,2.2,1.5],["shoe",1.55,0,1,1.7,1.5]],oneroom:[["bed_b",0,0,0],["r0_suit",-1.55,2.3,-2.45,.06,1.6],["r0_shelf",-2.15,0,-1.6,1.4,1.4],["table",1.42,0,.05],["table",-1.42,0,-.45],["r0_ramen",-1.36,.7,-.42,.5,1.4],["r0_lamp",-1.58,.7,-.62,0,.8,null,"lamp"],["r0_plant",2.1,0,-2,0,1.4],["shoe",1.3,0,1.6,2.6,1.5]],sumo:[["bed_t",0,0,0],["rice",-1.35,.39,-.55,0,1.25],["table_t",-1.35,0,-.55],["table_t",1.42,0,.05],["trophy",-1.9,0,-2.1,.3,2.2],["r4_andon",2,0,-1.75,.2,1.5,null,"andon"],["dumb",1.7,0,1,.7,1.9],["r4_bonsai",-2.05,0,.6,.4,1.8]],camp:[["bed_b",0,0,0],["trophy",-1.9,1.2,-2.35,.1,1.1],["trophy",-1.5,1.2,-2.35,-.1,.85],["trophy",-1.15,1.2,-2.35,.2,.7],["dumb",-1.6,0,.7,.8,2.3],["dumb",-1.95,0,1.2,.3,1.8],["table",1.42,0,.05],["shoe",-1.35,0,-.2,.3,1.7],["shoe",-1.6,0,-.25,.15,1.7],["r0_lamp",1.64,.7,-.14,0,.75,null,"lamp"],["r0_plant",2.15,0,-2.1,0,1.4]],tera:[["bed_t",0,0,0],["r4_bell",-1.75,0,-2,.15,1.35],["r4_moku",-1.3,.39,-.5,.3,1],["table_t",-1.3,0,-.5],["r4_andon",2.05,0,-1.9,.2,1.6,null,"andon"],["r4_bonsai",1.9,0,.7,-.3,1.9]],dojo:[["bed_t",0,0,0],["armor",-1.6,0,-2,.35,1.75],["r4_bonsai",2.05,0,-1.9,.1,1.9],["table_t",-1.36,0,-.35],["r4_andon",-1.36,.39,-.35,.3,.85,null,"andon"],["r0_ramen",1.9,0,.8,0,2]],lab:[["bed_l",0,0,0],["labtank",-2.05,0,-2,0,1.35,null,"tank"],["labtank",-1.45,0,-2.25,.5,1.25,null,"tank2"],["monitors",-1.85,0,-.55,1.15,1.15,null,"mon"],["table_l",1.42,0,.05],["specimen",-.35,2.15,-2.54,0,1.55],["rack",2.15,0,-1.9,-.5,1.1],["spray",2,0,.4,0,2.4],["spray",2.2,0,.7,0,2.4]],hangar:[["bed_r",0,0,0],["pipes",-1.75,0,-2.42,0,1],["rack",-2.1,0,-1.2,1.2,1.25],["rack",-2.15,0,-.3,1.4,1.25],["pipes",2.42,0,-1.2,-1.57,1],["siren",-.95,.02,-2.1,0,1.5,null,"siren"],["siren",2.05,0,-2.1,0,1.5,null,"siren2"],["monitors",2,0,.75,-1.3,1.15,null,"mon"],["w_tank",0,0,0,0,0]]},Iv={lamp:[[0,.3,0],[2.6,1.35,.5],.42],andon:[[0,.3,0],[2.7,1.25,.38],.5],tank:[[.25,.9,.2],[.25,1.7,1],.55],tank2:[[0,.9,.3],[.2,1.3,.8],.4],mon:[[.3,1.05,.2],[.35,1.15,1.9],.42],siren:[[0,.22,.1],[3.4,.35,.12],.55],siren2:[[0,.22,.1],[3.4,.35,.12],.55]},Lv={kodomo:{fl:0,fc:["#a87446","#7d4e2c"],wp:0,wc:["#8fa3c9","#7d92bb","#e8dfb8"],out:0},oneroom:{fl:0,fc:["#8c6a4c","#66482f"],wp:1,wc:["#cfcabc","#b9b3a4","#888"],out:1},sumo:{fl:1,fc:["#b9a86a","#97874e"],wp:1,wc:["#c9b48c","#b39b70","#5c3822"],out:0},camp:{fl:0,fc:["#b98a55","#94683a"],wp:2,wc:["#c79a66","#6d4526","#888"],out:2},tera:{fl:1,fc:["#b5a569","#93844c"],wp:1,wc:["#d5cbb2","#bdb197","#5c3822"],out:2},dojo:{fl:0,fc:["#8a6038","#643f20"],wp:2,wc:["#a5774a","#4f301a","#888"],out:2},lab:{fl:2,fc:["#9fb0b8","#8a9ca6"],wp:3,wc:["#c3d0d6","#a9bac2","#6d7f88"],out:1},hangar:{fl:3,fc:["#4a525c","#3b424b"],wp:3,wc:["#5d6772","#4b545e","#2d343c"],out:3}},Dv=`varying vec2 vUv; uniform float uDawn, uRed; uniform float uK; ${Tl} float hill(float x, float f, float s){ return n2(vec2(x*f+s,s))*.6+n2(vec2(x*f*2.7+s,s*2.))*.3; }
void main(){ vec2 p = vUv; vec3 n0 = mix(vec3(.10,.17,.40),vec3(.02,.04,.14),p.y), n1 = mix(vec3(1.9,.85,.38),vec3(.30,.50,1.0),smoothstep(.05,.85,p.y)); vec3 c = mix(n0,n1,uDawn); vec2 m = (p-vec2(.40,.66))*vec2(1.,1.); float r = length(m); vec3 mc = mix(vec3(3.2,3.4,3.7),vec3(4.2,.55,.22),uRed); float d = smoothstep(.142,.136,r); float cr = n2(m*22.+3.)*.5+n2(m*55.)*.3; c += (1.-uDawn)*(mix(vec3(.30,.42,.75),vec3(.9,.12,.06),uRed)*exp(-r*5.2)*1.1); c = mix(c, mc*(.62+.5*smoothstep(.25,.75,cr)), d*(1.-.9*uDawn)); vec2 g = p*46.; vec2 id = floor(g); float st = step(.955,h2(id))*smoothstep(.22,.0,length(fract(g)-.5))*(.5+.5*sin(uK*2.+h2(id+3.)*40.)); c += st*vec3(.9,1.,1.3)*(1.-uDawn)*(1.-d);
float cl = smoothstep(.45,.8,n2(p*vec2(3.,9.)+vec2(uK*.012,0.))); c = mix(c, mix(vec3(.16,.22,.42),vec3(1.5,.8,.6),uDawn), cl*.35);
#if OUT == 0
 float h = .16+.13*hill(p.x,3.,1.); c = mix(c, mix(vec3(.02,.04,.09),vec3(.30,.18,.22),uDawn), smoothstep(.0,-.006,p.y-h)); float x = p.x*9., i = floor(x), b = .10+.13*h1(i+3.); vec2 f = vec2(fract(x),(b-p.y)*30.); float inb = step(p.y,b-abs(f.x-.5)*.05); c = mix(c, vec3(.012,.02,.05), inb); vec2 w = vec2(fract(x*3.),fract(p.y*42.)); c += inb*step(.72,h2(floor(vec2(x*3.,p.y*42.))))*step(abs(w.x-.5),.28)*step(abs(w.y-.5),.3)*vec3(2.,1.25,.45)*.8*(1.-uDawn);
#elif OUT == 1
 for (int k=0;k<3;k++){ float z = float(k), s = 5.+z*3.; float i = floor(p.x*s+z*3.3), b = .52-z*.13+.16*h1(i*1.7+z*9.); float inb = step(p.y,b); vec3 bc = mix(vec3(.05,.08,.17),vec3(.02,.03,.07),z*.5); c = mix(c, mix(bc,vec3(.42,.28,.32)*(1.-z*.25),uDawn), inb); vec2 w = vec2((p.x*s+z*3.3-i)*5.,p.y*(34.+z*8.)); c += inb*step(.66,h2(floor(w)+i*7.+z))*step(abs(fract(w.x)-.5),.3)*step(abs(fract(w.y)-.5),.25)*mix(vec3(1.9,1.3,.55),vec3(.7,1.1,1.9),step(.75,h1(i+z)))*.55*(1.-uDawn); }
#elif OUT == 2
 float h = .30+.16*hill(p.x,2.2,4.); c = mix(c, mix(vec3(.035,.06,.14),vec3(.55,.35,.42),uDawn), smoothstep(.0,-.006,p.y-h)); h = .12+.16*n2(vec2(p.x*14.,3.))+.05*n2(vec2(p.x*60.,1.)); c = mix(c, mix(vec3(.012,.022,.04),vec3(.12,.10,.12),uDawn), smoothstep(.0,-.004,p.y-h)); float bx = abs(p.x-.86-.03*sin(p.y*7.)); c = mix(c, vec3(.01,.018,.03), step(bx,.016));
#else
 float gx = abs(p.x-.62); float sil = step(p.y,.62-gx*2.2)*step(gx,.16); c = mix(c, vec3(.02,.03,.06), max(sil,step(p.y,.13+.05*step(.5,fract(p.x*4.))))); c += smoothstep(.02,.0,length(p-vec2(.62,.62)))*vec3(5.,.4,.2)*(.5+.5*sin(uK*3.));
#endif
 gl_FragColor = vec4(c,.92); }`,Fl=class{constructor(t,e){this.scene=t,this.key=e;let i=this.d=Lv[e],s=this.R=da[e];this.O=[],this.L=[];let r=(A,U=1)=>(t.add(A),this.O.push(A),U&&_i(A),A),a=(A,U,B,O,V,G,J=0,at=0,rt=[0,0,A,U])=>{let zt=new pr;zt.face([[-A/2,-U/2,0],[A/2,-U/2,0],[A/2,U/2,0],[-A/2,U/2,0]],[0,0,1],[1,1,1],ua.plaster(),0,[[rt[0],rt[1]],[rt[2],rt[1]],[rt[2],rt[3]],[rt[0],rt[3]]]);let $=new re(zt.geo(),B);return $.position.set(O,V,G),$.rotation.set(at,J,0,"YXZ"),$.frustumCulled=!1,$},o=A=>new $t(A),l=this.W=oi({WALLP:1},{uWp:{value:i.wp},uWa:{value:o(i.wc[0])},uWb:{value:o(i.wc[1])},uWc:{value:o(i.wc[2])}}),[c,h,d,u]=Ol,f=c-d,m=c+d,y=h-u,g=h+u;for(let[A,U,B,O]of[[-Vi,f,0,Hi],[m,Vi,0,Hi],[f,m,0,y],[f,m,g,Hi]])r(a(U-A,O-B,l,(A+U)/2,(B+O)/2,Ue,0,0,[A,B,U,O]));r(a(rn-Ue,Hi,l,-Vi,Hi/2,(Ue+rn)/2,Math.PI/2),0),r(a(rn-Ue,Hi,l,Vi,Hi/2,(Ue+rn)/2,-Math.PI/2),0),r(a(2*Vi,Hi,l,0,Hi/2,rn,Math.PI),0);let x=oi({FLOOR:1},{uFl:{value:i.fl},uFc:{value:o(i.fc[0])},uFd:{value:o(i.fc[1])}});r(a(2*Vi,rn-Ue,x,0,0,(Ue+rn)/2,0,-Math.PI/2),0),r(a(2*Vi,rn-Ue,oi(),0,Hi,(Ue+rn)/2,0,Math.PI/2),0);let _=new pr,b=ha(e==="lab"||e==="hangar"?"#8a96a2":e==="kodomo"||e==="oneroom"?"#e6e2d6":"#5a3a24"),v=e==="lab"||e==="hangar"?ua.metal(.4):ua.wood(.45),M=(A,U,B,O,V,G)=>_.box(A,U,B,O,V,G,b,v);M(c,g+.04,Ue,2*d+.2,.09,.16),M(c,y-.04,Ue+.06,2*d+.3,.07,.3);for(let A of[-1,1])M(c+A*(d+.04),h,Ue,.09,2*u,.16);if(M(c,h,Ue,.05,2*u,.06),M(c,h+.02,Ue,2*d,.045,.05),i.wp!==3){if(M(0,.07,Ue+.02,2*Vi,.14,.04),i.wp===1||i.wp===2)for(let A of[-2.4,-.3])M(A,Hi/2,Ue+.02,.12,Hi,.06);e!=="oneroom"&&e!=="kodomo"&&M(0,2.86,Ue+.03,2*Vi,.12,.08)}e==="camp"&&_.box(-1.5,1.17,Ue+.24,1.3,.05,.34,ha("#7a4a2c"),ua.wood(.4));let S=new re(_.geo(),oi());if(S.frustumCulled=!1,r(S),s.cur)for(let A of[-1,1]){let O=new pr,V=ha(s.cur),G=.52,J=c+A*(d+.06),at=g+.16,rt=y-.32;for(let $=0;$<40;$++)for(let ot=0;ot<14;ot++){let yt=(Me,jt)=>{let Le=Me/40,xe=jt/14,De=Le*34,ve=1-.34*Math.sin(Math.PI*Math.min(1,xe*1.35))**2;return[J+(Le-.5)*G*ve+A*(1-ve)*.18,at+(rt-at)*xe,Ue+.15+Math.sin(De)*.042*(.6+.5*xe)+Math.sin(De*.37+xe*3)*.02]},Dt=yt($,ot),ht=yt($,ot+1),Ot=yt($+1,ot+1),pe=yt($+1,ot),Ut=Math.cos(($+.5)/40*34)*.95,he=Math.hypot(Ut,1);O.face([Dt,ht,Ot,pe],[-Ut/he,0,1/he],V,[10,210,60])}let zt=new re(O.geo(),oi({TWO:1}));zt.frustumCulled=!1,r(zt)}this.sky=new re(new Ri(4.6,4.2),new be({uniforms:{uDawn:{value:0},uRed:{value:0},uK:Ct.uT},defines:{OUT:i.out},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Dv})),this.sky.position.set(c+.35,h+.3,Ue-.9),r(this.sky,0),this.obs=[],this.lamps=[],this.fanH=null;for(let[A,U,B,O,V=0,G=1,J=null,at]of Pv[e]){if(!Ke[A]||!G)continue;let rt=en(A,{});if(rt.position.set(U,B,O),rt.rotation.y=V,rt.scale.setScalar(G),J&&rt.o.aC.value.set(...ha(J)),r(rt),at){let[$,ot,yt]=Iv[at],Dt=new ft(...$).multiplyScalar(G).applyAxisAngle(new ft(0,1,0),V).add(rt.position);this.lamps.push({p:Dt,c:new ft(...ot),k:yt*G,tag:at,m:rt,on:1,f:0})}let zt=Ke[A];/^bed/.test(A)||this.obs.push([U,O,Math.max(zt.hi[0],zt.hi[2])*G*.9,B+zt.hi[1]*G])}this.top=s.top;let p=s.water,w=Ke[p.m],I=/cup|bowl|beaker/.test(p.m),P=en(p.m,{});P.position.set(p.x,p.y,p.z),P.scale.setScalar(p.s||1),P.rotation.y=p.ry||0,I?(P.material=Zd([.7,.92,1],.85),P.renderOrder=4,r(P,0)):r(P);let[D,N]=w.water;this.nest={x:p.x,y:p.y+N*(p.s||1),z:p.z,r:D*(p.s||1),top:p.y+w.hi[1]*(p.s||1)*(p.m==="w_saucer"?.12:p.m==="w_tsuku"?.72:1)},this.obs.push([p.x,p.z,this.nest.r+.06,this.nest.top]),this.rip={value:Array.from({length:4},()=>new Qt(0,0,-9,0))},this.ri=0,this.nk={value:0};let R=new qr(1,64);if(R.rotateX(-Math.PI/2),this.wat=new re(R,new be({uniforms:{...Ct,uRip:this.rip,uN:this.nk},...Gn,vertexShader:"varying vec3 vP; varying vec2 vQ; void main(){ vQ = position.xz; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Nv}`})),this.wat.position.set(this.nest.x,this.nest.y,this.nest.z),this.wat.scale.setScalar(this.nest.r),this.wat.renderOrder=3,r(this.wat,0),s.fan){let A=s.fan,U=en("fanb",{});U.position.set(A.x,0,A.z),U.scale.setScalar(A.s||1.05),r(U),this.fan={...A,o:U,a:0,yaw:A.yaw,on:1,sp:1,y:.95*(A.s||1.05),dir:new ft}}this.x=[],this.n0=this.O.length,this.o0=this.obs.length}tidy(){for(let t of this.O.splice(this.n0))this.scene.remove(t),Bi(t),t.model||t.geometry.dispose();this.obs.length=this.o0,this.x=[],this.alarm=0;for(let t of this.lamps)t.on=1;this.fan&&(this.fan.on=this.fan.sp=1),this.nk.value=0;for(let t of this.rip.value)t.set(0,0,-9,0)}ripple(t=0,e=0,i=1){this.rip.value[this.ri++%4].set(t,e,Ct.uT.value,i)}extra(t,e,i,s,r=0,a=1){let o=en(t,{});return o.position.set(e,i,s),o.rotation.y=r,o.scale.setScalar(a),this.scene.add(o),this.O.push(o),_i(o),o}step(t,e,i,s){this.sky.material.uniforms.uDawn.value=i,this.sky.material.uniforms.uRed.value=s;let r=this.fan;if(r){r.sp+=((r.on?1:0)-r.sp)*Math.min(1,t*1.5),r.a+=t*26*r.sp,r.yaw=r.y0+Math.sin(e*r.w)*r.sw;let l=r.o;l.rotation.y=r.yaw,r.dir.set(Math.sin(r.yaw),0,Math.cos(r.yaw)),r.o.o.aA.value.x=r.a}let a=0,o=this.lamps.concat(this.x);for(let l of o){if(a>=4)break;let c=l.on;/siren/.test(l.tag)&&(c*=this.alarm?.35+.65*Math.max(0,Math.sin(e*7+(l.tag==="siren2"?3:0))):.28+.18*Math.sin(e*1.7)),/andon/.test(l.tag)&&(c*=.9+.1*Math.sin(e*9)*Math.sin(e*3.7)),l.m&&(l.m.o.uEm.value=c),Ct.uPL.value[a].set(l.p.x,l.p.y,l.p.z,l.k),Ct.uPC.value[a].copy(l.c).multiplyScalar(c*.5),a++}for(;a<4;a++)Ct.uPC.value[a].set(0,0,0)}wind(t,e,i,s){s.set(0,0,0);let r=this.fan;if(!r||r.sp<.02)return s;let a=t-r.x,o=e-r.y,l=i-r.z,c=a*r.dir.x+l*r.dir.z;if(c<.05)return s;let h=Math.abs(a*r.dir.z-l*r.dir.x),d=.2+c*.2,u=Math.max(0,1-(h/d)**2)*Math.max(0,1-(o/(.42+c*.16))**2)*Math.max(0,1-c/3.4)*r.sp*r.k;return s.set(r.dir.x*u,0,r.dir.z*u)}dispose(){for(let t of this.O)this.scene.remove(t),Bi(t),t.model||t.geometry.dispose()}},Nv=`precision highp float; uniform vec3 uSun, uSD, uSky, uCam; uniform float uT, uN; uniform vec4 uRip[4]; varying vec3 vP; varying vec2 vQ; ${Tl}
void main(){ float r = length(vQ); vec2 g = vec2(0.); g += (vec2(n2(vQ*5.+uT*.5),n2(vQ*5.+9.-uT*.45))-.5)*.10; for (int i=0;i<4;i++){ float a = uT-uRip[i].z; if (a > 3. || a < 0.) continue; vec2 d = vQ-uRip[i].xy; float l = length(d)+1e-4; float w = sin((l-a*.75)*34.)*exp(-pow((l-a*.75)*6.,2.))*exp(-a*1.5)*uRip[i].w; g += d/l*w*.55; } vec3 n = normalize(vec3(-g.x,1.,-g.y)), v = normalize(uCam-vP); float f = .03+.97*pow(1.-max(0.,dot(n,v)),5.); vec3 rf = reflect(-v,n); float m = max(0.,dot(rf,normalize(uSD+vec3(0.,.12,0.)))); vec3 c = mix(vec3(.02,.09,.16),vec3(.05,.22,.32),smoothstep(1.,.2,r))*(1.+uN*.7) + uSky*f*1.6 + uSun*(pow(m,220.)*5.+pow(m,18.)*.55); c += vec3(.25,.95,1.1)*uN*(.22+.5*smoothstep(.86,1.,r))*(.75+.25*sin(uT*3.)); float cau = n2(vQ*7.+uT*.4)*n2(vQ*9.-uT*.3); c += vec3(.3,.8,1.)*cau*.16; float a = .90; gl_FragColor = vec4(c*a,a); }`;var Wn=new ft,kl=class{constructor(t){this.cv=t;let e=this.r=new _l({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1});e.setPixelRatio(1),e.info.autoReset=!0;let i=this.post=new Al(e);i.u.exposure.value=.98,i.u.bloom.value=.34,i.u.sat.value=1.08,i.u.vig.value=.9,this.scene=new On,this.cam=new pi(58,.5,.02,30),this.sun=new wl(e),this.t=0,this.q=1,this.shk=0,this.look=new ft(0,.8,0),this.dd=.5,this.pp=.4,this.yy=0,this.focus=null,this.dawn=0,this.red=0,this.dark=0,this.w=new ft,this.hit=0,this.danger=0}async boot(t){Xd(),await as("core"),t?.(1),this.fx=new Cl(this.scene),this.dust=new Pl(this.scene,Ol),this.shaft=new Il(this.scene,Ol),this.beam=new Ll(this.scene),this.mq=new xr(this.scene)}async set(t){let e=sn[t],i=await Ul.make(this.scene,t);this.clear(),this.giant=i,i.base.set(0,da[e.room].top,0),this.room?.key===e.room?this.room.tidy():(this.room?.dispose(),this.room=new Fl(this.scene,e.room)),this.top=da[e.room].top,this.who=t,this.futon=new Rl(this.scene,e.futon[0],e.futon[1]);let s=this.futon;s.home={x:0,y:this.top+.52,z:.52},s.bed.y=this.top,s.bed.x=.78,s.bed.z0=-1.35,s.bed.z1=1.45,s.keep=.02,s.reset(this.top+.62);let r=(this.lay||={})[t],a=r?24:80;for(let o=0;o<a;o++)i.step(r?1/20:1/60,null),s.caps=i.caps,s.keep=o>50?.0022:.02,r||s.sub(1/60,o/60,9.8);s.keep=.0022,r?(s.P.set(r[0]),s.O.set(r[1]),s.sub(1/60,1.4,9.8)):this.lay[t]=[s.P.slice(),s.O.slice()],s.draw(),this.fx.clear();for(let o=0;o<8;o++)Ct.uBite.value[o].set(0,-9,0,0);Ct.uHand.value.w=0,Ct.uSpot.value.w=0,this.bi=0,this.dawn=this.red=this.dark=0}clear(){if(this.giant){this.giant.dispose(),this.scene.remove(this.futon.m),Bi(this.futon.m),this.futon.g.dispose();for(let t of this.extras||[])t.dispose?.();this.extras=[]}}size(t,e,i){this.W=t,this.H=e;let s=Math.min(i,this.pr||(this.q>=1?2:this.q>.5?1.5:1.1));this.dpr=s,this.r.setSize(Math.round(t*s),Math.round(e*s),!1),this.post.samples=this.q>.5?4:0,this.post.resize(Math.round(t*s),Math.round(e*s)),this.cam.aspect=t/e}shake(t){this.shk=Math.min(1.3,Math.max(this.shk,t))}bite(t,e=.03){let i=Ct.uBite.value[this.bi++%8];return i.set(t.x,t.y,t.z,.001),i.want=e,i}ground(t,e,i=.03){let s=0;Math.abs(t)<.84&&e>-1.42&&e<1.52&&(s=this.top);let r=(c,h,d,u)=>{let f=Math.hypot(t-c,e-h);f<d+.1&&(s=Math.max(s,u*(f<d?1:1-(f-d)/.1)))};for(let c of this.room.obs)r(c[0],c[1],c[2],c[3]);Math.abs(t)<.62&&e>-1.35&&e<-.72&&(s=Math.max(s,this.top+.2));for(let c of this.giant.caps){let[h,d,u,f,m,y,g]=c,x=g+i,_=f-h,b=y-u,v=ct(((t-h)*_+(e-u)*b)/(_*_+b*b+1e-9),0,1),M=(t-h-_*v)**2+(e-u-b*v)**2;M<x*x&&(s=Math.max(s,d+(m-d)*v+Math.sqrt(x*x-M)*(g/x)))}let a=this.futon,[o,l]=a.nearXZ(t,e);return l<.1&&(s=Math.max(s,a.P[o*3+1]+.03)),s}frame(t){let e=this.cam,i=this.focus,s=this.W/this.H,r=i?.k??5,a=i?Wn.set(i.x,i.y,i.z):Wn.set(0,.8,0);this.look.lerp(a,1-Math.exp(-t*r)),this.dd=Ht(this.dd,i?.d??.5,r*.8,t),this.pp=Ht(this.pp,i?.pitch??.4,r*.7,t),this.yy=Ht(this.yy,i?.yaw??0,r*.6,t);let o=(i?.fov??60)*(s>.8?.8:1);this.fv=Ht(this.fv??o,o,6,t),e.fov=this.fv;let l=this.yy,c=this.pp;e.position.set(this.look.x+Math.sin(l)*Math.cos(c)*this.dd,this.look.y+Math.sin(c)*this.dd,this.look.z+Math.cos(l)*Math.cos(c)*this.dd),this.shk=Math.max(0,this.shk-t*(1.6+this.shk));let h=this.shk*this.shk*(this.reduce?.2:1)*.05,d=this.t*37;e.position.x+=Math.sin(d)*h,e.position.y+=Math.sin(d*1.27+1)*h,e.position.x=ct(e.position.x,-Vi+.06,Vi-.06),e.position.z=ct(e.position.z,Ue+.05,rn-.05),e.position.y=ct(e.position.y,.03,3.3),e.up.set(Math.sin(d*.9)*h*3,1,0),e.lookAt(this.look.x,this.look.y+(i?.up??0),this.look.z),e.updateProjectionMatrix(),e.updateMatrixWorld(),Ct.uCam.value.copy(e.position),Ct.uFoc.value.set(this.dd*(i?.near??.92),this.dd*.55,(i?.blur??1)*(this.q>.5?1:.8),0)}light(t){let e=this.dawn,i=this.red,s=1-this.dark*.55;Ct.uSun.value.set(Kt(1.75,5.2,e),Kt(2.35,2.7,e),Kt(3.6,1.25,e)),i>.01&&Ct.uSun.value.lerp(Wn.set(4.6,.75,.55),i*.85),Ct.uSun.value.multiplyScalar(s),Ct.uSky.value.set(Kt(.17,.52,e),Kt(.235,.44,e),Kt(.43,.52,e)),i>.01&&Ct.uSky.value.lerp(Wn.set(.36,.13,.2),i*.7),Ct.uSky.value.multiplyScalar(Kt(1,.6,this.dark)),Ct.uGnd.value.set(Kt(.12,.36,e),Kt(.1,.22,e),Kt(.17,.2,e)),Ct.uFogC.value.set(Kt(.045,.4,e),Kt(.075,.26,e),Kt(.16,.24,e)),this.shaft.k.value=Kt(.036,.06,e)*s}step(t){this.t+=t,Ct.uT.value=this.t;let{giant:e,futon:i,room:s}=this;this.light(t),e.step(t,this.eyeOn||null),i.caps=e.caps,i.step(t,this.t,9.8),s.step(t,this.t,this.dawn,this.red);for(let a of Ct.uBite.value)a.want&&(a.w=Ht(a.w,a.want,1.6,t));let r=this.cam.position;s.wind(r.x,r.y,r.z-.5,this.w),this.dust.step(t,this.w),this.beam.step(),this.fx.step(t,(a,o,l)=>s.wind(a,o,l,Wn)),this.frame(t)}render(t=null){this.sun.render(this.scene);let e=t||this.cam;Ct.uCam.value.copy(e.position),this.post.render(this.scene,e)}project(t){return Wn.copy(t).project(this.cam),[(Wn.x*.5+.5)*this.W,(-Wn.y*.5+.5)*this.H,Wn.z]}};var Bl=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(i=>this.buf[i]&&this.buf[i].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.35*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,i=this.cut.gain;i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.02),i.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=(o=1,l)=>{let c=e.createGain();return c.gain.value=o,l&&c.connect(l),c};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=i(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=i(1,this.glue);this.duck=i(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=i(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=i(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,c,h,d]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let u=e.createConvolver();u.buffer=this.ir(l,c,h,d);let f=i(o==="bar"?.8:.95,this.glue);u.connect(f),this.rev[o]=u}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=i(.34),r=i(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,i,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let c=o.getChannelData(l),h=0,d=i*r.sampleRate|0;for(let u=d;u<a;u++){let f=(u-d)/(a-d),m=Kt(s,.12,f);h+=(Math.random()*2-1-h)*m,c[u]=h*Math.pow(1-f,e)}for(let u=0;u<9;u++){let f=d+((.002+Math.random()*.045)*r.sampleRate|0);c[f]+=(Math.random()<.5?-1:1)*(.7-u*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let i in this.bus)this.bus[i].gain.setTargetAtTime(this.vol[i]**2*{music:1.35,sfx:1.1,voice:1.6}[i],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let i=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(i,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),i=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<i;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<i;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let i=await this.fetchBuf(e);i.org=this.origin(i),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(i=>{i.org??=this.origin(i)})))}freeMusic(t){for(let[e,i]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of i.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let i=this.bags[t];(!i||!i.length)&&(i=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),i.length>1&&i[i.length-1]===this.lastPlay[t+"#"]&&i.unshift(i.pop()));let s=i.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:i=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:c=0,bus:h="sfx",gap:d=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let u=this.ctx,f=Math.max(u.currentTime,c);if(d&&f-(this.lastPlay[t]??-9)<d)return null;let m=this.pick(t);if(!m)return null;this.lastPlay[t]=f,this.log?.push([f,t]);let y=this.buf.sfx,g=u.createBufferSource();g.buffer=y,g.playbackRate.value=s*(1+(Math.random()*2-1)*r);let x=u.createGain();x.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let _=u.createStereoPanner();_.pan.value=ct(i,-1,1),g.connect(x),x.connect(_),_.connect(this.bus[h]);for(let[b,v]of[["bar",a],["hall",o]])if(v){let M=u.createGain();M.gain.value=v,_.connect(M),M.connect(this.rev[b]),g.addEventListener("ended",()=>M.disconnect())}if(l){let b=u.createGain();b.gain.value=l,_.connect(b),b.connect(this.dly),g.addEventListener("ended",()=>b.disconnect())}return g.start(f,y.org+m[0],m[1]),g.onended=()=>{_.disconnect()},g}note(t,e,i={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...i,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,i=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let c=r.createBufferSource();c.buffer=this.buf.sfx,c.loop=!0,c.loopStart=this.buf.sfx.org+l[0],c.loopEnd=c.loopStart+l[1];let h=r.createGain();h.gain.value=0;let d=r.createStereoPanner();c.connect(h),h.connect(d),d.connect(this.bus.sfx);let u=r.createGain();u.gain.value=.12,d.connect(u),u.connect(this.rev.bar),c.start(0,c.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:c,g:h,p:d,x:u,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(i,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},i=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(s=>i.add(s));for(let s in this.buf)i.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let i=this.bags["v"+t];return i?.length||(i=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[i[i.length-1]][1]}say(t,{prio:e=1,chance:i=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0,i:c=-1}={}){if(!this.ready||Math.random()>i)return!1;let h=this.meta.voice[t];if(!h||!this.buf["voice"+(h[0][3]||"")])return!1;let d=this.ctx,u=d.currentTime+l;if(this.vcur&&this.vcur.end>u&&this.vcur.prio>=e||u-(this.lastPlay["v"+t]??-99)<s)return!1;let f=this.bags["v"+t];f?.length||(f=this.bags["v"+t]=h.map((M,S)=>S).sort(()=>Math.random()-.5));let m=h[c>=0?c:f.pop()];this.lastPlay["v"+t]=u,this.vcur&&this.vcur.end>u&&this.vcur.g.gain.setTargetAtTime(0,u,.03);let y=d.createBufferSource(),g=this.buf["voice"+(m[3]||"")];y.buffer=g,y.playbackRate.value=o;let x=d.createGain(),_=d.createStereoPanner();_.pan.value=r,y.connect(x),x.connect(_),_.connect(this.bus.voice);let b=d.createGain();b.gain.value=a||.07,_.connect(b),b.connect(a?this.rev.hall:this.rev.bar),y.start(u,g.org+m[0],m[1]),y.onended=()=>{_.disconnect(),b.disconnect()};let v=m[1]/o;return this.vcur={end:u+v,prio:e,g:x},this.duckBy(.62,v,u),this.log?.push([u,"v:"+t]),this.onSay?.(m[2],v+l,t),!0}duckBy(t,e,i=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(i),s.setTargetAtTime(t,i,.03),s.setTargetAtTime(1,i+e,.18)}startPart(t,e,i={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,l=[];for(let c of s.files){let h=this.buf[c];if(!h)continue;let d=c.split("_").pop(),u=this.ctx.createBufferSource(),f=this.ctx.createGain();u.buffer=h,u.loop=i.loop!==!1,u.loopStart=h.org+r.t,u.loopEnd=u.loopStart+o,f.gain.setValueAtTime(0,Math.max(0,e-.004)),f.gain.linearRampToValueAtTime(1,e+(i.fade??.004)),u.connect(f),f.connect(this.stem[d]||this.stem.full);let m=i.offset||0;u.start(e,u.loopStart+m),l.push([u,f]),this.live.add(l[l.length-1]);let y=l[l.length-1];u.addEventListener("ended",()=>{this.live.delete(y),f.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(i.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[i,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),i.stop(t+e+.02);this.cur=null}}playSong(t,e="A",i={}){if(!this.running)return;let s=this.ctx,r=i.at||s.currentTime+(i.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,i.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,i),this.state=t,i.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(i.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,i]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(i,t);this.inPinch=!1}nextBar(t=0,e=1){let i=this.ctx,s=this.cur;if(!s)return i.currentTime+t;let r=s.bar*e,a=i.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,i=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-i.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:i=0,pinch:s=!1,teeter:r=!1,open:a=1}={}){if(!this.ready||!this.cur)return;let o=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let l=ct(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*i,o,.1),this.stem.bass.gain.setTargetAtTime(1,o,.2),this.stem.other.gain.setTargetAtTime(Kt(.66,1,Math.max(l,i*.5)),o,.25),this.olp.frequency.setTargetAtTime(Kt(1700,19e3,Math.pow(Math.max(l,i*.45),1.4)),o,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,o,.15)}this.lp.frequency.setTargetAtTime(r?420:3200*Math.pow(6.25,a),o,.12),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,o,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,o,.15),s?this.startPinch():this.pin&&(this.pin.stop(o+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],i=this.ctx.createBufferSource();i.buffer=this.buf.sfx,i.loop=!0,i.loopStart=this.buf.sfx.org+t[0],i.loopEnd=i.loopStart+t[1],i.playbackRate.value=e.bpm/150,i.connect(this.stem.pinch),i.start(this.nextBar(0,.25),i.loopStart),this.pin?.stop?.(),this.pin=i}tapeStop(t=.55){let e=this.cur,i=this.ctx.currentTime;this.pin&&(this.pin.stop(i),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(i+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(i),this.cut.gain.setTargetAtTime(1,i,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(i),s.playbackRate.setValueAtTime(1,i),s.playbackRate.exponentialRampToValueAtTime(.08,i+t),r.gain.cancelScheduledValues(i),r.gain.setValueAtTime(1,i+t*.5),r.gain.linearRampToValueAtTime(0,i+t),s.stop(i+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(i),this.lp.frequency.setValueAtTime(12e3,i),this.lp.frequency.exponentialRampToValueAtTime(500,i+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var of={jun:{T:1.05,r:.135,gap:[5.2,3.2],roll:[15,22],poses:["supine","star","belly"],wake:1.25,veins:3,quota:450,sp:[15,20],calm:1.15},neda:{T:.95,r:.14,gap:[5,3],roll:[6.5,9.5],poses:["star","side","hero","side2","supine","belly","run"],wake:1.15,veins:3,quota:700,sp:[9,13],calm:1},yama:{T:1.1,r:.185,gap:[5,3],roll:[17,24],poses:["supine","star","belly"],wake:1.2,veins:4,quota:1e3,sp:[8,11],stock:1.7,calm:1},haya:{T:.74,r:.125,gap:[4.2,2.4],roll:[12,17],poses:["run","hero","supine","attn"],wake:.9,veins:3,quota:1e3,sp:[9,12],calm:1,combo:2},bou:{T:.9,r:.14,gap:[4.6,2.8],roll:[20,28],poses:["pray","attn","supine"],wake:1,veins:3,quota:950,sp:[10,13],calm:1.1,beat:1},gen:{T:.72,r:.072,gap:[4.8,3],roll:[16,24],poses:["attn","belly","supine"],wake:.8,veins:3,quota:900,sp:[14,19],calm:.95,lead:1,tool:"tool_hashi"},haka:{T:.82,r:.15,gap:[4.2,2.6],roll:[14,20],poses:["supine","belly","star"],wake:.95,veins:3,quota:1050,sp:[6,9],calm:.9,tool:"tool_racket"},robo:{T:.78,r:.165,gap:[3.8,2.3],roll:[18,26],poses:["attn","supine","star"],wake:.9,veins:4,quota:1400,sp:[6.5,9],calm:.85}},Bb=new ft,lf={jun(n){n.phone=3.4,n.emit("phone"),n.room.x=[{p:new ft(-.55,n.w.top+.3,-.25),c:new ft(1.1,1.7,2.8),k:.75,tag:"phone",on:1,get m(){return null}}],n.after(3.4,()=>{n.room.x=[]})},neda(n){n.kick(),Math.random()<.5&&n.after(.8,()=>n.kick())},yama(n){n.gust={t:0,l:5.2},n.emit("gust")},haya(n){if(n.alert<.15&&!n.near)return n.kick();for(let t=0;t<3;t++)n.after(t*.52,()=>n.slap({T:.7,r:.115,hand:t%2,force:1}));n.emit("combo3")},bou(n){n.emit("beat",0);for(let t=1;t<3;t++)n.after(t*.5,()=>n.emit("beat",t));n.after(1.5,()=>{n.emit("katsu"),n.wave={p:n.giant.mouth.clone(),r:.1,v:1.25,hit:0},n.giant.feel({wide:1,squeeze:.6},.7,!0),n.w.shake(.5)})},gen(n){n.emit("still"),n.hush=1,n.after(1,()=>{for(let t=0;t<2;t++)n.after(t*.44,()=>n.slap({T:.56,r:.066,force:1,lead:.75}))})},haka(n){if(n.R()<.5){let e=n.mq.p,i=n.R()*6.28;n.cloud.push({x:ct(e.x+Math.cos(i)*.12,-1,1),y:e.y,z:ct(e.z+Math.sin(i)*.12,-1,1.2),r:.06,R:.3,t:0,l:6.5,warn:.9}),n.emit("spray")}else n.zap={t:0,l:6},n.emit("zapOn")},robo(n){n.R()<.55&&n.alert>.2?n.rocket():(n.scan={t:0,l:5.6,a:n.R()*6},n.emit("scan"))}};var ci={spd:{n:"\u9AD8\u901F\u306F\u3070\u305F\u304D",r:0,m:4,d:"\u98DB\u3076\u901F\u3055 +15%",f:n=>{n.spd*=1.15}},hush:{n:"\u3057\u306E\u3073\u7FBD",r:0,m:4,d:"\u7FBD\u97F3 \u221222%",f:n=>{n.noise*=.78}},suck:{n:"\u6975\u592A\u30B9\u30C8\u30ED\u30FC",r:0,m:4,d:"\u5438\u8840\u306E\u901F\u3055 +22%",f:n=>{n.suck*=1.22}},cap:{n:"\u306E\u3073\u308B\u8179",r:0,m:4,d:"\u306F\u3089\u306E\u5BB9\u91CF +25%",f:n=>{n.cap*=1.25}},lite:{n:"\u8EFD\u3044\u80C3\u3076\u304F\u308D",r:0,m:3,d:"\u6E80\u8179\u3067\u3082\u91CD\u304F\u306A\u308A\u306B\u304F\u3044",f:n=>{n.weigh*=.72}},numb:{n:"\u3057\u3073\u308C\u553E\u6DB2",r:0,m:3,d:"\u5438\u3063\u3066\u3082\u3001\u304B\u3086\u304F\u306A\u308A\u306B\u304F\u3044",f:n=>{n.itch*=.78}},leap:{n:"\u30D0\u30CD\u306E\u811A",r:0,m:2,d:"\u7DCA\u6025\u96E2\u8131\u306E\u52E2\u3044 +25%",f:n=>{n.leap*=1.25}},grip:{n:"\u3069\u3063\u3057\u308A\u91CD\u5FC3",r:0,m:2,d:"\u98A8\u306B\u6D41\u3055\u308C\u306B\u304F\u3044",f:n=>{n.wind*=.5}},eye:{n:"\u8907\u773C\u30B9\u30ED\u30FC",r:1,m:2,d:"\u624B\u304C\u305B\u307E\u308B\u3068\u3001\u6642\u9593\u304C\u3086\u3063\u304F\u308A\u306B\u306A\u308B",f:n=>{n.slow+=.22}},vein:{n:"\u8840\u7BA1\u306E\u5730\u56F3",r:1,m:2,d:"\u592A\u3044\u8840\u7BA1\u304C1\u3064\u5897\u3048\u3001\u91CF\u3082\u591A\u3044",f:n=>{n.veins+=1,n.stock*=1.2}},twin:{n:"\u3075\u305F\u3054\u306E\u305F\u307E\u3054",r:1,m:2,d:"\u305F\u307E\u3054\u306E\u6570 +25%",f:n=>{n.egg*=1.25}},thrill:{n:"\u5371\u967A\u4E2D\u6BD2",r:1,m:2,d:"\u30AE\u30EA\u30AE\u30EA\u56DE\u907F\u306E\u500D\u7387 +0.5",f:n=>{n.thrill+=.5}},heal:{n:"\u811A\u304C\u3001\u751F\u3048\u305F",r:1,m:9,d:"\u811A\u304C2\u672C\u3082\u3069\u308B",f:()=>{},now:"heal",need:n=>n.legs<n.s.legs},deep:{n:"\u5E03\u56E3\u306E\u4F4F\u4EBA",r:1,m:2,d:"\u5E03\u56E3\u306B\u9577\u304F\u3072\u305D\u3081\u3066\u3001\u8B66\u6212\u3082\u65E9\u304F\u4E0B\u304C\u308B",f:n=>{n.hide*=1.5,n.calm*=1.4}},shell:{n:"\u3054\u5148\u7956\u306E\u5B88\u308A",r:1,m:2,d:"\u4E00\u6669\u306B\u4E00\u5EA6\u3001\u5E73\u624B\u3092\u3059\u308A\u629C\u3051\u308B",f:n=>{n.shield+=1}},drip:{n:"\u7A7A\u4E2D\u7523\u5375",r:1,m:2,d:"\u98DB\u3073\u306A\u304C\u3089\u3001\u5C11\u3057\u305A\u3064\u5F97\u70B9\u304C\u78BA\u5B9A",f:n=>{n.drip+=.045}},moon:{n:"\u6708\u306E\u5B50",r:1,m:1,d:"\u6708\u660E\u304B\u308A\u306E\u4E2D\u3067\u306F\u3001\u901F\u304F\u3066\u9759\u304B",f:n=>{n.moon=1}},last:{n:"\u80CC\u6C34\u306E\u4E00\u5339",r:2,m:1,d:"\u811A\u304C2\u672C\u3060\u3051\u306E\u3068\u304D\u3001\u305F\u307E\u30542\u500D",f:n=>{n.last=1}},ghost:{n:"\u5206\u8EAB\u306E\u8853",r:2,m:1,d:"\u96E2\u8131\u3059\u308B\u3068\u5206\u8EAB\u304C\u6B8B\u308A\u3001\u624B\u3092\u3060\u307E\u3059",f:n=>{n.decoy=1}},gold:{n:"\u91D1\u306E\u91DD",r:2,m:1,d:"\u592A\u3044\u8840\u7BA1\u304B\u3089\u5438\u3046\u91CF\u304C2\u500D",f:n=>{n.gold=2}},time:{n:"\u7D42\u308F\u3089\u306A\u3044\u590F",r:2,m:1,d:"\u591C\u304C12\u79D2\u9577\u304F\u306A\u308B",f:n=>{n.night+=12}}},Ph=()=>({spd:1,noise:1,suck:1,cap:30,weigh:1,itch:1,leap:1,wind:1,slow:0,veins:0,stock:1,egg:1,thrill:0,hide:1,calm:1,shield:0,drip:0,moon:0,last:0,decoy:0,gold:1,night:0,legs:3}),vr=[{k:"spd",n:"\u98DB\u884C\u901F\u5EA6",d:1.06},{k:"noise",n:"\u9759\u97F3\u6027",d:.92},{k:"suck",n:"\u5438\u8840\u901F\u5EA6",d:1.08},{k:"cap",n:"\u6700\u5927\u5BB9\u91CF",d:1.1}],yr=[600,1500,3500,7e3,13e3],Si={ie:{n:"\u30A2\u30AB\u30A4\u30A8\u30AB",d:"\u304F\u305B\u306E\u306A\u3044\u3001\u3075\u3064\u3046\u306E\u868A",need:null,tint:null,f:()=>{}},shima:{n:"\u30D2\u30C8\u30B9\u30B8\u30B7\u30DE\u30AB",d:"\u901F\u3044\u3002\u3067\u3082\u3001\u3046\u308B\u3055\u3044",need:["neda","\u4F1A\u793E\u54E1\u306E\u591C\u3092\u3053\u3048\u308B"],tint:[.42,.46,.56,.75],f:n=>{n.spd*=1.2,n.noise*=1.3}},oo:{n:"\u30C8\u30EF\u30C0\u30AA\u30AA\u30AB",d:"\u304A\u304A\u3050\u3044\u3002\u811A\u306F\u9045\u3044",need:["yama","\u529B\u58EB\u306E\u591C\u3092\u3053\u3048\u308B"],tint:[.18,.62,.72,.72],f:n=>{n.cap*=1.45,n.spd*=.88}},yurei:{n:"\u30E6\u30A6\u30EC\u30A4\u30AB",d:"\u3068\u3066\u3082\u9759\u304B\u3002\u811A\u306F4\u672C",need:["gen","\u9054\u4EBA\u306E\u591C\u3092\u3053\u3048\u308B"],tint:[1.5,1.65,1.9,.8],f:n=>{n.noise*=.55,n.itch*=.85,n.legs=2}},meka:{n:"\u30E1\u30AB\u30E2\u30B9\u30AD\u30FC\u30C8",d:"\u96E2\u8131\u304C\u901F\u304F\u3001\u5B88\u308A1\u3064\u3002\u9759\u304B\u3067\u306F\u306A\u3044",need:["robo","\u30ED\u30DC\u30C3\u30C8\u306E\u591C\u3092\u3053\u3048\u308B"],tint:[1.5,1.02,.25,.8],f:n=>{n.leap*=1.35,n.shield+=1,n.noise*=1.2}}};function cf(n,t,e=3){let i=Object.keys(ci).filter(a=>(n.up[a]||0)<ci[a].m&&(!ci[a].need||ci[a].need(n))),s=a=>[10,4.6,1.5][ci[a].r]*(a==="heal"?2.2:1),r=[];for(;r.length<e&&i.length;){let a=t.weighted(i.map(o=>[o,s(o)]));r.push(a),i.splice(i.indexOf(a),1)}return r}var zl=new ft(0,1,0),Ds=new ft,hf=new ft,uf=new ft,Ie=Math.hypot,Uv=60,Hl=class{constructor(t,e){this.w=t,this.emit0=e,this.on=!1,this.mode="title",this.s=Ph(),this.up={},this.q=[],this.stick={on:0,ox:0,oy:0,x:0,y:0,vx:0,vy:0,still:0,t:0},this.p=new ft(.5,1.2,.9),this.v=new ft,this.n=new ft(0,1,0),this.mq={p:this.p},this.R=Is(1),this.ts=1,this.st="fly",this.legs=3,this.belly=0,this.alert=0,this.cloud=[],this.atk=[],this.t=0,this.clock=0,this.veins=[],this.mult=1,this.decoys=[],this.stats={}}emit(t,e){this.emit0(t,e)}get giant(){return this.w.giant}get room(){return this.w.room}get load(){return this.belly/this.s.cap}after(t,e){this.q.push([this.clock+t,e,this.nid])}begin({seed:t=Math.random()*1e9,kind:e="ie",genes:i={},from:s=0,order:r=Di,daily:a=null}){this.R=Is(t),this.seed=t,this.kind=e,this.genes=i,this.order=r,this.daily=a,this.up={},this.eggs=0,this.i=s,this.from=s,this.stat(),this.legs=this.s.legs,this.stats={dodge:0,perf:0,max:0,bites:0,slaps:0,wakes:0,blood:0,maxBelly:0,maxMult:1,over:0,hides:0,hits:0,killer:null,by:null,area:{},rares:[],ear:0,t:0,near:9},this.dead=0}stat(){let t=Ph();for(let e of vr)for(let i=0;i<(this.genes[e.k]||0);i++)t[e.k]*=e.d;Si[this.kind].f(t);for(let e in this.up)for(let i=0;i<this.up[e];i++)ci[e].f(t);this.s=t}take(t){this.up[t]=(this.up[t]||0)+1,this.stat(),ci[t].now==="heal"&&(this.legs=Math.min(this.s.legs,this.legs+1))}cards(){return cf(this,this.R)}get who(){return this.order?this.order[this.i%this.order.length]:"jun"}get lap(){return Math.floor(this.i/this.order.length)}night(){this.nid=(this.nid||0)+1,this.q=[];let t=this.f={...of[this.who]},e=this.lap;t.T*=.9**e,t.gap=t.gap.map(s=>s*.85**e),t.quota=Math.round(t.quota*(1+e*1.6)/10)*10,this.len=Uv+this.s.night,this.clock=0,this.got=0,this.belly=0,this.mult=1,this.alert=.04,this.awake=0,this.unseen=0,this.quota=t.quota,this.met=0,this.leave=0,this.atk=[],this.cloud=[],this.decoys=[],this.gust=this.wave=this.scan=this.zap=null,this.phone=0,this.hush=0,this.inv=0,this.shield=this.s.shield,this.tS=6,this.tR=Kt(...t.roll,this.R()),this.tP=Kt(...t.sp,this.R())*.8,this.rare=null,this.st="in",this.stT=0,this.over=0,this.ts=1,this.slowT=0,this.stun=0,this.hidT=0,this.earT=0,this.sealT=0,this.greed=0,this.on=!0,this.mode="play";let i=this.room.nest;this.p.set(i.x-.05,i.y+.24,i.z+.02),this.gy=void 0,this.cq=void 0,this.v.set(0,0,0),this.giant.awake=0,this.giant.alert=0,this.giant.setPose(t.poses[0]);for(let s of this.giant.arm)s.w=0,s.tool&&(Bi(s.tool),this.w.scene.remove(s.tool),s.tool=null);if(t.tool)for(let s of this.giant.arm)s.tool=en(t.tool),s.toolY=t.tool==="tool_hashi"?-.012:-.022,s.toolX=t.tool==="tool_hashi"?.1:.05,s.toolS=t.tool==="tool_hashi"?1:.85,this.w.scene.add(s.tool),_i(s.tool),s.tool.visible=!1;if(this.who==="haka"){let s=this.w.room.extra("zapper",-.98,0,-.25,0,1.35);this.zapM=s,this.zapP=new ft(-.98,.42,-.25),s.o.uEm.value=.12,this.room.obs.push([-.98,-.25,.17,.86])}this.veins=[],this.fill(!0),this.i>0&&this.R()<.34&&this.after(Kt(9,26,this.R()),()=>this.doRare(this.R.pick(["red","cat","blackout","ghost","star"]))),this.emit("night",{who:this.who,i:this.i})}doRare(t){if(!(!this.on||this.rare)){if(t==="blackout"&&!this.room.fan&&this.who!=="robo"&&(t="red"),this.rare=t,this.stats.rares.push(t),this.emit("rare",t),t==="red"&&(this.redT=18),t==="blackout"){this.w.darkW=1,this.room.fan&&(this.room.fan.on=0);for(let e of this.room.lamps)e.on=0;this.dark=14}if(t==="ghost"&&(this.shield++,this.ghosts=9),t==="star"&&(this.mult=Math.min(9,this.mult+1.5)),t==="cat"){this.cat={t:0,l:13,o:en("cat",{RIG:1}),x:this.p.x>0?-1:1,nx:2.6};let e=this.cat.o,i=e.model;if(i.rig)for(let s in i.rig){let r=i.rig[s];e.o.uRp.value[+s].set(r[0],r[1],r[2],r[6]),e.o.uRa.value[+s].set(r[3],r[4],r[5],r[7])}e.o.aA.value.set(0,.5,2,0),e.scale.setScalar(1.3),this.w.scene.add(e),_i(e)}}}covered(t,e,i){let s=this.w.futon,[r,a]=s.nearXZ(t,i);return a<.055&&s.P[r*3+1]>e-.02}okSpot(t,e,i,s){return this.giant.SN[t*3+1]>.05&&!this.covered(e,i,s)&&i>this.w.top-.02}open(t){let e=this.clock||0;(!this.dp0||Math.abs(e-this.dpT)>.2)&&(this.dpT=e,this.dp0=[[this.giant.shell(),3,.001],[this.w.futon.P,3,.0025]]);let i=ct(t.x*.36,-.55,.55),s=9;for(let r of[.5,.8,1.1])for(let a of[0,.5,-.5])if(s=Math.min(s,this.blocked(t,i+a,r,.5,this.dp0)),s<.01)return 1;return s<.02?1:0}fill(t){let e=this.giant.S,i=Math.min(6,this.f.veins+this.s.veins),s=this.veins.filter(o=>!o.dead),r=0,a={cheek:1.4,brow:1,nose:.8,ear:.8,neck:1.5,belly:1.6,arm:1.6,hand:1,thigh:1.6,shin:1.1,foot:.7,sole:.5};for(;s.length<i&&r++<260;){let o=Math.floor(this.R()*e.length),l=this.giant.SP,c=l[o*3],h=l[o*3+1],d=l[o*3+2];if(this.R()>a[e[o].a]/1.6||!this.okSpot(o,c,h,d)||!this.open(uf.set(c,h,d))||s.some(f=>{let m=f.i*3;return Ie(l[m]-c,l[m+1]-h,l[m+2]-d)<.28||e[f.i].a===e[o].a&&this.R()<.7}))continue;let u={i:o,a:e[o].a,st:26*this.s.stock*(this.f.stock||1),m:26*this.s.stock*(this.f.stock||1),k:0,r:.085,dead:0};s.push(u)}this.veins=s}veinStep(t){let e=0,i=this.giant.SP;for(let s of this.veins){let r=s.i*3;s.p||=new ft,s.p.set(i[r],i[r+1],i[r+2]),s.st<=0&&(s.dead=1),s.cv=this.covered(s.p.x,s.p.y,s.p.z)||this.giant.SN[r+1]<-.05?(s.cv||0)+t:0,(s.ot=(s.ot||.8*Math.random())-t)<0&&(s.ot=1,s.shut=this.open(s.p)?0:(s.shut||0)+1),(s.cv>1.2||s.shut>1&&this.st!=="suck")&&(s.dead=1),s.k=Ht(s.k,s.dead?0:.35+.65*s.st/s.m,4,t),s.dead&&e++}e&&(this.vT=(this.vT||0)+t)>2.2&&(this.vT=0,this.fill());for(let s=0;s<6;s++){let r=this.veins[s],a=Ct.uVein.value[s];r?.p?(a.set(r.p.x,r.p.y,r.p.z,r.r*(.55+.45*r.st/r.m)),Ct.uVK.value[s]=r.k*(this.st==="suck"?1.15:.95)):Ct.uVK.value[s]=0}}down(t,e){let i=this.stick;Object.assign(i,{on:1,ox:t,oy:e,px:t,py:e,x:0,y:0,still:0,t:0,far:0})}move(t,e){let i=this.stick;if(!i.on)return;let s=58,r=t-i.ox,a=e-i.oy,o=Ie(r,a);if(Ie(t-i.px,e-i.py)>2.2&&(i.still=0),i.px=t,i.py=e,i.far=Math.max(i.far,o),o>s*1.15){let l=(o-s*1.15)/o;i.ox+=r*l,i.oy+=a*l}i.x=ct((t-i.ox)/s,-1,1),i.y=ct((e-i.oy)/s,-1,1),(this.st==="suck"||this.st==="hide"||this.st==="land")&&o>40&&this.escape()}upp(){let t=this.stick;t.on&&(t.on=0,(this.st==="suck"||this.st==="land"||this.st==="hide")&&this.escape(),t.x=t.y=0)}aim(){let t=this.p,e=this.giant.SP;return this.giant.nearest(t.x,t.y-.06,t.z,.2,(s,r,a)=>!this.covered(s,r,a)&&r>this.w.top-.05,(s,r,a)=>{for(let o of this.veins)if(o.p&&!o.dead){let l=Ie(o.p.x-s,o.p.y-r,o.p.z-a);if(l<o.r)return .1*(1-l/o.r)+.03}return 0})}grab(){let t=this.aim(),e=this.stick;if(t>=0){e.ox=e.px,e.oy=e.py,this.at=t,this.st="land",this.stT=0,this.from=this.p.clone(),this.emit("land");return}let i=this.w.futon,[s,r]=i.nearXZ(this.p.x,this.p.z),a=i.P[s*3+1];r<.09&&this.p.y-a<.3&&this.hidC<=0&&(e.ox=e.px,e.oy=e.py,this.st="hide",this.stT=0,this.hk=s,this.hidT=0,this.stats.hides++,this.emit("hide"))}escape(t){let e=this.stick,i=this.st,s=Math.cos(this.w.yy),r=Math.sin(this.w.yy),a=Ds.set(e.x*s+e.y*r,0,e.y*s-e.x*r),o=a.length();if(o<.3){a.set(this.n.x*.6,0,this.n.z*.6+.75);for(let h of this.atk)h.p&&h.hand!==void 0&&(a.x+=ct((this.p.x-h.p.x)*6,-.6,.6)||.3);o=a.length()}a.divideScalar(o);let l=this.weight,c=1.75*this.s.leap*(1-.34*l)*this.s.spd**.5;this.v.set(a.x*c,.55+.5*this.n.y,a.z*c),this.st="esc",this.stT=0,this.hidC=.5,i==="suck"&&this.bitten(),this.s.decoy&&i!=="hide"&&!t&&this.decoys.push({p:this.p.clone(),t:0,l:1.6}),this.emit("esc",{was:i})}bitten(){if(this.drank>2){let t=ct(.012+this.drank*.0011,.014,.042);this.w.bite(this.p2,t),this.stats.bites++,this.stats.area[this.area]=(this.stats.area[this.area]||0)+1}this.drank=0}get weight(){return ct(this.load,0,1.35)*this.s.weigh}get moonlit(){let t=Ct.uSD.value,e=this.p,i=(e.z+2.6)/-t.z,s=e.x+t.x*i,r=e.y+t.y*i;return Math.abs(s-1.12)<.86&&Math.abs(r-1.92)<.82}step(t){if(!this.on)return;this.slowT=Math.max(0,this.slowT-t);let e=this.slowT>0?.26:this.near&&this.s.slow?1-this.s.slow:1;this.ts=Ht(this.ts,e,e<this.ts?40:9,t);let i=Math.min(.05,t*this.ts);if(this.dt=i,this.mode!=="play")return this.idle(i),i;this.clock+=i,this.t+=i,this.stats.t+=i;for(let r=0;r<this.q.length;r++)if(this.q[r][0]<=this.clock){let[,a,o]=this.q.splice(r--,1)[0];o===this.nid&&this.on&&this.mode==="play"&&a()}let s=this.stick;return s.on&&(s.t+=t,s.still+=t),this.hidC=Math.max(0,(this.hidC||0)-i),this.inv=Math.max(0,this.inv-i),this.stun=Math.max(0,this.stun-i),this.fly(i),this.veinStep(i),this.mind(i),this.strikes(i),this.hazards(i),this.nestStep(i),this.camera(i),this.mode==="play"&&this.clock>=this.len&&this.dawn(),i}fly(t){let e=this.stick,i=this.p,s=this.v,r=this.w;this.stT+=t;let a=this.weight,o=this.s.moon&&this.moonlit?1.25:1,l=.66*this.s.spd*o*(1-.42*a)*(this.stun>0?.25:1),c=this.room.wind(i.x,i.y,i.z,uf);if(this.windK=Ie(c.x,c.z),this.st==="in"&&(this.stT>.6||e.on)&&(this.st="fly"),this.st==="land"){let b=ct(this.stT/.15,0,1),v=this.giant.at(this.at,hf,this.n);i.lerpVectors(this.from,v,b*b*(3-2*b)),s.set(0,0,0),b>=1&&(this.st="suck",this.stT=0,this.drank=0,this.area=this.giant.S[this.at].a,this.p2=i.clone(),this.alert+=.012*this.s.noise,this.greed=0,this.emit("suck",{a:this.area}));return}if(this.st==="suck"){if(this.giant.at(this.at,i,this.n),this.p2.copy(i),this.covered(i.x,i.y+.012,i.z))return this.escape(!0);this.drink(t);return}if(this.st==="hide"){let b=r.futon.P,v=this.hk*3,M=r.futon.nrm;i.x=Ht(i.x,b[v],14,t),i.z=Ht(i.z,b[v+2],14,t),i.y=Ht(i.y,b[v+1]+.004,14,t),this.n.set(M[v],Math.abs(M[v+1])+.2,M[v+2]).normalize(),s.set(0,0,0),this.hidT+=t,this.hidT>4.6*this.s.hide&&(this.emit("stuffy"),this.hidC=2.2,this.escape(!0),this.hidC=2.2);return}let h=this.st==="esc"&&this.stT<.2,d=0,u=0;if(e.on&&Ie(e.x,e.y)>.22&&!h){let b=Math.min(1,Ie(e.x,e.y)),v=l*(.35+.65*b)/Ie(e.x,e.y),M=Math.cos(r.yy),S=Math.sin(r.yy),p=e.x*v,w=e.y*v*1.06;d=p*M+w*S,u=w*M-p*S}this.st==="esc"&&this.stT>.26&&(this.st="fly");let f=h?1.2:(e.on?8.5:4.2)*(1-.35*a),m=this.s.wind*(1-.25*a);if(s.x=Ht(s.x,d+c.x*m,f,t),s.z=Ht(s.z,u+c.z*m,f,t),this.gust){let b=this.giant.mouth,v=i.x-b.x,M=i.y-b.y,S=i.z-b.z,p=Ie(v,M,S),w=ct(1.2-p,0,1)*2.6*(this.gust.s||0)*this.s.wind;s.x+=v/p*w*t*1.6,s.z+=S/p*w*t*1.6}if(this.zap&&this.zap.t>.6){let b=this.zapP,v=b.x-i.x,M=b.z-i.z,S=Ie(v,M);if(S<1.15){let p=(1-S/1.15)*1.7+.25;s.x+=v/S*p*t*this.s.wind,s.z+=M/S*p*t*this.s.wind}}let y=0;for(let b of this.veins)b.p&&!b.dead&&(y=Math.max(y,1-Ie(b.p.x-i.x,b.p.z-i.z)/(b.r*.9)));let g=Ie(e.x,e.y);if(y>0&&!h&&!this.awake){let b=Math.exp(-3.2*Math.min(1,y*2)*t);s.x*=b,s.z*=b}if(e.on&&!h&&e.t>.1&&this.stun<=0&&this.st==="fly"&&(e.still>.1&&g<.45||y>0&&e.still>.16&&g<.85)&&this.grab(),this.st!=="fly"&&this.st!=="esc"&&this.st!=="in")return;i.x+=s.x*t,i.z+=s.z*t,i.x=ct(i.x,-1.55,1.75),i.z=ct(i.z,-1.3,1.55);let x=Math.max(r.ground(i.x,i.z),r.ground(i.x+s.x*.16,i.z+s.z*.16)),_=x+(this.awake?.16:.125)+.012*Math.sin(this.t*2.6)-.03*a;if(h&&(i.y+=s.y*t,s.y*=Math.exp(-5*t)),this.gy=Ht(this.gy??_,_,_>(this.gy??0)?9:4,t),i.y=Ht(i.y,Math.max(this.gy,x+.05),h?2:10,t),this.n.lerp(zl,1-Math.exp(-6*t)),this.s.drip&&this.belly>.5){let b=this.belly*this.s.drip*t;this.belly-=b,this.bankAdd(b,1,!0)}}drink(t){let e=mr[this.area]||[1,1],i=this.giant,s=null;for(let h of this.veins)h.p&&!h.dead&&h.p.distanceTo(this.p)<h.r*1.05&&(s=h);let r=0;for(let h of Ct.uBite.value)h.want&&Ie(h.x-this.p.x,h.y-this.p.y,h.z-this.p.z)<h.want*1.6&&(r=1);this.vn=s,this.greed+=t;let a=1+Math.min(1.1,this.greed*.3),o=2.5*this.s.suck*e[0]*a*(s?1.5*this.s.gold:.42)*(r?.5:1)*(this.redT>0?2:1)*(this.awake?1.6:1),l=this.s.cap;this.belly>l&&(o*=.34),o*=t;let c=l*1.3;this.belly+o>c&&(o=Math.max(0,c-this.belly)),s&&(s.st-=o/(this.redT>0?2:1)/this.s.gold,s.st<=0&&this.emit("dry")),this.belly<l&&this.belly+o>=l&&this.emit("full"),this.belly+=o,this.drank+=o,this.stats.blood+=o,this.stats.maxBelly=Math.max(this.stats.maxBelly,this.belly),this.belly>l&&(this.over=1,this.stats.over=Math.max(this.stats.over,this.belly/l)),o>0&&(this.alert+=(.034+.028*this.greed)*e[1]*this.s.itch*(r?1.7:1)*(this.belly>l?1.5:1)*t),this.greed>3.4&&!this.gs&&(this.gs=1,this.emit("greedy")),this.greed<1&&(this.gs=0)}mind(t){let e=this.giant,i=this.p,s=this.f,r=0,a=this.st==="fly"||this.st==="esc"||this.st==="in",o=this.s.noise*(this.s.moon&&this.moonlit?.5:1)*(this.who==="haka"&&this.inCloud?1.6:1)*(this.hush>0?2:1);this.hush=Math.max(0,this.hush-t);let l=9;if(e.idx||e.robo)for(let f of e.ears)l=Math.min(l,f.distanceTo(i));this.ear=l,a&&(l<.36?(r+=.3*(1-l/.36)**.8*o,this.earT+=t,this.stats.ear+=t,this.earT>.35&&!(this.earS>this.clock)&&(this.earS=this.clock+6,this.emit("ear"))):this.earT=0,i.distanceTo(e.nose)<.34&&(r+=.035*o)),this.phone>0&&(this.phone-=t,this.st!=="hide"&&i.z<.6&&i.x<.75&&(r+=.035));let c=this.st==="hide",h=this.inNest,d=(c?.145*this.s.calm:h?.16:this.st==="suck"||this.st==="land"||r>.01?0:.04)*s.calm;if(this.awake&&(d=0),this.alert=ct(this.alert+(r-d)*t,0,1),e.alert=this.alert,e.brk=1+this.alert*1.1,e.snore=ct(1-this.alert*1.5,0,1),this.level=this.awake?3:this.alert>.66?2:this.alert>.33?1:0,this.level!==this.lv0&&(this.emit("level",{a:this.level,b:this.lv0}),this.level===1&&this.lv0===0&&this.emit("stir"),this.lv0=this.level),!this.awake&&this.alert>=1&&this.wake(),this.awake){this.awT+=t;let f=!(c||h)&&i.distanceTo(e.eye)<1.75;this.unseen=f?0:this.unseen+t,e.gazeP=i,this.w.eyeOn=f?i:null,(this.unseen>2.3||this.awT>15)&&this.sleep()}this.tS-=t*(this.awake?1:this.alert<.3?.35:1);let u=this.atk.some(f=>f.hand!==void 0);if(!u&&this.tS<=0)if(this.awake)this.tS=s.wake*.55+.35,!c&&!h&&this.clap();else if(this.alert>.33||this.st==="suck"&&this.greed>2.6&&this.R()<.5){this.tS=Kt(s.gap[0],s.gap[1],ct((this.alert-.33)/.5,0,1))*Kt(.85,1.15,this.R());let f=this.alert>.55&&s.combo?s.combo:1;if(s.beat){for(let m=0;m<2;m++)this.after(m*.5,()=>this.emit("beat",m));this.after(1-Math.max(0,s.T-.5),()=>this.slap({}))}else for(let m=0;m<f;m++)this.after(m*s.T*.72,()=>this.slap({hand:f>1?this.hn0=1-(this.hn0||0):void 0}))}else this.tS=1;this.awake||(this.tR-=t*(1+this.alert*.5),this.tR<=0&&!u&&(this.tR=Kt(...s.roll,this.R()),this.roll()),this.tP-=t,this.tP<=0&&this.clock>6&&(this.tP=Kt(...s.sp,this.R()),lf[this.who](this))),this.R()<t*.06&&!this.awake&&this.alert<.5&&this.emit("talk")}wake(){this.awake=1,this.awT=0,this.unseen=0,this.stats.wakes++;let t=this.giant;t.awake=1,t.setPose("sit",30),t.bump(1.2),this.w.shake(.8),this.tS=1.5,this.w.futon.push(0,this.w.top+.3,.3,1.2,0,1.2,1.6),(this.st==="suck"||this.st==="land")&&this.escape(!0),this.room.alarm=1,this.emit("wake")}sleep(){this.awake=0,this.alert=.3;let t=this.giant;t.awake=0,t.setPose(this.R.pick(this.f.poses),9),this.w.eyeOn=null,this.room.alarm=0,this.tS=5,this.tR=Math.max(this.tR,6),this.emit("sleep")}reach(t,e){return this.giant.arm[t].sh.distanceTo(e)<(this.awake?1.45:1.08)}slap(t){if(this.mode!=="play")return;let e=this.f,i=this.giant,s=this.p,r=this.st==="hide"||this.inNest,a=this.decoys.length?this.decoys[0].p:s,o=t.hand;if(o===void 0){let u=this.st==="suck"?this.giant.S[this.at]:null;o=u&&!u.h&&[2,4,10].includes(u.b0)?1:u&&!u.h&&[3,5,11].includes(u.b0)||a.x<0?0:1}let l=u=>!this.atk.some(f=>f.hand===u);if(l(o)||(o=1-o),!l(o))return;if(this.reach(o,a)||(o=1-o),!this.reach(o,a)){a.z>.45&&!t.force&&this.kick();return}if(!r&&a.y-this.w.ground(a.x,a.z,0)>.42&&!t.force)return;let h=(t.T||e.T)*(this.awake?.9:1);this.stats.slaps++;let d={k:"slap",hand:o,t:0,T:h,r:t.r||e.r,p:new ft,lock:Math.min(.24,h*.34),lead:t.lead??e.lead??0,zone:-9,hid:r,rest:.3,tool:e.tool,dir:new ft};d.p.copy(a),r&&(d.p.x+=(this.R()-.5)*.3,d.p.z+=(this.R()-.5)*.3),this.atk.push(d),i.arm[o].big=e.tool?1:1.12,this.emit("swing",{T:h,hand:o,x:d.p.x,tool:e.tool})}clap(){let t=this.p,e=this.f.wake*.82,i={k:"clap",hand:0,t:0,T:e,r:this.f.r*1.05,p:t.clone(),lock:.26,lead:this.f.lead||.35,zone:-9,rest:.26,dir:new ft};if(!this.reach(0,t)&&!this.reach(1,t)){this.tS=.5;return}this.stats.slaps++,this.atk.push(i),this.emit("swing",{T:e,clap:1,x:t.x})}roll(){let t=this.giant,e=this.f;this.emit("snort"),t.feel({furrow:1,puff:1},1,!0),this.w.shake(.18);let i=e.poses.filter(r=>r!==t.pn),s=this.R.pick(i);this.atk.push({k:"roll",t:0,T:1.15,pose:s,zone:-9,rest:.7})}kick(t=this.p.x<0?0:1){this.mode!=="play"||this.awake||(this.atk.push({k:"kick",t:0,T:.85,leg:t,zone:-9,rest:.5}),this.emit("twitch"))}rocket(){let t=this.p,e=t.x>0?-1:1,i=this.giant;this.atk.push({k:"rocket",t:0,T:1.9,r:.13,lead:0,lock:.32,p:t.clone(),q:new ft(e*.42,1.75,-1.35),zone:-9,rest:.5,hand:e>0?1:0,hy:1.7,dir:new ft}),this.emit("rocket")}onBody(){return this.st==="suck"||this.st==="land"}inZone(t){let e=this.p;if(t.k==="slap"||t.k==="clap"||t.k==="rocket")return Ie(e.x-t.p.x,e.z-t.p.z)<t.r&&Math.abs(e.y-t.p.y)<.24;if(t.k==="roll")return this.onBody()||this.w.ground(e.x,e.z,0)>this.w.top+.06&&e.y-this.w.ground(e.x,e.z,0)<.075&&this.st!=="hide";if(t.k==="kick"){let i=this.giant.caps,s=t.leg?[3,5,7]:[2,4,6];if(this.onBody()){let r=this.giant.S[this.at];return!r.h&&[6,8,12].includes(r.b0-t.leg)}for(let r of s){let[a,o,l,c,h,d,u]=i[r],f=c-a,m=d-l,y=ct(((e.x-a)*f+(e.z-l)*m)/(f*f+m*m+1e-9),0,1);if(Ie(e.x-a-f*y,e.z-l-m*y)<u+.03)return!0}return!1}return!1}strikes(t){let e=this.giant,i=0,s=null;for(let a=0;a<this.atk.length;a++){let o=this.atk[a];o.t+=t;let l=o.T-o.t,c=this.p,h=this.st!=="hide"&&!this.inNest;if(o.k!=="roll"&&o.k!=="kick")if(l>o.lock||o.k==="rocket"&&l>.22){let d=this.decoys.length?this.decoys[0].p:c,u=o.hid&&!h,f=o.k==="rocket"?5.5:o.lead>1?16:Kt(9,5.5,ct(o.t/o.T,0,1));if(!u&&(h||this.decoys.length)){let m=o.lead*l*.55;o.p.x=Ht(o.p.x,ct(d.x+this.v.x*m,-1.5,1.5),f,t),o.p.y=Ht(o.p.y,d.y,f,t),o.p.z=Ht(o.p.z,d.z+this.v.z*m,f,t)}}else o.locked||(o.locked=1,o.n=this.onBody()?this.n.clone():zl.clone(),this.emit("lock",{k:o.k,left:l}));if(l>-.001&&this.inZone(o)&&(o.zone=o.t,l<.55&&(i=Math.max(i,1-l/.55))),o.k==="slap"&&this.poseSlap(o,l,t),o.k==="clap"&&this.poseClap(o,l),o.k==="rocket"&&this.poseRocket(o,l,t),o.k==="kick"&&l>0){let d=ct(o.t/o.T,0,1);e.kick(o.leg,Math.sin(o.t*46)*.9*d)}if((o.k==="slap"||o.k==="clap"||o.k==="rocket")&&l>-.12){let d=ct(1-l/o.T,0,1);(!s||d>s.c)&&(s={a:o,c:d})}if(l<=0&&!o.done&&(o.done=1,this.land(o),this.mode!=="play"))return;l<-(o.rest||.3)&&(this.atk.splice(a--,1),o.hand!==void 0&&(o.off=1,(this.rel||=[]).push({h:o.hand,w:e.arm[o.hand].w}),o.k==="clap"&&this.rel.push({h:1,w:e.arm[1].w})),o.m&&(Bi(o.m),this.w.scene.remove(o.m)))}for(let a of[...this.rel||[]]){if(this.atk.some(l=>l.hand===a.h||l.k==="clap")){this.rel.splice(this.rel.indexOf(a),1);continue}a.w=Math.max(0,a.w-t*3.2);let o=a.w*a.w*(3-2*a.w);e.arm[a.h].w=o,a.w<=0&&this.rel.splice(this.rel.indexOf(a),1)}let r=Ct.uHand.value;if(s){let a=s.a;r.set(a.p.x,a.p.y-.02,a.p.z,Kt(.1,.95,s.c**1.6));let o=a.dir;Ct.uHandD.value.set(o.x,o.z,(a.tool==="tool_hashi"?.07:a.r*1.18)*Kt(1.9,1,s.c),a.hand?-1:1)}else r.w=Math.max(0,r.w-t*6);this.near=i>0&&this.mode==="play"?i:0,this.w.danger=Ht(this.w.danger,i,12,t)}poseSlap(t,e,i){let s=this.giant,r=s.arm[t.hand],a=ct(t.t/t.T,0,1),o=ct(t.t/(t.T*.45),0,1),l=o*o*(3-2*o);r.w=Math.max(r.w,l);let c=r.sh,h=t.dir.set(t.p.x-c.x,0,t.p.z-c.z);h.lengthSq()<.01&&h.set(t.hand?-.6:.6,0,-.3),h.normalize(),t.p.y>c.y+.25&&h.lerp(new ft(t.hand?-.8:.8,0,.2),.3).normalize();let d=Math.max(0,e),u=d<t.lock?(d/t.lock)**.55:1,f=(t.tool==="tool_hashi"?.2:.34)*u+(d<t.lock?0:.02*Math.sin(t.t*24)),m=t.tool==="tool_racket"?.39:t.tool==="tool_hashi"?.56:.125,y=t.n||zl,g=e<=0?0:f;r.p.set(t.p.x-h.x*m+y.x*.02,t.p.y+g+(t.tool?.05:.035),t.p.z-h.z*m+y.z*.02),e<0&&e>-.06&&(r.p.y-=.01),r.d.set(h.x,.55*u*(e>0?1:0)-(t.tool?.05:0),h.z),r.n.set(-y.x*.5,-1,-y.z*.5),!t.sh1&&e<t.lock&&(t.sh1=1)}poseClap(t,e){let i=this.giant,s=ct(t.t/(t.T*.5),0,1),r=s*s*(3-2*s),a=Math.max(0,e),o=(a<t.lock?(a/t.lock)**.6:1)*.4;t.dir.set(0,0,1);for(let l=0;l<2;l++){let c=i.arm[l],h=l?1:-1;c.w=Math.max(c.w,r),c.big=1.15;let d=Ds.set(t.p.x-c.sh.x,0,t.p.z-c.sh.z).normalize();c.p.set(t.p.x+h*(o+.022)-d.x*.11,t.p.y+.02-d.y*.1,t.p.z-d.z*.12),c.n.set(-h,0,0),c.d.set(d.x*.3,.35,Math.max(.4,d.z))}}poseRocket(t,e,i){let s=this.giant,r=s.arm[t.hand];t.m||(t.m=en("tool_fist"),t.m.scale.setScalar(1.7),this.w.scene.add(t.m),_i(t.m));let a=ct(t.t/t.T,0,1),o=r.sh;t.dir.set(t.p.x-t.q.x,0,t.p.z-t.q.z).normalize();let l=e>.32?1-Math.pow(1-a/(1-.32/t.T),2)*1:1,c=Ds.set(t.p.x-t.dir.x*.1,t.p.y+.38,t.p.z-t.dir.z*.1),h=e<.32?1-Math.max(0,e)/.32:0;t.m.position.lerpVectors(t.q,c,ct(l,0,1)),t.m.position.y-=h*h*.33,t.m.lookAt(t.p.x+t.dir.x*.02,t.p.y-.02,t.p.z+t.dir.z*.02),e>0&&this.R()<i*60&&this.w.fx.add({k:0,x:t.m.position.x,y:t.m.position.y+.05,z:t.m.position.z,vy:.4,s:.03,s1:.09,l:.5,a:.5,c:[1.6,1.1,.8],dr:2})}land(t){let e=this.w,i=this.p,s=t.T-t.zone;if(t.k==="roll"){let h=this.giant,d=this.inZone(t)||this.onBody();h.setPose(t.pose,20),h.bump(.7),e.shake(.45),e.futon.push(0,e.top+.3,.4,1.1,(this.R()-.5)*2,1.1,.5),this.emit("roll"),d&&this.inv<=0?this.hurt("roll"):s<.32&&this.dodge(1,t),this.st==="hide"&&this.escape(!0);return}if(t.k==="kick"){this.giant.kick(t.leg,13),e.shake(.3),e.futon.push(t.leg?.2:-.2,e.top+.2,.9,.6,0,1.6,.8),this.emit("kick"),this.inZone(t)&&this.inv<=0?this.hurt("kick"):s<.32&&this.dodge(1,t);return}let r=this.st==="hide"||this.inNest;e.shake(r?.15:t.k==="clap"?.55:.42);let a=t.p.y;if(e.fx.ring(t.p.x,a+.02,t.p.z,.05,t.r*2.4,.38,[1.1,1.3,1.8],t.k==="clap"?0:1,.7),!r){for(let h=0;h<16;h++){let d=h/16*6.28;e.fx.add({k:0,x:t.p.x+Math.cos(d)*.05,y:a+.01,z:t.p.z+Math.sin(d)*.05,vx:Math.cos(d)*.9,vz:Math.sin(d)*.9,vy:.1,s:.018,s1:.06,dr:5,l:.5,a:.35,c:[.8,.85,1]})}t.k!=="clap"&&(this.giant.hv[1]+=.6,e.futon.push(t.p.x,a,t.p.z,.4,0,-1.2,0))}if(this.emit("slam",{k:t.k,x:t.p.x,soft:r,tool:t.tool}),t.k==="slap"&&!r&&(this.giant.twitch=.5),r){this.emit("miss",{soft:r});return}let o=i.x-t.p.x,l=i.z-t.p.z,c=Ie(o,l);if(this.inZone(t)&&this.inv<=0)return this.decoys.length&&!this.onBody()&&c>t.r*.7?this.dodge(1,t):this.hurt(t.k);if(c<t.r*2.6&&!this.onBody()){let h=(1-c/(t.r*2.6))*1.1;this.v.x+=o/(c+.01)*h,this.v.z+=l/(c+.01)*h}s<.27?this.dodge(2,t):s<.62?this.dodge(1,t):this.emit("miss",{}),this.stats.near=Math.min(this.stats.near,c)}dodge(t,e){let i=this.stats;i.dodge++,t>1&&(i.perf++,this.slowT=.34);let s=t>1?.5+this.s.thrill:.2;this.mult=Math.min(9.9,this.mult+s),i.maxMult=Math.max(i.maxMult,this.mult),this.w.fx.star(this.p.x,this.p.y,this.p.z,t>1?.16:.09,t>1?[3.2,2.7,1.2]:[1.4,2,2.6]),this.w.fx.spark(this.p.x,this.p.y,this.p.z,t>1?16:6,t>1?[3,2.4,.9]:[1.2,1.8,2.6]),this.emit("dodge",{k:t,add:s,by:e.k})}hurt(t){if(this.inv>0)return;if(this.shield>0){this.shield--,this.inv=1.2,this.w.fx.ring(this.p.x,this.p.y,this.p.z,.02,.2,.5,[1.2,2,3],0,1),this.emit("shield"),this.onBody()&&this.escape(!0);return}this.legs--,this.stats.hits++,this.stats.by=t,this.inv=1.7,this.w.mq.sq=1,this.w.shake(1);let e=this.belly*.5;this.belly-=e,this.mult=1;for(let i=0;i<10;i++){let s=this.R()*6.28;this.w.fx.add({k:5,x:this.p.x,y:this.p.y+.01,z:this.p.z,vx:Math.cos(s)*.5*this.R(),vz:Math.sin(s)*.5*this.R(),vy:.3+.5*this.R(),g:2.2,s:.004+.003*this.R(),len:.006,l:.7,c:[1.6,.06,.05],dr:1})}if(this.legs<=0)return this.die(t);(this.onBody()||this.st==="hide")&&this.escape(!0),this.stun=.35,this.v.set((this.R()-.5)*1.6,.4,.9),this.alert=Math.max(0,this.alert-.12),this.emit("hit",{by:t,legs:this.legs})}die(t){this.mode="dead",this.deadT=0,this.stats.killer=this.who,this.stats.by=t,this.ts=1,this.slowT=.5,this.dp=this.p.clone(),this.giant.awake=0,this.w.eyeOn=null,this.emit("dead",{by:t,who:this.who})}hazards(t){let e=this.w,i=this.p,s=e.fx;if(this.redT=Math.max(0,(this.redT||0)-t),e.red=Ht(e.red,this.redT>0?1:0,2,t),this.dark>0&&(this.dark-=t,this.dark<=0)){e.darkW=0,this.room.fan&&(this.room.fan.on=1);for(let r of this.room.lamps)r.on=1;this.emit("lightsOn")}e.dark=Ht(e.dark,e.darkW||0,5,t);for(let r=0;r<this.decoys.length;r++){let a=this.decoys[r];a.t+=t,this.R()<t*30&&s.add({k:4,x:a.p.x+(this.R()-.5)*.04,y:a.p.y+.02,z:a.p.z+(this.R()-.5)*.04,s:.02,l:.3,c:[.5,.9,1.5],ad:1,a:.6}),a.t>a.l&&this.decoys.splice(r--,1)}if(this.gust){let r=this.gust;r.t+=t;let a=r.t/r.l;if(r.s=Math.sin(a*Math.PI*4)*(a<.06?a/.06:1),this.giant.feel({O:r.s<0?1:.35,puff:r.s>0?1:0,pucker:r.s>0?.8:0},.1),this.R()<t*50*Math.abs(r.s)){let o=this.giant.mouth,l=Ds.set((this.R()-.5)*.9,.75,.55+this.R()*.3).normalize(),c=r.s>0?1:-1,h=c>0?.06:.7;s.add({k:1,x:o.x+l.x*h,y:o.y+l.y*h,z:o.z+l.z*h,vx:l.x*c*1.5,vy:l.y*c*1.5,vz:l.z*c*1.5,s:.0035,len:.07,l:.45,dr:.6,c:[.7,.85,1.3],a:.5,ad:.6})}r.t>r.l&&(this.gust=null)}if(this.wave){let r=this.wave;r.r+=r.v*t;let a=i.distanceTo(r.p);(r.tk=(r.tk||0)+t)>.05&&(r.tk=0,s.ring(r.p.x,r.p.y,r.p.z,r.r*.98,r.r*1.12,.22,[2.4,1.7,.7],1,.55)),!r.hit&&Math.abs(a-r.r)<.07&&(r.hit=1,this.st==="fly"||this.st==="esc"?(this.stun=1.1,this.alert=Math.min(.98,this.alert+.1*this.s.noise),this.v.addScaledVector(Ds.copy(i).sub(r.p).normalize(),1.2),e.shake(.5),this.emit("stunned")):this.dodge(1,{k:"wave"})),r.r>2.4&&(this.wave=null)}this.inCloud=0;for(let r=0;r<this.cloud.length;r++){let a=this.cloud[r];if(a.t+=t,a.t>a.warn){if(a.r=Ht(a.r,a.R,1.6,t),this.R()<t*34){let o=this.R()*6.28,l=a.r*Math.sqrt(this.R());s.add({k:0,x:a.x+Math.cos(o)*l,y:a.y+(this.R()-.4)*.16,z:a.z+Math.sin(o)*l,vy:.03,s:.05,s1:.15,l:1.3,a:.42,c:[.75,1.25,.8],r:this.R()*6,vr:.4,dr:1})}Ie(i.x-a.x,i.z-a.z)<a.r*.92&&this.st!=="hide"&&!this.inNest&&(this.inCloud=1,this.gas=(this.gas||0)+t,this.alert=Math.min(1,this.alert+.02*t))}else this.R()<t*24&&s.ring(a.x,a.y,a.z,a.R,a.R*.3,.5,[.6,1.6,.8],1,.35);a.t>a.l&&this.cloud.splice(r--,1)}if(!this.inCloud)this.gas=Math.max(0,(this.gas||0)-t*1.5);else if(this.gas>1.5&&(this.gas=0,this.hurt("gas"),this.mode!=="play"))return;if(this.zap){let r=this.zap;r.t+=t;let a=r.t<.6?r.t/.6:r.t>r.l-.5?(r.l-r.t)*2:1;if(this.zapM.o.uEm.value=.12+1.3*Math.max(0,a)*(.85+.15*Math.sin(r.t*40)),this.room.x=[{p:Ds.clone().copy(this.zapP),c:new ft(1.1,.7,3.4),k:.55,on:Math.max(0,a),tag:"zap"}],this.R()<t*26){let o=this.R()*6.28,l=.5+this.R()*.5;s.add({k:1,x:this.zapP.x+Math.cos(o)*l,y:i.y+(this.R()-.5)*.3,z:this.zapP.z+Math.sin(o)*l,vx:-Math.cos(o)*.9,vz:-Math.sin(o)*.9,vy:0,s:.003,len:.05,l:.5,dr:.3,c:[.9,.7,2.4],a:.5,ad:.8})}if(r.t>.6&&Ie(i.x-this.zapP.x,i.z-this.zapP.z)<.2&&(this.hurt("zap"),this.v.set(1.6,.5,.6),this.mode!=="play"))return;r.t>r.l&&(this.zap=null,this.room.x=[],this.zapM.o.uEm.value=.12)}if(this.scan){let r=this.scan;r.t+=t;let a=this.giant.eye,o=Math.min(1,r.t*2,(r.l-r.t)*2),l=Math.sin(r.a+r.t*1.15)*.85,c=.35+Math.cos(r.a*1.7+r.t*.83)*.75;r.x=Ht(r.x??l,Kt(l,i.x,.28),3,t),r.z=Ht(r.z??c,Kt(c,i.z,.28),3,t);let h=Ds.set(r.x-a.x,this.w.top+.25-a.y,r.z-a.z).normalize();Ct.uSpot.value.set(a.x,a.y+.02,a.z,Math.max(0,o)),Ct.uSpotD.value.set(h.x,h.y,h.z,.965),hf.copy(i).sub(a).normalize().dot(h)>.967&&this.st!=="hide"&&!this.inNest&&o>.5?(r.see=(r.see||0)+t,r.see>.28&&!r.hit&&(r.hit=1,this.alert=Math.min(1,this.alert+.16),this.emit("locked"),this.rocket(),r.t=r.l-.4)):r.see=0,r.t>r.l&&(this.scan=null,Ct.uSpot.value.w=0)}if(this.ghosts>0){this.ghosts-=t;for(let r=0;r<4;r++){let a=this.t*(1.5+r*.22)+r*1.57,o=.115+.03*Math.sin(this.t*2+r*2);s.add({k:0,x:i.x+Math.cos(a)*o,y:i.y+.035+Math.sin(a*1.7)*.035,z:i.z+Math.sin(a)*o,vy:.03,s:.009,s1:.001,l:.55,a:.5*Math.min(1,this.ghosts),c:[.55,1.1,2.2],dr:1})}}if(this.cat){let r=this.cat;r.t+=t;let a=r.o,o=r.t<.7?1-r.t/.7:r.t>r.l-.8?(r.t-r.l+.8)/.8:0,l=r.x,c=r.lu>0,h=Kt(ct(i.x+l*.36,-.9,.9),l*1.35,o),d=ct(i.z-.3,-.7,.9);c||(r.px=Ht(r.px??l*1.35,h,2.6,t),r.pz=Ht(r.pz??d,d,2.2,t));let u=Math.abs(r.px)>1.02?this.w.top-.1:this.w.ground(r.px,r.pz,0);r.py=Ht(r.py??this.w.top-.5,u-o*.5,9,t);let f=0,m=0,y=0,g=0;if(r.aim){r.at+=t;let _=r.at/.95;g=_<.74?Math.min(1,_*2.5):0,_>=.74&&!c&&(r.lu=.001,r.go={x:i.x,y:i.y,z:i.z})}if(r.lu>0){r.lu+=t;let _=r.lu<.25?r.lu/.25:Math.max(0,1-(r.lu-.25)/.35),b=r.go;f=(b.x-r.px)*.4*_,y=(b.z-r.pz)*.4*_,m=Math.sin(Math.min(1,_)*Math.PI*.5)*.1,r.lu>.6&&(r.lu=0,r.aim=0)}let x=g*Math.sin(r.t*26)*.05;a.position.set(r.px+f+x*.15,r.py+m-g*.03,r.pz+y),a.rotation.y=Math.atan2(i.x-r.px,i.z-r.pz)+x,a.scale.set(1.3,1.3*(1-g*.14),1.3*(1+(r.lu>0&&r.lu<.3?.12:0))),a.o.aA.value.x+=t*(4+g*8),r.t>r.nx&&r.t<r.l-2&&(r.nx=r.t+3.2,r.aim=1,r.at=0,this.emit("paw"),this.after(.95,()=>{if(!this.cat)return;let _=r.go||i,b=Ie(i.x-_.x,i.z-_.z);this.w.fx.ring(_.x,_.y,_.z,.05,.3,.3,[1.6,1.3,.9],0,.6),b<.17&&this.st!=="hide"&&!this.inNest?(this.hurt("cat"),r.l=Math.min(r.l,r.t+1.2)):this.dodge(1,{k:"cat"})})),r.t>r.l&&this.dropCat()}}dropCat(){this.cat&&(Bi(this.cat.o),this.w.scene.remove(this.cat.o),this.cat=null)}nestStep(t){let e=this.room.nest,i=this.p,s=Ie(i.x-e.x,i.z-e.z),r=this.inNest;if(this.inNest=s<e.r+.055&&this.st!=="esc"&&!this.onBody(),this.nestD=s,this.inNest){if((!this.stick.on||Ie(this.stick.x,this.stick.y)<.3)&&(this.v.x+=(e.x-i.x)*t*6,this.v.z+=(e.z-i.z)*t*6),this.belly>.4){if(this.laying=(this.laying||0)+t,this.laying>.16){let a=this.belly,o=this.mult,l=this.bankAdd(Math.min(a,this.s.cap),o)+this.bankAdd(Math.max(0,a-this.s.cap),o*2);this.belly=0,this.laying=0,this.mult=1,this.stats.max=Math.max(this.stats.max,l),this.room.ripple(0,0,1);for(let c=0;c<24;c++){let h=this.R()*6.28;this.w.fx.add({k:4,x:i.x,y:i.y,z:i.z,vx:Math.cos(h)*.12,vz:Math.sin(h)*.12,vy:-.05-.2*this.R(),g:.6,s:.012,l:.8,c:[2.4,2.2,1.4],ad:.8,dr:.6})}this.w.fx.ring(e.x,e.y+.02,e.z,.03,e.r*2.2,.8,[.8,1.9,2.4],1,.9),this.emit("bank",{e:l,m:o,full:a>=this.s.cap}),!this.met&&this.got>=this.quota&&(this.met=1,this.emit("quota"))}}else this.laying=0;if(this.met&&this.belly<.4&&(this.leave+=t,this.leave>1.5))return this.dawn(!0)}else this.leave=Math.max(0,this.leave-t*3);this.room.nk.value=Ht(this.room.nk.value,ct(this.load,0,1)*.9+(this.met?.35:0)+.1,3,t),this.R()<t*.8&&this.room.ripple(this.R()-.5,this.R()-.5,.25)}bankAdd(t,e,i){let s=t*10*e*this.s.egg*(this.s.last&&this.legs===1?2:1);return s=i?s:Math.round(s),this.eggs+=s,this.got+=s,s}dawn(t){if(this.mode!=="play")return;let e=this.got>=this.quota;this.mode=e?"clear":"late",this.clT=0,this.early=t?Math.max(0,this.len-this.clock):0;let i=0;t&&(i=Math.round(this.early)*5,this.eggs+=i),this.eggs=Math.round(this.eggs),this.giant.awake=0,this.w.eyeOn=null,(this.st==="suck"||this.st==="hide")&&(this.st="fly"),this.dropCat(),Ct.uSpot.value.w=0,e||(this.stats.killer=this.who,this.stats.by="late"),this.emit(e?"clear":"late",{who:this.who,i:this.i,got:Math.round(this.got),bonus:i,early:this.early})}next(){this.i++}idle(t){this.t+=t,this.veinStep(t);for(let i of this.giant.arm)i.w=this.mode==="dead"&&i.w>.5?i.w:Math.max(0,i.w-t*2);let e=this.w;if(this.mode==="dead")this.deadT+=t,e.focus={x:this.dp.x,y:this.dp.y+.1,z:this.dp.z,d:.75+this.deadT*.22,pitch:.75,yaw:0,k:3,blur:.6};else if(this.mode==="clear"||this.mode==="late"){this.clT+=t,e.dawn=Ht(e.dawn,1,1.6,t);let i=this.room.nest;this.mode==="clear"&&(this.p.x=Ht(this.p.x,1.05,.9,t),this.p.y=Ht(this.p.y,1.75,.8,t),this.p.z=Ht(this.p.z,-1.7,.7,t),this.v.set(0,0,-.5)),e.focus={x:this.p.x*.7,y:this.p.y-.05,z:this.p.z+.1,d:1+this.clT*.1,pitch:.14,yaw:-.12,k:2,blur:.5}}}camera(t){let e=this.w,i=this.p,s=this.st,r=this.clock/this.len;e.dawn=ct((r-.72)/.28,0,1)*.75;let a=s==="suck"||s==="land",o=s==="hide",l=ct(1-(this.nestD??9)/.5,0,1),c=a?.5:o?.52:.74+l*.12,h=a?.46:o?.42:.46+l*.08,d=a?.07:.06,u=ct(i.x*.36,-.55,.55);if(this.awake&&(h=a?.26:.27,c=a?.56:.8,d=.13),this.near&&a&&(c-=.04),a||o){if(!(this.camT>0)||this.camS!==s){this.camT=.4,this.camS=s;let y=[[this.giant.shell(),3,9e-4],[this.giant.SP,6,6e-4],[this.w.futon.P,3,.002]],g=1e9,x=this.cy0??u;for(let _ of[0,.35,-.35,.7,-.7,1.05,-1.05])for(let b of[0,.2,.42,.66]){let v=u+_,M=h+b,p=this.blocked(i,v,M,c,y)*40+Math.abs(_)*.55+b*.9+Math.abs(v-x)*.25;p<g&&(g=p,this.cy0=v,this.cp0=M)}}this.camT-=t,u=this.cy0+Math.sin(this.t*.35)*.06,h=this.cp0}else{this.camS=s,this.cy0=void 0;let y=h;for(let g=0;g<4&&this.blocked(i,u,y,c)>.01;g++)y+=.14;this.cq=Ht(this.cq??y,y,y>this.cq?7:2.5,t),h=this.cq}{let y=0;for(let g of this.atk)(g.k==="slap"||g.k==="clap"||g.k==="rocket")&&!g.done&&(y=Math.max(y,ct(g.t/(g.T*.5),0,1)));this.th=Ht(this.th||0,y,y>(this.th||0)?7:3,t),c+=.14*this.th,d+=.065*this.th,h-=.05*this.th}let f=ct(this.v.x*.16,-.1,.1),m=ct(this.v.z*.12,-.1,.07);e.focus={x:i.x+f,y:i.y+.02,z:i.z+m-.02,d:c,pitch:h,yaw:u,up:d,k:a?4.2:7,fov:56+ct(Ie(this.v.x,this.v.z)*6,0,9)}}blocked(t,e,i,s,r){let a=0,o=Math.sin(e)*Math.cos(i),l=Math.sin(i),c=Math.cos(e)*Math.cos(i),h=this.w;for(let d=1;d<=5;d++){let u=s*(d/5)**.8,f=t.x+o*u,m=t.y+.03+l*u,y=t.z+c*u;a+=ct(h.ground(f,y,.01)+(d>3?.07:.012)-m,0,.12);for(let g=0;g<2;g++){let x=this.giant.arm[g];if(x.w>.3){let _=Ie(x.hp.x-f,x.hp.y-m,x.hp.z-y);a+=ct(.14-_,0,.1)*.3}}}if(r)for(let[d,u,f]of r)for(let m=0;m<d.length;m+=u){let y=d[m]-t.x,g=d[m+1]-t.y-.012,x=d[m+2]-t.z,_=y*o+g*l+x*c;if(_<.035||_>s)continue;let b=y*y+g*g+x*x-_*_,v=f*(.35+.65*Math.min(1,_/.12));b<v&&(a+=.03*(1-b/v))}return a}draw(t){this.giant&&(this.giant.alert=this.alert);let e=this.st,i=e==="suck"||e==="hide"||e==="land",s=this.w,r=s.mq;r.lost=(3-this.legs)*2,r.vis(this.mode!=="dead"&&!(this.inv>0&&this.inv<1.6&&Math.sin(this.t*40)>.3)),r.step(t,{p:this.p,vel:this.v,land:i?1:0,n:i?this.n:zl,full:ct(this.load,0,1.25),suck:e==="suck"?1:0,dizzy:this.stun>0?.5:0,tuck:e==="hide"?1:0}),e==="suck"&&Math.random()<t*14&&this.belly<this.s.cap*1.3&&s.fx.add({k:4,x:this.p.x+(Math.random()-.5)*.01,y:this.p.y+.004,z:this.p.z-.01,vy:.07,s:.006,l:.35,c:[2.6,.4,.25],ad:1,a:.7});let a=this.room?.fan;if(a&&a.sp>.2&&this.mode==="play"&&Math.random()<t*34){let o=.15+Math.random()*1.6,l=(Math.random()-.5)*.5*(.4+o*.5),c=a.x+a.dir.x*o+a.dir.z*l,h=a.z+a.dir.z*o-a.dir.x*l;s.fx.add({k:1,x:c,y:Math.max(a.y-.3+Math.random()*.4,this.p.y-.15),z:h,vx:a.dir.x*1.8,vz:a.dir.z*1.8,vy:0,s:.0028,len:.1,l:.5,dr:.4,c:[.7,.9,1.4],a:.32,ad:.5})}}};var Ih="ka-1",df={best:0,far:0,eggs:0,bank:0,dead:0,runs:0,nights:0,ends:0,blood:0,perf:0,dodge:0,mult:1,big:0,wakes:0,brave:0,clean:0,quiet:0,last:0,early:0,full:0,over:0,bites:0,slaps:0,n:{},area:{},rare:{},evo:{},by:{},gene:{},kind:"ie",kseen:{ie:1},daily:{},ach:{},top:[],tut:0,set:{music:80,sfx:90,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto",inv:!1}},Z=(()=>{let n={};try{n=JSON.parse(localStorage.getItem(Ih))||{}}catch{}return{...structuredClone(df),...n,set:{...df.set,...n.set||{}}}})(),an=()=>{try{localStorage.setItem(Ih,JSON.stringify(Z))}catch{}},ff=()=>{try{localStorage.removeItem(Ih)}catch{}location.reload()};var Fe=n=>`<svg viewBox="0 0 48 48">${n}</svg>`;var Bt=(n,t="")=>`<path d="${n}"${t?` class="${t}"`:""}/>`,Lh=(n=0,t=0)=>Bt(`M${24+n} ${36+t}C${12+n} ${30+t} ${5+n} ${16+t} ${10+n} ${7+t}c9 1 16 12 14 29z`),Fv=Bt("M24 36C19 27 14 17 10 7M20 27l-9-6M17 20l-7-8"),_r={spd:Fe(Lh(4)+Bt("M28 36C23 27 18 17 14 7")+Bt("M34 12h9M36 20h8M34 28h7M31 36h6","r")),hush:Fe(Lh()+Fv+Bt("M32 14c5 4 5 16 0 20M37 9l-8 30","r")),suck:Fe(Bt("M10 6l6 6M16 12l4-3 9 9-4 4zM24 21l14 21")+Bt("M29 26l3-2M33 32l3-2")+Bt("M38 34c3 4 4 6 4 8a4 4 0 01-8 0c0-2 1-4 4-8z","f")),cap:Fe(Bt("M24 5c-3 0-5 3-5 6-7 3-10 10-10 17 0 9 7 15 15 15s15-6 15-15c0-7-3-14-10-17 0-3-2-6-5-6z")+Bt("M10 24c8 4 20 4 28 0M9 31c9 4 21 4 30 0M14 17c6 3 14 3 20 0","r")),lite:Fe(Bt("M24 6c-8 0-13 6-13 13 0 8 8 12 13 23 5-11 13-15 13-23 0-7-5-13-13-13z")+Bt("M18 20c0-4 3-7 7-7","r")+Bt("M20 44h8")),numb:Fe(Bt("M24 5c6 9 11 15 11 23a11 11 0 01-22 0c0-8 5-14 11-23z")+Bt("M19 25h6l-6 8h6M29 19h5l-5 6h5","r")),leap:Fe(Bt("M8 40h14M12 40l14-12-10-8 16-13")+Bt("M38 6v12M33 12l5-6 5 6","r")+Bt("M30 40h10")),grip:Fe(Bt("M24 6v26M12 18h24M24 32c-9 0-14-4-15-11M24 32c9 0 14-4 15-11")+Bt("M6 42h10M20 42h8M32 42h10","r")),eye:Fe(Bt("M24 8a16 16 0 100 32 16 16 0 000-32z")+Bt("M24 8v32M10 16l28 16M38 16L10 32M8 24h32","r")+Bt("M24 18a6 6 0 100 12 6 6 0 000-12z","f")),vein:Fe(Bt("M24 44V28M24 28c0-6-10-6-10-14M24 28c0-6 10-6 10-14M14 14c0-4-5-4-5-9M14 14c0-4 5-4 5-9M34 14c0-4-5-4-5-9M34 14c0-4 5-4 5-9","r")+Bt("M16 44h16")),twin:Fe(Bt("M16 12c-6 0-10 8-10 15s4 11 10 11 10-4 10-11-4-15-10-15z")+Bt("M32 10c-3 0-5 2-7 5 3 4 4 8 4 12 0 5-1 8-3 10 2 1 4 1 6 1 6 0 10-4 10-11S38 10 32 10z")+Bt("M11 27c0-4 2-7 5-8M34 18c3 1 4 4 4 7","r")),thrill:Fe(Bt("M4 26h9l4-14 7 26 6-20 4 8h10","r")+Bt("M8 8h32M8 42h32")),heal:Fe(Bt("M14 6l8 14-10 8 6 14")+Bt("M32 16v16M24 24h16","r")+Bt("M12 42h10")),deep:Fe(Bt("M5 38V22c6-6 12-6 19 0s13 6 19 0v16z")+Bt("M5 30c6-6 12-6 19 0s13 6 19 0")+Bt("M28 6h8l-8 9h8M17 10h5l-5 6h5","r")),shell:Fe(Bt("M24 5l15 6v12c0 10-6 16-15 20C15 39 9 33 9 23V11z")+Bt("M24 14v18M17 20l7-6 7 6","r")),drip:Fe(Lh(6,-4)+Bt("M10 34a3 4 0 100 8 3 4 0 000-8zM22 38a2.500 3.500 0 100 7 2.500 3.500 0 000-7zM34 32a3 4 0 100 8 3 4 0 000-8z","f")),moon:Fe(Bt("M31 6a18 18 0 100 36 21 21 0 010-36z")+Bt("M36 14v6M33 17h6M41 27v4M39 29h4","r")),last:Fe(Bt("M24 6c-4 0-6 4-6 8 0 5 2 8 2 14 0 5 1 9 4 14 3-5 4-9 4-14 0-6 2-9 2-14 0-4-2-8-6-8z")+Bt("M18 20L6 14v22M30 20l12-6v22","r")),ghost:Fe(Bt("M18 10c-5 0-9 4-9 10v20l4-4 5 4 5-4 4 4V20c0-6-4-10-9-10z")+Bt("M30 8c5 0 9 4 9 10v18l-4-3-4 3","r")+Bt("M15 21v3M21 21v3")),gold:Fe(Bt("M38 5L16 30M41 8L18 32M12 36l4-6M16 30l2 2")+Bt("M10 36a3 4 0 100 8 3 4 0 000-8z","f")+Bt("M30 26l3 6 6 1-5 4 2 6-6-3-6 3 2-6-5-4 6-1z","r")),time:Fe(Bt("M12 6h24M12 42h24M14 6c0 10 8 12 8 18s-8 8-8 18M34 6c0 10-8 12-8 18s8 8 8 18")+Bt("M19 37c2-4 8-4 10 0M20 14h8","r"))},pf=Fe(Bt("M8 20h32l-3 20H11z")+Bt("M12 27c4-3 8 3 12 0s8 3 12 0","r"));var mf=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null,gf=/^[ァ-ヶー]+$/,Ov=/^[ぁ-ん]+$/,kv=/[一-龠々]$/,Bv=/^[0-9０-９一二三四五六七八九十百千万]+$/;function Dh(n){if(!mf)return[n];let t=[];for(let{segment:e}of mf.segment(n)){let i=t[t.length-1];i!==void 0&&(/^[、。！？」』）…・-]/.test(e)||/[「『（・-]$/.test(i)||Ov.test(e)||/^出し/.test(e)&&/み$/.test(i)||gf.test(e)&&/[ァ-ヶー]$/.test(i)||/^[一-龠々]/.test(e)&&(e.length===1||Bv.test(i)||/(^|[^一-龠々])[一-龠々]$/.test(i))&&kv.test(i)||gf.test(e)&&/[一-龠々]$/.test(i)&&e.length<=2)?t[t.length-1]+=e:t.push(e)}return t}var Nh=(n,t)=>{n.textContent="";for(let e of Dh(t)){let i=document.createElement("span");i.style.display="inline-block",i.textContent=e,n.append(i)}};var et=(n,t=document)=>t.querySelector(n),hs=(n,t=document)=>t.querySelectorAll(n),Vl=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},Se=n=>Math.round(n).toLocaleString("en-US"),cs=n=>Dh(n).map(t=>`<span>${t}</span>`).join(""),zv=(n,t,e)=>{try{return n.animate(t,e)}catch{return null}},Hv=(n,t="")=>`<i class="mg ${t}" style="--x:${Di.indexOf(n)}"></i>`,xf=(n,t)=>`<span class="pips">${Array.from({length:t},(e,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</span>`,Ns=n=>!Si[n].need||Z.n[Si[n].need[0]]?.w>0,Gl=n=>{let t=Z.gene[n]||0;return t<yr.length&&Z.bank>=yr[t]},Wl=class{constructor(t){this.cb=t,this.last={};for(let e of hs("[data-act]"))this.wire(e);this.pool=Array.from({length:6},()=>{let e=Vl('<div class="pp"><b></b><small></small></div>');return et("#pops").append(e),e}),this.pi=0,this.eg=0,this.pt=Array.from({length:6},()=>{let e=Vl('<i class="vp"></i>');return et("#edge").append(e),e}),this.wp=Vl(`<i class="wp">${pf}</i>`),et("#edge").append(this.wp)}wire(t){t.addEventListener("pointerdown",()=>{this.cb.down(t),t.classList.add("dn")});for(let e of["pointerup","pointercancel","pointerleave"])t.addEventListener(e,()=>t.classList.remove("dn"));t.addEventListener("click",()=>this.cb.act(t.dataset.act,t))}fill(t,e){t.innerHTML=e;for(let i of hs("[data-act]",t))this.wire(i)}screen(t){document.body.dataset.scr=t;for(let e of hs(".scr"))e.classList.toggle("on",e.id==="s-"+t||t==="pause"&&e.id==="s-play");et("#sharev").classList.remove("on")}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}begin(t){this.last={},this.eg=t.eggs,et("#hud").classList.remove("off"),et("#q-n").textContent=bi(t.i),this.lay()}lay(){this.ew=innerWidth,this.eh=innerHeight}tick(t,e,i){{let v=t.st==="hide";if(v!==this.hd&&(this.hd=v,et("#s-play").classList.toggle("hd",v)),v){let M=i.project(t.p);et("#hid").style.transform=`translate(${M.x??M[0]}px,${M.y??M[1]}px)`}}this.eg+=(t.eggs-this.eg)*(1-Math.exp(-e*8)),Math.abs(t.eggs-this.eg)<1&&(this.eg=t.eggs),this.set("e",Math.round(this.eg),v=>et("#eg b").textContent=Se(v));let s=Math.max(0,t.quota-t.got);this.set("q",Math.ceil(s),v=>{et("#q-l").textContent=v>0?`\u3042\u3068 ${Se(v)}`:"\u4ECA\u591C\u306F \u3082\u3046\u5341\u5206",et("#eg").classList.toggle("ok",v<=0)}),this.set("qb",Math.round(ct(t.got/t.quota,0,1)*100),v=>et("#eg p i").style.transform=`scaleX(${v/100})`);let r=ct(t.clock/t.len,0,1);this.set("mo",Math.round(r*300),()=>{let M=12+r*276,S=40-Math.sin(r*Math.PI)*30;et("#moon").setAttribute("transform",`translate(${M.toFixed(1)} ${S.toFixed(1)})`),et("#arc").style.setProperty("--d",r.toFixed(3)),et("#arc").classList.toggle("low",r>.8)});let a=ct(t.alert,0,1),o=t.awake?1:a;this.eo=(this.eo??0)+(o-(this.eo??0))*(1-Math.exp(-e*12));let l=t.awake&&t.t%2.4<.1?.1:1;this.set("ey",Math.round(this.eo*l*60)+(t.level||0)*100,()=>{let v=(.03+this.eo*.97)*20*l,M=24-v*1.35+(1-this.eo)*6,S=24+v*.95+(1-this.eo)*6,p=24+(1-this.eo)*3,w=`M6 ${p}Q50 ${M*2-p} 94 ${p}Q50 ${S*2-p} 6 ${p}Z`;et("#lid").setAttribute("d",w),et("#lidc").setAttribute("d",w),et("#lid2").setAttribute("d",`M6 ${p}Q50 ${M*2-p} 94 ${p}`),et("#eye").dataset.l=t.level||0,et("#lash").style.opacity=this.eo<.3?1-this.eo*3:0}),this.set("b",Math.round(ct(t.load,0,1.3)*60),v=>{let M=v/60;et("#b-f").setAttribute("y",(106-62*Math.min(1,M)).toFixed(1)),et("#belly").classList.toggle("full",M>=1),et("#belly").style.setProperty("--sw",1+Math.min(1.2,M)*.16)}),this.set("bn",Math.round(t.belly*10*t.s.egg),v=>et("#b-n").textContent=v?Se(v):""),this.set("m",Math.round(t.mult*10),v=>{let M=et("#mul");M.textContent=v>10?`\xD7${(v/10).toFixed(1)}`:"",M.classList.remove("hit"),v>10&&(M.offsetWidth,M.classList.add("hit"))}),this.set("l",t.legs,v=>{hs("#legs path").forEach((M,S)=>M.classList.toggle("no",S>=v*2))}),this.set("sh",t.shield,v=>et("#belly").classList.toggle("sh",v>0));let c=t.near||0;this.set("nr",Math.round(c*10),v=>et("#red").style.opacity=v/10*.9),this.set("st",t.st==="suck"?1:t.st==="hide"?2:0,v=>{et("#s-play").dataset.st=v});let h=this.ew,d=this.eh,u=26,f=118,m=d-150,y=(v,M,S)=>{let[p,w,I]=i.project(M),P=p,D=w;I>1&&(P=h-p,D=d);let N=I<1&&p>-6&&p<h+6&&w>70&&w<d-40;if(N&&!S){v.style.opacity=0;return}let R=h/2,A=d*.5;if(!N){let U=P-R,B=D-A,O=Math.min((h/2-u)/Math.abs(U||1),(B<0?A-f:m-A)/Math.abs(B||1));P=R+U*O,D=A+B*O,v.style.setProperty("--a",Math.atan2(B,U)+"rad")}v.style.opacity=N?0:1,v.style.transform=`translate(${P.toFixed(1)}px,${D.toFixed(1)}px)`},g=t.st==="fly"||t.st==="esc"||t.st==="in";for(let v=0;v<6;v++){let M=t.veins[v],S=this.pt[v];M?.p&&!M.dead&&g&&t.load<.8?y(S,M.p):S.style.opacity=0}let x=t.room.nest;t.st!=="suck"&&(t.belly>1||t.met)&&!t.inNest?y(this.wp,{x:x.x,y:x.y,z:x.z}):this.wp.style.opacity=0,this.set("wh",t.load>=.8||t.met?1:0,v=>this.wp.classList.toggle("hot",!!v));let _=t.stick,b=et("#stick");_.on&&g?(b.style.opacity=1,b.style.transform=`translate(${_.ox}px,${_.oy}px)`,b.firstElementChild.style.transform=`translate(${_.x*34}px,${_.y*34}px)`):b.style.opacity=0}pop(t,e,i,s,r,a=1e3){let o=this.pool[this.pi=(this.pi+1)%this.pool.length];o.className="pp "+i,o.firstElementChild.textContent=t,o.lastElementChild.textContent=e||"";let l=Math.min(innerWidth/2,o.offsetWidth/2+10);o.style.left=ct(s,l,innerWidth-l)+"px",o.style.top=ct(r,150,innerHeight-200)+"px",o.an?.cancel(),o.an=zv(o,[{opacity:0,transform:"translate(-50%,-30%) scale(1.35)"},{opacity:1,transform:"translate(-50%,-60%) scale(1)",offset:.13},{opacity:1,transform:"translate(-50%,-85%) scale(1)",offset:.72},{opacity:0,transform:"translate(-50%,-125%) scale(1)"}],{duration:a,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"})}shout(t,e,i="",s=1700){let r=et("#shout");r.className=i,et("b",r).textContent=t,et("p",r).textContent=e||"",r.offsetWidth,r.style.setProperty("--d",s+"ms"),r.classList.add("on"),clearTimeout(this.st),this.st=setTimeout(()=>r.classList.remove("on"),s)}cap(t,e,i){let s=et("#cap");s.innerHTML=cs(t.replace(/　/g," ")),s.classList.toggle("nar",i==="nar"),s.style.setProperty("--d",Math.max(1.2,e+.5)+"s"),s.classList.remove("on"),s.offsetWidth,s.classList.add("on")}toast(t,e){let i=Vl(`<div class="to"><small>${t}</small><b>${e}</b></div>`);et("#toasts").append(i),setTimeout(()=>i.remove(),3400)}hint(t){this.set("hint",t||"",e=>{e&&Nh(et("#hint p"),e),et("#hint").classList.toggle("on",!!e)})}intro(t){let e=sn[t.who];et("#i-no").textContent=t.daily?`\u672C\u65E5\u306E\u591C\u3000${t.i+1} / ${t.order.length}`:bi(t.i),et("#i-job").textContent=e.job,et("#i-nm").textContent=e.n,Nh(et("#i-tip"),e.tip),et("#i-q").textContent=Se(t.f?.quota||t.quota||0),et("#s-intro").classList.toggle("boss",!!e.boss);let i=et("#s-intro .in");i.style.animation="none",i.offsetWidth,i.style.animation=""}clear(t,e){et("#c-no").textContent=bi(e.i)+"\u3001\u751F\u9084",et("#c-n").textContent=Se(t.got),et("#c-b").textContent=t.bonus?`\u65E9\u3058\u307E\u3044 \uFF0B${Se(t.bonus)}`:"",et("#c-t").textContent=`\u5408\u8A08 ${Se(e.eggs)}`;let i=et("#s-clear .in");i.style.animation="none",i.offsetWidth,i.style.animation=""}evo(t,e){et("#e-n").textContent=`\u6B21\u306F ${bi(e.i+1)}`,this.fill(et("#e-c"),t.map((s,r)=>{let a=ci[s],o=e.up[s]||0;return`<button class="ec r${a.r}" style="--i:${r}" data-act="take" data-k="${s}" data-snd="pick"><span class="ic">${_r[s]}</span><span class="tx"><small>${["\u3042\u308A\u3075\u308C\u305F\u5909\u7570","\u3081\u305A\u3089\u3057\u3044\u5909\u7570","\u5947\u8DE1\u306E\u5909\u7570"][a.r]}${o?`\u30FB${o+1}\u6BB5\u76EE`:""}</small><b>${a.n}</b><em>${cs(a.d)}</em></span>${a.m<9&&a.m>1?xf(o+1,a.m):""}</button>`}).join(""));let i=Object.keys(e.up);et("#e-h").innerHTML=i.map(s=>`<i class="r${ci[s].r}">${_r[s]}${e.up[s]>1?`<u>${e.up[s]}</u>`:""}</i>`).join("")}title(){et("#t-rank").textContent=ls(Z.best),et("#t-best").textContent=Se(Z.best),et("#t-far").textContent=Z.far?bi(Z.far-1)+"\u307E\u3067":"\u307E\u3060 \u98DB\u3093\u3067\u3044\u306A\u3044",et("#t-gene").classList.toggle("new",vr.some(e=>Gl(e.k))||Object.keys(Si).some(e=>Ns(e)&&!Z.kseen[e])),et("#t-dn").classList.toggle("new",!Z.daily[this.dk]),et("#t-ds").textContent=Z.daily[this.dk]?Se(Z.daily[this.dk])+"\u500B":"\u307E\u3060";let t=this.from||0;et("#t-from").hidden=Z.far<3,et("#t-from b").textContent=t?`${bi(t)}\u304B\u3089`:"\u7B2C\u4E00\u591C\u304B\u3089"}genes(){et("#g-n").textContent=Se(Z.bank),this.fill(et("#g-b"),"<h3>\u5F37\u5316<small>\u7D76\u6EC5\u3057\u3066\u3082\u3001\u306E\u3053\u308B</small></h3>"+vr.map(t=>{let e=Z.gene[t.k]||0,i=yr[e];return`<button class="gn ${i===void 0?"mx":Z.bank>=i?"ok":""}" data-act="buy" data-k="${t.k}" data-snd="none"><span class="ic">${_r[{spd:"spd",noise:"hush",suck:"suck",cap:"cap"}[t.k]]}</span><p><b>${t.n}</b>${xf(e,5)}<small>${t.k==="noise"?`\u7FBD\u97F3 \u2212${Math.round((1-t.d**e)*100)}%`:`\uFF0B${Math.round((t.d**e-1)*100)}%`}</small></p><em>${i===void 0?"\u6975\u3081\u305F":Se(i)}</em></button>`}).join("")+"<h3>\u7A2E<small>\u3069\u306E\u868A\u3068\u3057\u3066 \u751F\u307E\u308C\u308B\u304B</small></h3>"+Object.entries(Si).map(([t,e])=>{let i=Ns(t);return`<button class="gn kd ${i?"":"lk"} ${Z.kind===t?"on":""}" data-act="kind" data-k="${t}" data-snd="${i?"pick":"no"}"><i class="dot" style="--c:${{ie:"#a87446",shima:"#d9dde6",oo:"#3fa9a0",yurei:"#b9c8ff",meka:"#d9a83a"}[t]}"></i><p><b>${i?e.n:"\uFF1F\uFF1F\uFF1F"}</b><small>${cs(i?e.d:e.need[1])}</small></p><em>${Z.kind===t?"\u9078\u629E\u4E2D":""}</em></button>`}).join(""))}zukan(t="who"){this.zt=t;for(let i of hs("#z-tabs button"))i.classList.toggle("on",i.dataset.tab===t);let e=et("#z-body");if(e.scrollTop=0,et("#z-n").textContent={who:`${Di.filter(i=>Z.n[i]).length} / 8`,area:`${Object.keys(Z.area).length} / 12`,evo:`${Object.keys(Z.evo).length} / ${Object.keys(ci).length}`,rec:"",ach:`${gr.filter(i=>Z.ach[i[0]]).length} / ${gr.length}`}[t],t==="who"&&this.fill(e,Di.map((i,s)=>{let r=Z.n[i],a=sn[i];return`<div class="rw ${r?"":"un"}">${Hv(i)}<p><small>${bi(s)}\u3000${r?a.job:"\uFF1F\uFF1F\uFF1F"}${a.boss&&r?"<u>\u5F37\u6575</u>":""}</small><b>${r?a.n:"\uFF1F\uFF1F\uFF1F"}</b><span class="tx">${r?cs(r.w?Kd[i]:"\u591C\u3092\u3053\u3048\u308B\u3068\u3001\u8840\u306E\u5473\u304C\u308F\u304B\u308B\u3002"):""}</span>${r?`<small class="st">\u3053\u3048\u305F\u591C ${r.w||0}\u3000\u7D76\u6EC5 ${r.d||0}\u3000\u6700\u9AD8 ${Se(r.b||0)}\u500B</small>`:""}</p></div>`}).join("")),t==="area"&&this.fill(e,Object.keys(Sh).map(i=>{let s=Z.area[i];return`<div class="rw ar ${s?"":"un"}"><p><b>${mr[i][2]}</b><span class="tx">${s?cs(Sh[i]):"\u307E\u3060\u3001\u5438\u3063\u3066\u3044\u306A\u3044\u3002"}</span><small class="st">${s?`\u5438\u3063\u305F\u56DE\u6570 ${s}\u3000`:""}\u91CF ${"\u25CF".repeat(Math.round(mr[i][0]*3))}\u3000\u304B\u3086\u3055 ${"\u25CF".repeat(Math.max(1,Math.round(mr[i][1]*2)))}</small></p></div>`}).join("")),t==="evo"&&this.fill(e,Object.entries(ci).map(([i,s])=>{let r=Z.evo[i];return`<div class="rw ev ${r?"":"un"} r${s.r}"><span class="ic">${_r[i]}</span><p><b>${r?s.n:"\uFF1F\uFF1F\uFF1F"}</b><span class="tx">${r?cs(s.d):"\u3000"}</span></p></div>`}).join("")+"<h3>\u3081\u305A\u3089\u3057\u3044\u591C</h3>"+Object.entries(Nl).map(([i,s])=>`<div class="rw ar ${Z.rare[i]?"":"un"}"><p><b>${Z.rare[i]?s[0]:"\uFF1F\uFF1F\uFF1F"}</b><span class="tx">${Z.rare[i]?`${s[1]}\u3000${Z.rare[i]}\u56DE`:"\u3000"}</span></p></div>`).join("")),t==="rec"){let i=Object.entries(Z.by).sort((r,a)=>a[1]-r[1]),s=Qd(Z.best);this.fill(e,`<div class="rkb"><small>\u79F0\u53F7</small><b>${ls(Z.best)}</b><small>${s?`\u6B21\u306F\u300C${s[1]}\u300D\u3000\u6700\u9AD8 ${Se(s[0])}\u500B\u3067`:"\u3053\u308C\u3088\u308A\u4E0A\u306F\u3001\u3044\u306A\u3044"}</small></div><h3>\u305F\u307E\u3054\u306E\u8A18\u9332</h3>${Z.top.length?Z.top.map((r,a)=>`<div class="rk"><u>${a+1}</u><p><b>${Se(r.e)}\u500B</b><small>${bi(r.i)}\u30FB${r.by==="end"?"\u751F\u9084":Ls(r.by,r.w)}</small></p><em>${r.d}</em></div>`).join(""):'<p class="em">\u307E\u3060\u3001\u8A18\u9332\u306F\u306A\u3044\u3002</p>'}<h3>\u7D76\u6EC5\u306E\u539F\u56E0</h3><div class="tb">${i.length?i.map(([r,a])=>`<p><span>${Ls(r)}</span><b>${a}\u56DE</b></p>`).join(""):"<p><span>\u307E\u3060\u3001\u7D76\u6EC5\u3057\u3066\u3044\u306A\u3044</span><b></b></p>"}</div><h3>\u3053\u308C\u307E\u3067</h3><div class="tb">${[["\u751F\u307E\u308C\u305F\u56DE\u6570",Se(Z.runs)+"\u56DE"],["\u3053\u3048\u305F\u591C",Se(Z.nights)+"\u591C"],["\u7523\u3093\u3060\u305F\u307E\u3054",Se(Z.eggs)+"\u500B"],["\u4E00\u5EA6\u306B\u7523\u3093\u3060\u6700\u9AD8",Se(Z.big)+"\u500B"],["\u5438\u3063\u305F\u8840",(Z.blood/1e3).toFixed(2)+"mL"],["\u523A\u3057\u305F\u3042\u3068",Se(Z.bites)+"\u304B\u6240"],["\u30AE\u30EA\u30AE\u30EA\u56DE\u907F",Se(Z.perf)+"\u56DE"],["\u6700\u9AD8\u306E\u500D\u7387","\xD7"+Z.mult.toFixed(1)],["\u3075\u3089\u308C\u305F\u624B",Se(Z.slaps)+"\u56DE"],["\u8D77\u3053\u3057\u305F\u56DE\u6570",Se(Z.wakes)+"\u56DE"]].map(([r,a])=>`<p><span>${r}</span><b>${a}</b></p>`).join("")}</div>`)}t==="ach"&&this.fill(e,gr.map(([i,s,r])=>`<div class="ac ${Z.ach[i]?"ok":""}"><i></i><p><b>${s}</b><small>${cs(r)}</small></p></div>`).join(""))}settings(){let t=Z.set;for(let e of["music","sfx","voice"])et("#v-"+e).value=t[e];for(let e of["reduce","haptic"])et("#o-"+e).classList.toggle("on",t[e]);for(let e of hs("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}result(t){let e=t.end?["\u3057\u305A\u304B\u306A\u6C34\u306E\u4E2D\u3067\u3001","\u306A\u306B\u304B\u304C\u3001\u52D5\u3044\u305F\u3002"]:wh[t.by];et("#r-h").textContent=t.end?"\u5B58\u7D9A\u306E\u8A18\u9332":"\u7D76\u6EC5\u306E\u8A18\u9332",et("#r-e").textContent=Se(t.eggs),et("#r-nw").hidden=!t.rec,et("#r-c").innerHTML=`<p><span>${t.end?"\u6700\u5F8C\u306E\u591C":"\u7D76\u6EC5\u3057\u305F\u591C"}</span><b>${bi(t.i)}<small>${sn[t.who].job}</small></b></p><p><span>${t.end?"\u7D50\u672B":"\u7D76\u6EC5\u306E\u539F\u56E0"}</span><b class="rd">${t.end?"\u751F\u9084":Ls(t.by,t.who)}</b></p><p><span>\u5438\u3063\u305F\u8840</span><b>${t.s.blood.toFixed(1)}<small>\u03BCL</small></b></p><p><span>\u30AE\u30EA\u30AE\u30EA\u56DE\u907F</span><b>${t.s.perf}<small>\u56DE</small></b></p><p><span>\u6700\u9AD8\u306E\u500D\u7387</span><b>\xD7${t.s.maxMult.toFixed(1)}</b></p>`,et("#r-t").innerHTML=e.map(s=>`<span>${s}</span>`).join("<br>"),et("#r-r").innerHTML=`<small>\u79F0\u53F7</small>${t.title}`,et("#r-g").textContent=t.end?"":t.gain,et("#s-result").classList.toggle("end",!!t.end),et("#r-u").innerHTML=Object.keys(t.up).map(s=>`<i class="r${ci[s].r}">${_r[s]}</i>`).join(""),et("#s-result [data-act=genes]").classList.toggle("new",vr.some(s=>Gl(s.k)));let i=et("#s-result .in");i.style.animation="none",i.offsetWidth,i.style.animation=""}news(t){let e=et("#prom");et("small",e).textContent=t[0],et("b",e).textContent=t[1],et("p",e).innerHTML=cs(t[2]||""),e.classList.add("on")}};async function vf(n,t,e){let r=document.createElement("canvas");r.width=1080,r.height=1620;let a=r.getContext("2d"),o=(d,u,f,m,y,g="left",x,_="Mincho")=>{a.font=`${m}px ${_}`,a.textAlign=g,a.fillStyle=y,a.fillText(d,u,f,x)};if(a.fillStyle="#05070f",a.fillRect(0,0,1080,1620),t){let u=.9152542372881356,f=t.width/t.height,m=t.width,y=t.height,g=0,x=0;f>u?(m=y*u,g=(t.width-m)/2):(y=m/u,x=ct(t.height*.5-y*.5,0,t.height-y)),a.drawImage(t,g,x,m,y,0,0,1080,1180)}let l=a.createLinearGradient(0,620,0,1190);return l.addColorStop(0,"#05070f00"),l.addColorStop(1,"#05070f"),a.fillStyle=l,a.fillRect(0,620,1080,575),l=a.createLinearGradient(0,0,0,240),l.addColorStop(0,"#05070fcc"),l.addColorStop(1,"#05070f00"),a.fillStyle=l,a.fillRect(0,0,1080,240),o(n.end?"\u5B58 \u7D9A \u306E \u8A18 \u9332":"\u7D76 \u6EC5 \u306E \u8A18 \u9332",540,110,46,"#efe6d2","center"),a.fillStyle="#d3261b",a.fillRect(500,138,80,5),(n.end?["\u3057\u305A\u304B\u306A\u6C34\u306E\u4E2D\u3067\u3001","\u306A\u306B\u304B\u304C\u3001\u52D5\u3044\u305F\u3002"]:wh[n.by]).forEach((d,u)=>o(d,540,935+u*66,48,"#efe6d2","center",960)),o("\u306E\u3053\u3057\u305F \u305F\u307E\u3054",540,1108,34,"#a9b3cc","center",600,"Gothic"),o(Se(n.eggs),540,1236,132,"#fff8e6","center",900),[["\u591C",bi(n.i)],[n.end?"\u7D50\u672B":"\u7D76\u6EC5\u306E\u539F\u56E0",n.end?"\u751F\u9084":Ls(n.by,n.who)],["\u79F0\u53F7",n.title]].forEach(([d,u],f)=>{let m=190+f*350;o(d,m,1312,28,"#8b95b0","center",300,"Gothic"),o(u,m,1366,44,f===1&&!n.end?"#ff5a48":"#efe6d2","center",326)}),a.fillStyle="#efe6d233",a.fillRect(90,1408,900,2),a.letterSpacing="14px",o("\u4EBA\u985E\u6700\u5F8C\u306E\u868A",547,1532,92,"#efe6d2","center",900),a.letterSpacing="0px",r}var yf='<div class="cd"><b>three.js 0.188</b><span>\u63CF\u753B</span><i>MIT</i></div><div class="cd"><b>ACE-Step 1.5</b><span>\u66F2\u306E\u751F\u6210\uFF08\u6B4C\u8A5E\u30FB\u7DE8\u96C6\u30FB\u30EB\u30FC\u30D7\u5316\u306F\u81EA\u4F5C\uFF09</span><i>MIT</i></div><div class="cd"><b>Irodori-TTS v5 Small</b><span>\u58F0\u306E\u751F\u6210</span><i>MIT</i></div><div class="cd"><b>FSD50K \u306E\u3046\u3061 CC0 \u306E\u97F3\u3060\u3051</b><span>\u52B9\u679C\u97F3\u306E\u6750\u6599</span><i>CC0 1.0</i></div><div class="cd"><b>MuseScore General.sf3</b><span>\u52B9\u679C\u97F3\u306B\u91CD\u306D\u305F\u697D\u5668</span><i>MIT</i></div><div class="cd"><b>Shippori Mincho B1\u3001Zen Kaku Gothic New</b><span>\u6587\u5B57\uFF08\u4F7F\u3046\u5B57\u3060\u3051\u306B\u7D5E\u3063\u3066\u53CE\u9332\uFF09</span><i>SIL OFL 1.1</i></div><p>\u7720\u308B\u5DE8\u4EBA8\u4F53\u3001\u868A\u3001\u732B\u3001\u5BDD\u5BA4\u3001\u5E03\u56E3\u3001\u9053\u5177\u3001\u753B\u9762\u3001\u30A2\u30A4\u30B3\u30F3\u3001\u984C\u5B57\u306F\u3001\u3053\u306E\u4F5C\u54C1\u306E\u305F\u3081\u306B\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u4F5C\u3063\u305F\u3082\u306E\u3002\u5199\u771F\u3084\u3001\u5B9F\u5728\u306E\u4EBA\u7269\u30FB\u5546\u54C1\u30FB\u4F1A\u793E\u306E\u7D75\u306F\u4F7F\u3063\u3066\u3044\u306A\u3044\u3002</p><p>\u767B\u5834\u3059\u308B\u4EBA\u7269\u306F\u3001\u3059\u3079\u3066\u67B6\u7A7A\u3002\u3053\u306E\u4F5C\u54C1\u3067\u3001\u868A\u306F1\u5339\u3082\u305F\u305F\u304B\u308C\u3066\u3044\u307E\u305B\u3093\u3002</p>';var Os=new URLSearchParams(location.search),Bh=Os.has("debug"),Ft=new Bl("./"),It,X,Tt="gate",_f=0,xa=null,wi=null,va=null,us="title",Sr="",Pn=0,wr=0,ks=null,Ef=0,Ti=[],Vv=0,Uh=null,Ge=0,ma=0,Cn=0,Gv=8,Mf=0,Xl=[],bf=0,cn={},Fh=0,Oe=n=>{if(Z.set.haptic)try{navigator.vibrate?.(n)}catch{}},Pt=(n,t)=>Ft.play(n,t),ce=(n,t)=>Ft.say(n,t),Wv=n=>!/^(jun|neda|yama|haya|bou|gen|haka|robo)_/.test(n||"");Ft.onSay=(n,t,e)=>wt.cap(n,t,Wv(e)?"nar":"who");var tc=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},wt=new Wl({act:(n,t)=>ti(n,t),down:n=>{Ft.init();let t=n.dataset.snd||"ui";t!=="none"&&Pt(t,{gain:.7}),Oe(8)}});wt.dk=tc();Z.autoDay!==new Date().toDateString()&&delete Z.autoQ;var qv,Xv=n=>{Os.has("q")||(qv||=new wa({save:Z,persist:an,post:It.post,apply:(t,e)=>{It.pr=t,It.q=e?.6:Z.set.q==="auto"?1:+Z.set.q,ec()}})).set(n)};function $l(){let n=Z.set;Ft.setVol({music:n.music/100,sfx:n.sfx/100,voice:n.voice/100}),It.reduce=n.reduce,document.body.classList.toggle("reduce",n.reduce),Os.has("q")?It.q!==+Os.get("q")&&(It.q=+Os.get("q"),ec()):Xv(n.q==="auto"?"auto":+n.q>=1?2:+n.q>.5?1:0)}var ec=()=>{It.size(innerWidth,innerHeight,devicePixelRatio||1),wt.lay()},Sf=0;addEventListener("resize",()=>{clearTimeout(Sf),Sf=setTimeout(ec,60)});var Yl={jun:"g1",neda:"g2",yama:"g3",haya:"g2",bou:"g3",gen:"g3",haka:"g4",robo:"g5"};function hn(n,t={}){if(!n||Sr===n&&Ft.song===n&&Ft.cur||(Sr=n,!Ft.ready))return;let e=()=>{if(Sr!==n)return;let i=t.now||!Ft.cur?void 0:Ft.nextBar(.04,t.every??.5);Ft.playSong(n,"A",{delay:.04,xfade:.06,at:i,...t})};Ft.hasSong(n)?e():Ft.loadMusic(n).then(e).catch(()=>{})}async function $v(n){for(let t of n)await Ft.loadMusic(t).catch(()=>{})}var kh=()=>({kind:Ns(Z.kind)?Z.kind:"ie",genes:Z.gene,from:wt.from||0}),Zl=()=>{let n=tc(),t=Is([...n].reduce((s,r)=>s*31+r.charCodeAt(0)|0,7)),e=[...Di],i=[];for(;i.length<3;)i.push(e.splice(Math.floor(t()*e.length),1)[0]);return i.sort((s,r)=>Di.indexOf(s)-Di.indexOf(r)),{daily:n,seed:Math.floor(t()*1e9),order:i,kind:t.pick(Object.keys(Si)),genes:{spd:2,noise:2,suck:2,cap:2}}};async function ga(n){Ft.init(),navigator.wakeLock&&!Uh&&navigator.wakeLock.request("screen").then(e=>{Uh=e,e.addEventListener("release",()=>Uh=null)}).catch(()=>{});let t=Tt==="result"||Tt==="pause";if(xa=n,wi=null,va=null,Ti=[],Hh(),Ft.stopLoops(),X.begin(n),n.daily){X.daily=n.daily;for(let e=0;e<2;e++)X.take(X.cards()[0])}for(let e=0;e<(n.from||0);e++){let i=X.cards()[0];X.take(i)}Z.runs++,Cn=!Z.tut&&!n.daily&&!n.from?1:0,an(),await Af(t)}async function Af(n){let t=++Pn;Tt="load",wt.screen("play"),et("#hud").classList.add("off");let e=X.who;if(cn={},Ft.stopLoops(),Ft.muffle(!1),Ft.ready&&(hn(Yl[e],{now:n,every:1}),Ft.trim(["title",Yl[e],"rage","evo","dead","dawn"]),$v(["rage","evo","dawn","dead"])),et("#blk").classList.add("on"),(It.who!==e||It.dirty)&&(await new Promise(r=>setTimeout(r,n?20:180)),await It.set(e)),t!==Pn)return;It.dirty=1,X.night(),X.on=!1,Rf(),X.draw(.016),wt.begin(X),et("#blk").classList.remove("on");let i=X.order[(X.i+1)%X.order.length];if(setTimeout(()=>{as("head_"+i),as("body_"+i)},2500),n){Ma();return}Tt="intro",ma=0,wt.intro(X),wt.screen("intro");let s=sn[e];Pt(s.boss?"boss":"night",{gain:.9,hall:.3}),Z.met?.[e]?s.boss&&Math.random()<.4&&ce("boss",{prio:3,delay:.5}):ce(e,{prio:4,delay:.5}),(Z.met||={})[e]=1}function Rf(){let n=Si[X.kind].tint;for(let t of[It.mq.body,It.mq.abd])t.material.o?.aC&&t.material.o.aC.value.set(...n?n.slice(0,3).map(e=>.45+e*.75):[1,1,1])}function Ma(){Tt!=="intro"&&Tt!=="load"||(Tt="play",X.on=!0,wt.screen("play"),et("#hud").classList.remove("off"),It.eyeOn=null,Gv=7,X.i===X.from&&(wt.shout(bi(X.i),X.daily?"\u672C\u65E5\u306E\u591C":"","n",1300),Cn||ce("go",{chance:.5,prio:1,delay:.2})),Pt("go",{gain:.8}),Oe(14))}async function Jl(){if(X.next(),X.daily&&X.i>=X.order.length)return ya(!0);if(!X.daily&&X.i===Di.length)return Cf();await Af()}function ya(n){let t=X.stats,e=Math.round(X.eggs),i=n?"end":t.by,s=X.order[Math.min(X.i,n?X.i-1:X.i)%X.order.length],r=n?X.i-1:X.i,a=ls(Z.best),o=!1;if(X.daily){o=e>(Z.daily[X.daily]||0),o&&(Z.daily[X.daily]=e);let l=Object.keys(Z.daily).sort();for(;l.length>40;)delete Z.daily[l.shift()]}else if(o=e>Z.best&&e>0,Z.best=Math.max(Z.best,e),Z.top.push({e,i:r,w:s,by:i,d:tc().slice(5).replace("-","/")}),Z.top.sort((l,c)=>c.e-l.e),Z.top.length=Math.min(5,Z.top.length),!n){Z.dead++,Z.by[i]=(Z.by[i]||0)+1;let l=Z.n[s]||={};l.d=(l.d||0)+1}zh(t,e),ls(Z.best)!==a&&Ti.push(["\u65B0\u3057\u3044\u79F0\u53F7",ls(Z.best),"\u3044\u3061\u3070\u3093\u591A\u304F\u306E\u305F\u307E\u3054\u304C\u3001\u540D\u524D\u3092\u5909\u3048\u305F\u3002"]),Kl(),an(),wi={eggs:e,end:!!n,by:i,who:s,i:r,s:t,rec:o,up:{...X.up},title:ls(Z.best),gain:`\u907A\u4F1D\u5B50\u306B\u4F7F\u3048\u308B \u305F\u307E\u3054 ${Se(Z.bank)}`,daily:X.daily},Tt="result",wt.result(wi),wt.screen("result"),o?(Pt("record",{gain:1,hall:.3}),ce("rec",{prio:3,delay:1})):Pt("page",{gain:.6}),Ti.length&&setTimeout(()=>Tt==="result"&&_a(),1500),Bh&&(window.res=wi)}function zh(n,t){let e=n.banked||0;Z.bank+=t-e,Z.eggs+=t-e,n.banked=t;for(let[i,s]of[["blood",n.blood],["perf",n.perf],["dodge",n.dodge],["bites",n.bites],["slaps",n.slaps],["wakes",n.wakes]])Z[i]+=s-(n["_"+i]||0),n["_"+i]=s;Z.mult=Math.max(Z.mult,n.maxMult),Z.big=Math.max(Z.big,n.max),Z.over=Math.max(Z.over,n.over);for(let i in n.area)Z.area[i]=(Z.area[i]||0)+n.area[i];n.area={};for(let i of n.rares)Z.rare[i]=(Z.rare[i]||0)+1;n.rares=[];for(let i in X.up)Z.evo[i]=1;Z.far=Math.max(Z.far,X.daily?0:X.mode==="clear"?X.i+2:X.i+1)}function Kl(){for(let n of gr)!Z.ach[n[0]]&&n[3](Z)&&(Z.ach[n[0]]=tc(),Tt==="play"?(wt.toast("\u5B9F\u7E3E",n[1]),Pt("ach",{gain:.7,hall:.2})):Ti.push(["\u5B9F\u7E3E",n[1],n[2]]));for(let n in Si)Ns(n)&&!Z.kseen[n]&&!Ti.some(t=>t[1]===Si[n].n)&&(Z.kseen[n]=1,Ti.push(["\u65B0\u3057\u3044\u7A2E",Si[n].n,Si[n].d+"\u3002\u907A\u4F1D\u5B50\u306E\u753B\u9762\u3067 \u3048\u3089\u3079\u308B\u3002"]))}function _a(){Ti.length&&(wt.news(Ti[0]),Pt("unlock",{gain:.9,hall:.4}),Oe([30,30,60]))}async function Cf(){let n=++Pn;Tt="ending",Z.ends++,wt.screen("ending"),et("#end").className="",Ft.stopLoops(),hn("ending",{now:1}),X.mode="title",X.on=!1,It.eyeOn=null,Hh();for(let e=0;e<11;e++){let i=new xr(It.scene);i.sc=.05+.02*Math.random(),Xl.push({m:i,a:Math.random()*6.28,r:.08+.5*Math.random(),y:.02,vy:.05+.08*Math.random(),d:3.2+e*.42,s:(Math.random()<.5?-1:1)*(.5+.7*Math.random()),p:new ft,v:new ft}),i.vis(!1)}Ge=0;let t=[[.8,0],[4.6,1],[8.6,2]];for(let[e,i]of t)Fs(e,()=>ce("ending",{prio:6,i}),n);Fs(5.2,()=>{et("#end").classList.add("t1")},n),Fs(10.5,()=>{et("#end").classList.add("t2")},n),Fs(7,()=>{va=jl()},n)}var Fs=(n,t,e)=>setTimeout(()=>e===Pn&&!document.hidden&&t(),n*1e3);function Hh(){for(let n of Xl)It.scene.remove(n.m.g),n.m.free?.();Xl=[]}var jl=()=>{try{It.render();let n=document.createElement("canvas");return n.width=It.cv.width,n.height=It.cv.height,n.getContext("2d").drawImage(It.cv,0,0),n}catch{return null}},Ql=et("#s-play"),ds=null,ic=()=>Tt==="play"&&X.mode==="play";Ql.addEventListener("pointerdown",n=>{if(!n.target.closest("button")&&!(!ic()||ds!==null)){Ft.init(),ds=n.pointerId;try{Ql.setPointerCapture(ds)}catch{}X.down(n.clientX,n.clientY)}});Ql.addEventListener("pointermove",n=>{if(n.pointerId===ds){let t=n.getCoalescedEvents?.()||[];X.move(n.clientX,n.clientY)}});var Yv=n=>{n.pointerId===ds&&(ds=null,X.upp())};for(let n of["pointerup","pointercancel","lostpointercapture"])Ql.addEventListener(n,Yv);et("#s-intro").addEventListener("pointerdown",n=>{ma>.35&&!n.target.closest("button")&&Ma()});et("#s-ending").addEventListener("pointerdown",()=>{Ge>11&&ti("endgo")});for(let n of["touchmove","gesturestart","dblclick","contextmenu","selectstart"])document.addEventListener(n,t=>{t.target.closest?.(".sc,input,#sharev img")||t.preventDefault()},{passive:!1});var ln={};function Pf(){let n=(ln.ArrowRight||ln.d?1:0)-(ln.ArrowLeft||ln.a?1:0),t=(ln.ArrowDown||ln.s?1:0)-(ln.ArrowUp||ln.w?1:0);if(!ic())return;let e=X.stick;n||t||ln[" "]?(e.on||X.down(innerWidth/2,innerHeight*.7),n||t?(e.x=n,e.y=t,e.still=0,(X.onBody()||X.st==="hide")&&X.escape()):e.x=e.y=0):e.on&&ds===null&&X.upp()}addEventListener("keydown",n=>{if(!n.repeat){if(n.key==="Escape"||n.key==="p"){Tt==="play"?ti("pause"):Tt==="pause"&&ti("resume");return}if(n.key==="Enter"||n.key===" "){if(Tt==="intro")return Ma();if(Tt==="title"&&n.key==="Enter")return ti("fly");if(Tt==="result"&&n.key==="Enter")return ti("retry")}ln[n.key]=1,Pf()}});addEventListener("keyup",n=>{delete ln[n.key],Pf()});var pa=n=>It.project(n),qn=()=>pa(X.p),wf=n=>ct(((n??X.p.x)-X.p.x)*1.4,-.8,.8),on=()=>X.who,ql=n=>et("#s-play").classList.toggle("over",n),Tf={night(){ql(!1)},level({a:n,b:t}){n>(t??0)&&n<3&&(Pt("lvl",{gain:.5+n*.2,rate:n>1?1.12:1,vary:0}),Oe(12))},stir(){ce(on()+"_stir",{prio:1,gap:5}),Pt("stir",{gain:.5})},talk(){ce(on()+"_talk",{prio:1,gap:7,hall:.1})},ear(){ce("ear",{prio:2,gap:20}),wt.pop("\u8033\uFF01","\u7FBD\u97F3\u304C \u304D\u3053\u3048\u308B","r",...qn()),Oe([10,20,10])},land(){Pt("land",{gain:.5})},suck({a:n}){Pt("stab",{gain:.6}),Oe(16),!Z.area[n]&&!cn["a"+n]&&(cn["a"+n]=1),!cn.first&&!Z.blood&&(cn.first=1,ce("first",{prio:2,delay:.4}))},dry(){wt.pop("\u304B\u308C\u305F","\u5225\u306E\u5834\u6240\u3078","",...qn())},greedy(){ce("greedy",{prio:1,chance:.4,gap:16})},full(){Z.full++,Pt("full",{gain:.9}),ce("full",{prio:2,chance:.5,gap:14}),wt.pop("\u6E80\u8179","\u3053\u3053\u304B\u3089\u5148\u306F 2\u500D\u3001\u3067\u3082 \u91CD\u3044","g",...qn(),1500),Oe([20,30,40])},esc({was:n}){Pt("zip",{gain:n==="suck"?.9:.55,rate:ct(1.15-X.weight*.3,.75,1.2)}),Oe(12),Cn===3&&n==="suck"&&(Cn=4)},hide(){Pt("cloth",{gain:.8}),ce("hide",{prio:1,chance:.4,gap:18}),cn.hd||(cn.hd=1,wt.pop("\u304B\u304F\u308C\u305F","\u8B66\u6212\u304C \u65E9\u304F\u4E0B\u304C\u308B","b",...qn(),1300))},stuffy(){wt.pop("\u3080\u3057\u6691\u3044","","r",...qn()),Pt("stuffy",{gain:.7})},swing({T:n,clap:t,x:e,tool:i}){Ft.play(i==="tool_hashi"?"chopUp":"swing",{gain:.75,rate:ct(1/n,.8,1.7),pan:wf(e),vary:.03}),Math.random()<.5&&ce(on()+"_swat",{prio:2,gap:3.2,delay:Math.max(0,n-.45)})},lock({k:n}){n!=="rocket"?Pt("fall",{gain:.7}):Pt("jetFall",{gain:.8})},slam({k:n,x:t,soft:e,tool:i}){Pt(i==="tool_hashi"?"chop":i==="tool_racket"?"racket":n==="clap"?"clap":n==="rocket"?"rocketHit":e?"thud":on()==="robo"?"steel":"slap",{gain:1,pan:wf(t)*.5}),on()==="yama"&&Pt("thud",{gain:.8}),Oe(e?10:[30,10,20])},miss(){Math.random()<.3&&ce(on()+"_miss",{prio:1,gap:9,delay:.5})},dodge({k:n,add:t,by:e}){let[i,s]=qn();n>1?(Pt("dodge",{gain:1,hall:.3}),wt.pop("\u30AE\u30EA\u30AE\u30EA\u56DE\u907F",`\u500D\u7387 \uFF0B${t.toFixed(1)}`,"g big",i,s-30,1200),ce("dodge",{prio:2,chance:.55,gap:6,delay:.1}),Oe([12,24,12]),Z.set.reduce||Oh("#flash",.22,"#cfe0ff")):(Pt("whiff",{gain:.7}),wt.pop("\u56DE\u907F",`\uFF0B${t.toFixed(1)}`,"b",i,s-20,800))},hit({by:n,legs:t}){Pt("hurt",{gain:1}),Ft.dip(.35),Oe([60,40,90]),wt.shout("\u811A\u3092\u3001\u3046\u3057\u306A\u3063\u305F",`\u306E\u3053\u308A ${t*2}\u672C`,"r",1500),ce("hit",{prio:4,delay:.15}),ce(on()+"_got",{prio:1,chance:.3,delay:1.4}),Oh("#flash",.5,"#d3261b")},shield(){Pt("shield",{gain:1,hall:.4}),wt.pop("\u3059\u308A\u629C\u3051\u305F","\u3054\u5148\u7956\u306E\u5B88\u308A","b",...qn(),1300),Oe([20,20,40])},bank({e:n,m:t,full:e}){let[i,s]=qn();Pt("bank",{gain:.9,hall:.2});for(let r=0;r<Math.min(7,2+n/200);r++)Pt("egg",{gain:.5,when:Ft.now(.1+r*.07),rate:1+r*.06,vary:.02});wt.pop(`\uFF0B${Se(n)}`,t>1?`\xD7${t.toFixed(1)}`:"\u305F\u307E\u3054","e"+(e?" big":""),i,s-34,1400),ce(n>=900?"bankbig":"bank",{prio:2,chance:n>=900?1:.3,gap:9,delay:.2}),Oe([10,30,10,30,10]),Cn&&(Cn=0,Z.tut=1),Z.big=Math.max(Z.big,n),Kl()},quota(){Pt("quota",{gain:.9,hall:.35}),wt.shout("\u4ECA\u591C\u306E \u3076\u3093\u306F \u305F\u308A\u305F","\u6C34\u306E\u4E0A\u3067 \u3058\u3063\u3068\u3059\u308B\u3068 \u5E30\u308C\u308B","g",2300),ce("quota",{prio:3,delay:.5})},phone(){Pt("phone",{gain:.7}),ce("jun_stir",{prio:1,chance:.3}),wt.toast("\u96FB\u8A71\u304C \u3075\u308B\u3048\u305F","\u90E8\u5C4B\u304C \u660E\u308B\u3044\u9593\u306F \u76EE\u7ACB\u3064")},gust(){Pt("gust",{gain:.9}),wt.pop("\u3044\u3073\u304D\u306E \u5D50","","b",...pa(X.giant.mouth),1200)},combo3(){wt.pop("\u4E09\u9023\u6253","","r",...pa(X.giant.hp),1e3)},beat(n){Pt("moku",{gain:.9,rate:1+(n||0)*.02,vary:0,hall:.2})},katsu(){Pt("katsu",{gain:1,hall:.5}),ce("bou_swat",{prio:5}),Oe([20,20,60])},stunned(){wt.pop("\u3057\u3073\u308C\u305F","","r",...qn()),Pt("stun",{gain:.8})},still(){Ft.dip(1),Pt("still",{gain:.8,hall:.5}),ce("gen_talk",{prio:2}),wt.toast("\u5BDD\u606F\u304C\u3001\u6B62\u307E\u3063\u305F","\u7BB8\u304C \u4E8C\u5EA6\u6765\u308B\u3002\u306F\u306A\u308C\u308D","r",1400)},spray(){Pt("spray",{gain:.8,when:Ft.now(.6)}),ce("haka_swat",{prio:2,gap:3})},zapOn(){Pt("zapOn",{gain:.8}),wt.toast("\u8A98\u86FE\u706F","\u9752\u3044\u5149\u306B \u5438\u3044\u3088\u305B\u3089\u308C\u308B")},scan(){Pt("scan",{gain:.8}),wt.toast("\u7D22\u6575\u30E9\u30A4\u30C8","\u8D64\u3044\u5149\u306B \u5F53\u305F\u308B\u306A")},locked(){Pt("locked",{gain:.9,vary:0}),ce("robo_swat",{prio:3})},rocket(){Pt("rocket",{gain:.9})},snort(){Pt("snort",{gain:.9}),wt.pop("\uFF01","","r",...pa(X.giant.nose),700),Oe([10,40,10])},roll(){Pt("roll",{gain:1}),Oe([20,10,40])},twitch(){Pt("twitch",{gain:.6})},kick(){Pt("kick",{gain:.9})},paw(){Pt("meow",{gain:.8})},lightsOn(){Pt("lights",{gain:.7}),wt.toast("\u5FA9\u65E7","\u98A8\u304C \u3082\u3069\u3063\u305F")},wake(){Ft.dip(.5),Pt("wake",{gain:1,hall:.3}),Pt("sheet",{gain:.8}),hn("rage",{every:.25}),wt.shout("\u8D77\u304D\u305F\uFF01","\u5E03\u56E3\u304B\u3001\u9060\u304F\u3078","r",1500),ce(on()+"_wake",{prio:5,delay:.25}),Oe([50,30,50,30,90]),Math.random()<.5&&ce("wake",{prio:2,delay:1.8})},sleep(){hn(Yl[on()],{every:.5}),Pt("down",{gain:.7}),ce(on()+"_miss",{prio:3}),ce("calm",{prio:1,delay:1.8,chance:.5}),wt.pop("\u307E\u305F \u7720\u3063\u305F","","b",...pa(X.giant.hp),1200)},rare(n){let t=Nl[n];Pt("rare",{gain:.9,hall:.4}),wt.shout(t[0],t[1],"n",1900),ce(n,{prio:3,delay:.3}),n==="blackout"&&Pt("lights",{gain:1}),n==="cat"&&Pt("meow",{gain:.9,when:Ft.now(.4)})},dead({by:n}){ql(!0);let t=Pn;Ft.stopLoops(),Ft.tapeStop(.4),Sr="",Pt(n==="gen"?"chop":"pechin",{gain:1,hall:.5}),Oe([120,60,40]),Oh("#flash",.9,"#fff6e0"),et("#hud").classList.add("off"),wt.hint(null),ce(on()+"_got",{prio:6,delay:.7}),Fs(.55,()=>{va=jl()},t),Fs(1.7,()=>hn("dead",{now:1}),t),wr=3.1,ks=()=>{ce("dead",{prio:6}),ya(!1)}},late(){ql(!0);let n=Pn;Ft.stopLoops(),wt.hint(null),et("#hud").classList.add("off"),Pt("birds",{gain:.8}),Ft.tapeStop(.9),Sr="",wt.shout("\u591C\u304C\u3001\u660E\u3051\u305F","\u305F\u307E\u3054\u304C \u305F\u308A\u306A\u3044","r",2400),ce("late",{prio:5,delay:.4}),Fs(1.4,()=>{va=jl(),hn("dead",{now:1})},n),wr=3.4,ks=()=>ya(!1)},clear(n){ql(!0),Ft.stopLoops(),wt.hint(null),et("#hud").classList.add("off");let t=n.who,e=Z.n[t]||={};e.w=(e.w||0)+1,e.b=Math.max(e.b||0,n.got),Z.nights++;let i=X.stats;i.wakes===(i.w0||0)&&Z.clean++,i.slaps===(i.s0||0)&&Z.quiet++,X.legs===1&&Z.last++,Z.early=Math.max(Z.early,n.early),i.w0=i.wakes,i.s0=i.slaps,zh(i,Math.round(X.eggs)),Kl(),an(),Pt("dawn",{gain:.9,hall:.3}),Pt("birds",{gain:.7}),hn("dawn",{every:.25}),ce("dawn",{prio:3,delay:.6}),Tt="clear",wt.clear(n,X),wt.screen("clear"),wr=3,ks=If}},Oh=(n,t,e)=>{Z.set.reduce&&(t*=.25);let i=et(n);i.style.background=e;try{i.animate([{opacity:t},{opacity:0}],{duration:320,easing:"ease-out"})}catch{}};function If(){if(X.daily?X.i+1>=X.order.length:X.i+1===Di.length)return Ti.length?(_a(),ks=null,ti.nx=Jl):Jl();Tt="evo";let n=X.cards();X.offer=n,wt.evo(n,X),wt.screen("evo"),hn("evo",{every:.5});for(let t=0;t<3;t++)Pt("card",{gain:.7,when:Ft.now(t*.11),rate:1+t*.05});ce("evo",{prio:2,chance:.4,delay:.4}),Ti.length&&setTimeout(()=>Tt==="evo"&&_a(),500)}var Us=n=>{Tt=n,wt.screen(n)};function Vh(){let n=innerWidth/innerHeight;It.eyeOn=null,It.focus={x:.04,y:.8,z:-.4,d:1.42,pitch:.34,yaw:.22+Math.sin(Ge*.13)*.1,k:3,fov:56,up:.1,near:.62,blur:.8}}async function Mr(){let n=++Pn;if(Tt="title",xa=null,ks=null,wr=0,wt.hint(null),Hh(),wt.title(),wt.screen("title"),Ft.muffle(!1),Ft.stopLoops(),hn("title",{now:1}),X.on=!1,X.mode="title",It.dirty){if(et("#blk").classList.add("on"),await new Promise(t=>setTimeout(t,200)),await It.set("jun"),It.dirty=0,n!==Pn)return;et("#blk").classList.remove("on")}X.legs=3,X.inv=0,X.st="fly",Gh(),Vh()}var Gh=()=>{let n=X.kind;X.kind=Ns(Z.kind)?Z.kind:"ie",Rf(),X.kind=n||"ie"};async function Zv(){let n=await Jv(),t=await vf(wi,va,n),e=await new Promise(s=>t.toBlob(s,"image/jpeg",.92));ti.file=new File([e],"ka.jpg",{type:"image/jpeg"}),ti.text=`${wi.end?"\u4EBA\u985E\u6700\u5F8C\u306E\u868A\u3001\u751F\u9084\u3002":`\u4EBA\u985E\u6700\u5F8C\u306E\u868A\u3001${bi(wi.i)}\u306B${Ls(wi.by,wi.who)}\u3067\u7D76\u6EC5\u3002`}\u306E\u3053\u3057\u305F \u305F\u307E\u3054 ${Se(wi.eggs)}\u500B #\u4EBA\u985E\u6700\u5F8C\u306E\u868A`;let i=et("#sharev img");i.src.startsWith("blob:")&&URL.revokeObjectURL(i.src),i.src=URL.createObjectURL(e),await Promise.race([i.decode().catch(()=>{}),new Promise(s=>setTimeout(s,400))]),Tt==="result"&&et("#sharev").classList.add("on")}var Jv=async()=>{let n=et("#s-title .lg");if(!n)return null;try{let t=new Image,e=n.viewBox.baseVal,i=n.cloneNode(!0);return i.setAttribute("width",e.width*2),i.setAttribute("height",e.height*2),i.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(i)),await t.decode(),t}catch{return null}};function ti(n,t){if(!(Ef>performance.now())){if(n==="fly")ga(kh());else if(n==="retry")ga(wi?.daily||xa?.daily?Zl():kh());else if(n==="daily")ga(Zl());else if(n==="home")Mr();else if(n==="from"){let e=[0,2,4,6,7].filter(i=>i===0||Z.far>i);wt.from=e[(e.indexOf(wt.from||0)+1)%e.length],wt.title()}else if(n==="take"){if(Tt!=="evo")return;let e=t.dataset.k;X.take(e),Z.evo[e]=1,hs("#e-c .ec").forEach(s=>s.classList.add(s===t?"sel":"no")),Pt("evolve",{gain:.9,hall:.3}),Oe([20,30,50]),Tt="evo2";let i=Pn;setTimeout(()=>i===Pn&&Jl(),520)}else if(n==="genes")Tt==="result"?us="result":us="title",wt.genes(),Us("genes");else if(n==="gback")us==="result"?(wt.result(wi),Us("result")):Mr();else if(n==="buy"){let e=t.dataset.k,i=Z.gene[e]||0;Gl(e)?(Z.bank-=yr[i],Z.gene[e]=i+1,Pt("gene",{gain:.9,hall:.2}),Oe([15,20,40]),Kl(),an(),wt.genes(),Ti.length&&_a()):(Pt("no",{gain:.7}),Oe([20,30,20]))}else if(n==="kind"){let e=t.dataset.k;Ns(e)&&(Z.kind=e,Z.kseen[e]=1,an(),Gh(),wt.genes())}else if(n==="zukan")wt.zukan(),Us("zukan");else if(n==="tab")wt.zukan(t.dataset.tab);else if(n==="settings")us=Tt==="pause"?"pause":Tt==="credits"?us:"title",wt.settings(),Us("settings");else if(n==="sback")us==="pause"?Us("pause"):Mr();else if(n==="credits")et("#cr").innerHTML=yf,Us("credits");else if(n==="reduce"||n==="haptic")Z.set[n]=!Z.set[n],n==="haptic"&&Oe(30);else if(n==="q")Z.set.q=t.dataset.q;else if(n==="wipe")confirm("\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3057\u307E\u3059\u304B\uFF1F")&&ff();else if(n==="pause"){if(ic()){X.stick.on=0,ds=null,Tt="pause",wt.screen("pause"),Ft.muffle(!0);for(let e in Ft.loops)Ft.loop(e,0)}}else if(n==="resume")Us("play"),Ft.muffle(!1);else if(n==="giveup")zh(X.stats,Math.round(X.eggs)),an(),Mr();else if(n==="prclose"){if(et("#prom").classList.remove("on"),Ti.shift(),Ti.length)setTimeout(_a,160);else if(ti.nx){let e=ti.nx;ti.nx=null,e()}}else if(n==="endgo")Tt==="ending"&&ya(!0);else if(n==="share")wi&&Zv();else if(n==="shclose")et("#sharev").classList.remove("on");else if(n==="shgo")if(navigator.canShare?.({files:[ti.file]}))navigator.share({files:[ti.file],text:ti.text}).catch(()=>{});else{let e=document.createElement("a");e.href=et("#sharev img").src,e.download="ka.jpg",e.click()}["reduce","haptic","q"].includes(n)&&(an(),$l(),wt.settings())}}for(let n of["music","sfx","voice"]){let t=et("#v-"+n);t.addEventListener("input",()=>{Z.set[n]=+t.value,$l()}),t.addEventListener("change",()=>{an(),n==="sfx"&&Pt("slap"),n==="voice"&&ce("dodge",{prio:9})})}function Kv(){if(!Cn)return wt.hint(null);let n=X.st;if(X.atk.some(e=>e.t>.15&&!e.done)&&X.onBody())return wt.hint("\u624B\u304C\u6765\u308B\u3002\u6307\u3092 \u306F\u306A\u3059\uFF01");if(n==="suck")return Cn<3&&(Cn=3),wt.hint(X.load<.5?"\u9577\u62BC\u3057\u306E\u307E\u307E\u3001\u5438\u3046":"\u6307\u3092 \u306F\u306A\u3059\u3068\u3001\u9003\u3052\u308B");if(X.belly>6)return wt.hint("\u6C34\u3078\u5E30\u308B\u3068\u3001\u8840\u304C \u305F\u307E\u3054\u306B\u306A\u308B");let t=9;for(let e of X.veins)e.p&&!e.dead&&(t=Math.min(t,Math.hypot(e.p.x-X.p.x,e.p.z-X.p.z)));if(t<.1)return wt.hint("\u3053\u3053\u3067 \u6307\u3092 \u3068\u3081\u3066\u3001\u9577\u62BC\u3057");if(X.clock<1.1&&!X.stick.on)return wt.hint("\u30C9\u30E9\u30C3\u30B0\u3067 \u98DB\u3076");wt.hint(t<.5?"\u8D64\u3044\u8F2A\u306E \u4E0A\u3078":"\u8D64\u3044\u77E2\u5370\u306E \u307B\u3046\u3078\u3001\u30C9\u30E9\u30C3\u30B0")}function jv(n){if(!Ft.ready)return;let t=Tt==="play"&&X.mode==="play",e=X.st,i=It.giant;if(i&&!X.awake&&!i.robo&&Tt!=="result"&&Tt!=="ending"){let l=Math.sin(i.br)>0?1:-1;if(l!==Mf){Mf=l;let c=ct(1.5-X.p.distanceTo(i.mouth),.25,1);Pt(l>0?"snoreIn":"snoreOut",{gain:(Tt==="play"?.55:.32)*c*(i.snore??1),rate:{yama:.82,jun:1.14,gen:.95,haka:1.05}[X.who]||1,vary:.03,pan:ct((i.mouth.x-X.p.x)*.8,-.5,.5)})}}let s=t&&e!=="suck"&&e!=="hide"&&e!=="land"&&e!=="in"||Tt==="title"&&0,r=Math.hypot(X.v.x,X.v.z);if(Fh=Ht(Fh,s?.34+ct(r,0,1.4)*.3:0,12,n),Tt==="pause")return;Ft.loop("wing",Fh*X.s.noise**.5,ct(1+r*.1-X.weight*.22+(X.st==="esc"?.22:0),.7,1.4)),Ft.loop("suckL",t&&e==="suck"&&X.belly<X.s.cap*1.29?.55:0,1-X.load*.16);let a=It.room?.fan;a&&t?Ft.loop("fan",ct(.55-.22*Math.hypot(X.p.x-a.x,X.p.z-a.z),.06,.4)*a.sp+(X.windK||0)*.5):Ft.loops.fan&&Ft.loop("fan",0),Ft.loop("night",t?.16*(1-It.dawn*.5):Tt==="title"?.2:0);let o=t?ct((X.alert-.45)*1.5,0,.7)+(X.near||0)*.3:0;o>.05&&(bf-=n)<=0&&(bf=Qv(.95,.42,o),Pt("heart",{gain:.35+o*.6,vary:.01})),Ft.loop("zapL",t&&X.zap?.t>.6?.4:0),Ft.loop("gasL",t&&X.cloud.some(l=>l.t>l.warn)?.3:0)}var Qv=(n,t,e)=>n+(t-n)*e;function br(n){br.manual||requestAnimationFrame(br);let t=ct((n-_f)/1e3||0,0,.1);if(_f=n,document.hidden||!It?.room||!X||(br.fix&&(t=br.fix),Tt==="pause"||Tt==="load"||us==="pause"&&(Tt==="settings"||Tt==="credits")))return;let e=Tt==="zukan"||Tt==="genes"||Tt==="settings"||Tt==="credits"||Tt==="result"&&Ge>1e9;if(e&&Vv++%30)return;Ge+=t;let i=Math.min(t,.05);if(jv(t),(Tt==="play"||Tt==="clear"||Tt==="evo"||Tt==="evo2"||Tt==="result"&&X.mode!=="title")&&(i=X.step(i)??i,X.draw(i),(Tt==="evo"||Tt==="evo2"||Tt==="result")&&It.focus&&(It.focus.blur=1)),Tt==="intro"){ma+=t;let s=It.giant,r=ma;It.focus=r<1.55?{x:s.hp.x,y:s.hp.y+.02,z:s.hp.z+.1,d:.95-r*.1,pitch:.28+r*.05,yaw:.55-r*.22,k:r<.1?200:6,fov:54,blur:.8}:{x:.1,y:It.top+.2,z:.1,d:2.5-(r-1.55)*.1,pitch:.62,yaw:.22,k:2.6,blur:.3},X.mq.p=X.p,X.draw(i),ma>(Z.nights||Z.dead?3.1:3.9)&&Ma()}if(Tt==="title"||Tt==="gate"||e&&us!=="result"&&X.mode==="title"){Vh(),X.p.set(.13+Math.sin(Ge*.9)*.05,1.02+Math.sin(Ge*1.7)*.03,.34+Math.cos(Ge*.7)*.04),X.v.set(Math.cos(Ge*.9)*.14,0,-.12),X.st="fly",X.belly=0,It.mq.lost=0,It.mq.vis(!0),It.mq.step(i,{p:X.p,vel:X.v,land:0,full:.12});for(let s=0;s<6;s++)Ct.uVK.value[s]=0}if(Tt==="ending"){let s=It.room.nest;if(It.dawn=Ht(It.dawn,.8,.5,i),It.mq.vis(!0),X.p.set(s.x-.02+Math.sin(Ge*.8)*.03,s.y+.17+Math.min(.3,Ge*.02),s.z-.02),It.mq.step(i,{p:X.p,vel:X.v.set(0,0,0),full:0}),It.room.nk.value=Ht(It.room.nk.value,1.2,1,i),Math.random()<i*5&&Ge<9){let r=Math.random()*6.28,a=Math.random()*.7;It.room.ripple(Math.cos(r)*a,Math.sin(r)*a,.7),Ge>2&&Pt("egg",{gain:.35,rate:.9+Math.random()*.5})}for(let r of Xl){if(Ge<r.d)continue;let a=Ge-r.d;r.a+=i*r.s;let o=Math.min(.12+r.r*.7,a*r.vy*2.4)+Math.sin(Ge*2+r.a)*.02,l=Math.min(r.r,.03+a*.16),c=s.x+Math.cos(r.a)*l*1,h=s.z+Math.sin(r.a)*l*.8-.05;r.v.set((c-r.p.x)/Math.max(i,.001),0,(h-r.p.z)/Math.max(i,.001)).clampLength(0,.6),r.p.set(c,s.y+o,h),r.on||(r.on=1,r.m.vis(!0),It.fx.ring(c,s.y+.012,h,.01,.1,.7,[.8,1.9,2.3],1,.9),r.v.set(0,0,0)),r.m.step(i,{p:r.p,vel:r.v})}It.focus={x:s.x-.06,y:s.y+.16+Math.min(.1,Ge*.008),z:s.z,d:.72+Math.min(.4,Ge*.035),pitch:.42-Math.min(.2,Ge*.014),yaw:.45-Ge*.012,k:2,blur:.8}}if(It.step(i),It.render(),Tt==="play"&&X.mode==="play"&&(wt.tick(X,t,It),Kv(),X.len-X.clock<15&&!cn.l15&&(cn.l15=1,Pt("rooster",{gain:.5,hall:.4}),wt.toast("\u591C\u660E\u3051\u304C \u8FD1\u3044",X.met?Jd[X.who]:`\u3042\u3068 ${Se(Math.max(0,X.quota-X.got))}\u500B`)),X.awake&&X.st==="suck"&&!cn.brave&&(cn.brave=1,Z.brave++)),(Tt==="play"||Tt==="clear")&&wr>0&&(wr-=t)<=0){let s=ks;ks=null,s?.()}Ft.mix(t,{combo:9,open:Tt!=="play"?.9:ct(.55+X.alert*.5+(X.st==="suck"?.1:0),0,1),teeter:!1,pinch:!1})}document.addEventListener("visibilitychange",()=>{document.hidden&&ic()&&ti("pause")});(async()=>{let n=i=>(et("#gate .ld i").style.transform=`scaleX(${i})`,new Promise(s=>setTimeout(s,0)));try{await n(.05),await Promise.all(["20px Mincho","20px Gothic"].map(i=>document.fonts.load(i,"\u868A0").catch(()=>{}))),It=new kl(et("#c")),await It.boot(i=>n(.1+i*.6)),X=new Hl(It,(i,s)=>Tf[i]?.(s)),X.kind="ie",ec(),await n(.75),await It.set("jun"),$l(),Gh(),Vh(),It.focus.k=400,X.p.set(.2,.93,.02),It.mq.step(.016,{p:X.p,vel:X.v,full:.1}),It.step(.016),It.render(),await n(1)}catch(i){console.error(i),et("#sg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044";return}et("#gate").classList.add("rdy"),et("#sg").textContent="\u3055\u308F\u308B\u3068\u3001\u591C";let t=0,e=()=>{t||(t=1,Ft.init(),et("#gate").classList.add("off"),Ft.load().then(()=>{if($l(),Sr="",Tt==="title"){let i=Ft.nextLen("title");ce("title",{delay:.5,prio:4,hall:.3}),hn("title",{now:1,delay:.5+i*.4})}else xa&&hn(Yl[X.who],{now:1})}).catch(i=>console.error(i)),setTimeout(()=>et("#gate").remove(),700),Ef=performance.now()+300,Os.get("go")==="daily"?ga(Zl()):Mr())};et("#gate").addEventListener("pointerup",e),addEventListener("keydown",e,{once:!0}),requestAnimationFrame(br),Bh&&(window.G={open:e,MODELS:Ke,U:Ct,EVO:ci,WHO:sn,ORDER:Di,w:It,g:X,A:Ft,ui:wt,save:Z,act:ti,start:ga,home:Mr,frame:br,D0:kh,dailyRun:Zl,go:Ma,next:Jl,finish:ya,ending:Cf,evolve:If,snap:jl,EV:Tf,persist:an,get st(){return Tt},set st(i){Tt=i},get o(){return xa},get res(){return wi},get news(){return Ti},get tut(){return Cn}})})();("serviceWorker"in navigator&&!Bh&&location.protocol==="https:"||Os.has("sw"))&&navigator.serviceWorker?.register("sw.js").catch(()=>{});
