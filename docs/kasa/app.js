var nu=[3,2.6,2.25,1.9,1.6,1.6],Od=[1.35,2,3],ic=20.5,kd=n=>n.sort((t,e)=>t-e)[n.length>>1],ba=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=nu.map((o,l)=>({pr:Math.min(e,o),low:l===nu.length-1})).filter((o,l,h)=>o.low||!l||o.pr!==h[l-1].pr);let i=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),i(...o)),r.resize=(o,l)=>{let h=r.samples;h>2&&o>innerWidth*2.45&&(r.samples=2),s(o,l),r.samples=h};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||ic,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=ic,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,Od[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let i=kd(this.f);this.f=[],this.judge(i,t)}judge(t,e){let i=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===i){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===ic&&this.from)this.goal=t*1.15,this.good=i;else return this.settle(i,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(i)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Iu=0,Lc=1,Lu=2;var Gr=1,Du=2,Ks=3,tn=0,$e=1,Ci=2,us=0,Js=1,Wr=2,Dc=3,Nc=4,Io=5;var fs=100,Nu=101,Uu=102,Fu=103,Ou=104,ku=200,Lo=201,zu=202,Bu=203,Uc=204,Xr=205,Hu=206,Vu=207,Gu=208,Wu=209,Xu=210,qu=211,$u=212,Yu=213,Zu=214,ja=0,Qa=1,to=2,Hs=3,eo=4,io=5,no=6,so=7,Fc=0,Ku=1,Ju=2,Pi=0,Oc=1,kc=2,zc=3,Bc=4,Hc=5,Vc=6,Gc=7;var Wc=300,Mn=301,Vn=302,qr=303,$r=304,ro=1e3,$i=1001,ao=1002,Te=1003,Do=1004;var Xc=1005;var Re=1006,ju=1007;var bn=1008;var yi=1009,qc=1010,$c=1011,js=1012,No=1013,zi=1014,oi=1015,li=1016,Uo=1017,Fo=1018,ds=1020,Yc=35902,Zc=35899,Kc=1021,Jc=1022,ci=1023,Zi=1026,en=1027,Oo=1028,ko=1029,Gn=1030,zo=1031;var Bo=1033,Yr=33776,Zr=33777,Kr=33778,Jr=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,$o=37496,Yo=37488,Zo=37489,jr=37490,Ko=37491,Jo=37808,jo=37809,Qo=37810,tl=37811,el=37812,il=37813,nl=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,Qr=36285,gl=36286;var Tr=2300,oo=2301,Za=2302,Ec=2303,Ac=2400,Rc=2401,Cc=2402;var Qu=3200;var jc=0,tf=1,Bi="",Ye="srgb",os="srgb-linear",Er="linear",ue="srgb";var Ka=7680;var ef=519,nf=512,sf=513,rf=514,Qc=515,af=516,of=517,th=518,eh=519,lf=35044,Sn=35048;var ih="300 es",Ai=2e3,Ar=2001;function zd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bd.Float16Array=Float16Array);function Hd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=Vs("canvas");return n.style.display="block",n}var su={},Gs=null;function nh(...n){let t="THREE."+n.shift();Gs?Gs("log",t,...n):console.log(t,...n)}function hf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=hf(n);let t="THREE."+n.shift();if(Gs)Gs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=hf(n);let t="THREE."+n.shift();if(Gs)Gs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in su||(su[t]=!0,Gt(...n))}function uf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ff={[ja]:ja,[to]:no,[eo]:eo,[Hs]:io,[Qa]:Qa,[no]:to,[so]:so,[io]:Hs},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,lo=180/Math.PI;function ta(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Vd(n,t){return(n%t+t)%t}function sc(n,t,e){return(1-e)*n+e*t}function xl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var Wt=ch,Ji=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],c=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(c!==v||l!==f||h!==d||u!==g){let p=l*f+h*d+u*g+c*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+f*o,h=h*m+d*o,u=u*m+g*o,c=c*m+v*o}else{l=l*m+f*o,h=h*m+d*o,u=u*m+g*o,c=c*m+v*o;let y=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=y,h*=y,u*=y,c*=y}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],c=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*c+l*d-h*f,t[e+1]=l*g+u*f+h*c-o*d,t[e+2]=h*g+u*d+o*f-l*c,t[e+3]=u*g-o*c-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),c=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c-f*d*g;break;case"YXZ":this._x=f*u*c+h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c+f*d*g;break;case"ZXY":this._x=f*u*c-h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c-f*d*g;break;case"ZYX":this._x=f*u*c-h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c+f*d*g;break;case"YZX":this._x=f*u*c+h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c-f*d*g;break;case"XZY":this._x=f*u*c-h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c+f*d*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],f=i+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),c=2*(r*i-a*e);return this.x=e+l*h+a*c-o*u,this.y=i+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var O=hh,rc=new O,ru=new Ji,uh=class uh{constructor(t,e,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],E=s[4],T=s[7],S=s[2],b=s[5],x=s[8];return r[0]=a*v+o*y+l*S,r[3]=a*p+o*E+l*b,r[6]=a*m+o*T+l*x,r[1]=h*v+u*y+c*S,r[4]=h*p+u*E+c*b,r[7]=h*m+u*T+c*x,r[2]=f*v+d*y+g*S,r[5]=f*p+d*E+g*b,r[8]=f*m+d*T+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,g=e*c+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=c*v,t[1]=(s*h-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var qt=uh,ac=new qt,au=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let n={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[os]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var ie=Xd();function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Vs("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var $d=0,lc=new O,ii=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=Re,a=bn,o=ci,l=yi,h=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ta(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Wc;ii.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(d+1)/2,S=(m+1)/2,b=(u+f)/4,x=(c+v)/4,w=(g+p)/4;return E>T&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=x/i):T>S?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(c-v)*(c-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(c-v)/y,this.z=(f-u)/y,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var ae=fh,ho=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Po=class Po{constructor(t,e,i,s,r,a,o,l,h,u,c,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,u,c,f,d,g,v,p)}set(t,e,i,s,r,a,o,l,h,u,c,f,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Po().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*c,g=o*u,v=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=d+g*h,e[5]=f-v*h,e[9]=-o*l,e[2]=v-f*h,e[6]=g+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*c,g=h*u,v=h*c;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*c,g=h*u,v=h*c;e[0]=f-v*o,e[4]=-a*c,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*c,g=o*u,v=o*c;e[0]=l*u,e[4]=g*h-d,e[8]=f*h+v,e[1]=l*c,e[5]=v*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,g=o*l,v=o*h;e[0]=l*u,e[4]=v-f*c,e[8]=g*c+d,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*c+g,e[10]=f-v*c}else if(t.order==="XZY"){let f=a*l,d=a*h,g=o*l,v=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=f*c+v,e[5]=a*u,e[9]=d*c-g,e[2]=g*c-d,e[6]=o*u,e[10]=v*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,i){let s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Dn.crossVectors(i,xi),Dn.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Dn.crossVectors(i,xi)),Dn.normalize(),Sa.crossVectors(xi,Dn),s[0]=Dn.x,s[4]=Sa.x,s[8]=xi.x,s[1]=Dn.y,s[5]=Sa.y,s[9]=xi.y,s[2]=Dn.z,s[6]=Sa.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],E=i[7],T=i[11],S=i[15],b=s[0],x=s[4],w=s[8],I=s[12],R=s[1],L=s[5],D=s[9],C=s[13],F=s[2],k=s[6],W=s[10],z=s[14],K=s[3],X=s[7],j=s[11],gt=s[15];return r[0]=a*b+o*R+l*F+h*K,r[4]=a*x+o*L+l*k+h*X,r[8]=a*w+o*D+l*W+h*j,r[12]=a*I+o*C+l*z+h*gt,r[1]=u*b+c*R+f*F+d*K,r[5]=u*x+c*L+f*k+d*X,r[9]=u*w+c*D+f*W+d*j,r[13]=u*I+c*C+f*z+d*gt,r[2]=g*b+v*R+p*F+m*K,r[6]=g*x+v*L+p*k+m*X,r[10]=g*w+v*D+p*W+m*j,r[14]=g*I+v*C+p*z+m*gt,r[3]=y*b+E*R+T*F+S*K,r[7]=y*x+E*L+T*k+S*X,r[11]=y*w+E*D+T*W+S*j,r[15]=y*I+E*C+T*z+S*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15],y=l*d-h*f,E=o*d-h*c,T=o*f-l*c,S=a*d-h*u,b=a*f-l*u,x=a*c-o*u;return e*(v*y-p*E+m*T)-i*(g*y-p*S+m*b)+s*(g*E-v*S+m*x)-r*(g*T-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-i*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=e*o-i*a,E=e*l-s*a,T=e*h-r*a,S=i*l-s*o,b=i*h-r*o,x=s*h-r*l,w=u*v-c*g,I=u*p-f*g,R=u*m-d*g,L=c*p-f*v,D=c*m-d*v,C=f*m-d*p,F=y*C-E*D+T*L+S*R-b*I+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(o*C-l*D+h*L)*k,t[1]=(s*D-i*C-r*L)*k,t[2]=(v*x-p*b+m*S)*k,t[3]=(f*b-c*x-d*S)*k,t[4]=(l*R-a*C-h*I)*k,t[5]=(e*C-s*R+r*I)*k,t[6]=(p*T-g*x-m*E)*k,t[7]=(u*x-f*T+d*E)*k,t[8]=(a*D-o*R+h*w)*k,t[9]=(i*R-e*D-r*w)*k,t[10]=(g*b-v*T+m*y)*k,t[11]=(c*T-u*b-d*y)*k,t[12]=(o*I-a*L-l*w)*k,t[13]=(e*L-i*I+s*w)*k,t[14]=(v*E-g*S-p*y)*k,t[15]=(u*S-c*E+f*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,g=r*c,v=a*u,p=a*c,m=o*c,y=l*h,E=l*u,T=l*c,S=i.x,b=i.y,x=i.z;return s[0]=(1-(v+m))*S,s[1]=(d+T)*S,s[2]=(g-E)*S,s[3]=0,s[4]=(d-T)*b,s[5]=(1-(f+m))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(p-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let h=1/a,u=1/o,c=1/l;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=c,Ni.elements[9]*=c,Ni.elements[10]*=c,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ai,l=!1){let h=this.elements,u=2*r/(e-t),c=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Ai)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ar)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ai,l=!1){let h=this.elements,u=2/(e-t),c=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Ai)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ar)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Po.prototype.isMatrix4=!0;var re=Po,Es=new O,Ni=new re,Yd=new O(0,0,0),Zd=new O(1,1,1),Dn=new O,Sa=new O,xi=new O,lu=new re,cu=new Ji,On=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,hu=new O,As=new Ji,un=new re,wa=new O,_r=new O,Jd=new O,jd=new Ji,uu=new O(1,0,0),fu=new O(0,1,0),du=new O(0,0,1),pu={type:"added"},Qd={type:"removed"},Rs={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,ji=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new On,i=new Ji,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(_r,wa,this.up):un.lookAt(wa,_r,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),As.setFromRotationMatrix(un),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};ji.DEFAULT_UP=new O(0,1,0);var gn=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},is={h:0,s:0,l:0};function fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Vd(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ie.workingToColorSpace(ti.copy(this),t),Math.round(ne(ti.r*255,0,255))*65536+Math.round(ne(ti.g*255,0,255))*256+Math.round(ne(ti.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ti.copy(this),e);let i=ti.r,s=ti.g,r=ti.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Ye){ie.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,s=ti.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(is),Ui.s===0&&(Ui.h=is.h),is.s===0&&(is.h=Ui.h);let i=sc(Ui.h,is.h,e),s=sc(Ui.s,is.s,e),r=sc(Ui.l,is.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Ft;Ft.NAMES=df;var ls=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new O,fn=new O,dc=new O,dn=new O,Cs=new O,Ps=new O,mu=new O,pc=new O,mc=new O,gc=new O,xc=new ae,vc=new ae,_c=new ae,Pr=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),fn.subVectors(i,e),dc.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(fn),l=Fi.dot(dc),h=fn.dot(fn),u=fn.dot(dc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),fn.subVectors(t,e),Fi.cross(fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Fi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Ps.subVectors(r,i),pc.subVectors(t,i);let l=Cs.dot(pc),h=Ps.dot(pc);if(l<=0&&h<=0)return e.copy(i);mc.subVectors(t,s);let u=Cs.dot(mc),c=Ps.dot(mc);if(u>=0&&c<=u)return e.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Cs,a);gc.subVectors(t,r);let d=Cs.dot(gc),g=Ps.dot(gc);if(g>=0&&d<=g)return e.copy(r);let v=d*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(Ps,o);let p=u*g-d*c;if(p<=0&&c-u>=0&&d-g>=0)return mu.subVectors(r,s),o=(c-u)/(c-u+(d-g)),e.copy(s).addScaledVector(mu,o);let m=1/(p+v+f);return a=v*m,o=f*m,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),Ea.subVectors(this.max,yr),Is.subVectors(t.a,yr),Ls.subVectors(t.b,yr),Ds.subVectors(t.c,yr),!yc(ep,Is,Ls,Ds,Ea)))return!1;Nn.subVectors(Ls,Is),Un.subVectors(Ds,Ls),ns.subVectors(Is,Ds);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-ns.z,ns.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,ns.z,0,-ns.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-ns.y,ns.x,0];return yc(e,Is,Ls,Ds,Ea)?(Aa.crossVectors(Nn,Un),e=[Aa.x,Aa.y,Aa.z],yc(e,Is,Ls,Ds,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new O,new O,new O,new O,new O,new O,new O,new O],Oi=new O,Ta=new Qi,Is=new O,Ls=new O,Ds=new O,Nn=new O,Un=new O,ns=new O,yr=new O,Ea=new O,Aa=new O,ss=new O,ep=[1,0,0,0,1,0,0,0,1];function yc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),h=e.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Fe=new O,Ra=new Wt,ip=0,Pe=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var Ir=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lr=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},np=new Qi,Mr=new O,Mc=new O,kn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Mc)),this.expandByPoint(Mr.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,Ei=new re,bc=new ji,Ns=new O,vi=new Qi,br=new Qi,Xi=new O,Ca=new O,Pa=new O,ni=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,vi.min),Pa.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(vi.min,br.min),Pa.addVectors(vi.max,br.max),vi.expandByPoint(Ca),vi.expandByPoint(Pa)):(vi.expandByPoint(br.min),vi.expandByPoint(br.max))}vi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Xi.fromBufferAttribute(o,h),l&&(Ns.fromBufferAttribute(t,h),Xi.add(Ns)),s=Math.max(s,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new O,l[I]=new O;let u=new O,c=new O,f=new O,d=new Wt,g=new Wt,v=new Wt,p=new O,m=new O;function y(I,R,L){h[I]=h[R]=h[L]=1,u.fromBufferAttribute(i,I),c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),c.sub(u),f.sub(u),g.sub(d),v.sub(d);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(p.copy(c).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),m.copy(f).multiplyScalar(g.x).addScaledVector(c,-v.x).multiplyScalar(D),o[I].add(p),o[R].add(p),o[L].add(p),l[I].add(m),l[R].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,R=E.length;I<R;++I){let L=E[I],D=L.start,C=L.count;for(let F=D,k=Math.min(t.count,D+C);F<k;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new O,S=new O,b=new O,x=new O;function w(I){b.fromBufferAttribute(s,I),x.copy(b);let R=o[I];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),S.crossVectors(x,R);let D=S.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,D)}for(let I=0,R=i.count;I<R;++I)h[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,u=new O,c=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(u),l.add(u),h.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[g++]=h[d++]}return new Pe(f,u,c)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new O,rp=new O,ap=new qt,ki=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sc.subVectors(i,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ap.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,cs=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Js,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Xr,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mn=new O,wc=new O,Ia=new O,La=new O,fo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wc.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),La.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=La.dot(this.direction),l=-La.dot(Ia),h=La.lengthSq(),u=Math.abs(1-a*a),c,f,d,g;if(u>0)if(c=a*l-o,f=a*o-l,g=r*u,c>=0)if(f>=-g)if(f<=g){let v=1/u;c*=v,f*=v,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-g?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=g?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(wc).addScaledVector(Ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let i=mn.dot(this.direction),s=mn.dot(mn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(o=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,E=i.z-a.z,T=Math.abs(l),S=Math.abs(h),b=Math.abs(u),x,w,I,R,L,D,C,F,k,W,z,K;if(T>=S&&T>=b?(I=l,D=c,k=g,K=m,l>=0?(x=h,w=u,R=f,L=d,C=v,F=p,W=y,z=E):(x=u,w=h,R=d,L=f,C=p,F=v,W=E,z=y)):S>=b?(I=h,D=f,k=v,K=y,h>=0?(x=u,w=l,R=d,L=c,C=p,F=g,W=E,z=m):(x=l,w=u,R=c,L=d,C=g,F=p,W=m,z=E)):(I=u,D=d,k=p,K=E,u>=0?(x=l,w=h,R=c,L=f,C=g,F=v,W=m,z=y):(x=h,w=l,R=f,L=c,C=v,F=g,W=y,z=m)),I===0)return null;let X=x/I,j=w/I,gt=1/I,St=R-X*D,Ht=L-j*D,Y=C-X*k,at=F-j*k,wt=W-X*K,Lt=z-j*K,ht=wt*at-Lt*Y,Xt=St*Lt-Ht*wt,V=Y*Ht-at*St;if(s){if(ht<0||Xt<0||V<0)return null}else if((ht<0||Xt<0||V<0)&&(ht>0||Xt>0||V>0))return null;let yt=ht+Xt+V;if(yt===0)return null;let Zt=gt*(ht*D+Xt*k+V*K);return(yt>0?Zt<0:Zt>0)?null:this.at(Zt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},po=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new re,rs=new fo,Da=new kn,xu=new O,Na=new O,Ua=new O,Fa=new O,vu=new O,_u=new O,yu=new O,Oa=new Wt,ka=new Wt,za=new Wt,Tc=new ae,Ba=new ae,Mu=new O,Ha=new O,pe=class extends ji{constructor(t=new ni,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ba.setScalar(0);for(let h=0,u=a.length;h<u;h++){let c=l[h];c!==0&&(Tc.fromBufferAttribute(a[h],e),o?Ba.addScaledVector(Tc,c):Ba.addScaledVector(Tc.sub(i),c))}i.add(Ba)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Da.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Da,xu)===null||rs.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let T=y,S=E;T<S;T+=3){let b=o.getX(T),x=o.getX(T+1),w=o.getX(T+2);s=Va(this,m,t,i,h,u,c,b,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),E=o.getX(p+1),T=o.getX(p+2);s=Va(this,a,t,i,h,u,c,y,E,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let T=y,S=E;T<S;T+=3){let b=T,x=T+1,w=T+2;s=Va(this,m,t,i,h,u,c,b,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let y=p,E=p+1,T=p+2;s=Va(this,a,t,i,h,u,c,y,E,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lp(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===tn,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ha);return h<e.near||h>e.far?null:{distance:h,point:Ha.clone(),object:n}}function Va(n,t,e,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Na),n.getVertexAttribute("position",l,Ua),n.getVertexAttribute("position",h,Fa);let u=lp(n,t,e,i,Na,Ua,Fa,Mu);if(u){let c=new O;Pr.getBarycoord(Mu,Na,Ua,Fa,c),s&&(n.getVertexAttribute("uv",o,Oa),n.getVertexAttribute("uv",l,ka),n.getVertexAttribute("uv",h,za),u.uv=new Wt().addScaledVector(Oa,c.x).addScaledVector(ka,c.y).addScaledVector(za,c.z)),r&&(n.getVertexAttribute("uv1",o,Oa),n.getVertexAttribute("uv1",l,ka),n.getVertexAttribute("uv1",h,za),u.uv1=new Wt().addScaledVector(Oa,c.x).addScaledVector(ka,c.y).addScaledVector(za,c.z)),a&&(n.getVertexAttribute("normal",o,vu),n.getVertexAttribute("normal",l,_u),n.getVertexAttribute("normal",h,yu),u.normal=new O().addScaledVector(vu,c.x).addScaledVector(_u,c.y).addScaledVector(yu,c.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new O,materialIndex:0};Pr.getNormal(Na,Ua,Fa,f.normal),u.face=f,u.barycoord=c}return u}var vn=class extends ii{constructor(t=null,e=1,i=1,s,r,a,o,l,h=Te,u=Te,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new re,bu=new re,Ga=[],Su=new Qi,cp=new re,Sr=new pe,wr=new kn,Dr=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ze(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Su.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),wr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),bu.multiplyMatrices(i,Us),Sr.matrixWorld=bu,Sr.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(s*this.count),s,this.count,Oo,oi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new kn,hp=new Wt(.5,.5),Wa=new O,hs=class{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],E=r[13],T=r[14],S=r[15];if(s[0].setComponents(h-a,d-u,m-g,S-y).normalize(),s[1].setComponents(h+a,d+u,m+g,S+y).normalize(),s[2].setComponents(h+o,d+c,m+v,S+E).normalize(),s[3].setComponents(h-o,d-c,m-v,S-E).normalize(),i)s[4].setComponents(l,f,p,T).normalize(),s[5].setComponents(h-l,d-f,m-p,S-T).normalize();else if(s[4].setComponents(h-l,d-f,m-p,S-T).normalize(),e===Ai)s[5].setComponents(h+l,d+f,m+p,S+T).normalize();else if(e===Ar)s[5].setComponents(l,f,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=hp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wa.x=s.normal.x>0?t.max.x:t.min.x,Wa.y=s.normal.y>0?t.max.y:t.min.y,Wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new re,mo=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hs),i[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Nr=class extends ii{constructor(t=[],e=Mn,i,s,r,a,o,l,h,u){super(t,e,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends ii{constructor(t,e,i,s,r,a,o,l,h){super(t,e,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends ii{constructor(t,e,i=zi,s,r,a,o=Te,l=Te,h,u=Zi,c=1){if(u!==Zi&&u!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:c};super(f,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fr=class extends _n{constructor(t,e=zi,i=Mn,s,r,a=Te,o=Te,l,h=Zi){let u={width:t,height:t,depth:1},c=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class n extends ni{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(c,2));function g(v,p,m,y,E,T,S,b,x,w,I){let R=T/x,L=S/w,D=T/2,C=S/2,F=b/2,k=x+1,W=w+1,z=0,K=0,X=new O;for(let j=0;j<W;j++){let gt=j*L-C;for(let St=0;St<k;St++){let Ht=St*R-D;X[v]=Ht*y,X[p]=gt*E,X[m]=F,h.push(X.x,X.y,X.z),X[v]=0,X[p]=0,X[m]=b>0?1:-1,u.push(X.x,X.y,X.z),c.push(St/x),c.push(1-j/w),z+=1}}for(let j=0;j<w;j++)for(let gt=0;gt<x;gt++){let St=f+gt+k*j,Ht=f+gt+k*(j+1),Y=f+(gt+1)+k*(j+1),at=f+(gt+1)+k*j;l.push(St,Ht,at),l.push(Ht,Y,at),K+=6}o.addGroup(d,K,I),d+=K,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kr=class n extends ni{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],g=0,v=[],p=i/2,m=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function y(){let T=new O,S=new O,b=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,L=R*(e-t)+t;for(let D=0;D<=s;D++){let C=D/s,F=C*l+o,k=Math.sin(F),W=Math.cos(F);S.x=L*k,S.y=-R*i+p,S.z=L*W,c.push(S.x,S.y,S.z),T.set(k,x,W).normalize(),f.push(T.x,T.y,T.z),d.push(C,1-R),I.push(g++)}v.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=v[I][w],L=v[I+1][w],D=v[I+1][w+1],C=v[I][w+1];(t>0||I!==0)&&(u.push(R,L,C),b+=3),(e>0||I!==r-1)&&(u.push(L,D,C),b+=3)}h.addGroup(m,b,0),m+=b}function E(T){let S=g,b=new Wt,x=new O,w=0,I=T===!0?t:e,R=T===!0?1:-1;for(let D=1;D<=s;D++)c.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),g++;let L=g;for(let D=0;D<=s;D++){let F=D/s*l+o,k=Math.cos(F),W=Math.sin(F);x.x=I*W,x.y=p*R,x.z=I*k,c.push(x.x,x.y,x.z),f.push(0,R,0),b.x=k*.5+.5,b.y=W*.5*R+.5,d.push(b.x,b.y),g++}for(let D=0;D<s;D++){let C=S+D,F=L+D;T===!0?u.push(F,F+1,C):u.push(F+1,F,C),w+=3}h.addGroup(m,w,T===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class n extends ni{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,c=t/o,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let y=m*f-a;for(let E=0;E<h;E++){let T=E*c-r;g.push(T,-y,0),v.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let E=y+h*m,T=y+h*(m+1),S=y+1+h*(m+1),b=y+1+h*m;d.push(E,T,b),d.push(T,S,b)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var zr=class n extends ni{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new O,f=new O,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let y=[],E=m/i,T=a+E*o,S=t*Math.cos(T),b=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;c.x=-b*Math.cos(R),c.y=S,c.z=b*Math.sin(R),g.push(c.x,c.y,c.z),f.copy(c).normalize(),v.push(f.x,f.y,f.z),p.push(I+x,1-E),y.push(h++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let E=u[m][y+1],T=u[m][y],S=u[m+1][y],b=u[m+1][y+1];(m!==0||a>0)&&d.push(E,T,b),(m!==i-1||l<Math.PI)&&d.push(T,S,b)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function si(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function up(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var pf={clone:ps,merge:si},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},go=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xo=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vo=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends zn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-i;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*i-e;break;case Cc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,E=(-1-d)*p+(1.5+d)*v+.5*g,T=d*p-d*v;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+y*a[h+S]+E*a[l+S]+T*a[c+S];return r}},yo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(i-e)/(s-e),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},Mo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bo=class extends zn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let g=(i-e)/(s-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[h+p]*v+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[h+g],p=a[l+g],m=d*f+g*2,y=c[m],E=c[m+1],T=t*f+g*2,S=u[T],b=u[T+1],x=mp(i,e,y,S,s);r[g]=mf(x,v,E,b,p)}return r}};function mf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=mf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xa(t.settings)&&(i.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Xa(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Xa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let c=o*i,f=c-i,d=c+i;for(let g=0;g!==i;++g){let v=e[c+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Au(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=oo;var Bn=class extends _i{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Tr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="color";var wo=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};wo.prototype.ValueTypeName="number";var To=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Ji.slerpFlat(r,0,a,h-o,a,h,l);return r}},Br=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends _i{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Tr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="vector";var Ja={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Ru(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Ru(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ru(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ao=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],g=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new Ao,$s=class{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,Ro=class extends $s{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ja.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let c=Os.get(a);c===void 0&&(c=[],Os.set(a,c)),c.push({onLoad:e,onError:s})}return a}let o=Vs("img");function l(){u(),e&&e(this);let c=Os.get(this)||[];for(let f=0;f<c.length;f++){let d=c[f];d.onLoad&&d.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function h(c){u(),s&&s(c),Ja.remove(`image:${t}`);let f=Os.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(c)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ja.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Hr=class extends $s{constructor(t){super(t)}load(t,e,i,s){let r=new ii,a=new Ro(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var qa=new O,$a=new Ji,qi=new O,Vr=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,$a,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,$a,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(qa,$a,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,$a,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fn=new O,Cu=new Wt,Pu=new Wt,ei=class extends Vr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ys=class extends Vr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ri=class extends ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ks=-90,zs=1,Zs=class extends ji{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(ks,zs,t,e);s.layers=this.layers,this.add(s);let r=new ei(ks,zs,t,e);r.layers=this.layers,this.add(r);let a=new ei(ks,zs,t,e);a.layers=this.layers,this.add(a);let o=new ei(ks,zs,t,e);o.layers=this.layers,this.add(o);let l=new ei(ks,zs,t,e);l.layers=this.layers,this.add(l);let h=new ei(ks,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(c,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Co=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",gp=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",xp="[^"+ah.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",oh),_p=/(WCOD+)?/.source.replace("WCOD",xp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),bp=new RegExp("^"+vp+_p+yp+Mp+"$"),Sp=["material","materials","bones","map"],Ya=["__proto__","constructor","prototype"],Pc=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(t){let e=bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ya.includes(i)||Ya.includes(e.objectIndex)||Ya.includes(s)||Ya.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Pc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var dh=class dh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};dh.prototype.isMatrix2=!0;var Ic=dh;function lh(n,t,e,i){let s=wp(i);switch(e){case Kc:return n*t;case Oo:return n*t/s.components*s.byteLength;case ko:return n*t/s.components*s.byteLength;case Gn:return n*t*2/s.components*s.byteLength;case zo:return n*t*2/s.components*s.byteLength;case Jc:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case Bo:return n*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(n,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(n,8)*Math.max(t,8)/2;case Xo:case qo:case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case jr:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Qr:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wp(n){switch(n){case yi:case qc:return{byteLength:1,components:1};case js:case $c:case li:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case zi:case No:case oi:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ep(n){let t=new WeakMap;function e(l,h){let u=l.array,c=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,u,c),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,h,u){let c=h.array,f=h.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,c);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let v=f[d],p=f[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let p=f[g];n.bufferSubData(u,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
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
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
}`,Tm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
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
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,B0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,$0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,tg=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,jt={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:kp,bsdfs:zp,iridescence_fragment:Bp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:$p,color_pars_vertex:Yp,color_vertex:Zp,common:Kp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:jp,displacementmap_vertex:Qp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:im,colorspace_pars_fragment:nm,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:_m,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:km,morphinstance_vertex:zm,morphcolor_vertex:Bm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:$m,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Qm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:i0,project_vertex:n0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:v0,tonemapping_pars_fragment:_0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:T0,background_vert:E0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:I0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:B0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:$0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:K0,meshphysical_frag:J0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:tg,points_frag:eg,shadow_vert:ig,shadow_frag:ng,sprite_vert:sg,sprite_frag:rg},na=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:us});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=Re),new Zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new pe(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mn||t.mapping===Vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(n,t,e){return new na(n,{minFilter:bn,generateMipmaps:t,type:li,colorSpace:os,depthBuffer:e})}function tr(n,t,e){return new me({name:n,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:us,depthTest:!1,depthWrite:!1})}function xf(n){return tr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(n){return tr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ag=256,_f=256,og=512,gh=class{constructor(t){this._cubeMapGenerator=new yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xl(6/r),16),ag),o=Math.min(2*a,_f),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ml(a,!1,!1),i.texture.minFilter=Re);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lg());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mn||t.mapping===Vn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xl(s),_f),og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lg(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},sn={basic:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:si([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:si([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:si([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:si([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:si([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:si([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:si([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:si([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:si([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:si([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:si([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};sn.physical={uniforms:si([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var vl={r:0,b:0,g:0},cg=new re,zf=new qt;zf.set(-1,0,0,0,1,0,0,0,1);function hg(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,h,u=null,c=0,f=null,d=new WeakMap,g=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Mn||x===Vn||x===qr||x===$r)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new gh(n)),x.renderTarget=g.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let b=!1,x=v(S);x===null?E(a,o):x&&x.isColor&&(E(x,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,b){let x=v(b);x&&x.isCubeTexture?(h===void 0&&(h=new pe(new qs(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:ps(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(zf),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,(u!==x||c!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pe(new yn(2,2),new me({name:"BackgroundMaterial",uniforms:ps(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,b){S.getRGB(vl,rh(n)),e.buffers.color.setClear(vl.r,vl.g,vl.b,b,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,E(a,o)},render:m,addToRenderList:y,dispose:T}}function ug(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,D,C,F,k){let W=!1,z=c(L,F,C,D);r!==z&&(r=z,h(r.object)),W=d(L,F,C,k),W&&g(L,F,C,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(L,D,C,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function c(L,D,C,F){let k=F.wireframe===!0,W=i[D.id];W===void 0&&(W={},i[D.id]=W);let z=L.isInstancedMesh===!0?L.id:0,K=W[z];K===void 0&&(K={},W[z]=K);let X=K[C.id];X===void 0&&(X={},K[C.id]=X);let j=X[k];return j===void 0&&(j=f(l()),X[k]=j),j}function f(L){let D=[],C=[],F=[];for(let k=0;k<e;k++)D[k]=0,C[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:F,object:L,attributes:{},index:null}}function d(L,D,C,F){let k=r.attributes,W=D.attributes,z=0,K=C.getAttributes();for(let X in K)if(K[X].location>=0){let gt=k[X],St=W[X];if(St===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(St=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(St=L.instanceColor)),gt===void 0||gt.attribute!==St||St&&gt.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function g(L,D,C,F){let k={},W=D.attributes,z=0,K=C.getAttributes();for(let X in K)if(K[X].location>=0){let gt=W[X];gt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(gt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(gt=L.instanceColor));let St={};St.attribute=gt,gt&&gt.data&&(St.data=gt.data),k[X]=St,z++}r.attributes=k,r.attributesNum=z,r.index=F}function v(){let L=r.newAttributes;for(let D=0,C=L.length;D<C;D++)L[D]=0}function p(L){m(L,0)}function m(L,D){let C=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;C[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),k[L]!==D&&(n.vertexAttribDivisor(L,D),k[L]=D)}function y(){let L=r.newAttributes,D=r.enabledAttributes;for(let C=0,F=D.length;C<F;C++)D[C]!==L[C]&&(n.disableVertexAttribArray(C),D[C]=0)}function E(L,D,C,F,k,W,z){z===!0?n.vertexAttribIPointer(L,D,C,k,W):n.vertexAttribPointer(L,D,C,F,k,W)}function T(L,D,C,F){v();let k=F.attributes,W=C.getAttributes(),z=D.defaultAttributeValues;for(let K in W){let X=W[K];if(X.location>=0){let j=k[K];if(j===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let gt=j.normalized,St=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let Y=Ht.buffer,at=Ht.type,wt=Ht.bytesPerElement,Lt=at===n.INT||at===n.UNSIGNED_INT||j.gpuType===No;if(j.isInterleavedBufferAttribute){let ht=j.data,Xt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,V=j.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt,ht.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let yt=0;yt<X.locationSize;yt++)p(X.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let yt=0;yt<X.locationSize;yt++)E(X.location+yt,St/X.locationSize,at,gt,Xt*wt,(V+St/X.locationSize*yt)*wt,Lt)}else{if(j.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht,j.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<X.locationSize;ht++)p(X.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ht=0;ht<X.locationSize;ht++)E(X.location+ht,St/X.locationSize,at,gt,St*wt,St/X.locationSize*ht*wt,Lt)}}else if(z!==void 0){let gt=z[K];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(X.location,gt);break;case 3:n.vertexAttrib3fv(X.location,gt);break;case 4:n.vertexAttrib4fv(X.location,gt);break;default:n.vertexAttrib1fv(X.location,gt)}}}}y()}function S(){I();for(let L in i){let D=i[L];for(let C in D){let F=D[C];for(let k in F){let W=F[k];for(let z in W)u(W[z].object),delete W[z];delete F[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let C in D){let F=D[C];for(let k in F){let W=F[k];for(let z in W)u(W[z].object),delete W[z];delete F[k]}}delete i[L.id]}function x(L){for(let D in i){let C=i[D];for(let F in C){let k=C[F];if(k[L.id]===void 0)continue;let W=k[L.id];for(let z in W)u(W[z].object),delete W[z];delete k[L.id]}}}function w(L){for(let D in i){let C=i[D],F=L.isInstancedMesh===!0?L.id:0,k=C[F];if(k!==void 0){for(let W in k){let z=k[W];for(let K in z)u(z[K].object),delete z[K];delete k[W]}delete C[F],Object.keys(C).length===0&&delete i[D]}}}function I(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function fg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==oi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Gt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:T,maxSamples:S,samples:b}}function pg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ki,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||i!==0||s;return s=f,i=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){e=u(c,f,0)},this.setState=function(c,f,d){let g=c.clippingPlanes,v=c.clipIntersection,p=c.clipShadows,m=n.get(c);if(!s||g===null||g.length===0||r&&!p)r?u(null):h();else{let y=r?0:i,E=y*4,T=m.clippingState||null;l.value=T,T=u(g,f,E,d);for(let S=0;S!==E;++S)T[S]=e[S];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,f,d,g){let v=c!==null?c.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,T=d;E!==v;++E,T+=4)a.copy(c[E]).applyMatrix4(y,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var yf=256,mg=3,gg=20,Bf=256,Hf=16,xg=3,vg=new O,_g=new Ft,bl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=vg}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(_g));let p=new Zs(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,xl(t))}_fromTexture(t,e){t.mapping===Mn||t.mapping===Vn?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ml(t,!1,!1),i=Math.log2(t)-mg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Mg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function yg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function Mg(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function bg(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gg}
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
	`)}function Sg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qr||d===$r)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new na(g.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",h),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===qr||d===$r,v=d===Mn||d===Vn;if(g||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new bl(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new bl(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===qr?f.mapping=Mn:d===$r&&(f.mapping=Vn),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:c}}function wg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function Tg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function c(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,E=p.count>=65535?Lr:Ir,T=new E(Math.ceil(y/3)*6,1),S=T.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,I=0;w<y;w+=3){let R=x[w+0],L=x[w+1],D=x[w+2];S[I++]=R,S[I++]=L,S[I++]=L,S[I++]=D,S[I++]=D,S[I++]=R}}else{m=p.version;for(let x=0,w=0;x<y;x+=3){let I=x+0,R=x+1,L=x+2;S[w++]=I,S[w++]=R,S[w++]=R,S[w++]=L,S[w++]=L,S[w++]=I}}T.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,T)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&c(g)}else c(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:h,update:u,getWireframeAttribute:f,dispose:d}}function Eg(n,t,e){let i;function s(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){n.drawElements(i,f,r,c*a),e.update(f,i,1)}function h(c,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,c*a,d),e.update(f,i,d))}function u(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,c,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Ag(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Rg(n,t,e){let i=new WeakMap,s=new ae;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==c){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let T=o.attributes.position.count*E,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*S*4*c),x=new Rr(b,T,S,c);x.type=oi,x.needsUpdate=!0;let w=E*4;for(let R=0;R<c;R++){let L=p[R],D=m[R],C=y[R],F=T*S*4*R;for(let k=0;k<L.count;k++){let W=k*w;d===!0&&(s.fromBufferAttribute(L,k),b[F+W+0]=s.x,b[F+W+1]=s.y,b[F+W+2]=s.z,b[F+W+3]=0),g===!0&&(s.fromBufferAttribute(D,k),b[F+W+4]=s.x,b[F+W+5]=s.y,b[F+W+6]=s.z,b[F+W+7]=0),v===!0&&(s.fromBufferAttribute(C,k),b[F+W+8]=s.x,b[F+W+9]=s.y,b[F+W+10]=s.z,b[F+W+11]=C.itemSize===4?s.w:1)}}f={count:c,texture:x,size:new Wt(T,S)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Cg(n,t,e,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=t.get(h,c);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Pg={[Oc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function Ig(n,t,e,i,s,r){let a=new Be(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new ni;u.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ge([0,2,0,0,2,0],2));let c=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(u,c),d=new Ys(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,E=[],T=!1,S=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<E.length;w++){let I=E[w];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){E=b,T=E.length>0&&E[0].isRenderPass===!0;let x=a.width,w=a.height;E.length>0&&o===null&&(o=new Be(x,w,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Be(x,w,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new _n(x,w),r===!0&&(h.format=en,h.type=ds)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let L=E[R];L.setSize&&L.setSize(x,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(b,x){if(p||b.toneMapping===Pi&&E.length===0)return!1;if(y=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return T===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Pi,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let I=a,R=o;for(let L=0;L<E.length;L++){let D=E[L];D.enabled!==!1&&(D.render(b,R,I,w),D.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,c.defines={},ie.getTransfer(g)===ue&&(c.defines.SRGB_TRANSFER="");let L=Pg[v];L&&(c.defines[L]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}var Vf=new ii,Gf=new _n(1,1),Wf=new Fr(1),Xf=new Rr,qf=new uo,$f=new Nr,Mf=[],bf=[],Sf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wl(n,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function Fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),Ve(e,i)}}function Og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),Ve(e,i)}}function kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),Ve(e,i)}}function zg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Gg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Tl(n){return n.version===0&&(n.compareFunction=eh,n.needsUpdate=!0),n}function $g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tl(Gf):r=Vf,e.setTexture2D(t||r,s)}function Yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qf,s)}function Zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tl(Wf):r=$f,e.setTextureCube(t||r,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xf,s)}function Jg(n){switch(n){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}function jg(n,t){n.uniform1fv(this.addr,t)}function Qg(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function tx(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function ex(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function ix(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nx(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sx(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rx(n,t){n.uniform1iv(this.addr,t)}function ax(n,t){n.uniform2iv(this.addr,t)}function ox(n,t){n.uniform3iv(this.addr,t)}function lx(n,t){n.uniform4iv(this.addr,t)}function cx(n,t){n.uniform1uiv(this.addr,t)}function hx(n,t){n.uniform2uiv(this.addr,t)}function ux(n,t){n.uniform3uiv(this.addr,t)}function fx(n,t){n.uniform4uiv(this.addr,t)}function dx(n,t,e){let i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tl(Gf):a=Vf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function px(n,t,e){let i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qf,r[a])}function mx(n,t,e){let i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tl(Wf):a=$f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gx(n,t,e){let i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function xx(n){switch(n){case 5126:return jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return ix;case 35675:return nx;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Ef(n,t){n.seq.push(t),n.map[t.id]=t}function vx(n,t,e){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Ef(e,h===void 0?new xh(o,n,t):new vh(o,n,t));break}else{let c=e.map[o];c===void 0&&(c=new _h(o),Ef(e,c)),e=c}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Af(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _x=37297,yx=0;function Mx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Rf=new qt;function bx(n){ie._getMatrix(Rf,ie.workingColorSpace,n);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Er:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mx(n.getShaderSource(t),o)}else return r}function Sx(n,t){let e=bx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[Oc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Bc]:"ACESFilmic",[Vc]:"AgX",[Gc]:"Neutral",[Hc]:"Custom"};function Tx(n,t){let e=wx[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new O;function Ex(){ie.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Rx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ia(n){return n!==""}function Pf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(n){return n.replace(Px,Ix)}function Ix(n,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(n){return n.replace(Lx,Dx)}function Dx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Nx={[Gr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Ux(n){return Nx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Vn]:"ENVMAP_MODE_REFRACTION"};function Ox(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kx={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function zx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kx[n.combine]||"ENVMAP_BLENDING_NONE"}function Bx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ux(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ox(e),c=zx(e),f=Ax(e),d=Rx(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ia).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(v=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=yh(a),a=Pf(a,e),a=If(a,e),o=yh(o),o=Pf(o,e),o=If(o,e),a=Lf(a),o=Lf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,E=m+p+o,T=Af(s,s.VERTEX_SHADER,y),S=Af(s,s.FRAGMENT_SHADER,E);s.attachShader(g,T),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(T)||"",C=s.getShaderInfoLog(S)||"",F=L.trim(),k=D.trim(),W=C.trim(),z=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let X=Cf(s,T,"vertex"),j=Cf(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Gt("WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(K=!1);K&&(R.diagnostics={runnable:z,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(S),x=new Qs(s,g),w=Cx(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,_x)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var Hx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bh(t),e.set(t,i)),i}},bh=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Vx(n){return n===Gn||n===jr||n===Qr}function Gx(n,t,e,i,s,r){let a=new Cr,o=new Mh,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,R,L,D){let C=R.fog,F=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,W),K=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,gt=j!==void 0?j.length:0,St=0;F.morphAttributes.position!==void 0&&(St=1),F.morphAttributes.normal!==void 0&&(St=2),F.morphAttributes.color!==void 0&&(St=3);let Ht,Y,at,wt;if(K){let vt=sn[K];Ht=vt.vertexShader,Y=vt.fragmentShader}else{Ht=x.vertexShader,Y=x.fragmentShader;let vt=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,vt,Jt),at=vt.id,wt=Jt.id}let Lt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Xt=L.isInstancedMesh===!0,V=L.isBatchedMesh===!0,yt=!!x.map,Zt=!!x.matcap,de=!!z,Qt=de&&z.isPMREMTexture===!0,Ne=!!x.aoMap,_e=!!x.lightMap,fi=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,mi=!!x.displacementMap,Oe=!!x.emissiveMap,gi=!!x.metalnessMap,Si=!!x.roughnessMap,wi=x.anisotropy>0,U=x.clearcoat>0,Ti=x.diffuseRoughness>0,Ee=x.dispersion>0,Ae=x.retroreflectivity>0,ut=x.iridescence>0,ke=x.sheen>0,Ot=x.transmission>0,$t=wi&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,_=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,tt=Ti&&!!x.diffuseRoughnessMap,Q=ut&&!!x.iridescenceMap,ot=ut&&!!x.iridescenceThicknessMap,ft=ke&&!!x.sheenColorMap,Z=ke&&!!x.sheenRoughnessMap,J=!!x.specularMap,lt=!!x.specularColorMap,Tt=!!x.specularIntensityMap,P=Ot&&!!x.transmissionMap,$=Ot&&!!x.thicknessMap,et=!!x.gradientMap,rt=!!x.alphaMap,mt=x.alphaTest>0,xt=!!x.alphaHash,kt=!!x.extensions,it=Pi;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=n.toneMapping);let Kt=Qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ct={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:Y,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:V,batchingColor:V&&L._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&L.instanceColor!==null,instancingMorph:Xt&&L.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:Zt,envMap:de,envMapMode:de&&z.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Kt.length-1:null,envMapSize:Qt?Kt[0].width:null,aoMap:Ne,lightMap:_e,bumpMap:fi,normalMap:ye,displacementMap:mi,emissiveMap:Oe,normalMapObjectSpace:ye&&x.normalMapType===tf,normalMapTangentSpace:ye&&x.normalMapType===jc,packedNormalMap:ye&&x.normalMapType===jc&&Vx(x.normalMap.format),metalnessMap:gi,roughnessMap:Si,anisotropy:wi,anisotropyMap:$t,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:Ti,diffuseRoughnessMap:tt,dispersion:Ee,retroreflection:Ae,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:ke,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:Tt,transmission:Ot,transmissionMap:P,thicknessMap:$,gradientMap:et,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:xt,combine:x.combine,mapUv:yt&&d(x.map.channel),aoMapUv:Ne&&d(x.aoMap.channel),lightMapUv:_e&&d(x.lightMap.channel),bumpMapUv:fi&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:mi&&d(x.displacementMap.channel),emissiveMapUv:Oe&&d(x.emissiveMap.channel),metalnessMapUv:gi&&d(x.metalnessMap.channel),roughnessMapUv:Si&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:Tt&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ye||wi),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(yt||rt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ci,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||V)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=f[x.type],I;if(w){let R=sn[w];I=pf.clone(R.uniforms)}else I=x.uniforms;return I}function E(x,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new Bx(n,w,x,s),h.push(I),u.set(w,I)),I}function T(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:b}}function Wx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Xx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Uf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,p,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,d,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let E=o(f,d,g,v,p,m);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function h(f,d,g,v,p,m){let y=o(f,d,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||Xx),i.length>1&&i.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function c(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function qx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Uf,n.set(i,[a])):s>=r.length?(a=new Uf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function $x(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ft};break;case"SpotLight":e={position:new O,direction:new O,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Yx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Zx=0;function Kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Jx(n){let t=new $x,e=Yx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new re,a=new re;function o(h){let u=0,c=0,f=0,d=0,g=0,v=0,p=0,m=0,y=0,E=0,T=0,S=0,b=0,x=0,w=0,I=0;h.sort(Kx);for(let L=0,D=h.length;L<D;L++){let C=h[L],F=C.color,k=C.intensity,W=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Gn?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=F.r*k,c+=F.g*k,f+=F.b*k;else if(C.isSunLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,j=e.get(C);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=z;let gt=X.getViewportCount();for(let St=0;St<gt;St++)i.sunShadowMatrix[v+St]=X.getMatrix(St),i.sunShadowCascade[v+St]=X._cascadeData[St];v+=gt,g++}i.sun[d]=K,d++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,j=e.get(C);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,S++}i.directional[p]=K,p++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(F).multiplyScalar(k),K.distance=W,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,i.spot[y]=K;let X=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[y]=X.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=z,x++}y++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(F).multiplyScalar(k),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=K,E++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let X=C.shadow,j=e.get(C);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=C.shadow.matrix,b++}i.point[m]=K,m++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(k),K.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[T]=K,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==T||R.numSunShadows!==g||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=m,i.hemi.length=T,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=T,R.numSunShadows=g,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=w,i.version=Zx++)}function l(h,u){let c=0,f=0,d=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let y=0,E=h.length;y<E;y++){let T=h[y];if(T.isSunLight){let S=i.sun[c];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),c++}else if(T.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(T.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(T.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Ff(n){let t=new Jx(n),e=[],i=[],s=[];function r(c){u.camera=c,e.length=0,i.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function o(c){i.push(c)}function l(){t.setup(e),s.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function h(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function jx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ff(n),t.set(s,[o])):r>=a.length?(o=new Ff(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`,ev=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],iv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Of=new re,ea=new O,mh=new O;function nv(n,t,e){let i=new hs,s=new Wt,r=new Wt,a=new ae,o=new xo,l=new vo,h={},u=e.maxTextureSize,c={[tn]:$e,[$e]:tn,[Ci]:Ci},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Qx,fragmentShader:tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ni;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let m=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Du&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=b.length;F<k;F++){let W=b[F],z=W.shadow;if(z===void 0){Gt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ks){if(W.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Be(s.x,s.y,{format:Gn,type:li,minFilter:Re,magFilter:Re,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new _n(s.x,s.y,oi),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Zi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te}else W.isPointLight?(z.map=new na(s.x),z.map.depthTexture=new Fr(s.x,zi)):(z.map=new Be(s.x,s.y),z.map.depthTexture=new _n(s.x,s.y,zi)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Zi,this.type===Gr?(z.map.depthTexture.compareFunction=X?th:Qc,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,w);let gt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let St=0;St<j;St++){let Ht=z.getCamera(St);if(W.isPointLight){let Y=z.camera,at=z.matrix,wt=W.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),ea.setFromMatrixPosition(W.matrixWorld),Y.position.copy(ea),mh.copy(Y.position),mh.add(ev[St]),Y.up.copy(iv[St]),Y.lookAt(mh),Y.updateMatrixWorld(),at.makeTranslation(-ea.x,-ea.y,-ea.z),Of.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Of,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,St),n.clear();else{St===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=z.getFrustum(St),T(x,w,Ht,W,gt,this.type)}z.isPointLightShadow!==!0&&this.type===Ks&&y(z,w),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,R,L)};function y(b,x){let w=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Be(s.x,s.y,{format:Gn,type:li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function E(b,x,w,I){let R=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,C=x.uuid,F=h[D];F===void 0&&(F={},h[D]=F);let k=F[C];k===void 0&&(k=R.clone(),F[C]=k,x.addEventListener("dispose",S)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ks?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:c[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=w}return R}function T(b,x,w,I,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ks)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let F=t.update(b),k=b.material;if(Array.isArray(k)){let W=F.groups;for(let z=0,K=W.length;z<K;z++){let X=W[z],j=k[X.materialIndex];if(j&&j.visible){let gt=E(b,j,I,L);b.onBeforeShadow(n,b,x,w,F,gt,X),n.renderBufferDirect(w,null,F,gt,b,X),b.onAfterShadow(n,b,x,w,F,gt,X)}}}else if(k.visible){let W=E(b,k,I,L);b.onBeforeShadow(n,b,x,w,F,W,null),n.renderBufferDirect(w,null,F,W,b,null),b.onAfterShadow(n,b,x,w,F,W,null)}}let C=b.children;for(let F=0,k=C.length;F<k;F++)T(C[F],x,w,I,R,L)}function S(b){b.target.removeEventListener("dispose",S);for(let w in h){let I=h[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function sv(n,t){function e(){let P=!1,$=new ae,et=null,rt=new ae(0,0,0,0);return{setMask:function(mt){et!==mt&&!P&&(n.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){P=mt},setClear:function(mt,xt,kt,it,Kt){Kt===!0&&(mt*=it,xt*=it,kt*=it),$.set(mt,xt,kt,it),rt.equals($)===!1&&(n.clearColor(mt,xt,kt,it),rt.copy($))},reset:function(){P=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,et=null,rt=null,mt=null;return{setReversed:function(xt){if($!==xt){let kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=xt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(xt){xt?ht(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(xt){et!==xt&&!P&&(n.depthMask(xt),et=xt)},setFunc:function(xt){if($&&(xt=ff[xt]),rt!==xt){switch(xt){case ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case io:n.depthFunc(n.GEQUAL);break;case no:n.depthFunc(n.GREATER);break;case so:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=xt}},setLocked:function(xt){P=xt},setClear:function(xt){mt!==xt&&(mt=xt,$&&(xt=1-xt),n.clearDepth(xt))},reset:function(){P=!1,et=null,rt=null,mt=null,$=!1}}}function s(){let P=!1,$=null,et=null,rt=null,mt=null,xt=null,kt=null,it=null,Kt=null;return{setTest:function(Ct){P||(Ct?ht(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!P&&(n.stencilMask(Ct),$=Ct)},setFunc:function(Ct,vt,Jt){(et!==Ct||rt!==vt||mt!==Jt)&&(n.stencilFunc(Ct,vt,Jt),et=Ct,rt=vt,mt=Jt)},setOp:function(Ct,vt,Jt){(xt!==Ct||kt!==vt||it!==Jt)&&(n.stencilOp(Ct,vt,Jt),xt=Ct,kt=vt,it=Jt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){Kt!==Ct&&(n.clearStencil(Ct),Kt=Ct)},reset:function(){P=!1,$=null,et=null,rt=null,mt=null,xt=null,kt=null,it=null,Kt=null}}}let r=new e,a=new i,o=new s,l={},h=new WeakMap,u={},c={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,T=null,S=null,b=null,x=null,w=new Ft(0,0,0),I=0,R=!1,L=null,D=null,C=null,F=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=K>=2);let j=null,gt={},St=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Y=new ae().fromArray(St),at=new ae().fromArray(Ht);function wt(P,$,et,rt){let mt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(P,xt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<et;kt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D($+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return xt}let Lt={};Lt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(Hs),ye(!1),mi(Lc),ht(n.CULL_FACE),_e(us);function ht(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Xt(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function V(P,$){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===$&&f[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),f[n.DRAW_FRAMEBUFFER]=$,f[n.READ_FRAMEBUFFER]=$,!0):f[P]===$?!1:(n.bindFramebuffer(P,$),f[P]=$,!0)}function yt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function Zt(P,$){let et=g,rt=!1;if(P){et=d.get($),et===void 0&&(et=[],d.set($,et));let mt=P.textures;if(et.length!==mt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,kt=mt.length;xt<kt;xt++)et[xt]=n.COLOR_ATTACHMENT0+xt;et.length=mt.length,rt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,rt=!0);rt&&n.drawBuffers(et)}function de(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let Qt={[fs]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Uu]:n.FUNC_REVERSE_SUBTRACT};Qt[Fu]=n.MIN,Qt[Ou]=n.MAX;let Ne={[ku]:n.ZERO,[Lo]:n.ONE,[zu]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[Xr]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Vu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[$u]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(P,$,et,rt,mt,xt,kt,it,Kt,Ct){if(P===us){p===!0&&(Xt(n.BLEND),p=!1);return}if(p===!1&&(ht(n.BLEND),p=!0),P!==Io){if(P!==m||Ct!==R){if((y!==fs||S!==fs)&&(n.blendEquation(n.FUNC_ADD),y=fs,S=fs),Ct)switch(P){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",P);break}else switch(P){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",P);break}E=null,T=null,b=null,x=null,w.set(0,0,0),I=0,m=P,R=Ct}return}mt=mt||$,xt=xt||et,kt=kt||rt,($!==y||mt!==S)&&(n.blendEquationSeparate(Qt[$],Qt[mt]),y=$,S=mt),(et!==E||rt!==T||xt!==b||kt!==x)&&(n.blendFuncSeparate(Ne[et],Ne[rt],Ne[xt],Ne[kt]),E=et,T=rt,b=xt,x=kt),(it.equals(w)===!1||Kt!==I)&&(n.blendColor(it.r,it.g,it.b,Kt),w.copy(it),I=Kt),m=P,R=!1}function fi(P,$){P.side===Ci?Xt(n.CULL_FACE):ht(n.CULL_FACE);let et=P.side===$e;$&&(et=!et),ye(et),P.blending===Js&&P.transparent===!1?_e(us):_e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gi(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function mi(P){P!==Iu?(ht(n.CULL_FACE),P!==D&&(P===Lc?n.cullFace(n.BACK):P===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),D=P}function Oe(P){P!==C&&(z&&n.lineWidth(P),C=P)}function gi(P,$,et){P?(ht(n.POLYGON_OFFSET_FILL),(F!==$||k!==et)&&(F=$,k=et,a.getReversed()&&($=-$,et=-et),n.polygonOffset($,et))):Xt(n.POLYGON_OFFSET_FILL)}function Si(P){P?ht(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function wi(P){P===void 0&&(P=n.TEXTURE0+W-1),j!==P&&(n.activeTexture(P),j=P)}function U(P,$,et){et===void 0&&(j===null?et=n.TEXTURE0+W-1:et=j);let rt=gt[et];rt===void 0&&(rt={type:void 0,texture:void 0},gt[et]=rt),(rt.type!==P||rt.texture!==$)&&(j!==et&&(n.activeTexture(et),j=et),n.bindTexture(P,$||Lt[P]),rt.type=P,rt.texture=$)}function Ti(){let P=gt[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function ut(){try{n.texSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function ke(){try{n.texSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function _(){try{n.texStorage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function B(){try{n.texImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function tt(){try{n.texImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Q(P){return c[P]!==void 0?c[P]:n.getParameter(P)}function ot(P,$){c[P]!==$&&(n.pixelStorei(P,$),c[P]=$)}function ft(P){Y.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function Z(P){at.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),at.copy(P))}function J(P,$){let et=h.get($);et===void 0&&(et=new WeakMap,h.set($,et));let rt=et.get(P);rt===void 0&&(rt=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,rt,rt),et.set(P,rt))}function lt(P,$,et){let mt=h.get($).get(P);l[mt]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,et),l[mt]=et)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},c={},j=null,gt={},f={},l={},d=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,T=null,S=null,b=null,x=null,w=new Ft(0,0,0),I=0,R=!1,L=null,D=null,C=null,F=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Xt,bindFramebuffer:V,getBoundFramebuffer:yt,drawBuffers:Zt,useProgram:de,setBlending:_e,setMaterial:fi,setFlipSided:ye,setCullFace:mi,setLineWidth:Oe,setPolygonOffset:gi,setScissorTest:Si,activeTexture:wi,bindTexture:U,unbindTexture:Ti,compressedTexImage2D:Ee,compressedTexImage3D:Ae,texImage2D:B,texImage3D:tt,pixelStorei:ot,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:A,texStorage3D:_,texSubImage2D:ut,texSubImage3D:ke,compressedTexSubImage2D:Ot,compressedTexSubImage3D:$t,scissor:ft,viewport:Z,reset:Tt}}function rv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Wt,u=new WeakMap,c=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,_){return p?new OffscreenCanvas(A,_):Vs("canvas")}function y(A,_,B){let tt=1,Q=$t(A);if((Q.width>B||Q.height>B)&&(tt=B/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(tt*Q.width),ft=Math.floor(tt*Q.height);f===void 0&&(f=m(ot,ft));let Z=_?m(ot,ft):f;return Z.width=ot,Z.height=ft,Z.getContext("2d").drawImage(A,0,0,ot,ft),Gt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ft+")."),Z}else return"data"in A&&Gt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,_,B,tt,Q,ot=!1){if(A!==null){if(n[A]!==void 0)return n[A];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;tt&&(ft=t.get("EXT_texture_norm16"),ft||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),B===n.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),_===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),_===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),B===n.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(B===n.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),B===n.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let J=ot?Er:ie.getTransfer(Q);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=J===ue?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),B===n.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,_){let B;return A?_===null||_===zi||_===ds?B=n.DEPTH24_STENCIL8:_===oi?B=n.DEPTH32F_STENCIL8:_===js&&(B=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zi||_===ds?B=n.DEPTH_COMPONENT24:_===oi?B=n.DEPTH_COMPONENT32F:_===js&&(B=n.DEPTH_COMPONENT16),B}function w(A,_){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Te&&A.minFilter!==Re?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function I(A){let _=new WeakRef(A);i.get(A).__ref=_,g.add(_),v.register(A,_,_)}function R(A){let _=i.get(A).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function L(A){C(A.target)}function D(A){F(A.target)}function C(A){A.removeEventListener("dispose",L),R(A),W(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&c.delete(A)}function F(A){A.removeEventListener("dispose",D),R(A),K(A)}function k(){for(let A of g){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):C(_))}g.clear(),c.clear()}function W(A){let _=i.get(A);if(_.__webglInit===void 0)return;let B=A.source,tt=d.get(B);if(tt){let Q=tt[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(tt).length===0&&d.delete(B)}i.remove(A)}function z(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let B=A.source,tt=d.get(B);delete tt[_.__cacheKey],a.memory.textures--}function K(A){let _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&C(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let ot=0;ot<_.__webglFramebuffer[Q].length;ot++)n.deleteFramebuffer(_.__webglFramebuffer[Q][ot]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=A.textures;for(let Q=0,ot=tt.length;Q<ot;Q++){let ft=i.get(tt[Q]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(A)}let X=0;function j(){X=0}function gt(){return X}function St(A){X=A}function Ht(){let A=X;return A>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Y(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function at(A,_){let B=i.get(A);if(A.isVideoTexture&&ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let tt=A.image;if(tt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(B,A,_);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+_)}function wt(A,_){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){_e(B,A,_);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+_)}function Lt(A,_){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){_e(B,A,_);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+_)}function ht(A,_){let B=i.get(A);if(A.version>0&&B.__version!==A.version){fi(B,A,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+_)}let Xt={[ro]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},V={[Te]:n.NEAREST,[Do]:n.NEAREST_MIPMAP_NEAREST,[Xc]:n.NEAREST_MIPMAP_LINEAR,[Re]:n.LINEAR,[ju]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},yt={[nf]:n.NEVER,[eh]:n.ALWAYS,[sf]:n.LESS,[Qc]:n.LEQUAL,[rf]:n.EQUAL,[th]:n.GEQUAL,[af]:n.GREATER,[of]:n.NOTEQUAL};function Zt(A,_){let B=_.magFilter,tt=_.minFilter;if(_.type===oi&&_.format!==Zi&&_.format!==en&&t.has("OES_texture_float_linear")===!1&&((B!==Te||tt!==Te&&tt!==Do)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Te,tt=tt!==Te&&tt!==Re&&_.mipmaps.length>0?Do:Te),n.texParameteri(A,n.TEXTURE_WRAP_S,Xt[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Xt[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Xt[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,V[B]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,V[tt]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Te||_.minFilter!==Xc&&_.minFilter!==bn||_.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function de(A,_){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",L),I(_));let tt=_.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let ot=Y(_);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ot].usedTimes++;let ft=Q[A.__cacheKey];ft!==void 0&&(Q[A.__cacheKey].usedTimes--,ft.usedTimes===0&&z(_)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return B}function Qt(A,_,B){return Math.floor(Math.floor(A/B)/_)}function Ne(A,_,B,tt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,B,tt,_.data);else{ot.sort((Tt,P)=>Tt.start-P.start);let ft=0;for(let Tt=1;Tt<ot.length;Tt++){let P=ot[ft],$=ot[Tt],et=P.start+P.count,rt=Qt($.start,_.width,4),mt=Qt(P.start,_.width,4);$.start<=et+1&&rt===mt&&Qt($.start+$.count-1,_.width,4)===rt?P.count=Math.max(P.count,$.start+$.count-P.start):(++ft,ot[ft]=$)}ot.length=ft+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Tt=0,P=ot.length;Tt<P;Tt++){let $=ot[Tt],et=Math.floor($.start/4),rt=Math.ceil($.count/4),mt=et%_.width,xt=Math.floor(et/_.width),kt=rt,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(n.TEXTURE_2D,0,mt,xt,kt,it,B,tt,_.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function _e(A,_,B){let tt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=n.TEXTURE_3D);let Q=de(A,_),ot=_.source;e.bindTexture(tt,A.__webglTexture,n.TEXTURE0+B);let ft=i.get(ot);if(ot.version!==ft.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let it=ie.getPrimaries(ie.workingColorSpace),Kt=_.colorSpace===Bi?null:ie.getPrimaries(_.colorSpace),Ct=_.colorSpace===Bi||it===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let J=y(_.image,!1,s.maxTextureSize);J=Ot(_,J);let lt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),P=b(_.internalFormat,lt,Tt,_.normalized,_.colorSpace,_.isVideoTexture);Zt(tt,_);let $,et=_.mipmaps,rt=_.isVideoTexture!==!0,mt=ft.__version===void 0||Q===!0,xt=ot.dataReady,kt=w(_,J);if(_.isDepthTexture)P=x(_.format===en,_.type),mt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,lt,Tt,null));else if(_.isDataTexture)if(et.length>0){rt&&mt&&e.texStorage2D(n.TEXTURE_2D,kt,P,et[0].width,et[0].height);for(let it=0,Kt=et.length;it<Kt;it++)$=et[it],rt?xt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,lt,Tt,$.data):e.texImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,lt,Tt,$.data);_.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(n.TEXTURE_2D,kt,P,J.width,J.height),xt&&Ne(_,J,lt,Tt)):e.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,lt,Tt,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,P,et[0].width,et[0].height,J.depth);for(let it=0,Kt=et.length;it<Kt;it++)if($=et[it],_.format!==ci)if(lt!==null)if(rt){if(xt)if(_.layerUpdates.size>0){let Ct=lh($.width,$.height,_.format,_.type);for(let vt of _.layerUpdates){let Jt=$.data.subarray(vt*Ct/$.data.BYTES_PER_ELEMENT,(vt+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,vt,$.width,$.height,1,lt,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,lt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,$.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,lt,Tt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,lt,Tt,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(n.TEXTURE_2D,kt,P,et[0].width,et[0].height);for(let it=0,Kt=et.length;it<Kt;it++)$=et[it],_.format!==ci?lt!==null?rt?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,$.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?xt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,lt,Tt,$.data):e.texImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,lt,Tt,$.data)}else if(_.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,P,J.width,J.height,J.depth),xt)if(_.layerUpdates.size>0){let it=lh(J.width,J.height,_.format,_.type);for(let Kt of _.layerUpdates){let Ct=J.data.subarray(Kt*it/J.data.BYTES_PER_ELEMENT,(Kt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,lt,Tt,Ct)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,Tt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,lt,Tt,J.data);else if(_.isData3DTexture)rt?(mt&&e.texStorage3D(n.TEXTURE_3D,kt,P,J.width,J.height,J.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,Tt,J.data)):e.texImage3D(n.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,lt,Tt,J.data);else if(_.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(n.TEXTURE_2D,kt,P,J.width,J.height);else{let it=J.width,Kt=J.height;for(let Ct=0;Ct<kt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,P,it,Kt,0,lt,Tt,null),it>>=1,Kt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),c.add(_),it.onpaint=Jt=>{let Ue=Jt.changedElements;for(let Li of c)Ue.includes(Li.image)&&(Li.needsUpdate=!0)},it.requestPaint();return}let Kt;try{Kt=it.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;it.requestPaint();return}let Ct=Math.ceil(Kt.width),vt=Math.ceil(Kt.height);if(Ct===0||vt===0)return;(mt||A.__width!==Ct||A.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ct,A.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ct,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&mt){let it=$t(et[0]);e.texStorage2D(n.TEXTURE_2D,kt,P,it.width,it.height)}for(let it=0,Kt=et.length;it<Kt;it++)$=et[it],rt?xt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,lt,Tt,$):e.texImage2D(n.TEXTURE_2D,it,P,lt,Tt,$);_.generateMipmaps=!1}else if(rt){if(mt){let it=$t(J);e.texStorage2D(n.TEXTURE_2D,kt,P,it.width,it.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,Tt,J)}else e.texImage2D(n.TEXTURE_2D,0,P,lt,Tt,J);E(_)&&_.mipmapsAutoUpdate===!0&&T(tt),ft.__version=ot.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function fi(A,_,B){if(_.image.length!==6)return;let tt=de(A,_),Q=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let ot=i.get(Q);if(Q.version!==ot.__version||tt===!0){e.activeTexture(n.TEXTURE0+B);let ft=ie.getPrimaries(ie.workingColorSpace),Z=_.colorSpace===Bi?null:ie.getPrimaries(_.colorSpace),J=_.colorSpace===Bi||ft===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=_.isCompressedTexture||_.image[0].isCompressedTexture,Tt=_.image[0]&&_.image[0].isDataTexture,P=[];for(let vt=0;vt<6;vt++)!lt&&!Tt?P[vt]=y(_.image[vt],!0,s.maxCubemapSize):P[vt]=Tt?_.image[vt].image:_.image[vt],P[vt]=Ot(_,P[vt]);let $=P[0],et=r.convert(_.format,_.colorSpace),rt=r.convert(_.type),mt=b(_.internalFormat,et,rt,_.normalized,_.colorSpace),xt=_.isVideoTexture!==!0,kt=ot.__version===void 0||tt===!0,it=Q.dataReady,Kt=w(_,$);Zt(n.TEXTURE_CUBE_MAP,_);let Ct;if(_.isDepthTexture){if(mt=x(_.format===en,_.type),kt)if(xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,$.width,$.height,0,et,rt,null)}else if(lt){xt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,mt,$.width,$.height);for(let vt=0;vt<6;vt++){Ct=P[vt].mipmaps;for(let Jt=0;Jt<Ct.length;Jt++){let Ue=Ct[Jt];_.format!==ci?et!==null?xt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,Ue.width,Ue.height,et,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,mt,Ue.width,Ue.height,0,Ue.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,Ue.width,Ue.height,et,rt,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,mt,Ue.width,Ue.height,0,et,rt,Ue.data)}}}else{if(Ct=_.mipmaps,xt&&kt){Ct.length>0&&Kt++;let vt=$t(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Tt){xt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,P[vt].width,P[vt].height,et,rt,P[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,P[vt].width,P[vt].height,0,et,rt,P[vt].data);for(let Jt=0;Jt<Ct.length;Jt++){let Li=Ct[Jt].image[vt].image;xt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,Li.width,Li.height,et,rt,Li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,mt,Li.width,Li.height,0,et,rt,Li.data)}}else{xt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,rt,P[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,et,rt,P[vt]);for(let Jt=0;Jt<Ct.length;Jt++){let Ue=Ct[Jt];xt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,et,rt,Ue.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,mt,et,rt,Ue.image[vt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),ot.__version=Q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ye(A,_,B,tt,Q,ot){let ft=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=b(B.internalFormat,ft,Z,B.normalized,B.colorSpace),lt=i.get(_),Tt=i.get(B);if(Tt.__renderTarget=_,!lt.__hasExternalTextures){let P=Math.max(1,_.width>>ot),$=Math.max(1,_.height>>ot);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,J,P,$,_.depth,0,ft,Z,null):e.texImage2D(Q,ot,J,P,$,0,ft,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,Q,Tt.__webglTexture,0,Ae(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,Q,Tt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mi(A,_,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let tt=_.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,ot=x(_.stencilBuffer,Q),ft=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(_),ot,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(_),ot,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ot,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,A)}else{let tt=_.textures;for(let Q=0;Q<tt.length;Q++){let ot=tt[Q],ft=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=b(ot.internalFormat,ft,Z,ot.normalized,ot.colorSpace);ut(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(_),J,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(_),J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(A,_,B){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(_.depthTexture);Q.__renderTarget=_;let ot=tt?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||ot.width!==_.width||ot.height!==_.height)&&(ot.width=_.width,ot.height=_.height,_.depthTexture.needsUpdate=!0),tt?ht(_.depthTexture,0):at(_.depthTexture,0);let ft=Q.__webglTexture,Z=Ae(_),J=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,lt=_.depthTexture.format===en?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zi)ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,J,ft,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,J,ft,0);else if(_.depthTexture.format===en)ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,J,ft,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gi(A){let _=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=tt}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)Oe(_.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Oe(_.__webglFramebuffer[0],A,0):Oe(_.__webglFramebuffer,A,0);else if(B){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=n.createRenderbuffer(),mi(_.__webglDepthbuffer[tt],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),mi(_.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(A,_,B){let tt=i.get(A);_!==void 0&&ye(tt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&gi(A)}function wi(A){let _=A.texture,B=i.get(A),tt=i.get(_);A.addEventListener("dispose",D),I(A);let Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=_.version,a.memory.textures++),ot){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<_.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ft)for(let Z=0,J=Q.length;Z<J;Z++){let lt=i.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),P=b(J.internalFormat,lt,Tt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),$=Ae(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),mi(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ye(B.__webglFramebuffer[Z][J],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ye(B.__webglFramebuffer[Z],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(_)?T(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,J=Q.length;Z<J;Z++){let lt=Q[Z],Tt=i.get(lt),P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Tt.__webglTexture),Zt(P,lt),ye(B.__webglFramebuffer,A,lt,n.COLOR_ATTACHMENT0+Z,P,0),E(lt)&&T(P)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),Zt(Z,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ye(B.__webglFramebuffer[J],A,_,n.COLOR_ATTACHMENT0,Z,J);else ye(B.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,Z,0);E(_)?T(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&gi(A)}function U(A){let _=A.textures;for(let B=0,tt=_.length;B<tt;B++){let Q=_[B];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ot=S(A),ft=i.get(Q).__webglTexture;e.bindTexture(ot,ft),T(ot),e.unbindTexture()}}}let Ti=[];function Ee(A){if(A.samples>0){if(ut(A)===!1){let _=A.textures,B=A.width,tt=A.height,Q=n.COLOR_BUFFER_BIT,ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(A),Z=_.length>1;if(Z)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let Tt=i.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,B,tt,0,0,B,tt,Q,n.NEAREST),l===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ti.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let Tt=i.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ae(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let _=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ke(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function Ot(A,_){let B=A.colorSpace,tt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==os&&B!==Bi&&(ie.getTransfer(B)===ue?(tt!==ci||Q!==yi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",B)),_}function $t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=gt,this.setTextureUnits=St,this.setTexture2D=at,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=ht,this.rebindTextures=Si,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=gi,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ut,this.dispose=k}function av(n,t){function e(i,s=Bi){let r,a=ie.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qc)return n.BYTE;if(i===$c)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===No)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Kc)return n.ALPHA;if(i===Jc)return n.RGB;if(i===ci)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===en)return n.DEPTH_STENCIL;if(i===Oo)return n.RED;if(i===ko)return n.RED_INTEGER;if(i===Gn)return n.RG;if(i===zo)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===Yr||i===Zr||i===Kr||i===Jr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===jr||i===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===qo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jr)return r.COMPRESSED_RG11_EAC;if(i===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jo||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===fl||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===Qr||i===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new me({vertexShader:ov,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new Sh,m={},y=e.getContextAttributes(),E=null,T=null,S=[],b=[],x=new Wt,w=null,I=null,R=new ei;R.viewport=new ae;let L=new ei;L.viewport=new ae;let D=[R,L],C=new Co,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=S[Y];return at===void 0&&(at=new Xs,S[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=S[Y];return at===void 0&&(at=new Xs,S[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=S[Y];return at===void 0&&(at=new Xs,S[Y]=at),at.getHandSpace()};function W(Y){let at=b.indexOf(Y.inputSource);if(at===-1)return;let wt=S[at];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,h||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<S.length;Y++){let at=b[Y];at!==null&&(b[Y]=null,S[Y].disconnect(at))}F=null,k=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(E),d=null,f=null,c=null,s=null,T=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?en:Zi,Lt=y.stencil?ds:zi);let Xt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Be(f.textureWidth,f.textureHeight,{format:ci,type:yi,depthTexture:new _n(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Be(d.framebufferWidth,d.framebufferHeight,{format:ci,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let at=0;at<Y.removed.length;at++){let wt=Y.removed[at],Lt=b.indexOf(wt);Lt>=0&&(b[Lt]=null,S[Lt].disconnect(wt))}for(let at=0;at<Y.added.length;at++){let wt=Y.added[at],Lt=b.indexOf(wt);if(Lt===-1){for(let Xt=0;Xt<S.length;Xt++)if(Xt>=b.length){b.push(wt),Lt=Xt;break}else if(b[Xt]===null){b[Xt]=wt,Lt=Xt;break}if(Lt===-1)break}let ht=S[Lt];ht&&ht.connect(wt)}}function X(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,wt=Y.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),C.near=L.near=R.near=at,C.far=L.far=R.far=wt,(F!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,k=C.far),C.layers.mask=Y.layers.mask|6,R.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let Lt=Y.parent,ht=C.cameras;X(C,Lt);for(let Xt=0;Xt<ht.length;Xt++)X(ht[Xt],Lt);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,C,Lt)};function j(Y,at,wt){wt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let gt=null;function St(Y,at){if(u=at.getViewerPose(h||a),g=at,u!==null){let wt=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Lt=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,Lt=!0);for(let yt=0;yt<wt.length;yt++){let Zt=wt[yt],de=null;if(d!==null)de=d.getViewport(Zt);else{let Ne=c.getViewSubImage(f,Zt);de=Ne.viewport,yt===0&&(t.setRenderTargetTextures(T,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(T))}let Qt=D[yt];Qt===void 0&&(Qt=new ei,Qt.layers.enable(yt),Qt.viewport=new ae,D[yt]=Qt),Qt.matrix.fromArray(Zt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Zt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(de.x,de.y,de.width,de.height),yt===0&&(C.matrix.copy(Qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Lt===!0&&C.cameras.push(Qt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let yt=c.getDepthInformation(wt[0]);yt&&yt.isValid&&yt.texture&&p.init(yt,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),c=i.getBinding();for(let yt=0;yt<wt.length;yt++){let Zt=wt[yt].camera;if(Zt){let de=m[Zt];de||(de=new Or,m[Zt]=de);let Qt=c.getCameraImage(Zt);de.sourceTexture=Qt}}}}for(let wt=0;wt<S.length;wt++){let Lt=b[wt],ht=S[wt];Lt!==null&&ht!==void 0&&ht.update(Lt,at,h||a)}gt&&gt(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}let Ht=new kf;Ht.setAnimationLoop(St),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}},cv=new re,Yf=new qt;Yf.set(-1,0,0,0,1,0,0,0,1);function hv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,rh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),c(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,T=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Yf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function c(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uv(n,t,e,i){let s={},r={};function a(y,E){let T=E.program;i.uniformBlockBinding(y,T,s[y.id])}function o(y,E){let T=s[y.id];T===void 0&&(g(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",p));let S=E.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function l(y){let E=n.createBuffer(),T=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function h(y){let E=s[y.id],T=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,x=T.length;b<x;b++){let w=T[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)u(w[I],b,I,S);else u(w,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,E,T,S){if(f(y,E,T,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let R=x[I],L=v(R,!0);c(R,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else c(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function c(y,E,T){typeof y=="number"||typeof y=="boolean"?E[T]=y:y.isMatrix3?(E[T]=y.elements[0],E[T+1]=y.elements[1],E[T+2]=y.elements[2],E[T+3]=0,E[T+4]=y.elements[3],E[T+5]=y.elements[4],E[T+6]=y.elements[5],E[T+7]=0,E[T+8]=y.elements[6],E[T+9]=y.elements[7],E[T+10]=y.elements[8],E[T+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-T),T):y.toArray(E,T)}function f(y,E,T,S){let b=y.value,x=E+"_"+T;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],I=!1;for(let R=0;R<b.length;R++)d(b[R],w,R)===!0&&(I=!0);return I}return d(b,S,x)}function d(y,E,T){if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{let S=E[T];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let E=y.uniforms,T=0,S=16;for(let x=0,w=E.length;x<w;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,L=I.length;R<L;R++){let D=I[R],C=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(E[x])||Array.isArray(D.value),k=T;for(let z=0,K=C.length;z<K;z++){let X=C[z],j=v(X,F),gt=T%S,St=gt%j.boundary,Ht=gt+St;T+=St,Ht!==0&&S-Ht<j.storage&&(T+=S-Ht),z===0&&(k=T),T+=j.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((T-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let b=T%S;return b>0&&(T+=S-b),y.__size=T,y.__cache={},this}function v(y,E){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(y){let E=y.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function dv(){return nn===null&&(nn=new vn(fv,16,16,Gn,li),nn.name="DFG_LUT",nn.minFilter=Re,nn.magFilter=Re,nn.wrapS=$i,nn.wrapT=$i,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Sl=class{constructor(t={}){let{canvas:e=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=d,p=new Set([Bo,zo,ko]),m=new Set([yi,zi,js,ds,Uo,Fo]),y=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,C=null,F=null,k=null;this._outputColorSpace=Ye;let W=0,z=0,K=null,X=-1,j=null,gt=new ae,St=new ae,Ht=null,Y=new Ft(0),at=0,wt=e.width,Lt=e.height,ht=1,Xt=null,V=null,yt=new ae(0,0,wt,Lt),Zt=new ae(0,0,wt,Lt),de=!1,Qt=new hs,Ne=new mo,_e=!1,fi=!1,ye=new re,mi=new O,Oe=new ae,gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function wi(){return K===null?ht:1}let U=i;function Ti(M,N){return e.getContext(M,N)}let Ee,Ae,ut,ke,Ot,$t,A,_,B,tt,Q,ot,ft,Z,J,lt,Tt,P,$,et,rt,mt,xt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let N="webgl2";if(U=Ti(N,M),U===null)throw Ti(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(M){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt("WebGLRenderer: "+M.message),M}function kt(){Ee=new wg(U),Ee.init(),rt=new av(U,Ee),Ae=new dg(U,Ee,t,rt),ut=new sv(U,Ee),Ae.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),C=U.createFramebuffer(),F=U.createFramebuffer(),k=U.createFramebuffer(),ke=new Ag(U),Ot=new Wx,$t=new rv(U,Ee,ut,Ot,Ae,rt,ke),A=new Sg(R),_=new Ep(U),mt=new ug(U,_),B=new Tg(U,_,ke,mt),tt=new Cg(U,B,_,mt,ke),P=new Rg(U,Ae,$t),J=new pg(Ot),Q=new Gx(R,A,Ee,Ae,mt,J),ot=new hv(R,Ot),ft=new qx,Z=new jx(Ee),Tt=new hg(R,A,ut,tt,g,l),lt=new nv(R,tt,Ae),xt=new uv(U,ke,Ae,ut),$=new fg(U,Ee,ke),et=new Eg(U,Ee,ke),ke.programs=Q.programs,R.capabilities=Ae,R.extensions=Ee,R.properties=Ot,R.renderLists=ft,R.shadowMap=lt,R.state=ut,R.info=ke}v!==yi&&(I=new Ig(v,e.width,e.height,o,s,r));let it=new wh(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(M){M===void 0||M===ht||(ht=M,this.setSize(wt,Lt,!1))},this.getSize=function(M){return M.set(wt,Lt)},this.setSize=function(M,N,q=!0){if(it.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=M,Lt=N,e.width=Math.floor(M*ht),e.height=Math.floor(N*ht),q===!0&&(e.style.width=M+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(wt*ht,Lt*ht).floor()},this.setDrawingBufferSize=function(M,N,q){wt=M,Lt=N,ht=q,e.width=Math.floor(M*q),e.height=Math.floor(N*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===yi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(gt)},this.getViewport=function(M){return M.copy(yt)},this.setViewport=function(M,N,q,H){M.isVector4?yt.set(M.x,M.y,M.z,M.w):yt.set(M,N,q,H),ut.viewport(gt.copy(yt).multiplyScalar(wi()).round())},this.getScissor=function(M){return M.copy(Zt)},this.setScissor=function(M,N,q,H){M.isVector4?Zt.set(M.x,M.y,M.z,M.w):Zt.set(M,N,q,H),ut.scissor(St.copy(Zt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(M){ut.setScissorTest(de=M)},this.setOpaqueSort=function(M){Xt=M},this.setTransparentSort=function(M){V=M},this.getClearColor=function(M){return M.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,q=!0){let H=0;if(M){let G=!1;if(K!==null){let dt=K.texture.format;G=p.has(dt)}if(G){let dt=K.texture.type,Et=m.has(dt),pt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Dt=pt.r,Vt=pt.g,ee=pt.b;Et?(y[0]=Dt,y[1]=Vt,y[2]=ee,y[3]=bt,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=Dt,E[1]=Vt,E[2]=ee,E[3]=bt,U.clearBufferiv(U.COLOR,0,E))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),Tt.dispose(),ft.dispose(),Z.dispose(),$t.dispose(),Ot.dispose(),A.dispose(),tt.dispose(),B.dispose(),mt.dispose(),xt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",$h),it.removeEventListener("sessionend",Yh),Qn.stop()};function Kt(M){M.preventDefault(),nh("WebGLRenderer: Context Lost."),L=!0}function Ct(){nh("WebGLRenderer: Context Restored."),L=!1;let M=ke.autoReset,N=lt.enabled,q=lt.autoUpdate,H=lt.needsUpdate,G=lt.type;kt(),ke.autoReset=M,lt.enabled=N,lt.autoUpdate=q,lt.needsUpdate=H,lt.type=G}function vt(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){let N=M.target;N.removeEventListener("dispose",Jt),Ue(N)}function Ue(M){Li(M),Ot.remove(M)}function Li(M){let N=Ot.get(M).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,q,H,G,dt){N===null&&(N=gi);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=Nd(M,N,q,H,G);ut.setMaterial(H,Et);let bt=q.index,Dt=1;if(H.wireframe===!0){if(bt=B.getWireframeAttribute(q),bt===void 0)return;Dt=2}let Vt=q.drawRange,ee=q.attributes.position,Rt=Vt.start*Dt,te=(Vt.start+Vt.count)*Dt;dt!==null&&(Rt=Math.max(Rt,dt.start*Dt),te=Math.min(te,(dt.start+dt.count)*Dt)),bt!==null?(Rt=Math.max(Rt,0),te=Math.min(te,bt.count)):ee!=null&&(Rt=Math.max(Rt,0),te=Math.min(te,ee.count));let Le=te-Rt;if(Le<0||Le===1/0)return;mt.setup(G,H,pt,q,bt);let Me,ve=$;if(bt!==null&&(Me=_.get(bt),ve=et,ve.setIndex(Me)),G.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*wi()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(G.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),ut.setLineWidth(Je*wi()),G.isLineSegments?ve.setMode(U.LINES):G.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else G.isPoints?ve.setMode(U.POINTS):G.isSprite&&ve.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))ve.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Je=G._multiDrawStarts,At=G._multiDrawCounts,ai=G._multiDrawCount,ce=bt?_.get(bt).bytesPerElement:1,ts=Ot.get(H).currentProgram.getUniforms();for(let je=0;je<ai;je++)ts.setValue(U,"_gl_DrawID",je),ve.render(Je[je]/ce,At[je])}else if(G.isInstancedMesh)ve.renderInstances(Rt,Le,G.count);else if(q.isInstancedBufferGeometry){let Je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,Je);ve.renderInstances(Rt,Le,At)}else ve.render(Rt,Le)};function qh(M,N,q,H){D!==null&&M.isNodeMaterial&&D.setObject(H,M),_e===!0&&J.setState(M,q,!1),M.transparent===!0&&M.side===Ci&&M.forceSinglePass===!1?(M.side=$e,M.needsUpdate=!0,vr(M,N,H),M.side=tn,M.needsUpdate=!0,vr(M,N,H),M.side=Ci):vr(M,N,H)}this.compile=function(M,N,q=null){q===null&&(q=M),D!==null&&D.renderStart(M,N,q),b=Z.get(q),b.init(N),w.push(b),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),M!==q&&M.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),fi=this.localClippingEnabled,_e=J.init(this.clippingPlanes,fi),_e===!0&&J.setGlobalState(this.clippingPlanes,N),D!==null&&lt.render(b.state.shadowsArray,q,N);let H=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let dt=G.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let pt=dt[Et];qh(pt,q,N,G),H.add(pt)}else qh(dt,q,N,G),H.add(dt)}),b=w.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(M,N,q=null){let H=this.compile(M,N,q);return new Promise(G=>{function dt(){if(H.forEach(function(Et){let bt=Ot.get(Et).currentProgram;(bt===void 0||bt.isReady())&&H.delete(Et)}),H.size===0){G(M);return}setTimeout(dt,10)}Ee.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let tc=null;function Ld(M){tc&&tc(M)}function $h(){Qn.stop()}function Yh(){Qn.start()}let Qn=new kf;Qn.setAnimationLoop(Ld),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){tc=M,it.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},it.addEventListener("sessionstart",$h),it.addEventListener("sessionend",Yh),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(M,N);let q=it.enabled===!0&&it.isPresenting===!0,H=I!==null&&(K===null||q)&&I.begin(R,K);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,K),b=Z.get(M,w.length),b.init(N),b.state.textureUnits=$t.getTextureUnits(),w.push(b),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ne.setFromArrayCamera(N):Qt.setFromProjectionMatrix(ye,Ai,N.reversedDepth),fi=this.localClippingEnabled,_e=J.init(this.clippingPlanes,fi),S=ft.get(M,x.length),S.init(),x.push(S),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&ec(Et,N,-1/0,R.sortObjects)}ec(M,N,0,R.sortObjects),S.finish(),D!==null&&D.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Xt,V),Si=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Si&&Tt.addToRenderList(S,M),this.info.autoReset===!0&&this.info.reset(),_e===!0&&J.beginShadows();let G=b.state.shadowsArray;if(lt.render(G,M,N),_e===!0&&J.endShadows(),(H&&I.hasRenderPass())===!1){let Et=S.opaque,pt=S.transmissive;if(b.setupLights(),N.isArrayCamera){let bt=N.cameras;if(pt.length>0)for(let Dt=0,Vt=bt.length;Dt<Vt;Dt++){let ee=bt[Dt];Kh(Et,pt,M,ee)}Si&&Tt.render(M);for(let Dt=0,Vt=bt.length;Dt<Vt;Dt++){let ee=bt[Dt];Zh(S,M,ee,ee.viewport)}}else pt.length>0&&Kh(Et,pt,M,N),Si&&Tt.render(M),Zh(S,M,N)}K!==null&&z===0&&($t.updateMultisampleRenderTarget(K),$t.updateRenderTargetMipmap(K)),H&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),mt.resetDefaultState(),X=-1,j=null,w.pop(),w.length>0?(b=w[w.length-1],$t.setTextureUnits(b.state.textureUnits),_e===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function ec(M,N,q,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Et=N.isArrayCamera?Ne:Qt;if(!M.frustumCulled||M.intersectsFrustum(Et)){H&&Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ye);let pt=tt.update(M),bt=M.material;bt.visible&&S.push(M,pt,bt,q,Oe.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=N.isArrayCamera?Ne:Qt;if(!M.frustumCulled||M.intersectsFrustum(Et)){let pt=tt.update(M),bt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Oe.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Oe.copy(pt.boundingSphere.center)),Oe.applyMatrix4(M.matrixWorld).applyMatrix4(ye)),Array.isArray(bt)){let Dt=pt.groups;for(let Vt=0,ee=Dt.length;Vt<ee;Vt++){let Rt=Dt[Vt],te=bt[Rt.materialIndex];te&&te.visible&&S.push(M,pt,te,q,Oe.z,Rt,N)}}else bt.visible&&S.push(M,pt,bt,q,Oe.z,null,N)}}}let dt=M.children;for(let Et=0,pt=dt.length;Et<pt;Et++)ec(dt[Et],N,q,H)}function Zh(M,N,q,H){let{opaque:G,transmissive:dt,transparent:Et}=M;b.setupLightsView(q),_e===!0&&J.setGlobalState(R.clippingPlanes,q),H&&ut.viewport(gt.copy(H)),G.length>0&&ya(G,N,q),dt.length>0&&ya(dt,N,q),Et.length>0&&ya(Et,N,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Kh(M,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Rt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Be(1,1,{generateMipmaps:!0,type:Rt?li:yi,minFilter:bn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let dt=b.state.transmissionRenderTarget[H.id],Et=H.viewport||gt;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Y),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),Si&&Tt.render(q);let Vt=R.toneMapping;R.toneMapping=Pi;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),_e===!0&&J.setGlobalState(R.clippingPlanes,H),ya(M,q,H),$t.updateMultisampleRenderTarget(dt),$t.updateRenderTargetMipmap(dt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let te=0,Le=N.length;te<Le;te++){let Me=N[te],{object:ve,geometry:Je,material:At,group:ai}=Me;if(At.side===Ci&&ve.layers.test(H.layers)){let ce=At.side;At.side=$e,At.needsUpdate=!0,Jh(ve,q,H,Je,At,ai),At.side=ce,At.needsUpdate=!0,Rt=!0}}Rt===!0&&($t.updateMultisampleRenderTarget(dt),$t.updateRenderTargetMipmap(dt))}R.setRenderTarget(pt,bt,Dt),R.setClearColor(Y,at),ee!==void 0&&(H.viewport=ee),R.toneMapping=Vt}function ya(M,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,dt=M.length;G<dt;G++){let Et=M[G],{object:pt,geometry:bt,group:Dt}=Et,Vt=Et.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),pt.layers.test(q.layers)&&Jh(pt,N,q,bt,Vt,Dt)}}function Jh(M,N,q,H,G,dt){D!==null&&G.isNodeMaterial&&D.setObject(M,G),M.onBeforeRender(R,N,q,H,G,dt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,N,q,H,M,dt),G.transparent===!0&&G.side===Ci&&G.forceSinglePass===!1?(G.side=$e,G.needsUpdate=!0,R.renderBufferDirect(q,N,H,G,M,dt),G.side=tn,G.needsUpdate=!0,R.renderBufferDirect(q,N,H,G,M,dt),G.side=Ci):R.renderBufferDirect(q,N,H,G,M,dt),M.onAfterRender(R,N,q,H,G,dt)}function jh(M){let N=0;for(let q of M)q.texture!==null&&N++;return N}function vr(M,N,q){N.isScene!==!0&&(N=gi);let H=Ot.get(M),G=b.state.lights,dt=b.state.shadowsArray,Et=G.state.version,pt=Q.getParameters(M,G.state,dt,N,q,b.state.lightProbeGridArray),bt=Q.getProgramCacheKey(pt),Dt=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Dt===void 0&&(M.addEventListener("dispose",Jt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let ee=Dt.get(bt);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Et)return tu(M,pt),ee}else pt.uniforms=Q.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,q,pt),M.onBeforeCompile(pt,R),ee=Q.acquireProgram(pt,bt),Dt.set(bt,ee),H.uniforms=pt.uniforms;let Rt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=J.uniform),tu(M,pt),H.needsLights=Fd(M),H.lightsStateVersion=Et,H.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.sunLights.value=G.state.sun,Rt.sunLightShadows.value=G.state.sunShadow,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.sunShadowMatrix.value=G.state.sunShadowMatrix,Rt.sunShadowCascade.value=G.state.sunShadowCascade,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=jh(b.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function Dd(M,N,q,H,G){let dt=Ot.get(M),Et=dt.currentProgram.id+","+H+","+G,pt=dt.programVariants.get(Et);return pt===void 0?(pt=vr(M,N,q),dt.programVariants.set(Et,pt)):(dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=H,dt.toneMapping=G),pt}function Qh(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Qs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function tu(M,N){let q=Ot.get(M);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Nd(M,N,q,H,G){N.isScene!==!0&&(N=gi),$t.resetTextureUnits();let dt=N.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=A.get(H.envMap||Et,bt),Vt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Rt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Le=!!q.morphAttributes.color,Me=Pi;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Je=ve!==void 0?ve.length:0,At=Ot.get(H),ai=b.state.lights;if(_e===!0&&(fi===!0||M!==j)){let Se=M===j&&H.id===X;J.setState(H,M,Se)}let ce=!1,ts=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==ai.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Dt||H.fog===!0&&At.fog!==dt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==ee||At.morphTargets!==Rt||At.morphNormals!==te||At.morphColors!==Le||At.morphTargetsCount!==Je||At.numLightProbeGrids!==jh(b.state.lightProbeGridArray)?ce=!0:(At.outputColorSpace!==pt||At.toneMapping!==Me)&&(ts=!0):(ce=!0,At.__version=H.version);let je=At.currentProgram;(ce===!0||ts===!0)&&(je=ts===!0?Dd(H,N,G,pt,Me):vr(H,N,G),D&&H.isNodeMaterial&&D.onUpdateProgram(H,je,At));let Ma=!1,Ln=!1,es=!1,oe=je.getUniforms(),qe=At.uniforms;if(ut.useProgram(je.program)&&(Ma=!0,Ln=!0,es=!0),H.id!==X&&(X=H.id,Ln=!0),Ma||j!==M){ut.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",M.projectionMatrix),oe.setValue(U,"viewMatrix",M.matrixWorldInverse);let ze=oe.map.cameraPosition;ze!==void 0&&ze.setValue(U,mi.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&oe.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Ln=!0,es=!0)}if(At.needsLights&&(ai.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",ai.state.sunShadowMap,$t),ai.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",ai.state.directionalShadowMap,$t),ai.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",ai.state.spotShadowMap,$t),ai.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",ai.state.pointShadowMap,$t)),G.isSkinnedMesh){oe.setOptional(U,G,"bindMatrix"),oe.setOptional(U,G,"bindMatrixInverse");let Se=G.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),oe.setValue(U,"boneTexture",Se.boneTexture,$t))}G.isBatchedMesh&&(oe.setOptional(U,G,"batchingTexture"),oe.setValue(U,"batchingTexture",G._matricesTexture,$t),oe.setOptional(U,G,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",G._indirectTexture,$t),oe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",G._colorsTexture,$t));let Di=q.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&P.update(G,q,je),(Ln||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,oe.setValue(U,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=dv()),Ln){if(oe.setValue(U,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Ud(qe,es),dt&&H.fog===!0&&ot.refreshFogUniforms(qe,dt),ot.refreshMaterialUniforms(qe,H,ht,Lt,b.state.transmissionRenderTarget[M.id]),At.needsLights&&At.numLightProbeGrids>0){let Se=T,ze=0;for(let Wi of b.state.lightProbeGridArray)Wi.texture!==null&&(Se.textures[ze]=Wi.texture,Se.min[ze]=Wi.boundingBox.min,Se.max[ze]=Wi.boundingBox.max,Se.resolution[ze]=Wi.resolution,Se.intensity[ze]=Wi.intensity,ze++);for(let Wi in Se)Se[Wi].length=ze;qe.probesSH.value=Se.textures,qe.probesMin.value=Se.min,qe.probesMax.value=Se.max,qe.probesResolution.value=Se.resolution,qe.probesIntensity.value=Se.intensity}Qs.upload(U,Qh(At),qe,$t)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(U,Qh(At),qe,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&oe.setValue(U,"center",G.center),oe.setValue(U,"modelViewMatrix",G.modelViewMatrix),oe.setValue(U,"normalMatrix",G.normalMatrix),oe.setValue(U,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Se=H.uniformsGroups;for(let ze=0,Wi=Se.length;ze<Wi;ze++){let iu=Se[ze];xt.update(iu,je),xt.bind(iu,je)}}return je}function Ud(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Fd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(M,N,q){let H=Ot.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(M.texture).__webglTexture=N,Ot.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let q=Ot.get(M);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,q=0){K=M,W=N,z=q;let H=null,G=!1,dt=!1;if(M){let pt=Ot.get(M);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),gt.copy(M.viewport),St.copy(M.scissor),Ht=M.scissorTest,ut.viewport(gt),ut.scissor(St),ut.setScissorTest(Ht),X=-1;return}else if(pt.__webglFramebuffer===void 0)$t.setupRenderTarget(M);else if(pt.__hasExternalTextures)$t.rebindTextures(M,Ot.get(M.texture).__webglTexture,Ot.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Vt=M.depthTexture;if(pt.__boundDepthTexture!==Vt){if(Vt!==null&&Ot.has(Vt)&&(M.width!==Vt.image.width||M.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(dt=!0);let Dt=Ot.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?H=Dt[N][q]:H=Dt[N],G=!0):M.samples>0&&$t.useMultisampledRTT(M)===!1?H=Ot.get(M).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[q]:H=Dt,gt.copy(M.viewport),St.copy(M.scissor),Ht=M.scissorTest}else gt.copy(yt).multiplyScalar(ht).round(),St.copy(Zt).multiplyScalar(ht).round(),Ht=de;if(q!==0&&(H=C),ut.bindFramebuffer(U.FRAMEBUFFER,H)&&ut.drawBuffers(M,H),ut.viewport(gt),ut.scissor(St),ut.setScissorTest(Ht),G){let pt=Ot.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,q)}else if(dt){let pt=N;for(let bt=0;bt<M.textures.length;bt++){let Dt=Ot.get(M.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,q,pt)}}else if(M!==null&&q!==0){let pt=Ot.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,q)}X=-1};function eu(M){let N=Ot.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ae.textureFormatReadable(M.format),N.__typeReadable=Ae.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,q,H,G,dt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,bt);try{let Vt=M.textures[pt],ee=Vt.format,Rt=Vt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let te=eu(Vt);if(te.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&q>=0&&q<=M.height-G&&U.readPixels(N,q,H,G,rt.convert(ee),rt.convert(Rt),dt)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(M,N,q,H,G,dt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt)if(N>=0&&N<=M.width-H&&q>=0&&q<=M.height-G){let Dt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,bt);let Vt=M.textures[pt],ee=Vt.format,Rt=Vt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let te=eu(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Le),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(N,q,H,G,rt.convert(ee),rt.convert(Rt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);let Me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await uf(U,Me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Le),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Le),U.deleteSync(Me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,q=0){let H=Math.pow(2,-q),G=Math.floor(M.image.width*H),dt=Math.floor(M.image.height*H),Et=N!==null?N.x:0,pt=N!==null?N.y:0;$t.setTexture2D(M,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Et,pt,G,dt),ut.unbindTexture()},this.copyTextureToTexture=function(M,N,q=null,H=null,G=0,dt=0){let Et,pt,bt,Dt,Vt,ee,Rt,te,Le,Me=M.isCompressedTexture?M.mipmaps[dt]:M.image;if(q!==null)Et=q.max.x-q.min.x,pt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Vt=q.min.y,ee=q.isBox3?q.min.z:0;else{let oe=Math.pow(2,-G);Et=Math.floor(M.width*oe),pt=Math.floor(M.height*oe),M.isDataArrayTexture?bt=Me.depth:M.isData3DTexture?bt=Math.floor(Me.depth*oe):bt=1,Dt=0,Vt=0,ee=0}H!==null?(Rt=H.x,te=H.y,Le=H.z):(Rt=0,te=0,Le=0);let ve=rt.convert(N.format),Je=rt.convert(N.type),At;N.isData3DTexture?($t.setTexture3D(N,0),At=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),At=U.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),At=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let ai=ut.getParameter(U.UNPACK_ROW_LENGTH),ce=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=ut.getParameter(U.UNPACK_SKIP_PIXELS),je=ut.getParameter(U.UNPACK_SKIP_ROWS),Ma=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);let Ln=M.isDataArrayTexture||M.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let oe=Ot.get(M),qe=Ot.get(N),Di=Ot.get(oe.__renderTarget),Se=Ot.get(qe.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Di.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ze=0;ze<bt;ze++)Ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(M).__webglTexture,G,ee+ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,dt,Le+ze)),U.blitFramebuffer(Dt,Vt,Dt+Et,Vt+pt,Rt,te,Rt+Et,te+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Ot.has(M)){let oe=Ot.get(M),qe=Ot.get(N);ut.bindFramebuffer(U.READ_FRAMEBUFFER,F),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Di=0;Di<bt;Di++)Ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,G,ee+Di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,G),es?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.__webglTexture,dt,Le+Di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qe.__webglTexture,dt),G!==0?U.blitFramebuffer(Dt,Vt,Dt+Et,Vt+pt,Rt,te,Rt+Et,te+pt,U.COLOR_BUFFER_BIT,U.NEAREST):es?U.copyTexSubImage3D(At,dt,Rt,te,Le+Di,Dt,Vt,Et,pt):U.copyTexSubImage2D(At,dt,Rt,te,Dt,Vt,Et,pt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else es?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(At,dt,Rt,te,Le,Et,pt,bt,ve,Je,Me.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(At,dt,Rt,te,Le,Me.width,Me.height,bt,ve,Me.data):U.texSubImage3D(At,dt,Rt,te,Le,Et,pt,bt,ve,Je,Me):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,Rt,te,Et,pt,ve,Je,Me.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,Rt,te,Me.width,Me.height,ve,Me.data):U.texSubImage2D(U.TEXTURE_2D,dt,Rt,te,Et,pt,ve,Je,Me);ut.pixelStorei(U.UNPACK_ROW_LENGTH,ai),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),ut.pixelStorei(U.UNPACK_SKIP_ROWS,je),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,Ma),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(M){Ot.get(M).__webglFramebuffer===void 0&&$t.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$t.setTextureCube(M,0):M.isData3DTexture?$t.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$t.setTexture2DArray(M,0):$t.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){W=0,z=0,K=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function El(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.weighted=i=>{let s=0;for(let a of i)s+=a[1];let r=e()*s;for(let a of i)if((r-=a[1])<=0)return a[0];return i[0][0]},e}var Ut=(n,t,e)=>n<t?t:n>e?e:n,fe=(n,t,e)=>n+(t-n)*e,gs=n=>(n=Ut(n,0,1),n*n*(3-2*n)),Zf=(n,t)=>{let e=Math.max(1,Math.ceil(n*120)),i=n/e;for(let s=0;s<e;s++)t(i)},De=(n,t,e,i)=>fe(n,t,1-Math.exp(-e*i));var Ge={uSky:{value:new Ft(.42,.52,.68)},uGnd:{value:new Ft(.16,.17,.22)},uKey:{value:new Ft(.5,.56,.66)},uKD:{value:new O(-.45,.8,.42).normalize()},uRim:{value:new Ft(.5,.68,1)},uLamp:{value:1},uFlash:{value:0},uFog:{value:new Ft(.16,.22,.33)},uCam:{value:new O},uT:{value:0},uP:{value:new ae(0,0,.95,1)},uWet:{value:1},uRefl:{value:0},uV:{value:new O(0,.8,.5)},uEnd:{value:40}},Ii=`uniform vec3 uSky, uGnd, uKey, uKD, uRim, uFog, uCam, uV; uniform float uLamp, uFlash, uT, uWet, uRefl, uEnd; uniform vec4 uP;
vec3 clay(vec3 alb, vec3 n, vec3 wp, vec3 lamp, float ao, float wet){ vec3 v = normalize(uCam - wp); float h = n.y*.5+.5; vec3 amb = mix(uGnd, uSky, h*h*.6+h*.4); float k = max(0., (dot(n,uKD)+.25)/1.25); float nr = smoothstep(uP.z*2.2,uP.z*.3,distance(wp.xz,uP.xy))*uP.w; lamp = lamp*.8 + vec3(1.,.93,.80)*nr*.26*uLamp; lamp /= 1.+.55*max(lamp.r,lamp.b); vec3 c = alb*1.18*(amb*ao*1.15 + uKey*k*1.25 + lamp*(.45+.55*max(0., n.y*.4+n.z*.6+.35))); float f = pow(1.-max(dot(n,v),0.), 3.); vec3 hv = normalize(v+uKD); float s = pow(max(dot(n,hv),0.), 48.); c += uRim*f*.42*(.35+.65*max(n.y+.3,0.)) + (uKey*1.6+lamp*.8)*s*.55*wet; c += alb*vec3(.75,.88,1.25)*uFlash*(.35+.65*max(n.y,0.)); return c; }
vec3 haze(vec3 c, vec3 wp){ float d = clamp((uP.y - wp.z - 8.)/20., 0., 1.); return mix(c, uFog, d*d*.55); }
void clipRefl(float y){ if (uRefl > .5 && y < .0) discard; }`,hi=(n={})=>{let t={};for(let e in Ge)t[e]=Ge[e];for(let e in n)t[e]=n[e];return t},Kf=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer};function ir(n,t,e){let i=(u,c)=>new u(t,c[0],c[1]),s=i(Uint16Array,n.pos),r=n.nv,a=new Float32Array(r*3);for(let u=0;u<r*3;u++)a[u]=s[u]*n.sc+n.lo[u%3];let o=new ni;o.setAttribute("position",new Pe(a,3));let l=i(Int8Array,n.nrm),h=new Int8Array(r*4);for(let u=0;u<r;u++)h[u*4]=l[u*3],h[u*4+1]=l[u*3+1],h[u*4+2]=l[u*3+2];if(o.setAttribute("normal",new Pe(h,4,!0)),n.uv){let u=i(Uint16Array,n.uv);if(e){let c=new Uint16Array(u.length);for(let f=0;f<r;f++){let[d,g]=e(u[f*2]/65535,u[f*2+1]/65535);c[f*2]=d*65535,c[f*2+1]=g*65535}u=c}o.setAttribute("uv",new Pe(u.slice(),2,!0))}if(n.col){let u=i(Uint8Array,n.col),c=new Uint8Array(r*4);for(let f=0;f<r;f++)for(let d=0;d<3;d++)c[f*4+d]=u[f*3+d];o.setAttribute("col",new Pe(c,4,!0))}if(n.ji){let u=n.ji[1]/r,c=i(Uint8Array,n.ji),f=i(Uint8Array,n.jw),d=new Uint8Array(r*4),g=new Uint8Array(r*4);for(let v=0;v<r;v++)if(u===2)d[v*4]=c[v*2],d[v*4+1]=c[v*2+1],g[v*4]=f[v],g[v*4+1]=255-f[v];else for(let p=0;p<4;p++)d[v*4+p]=c[v*4+p],g[v*4+p]=f[v*4+p];o.setAttribute("ji",new Pe(d,4,!1)),o.setAttribute("jw",new Pe(g,4,!0)),o.w4=u===4}return o.setIndex(new Pe(i(Uint16Array,n.idx).slice(),1)),o}var Th=async n=>{let t=await fetch(n);if(!t.ok)throw new Error(n);let e=await t.json();return{...e,buf:e.bin?Kf(e.bin):null}},Eh=Kf,xs=(n,t=!0,e=!0)=>new Promise((i,s)=>new Hr().load(n,r=>{r.colorSpace=t?Ye:Bi,r.flipY=!1,r.anisotropy=4,r.generateMipmaps=e,e||(r.minFilter=Re),i(r)},void 0,()=>s(new Error(n))));var Wn={kaisha:{n:"\u4F1A\u793E\u54E1",model:["kaisha","kaisha","bucho","ol"],sp:5,turn:13,r:.3,n_:1,grip:1,pt:100,d:"\u5B9A\u6642\u306B\u51FA\u305F\u3002\u5098\u306F\u306A\u3044\u3002\u4F1A\u8B70\u306E\u8CC7\u6599\u306F\u3001\u3082\u3046\u6FE1\u308C\u3066\u3044\u308B\u3002"},oba:{n:"\u5168\u529B\u75BE\u8D70\u3059\u308B\u304A\u3070\u3061\u3083\u3093",model:["oba"],sp:7.7,slow:3,turn:12,r:.32,n_:1,grip:1.5,pt:150,d:"\u6700\u521D\u306E\u4E8C\u79D2\u306F\u3001\u9678\u4E0A\u90E8\u3088\u308A\u901F\u3044\u3002\u4E8C\u79D2\u3057\u304B\u3001\u3082\u305F\u306A\u3044\u3002"},riku:{n:"\u9678\u4E0A\u90E8",model:["riku"],sp:7.6,turn:5.2,r:.28,n_:1,grip:.8,pt:180,d:"\u307E\u3063\u3059\u3050\u306A\u3089\u8AB0\u306B\u3082\u8CA0\u3051\u306A\u3044\u3002\u89D2\u306B\u306F\u8CA0\u3051\u308B\u3002"},sumo:{n:"\u5DE8\u5927\u306A\u529B\u58EB",model:["sumo"],sp:4,turn:5,r:.62,n_:3,grip:3.2,pt:400,d:"\u4E00\u4EBA\u3067\u4E09\u4EBA\u5206\u3002\u60AA\u6C17\u306F\u306A\u3044\u3002\u672C\u5F53\u306B\u3001\u306A\u3044\u3002"},inu:{n:"\u72AC",model:["inu"],sp:6.8,turn:17,r:.26,n_:.5,grip:.55,pt:120,d:"\u96E8\u3084\u3069\u308A\u306E\u304A\u793C\u306B\u3001\u4E2D\u3067\u4F53\u3092\u3076\u308B\u3076\u308B\u3059\u308B\u3002"},chari:{n:"\u81EA\u8EE2\u8ECA\u306E\u4EBA",model:["chari"],sp:9.4,turn:2.6,r:.42,n_:1,grip:1,pt:220,d:"\u4E00\u76F4\u7DDA\u306B\u6765\u308B\u3002\u30D9\u30EB\u3092\u9CF4\u3089\u3057\u305F\u3089\u3001\u3082\u3046\u6B62\u307E\u308C\u306A\u3044\u3002"},kasao:{n:"\u5098\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA",model:["kasao"],sp:5.3,turn:11,r:.34,n_:1,grip:1.2,pt:260,d:"\u6301\u3063\u3066\u3044\u308B\u3002\u3055\u3057\u3066\u3044\u308B\u3002\u305D\u308C\u3067\u3082\u3001\u5165\u308A\u305F\u3044\u3002"},kyoryu:{n:"\u5DE8\u5927\u306A\u6050\u7ADC",model:["kyoryu"],sp:5,turn:3,r:1.35,n_:6,grip:99,pt:5e3,d:"\u516D\u5343\u516D\u767E\u4E07\u5E74\u3076\u308A\u306E\u96E8\u3002\u6FE1\u308C\u308B\u306E\u306F\u3001\u3044\u3084\u3060\u3002"}},nr=Object.keys(Wn),Xn={spin:{n:"\u5098\u56DE\u8EE2\u30A2\u30BF\u30C3\u30AF",s:"\u56DE\u8EE2",t:1.5,d:"\u5098\u3092\u9AD8\u901F\u3067\u307E\u308F\u3057\u3001\u307E\u308F\u308A\u3092\u5168\u54E1\u306F\u3058\u304D\u98DB\u3070\u3059\u3002",up:["1.5\u79D2","2.0\u79D2","2.5\u79D2\u30FB\u7BC4\u56F21.3\u500D"]},giant:{n:"\u5DE8\u5927\u5316",s:"\u5DE8\u5927",t:5,d:"\u81EA\u5206\u3082\u5098\u30823\u500D\u3002\u4EBA\u3092\u306F\u306D\u98DB\u3070\u3057\u3066\u8D70\u308B\u3002",up:["5\u79D2","6.5\u79D2","8\u79D2"]},thunder:{n:"\u96F7\u306E\u5A01\u5687",s:"\u96F7",t:.5,d:"\u96F7\u3092\u843D\u3068\u3057\u3001\u307E\u308F\u308A\u3092\u3057\u3073\u308C\u3055\u305B\u308B\u3002",up:["2.5\u79D2","3.5\u79D2","4.5\u79D2\u30FB\u6050\u7ADC\u306B\u3082\u52B9\u304F"]},fake:{n:"\u507D\u7269\u306E\u5098",s:"\u507D\u5098",t:7,d:"\u9053\u306B\u5098\u3092\u7F6E\u304F\u3002\u307F\u3093\u306A\u3001\u305D\u3063\u3061\u3078\u884C\u304F\u3002",up:["7\u79D2","9\u79D2","11\u79D2\u30FB\u6700\u5F8C\u306B\u7834\u88C2"]},dummy:{n:"\u66FF\u3048\u7389",s:"\u66FF\u3048\u7389",t:7,d:"\u81EA\u5206\u305D\u3063\u304F\u308A\u306E\u4EBA\u5F62\u304C\u8D70\u308A\u3001\u8FFD\u3063\u624B\u3092\u9023\u308C\u3066\u3044\u304F\u3002",up:["7\u79D2","9\u79D2","2\u4F53\u306B\u5897\u3048\u308B"]}},qn=Object.keys(Xn),ui={vinyl:{n:"\u30D3\u30CB\u30FC\u30EB\u5098",r:.95,cap:6,dur:100,sp:1,fl:1,cost:0,d:"\u30B3\u30F3\u30D3\u30CB\u3067\u4E94\u767E\u5186\u3002\u3060\u308C\u3082\u304C\u6B32\u3057\u304C\u308B\u3001\u900F\u660E\u306A\u5C4B\u6839\u3002"},oritatami:{n:"\u6298\u308A\u305F\u305F\u307F\u5098",r:.76,cap:4,dur:70,sp:1.14,fl:1.1,cost:150,d:"\u5C0F\u3055\u3044\u3002\u5165\u308C\u306A\u3044\u3002\u5165\u308C\u305F\u304F\u306A\u3044\u4EBA\u306B\u3001\u304A\u3059\u3059\u3081\u3002"},wagasa:{n:"\u548C\u5098",r:1,cap:6,dur:125,sp:.97,fl:1.55,cost:400,d:"\u307E\u308F\u3059\u305F\u3081\u306B\u751F\u307E\u308C\u305F\u5098\u3002\u4EBA\u3082\u3088\u304F\u98DB\u3076\u3002"},higasa:{n:"\u30EC\u30FC\u30B9\u306E\u65E5\u5098",r:.84,cap:5,dur:60,sp:1.08,fl:1.2,bonus:1.35,cost:700,d:"\u96E8\u306E\u65E5\u306B\u3055\u3059\u3082\u306E\u3067\u306F\u306A\u3044\u3002\u3060\u304B\u3089\u3001\u5F97\u70B9\u304C\u9AD8\u3044\u3002"},golf:{n:"\u30B4\u30EB\u30D5\u5098",r:1.24,cap:9,dur:150,sp:.92,fl:.9,cost:1100,d:"\u5927\u304D\u3044\u3002\u4E5D\u4EBA\u5165\u308C\u308B\u3002\u5165\u308C\u3066\u3069\u3046\u3059\u308B\u3002"},parasol:{n:"\u30D3\u30FC\u30C1\u30D1\u30E9\u30BD\u30EB",r:1.62,cap:12,dur:190,sp:.84,fl:1.1,bonus:1.2,cost:1700,d:"\u6D77\u304B\u3089\u501F\u308A\u3066\u304D\u305F\u3002\u8FD4\u3059\u4E88\u5B9A\u306F\u306A\u3044\u3002"},koumori:{n:"\u7D33\u58EB\u306E\u3053\u3046\u3082\u308A\u5098",r:.95,cap:6,dur:140,sp:1.05,fl:1.25,dash:1.35,cost:2400,d:"\u7121\u8A00\u3067\u304B\u308F\u3057\u3001\u7121\u8A00\u3067\u53BB\u308B\u3002\u56DE\u907F\u304C\u9577\u3044\u3002"},kinpaku:{n:"\u91D1\u3071\u304F\u306E\u5098",r:1,cap:7,dur:120,sp:1.02,fl:1.2,bonus:1.8,bait:1.4,cost:4e3,d:"\u76EE\u7ACB\u3064\u3002\u9060\u304F\u306E\u4EBA\u307E\u3067\u3001\u8D70\u3063\u3066\u304F\u308B\u3002"}},wn=Object.keys(ui),rn={yudachi:{n:"\u5915\u7ACB",rain:.75,wind:0,light:0,night:.15,d:"\u3059\u3050\u3084\u3080\u3001\u3068\u8A00\u308F\u308C\u3066\u3044\u308B\u3002"},ooame:{n:"\u5927\u96E8",rain:1,wind:0,light:0,night:.45,d:"\u6C34\u305F\u307E\u308A\u304C\u591A\u3044\u3002\u3059\u3079\u308A\u307E\u3059\u3002",puddle:1.6},raiu:{n:"\u96F7\u96E8",rain:1,wind:.3,light:1,night:.7,d:"\u3068\u304D\u3069\u304D\u843D\u3061\u308B\u3002\u8FFD\u3063\u624B\u306B\u3082\u843D\u3061\u308B\u3002"},boufu:{n:"\u66B4\u98A8\u96E8",rain:1.1,wind:1,light:0,night:.35,d:"\u5098\u304C\u3001\u6301\u3063\u3066\u3044\u304B\u308C\u307E\u3059\u3002"},yoru:{n:"\u591C\u306E\u8C6A\u96E8",rain:1.15,wind:.2,light:.3,night:1,d:"\u6697\u3044\u3002\u5098\u306F\u3001\u3088\u304F\u898B\u3048\u308B\u3002",bait:1.15},tenki:{n:"\u304D\u3064\u306D\u306E\u5AC1\u5165\u308A",rain:.5,wind:0,light:0,night:0,d:"\u6674\u308C\u3066\u3044\u308B\u306E\u306B\u3001\u964D\u3063\u3066\u3044\u308B\u3002",bonus:1.15}},Al=Object.keys(rn),ri={ekimae:{n:"\u99C5\u524D",b:["office","office2","zakkyo2","drug","konbini","karaoke","ramen","cafe","zakkyo","koban","pachinko"],park:.06,rank:0},shoten:{n:"\u5546\u5E97\u8857",b:["yaoya","honya","hanaya","cleaning","cafe","ramen","sento","kasaya","konbini","zakkyo","drug"],park:.06,rank:1},jutaku:{n:"\u4F4F\u5B85\u5730",b:["ie","ie2","apato","mansion","ie","ie2","konbini","koban","cleaning","sento"],park:.18,rank:2},yokocho:{n:"\u98F2\u307F\u5C4B\u6A2A\u4E01",b:["izakaya","ramen","karaoke","zakkyo","izakaya","pachinko","sento","zakkyo2"],park:.03,rank:3},kaihatsu:{n:"\u518D\u958B\u767A\u5730\u533A",b:["koji","office2","office","stand","koji","mansion","zakkyo2","kasaya"],park:.12,rank:4}},sa=Object.keys(ri),vs={ramen:6,konbini:12,drug:9,yaoya:6,cafe:6,izakaya:6,honya:6,cleaning:6,karaoke:6,zakkyo:6,zakkyo2:9,office:12,office2:9,mansion:12,apato:9,ie:6,ie2:6,sento:12,koban:6,pachinko:12,stand:12,hanaya:6,kasaya:6,koji:12},sr={taikin:{n:"\u9000\u52E4\u30E9\u30C3\u30B7\u30E5",s:"\u3044\u3063\u305B\u3044\u306B\u3001\u5B9A\u6642\u3067\u3059",k:"kaisha",c:46,side:1},bukatsu:{n:"\u90E8\u6D3B\u5E30\u308A",s:"\u968A\u5217\u3092\u7D44\u3093\u3067\u3001\u8D70\u3063\u3066\u304D\u307E\u3059",k:"riku",c:16,side:1},sale:{n:"\u30BF\u30A4\u30E0\u30BB\u30FC\u30EB\u7D42\u4E86",s:"\u304A\u3070\u3061\u3083\u3093\u304C\u3001\u5916\u306B\u51FA\u307E\u3059",k:"oba",c:22,side:0},keiko:{n:"\u76F8\u64B2\u90E8\u5C4B\u3001\u5168\u54E1\u3067\u5916\u51FA",s:"\u9053\u304C\u3001\u305B\u307E\u304F\u306A\u308A\u307E\u3059",k:"sumo",c:7,side:1},sanpo:{n:"\u6563\u6B69\u306E\u6642\u9593",s:"\u72AC\u306F\u3001\u5217\u3092\u5B88\u308A\u307E\u305B\u3093",k:"inu",c:14,side:0},chari:{n:"\u81EA\u8EE2\u8ECA\u306E\u96C6\u56E3",s:"\u30D9\u30EB\u306E\u97F3\u306B\u6CE8\u610F",k:"chari",c:9,side:1},kasao:{n:"\u5098\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u305F\u3061",s:"\u6301\u3063\u3066\u3044\u308B\u306E\u306B\u3001\u6765\u307E\u3059",k:"kasao",c:12,side:0}},jf=n=>({len:n?80+Math.min(40,n*10):95,from:[5,30,55,80][Math.min(n,3)]+Math.max(0,n-3)*15,to:Math.min(230,[62,110,155,200][Math.min(n,3)]+Math.max(0,n-3)*20),sp:1+Math.min(.22,n*.05),dino:n?34:26,dinos:n>2?2:1}),Tn=[[0,"\u898B\u7FD2\u3044\u306E\u76F8\u68D2"],[6e4,"\u99C5\u524D\u306E\u907F\u96E3\u6240"],[2e5,"\u5165\u308C\u306A\u3044\u4EBA"],[5e5,"\u96E8\u3092\u3088\u3076\u8005"],[11e5,"\u5546\u5E97\u8857\u306E\u6575"],[22e5,"\u5098\u306E\u756A\u4EBA"],[4e6,"\u4F4E\u6C17\u5727\u306E\u5316\u8EAB"],[8e6,"\u964D\u6C34\u78BA\u7387\u767E\u30D1\u30FC\u30BB\u30F3\u30C8"],[15e6,"\u4FFA\u306E\u5098\u3060"]],$n=n=>{let t=0;return Tn.forEach(([e],i)=>{n>=e&&(t=i)}),t},ra=[0,120,400],Rl=[["first","\u306F\u3058\u3081\u3066\u306E\u96E8","1\u56DE\u3001\u5916\u306B\u51FA\u308B",n=>n.plays>=1],["sun1","\u96E8\u3042\u304C\u308A","\u306F\u3058\u3081\u3066\u6674\u308C\u9593\u3092\u898B\u308B",n=>n.waves>=1],["sun3","\u4E09\u5EA6\u306E\u6674\u308C\u9593","1\u56DE\u3067\u30013\u5EA6\u6674\u308C\u3055\u305B\u308B",n=>n.bestWave>=3],["near50","\u7D19\u4E00\u91CD","\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3057\u3092\u3001\u901A\u7B9750\u56DE",n=>n.near>=50],["near1k","\u5F53\u305F\u3089\u306A\u3044\u4EBA","\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3057\u3092\u3001\u901A\u7B971,000\u56DE",n=>n.near>=1e3],["fling5","\u9060\u5FC3\u529B","\u3072\u3068\u632F\u308A\u3067\u30015\u4EBA\u3092\u98DB\u3070\u3059",n=>n.bestFling>=5],["fling12","\u4EBA\u9593\u6D17\u6FEF\u6A5F","\u3072\u3068\u632F\u308A\u3067\u300112\u4EBA\u3092\u98DB\u3070\u3059",n=>n.bestFling>=12],["full","\u6E80\u54E1\u5FA1\u793C","\u5B9A\u54E1\u3044\u3063\u3071\u3044\u304B\u3089\u3001\u7ACB\u3066\u76F4\u3059",n=>n.over>=1],["in10","\u76F8\u5408\u3044\u5098\uFF08\u5927\uFF09","10\u4EBA\u3068\u3001\u3044\u3063\u3057\u3087\u306B\u5165\u308B",n=>n.bestIn>=10],["sumo","\u571F\u4FF5\u304E\u308F","\u529B\u58EB\u3092\u3001\u632F\u308A\u843D\u3068\u3059",n=>n.sumo>=1],["bike","\u524D\u65B9\u4E0D\u6CE8\u610F","\u81EA\u8EE2\u8ECA\u30923\u53F0\u3001\u58C1\u306B\u3076\u3064\u3051\u308B",n=>n.bikes>=3],["kasa","\u6301\u3063\u3066\u308B\u3088\u306D","\u5098\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u3068\u3001\u5098\u3092\u3076\u3064\u3051\u308B",n=>n.kasa>=1],["dino","\u7D19\u4E00\u91CD\uFF08\u767D\u4E9C\u7D00\uFF09","\u6050\u7ADC\u306E\u3072\u3068\u304B\u307F\u3092\u3001\u304B\u308F\u3059",n=>n.dino>=1],["dino20","\u6050\u7ADC\u306B\u6163\u308C\u305F","\u6050\u7ADC\u306E\u3072\u3068\u304B\u307F\u3092\u300120\u56DE\u304B\u308F\u3059",n=>n.dino>=20],["combo40","\u96E8\u3088\u308A\u3082\u901F\u304F","\u9023\u7D9A40",n=>n.bestCombo>=40],["umb4","\u5098\u7ACB\u3066","\u5098\u30924\u672C\u305D\u308D\u3048\u308B",n=>Object.keys(n.umb).length>=4],["umb8","\u5098\u5C4B\u304C\u3072\u3089\u3051\u308B","\u5098\u30928\u672C\u305D\u308D\u3048\u308B",n=>Object.keys(n.umb).length>=8],["lost100","\u898B\u5931\u308F\u308C\u308B","100\u4EBA\u3092\u3001\u307E\u304F",n=>n.lost>=100],["m3","\u4E09\u5206\u9593\u306E\u96E8","3\u5206\u3001\u5916\u306B\u3044\u308B",n=>n.bestT>=180],["m5","\u4E94\u5206\u9593\u306E\u96E8","5\u5206\u3001\u5916\u306B\u3044\u308B",n=>n.bestT>=300]],Jf=[["shizuka","\u9759\u304B\u306A\u96E8","\u8FFD\u3063\u624B\u306F\u534A\u5206\u3002\u3067\u3082\u3001\u5098\u3082\u307C\u308D\u307C\u308D",{durK:.5,popK:.5}],["inu","\u72AC\u306E\u65E5","\u8FFD\u3063\u624B\u306E\u516D\u5272\u304C\u3001\u72AC",{mix:"inu"}],["oba","\u7279\u58F2\u65E5","\u304A\u3070\u3061\u3083\u3093\u304C\u3001\u753A\u3058\u3085\u3046\u306B\u3044\u308B",{mix:"oba"}],["riku","\u5927\u4F1A\u5F53\u65E5","\u9678\u4E0A\u90E8\u304C\u3001\u5168\u54E1\u305D\u308D\u3063\u3066\u3044\u308B",{mix:"riku"}],["sumo","\u521D\u65E5","\u529B\u58EB\u306E\u5272\u5408\u304C\u3001\u3068\u3066\u3082\u9AD8\u3044",{mix:"sumo"}],["kasao","\u5168\u54E1\u3001\u5098\u3092\u6301\u3063\u3066\u3044\u308B","\u6301\u3063\u3066\u3044\u308B\u306E\u306B\u3001\u6765\u308B",{mix:"kasao"}],["kyou","\u6050\u7ADC\u3001\u671D\u304B\u3089","\u6050\u7ADC\u304C\u3001\u306F\u3058\u3081\u304B\u3089\u3044\u308B",{dino:1}]],rr=(n=new Date)=>{let t=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,e=7;for(let i of t)e=Math.imul(e,31)+i.charCodeAt(0)>>>0;return e=Math.imul(e^e>>>15,2654435761)>>>0,{key:t,seed:e,rule:Jf[e%Jf.length],area:sa[(e>>>5)%sa.length],weather:Al[(e>>>9)%Al.length]}},Ah=n=>n>=1e6?["\u5FEB\u6674","\u3053\u306E\u96E8\u306F\u3001\u3042\u306A\u305F\u306E\u3082\u306E\u3067\u3059"]:n>=5e5?["\u6674\u308C","\u5098\u304C\u3001\u3042\u306A\u305F\u3092\u9078\u3093\u3067\u3044\u307E\u3059"]:n>=25e4?["\u8584\u65E5","\u3082\u3046\u3001\u3060\u308C\u3082\u5165\u308C\u307E\u305B\u3093"]:n>=1e5?["\u304F\u3082\u308A","\u306A\u304B\u306A\u304B\u3001\u5165\u308C\u3066\u3082\u3089\u3048\u307E\u305B\u3093"]:n>=3e4?["\u5C0F\u96E8","\u80A9\u304C\u3001\u3059\u3053\u3057\u6FE1\u308C\u307E\u3057\u305F"]:["\u672C\u964D\u308A","\u5168\u54E1\u3001\u6FE1\u308C\u307E\u3057\u305F"];var xe=16,an=96,We=24;var Qf=n=>`attribute vec4 iA; attribute vec2 iB; ${n||""} varying vec2 vUv; varying vec3 vN, vW; varying float vK; void main(){ float c = cos(iA.w), s = sin(iA.w); mat3 R = mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w = R*position*iB.y + iA.xyz; w.y -= iB.x; vN = R*normal.xyz; vW = w; vUv = uv; vK = iB.x; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,td=`uniform sampler2D mA, mE; ${Ii} varying vec2 vUv; varying vec3 vN, vW; varying float vK; void main(){ if (vW.y < -.02) discard; clipRefl(vW.y); vec3 a = texture2D(mA, vUv).rgb, e = texture2D(mE, vUv).rgb; vec3 n = normalize(vN), v = normalize(uCam-vW); float h = n.y*.5+.5; vec3 c = a*(mix(uGnd,uSky,h)*1.15 + uKey*max(0.,(dot(n,uKD)+.2)/1.2)); e *= e*2.6*uLamp; c += e/(1.+.9*dot(e,vec3(.3,.5,.2))); vec3 hv = normalize(v+uKD); c += uKey*pow(max(dot(n,hv),0.),30.)*.5*step(.5,n.y) + uRim*pow(1.-max(dot(n,v),0.),4.)*.12; c += a*vec3(.75,.88,1.25)*uFlash*(.3+.7*max(n.y,0.)); gl_FragColor = vec4(haze(c, vW), 1.); }`,Cl=class{constructor(t,e){this.scene=t,this.base=e,this.H={},this.P={},this.tiles=new Map,this.job=[],this.free=[],this.houses=[],this.shown="",this.duck=new Map,this.refl={value:null},this.reflM={value:new re},this.res={value:new Wt(1,1)},this.shine={value:1},this.rain={value:1},this.makeGround()}inst(t,e,i,s){let r=new Ri;for(let h in t.attributes)r.setAttribute(h,t.attributes[h]);r.setIndex(t.index);let a=new Ze(new Float32Array(e*4),4),o=new Ze(new Float32Array(e*2),2);a.setUsage(Sn),o.setUsage(Sn),r.setAttribute("iA",a),r.setAttribute("iB",o),r.instanceCount=0;let l=new pe(r,i);return l.frustumCulled=!1,l.renderOrder=s,this.scene.add(l),{g:r,A:a,B:o,n:e,i:0,m:l}}async load(t,e){let i=[...new Set(ri[t].b.concat(["zakkyo","konbini"]))],s=0;await Promise.all(i.map(async r=>{if(!this.H[r]){let[a,o,l]=await Promise.all([fetch(`${this.base}town/${r}.json`).then(u=>u.json()),xs(`${this.base}town/${r}_a.webp`),xs(`${this.base}town/${r}_e.webp`)]),h=this.inst(ir(a,Eh(a.bin)),24,new me({uniforms:hi({mA:{value:o},mE:{value:l}}),vertexShader:Qf(),fragmentShader:td}),2);h.j=a,this.H[r]=h}e?.(++s/i.length)}))}async loadProps(){let[t,e,i]=await Promise.all([fetch(this.base+"town/props.json").then(s=>s.json()),xs(this.base+"town/props_a.webp"),xs(this.base+"town/props_e.webp")]);this.pmat=new me({uniforms:hi({mA:{value:e},mE:{value:i}}),vertexShader:Qf(),fragmentShader:td});for(let s of t){let[r,a]=s.tile,o=this.inst(ir(s,Eh(s.bin),(l,h)=>[(r+Ut(l,.006,.994))/8,(a+Ut(h,.006,.994))/8]),48,this.pmat,2);o.j=s,this.P[s.name]=o}}set(t){this.city=t;for(let e of this.tiles.values())this.drop(e);this.tiles.clear(),this.job=[],this.shown="",this.duck.clear()}makeGround(){this.pg=new yn(xe,xe),this.pg.rotateX(-Math.PI/2),this.gmat=()=>new me({uniforms:hi({m0:{value:null},m1:{value:null},o:{value:new Wt},rc:{value:Array.from({length:4},()=>new ae)},rk:{value:new ae},refl:this.refl,res:this.res,shine:this.shine,rain:this.rain}),vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D m0, m1, refl; uniform vec2 o, res; uniform vec4 rc[4]; uniform vec4 rk; uniform float shine, rain; ${Ii} varying vec3 vW;
      float hs(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      vec2 ring(vec2 p, float sc, float sp){ vec2 g = p*sc, r = vec2(0.); vec2 i = floor(g); for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 c = i+vec2(x,y)-.5+step(.5,fract(g))*0.; vec2 q = floor(g-.5)+vec2(x,y); float h = hs(q), t = fract(uT*sp*(.7+h*.6)+h*7.); vec2 d = g-(q+.5+.35*(vec2(hs(q+3.1),hs(q+7.7))-.5)*2.*.5); float l = length(d), w = l-t*.62; r += d/(l+.001)*sin(w*38.)*exp(-w*w*240.)*(1.-t); } return r; }
      void main(){ vec2 p = vW.xz, u = ((p-o)/${xe.toFixed(1)}*${(an-2).toFixed(1)}+1.)/${an.toFixed(1)}; vec4 m = texture2D(m0, u); vec3 lamp = texture2D(m1, ((p-o)/${xe.toFixed(1)}*${(We-2).toFixed(1)}+1.)/${We.toFixed(1)}).rgb; lamp *= lamp*3.4; float px = length(fwidth(p));
        float sd = (m.r-.5)*4., side = smoothstep(-px, px, sd), big = ns(p*.35), fine = ns(p*7.)*.6+ns(p*19.)*.4; vec3 road = vec3(.082,.092,.118)*(.75+.35*big+.35*(fine-.5)); vec2 bp = p/vec2(.62,.62); vec2 bi = floor(bp); vec2 bf = abs(fract(bp)-.5); float gr = smoothstep(.5-px*1.4-.02, .5-.02, max(bf.x,bf.y)); vec3 pave = mix(vec3(.36,.345,.33),vec3(.42,.40,.375),hs(bi))*(.9+.2*(fine-.5)); pave = mix(pave, pave*.55, gr*.8); float tl = step(abs(sd-.86),.09)*0.; vec3 a = mix(road, pave, side); float curb = smoothstep(.16+px,.16,abs(sd-.10)); a = mix(a, vec3(.50,.49,.47), curb*side); a *= 1.-.55*smoothstep(.16+px,0.,-sd)*(1.-side);
        float yb = smoothstep(.15+px,.15,abs(sd-1.05)); vec2 dp = fract(p*6.)-.5; a = mix(a, vec3(.62,.44,.06)*(.85+.4*smoothstep(.32,.2,length(dp))), yb*side*.9);
        float pt = smoothstep(.5-px*1.2, .5+px*1.2, m.a); a = mix(a, vec3(.60,.62,.62)*(.75+.4*fine), pt*(1.-side)*.88);
        for(int i=0;i<4;i++){ float k = i==0?rk.x:i==1?rk.y:i==2?rk.z:rk.w; if(k<.5) continue; vec4 r = rc[i]; vec2 q = min(p-r.xy, r.zw-p); float d = min(q.x,q.y), in_ = smoothstep(-px,px,d); vec3 b; if(k<1.5){ float g = ns(p*2.4)*.5+ns(p*9.)*.5; b = mix(vec3(.10,.20,.07),vec3(.20,.34,.10),g); float dirt = smoothstep(2.6,1.2,length((p-(r.xy+r.zw)*.5)*vec2(.8,1.))+ns(p)*.8); b = mix(b, vec3(.34,.25,.16)*(.8+.3*fine), dirt); b = mix(vec3(.42,.40,.37), b, smoothstep(.14-px,.14+px,d)); } else if(k<2.5){ vec2 c = p-(r.xy+r.zw)*.5; float rr = length(c), an = atan(c.y,c.x); float t = step(.5,fract(rr*.55))*.5+step(.5,fract(an*3.8197))*.5; b = mix(vec3(.44,.38,.33),vec3(.58,.51,.44),t)*(.88+.2*fine); } else { b = road*1.25; float ln = smoothstep(.05+px,.05,abs(fract((p.x-r.x)/3.+.5)-.5)*3.)*step(.6,abs(p.y-(r.y+r.w)*.5)); b = mix(b, vec3(.6), ln*.8); } a = mix(a, b, in_); }
        float ao = m.b; float pud = smoothstep(.47,.55, m.g+(ns(p*1.7)-.5)*.10+(ns(p*5.)-.5)*.03); float damp_ = uWet*(.55+.45*smoothstep(.35,.65,big)); a *= mix(1., .62, damp_*(1.-pud)); a = mix(a, a*.30, pud);
        float dry = smoothstep(uP.z*1.06, uP.z*.82, distance(p,uP.xy))*uP.w; vec2 rp = (ring(p,1.6,1.5)+ring(p+4.7,2.6,1.9))*rain*(1.-dry); vec3 n = normalize(vec3(rp.x*(.10+.12*pud)+(fine-.5)*.10*(1.-pud), 1., rp.y*(.10+.12*pud)+(ns(p*7.+9.)-.5)*.10*(1.-pud))); vec3 v = normalize(uCam-vW); vec3 c = a*((uSky*.95+uKey*.55)*ao + lamp*(.55+.45*ao)); c += a*vec3(.75,.88,1.25)*uFlash*.9;
        vec2 su = gl_FragCoord.xy/res; float fr = .05+.95*pow(1.-max(dot(n,v),0.),4.); float rough = mix(3.6,.35,pud); vec2 off = n.xz*vec2(.055,.075); vec3 rf = textureLod(refl, vec2(1.-su.x-off.x, su.y+off.y), rough).rgb; float k = mix(.16+.16*damp_*(1.-side*.35), .62, pud)*uWet*shine; k += fr*.25*uWet; vec3 skyr = mix(uFog, uSky, .5)*.35*(pud*.8+.2); c = c*(1.-k*.45) + (rf*1.15+skyr*(1.-shine))*k + lamp*a*0.; float un = smoothstep(uP.z*2.1,uP.z*.3,distance(p,uP.xy))*uP.w; c += a*vec3(1.0,.92,.75)*un*un*.9*uLamp; float sp = pow(max(dot(n,normalize(v+uKD)),0.), 220.); c += uKey*sp*(.6+2.2*pud)*uWet; c += (abs(rp.x)+abs(rp.y))*(.05+.13*pud)*(uSky+lamp*.6);
        gl_FragColor = vec4(haze(c, vW), 1.); }`})}tileKey(t,e){return t*65536+e}*build(t){let e=t.x*xe,i=t.z*xe,s=[];this.city.near(e+8,i+8,14,g=>s.push(g));let r=t.d0,a=s.filter(g=>g.kind!=="build"),o=t.mat.uniforms,l=[0,0,0,0];a.slice(0,4).forEach((g,v)=>{o.rc.value[v].set(g.x,g.z,g.x+g.w,g.z+g.d),l[v]={park:1,plaza:2,parking:3}[g.kind]}),o.rk.value.set(...l);let h=[],u=[],c=[],f=[];for(let g of s){for(let v of g.solids)v[2]>e-3&&v[0]<e+19&&v[3]>i-3&&v[1]<i+19&&h.push(v);for(let v of g.puddles)Math.abs(v[0]-e-8)<11&&Math.abs(v[1]-i-8)<11&&u.push(v);for(let v of g.paint)v[2]>e-1&&v[0]<e+17&&v[3]>i-1&&v[1]<i+17&&c.push(v);for(let v of g.houses){let p=this.H[v.t]?.j.glow;if(p)for(let m of p)f.push([v.x+(v.rot?-m[0]:m[0]),v.z+(v.rot?-m[1]:m[1]),m[2],m[3],m[4],m[5]])}for(let v of g.posts)v[3]==="lamp"?f.push([v[0],v[1]+.9,2.4,1.9,1.15,3.2]):v[3]==="vend"&&f.push([v[0],v[1]+1,.8,.9,1,1.6])}let d=t.light;for(let g=0;g<We;g++){let v=i+(g-.5)/(We-2)*xe;for(let p=0;p<We;p++){let m=e+(p-.5)/(We-2)*xe,y=0,E=0,T=0;for(let x of f){let w=m-x[0],I=v-x[1],R=(w*w+I*I)/(x[5]*x[5]);if(R<6){let L=1/(1+R*1.6)-.095;L>0&&(y+=x[2]*L,E+=x[3]*L,T+=x[4]*L)}}let S=(g*We+p)*3;d[S]=Math.min(6,y),d[S+1]=Math.min(6,E),d[S+2]=Math.min(6,T);let b=(g*We+p)*4;t.d1[b]=Math.sqrt(d[S]/6)*255,t.d1[b+1]=Math.sqrt(d[S+1]/6)*255,t.d1[b+2]=Math.sqrt(d[S+2]/6)*255,t.d1[b+3]=255}g%8===7&&(yield)}for(let g=0;g<an;g++){let v=i+(g-.5)/(an-2)*xe;for(let p=0;p<an;p++){let m=e+(p-.5)/(an-2)*xe,y=-1,E=1,T=0,S=-1;for(let x of s){let w=Math.min(m-x.x+1.7,x.x+x.w+1.7-m,v-x.z+1.7,x.z+x.d+1.7-v);w>y&&(y=w)}for(let x of h){let w=Math.max(x[0]-m,0,m-x[2]),I=Math.max(x[1]-v,0,v-x[3]),R=Math.sqrt(w*w+I*I);R<1.6&&(E*=.42+.58*gs(R/1.6))}for(let x of u){let w=(m-x[0])/x[2],I=(v-x[1])/x[3],R=Math.sqrt(w*w+I*I);T=Math.max(T,1-R*.5)}for(let x of c){let w=Math.min(m-x[0],x[2]-m,v-x[1],x[3]-v);w>S&&(S=w)}let b=(g*an+p)*4;r[b]=Ut(y*.25+.5,0,1)*255,r[b+1]=T*255,r[b+2]=E*255,r[b+3]=Ut(S*1+.5,0,1)*255}g%6===5&&(yield)}t.t0.needsUpdate=t.t1.needsUpdate=!0,t.mesh.visible=!0,t.ok=!0}tile(t,e){let i=this.free.pop();if(!i){let s=new Uint8Array(an*an*4),r=new Uint8Array(We*We*4),a=(o,l)=>{let h=new vn(o,l,l,ci);return h.minFilter=h.magFilter=Re,h};i={d0:s,d1:r,t0:a(s,an),t1:a(r,We),light:new Float32Array(We*We*3),mat:this.gmat()},i.mat.uniforms.m0.value=i.t0,i.mat.uniforms.m1.value=i.t1,i.mesh=new pe(this.pg,i.mat),i.mesh.renderOrder=1,i.mesh.userData.ground=1,this.scene.add(i.mesh)}return i.x=t,i.z=e,i.ok=!1,i.mesh.visible=!1,i.mesh.position.set(t*xe+8,0,e*xe+8),i.mat.uniforms.o.value.set(t*xe,e*xe),this.tiles.set(this.tileKey(t,e),i),i.g=this.build(i),this.job.push(i),i}drop(t){t.mesh.visible=!1,t.ok=!1,t.g=null,this.free.push(t)}light(t,e,i){let s=Math.floor(t/xe),r=Math.floor(e/xe),a=this.tiles.get(this.tileKey(s,r));if(!a||!a.ok)return i[0]=i[1]=i[2]=.1,i;let o=(t-s*xe)/xe*(We-2)+.5,l=(e-r*xe)/xe*(We-2)+.5,h=Math.floor(o),u=Math.floor(l),c=o-h,f=l-u,d=a.light;for(let g=0;g<3;g++){let v=d[(u*We+h)*3+g],p=d[(u*We+h+1)*3+g],m=d[((u+1)*We+h)*3+g],y=d[((u+1)*We+h+1)*3+g];i[g]=(v+(p-v)*c)*(1-f)+(m+(y-m)*c)*f}return i}update(t,e,i,s=2.2,r=9,a=21,o=13){let l=Math.floor((t-r-1)/xe),h=Math.floor((t+r+1)/xe),u=Math.floor((e-a-2)/xe),c=Math.floor((e+o)/xe);for(let[m,y]of this.tiles)if(y.x<l-1||y.x>h+1||y.z<u-1||y.z>c+1){this.tiles.delete(m);let E=this.job.indexOf(y);E>=0&&this.job.splice(E,1),this.drop(y)}for(let m=u;m<=c;m++)for(let y=l;y<=h;y++)this.tiles.has(this.tileKey(y,m))||this.tile(y,m);let f=performance.now();for(this.job.sort((m,y)=>Math.hypot(m.x*xe+8-t,m.z*xe+8-e)-Math.hypot(y.x*xe+8-t,y.z*xe+8-e));this.job.length&&(this.job[0].g.next().done&&this.job.shift(),!(performance.now()-f>s)););if(s<50&&this.job.length<2&&f-(this.pre||0)>60){this.pre=f;t:for(let m=u-1;m<=c+1;m++)for(let y=l-1;y<=h+1;y++)if(!this.tiles.has(this.tileKey(y,m))){this.tile(y,m);break t}}for(let m in this.H)this.H[m].i=0;for(let m in this.P)this.P[m].i=0;let d=this.city.X.at(t-r-9),g=this.city.X.at(t+r+2),v=this.city.Z.at(e-a-9),p=this.city.Z.at(e+o+14);for(let m=v;m<=p;m++)for(let y=d;y<=g;y++){let E=this.city.block(y,m);for(let T of E.houses){let S=this.H[T.t]||this.H.zakkyo;if(T.x-T.w/2>t+r+1||T.x+T.w/2<t-r-1||S.i>=S.n)continue;let b=T.z-3,x=b-e,w=T.x*7919+T.z,I=0;x>-9?I=Math.max(0,S.j.h-Math.max(.45,(x-1.5)*.85)):I=Math.max(0,S.j.h-13),I=Math.min(I,S.j.h-.25);let R=this.duck.get(w);R===void 0&&(R=I),R=De(R,I,I>R?9:4,i),this.duck.set(w,R);let L=S.i++*4;S.A.array[L]=T.x,S.A.array[L+1]=0,S.A.array[L+2]=T.z,S.A.array[L+3]=T.rot?Math.PI:0,S.B.array[L/2]=R,S.B.array[L/2+1]=1}for(let T of E.posts){let S=this.P[T[3]];if(!S||S.i>=S.n||Math.abs(T[0]-t)>r+2)continue;let b=S.i++*4,x=(T[3]==="pole"||T[3]==="lamp"||T[3]==="tree"||T[3]==="clock")&&T[1]>e?Ut(S.j.h-(T[1]-e)*.9+.6,0,S.j.h-.4):0;S.A.array[b]=T[0],S.A.array[b+1]=0,S.A.array[b+2]=T[1],S.A.array[b+3]=T[4],S.B.array[b/2]=x,S.B.array[b/2+1]=1}}this.duck.size>500&&this.duck.clear();for(let m of[this.H,this.P])for(let y in m){let E=m[y];if(this.extra?.[y])for(let T of this.extra[y]){if(E.i>=E.n)break;let S=E.i++*4;E.A.array[S]=T[0],E.A.array[S+1]=T[1],E.A.array[S+2]=T[2],E.A.array[S+3]=T[3],E.B.array[S/2]=0,E.B.array[S/2+1]=T[4]||1}E.g.instanceCount=E.i,E.m.visible=E.i>0,E.i&&(E.A.clearUpdateRanges(),E.A.addUpdateRange(0,E.i*4),E.A.needsUpdate=!0,E.B.clearUpdateRanges(),E.B.addUpdateRange(0,E.i*2),E.B.needsUpdate=!0)}}};var ct=Math.sin,Ie=Math.cos,Rn=Math.PI*2,on=Math.PI,Mi=Math.max,Rh=Math.abs,Cn=24,oa=(n,t)=>{let e=new Array(9);for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[i*3]*t[s]+n[i*3+1]*t[3+s]+n[i*3+2]*t[6+s];return e},Zn=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],Yn=(n=0,t=0,e=0)=>{let i=Ie(n),s=ct(n),r=Ie(t),a=ct(t),o=Ie(e),l=ct(e);return oa([r,0,a,0,1,0,-a,0,r],oa([1,0,0,0,i,-s,0,s,i],[o,-l,0,l,o,0,0,0,1]))},Pl=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},An=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],aa=(n,t)=>{n=Pl(n),t=Pl(t);let e=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2];if(i<-.999)return[-1,0,0,0,1,0,0,0,-1];let s=1/(1+i),[r,a,o]=e;return[i+r*r*s,r*a*s-o,r*o*s+a,a*r*s+o,i+a*a*s,a*o*s-r,o*r*s-a,o*a*s+r,i+o*o*s]},id=(n,t,e=.06)=>[[e,-Ie(n),ct(n)],[e*.6,-Ie(n-t),ct(n-t)]],En=(n,t={})=>{let e=n*Rn,i=t.A??.95,s=t.K??1.9,r=a=>{let o=ct(e+a),l=Ie(e+a);return{leg:id(i*o+(t.bias??.18),Mi(.12,s*Mi(0,l)**1.2+.22*Mi(0,-l)),t.out??.06),ft:-.15-.75*Mi(0,l)+.35*Mi(0,o)}};return{L:r(0),R:r(on),pel:[t.lean??.22,ct(e)*-.22*(t.tw??1),Ie(e*1)*.07],chest:[(t.lean??.22)+.1+.04*Ie(2*e),ct(e)*.3*(t.tw??1),-Ie(e)*.06],head:[t.hd??-.02,ct(e)*.06,.1*ct(e)],b:(t.b??.1)*Rh(ct(e+.5)),a:e}},ar={want:{n:1.45,f:n=>{let t=En(n,{lean:.3,A:1,b:.13}),e=t.a;for(let[i,s]of[["L",1],["R",-1]]){let r=.16*ct(e*2+(s>0?0:1.7));t[i].ua=[s*.3,.22+r,.95],t[i].la=[s*-.1,.55+r*1.4,.85],t[i].hd=[0,.35+.5*ct(e*2+s),1]}return t.head=[-.26,0,.13*ct(e)],t}},sprint:{n:1.75,f:n=>{let t=En(n,{lean:.38,A:1.18,K:2.2,b:.12,tw:1.3}),e=t.a;for(let[i,s]of[["L",1],["R",-1]]){let r=ct(e+(s>0?on:0));t[i].ua=[s*.28,-.72,.1+r*1],t[i].la=[s*-.1,.15+.55*r,1-.2*r],t[i].hd=[0,.6,1]}return t.head=[-.22,0,.04*ct(e)],t}},flail:{n:1.4,f:n=>{let t=En(n,{lean:.1,A:.98,b:.16,tw:1.6,out:.14}),e=t.a;for(let[i,s]of[["L",1],["R",-1]]){let r=ct(e*2+(s>0?0:on));t[i].ua=[s*.85,.55+.25*r,.15],t[i].la=[s*(.25+.4*r),1,.25+.3*r],t[i].hd=[s*r,1,.1]}return t.head=[-.3,.1*ct(e),.22*ct(e)],t}},stomp:{n:1.3,f:n=>{let t=En(n,{lean:.2,A:.62,K:1.15,b:.06,tw:.8,out:.34}),e=t.a;for(let[i,s]of[["L",1],["R",-1]]){let r=Mi(0,ct(e*2+(s>0?0:on)));t[i].ua=[s*.6,-.25+.25*r,.45+.6*r],t[i].la=[s*-.25,.35,.55+.8*r],t[i].hd=[0,1,.35]}return t.pel[2]=.2*Ie(e),t.chest[2]=-.12*Ie(e),t.head=[-.16,0,-.1*Ie(e)],t}},under:{n:1,f:n=>{let t=En(n,{lean:.16,A:.5,K:1,b:.04,tw:.5}),e=t.a;for(let[i,s]of[["L",1],["R",-1]])t[i].ua=[s*.45,-.85,.4],t[i].la=[s*-.75,.62,.62+.1*ct(e*2)],t[i].hd=[s*-.5,.8,.2];return t.head=[-.42,.12*ct(e),.16*ct(e)],t}},walk:{n:.9,f:n=>{let t=En(n,{lean:.04,A:.48,K:.85,b:.02,tw:.7,bias:.04}),e=t.a;for(let[i,s]of[["L",1],["R",-1]]){let r=ct(e+(s>0?on:0));t[i].ua=[s*.24,-.95,.42*r],t[i].la=[s*.08,-.9,.3+.35*r]}return t}},tired:{n:.9,f:n=>{let t=En(n,{lean:.62,A:.45,K:.7,b:.03,tw:.6,bias:.26}),e=t.a;for(let[i,s]of[["L",1],["R",-1]])t[i].ua=[s*.34,-.9,.34+.1*ct(e+s)],t[i].la=[s*.05,-.95,.12];return t.head=[.1+.12*ct(2*e),0,.16*ct(e)],t}},hold:{n:1.4,f:n=>{let t=En(n,{lean:.24,A:.95,b:.11}),e=t.a,i=ct(e+on);return t.R.ua=[-.42,-.35,.62],t.R.la=[.18,1.1,.16],t.R.hd=[.1,1,.4],t.L.ua=[.22,.26+.12*ct(2*e),1],t.L.la=[-.12,.55,.9],t.L.hd=[0,.5,1],t.head=[-.22,0,.08*ct(e)],t}},hero:{n:1.45,f:n=>{let t=En(n,{lean:.26,A:1.12,K:2.1,b:.12,tw:1.1}),e=t.a,i=ct(e+on);return t.R.ua=[-.34,-.4,.72],t.R.la=[.36,1.1,.1],t.R.hd=[.1,1,.2],t.L.ua=[.32,-.65,.15+i],t.L.la=[0,.1+.5*i,1-.3*i],t.L.hd=[0,.5,1],t.head=[-.16,.22*ct(e*.5*2),.05*ct(e)],t}},idle:{n:.6,f:n=>{let t=n*Rn,e=ct(t),i={leg:id(.06,.1,.1),ft:0};return{L:{...i,ua:[.3,-.95,.16],la:[-.02,-.75,.55+.05*e],hd:[0,-.4,1]},R:{...i,ua:[-.34,-.55,.6],la:[.36,1.1,.1],hd:[.1,1,.2]},pel:[.02,0,.02*e],chest:[.05+.03*e,.08*e,0],head:[-.05,.35*ct(t),0],b:0,a:t}}},fly:{n:1.2,f:n=>{let t=n*Rn,e=i=>({leg:[[i*.55,-.55,.35+.5*ct(t+i)],[i*.35,-.5,-.6+.4*ct(t+i)]],ft:-.5,ua:[i*.9,.5+.4*ct(t*2+i),.1],la:[i*.6,.9,.3*Ie(t+i)],hd:[i,.6,0]});return{L:e(1),R:e(-1),pel:[-.9+t*0,0,.3*ct(t)],chest:[-1,.2*ct(t),0],head:[-.7,0,.3*ct(t)],b:.5,a:t,free:1}}},down:{n:1.6,f:n=>{let t=n*Rn,e=i=>({leg:[[i*.32,.3+.35*Mi(0,ct(t*2+i)),.9],[i*.18,.1+.8*Mi(0,ct(t*2+i)),.8]],ft:-1.5,ua:[i*.95,.12+.3*Rh(ct(t+i)),.1],la:[i*.8,.35+.3*ct(t*2+i),.1],hd:[i,.4,0]});return{L:e(1),R:e(-1),pel:[-1.52,0,.05*ct(t)],chest:[-1.5,0,.06*ct(t)],head:[-1.25,.3*ct(t),0],b:0,a:t,lie:.2}}},ride:{n:1.2,f:n=>{let t=n*Rn,e=(i,s)=>({ik:[s*.11,.275+.13*Ie(t+i),.02+.13*ct(t+i)],ft:.1,ua:[s*.12,-.5,.86],la:[s*.02,-.3,.95],hd:[0,0,1]});return{L:e(0,1),R:e(on,-1),pel:[.3,0,.05*ct(t)],chest:[.52,0,.03*ct(t)],head:[-.05,0,.05*ct(t)],seat:[0,.92,-.14],b:0,a:t,wheel:t*1,crank:t}}}},ed=["l","r"];function Il(n,t,e){let i=n.joints,s=n.bones.length,r=n.bi||=Object.fromEntries(n.bones.map((p,m)=>[p,m])),a=ar[t].f(e),o=new Array(s),l=new Array(s),h=[1,0,0,0,1,0,0,0,1],u=(p,m)=>{let y=Zn(o[m],An(i[p],i[m]));l[p]=[l[m][0]+y[0],l[m][1]+y[1],l[m][2]+y[2]]};o[0]=h,l[0]=[0,0,0];let c=r.pelvis;o[c]=Yn(...a.pel),l[c]=a.seat?a.seat.slice():i[c].slice();let f=a.pel.map((p,m)=>(p+a.chest[m])/2),d=[["spine_01","pelvis",a.pel.map((p,m)=>p*.7+a.chest[m]*.3)],["spine_02","spine_01",f],["spine_03","spine_02",a.chest],["neck_01","spine_03",a.chest.map((p,m)=>p*.5+a.head[m]*.5)],["head","neck_01",a.head]];for(let[p,m,y]of d)o[r[p]]=Yn(...y),u(r[p],r[m]);for(let p of ed){let m=a[p==="l"?"L":"R"],y=r["clavicle_"+p],E=r["upperarm_"+p],T=r["lowerarm_"+p],S=r["hand_"+p],b=r["thigh_"+p],x=r["calf_"+p],w=r["foot_"+p],I=r["ball_"+p],R=o[r.spine_03];o[y]=oa(R,Yn(0,0,(p==="l"?1:-1)*Mi(0,m.ua[1])*.35)),u(y,r.spine_03),u(E,y);let L=Yn(a.chest[0]*.35,a.chest[1],0);o[E]=aa(An(i[T],i[E]),Zn(L,m.ua)),u(T,E),o[T]=aa(An(i[S],i[T]),Zn(L,m.la)),u(S,T),o[S]=oa(aa([0,-.42,1],m.hd||m.la),h),m.hd||(o[S]=o[T]),u(b,c);let D,C;if(m.ik){let k=l[b],W=An([m.ik[0],m.ik[1]+.06,m.ik[2]-.02],k),z=Math.hypot(...W),K=Math.hypot(...An(i[x],i[b])),X=Math.hypot(...An(i[w],i[x])),j=Math.min(z,K+X-.002),gt=(K*K-X*X+j*j)/(2*j),St=Math.sqrt(Mi(0,K*K-gt*gt)),Ht=Pl(W),Y=Pl([0,-Ht[2]*0+.35,1].map((at,wt)=>at-Ht[wt]*(Ht[1]*.35+Ht[2])));D=[0,1,2].map(at=>Ht[at]*gt+Y[at]*St),C=[0,1,2].map(at=>Ht[at]*j-D[at])}else{let k=Yn((a.lie!==void 0||a.free,0),a.pel[1],0);D=Zn(k,m.leg[0].map((W,z)=>z?W:W*(p==="l"||a.lie!==void 0||a.free?1:-1))),C=Zn(k,m.leg[1].map((W,z)=>z?W:W*(p==="l"||a.lie!==void 0||a.free?1:-1)))}o[b]=aa(An(i[x],i[b]),D),u(x,b),o[x]=aa(An(i[w],i[x]),C),u(w,x);let F=Math.atan2(-C[2],-C[1]);o[w]=Yn(-(m.ft??0)+(a.lie!==void 0?0:F*.55),a.pel[1],0),u(I,w),o[I]=o[w]}if(r.wheel_f!==void 0)for(let p of["wheel_f","wheel_b","crank"]){let m=r[p];l[m]=i[m].slice(),o[m]=a.wheel!==void 0?Yn(p==="crank"?a.crank:a.wheel*1,0,0):h}let g=0;if(a.lie!==void 0)g=a.lie-l[c][1];else if(!a.seat&&!a.free){let p=9;for(let m of ed)for(let y of["foot_","ball_"]){let E=r[y+m];p=Math.min(p,l[E][1]-i[E][1]*(y==="foot_"?.85:1))}g=-p+a.b}let v=new Float32Array(s*12);for(let p=0;p<s;p++){let m=Zn(o[p],i[p]),y=p*12;for(let E=0;E<3;E++)v[y+E*4]=o[p][E*3],v[y+E*4+1]=o[p][E*3+1],v[y+E*4+2]=o[p][E*3+2],v[y+E*4+3]=l[p][E]-m[E]+(E===1&&!(r.wheel_f===p||r.wheel_b===p||r.crank===p)?g:0)}return n.hand={l:l[r.hand_l],r:[l[r.hand_r][0],l[r.hand_r][1]+g,l[r.hand_r][2]],head:[l[r.head][0],l[r.head][1]+g,l[r.head][2]]},v}function Ll(n,t,e){let i=n.joints,s=n.bones.length,r=t(e),a=[],o=[],l=new Float32Array(s*12),h=n.bi||=Object.fromEntries(n.bones.map((u,c)=>[u,c]));for(let u=0;u<s;u++){let c=n.par[u],f=r[n.bones[u]],d=f?Yn(...f):[1,0,0,0,1,0,0,0,1];if(c<0)a[u]=d,o[u]=[i[u][0]+(r.x||0),i[u][1]+(r.y||0),i[u][2]+(r.z||0)];else{a[u]=oa(a[c],d);let v=Zn(a[c],An(i[u],i[c]));o[u]=[o[c][0]+v[0],o[c][1]+v[1],o[c][2]+v[2]]}let g=Zn(a[u],i[u]);for(let v=0;v<3;v++)l[u*12+v*4]=a[u][v*3],l[u*12+v*4+1]=a[u][v*3+1],l[u*12+v*4+2]=a[u][v*3+2],l[u*12+v*4+3]=o[u][v]-g[v]}return n.P=o,n.G=a,l}var Ch={gallop:{n:2.1,f:n=>{let t=n*Rn,e=(s,r=1)=>[-.95*ct(t+s)*r,0,0],i=s=>[1.1*Mi(0,Ie(t+s)),0,0];return{y:.1*Mi(0,ct(t+.6)),root:[.13*Ie(t),0,0],body:[0,0,0],chest:[-.16*Ie(t),0,0],neck:[-.1-.1*Ie(t),0,0],head:[.12*Ie(t),.1*ct(t),0],tail:[-.5,.7*ct(t*3),0],fu_l:e(0),fl_l:i(-.3).map(s=>s*1),fu_r:e(.5),fl_r:i(.2),bu_l:e(2.7),bl_l:i(2.6).map(s=>-s*.8),bu_r:e(3.1),bl_r:i(3).map(s=>-s*.8)}}},shake:{n:2.4,f:n=>{let t=n*Rn;return{y:0,body:[0,0,.42*ct(t*3)],chest:[0,0,-.3*ct(t*3+.8)],head:[.1,0,.6*ct(t*3+1.6)],tail:[-.3,.5*ct(t*6),0],fu_l:[0,0,.1],fu_r:[0,0,-.1]}}},down:{n:1.6,f:n=>{let t=n*Rn,e=i=>[-1.2+.5*ct(t*2+i),0,0];return{y:.62,root:[0,0,on*.96],head:[-.3,.3*ct(t),0],tail:[-.4,.6*ct(t*3),0],fu_l:e(0),fu_r:e(1),bu_l:e(2).map(i=>-i*.7),bu_r:e(3).map(i=>-i*.7),fl_l:[1,0,0],fl_r:[1,0,0]}}}},nd={walk:(n,t={})=>{let e=n*Rn,i=t.k??1,s=o=>{let l=ct(e+o),h=Mi(0,Ie(e+o));return[[-.42*l*i-.3*h*i,0,0],[.75*h*i,0,0],[-.55*h*i+.1*l,0,0],[.35*h*i-.2*l*i,0,0]]},r=s(0),a=s(on);return{y:.1*Rh(Ie(e))*i-(t.crouch||0)*.5,hip:[.02*ct(2*e)+(t.crouch||0)*.22,.07*ct(e)*i,.05*Ie(e)*i],spine:[.02,-.05*ct(e)*i,0],chest:[.03*ct(2*e)+(t.crouch||0)*.2,-.05*ct(e),-.04*Ie(e)*i],neck:[.05*ct(2*e+1)+(t.neck||0),.04*ct(e)+(t.look||0)*.4,0],neck2:[(t.neck||0)*.8,(t.look||0)*.4,0],head:[-.04*ct(2*e)-(t.neck||0)*.5+(t.head||0),(t.look||0)*.4,t.tilt||0],jaw:[(t.jaw||0)+.03*ct(2*e),0,0],tail1:[-.02,.1*ct(e+.4)*i,0],tail2:[0,.13*ct(e-.2),0],tail3:[.03,.16*ct(e-.8),0],tail4:[.03,.18*ct(e-1.4),0],tail5:[.02,.2*ct(e-2),0],thigh_l:r[0],shin_l:r[1],meta_l:r[2],toe_l:r[3],thigh_r:a[0],shin_r:a[1],meta_r:a[2],toe_r:a[3],arm_l:[-.3-.3*ct(e*2)-(t.reach||0),0,.1],arm_r:[-.3+.3*ct(e*2)-(t.reach||0),0,-.1],fore_l:[-.4-.3*ct(e*2),0,0],fore_r:[-.4+.3*ct(e*2),0,0]}}};var or=26,pv=Object.keys(ar),mv=Object.keys(Ch),Dl=class{constructor(t,e,i,s,r=300){this.scene=t,this.K={};let a=e.list.filter(f=>f.name!=="ore").map(f=>[f,e.buf]).concat(i.list.filter(f=>f.name==="inu").map(f=>[f,i.buf])),o=0,l=a.map(([f])=>{let d=f.name==="inu"?mv:f.name==="chari"?["ride","fly","down","walk","under"]:pv.filter(p=>!["ride","hero","idle"].includes(p)),g=o,v={};return d.forEach((p,m)=>v[p]=g+m*Cn),o+=d.length*Cn,{m:f,C:d,row:v}});this.rows=o;let h=new Float32Array(or*3*o*4);for(let{m:f,C:d,row:g}of l)for(let v of d)for(let p=0;p<Cn;p++){let m=f.name==="inu"?Ll(f,Ch[v].f,p/Cn):Il(f,v,p/Cn);h.set(m,(g[v]+p)*or*12)}let u=this.tex=new vn(h,or*3,o,ci,oi);u.minFilter=u.magFilter=Te,u.generateMipmaps=!1,u.needsUpdate=!0,this.mat=(f,d)=>new me({uniforms:hi({map:{value:s},bt:{value:u}}),defines:{...f?{VC:1}:{},...d?{W4:1}:{}},vertexShader:`precision highp sampler2D; uniform sampler2D bt; attribute vec4 ji, jw, iA, iB, iC, iD; ${f?"attribute vec4 col;":""} varying vec2 vUv; varying vec3 vN, vW, vL; varying vec4 vT; varying vec3 vCol;
      mat4 bone(float b, int row){ int x = int(b+.5)*3; vec4 a = texelFetch(bt, ivec2(x,row),0), c = texelFetch(bt, ivec2(x+1,row),0), d = texelFetch(bt, ivec2(x+2,row),0); return mat4(a.x,c.x,d.x,0., a.y,c.y,d.y,0., a.z,c.z,d.z,0., a.w,c.w,d.w,1.); }
      void main(){ int r0 = int(iB.x+.5), r1 = int(iB.y+.5); mat4 m = (bone(ji.x,r0)*jw.x + bone(ji.y,r0)*jw.y)*(1.-iB.z) + (bone(ji.x,r1)*jw.x + bone(ji.y,r1)*jw.y)*iB.z;
      #ifdef W4
        m += (bone(ji.z,r0)*jw.z + bone(ji.w,r0)*jw.w)*(1.-iB.z) + (bone(ji.z,r1)*jw.z + bone(ji.w,r1)*jw.w)*iB.z;
      #endif
        vec4 p = m*vec4(position,1.); vec3 n = mat3(m)*normal.xyz; p.xyz *= iB.w; float c = cos(iA.w), s = sin(iA.w); mat3 R = mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w = R*p.xyz + iA.xyz; vN = R*n; vW = w; vL = iC.rgb; vT = vec4(iD.rgb, iC.w); vUv = uv;
      #ifdef VC
        vCol = pow(col.rgb, vec3(2.2));
      #endif
        gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`.replace("attribute vec4 ji","attribute vec4 ji"),fragmentShader:`uniform sampler2D map; ${Ii} varying vec2 vUv; varying vec3 vN, vW, vL; varying vec4 vT; varying vec3 vCol; void main(){ clipRefl(vW.y);
      #ifdef VC
        vec3 a = vCol;
      #else
        vec4 t = texture2D(map, vUv); vec3 a = t.rgb; a = mix(a, a*vT.rgb*1.25, clamp(t.a*2.-1.,0.,1.));
      #endif
        vec3 n = normalize(vN); float ao = .55+.45*smoothstep(0., .9, vW.y); vec3 c = clay(a, n, vW, vL, ao, .8); c = mix(c, vec3(1.5,1.7,2.1), vT.w); gl_FragColor = vec4(haze(c, vW), 1.); }`});for(let{m:f,C:d,row:g}of l){let v=ir(f,f.name==="inu"?i.buf:e.buf),p=new Ri;for(let T in v.attributes)p.setAttribute(T,v.attributes[T]);p.setIndex(v.index),p.attributes.uv||p.setAttribute("uv",new Pe(new Float32Array(f.nv*2),2));let m=["kaisha"].includes(f.name)?r:Math.min(r,160),y={};for(let T of["iA","iB","iC","iD"]){let S=y[T]=new Ze(new Float32Array(m*4),4);S.setUsage(Sn),p.setAttribute(T,S)}p.instanceCount=0;let E=new pe(p,this.mat(!!f.col,v.w4));E.frustumCulled=!1,E.renderOrder=4,t.add(E),this.K[f.name]={g:p,A:y,n:m,i:0,row:g,mesh:E,m:f}}let c=new Ri;c.setAttribute("position",new Pe(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),c.setIndex([0,2,1,0,3,2]),this.sn=r+60,this.sA=new Ze(new Float32Array(this.sn*4),4),this.sA.setUsage(Sn),c.setAttribute("iS",this.sA),this.sg=c,this.sh=new pe(c,new me({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 iS; varying vec2 v; varying float a; void main(){ v = position.xz; a = iS.w; gl_Position = projectionMatrix*viewMatrix*vec4(iS.x+position.x*iS.z, .135, iS.y+position.z*iS.z, 1.); }",fragmentShader:"varying vec2 v; varying float a; void main(){ float d = dot(v,v); gl_FragColor = vec4(.01,.015,.03, a*pow(max(0.,1.-d),1.6)); }"})),this.sh.frustumCulled=!1,this.sh.renderOrder=3,t.add(this.sh),this.si=0}begin(){for(let t in this.K)this.K[t].i=0;this.si=0}shadow(t,e,i,s=.62){this.si>=this.sn||this.sA.array.set([t,e,i,s],this.si++*4)}put(t,e,i,s,r,a,o,l,h,u,c,f,d){let g=this.K[t];if(!g||g.i>=g.n)return;let v=g.i++*4,p=g.row[e]??g.row.want??0,m=(i-Math.floor(i))*Cn,y=Math.floor(m)%Cn,{iA:E,iB:T,iC:S,iD:b}=g.A;E.array[v]=s,E.array[v+1]=r,E.array[v+2]=a,E.array[v+3]=o,T.array[v]=p+y,T.array[v+1]=p+(y+1)%Cn,T.array[v+2]=m-Math.floor(m),T.array[v+3]=l,S.array[v]=h,S.array[v+1]=u,S.array[v+2]=c,S.array[v+3]=f,b.array[v]=d[0],b.array[v+1]=d[1],b.array[v+2]=d[2]}end(){for(let t in this.K){let e=this.K[t];e.g.instanceCount=e.i,e.mesh.visible=e.i>0;for(let i in e.A){let s=e.A[i];s.clearUpdateRanges(),s.addUpdateRange(0,e.i*4),s.needsUpdate=!0}}this.sg.instanceCount=this.si,this.sA.clearUpdateRanges(),this.sA.addUpdateRange(0,this.si*4),this.sA.needsUpdate=!0}},lr=class{constructor(t,e,i,s){let r=ir(e,i);this.m=e,this.B=new Float32Array(or*16),this.arr=Array.from({length:or},()=>new re),r.attributes.uv||r.setAttribute("uv",new Pe(new Float32Array(e.nv*2),2));let a=!!e.col;this.lamp=new Ft,this.u={map:{value:s},bones:{value:this.arr},lamp:{value:this.lamp},fl:{value:0},M:{value:new re}},this.mesh=new pe(r,new me({uniforms:hi(this.u),defines:a?{VC:1}:{},vertexShader:`uniform mat4 bones[${or}]; uniform mat4 M; attribute vec4 ji, jw; ${a?"attribute vec4 col;":""} varying vec2 vUv; varying vec3 vN, vW, vCol; void main(){ mat4 m = bones[int(ji.x)]*jw.x + bones[int(ji.y)]*jw.y + bones[int(ji.z)]*jw.z + bones[int(ji.w)]*jw.w; m = M*m; vec4 w = m*vec4(position,1.); vN = mat3(m)*normal.xyz; vW = w.xyz; vUv = uv;
      #ifdef VC
        vCol = pow(col.rgb, vec3(2.2));
      #endif
        gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D map; uniform vec3 lamp; uniform float fl; ${Ii} varying vec2 vUv; varying vec3 vN, vW, vCol; void main(){ clipRefl(vW.y); vec3 a;
      #ifdef VC
        a = vCol;
      #else
        a = texture2D(map, vUv).rgb;
      #endif
        vec3 n = normalize(vN); vec3 c = clay(a, n, vW, lamp, .6+.4*smoothstep(0.,.9,vW.y), .9); c = mix(c, vec3(1.6,1.8,2.2), fl); gl_FragColor = vec4(haze(c, vW), 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh)}pose(t){let e=this.m.bones.length;for(let i=0;i<e;i++){let s=i*12;this.arr[i].set(t[s],t[s+1],t[s+2],t[s+3],t[s+4],t[s+5],t[s+6],t[s+7],t[s+8],t[s+9],t[s+10],t[s+11],0,0,0,1)}}};var gv={vinyl:{n:8,deep:.46,a:.26,pat:0,c1:"#eaf6ff",c2:"#ffffff",fr:"#dfe6ea",hd:"#f4f7f8"},oritatami:{n:8,deep:.4,a:.8,pat:1,c1:"#1c3f86",c2:"#f4d35e",fr:"#b8bec4",hd:"#1a1c22"},wagasa:{n:28,deep:.3,a:.84,pat:2,c1:"#c21f1a",c2:"#fff4e2",fr:"#7a4a22",hd:"#5a3418"},higasa:{n:12,deep:.5,a:.74,pat:3,c1:"#fff8f0",c2:"#f6c9d6",fr:"#e8d8b8",hd:"#c89a5a"},golf:{n:8,deep:.4,a:.78,pat:4,c1:"#0f8f5a",c2:"#ffffff",fr:"#3a4046",hd:"#1c1e20"},parasol:{n:10,deep:.36,a:.82,pat:4,c1:"#ff4a3a",c2:"#ffe04a",fr:"#ffffff",hd:"#ffffff"},koumori:{n:8,deep:.52,a:.84,pat:5,c1:"#15171d",c2:"#30343e",fr:"#8a9098",hd:"#6a3a1a"},kinpaku:{n:16,deep:.36,a:.86,pat:6,c1:"#f0b62a",c2:"#fff2b0",fr:"#8a5a1a",hd:"#8a1a14"}},Ph=9;function xv(n,t){let e=n>14?2:6,i=n*e,s=[],r=[],a=[];for(let l=0;l<=Ph;l++)for(let h=0;h<=i;h++){let u=h/i,c=u*n%1,f=Math.sin(c*Math.PI),d=l/Ph,g=u*Math.PI*2,v=1-.085*f*d**3*(n>14?.2:1),p=d*v,m=-t*(.42*d*d+.58*d**3.2)-.05*f*d*d*(n>14?.2:1)*(1-d*.3);s.push(Math.cos(g)*p,m,Math.sin(g)*p),r.push(d,u*n)}for(let l=0;l<Ph;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,c=u+1,f=u+i+1,d=f+1;a.push(u,c,f,c,d,f)}let o=new ni;return o.setAttribute("position",new ge(s,3)),o.setAttribute("d",new ge(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function vv(n){let t=[],e=[],i=[],s=[];for(let[a,o,l,h,u]of n){let c=new O(...a),f=new O(...o),d=f.clone().sub(c).normalize(),g=d.clone().cross(Math.abs(d.y)>.9?new O(1,0,0):new O(0,1,0)).normalize(),v=d.clone().cross(g),p=new Ft(h),m=t.length/3;for(let y=0;y<=6;y++){let E=y/6*Math.PI*2,T=g.clone().multiplyScalar(Math.cos(E)).addScaledVector(v,Math.sin(E));for(let[S,b]of[[c,l],[f,u??l]])t.push(S.x+T.x*b,S.y+T.y*b,S.z+T.z*b),e.push(T.x,T.y,T.z),i.push(p.r,p.g,p.b)}for(let y=0;y<6;y++){let E=m+y*2;s.push(E,E+1,E+2,E+1,E+3,E+2)}}let r=new ni;return r.setAttribute("position",new ge(t,3)),r.setAttribute("normal",new ge(e,3)),r.setAttribute("col",new ge(i,3)),r.setIndex(s),r}var sd="uniform float flip, dmg, wob, uTT; vec3 bend(vec3 p){ float r = length(p.xz), a = atan(p.z,p.x); float w = sin(a*2.+uTT*31.)*sin(uTT*23.+a)*wob*r*r*.16 + sin(uTT*9.+a*3.)*.012*r; p.y = p.y*(1.-1.75*flip) + w; float pan = fract(sin(floor(a*2.546)*91.7)*4375.5); p.y -= dmg*dmg*step(.45,pan)*r*r*.24*pan; p.xz *= 1. - .22*flip*r - .10*dmg*dmg*step(.45,pan)*r; return p; }",la=class{constructor(t,e="vinyl"){this.root=new gn,this.root.matrixAutoUpdate=!0,t.add(this.root),this.u={flip:{value:0},dmg:{value:0},wob:{value:0},uTT:{value:0},lamp:{value:new Ft(.1,.1,.1)},op:{value:1},hot:{value:0},c1:{value:new Ft},c2:{value:new Ft},al:{value:1},pat:{value:0},nr:{value:8}},this.tx=0,this.tz=0,this.vx=0,this.vz=0,this.spin=0,this.set(e)}set(t){if(this.kind===t)return;this.kind=t;let e=gv[t];for(let d of this.root.children.slice())this.root.remove(d),d.geometry.dispose(),d.material.dispose();this.u.c1.value.set(e.c1),this.u.c2.value.set(e.c2),this.u.al.value=e.a,this.u.pat.value=e.pat,this.u.nr.value=e.n;let i=xv(e.n,e.deep),s=hi(this.u),r=`attribute vec2 d; ${sd} varying vec2 vD; varying vec3 vN, vW, vL; void main(){ vec3 q = bend(position); vL = position; vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(q,1.); vW = w.xyz; vD = d; gl_Position = projectionMatrix*viewMatrix*w; }`,a=`uniform vec3 lamp, c1, c2; uniform float op, al, pat, nr, dmg, uTT, hot; ${Ii} varying vec2 vD; varying vec3 vN, vW, vL; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ clipRefl(vW.y); float r = vD.x, u = fract(vD.y), pw = min(u,1.-u); float hole = nn(vL.xz*7.)+nn(vL.xz*17.)*.35; if (dmg > .35 && hole < (dmg-.35)*.95*smoothstep(.1,.5,r)*smoothstep(.02,.12,pw)) discard; vec3 a = c1; float al_ = al, px = fwidth(r);
        if (pat < .5) { al_ = al + .12*smoothstep(.93,1.,r); } else if (pat < 1.5) { vec2 g = vec2(r*7., vD.y*3.); vec2 q = fract(g)-.5; a = mix(c1,c2,smoothstep(.20,.12,length(q*vec2(1.,r*1.1+.2)))); } else if (pat < 2.5) { a = mix(c1, c2, smoothstep(.52-px,.52+px,r)*smoothstep(.76+px,.76-px,r)); a = mix(a, vec3(.12,.05,.03), smoothstep(.10,.08,r)); } else if (pat < 3.5) { float q = nn(vL.xz*26.); vec2 g = fract(vec2(vD.y*4., r*12.))-.5; float lace = smoothstep(.34,.26,length(g))*smoothstep(.62,.72,r); al_ = al*(1.-.62*lace); a = mix(c1,c2,smoothstep(.80,.84,r)*.55+.08*q); } else if (pat < 4.5) { a = mix(c1,c2,step(.5,fract(vD.y*.5))); } else if (pat < 5.5) { a = mix(c1,c2,smoothstep(.95,.97,r)); } else { float q = nn(vL.xz*9.)*.6+nn(vL.xz*31.)*.4; a = mix(c1*.62,c2,smoothstep(.32,.72,q)); a = mix(a, vec3(.55,.05,.04), smoothstep(.90-px,.90+px,r)); }
        a *= a; float rib = smoothstep(.035+px,.02, pw*max(r,.12)); a = mix(a, a*.35+vec3(.25), rib*.55*step(nr,13.)); vec3 n = normalize(vN), v = normalize(uCam-vW); if (dot(n,v) < 0.) n = -n;
        // beads of water running to the edge
        vec2 g = vec2(vD.y*4., r*13.+uTT*0.); vec2 id = floor(g); float s = h(id), t = uTT*(.2+.5*s)*step(.55,s); g.y = r*13.-t; id = floor(g); vec2 f = fract(g)-.5; f += (vec2(h(id),h(id+7.))-.5)*.5; float q = length(f*vec2(max(r,.2)*1.6,1.)); float bead = smoothstep(.24,.15,q)*step(.35,h(id+3.))*uWet; vec2 bn = f*bead*3.; n = normalize(n + vec3(bn.x,.0,bn.y));
        float fr = pow(1.-max(dot(n,v),0.), 2.6); vec3 c = clay(a, n, vW, lamp*.6, 1., 1.6)*(pat<.5?.40:pat>2.5&&pat<3.5?.62:.92); c += a*(uKey*.35+lamp*.5+uSky*.25)*(pat<.5?.2:.5); vec3 hv = normalize(v+uKD); c += (uKey*2.6+lamp*1.6+.3)*pow(max(dot(n,hv),0.), 90.); c += uRim*fr*(pat<.5?1.5:.5); c += bead*(uSky*.6+.06)*(.3+pow(max(dot(n,uKD),0.),8.)*2.); al_ = clamp(al_ + fr*.55 + bead*.4 + rib*.35*step(nr,13.) + smoothstep(.965,.99,r)*.45, 0., 1.); c = mix(c, vec3(2.4,.22,.10), hot*.75*(.45+.55*r)); al_ = mix(al_, max(al_,.7), hot); gl_FragColor = vec4(c, al_*op); }`;for(let d of[$e,tn]){let g=new pe(i,new me({uniforms:s,vertexShader:r,fragmentShader:a,transparent:!0,depthWrite:!1,side:d}));g.frustumCulled=!1,g.renderOrder=d===$e?8:9,this.root.add(g)}let o=[],l=e.fr,h=Math.min(e.n,14),u=d=>-e.deep*(.42*d*d+.58*d**3.2)-.012;for(let d=0;d<h;d++){let g=d/h*Math.PI*2,v=Math.cos(g),p=Math.sin(g),m=y=>[v*y,u(y),p*y];for(let y=0;y<4;y++)o.push([m(y/4),m((y+1)/4),.01,l]);o.push([[v*.02,-e.deep-.12,p*.02],m(.5),.008,l]),o.push([m(1),[v*1.03,u(1)-.02,p*1.03],.018,l])}o.push([[0,.13,0],[0,0,0],.012,l,.03],[[0,0,0],[0,-1.05,0],.022,l]);let c=[0,-1.05,0];for(let d=1;d<=7;d++){let g=d/7*Math.PI,v=[.09-.09*Math.cos(g),-1.22-.09*Math.sin(g),0];d===1&&(o.push([[0,-1,0],[0,-1.22,0],.036,e.hd]),c=[0,-1.22,0]),o.push([c,v,.036,e.hd]),c=v}let f=new pe(vv(o),new me({uniforms:s,vertexShader:`attribute vec3 col; ${sd} varying vec3 vN, vW, vC; void main(){ vC = col; vN = normalize(mat3(modelMatrix)*normal); vec3 q = position.y > -.9 && length(position.xz) > .05 ? bend(position) : position; vec4 w = modelMatrix*vec4(q,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 lamp; ${Ii} varying vec3 vN, vW, vC; void main(){ clipRefl(vW.y); gl_FragColor = vec4(clay(vC, normalize(vN), vW, lamp, 1., 1.5), 1.); }`}));f.frustumCulled=!1,f.renderOrder=5,this.root.add(f)}place(t,e,i,s,r,a,o,l={}){Zf(o,u=>{this.vx+=(-(this.tx-r)*130-this.vx*13)*u,this.vz+=(-(this.tz-a)*130-this.vz*13)*u,this.tx+=this.vx*u,this.tz+=this.vz*u});let h=this.root;this.spin+=(l.spin||0)*o,h.position.set(t,e,i),h.rotation.set(this.tz,0,-this.tx,"ZXY"),h.rotateY(this.spin),h.scale.set(s*(l.r||1),s*(l.h||.78),s*(l.r||1)),h.translateY(1.1*1)}look(t,e,i={}){this.u.uTT.value=t,this.u.lamp.value.setRGB(e[0],e[1],e[2]),this.u.dmg.value=i.dmg||0,this.u.wob.value=i.wob||0,this.u.flip.value=i.flip||0,this.u.hot.value=i.hot||0,this.u.op.value=i.op??1}show(t){this.root.visible=t}dispose(t){t.remove(this.root);for(let e of this.root.children)e.geometry.dispose(),e.material.dispose()}};var Nl=class{constructor(t,e=900){let i=new Ri;i.setAttribute("position",new ge([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let s=new Float32Array(e*4);for(let r=0;r<e*4;r++)s[r]=Math.random();i.setAttribute("s",new Ze(s,4)),this.n=e,this.g=i,this.u={wind:{value:new Wt},k:{value:1},uH:{value:1.7}},this.m=new pe(i,new me({uniforms:hi(this.u),transparent:!0,depthWrite:!1,blending:Wr,side:Ci,vertexShader:"attribute vec4 s; uniform vec2 wind; uniform float uT, uH; uniform vec4 uP; uniform vec3 uCam; varying float a; varying vec2 q; void main(){ float sp = 15.+s.w*6.; vec3 b = vec3((s.x-.5)*19., 0., (s.y-.5)*36.-3.); b.xz = uP.xy + mod(b.xz-uP.xy+vec2(9.5,21.), vec2(19.,36.)) - vec2(9.5,21.); float y = mod(s.z*12.-uT*sp, 12.); vec3 d = normalize(vec3(wind.x,-6.,wind.y)); float L = .55+.55*s.w; vec3 p = b + vec3(-d.x/d.y*(-y),y,-d.z/d.y*(-y)); p.xz = b.xz - d.xz/d.y*(-y)*1.; vec3 v = normalize(uCam-p), r = normalize(cross(d,v)); vec3 w = p - d*L*position.y + r*position.x*(.011+.009*s.w); a = .30+.35*s.w; if (distance(p.xz,uP.xy) < uP.z*1.02 && p.y < uH) a = 0.; q = position.xy; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform vec3 uSky, uKey; uniform float uFlash; varying float a; varying vec2 q; void main(){ gl_FragColor = vec4((uSky*.75+uKey*.45+uFlash)*a*(1.-abs(q.x))*(1.-q.y*.75)*1.5, 1.); }"})),this.m.frustumCulled=!1,this.m.renderOrder=12,t.add(this.m)}set(t,e,i,s){this.g.instanceCount=Math.round(this.n*Math.min(1,t)),this.m.visible=t>.01,this.u.wind.value.set(e,i),this.u.uH.value=s}},Ul=class{constructor(t,e=520){this.n=e,this.L=[];let i=new Ri;i.setAttribute("position",new ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.A={};for(let s of["a","b","c"])this.A[s]=new Ze(new Float32Array(e*4),4),this.A[s].setUsage(Sn),i.setAttribute(s,this.A[s]);i.instanceCount=0,this.g=i,this.m=new pe(i,new me({uniforms:hi(),transparent:!0,depthWrite:!1,blending:Io,blendSrc:Lo,blendDst:Xr,vertexShader:"attribute vec4 a, b, c; varying vec2 q; varying vec4 vC; varying float vT, vP; void main(){ q = position.xy; vC = c; vT = b.y; vP = b.w; float s = sin(b.x), k = cos(b.x); vec2 p = mat2(k,s,-s,k)*position.xy*a.w; p.y *= b.z; vec4 v = viewMatrix*vec4(a.xyz,1.); v.xy += p; gl_Position = projectionMatrix*v; }",fragmentShader:`uniform vec3 uSky, uKey; varying vec2 q; varying vec4 vC; varying float vT, vP; float h(float x){ return fract(sin(x*91.7)*4375.5); } void main(){ float r = length(q), a = 0.; vec3 c = vC.rgb; float t = floor(vT+.5), an = atan(q.y,q.x);
        if (t < .5) { a = smoothstep(1.,.55,r); c *= .55+.9*smoothstep(.5,.0,length(q-vec2(-.25,.3))); } else if (t < 1.5) { float n = 0.; for(int i=0;i<7;i++){ float f = float(i), x = (f-3.)/3.3, k = h(f+vP*7.); vec2 p = vec2(x*(.35+vP*.75), -.8 + (1.3+k*.5)*vP*1.6*(1.-abs(x)*.35) - vP*vP*(1.3+k)); n = max(n, smoothstep(.17,.07,length((q-p)*vec2(1.,.62)))); } a = n*(1.-vP*.7); a = max(a, smoothstep(.10,.03,abs(length((q-vec2(0.,-.8))*vec2(1.,2.2))-vP*.9))*(1.-vP)*.7); } else if (t < 2.5) { float w = .72+.16*sin(an*5.+vP*3.+vC.r*9.); a = smoothstep(w,w-.5,r)*.85; } else if (t < 3.5) { a = smoothstep(.16,.02,abs(r-.82))*1.; } else if (t < 4.5) { float s = .42+.5*pow(abs(cos(an*4.)),7.); a = smoothstep(s,s-.12,r); c = mix(vec3(3.),c,smoothstep(.15,.5,r)); } else if (t < 5.5) { a = pow(max(0.,1.-r),2.); } else if (t < 6.5) { vec2 p = q; p.y += .15; float d = length(p*vec2(1., p.y > 0. ? .62 : 1.)); a = smoothstep(.55,.42,d+max(0.,p.y)*.35); c *= .7+.7*smoothstep(.4,.0,length(q-vec2(-.15,-.2))); } else { a = step(max(abs(q.x),abs(q.y)*1.4),.8); }
        a *= vC.a; float add = (t > 4.5 && t < 5.5) ? 0. : 1.; gl_FragColor = vec4(c*a, a*add); }`})),this.m.frustumCulled=!1,this.m.renderOrder=10,t.add(this.m)}add(t,e,i,s,r,a={}){this.L.length>=this.n&&this.L.shift(),this.L.push({t,x:e,y:i,z:s,s:r,vx:0,vy:0,vz:0,g:0,life:.5,age:0,rot:0,vr:0,sy:1,grow:0,col:[.8,.9,1.1],a:1,drag:0,...a})}spray(t,e,i,s,r,a={}){for(let o=0;o<s;o++){let l=Math.random()*6.283,h=r*(.5+Math.random());this.add(0,t,e,i,(a.s||.045)*(.6+Math.random()*.9),{vx:Math.cos(l)*h+(a.vx||0),vz:Math.sin(l)*h+(a.vz||0),vy:(a.up??2.6)*(.5+Math.random()),g:-13,life:.35+Math.random()*.3,col:a.col||[.75,.9,1.15],a:.9})}}step(t){let{a:e,b:i,c:s}=this.A,r=0,a=[];for(let o of this.L){if(o.age+=t,o.age>=o.life)continue;o.vy+=o.g*t;let l=Math.exp(-o.drag*t);if(o.vx*=l,o.vz*=l,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.y<.02&&o.g<0){o.t===0&&Math.random()<.3&&a.push({...o,t:1,y:.1,s:.09,vx:0,vy:0,vz:0,g:0,age:0,life:.22});continue}o.rot+=o.vr*t,a.push(o);let h=o.age/o.life,u=r*4;if(e.array[u]=o.x,e.array[u+1]=o.y,e.array[u+2]=o.z,e.array[u+3]=o.s*(1+o.grow*h),i.array[u]=o.rot,i.array[u+1]=o.t,i.array[u+2]=o.sy,i.array[u+3]=h,s.array[u]=o.col[0],s.array[u+1]=o.col[1],s.array[u+2]=o.col[2],s.array[u+3]=o.a*(o.t===1?1:1-h*h),++r>=this.n)break}this.L=a,this.g.instanceCount=r,this.m.visible=r>0;for(let o in this.A){let l=this.A[o];l.clearUpdateRanges(),l.addUpdateRange(0,r*4),l.needsUpdate=!0}}},Fl=class{constructor(t,e=64){this.n=e;let i=new Ri;i.setAttribute("position",new ge([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),i.setIndex([0,2,1,0,3,2]),this.a=new Ze(new Float32Array(e*4),4),this.b=new Ze(new Float32Array(e*4),4),this.c=new Ze(new Float32Array(e*4),4),i.setAttribute("a",this.a),i.setAttribute("b",this.b),i.setAttribute("c",this.c),this.g=i,this.L=[],this.m=new pe(i,new me({uniforms:hi(),transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a, b, c; varying vec2 q, sz; varying vec4 vC; varying float vT, vP; void main(){ q = position.xz; vC = c; vT = b.y; vP = b.z; sz = vec2(a.z,a.w); float s = sin(b.x), k = cos(b.x); vec2 p = position.xz*vec2(a.z,a.w); p = vec2(p.x*k+p.y*s, -p.x*s+p.y*k); gl_Position = projectionMatrix*viewMatrix*vec4(a.x+p.x, .16, a.y+p.y, 1.); }",fragmentShader:"uniform float uT; varying vec2 q, sz; varying vec4 vC; varying float vT, vP; void main(){ float r = length(q), a = 0., an = atan(q.y,q.x), px = fwidth(r); vec3 c = vC.rgb; if (vT < .5) { a = smoothstep(1.,1.-px*2.,r)*(.18+.45*step(r,vP)) + smoothstep(px*2.,0.,abs(r-.95)-.03); float st = step(.5,fract(an*1.9099*2.+uT)); a *= mix(1.,.55+.45*st, smoothstep(.8,.9,r)); } else if (vT < 1.5) { vec2 p = q*sz; float s = step(.5, fract((p.y+abs(p.x)*.8)*.9 - uT*2.6)); float e = smoothstep(1.,.86,abs(q.x)); a = e*(.22+.6*s)*smoothstep(-1.,-.6,q.y)*smoothstep(1.,.4,q.y); } else if (vT < 2.5) { a = smoothstep(.12,.0,abs(r-.86))*(1.-vP); } else if (vT < 3.5) { float w = 1.; for(int i=0;i<7;i++){ float f = float(i)*.897+.3*sin(float(i)*7.); float d = abs(sin((an-f)*.5))*r; w = min(w, d+.012*sin(r*30.+float(i)*4.)); } a = smoothstep(.035*(1.-r)+.004,.0,w)*smoothstep(1.,.5,r)*(1.-vP)*.8; } else { a = (smoothstep(.12,.0,abs(r-.78-.05*sin(uT*4.)))+.25*smoothstep(.9,.0,r)); } a *= vC.a; gl_FragColor = vec4(c, clamp(a,0.,1.)); }"})),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m)}begin(){this.i=0}put(t,e,i,s,r,a,o,l,h){if(this.i>=this.n)return;let u=this.i++*4;this.a.array.set([e,i,s,r],u),this.b.array.set([a,t,o,0],u),this.c.array.set([l[0],l[1],l[2],h],u)}end(){this.g.instanceCount=this.i,this.m.visible=this.i>0,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}},Ol=class{constructor(t,e){this.scene=t;let i=document.createElement("canvas");i.width=1280,i.height=256,this.tex=new Ur(i),this.tex.colorSpace=Ye,this.tex.flipY=!1,this.c=i;let s=new kr(.44,.44,.12,28,1);s.rotateX(Math.PI/2),this.D=[];for(let a=0;a<6;a++){let o=new pe(s,new me({uniforms:hi({map:{value:this.tex},k:{value:0},lamp:{value:new Ft(.2,.2,.2)}}),vertexShader:"varying vec3 vN, vW, vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D map; uniform float k; uniform vec3 lamp; ${Ii} varying vec3 vN, vW, vP; void main(){ clipRefl(vW.y); vec3 n = normalize(vN); vec2 u = vP.xy/.88+.5; vec3 a = vec3(.92,.95,1.); if (abs(vP.z) > .055) { float x = vP.z > 0. ? u.x : 1.-u.x; a = texture2D(map, vec2((k+x)/5., 1.-u.y)).rgb; } vec3 c = clay(a,n,vW,lamp+.35,1.,1.4)+a*.42; gl_FragColor = vec4(c,1.); }`}));o.visible=!1,o.renderOrder=4,t.add(o),this.D.push(o)}let r=new zr(.17,14,12);{let a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o);if(l>0){let h=1-(l/.17)**1.3*.92;a.setXYZ(o,a.getX(o)*h,l*1.9,a.getZ(o)*h)}}r.computeVertexNormals()}this.drops=new Dr(r,new me({uniforms:hi(),vertexShader:"varying vec3 vN, vW; void main(){ vN = normalize(mat3(instanceMatrix)*normal); vec4 w = instanceMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ii} varying vec3 vN, vW; void main(){ clipRefl(vW.y); vec3 n = normalize(vN), v = normalize(uCam-vW); float f = pow(1.-max(dot(n,v),0.),2.); vec3 c = mix(vec3(.05,.42,1.05), vec3(.55,1.2,1.7), f)*1.15; c += pow(max(dot(n,normalize(v+vec3(-.4,.9,.3))),0.),60.)*3.; gl_FragColor = vec4(c,1.); }`}),60),this.drops.frustumCulled=!1,this.drops.renderOrder=4,t.add(this.drops),this.M=new re}async icons(t){let e=this.c.getContext("2d");await Promise.all(t.map((i,s)=>new Promise(r=>{let a=new Image;a.onload=()=>{e.drawImage(a,s*256,0,256,256),r()},a.onerror=r,a.src="data:image/svg+xml;utf8,"+encodeURIComponent(i)}))),this.tex.needsUpdate=!0}update(t,e,i,s,r){let a=0,o=0;for(let l of this.D)l.visible=!1;r.length=0;for(let l of t){let h=Math.min(1,l.t*4),u=.12*Math.sin(i*3+l.id);if(l.k==="drop"){if(o<60){let c=h;this.M.makeScale(c,c,c),this.M.setPosition(l.x,.42+u*.6,l.z),this.drops.setMatrixAt(o++,this.M)}}else if(l.k==="repair")r.push([l.x,.18+u*.5,l.z,i*1.6,h*1.05]),s.put(4,l.x,l.z,.95,.95,0,0,[1,.35,.3],.9);else if(a<6){let c=this.D[a++];c.visible=!0,c.position.set(l.x,.78+u,l.z),c.rotation.set(-.55,Math.sin(i*1.8+l.id)*.55,0),c.scale.setScalar(h*1.12),c.material.uniforms.k.value=e.indexOf(l.k),s.put(4,l.x,l.z,.95,.95,0,0,[.25,.75,1],.9)}}this.drops.count=o,this.drops.instanceMatrix.needsUpdate=!0}};var _v="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",kl=(n,t)=>new me({vertexShader:_v,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),zl=class{constructor(t){this.r=t,this.quad=new pe(new yn(2,2),null),this.quad.frustumCulled=!1,this.scene=new ls,this.scene.add(this.quad),this.cam=new Ys(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=kl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(.93,1.7,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new Wt}}),this.down=kl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Wt}}),this.up=kl(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new Wt},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new ae(1,1,1,0)},tint:{value:new O(1,1,1)},lift:{value:new O(0,0,0)},center:{value:new Wt(.5,.52)},exposure:{value:1.12},asp:{value:.5},spd:{value:0},tx:{value:new Wt},shp:{value:.7},edge:{value:new ae(1,.2,.15,0)},dof:{value:new ae(.5,.5,.2,0)}},this.comp=kl(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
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
        if (dof.w > .01) { float q = abs(vUv.y-dof.y); float k = smoothstep(dof.z, .62, q)*dof.w; if (k > .02) { vec3 a = c; float W = 1.; float j = h(gl_FragCoord.xy)*6.283; for(int i=0;i<18;i++){ float f = float(i)+.5, r = sqrt(f/18.)*.017*k, g = f*2.39996+j; vec3 s = min(texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*r).rgb, vec3(6.)); float w = 1.+dot(s,vec3(.5)); a += s*w; W += w; } c = a/W; } }
        if(!(c.r+c.g+c.b < 1e5)) c = vec3(.02); c = max(c, 0.); vec3 bl = texture2D(b, vUv).rgb; c += bl*bloom;
        c *= exposure*tint; c = mix(vec3(dot(c,vec3(.2126,.7152,.0722))), c, sat);
        c = aces(c + lift);
        c *= mix(1., 1.-smoothstep(.10,.66,r2)*.5, vig);
        c = pow(c, vec3(1./2.2));
        c = mix(c, c*c*(3.-2.*c), .16); if(spd > .01){ float a = atan(d.y, d.x*asp*1.0), q = length(d*vec2(asp,1.)); float n = h(vec2(floor(a*46.), floor(time*22.))); float m = h(vec2(floor(a*46.)+.5, 3.)); float ln = smoothstep(.72,1.,n)*smoothstep(.30+.12*m,.62,q)*smoothstep(.5,.1,abs(fract(a*46.)-.5)); c += ln*spd*vec3(1.,.95,.8)*.55; } c = mix(c, c*edge.rgb, smoothstep(.12,.5,length(d*vec2(asp*1.5,1.)))*edge.a);
        c += (h(gl_FragCoord.xy*.7+fract(time)*61.)-.5)*.012;
        c = mix(c, flash.rgb, flash.a);
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e,this.u.tx.value.set(1/t,1/e);let i={type:li,magFilter:Re,minFilter:Re,depthBuffer:!1};this.main=new Be(t,e,{...i,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new Be(Math.max(2,s),Math.max(2,r),i)),a<this.levels-1&&this.p.push(new Be(Math.max(2,s),Math.max(2,r),i)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let u of i){let c=Math.round(u.x*this.w),f=Math.round(u.y*this.h),d=Math.round(u.w*this.w),g=Math.round(u.h*this.h);r.viewport.set(c,f,d,g),r.scissor.set(c,f,d,g),r.scissorTest=!0,s.setRenderTarget(r);let v=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(u.scene,u.cam),s.shadowMap.autoUpdate=v}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let u=1;u<this.levels;u++){let c=this.d[u-1];this.down.uniforms.t.value=c.texture,this.down.uniforms.px.value.set(.75/c.width,.75/c.height),this.pass(this.down,this.d[u])}let h=this.d[this.levels-1];for(let u=this.levels-2;u>=0;u--)this.up.uniforms.t.value=h.texture,this.up.uniforms.b.value=this.d[u].texture,this.up.uniforms.px.value.set(.6/h.width,.6/h.height),this.up.uniforms.k.value=u===0?.9:1,this.pass(this.up,this.p[u]),h=this.p[u];this.u.t.value=o,this.u.b.value=h.texture,this.pass(this.comp,null),s.autoClear=a}};var Hl=(n=0,t=0,e=1,i="#fff")=>`<g transform="translate(${n} ${t}) scale(${e})"><path d="M50 10v6M14 50a36 35 0 0 1 72 0c-4-6-10-6-14 0-4-7-18-7-22 0-4-7-18-7-22 0-4-6-10-6-14 0z" fill="${i}" stroke="${i}" stroke-width="4" stroke-linejoin="round"/><path d="M50 48v32a8 8 0 0 1-16 0" fill="none" stroke="${i}" stroke-width="6" stroke-linecap="round"/></g>`,rd=(n,t,e,i="#fff")=>`<g transform="translate(${n} ${t}) scale(${e})" fill="${i}" stroke="${i}" stroke-linecap="round" stroke-linejoin="round"><circle cx="52" cy="20" r="11" stroke="none"/><path d="M50 36 44 60 58 74 52 92M44 60 32 74 18 72M50 38 32 46 26 58M50 38 66 50 78 44" fill="none" stroke-width="10"/></g>`,ad={spin:Hl(12,22,.76)+'<path d="M16 40C10 16 40 4 62 8M84 40c3 12-1 20-6 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M58-1 72 11 56 18zM88 62 72 76 70 58z" fill="#fff"/>',giant:Hl(-2,-6,1.04)+'<path d="M80 92V66M69 76l11-12 11 12M20 92V66M9 76l11-12 11 12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',thunder:'<path d="M58 6 22 54h22L34 94l44-54H54z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',fake:Hl(-4,2,.86)+'<path d="M66 60q0-12 12-12t12 11q0 8-8 11-4 2-4 7" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="78" cy="89" r="5" fill="#fff"/>',dummy:rd(-10,4,.84,"#ffffff88")+rd(18,4,.84)},od={spin:["#28b4ff","#0b63c8"],giant:["#ff6a4a","#c81e1e"],thunder:["#ffc928","#e07a00"],fake:["#b070ff","#6a2ad0"],dummy:["#3ad88a","#0f8a58"]},Bl=(n,t="0 0 100 100")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}">${n}</svg>`,yv=0,ca=(n="#fff",t=0)=>`<path transform="translate(0 ${t})" d="M26 58a17 17 0 0 1 2-34 24 24 0 0 1 45-3 18.500 18.500 0 0 1 3 37z" fill="${n}"/>`,ha=(n,t=0,e="#5cc8ff")=>Array.from({length:n},(i,s)=>`<path d="M${22+s*56/(n-1)} ${68+s%2*6}l${-6-t} 18" stroke="${e}" stroke-width="7" stroke-linecap="round"/>`).join(""),Mv={yudachi:'<circle cx="70" cy="24" r="17" fill="#ffb020"/>'+ca("#fff",4)+ha(3),ooame:ca("#dfe9f5")+ha(5),raiu:ca("#aebfd6",-4)+'<path d="M52 50 36 76h13l-6 20 24-30H53l8-16z" fill="#ffd21a"/>'+ha(2),boufu:ca("#c8d6e6",-4)+'<path d="M10 66h52a9 9 0 1 0-9-10M18 80h62a9 9 0 1 1-9 10" fill="none" stroke="#5cc8ff" stroke-width="7" stroke-linecap="round"/>',yoru:'<path d="M78 8a22 22 0 1 0 14 34A19 19 0 0 1 78 8z" fill="#ffe27a"/>'+ca("#8fa4c8",6)+ha(5),tenki:'<g stroke="#ffb020" stroke-width="6" stroke-linecap="round"><circle cx="50" cy="38" r="19" fill="#ffb020"/><path d="M50 6v6M18 38h6M76 38h6M27 15l4 4M73 15l-4 4"/></g>'+ha(4)},Ke={disc:n=>{let[t,e]=od[n],i="g"+yv++;return`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100"><defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="${e}"/></linearGradient></defs><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="50" r="44" fill="url(#${i})"/><g transform="translate(20 20) scale(.6)">${ad[n]}</g></svg>`},power:n=>Bl(ad[n]),weather:n=>Bl(Mv[n]),col:n=>od[n],umb:n=>Bl(Hl(0,0,1,n)),drop:Bl('<path d="M50 6C66 34 80 48 80 64a30 30 0 0 1-60 0C20 48 34 34 50 6z" fill="#38b8ff"/><path d="M34 62a16 16 0 0 0 12 16" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>')};var Vl=(n,t,e)=>{let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e|0,2246822519)|0;return i=Math.imul(i^i>>>15,2869860233),i=Math.imul(i^i>>>13,1274126177),(i^i>>>16)>>>0},Gl=class{constructor(t,e,i){this.s=t,this.sizes=e,this.gaps=i,this.a=[0],this.w=[this.pick(e,0,1)],this.g=[this.pick(i,0,2)],this.na=[],this.nw=[],this.ng=[]}pick(t,e,i){return t[Vl(e,i,this.s)%t.length]}get(t){if(t>=0){for(;this.a.length<=t;){let i=this.a.length;this.a.push(this.a[i-1]+this.w[i-1]+this.g[i-1]),this.w.push(this.pick(this.sizes,i,1)),this.g.push(this.pick(this.gaps,i,2))}return[this.a[t],this.w[t],this.g[t]]}let e=-t-1;for(;this.na.length<=e;){let i=this.na.length,s=this.pick(this.sizes,-i-1,1),r=this.pick(this.gaps,-i-1,2),a=i?this.na[i-1]:this.a[0];this.nw.push(s),this.ng.push(r),this.na.push(a-r-s)}return[this.na[e],this.nw[e],this.ng[e]]}at(t){let e=0;for(;t>=this.get(e)[0]+this.get(e)[1]+this.get(e)[2];)e++;for(;t<this.get(e)[0];)e--;return e}},Wl=class{constructor(t,e="ekimae",i={}){this.seed=t,this.area=ri[e],this.o=i,this.X=new Gl(Vl(t,3,9),[12,18,18,24],e==="yokocho"?[6,7,8]:[7,8,10,10]),this.Z=new Gl(Vl(t,5,7),e==="jutaku"?[6,12,12]:[12,12,12,6],e==="yokocho"?[7,8,10]:[8,9,10,12]),this.B=new Map,this.C=new Map,this.shut=null}block(t,e){let i=t+","+e,s=this.B.get(i);if(s)return s;let[r,a,o]=this.X.get(t),[l,h,u]=this.Z.get(e),c=El(Vl(t,e,this.seed));s={i:t,j:e,x:r,z:l,w:a,d:h,gx:o,gz:u,houses:[],solids:[],posts:[],puddles:[],kind:"build"},this.B.set(i,s),this.B.size>260&&this.B.delete(this.B.keys().next().value);let f=c(),d=this.area.park;s.kind=t===0&&e===0?"plaza":f<d?"park":f<d+.06?"plaza":f<d+.12?"parking":"build";let g=(S,b,x,w)=>s.solids.push([S,b,x,w]),v=(S,b,x,w,I=0)=>s.posts.push([b,x,w,S,I]);if(s.kind==="build"){let S=h>=12?[[l+h-6,0],[l,1]]:[[l,0]],b=a>=18&&c.chance(.45),x=b?6*(1+(c()*(a/6-2)|0))+(c.chance(.5)?3:0):-1,w="";for(let[L,D]of S){let C=0,F=b?[[0,x],[x+3,a]]:[[0,a]];for(let[k,W]of F){for(C=k;W-C>=6;){let z=W-C,K=this.area.b.filter(j=>vs[j]<=z&&z-vs[j]!==3&&j!==w&&(j!=="koji"||h<12||!0)),X=K.length?c.pick(K):z>=6?"zakkyo":null;if(!X)break;w=X,s.houses.push({t:X,x:r+C+vs[X]/2,z:L+3,rot:D,w:vs[X],d:6}),g(r+C,L,r+C+vs[X],L+6),C+=vs[X]}W-C>0&&(v("fence",r+C+(W-C)/2,L+3,0),g(r+C,L+2,W+r,L+4))}}let I=l+h+.85,R=1+(c()*a/6|0);for(let L=0;L<R;L++){let D=r+1+c()*(a-2);if(b&&Math.abs(D-r-x-1.5)<2.4)continue;let C=c.pick(["vend","sign","bike","bike","pot","trash","post","nobori","crate","sign"]);v(C,D,C==="vend"?l+h+.45:I-.2,{vend:.48,sign:.26,bike:.42,pot:.28,trash:.3,post:.26,nobori:.16,crate:.4}[C],c.range(-.2,.2))}c.chance(.8)&&v("pole",r+(c.chance(.5)?.4:a-.4),l+h+1.45,.2),c.chance(.6)&&v("lamp",r+a*c.range(.3,.7),l+h+1.5,.14)}else if(s.kind==="park"){let S=4+(a*h/40|0);for(let b=0;b<S;b++)v("tree",r+1.4+c()*(a-2.8),l+1.4+c()*(h-2.8),.34,c()*6);v(c.pick(["slide","swing","dome"]),r+a/2,l+h/2,1.3,c.pick([0,1.57])),v("bench",r+a*.25,l+h-1,.5),v("bench",r+a*.75,l+1,.5,3.14);for(let b=0;b<6;b++)v("bush",r+c()*a,c.chance(.5)?l+.4:l+h-.4,.42)}else if(s.kind==="plaza"){if(t||e){v(c.pick(["clock","statue","fountain"]),r+a/2,l+h/2,1.1);for(let[S,b]of[[.2,.22],[.8,.22],[.2,.78],[.8,.78]])v("planter",r+a*S,l+h*b,.75)}else v("planter",r+1.6,l+1.5,.75),v("planter",r+a-1.6,l+1.5,.75),v("clock",r+a/2,l+1.2,.5);v("bench",r+a*.5,l+h-.8,.5)}else{let S=a/3|0;for(let b=0;b<S;b++)c.chance(.72)&&v(c.pick(["car","car","van","taxi"]),r+1.5+b*3,l+h/2+(h>=12?c.chance(.5)?3.2:-3.2:0),1.15,c.chance(.5)?0:Math.PI);v("meter",r+.5,l+h-.5,.25)}u>=10&&c.chance(.42)&&v(c.pick(["car","van","taxi","truck"]),r+3+c()*(a-6),l+h+2.9,1.15,1.571),o>=10&&c.chance(.35)&&v(c.pick(["car","taxi","van"]),r+a+2.9,l+3+c()*Math.max(0,h-6),1.15,0),s.paint=[];let p=r+a,m=l+h;if(o>=7&&c.chance(.7))for(let S=0;S*.95<o-4.2;S++)s.paint.push([p+2.05+S*.95,m-3.1,p+2.5+S*.95,m-.9]);if(u>=7&&c.chance(.7))for(let S=0;S*.95<u-4.2;S++)s.paint.push([p-3.1,m+2.05+S*.95,p-.9,m+2.5+S*.95]);if(u>=10)for(let S=0;S*3.4<a-6;S++)s.paint.push([r+1+S*3.4,m+u/2-.07,r+2.8+S*3.4,m+u/2+.07]);if(o>=10)for(let S=0;S*3.4<h-6;S++)s.paint.push([p+o/2-.07,l+1+S*3.4,p+o/2+.07,l+2.8+S*3.4]);let y=this.o.puddle||1,E=c()*3.2*y;for(let S=0;S<E;S++){let b=c.chance(.5);s.puddles.push(b?[r+c()*(a+o),l+h+1.6+c()*Math.max(.5,u-3.2),c.range(.9,2.3),c.range(.6,1.3),c()*3]:[r+a+1.6+c()*Math.max(.5,o-3.2),l+c()*(h+u),c.range(.6,1.3),c.range(.9,2.2),c()*3])}let T=[];for(let S of s.posts){let[b,x,,w,I]=S;if(["car","taxi","van","truck"].includes(w)){let R=w==="truck"?1.9:1.05,L=Math.sin(I),D=Math.cos(I);S[2]=.92,T.push([b+L*R,x+D*R,.88,""],[b-L*R,x-D*R,.88,""]),w==="truck"&&T.push([b,x,.92,""])}else w==="bench"&&T.push([b-.55,x,.32,""],[b+.55,x,.32,""])}return s.posts.push(...T),s}near(t,e,i,s){let r=this.X.at(t-i)-0,a=this.X.at(t+i),o=this.Z.at(e-i),l=this.Z.at(e+i);for(let h=o;h<=l;h++)for(let u=r;u<=a;u++)s(this.block(u,h))}tile(t,e){let i=t*65536+e,s=this.C.get(i);if(s)return s;s={g:new Uint8Array(256),s:[],p:[],w:[]},this.C.size>400&&this.C.delete(this.C.keys().next().value),this.C.set(i,s);let r=t*16,a=e*16;return this.near(r+8,a+8,13,o=>{for(let l of o.solids)if(l[2]>r-1&&l[0]<r+17&&l[3]>a-1&&l[1]<a+17){s.s.push(l);for(let h=Math.max(0,Math.floor(l[1]-a));h<Math.min(16,Math.ceil(l[3]-a));h++)for(let u=Math.max(0,Math.floor(l[0]-r));u<Math.min(16,Math.ceil(l[2]-r));u++)s.g[h*16+u]|=1}for(let l of o.posts)if(l[2]>0&&l[0]>r-2&&l[0]<r+18&&l[1]>a-2&&l[1]<a+18){s.p.push(l);for(let h=Math.max(0,Math.floor(l[1]-l[2]-a));h<=Math.min(15,Math.floor(l[1]+l[2]-a));h++)for(let u=Math.max(0,Math.floor(l[0]-l[2]-r));u<=Math.min(15,Math.floor(l[0]+l[2]-r));u++)Math.hypot(r+u+.5-l[0],a+h+.5-l[1])<l[2]+.42&&(s.g[h*16+u]|=2)}for(let l of o.puddles)Math.abs(l[0]-r-8)<11&&Math.abs(l[1]-a-8)<11&&s.w.push(l)}),s}cell(t,e){return t=Math.floor(t),e=Math.floor(e),this.tile(t>>4,e>>4).g[(e&15)*16+(t&15)]}wet(t,e){let i=this.tile(Math.floor(t)>>4,Math.floor(e)>>4);for(let s of i.w){let r=Math.cos(s[4]),a=Math.sin(s[4])*0,o=t-s[0],l=e-s[1];if(o*o/(s[2]*s[2])+l*l/(s[3]*s[3])<1)return!0}return!1}clear(t,e,i=!0){let s=this.tile(Math.floor(t.x)>>4,Math.floor(t.z)>>4),r=null;for(let a of s.s){let o=Ut(t.x,a[0],a[2]),l=Ut(t.z,a[1],a[3]),h=t.x-o,u=t.z-l,c=h*h+u*u;if(!(c>=e*e)){if(c<1e-8){let f=[t.x-a[0],a[2]-t.x,t.z-a[1],a[3]-t.z],d=f.indexOf(Math.min(...f));d===0?t.x=a[0]-e:d===1?t.x=a[2]+e:d===2?t.z=a[1]-e:t.z=a[3]+e,r=[[-1,0],[1,0],[0,-1],[0,1]][d];continue}c=Math.sqrt(c),t.x=o+h/c*e,t.z=l+u/c*e,r=[h/c,u/c]}}if(i)for(let a of s.p){let o=t.x-a[0],l=t.z-a[1],h=e+a[2],u=o*o+l*l;if(u<h*h&&u>1e-8){let c=Math.sqrt(u);t.x=a[0]+o/c*h,t.z=a[1]+l/c*h,r=[o/c,l/c,a]}}return r}see(t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.ceil(r*1.6);for(let o=1;o<a;o++)if(this.cell(t+(i-t)*o/a,e+(s-e)*o/a)&1)return!1;return!0}};var bv=(n,t)=>n.x-t.x,Sv=(n,t)=>n.z-t.z,ys=1/60,wv=5.8,Ih=27,_s=28,bi=_s*2+1,Dh=n=>[2.2,1.8,1.5,1.3][Math.min(3,n)],Lh=1,ln=Math.PI*2,Pn=(n,t,e)=>{let i=((t-n+Math.PI)%ln+ln)%ln-Math.PI;return n+Ut(i,-e,e)},ua=class{constructor({seed:t=1,area:e="ekimae",weather:i="ooame",umb:s="vinyl",lv:r={},tut:a=!1,cap:o=260,mix:l=null,rule:h=null}={}){this.r=El(t),this.seed=t,this.area=e,this.wk=i,this.w=rn[i],this.uk=s,this.u=ui[s],this.lv=r,this.tut=a,this.cap=o,this.city=new Wl(t,e,{puddle:this.w.puddle});let u=this.city.block(0,0);this.p={x:u.x+u.w/2,z:u.z+u.d/2+1,vx:0,vz:0,h:0,sp:0,dash:0,cd:0,lat:0,slip:0,wetT:0,down:0},this.dir={x:0,z:0,k:0},this.t=0,this.wave=0,this.wt=0,this.break_=0,this.C=[],this.out=[],this.items=[],this.decoys=[],this.score=0,this.dur=this.u.dur,this.over=0,this.dead=0,this.end=null,this.combo=0,this.comboT=0,this.slots=[],this.pw={spin:0,giant:0,thunder:0},this.ev=null,this.gust=null,this.bolt=0,this.shake=0,this.dist=0,this.G=new Uint8Array(bi*bi).fill(255),this.Q=new Int32Array(bi*bi),this.gx=1e9,this.gz=1e9,this.gt=0,this.cells=new Map,this.inside=0,this.load=0,this.itemT=5,this.nextDrop=0,this.spawnT=0,this.mix=l||this.forecast(),h&&this.applyRule(h),this.s={near:0,maxCombo:0,fling:0,maxFling:0,lost:0,crash:0,spin:0,kasa:0,drops:0,powers:0,dash:0,maxIn:0,maxN:0,waves:0,dino:0,bikes:0,zk:{},sumo:0,over:0},this.plan=[],a||this.slots.push(this.r.pick(["spin","thunder","fake","dummy"])),this.startWave()}emit(t,e={}){this.out.push({t,...e})}forecast(){let t=this.r,e=["oba","riku","sumo","inu","chari","kasao"];for(let r=e.length;r-- >1;){let a=t()*(r+1)|0;[e[r],e[a]]=[e[a],e[r]]}let i={kaisha:t.range(.4,.6)};[.24,.16,.1,.06,.05,.03].forEach((r,a)=>{i[e[a]]=r*(e[a]==="sumo"?.45:e[a]==="chari"?.5:1)*t.range(.8,1.2)});let s=0;for(let r in i)s+=i[r];for(let r in i)i[r]/=s;return i}applyRule(t){if(this.rule=t,t.mix){for(let e in this.mix)this.mix[e]*=.4;this.mix[t.mix]=(this.mix[t.mix]||0)+.6}t.durK&&(this.u={...this.u,dur:this.u.dur*t.durK},this.dur=this.u.dur)}startWave(){let t=this.W={...jf(this.wave)};this.rule?.popK&&(t.from*=this.rule.popK,t.to*=this.rule.popK),this.rule?.dino&&(t.dino=t.len-8),this.wt=0,this.raining=!0;let e=Object.keys(sr).filter(a=>(this.mix[sr[a].k]||0)>.04);this.plan=[];let i=this.wave?4:3,s=this.wave?10:24,r=t.len-t.dino-6;for(let a=0;a<i;a++)this.plan.push([fe(s,r,a/Math.max(1,i-1))+this.r.range(-2,2),this.r.pick(e)]);this.tut&&(this.plan=[]),this.dinoAt=this.tut?1e9:t.len-t.dino,this.dinoN=0,this.gustT=this.w.wind?this.r.range(7,11):1e9,this.boltT=this.w.light?this.r.range(6,10):1e9,this.emit("wave",{n:this.wave})}get R(){return this.u.r*(this.pw.giant>0?2.1:1)}get capN(){return this.u.cap}get mult(){return(1+Math.min(this.combo,40)*.05)*(1+this.load*.35)*(this.u.bonus||1)*(this.w.bonus||1)}add(t,e,i,s,r){return t=Math.round(t*this.mult/10)*10,this.score+=t,this.emit("pt",{v:t,k:e,x:i,z:s,...r}),t}hit(t=1){this.combo+=t,this.comboT=3.2,this.s.maxCombo=Math.max(this.s.maxCombo,this.combo)}spawn(t,e,i,s={}){let r=Wn[t],a=this.r,o={id:Lh++,k:t,K:r,m:a.pick(r.model),x:e,z:i,vx:0,vz:0,h:a()*ln,st:"run",t:0,sp:r.sp*a.range(.9,1.1)*this.W.sp,ph:a()*9,tired:t==="oba"?a.range(1.2,2.4):0,r:r.r,f:0,near:99,seen:0,lost:0,tint:a(),sc:a.range(.93,1.08)*1,ai:a()*.2,tx:0,tz:0,ax:0,az:0,look:0,...s};return this.C.push(o),o}place(t,e,i=15,s=22){for(let r=0;r<24;r++){let a=t===null?this.r()*ln:t+this.r.range(-e,e),o=this.r.range(i,s),l=this.p.x+Math.sin(a)*o*.8,h=this.p.z+Math.cos(a)*o;if(!this.city.cell(l,h)&&this.field(l,h)<200)return[l,h]}return null}kind(){let t=this.r(),e=Math.min(1,(this.wave*95+this.wt)/34);for(let i in this.mix){let s=this.mix[i]*(i==="kaisha"?1:e);if((t-=s)<=0)return i}return"kaisha"}populate(t){let e=this.W,i=Math.min(this.cap,fe(e.from,e.to,Ut(this.wt/(e.len-8),0,1))*(this.u.bait||1)*(this.w.bait||1)),s=0;for(let a of this.C)a.st!=="bye"&&s++;if(this.s.maxN=Math.max(this.s.maxN,s),this.spawnT-=t,this.spawnT>0||s>=i)return;this.spawnT=.05;let r=Math.min(4,Math.ceil((i-s)/10));for(let a=0;a<r;a++){let o=Math.atan2(this.p.vx,this.p.vz),l=this.place(this.p.sp>2&&this.r.chance(.45)?o:null,.9);if(l){let h=this.kind();h==="chari"?this.bike(l):this.spawn(h,l[0],l[1])}}}bike(t){return this.spawn("chari",t[0],t[1],{st:"aim",t:0})}event(t){let e=sr[t];this.ev={k:t,t:0},this.emit("event",{k:t});let i=this.r()*ln,s=Math.round(e.c*(1+this.wave*.25)),r=0,a=0,o=e.side?this.place(i,.4,17,22):null;for(;r<s;){let l;if(o){let h=Math.atan2(this.p.x-o[0],this.p.z-o[1]),u=r%6-2.5,c=Math.floor(r/6)*1;l=[o[0]-Math.sin(h)*c+Math.cos(h)*u*.8,o[1]-Math.cos(h)*c-Math.sin(h)*u*.8],this.city.cell(l[0],l[1])&&(l=this.place(i,.5,16,24))}else l=this.place(null,0);if(l&&(e.k==="chari"?this.bike(l):this.spawn(e.k,l[0],l[1])),r++,++a>400)break}}flood(){let{G:t,Q:e,city:i}=this,s=Math.floor(this.p.x),r=Math.floor(this.p.z);this.gx=s-_s,this.gz=r-_s,t.fill(255);let a=0,o=0,l=_s*bi+_s;for(t[l]=0,e[o++]=l;a<o;){let h=e[a++],u=t[h];if(u>=60)break;let c=h%bi,f=h/bi|0;for(let d=0;d<4;d++){let g=c+(d===0?1:d===1?-1:0),v=f+(d===2?1:d===3?-1:0);if(g<0||v<0||g>=bi||v>=bi)continue;let p=v*bi+g;t[p]!==255||i.cell(this.gx+g,this.gz+v)&3||(t[p]=u+1,e[o++]=p)}}}field(t,e){let i=Math.floor(t)-this.gx,s=Math.floor(e)-this.gz;return i<0||s<0||i>=bi||s>=bi?255:this.G[s*bi+i]}slope(t){let e=Math.floor(t.x),i=Math.floor(t.z),s=this.field(e,i),r=0,a=0;s===255&&(s=254);for(let l=0;l<8;l++){let h=[1,-1,0,0,1,1,-1,-1][l],u=[0,0,1,-1,1,-1,1,-1][l],c=this.field(e+h,i+u);if(l>3&&(this.field(e+h,i)===255||this.field(e,i+u)===255))continue;let f=c+(l>3?-.4:0);f<s&&(s=f,r=e+h+.5-t.x,a=i+u+.5-t.z)}let o=Math.hypot(r,a)||1;return[r/o,a/o,s]}target(t){return t.dec&&t.dec.t>0?t.dec:(t.dec=null,this.p)}step(t){if(this.end)return;this.t+=t;let e=this.p;this.raining&&(this.wt+=t),this.comboT>0&&(this.comboT-=t)<=0&&(this.combo>4&&this.emit("comboEnd",{n:this.combo}),this.combo=0);for(let i in this.pw)this.pw[i]>0&&(this.pw[i]-=t)<=0&&(this.pw[i]=0,this.emit("pwEnd",{k:i}));if(this.player(t),this.gt-=t,this.gt<=0&&(Math.floor(e.x)!==this.gx+_s||Math.floor(e.z)!==this.gz+_s||this.gt<-1)&&(this.flood(),this.gt=.1),this.raining&&!this.dead){if(this.populate(t),this.plan.length&&this.wt>this.plan[0][0]&&this.event(this.plan.shift()[1]),this.ev&&(this.ev.t+=t)>9&&(this.ev=null),this.wt>this.dinoAt&&this.dinoN<this.W.dinos){let i=this.place(Math.atan2(e.vx,e.vz)+Math.PI,1.2,18,25)||this.place(null,0,16,26);i&&(this.dinoN++,this.spawn("kyoryu",i[0],i[1],{st:"roar",t:0,r:1.35}),this.emit("dino"),this.dinoAt+=9)}this.weather(t),this.add10(t),this.wt>=this.W.len&&this.clear()}else!this.raining&&!this.dead&&(this.break_-=t,this.break_<=0&&(this.wave++,this.startWave()));this.crowd(t),this.things(t),this.umbrella(t),this.dead&&(this.dead+=t)>2.6&&(this.end=1,this.emit("end"))}add10(t){this._s=(this._s||0)+t*20*(1+this.load*.5)*(this.u.bonus||1)*(this.w.bonus||1);let e=Math.floor(this._s);this._s-=e,this.score+=e}clear(){this.raining=!1,this.break_=8,this.s.waves++;let t=5e3*(this.wave+1)+Math.round(this.dur/this.u.dur*30)*100;this.score+=t,this.dur=this.u.dur,this.over=0;for(let e of this.C)e.st=e.k==="kyoryu"?"home":"bye",e.t=0;this.emit("sun",{v:t,n:this.wave})}weather(t){if(this.wt>this.gustT){this.gustT=this.wt+this.r.range(9,14);let e=this.r()*ln;this.gust={x:Math.sin(e),z:Math.cos(e),t:0,len:2.2},this.emit("gust",{a:e})}if(this.gust&&(this.gust.t+=t)>this.gust.len&&(this.gust=null),this.wt>this.boltT){this.boltT=this.wt+this.r.range(8,13);let e=this.C.filter(i=>i.st==="run"&&Math.hypot(i.x-this.p.x,i.z-this.p.z)<11&&Math.hypot(i.x-this.p.x,i.z-this.p.z)>2.5);if(e.length){let i=this.r.pick(e);this.zap(i.x,i.z,2.6,2),this.emit("bolt",{x:i.x,z:i.z})}}this.dur-=t*.22*this.w.rain}zap(t,e,i,s){for(let r of this.C)(r.st==="run"||r.st==="aim"||r.st==="line")&&Math.hypot(r.x-t,r.z-e)<i&&this.fall(r,s,"zap")}fall(t,e,i,s=0,r=0){if(t.k==="kyoryu"){i==="zap"&&(t.st="stun",t.t=e*.6);return}t.st="down",t.t=e,t.why=i,t.vx+=s,t.vz+=r,t.near=99}player(t){let e=this.p,i=this.dir;e.cd-=t;let s=this.city.wet(e.x,e.z)&&this.pw.giant<=0;s?e.wetT+=t:e.wetT=0,e.wetT>.05&&e.wetT-t<=.05&&this.emit("splash",{x:e.x,z:e.z,s:e.sp});let r=Ut(1-this.load*.095,.42,1),a=wv*this.u.sp*r*(this.pw.giant>0?1.22:1)*(this.dead?0:1)*(this.raining,1),o=i.x*i.k*a,l=i.z*i.k*a;if(this.gust){let d=Math.sin(this.gust.t/this.gust.len*Math.PI)*2.1*this.w.wind;o+=this.gust.x*d,l+=this.gust.z*d,this.dur-=t*1.6*this.w.wind}if(e.dash>0){e.dash-=t;let d=14.5;e.vx=e.dx*d,e.vz=e.dz*d,e.dash<=0&&(e.vx*=s?.72:.42,e.vz*=s?.72:.42,e.slip=s?.55:0)}else{e.slip-=t;let d=(s||e.slip>0?8:44)*(i.k>0?1:.8),g=o-e.vx,v=l-e.vz,p=Math.hypot(g,v),m=d*t;p>m?(e.vx+=g/p*m,e.vz+=v/p*m):(e.vx=o,e.vz=l)}let h=e.vx,u=e.vz,c=Math.hypot(h,u);if(e.sp=c,c>.4){let d=Math.atan2(h,u),g=Math.abs(((d-e.h+Math.PI)%ln+ln)%ln-Math.PI);if(e.lat=fe(e.lat,Ut(g/t,0,20)*c,1-Math.exp(-22*t)),e.jt=(e.jt||0)-t,g>.9&&e.jt<0){e.jt=.11;let v=Ut(g/2.6,0,1)*.44*this.u.fl;for(let p of this.C)p.st==="in"&&(p.f+=v/p.K.grip)}e.h=d}else e.lat*=Math.exp(-10*t);let f=Math.max(1,Math.ceil(c*t/.3));for(let d=0;d<f;d++){e.x+=e.vx*t/f,e.z+=e.vz*t/f;let g=this.city.clear(e,.32);if(g){let v=e.vx*g[0]+e.vz*g[1];v<0&&(e.vx-=g[0]*v,e.vz-=g[1]*v,v<-9&&this.emit("bump",{x:e.x,z:e.z}))}}this.dist+=c*t,this.dead&&(e.vx*=.9,e.vz*=.9)}dash(t,e){let i=this.p;if(i.cd>0||this.dead||this.end)return!1;let s=Math.hypot(t,e);if(s<.01)return!1;i.dx=t/s,i.dz=e/s,i.dash=.26*(this.u.dash||1),i.cd=1.05,this.s.dash++;for(let r of this.C)r.st==="in"&&(r.f+=.45/r.K.grip);return this.emit("dash",{x:i.x,z:i.z}),!0}use(t){let e=this.slots[t];if(!e||this.dead||this.end)return!1;this.slots.splice(t,1),this.s.powers++;let i=this.lv[e]||0,s=this.p;if(e==="spin"&&(this.pw.spin=[1.5,2,2.5][i]),e==="giant"&&(this.pw.giant=[5,6.5,8][i]),e==="thunder"){this.pw.thunder=.5,this.zap(s.x,s.z,9,[2.5,3.5,4.5][i]);for(let r of this.C)r.st==="in"&&this.fling(r,"zap");if(i>1)for(let r of this.C)r.k==="kyoryu"&&(r.st="stun",r.t=3)}if(e==="fake"&&this.decoys.push({k:"fake",x:s.x,z:s.z,t:[7,9,11][i],L:i,n:0,vx:0,vz:0}),e==="dummy")for(let r=0;r<(i>1?2:1);r++){let a=Math.atan2(s.vx,s.vz)+(r?-1.4:1.4);this.decoys.push({k:"dummy",x:s.x,z:s.z,t:i?9:7,L:i,n:0,a,vx:0,vz:0})}if(e==="fake"||e==="dummy")for(let r of this.C)r.st==="run"&&r.k!=="kyoryu"&&Math.hypot(r.x-s.x,r.z-s.z)<14&&this.r.chance(.82)&&(r.dec=this.decoys[this.decoys.length-1-(this.r.chance(.5)&&e==="dummy"&&i>1?1:0)]);return this.emit("power",{k:e,L:i,x:s.x,z:s.z}),!0}give(t){this.slots.length>=2&&this.slots.shift(),this.slots.push(t)}fling(t,e){let i=this.p,s=Math.atan2(t.ox||0,t.oz||0),r=(e==="spin"?12:9)*this.u.fl/Math.sqrt(t.K.grip);t.st="down",t.why=e,t.t=1.5,t.fly=.42,t.vx=Math.sin(s)*r+i.vx*.3,t.vz=Math.cos(s)*r+i.vz*.3,t.f=0,t.near=99,this.nf=(this.nfT>this.t?this.nf:0)+1,this.nfT=this.t+.7,this.s.fling++,this.s.maxFling=Math.max(this.s.maxFling,this.nf),t.k==="sumo"&&this.s.sumo++,this.s.zk[t.k]=(this.s.zk[t.k]||0)+1,this.hit(1),this.add(t.K.pt*(1+(this.nf-1)*.25),"fling",t.x,t.z,{n:this.nf}),this.dur-=e==="turn"?.6:0,this.emit("fling",{c:t,n:this.nf,why:e})}crowd(t){let e=this.p,i=this.R,s=this.cells,r=this.C;s.clear();for(let c of r)if(c.st!=="in"&&c.st!=="bye"&&!c.fly){let f=Math.floor(c.x)*8192+Math.floor(c.z),d=s.get(f);d?d.push(c):s.set(f,[c])}this.load=0,this.inside=0;for(let c of r)c.st==="in"&&(this.load+=c.K.n_,this.inside++);this.s.maxIn=Math.max(this.s.maxIn,this.inside);let a=0,o=e.lat,l=this.pw.spin>0,h=this.pw.giant>0,u=l?i*(this.lv.spin>1?1.9:1.5):i;for(let c of r){let f=c.K,d=e.x-c.x,g=e.z-c.z,v=Math.hypot(d,g);if(c.t-=c.st==="down"||c.st==="stun"?t:0,c.age=(c.age||0)+t,c.st==="bye"){c.t+=t;let D=c.ba??=Math.atan2(-d,-g);c.vx=fe(c.vx,Math.sin(D)*1.5,1-Math.exp(-3*t)),c.vz=fe(c.vz,Math.cos(D)*1.5,1-Math.exp(-3*t)),c.t>.9?(c.x+=c.vx*t,c.z+=c.vz*t,this.city.clear(c,c.r),c.h=Pn(c.h,D,5*t)):(c.vx=c.vz=0,c.h=Pn(c.h,Math.atan2(d,g),9*t)),(v>Ih||c.t>14)&&(c.gone=1,a++);continue}if(c.st==="in"){let D=Math.atan2(c.ox,c.oz)+t*1.1*Math.sin(this.t*1.7+c.ph),C=Math.min(i*.74,.34+.16*Math.sqrt(this.inside))*(c.k==="sumo"?1.05:1);c.ox=fe(c.ox,Math.sin(D)*C,1-Math.exp(-6*t)),c.oz=fe(c.oz,Math.cos(D)*C,1-Math.exp(-6*t));for(let k of r)if(k!==c&&k.st==="in"){let W=c.ox-k.ox,z=c.oz-k.oz,K=Math.hypot(W,z),X=(c.r+k.r)*.72;if(K<X&&K>1e-4){let j=(X-K)*.5/K*Math.min(1,t*14);c.ox+=W*j,c.oz+=z*j,k.ox-=W*j,k.oz-=z*j}}c.f=Math.max(0,c.f-t*.55),o>15&&(c.f+=(o-15)*t*.125*this.u.fl/f.grip);let F=Ut(c.f,0,1)*.5;c.x=e.x+c.ox*(1+F),c.z=e.z+c.oz*(1+F),c.vx=e.vx,c.vz=e.vz,c.h=e.sp>.5?Pn(c.h,e.h,9*t):Pn(c.h,Math.atan2(-c.ox,-c.oz),4*t),c.k==="inu"&&(c.sh=(c.sh||0)+t)>2.6&&(c.sh=0,this.dur-=2.5,this.emit("shakeDog",{x:c.x,z:c.z})),l||h?this.fling(c,"spin"):c.f>1?this.fling(c,"turn"):e.dash>0&&c.f>.82&&this.fling(c,"turn"),this.dur-=t*.85*f.n_**.7;continue}if(c.fly>0){if(c.fly-=t,c.x+=c.vx*t,c.z+=c.vz*t,this.city.clear(c,c.r)&&(c.vx*=.3,c.vz*=.3),c.fly<=0){c.fly=0,this.emit("land",{x:c.x,z:c.z,c});let C=0;this.around(c,1.1,F=>{F.st==="run"&&F.k!=="sumo"&&F.k!=="kyoryu"&&C<4&&(this.fall(F,1.1,"skittle",c.vx*.4,c.vz*.4),C++)}),C&&(this.hit(C),this.add(80*C,"skittle",c.x,c.z,{n:C}))}continue}if(c.st==="down"){c.vx*=Math.exp(-3.2*t),c.vz*=Math.exp(-3.2*t),c.x+=c.vx*t,c.z+=c.vz*t,this.city.clear(c,c.r),c.t<=0&&(c.st="run",c.vx=c.vz=0,c.tired=c.k==="oba"?1.6:0);continue}if(c.k==="kyoryu"){this.dino(c,t,d,g,v);continue}let p=this.target(c);if(p!==e&&(d=p.x-c.x,g=p.z-c.z,v=Math.hypot(d,g)),c.k==="chari"){if(c.st==="aim"||c.st==="run"){if(v<13&&v>3.5&&this.city.see(c.x,c.z,p.x,p.z)){c.w=(c.w||0)+t,c.vx*=.9,c.vz*=.9,c.h=Pn(c.h,Math.atan2(d,g),9*t),c.bell||(c.bell=1,this.emit("bell",{c})),c.w>.75&&(c.st="line",c.t=0,c.lx=Math.sin(c.h),c.lz=Math.cos(c.h),c.w=0),this.touch(c,v,t,p,u,l,h);continue}}else if(c.st==="line"){c.t+=t;let D=c.sp*Math.min(1,c.t*3);c.vx=c.lx*D,c.vz=c.lz*D,c.x+=c.vx*t,c.z+=c.vz*t;let C=this.city.clear(c,c.r);(C||c.t>2.6)&&(C&&D>5&&this.crash(c,C),c.st="run",c.bell=0,c.w=-1.2),v<1.6&&p===e&&!c.done&&!h&&!l&&(c.done=1),this.touch(c,v,t,p,u,l,h),this.mind(c,v,t),c.gone&&a++;continue}}if(c.ai-=t,c.ai<=0){if(c.ai=.1+c.id%5*.012,c.see=v<9&&this.city.see(c.x,c.z,p.x,p.z),c.see||p!==e){let D=c.k==="riku"?.28:.16,C=v||1,F=d+(p.vx||0)*D*C*.25,k=g+(p.vz||0)*D*C*.25,W=Math.hypot(F,k)||1;c.tx=F/W,c.tz=k/W}else{let D=this.slope(c);c.tx=D[0],c.tz=D[1],D[2]>=254&&(c.lost+=.3)}if(c.k==="inu"){let D=Math.sin(this.t*5+c.ph)*.55,C=Math.atan2(c.tx,c.tz)+D;c.tx=Math.sin(C),c.tz=Math.cos(C)}}let m=c.sp;c.k==="oba"&&(c.tired-=t,c.tired<0&&(m=f.slow,c.tired<-2.1&&(c.tired=this.r.range(1.6,2.4),this.emit("sprint",{c})))),this.raining||(m=1.5),c.age<.5&&(m*=.5+c.age);let y=c.age>1&&this.city.wet(c.x,c.z),E=c.tx*m-c.vx,T=c.tz*m-c.vz,S=Math.hypot(E,T),b=f.turn*(y?.32:1)*t;if(y&&S>6&&this.r.chance(t*2.4)){this.fall(c,1.4,"slip"),p===e&&v<9&&(this.s.crash++,this.hit(),this.add(120,"slip",c.x,c.z)),this.emit("slip",{c});continue}S>b&&(E*=b/S,T*=b/S),c.vx+=E,c.vz+=T;let x=0,w=0;this.around(c,1.3,D=>{let C=c.x-D.x,F=c.z-D.z,k=Math.hypot(C,F),W=(c.r+D.r)*1.05;if(k<W&&k>1e-4){let z=(W-k)/k*(D.k==="sumo"?1.5:D.k==="kyoryu"?2:c.k==="sumo"?.3:1);x+=C*z,w+=F*z}});let I=Math.hypot(x,w);if(I>.001){let D=Math.min(I,.5)/I*Math.min(1,t*11);c.x+=x*D,c.z+=w*D,c.vx+=x*D*2.5,c.vz+=w*D*2.5}let R=Math.hypot(c.vx,c.vz);c.x+=c.vx*t,c.z+=c.vz*t;let L=this.city.clear(c,c.r*.9);if(L){let D=c.vx*L[0]+c.vz*L[1];if(D<0){if(D<-5.4&&c.k!=="sumo"){this.crash(c,L);continue}c.vx-=L[0]*D*1.02,c.vz-=L[1]*D*1.02}}R>.3&&(c.h=Pn(c.h,Math.atan2(c.vx,c.vz),11*t)),this.touch(c,v,t,p,u,l,h),this.mind(c,v,t),c.gone&&a++}a&&(this.C=r.filter(c=>!c.gone))}around(t,e,i){let s=Math.floor(t.x),r=Math.floor(t.z),a=Math.ceil(e),o=0;for(let l=s-a;l<=s+a;l++)for(let h=r-a;h<=r+a;h++){let u=this.cells.get(l*8192+h);if(u){for(let c of u)if(c!==t&&Math.abs(c.x-t.x)<e&&Math.abs(c.z-t.z)<e&&(i(c),++o>9))return}}}crash(t,e){let i=Math.hypot(t.x-this.p.x,t.z-this.p.z);t.vx=e[0]*2,t.vz=e[1]*2,this.fall(t,1.6,"crash"),this.emit("crash",{c:t,far:i}),i<10&&(this.s.crash++,t.k==="chari"&&this.s.bikes++,this.hit(),this.add(200,"crash",t.x,t.z))}mind(t,e,i){if(e>Ih){t.gone=1;return}t.dec||(e>13.5&&!t.see?t.lost+=i:t.lost=Math.max(0,t.lost-i*2),t.lost>3.5&&this.raining&&(t.gone=1,this.s.lost++,this.s.lost%10===0&&this.emit("lose",{n:this.s.lost})))}touch(t,e,i,s,r,a,o){let l=this.p,h=this.R;if(s!==l){e<1&&(s.n++,t.vx*=.8,t.vz*=.8);return}if(this.dead||!this.raining)return;if(a&&e<r+t.r||o&&e<h*.8+t.r){t.ox=t.x-l.x,t.oz=t.z-l.z,this.fling(t,"spin");return}let u=this.u.r;e<t.near&&(t.near=e);let c=u+.15+t.r;if(e<u*.92&&l.dash<=0){if(this.t<(this.entT||0)&&t.k!=="chari"){let f=e||1;t.x-=bv(l,t)/f*(u*.92-e),t.z-=Sv(l,t)/f*(u*.92-e),t.vx=fe(t.vx,l.vx,.3),t.vz=fe(t.vz,l.vz,.3),t.near=99;return}if(this.entT=this.t+[.5,.38,.3,.24][Math.min(3,this.wave)],t.k==="kasao"&&!t.clash){t.clash=1,this.dur-=5,t.vx=-(l.x-t.x)/e*5,t.vz=-(l.z-t.z)/e*5,t.near=99,this.s.kasa++,this.emit("clash",{c:t});return}t.k==="chari"&&t.st==="line"&&(this.dur-=7,this.emit("ram",{c:t})),t.st="in",t.ox=t.x-l.x,t.oz=t.z-l.z,t.f=0,t.near=99,this.emit("enter",{c:t}),this.combo=Math.floor(this.combo/2);return}if(t.near<c+.46&&e>t.near+.55&&t.st!=="in"&&this.t>(t.nm||0)){if(Math.hypot(t.vx-l.vx,t.vz-l.vz)>3.9){let d=t.near<c+.18?2:1;t.nm=this.t+1.3,this.s.near++,this.hit(d),this.s.zk[t.k]=(this.s.zk[t.k]||0)+1,this.add((d>1?160:80)*(t.k==="riku"||t.k==="chari"?1.6:1),"near",t.x,t.z,{g:d}),this.emit("near",{c:t,g:d})}t.near=99}else e>c+1.6&&(t.near=99)}dino(t,e,i,s,r){if(t.age+=0,t.st==="home"){t.t+=e;let u=t.ba??=Math.atan2(-i,-s);t.t>1.4&&(t.x+=Math.sin(u)*2.2*e,t.z+=Math.cos(u)*2.2*e,t.h=Pn(t.h,u,1.6*e),t.vx=Math.sin(u)*2.2,t.vz=Math.cos(u)*2.2),r>Ih&&(t.gone=1);return}if(t.t+=t.st==="stun"?0:e,t.st==="stun"){t.vx=t.vz=0,t.t<=0&&(t.st="run",t.t=0);return}if(t.st==="roar"){t.h=Pn(t.h,Math.atan2(i,s),3*e),t.t>1.5&&(t.st="run",t.t=0);return}if(t.st==="bite"){if(t.vx*=.86,t.vz*=.86,t.t>.85&&!t.bit){t.bit=1;let u=Math.hypot(this.p.x-t.bx,this.p.z-t.bz);if(this.emit("bite",{x:t.bx,z:t.bz,hit:u<1.5}),u<1.5&&this.pw.giant<=0&&!this.dead){this.dur-=34,this.shake=1;for(let c of this.C)c.st==="in"&&this.fling(c,"bite");this.p.vx+=(this.p.x-t.x)*1.5,this.p.vz+=(this.p.z-t.z)*1.5}else u<3&&!this.dead&&(this.s.dino++,this.hit(4),this.add(3e3,"dinoMiss",t.bx,t.bz));for(let c of this.C)c.st==="run"&&Math.hypot(c.x-t.bx,c.z-t.bz)<1.9&&this.fall(c,1.8,"bite",(c.x-t.bx)*4,(c.z-t.bz)*4)}t.t>1.6&&(t.st="run",t.t=0,t.bit=0);return}let a=r<11&&this.city.see(t.x,t.z,this.p.x,this.p.z);if(a&&r<4.6&&t.t>1.7){t.st="bite",t.t=0,t.bx=this.p.x+this.p.vx*.42,t.bz=this.p.z+this.p.vz*.42,t.h=Math.atan2(t.bx-t.x,t.bz-t.z),this.emit("biteAim",{x:t.bx,z:t.bz,c:t});return}let o,l;if(a)o=i/r,l=s/r;else{let u=this.slope(t);if(o=u[0],l=u[1],(u[2]>=254||r>22)&&(t.lost+=e),t.lost>2.5){let c=this.place(null,0,15,20);c&&(t.x=c[0],t.z=c[1],t.st="roar",t.t=.6,this.emit("dino",{again:1})),t.lost=0}}let h=t.sp*(r>9?1.25:1);if(t.vx=fe(t.vx,o*h,1-Math.exp(-t.K.turn*e)),t.vz=fe(t.vz,l*h,1-Math.exp(-t.K.turn*e)),t.x+=t.vx*e,t.z+=t.vz*e,this.city.clear(t,1.1,!1),t.h=Pn(t.h,Math.atan2(t.vx,t.vz),3.4*e),t.step=(t.step||0)+Math.hypot(t.vx,t.vz)*e,t.step>2.7){t.step=0,t.foot=!t.foot;let u=t.h+(t.foot?1.4:-1.4),c=t.x+Math.sin(u)*.9,f=t.z+Math.cos(u)*.9;this.emit("stomp",{x:c,z:f,d:r});for(let d of this.C)d!==t&&(d.st==="run"||d.st==="line"||d.st==="aim")&&Math.hypot(d.x-c,d.z-f)<1.5&&this.fall(d,1.5,"stomp",(d.x-c)*5,(d.z-f)*5)}}things(t){let e=this.p;if(this.raining&&!this.dead){if(this.itemT-=t,this.itemT<=0&&this.items.filter(i=>i.k!=="drop").length<3){let i=this.place(e.sp>1?Math.atan2(e.vx,e.vz):null,1.1,8,13);if(i){let r=this.dur<this.u.dur*.45&&!this.items.some(a=>a.k==="repair")&&this.r.chance(.75)||this.r.chance(.16)?"repair":this.r.pick(qn);this.items.push({id:Lh++,k:r,x:i[0],z:i[1],t:0}),this.itemT=this.r.range(6.5,9.5),this.emit("item",{k:r})}else this.itemT=.5}if(this.nextDrop-=t,this.nextDrop<=0){this.nextDrop=2.3;let i=this.place(e.sp>1?Math.atan2(e.vx,e.vz):null,.8,8,13);if(i){let s=this.r.pick([0,Math.PI/2]);for(let r=0;r<5;r++){let a=i[0]+Math.sin(s)*r*1.1,o=i[1]+Math.cos(s)*r*1.1;this.city.cell(a,o)||this.items.push({id:Lh++,k:"drop",x:a,z:o,t:0})}}}}for(let i of this.items){i.t+=t;let s=Math.hypot(i.x-e.x,i.z-e.z);if(i.k==="drop"&&s<2){let r=Math.min(1,t*9);i.x+=(e.x-i.x)*r,i.z+=(e.z-i.z)*r}s<(i.k==="drop"?.6:1.05)&&!this.dead?(i.gone=1,i.k==="drop"?(this.s.drops++,this.score+=20,this.emit("drop",{x:i.x,z:i.z})):i.k==="repair"?(this.dur=Math.min(this.u.dur,this.dur+this.u.dur*.5),this.emit("repair",{x:i.x,z:i.z})):(this.give(i.k),this.emit("got",{k:i.k,x:i.x,z:i.z}))):(s>26||i.t>40)&&(i.gone=1)}this.items=this.items.filter(i=>!i.gone);for(let i of this.decoys){if(i.t-=t,i.k==="dummy"){if(this.city.cell(i.x+Math.sin(i.a)*1.4,i.z+Math.cos(i.a)*1.4)&3){let s=i.a,r=-1;for(let a=0;a<8;a++){let o=i.a+(a%2?1:-1)*Math.ceil((a+1)/2)*.7,l=Math.hypot(i.x+Math.sin(o)*3-e.x,i.z+Math.cos(o)*3-e.z);!(this.city.cell(i.x+Math.sin(o)*1.6,i.z+Math.cos(o)*1.6)&3)&&l>r&&(r=l,s=o)}i.a=s}i.vx=Math.sin(i.a)*5.2,i.vz=Math.cos(i.a)*5.2,i.x+=i.vx*t,i.z+=i.vz*t,this.city.clear(i,.35)}if(i.t<=0&&(this.emit("decoyEnd",{o:i}),i.k==="fake"&&i.L>1))for(let s of this.C)s.st==="run"&&Math.hypot(s.x-i.x,s.z-i.z)<3&&this.fall(s,2,"pop",(s.x-i.x)*5,(s.z-i.z)*5)}this.decoys=this.decoys.filter(i=>i.t>0)}umbrella(t){this.dead||!this.raining||(this.load>this.capN?(this.over||(this.emit("over"),this.s.over++),this.over+=t):this.over&&(this.over=0,this.emit("overEnd")),this.dur<this.u.dur*.3&&!this.low?(this.low=1,this.emit("low")):this.dur>this.u.dur*.4&&(this.low=0),(this.over>Dh(this.wave)||this.dur<=0)&&(this.why=this.dur<=0?"dur":"over",this.dur=Math.max(0,this.dur),this.dead=.001,this.emit("dead",{why:this.why})))}};var Kn=Math.PI*2,Tv=(n,t,e)=>new Ft(n,t,e),Ev=50*Math.PI/180,Nh=26,ld=[[.62,.7,.86],[.92,.92,.92],[.8,.62,.48],[.56,.72,.6],[.98,.82,.56],[.72,.58,.82],[.46,.5,.58],[.95,.64,.6]],Uh={day:{sky:[.5,.6,.74],gnd:[.17,.18,.22],key:[.36,.44,.54],fog:[.34,.42,.53],rim:[.55,.72,1],lamp:.85},night:{sky:[.13,.18,.34],gnd:[.045,.05,.09],key:[.12,.19,.38],fog:[.04,.07,.16],rim:[.3,.5,1],lamp:1.55},sun:{sky:[.46,.6,.82],gnd:[.22,.2,.18],key:[.92,.76,.5],fog:[.52,.66,.8],rim:[.7,.62,.45],lamp:.22}},Xl=class{constructor(t){this.cv=t;let e=this.r=new Sl({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.outputColorSpace=os,e.toneMapping=Pi,e.info.autoReset=!1,e.sortObjects=!0,this.scene=new ls,this.scene.background=Tv(.05,.07,.11),this.cam=new ei(Nh,1,1,90),this.mir=new ei(Nh,1,1,90),this.post=new zl(e),this.q=-1,this.scale=1,this.t=0,this.fl=0,this.sh=0,this.sun=0,this.look={x:0,z:0},this.punch=0,this.wide=1,this.view=12.6,this.pg=0,this.lampO=[0,0,0],this.extra=[],this.rain=1,this.dash=0,this.dyn=0,this.umbs=[],this.gone=0,this.dizzy=[],this.reduce=!1,this.stage="play",this.cine=0,this.weather("ooame"),addEventListener("resize",()=>this.size())}async load(t,e){let[i,s,r]=await Promise.all([Th(t+"data/crowd.json"),Th(t+"data/beasts.json"),xs(t+"tex/crowd.webp")]);e?.(.35),this.town=new Cl(this.scene,t),await this.town.loadProps(),e?.(.45),this.crowd=new Dl(this.scene,i,s,r),e?.(.6);let a=i.list.find(l=>l.name==="ore"),o=s.list.find(l=>l.name==="kyoryu");this.hero=new lr(this.scene,a,i.buf,r),this.dum=[0,1].map(()=>new lr(this.scene,{...a},i.buf,r)),this.dinos=[0,1].map(()=>new lr(this.scene,{...o},s.buf,r)),this.umb=new la(this.scene),this.fakes=[0,1,2].map(()=>new la(this.scene)),this.rainFx=new Nl(this.scene),this.fx=new Ul(this.scene),this.signs=new Fl(this.scene),this.items=new Ol(this.scene),await this.items.icons(qn.map(l=>Ke.disc(l))),this.refl=new Be(8,8,{type:li,generateMipmaps:!0,minFilter:bn,magFilter:Re}),this.town.refl.value=this.refl.texture,this.setQ(this.wantQ??2,this.scale)}async area(t,e){this.ar!==t&&(await this.town.load(t,e),this.ar=t)}setQ(t,e=1){this.wantQ=t,this.scale=e,this.refl&&(this.q=t,this.post.samples=t>0?4:2,this.post.levels=t>0?5:4,this.size(!0))}size(t){let e=innerWidth,i=innerHeight;if(!e||!i||!this.refl)return;let s=Math.min(devicePixelRatio||1,this.pr||[1.35,2,2.6][this.q])*this.scale;if(!t&&e===this.w&&i===this.h&&s===this.d)return;this.w=e,this.h=i,this.d=s,this.r.setPixelRatio(s),this.r.setSize(e,i,!1);let r=this.r.domElement.width,a=this.r.domElement.height;this.post.resize(r,a);let o=[.25,.36,.45][this.q];this.refl.setSize(Math.max(64,r*o|0),Math.max(64,a*o|0)),this.town.res.value.set(r,a);for(let l of[this.cam,this.mir])l.aspect=e/i,l.updateProjectionMatrix();this.town.shine.value=1}weather(t){this.wk=t;let e=rn[t],i=e.night,s=Uh.day,r=Uh.night,a=o=>s[o].map((l,h)=>fe(l,r[o][h],i));this.pal=t==="tenki"?{sky:[.4,.5,.66],gnd:[.18,.16,.15],key:[.8,.62,.38],fog:[.46,.5,.52],rim:[.7,.58,.4],lamp:.3}:{sky:a("sky"),gnd:a("gnd"),key:a("key"),fog:a("fog"),rim:a("rim"),lamp:fe(s.lamp,r.lamp,i)},this.wx=e,this.light()}light(){let t=this.pal,e=Uh.sun,i=gs(this.sun),s=(r,a,o)=>o.value.setRGB(fe(r[0],a[0],i),fe(r[1],a[1],i),fe(r[2],a[2],i));s(t.sky,e.sky,Ge.uSky),s(t.gnd,e.gnd,Ge.uGnd),s(t.key,e.key,Ge.uKey),s(t.fog,e.fog,Ge.uFog),s(t.rim,e.rim,Ge.uRim),Ge.uLamp.value=fe(t.lamp,e.lamp,i),this.scene.background.copy(Ge.uFog.value).multiplyScalar(.6)}start(t){this.sim=t,this.town.set(t.city),this.umb.set(t.uk),this.weather(t.wk),this.sun=0,this.light(),this.fx.L=[],this.pc=new Map,this.look.x=t.p.x,this.look.z=t.p.z,this.dead=0,this.cine=1,this.fl=0,this.sh=0,this.ph=0,this.lx=t.p.x,this.lz=t.p.z,this.avx=this.avz=0,this.gone=0,this.town.update(t.p.x,t.p.z,1,1e5),this.town.duck.clear(),this.umb.u.flip.value=0,this.flip=0,this.spinV=0,this.town.update(t.p.x,t.p.z,1,0)}shake(t){this.sh=Math.min(1.4,Math.max(this.sh,t*(this.reduce?.3:1)))}flash(t){this.fl=Math.max(this.fl,t*(this.reduce?.35:1))}px(t,e,i){let s=(this._v||=new O).set(t,e,i).project(this.cam);return[(s.x*.5+.5)*this.w,(.5-s.y*.5)*this.h,s.z<1]}clip(t,e){return t.fly>0?"fly":t.st==="down"?"down":t.k==="inu"?t.st==="in"&&t.sh<.7||t.st==="bye"&&t.t<.9?"shake":"gallop":t.st==="bye"?"walk":t.k==="chari"?"ride":t.st==="in"?t.k==="kasao"?"hold":t.k==="sumo"?"stomp":"under":t.k==="kasao"?"hold":t.k==="sumo"?"stomp":t.k==="oba"?t.tired>0?"sprint":"tired":t.k==="riku"?"sprint":Math.hypot(t.x-e.p.x,t.z-e.p.z)<3.6?"want":t.id%5===0?"flail":t.id%5<3?"want":"sprint"}frame(t,e,i=e){if(!t)return;this.t+=e;let s=Ge.uT.value=this.t,r=t.p,a=this.town,o=this.fx,l=t.pw.giant>0?1:0;this.pg=De(this.pg,l,7,i);let h=1+this.pg*1.5,u=ui[t.uk];this.sun=De(this.sun,t.raining?0:1,t.raining?1.6:2.2,e),Math.abs(this.sun-(this.lastSun??-1))>.002&&(this.light(),this.lastSun=this.sun),this.fl*=Math.exp(-7*i),Ge.uFlash.value=this.fl*1.5,Ge.uWet.value=fe(1,.55,this.sun),this.rain=De(this.rain,t.raining?this.wx.rain:0,2,e),a.rain.value=this.rain;let c=t.dead?.01:t.R;Ge.uP.value.set(r.x,r.z,c*1.02,t.dead?0:1);let f=Math.min(1,t.inside/6),d=this.stage==="title"?0:.3;this.look.x=De(this.look.x,r.x+r.vx*d,4.5,i),this.look.z=De(this.look.z,r.z+r.vz*d*.8,4.5,i),this.cine=De(this.cine,this.stage==="title"?this.zoom||.72:t.dead?.72:0,this.stage==="title"?3:2.2,i),this.wide=De(this.wide,1+this.pg*.28+(t.C.some(V=>V.k==="kyoryu")?.12:0),2,i),this.punch=De(this.punch,0,9,i);let g=this.w/this.h,v=Math.max(this.view,21*g)*this.wide*(1-this.cine*.52)*(1-this.punch*.06),p=v/(2*Math.tan(Nh*Math.PI/360)*g);this.sh=De(this.sh,0,6.5,i);let m=this.sh*.32,y=m*Math.sin(this.t*83),E=m*Math.sin(this.t*97+1),T=this.stage==="title"&&-this.titleY||0,S=Ev-this.cine*(this.stage==="title"?.27:.16),b=this.look.x+y,x=this.look.z+E+T*v,w=this.cam;w.position.set(b,Math.sin(S)*p+.8,x+Math.cos(S)*p),w.up.set(0,1,0),w.lookAt(b,.8,x),w.far=p+34,w.near=Math.max(1,p*.35),w.updateProjectionMatrix(),w.updateMatrixWorld(),a.extra={repair:this.extra};let I=v/g/Math.sin(S)/2;a.update(this.look.x,this.look.z,e,2.4,v/2*1.12,I*1.18,I*.92+1);let R=this.lampO,L=this.crowd,D=this.pc;L.begin();let C=0,F=(V,yt,Zt=2)=>Math.abs(V-this.look.x)<v/2*1.15+Zt&&yt-this.look.z>-I*1.2-Zt&&yt-this.look.z<I+Zt;for(let V of this.dinos)V.mesh.visible=!1;for(let V of t.C){if(V.k==="kyoryu"){C<2&&this.dino(this.dinos[C++],V,e,t);continue}if(!F(V.x,V.z))continue;let yt=this.clip(V,t),Zt=V.st==="in"?r.sp:Math.hypot(V.vx,V.vz),de=V.k==="inu"?{gallop:2.3,shake:2.4,down:1.6}[yt]:ar[yt].n,Qt=V.k==="inu"?6:{want:5,sprint:6.6,flail:4.6,stomp:4,under:3,walk:1.5,tired:2.6,hold:5,ride:7}[yt]||0;V.pq=(V.pq??V.ph)+e*de*(Qt?Ut(Zt/Qt,.18,1.55):1),a.light(V.x,V.z,R),V.near<3;let Ne=0,_e=V.sc;if(V.fly>0){let Oe=1-V.fly/.42;Ne=Math.sin(Oe*Math.PI)*1.5}else V.st==="in"&&(_e*=.93);_e*=1.12;let fi=V.age<.25?V.age*4:1,ye=V.st==="down"&&V.why==="zap"&&V.t>.4&&Math.sin(s*60+V.id)>.2?.75:0,mi=V.st==="down"&&!(V.fly>0)?V.h+(V.dh??=V.id%7):V.fly>0?V.h+s*9:V.h;L.put(V.m,yt,V.pq,V.x,Ne,V.z,mi,_e*(.6+.4*fi),R[0],R[1],R[2],ye,ld[V.tint*ld.length|0]),L.shadow(V.x,V.z,V.r*1.55,.62-Ne*.2),V.st==="run"&&Zt>3.5&&Math.random()<e*5&&o.add(1,V.x,.1,V.z,.13,{life:.25,a:.55})}let k=r.sp>.5&&!t.dead,W=t.dead?t.dead>.9?"down":"flail":t.end?"down":k?"hero":"idle";this.ph+=e*ar[W].n*(k?Ut(r.sp/5.4,.45,1.7):1),this.hh??=0;{let V=((r.h-this.hh+Math.PI)%Kn+Kn)%Kn-Math.PI;this.stage==="title"&&(V=((.35+.25*Math.sin(s*.5)-this.hh+Math.PI)%Kn+Kn)%Kn-Math.PI),this.hh+=V*(1-Math.exp(-16*e))}a.light(r.x,r.z,R),this.figure(this.hero,W,this.ph,r.x,r.z,this.hh,h,R,l?.06+.06*Math.sin(s*20):0,r.dash>0?.35:0),L.shadow(r.x,r.z,.55*h,.7);let z=1/Math.max(e,.004),K=Ut((r.x-this.lx)*z,-20,20),X=Ut((r.z-this.lz)*z,-20,20);this.lx=r.x,this.lz=r.z;let j=Math.cos(this.hh)*-.14*h,gt=Math.sin(this.hh)*.14*h,St=Ut(1-t.dur/u.dur,0,1),Ht=t.over>0?Ut(t.over/Dh(t.wave),0,1):0,Y=t.gust?Math.sin(t.gust.t/t.gust.len*Math.PI):0,at=t.pw.spin>0;if(this.spinV=De(this.spinV,at?34:r.lat>14?5:0,at?12:4,e),!t.dead)this.umb.place(r.x+j,0,r.z+gt,1,Ut(K*.035+(t.gust?.x||0)*Y*.4,-.42,.42),Ut(X*.035+(t.gust?.z||0)*Y*.4,-.42,.42),e,{r:t.R,h:Math.sqrt(t.R)*.82*fe(1,.9,this.pg),spin:this.spinV}),this.umb.root.position.y=1.72*h+.1*Math.sin(s*9)*(k?.35:.1),this.dv=null;else{let V=this.dv||={x:this.umb.root.position.x,y:1.75*h,z:this.umb.root.position.z,vx:(Math.random()-.5)*4,vy:7.5,vz:-2.5};V.vy-=5.5*e,V.vx+=e*1.5,V.x+=V.vx*e,V.y=Math.max(.7,V.y+V.vy*e),V.z+=V.vz*e,this.flip=De(this.flip,1,13,e),this.umb.place(V.x,0,V.z,1,.6*Math.sin(s*7),.6*Math.cos(s*6),e,{r:u.r,h:.82,spin:6}),this.umb.root.position.y=V.y}if(this.umb.show(this.showU!==!1),this.umb.look(s,R,{dmg:St,wob:Math.max(Y*.5,Ht*1.5,r.dash>0?.8:0,t.dead?1:0),flip:t.dead?this.flip:Ht*.16*(1+Math.sin(s*40)*.4),hot:Ht>0?.35+.65*Math.abs(Math.sin(s*14)):0}),at&&Math.random()<e*60){let V=Math.random()*Kn;o.spray(r.x+Math.cos(V)*t.R,1.6*h,r.z+Math.sin(V)*t.R,3,5,{vx:-Math.sin(V)*6,vz:Math.cos(V)*6,up:1.2,s:.07})}if(t.raining&&!t.dead&&Math.random()<e*26*this.rain){let V=Math.random()*Kn,yt=Math.sqrt(Math.random())*t.R*.9;o.add(1,r.x+Math.cos(V)*yt,1.86*h-yt*yt*.3,r.z+Math.sin(V)*yt,.1,{life:.2,a:.8})}if(t.raining&&Math.random()<e*80*this.rain)for(let V=0;V<2;V++)o.add(1,this.look.x+(Math.random()-.5)*v,.1,this.look.z+(Math.random()-.5)*I*1.8,.085,{life:.2,a:.5});r.wetT>0&&r.sp>2&&Math.random()<e*40&&o.spray(r.x,.1,r.z,3,1.8,{up:2.4,vx:r.vx*.3,vz:r.vz*.3,s:.06});let wt=0,Lt=0;for(let V of this.fakes)V.show(!1);for(let V of this.dum)V.mesh.visible=!1;for(let V of t.decoys){if(wt>2)break;let yt=this.fakes[wt++],Zt=V.t<1.5&&Math.sin(s*30)>.2;if(yt.set(t.uk),yt.show(!0),a.light(V.x,V.z,R),yt.look(s,R,{op:Zt?.45:1}),V.k==="dummy"&&Lt<2){let de=this.dum[Lt++];de.mesh.visible=!0,V.pq=(V.pq||0)+e*1.5,this.figure(de,"hero",V.pq,V.x,V.z,Math.atan2(V.vx,V.vz),1,R,.1+.08*Math.sin(s*12),0),yt.place(V.x,0,V.z,1,0,0,e,{r:u.r,h:.8}),yt.root.position.y=1.72,L.shadow(V.x,V.z,.55,.7)}else yt.place(V.x,0,V.z,1,.12*Math.sin(s*5),.12*Math.cos(s*4),e,{r:u.r*1.05,h:.8,spin:.8}),yt.root.position.y=1.35,this.signs2=1,L.shadow(V.x,V.z,.8,.5)}let ht=this.signs;ht.begin();for(let V of t.C)if(V.k==="kyoryu"&&V.st==="bite"&&!V.bit&&ht.put(0,V.bx,V.bz,1.6,1.6,0,V.t/.85,[1,.12,.22],.95),V.k==="chari"&&(V.st==="aim"&&V.w>0||V.st==="line"&&V.t<.5)){let yt=V.h,Zt=6;ht.put(1,V.x+Math.sin(yt)*Zt,V.z+Math.cos(yt)*Zt,.42,Zt,yt,0,[1,.72,.08],.8*(V.st==="line"?1-V.t*2:Math.min(1,V.w*3)))}for(let V of this.rings||=[])V.t+=e,ht.put(V.k,V.x,V.z,V.r*(V.k===2?.3+.7*gs(V.t/V.d):1),V.r*(V.k===2?.3+.7*gs(V.t/V.d):1),V.a,V.t/V.d,V.c,V.o||1);this.rings=this.rings.filter(V=>V.t<V.d),this.items.update(t.items,qn,s,ht,this.extra),ht.end(),L.end(),o.step(e);let Xt=t.gust?Y*9:0;this.rainFx.set(this.rain,1.2+(t.gust?.x||0)*Xt,(t.gust?.z||0)*Xt,1.9*h),this.draw(i,t)}figure(t,e,i,s,r,a,o,l,h,u){let c=Il(t.m,e,i-Math.floor(i));t.pose(c);let f=t.u.M.value;f.makeRotationY(a),u&&f.multiply(this._l||=new re().makeRotationX(.28)),f.scale((this._s||=new O).setScalar(o)),f.setPosition(s,0,r),t.lamp.setRGB(l[0]+.06,l[1]+.06,l[2]+.07),t.u.fl.value=h,t.mesh.visible=!0}dino(t,e,i,s){let r=e.v||={p:0,jaw:0,neck:0,head:0,k:0,y:0,pop:0},a=Math.hypot(e.vx||0,e.vz||0),o=e.st==="bite",l={jaw:.06,neck:0,head:0,k:Ut(a/4,.12,1.1),look:0,crouch:0};e.st==="roar"&&(l.jaw=.75,l.neck=-.28,l.head=-.35,l.k=.1),o&&(e.t<.85?(l.neck=-.45*gs(e.t/.5),l.jaw=.85,l.head=-.2):(l.neck=.92,l.crouch=1,l.jaw=e.t<1?.5:.02,l.head=.5)),e.st==="stun"&&(l.jaw=.5,l.neck=.3,l.look=Math.sin(this.t*20)*.3),e.st==="home"&&(l.neck=e.t<1.4?-.4:0);let h=o&&e.t>.8?20:8;for(let g in l)r[g]=De(r[g]??0,l[g],h,i);r.p+=i*Ut(a/5.4,.12,1.4),r.pop=De(r.pop,1,4,i),t.pose(Ll(t.m,g=>nd.walk(g,r),r.p));let u=t.u.M.value;u.makeRotationY(e.h),u.scale((this._s||=new O).setScalar(.7*fe(.4,1,r.pop))),u.setPosition(e.x,0,e.z);let c=this.town.light(e.x,e.z,this.lampO);t.lamp.setRGB(c[0]*.7+.08,c[1]*.7+.08,c[2]*.7+.09),t.u.fl.value=e.st==="stun"&&Math.sin(this.t*50)>0?.4:0,t.mesh.visible=!0;let f=Math.sin(e.h),d=Math.cos(e.h);this.crowd.shadow(e.x,e.z,2,.75),this.crowd.shadow(e.x-f*2,e.z-d*2,1.3,.55),this.crowd.shadow(e.x+f*1.6,e.z+d*1.6,1.2,.5)}ring(t,e,i,s=.5,r=[.8,.92,1.1],a=2,o=1){(this.rings||=[]).push({x:t,z:e,r:i,d:s,c:r,t:0,k:a,a:Math.random()*6,o})}draw(t,e){let i=this.r,s=this.cam,r=this.mir,a=this.town;if(i.info.reset(),Ge.uCam.value.copy(s.position),this.fr=(this.fr||0)+1,this.q>0||this.fr%2){Ge.uRefl.value=1,r.position.copy(s.position),r.position.y*=-1,r.up.set(0,-1,0).applyAxisAngle(this._x||=new O(1,0,0),0);let u=(this._u||=new O).set(0,1,0).applyQuaternion(s.quaternion);r.up.set(u.x,-u.y,u.z);let c=(this._d||=new O).set(0,0,-1).applyQuaternion(s.quaternion);r.lookAt(r.position.x+c.x,r.position.y-c.y,r.position.z+c.z),r.near=s.near,r.far=s.far,r.aspect=s.aspect,r.updateProjectionMatrix(),Ge.uCam.value.copy(r.position);let f=[this.crowd.sh,this.rainFx.m,this.signs.m,this.fx.m],d=f.map(v=>v.visible);f.forEach(v=>v.visible=!1);let g=[];for(let v of a.tiles.values())g.push([v,v.mesh.visible]),v.mesh.visible=!1;i.setRenderTarget(this.refl),i.clear(),i.render(this.scene,r),f.forEach((v,p)=>v.visible=d[p]);for(let[v,p]of g)v.mesh.visible=p;Ge.uRefl.value=0,Ge.uCam.value.copy(s.position)}let o=this.post,l=o.u;l.time.value=this.t,l.bloom.value=fe(.5,.3,this.sun),l.exposure.value=fe(1.12,1.02,this.sun),l.sat.value=De(l.sat.value,e.dead?.35:1.12,5,t),l.vig.value=fe(1,.5,this.sun),l.ca.value=De(l.ca.value,this.sh*.35,12,t),l.blur.value=De(l.blur.value,e.p.dash>0&&!this.reduce?.55:0,12,t);let h=e.raining&&!e.dead?Ut(1-e.dur/(e.u.dur*.3),0,1):0;l.edge.value.set(1,.25,.22,Math.max(h*(.18+.14*Math.sin(this.t*7)),e.over>0?.3:0)),l.dof.value.set(.5,.5,.3,this.q>1?.8:0),o.render(this.scene,s)}};var ql=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(i=>this.buf[i]&&this.buf[i].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.05*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,i=this.cut.gain;i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.02),i.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=(o=1,l)=>{let h=e.createGain();return h.gain.value=o,l&&h.connect(l),h};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=i(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=i(1,this.glue);this.duck=i(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=i(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=i(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,h,u,c]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let f=e.createConvolver();f.buffer=this.ir(l,h,u,c);let d=i(o==="bar"?.8:.95,this.glue);f.connect(d),this.rev[o]=f}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=i(.34),r=i(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,i,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let h=o.getChannelData(l),u=0,c=i*r.sampleRate|0;for(let f=c;f<a;f++){let d=(f-c)/(a-c),g=fe(s,.12,d);u+=(Math.random()*2-1-u)*g,h[f]=u*Math.pow(1-d,e)}for(let f=0;f<9;f++){let d=c+((.002+Math.random()*.045)*r.sampleRate|0);h[d]+=(Math.random()<.5?-1:1)*(.7-f*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let i in this.bus)this.bus[i].gain.setTargetAtTime(this.vol[i]**2*{music:1.05,sfx:1.1,voice:1.35}[i],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let i=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(i,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),i=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<i;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<i;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let i=await this.fetchBuf(e);i.org=this.origin(i),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(i=>{i.org??=this.origin(i)})))}freeMusic(t){for(let[e,i]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of i.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let i=this.bags[t];(!i||!i.length)&&(i=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),i.length>1&&i[i.length-1]===this.lastPlay[t+"#"]&&i.unshift(i.pop()));let s=i.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:i=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:h=0,bus:u="sfx",gap:c=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let f=this.ctx,d=Math.max(f.currentTime,h);if(c&&d-(this.lastPlay[t]??-9)<c)return null;let g=this.pick(t);if(!g)return null;this.lastPlay[t]=d,this.log?.push([d,t]);let v=this.buf.sfx,p=f.createBufferSource();p.buffer=v,p.playbackRate.value=s*(1+(Math.random()*2-1)*r);let m=f.createGain();m.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let y=f.createStereoPanner();y.pan.value=Ut(i,-1,1),p.connect(m),m.connect(y),y.connect(this.bus[u]);for(let[E,T]of[["bar",a],["hall",o]])if(T){let S=f.createGain();S.gain.value=T,y.connect(S),S.connect(this.rev[E]),p.addEventListener("ended",()=>S.disconnect())}if(l){let E=f.createGain();E.gain.value=l,y.connect(E),E.connect(this.dly),p.addEventListener("ended",()=>E.disconnect())}return p.start(d,v.org+g[0],g[1]),p.onended=()=>{y.disconnect()},p}note(t,e,i={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...i,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,i=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let h=r.createBufferSource();h.buffer=this.buf.sfx,h.loop=!0,h.loopStart=this.buf.sfx.org+l[0],h.loopEnd=h.loopStart+l[1];let u=r.createGain();u.gain.value=0;let c=r.createStereoPanner();h.connect(u),u.connect(c),c.connect(this.bus.sfx);let f=r.createGain();f.gain.value=.12,c.connect(f),f.connect(this.rev.bar),h.start(0,h.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:h,g:u,p:c,x:f,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(i,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},i=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(s=>i.add(s));for(let s in this.buf)i.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let i=this.bags["v"+t];return i?.length||(i=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[i[i.length-1]][1]}say(t,{prio:e=1,chance:i=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0}={}){if(!this.ready||Math.random()>i)return!1;let h=this.meta.voice[t];if(!h||!this.buf["voice"+(h[0][3]||"")])return!1;let u=this.ctx,c=u.currentTime+l;if(this.vcur&&this.vcur.end>c&&this.vcur.prio>=e||c-(this.lastPlay["v"+t]??-99)<s)return!1;let f=this.bags["v"+t];f?.length||(f=this.bags["v"+t]=h.map((T,S)=>S).sort(()=>Math.random()-.5));let d=h[f.pop()];this.lastPlay["v"+t]=c,this.vcur&&this.vcur.end>c&&this.vcur.g.gain.setTargetAtTime(0,c,.03);let g=u.createBufferSource(),v=this.buf["voice"+(d[3]||"")];g.buffer=v,g.playbackRate.value=o;let p=u.createGain(),m=u.createStereoPanner();m.pan.value=r,g.connect(p),p.connect(m),m.connect(this.bus.voice);let y=u.createGain();y.gain.value=a||.07,m.connect(y),y.connect(a?this.rev.hall:this.rev.bar),g.start(c,v.org+d[0],d[1]),g.onended=()=>{m.disconnect(),y.disconnect()};let E=d[1]/o;return this.vcur={end:c+E,prio:e,g:p},this.duckBy(.42,E,c),this.log?.push([c,"v:"+t]),this.onSay?.(d[2],E+l),!0}duckBy(t,e,i=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(i),s.setTargetAtTime(t,i,.03),s.setTargetAtTime(1,i+e,.18)}startPart(t,e,i={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,l=[];for(let h of s.files){let u=this.buf[h];if(!u)continue;let c=h.split("_").pop(),f=this.ctx.createBufferSource(),d=this.ctx.createGain();f.buffer=u,f.loop=i.loop!==!1,f.loopStart=u.org+r.t,f.loopEnd=f.loopStart+o,d.gain.setValueAtTime(0,Math.max(0,e-.004)),d.gain.linearRampToValueAtTime(1,e+(i.fade??.004)),f.connect(d),d.connect(this.stem[c]||this.stem.full);let g=i.offset||0;f.start(e,f.loopStart+g),l.push([f,d]),this.live.add(l[l.length-1]);let v=l[l.length-1];f.addEventListener("ended",()=>{this.live.delete(v),d.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(i.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[i,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),i.stop(t+e+.02);this.cur=null}}playSong(t,e="A",i={}){if(!this.running)return;let s=this.ctx,r=i.at||s.currentTime+(i.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,i.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,i),this.state=t,i.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(i.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,i]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(i,t);this.inPinch=!1}nextBar(t=0,e=1){let i=this.ctx,s=this.cur;if(!s)return i.currentTime+t;let r=s.bar*e,a=i.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,i=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-i.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:i=0,pinch:s=!1,teeter:r=!1,open:a=1}={}){if(!this.ready||!this.cur)return;let o=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let l=Ut(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*i,o,.1),this.stem.bass.gain.setTargetAtTime(1,o,.2),this.stem.other.gain.setTargetAtTime(fe(.66,1,Math.max(l,i*.5)),o,.25),this.olp.frequency.setTargetAtTime(fe(1700,19e3,Math.pow(Math.max(l,i*.45),1.4)),o,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,o,.15)}this.lp.frequency.setTargetAtTime(r?420:3200*Math.pow(6.25,a),o,.12),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,o,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,o,.15),s?this.startPinch():this.pin&&(this.pin.stop(o+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],i=this.ctx.createBufferSource();i.buffer=this.buf.sfx,i.loop=!0,i.loopStart=this.buf.sfx.org+t[0],i.loopEnd=i.loopStart+t[1],i.playbackRate.value=e.bpm/150,i.connect(this.stem.pinch),i.start(this.nextBar(0,.25),i.loopStart),this.pin?.stop?.(),this.pin=i}tapeStop(t=.55){let e=this.cur,i=this.ctx.currentTime;this.pin&&(this.pin.stop(i),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(i+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(i),this.cut.gain.setTargetAtTime(1,i,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(i),s.playbackRate.setValueAtTime(1,i),s.playbackRate.exponentialRampToValueAtTime(.08,i+t),r.gain.cancelScheduledValues(i),r.gain.setValueAtTime(1,i+t*.5),r.gain.linearRampToValueAtTime(0,i+t),s.stop(i+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(i),this.lp.frequency.setValueAtTime(12e3,i),this.lp.frequency.exponentialRampToValueAtTime(500,i+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var Fh="kasa-1",cd={total:0,best:0,bestCombo:0,bestFling:0,bestIn:0,bestT:0,bestWave:0,plays:0,near:0,fling:0,crash:0,lost:0,waves:0,dino:0,bikes:0,kasa:0,sumo:0,over:0,drops:0,got:0,met:{},zk:{},ach:{},daily:{},top10:[],areas:{},tut:0,umbNow:"vinyl",umb:{vinyl:1},lv:{},set:{music:80,sfx:90,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto"}},nt=(()=>{let n={};try{n=JSON.parse(localStorage.getItem(Fh))||{}}catch{}return{...structuredClone(cd),...n,set:{...cd.set,...n.set||{}}}})(),Hi=()=>{try{localStorage.setItem(Fh,JSON.stringify(nt))}catch{}},hd=()=>{try{localStorage.removeItem(Fh)}catch{}location.reload()};var ud=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null,fd=/^[ァ-ヶー]+$/,Av=/^[ぁ-ん]+$/,Rv=/[一-龠々]$/,Cv=/^[0-9０-９一二三四五六七八九十百千万]+$/;function Pv(n){if(!ud)return[n];let t=[];for(let{segment:e}of ud.segment(n)){let i=t[t.length-1];i!==void 0&&(/^[、。！？」』）…・-]/.test(e)||/[「『（・-]$/.test(i)||Av.test(e)||/^出し/.test(e)&&/み$/.test(i)||fd.test(e)&&/[ァ-ヶー]$/.test(i)||/^[一-龠々]/.test(e)&&(e.length===1||Cv.test(i)||/(^|[^一-龠々])[一-龠々]$/.test(i))&&Rv.test(i)||fd.test(e)&&/[一-龠々]$/.test(i)&&e.length<=2)?t[t.length-1]+=e:t.push(e)}return t}var cr=(n,t)=>{n.textContent="";for(let e of Pv(t)){let i=document.createElement("span");i.style.display="inline-block",i.textContent=e,n.append(i)}};var st=(n,t=document)=>t.querySelector(n),hr=n=>document.querySelectorAll(n),Oh=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},se=n=>Math.round(n).toLocaleString("en-US"),ur=n=>`${Math.floor(n/60)}\u5206${String(Math.floor(n%60)).padStart(2,"0")}\u79D2`,dd=(n,t,e)=>{try{return n.animate(t,e)}catch{return null}},$l=class{constructor(t){this.cb=t,this.last={};for(let e of hr("[data-act]"))this.wire(e);this.pool=Array.from({length:14},()=>{let e=Oh('<div class="pp"><b></b><i></i></div>');return st("#pops").append(e),e}),this.pi=0,this.arr=Array.from({length:4},()=>{let e=Oh('<div class="ar"><i></i><img alt=""></div>');return st("#arrows").append(e),e});for(let e of hr("[data-ic]"))e.innerHTML=e.dataset.ic==="drop"?Ke.drop:Ke.umb(e.dataset.f||"#fff")}wire(t){let e=0,i=0;t.addEventListener("pointerdown",s=>{s.stopPropagation(),i=s.clientX,e=s.clientY,t.classList.add("dn"),this.cb.down(t),t.dataset.now!==void 0&&this.cb.act(t.dataset.act,t)}),t.addEventListener("pointerup",s=>{s.stopPropagation(),t.classList.contains("dn")&&(t.classList.remove("dn"),t.dataset.now===void 0&&Math.hypot(s.clientX-i,s.clientY-e)<16&&this.cb.act(t.dataset.act,t))});for(let s of["pointerleave","pointercancel"])t.addEventListener(s,()=>t.classList.remove("dn"))}fill(t,e){t.innerHTML=e;for(let i of t.querySelectorAll("[data-act]"))this.wire(i)}screen(t){document.body.dataset.scr=t;for(let e of hr(".scr"))e.classList.toggle("on",e.id==="s-"+t)}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}tick(t,e,i){this.set("sc",Math.round(e),h=>st("#sc b").textContent=se(h));let s=t.W,r=t.raining?Math.max(0,s.len-t.wt):0;this.set("tm",t.raining?Math.ceil(r):-Math.ceil(t.break_),h=>{st("#rn b").textContent=h>=0?`${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}`:String(-h),st("#rn small").textContent=h>=0?"\u96E8\u3042\u304C\u308A\u307E\u3067":"\u6B21\u306E\u96E8\u307E\u3067",st("#rn").classList.toggle("sun",h<0)}),this.set("tb",Math.round(t.raining?t.wt/s.len*200:200),h=>st("#rb i").style.transform=`scaleX(${h/200})`),this.set("cb",t.combo,h=>{let u=st("#combo");u.classList.toggle("on",h>1),h>1&&(st("b",u).textContent=h,st("small",u).textContent=`\u9023\u7D9A\u3000${t.mult.toFixed(1)}\u500D`,u.dataset.l=h>=40?3:h>=20?2:h>=8?1:0,u.classList.remove("hit"),u.offsetWidth,u.classList.add("hit"))}),this.set("ct",t.combo>1?Math.round(t.comboT/3.2*24):0,h=>st("#combo i").style.transform=`scaleX(${h/24})`);let a=st("#st");a.style.transform=`translate3d(${i[0].toFixed(1)}px,${i[1].toFixed(1)}px,0)`;let o=Math.ceil(t.load),l=t.capN;this.set("ld",o+"/"+l,()=>{st("#pips").innerHTML=Array.from({length:Math.max(l,Math.min(o,l+6))},(h,u)=>`<i class="${u<o?u>=l?"x":"o":""}"></i>`).join(""),a.dataset.s=o>l?2:o>=l-1?1:0}),this.set("du",Math.round(Ut(t.dur/t.u.dur,0,1)*60),h=>{st("#dur i").style.transform=`scaleX(${h/60})`,st("#dur").dataset.s=h<18?2:h<33?1:0}),this.set("sl",t.slots.join()+"|",()=>{for(let h=0;h<2;h++){let u=st("#p"+h),c=t.slots[h];u.classList.toggle("on",!!c),c?(u.innerHTML=`<span style="--a:${Ke.col(c)[0]};--b:${Ke.col(c)[1]}">${Ke.power(c)}</span><small>${Xn[c].s}</small>`,dd(u,[{transform:"scale(1.5)"},{transform:"scale(1)"}],{duration:260,easing:"cubic-bezier(.2,1.6,.4,1)"})):u.innerHTML="<span></span>"}}),this.set("dc",t.p.cd>0?0:1,h=>document.body.classList.toggle("dashok",!!h)),this.set("dr",t.s.drops,h=>st("#dr b").textContent=h)}arrows(t){for(let e=0;e<4;e++){let i=this.arr[e],s=t[e];if(!s){i.classList.remove("on");continue}i.classList.add("on"),i.dataset.k=s.k,i.style.transform=`translate3d(${s.x}px,${s.y}px,0)`,st("i",i).style.transform=`rotate(${s.a}rad)`;let r=st("img",i),a=`tex/k_${s.k}.webp`;r.getAttribute("src")!==a&&(r.src=a)}}pop(t,e,i,s,r,a=760){let o=this.pool[this.pi=(this.pi+1)%this.pool.length];o.className="pp "+i,o.children[0].textContent=t,o.children[1].textContent=e||"";let l=Math.min(innerWidth/2,o.offsetWidth/2+6),h=Ut(s,l,innerWidth-l),u=Ut(r,130,innerHeight-90);o.style.left=h+"px",o.style.top=u+"px",o.an?.cancel(),o.an=dd(o,[{opacity:0,transform:"translate(-50%,-20%) scale(1.6)"},{opacity:1,transform:"translate(-50%,-60%) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,-90%) scale(1)",offset:.7},{opacity:0,transform:"translate(-50%,-150%) scale(.96)"}],{duration:a,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"})}telop(t,e,i,s="",r=2200){let a=st("#telop");a.dataset.l=t,st("em",a).textContent=e,cr(st("b",a),i),st("small",a).textContent=s,st("b",a).style.setProperty("--n",Math.max(7,[...i].length)),a.classList.remove("on"),a.offsetWidth,a.classList.add("on"),clearTimeout(this.tT),this.tT=setTimeout(()=>a.classList.remove("on"),r)}forecast(t,e){let i=Object.entries(t.mix).sort((r,a)=>a[1]-r[1]).slice(0,4);st("#fc").innerHTML=`<header>${Ke.weather(t.wk)}<p><small>${e?e.rule[1]:"\u304D\u3087\u3046\u306E \u8FFD\u3063\u624B\u4E88\u5831"}</small><b>${ri[t.area].n}\u3000${rn[t.wk].n}</b></p></header><div>${i.map(([r,a])=>`<p><img src="tex/k_${r}.webp" alt=""><b>${Math.max(5,Math.round(a*20)*5)}<i>%</i></b><small>${Wn[r].n.replace("\u5168\u529B\u75BE\u8D70\u3059\u308B","").replace("\u5DE8\u5927\u306A","").replace("\u5098\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA","\u5098\u3082\u3061\u306E\u4EBA").replace("\u81EA\u8EE2\u8ECA\u306E\u4EBA","\u81EA\u8EE2\u8ECA")}</small></p>`).join("")}</div>`;let s=st("#fc");s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),clearTimeout(this.fT),this.fT=setTimeout(()=>s.classList.remove("on"),3600)}cap(t,e){let i=st("#cap");i.textContent=t,i.style.setProperty("--d",Math.max(1.1,e+.35)+"s"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}toast(t,e){let i=Oh(`<div class="to"><small>${t}</small><b>${e}</b></div>`);st("#toasts").append(i),setTimeout(()=>i.remove(),3200)}hint(t,e=""){let i=st("#hint");t?this.set("hint",t,s=>{cr(st("p",i),s),i.dataset.k=e}):this.last.hint=null,i.classList.toggle("on",!!t)}rankBar(t){let e=$n(nt.total),i=Tn[e][0],s=Tn[e+1]?.[0];st(".rn",t).textContent=Tn[e][1],st(".rb i",t).style.transform=`scaleX(${s?Ut((nt.total-i)/(s-i),0,1):1})`,st(".rt",t).textContent=s?`\u300C${Tn[e+1][1]}\u300D\u307E\u3067 \u3042\u3068 ${se(s-nt.total)}\u70B9`:"\u3053\u308C\u3088\u308A\u4E0A\u306F\u3001\u306A\u3044"}purse(){for(let t of hr(".pu b"))t.textContent=se(nt.drops)}title(){this.rankBar(st("#badge"));let t=rr();st("#t-b").textContent=nt.best>0?`\u6700\u9AD8 ${se(nt.best)}\u70B9`:"\u3060\u308C\u3082\u3001\u5165\u308C\u308B\u306A",st("#t-u").textContent=ui[nt.umbNow].n,st("#t-d").textContent=t.rule[1],st("#t-z").textContent=`${nr.filter(s=>nt.met[s]).length} / ${nr.length}`;let e=wn.some(s=>!nt.umb[s]&&ui[s].cost<=nt.drops),i=qn.some(s=>(nt.lv[s]||0)<2&&ra[(nt.lv[s]||0)+1]<=nt.drops);st("[data-act=umbs]").classList.toggle("new",e),st("[data-act=powers]").classList.toggle("new",i),this.purse()}umbInfo(t){let e=ui[t],i=nt.umb[t],s=wn.indexOf(t);st("#u-n").textContent=`${s+1} / ${wn.length}`,st("#u-name").textContent=e.n,cr(st("#u-d"),e.d);let r=(o,l,h)=>`<div><span>${o}</span><p><i style="width:${Math.round(Ut(l,.06,1)*100)}%"></i></p><em>${h}</em></div>`;st("#u-st").innerHTML=r("\u5E83\u3055",e.r/1.7,`${e.cap}\u4EBA\u307E\u3067`)+r("\u3058\u3087\u3046\u3076\u3055",e.dur/190,e.dur)+r("\u8DB3\u306E\u901F\u3055",(e.sp-.7)/.5,Math.round(e.sp*100)+"%")+r("\u98DB\u3070\u3059\u529B",e.fl/1.6,e.fl.toFixed(1))+(e.bonus?`<p class="bn">\u5F97\u70B9 ${e.bonus}\u500D</p>`:"")+(e.bait?`<p class="bn">\u8FFD\u3063\u624B\u304C ${e.bait}\u500D \u96C6\u307E\u308B</p>`:"")+(e.dash?'<p class="bn">\u56DE\u907F\u304C\u9577\u3044</p>':"");let a=st("#u-pick");a.innerHTML=i?nt.umbNow===t?"\u3055\u3057\u3066\u3044\u308B":"\u3053\u308C\u3092\u3055\u3059":`<i class="ic">${Ke.drop}</i>${se(e.cost)} \u3067\u624B\u306B\u5165\u308C\u308B`,a.classList.toggle("off",!i&&nt.drops<e.cost),this.purse()}powers(){this.purse(),this.fill(st("#pw-b"),qn.map(t=>{let e=Xn[t],i=nt.lv[t]||0,s=ra[i+1];return`<div class="pwc"><span style="--a:${Ke.col(t)[0]};--b:${Ke.col(t)[1]}">${Ke.power(t)}</span><p><b>${e.n}</b><small>${e.d}</small><em>${[0,1,2].map(r=>`<i class="${r<=i?"on":""}"></i>`).join("")}${e.up[i]}</em></p>${i<2?`<button data-act="up" data-k="${t}" class="${nt.drops<s?"off":""}"><i class="ic">${Ke.drop}</i>${s}<small>\u3064\u304E\u306F ${e.up[i+1]}</small></button>`:'<button class="mx" data-act="up" data-k="">\u6700\u5927</button>'}</div>`}).join(""))}zukan(){this.fill(st("#z-b"),nr.map(t=>{let e=Wn[t],i=nt.met[t];return`<div class="zc ${i?"":"un"} ${t==="kyoryu"?"k":""}"><img src="tex/k_${t}.webp" alt=""><p><b>${i?e.n:"\uFF1F\uFF1F\uFF1F"}</b><small>${i?e.d:"\u307E\u3060\u3001\u8FFD\u308F\u308C\u3066\u3044\u306A\u3044"}</small><em>${i?`\u5165\u308C\u305F ${se(i)}\u56DE\u3000\u304B\u308F\u3057\u305F\u30FB\u98DB\u3070\u3057\u305F ${se(nt.zk[t]||0)}\u56DE`:""}</em></p></div>`}).join("")),st("#z-n").textContent=`${nr.filter(t=>nt.met[t]).length} / ${nr.length}`}daily(){let t=rr();st("#d-body").innerHTML=`<div class="dw">${Ke.weather(t.weather)}</div><small>${+t.key.slice(5,7)}\u6708${+t.key.slice(8)}\u65E5\u306E \u7279\u5225\u4E88\u5831</small><h2>${t.rule[1]}</h2><p>${t.rule[2]}</p><dl><dt>\u5834\u6240</dt><dd>${ri[t.area].n}</dd><dt>\u5929\u6C17</dt><dd>${rn[t.weather].n}</dd><dt>\u4ECA\u65E5\u306E\u6700\u9AD8</dt><dd>${nt.daily[t.key]!==void 0?se(nt.daily[t.key])+"\u70B9":"\u672A\u89B3\u6E2C"}</dd></dl><p class="nt">\u8857\u306E\u3064\u304F\u308A\u306F\u3001\u4ECA\u65E5\u306F\u5168\u54E1\u3044\u3063\u3057\u3087\u3002</p>`}records(t="top"){for(let s of hr("#r-tabs button"))s.classList.toggle("on",s.dataset.tab===t);let e=st("#r-body");e.scrollTop=0;let i=(s,r,a)=>`<div class="ac ${s?"ok":""}"><i>${Ke.umb("#fff")}</i><p><b>${r}</b><small>${a}</small></p></div>`;if(t==="top"&&(e.innerHTML=nt.top10.length?nt.top10.map((s,r)=>`<div class="rk"><u>${r+1}</u><b>${se(s[0])}<i>\u70B9</i></b><small>${ri[s[1]].n}\u3000${ui[s[2]].n}<br>${ur(s[3])}\u3000${s[4]}</small></div>`).join(""):'<p class="em">\u307E\u3060\u3001\u89B3\u6E2C\u8A18\u9332\u304C\u3042\u308A\u307E\u305B\u3093\u3002</p>'),t==="rank"){let s=$n(nt.total);e.innerHTML=Tn.map((r,a)=>i(a<=s,a<=s+1?r[1]:"\uFF1F\uFF1F\uFF1F",`\u7D2F\u8A08 ${se(r[0])}\u70B9`+Object.values(ri).filter(o=>o.rank===a&&a).map(o=>`\u3000\u300C${o.n}\u300D\u306B\u96E8\u304C\u964D\u308B`).join(""))).reverse().join("")}t==="ach"&&(e.innerHTML=Rl.map(([s,r,a])=>i(nt.ach[s],r,a)).join("")),t==="log"&&(e.innerHTML=`<div class="tb">${[["\u7D2F\u8A08\u306E\u5F97\u70B9",se(nt.total)+"\u70B9"],["1\u56DE\u306E\u6700\u9AD8",se(nt.best)+"\u70B9"],["\u5916\u306B\u51FA\u305F\u56DE\u6570",se(nt.plays)+"\u56DE"],["\u3044\u3061\u3070\u3093\u9577\u3044\u96E8",ur(nt.bestT)],["\u898B\u305F\u6674\u308C\u9593",se(nt.waves)+"\u56DE"],["\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3057\u305F",se(nt.near)+"\u56DE"],["\u5098\u304B\u3089\u98DB\u3070\u3057\u305F",se(nt.fling)+"\u4EBA"],["\u3072\u3068\u632F\u308A\u306E\u6700\u9AD8",se(nt.bestFling)+"\u4EBA"],["\u58C1\u306B\u8A98\u3044\u3053\u3093\u3060",se(nt.crash)+"\u4EBA"],["\u307E\u3044\u305F\u8FFD\u3063\u624B",se(nt.lost)+"\u4EBA"],["\u3044\u3063\u3057\u3087\u306B\u5165\u3063\u305F\u6700\u9AD8",se(nt.bestIn)+"\u4EBA"],["\u6050\u7ADC\u3092\u304B\u308F\u3057\u305F",se(nt.dino)+"\u56DE"],["\u6700\u9AD8\u9023\u7D9A",se(nt.bestCombo)],["\u96C6\u3081\u305F\u3057\u305A\u304F",se(nt.got)]].map(([s,r])=>`<p><span>${s}</span><b>${r}</b></p>`).join("")}</div>`)}settings(){let t=nt.set;for(let e of["music","sfx","voice"])st("#v-"+e).value=t[e];st("#o-reduce").classList.toggle("on",t.reduce),st("#o-haptic").classList.toggle("on",t.haptic);for(let e of hr("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}count(t,e,i){let s=0,r=a=>{s||=a;let o=Ut((a-s)/i,0,1);t.textContent=se(e*(1-(1-o)**3)),o<1&&document.body.dataset.scr==="result"?requestAnimationFrame(r):t.textContent=se(e)};requestAnimationFrame(r)}result(t){let[e,i]=Ah(t.score),s=t.s;st("#k-w").innerHTML=Ke.weather(t.weather),st("#k-place").textContent=`${ri[t.area].n}\u3000${rn[t.weather].n}`,st("#k-date").textContent=t.date+(t.daily?`\u3000${t.daily.rule[1]}`:""),cr(st("#k-why"),t.why),st("#k-list").innerHTML=[["\u5916\u306B\u3044\u305F\u6642\u9593",ur(t.t)],["\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3057",`${s.near}\u56DE`],["\u98DB\u3070\u3057\u305F\u4EBA",`${s.fling}\u4EBA`],["\u58C1\u306B\u8A98\u3044\u3053\u307F",`${s.crash}\u4EBA`],["\u6700\u9AD8\u9023\u7D9A",s.maxCombo],["\u96C6\u3081\u305F\u3057\u305A\u304F",`${s.drops+t.bonus}`]].map(([a,o],l)=>`<p style="--i:${l}"><span>${a}</span><b>${o}</b></p>`).join(""),st("#k-grade").textContent=e,cr(st("#k-gt"),i),st("#k-best").textContent=t.rec?"\u89B3\u6E2C\u53F2\u4E0A \u6700\u9AD8":`\u6700\u9AD8 ${se(t.daily?nt.daily[t.daily.key]:nt.best)}\u70B9`;let r=st("#card");r.classList.toggle("rec",!!t.rec),this.count(st("#k-score"),t.score,900),this.rankBar(st("#k-rank")),r.classList.remove("in"),r.offsetWidth,r.classList.add("in")}promote(t,e){st("#pr-n").textContent=Tn[t][1],st("#pr-u").innerHTML=e.map(i=>`<p><small>${i[0]}</small>${i[1]}</p>`).join(""),st("#prom").classList.add("on")}};async function pd(n,t){let s=document.createElement("canvas");s.width=1080,s.height=1440;let r=s.getContext("2d"),a=(u,c,f,d,g,v="left",p,m,y=0)=>{r.font=d,r.textAlign=v,r.lineJoin="round",m&&(r.strokeStyle=m,r.lineWidth=y,r.strokeText(u,c,f,p)),r.fillStyle=g,r.fillText(u,c,f,p)};if(r.fillStyle="#0a2a5e",r.fillRect(0,0,1080,1440),t){let d=t.width/t.height,g=t.width,v=t.height,p=0,m=0;d>1.2?(g=v*1.2,p=(t.width-g)/2):(v=g/1.2,m=Ut(t.height*.5-v/2,0,t.height-v)),r.drawImage(t,p,m,g,v,0,120,1080,900)}r.fillStyle="#0a2a5e",r.fillRect(0,0,1080,132),r.fillStyle="#ffd21a",r.fillRect(0,132,1080,8),a("\u4FFA\u306E\u5098\u306B\u5165\u308B\u306A",40,98,"900 82px MRound","#fff","left",640),a(`${ri[n.area].n}\u3000${rn[n.weather].n}`,1040,92,"900 42px MRound","#8fd0ff","right",350);let o=(u,c,f,d,g,v)=>{r.fillStyle=v,r.beginPath(),r.roundRect?r.roundRect(u,c,f,d,g):r.rect(u,c,f,d),r.fill()};o(0,946,1080,96,0,n.over?"#8a1fc0":"#d81e2c"),o(28,962,196,64,10,"#fff"),a("\u901F\u3000\u5831",126,1012,"900 46px MRound",n.over?"#8a1fc0":"#d81e2c","center"),a(n.why,250,1012,"900 46px MRound","#fff","left",800),a("\u305F\u3060\u3044\u307E\u306E\u5F97\u70B9",44,1108,"900 38px MRound","#8fd0ff"),a(se(n.score),40,1252,"900 158px MRound","#ffe14a","left",860),a("\u70B9",Math.min(920,60+r.measureText(se(n.score)).width),1248,"900 62px MRound","#ffe14a");let l=n.s;a(`${ur(n.t)}\u3000\u98DB\u3070\u3057\u305F\u4EBA ${l.fling}\u3000\u30AE\u30EA\u30AE\u30EA ${l.near}`,44,1326,"900 44px MRound","#fff","left",990),a(`${Tn[$n(nt.total)][1]}\u3000\uFF0F\u3000${ui[n.umb].n}`,44,1394,"700 38px MRound","#8fd0ff","left",760);let[h]=Ah(n.score);return o(850,1064,190,84,42,"#fff"),a(h,945,1124,"900 46px MRound","#0a2a5e","center",170),s}var ws=new URLSearchParams(location.search),_d=ws.has("debug"),Yt=new ql("./"),Mt,Bt="gate",Nt=null,md=0,pr=0,fa=0,Ss=null,va=null,Vi=null,be=0,_a=0,Jn=0,kh=null,hn=0,Gh=1,dr="title",jn=0,Ms=0,di=nt.umbNow,Iv=0,da=0,Zl=0,Gi=null,Hh=6,Lv="",Yl=0,zh=0,Ce=n=>{if(nt.set.haptic)try{navigator.vibrate?.(n)}catch{}},Pt=(n,t)=>Yt.play(n,t),le=(n,t)=>Yt.say(n,t);Yt.onSay=(n,t)=>It.cap(n,t);var It=new $l({act:(n,t)=>pi(n,t),down:n=>{Yt.init(),n.dataset.snd!=="none"&&(Pt(n.dataset.snd||"ui",{gain:.7}),Ce(8))}});nt.autoDay!==new Date().toDateString()&&(delete nt.autoK,delete nt.autoQ);var Dv,Nv=n=>{ws.has("q")||(Dv||=new ba({save:nt,persist:Hi,post:Mt.post,apply:(t,e)=>{Mt.pr=t,Mt.setQ(e?1:nt.set.q==="auto"?2:+nt.set.q,1)}})).set(n)};function Kl(){let n=nt.set;Yt.setVol({music:n.music/100,sfx:n.sfx/100,voice:n.voice/100}),Mt.reduce=n.reduce,document.body.classList.toggle("reduce",n.reduce),ws.has("q")?Mt.q!==+ws.get("q")&&Mt.setQ(+ws.get("q"),1):Nv(n.q)}var mr="";function gr(n,t={}){if(!n||mr===n&&Yt.song===n&&Yt.cur||(mr=n,!Yt.ready))return;let e=()=>{if(mr!==n)return;let i=t.now||!Yt.cur?void 0:Yt.nextBar(.04,t.every??.5);Yt.playSong(n,"A",{delay:.04,xfade:.06,at:i,...t})};Yt.hasSong(n)?e():Yt.loadMusic(n).then(e).catch(()=>{})}var Jl=0,ga=()=>"p"+Math.min(3,Nt.wave+1)+(Jl&1&&Nt.wave<2?"b":""),yd=()=>Jl&2?"dinob":"dino";function Uv(){let n=Nt;gr(n.raining?n.C.some(t=>t.k==="kyoryu")?yd():ga():"clear")}async function Fv(n){for(let t of n)await Yt.loadMusic(t).catch(()=>{})}function pa(n){if(n)return{seed:n.seed,area:n.area,weather:n.weather,rule:n.rule[3]};let t=$n(nt.total),e=sa.filter(r=>ri[r].rank<=t),i=(r,a)=>{let o=r.filter(l=>l!==a);return(o.length?o:r)[Math.random()*(o.length||r.length)|0]},s=e.filter(r=>!nt.areas[r]);return{seed:Math.random()*1e9|0,area:s.length?s[0]:i(e,nt.lastA),weather:nt.plays<1?"yudachi":i(Al,nt.lastW)}}async function Md(n){Mt.ar!==n&&await Mt.area(n)}var bd=[],Ov=[["kaisha",-2.3,-1.5],["oba",2.4,-1.3],["kaisha",-1.2,-2.5],["kasao",1.3,-2.6],["riku",3.6,.2],["bucho",-3.7,.1],["sumo",.2,-3.7],["ol",-2.6,1.5],["kaisha",2.7,1.6],["inu",-1.5,2.1],["ol",3.1,-2.7],["kaisha",-3.4,-2.6],["oba",-4.6,1.7],["kaisha",4.7,1.9]];function Sd(n){Nt=new ua({...n,umb:nt.umbNow,tut:!0}),bd=Ov.map(([t,e,i],s)=>{let r=Math.atan2(-e,-i),a=t==="inu"?5:3.3;return{k:Wn[t]?t:"kaisha",m:t,id:s*3+1,st:"run",fly:0,x:Nt.p.x+e,z:Nt.p.z+i,vx:Math.sin(r)*a,vz:Math.cos(r)*a,h:r,ph:s*.37,sc:1,age:1,tint:s*.23%1,r:t==="sumo"?.62:.3,tired:1}}),Mt.stage="title",Mt.showU=!0,Mt.start(Nt),pr=0}async function jl(){Bt="title",document.body.classList.remove("live"),It.hint(null),It.title(),It.screen("title"),gr("title",{now:1}),Yt.stopLoops(),Gi||(Gi=pa()),await Md(Gi.area),Bt==="title"&&Sd(Gi)}var Bh=0;async function In(n=null,t=!1){if(Bh)return;Bh=1,Yt.init(),navigator.wakeLock&&!kh&&navigator.wakeLock.request("screen").then(i=>{kh=i,i.addEventListener("release",()=>kh=null)}).catch(()=>{}),Ss=n,be=t||nt.tut<1?1:0;let e=n?pa(n):Gi||pa();if(Gi=null,Mt.ar!==e.area){let i=setTimeout(()=>st("#ldg").classList.add("on"),250);try{await Md(e.area)}finally{clearTimeout(i),st("#ldg").classList.remove("on")}}if(Bh=0,_a=Jn=0,Nt=new ua({...e,umb:nt.umbNow,lv:nt.lv,tut:!!be}),Nt.p.h=0,Mt.stage="play",Mt.showU=!0,Mt.start(Nt),n||(nt.lastA=e.area,nt.lastW=e.weather,nt.areas[e.area]=1),Bt="play",fa=0,pr=0,It.last={},va=null,Ms=0,Vi=null,Gh=1,hn=0,Iv=0,he=null,da=0,Hh=5,document.body.classList.add("live"),document.body.classList.toggle("prac",!!be),It.screen("play"),st("#telop").classList.remove("on"),st("#fc").classList.remove("on"),Yt.muffle(!1),Jl=Math.random()*4|0,gr(ga(),{now:1}),Yt.ready){let i=[ga(),yd(),"clear","result","p2"+(Jl&1?"b":""),"record"];Yt.trim(["title",...i]),Fv(i)}be||(Pt("open",{gain:1}),It.forecast(Nt,n),le(Nt.wk==="tenki"?"w_tenki":"w_open",{delay:.5}));for(let i of["fc","telop"]);!n&&!be&&(Gi=pa(),Mt.town.load(Gi.area).catch(()=>{}))}var he=null,xr=st("#s-play"),xa=st("#stk"),wd=n=>{xa.style.transform=`translate3d(${he.x0}px,${he.y0}px,0)`;let t=n.clientX-he.x0,e=n.clientY-he.y0,i=Math.hypot(t,e),s=Math.min(1,44/(i||1));xa.firstElementChild.style.transform=`translate(${t*s}px,${e*s}px)`};xr.addEventListener("pointerdown",n=>{if(!(Bt!=="play"||he&&!n.isPrimary)){he={id:n.pointerId,x0:n.clientX,y0:n.clientY,h:[[n.timeStamp,n.clientX,n.clientY]],fl:0};try{xr.setPointerCapture(n.pointerId)}catch{}xa.classList.add("on"),wd(n)}});xr.addEventListener("pointermove",n=>{if(!he||n.pointerId!==he.id)return;let t=n.getCoalescedEvents?.()||[n];for(let u of t.length?t:[n])he.h.push([u.timeStamp,u.clientX,u.clientY]);for(;he.h.length>2&&n.timeStamp-he.h[0][0]>110;)he.h.shift();let e=n.clientX-he.x0,i=n.clientY-he.y0,s=Math.hypot(e,i);if(s>58){let u=(s-58)/s;he.x0+=e*u,he.y0+=i*u}s>9&&Nt&&(Nt.dir.x=e/s,Nt.dir.z=i/s,Nt.dir.k=Ut((s-6)/22,.3,1)),wd(n);let r=he.h[0],a=n.timeStamp-r[0],o=n.clientX-r[1],l=n.clientY-r[2],h=Math.hypot(o,l);a>18&&h>34&&h/a>1.05&&n.timeStamp-he.fl>420&&Nt?.dash(o,l)&&(he.fl=n.timeStamp,he.h=[[n.timeStamp,n.clientX,n.clientY]])});var Wh=n=>{if(!he||n.pointerId!==he.id)return;let t=he.h[0],e=n.timeStamp-t[0],i=n.clientX-t[1],s=n.clientY-t[2],r=Math.hypot(i,s);n.type==="pointerup"&&r>26&&e<220&&r/Math.max(e,8)>.8&&n.timeStamp-he.fl>300&&Nt?.dash(i,s),he=null,xa.classList.remove("on"),Nt&&(Nt.dir.k=0)};xr.addEventListener("pointerup",Wh);xr.addEventListener("pointercancel",Wh);xr.addEventListener("lostpointercapture",n=>{he&&n.pointerId===he.id&&Wh(n)});for(let n of["touchmove","gesturestart","dblclick","contextmenu","selectstart"])document.addEventListener(n,t=>{t.target.closest?.(".sc,input,#sharev img")||t.preventDefault()},{passive:!1});var cn={},Td=()=>{if(!Nt||he)return;let n=(cn.ArrowRight||cn.d?1:0)-(cn.ArrowLeft||cn.a?1:0),t=(cn.ArrowDown||cn.s?1:0)-(cn.ArrowUp||cn.w?1:0),e=Math.hypot(n,t);Nt.dir=e?{x:n/e,z:t/e,k:1}:{...Nt.dir,k:0}};addEventListener("keydown",n=>{n.repeat||(cn[n.key]=1,Bt==="play"&&(Td(),n.key===" "&&Nt.dash(Nt.dir.x,Nt.dir.z),n.key==="1"&&pi("p0"),n.key==="2"&&pi("p1")),n.key==="Escape"||n.key==="p"?Bt==="play"?pi("pause"):Bt==="pause"&&pi("resume"):n.key==="Enter"&&(Bt==="title"?(Yt.init(),In()):Bt==="result"&&pi("retry")))});addEventListener("keyup",n=>{cn[n.key]=0,Bt==="play"&&Td()});var Xe=n=>Ut((n-Mt.look.x)/7,-1,1)*.7,bs=(n,t)=>Ut(1-Math.hypot(n-Nt.p.x,t-Nt.p.z)/13,0,1),fr=(n,t,e=1.6)=>Mt.px(n,e,t),Ql={kaisha:"c_kaisha",oba:"c_oba",riku:"c_riku",sumo:"c_sumo",kasao:"c_kasao",chari:"c_chari"};function Ed(n){let t=Nt,e=t.p,i=Mt.fx;switch(n.t){case"pt":{let[s,r]=fr(n.x,n.z);n.k==="fling"?It.pop("+"+se(n.v),n.n>1?`${n.n}\u4EBA\u76EE`:"","fl"+(n.n>=5?" big":""),s,r-14):n.k==="dinoMiss"?It.pop("+"+se(n.v),"\u7D19\u4E00\u91CD","big",s,r,1200):n.k==="crash"?It.pop("+"+se(n.v),"\u6FC0\u7A81","wl",s,r):n.k==="near"?It.pop("+"+se(n.v),n.g>1?"\u7D19\u4E00\u91CD":"",n.g>1?"g2":"",s,r-10,620):It.pop("+"+se(n.v),n.k==="skittle"?"\u307E\u304D\u305E\u3048":"","",s,r);break}case"near":Pt(n.g>1?"near2":"near1",{gain:.55+.3*(n.g>1),pan:Xe(n.c.x),rate:1+Math.min(.35,t.combo*.008),gap:.05}),t.combo>1&&Yt.note("plink",Math.min(14,t.combo-2),{gain:.3,pan:Xe(n.c.x),echo:.15}),n.g>1&&(Ce(10),Mt.reduce||(hn=Math.max(hn,.035)),le("h_near",{chance:.1,gap:7})),i.spray(n.c.x,.5,n.c.z,4,2,{});break;case"enter":nt.met[n.c.k]=(nt.met[n.c.k]||0)+1,Pt("enter",{gain:.9,pan:Xe(n.c.x)}),Ce(22);{let[s,r]=fr(e.x,e.z,2.6);It.pop({inu:"\u72AC\u304C\u3001\u5165\u3063\u305F",sumo:"\u529B\u58EB\u304C\u3001\u5165\u3063\u305F",kasao:"\u5098\u3082\u3061\u304C\u3001\u5165\u3063\u305F"}[n.c.k]||"\u5165\u3089\u308C\u305F","","bad",s,r-28,700)}!n.c.said&&Ql[n.c.k]&&le(Ql[n.c.k]+"_in",{chance:.45,gap:3.5,pan:Xe(n.c.x)}),n.c.k==="inu"&&Pt("bark",{gain:.6}),Math.random()<.2&&le("h_enter",{gap:6,delay:.2}),be&&Wv();break;case"fling":{let s=n.c;Pt("fling",{gain:.75,pan:Xe(s.x),gap:.035,rate:1+Math.min(.3,n.n*.03)}),(n.n===3||n.n===6||n.n===10)&&(Pt("combo",{gain:.6+n.n*.03,hall:.2}),Mt.shake(.3+n.n*.03),hn=Math.max(hn,Mt.reduce?0:.05)),i.spray(s.x,1.2,s.z,7,4,{vx:s.vx*.3,vz:s.vz*.3}),Mt.ring(e.x,e.z,t.R*1.9,.3,[.8,.95,1.2],2,.7),Ce(12),n.n===1&&(Lv=n.why,le("h_turn",{chance:.35,gap:5})),le("c_ah",{chance:.3,gap:1.6,pan:Xe(s.x)}),n.n>Ms&&(Ms=n.n,n.n>2&&(jn=2)),be&&Xv();break}case"land":Pt("land",{gain:.7*bs(n.x,n.z)+.1,pan:Xe(n.x),gap:.04}),i.spray(n.x,.1,n.z,9,3,{up:3}),i.add(1,n.x,.25,n.z,.42,{life:.3}),Mt.ring(n.x,n.z,.9,.35,[.7,.85,1.1],2,.6);break;case"crash":{let s=bs(n.c.x,n.c.z);if(s<=0)break;Pt(n.c.k==="chari"?"crashBike":"crash",{gain:.35+.65*s,pan:Xe(n.c.x),gap:.05}),i.add(4,n.c.x,1,n.c.z,.55,{life:.2,col:[2.6,1.9,.5],grow:.6});for(let r=0;r<4;r++)i.add(2,n.c.x,.4,n.c.z,.22,{vx:(Math.random()-.5)*3,vz:(Math.random()-.5)*3,vy:1,life:.5,a:.45,grow:1,col:[.6,.66,.75]});s>.4&&(Mt.shake(.22),Ce(10)),le("h_crash",{chance:.12*s,gap:8});break}case"slip":{let s=bs(n.c.x,n.c.z);s>0&&(Pt("slip",{gain:.3+.5*s,pan:Xe(n.c.x),gap:.08}),i.spray(n.c.x,.1,n.c.z,10,3,{up:3.4}));break}case"clash":Pt("clash",{gain:1,pan:Xe(n.c.x)}),Mt.shake(.5),Ce([20,20,40]),i.add(4,(n.c.x+e.x)/2,1.8,(n.c.z+e.z)/2,.8,{life:.2,col:[2.6,2.3,1.2],grow:.5});{let[s,r]=fr(e.x,e.z,2.6);It.pop("\u5098\u304C\u3001\u3076\u3064\u304B\u3063\u305F","\u6301\u3063\u3066\u308B\u3088\u306D\uFF1F","bad",s,r-26,1e3)}le("h_kasa",{chance:.6,gap:6,delay:.15});break;case"ram":Pt("ram",{gain:1}),Mt.shake(.7),Ce([40,20,50]);break;case"bell":{let s=bs(n.c.x,n.c.z);Pt("bell",{gain:.45+.5*s,pan:Xe(n.c.x),gap:.12});break}case"sprint":{bs(n.c.x,n.c.z)>.3&&le("c_oba",{chance:.22,gap:5,pan:Xe(n.c.x)});break}case"shakeDog":Pt("shakeDog",{gain:.9}),i.spray(n.x,.9,n.z,26,3.4,{up:3});break;case"dash":Pt("dash",{gain:.9}),Ce(9),Mt.punch=1;for(let s=0;s<8;s++)i.add(2,n.x,.3+Math.random()*.8,n.z,.22,{vx:-e.dx*3+(Math.random()-.5)*2,vz:-e.dz*3+(Math.random()-.5)*2,life:.35,a:.5,grow:1.2,col:[.75,.85,1]});i.spray(n.x,.1,n.z,12,3,{vx:-e.dx*3,vz:-e.dz*3}),be&&Gv();break;case"bump":Pt("bump",{gain:.5,gap:.3});break;case"splash":Pt("splash",{gain:.5+Math.min(.4,n.s*.06),gap:.2}),i.add(1,n.x,.3,n.z,.5,{life:.3}),i.spray(n.x,.1,n.z,12,3);break;case"drop":Zl>0?da++:da=0,Zl=1,Yt.note("plink",Math.min(12,da),{gain:.55,echo:.12});break;case"item":Pt("item",{gain:.45});break;case"got":{Pt("got",{gain:.95,hall:.1}),Ce(14);let[s,r]=fr(n.x,n.z);It.pop(Xn[n.k].n,"","g2",s,r-24,1e3),Mt.ring(n.x,n.z,1.6,.4,[.4,.8,1.4]);break}case"repair":{Pt("repair",{gain:1}),Ce([10,30,14]);let[s,r]=fr(e.x,e.z,2.6);It.pop("\u5098\u304C\u3001\u76F4\u3063\u305F","","g2",s,r-24,1e3),Mt.ring(e.x,e.z,2,.5,[.4,1.3,1.1]),le("h_fix",{chance:.4,gap:9});break}case"power":kv(n);break;case"pwEnd":n.k==="giant"&&Pt("giantEnd",{gain:.8});break;case"decoyEnd":Pt("pop",{gain:.8,pan:Xe(n.o.x)}),i.spray(n.o.x,1.3,n.o.z,14,4),n.o.k==="fake"&&n.o.L>1&&(Pt("land",{gain:1}),Mt.ring(n.o.x,n.o.z,3,.4));break;case"comboEnd":n.n>=10&&Pt("comboEnd",{gain:.5});break;case"lose":It.toast("\u307E\u3044\u305F\u8FFD\u3063\u624B",`${n.n}\u4EBA`),Pt("unlock",{gain:.4});break;case"wave":n.n&&Bt==="play"&&(It.telop(1,"\u6CE8\u610F\u5831","\u5927\u96E8\u6CE8\u610F\u5831","\u307E\u305F\u3001\u964D\u3063\u3066\u304D\u307E\u3057\u305F",2400),Pt("warn1",{gain:.8}),le("w_again",{prio:2,delay:.7}),Yt.loadMusic(ga()).catch(()=>{}));break;case"event":{let s=sr[n.k];It.telop(2,"\u8B66\u5831",s.n+"\u8B66\u5831",s.s,2600),Pt("warn2",{gain:.9}),le("w_"+n.k,{prio:2,delay:.8}),Ce([30,40,30]);break}case"gust":It.telop(1,"\u6CE8\u610F\u5831","\u7A81\u98A8\u6CE8\u610F\u5831","\u5098\u304C\u3001\u6301\u3063\u3066\u3044\u304B\u308C\u307E\u3059",1500),Pt("gust",{gain:.9});break;case"bolt":zv(n.x,n.z,.8);break;case"dino":if(n.again){Pt("roar",{gain:.8});break}It.telop(3,"\u7279\u5225 \u8B66\u5831","\u6050\u7ADC\u7279\u5225\u8B66\u5831",t.dinoN>1?"\u4E8C\u982D\u76EE\u3067\u3059":"\u305F\u3060\u3061\u306B\u3001\u5098\u3092\u6301\u3063\u3066\u9003\u3052\u3066\u304F\u3060\u3055\u3044",3400),Pt("warn3",{gain:1}),Pt("roar",{gain:1,hall:.4,when:Yt.now(1)}),setTimeout(()=>{Bt==="play"&&(Mt.shake(1.1),Ce([100,40,160]))},1e3),le("w_dino",{prio:3,delay:1.6}),setTimeout(()=>Bt==="play"&&le("h_dino",{prio:2}),5200),jn=60,Ms=99;break;case"stomp":{let s=Ut(1-n.d/20,0,1);Pt("stomp",{gain:.25+.75*s,pan:Xe(n.x)}),Mt.shake(.15+.5*s*s),s>.5&&Ce(14),Mt.ring(n.x,n.z,1.9,.45,[.75,.85,1]),i.spray(n.x,.1,n.z,14,4,{up:3.5,s:.07});break}case"biteAim":Pt("biteAim",{gain:.9,pan:Xe(n.x)}),Ce([20,60,20,60,20]);break;case"bite":Pt("bite",{gain:1,pan:Xe(n.x)}),Mt.shake(n.hit?1.3:.8),Mt.ring(n.x,n.z,2.2,.9,[.02,.03,.05],3,.9),Mt.ring(n.x,n.z,3,.4),i.spray(n.x,.2,n.z,34,6,{up:5,s:.08});for(let s=0;s<6;s++)i.add(2,n.x,.4,n.z,.4,{vx:(Math.random()-.5)*6,vz:(Math.random()-.5)*6,life:.6,a:.5,grow:1.5});if(Ce(n.hit?[160,30,80]:60),n.hit){Mt.flash(.5),hn=.1;let[s,r]=fr(e.x,e.z,2.6);It.pop("\u304B\u3058\u3089\u308C\u305F","\u5098\u304C","bad",s,r-26,1200),le("h_bite",{prio:2,delay:.2})}else le("h_miss",{chance:.5,gap:4}),jn=3;break;case"over":Pt("over",{gain:1}),It.telop(2,"\u8B66\u5831","\u5B9A\u54E1\u30AA\u30FC\u30D0\u30FC","\u30B8\u30B0\u30B6\u30B0\u306B\u8D70\u3063\u3066\u3001\u632F\u308A\u843D\u3068\u305B",1700),le("h_over",{chance:.7,gap:4}),Ce([30,30,30,30,30]),t.inside>Ms&&(Ms=t.inside,jn=8);break;case"overEnd":Pt("safe",{gain:.7}),le("h_safe",{chance:.4,gap:6});break;case"low":It.telop(1,"\u6CE8\u610F\u5831","\u5098 \u7834\u640D\u6CE8\u610F\u5831","\u65B0\u3057\u3044\u5098\u3092\u3001\u3072\u308D\u3048",1900),Pt("warn1",{gain:.8}),le("h_low",{chance:.7,gap:8});break;case"sun":It.telop(0,"\u304A\u77E5\u3089\u305B","\u96E8\u304C\u3001\u3042\u304C\u308A\u307E\u3057\u305F",`+${se(n.v)}\u70B9\u3000\u307F\u3093\u306A\u3001\u5E30\u308A\u307E\u3059`,3400),Pt("sun",{gain:1,hall:.4}),le("w_sun",{prio:2,delay:.8}),le("h_sun",{delay:3.4,chance:.7}),Ce([20,60,20,60,60]);break;case"dead":Bv(n);break}}function kv(n){let t=Nt,e=t.p,i=Mt.fx;if(Ce([16,20,40]),n.k==="spin")Pt("spin",{gain:1}),le("h_spin",{chance:.6,gap:3}),Mt.ring(e.x,e.z,t.R*2.6,.5,[.6,.9,1.4]);else if(n.k==="giant")Pt("giant",{gain:1,hall:.3}),le("h_giant",{chance:.7}),Mt.shake(.6),Mt.flash(.25),Mt.ring(e.x,e.z,5,.6);else if(n.k==="thunder")Pt("thunder",{gain:1,hall:.5}),Mt.flash(1),Mt.shake(1),le("h_thunder",{chance:.6,delay:.5}),Mt.ring(e.x,e.z,9,.5,[1.2,1.3,1.8]),Mt.ring(e.x,e.z,2,1.2,[.02,.02,.04],3,.8);else if(n.k==="fake")Pt("fake",{gain:1}),le("h_fake",{chance:.6,delay:.2});else{Pt("dummy",{gain:1}),le("h_dummy",{chance:.6,delay:.2});for(let s=0;s<8;s++)i.add(2,e.x,.8,e.z,.4,{vx:(Math.random()-.5)*4,vz:(Math.random()-.5)*4,life:.5,grow:1,a:.7,col:[.9,.95,1]})}jn=5}function zv(n,t,e){Pt("bolt",{gain:e,pan:Xe(n),hall:.4}),Mt.flash(.9),Mt.shake(.5),Mt.ring(n,t,3,.4,[1.3,1.4,1.9]),Mt.ring(n,t,1.6,1.2,[.02,.02,.04],3,.9);for(let i=0;i<8;i++)Mt.fx.add(5,n+(Math.random()-.5)*.3,i*1,t,.55,{life:.22,col:[1.6,2,3.4],a:1});Ce(40)}function Bv(n){document.body.classList.remove("live"),Gh=.35,hn=Mt.reduce?0:.14,Yt.stopLoops(),mr="",Yt.tapeStop(.7),Pt("break",{gain:1,hall:.3}),Mt.shake(1.2),Mt.flash(.5),Ce([140,50,90]),le("h_dead",{prio:3,delay:.55}),It.telop(n.why==="over"?3:2,"\u901F\u5831",n.why==="over"?"\u5B9A\u54E1\u30AA\u30FC\u30D0\u30FC":"\u5098\u3001\u529B\u3064\u304D\u308B",n.why==="over"?`${Nt.inside}\u4EBA\u304C\u5165\u308A\u3001\u5098\u304C\u5D29\u58CA`:"\u9AA8\u304C\u3001\u3059\u3079\u3066\u6298\u308C\u307E\u3057\u305F",2600),(!va||Ms<3)&&(jn=6),Ad()}var Ad=()=>{he=null,xa.classList.remove("on"),Nt&&(Nt.dir.k=0)},Hv=n=>n.why==="over"?`${n.inside}\u4EBA\u304C\u5165\u308A\u3001\u5098\u304C\u5D29\u58CA`:n.C.some(t=>t.k==="kyoryu")?"\u6050\u7ADC\u306B\u3001\u5098\u3092\u304B\u3058\u3089\u308C\u308B":"\u5098\u306E\u9AA8\u3001\u3059\u3079\u3066\u6298\u308C\u308B";function Rd(){let n=nt,t=Nt,e=t.s,i=t.score,s=$n(n.total);if(be){be=0,nt.tut=1,Hi(),In(Ss);return}n.plays++,n.total+=i;for(let[d,g]of[["near","near"],["fling","fling"],["crash","crash"],["lost","lost"],["waves","waves"],["dino","dino"],["bikes","bikes"],["kasa","kasa"],["sumo","sumo"],["over","over"]])n[d]+=e[g]||0;t.why==="over"&&n.over--,n.bestCombo=Math.max(n.bestCombo,e.maxCombo),n.bestFling=Math.max(n.bestFling,e.maxFling),n.bestIn=Math.max(n.bestIn,e.maxIn),n.bestT=Math.max(n.bestT,t.t),n.bestWave=Math.max(n.bestWave,e.waves);for(let d in e.zk)n.zk[d]=(n.zk[d]||0)+e.zk[d];(t.C.some(d=>d.k==="kyoryu")||e.dino)&&(n.met.kyoryu=(n.met.kyoryu||0)+1);let r=Math.floor(i/4e3)+e.waves*20;n.drops+=e.drops+r,n.got+=e.drops+r;let a=!1;if(Ss){let d=Ss.key;a=n.daily[d]!==void 0&&i>n.daily[d],n.daily[d]=Math.max(n.daily[d]||0,i)}else a=n.best>0&&i>n.best;n.best=Math.max(n.best,i);let o=new Date;i>0&&(n.top10.push([i,t.area,t.uk,t.t,`${o.getMonth()+1}/${o.getDate()}`]),n.top10.sort((d,g)=>g[0]-d[0]),n.top10.length=Math.min(10,n.top10.length));let l=$n(n.total),h=[],u=[];for(let d=s+1;d<=l;d++)for(let g of sa)ri[g].rank===d&&h.push(["\u65B0\u3057\u3044\u8857\u306B\u3001\u96E8\u304C\u964D\u308A\u307E\u3059",ri[g].n]);for(let[d,g,,v]of Rl)!n.ach[d]&&v(n)&&(n.ach[d]=1,u.push(["\u5B9F\u7E3E",g]));Hi(),Vi={score:i,s:e,area:t.area,weather:t.wk,umb:t.uk,t:t.t,over:t.why==="over",why:Hv(t),rec:a,daily:Ss,bonus:r,date:`${o.getFullYear()}\u5E74${o.getMonth()+1}\u6708${o.getDate()}\u65E5 ${String(o.getHours()).padStart(2,"0")}:${String(o.getMinutes()).padStart(2,"0")}`,news:u,un:h,up:l>s?l:0},Bt="result",It.result(Vi),It.screen("result");let c=a||Vi.up?"record":"result";mr="",gr(c,{now:1,...c==="record"?{then:"result"}:{}}),Pt("card",{gain:.8}),setTimeout(()=>{Bt==="result"&&(Pt("stamp",{gain:.9}),a?(Pt("cheer",{gain:.8}),le("w_best",{prio:3,delay:.3})):le("w_end",{chance:.6,delay:.3}))},950);let f=1500;Vi.up&&(setTimeout(()=>{Bt==="result"&&(It.promote(Vi.up,Vi.un),Pt("sun",{gain:.8,hall:.4}),Ce([40,40,120]))},1700),f=2400),u.forEach((d,g)=>setTimeout(()=>{Bt==="result"&&(It.toast(...d),Pt("unlock",{gain:.7,hall:.3}))},f+g*900))}async function Vv(){let n=await pd(Vi,va),t=await new Promise(i=>n.toBlob(i,"image/jpeg",.92));pi.file=new File([t],"orenokasa.jpg",{type:"image/jpeg"}),pi.text=`${ur(Vi.t)}\u3001\u5098\u3092\u5B88\u3063\u305F\u3002${se(Vi.score)}\u70B9\u3000#\u4FFA\u306E\u5098\u306B\u5165\u308B\u306A`;let e=st("#sharev img");e.src.startsWith("blob:")&&URL.revokeObjectURL(e.src),e.src=URL.createObjectURL(t),await Promise.race([e.decode().catch(()=>{}),new Promise(i=>setTimeout(i,400))]),Bt==="result"&&st("#sharev").classList.add("on")}function gd(){let n=st("#c"),t=document.createElement("canvas"),e=Math.min(1,1080/n.width);t.width=n.width*e,t.height=n.height*e,t.getContext("2d").drawImage(n,0,0,t.width,t.height),va=t}var xd=[["\u6307\u3092\u52D5\u304B\u3057\u305F\u65B9\u3078\u3001\u8D70\u308B","drag"],["\u3059\u3070\u3084\u304F\u306F\u3058\u304F\u3068\u3001\u3088\u3051\u308B","flick"],["\u5165\u3089\u308C\u305F\u3089\u3001\u30B8\u30B0\u30B6\u30B0\u306B\u8D70\u3063\u3066\u632F\u308A\u843D\u3068\u3059","zig"],["\u5098\u3092\u3001\u3060\u308C\u306B\u3082\u6E21\u3059\u306A","no"]];function Cd(){be&&It.hint(xd[be-1][0],xd[be-1][1])}function Xh(){if(be++,Jn=0,_a=0,Pt("unlock",{gain:.6}),be===3)for(let n=0;n<2;n++){let t=n*2+1,e=Nt.spawn("kaisha",Nt.p.x+Math.sin(t)*5,Nt.p.z+Math.cos(t)*5);Nt.city.clear(e,.4)}Cd()}var Gv=()=>{be===2&&Jn>.4&&++_a>=2&&Xh()},Wv=()=>{},Xv=()=>{be===3&&++_a>=(Jn>9?1:2)&&Xh()};function qv(n){Jn+=n;let t=Nt;if(t.wt=0,t.dur=t.u.dur,(Jn<.05||be===1)&&Cd(),be===1&&t.dist>14&&Xh(),be===3&&!t.C.some(e=>e.st!=="bye")&&_a<2){let e=t.place(null,0,4,7);e&&t.spawn("kaisha",e[0],e[1])}if(be===3&&t.over>1&&(t.over=1),be===3&&Jn>7)for(let e of t.C)e.st==="in"&&t.p.lat>5&&(e.f+=n*.8);be===4&&Jn>1.7&&Pd()}function Pd(){nt.tut=1,Hi(),be=0,It.hint(null),In(Ss)}var Vh=n=>{di=wn[(wn.indexOf(di)+n+wn.length)%wn.length],Id()};function Id(){It.umbInfo(di),Mt.umb.set(di),Nt.uk=di,Nt.u=ui[di],Nt.dur=Nt.u.dur,Pt("open",{gain:.7}),Mt.umb.vx+=3,Mt.spinV=9}function vd(n){return nt.drops<n?(Pt("no",{gain:.7}),Ce([20,30,20]),!1):(nt.drops-=n,Hi(),Pt("repair",{gain:1}),Ce([20,30,40]),!0)}function pi(n,t){if(n==="p0"||n==="p1")Bt==="play"&&Nt.use(+n[1]);else if(n==="start")In();else if(n==="retry")In(Ss);else if(n==="home")Yt.muffle(!1),jl();else if(n==="skip")Pd();else if(n==="again")nt.tut=0,dr="title",Yt.muffle(!1),In(null,!0);else if(n==="umbs")Bt="umbs",di=nt.umbNow,It.screen("umbs"),Id();else if(n==="prev")Vh(-1);else if(n==="next")Vh(1);else if(n==="pick")nt.umb[di]?(nt.umbNow=di,Hi(),pi("home")):vd(ui[di].cost)&&(nt.umb[di]=1,nt.umbNow=di,Hi(),Mt.flash(.3),It.umbInfo(di),It.toast("\u65B0\u3057\u3044\u5098",ui[di].n));else if(n==="powers")Bt="powers",It.powers(),It.screen("powers");else if(n==="up"){let e=t.dataset.k;if(!e)return;let i=nt.lv[e]||0;i<2&&vd(ra[i+1])&&(nt.lv[e]=i+1,Hi(),It.powers(),It.toast(Xn[e].n,Xn[e].up[i+1]))}else if(n==="zukan")Bt="zukan",It.zukan(),It.screen("zukan");else if(n==="daily")Bt="daily",It.daily(),It.screen("daily");else if(n==="dstart")In(rr());else if(n==="records")Bt="records",It.records(),It.screen("records");else if(n==="tab")It.records(t.dataset.tab);else if(n==="settings")dr=Bt==="pause"||dr==="pause"&&Bt==="credits"?"pause":"title",Bt="settings",It.settings(),It.screen("settings");else if(n==="sback")dr==="pause"?(Bt="pause",dr="title",It.screen("pause")):jl();else if(n==="credits")Bt="credits",It.screen("credits");else if(n==="reduce")nt.set.reduce=!nt.set.reduce;else if(n==="haptic")nt.set.haptic=!nt.set.haptic,Ce(30);else if(n==="q")nt.set.q=t.dataset.q;else if(n==="wipe")confirm("\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3057\u307E\u3059\u304B\uFF1F")&&hd();else if(n==="pause")Bt==="play"&&!Nt.dead&&(Bt="pause",Ad(),It.screen("pause"),Yt.muffle(!0),Yt.stopLoops());else if(n==="resume")Bt="play",Yt.muffle(!1),It.screen("play"),pr=0;else if(n==="prclose")st("#prom").classList.remove("on");else if(n==="share")Vv();else if(n==="shclose")st("#sharev").classList.remove("on");else if(n==="shgo")if(navigator.canShare?.({files:[pi.file]}))navigator.share({files:[pi.file],text:pi.text}).catch(()=>{});else{let e=document.createElement("a");e.href=st("#sharev img").src,e.download="orenokasa.jpg",e.click()}["reduce","haptic","q"].includes(n)&&(Hi(),Kl(),It.settings()),["retry","start","dstart","home"].includes(n)&&st("#prom").classList.remove("on")}for(let n of["music","sfx","voice"]){let t=st("#v-"+n);t.addEventListener("input",()=>{nt.set[n]=+t.value,Kl()}),t.addEventListener("change",()=>{Hi(),n==="sfx"&&Pt("fling"),n==="voice"&&le("h_near",{prio:9})})}{let n=null,t=st("#s-umbs");t.addEventListener("pointerdown",e=>n=e.clientX),t.addEventListener("pointerup",e=>{if(n===null)return;let i=e.clientX-n;n=null,Math.abs(i)>40?Vh(i>0?-1:1):(Mt.spinV=26,Pt("spin",{gain:.5}))})}function $v(n){let t=Nt,e=t.p,i=Mt.rain;if(Yt.loop("rain",.42*i,.96+.05*t.u.r),Yt.loop("storm",.5*i*(.6+.4*Mt.wx.night)),Bt!=="play"){Yt.loop("mob",0),Yt.loop("creak",0),Yt.loop("wind",0),Yt.loop("whirl",0);return}let s=0,r=0;for(let a of t.C)if(a.st==="run"||a.st==="line"){let o=bs(a.x,a.z);s+=o,r+=Xe(a.x)*o}Yl=De(Yl,s,4,n),Yt.loop("mob",Ut(Yl/9,0,1)**.7*.75,.95+Ut(Yl/60,0,.15),Ut(r/(s||1),-.6,.6)),Yt.loop("creak",Ut((t.load-1)/t.capN,0,1.2)*.55+(t.over>0?.4:0),.9+.25*Ut(t.load/t.capN,0,1.6)),Yt.loop("wind",t.gust?Math.sin(t.gust.t/t.gust.len*Math.PI)*.8:0),Yt.loop("whirl",t.pw.spin>0?.8:0,1.1),e.sp>1.5&&(zh+=n*e.sp*.62,zh>1&&(zh-=1,Pt("step",{gain:.22+(t.pw.giant>0?.5:0),rate:t.pw.giant>0?.6:1})))}function Yv(){let n=Nt,t=[],e=innerWidth,i=innerHeight;for(let s of n.C){let r=s.k==="kyoryu";if(!r&&!(s.k==="chari"&&(s.st==="aim"&&s.w>0||s.st==="line")))continue;let[a,o,l]=Mt.px(s.x,r?3:1,s.z);if(l&&a>10&&a<e-10&&o>60&&o<i-10)continue;let h=e/2,u=i/2,c=a-h,f=o-u,d=Math.min((e/2-34)/Math.abs(c||1),(i/2-(f<0?150:130))/Math.abs(f||1));t.push({k:s.k,x:h+c*d,y:u+f*d,a:Math.atan2(c,-f),o:r?0:1})}It.arrows(t.sort((s,r)=>s.o-r.o))}function ma(n){requestAnimationFrame(ma);let t=Ut((n-md)/1e3||0,0,.1);if(md=n,document.hidden||!Mt?.ar||!Nt||(ma.fix&&(t=ma.fix),Bt==="pause"||dr==="pause"&&(Bt==="settings"||Bt==="credits")))return;let e=Nt,i=t*(e.dead?Gh:1);hn>0&&(hn-=t,i=t*.08),pr+=i;let s=Math.floor(pr/ys);for(pr-=s*ys,s>7&&(s=7);s-- >0;)if(Bt==="play"){e.step(ys);let r=e.out.splice(0);for(let a of r){if(a.t==="end"){Rd();break}Ed(a)}if(Bt!=="play"||Nt!==e)break}else Bt!=="result"?(e.dir.k=0,e.wt=0,e.dur=e.u.dur,e.C=[],e.items.length=0,e.step(ys),e.out.length=0,e.C=Bt==="umbs"?[]:bd):(e.t+=ys,e.crowd(ys),e.out.length=0);if(Nt===e&&(Zl-=t,Zl<=0&&(da=0),Mt.titleY=Bt==="title"?.13+Math.max(0,2.16-innerHeight/innerWidth)*.28:Bt==="umbs"?.1:0,Mt.zoom=Bt==="umbs"?.95:.72,Mt.frame(e,i,t),jn>0&&--jn===0&&gd(),Bt==="result"&&!va&&gd(),$v(t),Bt==="play")){fa=e.score-fa<20?e.score:De(fa,e.score,14,t);let r=Mt.px(e.p.x,2.55*(1+Mt.pg*1.3),e.p.z);if(It.tick(e,fa,r),Yv(),!e.dead){if(Uv(),be)qv(i);else if((Hh-=t)<0){Hh=4+Math.random()*5;let a=e.C.filter(o=>o.st==="run"&&Ql[o.k]&&bs(o.x,o.z)>.35);if(a.length){let o=a[Math.random()*a.length|0];le(Ql[o.k],{pan:Xe(o.x)})}}}Yt.mix(t,{combo:e.combo,open:e.dead?.4:1,teeter:!1})}}document.addEventListener("visibilitychange",()=>{document.hidden&&Bt==="play"&&pi("pause")});(async()=>{let n=i=>(st("#gate .ld i").style.transform=`scaleX(${i})`,new Promise(s=>setTimeout(s,0)));try{await n(.05),await Promise.all(["900 20px MRound","700 20px MRound"].map(i=>document.fonts.load(i,"\u50980").catch(()=>{}))),Mt=new Xl(st("#c")),Mt.wantQ=2,await Mt.load("./",i=>n(.08+i*.7)),Kl(),Gi=pa(),await Mt.area(Gi.area,i=>n(.5+i*.45)),Sd(Gi),await n(1)}catch(i){console.error(i),st("#sg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044";return}st("#gate").classList.add("rdy"),st("#sg").textContent="\u3055\u308F\u308B\u3068\u3001\u653E\u9001\u958B\u59CB";let t=0,e=()=>{t||(t=1,Yt.init(),st("#gate").classList.add("off"),Pt("warn1",{gain:.5}),Yt.load().then(()=>{Kl(),mr="",Bt==="title"?(gr("title",{now:1}),le("w_hello",{delay:.6})):Bt==="play"&&gr(ga(),{now:1})}).catch(i=>console.error(i)),setTimeout(()=>st("#gate").remove(),400),ws.get("go")==="daily"?In(rr()):jl())};st("#gate").addEventListener("pointerup",e),addEventListener("keydown",e,{once:!0}),requestAnimationFrame(ma),_d&&(window.G={V:Mt,A:Yt,ui:It,save:nt,act:pi,start:In,home:jl,frame:ma,get sim(){return Nt},get st(){return Bt},get res(){return Vi},get tut(){return be},get T(){return he},open:e,finish:Rd,on:Ed,set stop(i){hn=i}})})();("serviceWorker"in navigator&&!_d&&location.protocol==="https:"||ws.has("sw"))&&navigator.serviceWorker?.register("sw.js").catch(()=>{});
