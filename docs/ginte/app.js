var nu=[3,2.6,2.25,1.9,1.6,1.6],zd=[1.35,2,3],sl=20.5,Hd=n=>n.sort((t,e)=>t-e)[n.length>>1],Na=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=nu.map((o,c)=>({pr:Math.min(e,o),low:c===nu.length-1})).filter((o,c,l)=>o.low||!c||o.pr!==l[c-1].pr);let i=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),i(...o)),r.resize=(o,c)=>{let l=r.samples;l>2&&o>innerWidth*2.45&&(r.samples=2),s(o,c),r.samples=l};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||sl,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=sl,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,zd[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let i=Hd(this.f);this.f=[],this.judge(i,t)}judge(t,e){let i=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===i){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===sl&&this.from)this.goal=t*1.15,this.good=i;else return this.settle(i,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(i)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Cu=0,Nl=1,Pu=2;var Zr=1,Iu=2,lr=3,Qn=0,si=1,Te=2,ws=0,hr=1,Ul=2,Fl=3,Ol=4,Jr=5;var gn=100,Lu=101,Du=102,Nu=103,Uu=104,Kr=200,ts=201,Fu=202,Ou=203,Bl=204,jr=205,Bu=206,ku=207,zu=208,Hu=209,Vu=210,Gu=211,Wu=212,qu=213,Xu=214,lo=0,ho=1,uo=2,js=3,fo=4,po=5,mo=6,go=7,kl=0,$u=1,Yu=2,ki=0,zl=1,Hl=2,Vl=3,Gl=4,Wl=5,ql=6,Xl=7;var $l=300,Ln=301,es=302,Qr=303,ta=304,Qs=1e3,un=1001,vo=1002,Ne=1003,zo=1004;var Yl=1005;var je=1006,Zu=1007;var ji=1008;var Ci=1009,Zl=1010,Jl=1011,ur=1012,Ho=1013,Qi=1014,wi=1015,_i=1016,Vo=1017,Go=1018,Ts=1020,Kl=35902,jl=35899,Ql=1021,th=1022,Pi=1023,dn=1026,vn=1027,eh=1028,Wo=1029,is=1030,qo=1031;var Xo=1033,ea=33776,ia=33777,na=33778,sa=33779,$o=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,jo=37492,Qo=37496,tc=37488,ec=37489,ra=37490,ic=37491,nc=37808,sc=37809,rc=37810,ac=37811,oc=37812,cc=37813,lc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,vc=36492,xc=36494,_c=36495,yc=36283,Mc=36284,aa=36285,bc=36286;var Dr=2300,xo=2301,ao=2302,Rl=2303,Cl=2400,Pl=2401,Il=2402;var Ju=3200;var ih=0,Ku=1,Ii="",ii="srgb",xs="srgb-linear",Nr="linear",ge="srgb";var oo=7680;var ju=519,Qu=512,tf=513,ef=514,nh=515,nf=516,sf=517,sh=518,rh=519,rf=35044,oa=35048;var ah="300 es",Oi=2e3,Ur=2001;function Vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Wd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=tr("canvas");return n.style.display="block",n}var su={},er=null;function oh(...n){let t="THREE."+n.shift();er?er("log",t,...n):console.log(t,...n)}function of(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=of(n);let t="THREE."+n.shift();if(er)er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=of(n);let t="THREE."+n.shift();if(er)er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fn(...n){let t=n.join(" ");t in su||(su[t]=!0,zt(...n))}function cf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lf={[lo]:lo,[uo]:mo,[fo]:fo,[js]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:js},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,_o=180/Math.PI;function ca(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function qd(n,t){return(n%t+t)%t}function al(n,t,e){return(1-e)*n+e*t}function Sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $d(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],p=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(p!==v||c!==f||l!==u||h!==g){let d=c*f+l*u+h*g+p*v;d<0&&(f=-f,u=-u,g=-g,v=-v,d=-d);let m=1-o;if(d<.9995){let _=Math.acos(d),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,c=c*m+f*o,l=l*m+u*o,h=h*m+g*o,p=p*m+v*o}else{c=c*m+f*o,l=l*m+u*o,h=h*m+g*o,p=p*m+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=_,l*=_,h*=_,p*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],p=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*p+c*u-l*f,t[e+1]=c*g+h*f+l*p-o*u,t[e+2]=l*g+h*u+o*f-c*p,t[e+3]=h*g-o*p-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),p=o(r/2),f=c(i/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*p+l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p-f*u*g;break;case"YXZ":this._x=f*h*p+l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p+f*u*g;break;case"ZXY":this._x=f*h*p-l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p-f*u*g;break;case"ZYX":this._x=f*h*p-l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p+f*u*g;break;case"YZX":this._x=f*h*p+l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p-f*u*g;break;case"XZY":this._x=f*h*p-l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p+f*u*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],p=e[10],f=i+o+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+c*l+a*p-o*h,this.y=i+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new B,ru=new Bi,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],p=i[7],f=i[2],u=i[5],g=i[8],v=s[0],d=s[3],m=s[6],_=s[1],w=s[4],T=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*v+o*_+c*E,r[3]=a*d+o*w+c*b,r[6]=a*m+o*T+c*x,r[1]=l*v+h*_+p*E,r[4]=l*d+h*w+p*b,r[7]=l*m+h*T+p*x,r[2]=f*v+u*_+g*E,r[5]=f*d+u*w+g*b,r[8]=f*m+u*T+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*p+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=p*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Wt,au=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:t,whitePoint:i,transfer:Nr,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var ae=Yd();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Os,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Os===void 0&&(Os=tr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pn(e[i]/255)*255):e[i]=Pn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Jd=0,hl=new B,fi=class n extends pn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=un,s=un,r=je,a=ji,o=Pi,c=Ci,l=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ca(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=$l;fi.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],f=c[1],u=c[5],g=c[9],v=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,T=(u+1)/2,E=(m+1)/2,b=(h+f)/4,x=(p+v)/4,M=(g+d)/4;return w>T&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):T>E?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(p-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fr=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,p,f,u,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,p,f,u,g,v,d)}set(t,e,i,s,r,a,o,c,l,h,p,f,u,g,v,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=f,m[3]=u,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*p,g=o*h,v=o*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*p,g=l*h,v=l*p;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*p,g=l*h,v=l*p;e[0]=f-v*o,e[4]=-a*p,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*p,g=o*h,v=o*p;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*p,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*p,e[8]=g*p+u,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*p+g,e[10]=f-v*p}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=f*p+v,e[5]=a*h,e[9]=u*p-g,e[2]=g*p-u,e[6]=o*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,jd)}lookAt(t,e,i){let s=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Vn.crossVectors(i,Ti),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Vn.crossVectors(i,Ti)),Vn.normalize(),Ua.crossVectors(Ti,Vn),s[0]=Vn.x,s[4]=Ua.x,s[8]=Ti.x,s[1]=Vn.y,s[5]=Ua.y,s[9]=Ti.y,s[2]=Vn.z,s[6]=Ua.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],p=i[5],f=i[9],u=i[13],g=i[2],v=i[6],d=i[10],m=i[14],_=i[3],w=i[7],T=i[11],E=i[15],b=s[0],x=s[4],M=s[8],P=s[12],R=s[1],D=s[5],F=s[9],L=s[13],O=s[2],G=s[6],$=s[10],V=s[14],K=s[3],q=s[7],tt=s[11],gt=s[15];return r[0]=a*b+o*R+c*O+l*K,r[4]=a*x+o*D+c*G+l*q,r[8]=a*M+o*F+c*$+l*tt,r[12]=a*P+o*L+c*V+l*gt,r[1]=h*b+p*R+f*O+u*K,r[5]=h*x+p*D+f*G+u*q,r[9]=h*M+p*F+f*$+u*tt,r[13]=h*P+p*L+f*V+u*gt,r[2]=g*b+v*R+d*O+m*K,r[6]=g*x+v*D+d*G+m*q,r[10]=g*M+v*F+d*$+m*tt,r[14]=g*P+v*L+d*V+m*gt,r[3]=_*b+w*R+T*O+E*K,r[7]=_*x+w*D+T*G+E*q,r[11]=_*M+w*F+T*$+E*tt,r[15]=_*P+w*L+T*V+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],p=t[6],f=t[10],u=t[14],g=t[3],v=t[7],d=t[11],m=t[15],_=c*u-l*f,w=o*u-l*p,T=o*f-c*p,E=a*u-l*h,b=a*f-c*h,x=a*p-o*h;return e*(v*_-d*w+m*T)-i*(g*_-d*E+m*b)+s*(g*w-v*E+m*x)-r*(g*T-v*b+d*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=t[9],f=t[10],u=t[11],g=t[12],v=t[13],d=t[14],m=t[15],_=e*o-i*a,w=e*c-s*a,T=e*l-r*a,E=i*c-s*o,b=i*l-r*o,x=s*l-r*c,M=h*v-p*g,P=h*d-f*g,R=h*m-u*g,D=p*d-f*v,F=p*m-u*v,L=f*m-u*d,O=_*L-w*F+T*D+E*R-b*P+x*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-c*F+l*D)*G,t[1]=(s*F-i*L-r*D)*G,t[2]=(v*x-d*b+m*E)*G,t[3]=(f*b-p*x-u*E)*G,t[4]=(c*R-a*L-l*P)*G,t[5]=(e*L-s*R+r*P)*G,t[6]=(d*T-g*x-m*w)*G,t[7]=(h*x-f*T+u*w)*G,t[8]=(a*F-o*R+l*M)*G,t[9]=(i*R-e*F-r*M)*G,t[10]=(g*b-v*T+m*_)*G,t[11]=(p*T-h*b-u*_)*G,t[12]=(o*P-a*D-c*M)*G,t[13]=(e*D-i*P+s*M)*G,t[14]=(v*w-g*E-d*_)*G,t[15]=(h*E-p*w+f*_)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,p=o+o,f=r*l,u=r*h,g=r*p,v=a*h,d=a*p,m=o*p,_=c*l,w=c*h,T=c*p,E=i.x,b=i.y,x=i.z;return s[0]=(1-(v+m))*E,s[1]=(u+T)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(u-T)*b,s[5]=(1-(f+m))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(g+w)*x,s[9]=(d-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),c=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$i.copy(this);let l=1/a,h=1/o,p=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=p,$i.elements[9]*=p,$i.elements[10]*=p,e.setFromRotationMatrix($i),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Oi,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Oi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Oi,c=!1){let l=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Oi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new B,$i=new Ie,Kd=new B(0,0,0),jd=new B(1,1,1),Vn=new B,Ua=new B,Ti=new B,cu=new Ie,lu=new Bi,Xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,hu=new B,ks=new Bi,Tn=new Ie,Fa=new B,Cr=new B,tp=new B,ep=new Bi,uu=new B(1,0,0),fu=new B(0,1,0),du=new B(0,0,1),pu={type:"added"},ip={type:"removed"},zs={type:"childadded",child:null},ul={type:"childremoved",child:null},fl=!0,dl=!0,mn=class n extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Xn,i=new Bi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Wt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=fl,this.matrixWorldAutoUpdate=dl,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fa.copy(t):Fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Cr,Fa,this.up):Tn.lookAt(Fa,Cr,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Tn),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),zs.child=t,this.dispatchEvent(zs),zs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dl=t}};mn.DEFAULT_UP=new B(0,1,0);var Ai=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,i),m=this._getHandJoint(l,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=qd(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=pl(a,r,t+1/3),this.g=pl(a,r,t),this.b=pl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let i=hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return ae.workingToColorSpace(hi.copy(this),t),Math.round(oe(hi.r*255,0,255))*65536+Math.round(oe(hi.g*255,0,255))*256+Math.round(oe(hi.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(hi.copy(this),e);let i=hi.r,s=hi.g,r=hi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=ii){ae.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,s=hi.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ds),Yi.s===0&&(Yi.h=ds.h),ds.s===0&&(ds.h=Yi.h);let i=al(Yi.h,ds.h,e),s=al(Yi.s,ds.s,e),r=al(Yi.l,ds.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Zt;Zt.NAMES=hf;var $n=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new B,En=new B,ml=new B,An=new B,Hs=new B,Vs=new B,mu=new B,gl=new B,vl=new B,xl=new B,_l=new $t,yl=new $t,Ml=new $t,Br=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zi.subVectors(t,e),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zi.subVectors(s,e),En.subVectors(i,e),ml.subVectors(t,e);let a=Zi.dot(Zi),o=Zi.dot(En),c=Zi.dot(ml),l=En.dot(En),h=En.dot(ml),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return _l.setScalar(0),yl.setScalar(0),Ml.setScalar(0),_l.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),Ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(t,e,i,s){return Zi.subVectors(i,e),En.subVectors(t,e),Zi.cross(En).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),En.subVectors(this.a,this.b),Zi.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Vs.subVectors(r,i),gl.subVectors(t,i);let c=Hs.dot(gl),l=Vs.dot(gl);if(c<=0&&l<=0)return e.copy(i);vl.subVectors(t,s);let h=Hs.dot(vl),p=Vs.dot(vl);if(h>=0&&p<=h)return e.copy(s);let f=c*p-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Hs,a);xl.subVectors(t,r);let u=Hs.dot(xl),g=Vs.dot(xl);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Vs,o);let d=h*g-u*p;if(d<=0&&p-h>=0&&u-g>=0)return mu.subVectors(r,s),o=(p-h)/(p-h+(u-g)),e.copy(s).addScaledVector(mu,o);let m=1/(d+v+f);return a=v*m,o=f*m,e.copy(i).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Ba.subVectors(this.max,Pr),Gs.subVectors(t.a,Pr),Ws.subVectors(t.b,Pr),qs.subVectors(t.c,Pr),!bl(sp,Gs,Ws,qs,Ba)))return!1;Gn.subVectors(Ws,Gs),Wn.subVectors(qs,Ws),ps.subVectors(Gs,qs);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ps.z,ps.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ps.z,0,-ps.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ps.y,ps.x,0];return bl(e,Gs,Ws,qs,Ba)?(ka.crossVectors(Gn,Wn),e=[ka.x,ka.y,ka.z],bl(e,Gs,Ws,qs,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new B,new B,new B,new B,new B,new B,new B,new B],Ji=new B,Oa=new Yn,Gs=new B,Ws=new B,qs=new B,Gn=new B,Wn=new B,ps=new B,Pr=new B,Ba=new B,ka=new B,ms=new B,sp=[1,0,0,0,1,0,0,0,1];function bl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qe=new B,za=new Gt,rp=0,ke=class extends pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var kr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},ap=new Yn,Ir=new B,Sl=new B,sr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ap.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Sl)),this.expandByPoint(Ir.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},op=0,Fi=new Ie,wl=new mn,Xs=new B,Ei=new Yn,Lr=new Yn,ln=new B,Ha=new B,Va=new B,ni=class n extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?zr:kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Ei.min),Va.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(Ei.min,Lr.min),Va.addVectors(Ei.max,Lr.max),Ei.expandByPoint(Ha),Ei.expandByPoint(Va)):(Ei.expandByPoint(Lr.min),Ei.expandByPoint(Lr.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(t,l),ln.add(Xs)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,c[P]=new B;let h=new B,p=new B,f=new B,u=new Gt,g=new Gt,v=new Gt,d=new B,m=new B;function _(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(i,P),p.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),u.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),p.sub(h),f.sub(h),g.sub(u),v.sub(u);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(d.copy(p).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(F),o[P].add(d),o[R].add(d),o[D].add(d),c[P].add(m),c[R].add(m),c[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let D=w[P],F=D.start,L=D.count;for(let O=F,G=Math.min(t.count,F+L);O<G;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new B,E=new B,b=new B,x=new B;function M(P){b.fromBufferAttribute(s,P),x.copy(b);let R=o[P];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),E.crossVectors(x,R);let F=E.dot(c[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,F)}for(let P=0,R=i.count;P<R;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,p=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,d),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,p=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,d=c.length;v<d;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[u++]}return new ke(f,h,p)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let f=l[h],u=t(f,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,f=l.length;p<f;p++){let u=l[p];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new B,cp=new B,lp=new Wt,Ki=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tl.subVectors(i,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lp.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hp=0,_s=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=hr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=jr,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cn=new B,El=new B,Ga=new B,Wa=new B,So=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Wa.dot(this.direction),c=-Wa.dot(Ga),l=Wa.lengthSq(),h=Math.abs(1-a*a),p,f,u,g;if(h>0)if(p=a*c-o,f=a*o-c,g=r*h,p>=0)if(f>=-g)if(f<=g){let v=1/h;p*=v,f*=v,u=p*(p+a*f+2*o)+f*(a*p+f+2*c)+l}else f=r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*c)+l;else f=-r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*c)+l;else f<=-g?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+f*(f+2*c)+l):f<=g?(p=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+f*(f+2*c)+l);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(El).addScaledVector(Ga,f),u}intersectSphere(t,e){if(t.radius<0)return null;Cn.subVectors(t.center,this.origin);let i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,c=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,c=(t.min.z-f.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,v=e.y-a.y,d=e.z-a.z,m=i.x-a.x,_=i.y-a.y,w=i.z-a.z,T=Math.abs(c),E=Math.abs(l),b=Math.abs(h),x,M,P,R,D,F,L,O,G,$,V,K;if(T>=E&&T>=b?(P=c,F=p,G=g,K=m,c>=0?(x=l,M=h,R=f,D=u,L=v,O=d,$=_,V=w):(x=h,M=l,R=u,D=f,L=d,O=v,$=w,V=_)):E>=b?(P=l,F=f,G=v,K=_,l>=0?(x=h,M=c,R=u,D=p,L=d,O=g,$=w,V=m):(x=c,M=h,R=p,D=u,L=g,O=d,$=m,V=w)):(P=h,F=u,G=d,K=w,h>=0?(x=c,M=l,R=p,D=f,L=g,O=v,$=m,V=_):(x=l,M=c,R=f,D=p,L=v,O=g,$=_,V=m)),P===0)return null;let q=x/P,tt=M/P,gt=1/P,wt=R-q*F,Yt=D-tt*F,Z=L-q*G,ht=O-tt*G,yt=$-q*K,Rt=V-tt*K,ot=yt*ht-Rt*Z,Ft=wt*Rt-Yt*yt,Re=Z*Yt-ht*wt;if(s){if(ot<0||Ft<0||Re<0)return null}else if((ot<0||Ft<0||Re<0)&&(ot>0||Ft>0||Re>0))return null;let Nt=ot+Ft+Re;if(Nt===0)return null;let le=gt*(ot*F+Ft*G+Re*K);return(Nt>0?le<0:le>0)?null:this.at(le/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wo=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new Ie,gs=new So,qa=new sr,vu=new B,Xa=new B,$a=new B,Ya=new B,xu=new B,_u=new B,yu=new B,Za=new Gt,Ja=new Gt,Ka=new Gt,Al=new $t,ja=new $t,Mu=new B,Qa=new B,di=class extends mn{constructor(t=new ni,e=new wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ja.setScalar(0);for(let l=0,h=a.length;l<h;l++){let p=c[l];p!==0&&(Al.fromBufferAttribute(a[l],e),o?ja.addScaledVector(Al,p):ja.addScaledVector(Al.sub(i),p))}i.add(ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(qa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(qa,vu)===null||gs.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,u.start),w=Math.min(o.count,Math.min(d.start+d.count,u.start+u.count));for(let T=_,E=w;T<E;T+=3){let b=o.getX(T),x=o.getX(T+1),M=o.getX(T+2);s=to(this,m,t,i,l,h,p,b,x,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let d=g,m=v;d<m;d+=3){let _=o.getX(d),w=o.getX(d+1),T=o.getX(d+2);s=to(this,a,t,i,l,h,p,_,w,T),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,u.start),w=Math.min(c.count,Math.min(d.start+d.count,u.start+u.count));for(let T=_,E=w;T<E;T+=3){let b=T,x=T+1,M=T+2;s=to(this,m,t,i,l,h,p,b,x,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let d=g,m=v;d<m;d+=3){let _=d,w=d+1,T=d+2;s=to(this,a,t,i,l,h,p,_,w,T),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function up(n,t,e,i,s,r,a,o){let c;if(t.side===si?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Qn,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:n}}function to(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Xa),n.getVertexAttribute("position",c,$a),n.getVertexAttribute("position",l,Ya);let h=up(n,t,e,i,Xa,$a,Ya,Mu);if(h){let p=new B;Br.getBarycoord(Mu,Xa,$a,Ya,p),s&&(n.getVertexAttribute("uv",o,Za),n.getVertexAttribute("uv",c,Ja),n.getVertexAttribute("uv",l,Ka),h.uv=new Gt().addScaledVector(Za,p.x).addScaledVector(Ja,p.y).addScaledVector(Ka,p.z)),r&&(n.getVertexAttribute("uv1",o,Za),n.getVertexAttribute("uv1",c,Ja),n.getVertexAttribute("uv1",l,Ka),h.uv1=new Gt().addScaledVector(Za,p.x).addScaledVector(Ja,p.y).addScaledVector(Ka,p.z)),a&&(n.getVertexAttribute("normal",o,xu),n.getVertexAttribute("normal",c,_u),n.getVertexAttribute("normal",l,yu),h.normal=new B().addScaledVector(xu,p.x).addScaledVector(_u,p.y).addScaledVector(yu,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};Br.getNormal(Xa,$a,Ya,f.normal),h.face=f,h.barycoord=p}return h}var rr=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ne,h=Ne,p,f){super(null,a,o,c,l,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var vs=new sr,fp=new Gt(.5,.5),eo=new B,Ms=class{constructor(t=new Ki,e=new Ki,i=new Ki,s=new Ki,r=new Ki,a=new Ki){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],f=r[6],u=r[7],g=r[8],v=r[9],d=r[10],m=r[11],_=r[12],w=r[13],T=r[14],E=r[15];if(s[0].setComponents(l-a,u-h,m-g,E-_).normalize(),s[1].setComponents(l+a,u+h,m+g,E+_).normalize(),s[2].setComponents(l+o,u+p,m+v,E+w).normalize(),s[3].setComponents(l-o,u-p,m-v,E-w).normalize(),i)s[4].setComponents(c,f,d,T).normalize(),s[5].setComponents(l-c,u-f,m-d,E-T).normalize();else if(s[4].setComponents(l-c,u-f,m-d,E-T).normalize(),e===Oi)s[5].setComponents(l+c,u+f,m+d,E+T).normalize();else if(e===Ur)s[5].setComponents(c,f,d,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=fp.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Ie,To=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Hr=class extends fi{constructor(t=[],e=Ln,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends fi{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends fi{constructor(t,e,i=Qi,s,r,a,o=Ne,c=Ne,l,h=dn,p=1){if(h!==dn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends In{constructor(t,e=Qi,i=Ln,s,r,a=Ne,o=Ne,c,l=dn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class n extends ni{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(p,2));function g(v,d,m,_,w,T,E,b,x,M,P){let R=T/x,D=E/M,F=T/2,L=E/2,O=b/2,G=x+1,$=M+1,V=0,K=0,q=new B;for(let tt=0;tt<$;tt++){let gt=tt*D-L;for(let wt=0;wt<G;wt++){let Yt=wt*R-F;q[v]=Yt*_,q[d]=gt*w,q[m]=O,l.push(q.x,q.y,q.z),q[v]=0,q[d]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),p.push(wt/x),p.push(1-tt/M),V+=1}}for(let tt=0;tt<M;tt++)for(let gt=0;gt<x;gt++){let wt=f+gt+G*tt,Yt=f+gt+G*(tt+1),Z=f+(gt+1)+G*(tt+1),ht=f+(gt+1)+G*tt;c.push(wt,Yt,ht),c.push(Yt,Z,ht),K+=6}o.addGroup(u,K,P),u+=K,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wr=class n extends ni{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],g=0,v=[],d=i/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(u,2));function _(){let T=new B,E=new B,b=0,x=(e-t)/i;for(let M=0;M<=r;M++){let P=[],R=M/r,D=R*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,O=L*c+o,G=Math.sin(O),$=Math.cos(O);E.x=D*G,E.y=-R*i+d,E.z=D*$,p.push(E.x,E.y,E.z),T.set(G,x,$).normalize(),f.push(T.x,T.y,T.z),u.push(L,1-R),P.push(g++)}v.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let R=v[P][M],D=v[P+1][M],F=v[P+1][M+1],L=v[P][M+1];(t>0||P!==0)&&(h.push(R,D,L),b+=3),(e>0||P!==r-1)&&(h.push(D,F,L),b+=3)}l.addGroup(m,b,0),m+=b}function w(T){let E=g,b=new Gt,x=new B,M=0,P=T===!0?t:e,R=T===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,d*R,0),f.push(0,R,0),u.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let O=F/s*c+o,G=Math.cos(O),$=Math.sin(O);x.x=P*$,x.y=d*R,x.z=P*G,p.push(x.x,x.y,x.z),f.push(0,R,0),b.x=G*.5+.5,b.y=$*.5*R+.5,u.push(b.x,b.y),g++}for(let F=0;F<s;F++){let L=E+F,O=D+F;T===!0?h.push(O,O+1,L):h.push(O+1,O,L),M+=3}l.addGroup(m,M,T===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qe=class n extends ni{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,p=t/o,f=e/c,u=[],g=[],v=[],d=[];for(let m=0;m<h;m++){let _=m*f-a;for(let w=0;w<l;w++){let T=w*p-r;g.push(T,-_,0),v.push(0,0,1),d.push(w/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let w=_+l*m,T=_+l*(m+1),E=_+1+l*(m+1),b=_+1+l*m;u.push(w,T,b),u.push(T,E,b)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qr=class n extends ni{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new B,f=new B,u=[],g=[],v=[],d=[];for(let m=0;m<=i;m++){let _=[],w=m/i,T=a+w*o,E=t*Math.cos(T),b=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;p.x=-b*Math.cos(R),p.y=E,p.z=b*Math.sin(R),g.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),d.push(P+x,1-w),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let w=h[m][_+1],T=h[m][_],E=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&u.push(w,T,b),(m!==i-1||c<Math.PI)&&u.push(T,E,b)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Su(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pi(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function Su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var uf={clone:Es,merge:pi},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ao=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function io(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends Jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-i;break;case Il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,c=2*i-e;break;case Il:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),v=g*g,d=v*g,m=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-u)*d+(1.5+u)*v+.5*g,T=u*d-u*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[l+E]+w*a[c+E]+T*a[p+E];return r}},Po=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*p+a[c+f]*h;return r}},Io=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends Jn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-e)/(s-e),v=1-g;for(let d=0;d!==o;++d)r[d]=a[l+d]*v+a[c+d]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let v=a[l+g],d=a[c+g],m=u*f+g*2,_=p[m],w=p[m+1],T=t*f+g*2,E=h[T],b=h[T+1],x=vp(i,e,_,E,s);r[g]=ff(x,v,w,b,d)}return r}};function ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ff(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=gp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),io(t.settings)&&(i.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;io(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;io(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Bt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Wd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let p=o*i,f=p-i,u=p+i;for(let g=0;g!==i;++g){let v=e[p+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[p+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=xo;var Kn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Dr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};Do.prototype.ValueTypeName="color";var No=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};No.prototype.ValueTypeName="number";var Uo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Bi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xr=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Ri{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Dr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};Fo.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Eu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Eu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Eu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Oo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=l.length;p<f;p+=2){let u=l[p],g=l[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Oo,ar=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,Bo=class extends ar{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ys.get(a);p===void 0&&(p=[],Ys.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=tr("img");function c(){h(),e&&e(this);let p=Ys.get(this)||[];for(let f=0;f<p.length;f++){let u=p[f];u.onLoad&&u.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function l(p){h(),s&&s(p),co.remove(`image:${t}`);let f=Ys.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(p)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var $r=class extends ar{constructor(t){super(t)}load(t,e,i,s){let r=new fi,a=new Bo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var no=new B,so=new Bi,hn=new B,Yr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,so,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(no,so,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new B,Au=new Gt,Ru=new Gt,ui=class extends Yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var or=class extends Yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ss=class extends ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Js=1,cr=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new ui(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new ui(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new ui(Zs,Js,t,e);o.layers=this.layers,this.add(o);let c=new ui(Zs,Js,t,e);c.layers=this.layers,this.add(c);let l=new ui(Zs,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ko=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",xp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",_p="[^"+hh.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Mp=/(WCOD+)?/.source.replace("WCOD",_p),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),wp=new RegExp("^"+yp+Mp+bp+Sp+"$"),Tp=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(i)||ro.includes(e.objectIndex)||ro.includes(s)||ro.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Ll;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var Dl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fh(n,t,e,i){let s=Ep(i);switch(e){case Ql:return n*t;case eh:return n*t/s.components*s.byteLength;case Wo:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case qo:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case Xo:return n*t*4/s.components*s.byteLength;case ea:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Jo:return Math.max(n,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(n,8)*Math.max(t,8)/2;case Ko:case jo:case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qo:case ra:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case aa:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(n){switch(n){case Ci:case Zl:return{byteLength:1,components:1};case ur:case Jl:case _i:return{byteLength:2,components:1};case Vo:case Go:return{byteLength:2,components:4};case Qi:case Ho:case wi:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Rp(n){let t=new WeakMap;function e(c,l){let h=c.array,p=c.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,p),c.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let p=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let v=f[u],d=f[g];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++u,f[u]=d)}f.length=u+1;for(let g=0,v=f.length;g<v;g++){let d=f[g];n.bufferSubData(h,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,Am=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform float backgroundBlurriness;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,X0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,eg=`#define TOON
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
}`,ig=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Cp,alphahash_pars_fragment:Pp,alphamap_fragment:Ip,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Np,aomap_fragment:Up,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:Bp,begin_vertex:kp,beginnormal_vertex:zp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:$p,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:Kp,common:jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:tm,displacementmap_vertex:em,emissivemap_fragment:im,emissivemap_pars_fragment:nm,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:am,envmap_common_pars_fragment:om,envmap_pars_fragment:cm,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:fm,fog_fragment:dm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:xm,lights_pars_begin:_m,lights_toon_fragment:Mm,lights_toon_pars_fragment:bm,lights_phong_fragment:Sm,lights_phong_pars_fragment:wm,lights_physical_fragment:Tm,lights_physical_pars_fragment:Em,lights_fragment_begin:Am,lights_fragment_maps:Rm,lights_fragment_end:Cm,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Nm,map_fragment:Um,map_pars_fragment:Fm,map_particle_fragment:Om,map_particle_pars_fragment:Bm,metalnessmap_fragment:km,metalnessmap_pars_fragment:zm,morphinstance_vertex:Hm,morphcolor_vertex:Vm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:qm,normal_fragment_begin:Xm,normal_fragment_maps:$m,normal_pars_fragment:Ym,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:i0,packing:n0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:f0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:y0,tonemapping_pars_fragment:M0,transmission_fragment:b0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:E0,worldpos_vertex:A0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:I0,cube_vert:L0,cube_frag:D0,depth_vert:N0,depth_frag:U0,distance_vert:F0,distance_frag:O0,equirect_vert:B0,equirect_frag:k0,linedashed_vert:z0,linedashed_frag:H0,meshbasic_vert:V0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:q0,meshmatcap_vert:X0,meshmatcap_frag:$0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:K0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:tg,meshtoon_frag:eg,points_vert:ig,points_frag:ng,shadow_vert:sg,shadow_frag:rg,sprite_vert:ag,sprite_frag:og},ua=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:ws});r.uniforms.tEquirect.value=e;let a=new di(s,r),o=e.minFilter;return e.minFilter===ji&&(e.minFilter=je),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new di(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ln||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(n,t,e){return new ua(n,{minFilter:ji,generateMipmaps:t,type:_i,colorSpace:xs,depthBuffer:e})}function dr(n,t,e){return new ue({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:si,blending:ws,depthTest:!1,depthWrite:!1})}function pf(n){return dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(n){return dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,gf=256,lg=512,mh=class{constructor(t){this._cubeMapGenerator=new Ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sc(6/r),16),cg),o=Math.min(2*a,gf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ac(a,!1,!1),i.texture.minFilter=je);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hg());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ln||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sc(s),gf),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function hg(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},_n={basic:{uniforms:pi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:pi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:pi([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:pi([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:pi([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:pi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:pi([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:pi([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:pi([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:pi([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:pi([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:pi([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:pi([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};_n.physical={uniforms:pi([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var wc={r:0,b:0,g:0},ug=new Ie,Ff=new Wt;Ff.set(-1,0,0,0,1,0,0,0,1);function fg(n,t,e,i,s,r){let a=new Zt(0),o=s===!0?0:1,c,l,h=null,p=0,f=null,u=new WeakMap,g=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ln||x===es||x===Qr||x===ta)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(E):b=t.get(b)}return b}function d(E){let b=E.background,x=u.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(E,x));let M=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new mh(n)),x.renderTarget=g.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(E){let b=!1,x=v(E);x===null?w(a,o):x&&x.isColor&&(w(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,b){let x=v(b);x&&x.isCubeTexture?(l===void 0&&(l=new di(new Zn(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Es(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ff),l.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,(h!==x||p!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new di(new Qe(2,2),new ue({name:"BackgroundMaterial",uniforms:Es(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,b){E.getRGB(wc,lh(n)),e.buffers.color.setClear(wc.r,wc.g,wc.b,b,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:m,addToRenderList:_,dispose:T}}function dg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(D,F,L,O,G){let $=!1,V=p(D,O,L,F);r!==V&&(r=V,l(r.object)),$=u(D,O,L,G),$&&g(D,O,L,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,T(D,F,L,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function p(D,F,L,O){let G=O.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let V=D.isInstancedMesh===!0?D.id:0,K=$[V];K===void 0&&(K={},$[V]=K);let q=K[L.id];q===void 0&&(q={},K[L.id]=q);let tt=q[G];return tt===void 0&&(tt=f(c()),q[G]=tt),tt}function f(D){let F=[],L=[],O=[];for(let G=0;G<e;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:D,attributes:{},index:null}}function u(D,F,L,O){let G=r.attributes,$=F.attributes,V=0,K=L.getAttributes();for(let q in K)if(K[q].location>=0){let gt=G[q],wt=$[q];if(wt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(D,F,L,O){let G={},$=F.attributes,V=0,K=L.getAttributes();for(let q in K)if(K[q].location>=0){let gt=$[q];gt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),G[q]=wt,V++}r.attributes=G,r.attributesNum=V,r.index=O}function v(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function d(D){m(D,0)}function m(D,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[D]=1,O[D]===0&&(n.enableVertexAttribArray(D),O[D]=1),G[D]!==F&&(n.vertexAttribDivisor(D,F),G[D]=F)}function _(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==D[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function w(D,F,L,O,G,$,V){V===!0?n.vertexAttribIPointer(D,F,L,G,$):n.vertexAttribPointer(D,F,L,O,G,$)}function T(D,F,L,O){v();let G=O.attributes,$=L.getAttributes(),V=F.defaultAttributeValues;for(let K in $){let q=$[K];if(q.location>=0){let tt=G[K];if(tt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let gt=tt.normalized,wt=tt.itemSize,Yt=t.get(tt);if(Yt===void 0)continue;let Z=Yt.buffer,ht=Yt.type,yt=Yt.bytesPerElement,Rt=ht===n.INT||ht===n.UNSIGNED_INT||tt.gpuType===Ho;if(tt.isInterleavedBufferAttribute){let ot=tt.data,Ft=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Re=tt.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)m(q.location+Nt,ot.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)d(q.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Nt=0;Nt<q.locationSize;Nt++)w(q.location+Nt,wt/q.locationSize,ht,gt,Ft*yt,(Re+wt/q.locationSize*Nt)*yt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)m(q.location+ot,tt.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<q.locationSize;ot++)d(q.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ot=0;ot<q.locationSize;ot++)w(q.location+ot,wt/q.locationSize,ht,gt,wt*yt,wt/q.locationSize*ot*yt,Rt)}}else if(V!==void 0){let gt=V[K];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(q.location,gt);break;case 3:n.vertexAttrib3fv(q.location,gt);break;case 4:n.vertexAttrib4fv(q.location,gt);break;default:n.vertexAttrib1fv(q.location,gt)}}}}_()}function E(){P();for(let D in i){let F=i[D];for(let L in F){let O=F[L];for(let G in O){let $=O[G];for(let V in $)h($[V].object),delete $[V];delete O[G]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let L in F){let O=F[L];for(let G in O){let $=O[G];for(let V in $)h($[V].object),delete $[V];delete O[G]}}delete i[D.id]}function x(D){for(let F in i){let L=i[F];for(let O in L){let G=L[O];if(G[D.id]===void 0)continue;let $=G[D.id];for(let V in $)h($[V].object),delete $[V];delete G[D.id]}}}function M(D){for(let F in i){let L=i[F],O=D.isInstancedMesh===!0?D.id:0,G=L[O];if(G!==void 0){for(let $ in G){let V=G[$];for(let K in V)h(V[K].object),delete V[K];delete G[$]}delete L[O],Object.keys(L).length===0&&delete i[F]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function pg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Pi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ci&&x!==wi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:T,maxSamples:E,samples:b}}function gg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ki,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let g=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,m=n.get(p);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let _=r?0:i,w=_*4,T=m.clippingState||null;c.value=T,T=h(g,f,w,u);for(let E=0;E!==w;++E)T[E]=e[E];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,u,g){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let m=u+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,T=u;w!==v;++w,T+=4)a.copy(p[w]).applyMatrix4(_,o),a.normal.toArray(d,T),d[T+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var vf=256,vg=3,xg=20,Of=256,Bf=16,_g=3,yg=new B,Mg=new Zt,Rc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Mg));let d=new cr(i,s,h);return d.position.copy(o),d.update(c,t),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vf,Sc(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===es?this._setSize(t.image.length===0?vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),i=Math.log2(t)-vg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Sg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-_g)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function bg(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function Sg(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function wg(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Tg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Qr||u===ta)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ua(g.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Qr||u===ta,v=u===Ln||u===es;if(g||v){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Rc(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Rc(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,u){return u===Qr?f.mapping=Ln:u===ta&&(f.mapping=es),f}function c(f){let u=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&u++;return u===g}function l(f){let u=f.target;u.removeEventListener("dispose",l);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Eg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fn("WebGLRenderer: "+i+" extension not supported."),s}}}function Ag(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let d in v)t.update(v[d],n.ARRAY_BUFFER)}function p(g){let v=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=v!==null?v.count:d.count-1,w=d.count>=65535?zr:kr,T=new w(Math.ceil(_/3)*6,1),E=T.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,P=0;M<_;M+=3){let R=x[M+0],D=x[M+1],F=x[M+2];E[P++]=R,E[P++]=D,E[P++]=D,E[P++]=F,E[P++]=F,E[P++]=R}}else{m=d.version;for(let x=0,M=0;x<_;x+=3){let P=x+0,R=x+1,D=x+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=D,E[M++]=D,E[M++]=P}}T.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,T)}function f(g){let v=r.get(g);if(v){let d=g.index;d!==null&&v.version<d.version&&p(g)}else p(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Rg(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function l(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*a,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let v=0;for(let d=0;d<u;d++)v+=f[d];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pg(n,t,e){let i=new WeakMap,s=new $t;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;u===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let T=o.attributes.position.count*w,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*E*4*p),x=new Fr(b,T,E,p);x.type=wi,x.needsUpdate=!0;let M=w*4;for(let R=0;R<p;R++){let D=d[R],F=m[R],L=_[R],O=T*E*4*R;for(let G=0;G<D.count;G++){let $=G*M;u===!0&&(s.fromBufferAttribute(D,G),b[O+$+0]=s.x,b[O+$+1]=s.y,b[O+$+2]=s.z,b[O+$+3]=0),g===!0&&(s.fromBufferAttribute(F,G),b[O+$+4]=s.x,b[O+$+5]=s.y,b[O+$+6]=s.z,b[O+$+7]=0),v===!0&&(s.fromBufferAttribute(L,G),b[O+$+8]=s.x,b[O+$+9]=s.y,b[O+$+10]=s.z,b[O+$+11]=L.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new Gt(T,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,f=t.get(l,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Lg={[zl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function Dg(n,t,e,i,s,r){let a=new Ye(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ni;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let p=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new di(h,p),u=new or(-1,1,1,-1,0,1),g=null,v=null,d=!1,m,_=null,w=[],T=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let M=0;M<w.length;M++){let P=w[M];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){w=b,T=w.length>0&&w[0].isRenderPass===!0;let x=a.width,M=a.height;w.length>0&&o===null&&(o=new Ye(x,M,{type:_i,depthBuffer:!1,stencilBuffer:!1}),c=new Ye(x,M,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new In(x,M),r===!0&&(l.format=vn,l.type=Ts)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,M),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,x){if(d||b.toneMapping===ki&&w.length===0)return!1;if(_=x,x!==null){let M=x.width,P=x.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return T===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ki,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=m,d=!0;let x=performance.now(),M=(x-E)/1e3;E=x;let P=a,R=o;for(let D=0;D<w.length;D++){let F=w[D];F.enabled!==!1&&(F.render(b,R,P,M),F.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,p.defines={},ae.getTransfer(g)===ge&&(p.defines.SRGB_TRANSFER="");let D=Lg[v];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(_),b.render(f,u),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var kf=new fi,zf=new In(1,1),Hf=new Vr(1),Vf=new Fr,Gf=new bo,Wf=new Hr,xf=[],_f=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pc(n,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function Bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),Je(e,i)}}function kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),Je(e,i)}}function zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),Je(e,i)}}function Hg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Ic(n){return n.version===0&&(n.compareFunction=rh,n.needsUpdate=!0),n}function Zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ic(zf):r=kf,e.setTexture2D(t||r,s)}function Jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gf,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ic(Hf):r=Wf,e.setTextureCube(t||r,s)}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vf,s)}function Qg(n){switch(n){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return kg;case 35676:return zg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return qg;case 36294:return Xg;case 36295:return $g;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}function tv(n,t){n.uniform1fv(this.addr,t)}function ev(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function iv(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function nv(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function sv(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rv(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function av(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ov(n,t){n.uniform1iv(this.addr,t)}function cv(n,t){n.uniform2iv(this.addr,t)}function lv(n,t){n.uniform3iv(this.addr,t)}function hv(n,t){n.uniform4iv(this.addr,t)}function uv(n,t){n.uniform1uiv(this.addr,t)}function fv(n,t){n.uniform2uiv(this.addr,t)}function dv(n,t){n.uniform3uiv(this.addr,t)}function pv(n,t){n.uniform4uiv(this.addr,t)}function mv(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ic(zf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gv(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function vv(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ic(Hf):a=Wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xv(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function _v(n){switch(n){case 5126:return tv;case 35664:return ev;case 35665:return iv;case 35666:return nv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return fv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_v(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Sf(n,t){n.seq.push(t),n.map[t.id]=t}function yv(n,t,e){let i=n.name,s=i.length;for(dh.lastIndex=0;;){let r=dh.exec(i),a=dh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sf(e,l===void 0?new gh(o,n,t):new vh(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new xh(o),Sf(e,p)),e=p}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);yv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function wf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Mv=37297,bv=0;function Sv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tf=new Wt;function wv(n){ae._getMatrix(Tf,ae.workingColorSpace,n);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Nr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ef(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sv(n.getShaderSource(t),o)}else return r}function Tv(n,t){let e=wv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ev={[zl]:"Linear",[Hl]:"Reinhard",[Vl]:"Cineon",[Gl]:"ACESFilmic",[ql]:"AgX",[Xl]:"Neutral",[Wl]:"Custom"};function Av(n,t){let e=Ev[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new B;function Rv(){ae.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Pv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ha(n){return n!==""}function Af(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(Lv,Dv)}function Dv(n,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(Nv,Uv)}function Uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Fv={[Zr]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Ov(n){return Fv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bv={[es]:"ENVMAP_MODE_REFRACTION"};function kv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zv={[kl]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Hv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zv[n.combine]||"ENVMAP_BLENDING_NONE"}function Vv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ov(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kv(e),p=Hv(e),f=Cv(e),u=Pv(r),g=s.createProgram(),v,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ha).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ha).join(`
`),d.length>0&&(d+=`
`)):(v=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),d=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ki?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=_h(a),a=Af(a,e),a=Rf(a,e),o=_h(o),o=Af(o,e),o=Rf(o,e),a=Cf(a),o=Cf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+v+a,w=m+d+o,T=wf(s,s.VERTEX_SHADER,_),E=wf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(E)||"",O=D.trim(),G=F.trim(),$=L.trim(),V=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,E);else{let q=Ef(s,T,"vertex"),tt=Ef(s,E,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+tt)}else O!==""?zt("WebGLProgram: Program Info Log:",O):(G===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:$,prefix:d}})}s.deleteShader(T),s.deleteShader(E),x=new fr(s,g),M=Iv(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Mv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var Gv=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mh(t),e.set(t,i)),i}},Mh=class{constructor(t){this.id=Gv++,this.code=t,this.usedTimes=0}};function Wv(n){return n===is||n===ra||n===aa}function qv(n,t,e,i,s,r){let a=new Or,o=new yh,c=new Set,l=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,P,R,D,F){let L=R.fog,O=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||G,$),K=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=tt!==void 0?tt.length:0,wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let Yt,Z,ht,yt;if(K){let _t=_n[K];Yt=_t.vertexShader,Z=_t.fragmentShader}else{Yt=x.vertexShader,Z=x.fragmentShader;let _t=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,_t,jt),ht=_t.id,yt=jt.id}let Rt=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,Nt=!!x.map,le=!!x.matcap,fe=!!V,se=fe&&V.isPMREMTexture===!0,ft=!!x.aoMap,qt=!!x.lightMap,ee=!!x.bumpMap&&x.wireframe===!1,Xt=!!x.normalMap,Ve=!!x.displacementMap,Kt=!!x.emissiveMap,Le=!!x.metalnessMap,Ge=!!x.roughnessMap,ei=x.anisotropy>0,U=x.clearcoat>0,Oe=x.diffuseRoughness>0,me=x.dispersion>0,xe=x.retroreflectivity>0,ct=x.iridescence>0,De=x.sheen>0,Lt=x.transmission>0,Ht=ei&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,et=Oe&&!!x.diffuseRoughnessMap,j=ct&&!!x.iridescenceMap,lt=ct&&!!x.iridescenceThicknessMap,dt=De&&!!x.sheenColorMap,Y=De&&!!x.sheenRoughnessMap,J=!!x.specularMap,ut=!!x.specularColorMap,Tt=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,X=Lt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,vt=x.alphaTest>0,xt=!!x.alphaHash,Ot=!!x.extensions,nt=ki;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let Jt=se?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:le,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:se,envMapMaxLod:se?Jt.length-1:null,envMapSize:se?Jt[0].width:null,aoMap:ft,lightMap:qt,bumpMap:ee,normalMap:Xt,displacementMap:Ve,emissiveMap:Kt,normalMapObjectSpace:Xt&&x.normalMapType===Ku,normalMapTangentSpace:Xt&&x.normalMapType===ih,packedNormalMap:Xt&&x.normalMapType===ih&&Wv(x.normalMap.format),metalnessMap:Le,roughnessMap:Ge,anisotropy:ei,anisotropyMap:Ht,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Oe,diffuseRoughnessMap:et,dispersion:me,retroreflection:xe,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:De,sheenColorMap:dt,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ut,specularIntensityMap:Tt,transmission:Lt,transmissionMap:I,thicknessMap:X,gradientMap:it,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:xt,combine:x.combine,mapUv:Nt&&u(x.map.channel),aoMapUv:ft&&u(x.aoMap.channel),lightMapUv:qt&&u(x.lightMap.channel),bumpMapUv:ee&&u(x.bumpMap.channel),normalMapUv:Xt&&u(x.normalMap.channel),displacementMapUv:Ve&&u(x.displacementMap.channel),emissiveMapUv:Kt&&u(x.emissiveMap.channel),metalnessMapUv:Le&&u(x.metalnessMap.channel),roughnessMapUv:Ge&&u(x.roughnessMap.channel),anisotropyMapUv:Ht&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(x.sheenRoughnessMap.channel),specularMapUv:J&&u(x.specularMap.channel),specularColorMapUv:ut&&u(x.specularColorMap.channel),specularIntensityMapUv:Tt&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:X&&u(x.thicknessMap.channel),alphaMapUv:at&&u(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Xt||ei),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Nt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(d(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function d(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],P;if(M){let R=_n[M];P=uf.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new Vv(n,M,x,s),l.push(P),h.set(M,P)),P}function T(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:b}}function Xv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $v(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,v,d,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=g,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function c(f,u,g,v,d,m,_){_.reversedDepth===!0&&(d=-d);let w=o(f,u,g,v,d,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(f,u,g,v,d,m){let _=o(f,u,g,v,d,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||$v),i.length>1&&i.sort(u||If),s.length>1&&s.sort(u||If)}function p(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function Yv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Lf,n.set(i,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Kv=0;function jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qv(n){let t=new Zv,e=Jv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ie,a=new Ie;function o(l){let h=0,p=0,f=0,u=0,g=0,v=0,d=0,m=0,_=0,w=0,T=0,E=0,b=0,x=0,M=0,P=0;l.sort(jv);for(let D=0,F=l.length;D<F;D++){let L=l[D],O=L.color,G=L.intensity,$=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===is?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,p+=O.g*G,f+=O.b*G;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=V;let gt=q.getViewportCount();for(let wt=0;wt<gt;wt++)i.sunShadowMatrix[v+wt]=q.getMatrix(wt),i.sunShadowCascade[v+wt]=q._cascadeData[wt];v+=gt,g++}i.sun[u]=K,u++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[d]=tt,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=L.shadow.matrix,E++}i.directional[d]=K,d++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(O).multiplyScalar(G),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[_]=K;let q=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=q.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=V,x++}_++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(O).multiplyScalar(G),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=K,w++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=K,m++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(G),K.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[T]=K,T++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let R=i.hash;(R.sunLength!==u||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(i.sun.length=u,i.directional.length=d,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=T,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,R.sunLength=u,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=M,i.version=Kv++)}function c(l,h){let p=0,f=0,u=0,g=0,v=0,d=0,m=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let T=l[_];if(T.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),p++}else if(T.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(T.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(T.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:i}}function Df(n){let t=new Qv(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function c(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function tx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(n),t.set(s,[o])):r>=a.length?(o=new Df(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,nx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],sx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Nf=new Ie,la=new B,ph=new B;function rx(n,t,e){let i=new Ms,s=new Gt,r=new Gt,a=new $t,o=new Ao,c=new Ro,l={},h=e.maxTextureSize,p={[Qn]:si,[si]:Qn,[Te]:Te},f=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ex,fragmentShader:ix}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new ni;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new di(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let m=this.type;this.render=function(b,x,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Iu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=b.length;O<G;O++){let $=b[O],V=$.shadow;if(V===void 0){zt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===lr){if($.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ye(s.x,s.y,{format:is,type:_i,minFilter:je,magFilter:je,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new In(s.x,s.y,wi),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=dn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne}else $.isPointLight?(V.map=new ua(s.x),V.map.depthTexture=new Vr(s.x,Qi)):(V.map=new Ye(s.x,s.y),V.map.depthTexture=new In(s.x,s.y,Qi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=dn,this.type===Zr?(V.map.depthTexture.compareFunction=q?sh:nh,V.map.depthTexture.minFilter=je,V.map.depthTexture.magFilter=je):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,M);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let wt=0;wt<tt;wt++){let Yt=V.getCamera(wt);if($.isPointLight){let Z=V.camera,ht=V.matrix,yt=$.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),la.setFromMatrixPosition($.matrixWorld),Z.position.copy(la),ph.copy(Z.position),ph.add(nx[wt]),Z.up.copy(sx[wt]),Z.lookAt(ph),Z.updateMatrixWorld(),ht.makeTranslation(-la.x,-la.y,-la.z),Nf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Nf,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(wt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}i=V.getFrustum(wt),T(x,M,Yt,$,gt,this.type)}V.isPointLightShadow!==!0&&this.type===lr&&_(V,M),V.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(P,R,D)};function _(b,x){let M=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ye(s.x,s.y,{format:is,type:_i}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,u,v,null)}function w(b,x,M,P){let R=null,D=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,L=x.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let G=O[L];G===void 0&&(G=R.clone(),O[L]=G,x.addEventListener("dispose",E)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,P===lr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=M}return R}function T(b,x,M,P,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===lr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let O=t.update(b),G=b.material;if(Array.isArray(G)){let $=O.groups;for(let V=0,K=$.length;V<K;V++){let q=$[V],tt=G[q.materialIndex];if(tt&&tt.visible){let gt=w(b,tt,P,D);b.onBeforeShadow(n,b,x,M,O,gt,q),n.renderBufferDirect(M,null,O,gt,b,q),b.onAfterShadow(n,b,x,M,O,gt,q)}}}else if(G.visible){let $=w(b,G,P,D);b.onBeforeShadow(n,b,x,M,O,$,null),n.renderBufferDirect(M,null,O,$,b,null),b.onAfterShadow(n,b,x,M,O,$,null)}}let L=b.children;for(let O=0,G=L.length;O<G;O++)T(L[O],x,M,P,R,D)}function E(b){b.target.removeEventListener("dispose",E);for(let M in l){let P=l[M],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function ax(n,t){function e(){let I=!1,X=new $t,it=null,at=new $t(0,0,0,0);return{setMask:function(vt){it!==vt&&!I&&(n.colorMask(vt,vt,vt,vt),it=vt)},setLocked:function(vt){I=vt},setClear:function(vt,xt,Ot,nt,Jt){Jt===!0&&(vt*=nt,xt*=nt,Ot*=nt),X.set(vt,xt,Ot,nt),at.equals(X)===!1&&(n.clearColor(vt,xt,Ot,nt),at.copy(X))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,it=null,at=null,vt=null;return{setReversed:function(xt){if(X!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),X=xt;let nt=vt;vt=null,this.setClear(nt)}},getReversed:function(){return X},setTest:function(xt){xt?ot(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(xt){it!==xt&&!I&&(n.depthMask(xt),it=xt)},setFunc:function(xt){if(X&&(xt=lf[xt]),at!==xt){switch(xt){case lo:n.depthFunc(n.NEVER);break;case ho:n.depthFunc(n.ALWAYS);break;case uo:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case fo:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=xt}},setLocked:function(xt){I=xt},setClear:function(xt){vt!==xt&&(vt=xt,X&&(xt=1-xt),n.clearDepth(xt))},reset:function(){I=!1,it=null,at=null,vt=null,X=!1}}}function s(){let I=!1,X=null,it=null,at=null,vt=null,xt=null,Ot=null,nt=null,Jt=null;return{setTest:function(Pt){I||(Pt?ot(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Pt){X!==Pt&&!I&&(n.stencilMask(Pt),X=Pt)},setFunc:function(Pt,_t,jt){(it!==Pt||at!==_t||vt!==jt)&&(n.stencilFunc(Pt,_t,jt),it=Pt,at=_t,vt=jt)},setOp:function(Pt,_t,jt){(xt!==Pt||Ot!==_t||nt!==jt)&&(n.stencilOp(Pt,_t,jt),xt=Pt,Ot=_t,nt=jt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Jt!==Pt&&(n.clearStencil(Pt),Jt=Pt)},reset:function(){I=!1,X=null,it=null,at=null,vt=null,xt=null,Ot=null,nt=null,Jt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},p={},f={},u=new WeakMap,g=[],v=null,d=!1,m=null,_=null,w=null,T=null,E=null,b=null,x=null,M=new Zt(0,0,0),P=0,R=!1,D=null,F=null,L=null,O=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=K>=2);let tt=null,gt={},wt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),Z=new $t().fromArray(wt),ht=new $t().fromArray(Yt);function yt(I,X,it,at){let vt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(I,xt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<it;Ot++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(X+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return xt}let Rt={};Rt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(n.DEPTH_TEST),a.setFunc(js),Xt(!1),Ve(Nl),ot(n.CULL_FACE),qt(ws);function ot(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Re(I,X){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[I]===X?!1:(n.bindFramebuffer(I,X),f[I]=X,!0)}function Nt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function le(I,X){let it=g,at=!1;if(I){it=u.get(X),it===void 0&&(it=[],u.set(X,it));let vt=I.textures;if(it.length!==vt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ot=vt.length;xt<Ot;xt++)it[xt]=n.COLOR_ATTACHMENT0+xt;it.length=vt.length,at=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,at=!0);at&&n.drawBuffers(it)}function fe(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let se={[gn]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};se[Nu]=n.MIN,se[Uu]=n.MAX;let ft={[Kr]:n.ZERO,[ts]:n.ONE,[Fu]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[zu]:n.DST_COLOR,[Bu]:n.DST_ALPHA,[Ou]:n.ONE_MINUS_SRC_COLOR,[jr]:n.ONE_MINUS_SRC_ALPHA,[Hu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Gu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[qu]:n.CONSTANT_ALPHA,[Xu]:n.ONE_MINUS_CONSTANT_ALPHA};function qt(I,X,it,at,vt,xt,Ot,nt,Jt,Pt){if(I===ws){d===!0&&(Ft(n.BLEND),d=!1);return}if(d===!1&&(ot(n.BLEND),d=!0),I!==Jr){if(I!==m||Pt!==R){if((_!==gn||E!==gn)&&(n.blendEquation(n.FUNC_ADD),_=gn,E=gn),Pt)switch(I){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",I);break}w=null,T=null,b=null,x=null,M.set(0,0,0),P=0,m=I,R=Pt}return}vt=vt||X,xt=xt||it,Ot=Ot||at,(X!==_||vt!==E)&&(n.blendEquationSeparate(se[X],se[vt]),_=X,E=vt),(it!==w||at!==T||xt!==b||Ot!==x)&&(n.blendFuncSeparate(ft[it],ft[at],ft[xt],ft[Ot]),w=it,T=at,b=xt,x=Ot),(nt.equals(M)===!1||Jt!==P)&&(n.blendColor(nt.r,nt.g,nt.b,Jt),M.copy(nt),P=Jt),m=I,R=!1}function ee(I,X){I.side===Te?Ft(n.CULL_FACE):ot(n.CULL_FACE);let it=I.side===si;X&&(it=!it),Xt(it),I.blending===hr&&I.transparent===!1?qt(ws):qt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function Ve(I){I!==Cu?(ot(n.CULL_FACE),I!==F&&(I===Nl?n.cullFace(n.BACK):I===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),F=I}function Kt(I){I!==L&&(V&&n.lineWidth(I),L=I)}function Le(I,X,it){I?(ot(n.POLYGON_OFFSET_FILL),(O!==X||G!==it)&&(O=X,G=it,a.getReversed()&&(X=-X,it=-it),n.polygonOffset(X,it))):Ft(n.POLYGON_OFFSET_FILL)}function Ge(I){I?ot(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function ei(I){I===void 0&&(I=n.TEXTURE0+$-1),tt!==I&&(n.activeTexture(I),tt=I)}function U(I,X,it){it===void 0&&(tt===null?it=n.TEXTURE0+$-1:it=tt);let at=gt[it];at===void 0&&(at={type:void 0,texture:void 0},gt[it]=at),(at.type!==I||at.texture!==X)&&(tt!==it&&(n.activeTexture(it),tt=it),n.bindTexture(I,X||Rt[I]),at.type=I,at.texture=X)}function Oe(){let I=gt[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function ct(){try{n.texSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function De(){try{n.texSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function A(){try{n.texStorage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function y(){try{n.texStorage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function k(){try{n.texImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function et(){try{n.texImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function j(I){return p[I]!==void 0?p[I]:n.getParameter(I)}function lt(I,X){p[I]!==X&&(n.pixelStorei(I,X),p[I]=X)}function dt(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Y(I){ht.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ht.copy(I))}function J(I,X){let it=l.get(X);it===void 0&&(it=new WeakMap,l.set(X,it));let at=it.get(I);at===void 0&&(at=n.getUniformBlockIndex(X,I.name),n.uniformBlockBinding(X,at,at),it.set(I,at))}function ut(I,X,it){let vt=l.get(X).get(I);c[vt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,it),c[vt]=it)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},tt=null,gt={},f={},c={},u=new WeakMap,g=[],v=null,d=!1,m=null,_=null,w=null,T=null,E=null,b=null,x=null,M=new Zt(0,0,0),P=0,R=!1,D=null,F=null,L=null,O=null,G=null,Z.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Ft,bindFramebuffer:Re,getBoundFramebuffer:Nt,drawBuffers:le,useProgram:fe,setBlending:qt,setMaterial:ee,setFlipSided:Xt,setCullFace:Ve,setLineWidth:Kt,setPolygonOffset:Le,setScissorTest:Ge,activeTexture:ei,bindTexture:U,unbindTexture:Oe,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:k,texImage3D:et,pixelStorei:lt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:y,texSubImage2D:ct,texSubImage3D:De,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ht,scissor:dt,viewport:Y,reset:Tt}}function ox(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap,p=new Set,f,u=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):tr("canvas")}function _(A,y,k){let et=1,j=Ht(A);if((j.width>k||j.height>k)&&(et=k/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(et*j.width),dt=Math.floor(et*j.height);f===void 0&&(f=m(lt,dt));let Y=y?m(lt,dt):f;return Y.width=lt,Y.height=dt,Y.getContext("2d").drawImage(A,0,0,lt,dt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+dt+")."),Y}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,y,k,et,j,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8),k===n.UNSIGNED_SHORT&&dt&&(Y=dt.R16_EXT),k===n.SHORT&&dt&&(Y=dt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),y===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8),k===n.UNSIGNED_SHORT&&dt&&(Y=dt.RG16_EXT),k===n.SHORT&&dt&&(Y=dt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(k===n.UNSIGNED_SHORT&&dt&&(Y=dt.RGB16_EXT),k===n.SHORT&&dt&&(Y=dt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){let J=lt?Nr:ae.getTransfer(j);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=J===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&dt&&(Y=dt.RGBA16_EXT),k===n.SHORT&&dt&&(Y=dt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,y){let k;return A?y===null||y===Qi||y===Ts?k=n.DEPTH24_STENCIL8:y===wi?k=n.DEPTH32F_STENCIL8:y===ur&&(k=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Qi||y===Ts?k=n.DEPTH_COMPONENT24:y===wi?k=n.DEPTH_COMPONENT32F:y===ur&&(k=n.DEPTH_COMPONENT16),k}function M(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ne&&A.minFilter!==je?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){let y=new WeakRef(A);i.get(A).__ref=y,g.add(y),v.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function D(A){L(A.target)}function F(A){O(A.target)}function L(A){A.removeEventListener("dispose",D),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),K(A)}function G(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):L(y))}g.clear(),p.clear()}function $(A){let y=i.get(A);if(y.__webglInit===void 0)return;let k=A.source,et=u.get(k);if(et){let j=et[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(A),Object.keys(et).length===0&&u.delete(k)}i.remove(A)}function V(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let k=A.source,et=u.get(k);delete et[y.__cacheKey],a.memory.textures--}function K(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&L(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let lt=0;lt<y.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(y.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,lt=et.length;j<lt;j++){let dt=i.get(et[j]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(A)}let q=0;function tt(){q=0}function gt(){return q}function wt(A){q=A}function Yt(){let A=q;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ht(A,y){let k=i.get(A);if(A.isVideoTexture&&De(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let et=A.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function yt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){qt(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function Rt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){qt(k,A,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function ot(A,y){let k=i.get(A);if(A.version>0&&k.__version!==A.version){ee(k,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let Ft={[Qs]:n.REPEAT,[un]:n.CLAMP_TO_EDGE,[vo]:n.MIRRORED_REPEAT},Re={[Ne]:n.NEAREST,[zo]:n.NEAREST_MIPMAP_NEAREST,[Yl]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[Zu]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},Nt={[Qu]:n.NEVER,[rh]:n.ALWAYS,[tf]:n.LESS,[nh]:n.LEQUAL,[ef]:n.EQUAL,[sh]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function le(A,y){let k=y.magFilter,et=y.minFilter;if(y.type===wi&&y.format!==dn&&y.format!==vn&&t.has("OES_texture_float_linear")===!1&&((k!==Ne||et!==Ne&&et!==zo)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ne,et=et!==Ne&&et!==je&&y.mipmaps.length>0?zo:Ne),n.texParameteri(A,n.TEXTURE_WRAP_S,Ft[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ft[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ft[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Re[k]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Re[et]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ne||y.minFilter!==Yl&&y.minFilter!==ji||y.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function fe(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),P(y));let et=y.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let lt=Z(y);if(lt!==A.__cacheKey){j[lt]===void 0&&(j[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[lt].usedTimes++;let dt=j[A.__cacheKey];dt!==void 0&&(j[A.__cacheKey].usedTimes--,dt.usedTimes===0&&V(y)),A.__cacheKey=lt,A.__webglTexture=j[lt].texture}return k}function se(A,y,k){return Math.floor(Math.floor(A/k)/y)}function ft(A,y,k,et){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,et,y.data);else{lt.sort((Tt,I)=>Tt.start-I.start);let dt=0;for(let Tt=1;Tt<lt.length;Tt++){let I=lt[dt],X=lt[Tt],it=I.start+I.count,at=se(X.start,y.width,4),vt=se(I.start,y.width,4);X.start<=it+1&&at===vt&&se(X.start+X.count-1,y.width,4)===at?I.count=Math.max(I.count,X.start+X.count-I.start):(++dt,lt[dt]=X)}lt.length=dt+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Tt=0,I=lt.length;Tt<I;Tt++){let X=lt[Tt],it=Math.floor(X.start/4),at=Math.ceil(X.count/4),vt=it%y.width,xt=Math.floor(it/y.width),Ot=at,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(n.TEXTURE_2D,0,vt,xt,Ot,nt,k,et,y.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function qt(A,y,k){let et=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=n.TEXTURE_3D);let j=fe(A,y),lt=y.source;e.bindTexture(et,A.__webglTexture,n.TEXTURE0+k);let dt=i.get(lt);if(lt.version!==dt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=ae.getPrimaries(ae.workingColorSpace),Jt=y.colorSpace===Ii?null:ae.getPrimaries(y.colorSpace),Pt=y.colorSpace===Ii||nt===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let J=_(y.image,!1,s.maxTextureSize);J=Lt(y,J);let ut=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),I=b(y.internalFormat,ut,Tt,y.normalized,y.colorSpace,y.isVideoTexture);le(et,y);let X,it=y.mipmaps,at=y.isVideoTexture!==!0,vt=dt.__version===void 0||j===!0,xt=lt.dataReady,Ot=M(y,J);if(y.isDepthTexture)I=x(y.format===vn,y.type),vt&&(at?e.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ut,Tt,null));else if(y.isDataTexture)if(it.length>0){at&&vt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,it[0].width,it[0].height);for(let nt=0,Jt=it.length;nt<Jt;nt++)X=it[nt],at?xt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ut,Tt,X.data):e.texImage2D(n.TEXTURE_2D,nt,I,X.width,X.height,0,ut,Tt,X.data);y.generateMipmaps=!1}else at?(vt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,J.width,J.height),xt&&ft(y,J,ut,Tt)):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ut,Tt,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){at&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,I,it[0].width,it[0].height,J.depth);for(let nt=0,Jt=it.length;nt<Jt;nt++)if(X=it[nt],y.format!==Pi)if(ut!==null)if(at){if(xt)if(y.layerUpdates.size>0){let Pt=fh(X.width,X.height,y.format,y.type);for(let _t of y.layerUpdates){let jt=X.data.subarray(_t*Pt/X.data.BYTES_PER_ELEMENT,(_t+1)*Pt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,_t,X.width,X.height,1,ut,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,J.depth,ut,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,I,X.width,X.height,J.depth,0,X.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,J.depth,ut,Tt,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,I,X.width,X.height,J.depth,0,ut,Tt,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{at&&vt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,it[0].width,it[0].height);for(let nt=0,Jt=it.length;nt<Jt;nt++)X=it[nt],y.format!==Pi?ut!==null?at?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ut,X.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,I,X.width,X.height,0,X.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ut,Tt,X.data):e.texImage2D(n.TEXTURE_2D,nt,I,X.width,X.height,0,ut,Tt,X.data)}else if(y.isDataArrayTexture)if(at){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,I,J.width,J.height,J.depth),xt)if(y.layerUpdates.size>0){let nt=fh(J.width,J.height,y.format,y.type);for(let Jt of y.layerUpdates){let Pt=J.data.subarray(Jt*nt/J.data.BYTES_PER_ELEMENT,(Jt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Jt,J.width,J.height,1,ut,Tt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,Tt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ut,Tt,J.data);else if(y.isData3DTexture)at?(vt&&e.texStorage3D(n.TEXTURE_3D,Ot,I,J.width,J.height,J.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,Tt,J.data)):e.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ut,Tt,J.data);else if(y.isFramebufferTexture){if(vt)if(at)e.texStorage2D(n.TEXTURE_2D,Ot,I,J.width,J.height);else{let nt=J.width,Jt=J.height;for(let Pt=0;Pt<Ot;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,nt,Jt,0,ut,Tt,null),nt>>=1,Jt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),p.add(y),nt.onpaint=jt=>{let We=jt.changedElements;for(let qi of p)We.includes(qi.image)&&(qi.needsUpdate=!0)},nt.requestPaint();return}let Jt;try{Jt=nt.getElementImageDefaultSize(J)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;nt.requestPaint();return}let Pt=Math.ceil(Jt.width),_t=Math.ceil(Jt.height);if(Pt===0||_t===0)return;(vt||A.__width!==Pt||A.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Pt,A.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Pt,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&vt){let nt=Ht(it[0]);e.texStorage2D(n.TEXTURE_2D,Ot,I,nt.width,nt.height)}for(let nt=0,Jt=it.length;nt<Jt;nt++)X=it[nt],at?xt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut,Tt,X):e.texImage2D(n.TEXTURE_2D,nt,I,ut,Tt,X);y.generateMipmaps=!1}else if(at){if(vt){let nt=Ht(J);e.texStorage2D(n.TEXTURE_2D,Ot,I,nt.width,nt.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,Tt,J)}else e.texImage2D(n.TEXTURE_2D,0,I,ut,Tt,J);w(y)&&y.mipmapsAutoUpdate===!0&&T(et),dt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ee(A,y,k){if(y.image.length!==6)return;let et=fe(A,y),j=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let lt=i.get(j);if(j.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+k);let dt=ae.getPrimaries(ae.workingColorSpace),Y=y.colorSpace===Ii?null:ae.getPrimaries(y.colorSpace),J=y.colorSpace===Ii||dt===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,Tt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!ut&&!Tt?I[_t]=_(y.image[_t],!0,s.maxCubemapSize):I[_t]=Tt?y.image[_t].image:y.image[_t],I[_t]=Lt(y,I[_t]);let X=I[0],it=r.convert(y.format,y.colorSpace),at=r.convert(y.type),vt=b(y.internalFormat,it,at,y.normalized,y.colorSpace),xt=y.isVideoTexture!==!0,Ot=lt.__version===void 0||et===!0,nt=j.dataReady,Jt=M(y,X);le(n.TEXTURE_CUBE_MAP,y);let Pt;if(y.isDepthTexture){if(vt=x(y.format===vn,y.type),Ot)if(xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,X.width,X.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,vt,X.width,X.height,0,it,at,null)}else if(ut){xt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,vt,X.width,X.height);for(let _t=0;_t<6;_t++){Pt=I[_t].mipmaps;for(let jt=0;jt<Pt.length;jt++){let We=Pt[jt];y.format!==Pi?it!==null?xt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,We.width,We.height,it,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,vt,We.width,We.height,0,We.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,We.width,We.height,it,at,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,vt,We.width,We.height,0,it,at,We.data)}}}else{if(Pt=y.mipmaps,xt&&Ot){Pt.length>0&&Jt++;let _t=Ht(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,vt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){xt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,it,at,I[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,vt,I[_t].width,I[_t].height,0,it,at,I[_t].data);for(let jt=0;jt<Pt.length;jt++){let qi=Pt[jt].image[_t].image;xt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,qi.width,qi.height,it,at,qi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,vt,qi.width,qi.height,0,it,at,qi.data)}}else{xt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,it,at,I[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,vt,it,at,I[_t]);for(let jt=0;jt<Pt.length;jt++){let We=Pt[jt];xt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,it,at,We.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,vt,it,at,We.image[_t])}}}w(y)&&y.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),lt.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Xt(A,y,k,et,j,lt){let dt=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),J=b(k.internalFormat,dt,Y,k.normalized,k.colorSpace),ut=i.get(y),Tt=i.get(k);if(Tt.__renderTarget=y,!ut.__hasExternalTextures){let I=Math.max(1,y.width>>lt),X=Math.max(1,y.height>>lt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,J,I,X,y.depth,0,dt,Y,null):e.texImage2D(j,lt,J,I,X,0,dt,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,j,Tt.__webglTexture,0,xe(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,j,Tt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let et=y.depthTexture,j=et&&et.isDepthTexture?et.type:null,lt=x(y.stencilBuffer,j),dt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(y),lt,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(y),lt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,lt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,A)}else{let et=y.textures;for(let j=0;j<et.length;j++){let lt=et[j],dt=r.convert(lt.format,lt.colorSpace),Y=r.convert(lt.type),J=b(lt.internalFormat,dt,Y,lt.normalized,lt.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(y),J,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(y),J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(A,y,k){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(y.depthTexture);j.__renderTarget=y;let lt=et?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),et?ot(y.depthTexture,0):ht(y.depthTexture,0);let dt=j.__webglTexture,Y=xe(y),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ut=y.depthTexture.format===vn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===dn)ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,J,dt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ut,J,dt,0);else if(y.depthTexture.format===vn)ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,J,dt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ut,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(A){let y=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=et}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Kt(y.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Kt(y.__webglFramebuffer[0],A,0):Kt(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=n.createRenderbuffer(),Ve(y.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ve(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(A,y,k){let et=i.get(A);y!==void 0&&Xt(et.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Le(A)}function ei(A){let y=A.texture,k=i.get(A),et=i.get(y);A.addEventListener("dispose",F),P(A);let j=A.textures,lt=A.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=y.version,a.memory.textures++),lt){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[Y][J]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Y=0,J=j.length;Y<J;Y++){let ut=i.get(j[Y]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let J=j[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let ut=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),I=b(J.internalFormat,ut,Tt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,I,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),le(n.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Xt(k.__webglFramebuffer[Y][J],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Xt(k.__webglFramebuffer[Y],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(y)?T(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Y=0,J=j.length;Y<J;Y++){let ut=j[Y],Tt=i.get(ut),I=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),le(I,ut),Xt(k.__webglFramebuffer,A,ut,n.COLOR_ATTACHMENT0+Y,I,0),w(ut)&&T(I)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),le(Y,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Xt(k.__webglFramebuffer[J],A,y,n.COLOR_ATTACHMENT0,Y,J);else Xt(k.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,Y,0);w(y)?T(Y):y.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Le(A)}function U(A){let y=A.textures;for(let k=0,et=y.length;k<et;k++){let j=y[k];if(w(j)&&j.mipmapsAutoUpdate===!0){let lt=E(A),dt=i.get(j).__webglTexture;e.bindTexture(lt,dt),T(lt),e.unbindTexture()}}}let Oe=[];function me(A){if(A.samples>0){if(ct(A)===!1){let y=A.textures,k=A.width,et=A.height,j=n.COLOR_BUFFER_BIT,lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(A),Y=y.length>1;if(Y)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(y[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,k,et,0,0,k,et,j,n.NEAREST),c===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Oe.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(y[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function xe(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Lt(A,y){let k=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==xs&&k!==Ii&&(ae.getTransfer(k)===ge?(et!==Pi||j!==Ci)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",k)),y}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Yt,this.resetTextureUnits=tt,this.getTextureUnits=gt,this.setTextureUnits=wt,this.setTexture2D=ht,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=ot,this.rebindTextures=Ge,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=ct,this.dispose=G}function cx(n,t){function e(i,s=Ii){let r,a=ae.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zl)return n.BYTE;if(i===Jl)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===Ho)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===Ql)return n.ALPHA;if(i===th)return n.RGB;if(i===Pi)return n.RGBA;if(i===dn)return n.DEPTH_COMPONENT;if(i===vn)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===Wo)return n.RED_INTEGER;if(i===is)return n.RG;if(i===qo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===ea||i===ia||i===na||i===sa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Yo||i===Zo||i===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===jo||i===Qo||i===tc||i===ec||i===ra||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===jo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tc)return r.COMPRESSED_R11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nc||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===xc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===Mc||i===aa||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ue({vertexShader:lx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new di(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends pn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",d=new bh,m={},_=e.getContextAttributes(),w=null,T=null,E=[],b=[],x=new Gt,M=null,P=null,R=new ui;R.viewport=new $t;let D=new ui;D.viewport=new $t;let F=[R,D],L=new ko,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=E[Z];return ht===void 0&&(ht=new nr,E[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=E[Z];return ht===void 0&&(ht=new nr,E[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=E[Z];return ht===void 0&&(ht=new nr,E[Z]=ht),ht.getHandSpace()};function $(Z){let ht=b.indexOf(Z.inputSource);if(ht===-1)return;let yt=E[ht];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ht=b[Z];ht!==null&&(b[Z]=null,E[Z].disconnect(ht))}O=null,G=null,d.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(w),u=null,f=null,p=null,s=null,T=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?vn:dn,Rt=_.stencil?Ts:Qi);let Ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Ye(f.textureWidth,f.textureHeight,{format:Pi,type:Ci,depthTexture:new In(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Ye(u.framebufferWidth,u.framebufferHeight,{format:Pi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(Z){for(let ht=0;ht<Z.removed.length;ht++){let yt=Z.removed[ht],Rt=b.indexOf(yt);Rt>=0&&(b[Rt]=null,E[Rt].disconnect(yt))}for(let ht=0;ht<Z.added.length;ht++){let yt=Z.added[ht],Rt=b.indexOf(yt);if(Rt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=b.length){b.push(yt),Rt=Ft;break}else if(b[Ft]===null){b[Ft]=yt,Rt=Ft;break}if(Rt===-1)break}let ot=E[Rt];ot&&ot.connect(yt)}}function q(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ht=Z.near,yt=Z.far;d.texture!==null&&(d.depthNear>0&&(ht=d.depthNear),d.depthFar>0&&(yt=d.depthFar)),L.near=D.near=R.near=ht,L.far=D.far=R.far=yt,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Rt=Z.parent,ot=L.cameras;q(L,Rt);for(let Ft=0;Ft<ot.length;Ft++)q(ot[Ft],Rt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,L,Rt)};function tt(Z,ht,yt){yt===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_o*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let gt=null;function wt(Z,ht){if(h=ht.getViewerPose(l||a),g=ht,h!==null){let yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let Rt=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let Nt=0;Nt<yt.length;Nt++){let le=yt[Nt],fe=null;if(u!==null)fe=u.getViewport(le);else{let ft=p.getViewSubImage(f,le);fe=ft.viewport,Nt===0&&(t.setRenderTargetTextures(T,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(T))}let se=F[Nt];se===void 0&&(se=new ui,se.layers.enable(Nt),se.viewport=new $t,F[Nt]=se),se.matrix.fromArray(le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(fe.x,fe.y,fe.width,fe.height),Nt===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(se)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let Nt=p.getDepthInformation(yt[0]);Nt&&Nt.isValid&&Nt.texture&&d.init(Nt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),p=i.getBinding();for(let Nt=0;Nt<yt.length;Nt++){let le=yt[Nt].camera;if(le){let fe=m[le];fe||(fe=new Gr,m[le]=fe);let se=p.getCameraImage(le);fe.sourceTexture=se}}}}for(let yt=0;yt<E.length;yt++){let Rt=b[yt],ot=E[yt];Rt!==null&&ot!==void 0&&ot.update(Rt,ht,l||a)}gt&&gt(Z,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Yt=new Uf;Yt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},ux=new Ie,qf=new Wt;qf.set(-1,0,0,0,1,0,0,0,1);function fx(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,lh(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,w,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),p(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&u(d,m,T)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,_,w):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===si&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===si&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,T=_.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(qf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,_,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=w*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function p(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function u(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dx(n,t,e,i){let s={},r={};function a(_,w){let T=w.program;i.uniformBlockBinding(_,T,s[_.id])}function o(_,w){let T=s[_.id];T===void 0&&(g(_),T=c(_),s[_.id]=T,_.addEventListener("dispose",d));let E=w.program;i.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let w=n.createBuffer(),T=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],T=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=T.length;b<x;b++){let M=T[b];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],b,P,E);else h(M,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,T,E){if(f(_,w,T,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let R=x[P],D=v(R,!0);p(R,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function p(_,w,T){typeof _=="number"||typeof _=="boolean"?w[T]=_:_.isMatrix3?(w[T]=_.elements[0],w[T+1]=_.elements[1],w[T+2]=_.elements[2],w[T+3]=0,w[T+4]=_.elements[3],w[T+5]=_.elements[4],w[T+6]=_.elements[5],w[T+7]=0,w[T+8]=_.elements[6],w[T+9]=_.elements[7],w[T+10]=_.elements[8],w[T+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-T),T):_.toArray(w,T)}function f(_,w,T,E){let b=_.value,x=w+"_"+T;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let M=E[x],P=!1;for(let R=0;R<b.length;R++)u(b[R],M,R)===!0&&(P=!0);return P}return u(b,E,x)}function u(_,w,T){if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{let E=w[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,T=0,E=16;for(let x=0,M=w.length;x<M;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=P.length;R<D;R++){let F=P[R],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(w[x])||Array.isArray(F.value),G=T;for(let V=0,K=L.length;V<K;V++){let q=L[V],tt=v(q,O),gt=T%E,wt=gt%tt.boundary,Yt=gt+wt;T+=wt,Yt!==0&&E-Yt<tt.storage&&(T+=E-Yt),V===0&&(G=T),T+=tt.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((T-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=T%E;return b>0&&(T+=E-b),_.__size=T,_.__cache={},this}function v(_,w){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function d(_){let w=_.target;w.removeEventListener("dispose",d),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function mx(){return xn===null&&(xn=new rr(px,16,16,is,_i),xn.name="DFG_LUT",xn.minFilter=je,xn.magFilter=je,xn.wrapS=un,xn.wrapT=un,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var Cc=class{constructor(t={}){let{canvas:e=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ci}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=u,d=new Set([Xo,qo,Wo]),m=new Set([Ci,Qi,ur,Ts,Vo,Go]),_=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=ii;let $=0,V=0,K=null,q=-1,tt=null,gt=new $t,wt=new $t,Yt=null,Z=new Zt(0),ht=0,yt=e.width,Rt=e.height,ot=1,Ft=null,Re=null,Nt=new $t(0,0,yt,Rt),le=new $t(0,0,yt,Rt),fe=!1,se=new Ms,ft=new To,qt=!1,ee=!1,Xt=new Ie,Ve=new B,Kt=new $t,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ei(){return K===null?ot:1}let U=i;function Oe(S,N){return e.getContext(S,N)}let me,xe,ct,De,Lt,Ht,A,y,k,et,j,lt,dt,Y,J,ut,Tt,I,X,it,at,vt,xt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let N="webgl2";if(U=Oe(N,S),U===null)throw Oe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(S){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt("WebGLRenderer: "+S.message),S}function Ot(){me=new Eg(U),me.init(),at=new cx(U,me),xe=new mg(U,me,t,at),ct=new ax(U,me),xe.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),G=U.createFramebuffer(),De=new Cg(U),Lt=new Xv,Ht=new ox(U,me,ct,Lt,xe,at,De),A=new Tg(R),y=new Rp(U),vt=new dg(U,y),k=new Ag(U,y,De,vt),et=new Ig(U,k,y,vt,De),I=new Pg(U,xe,Ht),J=new gg(Lt),j=new qv(R,A,me,xe,vt,J),lt=new fx(R,Lt),dt=new Yv,Y=new tx(me),Tt=new fg(R,A,ct,et,g,c),ut=new rx(R,et,xe),xt=new dx(U,De,xe,ct),X=new pg(U,me,De),it=new Rg(U,me,De),De.programs=j.programs,R.capabilities=xe,R.extensions=me,R.properties=Lt,R.renderLists=dt,R.shadowMap=ut,R.state=ct,R.info=De}v!==Ci&&(P=new Dg(v,e.width,e.height,o,s,r));let nt=new Sh(R,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S===void 0||S===ot||(ot=S,this.setSize(yt,Rt,!1))},this.getSize=function(S){return S.set(yt,Rt)},this.setSize=function(S,N,W=!0){if(nt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=S,Rt=N,e.width=Math.floor(S*ot),e.height=Math.floor(N*ot),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(yt*ot,Rt*ot).floor()},this.setDrawingBufferSize=function(S,N,W){yt=S,Rt=N,ot=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===Ci){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(gt)},this.getViewport=function(S){return S.copy(Nt)},this.setViewport=function(S,N,W,z){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,N,W,z),ct.viewport(gt.copy(Nt).multiplyScalar(ei()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,N,W,z){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,N,W,z),ct.scissor(wt.copy(le).multiplyScalar(ei()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){ct.setScissorTest(fe=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let z=0;if(S){let H=!1;if(K!==null){let pt=K.texture.format;H=d.has(pt)}if(H){let pt=K.texture.type,Et=m.has(pt),mt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Dt=mt.r,kt=mt.g,re=mt.b;Et?(_[0]=Dt,_[1]=kt,_[2]=re,_[3]=bt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Dt,w[1]=kt,w[2]=re,w[3]=bt,U.clearBufferiv(U.COLOR,0,w))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),Tt.dispose(),dt.dispose(),Y.dispose(),Ht.dispose(),Lt.dispose(),A.dispose(),et.dispose(),k.dispose(),vt.dispose(),xt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$h),nt.removeEventListener("sessionend",Yh),hs.stop()};function Jt(S){S.preventDefault(),oh("WebGLRenderer: Context Lost."),D=!0}function Pt(){oh("WebGLRenderer: Context Restored."),D=!1;let S=De.autoReset,N=ut.enabled,W=ut.autoUpdate,z=ut.needsUpdate,H=ut.type;Ot(),De.autoReset=S,ut.enabled=N,ut.autoUpdate=W,ut.needsUpdate=z,ut.type=H}function _t(S){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function jt(S){let N=S.target;N.removeEventListener("dispose",jt),We(N)}function We(S){qi(S),Lt.remove(S)}function qi(S){let N=Lt.get(S).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,z,H,pt){N===null&&(N=Le);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,mt=Od(S,N,W,z,H);ct.setMaterial(z,Et);let bt=W.index,Dt=1;if(z.wireframe===!0){if(bt=k.getWireframeAttribute(W),bt===void 0)return;Dt=2}let kt=W.drawRange,re=W.attributes.position,Ct=kt.start*Dt,ie=(kt.start+kt.count)*Dt;pt!==null&&(Ct=Math.max(Ct,pt.start*Dt),ie=Math.min(ie,(pt.start+pt.count)*Dt)),bt!==null?(Ct=Math.max(Ct,0),ie=Math.min(ie,bt.count)):re!=null&&(Ct=Math.max(Ct,0),ie=Math.min(ie,re.count));let Be=ie-Ct;if(Be<0||Be===1/0)return;vt.setup(H,z,mt,W,bt);let we,ye=X;if(bt!==null&&(we=y.get(bt),ye=it,ye.setIndex(we)),H.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*ei()),ye.setMode(U.LINES)):ye.setMode(U.TRIANGLES);else if(H.isLine){let oi=z.linewidth;oi===void 0&&(oi=1),ct.setLineWidth(oi*ei()),H.isLineSegments?ye.setMode(U.LINES):H.isLineLoop?ye.setMode(U.LINE_LOOP):ye.setMode(U.LINE_STRIP)}else H.isPoints?ye.setMode(U.POINTS):H.isSprite&&ye.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let oi=H._multiDrawStarts,At=H._multiDrawCounts,xi=H._multiDrawCount,pe=bt?y.get(bt).bytesPerElement:1,us=Lt.get(z).currentProgram.getUniforms();for(let ci=0;ci<xi;ci++)us.setValue(U,"_gl_DrawID",ci),ye.render(oi[ci]/pe,At[ci])}else if(H.isInstancedMesh)ye.renderInstances(Ct,Be,H.count);else if(W.isInstancedBufferGeometry){let oi=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,oi);ye.renderInstances(Ct,Be,At)}else ye.render(Ct,Be)};function Xh(S,N,W,z){F!==null&&S.isNodeMaterial&&F.setObject(z,S),qt===!0&&J.setState(S,W,!1),S.transparent===!0&&S.side===Te&&S.forceSinglePass===!1?(S.side=si,S.needsUpdate=!0,Rr(S,N,z),S.side=Qn,S.needsUpdate=!0,Rr(S,N,z),S.side=Te):Rr(S,N,z)}this.compile=function(S,N,W=null){W===null&&(W=S),F!==null&&F.renderStart(S,N,W),b=Y.get(W),b.init(N),M.push(b),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),S!==W&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ee=this.localClippingEnabled,qt=J.init(this.clippingPlanes,ee),qt===!0&&J.setGlobalState(this.clippingPlanes,N),F!==null&&ut.render(b.state.shadowsArray,W,N);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pt=H.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){let mt=pt[Et];Xh(mt,W,N,H),z.add(mt)}else Xh(pt,W,N,H),z.add(pt)}),b=M.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(S,N,W=null){let z=this.compile(S,N,W);return new Promise(H=>{function pt(){if(z.forEach(function(Et){let bt=Lt.get(Et).currentProgram;(bt===void 0||bt.isReady())&&z.delete(Et)}),z.size===0){H(S);return}setTimeout(pt,10)}me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let il=null;function Ud(S){il&&il(S)}function $h(){hs.stop()}function Yh(){hs.start()}let hs=new Uf;hs.setAnimationLoop(Ud),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(S){il=S,nt.setAnimationLoop(S),S===null?hs.stop():hs.start()},nt.addEventListener("sessionstart",$h),nt.addEventListener("sessionend",Yh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(S,N);let W=nt.enabled===!0&&nt.isPresenting===!0,z=P!==null&&(K===null||W)&&P.begin(R,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,K),b=Y.get(S,M.length),b.init(N),b.state.textureUnits=Ht.getTextureUnits(),M.push(b),Xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ft.setFromArrayCamera(N):se.setFromProjectionMatrix(Xt,Oi,N.reversedDepth),ee=this.localClippingEnabled,qt=J.init(this.clippingPlanes,ee),E=dt.get(S,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&nl(Et,N,-1/0,R.sortObjects)}nl(S,N,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Ft,Re),Ge=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ge&&Tt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),qt===!0&&J.beginShadows();let H=b.state.shadowsArray;if(ut.render(H,S,N),qt===!0&&J.endShadows(),(z&&P.hasRenderPass())===!1){let Et=E.opaque,mt=E.transmissive;if(b.setupLights(),N.isArrayCamera){let bt=N.cameras;if(mt.length>0)for(let Dt=0,kt=bt.length;Dt<kt;Dt++){let re=bt[Dt];Jh(Et,mt,S,re)}Ge&&Tt.render(S);for(let Dt=0,kt=bt.length;Dt<kt;Dt++){let re=bt[Dt];Zh(E,S,re,re.viewport)}}else mt.length>0&&Jh(Et,mt,S,N),Ge&&Tt.render(S),Zh(E,S,N)}K!==null&&V===0&&(Ht.updateMultisampleRenderTarget(K),Ht.updateRenderTargetMipmap(K)),z&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),vt.resetDefaultState(),q=-1,tt=null,M.pop(),M.length>0?(b=M[M.length-1],Ht.setTextureUnits(b.state.textureUnits),qt===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function nl(S,N,W,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Et=N.isArrayCamera?ft:se;if(!S.frustumCulled||S.intersectsFrustum(Et)){z&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Xt);let mt=et.update(S),bt=S.material;bt.visible&&E.push(S,mt,bt,W,Kt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Et=N.isArrayCamera?ft:se;if(!S.frustumCulled||S.intersectsFrustum(Et)){let mt=et.update(S),bt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Kt.copy(mt.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(Xt)),Array.isArray(bt)){let Dt=mt.groups;for(let kt=0,re=Dt.length;kt<re;kt++){let Ct=Dt[kt],ie=bt[Ct.materialIndex];ie&&ie.visible&&E.push(S,mt,ie,W,Kt.z,Ct,N)}}else bt.visible&&E.push(S,mt,bt,W,Kt.z,null,N)}}}let pt=S.children;for(let Et=0,mt=pt.length;Et<mt;Et++)nl(pt[Et],N,W,z)}function Zh(S,N,W,z){let{opaque:H,transmissive:pt,transparent:Et}=S;b.setupLightsView(W),qt===!0&&J.setGlobalState(R.clippingPlanes,W),z&&ct.viewport(gt.copy(z)),H.length>0&&La(H,N,W),pt.length>0&&La(pt,N,W),Et.length>0&&La(Et,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Jh(S,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ct=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new Ye(1,1,{generateMipmaps:!0,type:Ct?_i:Ci,minFilter:ji,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let pt=b.state.transmissionRenderTarget[z.id],Et=z.viewport||gt;pt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(Z),ht=R.getClearAlpha(),ht<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&Tt.render(W);let kt=R.toneMapping;R.toneMapping=ki;let re=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),qt===!0&&J.setGlobalState(R.clippingPlanes,z),La(S,W,z),Ht.updateMultisampleRenderTarget(pt),Ht.updateRenderTargetMipmap(pt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ie=0,Be=N.length;ie<Be;ie++){let we=N[ie],{object:ye,geometry:oi,material:At,group:xi}=we;if(At.side===Te&&ye.layers.test(z.layers)){let pe=At.side;At.side=si,At.needsUpdate=!0,Kh(ye,W,z,oi,At,xi),At.side=pe,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ht.updateMultisampleRenderTarget(pt),Ht.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,bt,Dt),R.setClearColor(Z,ht),re!==void 0&&(z.viewport=re),R.toneMapping=kt}function La(S,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,pt=S.length;H<pt;H++){let Et=S[H],{object:mt,geometry:bt,group:Dt}=Et,kt=Et.material;kt.allowOverride===!0&&z!==null&&(kt=z),mt.layers.test(W.layers)&&Kh(mt,N,W,bt,kt,Dt)}}function Kh(S,N,W,z,H,pt){F!==null&&H.isNodeMaterial&&F.setObject(S,H),S.onBeforeRender(R,N,W,z,H,pt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,N,W,z,S,pt),H.transparent===!0&&H.side===Te&&H.forceSinglePass===!1?(H.side=si,H.needsUpdate=!0,R.renderBufferDirect(W,N,z,H,S,pt),H.side=Qn,H.needsUpdate=!0,R.renderBufferDirect(W,N,z,H,S,pt),H.side=Te):R.renderBufferDirect(W,N,z,H,S,pt),S.onAfterRender(R,N,W,z,H,pt)}function jh(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function Rr(S,N,W){N.isScene!==!0&&(N=Le);let z=Lt.get(S),H=b.state.lights,pt=b.state.shadowsArray,Et=H.state.version,mt=j.getParameters(S,H.state,pt,N,W,b.state.lightProbeGridArray),bt=j.getProgramCacheKey(mt),Dt=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,kt),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",jt),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let re=Dt.get(bt);if(re!==void 0){if(z.currentProgram===re&&z.lightsStateVersion===Et)return tu(S,mt),re}else mt.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,W,mt),S.onBeforeCompile(mt,R),re=j.acquireProgram(mt,bt),Dt.set(bt,re),z.uniforms=mt.uniforms;let Ct=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=J.uniform),tu(S,mt),z.needsLights=kd(S),z.lightsStateVersion=Et,z.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=jh(b.state.lightProbeGridArray),z.currentProgram=re,z.uniformsList=null,re}function Fd(S,N,W,z,H){let pt=Lt.get(S),Et=pt.currentProgram.id+","+z+","+H,mt=pt.programVariants.get(Et);return mt===void 0?(mt=Rr(S,N,W),pt.programVariants.set(Et,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=z,pt.toneMapping=H),mt}function Qh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=fr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function tu(S,N){let W=Lt.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Od(S,N,W,z,H){N.isScene!==!0&&(N=Le),Ht.resetTextureUnits();let pt=N.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,mt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ae.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=A.get(z.envMap||Et,bt),kt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,re=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color,we=ki;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(we=R.toneMapping);let ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oi=ye!==void 0?ye.length:0,At=Lt.get(z),xi=b.state.lights;if(qt===!0&&(ee===!0||S!==tt)){let Ce=S===tt&&z.id===q;J.setState(z,S,Ce)}let pe=!1,us=!1;z.version===At.__version?At.needsLights&&At.lightsStateVersion!==xi.state.version||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==Dt||z.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==re||At.morphTargets!==Ct||At.morphNormals!==ie||At.morphColors!==Be||At.morphTargetsCount!==oi||At.numLightProbeGrids!==jh(b.state.lightProbeGridArray)?pe=!0:(At.outputColorSpace!==mt||At.toneMapping!==we)&&(us=!0):(pe=!0,At.__version=z.version);let ci=At.currentProgram;(pe===!0||us===!0)&&(ci=us===!0?Fd(z,N,H,mt,we):Rr(z,N,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,ci,At));let Da=!1,Hn=!1,fs=!1,he=ci.getUniforms(),Ke=At.uniforms;if(ct.useProgram(ci.program)&&(Da=!0,Hn=!0,fs=!0),z.id!==q&&(q=z.id,Hn=!0),Da||tt!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",S.projectionMatrix),he.setValue(U,"viewMatrix",S.matrixWorldInverse);let $e=he.map.cameraPosition;$e!==void 0&&$e.setValue(U,Ve.setFromMatrixPosition(S.matrixWorld)),xe.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Hn=!0,fs=!0)}if(At.needsLights&&(xi.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",xi.state.sunShadowMap,Ht),xi.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",xi.state.directionalShadowMap,Ht),xi.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",xi.state.spotShadowMap,Ht),xi.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",xi.state.pointShadowMap,Ht)),H.isSkinnedMesh){he.setOptional(U,H,"bindMatrix"),he.setOptional(U,H,"bindMatrixInverse");let Ce=H.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(U,"boneTexture",Ce.boneTexture,Ht))}H.isBatchedMesh&&(he.setOptional(U,H,"batchingTexture"),he.setValue(U,"batchingTexture",H._matricesTexture,Ht),he.setOptional(U,H,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",H._indirectTexture,Ht),he.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",H._colorsTexture,Ht));let Xi=W.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&I.update(H,W,ci),(Hn||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,he.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=mx()),Hn){if(he.setValue(U,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Bd(Ke,fs),pt&&z.fog===!0&&lt.refreshFogUniforms(Ke,pt),lt.refreshMaterialUniforms(Ke,z,ot,Rt,b.state.transmissionRenderTarget[S.id]),At.needsLights&&At.numLightProbeGrids>0){let Ce=T,$e=0;for(let cn of b.state.lightProbeGridArray)cn.texture!==null&&(Ce.textures[$e]=cn.texture,Ce.min[$e]=cn.boundingBox.min,Ce.max[$e]=cn.boundingBox.max,Ce.resolution[$e]=cn.resolution,Ce.intensity[$e]=cn.intensity,$e++);for(let cn in Ce)Ce[cn].length=$e;Ke.probesSH.value=Ce.textures,Ke.probesMin.value=Ce.min,Ke.probesMax.value=Ce.max,Ke.probesResolution.value=Ce.resolution,Ke.probesIntensity.value=Ce.intensity}fr.upload(U,Qh(At),Ke,Ht)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fr.upload(U,Qh(At),Ke,Ht),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(U,"center",H.center),he.setValue(U,"modelViewMatrix",H.modelViewMatrix),he.setValue(U,"normalMatrix",H.normalMatrix),he.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ce=z.uniformsGroups;for(let $e=0,cn=Ce.length;$e<cn;$e++){let iu=Ce[$e];xt.update(iu,ci),xt.bind(iu,ci)}}return ci}function Bd(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function kd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,N,W){let z=Lt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=N,Lt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Lt.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){K=S,$=N,V=W;let z=null,H=!1,pt=!1;if(S){let mt=Lt.get(S);if(mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),gt.copy(S.viewport),wt.copy(S.scissor),Yt=S.scissorTest,ct.viewport(gt),ct.scissor(wt),ct.setScissorTest(Yt),q=-1;return}else if(mt.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(mt.__hasExternalTextures)Ht.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(mt.__boundDepthTexture!==kt){if(kt!==null&&Lt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let bt=S.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Dt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?z=Dt[N][W]:z=Dt[N],H=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?z=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[W]:z=Dt,gt.copy(S.viewport),wt.copy(S.scissor),Yt=S.scissorTest}else gt.copy(Nt).multiplyScalar(ot).round(),wt.copy(le).multiplyScalar(ot).round(),Yt=fe;if(W!==0&&(z=L),ct.bindFramebuffer(U.FRAMEBUFFER,z)&&ct.drawBuffers(S,z),ct.viewport(gt),ct.scissor(wt),ct.setScissorTest(Yt),H){let mt=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,W)}else if(pt){let mt=N;for(let bt=0;bt<S.textures.length;bt++){let Dt=Lt.get(S.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,W,mt)}}else if(S!==null&&W!==0){let mt=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,W)}q=-1};function eu(S){let N=Lt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=xe.textureFormatReadable(S.format),N.__typeReadable=xe.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,z,H,pt,Et,mt=0){if(!(S&&S.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,bt);try{let kt=S.textures[mt],re=kt.format,Ct=kt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let ie=eu(kt);if(ie.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&W>=0&&W<=S.height-H&&U.readPixels(N,W,z,H,at.convert(re),at.convert(Ct),pt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,z,H,pt,Et,mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt)if(N>=0&&N<=S.width-z&&W>=0&&W<=S.height-H){let Dt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,bt);let kt=S.textures[mt],re=kt.format,Ct=kt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let ie=eu(kt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(N,W,z,H,at.convert(re),at.convert(Ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);let we=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await cf(U,we,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(we),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let z=Math.pow(2,-W),H=Math.floor(S.image.width*z),pt=Math.floor(S.image.height*z),Et=N!==null?N.x:0,mt=N!==null?N.y:0;Ht.setTexture2D(S,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Et,mt,H,pt),ct.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,z=null,H=0,pt=0){let Et,mt,bt,Dt,kt,re,Ct,ie,Be,we=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(W!==null)Et=W.max.x-W.min.x,mt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,kt=W.min.y,re=W.isBox3?W.min.z:0;else{let he=Math.pow(2,-H);Et=Math.floor(S.width*he),mt=Math.floor(S.height*he),S.isDataArrayTexture?bt=we.depth:S.isData3DTexture?bt=Math.floor(we.depth*he):bt=1,Dt=0,kt=0,re=0}z!==null?(Ct=z.x,ie=z.y,Be=z.z):(Ct=0,ie=0,Be=0);let ye=at.convert(N.format),oi=at.convert(N.type),At;N.isData3DTexture?(Ht.setTexture3D(N,0),At=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),At=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),At=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let xi=ct.getParameter(U.UNPACK_ROW_LENGTH),pe=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),us=ct.getParameter(U.UNPACK_SKIP_PIXELS),ci=ct.getParameter(U.UNPACK_SKIP_ROWS),Da=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,kt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,re);let Hn=S.isDataArrayTexture||S.isData3DTexture,fs=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let he=Lt.get(S),Ke=Lt.get(N),Xi=Lt.get(he.__renderTarget),Ce=Lt.get(Ke.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Xi.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let $e=0;$e<bt;$e++)Hn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,H,re+$e),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,pt,Be+$e)),U.blitFramebuffer(Dt,kt,Dt+Et,kt+mt,Ct,ie,Ct+Et,ie+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Lt.has(S)){let he=Lt.get(S),Ke=Lt.get(N);ct.bindFramebuffer(U.READ_FRAMEBUFFER,O),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Xi=0;Xi<bt;Xi++)Hn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,H,re+Xi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,H),fs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,pt,Be+Xi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,pt),H!==0?U.blitFramebuffer(Dt,kt,Dt+Et,kt+mt,Ct,ie,Ct+Et,ie+mt,U.COLOR_BUFFER_BIT,U.NEAREST):fs?U.copyTexSubImage3D(At,pt,Ct,ie,Be+Xi,Dt,kt,Et,mt):U.copyTexSubImage2D(At,pt,Ct,ie,Dt,kt,Et,mt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(At,pt,Ct,ie,Be,Et,mt,bt,ye,oi,we.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(At,pt,Ct,ie,Be,we.width,we.height,bt,ye,we.data):U.texSubImage3D(At,pt,Ct,ie,Be,Et,mt,bt,ye,oi,we):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,Ct,ie,Et,mt,ye,oi,we.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,Ct,ie,we.width,we.height,ye,we.data):U.texSubImage2D(U.TEXTURE_2D,pt,Ct,ie,Et,mt,ye,oi,we);ct.pixelStorei(U.UNPACK_ROW_LENGTH,xi),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,us),ct.pixelStorei(U.UNPACK_SKIP_ROWS,ci),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(At),ct.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){$=0,V=0,K=null,ct.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var mi=(...n)=>new B(...n),Xf=(...n)=>new $t(...n),mr=5,de={uT:{value:0},uB:{value:0},uK:{value:Array.from({length:mr},()=>Xf(0,8,-4,.002))},uKc:{value:Array.from({length:mr},()=>mi(.4,.4,.4))},uLedP:{value:mi(0,5,-8)},uLedS:{value:new Gt(8,4.5)},uLedC:{value:mi(.3,.3,.5)},uAmb:{value:mi(.02,.02,.03)},uHaze:{value:mi(.03,.03,.06)},uGlow:{value:mi(.2,.2,.4)},uHz:{value:.02},uGp:{value:Xf(0,4,-3,14)},uSpk:{value:mi(1,1,1)},uWind:{value:mi()}},Me=(n={})=>({...de,...n}),Ue=`uniform float uT, uB, uHz; uniform vec4 uK[${mr}], uGp; uniform vec3 uKc[${mr}], uLedP, uLedC, uAmb, uHaze, uGlow, uSpk; uniform vec2 uLedS;
  float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ return n2(p)*.55 + n2(p*2.1+7.3)*.28 + n2(p*4.3+1.7)*.17; }
  // smoke: thick, and lit from the stage
  vec3 hazeAt(vec3 w){ vec3 d = w - cameraPosition; float l = length(d); vec3 g = uGp.xyz - cameraPosition; float a = max(dot(d/l, normalize(g)), 0.); return uHaze + uGlow*(pow(a, uGp.w)*.9 + pow(a, 3.)*.08); }
  vec3 haze(vec3 c, vec3 w){ float l = length(w-cameraPosition); return mix(hazeAt(w), c, exp(-l*uHz)); }
  vec3 lit(vec3 a, vec3 n, vec3 w, float gl, float rk){ vec3 V = normalize(cameraPosition-w); float nv = max(dot(n,V),0.); float fr = pow(1.-nv, 2.6); vec3 c = a*uAmb;
    for (int i=0;i<${mr};i++){ vec3 L = uK[i].xyz-w; float d = length(L); L /= d; float at = 1./(1.+d*d*uK[i].w), h = dot(n,L), wr = max(0.,(h+.18)/1.18); float rim = fr*smoothstep(-.35,.75,h)*rk; c += uKc[i]*at*(a*wr*wr + rim*(a*.9+.16) + gl*pow(max(dot(n,normalize(L+V)),0.), 36.)); }
    { vec3 L = uLedP-w; float d = length(L); L /= d; float at = uLedS.x*uLedS.y/(uLedS.x*uLedS.y+d*d*1.6), h = dot(n,L), wr = max(0.,(h+.35)/1.35); c += uLedC*at*(a*wr + fr*smoothstep(-.5,.7,h)*rk*(a*.9+.2) + gl*.6*pow(max(dot(n,normalize(L+V)),0.), 14.)); }
    return c; }
  // what a mirror sees in this hall
  vec3 env(vec3 r, vec3 w){ vec3 c = uHaze*.6; for (int i=0;i<${mr};i++){ vec3 L = normalize(uK[i].xyz-w); float q = max(dot(r,L),0.); float q2=q*q, q8=q2*q2*q2*q2; c += uKc[i]*(q8*q8*q8*q8*5. + q8*.5); }
    vec3 L = normalize(uLedP-w); c += uLedC*(smoothstep(.72,.98,dot(r,L))*1.7 + .08); vec2 g = vec2(atan(r.x,-r.z)*5., r.y*7.); vec2 i = floor(g); float s = h21(i); vec2 f = fract(g)-.5; c += uSpk*step(.62,s)*smoothstep(.16,.02,dot(f,f))*(2.+5.*h21(i+floor(uB*2.)))*smoothstep(-.1,.3,r.y); return c; }
`,tn=n=>new ue({transparent:!0,depthWrite:!1,blending:Jr,blendEquation:gn,blendSrc:ts,blendDst:ts,blendSrcAlpha:Kr,blendDstAlpha:ts,...n}),$f=n=>new ue({transparent:!0,depthWrite:!1,blending:Jr,blendEquation:gn,blendSrc:ts,blendDst:jr,blendSrcAlpha:Kr,blendDstAlpha:ts,...n}),yi=(n,t,e,i=!1)=>{let s=new Ss;for(let r in n.attributes)s.setAttribute(r,n.attributes[r]);n.index&&s.setIndex(n.index);for(let[r,a]of Object.entries(e)){let o=new ys(new Float32Array(t*a),a);i&&o.setUsage(oa),s.setAttribute(r,o)}return s.instanceCount=t,s},zi=(n=1,t=1)=>new Qe(1,1,n,t),be=(n,t,e=0)=>{let i=new di(n,t);return i.frustumCulled=!1,i.renderOrder=e,i},Lc=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}quad(t,e,i,s,r,a=.1,o=0){let c=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],h=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],p=Math.hypot(...h)||1,f=this.p.length/3;for(let u of[t,e,i,s])this.p.push(...u),this.n.push(h[0]/p,h[1]/p,h[2]/p,o),this.c.push(...r,a);this.i.push(f,f+1,f+2,f,f+2,f+3)}box(t,e,i,s,r,a,o,c=.1,l=0,h=0){let p=Math.cos(h),f=Math.sin(h),u=(v,d,m)=>{let _=(v-.5)*s,w=(m-.5)*a;return[t+_*p+w*f,e+(d-.5)*r,i-_*f+w*p]},g=(v,d,m,_)=>this.quad(v,d,m,_,o,c,l);return g(u(0,0,1),u(1,0,1),u(1,1,1),u(0,1,1)),g(u(1,0,0),u(0,0,0),u(0,1,0),u(1,1,0)),g(u(1,0,1),u(1,0,0),u(1,1,0),u(1,1,1)),g(u(0,0,0),u(0,0,1),u(0,1,1),u(0,1,0)),g(u(0,1,1),u(1,1,1),u(1,1,0),u(0,1,0)),g(u(0,0,0),u(1,0,0),u(1,0,1),u(0,0,1)),this}bar(t,e,i,s,r=.3,a=0){let o=mi(...t),c=mi(...e),l=c.clone().sub(o).normalize(),h=(Math.abs(l.y)<.9?mi(0,1,0):mi(1,0,0)).cross(l).normalize().multiplyScalar(i/2),p=l.clone().cross(h).normalize().multiplyScalar(i/2),f=(u,g,v)=>[u.x+h.x*g+p.x*v,u.y+h.y*g+p.y*v,u.z+h.z*g+p.z*v];for(let[u,g,v,d]of[[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]])this.quad(f(o,u,g),f(c,u,g),f(c,v,d),f(o,v,d),s,r,a);return this}truss(t,e,i=.42,s=[.2,.2,.22],r){let a=mi(...t),o=mi(...e),c=a.distanceTo(o),l=o.clone().sub(a).normalize(),h=(Math.abs(l.y)<.9?mi(0,1,0):mi(1,0,0)).cross(l).normalize().multiplyScalar(i/2),p=l.clone().cross(h).normalize().multiplyScalar(i/2),f=(g,v,d)=>{let m=a.clone().lerp(o,g).addScaledVector(h,v).addScaledVector(p,d);return[m.x,m.y,m.z]};r||=Math.max(2,Math.round(c/(i*1.5)));let u=i*.11;for(let[g,v]of[[1,1],[-1,1],[-1,-1],[1,-1]])this.bar(f(0,g,v),f(1,g,v),u,s,.6);for(let g=0;g<r;g++)for(let[v,d,m,_]of[[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]])this.bar(f(g/r,g%2?v:m,g%2?d:_),f((g+1)/r,g%2?m:v,g%2?_:d),u*.6,s,.5);return this}mesh(t=0,e=.35){let i=new ni;return i.setAttribute("position",new ze(this.p,3)),i.setAttribute("nr",new ze(this.n,4)),i.setAttribute("col",new ze(this.c,4)),i.setIndex(this.i),be(i,gx(e),t)}},gx=(n=.35)=>new ue({uniforms:Me(),side:Te,vertexShader:"attribute vec4 nr, col; varying vec3 vW, vN; varying vec4 vC; varying float vE; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = nr.xyz; vE = nr.w; vC = col; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ue} varying vec3 vW, vN; varying vec4 vC; varying float vE; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; vec3 c = lit(vC.rgb, n, vW, vC.a, ${n.toFixed(2)}); c += vC.rgb*vE; gl_FragColor = vec4(haze(c, vW), 1.); }`});var vx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Dc=(n,t)=>new ue({vertexShader:vx,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Nc=class{constructor(t){this.r=t,this.quad=new di(new Qe(2,2),null),this.quad.frustumCulled=!1,this.scene=new $n,this.scene.add(this.quad),this.cam=new or(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=Dc(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(2.3,5.2,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new Gt}}),this.down=Dc(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Gt}}),this.up=Dc(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new Gt},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new $t(1,1,1,0)},tint:{value:new B(1,1,1)},lift:{value:new B(0,0,0)},center:{value:new Gt(.5,.52)},exposure:{value:1.12},asp:{value:.5},spd:{value:0},tx:{value:new Gt},shp:{value:.7},edge:{value:new $t(1,.2,.15,0)},dof:{value:new $t(.5,.5,.2,1)}},this.comp=Dc(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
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
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e,this.u.tx.value.set(1/t,1/e);let i={type:_i,magFilter:je,minFilter:je,depthBuffer:!1};this.main=new Ye(t,e,{...i,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new Ye(Math.max(2,s),Math.max(2,r),i)),a<this.levels-1&&this.p.push(new Ye(Math.max(2,s),Math.max(2,r),i)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let h of i){let p=Math.round(h.x*this.w),f=Math.round(h.y*this.h),u=Math.round(h.w*this.w),g=Math.round(h.h*this.h);r.viewport.set(p,f,u,g),r.scissor.set(p,f,u,g),r.scissorTest=!0,s.setRenderTarget(r);let v=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(h.scene,h.cam),s.shadowMap.autoUpdate=v}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,c=this.first;c.uniforms.t.value=o,c.uniforms.px.value.set(1/this.w,1/this.h),this.pass(c,this.d[0]);for(let h=1;h<this.levels;h++){let p=this.d[h-1];this.down.uniforms.t.value=p.texture,this.down.uniforms.px.value.set(.75/p.width,.75/p.height),this.pass(this.down,this.d[h])}let l=this.d[this.levels-1];for(let h=this.levels-2;h>=0;h--)this.up.uniforms.t.value=l.texture,this.up.uniforms.b.value=this.d[h].texture,this.up.uniforms.px.value.set(.6/l.width,.6/l.height),this.up.uniforms.k.value=h===0?.9:1,this.pass(this.up,this.p[h]),l=this.p[h];this.u.t.value=o,this.u.b.value=l.texture,this.pass(this.comp,null),s.autoClear=a}};var Hi="cameraPosition",Uc=class{constructor(t=1){this.g=new Ai,this.q=t,this.beams(),this.lasers(),this.sheet(),this.flames(),this.gas(),this.sparks(),this.confetti(),this.streamers()}beams(){let t=this.nb=84,e=this.bg=yi(zi(8,1),t,{bO:4,bD:4,bC:4},!0);this.b=e.attributes,this.bm=be(e,tn({side:Te,uniforms:Me({uBI:{value:1}}),vertexShader:`attribute vec4 bO, bD, bC; varying vec3 vC, vW; varying vec2 v; varying float vF, vL; void main(){ float s = position.x+.5; float l = bO.w; vec3 D = bD.xyz; vec3 P = bO.xyz + D*l*s; vec3 tc = normalize(${Hi}-P); vec3 sd = cross(D, tc); float sl = length(sd); sd /= max(sl, .02); float hw = bC.w + l*s*bD.w; vec3 w = P + sd*hw*position.y*2.; vC = bC.rgb; vW = w; v = vec2(s, position.y*2.); vL = l*s; vF = pow(max(dot(D,tc),0.), 5.)*2.4 + .75; if (dot(bC.rgb,vec3(1.)) < .004) w = vec3(0.,-999.,0.); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`${Ue} uniform float uBI; varying vec3 vC, vW; varying vec2 v; varying float vF, vL; void main(){ float x = v.y; float a = exp(-x*x*4.5)*(1.-x*x) + .35*exp(-x*x*60.); float f = (1.-v.x)*(1.-v.x)/(1.+vL*.075); vec2 q = vec2(vW.x*.35+vW.z*.21, vW.y*.30); float nz = .35 + 1.15*fbm(q + vec2(uT*.11, -uT*.05)); float near = smoothstep(.3, 3.5, length(vW-${Hi})); gl_FragColor = vec4(vC*a*f*nz*vF*near*uBI, 0.); }`}),8),this.g.add(this.bm);let i=yi(zi(),t,{});i.setAttribute("bO",this.b.bO),i.setAttribute("bD",this.b.bD),i.setAttribute("bC",this.b.bC),this.g.add(be(i,tn({uniforms:Me(),vertexShader:`attribute vec4 bO, bD, bC; varying vec3 vC; varying vec2 v; varying float vA; void main(){ vec3 tc = ${Hi}-bO.xyz; float d = length(tc); tc /= d; float a = max(dot(bD.xyz,tc),0.); vA = pow(a, 26.)*.9 + .10 + .20*a; float sz = .30 + bC.w*1.2 + d*(.012+.075*pow(a,26.)); vC = bC.rgb; vec4 p = viewMatrix*vec4(bO.xyz + tc*.25,1.); p.xy += position.xy*sz; v = position.xy*2.; if (dot(bC.rgb,vec3(1.)) < .004) p = vec4(0.,0.,9.,1.); gl_Position = projectionMatrix*p; }`,fragmentShader:"varying vec3 vC; varying vec2 v; varying float vA; void main(){ float r = length(v); float c = exp(-r*r*30.)*6. + exp(-r*6.)*.5*(1.-smoothstep(.7,1.,r)); float s = exp(-abs(v.y)*46.)*(1.-abs(v.x))*1.2 + exp(-abs(v.x)*60.)*(1.-abs(v.y))*.4; gl_FragColor = vec4(vC*(c+s*vA)*vA, 0.); }"}),9)),this.bi=0}beam(t,e,i,s,r,a,o,c,l,h,p,f){if(this.bi>=this.nb)return;let u=this.bi++,g=this.b,v=Math.hypot(s,r,a)||1;g.bO.setXYZW(u,t,e,i,o),g.bD.setXYZW(u,s/v,r/v,a/v,c),g.bC.setXYZW(u,h,p,f,l)}lasers(){let t=this.nl=128,e=this.lg=yi(zi(1,1),t,{lO:4,lD:3,lC:3},!0);this.l=e.attributes,this.li=0,this.g.add(be(e,tn({side:Te,uniforms:Me(),vertexShader:`attribute vec4 lO; attribute vec3 lD, lC; varying vec3 vC, vW; varying vec2 v; void main(){ float s = position.x+.5; vec3 P = lO.xyz + lD*lO.w*s; vec3 tc = ${Hi}-P; float d = length(tc); vec3 sd = normalize(cross(lD, tc/d)); vec3 w = P + sd*position.y*(.035 + d*.0042); vC = lC; vW = w; v = vec2(s, position.y*2.); if (dot(lC,vec3(1.)) < .004) w = vec3(0.,-999.,0.); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`${Ue} varying vec3 vC, vW; varying vec2 v; void main(){ float a = exp(-v.y*v.y*9.) ; float nz = .35+1.3*fbm(vec2(vW.x*1.4+vW.z, vW.y*1.3)+uT*vec2(.35,-.1)); gl_FragColor = vec4(vC*a*nz*(1.-v.x*.75)*smoothstep(.0,.10,v.x), 0.); }`}),8))}laser(t,e,i,s,r,a,o,c,l,h){if(this.li>=this.nl)return;let p=this.li++,f=this.l,u=Math.hypot(s,r,a)||1;f.lO.setXYZW(p,t,e,i,o),f.lD.setXYZ(p,s/u,r/u,a/u),f.lC.setXYZ(p,c,l,h)}sheet(){let t=new Qe(1,1,24,1);this.sh=be(t,tn({side:Te,uniforms:Me({sO:{value:new B},sA:{value:new $t(-.1,1,60,0)},sC:{value:new B}}),vertexShader:"uniform vec3 sO; uniform vec4 sA; varying vec3 vW; varying vec2 v; void main(){ float a = position.x*2.*sA.y; float r = (position.y+.5)*sA.z; v = vec2(position.x*2., position.y+.5); vec3 w = sO + vec3(sin(a)*r, r*sA.x + sin(a*2.)*sA.w*r, cos(a)*r); vW = w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`${Ue} uniform vec3 sC; varying vec3 vW; varying vec2 v; void main(){ float n = fbm(vW.xz*.55 + vec2(uT*.5, uT*.24)); n = smoothstep(.30,.78,n); float near = smoothstep(1., 9., length(vW-${Hi})); gl_FragColor = vec4(sC*(.10+1.2*n*n)*(1.-abs(v.x)*.6)*(1.-v.y)*near, 0.); }`}),8),this.g.add(this.sh),this.sh.visible=!1}flames(){let t=this.nf=14,e=this.fg=yi(zi(1,1),t,{fP:4,fS:4},!0);this.fi=0,this.f=e.attributes;for(let i=0;i<t;i++)this.f.fS.setXYZW(i,-99,1,1,0);this.g.add(be(e,tn({uniforms:Me(),vertexShader:`attribute vec4 fP, fS; uniform float uT; varying vec2 v; varying float vA, vS; varying vec3 vW; void main(){ float a = (uT-fS.x)/fS.y; vA = a; vS = fP.w; v = vec2(position.x*2., position.y+.5); vec3 tc = ${Hi}-fP.xyz; vec3 sd = normalize(vec3(tc.z,0.,-tc.x)); float h = fS.z; vec3 w = fP.xyz + sd*position.x*h*.62 + vec3(0.,(position.y+.5)*h,0.); if (a<0.||a>1.) w = vec3(0.,-999.,0.); vW = w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`${Ue} varying vec2 v; varying float vA, vS; varying vec3 vW; void main(){ float rise = smoothstep(0.,.16,vA); float y = v.y/max(rise,.05); float die = smoothstep(.45,1.,vA); vec2 q = vec2(v.x*2.1+vS*7., v.y*2.6 - uT*4.6); float n = fbm(q*1.3), m = fbm(q*3.1+vS); float w = (.16+.42*v.y)*(1.-y*.55); float d = abs(v.x + (n-.5)*.75*v.y) / max(w,.02); float body = (1.-smoothstep(.35,1.,d + (m-.45)*.9))*(1.-smoothstep(.55,1.02,y+(n-.5)*.5)); body *= 1.-smoothstep(die-.25, die+.05, 1.-abs(v.y-.1)-.02+(m-.5)*.3)*step(.001,die); float hot = body*(1.2-y)*(.55+m); vec3 c = mix(vec3(1.,.13,.01), vec3(1.,.50,.10), smoothstep(.1,.6,hot)); c = mix(c, vec3(1.,.93,.66), smoothstep(.55,1.05,hot)); gl_FragColor = vec4(c*body*(1.6+4.2*hot), 0.); }`}),10))}flame(t,e,i,s,r=.9,a=de.uT.value){let o=this.fi++%this.nf;this.f.fP.setXYZW(o,t,e,i,Math.random()),this.f.fS.setXYZW(o,a,r,s,0),this.f.fP.needsUpdate=this.f.fS.needsUpdate=!0,(this.fl||=[]).push([a,r,t,e,i,s]),this.fl.length>14&&this.fl.shift()}flameLight(t){let e=0;for(let[i,s,,,,r]of this.fl||[]){let a=(t-i)/s;a>0&&a<1&&(e+=Math.min(1,a*8)*(1-a)*Math.min(1,r/6)*(.8+.2*Math.sin(t*60)))}return Math.min(2.2,e)}gas(){let t=this.nj=14,e=20,i=t*e,s=this.gg=yi(zi(),i,{gA:4,gB:4},!0);this.ga=s.attributes,this.gi=0,this.K=e;for(let r=0;r<i;r++)this.ga.gB.setXYZW(r,0,1,0,-99);this.g.add(be(s,$f({uniforms:Me(),vertexShader:"attribute vec4 gA, gB; uniform float uT; varying vec2 v; varying float vA, vS; varying vec3 vW; void main(){ float t = uT-gB.w-gA.w*.030; float a = t/1.9; vS = gA.w*3.7+gA.x; vec3 D = gB.xyz; float L = length(D); vec3 w = gA.xyz + D*(1.-exp(-t*3.4))*(.75+.25*fract(vS*1.7)) + vec3(sin(vS*5.)*.5,.15,cos(vS*3.)*.4)*t*t*.9; float sz = L*(.07+.34*(1.-exp(-t*2.4))); vA = a; v = position.xy*2.; vW = w; vec4 p = viewMatrix*vec4(w,1.); float c = cos(vS+t*.8), s = sin(vS+t*.8); p.xy += mat2(c,s,-s,c)*position.xy*sz; if (t<0.||a>1.) p = vec4(0.,0.,9.,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`${Ue} varying vec2 v; varying float vA, vS; varying vec3 vW; void main(){ float r = length(v); float n = fbm(v*1.7+vS*3.); float a = smoothstep(1.,.15,r+(n-.5)*.9)*.30*(1.-vA)*smoothstep(0.,.03,vA+.02); a *= smoothstep(1., 5., length(vW-${Hi})); vec3 c = uAmb*2. + uGlow*.9 + uLedC*.35; for(int i=0;i<5;i++){ float d = length(uK[i].xyz-vW); c += uKc[i]/(1.+d*d*uK[i].w)*.13; } c = c/(1.+max(c.r,max(c.g,c.b))*.45); gl_FragColor = vec4(c*(.55+.7*n)*a, a); }`}),9))}jet(t,e,i,s,r,a,o=de.uT.value){let c=this.gi++%this.nj;for(let l=0;l<this.K;l++){let h=c*this.K+l;this.ga.gA.setXYZW(h,t,e,i,l),this.ga.gB.setXYZW(h,s,r,a,o)}this.ga.gA.needsUpdate=this.ga.gB.needsUpdate=!0}sparks(){let t=this.ns=900,e=this.sg=yi(zi(),t,{kP:4,kS:4},!0);this.s=e.attributes,this.si=0;for(let i=0;i<t;i++)this.s.kS.setXYZW(i,0,1,0,-99);this.g.add(be(e,tn({side:Te,uniforms:Me(),vertexShader:`attribute vec4 kP, kS; uniform float uT; varying float vA, x; vec3 P(float t){ float k = (1.-exp(-t*1.3))/1.3; return kP.xyz + kS.xyz*k + vec3(0.,-5.2*t*t*.5,0.); } void main(){ float t = uT-kS.w; float L = 1.15*(.5+.5*kP.w); vA = t/L; vec3 a = P(max(0.,t-.05)), b = P(t); vec3 w = mix(a,b,position.x+.5); vec3 D = normalize(b-a+1e-4), tc = ${Hi}-w; float d = length(tc); w += normalize(cross(D,tc/d))*position.y*(.016+d*.0023); x = position.y*2.; if (t<0.||vA>1.) w = vec3(0.,-999.,0.); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying float vA, x; void main(){ float a = (1.-vA)*(1.-x*x); gl_FragColor = vec4(mix(vec3(1.,.86,.55), vec3(1.,.42,.10), vA)*a*5., 0.); }"}),10))}spark(t,e,i,s,r,a=de.uT.value,o=1.1,c=.5){for(let l=0;l<r;l++){let h=this.si++%this.ns,p=Math.random()*6.283,f=Math.sqrt(Math.random())*o;this.s.kP.setXYZW(h,t,e,i,Math.random()),this.s.kS.setXYZW(h,Math.cos(p)*f,s*(.6+.5*Math.random()),Math.sin(p)*f,a+Math.random()*c)}this.s.kP.needsUpdate=this.s.kS.needsUpdate=!0}confetti(){let t=this.nc=this.q>1?1500:this.q?1e3:500,e=yi(zi(),t,{cP:4,cV:4,cC:4}),i=e.attributes;this.ca=i;for(let s=0;s<t;s++)i.cV.setXYZW(s,0,0,0,-99);this.ci=0,this.g.add(be(e,new ue({side:Te,uniforms:Me({uFl:{value:0}}),vertexShader:"attribute vec4 cP, cV, cC; uniform float uT; uniform vec3 uWind; varying vec3 vN, vW, vC; varying float vM; void main(){ float t = uT-cV.w; float s = cP.w*97.; float k = (1.-exp(-t*1.9))/1.9; float vt = .75+.5*fract(s); vec3 w = cP.xyz + cV.xyz*k + vec3(0.,-vt*(t-k),0.) + uWind*(t-k)*.8 + vec3(sin(t*2.1+s),0.,cos(t*1.7+s*2.))*.22*min(t,1.5); float a = t*(5.+4.*fract(s*1.3))+s, b = t*(2.+3.*fract(s*2.1))+s*2.; vec3 X = vec3(cos(b),0.,sin(b)), Y = vec3(-sin(b)*sin(a),cos(a),cos(b)*sin(a)); vN = normalize(cross(X,Y)); w += X*position.x*.075 + Y*position.y*.055; if (t<0.||t>11.||w.y < .2) w = vec3(0.,-999.,0.); vW = w; vC = cC.rgb; vM = cC.w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`${Ue} varying vec3 vN, vW, vC; varying float vM; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n=-n; vec3 V = normalize(vW-${Hi}); vec3 c = mix(lit(vC, n, vW, .3, .6)+vC*uGlow*.5, env(reflect(V,n), vW)*(.35+.65*vC), vM); gl_FragColor = vec4(haze(c, vW), 1.); }`}),5))}paper(t,e,i,s,r,a,o,c,l=de.uT.value,h=3){let p=this.ca;for(let f=0;f<o;f++){let u=this.ci++%this.nc,g=c[f%c.length],v=()=>(Math.random()+Math.random()-1)*h,d=.5+Math.random()*.6;p.cP.setXYZW(u,t,e,i,Math.random()),p.cV.setXYZW(u,s*d+v(),r*d+v(),a*d+v(),l+Math.random()*.15),p.cC.setXYZW(u,g[0],g[1],g[2],g[3]||0)}for(let f of["cP","cV","cC"])p[f].needsUpdate=!0}streamers(){let e=this.nt=this.q>1?820:this.q?600:280,i=new Qe(1,1,26,1),s=yi(i,e,{tO:4,tV:4,tP:4}),r=this.ta=s.attributes;for(let a=0;a<e;a++)r.tV.setXYZW(a,0,1,0,0),r.tO.setXYZW(a,0,0,0,-99);this.ti=0,this.stm=new ue({side:Te,uniforms:Me({uFloor:{value:1.2}}),vertexShader:`attribute vec4 tO, tV, tP; uniform float uT, uFloor; uniform vec3 uWind; varying vec3 vN, vW, vC; varying vec2 v; vec3 col(float k){ return k<.5 ? vec3(1.) : k<1.5 ? vec3(1.,.25,.28) : k<2.5 ? vec3(.3,.5,1.) : k<3.5 ? vec3(1.,.86,.2) : k<4.5 ? vec3(.3,.95,.45) : k<5.5 ? vec3(.72,.4,1.) : vec3(1.,.74,.25); }
      vec3 P(float t){ t = max(t,0.); float s = tV.w*61.; float kk = 1.55; float k = (1.-exp(-t*kk))/kk; float f = smoothstep(.5,2.2,t); float vt = tP.w; return tO.xyz + tV.xyz*k + vec3(0.,-vt*(t-k),0.) + uWind*(t-k) + f*vec3(sin(t*1.15+s)*.34+sin(t*2.7+s*3.)*.12, sin(t*3.1+s)*.05, cos(t*.95+s*2.)*.30+cos(t*2.3+s)*.10); }
      void main(){ float t = uT-tO.w; float s = tV.w*61.; float u = position.x+.5; float lag = tP.x/max(tP.w, 1.)*mix(.16,1.,smoothstep(.2,2.4,t)); float ti = t-u*lag; vec3 p = P(ti), q = P(ti-.05); vec3 T = normalize(p-q+vec3(0.,1e-4,0.)); float f = smoothstep(.3,2.,t); float h = u*(5.+5.*tV.w)+t*2.2+s; vec3 X = normalize(cross(T, vec3(sin(s),.15,cos(s)))), Y = cross(T,X); p += (X*cos(h)+Y*sin(h))*(.06+.10*tV.w)*f*(.3+u); float tw = u*(11.+9.*fract(s))+t*(1.8+2.*fract(s*3.))+s; vec3 W = X*cos(tw)+Y*sin(tw); vN = normalize(cross(T,W)); vec3 tc = ${Hi}-p; float d = length(tc); p += W*position.y*max(tP.y, d*.0023); vW = p; vC = col(tP.z); v = vec2(u, position.y+.5); if (t<0. || ti<=0. && u>.02 && t<.02 || P(t).y < uFloor) p = vec3(0.,-999.,0.); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`${Ue} varying vec3 vN, vW, vC; varying vec2 v; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n=-n; vec3 V = normalize(vW-${Hi}); n = normalize(n + (n2(vec2(v.x*40., v.y*2.))-.5)*.35); vec3 r = reflect(V,n); vec3 c = env(r, vW); float l = max(c.r,max(c.g,c.b)); float g = clamp(l*.14*(.35+.9*abs(dot(n,V))), 0., 1.); float m = max(abs(dot(n, vec3(.31,.72,.62))), abs(dot(n, vec3(.38,.10,.92)))*.96), bd = smoothstep(.45,.92,m); c = vC*mix(vec3(1.), c/(l+.001), mix(.75,.25,bd))*(mix(.20,1.25,bd*bd) + .55*g + 3.6*pow(bd,8.)*(.3+g)); gl_FragColor = vec4(haze(c, vW), 1.); }`}),this.stmesh=be(s,this.stm,5),this.g.add(this.stmesh)}shoot(t,e,i,s,r,a,o,c=de.uT.value,l={}){let h=this.ta;for(let p=0;p<o;p++){let f=this.ti++%this.nt,u=.55+Math.random()*.55,g=l.sp??3.2,v=()=>(Math.random()+Math.random()-1)*g;h.tO.setXYZW(f,t+(l.w?(Math.random()*2-1)*l.w:v()*.05),e,i+(l.w?v()*.3:0),c+Math.random()*.1),h.tV.setXYZW(f,s*u+v(),r*u+v()*.6,a*u+v(),Math.random()),h.tP.setXYZW(f,2.2+Math.random()*2.6,.03,l.col&&Math.random()<(l.cp??.12)?l.col[Math.random()*l.col.length|0]:0,1.15+Math.random()*.75)}for(let p of["tO","tV","tP"])h[p].needsUpdate=!0}clear(){for(let[t,e]of[[this.ta.tO,3],[this.ca.cV,3],[this.ga.gB,3],[this.s.kS,3],[this.f.fS,0]]){for(let i=0;i<t.count;i++)t.array[i*4+e]=-999;t.needsUpdate=!0}this.fl=[]}begin(){this.bi=this.li=0}end(){let t=this.b;for(let e of["bO","bD","bC"])t[e].needsUpdate=!0;this.bg.instanceCount=this.bi,this.g.children[1].geometry.instanceCount=this.bi;for(let e of["lO","lD","lC"])this.l[e].needsUpdate=!0;this.lg.instanceCount=this.li}},Yf=n=>new ue({uniforms:Me({uMd:{value:new $t(1,0,0,0)},c1:{value:new B(1,.2,.4)},c2:{value:new B(.1,.2,1)},c3:{value:new B(1,1,1)},uG:{value:1},asp:{value:n.w/n.h},res:{value:new Gt(n.w*34,n.h*34)},cam:{value:null},words:{value:null},wd:{value:new $t(0,0,0,0)},logo:{value:null},uE:{value:new $t},capt:{value:0},...n.u}),vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ue} uniform vec4 uMd, wd, uE; uniform vec3 c1, c2, c3; uniform float uG, asp, capt; uniform vec2 res; uniform sampler2D cam, words, logo; varying vec2 vUv; varying vec3 vW;
  vec3 pat(float m, vec2 p, vec2 uv){ float b = fract(uB), e = 1.-b, r = length(p), a = atan(p.y,p.x); vec3 c = vec3(0.);
    if (m<.5) return vec3(0.); if (m<1.5) { float s = smoothstep(-.06,.06,sin(a*9.+uB*.785)); c = mix(c2*.35,c1,s)*(.65+.5*e) + c3*exp(-r*(5.+5.*b))*2.; }
    else if (m<2.5) { float z = .35/(r+.05); float s = smoothstep(.0,.1,sin(z*9.+uB*3.14159)*sin(a*6.+z*2.)); c = mix(c2*.25,c1,s)*min(1.3,.3+r*1.5) + c3*smoothstep(.06,.0,abs(r-b*1.5))*1.5; }
    else if (m<3.5) { float n = 15.; float i = floor(uv.x*n); float h = h21(vec2(i,floor(uB*2.))); float q = (.14+.74*mix(h,abs(sin(i*.7+uB*1.57)),.5))*(.45+.65*uE.x+.25*e); float s = step(abs(uv.y-.5)*2.,q)*step(.16,fract(uv.x*n))*step(.22,fract(uv.y*30.)); c = mix(c1,c2,abs(uv.y-.5)*2.)*s*1.35 + c2*.05; }
    else if (m<4.5) { for (int i=0;i<4;i++){ float f = fract(float(i)*.25+uT*.16); vec2 q = p*(5.5*(1.-f)+.25)+float(i)*17.; vec2 g = floor(q); float h = h21(g); vec2 d = fract(q)-.5-(vec2(h,fract(h*7.))-.5)*.6; c += mix(c3,c1,h)*smoothstep(.10*f+.02,.0,length(d))*step(.72,h)*f*2.6; } c += c2*.16*(1.-r*.6); }
    else if (m<5.5) { float s = fract((p.x+p.y)*1.5 - uB*.25); s = smoothstep(.48,.5,s)*smoothstep(1.,.98,s); c = mix(c2*.7,c1,s)*(.7+.45*e); }
    else if (m<6.5) { float y = p.y*1.1; for (int i=0;i<5;i++){ float f = float(i); float w = sin(p.x*(1.3+f*.35)+uT*(.5+f*.13)+f*1.7)*(.22+.16*uE.x); c += mix(c1,c2,f/4.)*.030/(abs(y-w+(f-2.)*.10)+.016); } }
    else if (m<7.5) { vec2 q = uv; q.y = q.y; vec3 t = texture2D(cam, q).rgb; t = t*t*(1.5/(t+.42)); c = t*1.15; float lu = dot(t,vec3(.33)); c = mix(c, mix(c2*.4,c1*1.3,smoothstep(.05,.7,lu)), uMd.w); }
    else if (m<8.5) { float s = step(.5,fract(p.y*3.+uB*.5)); c = mix(c1,c1*.72,s)*(.55+.35*e); }
    else if (m<9.5) { vec2 q = (uv-.5)*vec2(asp,1.); q = q/min(1.,asp*.92)*(1.-.035*e); vec4 l = texture2D(logo, vec2(q.x+.5, .5-q.y)); float ins = step(abs(q.x),.5)*step(abs(q.y),.5); c = c2*(.10+.10*fbm(p*2.+uT*.2)) + l.rgb*l.a*ins*1.5; }
    else if (m<10.5) { vec2 q = p*(1.5-.25*e); q.y += .12; float h = length(vec2(q.x, q.y*1.1-abs(q.x)*.72)); float k = fract(h*2.2-uB*.5); c = mix(c1,c2*.5,step(.5,k))*(.6+.5*e); }
    else { vec2 q = vec2(uv.x*26.,uv.y*3.); float i = floor(q.x); float s = h21(vec2(i,3.)); float y = fract(q.y*.6+uT*(.35+s*.7)+s); c = mix(c1,c3,s)*pow(y,7.)*1.8*step(.15,fract(q.x)) + c2*.08; }
    return c; }
  void main(){ vec2 uv = vUv; vec2 px = uv*res; float dt = length(fwidth(px)); vec2 cell = (floor(px)+.5)/res; vec2 u2 = mix(cell, uv, smoothstep(.35,1.1,dt)); vec2 p = (u2-.5)*vec2(asp,1.)*2./max(1.,asp*.7); vec3 c = mix(pat(uMd.x,p,u2), pat(uMd.y,p,u2), smoothstep(uMd.z-.08,uMd.z+.08, u2.y*.5+.25+.25*sin(u2.x*9.))*step(.001,uMd.z));
    if (wd.w > .001) { float bk = smoothstep(.46,.12,abs(u2.y-.5)); c *= 1.-.62*bk*wd.w; vec2 q = (u2-.5)*vec2(asp,1.)/min(1.,asp); float k = wd.y; q *= 1.02 + .30*pow(1.-min(k*5.,1.),3.); q += .5; if (q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) { float n = wd.x; vec2 t = (vec2(mod(n,4.),floor(n/4.)) + vec2(q.x,1.-q.y))/4.; vec4 w = texture2D(words, t); float a = smoothstep(.35,.6,w.a)*wd.w; float ed = smoothstep(.02,.3,w.a)*wd.w; c *= 1.-.8*ed; c = mix(c, mix(vec3(1.7), c3*.5+c1*1.6, wd.z*.45), a); } }
    float dot_ = smoothstep(.62,.30,length(fract(px)-.5)); c *= mix(dot_*1.75, 1., smoothstep(.25,.75,dt)); c = c*uG + vec3(.004); float l = length(vW-${Hi}); gl_FragColor = vec4(mix(hazeAt(vW), c, exp(-l*uHz*.16)), 1.); }`});function Mi(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.int=(i,s)=>i+Math.floor(e()*(s-i+1)),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.weighted=i=>{let s=0;for(let a of i)s+=a[1];let r=e()*s;for(let a of i)if((r-=a[1])<=0)return a[0];return i[0][0]},e}var Vt=(n,t,e)=>n<t?t:n>e?e:n,ce=(n,t,e)=>n+(t-n)*e,Fc=n=>(n=Vt(n,0,1),n*n*(3-2*n));var _e=(n,t,e,i)=>ce(n,t,1-Math.exp(-e*i));var Rs=[.055,.055,.062];var fa=[.2,.2,.22],Zf=[.42,.43,.46];var Oc=[.42,.03,.05],Jf=[.75,.5,.18];var Li={chika:{n:"\u5730\u4E0B\u30E9\u30A4\u30D6\u30CF\u30A6\u30B9",s:"\u5730\u4E0B\u4E8C\u968E\u30FB\u5B9A\u54E1120\u4EBA",cap:120,W:6.4,SH:.55,D:4.2,ceil:5.6,wide:5.2,deep:11,near:2.4,hz:.05,glow:[1,.9],pal:[[1,.12,.2],[.18,.25,1],[1,.85,.6]],led:[],form:.62},house:{n:"\u5927\u578B\u30E9\u30A4\u30D6\u30CF\u30A6\u30B9",s:"\u30B9\u30BF\u30F3\u30C7\u30A3\u30F3\u30B0\u30FB2,400\u4EBA",cap:2400,W:15,SH:1.15,D:8,ceil:13,wide:13,deep:30,near:3,hz:.03,pal:[[1,.25,.05],[0,.55,1],[1,1,1]],led:[[0,5.5,-7.2,9.6,6.4]],form:.85},hall:{n:"\u30DB\u30FC\u30EB",s:"\u5168\u5E2D\u6307\u5B9A\u30FB3,000\u4EBA",cap:3e3,W:19,SH:1.1,D:11,ceil:19,wide:17,deep:38,near:4,hz:.02,pal:[[1,.55,.75],[.55,.4,1],[1,.92,.72]],led:[[0,6.6,-10,11,8.4]],form:1,slope:.085},arena:{n:"\u30A2\u30EA\u30FC\u30CA",s:"360\u5EA6\u30FB17,000\u4EBA",cap:17e3,W:30,SH:1.9,D:13,ceil:32,wide:34,deep:78,near:5,hz:.0125,pal:[[.1,.55,1],[.62,.15,1],[1,1,1]],led:[[0,9.6,-12,11,13.6],[-12.4,10.2,-11.4,10,11],[12.4,10.2,-11.4,10,11]],form:1.25,stand:1},dome:{n:"\u30C9\u30FC\u30E0",s:"\u6E80\u54E1\u30FB50,000\u4EBA",cap:5e4,W:46,SH:2.4,D:18,ceil:60,wide:60,deep:125,near:6,hz:.0085,pal:[[1,.62,.12],[1,.18,.3],[1,.95,.85]],led:[[0,13.6,-17,18,15.5],[-19.6,12.6,-16,17,12],[19.6,12.6,-16,17,12]],form:1.6,stand:1},fes:{n:"\u91CE\u5916\u30D5\u30A7\u30B9",s:"\u5915\u66AE\u308C\u306E\u30E1\u30A4\u30F3\u30B9\u30C6\u30FC\u30B8\u30FB30,000\u4EBA",cap:3e4,W:30,SH:1.9,D:13,ceil:90,wide:60,deep:120,near:5,hz:.007,pal:[[1,.45,.08],[1,.12,.38],[1,.9,.5]],led:[[0,8.6,-12,12,9.6],[-16.8,7.4,-3.4,5.4,9.4],[16.8,7.4,-3.4,5.4,9.4]],form:1.25,sky:1},space:{n:"\u5B87\u5B99\u30E9\u30A4\u30D6",s:"\u8ECC\u9053\u4E0A\u30B9\u30C6\u30FC\u30B7\u30E7\u30F3\u30FB\u5730\u7403\u304B\u3089\u4E2D\u7D99",cap:1e5,W:30,SH:1.9,D:14,ceil:70,wide:46,deep:100,near:5,hz:.0065,pal:[[.05,.95,1],[.95,.1,.95],[.9,1,1]],led:[[0,9.4,-13,12,12]],form:1.3,sky:2,stand:1,grav:.55}},xx=Object.keys(Li),Bc=class{constructor(t,e=1){let i=this.v=Li[t];this.id=t,this.q=e,this.g=new Ai,this.fx=[],this.leds=[],this.r=Mi(77);let s=this.k=new Lc;this[t](s,i),this.g.add(s.mesh(0)),this.deck(i);for(let[a,o,c,l,h]of i.led)this.led(a,o,c,l,h,s);this.farc(i),de.uHz.value=i.hz;let r=i.led[0];de.uLedP.value.set(r?r[0]:0,r?r[1]:2.6,r?r[2]:-i.D),de.uLedS.value.set(r?r[3]*(i.led.length>1?2.2:1.2):4,r?r[4]:2.4),de.uGp.value.set(0,r?r[1]*.9:2.4,-i.D*.7,t==="chika"?7:12)}floorY(t){let e=this.v.slope||0;return e?Math.max(0,t-5)*e:0}fix(t,e,i){for(let s=0;s<e;s++){let r=e>1?s/(e-1)*2-1:0,[a,o,c]=i(r,s);this.fx.push({g:t,i:s,n:e,u:r,x:a,y:o,z:c}),this.k.box(a,o+(t==="top"?.22:-.22),c,.3,.42,.3,Rs,.5)}}deck(t){let e=new ue({uniforms:Me({sp:{value:Array.from({length:5},()=>new $t)},spc:{value:new B}}),vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ue} uniform vec4 sp[5]; uniform vec3 spc; varying vec3 vW; void main(){ vec3 V = normalize(vW-cameraPosition); float j = n2(vW.xz*vec2(9.,2.)); vec3 n = normalize(vec3((j-.5)*.05,1.,(n2(vW.xz*6.)-.5)*.03)); vec3 r = reflect(V,n); vec2 g = abs(fract(vW.xz/vec2(1.8,.9))-.5); float seam = smoothstep(.495,.48,max(g.x,g.y)); vec3 c = lit(vec3(.035)*(.6+.4*seam), n, vW, .0, .2); float t = (uLedP.z-vW.z)/min(r.z,-.001); vec3 h = vW + r*t; vec2 d = abs(h.xy-uLedP.xy)/(uLedS*.5); float ins = smoothstep(1.25,.75,d.x)*smoothstep(1.5,.6,d.y); float fr = .10+.75*pow(1.-max(-V.y,0.),4.); c += uLedC*ins*fr*(.55+.5*j)*1.3; for(int i=0;i<5;i++){ vec3 L = normalize(uK[i].xyz-vW); c += uKc[i]*pow(max(dot(r,L),0.),60.)*.8*fr; float q = length(vW.xz-sp[i].xy); c += spc*sp[i].w*(.10*smoothstep(sp[i].z,sp[i].z*.55,q)); } gl_FragColor = vec4(haze(c,vW),1.); }`});this.dm=e;let i=be(new Qe(t.W,t.D),e);i.rotation.x=-Math.PI/2,i.position.set(0,t.SH,-t.D/2),this.g.add(i);let s=new di(i.geometry,e)}stage(t,e,i={}){let{W:s,SH:r,D:a}=e;t.box(0,r/2-.02,.02,s,r-.04,.1,[.03,.03,.035],.3);for(let o=-s/2+.2;o<s/2;o+=s/26)t.box(o,r*.5,.09,s/30,r*.72,.03,[.05,.05,.06],.5);if(i.riser!==0){let o=-a*.68,c=s*.46,l=r*.42+.25;t.box(0,r+l/2,o,c,l,a*.24,[.05,.05,.055],.5);for(let h=0;h<2;h++)t.box(0,r+l*(1-h)*.5,o+a*.12+.18+h*.3,c*.5,l*(1-h*.5)*.5,.34,[.06,.06,.065],.5);this.riser=[o,l]}for(let o of[-1,1])for(let c=0;c<3;c++)t.box(o*s*(.16+.07*c),r+.16,-.34,.7,.34,.46,Rs,.25);t.box(0,.62,1.25,s*1.02,.08,.08,Zf,.8);for(let o=-s/2;o<s/2;o+=1.1)t.box(o,.32,1.25,.05,.62,.05,Zf,.8),t.box(o+.55,.34,1.28,1,.5,.015,[.16,.16,.18],.5)}pa(t,e,i,s,r,a=1){for(let o=0;o<r;o++){let c=o/r,l=c*c*.5;t.box(e,i-o*.36*a,s+Math.sin(l)*1.2*a,1.25*a,.32*a,.8*a,Rs,.3),t.box(e,i-o*.36*a,s+Math.sin(l)*1.2*a+.41*a,1.1*a,.24*a,.02,[.1,.1,.11],.2)}t.bar([e,i+.2,s],[e,i+4,s],.04,fa)}led(t,e,i,s,r,a){let o=Yf({w:s,h:r}),c=be(new Qe(s,r),o,1);c.position.set(t,e,i),this.g.add(c),this.leds.push({o:c,m:o,x:t,y:e,z:i,w:s,h:r,side:Math.abs(t)>1}),a.box(t,e,i-.2,s+.25,r+.25,.3,Rs,.2)}room(t,e,i=[.05,.05,.055],s=[.02,.02,.023]){let r=e.wide,a=e.deep+6,o=e.ceil,c=-e.D-3;t.quad([-r,0,a],[r,0,a],[r,0,c],[-r,0,c],s,.03),t.quad([-r,0,c],[-r,o,c],[-r,o,a],[-r,0,a],i,.05),t.quad([r,0,a],[r,o,a],[r,o,c],[r,0,c],i,.05),t.quad([-r,o,c],[r,o,c],[r,o,a],[-r,o,a],[i[0]*.7,i[1]*.7,i[2]*.7],.05),t.quad([-r,0,c],[r,0,c],[r,o,c],[-r,o,c],[.03,.03,.034],.05)}chika(t,e){this.room(t,e,[.11,.1,.1]),this.stage(t,e,{riser:0});let i=e.ceil,s=this.r;for(let r=.2;r<i;r+=.3)for(let a=-5;a<5;a+=.74)t.box(a+(r/.3|0)%2*.37,r,-e.D-.55,.69,.26,.05,s.chance(.15)?[.34,.2,.15]:[.27,.17,.13],.15);for(let r of[-1,1])for(let a=.2;a<i;a+=.34)for(let o=-6;o<16;o+=.8)t.box(r*(e.wide-.02),a,o+(a/.34|0)%2*.4,.04,.3,.74,s.chance(.15)?[.17,.1,.08]:[.13,.085,.07],.12);for(let r of[-1,1])for(let a=0;a<26;a++){let o=s.range(1,10),c=s.range(1.2,2.8),l=s.pick([[.5,.1,.15],[.5,.45,.12],[.1,.3,.5],[.5,.5,.48],[.35,.1,.45]]);t.box(r*(e.wide-.06),c,o,.02,s.range(.4,.6),s.range(.3,.42),l,.05)}for(let r of[-3.6,-1.2,1.9,3.9]){t.bar([r,i-.35,-6],[r,i-.35,16],r===-1.2?.42:.16,r===-1.2?[.3,.31,.33]:[.24,.12,.09],.7);for(let a=-4;a<15;a+=2.2)t.box(r,i-.2,a,.5,.05,.05,fa,.4)}for(let r=-3;r<14;r+=3)t.box(0,i-.12,r,e.wide*2,.24,.22,[.1,.1,.11],.1);t.truss([-3.6,3.9,.7],[3.6,3.9,.7],.26,fa),t.truss([-3.2,3.9,-3.4],[3.2,3.9,-3.4],.26,fa),this.fix("top",8,r=>[r*3.2,3.72,.7]),this.fix("back",7,r=>[r*2.9,3.62,-3.4]),this.fix("floor",4,r=>[r*2.7,.78,-3.6]);for(let r of[-1,1]){for(let a=0;a<3;a++)t.box(r*4,.9+a*.95,.5,1.1,.9,.9,Rs,.3);for(let a=0;a<3;a++)for(let o of[-.25,.25])t.box(r*4+o,.9+a*.95,.97,.42,.42,.02,[.02,.02,.02],.6)}for(let[r,a]of[[-2.1,1.35],[2,1.25]])t.box(r,.55+a/2,-3.3,1,a,.6,[.07,.065,.06],.25),t.box(r,.55+a*.45,-2.98,.9,a*.6,.02,[.13,.12,.11],.1);this.banner(t,e),this.gasP=[[-2.4,.6,-.5],[2.4,.6,-.5]],this.fireP=[],this.gun=[[-2.9,1.1,.1],[2.9,1.1,.1]]}banner(t,e){this.ban=[0,2.5,-e.D+.05,4.6,2.3]}house(t,e){this.room(t,e,[.06,.055,.055]),this.stage(t,e);let i=e.ceil;for(let[s,r]of[[1.2,9.6],[-3.4,9.9],[-6.6,10.2]])t.truss([-7.6,r,s],[7.6,r,s],.5);for(let s of[-1,1]){t.truss([s*7.4,0,-6.6],[s*7.4,10,-6.6],.5),t.truss([s*7.4,0,.9],[s*7.4,9.6,.9],.5),this.pa(t,s*6.9,9.2,1.5,11);for(let r=0;r<3;r++)t.box(s*6.2,.6+r*0,1+r*0,2.4,1.15,.8,Rs,.3);t.box(s*11.5,5.2,14,3,.5,34,[.1,.085,.08],.2),t.box(s*10,5.9,14,.08,.9,34,[.16,.14,.13],.5);for(let r=0;r<30;r+=2.4)t.box(s*10.02,5.25,r,.05,.12,1.4,[1,.55,.18],.1,1.6)}for(let s=4;s<32;s+=3.2)t.truss([-13,i-.8,s],[13,i-.8,s],.6,[.1,.1,.11]);this.fix("top",11,s=>[s*6.6,9.25,1.2]),this.fix("mid",9,s=>[s*6.4,9.5,-3.4]),this.fix("back",9,s=>[s*6.6,9.85,-6.6]),this.fix("floor",8,s=>[s*6.3,1.5,-6.2]),this.fix("side",6,(s,r)=>[(r%2?1:-1)*7.2,3+(r>>1)*2.1,.9]),this.gasP=[-5.4,-3.2,3.2,5.4].map(s=>[s,1.2,-.5]),this.fireP=[-6.2,-4.4,4.4,6.2].map(s=>[s,1.2,-1]),this.gun=[[-6.6,1.3,.4],[-3,1.3,.3],[3,1.3,.3],[6.6,1.3,.4]]}hall(t,e){this.room(t,e,[.2,.11,.06],[.1,.03,.04]),this.stage(t,e);let i=e.ceil;for(let s of[-1,1]){t.box(s*10.6,7.5,.2,2,15,1.2,[.26,.15,.07],.4);for(let r=0;r<5;r++)t.box(s*10.6,1.5+r*2.9,.85,1.3,2.3,.12,[.34,.2,.09],.5);for(let r=0;r<9;r++)t.box(s*(9.4-r*.28),7.2,-.6-r%2*.26,.26,14.4,.3,[Oc[0]*(r%2?1:.6),Oc[1],Oc[2]],.15);t.box(s*9.55,7.5,.86,.14,15,.1,Jf,.9);for(let r=3;r<40;r+=4)t.box(s*16.6,6.5,r,.7,12,2.4,[.28,.16,.08],.35,0,s*.28),t.box(s*15.9,4.2,r+1.9,.12,.5,.12,[1,.72,.36],.1,3.2);for(let r=0;r<2;r++)t.box(s*14.2,5.4+r*4,16,3.2,.5,30,[.24,.13,.07],.3),t.box(s*12.6,6+r*4,16,.12,1,30,[.36,.21,.09],.5)}t.box(0,15.6,.2,23,1.6,1.2,[.26,.15,.07],.4),t.box(0,14.75,.86,19,.14,.1,Jf,.9);for(let s=0;s<24;s++)t.box(-9+s*.78,14-Math.abs(Math.sin(s*.524))*.5,-.4,.74,1.5,.3,Oc,.15);for(let s=3;s<42;s+=3.4)t.box(0,i-1.4-Math.sin(s*.25)*.6,s,30,.3,2.6,[.22,.13,.07],.3,0);for(let s=4.5;s<40;s+=3.4)for(let r of[-9,-3,3,9])t.box(r,i-1.75,s,.22,.06,.22,[1,.78,.45],.1,2.2);for(let s of[-2,-5,-8.6])t.truss([-8.6,12.6,s],[8.6,12.6,s],.46);this.fix("top",10,s=>[s*8,12.2,-2]),this.fix("mid",9,s=>[s*8,12.2,-5]),this.fix("back",9,s=>[s*7.8,12.2,-8.6]),this.fix("floor",9,s=>[s*7.6,1.45,-8.8]),this.fix("side",6,(s,r)=>[(r%2?1:-1)*8.6,3+(r>>1)*2.6,-1.6]),this.seats=1,this.gasP=[-6.5,-3.8,3.8,6.5].map(s=>[s,1.15,-.6]),this.fireP=[],this.sparkP=[-7,-5,-3,3,5,7].map(s=>[s,1.15,-1.1]),this.gun=[[-8,1.3,.2],[-4,1.3,.2],[4,1.3,.2],[8,1.3,.2]]}big(t,e,i){let s=e.W,r=i.h,a=e.D;for(let c of i.tz)t.truss([-s*.5,r,c],[s*.5,r,c],.8,fa,Math.round(s*.7));for(let c of[-1,1])t.truss([c*s*.5,r,i.tz[0]],[c*s*.5,r,i.tz[i.tz.length-1]],.8),t.truss([c*s*.5,0,-a+1],[c*s*.5,r,-a+1],.8),this.pa(t,c*s*.44,r-1,2.2,i.pa,1.25),this.pa(t,c*s*.6,r-3,3,i.pa-4,1.1),t.box(c*s*.41,.8,1,3.6,1.5,1.1,Rs,.3);if(i.run){let[c,l]=i.run;this.runR=[c/2+.35,l+.45],t.box(0,e.SH-.1,l/2,c,.2,l,[.05,.05,.055],.6),t.box(0,e.SH/2,l/2,c-.1,e.SH,l,[.025,.025,.03],.2);for(let h of[-1,1])this.strip([h*c/2,e.SH+.02,0],[h*c/2,e.SH+.02,l]);this.strip([-c/2,e.SH+.02,l],[c/2,e.SH+.02,l])}this.strip([-s/2,e.SH+.02,.05],[s/2,e.SH+.02,.05]),this.fix("top",13,c=>[c*s*.46,r-.7,i.tz[0]]),this.fix("mid",11,c=>[c*s*.46,r-.7,i.tz[1]]),this.fix("back",13,c=>[c*s*.47,r-.7,i.tz[i.tz.length-1]]),this.fix("floor",13,c=>[c*s*.46,e.SH+.35,-a+2.2]),this.fix("side",8,(c,l)=>[(l%2?1:-1)*s*.49,3+(l>>1)*r*.2,-1]);let o=e.SH;this.gasP=[-.42,-.3,-.18,.18,.3,.42].map(c=>[c*s,o,-.6]),this.fireP=[-.46,-.36,-.26,.26,.36,.46].map(c=>[c*s,o,-1.4]),this.sparkP=[-.4,-.28,.28,.4].map(c=>[c*s,o,-1]),this.gun=[-.47,-.32,-.16,.16,.32,.47].map(c=>[c*s,o+.4,.6])}strip(t,e){(this.strips||=[]).push([t,e]),this.k.bar(t,e,.07,[.9,.95,1],.1,1.1)}arena(t,e){this.room(t,e,[.035,.035,.04],[.02,.02,.022]),this.stage(t,e),this.big(t,e,{h:18.5,tz:[1.5,-5,-11],pa:15});for(let i of[14,24,34])t.truss([-15,20,i],[15,20,i],.8,[.15,.15,.17],18);for(let i of[-15,15])t.truss([i,20,8],[i,20,40],.8,[.15,.15,.17],22);this.fix("house",15,(i,s)=>[(s%5/2-1)*13,19.4,14+(s/5|0)*10]);for(let i=0;i<84;i+=7)t.truss([-34,29,i],[34,29,i],1.3,[.07,.07,.08],26);this.tiers(t,e,30,52,12,.9)}dome(t,e){let i=e.wide;t.quad([-90,0,150],[90,0,150],[90,0,-40],[-90,0,-40],[.02,.02,.022],.03),this.stage(t,e),this.big(t,e,{h:27,tz:[2,-7,-15],pa:20,run:[4.4,22]});for(let s=0;s<15;s++){let r=-Math.PI*.5+s/14*Math.PI,a=null;for(let o=0;o<=9;o++){let c=o/9*Math.PI/2,l=96,h=[Math.sin(r)*Math.cos(c)*l,16+Math.sin(c)*46,50-Math.cos(r)*Math.cos(c)*l];a&&t.bar(a,h,1.1,[.11,.11,.125],.2),a=h}}for(let s=1;s<8;s++){let r=s/9*Math.PI/2,a=null;for(let o=0;o<=28;o++){let c=-Math.PI*.5+o/28*Math.PI,l=96,h=[Math.sin(c)*Math.cos(r)*l,16+Math.sin(r)*46,50-Math.cos(c)*Math.cos(r)*l];a&&t.bar(a,h,.5,[.09,.09,.1],.2),a=h}}this.fix("house",14,(s,r)=>[(r%2?1:-1)*(26+(r>>1)*3),25,-4+(r>>1)*12]),this.tiers(t,e,62,84,16,.95)}tiers(t,e,i,s,r,a){this.tier={rx:i,rz:s,n:r,pitch:a,y0:e.id==="space"?6:4.2};let o=4.2;for(let c=0;c<r;c+=2){let f=null;for(let u=0;u<=46;u++){let g=-2.9+5.8*u/46,v=1+c*.024,d=Math.sin(g)*(i+c*1),m=22+Math.cos(g)*-(s*.62+c*1),_=o+c*a+(c>r*.5?2.6:0),w=[d,_,m];if(f){let T=[.045,.045,.05];t.quad([f[0],f[1],f[2]],[w[0],w[1],w[2]],[w[0]*1.03,w[1]+a*2,w[2]+(w[2]-22)*.03],[f[0]*1.03,f[1]+a*2,f[2]+(f[2]-22)*.03],T,.05)}f=w}}}fes(t,e){t.quad([-160,0,190],[160,0,190],[160,0,-60],[-160,0,-60],[.1,.13,.06],.05),this.stage(t,e),this.big(t,e,{h:15.5,tz:[1.5,-5,-11],pa:13});for(let s of[-1,1])t.truss([s*15.6,0,2],[s*15.6,17,2],1.1,[.26,.26,.29],12),t.truss([s*15.6,0,-12],[s*15.6,17,-12],1.1,[.26,.26,.29],12),t.truss([s*20,0,-2.6],[s*20,12.6,-2.6],.7),t.truss([s*13.9,0,-2.6],[s*13.9,12.6,-2.6],.7);for(let s of[2,-12]){let r=null;for(let a=0;a<=12;a++){let o=a/12*2-1,c=[o*15.6,17+(1-o*o)*4.6,s];r&&t.truss(r,c,.9,[.26,.26,.29],2),r=c}}for(let s=0;s<12;s++){let r=s/12*2-1,a=(s+1)/12*2-1,o=c=>17.5+(1-c*c)*4.6;t.quad([r*15.8,o(r),3],[a*15.8,o(a),3],[a*15.8,o(a),-13],[r*15.8,o(r),-13],[.1,.1,.12],.1)}for(let s=0;s<22;s++){let r=s%2?1:-1,a=r*(8+s*7.3%26),o=12+s*5;this.flag(a,o,s)}this.sky="dusk",this.hills()}flag(t,e,i){(this.flags||=[]).push([t,e,i]),this.k.bar([t,0,e],[t,6.4,e],.05,[.5,.5,.52],.3)}space(t,e){t.quad([-60,0,130],[60,0,130],[60,0,-24],[-60,0,-24],[.07,.08,.1],.7),this.stage(t,e),this.big(t,e,{h:19,tz:[1.5,-6,-12.5],pa:9,run:[4,7.6]});for(let i=0;i<9;i++){let s=-18+i*15,r=null;for(let a=0;a<=20;a++){let o=Math.PI*(a/20),c=[Math.cos(o)*46,2+Math.sin(o)*40,s];r&&t.bar(r,c,.8,[.34,.37,.42],.7),r=c}}for(let i=2;i<20;i+=3){let s=Math.PI*(i/20);t.bar([Math.cos(s)*46,2+Math.sin(s)*40,-18],[Math.cos(s)*46,2+Math.sin(s)*40,102],.5,[.34,.37,.42],.7),this.strip([Math.cos(s)*45.4,2+Math.sin(s)*39.4,-18],[Math.cos(s)*45.4,2+Math.sin(s)*39.4,102])}for(let i=0;i<3;i++){let s=9.5+i*2.2,r=null;for(let a=0;a<=40;a++){let o=a/40*6.2832,c=[Math.cos(o)*s,10+Math.sin(o)*s,-14.5-i*1.2];r&&(t.bar(r,c,.4,[.3,.33,.38],.8),a%2&&t.bar(r,c,.12,i%2?[.3,1,1]:[1,.3,1],.1,2.2)),r=c}}this.tiers(t,e,40,70,8,.9),this.sky="space",this.hills()}hills(){let t=this.sky==="dusk",e=new qr(900,40,24),i=new ue({side:si,depthWrite:!1,uniforms:Me(),vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position = p.xyww*vec4(1.,1.,.99999,1.); }",fragmentShader:`${Ue} varying vec3 vD; void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c; ${t?"float a = atan(d.x,-d.z); vec3 top = vec3(.018,.025,.10), mid = vec3(.26,.07,.20), low = vec3(1.15,.34,.07); c = mix(low, mid, smoothstep(.0,.20,y)); c = mix(c, top, smoothstep(.12,.62,y)); float cl = fbm(vec2(a*3.2, y*13.)+vec2(uT*.006,0.)); c = mix(c, mix(vec3(1.5,.42,.16), vec3(.10,.05,.14), smoothstep(.05,.42,y)), smoothstep(.48,.78,cl)*smoothstep(.62,.05,y)*.85); float s = h21(floor(d.xy*260.)); c += vec3(.8)*step(.9965,s)*smoothstep(.3,.7,y); float h1 = .055+.05*fbm(vec2(a*3.,1.))+.02*n2(vec2(a*21.,3.)), h2 = .030+.035*n2(vec2(a*5.,9.))+.012*n2(vec2(a*60.,2.)); c = mix(vec3(.14,.05,.10), c, smoothstep(h1-.002,h1+.002,y)); c = mix(vec3(.030,.018,.040), c, smoothstep(h2-.001,h2+.001,y));":`c = vec3(.004,.005,.014); for (int i=0;i<2;i++){ vec2 q = vec2(atan(d.x,-d.z)*(260.+190.*float(i)), y*(270.+190.*float(i))); float s = h21(floor(q)+float(i)*9.); vec2 f = fract(q)-.5; c += mix(vec3(1.,.8,.6),vec3(.6,.8,1.),fract(s*33.))*step(.965,s)*smoothstep(.34,.0,length(f))*(1.5+3.*fract(s*91.)); } float mw = exp(-pow(dot(d,normalize(vec3(.55,.62,.2)))*3.2,2.)); c += mw*(vec3(.10,.07,.17)*fbm(d.xy*6.+3.) + vec3(.16,.09,.06)*pow(fbm(d.zy*9.),3.));
      { vec3 E = normalize(vec3(-.13,.17,-1.)); float R = .33; float cd = dot(d,E); vec3 pp = d - E*cd; float r = length(pp)/R; if (cd>0.) { float atm = smoothstep(1.18,1.,r)*step(1.,r); c += vec3(.15,.45,1.)*atm*atm*1.5; if (r<1.) { float zc = sqrt(1.-r*r); vec3 X = normalize(cross(vec3(0.,1.,0.),E)), Y = cross(E,X); vec3 n = vec3(dot(pp,X)/R, dot(pp,Y)/R, zc); vec2 uvp = vec2(atan(n.x,n.z)*1.3+uT*.008, asin(clamp(n.y,-1.,1.))*1.6); float land = smoothstep(.50,.56,fbm(uvp*2.1+4.)); float cl = smoothstep(.48,.72,fbm(uvp*vec2(2.6,4.4)+vec2(uT*.006,9.))); float day = smoothstep(-.25,.55,dot(n,normalize(vec3(.75,.45,.35)))); vec3 e = mix(vec3(.015,.10,.38), mix(vec3(.08,.26,.08),vec3(.34,.25,.12),n2(uvp*5.)), land); e = mix(e, vec3(.95), cl*.9); vec3 cityl = vec3(1.,.66,.25)*step(.80,h21(floor(uvp*70.)))*land*1.4; c = e*day*1.25 + cityl*(1.-day)*(1.-cl) + vec3(.2,.5,1.)*pow(r,7.)*.9*(day+.12); } } }`} gl_FragColor = vec4(c,1.); }`}),s=be(e,i,-5);this.g.add(s)}farc(t){let e=this.q,i=this.r,s=[],r=this.tier;if(r){let g=e>1?5200:e?3600:1700;for(let v=0;v<g;v++){let d=i.range(-2.75,2.75),m=i()*r.n;Math.abs(d)<.24*t.led.length&&m<r.n*.55||s.push([Math.sin(d)*(r.rx+m)*1.01,r.y0+m*r.pitch+(m>r.n*.5?2.6:0)+.1,22-Math.cos(d)*(r.rz*.62+m)*1,i(),1])}}if(this.id==="house"||this.id==="hall")for(let g of[-1,1])for(let v=0;v<(this.id==="hall"?2:1);v++)for(let d=0;d<90;d++)s.push([g*(this.id==="hall"?12.9+d%3*.7:10.5+d%3*.8),(this.id==="hall"?5.7+v*4:5.5)+d%3*.28,1+(d/3|0)*1+i()*.3,i(),1]);this.fixedFar=s;let a=s.length+(e>1?3600:e?2600:1300);this.farMax=a;let o=yi(zi(),a,{fA:4,fC:4}),c=this.fa=o.attributes,l=`attribute vec4 fA, fC; uniform vec4 uPen, uCtl; uniform vec3 uCtc, uCtd; uniform float uB; float bt(float s){ return uB + (s-.5)*.16; }
      float hopf(float s){ float f = fract(bt(s)); return f<.62 ? 4.*(f/.62)*(1.-f/.62) : 0.; } vec3 ctl(vec3 own, vec3 p){ float w = fract(length(p.xz-vec2(0.,-4.))*.018 - uB*.25); float a = smoothstep(.5,.52,w); vec3 c = mix(uCtc,uCtd,a); float tw = step(.55, h1(fC.w*91.+floor(uB*2.))); c = mix(c, c*tw*1.6, uCtl.y); return mix(own, c, uCtl.x); } `,h=this.fu={uPen:{value:new $t(1,0,0,0)},uCtl:{value:new $t(0,0,0,0)},uCtc:{value:new B(1,1,1)},uCtd:{value:new B(0,0,1)}},p="float h1(float n){ return fract(sin(n*91.345)*47453.5); }",f=be(o,new ue({uniforms:Me(h),vertexShader:`${p} ${l} varying vec2 v; varying vec3 vW; varying float vS; void main(){ vec3 b = fA.xyz; float s = fA.w; b.y += hopf(s)*.28*uPen.z; vec3 tc = cameraPosition-b; tc.y = 0.; tc = normalize(tc); vec3 R = vec3(tc.z,0.,-tc.x); v = vec2(position.x*2., position.y+.5); vS = s; vec3 w = b + R*position.x*1.05 + vec3(0.,(position.y+.5)*2.1,0.); vW = w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`${Ue} varying vec2 v; varying vec3 vW; varying float vS; uniform vec4 uPen; void main(){ float y = v.y*2.1; float x = v.x*.52; float hd = length(vec2(x,(y-1.60)*.84))-.115; float sh = max(abs(x)-.23-.03*vS, y-1.44+abs(x)*.28); float ar = 1e3; float s2 = vS>.5?1.:-1.; float sw = sin(uB*1.5708+vS*.8)*.16*uPen.x; vec2 a = vec2(.20*s2,1.36), b2 = vec2(.24*s2+sw,1.98); vec2 pa = vec2(x,y)-a, ba = b2-a; ar = length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-.045; float d = min(min(hd,sh),ar); float e = fwidth(d)+.004; if (d > e) discard; float rim = smoothstep(-.035,0.,d)*smoothstep(1.1,1.8,y); vec3 L = normalize(uLedP-vW); vec3 c = uAmb*.25 + min((uGlow*.5+uLedC*.10+(uKc[0]+uKc[1]+uKc[2])*.012)*rim*exp(-length(vW-cameraPosition)*.02), vec3(.35)); gl_FragColor = vec4(haze(c,vW),1.); }`}),2);this.g.add(f);let u=be(o,tn({uniforms:Me(h),vertexShader:`${p} ${l} varying vec3 vC, vW; varying vec2 v; void main(){ vec3 b = fA.xyz; float s = fA.w; float s2 = s>.5?1.:-1.; b.y += hopf(s)*.28*uPen.z + 2.0; float a = sin(uB*1.5708+s*.8)*.62*uPen.x + .25*s2*(1.-uPen.x); float pm = fract(bt(s)); pm = (1.-pm)*(1.-pm); b.y += (pm*.22-.25)*uPen.y; vec3 tc = cameraPosition-b; float d = length(tc); tc = normalize(vec3(tc.x,0.,tc.z)); vec3 R = vec3(tc.z,0.,-tc.x); b += R*(.24*s2+sin(a)*.25*uPen.x); vec3 Y = R*sin(a)+vec3(0.,cos(a),0.); vec3 X = vec3(0.,1.,0.)*-sin(a)+R*cos(a); float on = fC.w < uPen.w ? 1. : 0.; vec3 w = b + Y*(position.y+.5)*(.25+d*.0010) + X*position.x*(.034+d*.0016); v = position.xy*2.; vW = w; vC = ctl(fC.rgb, fA.xyz)*on; if (on<.5) w = vec3(0.,-999.,0.); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`${Ue} varying vec3 vC, vW; varying vec2 v; void main(){ float a = (1.-v.x*v.x)*(1.-v.y*v.y*v.y*v.y); gl_FragColor = vec4(vC*a*exp(-length(vW-cameraPosition)*uHz*.5), 0.); }`}),4);u.frustumCulled=!1,this.g.add(u),this.fg=o}fillFar(t,e,i,s,r,a=5){let o=Mi(a),c=this.fa,l=this.fixedFar,h=0,p=(d,m,_,w)=>{if(h>=this.farMax)return;let T=r(o);c.fA.setXYZW(h,d,m,_,w),c.fC.setXYZW(h,T[0],T[1],T[2],o()),h++},f=this.farMax-l.length,u=[];for(let d=e;d<i;d+=.95)u.push(d);let g=u.reduce((d,m)=>d+s(m)*2/.62,0),v=Math.min(1,f/g);for(let d of u)for(let m=t-s(d);m<t+s(d);m+=.62/Math.sqrt(v)**1)o()<Math.sqrt(v)&&Math.abs(m)<this.v.wide-.5&&!(this.runR&&Math.abs(m)<this.runR[0]&&d<this.runR[1])&&p(m+o.range(-.14,.14),this.floorY(d)-.08*o(),d+o.range(-.2,.2),o());for(let d of l)p(d[0],d[1],d[2],d[3]);return this.fg.instanceCount=h,c.fA.needsUpdate=c.fC.needsUpdate=!0,h}dispose(){this.g.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()})}};var Ee=Math.sin,Di=Math.cos,Dn=Math.PI*2,Rh=Math.PI,xr=Math.max,Qf=Math.min,_x=Math.abs,Nn=24,ma=(n,t)=>{let e=new Array(9);for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[i*3]*t[s]+n[i*3+1]*t[3+s]+n[i*3+2]*t[6+s];return e},Cs=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],ns=(n=0,t=0,e=0)=>{let i=Di(n),s=Ee(n),r=Di(t),a=Ee(t),o=Di(e),c=Ee(e);return ma([r,0,a,0,1,0,-a,0,r],ma([1,0,0,0,i,-s,0,s,i],[o,-c,0,c,o,0,0,0,1]))},Th=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},gr=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],da=(n,t)=>{n=Th(n),t=Th(t);let e=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2];if(i<-.999)return[-1,0,0,0,1,0,0,0,-1];let s=1/(1+i),[r,a,o]=e;return[i+r*r*s,r*a*s-o,r*o*s+a,a*r*s+o,i+a*a*s,a*o*s-r,o*r*s-a,o*a*s+r,i+o*o*s]},ri=(n,t,e=.06)=>[[e,-Di(n),Ee(n)],[e*.6,-Di(n-t),Ee(n-t)]],ss=n=>n*n*(3-2*n),ga=(n,t,e)=>n+(t-n)*e,Eh=(n,t,e)=>n.map((i,s)=>ga(i,t[s],e)),yx=n=>xr(0,Qf(1,n)),td=["root","pelvis","spine_01","spine_02","spine_03","neck_01","head",...["l","r"].flatMap(n=>["clavicle","upperarm","lowerarm","hand","thigh","calf","foot","ball"].map(t=>t+"_"+n)),"hair","skirt"],en=td.length,ne=Object.fromEntries(td.map((n,t)=>[n,t]));function va(n,t,e=new Float32Array(en*12)){let i=n.joints,s=new Array(en),r=new Array(en),a=[1,0,0,0,1,0,0,0,1],o=(v,d)=>{let m=Cs(s[d],gr(i[v],i[d]));r[v]=[r[d][0]+m[0],r[d][1]+m[1],r[d][2]+m[2]]};s[0]=a,r[0]=[0,0,0];let c=ne.pelvis;s[c]=ns(...t.pel),r[c]=i[c].slice();let l=t.pel.map((v,d)=>(v+t.chest[d])/2);for(let[v,d,m]of[["spine_01","pelvis",t.pel.map((_,w)=>_*.7+t.chest[w]*.3)],["spine_02","spine_01",l],["spine_03","spine_02",t.chest],["neck_01","spine_03",t.chest.map((_,w)=>_*.5+t.head[w]*.5)],["head","neck_01",t.head]])s[ne[v]]=ns(...m),o(ne[v],ne[d]);let h=ns(t.chest[0]*.5,t.chest[1],t.chest[2]*.5);for(let v of["l","r"]){let d=t[v==="l"?"L":"R"],m=ne["clavicle_"+v],_=ne["upperarm_"+v],w=ne["lowerarm_"+v],T=ne["hand_"+v],E=ne["thigh_"+v],b=ne["calf_"+v],x=ne["foot_"+v],M=ne["ball_"+v],P=Th(d.ua);s[m]=ma(s[ne.spine_03],ns(0,0,(v==="l"?1:-1)*xr(0,P[1])*.48)),o(m,ne.spine_03),o(_,m),s[_]=da(gr(i[w],i[_]),Cs(h,d.ua)),o(w,_),s[w]=da(gr(i[T],i[w]),Cs(h,d.la)),o(T,w),s[T]=d.hd?da(gr(i[T],i[w]),Cs(h,d.hd)):s[w],o(E,c);let R=ns(0,t.pel[1],0),D=v==="l"?1:-1,F=Cs(R,[d.leg[0][0]*D,d.leg[0][1],d.leg[0][2]]),L=Cs(R,[d.leg[1][0]*D,d.leg[1][1],d.leg[1][2]]);s[E]=da(gr(i[b],i[E]),F),o(b,E),s[b]=da(gr(i[x],i[b]),L),o(x,b);let O=Math.atan2(-L[2],-L[1]);s[x]=ns(-(d.ft??0)+O*.55,t.pel[1],0),o(M,x),s[M]=s[x]}let p=t.hair||[0,0],f=t.skirt||[0,0];s[ne.hair]=ma(ns(t.head[0]*.25+p[0],t.head[1]*.8,p[1]),a),o(ne.hair,ne.head),s[ne.skirt]=ma(s[c],ns(f[0],0,f[1])),o(ne.skirt,c);let u=9;for(let v of["l","r"])for(let d of["foot_","ball_"]){let m=ne[d+v];u=Qf(u,r[m][1]-i[m][1]*(d==="foot_"?.9:1))}let g=-u+(t.b||0);for(let v=0;v<en;v++){let d=Cs(s[v],i[v]),m=v*12;for(let _=0;_<3;_++)e[m+_*4]=s[v][_*3],e[m+_*4+1]=s[v][_*3+1],e[m+_*4+2]=s[v][_*3+2],e[m+_*4+3]=r[v][_]-d[_]+(_===1?g:0)}return n.out={l:[r[ne.hand_l][0],r[ne.hand_l][1]+g,r[ne.hand_l][2]],r:[r[ne.hand_r][0],r[ne.hand_r][1]+g,r[ne.hand_r][2]],sl:[r[ne.upperarm_l][0],r[ne.upperarm_l][1]+g,r[ne.upperarm_l][2]],sr:[r[ne.upperarm_r][0],r[ne.upperarm_r][1]+g,r[ne.upperarm_r][2]],head:[r[ne.head][0],r[ne.head][1]+g,r[ne.head][2]],neck:[r[ne.neck_01][0],r[ne.neck_01][1]+g,r[ne.neck_01][2]],lift:g},e}var wh=(n,t=.5)=>{let e=i=>{let s=xr(0,Ee(n+i));return{leg:ri(.1*s*t,.32*s*t,.07),ft:0}};return[e(0),e(Rh)]},pa=(n,t)=>{let e=(n%1+1)%1,i=.62;return e<i?4*t*(e/i)*(1-e/i):0},Ah=n=>{let t=(n%1+1)%1;return t>.55?Ee((t-.55)/.45*Rh):0},yn=(n,t,e,i,s,r)=>[{ua:n,la:t,hd:s},{ua:e,la:i,hd:r}],Gi=(n,t,e)=>({L:{...n[0],...t[0]},R:{...n[1],...t[1]},pel:[0,0,0],chest:[0,0,0],head:[-.1,0,0],b:0,hair:[0,0],...e}),vr=n=>[{leg:ri(.5*n,1*n,.08),ft:0},{leg:ri(.5*n,1*n,.08),ft:0}],Mn={idle:{beats:4,f:n=>{let t=n*Dn,e=Ee(t);return Gi(yn([.28,-.95,.1],[.06,-.9,.35],[-.28,-.95,.1],[-.06,-.9,.35]),wh(t,.15),{pel:[0,.06*e,.03*e],chest:[.02,.05*e,-.02*e],head:[-.12,.12*Ee(t),.03*e]})}},sway:{beats:4,f:n=>{let t=n*Dn,e=Ee(t);return Gi(yn([.34,-.9,.25],[-.1,-.35,.9],[-.36+.42*e,1,.3],[-.1+.75*e,1,.22],null,[-.05+1*e,1,.2]),wh(t*2,.35),{pel:[0,0,.06*e],chest:[-.05,.1*e,-.1*e],head:[-.16,0,-.08*e],hair:[0,.1*Di(t)]})}},pump:{beats:2,f:n=>{let t=n*2%1,e=t<.22?ss(t/.22):1-ss((t-.22)/.78),i=Ee(n*Dn);return Gi(yn([.3,-.85,.35],[.05,.15,.95],[-.38,.25+.85*e,.55-.25*e],[.05-.15*e,1,.35-.2*e]),vr(.3*(1-e)),{chest:[.1-.16*e,.1*i,.04*i],head:[-.1-.1*e,0,0],b:.02*e,hair:[-.12*e,.05*i]})}},jump:{beats:1,f:n=>{let t=pa(n,.3),e=Ah(n);return Gi(yn([.34,1,.18+.2*e],[.1,1,.12],[-.34,1,.18+.2*e],[-.06,1,.1]),t>.01?[{leg:ri(.25,.65,.05),ft:-.7},{leg:ri(.1,.5,.05),ft:-.7}]:vr(.62*e),{chest:[.1*e-.05,0,0],head:[-.18+.14*e,0,0],b:t,hair:[-.35*t*2+.1*e,0]})}},clap:{beats:1,f:n=>{let t=n%1,e=t<.3?ss(t/.3):1-ss((t-.3)/.7),i=.55*(1-e);return Gi(yn([.5+.2*i,.85,.3],[-.55+i*1.3,1,.15],[-.5-.2*i,.85,.3],[.55-i*1.3,1,.15]),vr(.18*e),{chest:[-.04,0,0],head:[-.16+.06*e,0,0]})}},reach:{beats:1,f:n=>{let t=pa(n,.42),e=Ah(n),i=n*Dn;return Gi(yn([.16,1,.2],[.1+.14*Ee(i*2),1,.1],[-.16,1,.16],[-.05+.14*Ee(i*2+2),1,.06],[.1,1,-.1],[-.1,1,-.1]),t>.01?[{leg:ri(.05,.55,.05),ft:-.8},{leg:ri(-.05,.25,.05),ft:-.9}]:vr(.7*e),{chest:[-.1+.22*e,0,0],head:[-.5+.2*e,.12*Ee(i),0],b:t,hair:[.1-.5*t,0]})}},grab:{beats:1,f:n=>{let t=n*Dn;return Gi(yn([.14,1,.18],[.1+.1*Ee(t*2),1,.08],[-.14,1,.18],[-.06+.1*Ee(t*2+2),1,.06]),[{leg:ri(.1,.95,.05),ft:-.8},{leg:ri(-.05,.4,.05),ft:-.9}],{chest:[-.12,0,0],head:[-.52,.1*Ee(t),0],hair:[.3,0]})}},ready:{beats:1,f:n=>{let t=n*Dn;return Gi(yn([.34,.75,.45],[.02,1,.15],[-.34,.75,.45],[-.02,1,.15]),vr(.34+.06*Ee(t)),{chest:[.05,.06*Ee(t),0],head:[-.5,0,0]})}},towel:{beats:1,f:n=>{let t=n*Dn;return Gi(yn([.34,-.8,.35],[.05,.3,.9],[-.3+.1*Di(t),1,.14],[.28*Di(t),1,.28*Ee(t)],null,[.6*Di(t+.6),.7,.6*Ee(t+.6)]),vr(.22*(1+Ee(t))*.5),{chest:[0,.08*Ee(t),.04*Di(t)],head:[-.12,0,.04*Di(t)],b:pa(n,.07)})}},both:{beats:2,f:n=>{let t=n*Dn,e=Ee(t);return Gi(yn([.38+.25*e,1,.2],[.1+.55*e,1,.15],[-.38+.25*e,1,.2],[-.1+.55*e,1,.15]),wh(t,.6),{pel:[0,0,.05*e],chest:[-.04,0,-.1*e],head:[-.16,0,-.07*e],hair:[0,.12*Di(t)],b:pa(n*2,.05)})}}},Vi=(...n)=>n,Mx={ua:[-.36,-.72,.5],la:[.4,.92,.3],hd:[.5,.75,.28]},Kf={up:Vi([.3,1,.15],[.06,1,.05]),out:Vi([1,.12,.2],[1,.25,.1]),hip:Vi([.75,-.65,-.15],[-.85,-.45,.35]),fwd:Vi([.15,.15,1],[0,.25,1]),cross:Vi([-.25,.05,.9],[-.95,.25,.3]),diag:Vi([.75,.8,.25],[.7,.9,.1]),down:Vi([.45,-.9,.15],[.35,-.9,.25]),chin:Vi([.35,-.5,.7],[-.35,.9,.3]),fist:Vi([.45,.3,.5],[0,1,.1]),heart:Vi([.55,.75,.25],[-.75,.65,.15]),back:Vi([.5,-.5,-.7],[.5,-.4,-.7]),low:Vi([.5,-.5,.7],[.5,-.1,.85])},jf={step:{a:["fist","out","fist","out"],dx:[0,.28,0,-.28],hop:0,kn:.45},point:{a:["cross","diag","cross","up"],dx:[0,.1,0,-.1],hop:.03,kn:.5},hands:{a:["up","out","up","out"],dx:[0,0,0,0],hop:.1,kn:.6},wave:{a:["diag","up","heart","up"],dx:[.15,0,-.15,0],hop:0,kn:.25},spin:{a:["out","chin","down","up"],yaw:1,dx:[0,0,0,0],hop:.04,kn:.35},kick:{a:["fist","diag","low","up"],dx:[0,.2,0,-.2],hop:.06,kn:.9},hip:{a:["hip","hip","chin","fwd"],dx:[.12,-.12,.12,-.12],hop:0,kn:.4,roll:.14},jump:{a:["up","up","up","up"],dx:[0,0,0,0],hop:.26,kn:.8},call:{a:["fwd","diag","fwd","diag"],dx:[0,.12,0,-.12],hop:.02,kn:.35},still:{a:["down","down","chin","chin"],dx:[0,0,0,0],hop:0,kn:.08},heart:{a:["heart","heart","up","heart"],dx:[0,.1,0,-.1],hop:0,kn:.2}},bx=n=>n<.36?ss(n/.36)*1.06-.06*ss(xr(0,n-.24)/.12):1;function Un(n,t,e,i=1,s={}){let r=jf[n]||jf.step,a=Math.floor(t),o=t-a,c=r.a.length,l=O=>(O%c+c)%c,h=bx(o),p=s.mir?-1:1,f=Kf[r.a[l(a-1)]],u=Kf[r.a[l(a)]],g=[Eh(f[0],u[0],h),Eh(f[1],u[1],h)],v=ga(r.dx[l(a-1)],r.dx[l(a)],ss(o))*p,d=t*Rh,m=pa(o,r.hop),_=r.hop>.05?Ah(o):0,w=r.kn,T={ua:g[0].slice(),la:g[1].slice()},E=i?{...Mx}:{ua:[-g[0][0],g[0][1],g[0][2]],la:[-g[1][0],g[1][1],g[1][2]]},b=Ee(d),x=xr(0,b),M=xr(0,-b),P=.18*w*_x(Di(d)),R=m>.015;T.leg=R?ri(.35,.9,.07):ri(x*w*(n==="kick"?.95:.55)+P+.5*_,x*w*1.1+P*2+1*_,.1),E.leg=R?ri(.05,.7,.07):ri(M*w*.55+P+.5*_,M*w*1.1+P*2+1*_,.1),T.ft=R?-.6:-.35*x,E.ft=R?-.6:-.35*M;let D=r.yaw?Dn*ss(yx((t%4+4)%4/2.2))*p:0,F=.16*(h*2-1)*(l(a)%2?1:-1);return{L:T,R:E,pel:[.02,F*.5,(r.roll||.05)*b],chest:[.02-.05*h,F,-(r.roll||.05)*.7*b],head:[-.02+.05*Ee(d*2),F*-.6+(s.look||0),.07*b],b:m,root:[v,0],yaw:D}}var kc=(n,t,e)=>{if(e<=0)return n;if(e>=1)return t;let i=(r,a)=>Eh(r,a,e),s=(r,a)=>({ua:i(r.ua,a.ua),la:i(r.la,a.la),hd:r.hd&&a.hd?i(r.hd,a.hd):e>.5?a.hd:r.hd,leg:[i(r.leg[0],a.leg[0]),i(r.leg[1],a.leg[1])],ft:ga(r.ft||0,a.ft||0,e)});return{L:s(n.L,t.L),R:s(n.R,t.R),pel:i(n.pel,t.pel),chest:i(n.chest,t.chest),head:i(n.head,t.head),b:ga(n.b||0,t.b||0,e),hair:i(n.hair||[0,0],t.hair||[0,0]),skirt:i(n.skirt||[0,0],t.skirt||[0,0]),root:n.root||t.root?i(n.root||[0,0],t.root||[0,0]):void 0,yaw:ga(n.yaw||0,t.yaw||0,e)}};var Ae=Math.sin,Ps=Math.cos,Fe=Math.PI,nn=(n,t,e)=>n.map((i,s)=>ce(i,t[s],e)),Fn=(n,t)=>n.map(e=>e*t),sn=n=>n-Math.floor(n),ti=[["akari","\u6731\u91CC","\u3042\u304B\u308A",[1,.13,.2]],["mio","\u6FAA","\u307F\u304A",[.16,.38,1]],["kogane","\u3053\u304C\u306D","\u3053\u304C\u306D",[1,.74,.08]],["wakaba","\u308F\u304B\u3070","\u308F\u304B\u3070",[.12,.9,.36]],["shion","\u3057\u304A\u3093","\u3057\u304A\u3093",[.62,.24,1]]],ed={fan:(n,t,e)=>[n*(1+.25*Ae(e*Fe/8)),.3+.22*Ae(e*Fe/8)],cross:(n,t,e)=>[-n*1.15*Ps(e*Fe/8),.28],sweep:(n,t,e)=>[Ae(e*Fe/4+t*.55)*.85,.22+.25*Ae(e*Fe/8+t*.3)],up:n=>[n*.35,1.25],crowd:(n,t,e)=>[n*.7+.2*Ae(e*Fe/4),-.05+.1*Ae(e*Fe/4+t)],circle:(n,t,e)=>[Ae(e*Fe/4+t*.8)*.6+n*.3,.35+Ps(e*Fe/4+t*.8)*.32],zig:(n,t,e)=>[(t%2?.7:-.7)*(Math.floor(e/2)%2?1:-1)+n*.3,.3+t%2*.3],open:(n,t,e)=>[n*ce(.1,1.3,Fc(sn(e/16)*1)),ce(1.1,.15,Fc(sn(e/16)))],spot:n=>[-n*.55,-.52]},Sx={all:()=>1,pulse:(n,t)=>.35+1.1*(1-sn(t))**2,alt:(n,t)=>(n+Math.floor(t))%2?1.25:.1,run:(n,t,e)=>{let i=sn(t/2)*e,s=Math.abs((n-i+e*1.5)%e-e/2);return .12+1.3*Math.exp(-((e/2-s)**2)*.22)},half:(n,t)=>(n+Math.floor(t*2))%3?.12:1.5,slow:(n,t)=>.55+.35*Ae(t*Fe/4+n)},zc=["fan","cross","sweep","circle","zig","crowd","open","up"],Ch=["pulse","alt","run","half","all"],id=[1,2,3,5,10,4],nd=["step","point","hands","kick","hip","wave","call","spin","heart","jump"],sd=[[[0,0],[-1.25,-.5],[1.25,-.5],[-2.4,-1],[2.4,-1]],[[0,.3],[-1.1,.3],[1.1,.3],[-2.2,.3],[2.2,.3]],[[0,.9],[-1.6,0],[1.6,0],[-.8,-1.3],[.8,-1.3]],[[0,-.6],[-1.3,.2],[1.3,.2],[-2.6,.8],[2.6,.8]],[[-.8,.6],[.8,.6],[-2.3,-.3],[2.3,-.3],[0,-1]]],Hc=class{constructor(t,e,i=1,s){this.ven=t,this.V=t.v,this.rig=s,this.song=e;let r=Mi(i*31+7);this.blk=Array.from({length:24},(a,o)=>({f:[r.pick(zc),r.pick(zc),r.pick(zc),r.pick(zc)],i:[r.pick(Ch),r.pick(Ch),r.pick(Ch)],led:id[(o+(r()*3|0))%id.length],form:o%sd.length,mv:r.pick(nd),mv2:r.pick(nd),sw:r.chance(.5),las:r.chance(.55)})),this.ev=[],this.fired=-1e9,this.red=1,this.look=null,this.lead=0,this.bo=0,this.plan()}sec(t){let e=this.song;return t<0?"pre":t<e.build?"bridge":t<e.drop?"build":t<e.out?"chorus":t<e.end?"outro":"post"}plan(){let t=this.song,e=this.ev,i=this.ven,s=(a,o,c={})=>e.push({b:a,k:o,...c});t.enc||s(t.drop-8,"lasrise"),s(t.drop,"BOOM",{n:1}),s(t.drop,"gas"),s(t.drop,"fire",{h:1}),s(t.drop,"paper");for(let a=t.drop+8;a<t.out;a+=8){let o=(a-t.drop)/8%4;o===2&&s(a,"gas",{half:1}),(o===1||o===3)&&s(a,"fire",{h:.8,alt:o}),o===0&&(s(a,"fire",{h:1}),s(a,"spark")),s(a+4,"spark",{half:1})}let r=t.drop+Math.round((t.out-t.drop)/2/8)*8;s(r,"BOOM",{n:2}),s(r,"gas"),s(t.out,"BOOM",{n:3}),s(t.out,"gas"),s(t.out,"fire",{h:1.15}),s(t.out,"paper"),s(t.end,"END"),s(t.end,"fire",{h:1.3}),s(t.end,"gas"),e.sort((a,o)=>a.b-o.b),this.mid=r,this.ei=0}seek(t){this.ei=this.ev.findIndex(e=>e.b>=t),this.ei<0&&(this.ei=this.ev.length)}fire(t,e){let i=this.ven,s=this.rig,r=this.V,a=o=>o||[];if(t.k==="fire")a(i.fireP).forEach(([o,c,l],h)=>{(!t.alt||h%2===t.alt%2)&&s.flame(o,c,l,(r.W>20?9.5:4.6)*t.h,.95,e+(t.alt?h*.03:0))});else if(t.k==="gas")a(i.gasP).forEach(([o,c,l],h)=>{if(!t.half||h%2){let p=r.W>20?1.5:r.W>10?1:.55;s.jet(o,c,l,(o>0?-.1:.1)*6*p,8.6*p,1.1*p,e)}});else if(t.k==="spark")a(i.sparkP||i.fireP).forEach(([o,c,l],h)=>{(!t.half||h%2)&&s.spark(o,c,l,r.W>20?11:7,36,e)});else if(t.k==="paper"){let o=r.pal.map(c=>[...c,0]).concat([[1,1,1,1],[1,.8,.35,1]]);for(let[c,l,h]of i.gun.filter((p,f)=>f%2))s.paper(c,l,h,0,15,r.W>20?20:9,170,o,e,6)}}frame(t,e,i,s,r){let a=this.song,o=this.sec(t),c=this.V,l=this.rig,h=this.ven,p=1-sn(t),f=p*p,u=Math.floor(t/4);for(;this.ei<this.ev.length&&this.ev[this.ei].b<=t;){let ft=this.ev[this.ei++];t-ft.b<1&&(this.fire(ft,e),this.onEvent?.(ft,e))}let g=o==="chorus"||o==="outro",v=this.blk[(Math.floor((t-a.drop)/8)%24+24)%24],d=o==="build"?Vt((t-a.build)/(a.drop-a.build),0,1):0,m=t-a.drop,_=o==="build"&&a.drop-t<1?1:0,[w,T,E]=c.pal;v.sw&&g&&([w,T]=[T,w]);let b=this.env(t),x=o==="post",M=x?Math.exp(-(t-a.end)*.22):1,P=o==="pre"?.18:o==="bridge"?.46:o==="build"?ce(.45,1.1,d):x?.15+.9*M:1.25+.12*b.lo,R=(_?.03:P)*(this.red<1?.8:1),D=Math.max(0,...this.ev.filter(ft=>ft.k==="BOOM"||ft.k==="END").map(ft=>t>=ft.b?Math.exp(-(t-ft.b)*.9):0))*this.red;this.boom=D;let F=l.flameLight(e);l.begin();let L=c.W>20,O=L?2.1:c.W>10?1.25:.62,G=ft=>o==="bridge"||o==="pre"?ft==="back"||ft==="top"?1:0:o==="build"&&ft==="house"?0:1;for(let ft of h.fx){let qt,ee,Xt,Ve=L?46:c.W>10?24:9,Kt=L?.03:.045,Le=L?.13:.075,Ge=ft.g==="top"?0:ft.g==="mid"?1:ft.g==="back"?2:3;if(!G(ft.g))continue;if(o==="bridge"||o==="pre")if(ft.g==="top"){if(qt=[-ft.u*.35,-.9],ee=.3,Xt=E,Kt*=1.3,Math.abs(ft.u)>.6)continue}else qt=[ft.u*.8+.15*Ae(t*Fe/16),.25+.1*Ae(t*Fe/8+ft.i)],ee=.45+.2*Ae(t*Fe/8+ft.i),Xt=T;else if(o==="build"){let Lt=d;qt=[ft.u*ce(.2,1,Lt),ce(-.3,1,Lt)];let Ht=Lt>.75?4:Lt>.5?2:1;ee=.25+1.1*(1-sn(t*Ht))**2,Xt=nn(T,E,Lt)}else x?(qt=[ft.u*.5,.9],ee=.5,Xt=nn(w,[1,.8,.6],.5)):(qt=ed[v.f[Ge]](ft.u,ft.i,t),ee=Sx[v.i[Ge%3]](ft.i,t,ft.n)*(Ge===3?.9:1),Xt=(ft.i+Ge)%3===2?E:(ft.i+Ge)%2?T:w,m<2&&(ee=1.1,qt=ed.open(ft.u,ft.i,t-a.drop+9),Xt=E),o==="outro"&&(qt=[ft.u*(.5+.5*Ps(t*Fe/4)),.55+.3*Ae(t*Fe/4)],ee=.5+f));let[ei,U]=qt,Oe=Ae(U),me=Ps(U),xe=Ae(ei)*me,ct=Ps(ei)*me;ft.g==="house"?(xe=Ae(t*.3+ft.i*1.3)*.5,ct=Ps(t*.4+ft.i)*.5-.2,Oe=-1,ee*=.55,Kt*=1.2):ft.g==="side"?(xe=-Math.sign(ft.x)*(.9+.3*Ae(t*Fe/4+ft.i)),Oe=.1+.3*Ae(t*Fe/8+ft.i),ct=.9):ft.y>3&&Oe>0&&(Oe=-Oe*.62-.05,ft.g==="top"&&(Oe-=.12));let De=ee*R*.78*this.red;l.beam(ft.x,ft.y,ft.z,xe,Oe,ct,Ve,Kt,Le,Xt[0]*De,Xt[1]*De,Xt[2]*De)}let $=h.lasP||(h.lasP=L?[[-c.W*.36,c.SH+2,-2],[c.W*.36,c.SH+2,-2],[0,c.led[0]?c.led[0][1]+c.led[0][4]/2+.5:8,-c.D+1]]:c.W>10?[[-5.5,3.2,-5],[5.5,3.2,-5]]:[[0,3.7,-3.2]]);l.sh.visible=!1,(g&&v.las&&m>2||o==="build"&&d>.35&&!_)&&$.forEach(([ft,qt,ee],Xt)=>{let Ve=L?20:16,Kt=Xt===2?Fn(E,.45):Xt?w:T,Le=(o==="build"?d:1)*1.5*(sn(t*2)<.5||o==="build"?1:.35)*this.red,Ge=.1+.16*Ae(t*Fe/8+Xt*2)+(o==="build"?d*.4:0),ei=.2+.75*(.5+.5*Ae(t*Fe/4+Xt));for(let U=0;U<Ve;U++){let Oe=U/(Ve-1)*2-1,me=Oe*ei+(Xt===2?0:-Math.sign(ft)*.25);l.laser(ft,qt,ee,Ae(me),Ge+.04*Ae(U*1.3+t*Fe/2),Ps(me),L?70:26,Kt[0]*Le,Kt[1]*Le,Kt[2]*Le)}});let V=Math.floor((t-a.drop)/16)%2===1;if(g&&V||o==="bridge"&&t>8){let ft=l.sh.material.uniforms;l.sh.visible=!0,ft.sO.value.set(0,L?c.SH+3.4:c.W>10?3.6:2.9,-c.D*.8),ft.sA.value.set(L?.012:0,.95,L?90:34,.02*Ae(t*Fe/4));let qt=Fn(o==="bridge"?T:nn(w,T,.5+.5*Ae(t*Fe/4)),(o==="bridge"?.22:.5)*this.red);ft.sC.value.set(...qt)}l.end();let K=de.uK.value,q=de.uKc.value,tt=c.led[0]?c.led[0][1]:3,gt=(ft,qt,ee,Xt,Ve,Kt,Le)=>{K[ft].set(qt,ee,Xt,Ve),q[ft].set(Kt[0]*Le,Kt[1]*Le,Kt[2]*Le)},wt=1/(O*O*260),Yt=g?.55+.65*f:.7;gt(0,0,tt+3*O,-c.D+1,wt,nn(w,E,.25),R*4.2*Yt),gt(1,-c.W*.45,4+3*O,-2,wt,T,R*3.6*(g?.5+.6*sn(t+.5):.7)),gt(2,c.W*.45,4+3*O,-2,wt,w,R*3.6*Yt),gt(3,0,c.SH+5.5*O,5.5*O,1/(O*O*42),[1,.95,.9],(_?.1:o==="bridge"?2.2:3)*(x?.7:1));let Z=g&&v.i[0]==="half"?(sn(t*2)<.18?1:0)*.35:0;gt(4,0,c.SH+3,-1,wt*.8,F>.05?[1,.42,.12]:[1,1,1],F*4+D*2.2+Z*5*this.red);let ht=.018+.02*P*(L?.7:1);de.uAmb.value.set(ht+w[0]*.016*P,ht+w[1]*.016*P,ht*1.15+w[2]*.016*P);let yt=this.ledCol(w,T,E,o,f,b);de.uLedC.value.set(...Fn(yt,R*(c.led.length?2.6:.5)));let Rt=nn(nn(w,T,.5+.5*Ae(t*Fe/8)),yt,.4),ot=R*(g?.17+.13*f:.17)*(c.glow?c.glow[1]:1)*(c.sky?.55:1)+D*.1;de.uGlow.value.set(Rt[0]*ot+F*.15,Rt[1]*ot+F*.055,Rt[2]*ot+F*.012);let Ft=.007+.004*P;de.uHaze.value.set(Ft*.22+Rt[0]*.0052*P+(c.sky===1?.045:0)+F*.01,Ft*.22+Rt[1]*.0045*P+(c.sky===1?.018:0)+F*.0035,Ft*.36+Rt[2]*.0066*P+(c.sky===1?.03:0)),de.uSpk.value.set(...Fn(nn(w,E,.6),R*(.5+.8*f)));for(let ft of h.leds){let qt=ft.m.uniforms,ee=0,Xt=0,Ve=0;o==="pre"?ee=9:o==="bridge"?ee=ft.side||Math.floor(t/8)%2?7:6:o==="build"?ee=d>.5?5:2:o==="post"?ee=9:o==="outro"?ee=ft.side?7:4:ee=ft.side?u%4<3?7:v.led:m<4?1:Math.floor((t-a.drop)/4)%3===1?7:v.led,this.onScreen&&(ee=7),ee===9&&ft.side&&(ee=6),qt.uMd.value.set(ee,Xt,Ve,ee===7&&!this.onScreen&&o!=="bridge"&&Math.floor(t/4)%4===3?.55:0),qt.c1.value.set(...w),qt.c2.value.set(...T),qt.c3.value.set(...E),qt.uG.value=(_?.02:o==="pre"?.8:o==="bridge"?.75:x?.6+.6*M:1.15+.35*f)*(this.red<1?.85:1),qt.uE.value.set(b.lo,b.vo,b.hi,0);let Kt=this.card(t);qt.wd.value.set(Kt?Kt.i:0,Kt?(t-Kt.b)/Math.max(1,Kt.e-Kt.b):0,Kt&&Kt.i%3===1&&g?1:0,Kt&&!ft.side&&!this.onScreen?Kt.a:0)}let Re=h.fu,Nt=o==="build",le=o==="bridge"||o==="pre"?[1,0,0]:Nt?[0,1,d*.6]:m<12&&m>=0?[0,.6,1]:u%8<4?[0,1,.55]:[.9,.2,.4],fe=Re.uPen.value;return fe.x=ce(fe.x,le[0],1-Math.exp(-i*4)),fe.y=ce(fe.y,le[1],1-Math.exp(-i*4)),fe.z=ce(fe.z,le[2],1-Math.exp(-i*4)),fe.w=.8,Re.uCtl.value.set(L&&g?u%8>3?.85:.25:L&&Nt?d:0,Nt||u%8>5&&g?.8:0,0,0),Re.uCtc.value.set(...Fn(w,.85)),Re.uCtd.value.set(...Fn(T,.85)),h.dm.uniforms.spc.value.set(...Fn(E,R)),{sec:o,e:p,e2:f,en:b,A:P,c1:w,c2:T,c3:E,rise:d,boom:D,fl:F}}env(t){let e=this.song.env;if(!e)return{lo:.6*(1-sn(t)),vo:.4+.4*Math.abs(Ae(t*2.1)),hi:.4};let i=Vt(Math.floor((t+(e.pre||0))*8),0,e.lo.length-1);return{lo:e.lo[i]/99,vo:e.vo[i]/99,hi:e.hi[i]/99}}ledCol(t,e,i,s,r,a){return s==="pre"?Fn(e,.3):s==="bridge"?Fn(nn(t,e,.7),.4):s==="build"?nn(e,i,.4):nn(nn(t,e,.35),i,.12+.25*r)}card(t){let e=this.song.cards;if(!e)return null;for(let i=e.length-1;i>=0;i--)if(t>=e[i][0]){let[s,r]=e[i];return t>r?null:{i,b:s,e:r,a:Vt((r-t)*2,0,1)}}return null}dancer(t,e){let i=this.song,s=this.V,r=this.sec(e),a=(e-i.drop)/8,o=this.blk,c=Math.floor(a),l=o[(c%24+24)%24],h=o[((c-1)%24+24)%24],p=Vt((a-c)*4,0,1),f=P=>sd[P][t],u=s.form*1.05,g=f(h.form),v=f(l.form),d,m,_;(r==="bridge"||r==="pre")&&(g=v=f(1));let w=Fc(p);d=ce(g[0],v[0],w)*u,m=ce(g[1],v[1],w)*u,s.riser0;let T=this.env(e-0),E=r!=="post"&&r!=="pre",b=r==="bridge"?Math.floor(e/8)%5===t:1;if(r==="pre")_=Un("still",e+t*.4,t,0);else if(r==="bridge")_=Un(b?"call":"wave",e/2+t*.25,t,b?1:0);else if(r==="build")_=Un(i.drop-e<2?"still":"step",e,t,1,{mir:t%2});else if(r==="post")_=Un("wave",e*.5+t*.3,t,0);else{let P=(e-i.drop)%8<4?l.mv:l.mv2;_=Un(e-i.drop<4?"jump":P,e,t,1,{mir:t%2*(c%2)})}if(this.look&&this.look.k===t){let P=this.look,R=Vt(P.w,0,1),D=Un("still",e,t,0);D.L.ua=[.12,.3,1],D.L.la=[.02,.32,1],D.L.hd=[0,.3,1],D.head=[.02,0,.06],_=kc(_,D,R)}let x=E&&b?Vt(T.vo*1.3*(.6+.4*Ae(e*9+t*.2)),0,1):0,M=sn(e*.131+t*.37)<.018?1:0;return{p:_,x:d+(_.root?_.root[0]:0),z:m+(_.root?_.root[1]:0)-s.D*.3,yaw:_.yaw||0,face:{open:x*.75,smile:r==="bridge"?.25:.75,blink:M,wink:this.look?.k===t&&this.look.wink?1:0,brow:r==="bridge"?.6:.2}}}};async function rd(n){let[t,e,i,s,r]=await Promise.all([fetch(n+"data/cast.json").then(o=>o.json()),fetch(n+"data/cast.bin").then(o=>o.arrayBuffer()),Vc(n+"tex/idol.webp"),Vc(n+"tex/crowd.webp"),Vc(n+"tex/face.webp")]),a={};for(let o of t.list)o.geo=ad(o,e),a[o.name]=o;return{M:a,idol:i,crowd:s,face:r}}var Vc=(n,t=!0)=>new Promise((e,i)=>new $r().load(n,s=>{s.flipY=!1,s.colorSpace=t?ii:Ii,s.anisotropy=4,e(s)},void 0,i));function ad(n,t){let e=(h,p)=>new h(t,p[0],p[1]),i=new ni,s=e(Uint16Array,n.pos),r=new Float32Array(s.length);for(let h=0;h<s.length;h++)r[h]=s[h]*n.sc+n.lo[h%3];i.setAttribute("position",new ke(r,3));let o=((h,p,f)=>{let u=new h.constructor(p*4);for(let g=0;g<p;g++)for(let v=0;v<f;v++)u[g*4+v]=h[g*f+v];return u})(e(Int8Array,n.nrm),n.nv,3);i.setAttribute("normal",new ke(o,4,!0)),i.setAttribute("uv",new ke(e(Uint16Array,n.uv),2,!0));let c=new Float32Array(n.nv),l=e(Uint8Array,n.z);for(let h=0;h<n.nv;h++)c[h]=l[h];i.setAttribute("zn",new ke(c,1)),i.setAttribute("ji",new ke(e(Uint8Array,n.ji),4)),i.setAttribute("jw",new ke(e(Uint8Array,n.jw),4,!0)),i.setIndex(new ke(e(Uint16Array,n.idx),1)),n.mk=Object.keys(n.mo||{});for(let h of n.mk){let[p,f,u]=n.mo[h],g=e(Int8Array,[f,u]),v=new Float32Array(u);for(let d=0;d<u;d++)v[d]=g[d]*p;i.setAttribute("m_"+h,new ke(v,3))}return i}var wx=n=>`vec3 alb; float gl = .05, glow = 0.; int z = int(vZ+.5); vec4 t = texture2D(map, vUv); FACE
  if (z==0) { alb = SKN*SKIN; gl = .12; } else if (z==1) alb = t.rgb; else if (z==2) alb = t.rgb*TMIX; else if (z==3) { if (t.a < .42) discard; alb = t.rgb*HAIR; gl = .5*t.r; } else if (z==13) { alb = t.rgb*EYE; gl = .9; } else if (z==14) { if (t.a < .4) discard; alb = BROW; }
  HAIR2 else if (z==15) { vec4 q = texture2D(prt, vUv); alb = mix(BACK, q.rgb, q.a); } ${n}`,od=(n,t,e,i,s,r,a="")=>`#define RK ${a?"1.":".55"}
uniform sampler2D map, prt; ${Ue} ${n} varying vec2 vUv; varying vec3 vN, vW; flat varying float vZ; void main(){ ${wx(r).replace("SKN",n.includes("hc")?"mix(vec3(1.,.80,.68), t.rgb, .30)":"t.rgb").replace("SKIN",t).replace("BROW",n.includes("hc")?"hairC*.5+.006":"t.rgb*.10").replace("TMIX",e).replace("EYE",n.includes("hc")?"mix(eyeC*1.3, vec3(1.15), smoothstep(.25,.8,dot(t.rgb,vec3(.33))))":"1.1").replace("HAIR",i).replace("BACK",s).replace("FACE",n.includes("hc")?"vec3 hn0 = normalize(vN); if (z==16) { vec2 q = vUv; float y = .65-q.y*1.8; float ob = fx.y > .12 ? 1. : 0.; vec2 T0 = vec2(mod(fx.w,4.), floor(fx.w*.25+.01)), T1 = vec2(mod(fx.w+5.,4.), floor((fx.w+5.)*.25+.01)); vec2 dx = dFdx(q)*vec2(.25,.3333), dy = dFdy(q)*vec2(.25,.3333); float eye = smoothstep(-.34,-.30,y); float bl = fx.x > .5 || (fx.z > .5 && q.x > .5) ? 1. : 0.; vec2 qb = q; if (eye < .5 && ob > .5) { float m = .690; qb.y = m + (q.y-m)/mix(.32,1.05,clamp(fx.y,0.,1.)); qb.x = .5+(q.x-.5)/mix(.86,1.,fx.y); qb = clamp(qb, .01, .99); } vec4 A = textureGrad(fmap, (T0+clamp(q,.006,.994))*vec2(.25,.3333333), dx, dy), B = textureGrad(fmap, (T1+clamp(qb,.006,.994))*vec2(.25,.3333333), dx, dy); float k = eye > .5 ? bl : ob; t = mix(A, B, k); }":"").replace("HAIR2",n.includes("hc")?"else if (z==16) { alb = t.rgb*skinC; gl = .03; } else if (z==17) { float s1 = n2(vec2(vUv.x*26., vUv.y*2.)), s2 = n2(vec2(vUv.x*70.+3., vUv.y*3.)); float rg = abs(hn0.y - .46 + (s1-.5)*.16); alb = hairC*2.*(.58+.55*vUv.y+.30*s1+.16*s2)*(.80+.40*smoothstep(-.2,.8,hn0.y)); alb += (hairC*1.5+.10)*smoothstep(.14,.0,rg)*(.5+.6*s2); gl = .28; }":"")}
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; SOFT float ao = .45+.55*smoothstep(0., 1.3, vW.y-FLOOR); vec3 c = lit(alb*ao, n, vW, gl, RK)${a}; c += alb*glow; gl_FragColor = vec4(haze(c, vW), 1.); }`,_r=class{constructor(t,e,i,s,r){this.m=t,this.J={joints:t.joints},this.B=new Float32Array(en*12),this.v4=Array.from({length:en*3},()=>new $t);let a=t.mk;this.u=Me({map:{value:e},prt:{value:i||null},bones:{value:this.v4},M:{value:new Ie},pal:{value:Array.from({length:12},()=>new Zt(.5,.5,.5))},hairC:{value:new Zt(.1,.07,.05)},skinC:{value:new Zt(1,1,1)},gGlow:{value:0},lift:{value:0},expo:{value:.5},hc:{value:new B},eyeC:{value:new Zt(1,1,1)},mw:{value:a.map(()=>0)},fly:{value:0},fmap:{value:null},fx:{value:new $t},fill:{value:new Zt(0,0,0)}});let o=t.geo;this.mesh=be(o,new ue({uniforms:this.u,side:Te,vertexShader:`uniform vec4 bones[${en*3}]; uniform mat4 M; ${a.length?`uniform float mw[${a.length}];`:""} attribute float zn; attribute vec4 ji, jw; ${a.map(c=>`attribute vec3 m_${c};`).join("")} varying vec2 vUv; varying vec3 vN, vW; flat varying float vZ;
      void main(){ vec3 p0 = position ${a.map((c,l)=>`+ m_${c}*mw[${l}]`).join(" ")}; vec4 a = vec4(0.), b = vec4(0.), c = vec4(0.); for (int i=0;i<4;i++){ int k = int(ji[i]+.5)*3; a += bones[k]*jw[i]; b += bones[k+1]*jw[i]; c += bones[k+2]*jw[i]; } vec4 q = vec4(p0,1.); vec4 w = M*vec4(dot(a,q),dot(b,q),dot(c,q),1.); vN = mat3(M)*vec3(dot(a.xyz,normal.xyz),dot(b.xyz,normal.xyz),dot(c.xyz,normal.xyz)); vW = w.xyz; vUv = uv; vZ = zn; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:od("uniform vec3 pal[12], hairC, skinC, fill; uniform vec3 hc, eyeC; uniform sampler2D fmap; uniform vec4 fx; uniform float gGlow, lift, expo;","skinC",r?"mix(vec3(1.), mix(pal[5], pal[4], smoothstep(.64,.9,t.a)), smoothstep(.34,.48,t.a))":"mix(vec3(1.), pal[4], t.a)",r?"hairC*2.*(.9+.9*smoothstep(.13,.0,abs(normalize(vN).y-.50)))":"hairC*2.","pal[4]","else { int k = min(z, 11); alb = pal[k]; if (z==10) gl = .8; if (z==7) { gl = .9; glow = gGlow; } if (z==11) alb = vec3(.10,.012,.02); }"," + alb*fill*(.55+.45*max(dot(n, normalize(cameraPosition-vW)),0.)); "+(r?"c *= expo*(z==0||z==16 ? vec3(1.34,1.19,1.13) : vec3(1.)); c = c/(1.+.16*max(c.r,max(c.g,c.b)));":"")).replace("FLOOR","lift").replace("SOFT",r?"if (z==16) { vec3 hn = normalize(vW-hc); n = normalize(mix(n, hn, .35)); } if (z==16||z==0) n = normalize(n + normalize(cameraPosition-vW)*.45);":"")}),s||3),this.M=this.u.M.value,this.pos=new B}pose(t,e=0,i=0,s=0,r=0,a=1){va(this.J,t,this.B);for(let l=0;l<this.v4.length;l++)this.v4[l].fromArray(this.B,l*4);let o=Math.cos(r)*a,c=Math.sin(r)*a;return this.M.set(o,0,c,e,0,a,0,i,-c,0,o,s,0,0,0,1),this.pos.set(e,i,s),this.u.lift.value=i,this.at("head",this.u.hc.value),this}at(t,e=new B){return e.fromArray(this.J.out[t]).applyMatrix4(this.M)}morph(t){this.u.fx.value.set(t.blink||0,t.open||0,t.wink||0,this.fi||0),this.m.mk.forEach((e,i)=>this.u.mw.value[i]=t[e]||0)}colors(t){for(let e in t)e==="hair"?this.u.hairC.value.set(t[e]):e==="skin"?this.u.skinC.value.set(t[e]):this.u.pal.value[+e].set(t[e]);return this}},xa=Object.keys(Mn),Gc=class{constructor(t,e,i,s){this.K={},this.group=new Ai;let r=e.length*xa.length*Nn,a=new Float32Array(en*3*r*4);this.row={},e.forEach((f,u)=>{let g={joints:t.M[f].joints};xa.forEach((v,d)=>{let m=(u*xa.length+d)*Nn;for(let _=0;_<Nn;_++)a.set(va(g,Mn[v].f(_/Nn)),(m+_)*en*12)}),this.row[f]=u*xa.length*Nn});let o=this.tex=new rr(a,en*3,r,Pi,wi);o.needsUpdate=!0,this.bt={value:o};let c=`precision highp sampler2D; uniform sampler2D bt; uniform float uB; uniform vec4 hit[4]; attribute vec4 iA, iB, iC, iD; mat3x4 bn(float b, int r){ int x = int(b+.5)*3; return mat3x4(texelFetch(bt,ivec2(x,r),0), texelFetch(bt,ivec2(x+1,r),0), texelFetch(bt,ivec2(x+2,r),0)); }
      // iB: clip row, beats per loop, phase offset (beats), energy ; the song's beat drives every pose
      void fr(out int r0, out int r1, out float k){ float f = fract((uB + iB.z)/iB.y)*${Nn}.; float a = floor(f); k = f-a; r0 = int(iB.x + a + .5); r1 = int(iB.x + mod(a+1., ${Nn}.) + .5); }
      vec3 place(vec3 p){ float c = cos(iA.w), s = sin(iA.w); p.y = mix(p.y*.985, p.y, iB.w); return vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z)*iD.w + iA.xyz; }`,l=this.hit={value:Array.from({length:4},()=>new $t)};e.forEach(f=>{let u=t.M[f],g=i[f]||64,v=f[0]==="g",d=yi(u.geo,g,{iA:4,iB:4,iC:4,iD:4});d.instanceCount=0;let m=be(d,new ue({side:Te,uniforms:Me({map:{value:t.crowd},prt:{value:s},bt:this.bt,hit:l}),vertexShader:c.replace("uniform float uB;","uniform float uB;")+`attribute float zn; attribute vec4 ji, jw; varying vec2 vUv; varying vec3 vN, vW, vT, vS; flat varying float vZ, vH; varying float vF;
        void main(){ int r0, r1; float k; fr(r0, r1, k); mat3x4 m = mat3x4(0.); for (int i=0;i<4;i++) if (jw[i] > .01) { m += bn(ji[i], r0)*(jw[i]*(1.-k)); m += bn(ji[i], r1)*(jw[i]*k); } vec3 p = vec4(position,1.)*m; vec3 n = normal.xyz*mat3(m); float c = cos(iA.w), s = sin(iA.w); vN = vec3(c*n.x+s*n.z, n.y, -s*n.x+c*n.z); vec3 w = place(p); vW = w; vF = iA.y; vT = iC.rgb; vS = iD.rgb; vH = iC.w; vUv = uv; vZ = zn; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:od("varying vec3 vT, vS; flat varying float vH; varying float vF;","vec3(1.,.97,.95)","mix(vec3(1.), vT*1.15, t.a)","mix(vec3(.05,.035,.03), vec3(.42,.24,.13), vH*vH)*2.","vT*.62","else if (z==5) alb = vS; else if (z==4) alb = vT; else alb = vec3(.03);").replace("FLOOR","vF").replace("SOFT","")}),3);this.group.add(m),this.K[f]={g:d,n:g,i:0,me:m}});let h=new Wr(.017,.014,.26,6,1,!0);h.translate(0,.19,0);let p=new Zn(.03,.12,.03);this.P={},e.forEach(f=>{let u=i[f]||64,g=new Ss;g.setAttribute("position",h.attributes.position),g.setAttribute("uv",h.attributes.uv),g.setIndex(h.index);for(let P of["iA","iB","iD"])g.setAttribute(P,this.K[f].g.attributes[P]);let v=new ys(new Float32Array(u*4),4);g.setAttribute("iP",v),g.instanceCount=0;let d=t.M[f].joints,m=10,_=d[10],w=d[18],T=d[17],E=new B(w[0]-T[0],w[1]-T[1],w[2]-T[2]).normalize(),b=new Bi().setFromUnitVectors(new B(0,1,0),E),x=new Ie().makeRotationFromQuaternion(b).setPosition(w[0]+E.x*.07,w[1]+E.y*.07,w[2]+E.z*.07),M=be(g,new ue({uniforms:Me({bt:this.bt,MM:{value:x}}),vertexShader:c+"attribute vec4 iP; uniform mat4 MM; varying vec3 vC, vW; varying float vV; void main(){ int r0, r1; float k; fr(r0, r1, k); mat3x4 m = bn(18., r0)*(1.-k) + bn(18., r1)*k; vec3 p = (MM*vec4(position*(iP.w > 0. ? 1. : 0.),1.)).xyz; vec3 w = place(vec4(p,1.)*m); vW = w; vC = iP.rgb*iP.w; vV = uv.y; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`${Ue} varying vec3 vC, vW; varying float vV; void main(){ vec3 c = vC*(.75+.5*vV) + vec3(dot(vC,vec3(.33)))*.22; gl_FragColor = vec4(mix(hazeAt(vW), c, exp(-length(vW-cameraPosition)*uHz*.55)), 1.); }`.replace("uniform float uT, uB, uHz;","uniform float uT, uB, uHz;")}),4);this.group.add(M),this.P[f]={g,pc:v}})}clear(){for(let t in this.K)this.K[t].i=0}add(t,e,i,s,r,a,o,c,l,h,p,f,u){let g=this.K[t];if(!g||g.i>=g.n)return null;let v=g.i++,d=g.g.attributes;d.iA.setXYZW(v,e,i,s,r),d.iC.setXYZW(v,...h,p),d.iD.setXYZW(v,...f,l),this.P[t].pc.setXYZW(v,...u||[0,0,0,0]);let m={n:t,i:v,x:e,y:i,z:s,yaw:r,off:o,energy:c};return this.clip(m,a),m}clip(t,e,i=t.off){t.c=e,this.K[t.n].g.attributes.iB.setXYZW(t.i,this.row[t.n]+xa.indexOf(e)*Nn,Mn[e].beats,i,t.energy),this.dirty=1}move(t,e,i,s,r=t.yaw){t.x=e,t.y=i,t.z=s,t.yaw=r,this.K[t.n].g.attributes.iA.setXYZW(t.i,e,i,s,r),this.dirty=1}pen(t,e){this.P[t.n].pc.setXYZW(t.i,...e),this.P[t.n].pc.needsUpdate=!0}flush(t){if(!(!this.dirty&&!t)){this.dirty=0;for(let e in this.K){let i=this.K[e];i.g.instanceCount=this.P[e].g.instanceCount=i.i,i.me.visible=i.i>0;for(let s of t?["iA","iB","iC","iD"]:["iA","iB"])i.g.attributes[s].needsUpdate=!0;t&&(this.P[e].pc.needsUpdate=!0)}}}dispose(){this.tex.dispose()}};async function cd(n,t,e){let i=await(await fetch(t+"data/cast_part.json")).json(),s=await(await fetch(t+"data/cast_part.bin")).arrayBuffer(),r=await Vc(t+"tex/idol_part.webp");for(let a of i.list)a.geo=ad(a,s),n.cast.M[a.name]=a;n.idols.forEach((a,o)=>{let c=e[o][0],l=i.list.some(p=>p.name===c);n.sc.remove(a.mesh);let h=new _r(l?n.cast.M[c]:n.cast.M[i.list[o%i.list.length].name],r,null,3,!0);h.fi=o,h.u.fmap.value=n.cast.face,h.u.fill.value.set(.1,.1,.1),h.mesh.layers.enable(1),n.sc.add(h.mesh),n.idols[o]=h})}var On=14,ld=Math.PI*2,Ph=9.8,hd=n=>n-Math.floor(n),Tx={chika:{push:.15,gust:[.25,7],vents:[[1.5,.7,1,-1.1]],swirl:.25},house:{push:0,gust:[.35,5],vents:[[-2.1,.6,1.3,.7],[2.1,.6,1.3,-.7]],swirl:.35},hall:{push:0,gust:[.18,9],vents:[[0,.8,.9,0]],swirl:.18},arena:{push:.25,gust:[.55,6],vents:[[-2.4,.8,1.5,.9],[1.4,.6,1.3,-.8]],swirl:.45},dome:{push:-.35,gust:[.7,8],vents:[[2.2,.9,1.5,-1]],swirl:.8},fes:{push:.5,gust:[1.9,5.5],vents:[],swirl:.5},space:{push:0,gust:[.5,11],vents:[[0,1.2,.8,.6]],swirl:1.1}},rn={front:{n:"\u6700\u524D\u5217",f:0,d:"\u30C6\u30FC\u30D7\u306F\u982D\u306E\u4E0A\u3092\u8D8A\u3048\u3066\u3044\u304F\u3002\u305D\u306E\u304B\u308F\u308A\u3001\u76EE\u304C\u5408\u3046\u3002",num:.62,top:.35,riv:1.15,fan:3,push:.8,air:.7},fore:{n:"\u524D\u65B9\u30D6\u30ED\u30C3\u30AF",f:.2,d:"\u964D\u308B\u91CF\u306F\u591A\u3044\u3002\u53D6\u308A\u306B\u6765\u308B\u4EBA\u3082\u591A\u3044\u3002",num:1,top:0,riv:1.2,fan:1.6,push:1.3,air:.9},mid:{n:"\u4E2D\u592E\u30D6\u30ED\u30C3\u30AF",f:.42,d:"\u3044\u3061\u3070\u3093\u964D\u308B\u5834\u6240\u3002\u5168\u54E1\u304C\u77E5\u3063\u3066\u3044\u308B\u3002",num:1.22,top:0,riv:1,fan:1,push:1.1,air:1},back:{n:"\u5F8C\u65B9\u30D6\u30ED\u30C3\u30AF",f:.68,d:"\u9AD8\u3044\u3068\u3053\u308D\u3092\u6D41\u308C\u3066\u304F\u308B\u3002\u305F\u3081\u3066\u8DF3\u3079\u3002",num:.95,top:.45,riv:.85,fan:.7,push:.8,air:1.3},last:{n:"\u6700\u5F8C\u5217",f:1,d:"\u91CF\u306F\u5C11\u306A\u3044\u3002\u3067\u3082\u3001\u307E\u308F\u308A\u306B\u8AB0\u3082\u3044\u306A\u3044\u3002",num:.72,top:.2,riv:.35,fan:.5,push:.3,air:1.5,gold:2.2},side:{n:"\u898B\u5207\u308C\u5E2D",f:.15,d:"\u30B9\u30C6\u30FC\u30B8\u306F\u534A\u5206\u3002\u7A7A\u8ABF\u306F\u5168\u529B\u3002",num:.95,top:.1,riv:.8,fan:1.3,push:.7,air:2.1,x:1},pa:{n:"\u97F3\u97FF\u5353\u306E\u6A2A",f:.5,d:"\u62BC\u3055\u308C\u306A\u3044\u3002\u843D\u3061\u7740\u3044\u3066\u3001\u9078\u3079\u308B\u3002",num:.88,top:.1,riv:.6,fan:.8,push:0,air:1},kan:{n:"\u95A2\u4FC2\u8005\u5E2D",f:.36,d:"\u307E\u308F\u308A\u306F\u8155\u7D44\u307F\u3002\u8DF3\u3093\u3067\u3044\u308B\u306E\u306F\u3001\u3042\u306A\u305F\u3060\u3051\u3002",num:1.05,top:.1,riv:.18,fan:1.2,push:0,air:.9}},Ex={ag:{n:"\u9280\u30C6\u30FC\u30D7",m:1},mem:{n:"\u30E1\u30F3\u30D0\u30FC\u30AB\u30E9\u30FC",m:1.6},oshi:{n:"\u63A8\u3057\u30AB\u30E9\u30FC",m:3},au:{n:"\u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A\u91D1\u30C6\u30FC\u30D7",m:20},fake:{n:"\u7D19\u5439\u96EA",m:0}},Is=class{constructor(t){Object.assign(this,{venue:"arena",seat:"mid",oshi:0,perk:{},lv:1,enc:0},t),this.r=Mi(this.seed||1),this.s=rn[this.seat],this.air=Tx[this.venue],this.fakeK??=0,this.airK??=1,this.pushK??=1,this.rivK??=1,this.spb=60/this.song.bpm,this.b=0,this.t=0,this.px=this.x0||0,this.vx=0,this.tx=this.px,this.y=0,this.vy=0,this.ch=0,this.chT=0,this.st="ground",this.rx=this.ry=0,this.rT=0,this.land=0,this.hands=[{x:-.16,y:1},{x:.16,y:1}],this.tapes=[],this.ev=[],this.score=0,this.n=0,this.cnt={ag:0,mem:0,oshi:0,au:0,fake:0},this.col=[0,0,0,0,0],this.combo=0,this.maxC=0,this.cT=0,this.maxH=0,this.both=0,this.ten=t.ten??.25,this.nori=0,this.noriN=0,this.jumps=0,this.miss=0,this.jumpN=0,this.got=[],this.shove=null,this.lastCatch=-9,this.g=Ph*(this.gK||(this.venue==="space"?.55:1)),this.R=3.3,this.boost=0,this.fansa=null,this.fansaN=0,this.over=0,this.rival(),this.score_(),this.beatN=-1,this.taps=[]}emit(t,e={}){this.ev.push({k:t,...e})}rival(){let t=this.r,e=[-2.35,-1.45,-.75,.8,1.5,2.4],i=this.s.riv*this.rivK*(.72+.14*this.lv);this.riv=e.map((s,r)=>({i:r,x:s,hx:s,y:0,vy:0,st:0,wait:t.range(0,.5),sk:Vt(i*t.range(.55,1.2),.05,1.6),jump:t.range(.42,.78)+.05*this.lv,n:0,tgt:null,kind:t.pick(["tall","quick","wild","calm"]),hand:{x:0,y:0}}));for(let s of this.riv)s.kind==="tall"&&(s.jump+=.18),s.kind==="quick"&&(s.sk*=1.2)}score_(){let t=this.song,e=this.r,i=this.sched=[],s=(this.enc?1.75:1)*(this.venue==="fes"?Math.max(.95,this.s.num)*1.12:this.s.num)*(1+.05*this.lv)*(this.perk.rain||1),r=t.drop+.6,a=t.out+5,o=this.top0=this.venue==="chika"?5.3:7.5,c=this.spb,l=r,h=(this.enc?3:1)*(this.gold??.01)*(this.s.gold||1)*(this.perk.gold||1),p=!1,f=[t.drop,this.mid??t.drop+Math.round((t.out-t.drop)/16)*8,t.out];for(;l<a;){let u=Math.min(...f.map(w=>l>=w?(l-w)*c:99)),g=ce(1.35,2.9,Math.exp(-u/4.5))*s;l+=Math.max(.12,-Math.log(1-e()*.97)/g*.75+.22/g)/c;let v=e(),d=this.fakeK||.15+.02*this.lv,m=v<d?"fake":v<d+.2?"mem":"ag",_=-1;m==="mem"&&(_=e.chance(.42*(this.perk.oshi||1))?this.oshi:e.int(0,4),_===this.oshi&&(m="oshi")),i.push({b:l,type:m,col:_,x:e.range(-1,1),h:e.range(0,1),ph:e()}),e.chance(.2)&&m!=="fake"&&i.push({b:l+.05,type:"ag",col:-1,x:i[i.length-1].x+e.pick([-.16,.16]),h:i[i.length-1].h,ph:e(),pair:1})}if((e.chance(h*1)||this.forceGold)&&i.push({b:t.drop+e.range(10,Math.max(12,t.out-t.drop-6)),type:"au",col:this.oshi,x:e.range(-.6,.6),h:1,ph:e()}),i.sort((u,g)=>u.b-g.b),this.si=0,this.surges=[],this.s.push>0)for(let u=t.drop+10;u<t.out;u+=e.range(14,24))this.surges.push({b:u,d:e.sign?e.sign():e()<.5?-1:1,f:Math.max(this.s.push,this.pushK>1?1:0)*this.pushK*e.range(.7,1.2)});this.fb=this.enc?-1:t.drop+16+e.int(0,Math.max(0,Math.floor((t.out-t.drop-32)/8)))*8,this.fansaOn=!this.enc&&(this.forceFansa||e.chance(Vt(.26*this.s.fan*(this.perk.fan||1),.05,.92))),this.miracle=this.fansaOn&&(this.forceMiracle||e.chance(.14)),this.fk=e.chance(.6)?this.oshi:e.int(0,4)}wind(t,e,i){let s=this.air,r=(this.venue==="fes"?Math.min(1.25,this.s.air):this.s.air)*this.airK,a=Math.sin(i*ld/s.gust[1]),o=Math.sin(i*ld/s.gust[1]*.37+1),c=s.push+s.gust[0]*(a>0?a*a:-a*a)*(.6+.4*o),l=0;for(let[h,p,f,u]of s.vents){let g=Math.exp(-(((t-h)/p)**2))*Vt((e-1.5)/2,0,1);c+=u*g,l+=f*g*(.7+.3*Math.sin(i*1.3+h))}return c+=s.swirl*Math.sin(e*1.1+i*.9)*.6,[c*r,l*r]}spawn(t,e=this.px+t.x*2.15,i=this.top0+t.h*.9){let s={id:++this.tid||(this.tid=1),type:t.type,col:t.col,L:t.type==="fake"?.42:t.type==="au"?2.3:1.55+.5*t.ph,n:t.type==="fake"?5:On,p:null,o:null,tw:t.ph*6.28,tr:(.6+t.ph*1.6)*(t.ph>.5?1:-1),ph:t.ph*40,age:0,st:"air",z:(t.ph-.5)*.24,drop:1.35+.75*hd(t.ph*7.3)+(t.type==="fake"?.35:0)-(t.type==="au"?.25:0),a:1,pin:-1,tilt:hd(t.ph*3.7)},r=s.L/(s.n-1),a=s.p=new Float32Array(s.n*3),o=s.o=new Float32Array(s.n*3),c=Math.cos(t.ph*9),l=.4+.6*Math.abs(Math.sin(t.ph*9));for(let h=0;h<s.n;h++)a[h*3]=e+c*r*h*.6+Math.sin(h*.9+s.ph)*.06,a[h*3+1]=i+l*r*h*.6,a[h*3+2]=s.z+Math.cos(h*.9+s.ph)*.06;o.set(a);for(let h=0;h<s.n;h++)o[h*3+1]+=.018;return s.sl=r,this.tapes.push(s),s}stepTape(t,e){let i=t.p,s=t.o,r=t.n,a=this.t,o=t.st!=="air";t.age+=e;let c=Ph/t.drop,l=Math.exp(-e*1);for(let h=0;h<r;h++){let p=h*3,f=(i[p]-s[p])/e,u=(i[p+1]-s[p+1])/e,g=(i[p+2]-s[p+2])/e,[v,d]=o?[Math.sin(a*3+h)*.3,0]:this.wind(i[p],i[p+1],a),m=h/r,_=o?.5:1,w=t.ph+a*(1.7+t.tilt)-h*.55,T=(o?.6:2.6+(t.type==="fake"?5:0))*Math.sin(w),E=o?3:c*(.82+.36*m),b=(v-f)*E*(o?1:.9)+T,x=-Ph*(o?.8:1)+(d-u)*E+Math.abs(T)*.35*_,M=-g*E+(o?0:(t.z-i[p+2])*9)+Math.cos(w*1.3)*1.6*_;s[p]=i[p],s[p+1]=i[p+1],s[p+2]=i[p+2],i[p]+=(f+b*e)*e,i[p+1]+=(u+x*e)*e,i[p+2]+=(g+M*e)*e}if(t.pin>=0){let h=t.pin*3;i[h]=s[h]=t.hx,i[h+1]=s[h+1]=t.hy,i[h+2]=s[h+2]=t.hz}for(let h=0;h<(o?7:4);h++)for(let p=0;p<r-1;p++){let f=p*3,u=f+3,g=i[u]-i[f],v=i[u+1]-i[f+1],d=i[u+2]-i[f+2],m=Math.hypot(g,v,d)||1e-5,_=(m-t.sl)/m,w=p===t.pin?0:p+1===t.pin?1:.5,T=p+1===t.pin?0:p===t.pin?1:.5;g*=_,v*=_,d*=_,i[f]+=g*w,i[f+1]+=v*w,i[f+2]+=d*w,i[u]-=g*T,i[u+1]-=v*T,i[u+2]-=d*T}if(o){let h=t.bx??this.px,p=(t.by??this.y)+1.42;for(let f=0;f<r;f++){let u=f*3,g=i[u]-h,v=i[u+2]-(t.bz||0),m=i[u+1]>p?0:.215,_=Math.hypot(g,v*1.35)||1e-4;if(_<m){let w=m/_;i[u]=h+g*w,i[u+2]=(t.bz||0)+v*w}}}t.tw+=t.tr*e}move(t){this.tx=Vt(t,-this.R,this.R)}hold(){this.st==="ground"&&(this.st="charge",this.chT=0)}jump(t=null){if(this.st==="air")return!1;let e=t??Vt((this.chT-.12)/.55,0,1),i=this.beatOff(),s=Math.abs(i)<.115,r=ce(.58,1.22,e)*(this.perk.jump||1);return this.tired>0&&(r*=.8),this.jumps++,s?(r*=1.1,this.nori++,this.noriN++,this.ten=Math.min(1,this.ten+.07*(this.perk.nori||1)),this.emit("nori",{q:Math.abs(i)<.06?2:1,n:this.nori})):(this.nori=0,this.ten=Math.max(0,this.ten-.015)),this.vy=Math.sqrt(2*this.g*r),this.st="air",this.pw=e,this.rx=this.ry=0,this.rT=0,this.jumpN=0,this.ca=[0,0],this.jt=0,this.emit("jump",{c:e,on:s}),!0}release(){this.st==="charge"&&this.jump()}cancel(){this.st==="charge"&&(this.st="ground")}reach(t,e){if(this.st!=="air")return;let i=Math.hypot(t,e)||1;this.rx=t/i,this.ry=e/i,this.rT=.62,this.emit("reach",{dx:this.rx,dy:this.ry}),this.fansa&&this.fansa.st==="call"&&this.ry>.6&&this.fansaHit()}beatOff(){return(this.b-Math.round(this.b))*this.spb}clapTap(){let t=this.beatOff(),e=Math.abs(t)<.12;return this.taps.push(e?1:0),e?(this.nori++,this.ten=Math.min(1,this.ten+.05*(this.perk.nori||1))):this.nori=0,this.emit("clap",{ok:e,q:Math.abs(t)<.06?2:1,n:this.nori}),e}fansaHit(){let t=this.fansa;t.st="hit",t.t=0,this.fansaN++,this.ten=1,this.boost=8*this.spb;let e=this.miracle?5e3:1500;if(this.score+=e,this.emit("fansa",{k2:t.k,p:e,miracle:this.miracle}),this.miracle)for(let i=0;i<3;i++)this.spawn({type:i===1?"au":"oshi",col:this.oshi,x:0,h:0,ph:this.r()},this.px+(i-1)*.35,4.4+i*.3)}step(t,e){this.b=e,this.t+=t;let i=this.song,s=this.t,r=Math.floor(e);for(r!==this.beatN&&(this.beatN=r);this.si<this.sched.length&&this.sched[this.si].b<=e+0;){let u=this.sched[this.si++];this.tapes.filter(g=>g.st==="air").length<26&&(this.spawn(u),u.type==="au"&&this.emit("goldseen"))}this.st==="charge"&&(this.chT+=t),this.ch=this.st==="charge"?Vt((this.chT-.12)/.55,0,1):_e(this.ch,0,14,t),this.tired=Math.max(0,(this.tired||0)-t),this.land=Math.max(0,this.land-t*4),this.boost=Math.max(0,this.boost-t);let a=(this.st==="air"?3.4:this.st==="charge"?2.4:4.6)*(this.perk.run||1),o=Vt((this.tx-this.px)*13,-a,a);this.vx=_e(this.vx,o,this.st==="air"?7:18,t),this.px=Vt(this.px+this.vx*t,-this.R,this.R);for(let u of this.surges)!u.w&&e>u.b-3&&(u.w=1,this.emit("surgewarn",{d:u.d})),!u.g&&e>u.b&&(u.g=1,this.shove={t:0,d:u.d,f:u.f},this.emit("surge",{d:u.d,safe:this.st==="air"}));if(this.shove){let u=this.shove;if(u.t+=t,this.st!=="air"){let g=u.d*u.f*2.6*Math.exp(-u.t*5)*(this.perk.firm?1-this.perk.firm:1);this.px=Vt(this.px+g*t,-this.R,this.R),this.tx=Vt(this.tx+g*t,-this.R,this.R)}u.t>.8&&(this.shove=null)}this.st==="air"&&(this.jt+=t,this.vy-=this.g*t,this.y+=this.vy*t,this.y<=0&&(this.y=0,this.vy=0,this.st="ground",this.land=1,!this.jumpN&&e>i.drop&&this.miss++,this.emit("land",{n:this.jumpN}))),this.rT=Math.max(0,this.rT-t),this.rT<=0&&this.st!=="air"&&(this.rx=_e(this.rx,0,12,t),this.ry=_e(this.ry,0,12,t));let c=this.hands,l=this.st==="air",h=this.rT>0?Math.min(1,this.rT*5):0,p=this.perk.arm||0;for(let u=0;u<2;u++){let g=u?1:-1,v=c[u],d=this.ry>.6||Math.sign(this.rx)===g||Math.abs(this.rx)<.2,m=g*.17,_=this.st==="ground"?1:this.st==="charge"?.82-.1*this.ch:2.02+p;l&&h&&d?(m+=this.rx*.5*h,_+=this.ry*.24*h-Math.abs(this.rx)*.1*h):l&&h&&(m+=this.rx*.22*h,_-=.12*h);let w=null,T=(d&&h?.4:.16)+p*.5;if(l){for(let b of this.tapes)if(b.st==="air")for(let x=0;x<b.n;x++){let M=Math.hypot(b.p[x*3]-(this.px+m),b.p[x*3+1]-(this.y+_));M<T&&(T=M,w=[b.p[x*3]-this.px,b.p[x*3+1]-this.y])}}w&&(m=ce(m,w[0],.8),_=ce(_,w[1],.8));let E=l?20:11;v.x=_e(v.x,m,E,t),v.y=_e(v.y,_,E,t)}for(let u of this.tapes)if(this.stepTape(u,t),u.st==="air"){let g=9;for(let v=0;v<u.n;v++)g=Math.min(g,u.p[v*3+1]);l&&this.jt>.03&&this.tryCatch(u),u.st==="air"&&u.p[1]<.9&&g<.6&&(u.st="lost",u.a=0,u.type!=="fake"&&Math.abs(u.p[0]-this.px)<1.2&&this.emit("lost"))}else if(u.st==="me"){let g=c[u.hand];u.k+=t;let v=Vt((u.k-.22)/.35,0,1),d=v*v*(3-2*v);u.hx=this.px+ce(g.x,u.sx,d),u.hy=this.y+ce(g.y,u.sy,d)-(this.land?.03:0),u.hz=ce(0,u.sz,d),u.bx=this.px,u.by=this.y}else if(u.st==="riv"){let g=this.riv[u.who];u.k+=t,u.hx=g.x+g.hand.x,u.hy=g.y+g.hand.y,u.hz=.02,u.bx=g.x,u.by=g.y,u.a=Vt(3-u.k*1.2,0,1)}this.tapes=this.tapes.filter(u=>u.a>0);let f=this.tapes.filter(u=>u.st==="me");if(f.length>9){let u=f[0];u.a=Math.max(0,u.a-t*3)}if(this.rivals(t),this.combo&&s-this.cT>(this.perk.combo||1)*3.1&&(this.emit("combo0",{n:this.combo}),this.combo=0),this.fansaOn&&!this.fansa&&e>=this.fb-2&&(this.fansa={k:this.fk,st:"look",t:0},this.emit("look",{k2:this.fk})),this.fansa){let u=this.fansa;u.t+=t,u.st==="look"&&e>=this.fb?(u.st="call",u.t=0):u.st==="call"&&e>this.fb+6?(u.st="miss",u.t=0,this.emit("fansamiss")):(u.st==="miss"&&u.t>1||u.st==="hit"&&u.t>8*this.spb)&&(u.st="done")}e>i.out+11&&!this.over&&(this.over=1,this.emit("over"))}mult(){return 1+Math.min(this.combo,30)*.08}tryCatch(t){let e=.105+(this.perk.grip||0);for(let i=0;i<2;i++){if(this.ca[i]>1)continue;let s=this.hands[i],r=this.px+s.x,a=this.y+s.y;for(let o=0;o<t.n;o++)if(Math.hypot(t.p[o*3]-r,t.p[o*3+1]-a)<e)return this.take(t,i,o,r,a)}}take(t,e,i,s,r){if(t.type==="fake"){t.st="gone",t.a=0;let u=this.combo;this.combo=0,this.cnt.fake++,this.emit("fake",{x:s,y:r,c:u});return}let a=this.t;t.st="me",t.hand=e,t.pin=i,t.k=0,t.hx=s,t.hy=r,t.hz=t.p[i*3+2];let o=this.r;t.sx=(e?1:-1)*o.range(.05,.17),t.sy=1.44+o.range(-.04,.05),t.sz=o.range(-.03,.12),this.ca[e]++,this.jumpN++,this.n++,this.cnt[t.type]++,t.col>=0&&this.col[t.col]++,this.combo++,this.maxC=Math.max(this.maxC,this.combo),this.cT=a;let c=this.jumpN>1&&this.lastHand!==e&&a-this.lastCatch<.42;this.lastHand=e,this.lastCatch=a;let l=r+(this.perk.h||0);this.maxH=Math.max(this.maxH,l);let p=Math.round(Math.pow(Math.max(0,l-1.2),1.55)*100)*Ex[t.type].m*this.mult()*(1+this.ten*.8)*(c?1.6:1)*(this.boost>0?2:1);p=Math.round(p/10)*10,c&&this.both++,this.score+=p;let f={type:t.type,col:t.col,h:l,p};this.got.push(f),this.emit("catch",{type:t.type,col:t.col,x:s,y:r,h:l,p,both:c,combo:this.combo,hand:e,jn:this.jumpN,id:t.id})}rivals(t){for(let e of this.riv){let i=this.s;e.wait-=t;let s=e.hx+.3*Math.tanh((e.hx-this.px)*4);if(e.st===0){let r=s;if(e.tgt&&e.tgt.st==="air"){let a=e.tgt;r=Vt(a.p[0],e.hx-.75,e.hx+.75),Math.abs(r-this.px)<.42&&(r=this.px+Math.sign(e.hx-this.px)*.42);let o=a.p[1];o<2.05+e.jump*.92&&o>1.6&&Math.abs(a.p[0]-e.x)<.42&&e.wait<=0&&(e.st=1,e.vy=Math.sqrt(2*this.g*e.jump),e.air=0,this.emit("rjump",{i:e.i})),o<1.6&&(e.tgt=null)}else if(e.tgt=null,e.wait<=0&&this.b>this.song.drop){let a=null,o=.95;for(let c of this.tapes){if(c.st!=="air"||c.p[1]>5||c.p[1]<2.3)continue;let l=Math.abs(c.p[0]-e.hx)-(c.type==="au"?.5:0);l<o&&(o=l,a=c)}a&&this.r.chance(Vt(e.sk*.75,0,.95))&&(e.tgt=a),e.wait=this.r.range(.25,.7)/Math.max(.3,e.sk)}e.x=_e(e.x,r,6,t),e.hand.x=_e(e.hand.x,.12,10,t),e.hand.y=_e(e.hand.y,e.tgt?1.9:1.2,7,t)}else{e.air+=t,e.vy-=this.g*t,e.y+=e.vy*t;let r=e.tgt;if(e.hand.y=_e(e.hand.y,2.05,18,t),r&&r.st==="air"){let a=.24,o=-1;for(let c=0;c<r.n;c++){let l=Math.hypot(r.p[c*3]-e.x,(r.p[c*3+1]-e.y-2.05)*.8);l<a&&(a=l,o=c)}o>=0&&e.air>.1&&(e.hand.x=_e(e.hand.x,r.p[o*3]-e.x,30,t),this.r.chance(Vt(e.sk*t*9,0,1))&&(r.st=r.type==="fake"?"gone":"riv",r.type==="fake"&&(r.a=0),r.who=e.i,r.pin=o,r.k=0,r.hx=r.p[o*3],r.hy=r.p[o*3+1],r.hz=r.p[o*3+2],e.n++,this.emit("stolen",{i:e.i,type:r.type,near:Math.abs(e.x-this.px)<1.3}),e.tgt=null))}e.y<=0&&(e.y=0,e.st=0,e.tgt=null,e.wait=this.r.range(.5,1.3)/Math.max(.3,e.sk))}}}result(){let t=Math.max(...this.riv.map(e=>e.n));return{score:this.score,n:this.n,cnt:{...this.cnt},col:[...this.col],maxC:this.maxC,maxH:this.maxH,both:this.both,fansa:this.fansaN,miracle:this.fansaN&&this.miracle?1:0,jumps:this.jumps,nori:this.noriN,rival:t,got:this.got}}},Ls=class{constructor(t,e=.7,i=3){this.s=t,this.sk=e,this.r=Mi(i),this.w=0,this.t=null,this.aim=0}step(t){let e=this.s,i=this.r,s=this.sk;if(this.w-=t,e.fansa?.st==="call"&&e.st!=="air"&&i.chance(s*t*5)&&(e.jump(.3),this.fx=.15),this.fx>0&&e.st==="air"&&(this.fx-=t,this.fx<=0&&e.reach(0,1)),!this.t||this.t.st!=="air"||this.t.p[1]<1.9){let l=null,h=9;for(let p of e.tapes){if(p.st!=="air"||p.p[1]>5.4||p.p[1]<2.2||Math.abs(p.p[0])>e.R||p.type==="fake"&&i.chance(s))continue;let f=Math.abs(p.p[0]-e.px)+Math.abs(p.p[1]-3.2)*.5-(p.type==="oshi"?.8:p.type==="au"?4:0);f<h&&(h=f,l=p)}this.t=l,this.err=(i()-.5)*.7*(1-s)}let r=this.t;if(!r)return;e.move(r.p[0]+this.err);let a=r.p[1],o=Math.abs(r.p[0]-e.px),c=2.05+ce(.58,1.22,s)*.95;e.st==="ground"&&o<.5&&a<c+1.3&&this.w<=0&&e.hold(),e.st==="charge"&&a<c+.55*r.drop*.5+.15&&o<.36+.2*(1-s)&&(e.jump(Math.min(s+.1,e.ch)),this.w=.1+.5*(1-s)*i(),this.rd=.12+.15*i()),e.st==="air"&&this.rd>0&&(this.rd-=t,this.rd<=0&&i.chance(s)&&e.reach(r.p[0]-e.px,(a-e.y-1.9)*1.2))}};var Ih=46,ud={ag:[.96,.98,1.02],au:[1.25,.8,.22],fake:[.8,.78,.74]},qc=[[1,.16,.22],[.2,.42,1],[1,.8,.12],[.16,.92,.38],[.66,.28,1]],Wc=class{constructor(t){let e=Ih*On*2,i=this.g=new ni;this.P=new Float32Array(e*3),this.N=new Float32Array(e*3),this.C=new Float32Array(e*4),this.T=new Float32Array(e*2);let s=(o,c,l)=>{let h=new ke(c,l);h.setUsage(oa),i.setAttribute(o,h)};s("position",this.P,3),s("nn",this.N,3),s("cc",this.C,4),s("tt",this.T,2);let r=[];for(let o=0;o<Ih;o++)for(let c=0;c<On-1;c++){let l=(o*On+c)*2;r.push(l,l+1,l+2,l+1,l+3,l+2)}i.setIndex(r),this.m=new ue({side:Te,uniforms:Me({prt:{value:null},uBst:{value:1}}),vertexShader:"attribute vec3 nn; attribute vec4 cc; attribute vec2 tt; varying vec3 vN, vW; varying vec4 vC; varying vec2 v; void main(){ vN = nn; vW = position; vC = cc; v = tt; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ue} uniform sampler2D prt; uniform float uBst; varying vec3 vN, vW; varying vec4 vC; varying vec2 v; void main(){ vec3 n = normalize(vN); float bk = gl_FrontFacing ? 0. : 1.; if (bk > .5) n = -n; vec3 V = normalize(vW-cameraPosition); float wr = n2(vec2(v.x*34., v.y*2.+vC.w*9.)); n = normalize(n + (wr-.5)*.45*vec3(1.,.6,.3)); vec3 c; float ty = vC.w; if (ty < -.5) { c = lit(vC.rgb*.9, n, vW, .0, .25) + vC.rgb*.10; } else { vec3 e = env(reflect(V,n), vW); float l = max(e.r,max(e.g,e.b))+.001; float g = clamp(l*.13*(.35+.9*abs(dot(n,V))), 0., 1.); float m = max(abs(dot(n, vec3(.31,.72,.62))), abs(dot(n, vec3(.38,.10,.92)))*.96), bd = smoothstep(.40,.92,m); c = vC.rgb*mix(vec3(1.), e/l, mix(.7,.2,bd))*(mix(.17,1.35,bd*bd) + .55*g + 3.2*pow(bd,8.)*(.3+g)); float ink = texture2D(prt, vec2(fract(v.x*1.02), bk > .5 ? 1.-v.y : v.y)).a; c *= 1.-.34*ink; c += vC.rgb*(ty > 1.5 ? 1.2+1.0*sin(uT*9.+v.x*12.) : ty > .5 ? .50 : vC.r > .9 && vC.b > .9 ? .03 : .22); } float ed = smoothstep(.5,.42,abs(v.y-.5)); c *= mix(.45, 1., ed); gl_FragColor = vec4(c*uBst, 1.); }`}),this.o=be(i,this.m,7),t.add(this.o);let a=yi(zi(),90,{sp:4,sc:4},!0);this.sg=a,this.si=0;for(let o=0;o<90;o++)a.attributes.sc.setXYZW(o,0,0,0,-99);this.so=be(a,tn({uniforms:Me(),vertexShader:"attribute vec4 sp, sc; uniform float uT; varying vec2 v; varying vec3 vC; void main(){ float a = (uT-sc.w)/max(.01,abs(sp.w)); float k = a<0.||a>1. ? 0. : sin(a*3.1416); v = position.xy*2.; vC = sc.rgb*k; vec4 p = viewMatrix*vec4(sp.xyz,1.); float an = uT*1.5+sc.w; float c = cos(an), s = sin(an); p.xy += mat2(c,s,-s,c)*position.xy*(sp.w<0. ? 1.1 : .5)*(.4+.6*k); if (k<=0.) p = vec4(0.,0.,9.,1.); gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying vec3 vC; void main(){ float r = length(v); float s = exp(-abs(v.x)*26.)*(1.-abs(v.y)) + exp(-abs(v.y)*26.)*(1.-abs(v.x)); gl_FragColor = vec4(vC*(s*1.1*(1.-smoothstep(.6,1.,r)) + exp(-r*r*40.)*1.2), 0.); }"}),11),t.add(this.so)}spark(t,e,i,s,r){let a=this.si++%90,o=this.sg.attributes;o.sp.setXYZW(a,t,e,i,r?-.5:.28),o.sc.setXYZW(a,s[0],s[1],s[2],de.uT.value),o.sp.needsUpdate=o.sc.needsUpdate=!0}update(t,e,i,s=0){let{P:r,N:a,C:o,T:c}=this,l=0;for(let h of t){if(l>=Ih)break;let p=h.n,f=h.p,u=h.type==="fake",g=(u?.052:h.type==="au"?.046:.034)*(h.st==="air"?1:.8),v=h.col>=0&&h.type!=="au"?qc[h.col]:ud[h.type]||ud.ag,d=u?-1:h.type==="au"?2:h.type==="oshi"?1:.2*(h.ph%1);for(let m=0;m<On;m++){let _=Math.min(m,p-1)*3,w=Math.max(0,Math.min(m,p-1)-1)*3,T=Math.min(p-1,Math.min(m,p-1)+1)*3,E=f[T]-f[w],b=f[T+1]-f[w+1],x=f[T+2]-f[w+2],M=Math.hypot(E,b,x)||1;E/=M,b/=M,x/=M;let P=b,R=-E,D=0,F=Math.hypot(P,R)||1;P/=F,R/=F;let L=b*D-x*R,O=x*P-E*D,G=E*R-b*P,$=Math.sin(h.tw*1.3+m*.55+h.ph)*(h.st==="air"?1.25:.8),V=Math.cos($),K=Math.sin($),q=P*V+L*K,tt=R*V+O*K,gt=D*V+G*K,wt=L*V-P*K,Yt=O*V-R*K,Z=G*V-D*K,ht=(l*On+m)*2;for(let yt=0;yt<2;yt++){let Rt=yt?1:-1,ot=(ht+yt)*3;r[ot]=f[_]+q*g*Rt+s,r[ot+1]=f[_+1]+tt*g*Rt+e,r[ot+2]=f[_+2]+gt*g*Rt+i,a[ot]=wt,a[ot+1]=Yt,a[ot+2]=Z;let Ft=(ht+yt)*4;o[Ft]=v[0],o[Ft+1]=v[1],o[Ft+2]=v[2],o[Ft+3]=d,c[(ht+yt)*2]=m/(On-1),c[(ht+yt)*2+1]=yt}}l++}this.g.setDrawRange(0,l*(On-1)*6);for(let h of["position","nn","cc","tt"])this.g.attributes[h].needsUpdate=!0}};function Lh(n,t="Dela"){let e=document.createElement("canvas");e.width=2048,e.height=64;let i=e.getContext("2d");i.font=`44px ${t}, sans-serif`,i.textBaseline="middle",i.fillStyle="#000";let s=20,r=n+"\u3000\u2605\u3000";for(;s<2048;)i.fillText(r,s,34),s+=i.measureText(r).width;let a=new bs(e);return a.wrapS=Qs,a.generateMipmaps=!0,a.minFilter=ji,a.anisotropy=4,a}var Ax=Math.sin;function Rx(n,t,e,i,s){let r=t[0]-n[0],a=t[1]-n[1],o=t[2]-n[2],c=Math.hypot(r,a,o)||1e-4,l=Vt(c,.12,i+s-.003),h=l/c;r*=h,a*=h,o*=h;let p=(i*i-s*s+l*l)/(2*l),f=Math.sqrt(Math.max(0,i*i-p*p)),u=r/l,g=a/l,v=o/l,d=e*.8,m=-.3,_=-.5,w=d*u+m*g+_*v;d-=u*w,m-=g*w,_-=v*w;let T=Math.hypot(d,m,_)||1,E=u*p+d/T*f,b=g*p+m/T*f,x=v*p+_/T*f;return{ua:[E,b,x],la:[r-E,a-b,o-x],hd:[r-E,a-b,o-x]}}var Xc=class{constructor(){this.lean=this.cr=this.up=this.run=this.rp=0,this.B=null,this.e=[[0,0,0],[0,0,0]]}pose(t,e,i,s){let r=t.J.joints,a=(E,b)=>Math.hypot(r[E][0]-r[b][0],r[E][1]-r[b][1],r[E][2]-r[b][2]),o=a(8,9),c=a(9,10)+0,l=e.st==="air",h=e.ch;this.cr=_e(this.cr,l?e.vy>0?0:.12:e.st==="charge"?.3+.55*h:e.land*.6,l?16:20,i),this.lean=_e(this.lean,Vt(-e.vx*.05-(l?e.rx*.3*Math.min(1,e.rT*5):0),-.45,.45),10,i),this.up=_e(this.up,l?1:0,16,i),this.run=_e(this.run,l?0:Vt(Math.abs(e.vx)/2.6,0,1),10,i),this.rp+=i*13*Math.sign(e.vx||1);let p=this.cr,f=this.run,u=this.up,g=e.hands,v=E=>{let b=Math.max(0,Ax(this.rp+(E>0?0:Math.PI)))*f;return l?e.vy>0?{leg:ri(E>0?.3:-.06,E>0?1.15:.45,.05),ft:-.8}:{leg:ri(E>0?.38:.18,E>0?.75:.45,.07),ft:-.4}:{leg:ri(p*1+b*.55,p*2+b*1.1,.07+p*.1),ft:-.5*b}},d={pel:[p*.55,0,this.lean*.5],chest:[p*.3-u*.16,0,this.lean*.55],head:[-.3-u*.26-p*.3,0,-this.lean*.5],b:0,hair:[-.1+Vt(-e.vy*.1,-.5,.6),this.lean*.8],skirt:[0,0]},m=[0,1].map(E=>[-g[E].x+0,g[E].y-.06,.13+.12*(1-u)]),_,w=[v(1),v(-1)];for(let E=0;E<3;E++){let b=t.J.out,x=b?[b.sl,b.sr]:[[.16,1.35,0],[-.16,1.35,0]],M=[0,1].map(R=>{let D=this.e[R];return Rx(x[R],[m[R][0]+D[0],m[R][1]+D[1],m[R][2]+D[2]],R?-1:1,o,c)});_=Gi(M,w,d),va(t.J,_,this.B||=new Float32Array(300));let P=[t.J.out.l,t.J.out.r];for(let R=0;R<2;R++)for(let D=0;D<3;D++)this.e[R][D]=Vt(this.e[R][D]+(m[R][D]-P[R][D])*.7,-.3,.3)}let T=(1-u)*(1-Math.min(1,p*2.2))*(1-f*.6)*(e.st==="ground"?1:0);return this.w=_e(this.w||0,T,14,i),this.w>.01&&s?kc(_,s,this.w):_}};var fd=n=>[n[0]*2.6,n[1]*2.6,n[2]*2.6],$c=class{constructor(t){let e=this.R=new Cc({canvas:t,antialias:!1,powerPreference:"high-performance"});e.outputColorSpace=xs,e.setClearColor(0,1),e.toneMapping=ki,this.post=new Nc(e),this.post.u.exposure.value=1,this.sc=new $n,this.sc.matrixWorldAutoUpdate=!0,this.cam=new ui(60,.46,.12,1400),this.q=1,this.px=0,this.cut=null,this.sh=0,this.cs=new B,this.cl=new B,this.snap=1,this.sc2=new $n,this.cam2=new ui(30,1,.1,200),this.rt=new Ye(512,512,{type:_i,samples:2,generateMipmaps:!0,minFilter:ji}),this.fr=0,this.kick=0,this.seat={z:12,x:0},this.t=0}async load(t){this.cast=await rd(t);let e=this.cast.idol;(this.idols=ti.map(([s])=>new _r(this.cast.M[s],e,null,3,!0))).forEach((s,r)=>{s.fi=r,s.u.fmap.value=this.cast.face,this.sc.add(s.mesh),s.mesh.layers.enable(1),s.u.fill.value.set(.1,.1,.1)}),this.backdrop(),this.tp=new Wc(this.sc),this.hb=new Xc,this.hero("ore"),this.wear()}hero(t){let e=this.H||{};for(let i in e)e[i].mesh.visible=!1;return this.H=e,this.me=e[t]||=new _r(this.cast.M[t],this.cast.crowd,this.print||null,6),this.me.mesh.parent||this.sc.add(this.me.mesh),this.me.mesh.visible=!0,this.me}setPrint(t){this.print=t;for(let e in this.H)this.H[e].u.prt.value=t}backdrop(){let t=new ue({depthWrite:!1,uniforms:Me({c1:{value:new B(1,0,0)},c2:{value:new B(0,0,1)}}),vertexShader:"varying vec2 v; void main(){ v = position.xy*2.; gl_Position = vec4(position.xy*2.,.9999,1.); }",fragmentShader:`${Ue} uniform vec3 c1, c2; varying vec2 v; void main(){ vec3 c = mix(c2*.10,c1*.18,fbm(v*1.3+uT*.12)); for(int j=0;j<2;j++){ float k = float(j); vec2 q = v*(2.6+k*1.6)+vec2(uT*.06*(k+1.),k*3.); vec2 g = floor(q); float h = h21(g+k*7.); vec2 f = fract(q)-.5-(vec2(h,fract(h*9.))-.5)*.4; float d = length(f); float r = .16+.16*fract(h*5.); c += mix(c1,c2,step(.5,fract(h*3.)))*step(.45,h)*smoothstep(r,r*.86,d)*(.18+.28*smoothstep(r*.6,r,d))*(.5+.6*fract(h*17.+floor(uB)*.37)); } gl_FragColor = vec4(c,1.); }`});this.bd=be(new Qe(1,1),t,-10),this.bd.layers.set(1),this.sc.add(this.bd)}resize(t,e,i){this.w=t,this.h=e;let s=this.q,r=this.pr||(s>1?2:s?1.6:1.15),a=Math.min(i,r);this.R.setPixelRatio(a),this.R.setSize(t,e,!1),this.post.samples=s?4:2,this.post.resize(Math.round(t*a),Math.round(e*a)),this.cam.aspect=t/e,this.snap=1}setQ(t){if(t!==this.q){if(this.q=t,this.vid){let e=this.vid;this.vid=null,this.venue(e),this.sit(this.seat)}this.w&&this.resize(this.w,this.h,devicePixelRatio||1)}}venue(t,e,i){return this.vid!==t?(this.ven&&(this.sc.remove(this.ven.g,this.rig.g),this.ven.dispose()),this.vid=t,this.ven=new Bc(t,this.q),this.rig=new Uc(this.q),this.sc.add(this.ven.g,this.rig.g),this.ven.leds.forEach(s=>{s.m.uniforms.cam.value=this.rt.texture,s.m.uniforms.logo.value=this.logo||null,s.m.uniforms.words.value=this.words||null}),this.banner(),this.dress()):this.rig.clear(),e&&this.song(e,i),this.ven}song(t,e=1){this.show=new Hc(this.ven,t,e,this.rig),this.show.red=this.reduce?.45:1,this.show.onEvent=(i,s)=>{i.k==="BOOM"&&this.boom(i,s),this.onStage?.(i,s)}}banner(){let t=this.ven.ban;if(!t)return;let e=new ue({uniforms:Me({logo:{value:this.logo||null}}),side:Te,vertexShader:"varying vec2 vUv; varying vec3 vW; uniform float uT; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); w.z += sin(uv.x*9.+uT)*.03+sin(uv.x*23.)*.02; vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ue} uniform sampler2D logo; varying vec2 vUv; varying vec3 vW; void main(){ vec3 a = vec3(.018,.018,.022); vec2 q = (vUv-.5)*vec2(2.,1.)*1.1; vec4 l = texture2D(logo, vec2(q.x*.5*1.0+.5, .5-q.y*.5)); a = mix(a, vec3(.8)*l.rgb, l.a); vec3 n = normalize(vec3(sin(vUv.x*40.)*.25,0.,1.)); vec3 c = lit(a,n,vW,.02,.1)+a*(uKc[0]+uKc[1]+uKc[2])*.10; gl_FragColor = vec4(haze(c,vW),1.); }`}),i=be(new Qe(t[3],t[4],30,1),e,1);i.position.set(t[0],t[1],t[2]),this.ven.g.add(i)}dress(){let t=this.ven.v,e={chika:[[.03,.03,.035],[.55,.55,.58]],house:[[.05,.05,.06],[.8,.8,.82]],hall:[[.9,.86,.84],[.85,.62,.25]],arena:[[.86,.88,.92],[.72,.76,.85]],dome:[[.9,.88,.84],[.95,.68,.22]],fes:[[.92,.9,.86],[.9,.35,.1]],space:[[.1,.11,.15],[.5,.9,1]]}[this.vid];this.idols.forEach((i,s)=>{let r=ti[s][3],a=l=>new Zt().setRGB(l[0],l[1],l[2]),o=(l,h)=>a([l[0]*h+.01,l[1]*h+.01,l[2]*h+.01]),c=this.vid==="chika"||this.vid==="house"||this.vid==="space";i.u.pal.value[4].copy(c?a(e[0]):o(r,.62)),i.u.pal.value[5].copy(c?o(r,.8):a(e[0])),i.u.pal.value[6].copy(a([.03,.03,.035])),i.u.pal.value[7].copy(a(e[1])),i.u.pal.value[8].copy(a(c?[.05,.05,.055]:[.85,.84,.83])),i.u.pal.value[9].copy(c?o(r,.5):a([.9,.89,.88])),i.u.pal.value[10].copy(a([.1,.1,.11])),i.u.gGlow.value=this.vid==="space"?2.4:0,i.u.eyeC.value.setRGB(...[[.85,.36,.26],[.24,.4,.85],[.8,.46,.18],[.26,.62,.34],[.55,.3,.85]][s]),i.u.hairC.value.setRGB(...[[.27,.05,.035],[.026,.034,.085],[.62,.36,.13],[.17,.09,.045],[.17,.07,.28]][s])})}sit(t){this.seat=t;let e=this.ven.v,i=Mi(t.seed||11),s=t.z,r=t.x||0;this.crowd&&(this.sc.remove(this.crowd.group),this.crowd.dispose());let a=this.q,o=["m1","m2","m3","m4","m5","f1","f2","f3","f4"],c={g1:260,g2:260};o.forEach(M=>c[M]=34),this.crowd=new Gc(this.cast,[...o,"g1","g2"],c,this.print||null),this.sc.add(this.crowd.group),this.nb=[],this.rest=[],this.back=[];let l=this.q,h=e.id,p=M=>M.map(P=>P*(.75+.5*i())),f=()=>ti[i.weighted([[0,3],[1,2],[2,2],[3,1.6],[4,2]])][3],u=[[.05,.05,.055],[.75,.75,.74],[.05,.05,.055],[.6,.08,.12],[.1,.14,.34]],g=e.seats?.7:.64,v=e.seats?1.05:.86;this.dz=v;let d=M=>this.ven.floorY(M);this.fl=d(s);let m=M=>[...fd(M),1],_=this.ven.runR,w=(M,P,R,D)=>{if(_&&Math.abs(M)<_[0]&&P<_[1])return null;let F=f(),L=i.chance(.5),O=i.chance(.52),G=R?O?"g2":"g1":O?i.weighted([["f1",3],["f2",2.4],["f3",2.4],["f4",.9]]):i.weighted([["m1",3],["m2",1.5],["m3",1.5],["m4",1],["m5",.8]]),$=G==="m4"?[.1,.11,.15]:i.pick(u),V=F.map(K=>K*.7+.05);return this.crowd.add(G,M,d(P),P,Math.PI+i.range(-.12,.12),"sway",i.range(-.07,.07),i(),i.range(.95,1.06),$,i()*(O?1:.6),V,!D&&i.chance(.86)?m(F):null)},T=a>1?4:a?3:2;for(let M=0;M<=T;M++){let P=s-M*v;if(P<1.9)break;let R=4.9+M*.3,D=M%2*g*.5;for(let F=r-R+D;F<=r+R;F+=g){if(M===0){let O=Math.round((F-r)/g)}let L=w(F+i.range(-.06,.06),P+(M?i.range(-.1,.1):0),0);L&&(M===0?this.nb.push(L):this.rest.push(L))}}for(let[M,P]of e.ceil<7?[[s+2.3,2.6]]:[[s+2.5,3.6],[s+3.5,3.2],[s+4.6,2.9]])for(let R=r-P;R<=r+P;R+=g){let D=w(R+i.range(-.12,.12),M+i.range(-.12,.12),l<1?1:0,1);D&&this.back.push(D)}let E=s-(T+1)*v,b=0;for(;E>2&&b<(a?11:7);E-=v,b++){let M=5.2+(s-E)*.31;for(let P=r-M+b%2*g*.5;P<=r+M;P+=g){let R=w(P+i.range(-.1,.1),E+i.range(-.12,.12),1);R&&this.rest.push(R)}}[-2.35,-1.45,-.75,.8,1.5,2.4].forEach((M,P)=>{let R=this.nb.filter(D=>D.riv===void 0).sort((D,F)=>Math.abs(D.x-r-M)-Math.abs(F.x-r-M))[0];R&&(R.riv=P)}),this.crowd.flush(!0);let x=this.ven.fillFar(r,2,Math.max(2,E),M=>5.5+(s+6.5-M)*.3,M=>fd(ti[Math.floor(M()*5)][3]).map(P=>P*.36));this.clip0="",this.snap=1,this.seatsGeo?.()}boom(t,e){let i=this.ven.v,s=this.seat.z,r=Math.round((this.q>1?290:this.q?210:100)*(t.n===2?.7:1)),a=this.ven.gun,o=i.W>20,c=t.n>1?[1,2,3,4,5]:[1,2,3,4,5];a.forEach(([l,h,p],f)=>{let u=Vt(s+4,5,o?42:24),g=o?25:i.W>10?15:7.4;this.rig.shoot(l,h,p,(this.px-l)*.55,g,u*1.25,Math.round(r/a.length),e,{col:c,sp:o?7:i.W>10?4:2,cp:t.n===1?.1:.22})}),this.rig.shoot(this.px*.6,i.SH+.5,1.2,0,o?21:i.W>10?15:7.4,Vt(s+1,4,o?44:24)*1.45,Math.round(r*.6),e+.05,{col:c,sp:o?6:i.W>10?4:2,cp:.15,w:o?11:i.W>10?6:3}),this.kick=1}mood(t){if(t!==this.clip0){this.clip0=t;for(let e of this.rest)this.crowd.clip(e,this.pickClip(t,e));for(let e of this.back)this.crowd.clip(e,t==="bridge"||e.i%3?"sway":"idle");for(let e of this.nb)e.busy||this.crowd.clip(e,this.pickClip(t,e))}}pickClip(t,e){let i=(e.i*37+e.n.charCodeAt(1)*11)%10;return t==="bridge"?i<7?"sway":i<9?"both":"idle":t==="build"?i<8?"clap":"pump":t==="reach"?i<8?"reach":"jump":t==="wild"?this.vid==="fes"&&i%2?"towel":i<6?"jump":"pump":t==="pump"?i<7?"pump":i<9?"jump":"both":"idle"}scr(t,e,i){let s=(this.sv||=new B).set(t,e,i).project(this.cam);return[(s.x*.5+.5)*this.w,(.5-s.y*.5)*this.h]}canvasTex(t,e=!0){let i=new bs(t);return i.flipY=!1,i.colorSpace=e?ii:Ii,i.anisotropy=4,i}async brand(t){let e=await new Promise(r=>{let a=new Image;a.onload=()=>r(a),a.onerror=()=>r(null),a.src=t+"tex/group.svg"}),i=await new Promise(r=>{let a=new Image;a.onload=()=>r(a),a.onerror=()=>r(null),a.src=t+"tex/logo.svg"});this.logoImg=i;let s=document.createElement("canvas");s.width=s.height=1024,e&&s.getContext("2d").drawImage(e,0,0,1024,1024),this.logo=this.canvasTex(s),this.wc=document.createElement("canvas"),this.wc.width=this.wc.height=2048,this.words=this.canvasTex(this.wc,!1);for(let r of this.ven?.leds||[])r.m.uniforms.logo.value=this.logo,r.m.uniforms.words.value=this.words}words_(t){if(!this.wc)return;let e=t?.cards||[],i=this.wc.getContext("2d");i.clearRect(0,0,2048,2048),e.slice(0,16).forEach((s,r)=>{let a=r%4*512,o=(r>>2)*512,c=String(s[2]).split("/"),l=Math.max(...c.map(p=>[...p].length)),h=Math.min(150,470/l);i.textAlign="center",i.textBaseline="middle",i.font=`${h}px Dela`,i.save(),i.beginPath(),i.rect(a,o,512,512),i.clip(),c.forEach((p,f)=>{let u=o+256+(f-(c.length-1)/2)*h*1.16;i.fillStyle="#fff",i.shadowColor="#fff6",i.shadowBlur=22,i.fillText(p,a+256,u,490),i.shadowBlur=0,i.fillText(p,a+256,u,490)}),i.restore()}),this.words.needsUpdate=!0,this.show&&(this.show.nw=e.length)}wear(t={}){let e=a=>new Zt().setRGB(a[0],a[1],a[2]),i=this.me.u,s=i.pal.value,r={top:[.85,.85,.84],sub:[.9,.1,.15],boot:[.5,.5,.5],...t};s[4].copy(e(r.top)),s[5].copy(e(r.sub)),s[6].copy(e([.05,.05,.06])),s[7].copy(e([.9,.75,.3])),s[8].copy(e(r.boot)),s[9].copy(e([.9,.9,.88])),s[10].copy(e([.2,.2,.22])),i.hairC.value.copy(e(r.hair||[.05,.035,.03])),this.w0=r}drawSim(t,e,i){let s=this.ven.v,r=this.seat.z;this.px=(this.seat.x||0)+t.px,this.jy=t.y;let a=t.st!=="ground"?null:this.idle||(this.S?this.S.sec==="bridge"?Mn.sway.f(e/4%1):this.S.sec==="post"?Mn.both.f(e/2%1):Mn.clap.f((e%1+1)%1):null),o=this.seat.x||0,c=this.hb.pose(this.me,t,i,a);this.me.pose(c,o+t.px,this.fl+t.y,r,Math.PI);let l=this.hint||0,h=this.me.u.fill.value,p=this.spotMe||0,f=this.S?.c1||[1,1,1];h.setRGB(.34+.1*f[0]+p*1.8,.34+.1*f[1]+p*1.7,.36+.1*f[2]+p*1.6);let u=this.nb;for(let v=0;v<u.length;v++){let d=u[v];d.hx===void 0&&(d.hx=d.x,d.hy=d.y,d.hz=d.z);let m=d.riv!==void 0?t.riv[d.riv]:null,_,w=d.hy,T=d.hz;if(m){_=o+m.x,w+=m.y;let b=m.st?"hang":m.tgt?"up":"";b!==d.cc&&(d.cc=b,d.busy=b?1:0,this.crowd.clip(d,b==="hang"?"grab":b?"ready":this.pickClip(this.clip0,d)))}else{let b=d.hx-(o+t.px);_=d.hx+.36*Math.tanh(b*4);for(let x of t.riv){let M=_-(o+x.x);Math.abs(M)<.45&&(_+=.3*Math.sign(M||1)*(1-Math.abs(M)/.45))}T=d.hz}let E=t.shove?t.shove.d*.25*Math.sin(Math.min(1,t.shove.t/.8)*3.14):0;_+=E,(Math.abs(_-d.x)>.002||Math.abs(w-d.y)>.002)&&this.crowd.move(d,_,w,T)}if(t.shove)for(let v of this.rest){v.hx===void 0&&(v.hx=v.x);let d=t.shove.d*.22*Math.sin(Math.min(1,t.shove.t/.8)*3.14)*Math.exp(-Math.abs(v.z-r)*.25);this.crowd.move(v,v.hx+d,v.y,v.z)}this.tp.update(t.tapes,this.fl,r,o);let g=t.wind(t.px,3.5,t.t);de.uWind.value.set(g[0],0,0)}want(t){let e=this.seat,i=this.ven.v,s=this.cam.aspect,r=s>.8,a=i.ceil<7,o=a?8.2:12,c=this.px;return this.cut?this.cut:{x:c*.9+(e.x||0)*.1,y:this.fl+(a?2.9:3.7),z:e.z+o,tx:c*.96,ty:this.fl+(a?2.62:4.05)+(this.jy||0)*.18,tz:e.z-2,fov:r?33:a?41:36.5}}frame(t,e,i,s={}){this.fr++,this.t=e,de.uT.value=e,de.uB.value=t;let r=this.show.frame(t,e,i,this.px,this.seat.z);this.S=r;let a=this.ven.v;this.mood(s.mood||(r.sec==="pre"?"idle":r.sec==="bridge"?"bridge":r.sec==="build"?"build":r.sec==="post"?"bridge":this.reach?"reach":Math.floor(t/16)%2?"wild":"pump"));let o=this.ven.dm.uniforms.sp.value;for(let v=0;v<5;v++){let d=this.show.dancer(v,t),m=this.idols[v],_=a.SH,w=d.p,T=(d.x-(m.lx??d.x))/Math.max(i,.001);m.lx=d.x,m.hs=_e(m.hs||0,Vt(-T*.25-(w.chest[1]||0)*.9,-.6,.6),7,i),m.hv=_e(m.hv||0,Vt((w.b-(m.lb||0))/Math.max(i,.004)*-.1,-.5,.7),9,i),m.lb=w.b,w.hair=[-.12-m.hv,m.hs],w.skirt=[m.hv*.5,m.hs*.5];let E=this.show.look?.k===v?Math.atan2(this.px-d.x,this.seat.z-d.z)*this.show.look.w:Vt(-d.x*.03,-.2,.2);if(s.pick===v){let b=this.pk||={t:0};b.k!==v&&(b.k=v,b.t=0),b.t+=i;let x=b.t<.5?b.t*2:1,M=Un(v===1||v===4?"still":"wave",e*(v===4?.8:1.3)+v,v,0);(v===1||v===4)&&(M.R.ua=[-.35,.05,.35],M.R.la=[.1,1,.25],M.R.hd=[.05,1,.1]),M.head=[-.02,.1*Math.sin(e*.9),.07*Math.sin(e*.7+v)],M.hair=[-.05,.12*Math.sin(e*1.1)],M.skirt=[0,.1*Math.sin(e*1.1)],m.pose(M,d.x*0,_,1,.06*Math.sin(e*.6),1),m.morph({open:0,smile:1,blink:(e*.33+v*.3)%1<.03?1:0,brow:.3}),m.u.fill.value.setRGB(1,.95,.96),o[v].set(0,1,1,1),m.mesh.visible=!0;continue}if(m.u.fill.value.setRGB(.1,.1,.1),s.pick!==void 0){m.mesh.visible=!1;continue}m.mesh.visible=!0,m.pose(w,d.x,_,d.z,d.yaw+E,1),m.morph(d.face),o[v].set(d.x,d.z,a.W>20?1.3:1,1)}if(s.hero!==!1&&(this.me.mesh.visible=!0),this.crowd.flush(),this.ven.leds.length&&this.fr%(this.q>1?1:2)===0){let v=this.cam2,d=Math.floor(t/8),m=this.show.look?this.show.look.k:r.sec==="bridge"?(Math.floor(t/8)%5+5)%5:((d*2+1)%5+5)%5,_=this.idols[m],w=this.show.look?0:(d%4+4)%4,T=t/8-d,E=_.pos,b=_.at("head",this.v3||=new B),x=[[1.9,.12,.1,.34],[3.4,-.25,-.55,.6],[2.3,.1,-1.1,.35],[5.6,.2,-.6,1]][w],M=(w===1?.6:w===2?-.5:.15)*(T-.5)*1.4;v.fov=28,v.aspect=1;let P=ce(b.y,E.y+1.3,.5)+x[1]-(w===0?-.05:.1);this.iy=_e(this.iy??P,P,d!==this.lsh?99:7,i),this.ix=_e(this.ix??b.x,b.x,d!==this.lsh?99:7,i),this.lsh=d,v.position.set(this.ix+Math.sin(M)*x[0]*1.25,this.iy+x[2],E.z+Math.cos(M)*x[0]*1.25),v.lookAt(this.ix,this.iy+.05,E.z),v.updateProjectionMatrix(),v.layers.set(1),this.bd.material.uniforms.c1.value.set(...r.c1).multiplyScalar(.38),this.bd.material.uniforms.c2.value.set(...r.c2).multiplyScalar(.38);let R=de.uHz.value;de.uHz.value=0,this.self&&this.selfCam(v);let D=this.R.autoClear;this.R.autoClear=!0,this.R.setRenderTarget(this.rt);let F=de.uKc.value,L=this.kcs||=F.map(O=>O.clone());F.forEach((O,G)=>{if(L[G].copy(O),G<3){let $=Math.max(O.x,O.y,O.z)*.55;O.multiplyScalar(.22).addScalar($*.62)}}),this.R.render(this.sc,v),F.forEach((O,G)=>O.copy(L[G])),this.R.autoClear=D,de.uHz.value=R}let c=this.want(t),l=this.snap?1:1-Math.exp(-i*(this.cut?99:9));this.snap=0,this.kick=Math.max(0,this.kick-i*1.6),this.sh=_e(this.sh,0,5,i);let h=this.reduce?.2:1,p=(r.sec==="chorus"?r.e2*.02:0)*h,f=(this.kick*.07+this.sh*.1)*h;this.cs.lerp(this.q3||=new B,0).set(ce(this.cs.x,c.x,l),ce(this.cs.y,c.y,l),ce(this.cs.z,c.z,l)),this.ppm=this.h/(2*Math.tan(c.fov*Math.PI/360)*Math.abs(c.z-this.seat.z||12)),this.cl.set(ce(this.cl.x,c.tx,l),ce(this.cl.y,c.ty,l),ce(this.cl.z,c.tz,l));let u=this.cam;u.position.copy(this.cs),u.position.x+=Math.sin(e*61)*f+Math.sin(e*.7)*.02,u.position.y+=Math.sin(e*53)*f-p,u.fov=c.fov+this.kick*2.5*h,u.lookAt(this.cl),u.rotation.z+=Math.sin(e*.5)*.004,u.updateProjectionMatrix(),this.R.shadowMap.enabled=!1;let g=this.post.u;g.time.value=e%97,g.bloom.value=.3,g.flash.value.w=Math.min(.5,r.boom*.22*h),g.flash.value.x=g.flash.value.y=g.flash.value.z=1,g.ca.value=this.kick*.5*h,g.blur.value=this.kick*.22*h,g.dof.value.w=0,g.shp.value=.35,g.vig.value=.8,this.post.render(this.sc,u)}};var Yc=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(i=>this.buf[i]&&this.buf[i].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.35*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,i=this.cut.gain;i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.02),i.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=(o=1,c)=>{let l=e.createGain();return l.gain.value=o,c&&l.connect(c),l};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=i(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=i(1,this.glue);this.duck=i(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=i(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=i(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,c,l,h,p]of[["bar",.6,5.5,.008,.6],["hall",2.8,2.4,.04,.42]]){let f=e.createConvolver();f.buffer=this.ir(c,l,h,p);let u=i(o==="bar"?.8:.95,this.glue);f.connect(u),this.rev[o]=f}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=i(.34),r=i(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,i,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let c=0;c<2;c++){let l=o.getChannelData(c),h=0,p=i*r.sampleRate|0;for(let f=p;f<a;f++){let u=(f-p)/(a-p),g=ce(s,.12,u);h+=(Math.random()*2-1-h)*g,l[f]=h*Math.pow(1-u,e)}for(let f=0;f<9;f++){let u=p+((.002+Math.random()*.045)*r.sampleRate|0);l[u]+=(Math.random()<.5?-1:1)*(.7-f*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let i in this.bus)this.bus[i].gain.setTargetAtTime(this.vol[i]**2*{music:1.35,sfx:1.1,voice:1.6}[i],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];if(this.pend?.[t])return this.pend[t];let e=this.pend||={};return e[t]=this.fetch1(t).finally(()=>delete e[t]),e[t]}async fetch1(t){let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let i=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(i,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),i=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<i;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<i;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let i=await this.fetchBuf(e);i.org=this.origin(i),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(i=>{i.org??=this.origin(i)})))}freeMusic(t){for(let[e,i]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of i.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let i=this.bags[t];(!i||!i.length)&&(i=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),i.length>1&&i[i.length-1]===this.lastPlay[t+"#"]&&i.unshift(i.pop()));let s=i.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:i=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:c=0,when:l=0,bus:h="sfx",gap:p=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let f=this.ctx,u=Math.max(f.currentTime,l);if(p&&u-(this.lastPlay[t]??-9)<p)return null;let g=this.pick(t);if(!g)return null;this.lastPlay[t]=u,this.log?.push([u,t]);let v=this.buf.sfx,d=f.createBufferSource();d.buffer=v,d.playbackRate.value=s*(1+(Math.random()*2-1)*r);let m=f.createGain();m.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let _=f.createStereoPanner();_.pan.value=Vt(i,-1,1),d.connect(m),m.connect(_),_.connect(this.bus[h]);for(let[w,T]of[["bar",a],["hall",o]])if(T){let E=f.createGain();E.gain.value=T,_.connect(E),E.connect(this.rev[w]),d.addEventListener("ended",()=>E.disconnect())}if(c){let w=f.createGain();w.gain.value=c,_.connect(w),w.connect(this.dly),d.addEventListener("ended",()=>w.disconnect())}return d.start(u,v.org+g[0],g[1]),d.onended=()=>{_.disconnect()},d}note(t,e,i={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),c=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...i,vary:0,rate:Math.pow(2,(c-12)/12)})}loop(t,e,i=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let c=this.meta.loops[t];if(!c)return;let l=r.createBufferSource();l.buffer=this.buf.sfx,l.loop=!0,l.loopStart=this.buf.sfx.org+c[0],l.loopEnd=l.loopStart+c[1];let h=r.createGain();h.gain.value=0;let p=r.createStereoPanner();l.connect(h),h.connect(p),p.connect(this.bus.sfx);let f=r.createGain();f.gain.value=.12,p.connect(f),f.connect(this.rev.bar),l.start(0,l.loopStart+Math.random()*c[1]*.9),a=this.loops[t]={s:l,g:h,p,x:f,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(i,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadLive(t){if(!this.meta?.songs?.[t])return;let e=await this.fetchBuf(t);e.org??=this.origin(e)}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},i=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);t.forEach(s=>i.add(s)),this.lv&&i.add(this.lv.n),this.song&&e[this.song]&&e[this.song].files.forEach(s=>i.add(s));for(let s in this.buf)i.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let i=this.bags["v"+t];return i?.length||(i=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[i[i.length-1]][1]}say(t,{prio:e=1,chance:i=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:c=0,i:l=-1}={}){if(!this.ready||Math.random()>i)return!1;let h=this.meta.voice[t];if(!h||!this.buf["voice"+(h[0][3]||"")])return!1;let p=this.ctx,f=p.currentTime+c;if(this.vcur&&this.vcur.end>f&&this.vcur.prio>=e||f-(this.lastPlay["v"+t]??-99)<s)return!1;let u=this.bags["v"+t];u?.length||(u=this.bags["v"+t]=h.map((E,b)=>b).sort(()=>Math.random()-.5));let g=h[l>=0?l:u.pop()];this.lastPlay["v"+t]=f,this.vcur&&this.vcur.end>f&&this.vcur.g.gain.setTargetAtTime(0,f,.03);let v=p.createBufferSource(),d=this.buf["voice"+(g[3]||"")];v.buffer=d,v.playbackRate.value=o;let m=p.createGain(),_=p.createStereoPanner();_.pan.value=r,v.connect(m),m.connect(_),_.connect(this.bus.voice);let w=p.createGain();w.gain.value=a||.07,_.connect(w),w.connect(a?this.rev.hall:this.rev.bar),v.start(f,d.org+g[0],g[1]),v.onended=()=>{_.disconnect(),w.disconnect()};let T=g[1]/o;return this.vcur={end:f+T,prio:e,g:m},this.duckBy(this.running?.84:.62,T,f),this.log?.push([f,"v:"+t]),this.onSay?.(g[2],T+c,t),!0}duckBy(t,e,i=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(i),s.setTargetAtTime(t,i,.03),s.setTargetAtTime(1,i+e,.18)}startPart(t,e,i={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,c=[];for(let l of s.files){let h=this.buf[l];if(!h)continue;let p=l.split("_").pop(),f=this.ctx.createBufferSource(),u=this.ctx.createGain();f.buffer=h,f.loop=i.loop!==!1,f.loopStart=h.org+r.t,f.loopEnd=f.loopStart+o,u.gain.setValueAtTime(0,Math.max(0,e-.004)),u.gain.linearRampToValueAtTime(1,e+(i.fade??.004)),f.connect(u),u.connect(this.stem[p]||this.stem.full);let g=i.offset||0;f.start(e,f.loopStart+g),c.push([f,u]),this.live.add(c[c.length-1]);let v=c[c.length-1];f.addEventListener("ended",()=>{this.live.delete(v),u.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(i.offset||0),len:o,bar:a,nodes:c},this.cur}stopPart(t,e=.012){if(this.cur){for(let[i,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),i.stop(t+e+.02);this.cur=null}}playSong(t,e="A",i={}){if(!this.running)return;let s=this.ctx,r=i.at||s.currentTime+(i.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,i.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,i),this.state=t,i.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(i.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,i]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(i,t);this.inPinch=!1}nextBar(t=0,e=1){let i=this.ctx,s=this.cur;if(!s)return i.currentTime+t;let r=s.bar*e,a=i.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,i=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-i.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:i=0,pinch:s=!1,teeter:r=!1,open:a=1}={}){if(!this.ready||!this.cur)return;let o=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let c=Vt(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*i,o,.1),this.stem.bass.gain.setTargetAtTime(1,o,.2),this.stem.other.gain.setTargetAtTime(ce(.66,1,Math.max(c,i*.5)),o,.25),this.olp.frequency.setTargetAtTime(ce(1700,19e3,Math.pow(Math.max(c,i*.45),1.4)),o,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,o,.15)}this.lp.frequency.setTargetAtTime(r?420:3200*Math.pow(6.25,a),o,.12),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,o,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,o,.15),s?this.startPinch():this.pin&&(this.pin.stop(o+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],i=this.ctx.createBufferSource();i.buffer=this.buf.sfx,i.loop=!0,i.loopStart=this.buf.sfx.org+t[0],i.loopEnd=i.loopStart+t[1],i.playbackRate.value=e.bpm/150,i.connect(this.stem.pinch),i.start(this.nextBar(0,.25),i.loopStart),this.pin?.stop?.(),this.pin=i}tapeStop(t=.55){let e=this.cur,i=this.ctx.currentTime;this.pin&&(this.pin.stop(i),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(i+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(i),this.cut.gain.setTargetAtTime(1,i,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(i),s.playbackRate.setValueAtTime(1,i),s.playbackRate.exponentialRampToValueAtTime(.08,i+t),r.gain.cancelScheduledValues(i),r.gain.setValueAtTime(1,i+t*.5),r.gain.linearRampToValueAtTime(0,i+t),s.stop(i+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(i),this.lp.frequency.setValueAtTime(12e3,i),this.lp.frequency.exponentialRampToValueAtTime(500,i+t)}}startLive(t,e=0){let i=this.meta?.songs?.[t];if(this.stopPart(this.ctx?.currentTime||0,.25),this.song=null,!i||!this.running||!this.buf[t])return this.lv=null,!1;let s=this.ctx,r=this.buf[t],a=60/i.bpm,o=s.currentTime+.07+e,c=s.createBufferSource(),l=s.createGain();c.buffer=r;let h=Math.min(i.t0,e);return l.gain.setValueAtTime(0,o-h),l.gain.linearRampToValueAtTime(1,o-h+Math.max(.01,h)),c.connect(l),l.connect(this.cut),this.resetMix(s.currentTime),this.stopLive(),c.start(o-h,Math.max(0,r.org+i.t0-h)),this.lv={s:c,g:l,t0:o,spb:a,n:t},!0}liveBeat(){let t=this.lv;return t?(this.ctx.currentTime-(this.ctx.outputLatency||this.ctx.baseLatency||.01)-t.t0)/t.spb:null}stopLive(t=.25){let e=this.lv;if(!e)return;let i=this.ctx.currentTime;e.g.gain.cancelScheduledValues(i),e.g.gain.setValueAtTime(e.g.gain.value,i),e.g.gain.linearRampToValueAtTime(0,i+t);try{e.s.stop(i+t+.05)}catch{}this.lv=null}place(t){if(!this.ctx)return;this.far=t;let e=this.ctx.currentTime;this.lp.frequency.setTargetAtTime(19e3-9e3*t,e,.1)}stopAll(t=.2){this.ctx&&(this.stopLive(t),this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var Dh="ginte-1",dd={shows:0,tapes:0,one:0,maxH:0,maxC:0,both:0,oshiN:0,fake:0,fansa:0,miracle:0,gold:0,enc:0,give:0,keep:0,night:0,toku:60,fp:0,oshi:-1,body:0,on:"white",wear:{},seats:{},col:{},st:{},best:{},bn:{},daily:{},ach:{},seen:{},tut:0,last:"",set:{music:85,sfx:85,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto"}},rt=(()=>{let n={};try{n=JSON.parse(localStorage.getItem(Dh))||{}}catch{}return{...structuredClone(dd),...n,set:{...dd.set,...n.set||{}}}})(),bi=()=>{try{localStorage.setItem(Dh,JSON.stringify(rt))}catch{}},pd=()=>{try{localStorage.removeItem(Dh)}catch{}location.reload()};var md="\u591C\u660E\u3051\u30AB\u30BF\u30D1\u30EB\u30C8",He={chika:{s:"u1",t:"\u7D42\u96FB\u307E\u3067\u3001\u3042\u3068\u4E00\u66F2",need:0,g:[["n",20],["score",15e3],["both",4]],z:[2.9,7.4],tour:"\u5730\u4E0B\u4E8C\u968E\u304B\u3089\u3001\u5168\u4E16\u754C\u3078",p:"\u6771\u4EAC\u30FB\u5730\u4E0B\u4E8C\u968E",lv:.6},house:{s:"u2",t:"\u7206\u97F3\u30D1\u30B9\u30DD\u30FC\u30C8",need:1,g:[["n",25],["score",24e3],["maxC",12]],z:[4,19],tour:"\u521D\u30EF\u30F3\u30DE\u30F3\u3001\u306F\u3058\u3081\u307E\u3057\u305F\u3002",p:"\u540D\u53E4\u5C4B\u30FB\u5009\u5EAB\u8857",lv:.8},hall:{s:"u3",t:"\u30AB\u30FC\u30C6\u30F3\u30B3\u30FC\u30EB\u306E\u5411\u3053\u3046",need:3,g:[["n",25],["score",24e3],["maxH",3.2]],z:[5.5,26],tour:"\u7740\u5E2D\u63A8\u5968\uFF08\u3080\u308A\uFF09",p:"\u4EAC\u90FD\u30FB\u5927\u304D\u306A\u30DB\u30FC\u30EB",lv:.9},arena:{s:"u4",t:"\u9280\u8272\u30AB\u30BF\u30D1\u30EB\u30C8",need:5,g:[["n",32],["score",38e3],["oshi",6]],z:[8,44],tour:"\u9280\u8272\u30AB\u30BF\u30D1\u30EB\u30C8 \u767A\u5C04\u516C\u6F14",p:"\u6A2A\u6D5C\u30FB\u6D77\u306E\u30A2\u30EA\u30FC\u30CA",lv:1},fes:{s:"u6",t:"\u5915\u7ACB\u30B5\u30F3\u30C0\u30FC",need:8,g:[["n",20],["score",14e3],["nori",14]],z:[8,48],tour:"\u571F\u3068\u6C57\u3068\u5915\u7ACB\u30D5\u30A7\u30B9",p:"\u5C71\u306E\u3075\u3082\u3068",lv:1.1},dome:{s:"u5",t:"\u4E94\u4E07\u5206\u306E\u4E00",need:11,g:[["n",26],["score",3e4],["maxC",15]],z:[26,74],tour:"\u4E94\u4E07\u4EBA\u3001\u5168\u54E1\u4E3B\u5F79",p:"\u6771\u4EAC\u30FB\u307E\u308B\u3044\u5C4B\u6839",lv:1.3},space:{s:"u7",t:"\u7121\u91CD\u529B\u30E9\u30D6\u30B3\u30FC\u30EB",need:14,g:[["n",32],["score",28e3],["maxH",3.3]],z:[10,46],tour:"\u5927\u6C17\u570F\u3001\u89E3\u6563\u3057\u307E\u305B\u3093",p:"\u8ECC\u9053\u4E0A\u30B9\u30C6\u30FC\u30B7\u30E7\u30F3",lv:1.5}},Ni=Object.keys(He),as=([n,t])=>({n:`${t}\u672C \u3064\u304B\u3080`,score:`${t.toLocaleString("en-US")}\u70B9`,both:`\u4E21\u624B\u7372\u308A ${t}\u56DE`,maxC:`${t}\u672C \u3064\u3065\u3051\u3066\u53D6\u308B`,maxH:`\u9AD8\u3055 ${t.toFixed(1)}m \u3067\u53D6\u308B`,oshi:`\u63A8\u3057\u30AB\u30E9\u30FC\u3092 ${t}\u672C`,nori:`\u62CD\u306B\u5408\u308F\u305B\u3066 ${t}\u56DE \u3068\u3076`})[n],Nh=(n,t)=>t==="oshi"?n.cnt.oshi:n[t],_a=(n,[t,e])=>Nh(n,t)>=e-1e-6,Cx=[["front",6],["fore",18],["mid",22],["back",19],["last",11],["side",12],["pa",8],["kan",4]],Uh={front:3,kan:3,pa:2,last:1,side:1,fore:2,mid:1,back:1},Fh=(n,t=1)=>n.weighted(Cx.map(([e,i])=>[e,Uh[e]>2?i*t:i])),gd=(n,t,e)=>{let i=Mi(e+5),s=rn[t].f,r={front:1,last:"\u6700\u5F8C"}[t]??Math.round(2+s*38+i()*4),a="ABCDEFGH"[Math.min(7,Math.floor(s*7))];return n==="chika"?`\u6574\u7406\u756A\u53F7 ${Math.round(3+s*90+i()*10)}\u756A`:n==="house"?`${a}\u30D6\u30ED\u30C3\u30AF\u3000${Math.round(12+s*1400+i()*60)}\u756A`:n==="hall"?`1\u968E ${r}\u5217 ${i.int(8,31)}\u756A`:n==="fes"?`${a}\u30BE\u30FC\u30F3\u3000${r}\u5217\u3042\u305F\u308A`:n==="space"?`\u7B2C${a}\u5C45\u4F4F\u533A\u3000${r}\u5217 ${i.int(1,40)}\u756A`:`\u30A2\u30EA\u30FC\u30CA ${a}${i.int(1,9)}\u30D6\u30ED\u30C3\u30AF\u3000${r}\u5217 ${i.int(1,48)}\u756A`},Zc=(n,t)=>{let[e,i]=He[n].z;return e+(i-e)*rn[t].f},vd=(n,t)=>rn[t].x?{chika:2.2,house:6,hall:7.5,arena:11,dome:15,fes:12,space:10}[n]:0,yr={chika:["\u5730\u4E0B\u4E8C\u968E\u516C\u6F14\u3000\u3054\u6765\u5834\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3057\u305F","\u304D\u3087\u3046\u6765\u3066\u304F\u308C\u305F120\u4EBA\u3001\u5168\u54E1\u304A\u307C\u3048\u305F\u3002","\u72ED\u3044\u3002\u6691\u3044\u3002\u6700\u9AD8\u3002\u4EE5\u4E0A\u3002","\u304A\u306A\u304B\u3059\u3044\u305F\u3063\u3066\u8A00\u3063\u305F\u3089\u307F\u3093\u306A\u7B11\u3063\u305F\u3002\u306A\u3093\u3067\uFF1F","\u3053\u306E\u9280\u30C6\u3001\u30EA\u30CF\u3067\u5207\u3063\u305F\u306E\u308F\u305F\u3057\u3067\u3059\u3002","\u5730\u4E0B\u306B\u3082\u3001\u661F\u306F\u3042\u308A\u307E\u3059\u3002"],house:["\u521D\u30EF\u30F3\u30DE\u30F3\u3000\u7206\u97F3\u30D1\u30B9\u30DD\u30FC\u30C8","\u58F0\u304C\u51FA\u306A\u304F\u306A\u308B\u307E\u3067\u304C\u3001\u30EF\u30F3\u30DE\u30F3\u3067\u3059\u3002","\u6CE3\u3044\u3066\u306A\u3044\u3002\u6C57\u3002","\u304B\u3089\u3042\u30522,400\u500B\u3076\u3093\u306E\u611B\u3002","\u3046\u3061\u306E\u7551\u3088\u308A\u5E83\u3044\uFF01","\u51FA\u56FD\u5BE9\u67FB\u306F\u3001\u7B11\u9854\u3060\u3051\u3067\u7D50\u69CB\u3067\u3059\u3002"],hall:["\u5168\u56FD\u30DB\u30FC\u30EB\u30C4\u30A2\u30FC\u3000\u30AB\u30FC\u30C6\u30F3\u30B3\u30FC\u30EB\u306E\u5411\u3053\u3046","\u4E8C\u968E\u306E\u5965\u306E\u4EBA\uFF01\u3000\u898B\u3048\u3066\u305F\u3088\uFF01","\u7740\u5E2D\u63A8\u5968\u3063\u3066\u3001\u66F8\u3044\u305F\u306E\u79C1\u3002\u3054\u3081\u3093\u3002","\u30C9\u30EC\u30B9\u3001\u4E09\u56DE\u3075\u307E\u308C\u305F\u3002","\u7DDE\u5E33\u3063\u3066\u300C\u3069\u3093\u3061\u3087\u3046\u300D\u3063\u3066\u8AAD\u3080\u3093\u3060\u3063\u3066\u3002","\u5E55\u304C\u964D\u308A\u3066\u3082\u3001\u308F\u305F\u3057\u305F\u3061\u306F\u6D88\u3048\u307E\u305B\u3093\u3002"],arena:["\u9280\u8272\u30AB\u30BF\u30D1\u30EB\u30C8\u3000\u767A\u5C04\u516C\u6F14","\u53D6\u3063\u305F\u306A\uFF1F\u3000\u305D\u308C\u3001\u4E00\u751F\u3082\u3093\u3060\u305E\uFF01","\u9060\u3044\u5E2D\u307B\u3069\u3001\u3088\u304F\u898B\u3066\u308B\u3002\u307B\u3093\u3068\u306B\u3002","\u3053\u308C\u3001\u98DF\u3079\u3089\u308C\u306A\u3044\u3088\u3002\u4E00\u5FDC\u3002","\u4E00\u4E07\u4E03\u5343\u672C\u305C\u3093\u3076\u306B\u3001\u624B\u3092\u632F\u308A\u307E\u3057\u305F\u3002","\u843D\u3061\u3066\u304F\u308B\u9280\u3092\u3001\u6D41\u661F\u3068\u547C\u3076\u3053\u3068\u306B\u3057\u307E\u3059\u3002"],fes:["\u571F\u3068\u6C57\u3068\u5915\u7ACB\u30D5\u30A7\u30B9","\u96E8\u3001\u547C\u3093\u3060\u306E\u79C1\uFF01\u3000\u3054\u3081\u3093\uFF01\u3000\u6700\u9AD8\uFF01","\u9AEA\u304C\u7D42\u308F\u3063\u305F\u3002\u30E9\u30A4\u30D6\u306F\u59CB\u307E\u3063\u305F\u3002","\u5C4B\u53F0\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3002","\u3053\u306E\u571F\u3001\u3044\u3044\u571F\u3067\u3059\u3002","\u96F7\u3055\u307E\u306E\u3076\u3093\u306E\u5E2D\u3082\u3001\u3042\u3051\u3066\u304A\u304D\u307E\u3057\u305F\u3002"],dome:["\u4E94\u4E07\u5206\u306E\u4E00\u3000\u30C9\u30FC\u30E0\u516C\u6F14","\u4E94\u4E07\u4EBA\u3044\u3066\u3082\u3001\u304D\u307F\u306F\u3072\u3068\u308A\u3060\u3051\u3002","\u2026\u2026\u6CE3\u3044\u305F\u3002\u4ECA\u65E5\u306F\u3001\u6CE3\u3044\u305F\u3002","\u30C9\u30FC\u30E0\u5F01\u5F53\u3001\u3075\u305F\u3064\u98DF\u3079\u305F\u3002","\u5730\u5143\u306E\u307F\u3093\u306A\u3001\u5168\u54E1\u304D\u3066\u308B\u3002","\u4E94\u4E07\u306E\u706F\u308A\u3092\u3001\u9280\u6CB3\u3068\u547C\u3093\u3067\u3082\u3044\u3044\u3067\u3059\u304B\u3002"],space:["\u7121\u91CD\u529B\u30E9\u30D6\u30B3\u30FC\u30EB\u3000\u8ECC\u9053\u4E0A\u516C\u6F14","\u5730\u7403\u30FC\u30FC\u30FC\uFF01\u3000\u805E\u3053\u3048\u3066\u308B\u304B\u30FC\u30FC\u30FC\uFF01","\u843D\u3061\u3066\u3053\u306A\u3044\u3002\u9280\u30C6\u304C\u843D\u3061\u3066\u3053\u306A\u3044\u3002","\u5B87\u5B99\u98DF\u3001\u304A\u304B\u308F\u308A\u3057\u305F\u3002","\u3068\u307E\u3068\u3001\u5B87\u5B99\u3067\u3082\u80B2\u3064\u3089\u3057\u3044\u3002","\u305F\u3060\u3044\u307E\u3002\u2026\u2026\u308F\u305F\u3057\u306E\u3001\u3075\u308B\u3055\u3068\u306B\u3002"],enc:["\u3082\u3046\u4E00\u56DE\u3060\u3051"],gold:["","\u6731\u91CC\u3000\u76F4\u7B46\u30B5\u30A4\u30F3","\u6FAA\u3000\u76F4\u7B46\u30B5\u30A4\u30F3","\u3053\u304C\u306D\u3000\u76F4\u7B46\u30B5\u30A4\u30F3","\u308F\u304B\u3070\u3000\u76F4\u7B46\u30B5\u30A4\u30F3","\u3057\u304A\u3093\u3000\u76F4\u7B46\u30B5\u30A4\u30F3"]},ya=[...Ni.flatMap(n=>yr[n].map((t,e)=>({id:n+e,v:n,c:e-1,t}))),{id:"enc0",v:"enc",c:-1,t:yr.enc[0]},...[1,2,3,4,5].map(n=>({id:"gold"+n,v:"gold",c:n-1,t:yr.gold[n],au:1}))],xd=Object.fromEntries(ya.map(n=>[n.id,n])),Ma=[{id:"white",n:"\u7121\u5730\u306E\u767DT",d:"\u306F\u3058\u3081\u3066\u306F\u3001\u3060\u3044\u305F\u3044\u3053\u308C\u3002",top:[.85,.85,.84],sub:[.3,.5,.9],u:null},{id:"oshi",n:"\u63A8\u3057\u8272\u306ET",d:"\u63A8\u3057\u30AB\u30E9\u30FC\u304C\u5C11\u3057\u5897\u3048\u308B\u3002",top:"oshi",sub:[.9,.9,.9],p:{oshi:1.25},u:["oshiN",15,"\u63A8\u3057\u30AB\u30E9\u30FC\u3092 15\u672C"]},{id:"black",n:"\u30C4\u30A2\u30FCT\uFF08\u9ED2\uFF09",d:"\u80CC\u4E2D\u306B\u4F1A\u5834\u540D\u3002\u8D70\u308B\u306E\u304C\u901F\u3044\u3002",top:[.045,.045,.05],sub:"oshi",p:{run:1.08},prt:1,u:["shows",5,"5\u516C\u6F14\u306B \u884C\u304F"]},{id:"towel",n:"\u30DE\u30D5\u30E9\u30FC\u30BF\u30AA\u30EB",d:"\u62ED\u3044\u3066\u3001\u5DFB\u3044\u3066\u3001\u56DE\u3059\u3002",b:["m3","f1"],top:[.75,.75,.74],sub:"oshi",p:{combo:1.15},prt:1,u:["maxC",15,"15\u672C \u3064\u3065\u3051\u3066\u53D6\u308B"]},{id:"suit",n:"\u4F1A\u793E\u304B\u3089\u76F4\u884C",d:"\u6642\u9593\u304C\u306A\u304B\u3063\u305F\u3002\u624B\u306F\u9577\u304F\u898B\u3048\u308B\u3002",b:["m4","f3"],top:[.09,.1,.14],sub:[.6,.08,.1],p:{arm:.04},u:["night",1,"\u591C8\u6642\u3059\u304E\u306B \u53C2\u6226"]},{id:"happi",n:"\u7279\u653B \u6CD5\u88AB",d:"\u80CC\u4E2D\u3067\u8A9E\u308B\u3002\u62BC\u3055\u308C\u306B\u304F\u3044\u3002",b:["m5","m5"],top:"oshi",sub:[.95,.95,.92],p:{firm:.5},u:["tapes",300,"\u306E\u3079 300\u672C"]},{id:"jersey",n:"\u90E8\u6D3B\u306E\u30B8\u30E3\u30FC\u30B8",d:"\u9AD8\u304F\u3068\u3079\u308B\u6C17\u304C\u3059\u308B\u3002\u3068\u3079\u308B\u3002",top:[.1,.16,.48],sub:[.95,.95,.95],p:{jump:1.05},u:["maxH",3.4,"\u9AD8\u3055 3.4m \u3067\u53D6\u308B"]},{id:"neon",n:"\u86CD\u5149\u30A4\u30A8\u30ED\u30FC",d:"\u4E8C\u968E\u5E2D\u304B\u3089\u3082\u898B\u3064\u304B\u308B\u3002\u30D5\u30A1\u30F3\u30B5\u304C\u5C11\u3057\u5897\u3048\u308B\u3002",top:[.85,1.1,.08],sub:[.05,.05,.05],p:{fan:1.3},u:["fansa",3,"\u30D5\u30A1\u30F3\u30B5\u3092 3\u56DE \u3082\u3089\u3046"]},{id:"stripe",n:"\u304A\u3068\u306A\u308A\u3055\u3093\u306E\u670D",d:"\u9280\u30C6\u3092\u4EBA\u306B\u3042\u3052\u305F\u8A3C\u3002",b:["m2","f2"],top:[.75,.45,.4],sub:[.9,.8,.7],p:{luck:1.3},u:["give",5,"\u9280\u30C6\u3092 5\u56DE \u3042\u3052\u308B"]},{id:"foil",n:"\u5168\u8EAB\u30A2\u30EB\u30DF\u30DB\u30A4\u30EB",d:"\u9280\u30C6\u306B\u3001\u306A\u3063\u305F\u3002",top:[1.5,1.55,1.65],sub:[1.2,1.2,1.3],p:{rain:1.08},u:["one",50,"1\u516C\u6F14\u3067 50\u672C"]},{id:"rain",n:"\u30D5\u30A7\u30B9\u306E\u30DD\u30F3\u30C1\u30E7",d:"\u98A8\u306B\u5F37\u3044\u3002\u898B\u305F\u76EE\u306F\u304B\u3063\u3071\u3002",top:[.15,.6,.55],sub:[.95,.9,.3],p:{calm:.8},u:["v:fes",2,"\u91CE\u5916\u30D5\u30A7\u30B9\u3067 \u661F2"]},{id:"astro",n:"\u5B87\u5B99\u4F5C\u696D\u7740",d:"\u8ECC\u9053\u4E0A\u3067\u306F\u3001\u3053\u308C\u304C\u6B63\u88C5\u3002",top:[1,.42,.08],sub:[.9,.95,1],p:{jump:1.03,arm:.02},u:["v:space",1,"\u5B87\u5B99\u30E9\u30A4\u30D6\u3067 \u661F1"]},{id:"gold",n:"\u91D1\u306E\u6CD5\u88AB",d:"\u76F4\u7B46\u3092\u624B\u306B\u3057\u305F\u8005\u3060\u3051\u304C\u3001\u307E\u3076\u3057\u3044\u3002",b:["m5","m5"],top:[1.3,.85,.22],sub:[.6,.05,.06],p:{gold:1.4},u:["gold",1,"\u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A\u91D1\u30C6\u30FC\u30D7\u3092 \u3064\u304B\u3080"]},{id:"legend",n:"\u53E4\u53C2\u306E\u9ED2",d:"\u4F55\u3082\u66F8\u3044\u3066\u3044\u306A\u3044\u3002\u66F8\u304F\u5FC5\u8981\u304C\u306A\u3044\u3002",top:[.012,.012,.014],sub:[.02,.02,.02],p:{nori:1.3},u:["stars",21,"\u661F\u3092 21\u3053 \u96C6\u3081\u308B"]}],ba=Object.fromEntries(Ma.map(n=>[n.id,n]));var os=[[0,"\u304D\u3087\u3046\u304C\u521D\u73FE\u5834"],[40,"\u306B\u308F\u304B\uFF08\u81EA\u79F0\uFF09"],[110,"\u30B0\u30C3\u30BA\u5217\u306E\u4EBA"],[220,"\u6700\u5F8C\u5217\u306E\u5E38\u9023"],[380,"\u524D\u30D6\u30ED\u8ACB\u8CA0\u4EBA"],[600,"\u9060\u5F81\u306F\u65E5\u5E30\u308A"],[900,"\u6709\u7D66\u306F\u63A8\u3057\u306E\u3082\u306E"],[1300,"\u9280\u30C6\u306E\u7533\u3057\u5B50"],[1800,"\u51FA\u5F85\u3061\u306F\u3057\u306A\u3044\u6D3E"],[2500,"\u73FE\u5834\u306E\u751F\u304D\u5B57\u5F15"],[3400,"\u63A8\u3057\u306B\u540D\u524D\u3092\u899A\u3048\u3089\u308C\u305F\u4EBA"],[4600,"\u53E4\u53C2\uFF08\u516C\u8A8D\uFF09"],[6200,"\u3082\u306F\u3084\u6A5F\u6750"],[8500,"\u9280\u30C6\u30FC\u30D7\u672C\u4F53"]],Ns=n=>os.reduce((t,e,i)=>n>=e[0]?i:t,0),Mr=[["first","\u306F\u3058\u3081\u3066\u306E\u4E00\u672C","\u9280\u30C6\u30FC\u30D7\u3092 \u3064\u304B\u3080",n=>n.tapes>=1],["ten","\u624B\u9996\u306B\u5DFB\u304F\u307B\u3069","1\u516C\u6F14\u3067 10\u672C",n=>n.one>=10],["thirty","\u9280\u30C6\u307E\u307F\u308C","1\u516C\u6F14\u3067 30\u672C",n=>n.one>=30],["sixty","\u56DE\u53CE\u696D\u8005","1\u516C\u6F14\u3067 60\u672C",n=>n.one>=60],["k","\u3078\u3084\u304C\u9280\u8272","\u306E\u3079 1,000\u672C",n=>n.tapes>=1e3],["high","\u4EBA\u985E\u306E\u624B","\u9AD8\u3055 3.0m \u3067\u53D6\u308B",n=>n.maxH>=3],["higher","\u30EA\u30F3\u30B0\u306B\u5C4A\u304F","\u9AD8\u3055 3.5m \u3067\u53D6\u308B",n=>n.maxH>=3.5],["sky","\u91CD\u529B\u306B\u52DD\u3063\u305F","\u9AD8\u3055 4.0m \u3067\u53D6\u308B",n=>n.maxH>=4],["both","\u4E21\u624B\u306B\u9280","\u4E21\u624B\u7372\u308A\u3092 10\u56DE",n=>n.both>=10],["both2","\u4E8C\u5200\u6D41","\u4E21\u624B\u7372\u308A\u3092 100\u56DE",n=>n.both>=100],["c10","\u6B62\u307E\u3089\u306A\u3044","10\u672C \u3064\u3065\u3051\u3066\u53D6\u308B",n=>n.maxC>=10],["c30","\u8AB0\u304B\u6B62\u3081\u3066","30\u672C \u3064\u3065\u3051\u3066\u53D6\u308B",n=>n.maxC>=30],["oshi","\u4E00\u9014","\u63A8\u3057\u30AB\u30E9\u30FC\u3092 50\u672C",n=>n.oshiN>=50],["fake","\u305D\u308C\u306F\u7D19","\u7D19\u5439\u96EA\u3092 30\u56DE \u3064\u304B\u3080",n=>n.fake>=30],["fansa","\u76EE\u304C\u5408\u3063\u305F","\u30D5\u30A1\u30F3\u30B5\u3092 \u3082\u3089\u3046",n=>n.fansa>=1],["fansa10","\u8A8D\u77E5","\u30D5\u30A1\u30F3\u30B5\u3092 10\u56DE",n=>n.fansa>=10],["mira","\u5947\u8DE1","\u5947\u8DE1\u306E\u30D5\u30A1\u30F3\u30B5",n=>n.miracle>=1],["gold","\u5BB6\u5B9D","\u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A\u91D1\u30C6\u30FC\u30D7",n=>n.gold>=1],["gold5","\u4E94\u4EBA\u3076\u3093\u306E\u5BB6\u5B9D","\u91D1\u30C6\u30FC\u30D7\u3092 5\u4EBA\u3076\u3093",n=>[1,2,3,4,5].every(t=>n.col["gold"+t])],["enc","\u3082\u3046\u4E00\u56DE\u3060\u3051","\u30A2\u30F3\u30B3\u30FC\u30EB\u3092 \u547C\u3076",n=>n.enc>=1],["enc20","\u5E30\u308B\u6C17\u304C\u306A\u3044","\u30A2\u30F3\u30B3\u30FC\u30EB\u3092 20\u56DE",n=>n.enc>=20],["give","\u3084\u3055\u3057\u3044\u4E16\u754C","\u9280\u30C6\u3092 \u3042\u3052\u308B",n=>n.give>=1],["keep","\u4FFA\u306E\u3060\u3002","10\u56DE \u3086\u305A\u3089\u306A\u3044",n=>n.keep>=10],["both3","\u4ECF\u3068\u9B3C","\u3042\u3052\u308B\u3082 \u3086\u305A\u3089\u306A\u3044\u3082 10\u56DE",n=>n.give>=10&&n.keep>=10],["seat","\u5168\u5E2D\u5236\u8987","8\u7A2E\u985E\u306E\u5E2D \u305C\u3093\u3076\u3067\u53C2\u6226",n=>Object.keys(n.seats).length>=8],["front","\u6700\u524D\u3001\u5F15\u3044\u305F","\u6700\u524D\u5217\u306B \u5F53\u305F\u308B",n=>n.seats.front],["pit","\u9280\u30C6\u56F3\u9451 \u534A\u5206","\u30C6\u30FC\u30D7\u3092 24\u7A2E",n=>Object.keys(n.col).length>=24],["full","\u9280\u30C6\u56F3\u9451 \u5B8C\u6210","\u30C6\u30FC\u30D7\u3092 48\u7A2E",n=>Object.keys(n.col).length>=48],["world","\u5168\u4F1A\u5834\u5236\u8987","7\u4F1A\u5834\u3059\u3079\u3066\u3067 \u661F1",n=>Ni.every(t=>n.st[t])],["star","\u4F1D\u8AAC\u306E\u73FE\u5834","\u661F\u3092 21\u3053",n=>Us(n)>=21]],Ds=(n=0)=>(n&1)+(n>>1&1)+(n>>2&1),Us=n=>Ni.reduce((t,e)=>t+Ds(n.st[e]),0),rs=(n,t)=>Us(n)>=He[t].need,br=n=>Ni.find(t=>rs(n,t)&&Ds(n.st[t])<1)||Ni.filter(t=>rs(n,t)).sort((t,e)=>Ds(n.st[t])-Ds(n.st[e]))[0],Jc=(n,t)=>t==="stars"?Us(n):t.startsWith("v:")?Ds(n.st[t.slice(2)]):n[t]||0,_d=(n,t)=>!t.u||!!n.wear[t.id],Px=[["\u66B4\u98A8\u516C\u6F14","\u7A7A\u8ABF\u304C \u3053\u308F\u308C\u3066\u3044\u308B\u3002\u98A8\u304C 2\u500D\u3002",{air:2}],["\u63A8\u3057\u4E00\u8272\u516C\u6F14","\u8272\u3064\u304D\u306F \u305C\u3093\u3076 \u63A8\u3057\u30AB\u30E9\u30FC\u3002",{oshi:9}],["\u7D19\u5439\u96EA\u516C\u6F14","\u534A\u5206\u306F \u7D19\u3002\u3088\u304F\u898B\u3066\u3002",{fake:.48}],["\u5927\u653E\u51FA\u516C\u6F14","\u767A\u5C04\u88C5\u7F6E\u304C \u6B62\u307E\u3089\u306A\u3044\u30021.5\u500D\u3002",{rain:1.5}],["\u6E80\u54E1\u96FB\u8ECA\u516C\u6F14","\u305A\u3063\u3068 \u62BC\u3055\u308C\u3066\u3044\u308B\u3002",{push:2.2}],["\u6708\u9762\u30EB\u30FC\u30EB\u516C\u6F14","\u304B\u3089\u3060\u304C \u8EFD\u3044\u3002",{grav:.55}],["\u4FEE\u7F85\u5834\u516C\u6F14","\u307E\u308F\u308A\u5168\u54E1 \u672C\u6C17\u3002",{riv:1.9}],["\u72EC\u5360\u516C\u6F14","\u3068\u306A\u308A\u304C \u5168\u54E1 \u6B20\u5E2D\u3002",{riv:.05,rain:.85}],["\u9AD8\u307F\u306E\u898B\u7269\u516C\u6F14","\u9AD8\u3044\u4F4D\u7F6E\u3060\u3051 \u70B9\u304C\u5165\u308B\u3002",{hi:1}],["\u91D1\u306E\u6C17\u914D\u516C\u6F14","\u91D1\u30C6\u30FC\u30D7\u306E \u78BA\u7387\u304C 30\u500D\u3002",{gold:30}]],Sr=(n=new Date)=>{let t=n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate(),e=Mi(t*7+3);for(let a=0;a<4;a++)e();let[i,s,r]=e.pick(Px);return{key:t,n:i,d:s,x:r,v:e.pick(Ni),seat:Fh(e,2),seed:e.int(1,99999)}},gi=n=>Math.round(n).toLocaleString("en-US");var an=(n,t="0 0 48 48")=>`<svg viewBox="${t}">${n}</svg>`,vi=(n,t="")=>`<path d="${n}"${t?` class="${t}"`:""}/>`,bn={pause:an(vi("M17 11v26M31 11v26")),back:an(vi("M30 9L15 24l15 15")),star:an(vi("M24 4l6 13 14 1.7-10 9.7 2.7 14L24 35.4 11.3 42.4 14 28.4 4 18.7 18 17z","f")),lock:an(vi("M11 22h26v19H11z","f")+vi("M16 22v-7c0-11 16-11 16 0v7")),check:an(vi("M9 25l11 11 20-24")),tape:an(vi("M14 4c-8 8 18 10 12 19s-20 8-10 21","w")+vi("M24 4c-8 8 18 10 12 19s-20 8-10 21","w")),ticket:an(vi("M4 14h40v6c-5 0-5 8 0 8v6H4v-6c5 0 5-8 0-8z","f")+vi("M31 15v18","d")),shirt:an(vi("M17 7L5 14l5 9 5-2.5V41h18V20.5l5 2.5 5-9-12-7c-2 6-12 6-14 0z","f")),pen:an(vi("M21 4h6v27h-6z","f")+vi("M20 31h8v13h-8z")),eye:an(vi("M4 24c10-15 30-15 40 0-10 15-30 15-40 0z")+vi("M24 17a7 7 0 110 14 7 7 0 010-14z","f")),up:an(vi("M24 42V8M10 22L24 8l14 14"))};var st=(n,t=document)=>t.querySelector(n),Fs=(n,t=document)=>t.querySelectorAll(n),yd=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},ai=n=>String(n).replace(/(?<=[^\x00-\x7f]) (?=.)| (?=[^\x00-\x7f])/g,"\u200B").replace(/([。、！？])(?=[^。、！？」』）])/g,"$1\u200B"),Bn=n=>n.replace(/ /g,""),Sa=(n=document.body)=>{let t=document.createTreeWalker(n,4),e;for(;e=t.nextNode();)/[^\x00-\x7f]/.test(e.nodeValue)&&e.nodeValue.includes(" ")&&(e.nodeValue=ai(e.nodeValue))},wr=n=>["#ff2a48","#3a6bff","#ffc21f","#22d968","#a04dff"][n]||"#dfe3ee",Ix=(n,t,e)=>{try{return n.animate(t,e)}catch{return null}},Kc=class{constructor(t){this.cb=t,this.last={};for(let e of Fs("[data-act]"))this.wire(e);this.pool=Array.from({length:12},()=>{let e=yd('<div class="pp"><b></b><small></small></div>');return st("#pops").append(e),e}),this.pi=0,st("#b-pause").innerHTML=bn.pause;for(let e of Fs(".bk"))e.innerHTML=bn.back;for(let e of Fs(".si"))e.innerHTML=bn.star}wire(t){t.addEventListener("pointerdown",()=>{this.cb.down(t),t.classList.add("dn")});for(let e of["pointerup","pointercancel","pointerleave"])t.addEventListener(e,()=>t.classList.remove("dn"));t.addEventListener("click",()=>this.cb.act(t.dataset.act,t))}fill(t,e){t.innerHTML=e,Sa(t);for(let i of Fs("[data-act]",t))this.wire(i)}screen(t){document.body.dataset.scr=t;let e=st("#s-"+t);e&&Sa(e);for(let i of Fs(".scr"))i.classList.toggle("on",i.id==="s-"+t||t==="pause"&&i.id==="s-play");st("#sharev").classList.remove("on")}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}kick(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}begin(t){this.last={},this.ss=0;for(let e of["#shout","#eye","#push","#say","#hint","#call","#chg","#cmb"])st(e).className="";for(let e of this.pool)e.an?.cancel();st("#v-n").textContent="0",st("#v-s").textContent="0",this.goal=t,document.documentElement.style.setProperty("--osh",wr(rt.oshi<0?0:rt.oshi))}live(t,e,i,s){this.ss+=(t.score+s.score-this.ss)*(1-Math.exp(-i*10)),this.set("n",t.n+s.n,a=>{st("#v-n").textContent=a,a&&this.kick(st("#cnt"),"up")}),this.set("s",Math.round(this.ss),a=>{st("#v-s").textContent=gi(a)});let r=this.goal;r&&this.set("g",r(t),a=>{let o=st("#v-g");o.textContent=a.slice(1),o.className=a[0]==="1"?"ok":""}),this.set("c",t.combo,a=>{let o=st("#cmb");o.classList.toggle("on",a>1),a>1&&(st("b",o).textContent=a,this.kick(o,"hit"))}),t.combo>1&&(st("#cmb i").style.transform=`scaleX(${Vt(1-(t.t-t.cT)/((t.perk.combo||1)*3.1),0,1)})`),st("#ten i").style.transform=`scaleY(${t.ten})`,this.set("tm",t.ten>.97,a=>st("#ten").classList.toggle("max",a))}beat(t,e){let i=(1-t)*92,s=st("#beat").children;s[0].style.transform=`translateX(${-i-11}px)`,s[1].style.transform=`translateX(${i+11}px)`,s[0].style.opacity=s[1].style.opacity=.25+.7*t}beatHit(){this.kick(st("#beat"),"hit")}charge(t,e){let i=st("#chg");this.set("chg",e>.01,s=>i.classList.toggle("on",s)),e>.01&&t&&(i.style.transform=`translate(${t[0]+34}px,${t[1]}px)`,i.firstElementChild.style.transform=`scaleY(${e})`,this.set("cf",e>=.99,s=>i.classList.toggle("full",s)))}pop(t,e,i,s,r,a=900){let o=this.pool[this.pi=(this.pi+1)%this.pool.length];o.className="pp "+i,o.firstElementChild.textContent=t,o.lastElementChild.textContent=e||"";let c=Math.min(innerWidth/2,o.offsetWidth/2+8);s=Vt(s,c,innerWidth-c),r=Vt(r,130,innerHeight-130),o.an?.cancel();let l=(h,p)=>`translate(${s}px,${r}px) translate(-50%,${h}%) scale(${p})`;o.an=Ix(o,[{opacity:0,transform:l(-40,1.5)},{opacity:1,transform:l(-90,1),offset:.13},{opacity:1,transform:l(-140,1),offset:.7},{opacity:0,transform:l(-200,.95)}],{duration:a,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"})}shout(t,e,i=1500){let s=st("#shout");s.className="",st("b",s).innerHTML=ai(t),st("p",s).innerHTML=e?ai(e):"",s.style.setProperty("--d",i+"ms"),s.offsetWidth,s.classList.add("on")}eye(t,e,i,s){let r=st("#eye");r.className=t?"on"+(s?" go":""):"",t&&(st("small",r).textContent=t,st("b",r).innerHTML=ai(e),st("p",r).textContent=i||"")}push(t){let e=st("#push");if(!t){e.className="";return}st("b",e).textContent="\u62BC\u3055\u308C\u308B\uFF01\u3000\u3068\u3079",e.className="on "+(t>0?"r":"l")}say(t,e){let i=st("#say");i.innerHTML=ai(t),i.style.setProperty("--d",Math.max(1.1,e+.4)+"s"),this.kick(i,"on")}hint(t){this.set("hint",t||"",e=>{e&&(st("#hint p").innerHTML=e),st("#hint").classList.toggle("on",!!e)})}call(t,e=0){st("#call").classList.toggle("on",t),st("#call i").style.transform=`scaleX(${Vt(e,0,1)})`}toast(t,e){let i=yd(`<div class="to"><small>${ai(t)}</small><b>${ai(Bn(e))}</b></div>`);for(st("#toasts").append(i),setTimeout(()=>i.remove(),2700);st("#toasts").children.length>2;)st("#toasts").firstElementChild.remove()}seat(t,e,i,s){let r=He[t],a=rn[e],o=st("#seat-t");o.innerHTML=`<div class="tm"><small>${ai(s||r.tour)}</small><h2 class="${Uh[e]>2?"ra":""}">${a.n}</h2><small>${gd(t,e,i)}</small><p>${ai(a.d)}</p></div><div class="ts"><b>${Bn(Li[t].n).slice(0,8)}</b></div>`;let c=o.cloneNode(!0);o.replaceWith(c)}title(){let t=Ns(rt.fp),e=br(rt),i=Sr();st("#t-fan").textContent=`\u30D5\u30A1\u30F3\u6B74 ${rt.shows}\u516C\u6F14`,st("#t-rank").textContent=os[t][1],st("#t-tour").textContent=Bn(He[e].tour),st("#t-v").textContent=Li[e].n,st("#t-song").textContent=`\u30E9\u30B9\u30C8\u306E\u66F2\u300C${He[e].t}\u300D`,st("#t-dn").textContent=i.n,st("#t-day").classList.toggle("new",!rt.daily[i.key]),document.documentElement.style.setProperty("--osh",wr(rt.oshi<0?0:rt.oshi))}map(){let t=Us(rt);st("#m-st").textContent=`${t} / 21`,this.fill(st("#map-b"),Ni.map(e=>{let i=He[e],s=rs(rt,e),r=rt.st[e]||0;return`<button class="vn ${s?"":"no"}" ${s?'data-act="play" data-snd="tear"':"disabled"} data-v="${e}" style="background-image:url(data/v-${e}.webp)"><div class="in"><div><b>${Li[e].n}</b><small>${Bn(i.tour)}<br>\u300C${i.t}\u300D</small></div>${s?`<div class="g3">${i.g.map((a,o)=>`<span class="${r>>o&1?"on":""}"><i>${bn.star}</i>${as(a)}</span>`).join("")}</div>`:`<small>\u661F\u3092 \u3042\u3068 ${i.need-t}\u3053</small>`}</div>${rt.bn[e]?`<p class="bs"><small>\u6700\u9AD8</small><br>${rt.bn[e]}\u672C<br>${gi(rt.best[e])}</p>`:""}</button>`}).join(""))}wear(){for(let t of Fs("#w-b button"))t.classList.toggle("on",+t.dataset.b===rt.body);this.fill(st("#wear-b"),Ma.map(t=>{let e=_d(rt,t),i=t.top==="oshi"?wr(Math.max(0,rt.oshi)):`rgb(${t.top.map(s=>Math.round(Math.min(1,Math.pow(s,1/2.2))*255))})`;return`<button class="wr ${rt.on===t.id?"on":""} ${e?"":"no"}" ${e?`data-act="put" data-k="${t.id}"`:"disabled"}><i class="ic" style="--c:${i};color:${e?"#fff8":""}">${e?bn.shirt:bn.lock}</i><p><b>${e?t.n:"\uFF1F\uFF1F\uFF1F"}</b><small>${e?Bn(t.d):`${t.u[2]}${t.u[1]>1?`\uFF08\u3044\u307E ${Lx(Jc(rt,t.u[0]))}\uFF09`:""}`}</small></p></button>`}).join(""))}oshi(t){let e=["\u71B1\u8840\u30EA\u30FC\u30C0\u30FC\u3002\u30DE\u30A4\u30AF\u304C\u306A\u304F\u3066\u3082 \u805E\u3053\u3048\u308B\u3002","\u30AF\u30FC\u30EB\u3002\u3044\u3061\u3070\u3093 \u6CE3\u304F\u3002","\u3044\u3064\u3082 \u4F55\u304B \u98DF\u3079\u3066\u3044\u308B\u3002","\u5B9F\u5BB6\u306F \u3068\u307E\u3068\u8FB2\u5BB6\u3002","\u661F\u306E\u8A71\u3092 \u3059\u308B\u3068 \u9577\u3044\u3002"];st("#s-oshi .bk").style.visibility=t?"hidden":"",this.fill(st("#oshi-b"),ti.map((i,s)=>`<button class="os ${rt.oshi===s?"on":""}" data-act="pick" data-k="${s}" style="--c:${wr(s)}"><i></i><p><b>${i[1]}</b><small>${e[s]}</small></p></button>`).join(""))}col(){let t=ya.filter(i=>rt.col[i.id]).length;st("#c-n").textContent=`${t} / ${ya.length}`;let e=[...Ni.map(i=>[i,Li[i].n]),["enc","\u30A2\u30F3\u30B3\u30FC\u30EB"],["gold","\u76F4\u7B46\u30B5\u30A4\u30F3"]];st("#col-b").innerHTML=e.map(([i,s])=>{let r=ya.filter(o=>o.v===i),a=r.filter(o=>rt.col[o.id]).length;return`<h3 class="ct">${s}<span>${a} / ${r.length}</span></h3>${r.map(o=>rt.col[o.id]?`<div class="st1 ${o.au?"g":o.c>=0?"m":""}" style="--c:${wr(o.c)}">${ai(o.t)}<em>${o.c>=0&&!o.au?ti[o.c][1]:""}${rt.col[o.id]>1?`\u3000\xD7${rt.col[o.id]}`:""}</em></div>`:`<div class="st1 un">${o.au?"\u8D85\u4F4E\u78BA\u7387\u306E \u91D1\u30C6\u30FC\u30D7":o.c>=0?`${ti[o.c][1]}\u306E\u8272\u306E \u30C6\u30FC\u30D7`:"\u9280\u30C6\u30FC\u30D7"}</div>`).join("")}`}).join(""),Sa(st("#col-b"))}day(t){st("#d-d").textContent=`${Math.floor(t.key/100)%100}\u6708${t.key%100}\u65E5\u3000${Li[t.v].n}\u30FB${rn[t.seat].n}`,st("#d-n").textContent=t.n,st("#d-t").innerHTML=ai(t.d),st("#d-b").textContent=rt.daily[t.key]?gi(rt.daily[t.key]):"\u307E\u3060"}rec(){let t=Ns(rt.fp),e=os[t+1],i=rt;this.fill(st("#rec-b"),`<p class="bigf">${os[t][1]}</p><div class="rw"><span>${e?`\u6B21\u306E\u79F0\u53F7\u307E\u3067 \u3042\u3068 ${e[0]-i.fp}`:"\u3053\u308C\u3088\u308A\u4E0A\u306E \u79F0\u53F7\u306F \u306A\u3044"}</span><b>${gi(i.fp)}</b></div><h3 class="tt">\u3053\u308C\u307E\u3067</h3>${[["\u884C\u3063\u305F\u516C\u6F14",i.shows+"\u516C\u6F14"],["\u3064\u304B\u3093\u3060\u9280\u30C6\u30FC\u30D7",gi(i.tapes)+"\u672C"],["1\u516C\u6F14\u306E\u6700\u591A",i.one+"\u672C"],["\u3044\u3061\u3070\u3093\u9AD8\u3044\u30AD\u30E3\u30C3\u30C1",i.maxH?i.maxH.toFixed(2)+"m":"\u307E\u3060"],["\u6700\u5927\u308C\u3093\u305E\u304F",i.maxC+"\u672C"],["\u4E21\u624B\u7372\u308A",gi(i.both)+"\u56DE"],["\u63A8\u3057\u30AB\u30E9\u30FC",gi(i.oshiN)+"\u672C"],["\u30D5\u30A1\u30F3\u30B5",i.fansa+"\u56DE"],["\u30A2\u30F3\u30B3\u30FC\u30EB",i.enc+"\u56DE"],["\u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A\u91D1\u30C6\u30FC\u30D7",i.gold+"\u672C"],["\u3064\u304B\u307E\u3055\u308C\u305F\u7D19\u5439\u96EA",gi(i.fake)+"\u56DE"],["\u5FB3",gi(i.toku)]].map(([s,r])=>`<div class="rw"><span>${s}</span><b>${r}</b></div>`).join("")}<h3 class="tt">\u5B9F\u7E3E\u3000${Mr.filter(s=>i.ach[s[0]]).length} / ${Mr.length}</h3>${Mr.map(([s,r,a])=>`<div class="ac ${i.ach[s]?"on":""}"><i>${bn.star}</i><p><b>${r}</b><small>${a}</small></p></div>`).join("")}`)}settings(){let t=rt.set;for(let e of["music","sfx","voice"])st("#v-"+e).value=t[e];for(let e of["reduce","haptic"])st("#o-"+e).classList.toggle("on",t[e]);for(let e of Fs("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}pause(t){st("#p-g").innerHTML=t.map(([e,i])=>`<p class="${i?"ok":""}"><i>${bn.star}</i>${e}</p>`).join("")}ask(t){st("#a-t").innerHTML=t}result(t){st("#r-v").innerHTML=ai(t.head),st("#r-n").textContent=t.n,st("#r-k").innerHTML=ai(t.k),st("#r-3").innerHTML=(t.goals||[]).map(([s,r],a)=>`<p class="${r?"on":""}"><i style="animation-delay:${.25+a*.18}s">${bn.star}</i>${s}</p>`).join(""),st("#r-s").innerHTML=t.row.map(([s,r,a])=>`<p class="${a?"nw":""}">${s}<b>${r}</b></p>`).join(""),st("#r-sc").textContent=gi(t.score),st("#r-new").textContent=t.best?"\u81EA\u5DF1\u6700\u9AD8":"",st("#r-f").innerHTML=ai(t.f),st("#r-seat").innerHTML=t.seat,st("#r-seat").hidden=!t.seat,st("#r-go").textContent=t.go||"\u3082\u3046\u4E00\u56DE\u3060\u3051";let e=st("#s-result .tk"),i=e.cloneNode(!0);e.replaceWith(i)}},Lx=n=>n%1?n.toFixed(1):gi(n);async function Md(n,t,e){let r=document.createElement("canvas");r.width=1080,r.height=1440;let a=r.getContext("2d"),o=(f,u,g,v,d,m="left",_="Dela",w=980,T=0)=>{a.font=`${v}px ${_}`,a.textAlign=m,T&&(a.lineJoin="round",a.lineWidth=T,a.strokeStyle="#07070b",a.strokeText(f,u,g,w)),a.fillStyle=d,a.fillText(f,u,g,w)};a.fillStyle="#07070b",a.fillRect(0,0,1080,1440);let c=1010;if(t){let f=1080/c,u=t.width,g=Math.min(t.height,u/f),v=Vt(t.height*.52-g/2,0,t.height-g);a.drawImage(t,0,v,u,g,0,0,1080,c)}let l=a.createLinearGradient(0,0,0,330);if(l.addColorStop(0,"#07070bd0"),l.addColorStop(1,"#07070b00"),a.fillStyle=l,a.fillRect(0,0,1080,330),e){let u=620*e.height/e.width;a.drawImage(e,540-620/2,26,620,u)}let h=950;a.fillStyle="#f3efe4",a.beginPath(),a.moveTo(40,h),a.lineTo(770,h),a.arc(800,h,24,Math.PI,0,!0),a.lineTo(1040,h),a.lineTo(1040,1400),a.lineTo(824,1400),a.arc(800,1400,24,0,Math.PI,!0),a.lineTo(40,1400),a.closePath(),a.fill(),a.save(),a.clip(),a.fillStyle=wr(Math.max(0,rt.oshi)),a.fillRect(800,h,300,500),a.restore(),a.setLineDash([12,10]),a.lineWidth=4,a.strokeStyle="#b9b19b",a.beginPath(),a.moveTo(800,h+30),a.lineTo(800,1372),a.stroke(),a.setLineDash([]),o(Bn(n.head),80,h+62,30,"#5d5748","left","Dot",690),a.font="170px Dela";let p=a.measureText(String(n.n)).width;return o(String(n.n),76,h+228,170,"#15141a"),o("\u672C",92+p,h+228,58,"#15141a"),o(Bn(n.k),80,h+296,42,"#d9203a","left","Mk",690),n.row.slice(0,4).forEach(([f,u],g)=>{let v=80+g%2*352,d=h+354+(g>>1)*48;o(f,v,d,28,"#5d5748","left","Dot"),o(u,v+316,d,30,"#15141a","right","Dela",180)}),o("\u30B9\u30B3\u30A2",920,h+130,32,"#fff","center","Mk"),o(gi(n.score),920,h+192,50,"#fff","center","Dela",220),o(os[Ns(rt.fp)][1],920,h+300,34,"#fff","center","Mk",220),o("\u9280\u30C6\u3001\u4FFA\u306E\u3060\u3002",920,h+396,28,"#fff","center","Mk",220),r}var bd='<div class="cd"><b>three.js 0.188</b><span>\u63CF\u753B</span><i>MIT</i></div><div class="cd"><b>MakeHuman \u306E\u4EBA\u4F53\u30E2\u30C7\u30EB\u30FB\u670D\u30FB\u9AEA\u306E\u4E00\u90E8</b><span>\u30E1\u30F3\u30D0\u30FC\u3068\u89B3\u5BA2\u306E\u4F53\u306E\u571F\u53F0\uFF08\u9854\u30FB\u8863\u88C5\u30FB\u9AEA\u30FB\u5857\u308A\u306F\u81EA\u4F5C\uFF09</span><i>CC0 1.0</i></div><div class="cd"><b>ACE-Step 1.5</b><span>\u66F2\u3068\u6B4C\u306E\u751F\u6210\uFF08\u4F5C\u8A5E\u30FB\u9078\u66F2\u30FB\u7DE8\u96C6\u30FB\u6F14\u51FA\u3068\u306E\u540C\u671F\u306F\u81EA\u4F5C\uFF09</span><i>MIT</i></div><div class="cd"><b>Irodori-TTS v5 Small</b><span>\u58F0\u306E\u751F\u6210</span><i>MIT</i></div><div class="cd"><b>FSD50K \u306E\u3046\u3061 CC0 \u306E\u97F3\u3060\u3051</b><span>\u52B9\u679C\u97F3\u306E\u6750\u6599</span><i>CC0 1.0</i></div><div class="cd"><b>MuseScore General.sf3</b><span>\u52B9\u679C\u97F3\u306B\u91CD\u306D\u305F\u697D\u5668</span><i>MIT</i></div><div class="cd"><b>Dela Gothic One\u3001Yusei Magic\u3001DotGothic16\u3001Zen Kaku Gothic New</b><span>\u6587\u5B57\uFF08\u4F7F\u3046\u5B57\u3060\u3051\u306B\u5207\u308A\u51FA\u3057\uFF09</span><i>SIL OFL 1.1</i></div><p>\u4F1A\u5834\u30FB\u7167\u660E\u30FB\u30EC\u30FC\u30B6\u30FC\u30FBLED\u306E\u6620\u50CF\u30FB\u708E\u30FB\u9280\u30C6\u30FC\u30D7\u306E\u52D5\u304D\u306F\u3001\u3059\u3079\u3066\u3053\u306E\u30B2\u30FC\u30E0\u306E\u305F\u3081\u306B\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u4F5C\u3063\u305F\u3082\u306E\u3067\u3059\uFF08src/\u3001tools/cast.py\uFF09\u3002</p><p>\u300C\u591C\u660E\u3051\u30AB\u30BF\u30D1\u30EB\u30C8\u300D\u30685\u4EBA\u306E\u30E1\u30F3\u30D0\u30FC\u3001\u66F2\u3001\u4F1A\u5834\u306F\u3001\u3059\u3079\u3066\u67B6\u7A7A\u3067\u3059\u3002\u5B9F\u5728\u306E\u30A2\u30FC\u30C6\u30A3\u30B9\u30C8\u3084\u56E3\u4F53\u3001\u4F1A\u5834\u3068\u306F\u95A2\u4FC2\u3042\u308A\u307E\u305B\u3093\u3002\u6B4C\u3068\u58F0\u306F\u3001\u5408\u6210\u3057\u305F\u97F3\u58F0\u3067\u3059\u3002</p>';var Ui=new URLSearchParams(location.search),Ed=Ui.has("debug"),It=new Yc("./"),Q,te="gate",Qc="title",Ra="",Wi=0,Aa=0,tl=0;var Oh=null,Vh=null,C=null,Ad={},Se=null,Sd=0,ls=n=>{if(rt.set.haptic)try{navigator.vibrate?.(n)}catch{}},Ut=(n,t)=>It.play(n,t),Xe=(n,t)=>It.say(n,t),kn=()=>(rt.body?"orek":"ore")+"_",Ar=()=>Math.max(0,rt.oshi),wa=n=>Vt(n/3.5,-.8,.8),St=new Kc({act:(n,t)=>Ca(n,t),down:n=>{It.init();let t=n.dataset.snd||"ui";t!=="none"&&!n.disabled&&Ut(t,{gain:.7}),ls(8)}});It.onSay=(n,t,e)=>{te==="play"&&!/^(riv|ore|orek)_(take|sorry|got)/.test(e)&&St.say(n,t)};rt.autoDay!==new Date().toDateString()&&delete rt.autoQ;var Dx,Nx=n=>{Ui.has("q")||(Dx||=new Na({save:rt,persist:bi,post:Q.post,apply:t=>{Q.pr=t,Q.w&&Q.resize(Q.w,Q.h,devicePixelRatio||1)}})).set(n)};function Er(){let n=rt.set;It.setVol({music:n.music/100,sfx:n.sfx/100,voice:n.voice/100}),Q.reduce=n.reduce,Q.show&&(Q.show.red=n.reduce?.45:1),document.body.classList.toggle("reduce",n.reduce),Q.setQ(Ui.has("q")?+Ui.get("q"):n.q==="auto"?rt.autoQ??1:+n.q),Nx(n.q)}var wd=0,Rd=()=>Q.resize(innerWidth,innerHeight,devicePixelRatio||1);addEventListener("resize",()=>{clearTimeout(wd),wd=setTimeout(Rd,60)});var zn=(n,t={})=>{if(Ra===n&&It.song===n&&It.cur||(Ra=n,!It.ready||!n))return;let e=()=>{Ra===n&&It.playSong(n,"A",{delay:.04,xfade:.3,...t})};It.hasSong(n)?e():It.loadMusic(n).then(e).catch(()=>{})},Si=(n,t)=>{let e=Wi;setTimeout(()=>e===Wi&&t(),n*1e3)},Gh=n=>new Promise(t=>{st("#wipe").classList.add("on"),setTimeout(()=>{n(),requestAnimationFrame(()=>requestAnimationFrame(()=>{st("#wipe").classList.remove("on"),t()}))},110)}),Pa=n=>Ad[n]||{bpm:140,t0:0,build:16,drop:24,out:88,end:104,cards:[]};function Tr(n=rt.on){let t=ba[n]||ba.white,e=qc[Ar()],i=r=>r==="oshi"?e.map(a=>a*.75+.02):r,s=t.b?t.b[rt.body]:rt.body?"orek":"ore";Q.hero(s),Q.wear({top:i(t.top),sub:i(t.sub),hair:rt.body?[.1,.055,.035]:[.035,.026,.024]})}var Ux=()=>({...ba[rt.on]?.p||{}}),Fx=()=>({n:0,score:0,cnt:{ag:0,mem:0,oshi:0,au:0,fake:0},maxC:0,maxH:0,both:0,fansa:0,miracle:0,jumps:0,nori:0,rival:0,col:[0,0,0,0,0],got:[]}),Ox=(n,t)=>{let e={...n};for(let i of["n","score","both","fansa","miracle","jumps","nori","rival"])e[i]=n[i]+t[i];for(let i of["maxC","maxH"])e[i]=Math.max(n[i],t[i]);e.cnt={};for(let i in n.cnt)e.cnt[i]=n.cnt[i]+t.cnt[i];return e.col=n.col.map((i,s)=>i+t.col[s]),e.got=[...n.got,...t.got],e};function cs(n,t={}){It.init(),navigator.wakeLock&&!Oh&&navigator.wakeLock.request("screen").then(g=>{Oh=g,g.addEventListener("release",()=>Oh=null)}).catch(()=>{}),Wi++;let e=Wi;Se=null;let i=t.daily?Sr():null;i&&(n=i.v);let s=!rt.tut,r=t.same&&C&&C.v===n,a=i?i.seat:t.seat||(r?C.seat:s?"mid":Fh(Mi(Math.random()*1e9|0),ba[rt.on]?.p?.luck||1)),o=i?i.seed:Math.random()*1e6|0,c=He[n],l=c.s,h=Pa(l),p=r?C.sseed:o,f=()=>{let g=i?.x||{},v=Ux();for(let m of["oshi","rain"])g[m]&&(v[m]=(v[m]||1)*g[m]);C={v:n,seat:a,seed:o,sseed:p,D:i,first:s,song:h,sk:l,ph:s?"tut":"pre",b:-2,base:Fx(),call:0,enc:!1,tut:0,hint:0,best:0,step:0,maxStars:0},Vh=null,Tr(),Q.cut=null,Q.pose0=null,Q.venue(n,h,o%97),Q.show.onLook=null,(!r||Q.sat!==n+a+p)&&(Q.sit({z:Zc(n,a),x:vd(n,a),seed:p%9973}),Q.sat=n+a+p),Q.show.seek(-2),Wh(h,{},v,g),Q.px=Q.seat.x,Q.snap=1,Q.words_(h),Q.tp.m.uniforms.prt.value?.dispose?.(),Q.tp.m.uniforms.prt.value=Lh(yr[n][0]);let d=c.g.map(m=>m).find((m,_)=>!(rt.st[n]>>_&1))||c.g[1];St.begin(i?()=>"0\u304D\u3087\u3046\u306E\u516C\u6F14":m=>{let _=Ia(),w=_a(_,d),T=Nh(_,d[0]);return(w?"1\u9054\u6210\u3000":"0")+(w?as(d):d[0]==="maxH"?as(d):`${as(d)}\uFF08${gi(T)}\uFF09`)}),te="play",St.screen("play"),C.lead=t.same?.9:2.6,t.same||(St.seat(n,a,o,i?`${i.n}\u3000${Bn(i.d)}`:""),st("#s-seat").classList.add("on"),Si(s?2:2.1,()=>st("#s-seat").classList.remove("on")),Ut("ticket",{gain:.8})),It.place(rn[a].f*.6),s?(It.stopLive(),zn("",{}),It.stopPart(It.now(.01),.5)):el(C.lead)};Ra="";let u=It.ready?Promise.all([It.loadLive(l),It.loadLive("enc")]).catch(()=>{}):Promise.resolve();It.trim([l,"enc","menu"]),Gh(()=>{e===Wi&&(f(),It.ready&&!It.buf[l]&&(C.ph="load",u.then(()=>{e===Wi&&C.ph==="load"&&(C.ph=C.first?"tut":"pre",C.first||el(.6))})))})}function Wh(n,t,e=C.sim.perk,i=C.dx||{}){C.dx=i;let s=new Is({venue:C.v,seat:C.seat,song:n,seed:C.seed+(C.enc?7:0),oshi:Ar(),perk:e,lv:He[C.v].lv,enc:C.enc?1:0,ten:C.enc?1:.2,x0:C.enc?C.sim.px:0,mid:Q.show.mid,gold:i.gold?.012*i.gold:.012,forceGold:Ui.has("gold"),forceFansa:Ui.has("fansa"),forceMiracle:Ui.has("mira"),fakeK:i.fake,airK:(i.air||1)*(e.calm||1),pushK:i.push,rivK:i.riv,gK:i.grav});return s.b=-2,C.sim=s,s}function el(n){let t=C.song;C.ph="song",C.ck=-n*t.bpm/60,C.on=It.startLive(C.enc?"enc":C.sk,n),C.enc||Si(Math.max(.1,n-2.3),()=>Xe("akari_mc_"+C.v,{prio:4,hall:.35})||0)}var Ia=()=>Ox(C.base,C.sim.result());function Bx(n){let t=C.sim,e=Q.seat.x,i=Q.fl,s=Q.seat.z,r=(a,o)=>Q.scr(e+a,i+o,s);switch(n.k){case"jump":Ut("jump",{gain:.5+.3*n.c,pan:wa(t.px)}),n.on&&St.beatHit();break;case"nori":{if(C.b<C.song.drop){let a=r(t.px,2.4);St.pop("\u30CE\u30EA","","ni",a[0]+50,a[1])}Ut("clap1",{gain:.25,gap:.05});break}case"reach":Ut("reach",{gain:.4,pan:wa(t.px+n.dx)});break;case"land":Ut("land",{gain:.45,pan:wa(t.px)});break;case"catch":{let a=r(n.x,n.y),o=n.type==="au",c=n.type==="oshi",l=o?[3,2,.6]:n.col>=0?qc[n.col].map(p=>p*1.6):[1.2,1.25,1.4];Q.tp.spark(e+n.x,i+n.y,s+.05,l,1);for(let p=0;p<(o?14:c?7:3);p++)Q.tp.spark(e+n.x+(Math.random()-.5)*.7,i+n.y+(Math.random()-.5)*.7,s+.1,l);St.pop(o?"\u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A":`${n.h.toFixed(2)}m`,`${n.both?"\u4E21\u624B\u7372\u308A ":""}+${gi(n.p)}`,o?"au":c?"osh":n.both?"bo":"",a[0],a[1]-8,o?2200:850),Ut("catch",{gain:.75,pan:wa(n.x),rate:1+Math.min(.35,n.combo*.012)}),Ut("foil",{gain:.5,pan:wa(n.x)}),(c||o)&&Ut("chime",{gain:o?1:.6,hall:.2}),n.both&&Ut("both",{gain:.7}),n.combo>1&&n.combo%10===0&&(St.shout(`${n.combo}\u672C \u308C\u3093\u305E\u304F`,"",1e3),Ut("cheer",{gain:.55,hall:.2})),ls(o?[30,40,60,40,90]:n.both?[14,20,14]:12),Q.sh=Math.min(1,Q.sh+(o?1:.25)),n.p>C.best&&C.b>C.song.drop+2&&(C.best=n.p,tl-(C.pf||-99)>24&&(C.pf=tl,C.snap=2));let h=o?"gold"+(n.col+1):C.enc&&n.type==="ag"?"enc0":C.v+(n.col+1);C.cards||={},C.cards[h]=(C.cards[h]||0)+1,!rt.col[h]&&!C["n"+h]&&C.cards[h]===1&&(C.fresh=(C.fresh||0)+1),o?(St.shout("\u91D1\u30C6\u30FC\u30D7",`${ti[n.col][1]}\u306E \u76F4\u7B46\u30B5\u30A4\u30F3\u5165\u308A`,2400),Xe(kn()+"gold",{prio:5}),Ut("cheer",{gain:.8})):c?Xe(kn()+"oshi",{prio:3,gap:7}):(n.p>900||t.n%9===0)&&Xe(kn()+"got",{prio:2,gap:3.5,chance:.8});break}case"fake":{let a=r(n.x,n.y);St.pop("\u7D19",n.c>1?`${n.c}\u308C\u3093\u305E\u304F \u7D42\u4E86`:"","fk",a[0],a[1]),Ut("paper",{gain:.7}),Xe(kn()+"fake",{prio:3,gap:4,chance:.7}),Q.rig.paper(e+n.x,i+n.y,s,0,.6,0,14,[[.85,.83,.8,0]],Q.t,1.2),ls(25);break}case"stolen":n.near&&(Ut("foil",{gain:.3}),Xe("riv_take",{prio:1,gap:6,chance:.5}));break;case"goldseen":Ut("chime",{gain:.7,rate:.8,hall:.4}),St.shout("\u91D1\uFF01","",900);break;case"lost":break;case"surgewarn":St.push(n.d),Ut("push",{gain:.5,pan:-n.d*.7}),Xe("riv_push",{prio:2,chance:.7,pan:-n.d*.6});break;case"surge":if(St.push(0),Ut("push",{gain:.8}),n.safe){let a=r(t.px,t.y+1.6);St.pop("\u304B\u308F\u3057\u305F","","bo",a[0],a[1])}else ls(30),Q.sh=.7;break;case"look":Q.show.look={k:n.k2,w:0,wink:0},St.eye("\u30B9\u30C6\u30FC\u30B8\u304B\u3089",`${ti[n.k2][1]}\u3068 \u76EE\u304C\u5408\u3063\u305F`),Ut("heart",{gain:.9});break;case"fansa":Q.show.look.wink=1,St.eye(""),St.shout(n.miracle?"\u5947\u8DE1\u306E \u30D5\u30A1\u30F3\u30B5":"\u30D5\u30A1\u30F3\u30B5 \u3082\u3089\u3063\u305F",n.miracle?`${ti[n.k2][1]}\u304C \u6295\u3052\u3066\u304F\u308C\u305F`:"8\u62CD\u306E\u3042\u3044\u3060 \u70B9\u65702\u500D",1900),Xe(ti[n.k2][0]+"_fansa",{prio:6,hall:.35}),Si(1.6,()=>Xe(kn()+"fan",{prio:3})),Ut("cheer",{gain:.9,hall:.2}),Ut("chime",{gain:.8}),ls([40,60,40]);break;case"fansamiss":St.eye(""),Q.show.look&&(Q.show.look.out=1),Xe(kn()+"lost",{prio:2,chance:.6});break;case"combo0":break;case"clap":Ut("clap1",{gain:n.ok?.8:.35}),n.ok&&(St.beatHit(),ls(8));break;case"over":zx();break}}function kx(n,t){let e=rt.set.reduce;C&&(n.k==="BOOM"?(Ut("boom",{gain:n.n===2?.75:1,hall:.3}),Ut("streamer",{gain:.8}),Ut("roar",{gain:n.n===2?.5:.85,hall:.2}),ls([50,30,80]),C?.ph==="song"&&n.n===1?(St.hint(null),C.dropT=Q.t):n.n===3&&St.shout("\u6700\u5F8C\u306E\u9280\u30C6","",1300)):n.k==="gas"?Ut("gas",{gain:n.half?.4:.7,hall:.15}):n.k==="fire"?Ut("fire",{gain:.6*n.h,hall:.15}):n.k==="spark"?Ut("sparks",{gain:.35}):n.k==="END"&&(Ut("boom",{gain:.8,hall:.4}),Ut("roar",{gain:1,hall:.3})))}function zx(){if(C.ph!=="song")return;let n=Ia();C.ph="after",It.stopLive(2.2),Ut("roar",{gain:.9,hall:.3}),Ut("applause",{gain:.8});let t=He[C.v],e=t.g.filter(i=>_a(n,i)).length;Si(.5,()=>Xe(ti[(C.seed+(C.enc?2:0))%5][0]+"_end",{prio:4,hall:.4})),!C.enc&&(e>0||Ui.has("enc"))&&!C.first?Si(2.3,Cd):Si(2.4,qh)}function Cd(){C.ph="call",C.ck=0,C.cb=-1,C.call=0,C.sim.st="ground",C.sim.tapes.length=0;{let n={...C.song,build:99,drop:120,out:200,end:210,cards:[0,4,8,12].map(t=>[t,t+2.6,"\u30A2\u30F3\u30B3\u30FC\u30EB\uFF01/\u30A2\u30F3\u30B3\u30FC\u30EB\uFF01"])};Q.show.song=n,Q.words_(n)}St.call(!0,0),St.shout("\u30A2\u30F3\u30B3\u30FC\u30EB\uFF01","\u62CD\u306B\u5408\u308F\u305B\u3066 \u624B\u3092\u305F\u305F\u3051",1900),Xe(kn()+"call",{prio:3}),Ut("encore",{gain:.7,hall:.3})}function Pd(){C.base=Ia(),C.enc=!0,C.ph="wait",St.call(!1),St.shout("\u30A2\u30F3\u30B3\u30FC\u30EB \u7A81\u5165","\u9280\u30C6\u304C \u307E\u3060 \u6B8B\u3063\u3066\u308B",1700),Ut("roar",{gain:1,hall:.3}),rt.enc++,Xe("akari_enc",{prio:6,hall:.35,delay:.25}),Si(1.35,()=>{let n=Pa("enc");C.song=n,Q.song(n,C.seed%50),Q.show.seek(-2),Wh(n),Q.words_(n),Q.tp.m.uniforms.prt.value=Lh(yr.enc[0]),el(1)})}function qh(){if(!C||C.ph==="done")return;C.ph="done",St.call(!1),St.hint(null),St.eye(""),St.push(0);let n=Ia(),t=He[C.v],e=rt,i=C.D;C.R=n;let s={st:0},r=e.st[C.v]||0,a=Us(e),o=Ns(e.fp),c=Ni.filter(u=>rs(e,u)),l=0;i||t.g.forEach((u,g)=>{_a(n,u)&&(l|=1<<g)}),e.st[C.v]=r|l,C.bit=l,C.nb=l&~r,C.recN=!i&&n.n>(e.bn[C.v]||0),C.recS=i?n.score>(e.daily[i.key]||0):n.score>(e.best[C.v]||0),i?e.daily[i.key]=Math.max(e.daily[i.key]||0,n.score):(e.best[C.v]=Math.max(e.best[C.v]||0,n.score),e.bn[C.v]=Math.max(e.bn[C.v]||0,n.n)),e.shows++,e.tapes+=n.n,e.one=Math.max(e.one,n.n),e.maxH=Math.max(e.maxH,n.maxH),e.maxC=Math.max(e.maxC,n.maxC),e.both+=n.both,e.oshiN+=n.cnt.oshi,e.fake+=n.cnt.fake,e.fansa+=n.fansa,e.miracle+=n.miracle,e.gold+=n.cnt.au,e.seats[C.seat]=1,e.toku+=8,new Date().getHours()>=20&&(e.night=1),e.fp+=10+Math.round(n.n*.5)+n.fansa*20+n.cnt.au*100+(C.enc?10:0),e.last=C.v,e.tut=1,C.newT=[];for(let u in C.cards||{})e.col[u]||C.newT.push(u),e.col[u]=(e.col[u]||0)+C.cards[u];let h=[];for(let u of Ma)u.u&&!e.wear[u.id]&&Jc(e,u.u[0])>=u.u[1]&&(e.wear[u.id]=1,h.push(["\u53C2\u6226\u670D\u304C \u3075\u3048\u305F",u.n]));let p=Ns(e.fp);p>o&&h.push(["\u30D5\u30A1\u30F3\u6B74",os[p][1]]);for(let u of Ni)rs(e,u)&&!c.includes(u)&&h.push(["\u6B21\u306E\u4F1A\u5834\u304C \u3068\u308C\u305F",Li[u].n]);for(let u of Mr)!e.ach[u[0]]&&u[3](e)&&(e.ach[u[0]]=1,h.push(["\u5B9F\u7E3E",u[1]]));bi(),C.say=h,n.n>4&&!C.first&&Math.random()<.32||Ui.has("ask")?(te="ask",St.ask(`${ai("\u3068\u306A\u308A\u306E\u5B50\u304C \u3058\u3063\u3068 \u898B\u3066\u3044\u308B\u3002")}<small>\u3044\u307E ${n.n}\u672C \u6301\u3063\u3066\u3044\u308B</small>`),St.screen("ask"),Xe("kid_ask",{prio:5}),Ut("murmur",{gain:.4})):zh()}function zh(){te="result";let n=C.R,t=He[C.v],e=C.D,i=n.cnt.au?"\u5BB6\u5B9D\u3092 \u6301\u3063\u3066\u5E30\u308B":n.n===0?"\u624B\u3076\u3089\u3067 \u5E30\u308B\u591C\u3082\u3042\u308B":n.miracle?"\u63A8\u3057\u304C \u6295\u3052\u3066\u304F\u308C\u305F":n.n>n.rival*6&&n.n>20?"\u3053\u306E\u5217\u306E\u9280\u30C6 \u307B\u307C\u5168\u90E8":C.gave?"\u9280\u30C6\u3088\u308A \u3044\u3044\u3082\u306E\u3092 \u3082\u3089\u3063\u305F":n.fansa?"\u76EE\u304C \u5408\u3063\u305F":n.both>8?"\u4E21\u624B\u304C \u3044\u305D\u304C\u3057\u3044\u591C":n.maxH>3.5?"\u5929\u4E95\u306B \u3044\u3061\u3070\u3093\u8FD1\u3044\u624B":n.cnt.fake>8?"\u534A\u5206\u306F \u7D19\u3060\u3063\u305F":n.n>40?"\u9280\u30C6\u307E\u307F\u308C":n.n>20?"\u9996\u306B\u5DFB\u3044\u3066 \u5E30\u308B":n.n>9?"\u96FB\u8ECA\u3067 \u3061\u3087\u3063\u3068\u76EE\u7ACB\u3064":"\u30DD\u30B1\u30C3\u30C8\u306B \u5165\u308B\u91CF",s=C.newT.length?`\u65B0\u3057\u3044\u30C6\u30FC\u30D7 ${C.newT.length}\u7A2E\u3000\u300C${xd[C.newT[C.newT.length-1]].t}\u300D`:C.enc?"\u30A2\u30F3\u30B3\u30FC\u30EB\u5206\u3082 \u5408\u8A08\u3057\u3066\u3044\u307E\u3059":`\u3068\u306A\u308A\u306E\u4EBA\u306F ${Math.max(...C.sim.riv.map(o=>o.n))}\u672C`,r=t.g.find((o,c)=>!((rt.st[C.v]||0)>>c&1));C.r={head:`${Li[C.v].n}\u3000${rn[C.seat].n}${e?"\u3000"+e.n:""}`,n:n.n,k:i,goals:e?[]:t.g.map((o,c)=>[as(o),!!((rt.st[C.v]||0)>>c&1)]),row:[["\u6700\u9AD8",n.maxH?n.maxH.toFixed(2)+"m":"-",0],["\u308C\u3093\u305E\u304F",n.maxC+"\u672C",0],["\u4E21\u624B\u7372\u308A",n.both+"\u56DE",0],["\u63A8\u3057\u8272",n.cnt.oshi+"\u672C",0]],score:n.score,best:C.recS&&n.score>0,f:s,seat:e?"":`\u5E2D\u3092\u5F15\u304D\u76F4\u3059<small>${rt.shows%3===0?"\u3044\u307E\u306A\u3089 \u7121\u6599":`\u5FB3 30\uFF08\u3044\u307E ${rt.toku}\uFF09`}</small>`,go:e?"\u3082\u3046\u4E00\u5EA6 \u5165\u5834\u3059\u308B":(r&&!C.D,"\u3082\u3046\u4E00\u56DE\u3060\u3051")},St.result(C.r),st("#r-seat").disabled=!e&&rt.shows%3!==0&&rt.toku<30,St.screen("result"),Ut("ticket",{gain:.8});let a=Ds(C.bit);for(let o=0;o<a;o++)Si(.35+o*.18,()=>Ut("stamp",{gain:.7,rate:1+o*.08}));C.recS&&Ut("cheer",{gain:.5}),C.say.forEach((o,c)=>Si(.9+c*.9,()=>{St.toast(...o),Ut("chime",{gain:.35})})),Si(1.2,()=>te==="result"&&zn("after"))}var wn=new Map,Hx=st("#w");function Id(n){if(te!=="play"||n.target.closest?.("button")||(n.preventDefault?.(),It.init(),!C||C.ph==="load"))return;let t=C.sim,e=performance.now();if(C.ph==="call"){t.clapTap()?C.call+=.1:C.call=Math.max(0,C.call-.03),Q.clapT=e;return}let i={x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:e,px:t.tx,drag:!1,still:e,h:[[e,n.clientX,n.clientY]],air:t.st==="air",main:![...wn.values()].some(s=>s.main)};wn.size&&t.st!=="air"&&[...wn.values()].some(s=>s.drag)&&(i.used=!0,t.jump(Math.max(.25,t.ch))),wn.set(n.pointerId,i)}var Vx=()=>1/Math.max(70,Q.ppm||105);function Gx(n){let t=wn.get(n.pointerId);if(!t||!C)return;let e=C.sim,i=performance.now(),s=n.clientX-t.x,r=n.clientY-t.y;for(t.x=n.clientX,t.y=n.clientY,t.h.push([i,n.clientX,n.clientY]);t.h.length>2&&i-t.h[0][0]>90;)t.h.shift();let a=t.x-t.x0;!t.drag&&Math.abs(a)>9&&(t.drag=!0,t.x0=t.x-Math.sign(a)*9,t.px=e.tx),t.drag&&t.main&&e.move(t.px+(t.x-t.x0)*Vx()*1.45),Math.hypot(s,r)>1.6&&(t.still=i);let o=t.h[0],c=n.clientX-o[1],l=n.clientY-o[2],h=Math.hypot(c,l);e.st==="air"&&!t.sw&&h>26&&i-o[0]<130?(t.sw=!0,e.reach(c,-l),setTimeout(()=>t.sw=!1,180)):e.st!=="air"&&l<-34&&Math.abs(c)<-l*.9&&!t.used&&(t.used=!0,e.jump(Math.max(.3,e.ch)),e.reach(c*.6,-l),t.sw=!0,setTimeout(()=>t.sw=!1,220))}function Wx(n){let t=wn.get(n.pointerId);if(!t)return;if(wn.delete(n.pointerId),!C||n.type==="pointercancel"){C?.sim.cancel();return}let e=C.sim,i=performance.now();t.used||(e.st==="charge"?e.release():!t.drag&&i-t.t0<320&&!(t.air&&t.sw)&&e.jump(0))}Hx.addEventListener("pointerdown",Id);addEventListener("pointermove",Gx);for(let n of["pointerup","pointercancel"])addEventListener(n,Wx);for(let n of["touchstart","touchmove"])document.addEventListener(n,t=>{t.target.closest?.(".sc,input,#sharev")||t.cancelable&&n==="touchmove"&&t.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("dblclick",n=>n.preventDefault());st("#s-play").addEventListener("pointerdown",Id);var Sn={};addEventListener("keydown",n=>{if(!n.repeat)if(Sn[n.code]=1,te==="play"){let t=C?.sim;n.code==="Space"&&(n.preventDefault(),C.ph==="call"?t.clapTap()&&(C.call+=.1):t.st==="air"?t.reach(Sn.ArrowRight?1:Sn.ArrowLeft?-1:0,1):t.hold()),n.code==="ArrowUp"&&t?.st==="air"&&t.reach(Sn.ArrowRight?1:Sn.ArrowLeft?-1:0,1),n.code==="Escape"&&Ca("pause")}else n.code==="Escape"&&te==="pause"&&Ca("resume")});addEventListener("keyup",n=>{Sn[n.code]=0,n.code==="Space"&&te==="play"&&C?.sim.st==="charge"&&C.sim.release()});var Td=[["\u30C9\u30E9\u30C3\u30B0\u3067 \u3088\u3053\u306B\u52D5\u304F",()=>Math.abs(C.sim.px-(C.tx0??0))>.7],["\u30BF\u30C3\u30D7\u3067 \u3068\u3076",()=>C.sim.jumps>0],["\u9577\u62BC\u3057\u3057\u3066 \u306F\u306A\u3059\u3068 \u9AD8\u304F\u3068\u3076",()=>(C.sim.pw||0)>.45&&C.sim.st==="air"],["\u3068\u3093\u3060\u3089 \u30B9\u30EF\u30A4\u30D7<small>\u624B\u3092 \u306E\u3070\u3057\u3066 \u9280\u30C6\u3092 \u3064\u304B\u3081</small>",()=>C.sim.n>0]];function qx(n){let t=C.sim;if(t.jumps??=0,C.step<4)St.hint(Td[C.step][0]),C.step===3&&t.tapes.filter(e=>e.st==="air").length<2&&t.spawn({type:"ag",col:-1,x:0,h:0,ph:Math.random()},t.px+(Math.random()-.5)*1.6,4.9),Td[C.step][1]()&&(C.step++,C.tx0=t.px,C.step===1&&(t.jumps=0),t.pw=0,Ut("stamp",{gain:.5}),C.th=0);else if(C.th=(C.th||0)+n,St.hint("\u307E\u3082\u306A\u304F \u958B\u6F14"),C.th>1.1){St.hint(null),C.sim.n=0;let e=t.perk,i=t.px;C.cards={},Wh(C.song,{},e,{}),C.sim.px=C.sim.tx=i,C.best=0,el(1.6)}}function Xx(n){let t=C.sim,e=C.song,i=60/e.bpm,s;if(C.ph==="tut"||C.ph==="pre"||C.ph==="load")C.ck=(C.ck??-8)+n*1.8,s=-8+(C.ck%4+4)%4;else if(C.ph==="song"){C.ck+=n/i;let v=C.on?It.liveBeat():null;if(v!==null&&It.running){let d=v-C.ck;Math.abs(d)>.35?C.ck=v:C.ck+=d*Math.min(1,n*6)}s=C.ck}else if(C.ph==="call"){C.ck+=n*2,s=C.ck;let v=Math.floor(s);v!==C.cb&&(C.cb=v,Ut("claps",{gain:.55,hall:.15}),v%4===0&&v&&Ut("encore",{gain:.7,hall:.3})),St.call(!0,C.call),(s>=16||C.call>=1)&&(C.call>=.7?Pd():(St.call(!1),St.shout("\u4F1A\u5834\u304C \u660E\u308B\u304F\u306A\u3063\u305F","",1500),C.ph="end",Si(1.5,qh)))}else C.ck+=n/i,s=C.ck;if(C.ph==="song"){let v=Math.floor(s+.04);v!==C.cq&&(C.cq=v,$x(v,e))}C.b=s;let r=C.ph==="song"||C.ph==="tut"||C.ph==="after";(Sn.ArrowLeft||Sn.ArrowRight)&&t.move(t.px+((Sn.ArrowRight||0)-(Sn.ArrowLeft||0))*.6);for(let v of wn.values())!v.used&&t.st==="ground"&&r&&performance.now()-v.still>(v.drag?170:130)&&t.hold();let a=Math.max(1,Math.ceil(n/.0125)),o=n/a,c=C.pb??s,l=Math.abs(s-c)>2?s:c;C.bot&&C.bot.step(n);for(let v=1;v<=a;v++)t.step(o,C.ph==="call"?s:l+(s-l)*v/a);C.pb=s,C.ph==="song"&&!C.s0&&s>e.drop+3&&(C.s0=1,C.best||(C.snap=2));let h=t.ev.splice(0);for(let v of h)Bx(v);if(C.ph==="tut"&&qx(n),!C||te!=="play")return s;let p=Q.show.look,f=t.fansa;p?(p.w=_e(p.w,p.out||f?.st==="done"?0:1,5,n),f?.st==="call"&&!C.eyeC&&(C.eyeC=1,St.eye("\u3044\u307E\u3060","\u4E21\u624B\u3067 \u3068\u3079","\u3068\u3093\u3067\u3001\u4E0A\u306B\u30B9\u30EF\u30A4\u30D7",!0)),Q.spotMe=_e(Q.spotMe||0,p.out||f?.st==="done"?0:1,5,n),Q.show.onScreen=p.w>.3,p.w<.02&&(p.out||f?.st==="done")&&(Q.show.look=null,Q.show.onScreen=!1)):Q.spotMe=_e(Q.spotMe||0,0,5,n);let u=(s%1+1)%1;if(St.beat(u),St.live(t,s,n,C.base),St.charge(t.st==="charge"?Q.scr(Q.seat.x+t.px,Q.fl+1.9,Q.seat.z):null,t.st==="charge"?t.ch:0),C.ph==="song"&&!C.enc){let v=C.song,d=v.drop-s;s>v.build&&d>0&&!C.hb&&(C.hb=1,St.shout("\u304F\u308B\u305E","\u62CD\u306B\u5408\u308F\u305B\u3066 \u3068\u3076\u3068 \u71B1\u6C17\u304C\u4E0A\u304C\u308B",1500)),d<0&&!C.hd&&(C.hd=1,Xe("akari_drop",{prio:5,hall:.35}),Si(.5,()=>Xe(kn()+"wow",{prio:2})))}let g=Yx(s);return It.loop("crowd",g*.5,1),s}function $x(n,t){let e=n-t.drop,i=(e%16+16)%16,s=(r,a=.25)=>({gain:r,hall:a,pan:(Math.random()-.5)*.5,vary:.02});e<0?!C.enc&&n>=t.build&&e<-1&&(n&1)===0?Ut("oi",s(.34+.3*(n-t.build)/Math.max(1,t.drop-t.build))):n>=0&&n<t.build&&n%8===7&&Ut("yell",s(.3)):n<t.out?i===12||i===14?Ut("hey",s(.42)):i===15&&e%32===31&&Ut("foo",s(.45)):n<t.end&&(n&1)===0&&C.enc&&Ut("oi",s(.4))}var Yx=n=>{if(!C)return .2;let t=C.song;return C.ph==="tut"||C.ph==="pre"?.55:C.ph==="call"?.75:C.ph!=="song"?1:n<0?.7:n<t.build?.28:n<t.drop?.5+.4*(n-t.build)/(t.drop-t.build):n<t.out?1.1:1.2};function Ld(n=0){Wi++;let t=Wi,e=Ni.filter(r=>rs(rt,r)),i=e[n%e.length],s=Pa(He[i].s);Gh(()=>{t===Wi&&(C=null,te="watch",St.screen("watch"),St.hint(null),Se={i:n,vn:i,S:s,ck:-3,on:!1},Q.venue(i,s,n+3),Q.sit({z:Zc(i,"mid"),x:0,seed:40+n}),Q.sat="",Q.words_(s),Q.show.seek(-3),st("#w-t").textContent=ai(`${md}\u300C${He[i].t}\u300D ${Li[i].n}`),It.stopPart(It.now(.01),.4),Ra="",It.loadLive(He[i].s).then(()=>{t===Wi&&(Se.ck=-1.4*s.bpm/60,Se.on=It.startLive(He[i].s,1.4))}).catch(()=>{}),Se.sim=new Is({venue:i,seat:"mid",song:s,seed:n+1,oshi:Ar(),mid:Q.show.mid}),Se.bot=new Ls(Se.sim,.8,3),Tr())})}var Zx=[n=>null,(n,t,e)=>({x:Math.sin(t*.06)*e.W*.5,y:e.SH+3.2,z:e.W*.42,tx:0,ty:e.SH+1.8,tz:-3,fov:44}),(n,t,e)=>({x:-e.W*.22,y:e.SH+1,z:2.6,tx:e.W*.04,ty:e.SH+1.55,tz:-e.D*.3,fov:46}),(n,t,e)=>({x:e.W*.62,y:Math.min(e.ceil*.55,9)+1,z:Q.seat.z*.55,tx:0,ty:3,tz:-2,fov:50}),(n,t,e)=>({x:0,y:Math.min(e.ceil*.7,13),z:Q.seat.z+7,tx:0,ty:4,tz:-4,fov:48})];function Jx(n){let t=Math.floor((n+64)/8),e=Q.ven.v,i=[0,1,2,4,0,3,2,1][t%8],s=Zx[i](null,n,e);return t!==Se?.k&&(Se&&(Se.k=t),Q.snap=1),s}function Kx(n){let t=Se.S,e=60/t.bpm;Se.ck+=n/e;let i=Se.on?It.liveBeat():null;i!==null&&It.running&&(Math.abs(i-Se.ck)>.35?Se.ck=i:Se.ck+=(i-Se.ck)*Math.min(1,n*6));let s=Se.ck,r=Math.max(1,Math.ceil(n/.0167));for(let a=1;a<=r;a++)Se.bot.step(n/r),Se.sim.step(n/r,s-(1-a/r)*n/e);return Se.sim.ev.length=0,Q.cut=Jx(s),It.loop("crowd",s<0?.3:.28,1),s>t.end+10&&(Se.ck=t.end,Ld(Se.i+1)),s}var ve=null;function Dd(n="arena"){let t=Pa(He[n].s);Q.cut=null,Q.venue(n,t,3),Q.sit({z:Zc(n,"mid")*.8,x:0,seed:12}),Q.sat="",Q.words_(null),Tr(),ve={S:t,ck:t.drop-1.2,sim:new Is({venue:n,seat:"mid",song:t,seed:5,oshi:Ar(),mid:Q.show.mid})},ve.bot=new Ls(ve.sim,.9,2),Q.show.seek(ve.ck),ve.sim.si=0}function jx(n){if(!ve)return 0;let t=ve.S;ve.ck+=n*100/60,ve.ck>Math.min(t.out-3,t.drop+44)&&(ve.ck=t.drop-1.2,Q.show.seek(ve.ck),ve.sim=new Is({venue:Q.vid,seat:"mid",song:t,seed:Math.random()*1e5|0,oshi:Ar(),mid:Q.show.mid}),ve.bot=new Ls(ve.sim,.9,2),ve.sim.si=Math.max(0,ve.sim.sched.findIndex(i=>i.b>ve.ck)));let e=Math.max(1,Math.ceil(n/.0167));for(let i=0;i<e;i++)ve.bot.step(n/e),ve.sim.step(n/e,ve.ck);return ve.sim.ev.length=0,ve.sim.surges.length=0,ve.ck}var on=n=>{te=n,St.screen(n)};function Ta(n){Wi++;let t=te;C=null,Se=null,wn.clear(),It.stopLoops(),It.ctx&&(It.stopLive(.4),It.muffle(!1)),St.hint(null);let e=()=>{te="title",Q.cut=null,(!ve||Q.sat!==""||Q.show.song!==ve.S)&&Dd(),Q.cut=null,St.title(),St.screen("title")};["play","result","pause","watch","ask","wear","oshi"].includes(t)?Gh(e):e(),zn("title")}var Qx=()=>{let n=st("#c"),t=document.createElement("canvas"),e=Math.min(1,1170/n.width);return t.width=n.width*e,t.height=n.height*e,t.getContext("2d").drawImage(n,0,0,t.width,t.height),t},Hh=null;async function t_(){let n=Q.logoImg;(await Md({...C.r,line:""},Vh,n)).toBlob(e=>{if(!e)return;Hh=e;let i=URL.createObjectURL(e),s=st("#sharev img");s.src.startsWith("blob")&&URL.revokeObjectURL(s.src),s.src=i,st("#sharev").classList.add("on")},"image/jpeg",.9)}async function e_(){let n=new File([Hh],"ginte.jpg",{type:"image/jpeg"}),t=`\u9280\u30C6\u3092 ${C.r.n}\u672C \u3064\u304B\u3093\u3060\u3002 #\u9280\u30C6\u4FFA\u306E\u3060`.replace(/(?<=[^\x00-\x7f]) /g,"");try{if(navigator.canShare?.({files:[n]}))return void await navigator.share({files:[n],text:t})}catch(i){if(i.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(Hh),e.download="ginte.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}var i_=()=>{let n=Q.ven.v,t=Q.seat;Q.cut={x:t.x+.9,y:Q.fl+1.75,z:t.z+4.6,tx:t.x,ty:Q.fl+(innerWidth/innerHeight>.8?.8:.46),tz:t.z,fov:46},Q.snap=1};function Ca(n,t){let e=t?.dataset||{};switch(n){case"go":if(rt.oshi<0){Ea=()=>cs(br(rt)),St.oshi(!0),on("oshi"),Bh(0);return}cs(br(rt));break;case"play":cs(e.v);break;case"daily":St.day(Sr()),on("day");break;case"dgo":cs("",{daily:1});break;case"home":Ta();break;case"map":St.map(),te!=="title"&&Wi++,on("map"),It.ctx&&(It.stopLive(.4),It.stopLoops()),zn("menu");break;case"retry":if(!C)return Ta();cs(C.v,C.D?{daily:1,same:1}:{same:1,seat:C.seat});break;case"reseat":if(rt.shows%3!==0){if(rt.toku<30)return;rt.toku-=30,bi()}cs(C.v,{});break;case"pause":if(te!=="play"||C.ph==="done")return;te="pause",C.sim.cancel(),wn.clear(),It.ctx&&It.ctx.suspend();{let i=Ia();St.pause(C.D?[]:He[C.v].g.map((s,r)=>[as(s),_a(i,s)||!!((rt.st[C.v]||0)>>r&1)]))}St.screen("pause");break;case"resume":It.ctx&&It.ctx.resume(),te="play",St.screen("play"),Aa=performance.now();break;case"quit":It.ctx&&It.ctx.resume(),Ta();break;case"mine":rt.keep++,bi(),Ut("foil",{gain:.8}),Xe(kn()+"mine",{prio:6}),St.shout("\u4FFA\u306E\u3060\u3002","",1200),Si(.9,()=>Xe("kid_cry",{prio:5})),Si(1.5,zh),st("#s-ask").classList.remove("on"),te="wait";break;case"give":rt.give++,rt.toku+=25,C.gave=1,bi(),Ut("foil",{gain:.6}),Xe("kid_thx",{prio:6}),Ut("chime",{gain:.5}),Si(1.1,zh),st("#s-ask").classList.remove("on"),te="wait",C.say.unshift(["\u5FB3\u304C \u305F\u307E\u3063\u305F",`+25\uFF08\u3044\u307E ${rt.toku}\uFF09`]);break;case"watch":Ld(0);break;case"wear":St.wear(),on("wear"),Tr(),i_(),zn("menu");break;case"put":rt.on=e.k,bi(),Tr(),Ut("cloth",{gain:.7}),St.wear();break;case"body":rt.body=+e.b,bi(),Tr(),Ut("cloth",{gain:.6}),St.wear();break;case"oshi":St.oshi(),on("oshi"),Bh(Ar()),zn("menu");break;case"pick":{if(rt.oshi=+e.k,bi(),Ut("chime",{gain:.6}),Xe(ti[rt.oshi][0]+"_drop",{prio:5,hall:.2}),St.title(),St.oshi(!!Ea),Bh(rt.oshi),Ea){let i=Ea;Ea=null,setTimeout(i,700)}break}case"oback":Ta();break;case"col":St.col(),on("col"),zn("menu");break;case"rec":St.rec(),on("rec"),zn("menu");break;case"share":t_();break;case"shclose":st("#sharev").classList.remove("on");break;case"shgo":e_();break;case"settings":te!=="credits"&&(Qc=te),St.settings(),on("settings");break;case"sback":Qc==="pause"?on("pause"):Ta();break;case"credits":st("#cr").innerHTML=bd,on("credits");break;case"reduce":rt.set.reduce=!rt.set.reduce,bi(),Er(),St.settings();break;case"haptic":rt.set.haptic=!rt.set.haptic,bi(),St.settings(),ls(20);break;case"q":rt.set.q=e.q==="auto"?"auto":+e.q,bi(),Er(),St.settings();break;case"tut":rt.tut=0,bi(),It.ctx&&It.ctx.resume(),cs("chika");break;case"wipe":t.dataset.sure?pd():(t.dataset.sure=1,t.textContent="\u3082\u3046\u4E00\u5EA6\u304A\u3059\u3068 \u6D88\u3048\u307E\u3059",setTimeout(()=>{delete t.dataset.sure,t.textContent="\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3059"},3e3));break}}var Ea=null,Bh=n=>{Q.oc=n,Q.snap=1};for(let n of["music","sfx","voice"])st("#v-"+n).addEventListener("input",t=>{rt.set[n]=+t.target.value,Er(),bi()});document.addEventListener("visibilitychange",()=>{document.hidden&&te==="play"&&Ca("pause")});var jc=[],kh=0;function Nd(n){requestAnimationFrame(Nd),Aa||(Aa=n);let t=Math.min(.1,(n-Aa)/1e3);if(Aa=n,!Q?.show||document.hidden||(Sd+=t,tl++,te==="pause"||te==="settings"&&Qc==="pause"||te==="credits"&&Qc==="pause"))return;let e,i;if(C&&["play","ask","result","wait"].includes(te)){if(e=te==="play"?Xx(t):(C.ck+=t*1.6,C.ck),!C)return;i=C.sim,te!=="play"&&(i.step(Math.min(.03,t),Math.max(C.song.out+12,0)),i.ev.length=0,Q.show.look=null,Q.spotMe=0,It.loop("crowd",te==="result"?.12:.3,1))}else if(Se)e=Kx(t),i=Se?.sim;else if(e=jx(t),i=ve?.sim,Q.crowd&&(Q.crowd.group.visible=te!=="wear"),te==="oshi"){let s=innerWidth/innerHeight>.8,r=Q.ven.v.SH;Q.cut={x:0,y:r+1.42,z:1+(s?4:3.5),tx:s?1:0,ty:r+(s?1:.52),tz:1,fov:38},Q.snap=1}if(i&&!(["map","col","rec","settings","credits"].includes(te)&&tl%3)&&(Q.idle=C?.ph==="call"?Mn.clap.f(performance.now()-(Q.clapT||0)<160?.15:.6):null,Q.drawSim(i,e,t),Q.frame(e,Sd+30,t,te==="oshi"?{pick:Q.oc??0}:{}),C?.snap&&--C.snap===0&&(Vh=Qx()),te==="play"&&rt.set.q==="auto"&&!Ui.has("q")&&(jc.push(t),jc.length>90))){let s=[...jc].sort((r,a)=>r-a)[45];jc=[],s>1/26?++kh>1&&(rt.autoQ??1)>0&&(rt.autoQ=0,rt.autoDay=new Date().toDateString(),bi(),kh=0,C.ph!=="song"&&Er(),C.wantQ=1):kh=0}}(async()=>{let n=st("#load i"),t=s=>{n.style.transform=`scaleX(${s})`};t(.05);try{Q=new $c(st("#c"))}catch{st("#g-t").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F WebGL2 \u304C\u4F7F\u3048\u306A\u3044\u3088\u3046\u3067\u3059";return}window.addEventListener("unhandledrejection",()=>{}),await Promise.all(["24px Mk","24px Dot","24px Zen","24px Dela"].map(s=>document.fonts.load(s,"\u9280\u30C6").catch(()=>{}))),t(.15);let[e]=await Promise.all([fetch("audio/meta.json").then(s=>s.json()).catch(()=>({})),Q.load("./")]);Ed&&Ui.has("part")&&await cd(Q,"./",ti),Ad=e.songs||{},It.meta=e,t(.6),await Q.brand("./"),Er(),Rd(),Dd(),Q.onStage=(s,r)=>{te==="play"&&kx(s,r)},t(.85),Q.drawSim(ve.sim,ve.ck,.016),Q.frame(ve.ck,30,.016),requestAnimationFrame(Nd),st("#s-gate").classList.add("rdy"),st("#g-t").textContent="\u753B\u9762\u3092\u30BF\u30C3\u30D7\u3057\u3066 \u5165\u5834",Sa(st("#s-gate")),document.body.dataset.ready=1;let i=()=>{te==="gate"&&(It.init(),te="title",St.title(),St.screen("title"),Ut("ui"),Ui.get("go")==="daily"&&rt.oshi>=0&&(St.day(Sr()),on("day")),It.load().then(()=>{Er(),zn("title"),It.loadLive(He[br(rt)].s).catch(()=>{}),It.loadLive("enc").catch(()=>{})}).catch(s=>console.warn("audio",s)))};st("#s-gate").addEventListener("pointerup",i),addEventListener("keydown",i,{once:!0}),Ui.has("auto")&&i(),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})})();Ed&&(window.__g={get G(){return C},get v(){return Q},get st(){return te},A:It,save:rt,start:cs,act:Ca,Bot:Ls,get W(){return Se},get demo(){return ve},finish:qh,encore:Pd,SG:Pa,U:de,call:Cd});
