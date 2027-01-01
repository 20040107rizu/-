var Zh=[3,2.6,2.25,1.9,1.6,1.6],Nd=[1.35,2,3],ec=20.5,Ud=i=>i.sort((t,e)=>t-e)[i.length>>1],ya=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=Zh.map((o,l)=>({pr:Math.min(e,o),low:l===Zh.length-1})).filter((o,l,h)=>o.low||!l||o.pr!==h[l-1].pr);let n=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),n(...o)),r.resize=(o,l)=>{let h=r.samples;h>2&&o>innerWidth*2.45&&(r.samples=2),s(o,l),r.samples=h};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||ec,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=ec,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,Nd[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let n=Ud(this.f);this.f=[],this.judge(n,t)}judge(t,e){let n=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===n){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===ec&&this.from)this.goal=t*1.15,this.good=n;else return this.settle(n,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(n)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Su=0,Pc=1,wu=2;var Hr=1,Tu=2,Ys=3,ci=0,rn=1,He=2,ds=0,$s=1,Lc=2,Dc=3,Nc=4,Co=5;var ps=100,Eu=101,Au=102,Ru=103,Cu=104,Iu=200,Io=201,Pu=202,Lu=203,Uc=204,Gr=205,Du=206,Nu=207,Uu=208,Fu=209,Ou=210,zu=211,Bu=212,ku=213,Hu=214,Ka=0,Ja=1,ja=2,ks=3,Qa=4,to=5,eo=6,no=7,Fc=0,Gu=1,Vu=2,Nn=0,Oc=1,zc=2,Bc=3,kc=4,Hc=5,Gc=6,Vc=7;var Wc=300,Ci=301,Wi=302,Vr=303,Wr=304,io=1e3,ii=1001,so=1002,ze=1003,Po=1004;var qc=1005;var Be=1006,Wu=1007;var hi=1008;var En=1009,Xc=1010,Yc=1011,Zs=1012,Lo=1013,An=1014,Rn=1015,mn=1016,Do=1017,No=1018,ms=1020,$c=35902,Zc=35899,Kc=1021,Jc=1022,Zn=1023,ri=1026,ui=1027,Uo=1028,Fo=1029,qi=1030,Oo=1031;var zo=1033,qr=33776,Xr=33777,Yr=33778,$r=33779,Bo=35840,ko=35841,Ho=35842,Go=35843,Vo=36196,Wo=37492,qo=37496,Xo=37488,Yo=37489,Zr=37490,$o=37491,Zo=37808,Ko=37809,Jo=37810,jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,Kr=36285,pl=36286;var wr=2300,ro=2301,Ya=2302,Tc=2303,Ec=2400,Ac=2401,Rc=2402;var qu=3200;var jc=0,Xu=1,yn="",fn="srgb",cs="srgb-linear",Tr="linear",ye="srgb";var $a=7680;var Yu=519,$u=512,Zu=513,Ku=514,Jr=515,Ju=516,ju=517,Qc=518,th=519,Qu=35044,jr=35048;var eh="300 es",Dn=2e3,Er=2001;function Fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Od.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=Hs("canvas");return i.style.display="block",i}var Kh={},Gs=null;function nh(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=ef(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=ef(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Xt(...i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[Ka]:Ka,[ja]:eo,[Qa]:Qa,[ks]:to,[Ja]:Ja,[eo]:ja,[no]:no,[to]:ks},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,ao=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Bd(i,t){return(i%t+t)%t}function ic(i,t,e){return(1-e)*i+e*t}function ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var $t=lh,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],c=r[a+0],m=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==c||h!==m||u!==d){let p=l*c+h*m+u*d+f*x;p<0&&(c=-c,m=-m,d=-d,x=-x,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+c*o,h=h*g+m*o,u=u*g+d*o,f=f*g+x*o}else{l=l*g+c*o,h=h*g+m*o,u=u*g+d*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=v,h*=v,u*=v,f*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],c=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+u*f+l*m-h*c,t[e+1]=l*d+u*c+h*f-o*m,t[e+2]=h*d+u*m+o*c-l*f,t[e+3]=u*d-o*f-l*c-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),c=l(n/2),m=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=c*u*f+h*m*d,this._y=h*m*f-c*u*d,this._z=h*u*d+c*m*f,this._w=h*u*f-c*m*d;break;case"YXZ":this._x=c*u*f+h*m*d,this._y=h*m*f-c*u*d,this._z=h*u*d-c*m*f,this._w=h*u*f+c*m*d;break;case"ZXY":this._x=c*u*f-h*m*d,this._y=h*m*f+c*u*d,this._z=h*u*d+c*m*f,this._w=h*u*f-c*m*d;break;case"ZYX":this._x=c*u*f-h*m*d,this._y=h*m*f+c*u*d,this._z=h*u*d-c*m*f,this._w=h*u*f+c*m*d;break;case"YZX":this._x=c*u*f+h*m*d,this._y=h*m*f+c*u*d,this._z=h*u*d-c*m*f,this._w=h*u*f-c*m*d;break;case"XZY":this._x=c*u*f-h*m*d,this._y=h*m*f-c*u*d,this._z=h*u*d+c*m*f,this._w=h*u*f+c*m*d;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],c=n+o+f;if(c>0){let m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ch=class ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ch.prototype.isVector3=!0;var q=ch,sc=new q,Jh=new tn,hh=class hh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],c=n[2],m=n[5],d=n[8],x=s[0],p=s[3],g=s[6],v=s[1],M=s[4],y=s[7],S=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*p+o*M+l*b,r[6]=a*g+o*y+l*_,r[1]=h*x+u*v+f*S,r[4]=h*p+u*M+f*b,r[7]=h*g+u*y+f*_,r[2]=c*x+m*v+d*S,r[5]=c*p+m*M+d*b,r[8]=c*g+m*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,c=o*l-u*r,m=h*r-a*l,d=e*f+n*c+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*h-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=c*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var Kt=hh,rc=new Kt,jh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var me=Gd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Hs("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vd=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Wd=0,oc=new q,pn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=Be,a=hi,o=Zn,l=En,h=i.DEFAULT_ANISOTROPY,u=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Qr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Wc;pn.DEFAULT_ANISOTROPY=1;var uh=class uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],c=l[1],m=l[5],d=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-c)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(h+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,y=(m+1)/2,S=(g+1)/2,b=(u+c)/4,_=(f+x)/4,w=(d+p)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(c-u)*(c-u));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(f-x)/v,this.z=(c-u)/v,this.w=Math.acos((h+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uh.prototype.isVector4=!0;var ae=uh,lo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,n,s,r,a,o,l,h,u,f,c,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,f,c,m,d,x,p)}set(t,e,n,s,r,a,o,l,h,u,f,c,m,d,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=f,g[14]=c,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=a*u,m=a*f,d=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=m+d*h,e[5]=c-x*h,e[9]=-o*l,e[2]=x-c*h,e[6]=d+m*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,m=l*f,d=h*u,x=h*f;e[0]=c+x*o,e[4]=d*o-m,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-d,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,m=l*f,d=h*u,x=h*f;e[0]=c-x*o,e[4]=-a*f,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*u,e[9]=x-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,m=a*f,d=o*u,x=o*f;e[0]=l*u,e[4]=d*h-m,e[8]=c*h+x,e[1]=l*f,e[5]=x*h+c,e[9]=m*h-d,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,m=a*h,d=o*l,x=o*h;e[0]=l*u,e[4]=x-c*f,e[8]=d*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*f+d,e[10]=c-x*f}else if(t.order==="XZY"){let c=a*l,m=a*h,d=o*l,x=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=c*f+x,e[5]=a*u,e[9]=m*f-d,e[2]=d*f-m,e[6]=o*u,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Xd)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ui.crossVectors(n,Sn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ui.crossVectors(n,Sn)),Ui.normalize(),Ma.crossVectors(Sn,Ui),s[0]=Ui.x,s[4]=Ma.x,s[8]=Sn.x,s[1]=Ui.y,s[5]=Ma.y,s[9]=Sn.y,s[2]=Ui.z,s[6]=Ma.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],c=n[9],m=n[13],d=n[2],x=n[6],p=n[10],g=n[14],v=n[3],M=n[7],y=n[11],S=n[15],b=s[0],_=s[4],w=s[8],I=s[12],R=s[1],C=s[5],L=s[9],P=s[13],N=s[2],O=s[6],B=s[10],k=s[14],$=s[3],X=s[7],J=s[11],ut=s[15];return r[0]=a*b+o*R+l*N+h*$,r[4]=a*_+o*C+l*O+h*X,r[8]=a*w+o*L+l*B+h*J,r[12]=a*I+o*P+l*k+h*ut,r[1]=u*b+f*R+c*N+m*$,r[5]=u*_+f*C+c*O+m*X,r[9]=u*w+f*L+c*B+m*J,r[13]=u*I+f*P+c*k+m*ut,r[2]=d*b+x*R+p*N+g*$,r[6]=d*_+x*C+p*O+g*X,r[10]=d*w+x*L+p*B+g*J,r[14]=d*I+x*P+p*k+g*ut,r[3]=v*b+M*R+y*N+S*$,r[7]=v*_+M*C+y*O+S*X,r[11]=v*w+M*L+y*B+S*J,r[15]=v*I+M*P+y*k+S*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],c=t[10],m=t[14],d=t[3],x=t[7],p=t[11],g=t[15],v=l*m-h*c,M=o*m-h*f,y=o*c-l*f,S=a*m-h*u,b=a*c-l*u,_=a*f-o*u;return e*(x*v-p*M+g*y)-n*(d*v-p*S+g*b)+s*(d*M-x*S+g*_)-r*(d*y-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],c=t[10],m=t[11],d=t[12],x=t[13],p=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*h-r*a,S=n*l-s*o,b=n*h-r*o,_=s*h-r*l,w=u*x-f*d,I=u*p-c*d,R=u*g-m*d,C=f*p-c*x,L=f*g-m*x,P=c*g-m*p,N=v*P-M*L+y*C+S*R-b*I+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*P-l*L+h*C)*O,t[1]=(s*L-n*P-r*C)*O,t[2]=(x*_-p*b+g*S)*O,t[3]=(c*b-f*_-m*S)*O,t[4]=(l*R-a*P-h*I)*O,t[5]=(e*P-s*R+r*I)*O,t[6]=(p*y-d*_-g*M)*O,t[7]=(u*_-c*y+m*M)*O,t[8]=(a*L-o*R+h*w)*O,t[9]=(n*R-e*L-r*w)*O,t[10]=(d*b-x*y+g*v)*O,t[11]=(f*y-u*b-m*v)*O,t[12]=(o*I-a*C-l*w)*O,t[13]=(e*C-n*I+s*w)*O,t[14]=(x*M-d*S-p*v)*O,t[15]=(u*S-f*M+c*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,c=r*h,m=r*u,d=r*f,x=a*u,p=a*f,g=o*f,v=l*h,M=l*u,y=l*f,S=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(m+y)*S,s[2]=(d-M)*S,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(c+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(d+M)*_,s[9]=(p-v)*_,s[10]=(1-(c+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let h=1/a,u=1/o,f=1/l;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Dn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-s),c=(e+t)/(e-t),m=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===Dn)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Er)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn,l=!1){let h=this.elements,u=2/(e-t),f=2/(n-s),c=-(e+t)/(e-t),m=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===Dn)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Er)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=f,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ro.prototype.isMatrix4=!0;var fe=Ro,Ts=new q,Hn=new fe,qd=new q(0,0,0),Xd=new q(1,1,1),Ui=new q,Ma=new q,Sn=new q,tu=new fe,eu=new tn,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],c=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,nu=new q,Es=new tn,vi=new fe,ba=new q,vr=new q,$d=new q,Zd=new tn,iu=new q(1,0,0),su=new q(0,1,0),ru=new q(0,0,1),au={type:"added"},Kd={type:"removed"},As={type:"childadded",child:null},lc={type:"childremoved",child:null},cc=!0,hc=!0,oi=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new _n,n=new tn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Kt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=cc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(vr,ba,this.up):vi.lookAt(ba,vr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(vi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),As.child=t,this.dispatchEvent(As),As.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kd),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),c=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=t}};oi.DEFAULT_UP=new q(0,1,0);var Xn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(h,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=u.position.distanceTo(f.position),m=.02,d=.005;h.inputState.pinching&&c>m+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=m-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Bd(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return me.workingToColorSpace(un.copy(this),t),Math.round(ge(un.r*255,0,255))*65536+Math.round(ge(un.g*255,0,255))*256+Math.round(ge(un.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=fn){me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(ss),Gn.s===0&&(Gn.h=ss.h),ss.s===0&&(ss.h=Gn.h);let n=ic(Gn.h,ss.h,e),s=ic(Gn.s,ss.s,e),r=ic(Gn.l,ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Qt;Qt.NAMES=rf;var wi=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new q,_i=new q,fc=new q,yi=new q,Rs=new q,Cs=new q,ou=new q,dc=new q,pc=new q,mc=new q,gc=new ae,xc=new ae,vc=new ae,Cr=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),_i.subVectors(n,e),fc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(_i),l=Vn.dot(fc),h=_i.dot(_i),u=_i.dot(fc),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,m=(h*l-o*u)*c,d=(a*u-o*l)*c;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return gc.setScalar(0),xc.setScalar(0),vc.setScalar(0),gc.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),_i.subVectors(t,e),Vn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Vn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),dc.subVectors(t,n);let l=Rs.dot(dc),h=Cs.dot(dc);if(l<=0&&h<=0)return e.copy(n);pc.subVectors(t,s);let u=Rs.dot(pc),f=Cs.dot(pc);if(u>=0&&f<=u)return e.copy(s);let c=l*f-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Rs,a);mc.subVectors(t,r);let m=Rs.dot(mc),d=Cs.dot(mc);if(d>=0&&m<=d)return e.copy(r);let x=m*h-l*d;if(x<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(n).addScaledVector(Cs,o);let p=u*d-m*f;if(p<=0&&f-u>=0&&m-d>=0)return ou.subVectors(r,s),o=(f-u)/(f-u+(m-d)),e.copy(s).addScaledVector(ou,o);let g=1/(p+x+c);return a=x*g,o=c*g,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),wa.subVectors(this.max,_r),Is.subVectors(t.a,_r),Ps.subVectors(t.b,_r),Ls.subVectors(t.c,_r),!_c(jd,Is,Ps,Ls,wa)))return!1;Fi.subVectors(Ps,Is),Oi.subVectors(Ls,Ps),rs.subVectors(Is,Ls);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return _c(e,Is,Ps,Ls,wa)?(Ta.crossVectors(Fi,Oi),e=[Ta.x,Ta.y,Ta.z],_c(e,Is,Ps,Ls,wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new q,new q,new q,new q,new q,new q,new q,new q],Wn=new q,Sa=new li,Is=new q,Ps=new q,Ls=new q,Fi=new q,Oi=new q,rs=new q,_r=new q,wa=new q,Ta=new q,as=new q,jd=[1,0,0,0,1,0,0,0,1];function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),h=e.dot(as),u=n.dot(as);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var qe=new q,Ea=new $t,Qd=0,De=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.array)}};var Ir=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=new li,yr=new q,yc=new q,Bi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(yc)),this.expandByPoint(yr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ep=0,Ln=new fe,Mc=new oi,Ds=new q,wn=new li,Mr=new li,ei=new q,Aa=new q,Ra=new q,Xe=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,wn.min),Ra.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(wn.min,Mr.min),Ra.addVectors(wn.max,Mr.max),wn.expandByPoint(Aa),wn.expandByPoint(Ra)):(wn.expandByPoint(Mr.min),wn.expandByPoint(Mr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ei.fromBufferAttribute(o,h),l&&(Ds.fromBufferAttribute(t,h),ei.add(Ds)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new q,l[I]=new q;let u=new q,f=new q,c=new q,m=new $t,d=new $t,x=new $t,p=new q,g=new q;function v(I,R,C){h[I]=h[R]=h[C]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),c.fromBufferAttribute(n,C),m.fromBufferAttribute(r,I),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),f.sub(u),c.sub(u),d.sub(m),x.sub(m);let L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(c,-d.y).multiplyScalar(L),g.copy(c).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(L),o[I].add(p),o[R].add(p),o[C].add(p),l[I].add(g),l[R].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let C=M[I],L=C.start,P=C.count;for(let N=L,O=Math.min(t.count,L+P);N<O;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new q,S=new q,b=new q,_=new q;function w(I){b.fromBufferAttribute(s,I),_.copy(b);let R=o[I];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),S.crossVectors(_,R);let L=S.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,R=n.count;I<R;++I)h[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,m=n.count;c<m;c++)n.setXYZ(c,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,h=new q,u=new q,f=new q;if(t)for(let c=0,m=t.count;c<m;c+=3){let d=t.getX(c+0),x=t.getX(c+1),p=t.getX(c+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),o.add(u),l.add(u),h.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,m=e.count;c<m;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,c=new h.constructor(l.length*u),m=0,d=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let g=0;g<u;g++)c[d++]=h[m++]}return new De(c,u,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let c=h[u],m=t(c,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,c=h.length;f<c;f++){let m=h[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let c=0,m=f.length;c<m;c++)u.push(f[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bc=new q,np=new q,ip=new Kt,qn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,hs=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=$s,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Gr,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new q,Sc=new q,Ca=new q,Ia=new q,ho=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sc.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ca),o=Ia.dot(this.direction),l=-Ia.dot(Ca),h=Ia.lengthSq(),u=Math.abs(1-a*a),f,c,m,d;if(u>0)if(f=a*l-o,c=a*o-l,d=r*u,f>=0)if(c>=-d)if(c<=d){let x=1/u;f*=x,c*=x,m=f*(f+a*c+2*o)+c*(a*f+c+2*l)+h}else c=r,f=Math.max(0,-(a*c+o)),m=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(a*c+o)),m=-f*f+c*(c+2*l)+h;else c<=-d?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+c*(c+2*l)+h):c<=d?(f=0,c=Math.min(Math.max(-r,-l),r),m=c*(c+2*l)+h):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+c*(c+2*l)+h);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),m=-f*f+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sc).addScaledVector(Ca,c),m}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(o=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,f=t.x-a.x,c=t.y-a.y,m=t.z-a.z,d=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),S=Math.abs(h),b=Math.abs(u),_,w,I,R,C,L,P,N,O,B,k,$;if(y>=S&&y>=b?(I=l,L=f,O=d,$=g,l>=0?(_=h,w=u,R=c,C=m,P=x,N=p,B=v,k=M):(_=u,w=h,R=m,C=c,P=p,N=x,B=M,k=v)):S>=b?(I=h,L=c,O=x,$=v,h>=0?(_=u,w=l,R=m,C=f,P=p,N=d,B=M,k=g):(_=l,w=u,R=f,C=m,P=d,N=p,B=g,k=M)):(I=u,L=m,O=p,$=M,u>=0?(_=l,w=h,R=f,C=c,P=d,N=x,B=g,k=v):(_=h,w=l,R=c,C=f,P=x,N=d,B=v,k=g)),I===0)return null;let X=_/I,J=w/I,ut=1/I,pt=R-X*L,kt=C-J*L,Z=P-X*O,bt=N-J*O,it=B-X*$,rt=k-J*$,j=it*bt-rt*Z,F=pt*rt-kt*it,st=Z*kt-bt*pt;if(s){if(j<0||F<0||st<0)return null}else if((j<0||F<0||st<0)&&(j>0||F>0||st>0))return null;let H=j+F+st;if(H===0)return null;let Q=ut*(j*L+F*O+st*$);return(H>0?Q<0:Q>0)?null:this.at(Q/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uo=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new fe,os=new ho,Pa=new Bi,cu=new q,La=new q,Da=new q,Na=new q,hu=new q,uu=new q,fu=new q,Ua=new $t,Fa=new $t,Oa=new $t,wc=new ae,za=new ae,du=new q,Ba=new q,Te=class extends oi{constructor(t=new Xe,e=new uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){za.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=l[h];f!==0&&(wc.fromBufferAttribute(a[h],e),o?za.addScaledVector(wc,f):za.addScaledVector(wc.sub(n),f))}n.add(za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Pa.containsPoint(os.origin)===!1&&(os.intersectSphere(Pa,cu)===null||os.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),os.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let p=c[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=M;y<S;y+=3){let b=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);s=ka(this,g,t,n,h,u,f,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=ka(this,a,t,n,h,u,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let p=c[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=M;y<S;y+=3){let b=y,_=y+1,w=y+2;s=ka(this,g,t,n,h,u,f,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=p,M=p+1,y=p+2;s=ka(this,a,t,n,h,u,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rp(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ba);return h<e.near||h>e.far?null:{distance:h,point:Ba.clone(),object:i}}function ka(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,La),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",h,Na);let u=rp(i,t,e,n,La,Da,Na,du);if(u){let f=new q;Cr.getBarycoord(du,La,Da,Na,f),s&&(i.getVertexAttribute("uv",o,Ua),i.getVertexAttribute("uv",l,Fa),i.getVertexAttribute("uv",h,Oa),u.uv=new $t().addScaledVector(Ua,f.x).addScaledVector(Fa,f.y).addScaledVector(Oa,f.z)),r&&(i.getVertexAttribute("uv1",o,Ua),i.getVertexAttribute("uv1",l,Fa),i.getVertexAttribute("uv1",h,Oa),u.uv1=new $t().addScaledVector(Ua,f.x).addScaledVector(Fa,f.y).addScaledVector(Oa,f.z)),a&&(i.getVertexAttribute("normal",o,hu),i.getVertexAttribute("normal",l,uu),i.getVertexAttribute("normal",h,fu),u.normal=new q().addScaledVector(hu,f.x).addScaledVector(uu,f.y).addScaledVector(fu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new q,materialIndex:0};Cr.getNormal(La,Da,Na,c.normal),u.face=c,u.barycoord=f}return u}var Lr=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=ze,u=ze,f,c){super(null,a,o,l,h,u,s,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new fe,pu=new fe,Ha=[],mu=new li,ap=new fe,br=new Te,Sr=new Bi,Ei=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),mu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Sr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),pu.multiplyMatrices(n,Ns),br.matrixWorld=pu,br.raycast(t,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Uo,Rn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Bi,op=new $t(.5,.5),Ga=new q,us=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],c=r[6],m=r[7],d=r[8],x=r[9],p=r[10],g=r[11],v=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(h-a,m-u,g-d,S-v).normalize(),s[1].setComponents(h+a,m+u,g+d,S+v).normalize(),s[2].setComponents(h+o,m+f,g+x,S+M).normalize(),s[3].setComponents(h-o,m-f,g-x,S-M).normalize(),n)s[4].setComponents(l,c,p,y).normalize(),s[5].setComponents(h-l,m-c,g-p,S-y).normalize();else if(s[4].setComponents(h-l,m-c,g-p,S-y).normalize(),e===Dn)s[5].setComponents(h+l,m+c,g+p,S+y).normalize();else if(e===Er)s[5].setComponents(l,c,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=op.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new fe,fo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends pn{constructor(t=[],e=Ci,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ki=class extends pn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends pn{constructor(t,e,n=An,s,r,a,o=ze,l=ze,h,u=ri,f=1){if(u!==ri&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends Yn{constructor(t,e=An,n=Ci,s,r,a=ze,o=ze,l,h=ri){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],c=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function d(x,p,g,v,M,y,S,b,_,w,I){let R=y/_,C=S/w,L=y/2,P=S/2,N=b/2,O=_+1,B=w+1,k=0,$=0,X=new q;for(let J=0;J<B;J++){let ut=J*C-P;for(let pt=0;pt<O;pt++){let kt=pt*R-L;X[x]=kt*v,X[p]=ut*M,X[g]=N,h.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=b>0?1:-1,u.push(X.x,X.y,X.z),f.push(pt/_),f.push(1-J/w),k+=1}}for(let J=0;J<w;J++)for(let ut=0;ut<_;ut++){let pt=c+ut+O*J,kt=c+ut+O*(J+1),Z=c+(ut+1)+O*(J+1),bt=c+(ut+1)+O*J;l.push(pt,kt,bt),l.push(kt,Z,bt),$+=6}o.addGroup(m,$,I),m+=$,c+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],c=[],m=[],d=0,x=[],p=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(m,2));function v(){let y=new q,S=new q,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,C=R*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,N=P*l+o,O=Math.sin(N),B=Math.cos(N);S.x=C*O,S.y=-R*n+p,S.z=C*B,f.push(S.x,S.y,S.z),y.set(O,_,B).normalize(),c.push(y.x,y.y,y.z),m.push(P,1-R),I.push(d++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=x[I][w],C=x[I+1][w],L=x[I+1][w+1],P=x[I][w+1];(t>0||I!==0)&&(u.push(R,C,P),b+=3),(e>0||I!==r-1)&&(u.push(C,L,P),b+=3)}h.addGroup(g,b,0),g+=b}function M(y){let S=d,b=new $t,_=new q,w=0,I=y===!0?t:e,R=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*R,0),c.push(0,R,0),m.push(.5,.5),d++;let C=d;for(let L=0;L<=s;L++){let N=L/s*l+o,O=Math.cos(N),B=Math.sin(N);_.x=I*B,_.y=p*R,_.z=I*O,f.push(_.x,_.y,_.z),c.push(0,R,0),b.x=O*.5+.5,b.y=B*.5*R+.5,m.push(b.x,b.y),d++}for(let L=0;L<s;L++){let P=S+L,N=C+L;y===!0?u.push(N,N+1,P):u.push(N+1,N,P),w+=3}h.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=t/o,c=e/l,m=[],d=[],x=[],p=[];for(let g=0;g<u;g++){let v=g*c-a;for(let M=0;M<h;M++){let y=M*f-r;d.push(y,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+h*g,y=v+h*(g+1),S=v+1+h*(g+1),b=v+1+h*g;m.push(M,y,b),m.push(y,S,b)}this.setIndex(m),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Or=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new q,c=new q,m=[],d=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;f.x=-b*Math.cos(R),f.y=S,f.z=b*Math.sin(R),d.push(f.x,f.y,f.z),c.copy(f).normalize(),x.push(c.x,c.y,c.z),p.push(I+_,1-M),v.push(h++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=u[g][v+1],y=u[g][v],S=u[g+1][v],b=u[g+1][v+1];(g!==0||a>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,S,b)}this.setIndex(m),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var af={clone:gs,merge:gn},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mo=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,o=2*e-n;break;case Rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*n-e;break;case Rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,g=-c*p+2*c*x-c*d,v=(1+c)*p+(-1.5-2*c)*x+(-.5+c)*d+1,M=(-1-m)*p+(1.5+m)*x+.5*d,y=m*p-m*x;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+v*a[h+S]+M*a[l+S]+y*a[f+S];return r}},vo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),f=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*f+a[l+c]*u;return r}},_o=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==o;++p)r[p]=a[h+p]*x+a[l+p]*d;return r}let c=o*2,m=t-1;for(let d=0;d!==o;++d){let x=a[h+d],p=a[l+d],g=m*c+d*2,v=f[g],M=f[g+1],y=t*c+d*2,S=u[y],b=u[y+1],_=fp(n,e,v,S,s);r[d]=of(_,x,M,b,p)}return r}};function of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function up(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=up(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Va(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Va(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Va(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Vt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,c=f-n,m=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[c+d]||x!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,c=a*n;for(let m=0;m!==n;++m)e[c+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ro;var Gi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="color";var bo=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="number";var So=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)tn.slerpFlat(r,0,a,h-o,a,h,l);return r}},zr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(yu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var To=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=h.length;f<c;f+=2){let m=h[f],d=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new To,Xs=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=new WeakMap,Eo=class extends Xs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Fs.get(a);f===void 0&&(f=[],Fs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Hs("img");function l(){u(),e&&e(this);let f=Fs.get(this)||[];for(let c=0;c<f.length;c++){let m=f[c];m.onLoad&&m.onLoad(this)}Fs.delete(this),r.manager.itemEnd(t)}function h(f){u(),s&&s(f),Za.remove(`image:${t}`);let c=Fs.get(this)||[];for(let m=0;m<c.length;m++){let d=c[m];d.onError&&d.onError(f)}Fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Br=class extends Xs{constructor(t){super(t)}load(t,e,n,s){let r=new pn,a=new Eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Wa=new q,qa=new tn,ni=new q,kr=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new q,Mu=new $t,bu=new $t,dn=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ai=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fs=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Os=-90,zs=1,Ri=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Os,zs,t,e);s.layers=this.layers,this.add(s);let r=new dn(Os,zs,t,e);r.layers=this.layers,this.add(r);let a=new dn(Os,zs,t,e);a.layers=this.layers,this.add(a);let o=new dn(Os,zs,t,e);o.layers=this.layers,this.add(o);let l=new dn(Os,zs,t,e);l.layers=this.layers,this.add(l);let h=new dn(Os,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,c,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ao=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",dp=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",pp="[^"+rh.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",ah),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),_p=new RegExp("^"+mp+gp+xp+vp+"$"),yp=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(n)||Xa.includes(e.objectIndex)||Xa.includes(s)||Xa.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Cc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var fh=class fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fh.prototype.isMatrix2=!0;var Ic=fh;function oh(i,t,e,n){let s=Mp(n);switch(e){case Kc:return i*t;case Uo:return i*t/s.components*s.byteLength;case Fo:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case qr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(i){switch(i){case En:case Xc:return{byteLength:1,components:1};case Zs:case Yc:case mn:return{byteLength:2,components:1};case Do:case No:return{byteLength:2,components:4};case An:case Lo:case Rn:return{byteLength:4,components:1};case $c:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function If(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sp(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,c=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,u){let f=h.array,c=h.updateRanges;if(i.bindBuffer(u,l),c.length===0)i.bufferSubData(u,0,f);else{c.sort(s);let m=0;for(let d=1;d<c.length;d++){let x=c[m],p=c[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,c[m]=p)}c.length=m+1;for(let d=0,x=c.length;d<x;d++){let p=c[d];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ANISOTROPY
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,K0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:wp,alphahash_pars_fragment:Tp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Ip,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:zp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:qp,color_vertex:Xp,common:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:Sm,lights_fragment_end:wm,lightprobes_pars_fragment:Tm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Im,map_pars_fragment:Pm,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:Om,morphnormal_vertex:zm,morphtarget_pars_vertex:Bm,morphtarget_vertex:km,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:qm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Km,opaque_fragment:Jm,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:v0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:b0,background_vert:S0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:E0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:I0,distance_vert:P0,distance_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:z0,meshlambert_vert:B0,meshlambert_frag:k0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:$0,meshtoon_vert:Z0,meshtoon_frag:K0,points_vert:J0,points_frag:j0,shadow_vert:Q0,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},xs=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ds});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=Be),new Ri(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ri(1,10,null),this._boxMesh=new Te(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new xs(i,{minFilter:hi,generateMipmaps:t,type:mn,colorSpace:cs,depthBuffer:e})}function Js(i,t,e){return new Ee({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:rn,blending:ds,depthTest:!1,depthWrite:!1})}function cf(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,uf=256,sg=512,mh=class{constructor(t){this._cubeMapGenerator=new vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ml(6/r),16),ig),o=Math.min(2*a,uf),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rg());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(f.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ml(s),uf),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rg(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},di={basic:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:gn([Ct.common,Ct.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:gn([Ct.lights,Ct.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};di.physical={uniforms:gn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var gl={r:0,b:0,g:0},ag=new fe,Pf=new Kt;Pf.set(-1,0,0,0,1,0,0,0,1);function og(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,h,u=null,f=0,c=null,m=new WeakMap,d=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ci||_===Wi||_===Vr||_===Wr)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,_=m.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;d===null&&(d=new mh(i)),_.renderTarget=d.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(S){let b=!1,_=x(S);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){let _=x(b);_&&_.isCubeTexture?(h===void 0&&(h=new Te(new qs(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:gs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Pf),h.material.toneMapped=me.getTransfer(_.colorSpace)!==ye,(u!==_||f!==_.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,c=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new $n(2,2),new Ee({name:"BackgroundMaterial",uniforms:gs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,c=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(gl,sh(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,b,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:g,addToRenderList:v,dispose:y}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(C,L,P,N,O){let B=!1,k=f(C,N,P,L);r!==k&&(r=k,h(r.object)),B=m(C,N,P,O),B&&d(C,N,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(C,L,P,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function h(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,L,P,N){let O=N.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let k=C.isInstancedMesh===!0?C.id:0,$=B[k];$===void 0&&($={},B[k]=$);let X=$[P.id];X===void 0&&(X={},$[P.id]=X);let J=X[O];return J===void 0&&(J=c(l()),X[O]=J),J}function c(C){let L=[],P=[],N=[];for(let O=0;O<e;O++)L[O]=0,P[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:N,object:C,attributes:{},index:null}}function m(C,L,P,N){let O=r.attributes,B=L.attributes,k=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let ut=O[X],pt=B[X];if(pt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor)),ut===void 0||ut.attribute!==pt||pt&&ut.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function d(C,L,P,N){let O={},B=L.attributes,k=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let ut=B[X];ut===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let pt={};pt.attribute=ut,ut&&ut.data&&(pt.data=ut.data),O[X]=pt,k++}r.attributes=O,r.attributesNum=k,r.index=N}function x(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function p(C){g(C,0)}function g(C,L){let P=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;P[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),O[C]!==L&&(i.vertexAttribDivisor(C,L),O[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,N=L.length;P<N;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function M(C,L,P,N,O,B,k){k===!0?i.vertexAttribIPointer(C,L,P,O,B):i.vertexAttribPointer(C,L,P,N,O,B)}function y(C,L,P,N){x();let O=N.attributes,B=P.getAttributes(),k=L.defaultAttributeValues;for(let $ in B){let X=B[$];if(X.location>=0){let J=O[$];if(J===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let ut=J.normalized,pt=J.itemSize,kt=t.get(J);if(kt===void 0)continue;let Z=kt.buffer,bt=kt.type,it=kt.bytesPerElement,rt=bt===i.INT||bt===i.UNSIGNED_INT||J.gpuType===Lo;if(J.isInterleavedBufferAttribute){let j=J.data,F=j.isInterleavedBuffer===!0?j.stride:j.itemSize,st=J.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)g(X.location+H,j.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let H=0;H<X.locationSize;H++)p(X.location+H);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let H=0;H<X.locationSize;H++)M(X.location+H,pt/X.locationSize,bt,ut,F*it,(st+pt/X.locationSize*H)*it,rt)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)g(X.location+j,J.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<X.locationSize;j++)p(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let j=0;j<X.locationSize;j++)M(X.location+j,pt/X.locationSize,bt,ut,pt*it,pt/X.locationSize*j*it,rt)}}else if(k!==void 0){let ut=k[$];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}v()}function S(){I();for(let C in n){let L=n[C];for(let P in L){let N=L[P];for(let O in N){let B=N[O];for(let k in B)u(B[k].object),delete B[k];delete N[O]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let N=L[P];for(let O in N){let B=N[O];for(let k in B)u(B[k].object),delete B[k];delete N[O]}}delete n[C.id]}function _(C){for(let L in n){let P=n[L];for(let N in P){let O=P[N];if(O[C.id]===void 0)continue;let B=O[C.id];for(let k in B)u(B[k].object),delete B[k];delete O[C.id]}}}function w(C){for(let L in n){let P=n[L],N=C.isInstancedMesh===!0?C.id:0,O=P[N];if(O!==void 0){for(let B in O){let k=O[B];for(let $ in k)u(k[$].object),delete k[$];delete O[B]}delete P[N],Object.keys(P).length===0&&delete n[L]}}}function I(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function cg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let m=0;m<u;m++)c+=h[m];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==En&&_!==Rn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Xt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let m=f.length!==0||c||n!==0||s;return s=c,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=u(f,c,0)},this.setState=function(f,c,m){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?u(null):h();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(d,c,M,m);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,c,m,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,d!==!0||p===null){let g=m+x*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==x;++M,y+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ff=256,fg=3,dg=20,Lf=256,Df=16,pg=3,mg=new q,gg=new Qt,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mg}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,c=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(gg));let p=new Ri(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=m,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,ml(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===Wi?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-fg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xg(),this._integrationMaterial=vg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Df);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_g());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xg(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lf}u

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
	`)}function vg(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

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
	`)}function _g(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,m=!1){return c==null?null:m?a(c):r(c)}function r(c){if(c&&c.isTexture){let m=c.mapping;if(m===Vr||m===Wr)if(t.has(c)){let d=t.get(c).texture;return o(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let x=new xs(d.height);return x.fromEquirectangularTexture(i,c),t.set(c,x),c.addEventListener("dispose",h),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let m=c.mapping,d=m===Vr||m===Wr,x=m===Ci||m===Wi;if(d||x){let p=e.get(c),g=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new yl(i)),p=d?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new yl(i)),p=d?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",u),p.texture):null}}}return c}function o(c,m){return m===Vr?c.mapping=Ci:m===Wr&&(c.mapping=Wi),c}function l(c){let m=0,d=6;for(let x=0;x<d;x++)c[x]!==void 0&&m++;return m===d}function h(c){let m=c.target;m.removeEventListener("dispose",h);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function u(c){let m=c.target;m.removeEventListener("dispose",u);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,M=p.count>=65535?Pr:Ir,y=new M(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,I=0;w<v;w+=3){let R=_[w+0],C=_[w+1],L=_[w+2];S[I++]=R,S[I++]=C,S[I++]=C,S[I++]=L,S[I++]=L,S[I++]=R}}else{g=p.version;for(let _=0,w=0;_<v;_+=3){let I=_+0,R=_+1,C=_+2;S[w++]=I,S[w++]=R,S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=I}}y.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function c(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:h,update:u,getWireframeAttribute:c,dispose:m}}function Sg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){i.drawElements(n,c,r,f*a),e.update(c,n,1)}function h(f,c,m){m!==0&&(i.drawElementsInstanced(n,c,r,f*a,m),e.update(c,n,m))}function u(f,c,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=c[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tg(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==f){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};c!==void 0&&c.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;m===!0&&(M=1),d===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*f),_=new Ar(b,y,S,f);_.type=Rn,_.needsUpdate=!0;let w=M*4;for(let R=0;R<f;R++){let C=p[R],L=g[R],P=v[R],N=y*S*4*R;for(let O=0;O<C.count;O++){let B=O*w;m===!0&&(s.fromBufferAttribute(C,O),b[N+B+0]=s.x,b[N+B+1]=s.y,b[N+B+2]=s.z,b[N+B+3]=0),d===!0&&(s.fromBufferAttribute(L,O),b[N+B+4]=s.x,b[N+B+5]=s.y,b[N+B+6]=s.z,b[N+B+7]=0),x===!0&&(s.fromBufferAttribute(P,O),b[N+B+8]=s.x,b[N+B+9]=s.y,b[N+B+10]=s.z,b[N+B+11]=P.itemSize===4?s.w:1)}}c={count:f,texture:_,size:new $t(y,S)},n.set(o,c),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Eg(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,c=t.get(h,f);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Ag={[Oc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function Rg(i,t,e,n,s,r){let a=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new Xe;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let f=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Te(u,f),m=new Ai(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,v=null,M=[],y=!1,S=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=a.width,w=a.height;M.length>0&&o===null&&(o=new Ve(_,w,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(_,w,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new Yn(_,w),r===!0&&(h.format=ui,h.type=ms)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(_,w),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(b,_){if(p||b.toneMapping===Nn&&M.length===0)return!1;if(v=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Nn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let I=a,R=o;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(b,R,I,w),L.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(d!==b.outputColorSpace||x!==b.toneMapping){d=b.outputColorSpace,x=b.toneMapping,f.defines={},me.getTransfer(d)===ye&&(f.defines.SRGB_TRANSFER="");let C=Ag[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(c,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var Nf=new pn,Uf=new Yn(1,1),Ff=new Nr(1),Of=new Ar,zf=new co,Bf=new Dr,df=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),Ke(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),Ke(e,n)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),Ke(e,n)}}function Fg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Uf):r=Nf,e.setTexture2D(t||r,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Ff):r=Bf,e.setTextureCube(t||r,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function $g(i){switch(i){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return zg;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function Kg(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function Jg(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ax(i,t){i.uniform1uiv(this.addr,t)}function ox(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function hx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(Uf):a=Nf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ux(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function fx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(Ff):a=Bf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Of,r[a])}function px(i){switch(i){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function mx(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){vf(e,h===void 0?new gh(o,i,t):new xh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new vh(o),vf(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gx=37297,xx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yf=new Kt;function _x(i){me._getMatrix(yf,me.workingColorSpace,i);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),o)}else return r}function yx(i,t){let e=_x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[Oc]:"Linear",[zc]:"Reinhard",[Bc]:"Cineon",[kc]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[Hc]:"Custom"};function bx(i,t){let e=Mx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new q;function Sx(){me.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ea(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(Ax,Rx)}function Rx(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(Cx,Ix)}function Ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Px={[Hr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Lx(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[Wi]:"ENVMAP_MODE_REFRACTION"};function Nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ux={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function Fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nx(e),f=Fx(e),c=wx(e),m=Tx(r),d=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ea).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(x=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?he.tonemapping_pars_fragment:"",e.toneMapping!==Nn?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=_h(a),a=bf(a,e),a=Sf(a,e),o=_h(o),o=bf(o,e),o=Sf(o,e),a=wf(a),o=wf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+a,M=g+p+o,y=_f(s,s.VERTEX_SHADER,v),S=_f(s,s.FRAGMENT_SHADER,M);s.attachShader(d,y),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(S)||"",N=C.trim(),O=L.trim(),B=P.trim(),k=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,S);else{let X=Mf(s,y,"vertex"),J=Mf(s,S,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+X+`
`+J)}else N!==""?Xt("WebGLProgram: Program Info Log:",N):(O===""||B==="")&&($=!1);$&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:B,prefix:p}})}s.deleteShader(y),s.deleteShader(S),_=new Ks(s,d),w=Ex(s,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,gx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=S,this}var zx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Bx(i){return i===qi||i===Zr||i===Kr}function kx(i,t,e,n,s,r){let a=new Rr,o=new yh,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,I,R,C,L){let P=R.fog,N=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||O,B),$=c[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=J!==void 0?J.length:0,pt=0;N.morphAttributes.position!==void 0&&(pt=1),N.morphAttributes.normal!==void 0&&(pt=2),N.morphAttributes.color!==void 0&&(pt=3);let kt,Z,bt,it;if($){let Rt=di[$];kt=Rt.vertexShader,Z=Rt.fragmentShader}else{kt=_.vertexShader,Z=_.fragmentShader;let Rt=o.getVertexShaderStage(_),ce=o.getFragmentShaderStage(_);o.update(_,Rt,ce),bt=Rt.id,it=ce.id}let rt=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),F=C.isInstancedMesh===!0,st=C.isBatchedMesh===!0,H=!!_.map,Q=!!_.matcap,xt=!!k,zt=xt&&k.isPMREMTexture===!0,oe=!!_.aoMap,re=!!_.lightMap,Se=!!_.bumpMap&&_.wireframe===!1,ie=!!_.normalMap,an=!!_.displacementMap,Ge=!!_.emissiveMap,sn=!!_.metalnessMap,on=!!_.roughnessMap,xn=_.anisotropy>0,z=_.clearcoat>0,Pn=_.diffuseRoughness>0,Fe=_.dispersion>0,Oe=_.retroreflectivity>0,vt=_.iridescence>0,Ye=_.sheen>0,Ht=_.transmission>0,jt=xn&&!!_.anisotropyMap,A=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,G=z&&!!_.clearcoatRoughnessMap,ot=Pn&&!!_.diffuseRoughnessMap,nt=vt&&!!_.iridescenceMap,mt=vt&&!!_.iridescenceThicknessMap,_t=Ye&&!!_.sheenColorMap,tt=Ye&&!!_.sheenRoughnessMap,et=!!_.specularMap,gt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,D=Ht&&!!_.transmissionMap,K=Ht&&!!_.thicknessMap,lt=!!_.gradientMap,ft=!!_.alphaMap,St=_.alphaTest>0,At=!!_.alphaHash,Gt=!!_.extensions,ct=Nn;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let le=zt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ot={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:Z,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:st,batchingColor:st&&C._colorsTexture!==null,instancing:F,instancingColor:F&&C.instanceColor!==null,instancingMorph:F&&C.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:H,matcap:Q,envMap:xt,envMapMode:xt&&k.mapping,envMapPMREM:zt,envMapMaxLod:zt?le.length-1:null,envMapSize:zt?le[0].width:null,aoMap:oe,lightMap:re,bumpMap:Se,normalMap:ie,displacementMap:an,emissiveMap:Ge,normalMapObjectSpace:ie&&_.normalMapType===Xu,normalMapTangentSpace:ie&&_.normalMapType===jc,packedNormalMap:ie&&_.normalMapType===jc&&Bx(_.normalMap.format),metalnessMap:sn,roughnessMap:on,anisotropy:xn,anisotropyMap:jt,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Pn,diffuseRoughnessMap:ot,dispersion:Fe,retroreflection:Oe,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Ye,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:et,specularColorMap:gt,specularIntensityMap:Lt,transmission:Ht,transmissionMap:D,thicknessMap:K,gradientMap:lt,opaque:_.transparent===!1&&_.blending===$s&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:At,combine:_.combine,mapUv:H&&m(_.map.channel),aoMapUv:oe&&m(_.aoMap.channel),lightMapUv:re&&m(_.lightMap.channel),bumpMapUv:Se&&m(_.bumpMap.channel),normalMapUv:ie&&m(_.normalMap.channel),displacementMapUv:an&&m(_.displacementMap.channel),emissiveMapUv:Ge&&m(_.emissiveMap.channel),metalnessMapUv:sn&&m(_.metalnessMap.channel),roughnessMapUv:on&&m(_.roughnessMap.channel),anisotropyMapUv:jt&&m(_.anisotropyMap.channel),clearcoatMapUv:A&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(_.sheenRoughnessMap.channel),specularMapUv:et&&m(_.specularMap.channel),specularColorMapUv:gt&&m(_.specularColorMap.channel),specularIntensityMapUv:Lt&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:K&&m(_.thicknessMap.channel),alphaMapUv:ft&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ie||xn),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(H||ft),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:pt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:H&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===ye,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=c[_.type],I;if(w){let R=di[w];I=af.clone(R.uniforms)}else I=_.uniforms;return I}function M(_,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new Ox(i,w,_,s),h.push(I),u.set(w,I)),I}function y(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:h,dispose:b}}function Hx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function o(c,m,d,x,p,g){let v=i[t];return v===void 0?(v={id:c.id,object:c,geometry:m,material:d,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:p,group:g},i[t]=v):(v.id=c.id,v.object=c,v.geometry=m,v.material=d,v.materialVariant=a(c),v.groupOrder=x,v.renderOrder=c.renderOrder,v.z=p,v.group=g),t++,v}function l(c,m,d,x,p,g,v){v.reversedDepth===!0&&(p=-p);let M=o(c,m,d,x,p,g);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function h(c,m,d,x,p,g){let v=o(c,m,d,x,p,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function u(c,m){e.length>1&&e.sort(c||Gx),n.length>1&&n.sort(m||Ef),s.length>1&&s.sort(m||Ef)}function f(){for(let c=t,m=i.length;c<m;c++){let d=i[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:u}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Af,i.set(n,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){let t=new Wx,e=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new fe,a=new fe;function o(h){let u=0,f=0,c=0,m=0,d=0,x=0,p=0,g=0,v=0,M=0,y=0,S=0,b=0,_=0,w=0,I=0;h.sort(Yx);for(let C=0,L=h.length;C<L;C++){let P=h[C],N=P.color,O=P.intensity,B=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qi?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*O,f+=N.g*O,c+=N.b*O;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=k;let ut=X.getViewportCount();for(let pt=0;pt<ut;pt++)n.sunShadowMatrix[x+pt]=X.getMatrix(pt),n.sunShadowCascade[x+pt]=X._cascadeData[pt];x+=ut,d++}n.sun[m]=$,m++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=P.shadow.matrix,S++}n.directional[p]=$,p++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(N).multiplyScalar(O),$.distance=B,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;let X=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,X.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=k,_++}v++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(N).multiplyScalar(O),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=$,M++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=$,g++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(O),$.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[y]=$,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let R=n.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==d||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=m,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=d,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=w,n.version=Xx++)}function l(h,u){let f=0,c=0,m=0,d=0,x=0,p=0,g=u.matrixWorldInverse;for(let v=0,M=h.length;v<M;v++){let y=h[v];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let S=n.directional[c];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),c++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Rf(i){let t=new $x(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rf(i),t.set(s,[o])):r>=a.length?(o=new Rf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,jx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Qx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Cf=new fe,ta=new q,ph=new q;function tv(i,t,e){let n=new us,s=new $t,r=new $t,a=new ae,o=new mo,l=new go,h={},u=e.maxTextureSize,f={[ci]:rn,[rn]:ci,[He]:He},c=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Kx,fragmentShader:Jx}),m=c.clone();m.defines.HORIZONTAL_PASS=1;let d=new Xe;d.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(d,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(b,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Tu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ds),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=b.length;N<O;N++){let B=b[N],k=B.shadow;if(k===void 0){Xt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ys){if(B.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ve(s.x,s.y,{format:qi,type:mn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Yn(s.x,s.y,Rn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=ri,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze}else B.isPointLight?(k.map=new xs(s.x),k.map.depthTexture=new Nr(s.x,An)):(k.map=new Ve(s.x,s.y),k.map.depthTexture=new Yn(s.x,s.y,An)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=ri,this.type===Hr?(k.map.depthTexture.compareFunction=X?Qc:Jr,k.map.depthTexture.minFilter=Be,k.map.depthTexture.magFilter=Be):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,w);let ut=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let pt=0;pt<J;pt++){let kt=k.getCamera(pt);if(B.isPointLight){let Z=k.camera,bt=k.matrix,it=B.distance||Z.far;it!==Z.far&&(Z.far=it,Z.updateProjectionMatrix()),ta.setFromMatrixPosition(B.matrixWorld),Z.position.copy(ta),ph.copy(Z.position),ph.add(jx[pt]),Z.up.copy(Qx[pt]),Z.lookAt(ph),Z.updateMatrixWorld(),bt.makeTranslation(-ta.x,-ta.y,-ta.z),Cf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Cf,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(pt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}n=k.getFrustum(pt),y(_,w,kt,B,ut,this.type)}k.isPointLightShadow!==!0&&this.type===Ys&&v(k,w),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,C)};function v(b,_){let w=t.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ve(s.x,s.y,{format:qi,type:mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value.set(b.map.width,b.map.height),c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,c,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,m,x,null)}function M(b,_,w,I){let R=null,C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,P=_.uuid,N=h[L];N===void 0&&(N={},h[L]=N);let O=N[P];O===void 0&&(O=R.clone(),N[P]=O,_.addEventListener("dispose",S)),R=O}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Ys?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=w}return R}function y(b,_,w,I,R,C){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ys)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=t.update(b),O=b.material;if(Array.isArray(O)){let B=N.groups;for(let k=0,$=B.length;k<$;k++){let X=B[k],J=O[X.materialIndex];if(J&&J.visible){let ut=M(b,J,I,C);b.onBeforeShadow(i,b,_,w,N,ut,X),i.renderBufferDirect(w,null,N,ut,b,X),b.onAfterShadow(i,b,_,w,N,ut,X)}}}else if(O.visible){let B=M(b,O,I,C);b.onBeforeShadow(i,b,_,w,N,B,null),i.renderBufferDirect(w,null,N,B,b,null),b.onAfterShadow(i,b,_,w,N,B,null)}}let P=b.children;for(let N=0,O=P.length;N<O;N++)y(P[N],_,w,I,R,C)}function S(b){b.target.removeEventListener("dispose",S);for(let w in h){let I=h[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function ev(i,t){function e(){let D=!1,K=new ae,lt=null,ft=new ae(0,0,0,0);return{setMask:function(St){lt!==St&&!D&&(i.colorMask(St,St,St,St),lt=St)},setLocked:function(St){D=St},setClear:function(St,At,Gt,ct,le){le===!0&&(St*=ct,At*=ct,Gt*=ct),K.set(St,At,Gt,ct),ft.equals(K)===!1&&(i.clearColor(St,At,Gt,ct),ft.copy(K))},reset:function(){D=!1,lt=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,lt=null,ft=null,St=null;return{setReversed:function(At){if(K!==At){let Gt=t.get("EXT_clip_control");At?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),K=At;let ct=St;St=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(At){At?j(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(At){lt!==At&&!D&&(i.depthMask(At),lt=At)},setFunc:function(At){if(K&&(At=sf[At]),ft!==At){switch(At){case Ka:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=At}},setLocked:function(At){D=At},setClear:function(At){St!==At&&(St=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){D=!1,lt=null,ft=null,St=null,K=!1}}}function s(){let D=!1,K=null,lt=null,ft=null,St=null,At=null,Gt=null,ct=null,le=null;return{setTest:function(Ot){D||(Ot?j(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!D&&(i.stencilMask(Ot),K=Ot)},setFunc:function(Ot,Rt,ce){(lt!==Ot||ft!==Rt||St!==ce)&&(i.stencilFunc(Ot,Rt,ce),lt=Ot,ft=Rt,St=ce)},setOp:function(Ot,Rt,ce){(At!==Ot||Gt!==Rt||ct!==ce)&&(i.stencilOp(Ot,Rt,ce),At=Ot,Gt=Rt,ct=ce)},setLocked:function(Ot){D=Ot},setClear:function(Ot){le!==Ot&&(i.clearStencil(Ot),le=Ot)},reset:function(){D=!1,K=null,lt=null,ft=null,St=null,At=null,Gt=null,ct=null,le=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},f={},c={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,S=null,b=null,_=null,w=new Qt(0,0,0),I=0,R=!1,C=null,L=null,P=null,N=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=$>=2);let J=null,ut={},pt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Z=new ae().fromArray(pt),bt=new ae().fromArray(kt);function it(D,K,lt,ft){let St=new Uint8Array(4),At=i.createTexture();i.bindTexture(D,At),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<lt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(K+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return At}let rt={};rt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ks),ie(!1),an(Pc),j(i.CULL_FACE),re(ds);function j(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function F(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function st(D,K){return D===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===K&&c[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),c[i.DRAW_FRAMEBUFFER]=K,c[i.READ_FRAMEBUFFER]=K,!0):c[D]===K?!1:(i.bindFramebuffer(D,K),c[D]=K,!0)}function H(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),c[D]||null}function Q(D,K){let lt=d,ft=!1;if(D){lt=m.get(K),lt===void 0&&(lt=[],m.set(K,lt));let St=D.textures;if(lt.length!==St.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Gt=St.length;At<Gt;At++)lt[At]=i.COLOR_ATTACHMENT0+At;lt.length=St.length,ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(lt)}function xt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let zt={[ps]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};zt[Ru]=i.MIN,zt[Cu]=i.MAX;let oe={[Iu]:i.ZERO,[Io]:i.ONE,[Pu]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function re(D,K,lt,ft,St,At,Gt,ct,le,Ot){if(D===ds){p===!0&&(F(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),D!==Co){if(D!==g||Ot!==R){if((v!==ps||S!==ps)&&(i.blendEquation(i.FUNC_ADD),v=ps,S=ps),Ot)switch(D){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",D);break}else switch(D){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",D);break}M=null,y=null,b=null,_=null,w.set(0,0,0),I=0,g=D,R=Ot}return}St=St||K,At=At||lt,Gt=Gt||ft,(K!==v||St!==S)&&(i.blendEquationSeparate(zt[K],zt[St]),v=K,S=St),(lt!==M||ft!==y||At!==b||Gt!==_)&&(i.blendFuncSeparate(oe[lt],oe[ft],oe[At],oe[Gt]),M=lt,y=ft,b=At,_=Gt),(ct.equals(w)===!1||le!==I)&&(i.blendColor(ct.r,ct.g,ct.b,le),w.copy(ct),I=le),g=D,R=!1}function Se(D,K){D.side===He?F(i.CULL_FACE):j(i.CULL_FACE);let lt=D.side===rn;K&&(lt=!lt),ie(lt),D.blending===$s&&D.transparent===!1?re(ds):re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;o.setTest(ft),ft&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),sn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function an(D){D!==Su?(j(i.CULL_FACE),D!==L&&(D===Pc?i.cullFace(i.BACK):D===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),L=D}function Ge(D){D!==P&&(k&&i.lineWidth(D),P=D)}function sn(D,K,lt){D?(j(i.POLYGON_OFFSET_FILL),(N!==K||O!==lt)&&(N=K,O=lt,a.getReversed()&&(K=-K,lt=-lt),i.polygonOffset(K,lt))):F(i.POLYGON_OFFSET_FILL)}function on(D){D?j(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function xn(D){D===void 0&&(D=i.TEXTURE0+B-1),J!==D&&(i.activeTexture(D),J=D)}function z(D,K,lt){lt===void 0&&(J===null?lt=i.TEXTURE0+B-1:lt=J);let ft=ut[lt];ft===void 0&&(ft={type:void 0,texture:void 0},ut[lt]=ft),(ft.type!==D||ft.texture!==K)&&(J!==lt&&(i.activeTexture(lt),J=lt),i.bindTexture(D,K||rt[D]),ft.type=D,ft.texture=K)}function Pn(){let D=ut[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function vt(){try{i.texSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function ot(){try{i.texImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function nt(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function mt(D,K){f[D]!==K&&(i.pixelStorei(D,K),f[D]=K)}function _t(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function tt(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function et(D,K){let lt=h.get(K);lt===void 0&&(lt=new WeakMap,h.set(K,lt));let ft=lt.get(D);ft===void 0&&(ft=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ft,ft),lt.set(D,ft))}function gt(D,K,lt){let St=h.get(K).get(D);l[St]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,lt),l[St]=lt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,ut={},c={},l={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,S=null,b=null,_=null,w=new Qt(0,0,0),I=0,R=!1,C=null,L=null,P=null,N=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:F,bindFramebuffer:st,getBoundFramebuffer:H,drawBuffers:Q,useProgram:xt,setBlending:re,setMaterial:Se,setFlipSided:ie,setCullFace:an,setLineWidth:Ge,setPolygonOffset:sn,setScissorTest:on,activeTexture:xn,bindTexture:z,unbindTexture:Pn,compressedTexImage2D:Fe,compressedTexImage3D:Oe,texImage2D:G,texImage3D:ot,pixelStorei:mt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:A,texStorage3D:T,texSubImage2D:vt,texSubImage3D:Ye,compressedTexSubImage2D:Ht,compressedTexSubImage3D:jt,scissor:_t,viewport:tt,reset:Lt}}function nv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,u=new WeakMap,f=new Set,c,m=new WeakMap,d=new Set,x=new FinalizationRegistry(A=>d.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return p?new OffscreenCanvas(A,T):Hs("canvas")}function v(A,T,G){let ot=1,nt=jt(A);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(ot*nt.width),_t=Math.floor(ot*nt.height);c===void 0&&(c=g(mt,_t));let tt=T?g(mt,_t):c;return tt.width=mt,tt.height=_t,tt.getContext("2d").drawImage(A,0,0,mt,_t),Xt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+_t+")."),tt}else return"data"in A&&Xt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function M(A){return A.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,T,G,ot,nt,mt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),G===i.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),T===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),G===i.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),G===i.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){let et=mt?Tr:me.getTransfer(nt);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=et===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),G===i.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(A,T){let G;return A?T===null||T===An||T===ms?G=i.DEPTH24_STENCIL8:T===Rn?G=i.DEPTH32F_STENCIL8:T===Zs&&(G=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===An||T===ms?G=i.DEPTH_COMPONENT24:T===Rn?G=i.DEPTH_COMPONENT32F:T===Zs&&(G=i.DEPTH_COMPONENT16),G}function w(A,T){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==ze&&A.minFilter!==Be?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function I(A){let T=new WeakRef(A);n.get(A).__ref=T,d.add(T),x.register(A,T,T)}function R(A){let T=n.get(A).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function C(A){P(A.target)}function L(A){N(A.target)}function P(A){A.removeEventListener("dispose",C),R(A),B(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function N(A){A.removeEventListener("dispose",L),R(A),$(A)}function O(){for(let A of d){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):P(T))}d.clear(),f.clear()}function B(A){let T=n.get(A);if(T.__webglInit===void 0)return;let G=A.source,ot=m.get(G);if(ot){let nt=ot[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(A),Object.keys(ot).length===0&&m.delete(G)}n.remove(A)}function k(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let G=A.source,ot=m.get(G);delete ot[T.__cacheKey],a.memory.textures--}function $(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&P(G),A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let mt=0;mt<T.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=A.textures;for(let nt=0,mt=ot.length;nt<mt;nt++){let _t=n.get(ot[nt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(A)}let X=0;function J(){X=0}function ut(){return X}function pt(A){X=A}function kt(){let A=X;return A>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function bt(A,T){let G=n.get(A);if(A.isVideoTexture&&Ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ot=A.image;if(ot===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(G,A,T);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function it(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){re(G,A,T);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function rt(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){re(G,A,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function j(A,T){let G=n.get(A);if(A.version>0&&G.__version!==A.version){Se(G,A,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let F={[io]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},st={[ze]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[qc]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Wu]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},H={[$u]:i.NEVER,[th]:i.ALWAYS,[Zu]:i.LESS,[Jr]:i.LEQUAL,[Ku]:i.EQUAL,[Qc]:i.GEQUAL,[Ju]:i.GREATER,[ju]:i.NOTEQUAL};function Q(A,T){let G=T.magFilter,ot=T.minFilter;if(T.type===Rn&&T.format!==ri&&T.format!==ui&&t.has("OES_texture_float_linear")===!1&&((G!==ze||ot!==ze&&ot!==Po)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ze,ot=ot!==ze&&ot!==Be&&T.mipmaps.length>0?Po:ze),i.texParameteri(A,i.TEXTURE_WRAP_S,F[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,F[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,F[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,st[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,st[ot]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==qc&&T.minFilter!==hi||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(A,T){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",C),I(T));let ot=T.source,nt=m.get(ot);nt===void 0&&(nt={},m.set(ot,nt));let mt=Z(T);if(mt!==A.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[mt].usedTimes++;let _t=nt[A.__cacheKey];_t!==void 0&&(nt[A.__cacheKey].usedTimes--,_t.usedTimes===0&&k(T)),A.__cacheKey=mt,A.__webglTexture=nt[mt].texture}return G}function zt(A,T,G){return Math.floor(Math.floor(A/G)/T)}function oe(A,T,G,ot){let mt=A.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,ot,T.data);else{mt.sort((Lt,D)=>Lt.start-D.start);let _t=0;for(let Lt=1;Lt<mt.length;Lt++){let D=mt[_t],K=mt[Lt],lt=D.start+D.count,ft=zt(K.start,T.width,4),St=zt(D.start,T.width,4);K.start<=lt+1&&ft===St&&zt(K.start+K.count-1,T.width,4)===ft?D.count=Math.max(D.count,K.start+K.count-D.start):(++_t,mt[_t]=K)}mt.length=_t+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,D=mt.length;Lt<D;Lt++){let K=mt[Lt],lt=Math.floor(K.start/4),ft=Math.ceil(K.count/4),St=lt%T.width,At=Math.floor(lt/T.width),Gt=ft,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,St,At,Gt,ct,G,ot,T.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function re(A,T,G){let ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=xt(A,T),mt=T.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+G);let _t=n.get(mt);if(mt.version!==_t.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=me.getPrimaries(me.workingColorSpace),le=T.colorSpace===yn?null:me.getPrimaries(T.colorSpace),Ot=T.colorSpace===yn||ct===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let et=v(T.image,!1,s.maxTextureSize);et=Ht(T,et);let gt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),D=b(T.internalFormat,gt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);Q(ot,T);let K,lt=T.mipmaps,ft=T.isVideoTexture!==!0,St=_t.__version===void 0||nt===!0,At=mt.dataReady,Gt=w(T,et);if(T.isDepthTexture)D=_(T.format===ui,T.type),St&&(ft?e.texStorage2D(i.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,gt,Lt,null));else if(T.isDataTexture)if(lt.length>0){ft&&St&&e.texStorage2D(i.TEXTURE_2D,Gt,D,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)K=lt[ct],ft?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ct,D,K.width,K.height,0,gt,Lt,K.data);T.generateMipmaps=!1}else ft?(St&&e.texStorage2D(i.TEXTURE_2D,Gt,D,et.width,et.height),At&&oe(T,et,gt,Lt)):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,gt,Lt,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,lt[0].width,lt[0].height,et.depth);for(let ct=0,le=lt.length;ct<le;ct++)if(K=lt[ct],T.format!==Zn)if(gt!==null)if(ft){if(At)if(T.layerUpdates.size>0){let Ot=oh(K.width,K.height,T.format,T.type);for(let Rt of T.layerUpdates){let ce=K.data.subarray(Rt*Ot/K.data.BYTES_PER_ELEMENT,(Rt+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Rt,K.width,K.height,1,gt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,gt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,D,K.width,K.height,et.depth,0,K.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,gt,Lt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,D,K.width,K.height,et.depth,0,gt,Lt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(i.TEXTURE_2D,Gt,D,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)K=lt[ct],T.format!==Zn?gt!==null?ft?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,D,K.width,K.height,0,K.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ct,D,K.width,K.height,0,gt,Lt,K.data)}else if(T.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,et.width,et.height,et.depth),At)if(T.layerUpdates.size>0){let ct=oh(et.width,et.height,T.format,T.type);for(let le of T.layerUpdates){let Ot=et.data.subarray(le*ct/et.data.BYTES_PER_ELEMENT,(le+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,et.width,et.height,1,gt,Lt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(T.isData3DTexture)ft?(St&&e.texStorage3D(i.TEXTURE_3D,Gt,D,et.width,et.height,et.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)):e.texImage3D(i.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(T.isFramebufferTexture){if(St)if(ft)e.texStorage2D(i.TEXTURE_2D,Gt,D,et.width,et.height);else{let ct=et.width,le=et.height;for(let Ot=0;Ot<Gt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,D,ct,le,0,gt,Lt,null),ct>>=1,le>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),f.add(T),ct.onpaint=ce=>{let We=ce.changedElements;for(let Bn of f)We.includes(Bn.image)&&(Bn.needsUpdate=!0)},ct.requestPaint();return}let le;try{le=ct.getElementImageDefaultSize(et)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ct.requestPaint();return}let Ot=Math.ceil(le.width),Rt=Math.ceil(le.height);if(Ot===0||Rt===0)return;(St||A.__width!==Ot||A.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ot,A.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ot,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&St){let ct=jt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,ct.width,ct.height)}for(let ct=0,le=lt.length;ct<le;ct++)K=lt[ct],ft?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,gt,Lt,K):e.texImage2D(i.TEXTURE_2D,ct,D,gt,Lt,K);T.generateMipmaps=!1}else if(ft){if(St){let ct=jt(et);e.texStorage2D(i.TEXTURE_2D,Gt,D,ct.width,ct.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Lt,et)}else e.texImage2D(i.TEXTURE_2D,0,D,gt,Lt,et);M(T)&&T.mipmapsAutoUpdate===!0&&y(ot),_t.__version=mt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Se(A,T,G){if(T.image.length!==6)return;let ot=xt(A,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let mt=n.get(nt);if(nt.version!==mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let _t=me.getPrimaries(me.workingColorSpace),tt=T.colorSpace===yn?null:me.getPrimaries(T.colorSpace),et=T.colorSpace===yn||_t===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Rt=0;Rt<6;Rt++)!gt&&!Lt?D[Rt]=v(T.image[Rt],!0,s.maxCubemapSize):D[Rt]=Lt?T.image[Rt].image:T.image[Rt],D[Rt]=Ht(T,D[Rt]);let K=D[0],lt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),St=b(T.internalFormat,lt,ft,T.normalized,T.colorSpace),At=T.isVideoTexture!==!0,Gt=mt.__version===void 0||ot===!0,ct=nt.dataReady,le=w(T,K);Q(i.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(St=_(T.format===ui,T.type),Gt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,K.width,K.height,0,lt,ft,null)}else if(gt){At&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,St,K.width,K.height);for(let Rt=0;Rt<6;Rt++){Ot=D[Rt].mipmaps;for(let ce=0;ce<Ot.length;ce++){let We=Ot[ce];T.format!==Zn?lt!==null?At?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,We.width,We.height,lt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,St,We.width,We.height,0,We.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,We.width,We.height,lt,ft,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,St,We.width,We.height,0,lt,ft,We.data)}}}else{if(Ot=T.mipmaps,At&&Gt){Ot.length>0&&le++;let Rt=jt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,St,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Lt){At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,D[Rt].width,D[Rt].height,lt,ft,D[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,D[Rt].width,D[Rt].height,0,lt,ft,D[Rt].data);for(let ce=0;ce<Ot.length;ce++){let Bn=Ot[ce].image[Rt].image;At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,Bn.width,Bn.height,lt,ft,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,St,Bn.width,Bn.height,0,lt,ft,Bn.data)}}else{At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,lt,ft,D[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,lt,ft,D[Rt]);for(let ce=0;ce<Ot.length;ce++){let We=Ot[ce];At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,lt,ft,We.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,St,lt,ft,We.image[Rt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ie(A,T,G,ot,nt,mt){let _t=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=b(G.internalFormat,_t,tt,G.normalized,G.colorSpace),gt=n.get(T),Lt=n.get(G);if(Lt.__renderTarget=T,!gt.__hasExternalTextures){let D=Math.max(1,T.width>>mt),K=Math.max(1,T.height>>mt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,et,D,K,T.depth,0,_t,tt,null):e.texImage2D(nt,mt,et,D,K,0,_t,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Lt.__webglTexture,0,Oe(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Lt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(A,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let ot=T.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,mt=_(T.stencilBuffer,nt),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),mt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,A)}else{let ot=T.textures;for(let nt=0;nt<ot.length;nt++){let mt=ot[nt],_t=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=b(mt.internalFormat,_t,tt,mt.normalized,mt.colorSpace);vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),et,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,et,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,T,G){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let mt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),ot?j(T.depthTexture,0):bt(T.depthTexture,0);let _t=nt.__webglTexture,tt=Oe(T),et=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,gt=T.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ri)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,_t,0);else if(T.depthTexture.format===ui)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(A){let T=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ot}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Ge(T.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],A,0):Ge(T.__webglFramebuffer,A,0);else if(G){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=i.createRenderbuffer(),an(T.__webglDepthbuffer[ot],A,!1);else{let nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),an(T.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(A,T,G){let ot=n.get(A);T!==void 0&&ie(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&sn(A)}function xn(A){let T=A.texture,G=n.get(A),ot=n.get(T);A.addEventListener("dispose",L),I(A);let nt=A.textures,mt=A.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=T.version,a.memory.textures++),mt){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<T.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let tt=0,et=nt.length;tt<et;tt++){let gt=n.get(nt[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&vt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let gt=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),D=b(et.internalFormat,gt,Lt,et.normalized,et.colorSpace,A.isXRRenderTarget===!0),K=Oe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),an(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)ie(G.__webglFramebuffer[tt][et],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else ie(G.__webglFramebuffer[tt],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,et=nt.length;tt<et;tt++){let gt=nt[tt],Lt=n.get(gt),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Lt.__webglTexture),Q(D,gt),ie(G.__webglFramebuffer,A,gt,i.COLOR_ATTACHMENT0+tt,D,0),M(gt)&&y(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),Q(tt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)ie(G.__webglFramebuffer[et],A,T,i.COLOR_ATTACHMENT0,tt,et);else ie(G.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,tt,0);M(T)?y(tt):T.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&sn(A)}function z(A){let T=A.textures;for(let G=0,ot=T.length;G<ot;G++){let nt=T[G];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let mt=S(A),_t=n.get(nt).__webglTexture;e.bindTexture(mt,_t),y(mt),e.unbindTexture()}}}let Pn=[];function Fe(A){if(A.samples>0){if(vt(A)===!1){let T=A.textures,G=A.width,ot=A.height,nt=i.COLOR_BUFFER_BIT,mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(A),tt=T.length>1;if(tt)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Lt=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),l===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pn.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Lt=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(A){return Math.min(s.maxSamples,A.samples)}function vt(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(A){let T=a.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function Ht(A,T){let G=A.colorSpace,ot=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==cs&&G!==yn&&(me.getTransfer(G)===ye?(ot!==Zn||nt!==En)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),T}function jt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=kt,this.resetTextureUnits=J,this.getTextureUnits=ut,this.setTextureUnits=pt,this.setTexture2D=bt,this.setTexture2DArray=it,this.setTexture3D=rt,this.setTextureCube=j,this.rebindTextures=on,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=vt,this.dispose=O}function iv(i,t){function e(n,s=yn){let r,a=me.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Zn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===qr||n===Xr||n===Yr||n===$r)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===qo||n===Xo||n===Yo||n===Zr||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Wo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===Kr||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,c=null,m=null,d=null,x=typeof XRWebGLBinding<"u",p=new bh,g={},v=e.getContextAttributes(),M=null,y=null,S=[],b=[],_=new $t,w=null,I=null,R=new dn;R.viewport=new ae;let C=new dn;C.viewport=new ae;let L=[R,C],P=new Ao,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let bt=S[Z];return bt===void 0&&(bt=new Ws,S[Z]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Z){let bt=S[Z];return bt===void 0&&(bt=new Ws,S[Z]=bt),bt.getGripSpace()},this.getHand=function(Z){let bt=S[Z];return bt===void 0&&(bt=new Ws,S[Z]=bt),bt.getHandSpace()};function B(Z){let bt=b.indexOf(Z.inputSource);if(bt===-1)return;let it=S[bt];it!==void 0&&(it.update(Z.inputSource,Z.frame,h||a),it.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<S.length;Z++){let bt=b[Z];bt!==null&&(b[Z]=null,S[Z].disconnect(bt))}N=null,O=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),m=null,c=null,f=null,s=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,rt=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?ui:ri,rt=v.stencil?ms:An);let F={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(F),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new Ve(c.textureWidth,c.textureHeight,{format:Zn,type:En,depthTexture:new Yn(c.textureWidth,c.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ve(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let bt=0;bt<Z.removed.length;bt++){let it=Z.removed[bt],rt=b.indexOf(it);rt>=0&&(b[rt]=null,S[rt].disconnect(it))}for(let bt=0;bt<Z.added.length;bt++){let it=Z.added[bt],rt=b.indexOf(it);if(rt===-1){for(let F=0;F<S.length;F++)if(F>=b.length){b.push(it),rt=F;break}else if(b[F]===null){b[F]=it,rt=F;break}if(rt===-1)break}let j=S[rt];j&&j.connect(it)}}function X(Z,bt){bt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(bt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let bt=Z.near,it=Z.far;p.texture!==null&&(p.depthNear>0&&(bt=p.depthNear),p.depthFar>0&&(it=p.depthFar)),P.near=C.near=R.near=bt,P.far=C.far=R.far=it,(N!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,O=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let rt=Z.parent,j=P.cameras;X(P,rt);for(let F=0;F<j.length;F++)X(j[F],rt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,P,rt)};function J(Z,bt,it){it===null?Z.matrix.copy(bt.matrixWorld):(Z.matrix.copy(it.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(bt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(bt.projectionMatrix),Z.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ao*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&m===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let ut=null;function pt(Z,bt){if(u=bt.getViewerPose(h||a),d=bt,u!==null){let it=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let rt=!1;it.length!==P.cameras.length&&(P.cameras.length=0,rt=!0);for(let H=0;H<it.length;H++){let Q=it[H],xt=null;if(m!==null)xt=m.getViewport(Q);else{let oe=f.getViewSubImage(c,Q);xt=oe.viewport,H===0&&(t.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(y))}let zt=L[H];zt===void 0&&(zt=new dn,zt.layers.enable(H),zt.viewport=new ae,L[H]=zt),zt.matrix.fromArray(Q.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Q.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(xt.x,xt.y,xt.width,xt.height),H===0&&(P.matrix.copy(zt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),rt===!0&&P.cameras.push(zt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let H=f.getDepthInformation(it[0]);H&&H.isValid&&H.texture&&p.init(H,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let H=0;H<it.length;H++){let Q=it[H].camera;if(Q){let xt=g[Q];xt||(xt=new Ur,g[Q]=xt);let zt=f.getCameraImage(Q);xt.sourceTexture=zt}}}}for(let it=0;it<S.length;it++){let rt=b[it],j=S[it];rt!==null&&j!==void 0&&j.update(rt,bt,h||a)}ut&&ut(Z,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),d=null}let kt=new If;kt.setAnimationLoop(pt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}},av=new fe,kf=new Kt;kf.set(-1,0,0,0,1,0,0,0,1);function ov(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,sh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),c(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,M):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function c(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let S=M.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(h(v),r[v.id]=b)}function l(v){let M=i.createBuffer(),y=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(v){let M=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let w=y[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)u(w[I],b,I,S);else u(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,S){if(c(v,M,y,S)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let R=_[I],C=x(R,!0);f(R,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function c(v,M,y,S){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let w=S[_],I=!1;for(let R=0;R<b.length;R++)m(b[R],w,R)===!0&&(I=!0);return I}return m(b,S,_)}function m(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let S=M[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function d(v){let M=v.uniforms,y=0,S=16;for(let _=0,w=M.length;_<w;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,C=I.length;R<C;R++){let L=I[R],P=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(M[_])||Array.isArray(L.value),O=y;for(let k=0,$=P.length;k<$;k++){let X=P[k],J=x(X,N),ut=y%S,pt=ut%J.boundary,kt=ut+pt;y+=pt,kt!==0&&S-kt<J.storage&&(y+=S-kt),k===0&&(O=y),y+=J.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((y-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let b=y%S;return b>0&&(y+=S-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function hv(){return fi===null&&(fi=new Lr(cv,16,16,qi,mn),fi.name="DFG_LUT",fi.minFilter=Be,fi.magFilter=Be,fi.wrapS=ii,fi.wrapT=ii,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Ml=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:m=En}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=m,p=new Set([zo,Oo,Fo]),g=new Set([En,An,Zs,ms,Do,No]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,L=null,P=null,N=null,O=null;this._outputColorSpace=fn;let B=0,k=0,$=null,X=-1,J=null,ut=new ae,pt=new ae,kt=null,Z=new Qt(0),bt=0,it=e.width,rt=e.height,j=1,F=null,st=null,H=new ae(0,0,it,rt),Q=new ae(0,0,it,rt),xt=!1,zt=new us,oe=new fo,re=!1,Se=!1,ie=new fe,an=new q,Ge=new ae,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function xn(){return $===null?j:1}let z=n;function Pn(E,U){return e.getContext(E,U)}let Fe,Oe,vt,Ye,Ht,jt,A,T,G,ot,nt,mt,_t,tt,et,gt,Lt,D,K,lt,ft,St,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let U="webgl2";if(z=Pn(U,E),z===null)throw Pn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Vt("WebGLRenderer: "+E.message),E}function Gt(){Fe=new Mg(z),Fe.init(),ft=new iv(z,Fe),Oe=new hg(z,Fe,t,ft),vt=new ev(z,Fe),Oe.reversedDepthBuffer&&c&&vt.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),O=z.createFramebuffer(),Ye=new wg(z),Ht=new Hx,jt=new nv(z,Fe,vt,Ht,Oe,ft,Ye),A=new yg(R),T=new Sp(z),St=new lg(z,T),G=new bg(z,T,Ye,St),ot=new Eg(z,G,T,St,Ye),D=new Tg(z,Oe,jt),et=new ug(Ht),nt=new kx(R,A,Fe,Oe,St,et),mt=new ov(R,Ht),_t=new Vx,tt=new Zx(Fe),Lt=new og(R,A,vt,ot,d,l),gt=new tv(R,ot,Oe),At=new lv(z,Ye,Oe,vt),K=new cg(z,Fe,Ye),lt=new Sg(z,Fe,Ye),Ye.programs=nt.programs,R.capabilities=Oe,R.extensions=Fe,R.properties=Ht,R.renderLists=_t,R.shadowMap=gt,R.state=vt,R.info=Ye}x!==En&&(I=new Rg(x,e.width,e.height,o,s,r));let ct=new Sh(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E===void 0||E===j||(j=E,this.setSize(it,rt,!1))},this.getSize=function(E){return E.set(it,rt)},this.setSize=function(E,U,Y=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=E,rt=U,e.width=Math.floor(E*j),e.height=Math.floor(U*j),Y===!0&&(e.style.width=E+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(it*j,rt*j).floor()},this.setDrawingBufferSize=function(E,U,Y){it=E,rt=U,j=Y,e.width=Math.floor(E*Y),e.height=Math.floor(U*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===En){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,U,Y,V){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,U,Y,V),vt.viewport(ut.copy(H).multiplyScalar(xn()).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,U,Y,V){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,U,Y,V),vt.scissor(pt.copy(Q).multiplyScalar(xn()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(E){vt.setScissorTest(xt=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let V=0;if(E){let W=!1;if($!==null){let yt=$.texture.format;W=p.has(yt)}if(W){let yt=$.texture.type,Nt=g.has(yt),Mt=Lt.getClearColor(),It=Lt.getClearAlpha(),Bt=Mt.r,qt=Mt.g,pe=Mt.b;Nt?(v[0]=Bt,v[1]=qt,v[2]=pe,v[3]=It,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Bt,M[1]=qt,M[2]=pe,M[3]=It,z.clearBufferiv(z.COLOR,0,M))}else V|=z.COLOR_BUFFER_BIT}U&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),I!==null&&I.dispose(),Lt.dispose(),_t.dispose(),tt.dispose(),jt.dispose(),Ht.dispose(),A.dispose(),ot.dispose(),G.dispose(),St.dispose(),At.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Bh),ct.removeEventListener("sessionend",kh),es.stop()};function le(E){E.preventDefault(),nh("WebGLRenderer: Context Lost."),C=!0}function Ot(){nh("WebGLRenderer: Context Restored."),C=!1;let E=Ye.autoReset,U=gt.enabled,Y=gt.autoUpdate,V=gt.needsUpdate,W=gt.type;Gt(),Ye.autoReset=E,gt.enabled=U,gt.autoUpdate=Y,gt.needsUpdate=V,gt.type=W}function Rt(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let U=E.target;U.removeEventListener("dispose",ce),We(U)}function We(E){Bn(E),Ht.remove(E)}function Bn(E){let U=Ht.get(E).programs;U!==void 0&&(U.forEach(function(Y){nt.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,V,W,yt){U===null&&(U=sn);let Nt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=Pd(E,U,Y,V,W);vt.setMaterial(V,Nt);let It=Y.index,Bt=1;if(V.wireframe===!0){if(It=G.getWireframeAttribute(Y),It===void 0)return;Bt=2}let qt=Y.drawRange,pe=Y.attributes.position,Ft=qt.start*Bt,ue=(qt.start+qt.count)*Bt;yt!==null&&(Ft=Math.max(Ft,yt.start*Bt),ue=Math.min(ue,(yt.start+yt.count)*Bt)),It!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,It.count)):pe!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,pe.count));let ke=ue-Ft;if(ke<0||ke===1/0)return;St.setup(W,V,Mt,Y,It);let Ie,we=K;if(It!==null&&(Ie=T.get(It),we=lt,we.setIndex(Ie)),W.isMesh)V.wireframe===!0?(vt.setLineWidth(V.wireframeLinewidth*xn()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(W.isLine){let ln=V.linewidth;ln===void 0&&(ln=1),vt.setLineWidth(ln*xn()),W.isLineSegments?we.setMode(z.LINES):W.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else W.isPoints?we.setMode(z.POINTS):W.isSprite&&we.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))we.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ln=W._multiDrawStarts,Ut=W._multiDrawCounts,vn=W._multiDrawCount,ve=It?T.get(It).bytesPerElement:1,ns=Ht.get(V).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)ns.setValue(z,"_gl_DrawID",cn),we.render(ln[cn]/ve,Ut[cn])}else if(W.isInstancedMesh)we.renderInstances(Ft,ke,W.count);else if(Y.isInstancedBufferGeometry){let ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,ln);we.renderInstances(Ft,ke,Ut)}else we.render(Ft,ke)};function zh(E,U,Y,V){L!==null&&E.isNodeMaterial&&L.setObject(V,E),re===!0&&et.setState(E,Y,!1),E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,xr(E,U,V),E.side=ci,E.needsUpdate=!0,xr(E,U,V),E.side=He):xr(E,U,V)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),L!==null&&L.renderStart(E,U,Y),b=tt.get(Y),b.init(U),w.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Se=this.localClippingEnabled,re=et.init(this.clippingPlanes,Se),re===!0&&et.setGlobalState(this.clippingPlanes,U),L!==null&&gt.render(b.state.shadowsArray,Y,U);let V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let Mt=yt[Nt];zh(Mt,Y,U,W),V.add(Mt)}else zh(yt,Y,U,W),V.add(yt)}),b=w.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(E,U,Y=null){let V=this.compile(E,U,Y);return new Promise(W=>{function yt(){if(V.forEach(function(Nt){let It=Ht.get(Nt).currentProgram;(It===void 0||It.isReady())&&V.delete(Nt)}),V.size===0){W(E);return}setTimeout(yt,10)}Fe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ql=null;function Cd(E){Ql&&Ql(E)}function Bh(){es.stop()}function kh(){es.start()}let es=new If;es.setAnimationLoop(Cd),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(E){Ql=E,ct.setAnimationLoop(E),E===null?es.stop():es.start()},ct.addEventListener("sessionstart",Bh),ct.addEventListener("sessionend",kh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(E,U);let Y=ct.enabled===!0&&ct.isPresenting===!0,V=I!==null&&($===null||Y)&&I.begin(R,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,$),b=tt.get(E,w.length),b.init(U),b.state.textureUnits=jt.getTextureUnits(),w.push(b),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?oe.setFromArrayCamera(U):zt.setFromProjectionMatrix(ie,Dn,U.reversedDepth),Se=this.localClippingEnabled,re=et.init(this.clippingPlanes,Se),S=_t.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&tc(Nt,U,-1/0,R.sortObjects)}tc(E,U,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(F,st),on=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,on&&Lt.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),re===!0&&et.beginShadows();let W=b.state.shadowsArray;if(gt.render(W,E,U),re===!0&&et.endShadows(),(V&&I.hasRenderPass())===!1){let Nt=S.opaque,Mt=S.transmissive;if(b.setupLights(),U.isArrayCamera){let It=U.cameras;if(Mt.length>0)for(let Bt=0,qt=It.length;Bt<qt;Bt++){let pe=It[Bt];Gh(Nt,Mt,E,pe)}on&&Lt.render(E);for(let Bt=0,qt=It.length;Bt<qt;Bt++){let pe=It[Bt];Hh(S,E,pe,pe.viewport)}}else Mt.length>0&&Gh(Nt,Mt,E,U),on&&Lt.render(E),Hh(S,E,U)}$!==null&&k===0&&(jt.updateMultisampleRenderTarget($),jt.updateRenderTargetMipmap($)),V&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),St.resetDefaultState(),X=-1,J=null,w.pop(),w.length>0?(b=w[w.length-1],jt.setTextureUnits(b.state.textureUnits),re===!0&&et.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function tc(E,U,Y,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Nt=U.isArrayCamera?oe:zt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){V&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let Mt=ot.update(E),It=E.material;It.visible&&S.push(E,Mt,It,Y,Ge.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=U.isArrayCamera?oe:zt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let Mt=ot.update(E),It=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ge.copy(Mt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(It)){let Bt=Mt.groups;for(let qt=0,pe=Bt.length;qt<pe;qt++){let Ft=Bt[qt],ue=It[Ft.materialIndex];ue&&ue.visible&&S.push(E,Mt,ue,Y,Ge.z,Ft,U)}}else It.visible&&S.push(E,Mt,It,Y,Ge.z,null,U)}}}let yt=E.children;for(let Nt=0,Mt=yt.length;Nt<Mt;Nt++)tc(yt[Nt],U,Y,V)}function Hh(E,U,Y,V){let{opaque:W,transmissive:yt,transparent:Nt}=E;b.setupLightsView(Y),re===!0&&et.setGlobalState(R.clippingPlanes,Y),V&&vt.viewport(ut.copy(V)),W.length>0&&va(W,U,Y),yt.length>0&&va(yt,U,Y),Nt.length>0&&va(Nt,U,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Gh(E,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ft=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ve(1,1,{generateMipmaps:!0,type:Ft?mn:En,minFilter:hi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let yt=b.state.transmissionRenderTarget[V.id],Nt=V.viewport||ut;yt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),It=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),bt=R.getClearAlpha(),bt<1&&R.setClearColor(16777215,.5),R.clear(),on&&Lt.render(Y);let qt=R.toneMapping;R.toneMapping=Nn;let pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),re===!0&&et.setGlobalState(R.clippingPlanes,V),va(E,Y,V),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,ke=U.length;ue<ke;ue++){let Ie=U[ue],{object:we,geometry:ln,material:Ut,group:vn}=Ie;if(Ut.side===He&&we.layers.test(V.layers)){let ve=Ut.side;Ut.side=rn,Ut.needsUpdate=!0,Vh(we,Y,V,ln,Ut,vn),Ut.side=ve,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,It,Bt),R.setClearColor(Z,bt),pe!==void 0&&(V.viewport=pe),R.toneMapping=qt}function va(E,U,Y){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,yt=E.length;W<yt;W++){let Nt=E[W],{object:Mt,geometry:It,group:Bt}=Nt,qt=Nt.material;qt.allowOverride===!0&&V!==null&&(qt=V),Mt.layers.test(Y.layers)&&Vh(Mt,U,Y,It,qt,Bt)}}function Vh(E,U,Y,V,W,yt){L!==null&&W.isNodeMaterial&&L.setObject(E,W),E.onBeforeRender(R,U,Y,V,W,yt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,U,Y,V,E,yt),W.transparent===!0&&W.side===He&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,R.renderBufferDirect(Y,U,V,W,E,yt),W.side=ci,W.needsUpdate=!0,R.renderBufferDirect(Y,U,V,W,E,yt),W.side=He):R.renderBufferDirect(Y,U,V,W,E,yt),E.onAfterRender(R,U,Y,V,W,yt)}function Wh(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function xr(E,U,Y){U.isScene!==!0&&(U=sn);let V=Ht.get(E),W=b.state.lights,yt=b.state.shadowsArray,Nt=W.state.version,Mt=nt.getParameters(E,W.state,yt,U,Y,b.state.lightProbeGridArray),It=nt.getProgramCacheKey(Mt),Bt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=A.get(E.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",ce),Bt=new Map,V.programs=Bt,V.programVariants=new Map);let pe=Bt.get(It);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===Nt)return Xh(E,Mt),pe}else Mt.uniforms=nt.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Y,Mt),E.onBeforeCompile(Mt,R),pe=nt.acquireProgram(Mt,It),Bt.set(It,pe),V.uniforms=Mt.uniforms;let Ft=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=et.uniform),Xh(E,Mt),V.needsLights=Dd(E),V.lightsStateVersion=Nt,V.needsLights&&(Ft.ambientLightColor.value=W.state.ambient,Ft.sunLights.value=W.state.sun,Ft.sunLightShadows.value=W.state.sunShadow,Ft.directionalLights.value=W.state.directional,Ft.directionalLightShadows.value=W.state.directionalShadow,Ft.spotLights.value=W.state.spot,Ft.spotLightShadows.value=W.state.spotShadow,Ft.rectAreaLights.value=W.state.rectArea,Ft.ltc_1.value=W.state.rectAreaLTC1,Ft.ltc_2.value=W.state.rectAreaLTC2,Ft.pointLights.value=W.state.point,Ft.pointLightShadows.value=W.state.pointShadow,Ft.hemisphereLights.value=W.state.hemi,Ft.sunShadowMatrix.value=W.state.sunShadowMatrix,Ft.sunShadowCascade.value=W.state.sunShadowCascade,Ft.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ft.spotLightMatrix.value=W.state.spotLightMatrix,Ft.spotLightMap.value=W.state.spotLightMap,Ft.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Wh(b.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function Id(E,U,Y,V,W){let yt=Ht.get(E),Nt=yt.currentProgram.id+","+V+","+W,Mt=yt.programVariants.get(Nt);return Mt===void 0?(Mt=xr(E,U,Y),yt.programVariants.set(Nt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=V,yt.toneMapping=W),Mt}function qh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Ks.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Xh(E,U){let Y=Ht.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Pd(E,U,Y,V,W){U.isScene!==!0&&(U=sn),jt.resetTextureUnits();let yt=U.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Mt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:me.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Bt=A.get(V.envMap||Nt,It),qt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!Y.morphAttributes.position,ue=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Ie=Nn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=we!==void 0?we.length:0,Ut=Ht.get(V),vn=b.state.lights;if(re===!0&&(Se===!0||E!==J)){let Pe=E===J&&V.id===X;et.setState(V,E,Pe)}let ve=!1,ns=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==vn.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Bt||V.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==qt||Ut.vertexTangents!==pe||Ut.morphTargets!==Ft||Ut.morphNormals!==ue||Ut.morphColors!==ke||Ut.morphTargetsCount!==ln||Ut.numLightProbeGrids!==Wh(b.state.lightProbeGridArray)?ve=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Ie)&&(ns=!0):(ve=!0,Ut.__version=V.version);let cn=Ut.currentProgram;(ve===!0||ns===!0)&&(cn=ns===!0?Id(V,U,W,Mt,Ie):xr(V,U,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,cn,Ut));let _a=!1,Ni=!1,is=!1,xe=cn.getUniforms(),Qe=Ut.uniforms;if(vt.useProgram(cn.program)&&(_a=!0,Ni=!0,is=!0),V.id!==X&&(X=V.id,Ni=!0),_a||J!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",E.projectionMatrix),xe.setValue(z,"viewMatrix",E.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(z,an.setFromMatrixPosition(E.matrixWorld)),Oe.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Ni=!0,is=!0)}if(Ut.needsLights&&(vn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",vn.state.sunShadowMap,jt),vn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,jt),vn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",vn.state.spotShadowMap,jt),vn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",vn.state.pointShadowMap,jt)),W.isSkinnedMesh){xe.setOptional(z,W,"bindMatrix"),xe.setOptional(z,W,"bindMatrixInverse");let Pe=W.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(z,"boneTexture",Pe.boneTexture,jt))}W.isBatchedMesh&&(xe.setOptional(z,W,"batchingTexture"),xe.setValue(z,"batchingTexture",W._matricesTexture,jt),xe.setOptional(z,W,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",W._indirectTexture,jt),xe.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",W._colorsTexture,jt));let kn=Y.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&D.update(W,Y,cn),(Ni||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,xe.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=hv()),Ni){if(xe.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&Ld(Qe,is),yt&&V.fog===!0&&mt.refreshFogUniforms(Qe,yt),mt.refreshMaterialUniforms(Qe,V,j,rt,b.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Pe=y,$e=0;for(let ti of b.state.lightProbeGridArray)ti.texture!==null&&(Pe.textures[$e]=ti.texture,Pe.min[$e]=ti.boundingBox.min,Pe.max[$e]=ti.boundingBox.max,Pe.resolution[$e]=ti.resolution,Pe.intensity[$e]=ti.intensity,$e++);for(let ti in Pe)Pe[ti].length=$e;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution,Qe.probesIntensity.value=Pe.intensity}Ks.upload(z,qh(Ut),Qe,jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ks.upload(z,qh(Ut),Qe,jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(z,"center",W.center),xe.setValue(z,"modelViewMatrix",W.modelViewMatrix),xe.setValue(z,"normalMatrix",W.normalMatrix),xe.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Pe=V.uniformsGroups;for(let $e=0,ti=Pe.length;$e<ti;$e++){let $h=Pe[$e];At.update($h,cn),At.bind($h,cn)}}return cn}function Ld(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Dd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,U,Y){let V=Ht.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=U,Ht.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=Ht.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){$=E,B=U,k=Y;let V=null,W=!1,yt=!1;if(E){let Mt=Ht.get(E);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),ut.copy(E.viewport),pt.copy(E.scissor),kt=E.scissorTest,vt.viewport(ut),vt.scissor(pt),vt.setScissorTest(kt),X=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)jt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(yt=!0);let Bt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?V=Bt[U][Y]:V=Bt[U],W=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?V=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[Y]:V=Bt,ut.copy(E.viewport),pt.copy(E.scissor),kt=E.scissorTest}else ut.copy(H).multiplyScalar(j).round(),pt.copy(Q).multiplyScalar(j).round(),kt=xt;if(Y!==0&&(V=P),vt.bindFramebuffer(z.FRAMEBUFFER,V)&&vt.drawBuffers(E,V),vt.viewport(ut),vt.scissor(pt),vt.setScissorTest(kt),W){let Mt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Y)}else if(yt){let Mt=U;for(let It=0;It<E.textures.length;It++){let Bt=Ht.get(E.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,Bt.__webglTexture,Y,Mt)}}else if(E!==null&&Y!==0){let Mt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,Y)}X=-1};function Yh(E){let U=Ht.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Oe.textureFormatReadable(E.format),U.__typeReadable=Oe.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,V,W,yt,Nt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let Bt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,It);try{let qt=E.textures[Mt],pe=qt.format,Ft=qt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ue=Yh(qt);if(ue.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&Y>=0&&Y<=E.height-W&&z.readPixels(U,Y,V,W,ft.convert(pe),ft.convert(Ft),yt)}finally{vt.bindFramebuffer(z.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,V,W,yt,Nt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(U>=0&&U<=E.width-V&&Y>=0&&Y<=E.height-W){let Bt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,It);let qt=E.textures[Mt],pe=qt.format,Ft=qt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ue=Yh(qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.bufferData(z.PIXEL_PACK_BUFFER,yt.byteLength,z.STREAM_READ),z.readPixels(U,Y,V,W,ft.convert(pe),ft.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(z.READ_FRAMEBUFFER,Bt);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await nf(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,yt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ke),z.deleteSync(Ie),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(E.image.width*V),yt=Math.floor(E.image.height*V),Nt=U!==null?U.x:0,Mt=U!==null?U.y:0;jt.setTexture2D(E,0),vt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Nt,Mt,W,yt),vt.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,V=null,W=0,yt=0){let Nt,Mt,It,Bt,qt,pe,Ft,ue,ke,Ie=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(Y!==null)Nt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let xe=Math.pow(2,-W);Nt=Math.floor(E.width*xe),Mt=Math.floor(E.height*xe),E.isDataArrayTexture?It=Ie.depth:E.isData3DTexture?It=Math.floor(Ie.depth*xe):It=1,Bt=0,qt=0,pe=0}V!==null?(Ft=V.x,ue=V.y,ke=V.z):(Ft=0,ue=0,ke=0);let we=ft.convert(U.format),ln=ft.convert(U.type),Ut;U.isData3DTexture?(jt.setTexture3D(U,0),Ut=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(jt.setTexture2DArray(U,0),Ut=z.TEXTURE_2D_ARRAY):(jt.setTexture2D(U,0),Ut=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let vn=vt.getParameter(z.UNPACK_ROW_LENGTH),ve=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),ns=vt.getParameter(z.UNPACK_SKIP_PIXELS),cn=vt.getParameter(z.UNPACK_SKIP_ROWS),_a=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),vt.pixelStorei(z.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,pe);let Ni=E.isDataArrayTexture||E.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let xe=Ht.get(E),Qe=Ht.get(U),kn=Ht.get(xe.__renderTarget),Pe=Ht.get(Qe.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,kn.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<It;$e++)Ni&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,W,pe+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,yt,ke+$e)),z.blitFramebuffer(Bt,qt,Bt+Nt,qt+Mt,Ft,ue,Ft+Nt,ue+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Ht.has(E)){let xe=Ht.get(E),Qe=Ht.get(U);vt.bindFramebuffer(z.READ_FRAMEBUFFER,N),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let kn=0;kn<It;kn++)Ni?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,W,pe+kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,W),is?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,yt,ke+kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,yt),W!==0?z.blitFramebuffer(Bt,qt,Bt+Nt,qt+Mt,Ft,ue,Ft+Nt,ue+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):is?z.copyTexSubImage3D(Ut,yt,Ft,ue,ke+kn,Bt,qt,Nt,Mt):z.copyTexSubImage2D(Ut,yt,Ft,ue,Bt,qt,Nt,Mt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ut,yt,Ft,ue,ke,Nt,Mt,It,we,ln,Ie.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,yt,Ft,ue,ke,Ie.width,Ie.height,It,we,Ie.data):z.texSubImage3D(Ut,yt,Ft,ue,ke,Nt,Mt,It,we,ln,Ie):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,yt,Ft,ue,Nt,Mt,we,ln,Ie.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,yt,Ft,ue,Ie.width,Ie.height,we,Ie.data):z.texSubImage2D(z.TEXTURE_2D,yt,Ft,ue,Nt,Mt,we,ln,Ie);vt.pixelStorei(z.UNPACK_ROW_LENGTH,vn),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,ns),vt.pixelStorei(z.UNPACK_SKIP_ROWS,cn),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,_a),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Ut),vt.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){B=0,k=0,$=null,vt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var uv=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,fv={},wh=i=>fv[i]||=[1,3,5].map(t=>uv(parseInt(i.slice(t,t+2),16)/255)),vs=class{constructor(t=1){this.P=[],this.N=[],this.C=[],this.M=[],this.U=[],this.I=[],this.n=0,this.sd=t*17%97/97,this.a=t*7919>>>0,this.T=[{x:0,y:0,z:0,r:0,s:1,c:1,q:0}]}r(t=0,e=1){this.a=this.a+1831565813>>>0;let n=this.a;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),t+(e-t)*(((n^n>>>14)>>>0)/4294967296)}pick(t){return t[Math.floor(this.r()*t.length)]}at(t,e,n,s,r,a){let o=this.T[this.T.length-1],l=t*o.s,h=n*o.s,u=o.r+(s||0);return this.T.push({x:o.x+l*o.c+h*o.q,y:o.y+e*o.s,z:o.z-l*o.q+h*o.c,r:u,s:o.s*(r||1),c:Math.cos(u),q:Math.sin(u)}),a(this),this.T.pop(),this}v(t,e,n,s,r){let a=this.T[this.T.length-1],o=t[0]*a.s,l=t[2]*a.s;return this.P.push(a.x+o*a.c+l*a.q,a.y+t[1]*a.s,a.z-o*a.q+l*a.c),this.N.push(e[0]*a.c+e[2]*a.q,e[1],-e[0]*a.q+e[2]*a.c),this.C.push(n[0],n[1],n[2]),this.M.push(s[0],s[1],s[2],s[3]),this.U.push(r[0],r[1],r[2],r[3]),this.n++}quad(t,e,n,s,r,a=[0,.8,0,0],o){r=typeof r=="string"?wh(r):r;let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],u=[l[1]*h[2]-l[2]*h[1],l[2]*h[0]-l[0]*h[2],l[0]*h[1]-l[1]*h[0]],f=Math.hypot(...u);if(f<1e-9){let g=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];u=[l[1]*g[2]-l[2]*g[1],l[2]*g[0]-l[0]*g[2],l[0]*g[1]-l[1]*g[0]],f=Math.hypot(...u)||1}u=u.map(g=>g/f);let c=this.T[this.T.length-1].s,m=Math.hypot(...l)*c,d=Math.hypot(...h)*c,x=o||[[0,0,0,0],[m,0,0,0],[m,d,0,0],[0,d,0,0]],p=this.v(t,u,r,a,x[0]);return this.v(e,u,r,a,x[1]),this.v(n,u,r,a,x[2]),this.v(s,u,r,a,x[3]),this.I.push(p,p+1,p+2,p,p+2,p+3),p}box(t,e,n,s,r,a,o,l,h={}){let u=h.skip||"",f=(v,...M)=>u.includes(v)||this.quad(...M,o,l),c=h.b||0;if(!c){f("f",[e,n,r],[t,n,r],[t,s,r],[e,s,r]),f("b",[t,n,a],[e,n,a],[e,s,a],[t,s,a]),f("r",[e,n,a],[e,n,r],[e,s,r],[e,s,a]),f("l",[t,n,r],[t,n,a],[t,s,a],[t,s,r]),f("t",[t,s,a],[e,s,a],[e,s,r],[t,s,r]),h.under&&f("u",[t,n,r],[e,n,r],[e,n,a],[t,n,a]);return}let m=t+c,d=e-c,x=r+c,p=a-c,g=s-c;f("f",[d,n,r],[m,n,r],[m,g,r],[d,g,r]),f("b",[m,n,a],[d,n,a],[d,g,a],[m,g,a]),f("r",[e,n,p],[e,n,x],[e,g,x],[e,g,p]),f("l",[t,n,x],[t,n,p],[t,g,p],[t,g,x]),f("t",[m,s,p],[d,s,p],[d,s,x],[m,s,x]),f("f",[m,n,r],[t,n,x],[t,g,x],[m,g,r]),f("f",[e,n,x],[d,n,r],[d,g,r],[e,g,x]),f("b",[t,n,p],[m,n,a],[m,g,a],[t,g,p]),f("b",[d,n,a],[e,n,p],[e,g,p],[d,g,a]),f("f",[d,g,r],[m,g,r],[m,s,x],[d,s,x]),f("b",[m,g,a],[d,g,a],[d,s,p],[m,s,p]),f("r",[e,g,p],[e,g,x],[d,s,x],[d,s,p]),f("l",[t,g,x],[t,g,p],[m,s,p],[m,s,x]);for(let[v,M,y,S]of[[[e,g,x],[d,g,r],[d,s,x],[d,s,x]],[[m,g,r],[t,g,x],[m,s,x],[m,s,x]],[[d,g,a],[e,g,p],[d,s,p],[d,s,p]],[[t,g,p],[m,g,a],[m,s,p],[m,s,p]]])f("t",v,M,y,S)}cyl(t,e,n,s,r,a,o,l={}){let h=l.n||10,u=l.r2??s,f=l.ax||"y",c=typeof a=="string"?wh(a):a,m=o||[0,.7,0,0],d=(g,v,M)=>{let y=Math.cos(g)*v,S=Math.sin(g)*v;return f==="y"?[t+y,e+M,n-S]:f==="x"?[t+M,e+y,n+S]:[t+y,e+S,n+M]},x=g=>{let v=Math.cos(g),M=Math.sin(g);return f==="y"?[v,(s-u)/r,-M]:f==="x"?[0,v,M]:[v,M,0]},p=this.n;for(let g=0;g<=h;g++){let v=g/h*Math.PI*2;this.v(d(v,s,0),x(v),c,m,[g/h,0,0,0]),this.v(d(v,u,r),x(v),c,m,[g/h,r,0,0])}for(let g=0;g<h;g++){let v=p+g*2;this.I.push(v,v+2,v+3,v,v+3,v+1)}for(let[g,v,M]of[[r,u,1],[0,s,-1]]){if(v<1e-4||M<0&&!l.cap)continue;let y=f==="y"?[0,M,0]:f==="x"?[M,0,0]:[0,0,M],S=this.n;for(let b=0;b<h;b++)this.v(d(b/h*Math.PI*2,v,g),y,c,m,[0,0,0,0]);for(let b=1;b<h-1;b++)M>0?this.I.push(S,S+b,S+b+1):this.I.push(S,S+b+1,S+b)}}ball(t,e,n,s,r,a=[0,.7,0,0],o={}){let l=o.n||8,h=o.k||5,u=o.sy||1,f=o.w||0,c=typeof r=="string"?wh(r):r,m=this.n;for(let d=0;d<=h;d++){let x=d/h*Math.PI;for(let p=0;p<=l;p++){let g=p/l*Math.PI*2,v=1+(f&&d&&d<h?f*Math.sin(p%l*2.4+d*1.7+t*9):0),M=[Math.sin(x)*Math.cos(g),Math.cos(x),-Math.sin(x)*Math.sin(g)];this.v([t+M[0]*s*v,e+M[1]*s*u*v,n+M[2]*s*v],M,c,a,[0,0,0,0])}}for(let d=0;d<h;d++)for(let x=0;x<l;x++){let p=m+d*(l+1)+x,g=p+l+1;this.I.push(p,g,g+1,p,g+1,p+1)}}bar(t,e,n,s,r){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=Math.hypot(...a)||1,l=a.map(m=>m/o),h=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],u=[l[1]*h[2]-l[2]*h[1],l[2]*h[0]-l[0]*h[2],l[0]*h[1]-l[1]*h[0]],f=Math.hypot(...u);u=u.map(m=>m/f*n/2),h=[u[1]*l[2]-u[2]*l[1],u[2]*l[0]-u[0]*l[2],u[0]*l[1]-u[1]*l[0]];let c=(m,d,x)=>[m[0]+u[0]*d+h[0]*x,m[1]+u[1]*d+h[1]*x,m[2]+u[2]*d+h[2]*x];for(let[m,d,x,p]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])this.quad(c(t,m,d),c(e,m,d),c(e,x,p),c(t,x,p),s,r)}face(t,e,n,s,r,a){let o={f:[[n,0,s],[-1,0,0],n-e,[0,0,-1]],b:[[e,0,r],[1,0,0],n-e,[0,0,1]],r:[[n,0,r],[0,0,-1],r-s,[1,0,0]],l:[[e,0,s],[0,0,1],r-s,[-1,0,0]]}[t],[l,h,u,f]=o;return a((c,m,d=0)=>[l[0]+h[0]*c+f[0]*d,m,l[2]+h[2]*c+f[2]*d],u,t)}sheet(t,e,n,s,r,a,o,l,h){return this.quad(t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a),o,l,h)}slab(t,e,n,s,r,a,o,l,h){this.sheet(t,e,n,s,r,o,l,h),this.quad(t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a),l,h),this.quad(t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o),l,h),this.quad(t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a),l,h),this.quad(t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o),l,h)}pane(t,e,n,s,r,a,o=0,l="#8fb0b8",h=.5){let u=n-e,f=r-s,c=this.T[this.T.length-1].s,m=Math.floor(u*c*200)*1e3+Math.floor(f*c*200),d=Math.floor(this.r()*997);this.sheet(t,e,n,s,r,a,l,[1,.05,o/8,h],[[0,0,d,m],[1,0,d,m],[1,1,d,m],[0,1,d,m]])}wall(t,e,n,s,r,a,o,l={}){let h=l.c||"#d8d4ca",u=l.m||[0,.85,0,0],f=(n-e)/a,c=(r-s)/o,[m,d,x,p]=l.in||[.14,.14,.26,.16],g=-(l.dp??.045);for(let v=0;v<o;v++)for(let M=0;M<a;M++){let y=e+M*f,S=s+v*c,b=y+m*f,_=y+f-d*f,w=S+x*c,I=S+c-p*c;if(l.hole&&l.hole(M,v)){this.sheet(t,y,y+f,S,S+c,0,h,u);continue}this.sheet(t,y,y+f,S,w,0,h,u),this.sheet(t,y,y+f,I,S+c,0,h,u),m>.001&&this.sheet(t,y,b,w,I,0,h,u),d>.001&&this.sheet(t,_,y+f,w,I,0,h,u);let R=l.rc||h;this.quad(t(b,w,0),t(_,w,0),t(_,w,g),t(b,w,g),R,u),this.quad(t(b,I,g),t(_,I,g),t(_,I,0),t(b,I,0),R,u),this.quad(t(b,w,g),t(b,I,g),t(b,I,0),t(b,w,0),R,u),this.quad(t(_,w,0),t(_,I,0),t(_,I,g),t(_,w,g),R,u),this.pane(t,b,_,w,I,g,l.kind||0,l.tint,l.rf),l.sill&&this.slab(t,b-.015,_+.015,w-.022,w,0,.03,l.sill,u)}}sign(t,e,n,s,r,a,o,l=.7){this.sheet(t,e,n,s,r,a,"#ffffff",[2,.5,l,0],[[0,0,o,0],[1,0,o,0],[1,1,o,0],[0,1,o,0]])}lamp(t,e,n,s,r,a,o,l){this.slab(t,e-.015,n+.015,s-.015,r+.015,0,a*.8,"#3a3d42",[3,.4,0,.8]),this.sheet(t,e,n,s,r,a,o,[5,.3,l/8,0])}ac(t,e,n,s=0,r=1){this.at(t,e,n,s,r,a=>{a.box(-.09,.09,0,.11,-.05,.05,"#cfd2cc",[3,.5,0,.2],{b:.008}),a.cyl(-.03,.055,-.052,.038,.006,"#5a5f62",[0,.8,0,0],{ax:"z",n:9,cap:1})})}tank(t,e,n,s=1){this.at(t,e,n,0,s,r=>{for(let a of[-.1,.1])for(let o of[-.1,.1])r.bar([a,0,o],[a,.14,o],.022,"#7c8286",[3,.5,0,.6]);r.cyl(0,.14,0,.17,.27,"#dcdad0",[0,.6,0,0],{n:14,cap:1}),r.cyl(0,.41,0,.17,.06,"#c9c7bd",[0,.6,0,0],{n:14,r2:.03})})}hut(t,e,n,s,r,a,o){this.box(t-s/2,t+s/2,e,e+a,n-r/2,n+r/2,o,[0,.85,0,0],{b:.01}),this.box(t-s/2-.02,t+s/2+.02,e+a,e+a+.025,n-r/2-.02,n+r/2+.02,"#6b7074",[0,.8,0,0]),this.face("b",t-s/2,t+s/2,n-r/2,n+r/2,(l,h)=>this.slab(l,h/2-.05,h/2+.05,e,e+.2,0,.012,"#5d7886",[3,.5,0,.3]))}parapet(t,e,n,s,r,a,o,l=.05,h="#868a84",u=[0,.85,0,0]){this.quad([t,r,s],[e,r,s],[e,r,n],[t,r,n],h,[0,.95,0,0]),this.box(t,e,r-.02,r+a,n,n+l,o,u,{b:.008}),this.box(t,e,r-.02,r+a,s-l,s,o,u,{b:.008}),this.box(t,t+l,r-.02,r+a,n+l,s-l,o,u,{b:.008}),this.box(e-l,e,r-.02,r+a,n+l,s-l,o,u,{b:.008})}fence(t,e,n,s,r,a,o="#e8ebec",l=.09){let h=[3,.4,0,.5],u=(f,c)=>{let m=Math.hypot(c[0]-f[0],c[2]-f[2]),d=Math.max(1,Math.round(m/l));for(let x=0;x<=d;x++){let p=x/d,g=f[0]+(c[0]-f[0])*p,v=f[2]+(c[2]-f[2])*p;this.bar([g,r,v],[g,r+a,v],.008,o,h)}for(let x of[.5,1])this.bar([f[0],r+a*x,f[2]],[c[0],r+a*x,c[2]],.012,o,h)};u([t,0,n],[e,0,n]),u([t,0,s],[e,0,s]),u([t,0,n],[t,0,s]),u([e,0,n],[e,0,s])}tree(t,e,n,s,r){this.cyl(t,e,n,s*.05,s*.45,"#6b4a34",[0,.95,0,0],{n:6,r2:s*.03});let a=r||this.pick(["#4f8038","#5f8f3c","#3f7038","#6f9a44"]);for(let o=0;o<4;o++)this.ball(t+this.r(-.17,.17)*s,e+s*this.r(.5,.82),n+this.r(-.17,.17)*s,s*this.r(.2,.3),a,[8,.95,0,0],{n:7,k:5,w:.14})}bush(t,e,n,s,r,a,o="#4d7a3a"){this.box(t,e,n,n+s,r,a,o,[8,.95,0,0],{b:Math.min(s*.4,.03)})}gable(t,e,n,s,r,a,o,l=.1,h="z",u="#e8dfcc",f=[7,.55,0,.1]){this.at((t+e)/2,r,(n+s)/2,h==="z"?0:Math.PI/2,1,c=>{let m=(h==="z"?e-t:s-n)/2,d=(h==="z"?s-n:e-t)/2,x=a/m,p=m+l,g=-l*x,v=d+l,M=.035;for(let y of[1,-1]){let S=[y*p,g,y*v],b=[y*p,g,-y*v],_=[0,a,-y*v],w=[0,a,y*v],I=R=>[R[0],R[1]+M,R[2]];c.quad(I(S),I(b),I(_),I(w),o,f),c.quad(b,S,w,_,"#8a8072",[0,.9,0,0]),c.quad(S,b,I(b),I(S),o,[0,.7,0,0]),c.quad(w,S,I(S),I(w),o,[0,.7,0,0]),c.quad(b,_,I(_),I(b),o,[0,.7,0,0]),c.quad([y*-m,0,y*d],[y*m,0,y*d],[0,a,y*d],[0,a,y*d],u,[10,.9,0,0])}c.cyl(0,a+M*.8,-v,.03,v*2,o,[0,.6,0,0],{ax:"z",n:7,cap:1})})}done(){let t=this.n,e=a=>Float32Array.from(a),n=new Uint8Array(t*4);for(let a=0;a<t;a++){for(let o=0;o<3;o++)n[a*4+o]=Math.round(Math.sqrt(Math.min(1,this.C[a*3+o]))*255);n[a*4+3]=255}let s=new Uint8Array(t*4);for(let a=0;a<t;a++)s[a*4]=this.M[a*4],s[a*4+1]=this.M[a*4+1]*255,s[a*4+2]=this.M[a*4+2]*255,s[a*4+3]=this.M[a*4+3]*255;let r=new Int8Array(t*4);for(let a=0;a<t;a++)for(let o=0;o<3;o++)r[a*4+o]=Math.round(this.N[a*3+o]*127);return{n:t,p:e(this.P),nn:r,c:n,m:s,u:e(this.U),i:Uint32Array.from(this.I)}}};var Ae={biru:{n:"\u3075\u3064\u3046\u306E\u30D3\u30EB",h:5.2,w:2.3,l:3.2,fl:14,grip:1,turn:2.5,roll:1,sway:.56,hz:.95,m:1,mul:1,d:"\u99C5\u524D\u306B\u3042\u3063\u305F\u5341\u56DB\u968E\u5EFA\u3066\u3002\u307E\u3060\u3001\u30ED\u30FC\u30F3\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002",st:0},konbini:{n:"\u30B3\u30F3\u30D3\u30CB",h:1.15,w:2.6,l:2.9,fl:1,grip:1.25,turn:3.1,roll:1.1,sway:.1,hz:2.6,m:.35,mul:.8,d:"\u5C0F\u307E\u308F\u308A\u304C\u3001\u304D\u304F\u3002\u8D70\u308A\u306A\u304C\u3089\u3001\u304A\u3067\u3093\u3082\u8CB7\u3048\u308B\u3002",st:3},ie:{n:"\u4E00\u8ED2\u5BB6",h:1.9,w:2.2,l:2.5,fl:2,grip:1.1,turn:3.2,roll:.9,sway:.22,hz:2,m:.3,mul:.85,d:"\u8EFD\u304F\u3066\u3001\u3088\u304F\u3059\u3079\u308B\u3002\u4E09\u5341\u4E94\u5E74\u30ED\u30FC\u30F3\u3002",st:8},gakko:{n:"\u5B66\u6821",h:2.4,w:2.4,l:5.4,fl:4,grip:1,turn:1.75,roll:1,sway:.24,hz:1.7,m:.9,mul:1.15,d:"\u3068\u306B\u304B\u304F\u3001\u9577\u3044\u3002\u66F2\u304C\u308B\u3068\u304D\u306F\u3001\u9060\u8DB3\u306E\u3064\u3082\u308A\u3067\u3002",st:15},mansion:{n:"\u30DE\u30F3\u30B7\u30E7\u30F3",h:6.2,w:2,l:4.3,fl:16,grip:1,turn:2,roll:1,sway:.66,hz:.85,m:1.2,mul:1.25,d:"\u767E\u4E8C\u5341\u4E16\u5E2F\u3002\u6D17\u6FEF\u7269\u306F\u3001\u3068\u308A\u3053\u3093\u3067\u304B\u3089\u3002",st:24},office:{n:"\u30AA\u30D5\u30A3\u30B9\u30D3\u30EB",h:9.2,w:2.5,l:3.5,fl:25,grip:1.05,turn:2.3,roll:.95,sway:.8,hz:.66,m:1.6,mul:1.5,d:"\u4E8C\u5341\u4E94\u968E\u3001\u7DCF\u30AC\u30E9\u30B9\u5F35\u308A\u3002\u4F1A\u8B70\u306F\u3001\u7D9A\u3044\u3066\u3044\u308B\u3002",st:34},shiro:{n:"\u304A\u57CE",h:4.6,w:3.5,l:3.7,fl:5,grip:1.15,turn:2.1,roll:1.15,sway:.45,hz:1.1,m:1.8,mul:1.35,d:"\u7BC9\u56DB\u767E\u5E74\u3002\u307E\u3055\u304B\u3001\u8D70\u308B\u3068\u306F\u3002",st:45},tower:{n:"\u5DE8\u5927\u30BF\u30EF\u30FC",h:14.5,w:2.5,l:2.5,fl:3,grip:.95,turn:2.6,roll:.9,sway:1,hz:.46,m:1.1,mul:1.9,d:"\u9AD8\u3055\u3001\u767E\u516D\u5341\u30E1\u30FC\u30C8\u30EB\u3002\u30CF\u30F3\u30C9\u30EB\u306F\u3001\u305D\u3063\u3068\u5207\u308B\u3053\u3068\u3002",st:57},pyramid:{n:"\u30D4\u30E9\u30DF\u30C3\u30C9",h:3,w:4.5,l:4.5,fl:0,grip:.7,turn:1.7,roll:.55,sway:.04,hz:3,m:4,mul:1.4,d:"\u56DB\u5343\u4E94\u767E\u5E74\u3076\u308A\u306B\u3001\u52D5\u3044\u305F\u3002\u6B62\u307E\u308B\u6C17\u306F\u3001\u306A\u3044\u3002",st:70},toshi:{n:"\u79FB\u52D5\u5F0F\u90FD\u5E02",h:7.6,w:4.7,l:6.4,fl:20,grip:1,turn:1.45,roll:.8,sway:.55,hz:.7,m:6,mul:1.8,d:"\u4EBA\u53E3\u3001\u4E8C\u4E07\u4EBA\u3002\u5E02\u9577\u3082\u3001\u4E57\u3063\u3066\u3044\u308B\u3002",st:84}},Kn=Object.keys(Ae),Mn=[{k:"eki",n:"\u99C5\u524D",look:"day",mu:1,g:1,song:"a1",d:"\u514D\u8A31\u3092\u3068\u3063\u305F\u3070\u304B\u308A\u306E\u3001\u30D3\u30EB\u3078\u3002"},{k:"rittai",n:"\u7ACB\u4F53\u99D0\u8ECA\u5834",look:"dusk",mu:1,g:1,song:"a2",d:"\u9AD8\u3055\u5236\u9650\u306F\u3001\u3082\u3046\u610F\u5473\u304C\u306A\u3044\u3002"},{k:"minato",n:"\u591C\u306E\u6E2F",look:"night",mu:.88,g:1,song:"a3",d:"\u6D77\u306B\u843D\u3061\u308B\u3068\u3001\u4FDD\u967A\u304C\u304D\u304B\u306A\u3044\u3002"},{k:"kita",n:"\u5317\u56FD",look:"snow",mu:.2,g:1,song:"a4",d:"\u30D6\u30EC\u30FC\u30AD\u306F\u3001\u6C17\u4F11\u3081\u3002"},{k:"tensai",n:"\u5929\u707D",look:"storm",mu:.8,g:1,song:"a5",d:"\u305D\u308C\u3067\u3082\u3001\u505C\u3081\u308B\u3002"},{k:"tsuki",n:"\u6708\u9762",look:"moon",mu:.42,g:.165,song:"a6",d:"\u91CD\u3055\u306F\u3001\u516D\u5206\u306E\u4E00\u3002\u6163\u6027\u306F\u3001\u305D\u306E\u307E\u307E\u3002"}],Jn=[{n:"\u306F\u3058\u3081\u3066\u306E\u99D0\u8ECA",s:"\u5F15\u3063\u3071\u3063\u3066\u3001\u306F\u306A\u3059",start:[0,15,0],slot:[0,-5,0],b:[-10,-13,10,21],par:2},{n:"\u304A\u3068\u306A\u308A\u3055\u3093",s:"\u4E21\u3069\u306A\u308A\u306B\u3001\u5F53\u3066\u306A\u3044",start:[2.5,16,0],slot:[-1,-7,0],nb:[["L","biru"],["R","konbini"]],b:[-11,-14,11,22],par:2},{n:"\u76F4\u89D2\u306B\u3001\u5165\u308C\u308B",s:"\u8D70\u308A\u306A\u304C\u3089\u3001\u5DE6\u53F3\u306B\u5F15\u304F",start:[-6,17,0],slot:[6,-6,90],nb:[["L","ie"],["R","biru"]],b:[-12,-15,13,23],par:3},{n:"\u7E26\u5217\u99D0\u8ECA",s:"\u524D\u3068\u5F8C\u308D\u306F\u3001\u4ED6\u4EBA\u306E\u30D3\u30EB",start:[-1.5,18,0],slot:[4.6,-6,0],nb:[["F","biru"],["B","mansion"]],b:[-7,-20,9,24],par:3},{n:"\u3046\u3057\u308D\u3078\u3001\u307E\u3044\u308A\u307E\u3059",s:"\u524D\u3078\u5F15\u3063\u3071\u308B\u3068\u3001\u30D0\u30C3\u30AF\u3059\u308B",start:[0,-9,0],slot:[0,11,0],nb:[["L","mansion"],["R","ie"]],b:[-11,-16,11,18],par:2},{n:"\u88CF\u901A\u308A\u306ES\u5B57",s:"\u6025\u306B\u66F2\u304C\u308B\u3068\u3001\u4E0A\u304C\u3086\u308C\u308B",start:[-6.5,21,0],slot:[6.5,-15,0],nb:[["L","konbini"]],wall:[[-5,9,13,1.4,1.3,"wall"],[5,-3,13,1.4,1.3,"wall"]],b:[-12,-21,12,26],par:4},{n:"\u5742\u3092\u306E\u307C\u308B",s:"\u52E2\u3044\u304C\u3001\u8DB3\u308A\u306A\u3044\u3068\u623B\u308B",start:[0,18,0],slot:[0,-9,0],deck:[[-5,0,5,9,0,2.2,"z"],[-10,-16,10,0,2.2]],nb:[["L","ie"],["R","konbini"]],b:[-12,-18,12,24],par:2},{n:"\u3068\u306A\u308A\u306E\u5C4B\u4E0A\u3078",s:"\u52A9\u8D70\u3092\u3064\u3051\u3066\u3001\u98DB\u3076",start:[0,22,0],slot:[0,-13,0],deck:[[-6,9,6,26,2.2],[-5,5,5,9,2.2,3,"z"],[-8,-19,8,.5,1.6]],void:1,land:[],b:[-12,-20,12,28],drop:"pit",par:2},{n:"\u307E\u304C\u308B\u5742",s:"\u5742\u306E\u4E0A\u306F\u3001\u3059\u3050\u5DE6",start:[7,19,0],slot:[-8,-8,270],deck:[[3,2,11,11,0,2.2,"z"],[-13,-14,11,2,2.2]],nb:[["L","biru"]],b:[-14,-16,13,25],par:3},{n:"\u5C4B\u4E0A\u306E\u3001\u306F\u3057\u3063\u3053",s:"\u624B\u3059\u308A\u306F\u3001\u5DE5\u4E8B\u4E2D",start:[0,18,0],slot:[0,-11,0],deck:[[-7,-13.6,7,23,3.4]],land:[],void:1,drop:"pit",b:[-13,-20,13,26],par:2},{n:"\u56DE\u308B\u5E8A",s:"\u56DE\u3063\u3066\u3044\u308B\u9593\u306B\u3001\u306E\u3063\u3066\u51FA\u308B",start:[0,19,0],slot:[10.5,0,90],spin:[0,0,5.4,.62],nb:[["L","ie"],["R","ie"]],b:[-10,-10,15,25],par:3},{n:"\u6700\u4E0A\u968E\u3001\u7A7A\u8ECA\u3042\u308A",s:"\u4E09\u3064\u306E\u5742\u3092\u3001\u3064\u306A\u3050",start:[-8,21,0],slot:[0,-17,90],deck:[[-12,6,-4,14,0,2,"z"],[-12,-2,-4,6,2],[-4,-2,4,6,2,4,"x"],[4,-9,12,6,4],[4,-13,12,-9,4],[-9,-21,12,-13,4]],land:[[-13,14,13,27]],void:1,drop:"pit",nb:[],b:[-14,-23,14,27],par:5},{n:"\u5CB8\u58C1",s:"\u767D\u7DDA\u306E\u3080\u3053\u3046\u306F\u3001\u6D77",start:[-3,18,0],slot:[2,-10,0],land:[[-12,-13,12,24]],void:1,drop:"sea",nb:[["L","konbini"]],b:[-12,-13,12,24],par:2},{n:"\u30B3\u30F3\u30C6\u30CA\u901A\u308A",s:"\u901A\u308C\u308B\u5E45\u306F\u3001\u304E\u308A\u304E\u308A",start:[-8,21,0],slot:[8,-12,0],wall:[[-1,12,3,12,1.6,"cont"],[-10.6,2,3,3,1.6,"cont"],[1.2,-2.5,3,9,1.6,"cont"],[10.8,7,2.4,3,1.6,"cont"]],nb:[["R","ie"]],b:[-12,-18,13,26],par:4},{n:"\u30D5\u30A7\u30EA\u30FC\u306B\u4E57\u308B",s:"\u8239\u306F\u3001\u5F85\u3063\u3066\u304F\u308C\u306A\u3044",start:[0,20,0],slot:[0,-10,0],land:[[-11,2,11,26]],ferry:{r:[-5,-15,5,2],a:[5.5,0],T:7},void:1,drop:"sea",b:[-13,-16,13,26],par:2},{n:"\u8DF3\u306D\u6A4B",s:"\u6A4B\u306F\u3001\u4E0A\u304C\u3063\u305F\u307E\u307E",start:[0,25,0],slot:[3.5,-15,0],land:[[-9,11,9,30],[-10,-21,10,-1]],deck:[[-4,5.5,4,12,0,1.6,"z"]],void:1,drop:"sea",nb:[["L","mansion"]],b:[-11,-21,11,30],par:3},{n:"\u30AF\u30EC\u30FC\u30F3\u306E\u4E0B",s:"\u3086\u308C\u308B\u8377\u7269\u3092\u3001\u3088\u3051\u3066",start:[0,21,0],slot:[0,-13,0],mov:[{x:0,z:8,w:4.6,d:1.7,h:2.4,ax:6.2,az:0,T:4.4,k:"load"},{x:0,z:-2,w:4.6,d:1.7,h:2.4,ax:6.2,az:0,T:3.6,p:2.2,k:"load"}],nb:[["L","biru"],["R","biru"]],b:[-12,-19,12,26],par:2},{n:"\u53F0\u8239\u306E\u3001\u7E26\u5217",s:"\u3086\u308C\u308B\u8239\u306E\u3001\u3059\u304D\u307E\u3078",start:[-4,21,0],slot:[5,-9,0],land:[[-10,6,10,26]],deck:[[-8,-20,8,6.4,.02]],bob:1,void:1,drop:"sea",nb:[["F","konbini"],["B","ie"]],b:[-12,-20,12,26],par:3},{n:"\u6C37\u4E0A\u99D0\u8ECA",s:"\u65E9\u3081\u306B\u3001\u306F\u306A\u3059",start:[0,18,0],slot:[0,-8,0],b:[-13,-18,13,24],par:2},{n:"\u6C37\u306E\u3001\u76F4\u89D2",s:"\u6A2A\u3092\u5411\u3044\u3066\u3001\u3059\u3079\u308B",start:[-7,17,0],slot:[6,-6,90],nb:[["L","ie"],["R","konbini"]],b:[-14,-16,14,23],par:3},{n:"\u96EA\u3060\u308B\u307E\u901A\u308A",s:"\u753A\u5185\u4F1A\u306E\u3001\u529B\u4F5C\u3067\u3059",start:[0,21,0],slot:[0,-14,0],prop:[["yuki",-3,9],["yuki",3.4,6],["yuki",0,0],["yuki",-5,-3],["yuki",4.6,-6],["yuki",-2.8,-9]],b:[-12,-19,12,26],par:3},{n:"\u6C37\u306E\u3001\u7E26\u5217",s:"\u6B62\u307E\u308B\u306E\u306F\u3001\u58C1\u3067\u306F\u306A\u304F\u7DDA",start:[-3,20,0],slot:[6,-6,0],nb:[["F","biru"],["B","biru"]],b:[-12,-20,11,26],par:4},{n:"\u9664\u96EA\u8ECA\u304C\u3001\u901A\u308A\u307E\u3059",s:"\u3080\u3053\u3046\u306B\u3001\u60AA\u6C17\u306F\u306A\u3044",start:[0,20,0],slot:[0,-11,0],mov:[{x:0,z:5,w:3,d:1.6,h:1.3,ax:9,az:0,T:9,k:"plow"},{x:0,z:-4,w:3,d:1.6,h:1.3,ax:9,az:0,T:7,p:3,k:"plow"}],nb:[["L","konbini"],["R","ie"]],b:[-13,-18,13,26],par:2},{n:"\u30B8\u30E3\u30F3\u30D7\u53F0\u306E\u3001\u3075\u3082\u3068",s:"\u3082\u3046\u3001\u6B62\u307E\u3089\u306A\u3044",start:[0,25,0],slot:[0,-14,0],deck:[[-5,18,5,30,4.2],[-5,6,5,18,4.2,.4,"z"],[-5,4,5,6,.4,.9,"z"]],b:[-12,-21,12,30],par:2},{n:"\u5F37\u98A8",s:"\u98A8\u306F\u3001\u53F3\u304B\u3089\u5DE6\u3078",start:[4,19,0],slot:[0,-9,0],wind:[-3.1,0,.35],nb:[["L","biru"]],b:[-13,-17,13,25],par:2},{n:"\u5730\u9707",s:"\u3086\u308C\u306E\u3001\u5408\u9593\u306B",start:[0,18,0],slot:[0,-9,0],quake:1,nb:[["L","biru"],["R","mansion"]],b:[-12,-17,12,24],par:3},{n:"\u53F0\u98A8\u306E\u3001\u76EE",s:"\u98A8\u3080\u304D\u304C\u3001\u56DE\u3063\u3066\u3044\u304F",start:[-6,19,0],slot:[6,-9,45],wind:[3.4,0,.3,.55],nb:[["R","ie"]],b:[-13,-17,13,25],par:3},{n:"\u5730\u5272\u308C",s:"\u843D\u3061\u308B\u304B\u3001\u98DB\u3076\u304B",start:[0,23,0],slot:[-3,-14,0],land:[[-12,8,12,28],[-12,-20,12,3.4]],deck:[[-4,7.8,4,11.4,0,.9,"z",1]],quake:.5,void:1,drop:"pit",nb:[["R","biru"]],b:[-12,-20,12,28],par:3},{n:"\u7ADC\u5DFB",s:"\u8FD1\u3065\u304F\u3068\u3001\u3082\u3063\u3066\u3044\u304B\u308C\u308B",start:[0,21,0],slot:[0,-14,0],twist:{x:0,z:1,r:8,f:11,ax:6,T:8},nb:[["L","ie"],["R","ie"]],b:[-13,-20,13,26],par:3},{n:"\u5674\u706B",s:"\u8D64\u3044\u4E38\u306B\u3001\u5CA9\u304C\u843D\u3061\u308B",start:[0,21,0],slot:[0,-13,0],rocks:1,nb:[["L","mansion"],["R","shiro"]],b:[-12,-20,12,26],par:2},{n:"\u6708\u9762\u99D0\u8ECA",s:"\u8EFD\u3044\u306E\u306B\u3001\u6B62\u307E\u3089\u306A\u3044",start:[0,18,0],slot:[0,-9,0],b:[-14,-18,14,24],par:2},{n:"\u30AF\u30EC\u30FC\u30BF\u30FC",s:"\u304F\u307C\u307F\u306B\u3001\u306E\u307E\u308C\u308B",start:[-7,20,0],slot:[6,-11,0],bowl:[[0,4,6.4,1.7]],nb:[["L","ie"]],b:[-14,-18,14,26],par:3},{n:"\u3075\u308F\u308A\u3068\u3001\u98DB\u3076",s:"\u3044\u3061\u3069\u6D6E\u3044\u305F\u3089\u3001\u3057\u3070\u3089\u304F\u4E0B\u308A\u306A\u3044",start:[0,25,0],slot:[0,-19,0],land:[[-9,10,9,30],[-9,-34,9,-8]],deck:[[-4,9.8,4,14,0,1,"z"]],void:1,drop:"space",b:[-12,-34,12,30],par:2},{n:"\u5B87\u5B99\u6E2F",s:"\u624B\u3059\u308A\u306F\u3001\u306A\u3044\u3002\u7A7A\u6C17\u3082\u3001\u306A\u3044",start:[-6,19,0],slot:[6,-9,90],land:[[-10,-2,-2,24],[-10,-13,11,-2]],void:1,drop:"space",b:[-13,-16,13,26],par:4},{n:"\u30D6\u30E9\u30C3\u30AF\u30DB\u30FC\u30EB",s:"\u6B62\u307E\u308B\u3068\u3001\u3059\u308F\u308C\u308B",start:[-6,20,0],slot:[6,-11,0],hole:{x:0,z:4,r:1.7,f:26},nb:[["R","konbini"]],b:[-14,-18,14,26],par:3},{n:"\u6700\u5F8C\u306E\u3001\u4E00\u53F0\u5206",s:"\u5B87\u5B99\u3067\u3001\u3044\u3061\u3070\u3093\u72ED\u3044",start:[0,28,0],slot:[0,-19,0],m:.55,wall:[[-7,14,9,1.6,1.4,"rock"],[7,4,9,1.6,1.4,"rock"],[-7,-6,9,1.6,1.4,"rock"]],nb:[["L","toshi"],["R","pyramid"]],b:[-12,-26,12,34],par:4}];var wM=Jn.length,Th=[[0,"\u9055\u53CD\u99D0\u8ECA",0],[1,"\u99D0\u8ECA",1],[5200,"\u540D\u99D0\u8ECA",2],[7600,"\u795E\u99D0\u8ECA",3]],Gf=i=>i>=7600?3:i>=5200?2:1,pi=i=>{if(i=Math.round(i),i<1)return"0\u5186";let t=Math.floor(i/1e4),e=i%1e4;return(t?`${t}\u5104`:"")+(e?`${e.toLocaleString("ja-JP")}\u4E07`:"")+"\u5186"},Vf=1e5,Ii=[[0,"\u4EEE\u514D\u8A31"],[4,"\u82E5\u8449\u30DE\u30FC\u30AF"],[12,"\u30D3\u30EB\u6301\u3061"],[24,"\u512A\u826F\u904B\u8EE2\u8005"],[38,"\u7E26\u5217\u306E\u9B3C"],[54,"\u4E00\u7D1A\u30D3\u30EB\u904B\u8EE2\u58EB"],[72,"\u4F1D\u8AAC\u306E\u8A98\u5C0E\u54E1"],[90,"\u8857\u3092\u52D5\u304B\u3059\u8005"],[108,"\u99D0\u8ECA\u795E"]],Qs=i=>{let t=0;return Ii.forEach((e,n)=>{i>=e[0]&&(t=n)}),t},Pi=i=>Object.values(i.st).reduce((t,e)=>t+(e.s||0),0),Eh=(i,t)=>{let e=0;for(let n=t*6;n<t*6+6;n++)i.st[n]?.s&&e++;return e},Cn=(i,t)=>t===0||Eh(i,t-1)>=4,_s=(i,t)=>Pi(i)>=Ae[t].st,wl=[["first","\u306F\u3058\u3081\u3066\u306E\u99D0\u8ECA","\u30D3\u30EB\u3092\u30011\u68DF \u505C\u3081\u308B",i=>i.parks>=1],["one","\u4E00\u767A\u3067\u3001\u505C\u3081\u305F","1\u56DE\u306E\u64CD\u4F5C\u3060\u3051\u3067\u99D0\u8ECA\u3059\u308B",i=>i.one>=1],["perf","\u5BF8\u5206\u305F\u304C\u308F\u305A","\u5B8C\u74A7\u306A\u99D0\u8ECA\u3092\u3059\u308B",i=>i.perf>=1],["perf10","\u5B9A\u898F\u3001\u3044\u3089\u305A","\u5B8C\u74A7\u306A\u99D0\u8ECA\u3092 10\u56DE",i=>i.perf>=10],["drift","\u6A2A\u304B\u3089\u3001\u5931\u793C","\u3059\u3079\u3063\u305F\u307E\u307E\u99D0\u8ECA\u3059\u308B",i=>i.din>=1],["drift50","\u6A2A\u304C\u3001\u6B63\u9762","\u5408\u8A08 1\u30AD\u30ED \u3059\u3079\u308B",i=>i.drift*11>=1e3],["angle","\u76F4\u89D2\u30C9\u30EA\u30D5\u30C8","90\u5EA6\u3061\u304B\u304F \u6A2A\u3092\u5411\u3044\u3066\u3059\u3079\u308B",i=>i.dmax>1.35],["near","\u7D19\u4E00\u91CD","\u3068\u306A\u308A\u306E\u30D3\u30EB\u3092 \u30AE\u30EA\u30AE\u30EA\u3067\u304B\u308F\u3059",i=>i.near>=1],["near30","\u5857\u88C5\u306E\u3001\u539A\u307F\u3076\u3093","\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3059 30\u56DE",i=>i.near>=30],["clean","\u7121\u4E8B\u6545","\u4FEE\u7406\u8CBB 0\u5186\u3067 10\u56DE \u99D0\u8ECA\u3059\u308B",i=>i.clean>=10],["cost","\u6841\u304C\u3001\u3061\u304C\u3046","1\u56DE\u3067 \u4FEE\u7406\u8CBB 1\u5104\u5186\u3092\u3053\u3048\u308B",i=>i.maxCost>=1e4],["broke","\u5012\u7523","\u4FEE\u7406\u8CBB\u3067 \u4F1A\u793E\u3092\u3064\u3076\u3059",i=>i.dead.broke>=1],["topple","\u6A2A\u306B\u306A\u308A\u307E\u3057\u305F","\u30D3\u30EB\u3092\u3001\u5012\u3059",i=>i.dead.topple>=1],["fall","\u4E00\u968E\u304C\u3001\u4E0A","\u30D3\u30EB\u3054\u3068\u3001\u843D\u3061\u308B",i=>i.dead.fall>=1],["hole","\u4E8B\u8C61\u306E\u5730\u5E73\u9762","\u30D6\u30E9\u30C3\u30AF\u30DB\u30FC\u30EB\u306B \u5438\u3044\u3053\u307E\u308C\u308B",i=>i.dead.hole>=1],["air","\u96E2\u9678","2\u79D2\u4EE5\u4E0A \u7A7A\u3092\u98DB\u3076",i=>i.air>=2],["yuki","\u753A\u5185\u4F1A\u306B\u3001\u8B1D\u7F6A","\u96EA\u3060\u308B\u307E\u3092 10\u4F53 \u3053\u308F\u3059",i=>i.yuki>=10],["cars","\u8E0F\u3093\u3067\u306F\u3001\u3044\u306A\u3044","\u5C0F\u3055\u306A\u8ECA\u3092 200\u53F0 \u306F\u3058\u304F",i=>i.cars>=200],["kana","\u514D\u8A31\u7686\u4F1D","\u3059\u3079\u3066\u306E\u5834\u6240\u3092 \u3072\u3089\u304F",i=>Cn(i,5)],["all","\u3069\u3053\u3067\u3082\u3001\u505C\u307E\u308B","36\u306E\u99D0\u8ECA\u5834\u3092 \u305C\u3093\u3076\u30AF\u30EA\u30A2",i=>Object.values(i.st).filter(t=>t.s).length>=36],["s3","\u795E\u306F\u3001\u7D30\u90E8\u306B\u505C\u307E\u308B","\u661F3\u3064\u3092 12\u304B\u6240",i=>Object.values(i.st).filter(t=>t.s>=3).length>=12],["tower","\u767E\u516D\u5341\u30E1\u30FC\u30C8\u30EB\u306E\u3001\u5EA6\u80F8","\u5DE8\u5927\u30BF\u30EF\u30FC\u3067 \u99D0\u8ECA\u3059\u308B",i=>i.by.tower>=1],["pyr","\u738B\u306E\u3001\u7E26\u5217","\u30D4\u30E9\u30DF\u30C3\u30C9\u3067 \u99D0\u8ECA\u3059\u308B",i=>i.by.pyramid>=1],["city","\u5E02\u9577\u3001\u7740\u304D\u307E\u3057\u305F","\u79FB\u52D5\u5F0F\u90FD\u5E02\u3067 \u99D0\u8ECA\u3059\u308B",i=>i.by.toshi>=1],["god","\u5168\u5236\u8987","\u661F\u3092 \u305C\u3093\u3076\u96C6\u3081\u308B",i=>Pi(i)>=108]],Hf=[["\u3044\u3064\u3082\u306E\u9053\u304C\u3001\u3044\u3064\u3082\u306E\u901F\u3055\u3067\u306F\u306A\u3044",{}],["\u4ECA\u65E5\u306F\u3001\u5168\u90E8\u51CD\u3063\u3066\u3044\u308B",{ice:1}],["\u4ECA\u65E5\u306F\u3001\u98A8\u304C\u5F37\u3044",{wind:2.6}],["\u4ECA\u65E5\u306F\u3001\u5DE6\u304B\u3089\u98A8",{wind:-2.6}]];function tr(i=new Date){let t=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,e=2166136261;for(let l of t)e=Math.imul(e^l.charCodeAt(0),16777619)>>>0;let n=[1,2,3,4,6,8,12,16,19,20,22,24,25,26,30,31,33],s=n[e%n.length],r=s/6|0,a=["konbini","ie","gakko","mansion","office","shiro","pyramid","biru"][(e>>>8)%8],o=(e>>>14)%4;return(r===3||r===5)&&(o=o%2?0:2),{key:t,stage:s,b:a,rule:Hf[o][0],mod:Hf[o][1],seed:e%9999}}var Wf={topple:["\u5012\u58CA","\u66F2\u304C\u308A\u3059\u304E\u307E\u3057\u305F"],fall:["\u843D\u4E0B","\u767D\u7DDA\u306E\u3001\u3080\u3053\u3046\u5074\u3078"],hole:["\u6D88\u5931","\u8FD1\u3065\u304D\u3059\u304E\u307E\u3057\u305F"],broke:["\u5012\u7523","\u4FEE\u7406\u8CBB\u304C 10\u5104\u5186\u3092 \u3053\u3048\u307E\u3057\u305F"],tow:["\u30EC\u30C3\u30AB\u30FC\u79FB\u52D5","4\u56DE\u3068\u3082\u3001\u308F\u304F\u306E\u5916\u3067\u3057\u305F"],time:["\u6642\u9593\u304E\u308C","\u9589\u9928\u306E\u6642\u9593\u3067\u3059"]};var Tl=[],Ah={},Re=(i,t="#f4f2ea",e="#1b2a44",n=4,s=1,r={})=>{let a=i+t+e+n+s+(r.sub||"");return Ah[a]===void 0&&(Ah[a]=Tl.length,Tl.push({t:i,bg:t,fg:e,w:n,h:s,...r})),Ah[a]},be=[10,.9,0,0],Pt=[3,.38,0,.7],se=[0,.6,0,0],er=[10,.95,0,0],en=.5;function mi(i,t,e,n={}){let s=n.r||.4,r=s*.62,a=t/2,o=e/2,l=n.n||Math.max(2,Math.round(e/1.05)),h=[],u=n.c||"#33373d";i.box(-a+.1,a-.1,r,en,-o+.06,o-.06,u,Pt,{under:1,b:.02}),i.box(-a,a,en-.07,en,-o,o,n.trim||"#4a4f57",Pt,{b:.012});for(let c=0;c<l;c++){let m=-o+s*.95+(e-s*1.9)*(l>1?c/(l-1):.5);for(let d of[-1,1])h.push({x:d*(a-.06),z:m,r:s,s:d,st:c<l/2?1-c/Math.max(1,l/2):-.35*((c+1)/l),i:c});i.cyl(-a+.16,s,m,.07,t-.32,"#23262b",Pt,{ax:"x",n:8})}i.box(-a-.02,a+.02,.2,.37,-o-.14,-o-.02,"#c9ced3",Pt,{b:.02,under:1}),i.box(-a-.02,a+.02,.2,.37,o+.02,o+.14,"#c9ced3",Pt,{b:.02,under:1});for(let c of[-1,1])i.box(c*a*.5-.05,c*a*.5+.05,.23,.35,-o-.04,-o+.1,"#33373d",Pt),i.box(c*a*.5-.05,c*a*.5+.05,.23,.35,o-.1,o+.04,"#33373d",Pt);i.face("f",-a,a,-o-.02,o,(c,m)=>{for(let d of[0,1]){let x=d?m-.42:.1;i.lamp(c,x,x+.32,.385,en+.1,.05,"#fff3d8",1),i.lamp(c,d?m-.09:.02,d?m-.02:.09,.385,en+.1,.05,"#ff9a1e",d?3:4)}for(let d=0;d<5;d++)i.slab(c,m/2-.34,m/2+.34,.39+d*.038,.407+d*.038,0,.03,"#aeb4ba",Pt)}),i.face("b",-a,a,-o,o+.02,(c,m)=>{for(let d of[0,1]){let x=d?m-.4:.1;i.lamp(c,x,x+.3,.39,en+.06,.05,"#ff2a1a",2),i.lamp(c,d?m-.54:.42,d?m-.43:.53,.39,en+.06,.05,"#fff6e8",5),i.lamp(c,d?m-.09:.02,d?m-.02:.09,.39,en+.06,.05,"#ff9a1e",d?4:3)}});let f=Re(n.plate||"\u54C1\u5DDD 330|\u30FB\u30FB\uFF5C\u30FB","#f2f4f0","#1f6b3a",2,1,{plate:1});i.face("f",-a,a,-o-.14,o,(c,m)=>i.sign(c,m/2-.16,m/2+.16,.21,.365,.012,f,.1)),i.face("b",-a,a,-o,o+.14,(c,m)=>i.sign(c,m/2-.16,m/2+.16,.21,.365,.012,f,.1));for(let c of[-1,1])i.cyl(c*(a-.22),.16,o-.05,.045,.26,"#8b9096",Pt,{ax:"z",n:8}),e>3&&i.cyl(c*(a-.1),.31,-.18,.1,.5,"#5a6067",Pt,{ax:"z",n:10,cap:1});return h}var dv=(i,t,e,n)=>{i.slab(t,e-.05,e+.05,n,n+.07,0,.03,"#c4c7c2",Pt)},Xi=(i,t,e,n,s,r=1)=>{i.cyl(t,n,e,.018,s,"#d5d8da",Pt,{n:6,r2:.008});for(let a=1;a<4;a++)i.bar([t-.1/a,n+s*a/4,e],[t+.1/a,n+s*a/4,e],.008,"#d5d8da",Pt);r&&i.ball(t,n+s,e,.028,"#ff3020",[5,.3,6/8,0],{n:6,k:4})},$f=(i,t,e,n,s,r,a,o=0)=>i.at(t,e,n,o,1,l=>{for(let h of[-s*.38,0,s*.38])l.bar([h,0,.1],[h,r*.9,.02],.02,"#6d747a",Pt),l.bar([h,0,.26],[h,r*.7,.03],.016,"#6d747a",Pt);l.box(-s/2-.02,s/2+.02,.1,r+.02,-.02,.03,"#4d545a",Pt,{under:1}),l.face("f",-s/2,s/2,-.02,0,(h,u)=>l.sign(h,0,u,.12,r,.004,a,.9));for(let h of[-s*.3,s*.3])l.bar([h,r,-.02],[h,r+.05,-.14],.01,"#6d747a",Pt),l.box(h-.03,h+.03,r+.03,r+.05,-.17,-.12,"#e8e8e0",[5,.3,6.5/8,0])}),Ch=(i,t,e,n,s,r)=>{let a=e;for(;a<n-.03;){let o=i.r(.035,.07),l=i.r(.05,.1);i.sheet(t,a,Math.min(n,a+o),s-l,s,r,i.pick(["#f6f6f2","#7fb2dc","#f0c24a","#e08a8a","#f6f6f2","#8cc08a","#5a6fa8"]),[9,.95,0,0]),a+=o+.015}},ir=(i,t,e,n,s,r,a=4)=>{i.slab(t,e-.03,n+.03,s+r,s+r+.03,-.03,.03,"#9aa0a5",Pt);let o=Math.round((n-e)/.2);for(let l=0;l<o;l++){let h=e+(n-e)*l/o;i.pane(t,h+.008,h+(n-e)/o-.008,s,s+r,.004,a,"#a8c6cc",.5),i.slab(t,h-.008,h+.008,s,s+r,0,.014,"#b9bec2",Pt)}},pv=(i,t,e,n,s,r,a,o="#6f7b84")=>{let l=(r-s)/a;for(let h=0;h<a;h++){let u=s+h*l,f=h%2;i.box(t,e,u+l-.02,u+l,n,n+.2,o,Pt,{under:1}),i.bar([f?e-.06:t+.06,u,n+.14],[f?t+.06:e-.06,u+l,n+.14],.035,o,Pt);for(let c of[t,e])i.bar([c,u,n+.19],[c,u+l,n+.19],.014,o,Pt);i.bar([t,u+l+.11,n+.19],[e,u+l+.11,n+.19],.01,o,Pt)}},Un={};Un.biru=i=>{let r=mi(i,2.3,3.2),a=en,o=a+.46,l=5.05,h="#cfc3ac",u=13,f=.06,c=1.15-f,m=1.6-f;i.box(-c+.02,c-.02,a,l-.02,-m+.05,m-.05,"#8b8478",er,{skip:"fbrlt"});for(let d of"fbrl")i.face(d,-c,c,-m,m,(x,p)=>{let g=d==="f"||d==="b"?5:7;i.wall(x,0,p,o,l,g,u,{c:h,m:[7,.6,.5,0],in:[.1,.1,.3,.14],dp:.05,kind:0,sill:"#b9ad97"});for(let v=0;v<=g;v++)i.slab(x,Math.max(0,p*v/g-.022),Math.min(p,p*v/g+.022),o,l,0,.028,"#bfb299",[7,.6,.5,0]);if(i.slab(x,-.028,p+.028,o-.05,o+.015,0,.05,"#8f8674",er),d==="f")ir(i,x,p/2-.42,p/2+.42,a,.32),i.wall(x,0,p/2-.45,a,o-.05,1,1,{c:"#6b5f52",in:[.12,.1,.14,.1],kind:2,dp:.02}),i.wall(x,p/2+.45,p,a,o-.05,1,1,{c:"#6b5f52",in:[.12,.1,.14,.1],kind:2,dp:.02}),i.sheet(x,p/2-.45,p/2+.45,a+.32,o-.05,0,"#6b5f52",er),i.slab(x,p/2-.55,p/2+.55,a+.35,a+.385,0,.3,"#e6e2d8",se),i.sign(x,p/2-.4,p/2+.4,o-.085,o+.035,.305,Re("\u307E\u3058\u3081\u30D3\u30EB\u30C2\u30F3\u30B0","#2b2f36","#f3ead2",7,1),.8);else if(d==="b"){i.sheet(x,0,p,a,o-.05,0,"#7d7364",er),i.slab(x,.2,.5,a,a+.3,0,.012,"#5d7886",Pt);for(let v=0;v<6;v++)dv(i,x,.8+v*.2,a+.2)}else{i.wall(x,0,p,a,o-.05,4,1,{c:"#6b5f52",in:[.06,.06,.12,.1],kind:2,dp:.02});for(let v=0;v<4;v++){let M=p*(v+.5)/4;i.slab(x,M-.34,M+.34,o-.11,o-.085,0,.14,["#c8402f","#2f6f58","#d49a2a","#33507f"][v],Al),i.sign(x,M-.3,M+.3,o-.085,o+.04,.055,Re(["\u305D\u3070\u51E6 \u307E\u308B\u3084","\u6CD5\u5F8B\u76F8\u8AC7 \u3054\u3081\u3093","\u82F1\u4F1A\u8A71 \u30DA\u30E9\u30DA\u30E9","\u6B6F\u79D1 \u3044\u305F\u304F\u306A\u3044"][v],["#b7382b","#205e4a","#e6b02e","#2c4a7c"][v],v===2?"#222":"#fff",5,1),.85)}}});for(let[d,x,p]of[[1,1.4,["\u5360\u3044","\u56F2\u7881","\u7A0E\u7406\u58EB","\u7A7A\u624B"]],[-1,1.9,["\u8CEA\u5C4B","\u91DD\u7078","\u63A2\u5075"]]])p.forEach((g,v)=>i.at(d*(c+.02),0,-m+.1,0,1,M=>{let y=x+v*.62;M.box(Math.min(0,d*.3),Math.max(0,d*.3),y,y+.56,-.045,.045,"#d8dadb",Pt,{under:1,b:.01});let S=Re(g,["#d8332a","#f4f0e4","#1f63b0","#f2c327"][v],["#fff","#c22","#fff","#222"][v],1,2.1,{v:1});for(let b of"fb")M.face(b,Math.min(.02,d*.28),Math.max(.02,d*.28),-.045,.045,(_,w)=>M.sign(_,0,w,y+.02,y+.54,.005,S,1))}));i.parapet(-c-.02,c+.02,-m-.02,m+.02,l,.15,"#c3b79f"),i.hut(.45,l,.75,.8,.75,.42,"#c9bda5"),i.tank(.45,l+.44,.75,.9);for(let d=0;d<4;d++)i.ac(-.75,l,-.1+d*.24,Math.PI/2,1.3);return i.ac(-.4,l,.6,0,1.4),i.ac(-.4,l,.85,0,1.4),Xi(i,.85,.3,l,.85),$f(i,0,l,-1.15,1.9,.62,Re("\u307E\u3058\u3081\u4E0D\u52D5\u7523","#143d7a","#ffffff",3.4,1,{sub:"\u52D5\u304F\u4E0D\u52D5\u7523\u3001\u306F\u3058\u3081\u307E\u3057\u305F"})),pv(i,-.95,-.35,m,o,l,13),r};var Al=[9,.95,0,0];Un.konbini=i=>{let r=mi(i,2.6,2.9,{r:.34}),a=en,o=1.12,l=1.3-.05,h=1.45-.05;for(let u of"fbrl")i.face(u,-l,l,-h,h,(f,c)=>{if(u==="b"){i.sheet(f,0,c,a,o,0,"#e9ebe8",be),i.slab(f,.3,.6,a,a+.36,0,.012,"#7f8a92",Pt);for(let d=0;d<3;d++)i.slab(f,1+d*.32,1.26+d*.32,a+.05,a+.27,0,.08,"#d4d7d3",Pt)}else if(u==="f"){i.wall(f,0,c,a,o-.19,1,1,{c:"#e9ebe8",in:[.02,.02,.06,.03],kind:2,dp:.02,rf:.3,hole:()=>1});let d=8;for(let x=0;x<d;x++){let p=.05+(c-.1)*x/d,g=.05+(c-.1)*(x+1)/d;i.pane(f,p,g,a+.03,o-.2,.006,2,"#bcd6d8",.28),i.slab(f,g-.008,g+.008,a,o-.19,0,.02,"#9ba3a8",Pt)}i.slab(f,0,.05,a,o-.19,0,.02,"#e9ebe8",be),i.slab(f,0,c,a,a+.035,0,.02,"#8a9094",Pt)}else i.wall(f,0,c,a,o-.19,5,1,{c:"#e9ebe8",in:[.08,.08,.3,.12],kind:2,dp:.02,rf:.3});let m=Re("\u30CB\u30B3\u30DE\u30FC\u30C8","#ffffff","#1a8f4a",9,1,{st:["#f08a1d","#1a8f4a","#e8432e"],face:1});u!=="b"?(i.slab(f,-.05,c+.05,o-.19,o+.07,-.02,.07,"#f5f6f3",se),i.sign(f,-.05,c+.05,o-.18,o+.06,.074,m,1)):i.sheet(f,0,c,o-.19,o+.07,0,"#e9ebe8",be)});i.parapet(-l,l,-h,h,o,.06,"#dfe2de");for(let u=0;u<3;u++)for(let f=0;f<2;f++)i.ac(-.6+u*.4,o,.3+f*.5,0,1.6);return i.at(l-.12,o,-h+.2,0,1,u=>{u.cyl(0,0,0,.025,.75,"#d9dcde",Pt,{n:8}),u.box(-.24,.24,.55,.95,-.05,.05,"#ffffff",se,{b:.02,under:1});let f=Re("24","#ffffff","#e8432e",1.3,1,{st:["#f08a1d","#1a8f4a","#e8432e"],sub:"\u8D70\u884C\u4E2D\u3082\u55B6\u696D"});for(let c of"fb")u.face(c,-.23,.23,-.05,.05,(m,d)=>u.sign(m,0,d,.56,.94,.005,f,1))}),r};Un.ie=i=>{let r=mi(i,2.2,2.5,{r:.34,trim:"#6a5846"}),a=en;i.box(-1.1,1.1,a,a+.03,-1.25,1.25,"#7d9a55",[8,.95,0,0]);let o="#efe6d2",l="#b98a5c",h=-.85,u=.75,f=-.55,c=.95,m=a+.5,d=a+.95;for(let x of"fbrl")i.face(x,h,u,f,c,(p,g)=>{let v=x==="f";i.wall(p,0,g,a+.03,m,3,1,{c:l,m:[7,.7,.3,0],in:[.2,.2,v?.12:.34,.2],kind:1,dp:.03,sill:"#f3efe6",hole:M=>v&&M===1}),v&&(i.slab(p,g/2-.12,g/2+.12,a+.03,a+.38,0,.02,"#5a3a24",[0,.4,0,0]),i.slab(p,g/2-.24,g/2+.24,a+.42,a+.45,0,.22,"#a5482f",se)),i.wall(p,0,g,m,d,3,1,{c:o,m:be,in:[.2,.2,.28,.16],kind:1,dp:.03,sill:"#f3efe6"}),i.slab(p,0,g,m-.015,m+.02,0,.03,"#f3efe6",be)});i.gable(h,u,f,c,d,.52,"#b2452f",.14,"x",o),i.box(.35,.55,d+.1,d+.72,.45,.65,"#a4604a",[7,.8,.3,0],{b:.01}),i.box(.33,.57,d+.72,d+.76,.43,.67,"#d8d2c4",be),i.face("f",h+.1,h+.95,f,c,(x,p)=>{i.slab(x,0,p,m+0,m+.04,0,.26,"#f3efe6",be);for(let g=0;g<=8;g++)i.slab(x,p*g/8-.006,p*g/8+.006,m+.04,m+.19,.24,.26,"#ffffff",se);i.slab(x,0,p,m+.19,m+.21,.235,.265,"#ffffff",se),Ch(i,x,.08,p-.08,m+.33,.17),i.slab(x,.04,p-.04,m+.33,m+.338,.166,.174,"#aab",Pt)}),i.box(-1.1+.05,-1.1+.35,a,a+.34,.1,.9,"#d3cbb8",be),i.tree(-.75,a+.02,-.95,.75),i.tree(.85,a+.02,-.98,.5,"#7f9a40"),i.bush(.2,.95,a+.02,.11,-1.2,-1.08),i.bush(-.95,-.25,a+.02,.11,-1.2,-1.08);for(let x of[-1,1])for(let p=0;p<=12;p++){let g=-1.2+2.4*p/12;i.box(x*(1.1-.03)-.012,x*(1.1-.03)+.012,a,a+.17,g-.035,g+.035,"#f5f1e8",se)}return i.box(-.12,0,a+.02,a+.2,-1.17,-1.12,"#c7412e",se,{b:.01}),Xi(i,-.6,.7,d+.3,.5,0),r};Un.gakko=i=>{let r=mi(i,2.4,5.4),a=en,o="#e6dcc3",l=a+1.55,h=1.2-.12,u=2.7-.06;for(let f of"fbrl")i.face(f,-h,h,-u,u,(c,m)=>{let d=f==="f"||f==="b"?5:14;i.wall(c,0,m,a,l,d,4,{c:o,m:be,in:f==="r"||f==="l"?[.05,.05,.32,.12]:[.16,.16,.32,.16],kind:3,dp:.045,hole:(x,p)=>f==="f"&&p===0&&x>0&&x<4});for(let x=0;x<=4;x++)i.slab(c,-.03,m+.03,a+(l-a)*x/4-.022,a+(l-a)*x/4+.022,0,.05,"#f4eede",be);if(f==="l"||f==="r")for(let x=0;x<=14;x+=2)i.slab(c,Math.max(0,m*x/14-.03),Math.min(m,m*x/14+.03),a,l,0,.045,"#d8cbac",be);if(f==="f"&&ir(i,c,m*.3,m*.7,a,.3),f==="r"){let x=Re("\u795D\u3000\u5168\u56FD\u5927\u4F1A\u51FA\u5834\u3000\u8D70\u308B\u90E8","#ffffff","#c4231c",1,9,{v:1});i.sign(c,1,1.14,a+.1,l-.06,.06,x,.2);let p=Re("\u5ECA\u4E0B\u3092\u8D70\u308B\u306A","#ffffff","#1f4f9a",1,6,{v:1});i.sign(c,m-1.2,m-1.06,a+.3,l-.1,.06,p,.2)}});i.parapet(-h-.03,h+.03,-u-.03,u+.03,l,.06,"#f4eede"),i.fence(-h+.05,h-.05,-u+.05,u-.05,l+.02,.26,"#5f9a7a",.11),i.box(-h+.25,h-.25,l+.01,l+.09,1,2.35,"#dfe8ea",se,{b:.015}),i.quad([-h+.32,l+.092,2.28],[h-.32,l+.092,2.28],[h-.32,l+.092,1.07],[-h+.32,l+.092,1.07],"#2f9fc8",[1,.04,5/8,1],[[0,0,0,100100],[1,0,0,100100],[1,1,0,100100],[0,1,0,100100]]);for(let f=1;f<4;f++){let c=-h+.32+(2*h-.64)*f/4;i.box(c-.01,c+.01,l+.09,l+.098,1.07,2.28,"#ffffff",se)}i.box(-.42,.42,a,a+2.12,-u-.11,-u+.55,"#efe5cc",be,{b:.012}),i.gable(-.42,.42,-u-.11,-u+.55,a+2.12,.26,"#3f7f78",.06,"z","#efe5cc"),i.face("f",-.42,.42,-u-.11,0,(f,c)=>{ir(i,f,.12,c-.12,a,.32),i.cyl(...f(c/2,a+1.72,0).map((m,d)=>m-(d===2?.03:0)),.24,.03,"#fbfaf4",se,{ax:"z",n:22,cap:1}),i.sign(f,c/2-.2,c/2+.2,a+1.52,a+1.92,.034,Re("\u25F7","#fbfaf4","#222222",1,1,{clock:1}),.3),i.wall(f,.16,c-.16,a+.5,a+1.4,2,2,{c:"#efe5cc",m:be,in:[.12,.12,.15,.15],kind:3,dp:.03}),i.sign(f,.1,c-.1,a+.36,a+.46,.02,Re("\u307E\u3063\u3059\u3050\u5C0F\u5B66\u6821","#3a5a40","#ffffff",6,1),.5)});for(let f of[-1,1])i.tree(f*.85,a,-2.7+.1,.62);return r};Un.mansion=i=>{let r=mi(i,2,4.3),a=en,o=a+.42,l=6,h=1-.14,u=2.15-.05,f=15,c="#b9836a",m=(l-o)/f;for(let d of"fbrl")i.face(d,-h,h,-u,u,(x,p)=>{if(d==="f"||d==="b")i.wall(x,0,p,o,l,3,f,{c,m:[7,.6,.4,0],in:[.3,.3,.34,.2],kind:1,dp:.03,sill:"#d9c7b6"}),i.sheet(x,0,p,a,o,0,"#6f5a50",[7,.6,.4,0]),d==="f"&&(ir(i,x,p/2-.3,p/2+.3,a,.3),i.sign(x,p/2-.55,p/2+.55,a+.33,a+.41,.03,Re("\u30C9\u30EA\u30FC\u30E0\u98A8\u898B\u9D8F\u3000\u5F10\u756A\u9928","#4a3a32","#f0dcb8",10,1),.6));else{let v=p/7;i.wall(x,0,p,o,l,7,f,{c:"#e9dccb",m:be,in:[.1,.1,.08,.16],kind:1,dp:.02,rf:.4}),i.wall(x,0,p,a,o,7,1,{c:"#6f5a50",in:[.1,.1,.1,.2],kind:4,dp:.02});for(let M=0;M<=f;M++)i.slab(x,0,p,o+M*m-.018,o+M*m+.012,0,.15,"#efe6da",be);for(let M=0;M<f;M++){let y=o+M*m+.012;if(i.slab(x,0,p,y,y+.13,.138,.152,M%5===0?c:"#e4d5c3",be),i.r()<.9)for(let S=0;S<7;S++){let b=i.r();b<.34?Ch(i,x,v*S+.07,v*(S+1)-.07,y+.24,.115):b<.45?i.sheet(x,v*S+.12,v*S+.34,y+.02,y+.17,.156,i.pick(["#f1efe8","#9fc0de","#eec6cf","#f2dc9a"]),Al):b<.6&&i.at(...(()=>{let _=x(v*S+.14,y,.07);return[_[0],_[1],_[2]]})(),Math.PI/2,.7,_=>_.ac(0,0,0))}}for(let M=0;M<=7;M++)i.slab(x,Math.max(0,v*M-.012),Math.min(p,v*M+.012),o,l,0,.145,"#f3ece2",be)}});i.parapet(-h-.05,h+.05,-u-.02,u+.02,l,.12,c,.05,"#8d8a80",[7,.6,.4,0]),i.hut(0,l,-.2,.9,1,.42,"#d9cab8"),i.tank(.1,l+.45,-.1),i.tank(-.5,l,1.3,.9);for(let d=0;d<4;d++)i.at(-.35+d*.24,l+.02,1.75,0,1,x=>x.quad([-.1,.03,.28],[.1,.03,.28],[.1,.14,-.14],[-.1,.14,-.14],"#1c3260",[1,.08,5/8,1],[[0,0,0,100100],[1,0,0,100100],[1,1,0,100100],[0,1,0,100100]]));return Xi(i,.6,-1.4,l,.8),Xi(i,-.6,-1.5,l,.5,0),i.at(-.45,l,-1.6,0,1,d=>{d.cyl(0,0,0,.02,.16,"#ddd",Pt),d.at(0,.22,0,0,1,x=>x.cyl(0,0,-.04,.13,.05,"#f0f1ef",se,{ax:"z",n:14,r2:.05,cap:1}))}),r};Un.office=i=>{let r=mi(i,2.5,3.5,{trim:"#7e868e"}),a=en,o=a+.62,l=8.75,h=1.25-.07,u=1.75-.07,f=24,c=(l-o)/f,m="#b9c4cb";for(let d of"fbrl")i.face(d,-h,h,-u,u,(x,p)=>{let g=d==="f"||d==="b"?6:8,v=p/g;for(let M=0;M<f;M++){let y=o+M*c;if(M===11||M===23){i.sheet(x,0,p,y,y+c,0,"#6d777f",Pt);for(let b=0;b<6;b++)i.slab(x,.03,p-.03,y+c*(b+.2)/6,y+c*(b+.55)/6,0,.02,"#99a3aa",Pt);continue}for(let b=0;b<g;b++)i.pane(x,v*b,v*(b+1),y+c*.18,y+c,0,0,b===0||b===g-1?"#7fa6b4":"#86b0c0",1);i.slab(x,0,p,y,y+c*.18,0,.014,"#5e7482",Pt)}for(let M=0;M<=g;M++)i.slab(x,Math.max(-.02,v*M-.016),Math.min(p+.02,v*M+.016),o,l,0,.05,"#d7dee2",Pt);for(let M=0;M<g;M++)i.slab(x,v*(M+.5)-.006,v*(M+.5)+.006,o,l,0,.02,"#aab6bd",Pt);i.slab(x,-.05,p+.05,o-.06,o+.01,0,.1,"#e3e8ea",se),i.wall(x,.1,p-.1,a,o-.06,d==="f"?4:5,1,{c:"#4c565e",m:Pt,in:[.04,.04,.04,.05],kind:4,dp:.1,rf:.4});for(let M of[0,1])i.slab(x,M?p-.1:0,M?p:.1,a,o-.06,0,.02,"#d7dee2",se);d==="f"&&(ir(i,x,p/2-.3,p/2+.3,a,.34),i.slab(x,p/2-.6,p/2+.6,a+.4,a+.43,0,.34,"#dfe5e8",Pt),i.sign(x,p/2-.55,p/2+.55,o-.055,o+.005,.105,Re("\u4E16\u754C\u4F1A\u8B70\u682A\u5F0F\u4F1A\u793E","#e3e8ea","#26323a",11,1),.3))});for(let d of[-1,1])for(let x of[-1,1])i.box(d*h-.035,d*h+.035,o,l+.22,x*u-.035,x*u+.035,"#dfe6ea",Pt,{b:.012});i.parapet(-h-.04,h+.04,-u-.04,u+.04,l,.24,m,.05,"#7c8285",Pt),i.box(-.72,.72,l,l+.34,-.2,1.2,"#98a3aa",Pt,{b:.015});for(let d=0;d<6;d++)i.box(-.725,.725,l+.05+d*.045,l+.07+d*.045,-.205,1.205,"#c3ccd1",Pt);return i.cyl(0,l+.34,.5,.62,.05,"#c9ced0",se,{n:28,cap:1}),i.quad([-.44,l+.392,.94],[.44,l+.392,.94],[.44,l+.392,.06],[-.44,l+.392,.06],"#ffffff",[2,.6,.2,0],[[0,0,Re("H","#4d8a5a","#ffffff",1,1,{ring:1}),0],[1,0,Re("H","#4d8a5a","#ffffff",1,1,{ring:1}),0],[1,1,Re("H","#4d8a5a","#ffffff",1,1,{ring:1}),0],[0,1,Re("H","#4d8a5a","#ffffff",1,1,{ring:1}),0]]),Xi(i,-.85,-1.2,l,.72),Xi(i,.85,-1.2,l,.5),i.at(h-.3,l,-.9,0,1,d=>{d.box(-.12,.12,0,.22,-.2,.2,"#d98a24",se,{b:.01}),d.bar([0,.2,0],[.48,.42,0],.04,"#d98a24",se)}),i.at(h+.13,l-1.9,-.9,0,1,d=>{d.box(-.07,.07,0,.11,-.26,.26,"#e8b83a",se,{b:.01,under:1});for(let x of[-.22,.22])d.bar([0,.1,x],[0,2.3,x],.006,"#444",Pt)}),i.face("f",-h,h,-u,u,(d,x)=>{for(let p of[0])i.sign(d,x/2-.52,x/2+.52,l-.02,l+.2,.05,Re("SEKAI KAIGI","#20303c","#ffffff",4.8,1),1)}),r};var qf=(i,t,e,n,s,r,a="#3d5662")=>{let l=t/2,h=e/2,u=l*r,f=h*r,c=(m,d,x)=>{let p=1-x,g=(l+(u-l)*x)*m,v=(h+(f-h)*x)*d,M=Math.pow(Math.abs(m*d),5);return[g,n+s*Math.pow(x,1.35)+p*p*M*.15,v]};for(let m of[0,1,2,3])for(let d=0;d<6;d++)for(let x=0;x<3;x++){let p=-1+2*d/6,g=-1+2*(d+1)/6,v=x/3,M=(x+1)/3,y=(S,b)=>m===0?c(-S,-1,b):m===1?c(1,-S,b):m===2?c(S,1,b):c(-1,S,b);if(i.quad(y(p,v),y(g,v),y(g,M),y(p,M),a,[7,.5,.12,.15]),x===0){let S=(_,w)=>[_[0]*w,_[1]-.035,_[2]*w];i.quad(S(y(p,0),1),S(y(g,0),1),y(g,0),y(p,0),"#e8e4d6",be);let b=_=>{let w=y(_,0);return[w[0]*.72,n-.02,w[2]*.72]};i.quad(b(p),b(g),S(y(g,0),1),S(y(p,0),1),"#d9d2bf",be)}}};Un.shiro=i=>{let r=mi(i,3.5,3.7,{trim:"#5b5348",c:"#2d2a28"}),a=en,o=a+.85,l=1.28,h=1.36,u=[[1.75-.02,1.85-.02],[l,h]],f=6;for(let p=0;p<f;p++){let g=I=>{let R=Math.pow(1-I,1.7);return[l+(u[0][0]-l)*R,h+(u[0][1]-h)*R,a+(o-a)*I]},[v,M,y]=g(p/f),[S,b,_]=g((p+1)/f),w=[6,.9,.24,0];i.quad([v,y,-M],[-v,y,-M],[-S,_,-b],[S,_,-b],"#8d8a80",w),i.quad([-v,y,M],[v,y,M],[S,_,b],[-S,_,b],"#8d8a80",w),i.quad([v,y,M],[v,y,-M],[S,_,-b],[S,_,b],"#8d8a80",w),i.quad([-v,y,-M],[-v,y,M],[-S,_,b],[-S,_,-b],"#8d8a80",w)}i.quad([-l,o,h],[l,o,h],[l,o,-h],[-l,o,-h],"#b9b19c",er);let c=[[1.12,1.2,.62],[.92,1,.56],[.72,.78,.5],[.52,.56,.46]],m=o;c.forEach(([p,g,v],M)=>{for(let S of"fbrl")i.face(S,-p,p,-g,g,(b,_)=>{let w=5-M;i.wall(b,0,_,m+v*.34,m+v,w,1,{c:"#f6f3ea",m:be,in:[.3,.3,.2,.3],kind:1,dp:.04,rf:.2}),i.slab(b,0,_,m,m+v*.34,0,.015,"#33302d",[0,.8,0,0]);for(let I=0;I<w;I++)for(let R of[-.05,0,.05])i.slab(b,_*(I+.5)/w+R-.008,_*(I+.5)/w+R+.008,m+v*.45,m+v*.82,-.03,-.01,"#f0ece0",be)});let y=c[M+1];if(m+=v,y){if(qf(i,p*2+.52,g*2+.52,m-.06,.24,.72),M<2)for(let S of[1,-1])i.at(0,m+.02,S*(g+.1),S>0?0:Math.PI,1,b=>b.gable(-.34,.34,-.3,.1,0,.26,"#3d5662",.05,"z","#f6f3ea"));m+=.12}});let[d,x]=c[3];qf(i,d*2+.5,x*2+.5,m-.06,.22,.6),i.gable(-.38,.38,-.52,.52,m+.12,.3,"#3d5662",.07,"z","#f6f3ea");for(let p of[1,-1])i.at(0,m+.46,p*.52,p>0?0:Math.PI,1,g=>{let v=[3,.22,0,1],M="#e8b23a";g.ball(0,.03,0,.06,M,v,{n:8,k:6}),g.ball(0,.11,.03,.045,M,v,{n:7,k:5}),g.ball(0,.18,0,.032,M,v,{n:6,k:4}),g.quad([-.07,.29,-.05],[.07,.29,-.05],[.015,.18,0],[-.015,.18,0],M,v),g.quad([.07,.29,-.055],[-.07,.29,-.055],[-.015,.18,-.005],[.015,.18,-.005],M,v)});i.face("f",-l,l,-h-.16,h,(p,g)=>{i.slab(p,g/2-.42,g/2+.42,a,a+.62,-.2,0,"#6b5038",[0,.8,0,0]),i.slab(p,g/2-.3,g/2+.3,a,a+.5,0,.02,"#3f2f22",[0,.8,0,0]);for(let v=0;v<4;v++)for(let M=0;M<3;M++)i.slab(p,g/2-.25+v*.15,g/2-.21+v*.15,a+.1+M*.15,a+.14+M*.15,.02,.035,"#c9a545",[3,.3,0,1])}),i.at(0,a+.62,-h-.1,0,1,p=>p.gable(-.5,.5,-.16,.22,0,.2,"#3d5662",.06,"x","#f6f3ea"));for(let p of[-1,1])i.at(p*1.5,a+0,-1.62,0,1,g=>{g.bar([0,0,0],[0,1.5,0],.025,"#2d2a28",se),g.face("f",-.02,.24,0,0,(v,M)=>g.sign(v,0,M,.75,1.48,0,Re("\u8D70","#f7f4ea","#a3171a",1,2.8,{v:1}),.1)),g.face("b",-.02,.24,0,0,(v,M)=>g.sign(v,0,M,.75,1.48,0,Re("\u8D70","#f7f4ea","#a3171a",1,2.8,{v:1}),.1))}),i.tree(p*1.5,a+.1,.9,.62,"#3f6a35");return r};Un.tower=i=>{let n=mi(i,2.5,2.5,{trim:"#8f3a2c"}),s=en,r="#d8402a",a="#f4f1ec",o=[0,.45,0,.1];for(let x of"fbrl")i.face(x,-.8,.8,-.8,.8,(p,g)=>{i.wall(p,0,g,s,s+.62,5,2,{c:"#e8e5dd",in:[.1,.1,.16,.14],kind:4,dp:.03}),x==="f"&&(ir(i,p,g/2-.25,g/2+.25,s,.3),i.sign(p,.1,g-.1,s+.62,s+.8,.02,Re("\u306E\u3073\u306E\u3073\u30BF\u30EF\u30FC","#c8321f","#fff",8,1),1))});i.parapet(-.82,.82,-.82,.82,s+.62,.06,"#d8d5cc");let l=x=>1.12*Math.pow(1-x,2.1)+.1,h=s,u=11.6,f=22,c=x=>{let p=1-Math.pow(1-x/f,1.18);return[h+(u-h)*p,l(p)]},m=x=>Math.floor((x-h)/1.02)%2?a:r;for(let x=0;x<f;x++){let[p,g]=c(x),[v,M]=c(x+1),y=m((p+v)/2),S=.035+.07*(1-x/f),b=[[1,1],[1,-1],[-1,-1],[-1,1]];b.forEach(([_,w],I)=>{let[R,C]=b[(I+1)%4];i.bar([_*g,p,w*g],[_*M,v,w*M],S,y,o),x&&i.bar([_*g,p,w*g],[R*g,p,C*g],S*.55,y,o),x>1&&(i.bar([_*g,p,w*g],[R*M,v,C*M],S*.45,y,o),i.bar([R*g,p,C*g],[_*M,v,w*M],S*.45,y,o))})}i.box(-.16,.16,s+.6,7.4,-.16,.16,"#d5d2c8",se);let d=(x,p,g)=>{i.cyl(0,x-.14,0,p*.72,.14,a,o,{n:8,r2:p,cap:1});for(let v=0;v<8;v++){let M=(v+.5)/8*Math.PI*2,y=Math.PI/8,S=(b,_,w)=>[Math.cos(b)*_,x+w,-Math.sin(b)*_];for(let b=0;b<2;b++){let _=S(M-y,p,0),w=S(M+y,p,0),I=O=>[_[0]+(w[0]-_[0])*O,0,_[2]+(w[2]-_[2])*O],R=I(b/2+.02),C=I((b+1)/2-.02),L=Math.floor(i.r()*900),P=Math.hypot(C[0]-R[0],C[2]-R[2]),N=Math.floor(P*200)*1e3+Math.floor(g*.7*200);i.quad([R[0],x+g*.16,R[2]],[C[0],x+g*.16,C[2]],[C[0],x+g*.84,C[2]],[R[0],x+g*.84,R[2]],"#9cc0cc",[1,.05,4/8,.7],[[0,0,L,N],[1,0,L,N],[1,1,L,N],[0,1,L,N]])}}i.cyl(0,x,0,p*1.005,g*.16,a,o,{n:8}),i.cyl(0,x+g*.84,0,p*1.02,g*.16,a,o,{n:8,cap:1}),i.cyl(0,x+g,0,p*.98,.05,"#b8bcbd",o,{n:8,r2:p*.6,cap:1})};i.at(0,0,0,Math.PI/8,1,()=>{d(5,.8,.62),d(8.7,.44,.4)}),i.cyl(0,u-.1,0,.1,.9,a,o,{n:10,r2:.08,cap:1}),i.cyl(0,u+.8,0,.06,.8,r,o,{n:8,r2:.045,cap:1}),i.cyl(0,u+1.6,0,.035,1.2,a,o,{n:6,r2:.012,cap:1}),i.ball(0,u+2.82,0,.05,"#ff3020",[5,.3,6/8,0],{n:6,k:4});for(let[x,p]of[[1,1],[-1,-1],[1,-1],[-1,1]])i.ball(x*.55,5.72,p*.55,.035,"#ff3020",[5,.3,6/8,0],{n:5,k:3});return n};Un.pyramid=i=>{let n=mi(i,4.5,4.5,{trim:"#a98d5c",c:"#4b4032",n:5}),s=en,r=15,a=2.42/r;for(let o=0;o<r;o++){let l=o/r,h=2.22*(1-l)+.06,u=[6,.95,.3,0],f=o%2?"#cba76a":"#d3b176";if(i.box(-h,h,s+o*a,s+(o+1)*a,-h,h,f,u,{b:.012}),o<r-1)for(let c=0;c<3;c++){let m=i.r(-h,h)*.9,d=i.pick([-h+.02,h-.02]);i.r()<.5?i.box(m-.07,m+.07,s+(o+1)*a,s+(o+1)*a+.05,d-.05,d+.05,"#b8935a",u):i.box(d-.05,d+.05,s+(o+1)*a,s+(o+1)*a+.05,m-.07,m+.07,"#b8935a",u)}}return i.at(0,s+2.42,0,Math.PI/4,1,o=>o.cyl(0,0,0,.15,.16,"#ffcf4a",[3,.18,0,1],{n:4,r2:.001})),i.at(0,s,-1.92,0,1,o=>{let l=[6,.95,.18,0],h="#c39f63";o.box(-.36,.36,0,.62,-.34,.5,h,l,{b:.02}),o.box(-.24,.24,0,.44,-.36,-.3,"#2a2119",[0,1,0,0]),o.box(-.46,.46,.62,.74,-.4,.5,"#d7b77c",l,{b:.02});for(let u of[-1,1]){o.box(u*.72-.13,u*.72+.13,0,.2,-.38,.55,h,l,{b:.03}),o.box(u*.72-.12,u*.72+.12,.2,.44,-.02,.5,h,l,{b:.05}),o.ball(u*.72,.54,-.04,.13,"#d7b77c",l,{n:10,k:7}),o.box(u*.72-.17,u*.72+.17,.34,.66,0,.1,"#3d6fa8",[0,.7,0,0],{b:.03});for(let f=0;f<4;f++)o.box(u*.72-.172,u*.72+.172,.37+f*.07,.395+f*.07,-.003,.103,"#e2b23c",[3,.3,0,1]);for(let f of[-1,1])o.ball(u*.72+f*.05,.56,-.155,.018,"#241a12",[0,.3,0,0],{n:6,k:4});o.cyl(u*.32,0,-.42,.03,.4,"#6b4a2a",se,{n:6}),o.ball(u*.32,.47,-.42,.055,"#ff9a30",[5,.3,7/8,0],{n:6,k:5,sy:1.6})}}),n};Un.toshi=i=>{let r=mi(i,4.7,6.4,{trim:"#8b939a",n:7,r:.42}),a=en;i.box(-2.35+.02,2.35-.02,a,a+.55,-3.2+.02,3.2-.02,"#7b858d",Pt,{b:.06});for(let u of"fbrl")i.face(u,-2.35+.02,2.35-.02,-3.2+.02,3.2-.02,(f,c)=>{let m=Math.round(c/.5);for(let d=0;d<m;d++){let x=c*(d+.5)/m;if(d%3===1){i.slab(f,x-.16,x+.16,a+.12,a+.4,0,.02,"#59626a",Pt);for(let p=0;p<4;p++)i.slab(f,x-.14,x+.14,a+.15+p*.06,a+.175+p*.06,.02,.035,"#aab3b9",Pt)}else i.pane(f,x-.2,x+.2,a+.18,a+.36,.006,0,"#9cc0cc",.5);i.slab(f,x-.245,x-.235,a,a+.5,0,.03,"#a2abb2",Pt)}i.slab(f,.06,c-.06,a+.5,a+.55,0,.07,"#e0b23a",se),u==="f"&&i.sign(f,c/2-1.1,c/2+1.1,a+.42,a+.6,.08,Re("\u3088\u3046\u3053\u305D\u3000\u3046\u3054\u304F\u5E02\u3078","#1a5a9a","#ffffff",12,1),1)});let o=a+.55;i.quad([-2.35+.1,o+.004,3.2-.1],[2.35-.1,o+.004,3.2-.1],[2.35-.1,o+.004,-3.2+.1],[-2.35+.1,o+.004,-3.2+.1],"#4b5054",[0,.95,0,0]),i.fence(-2.35+.1,2.35-.1,-3.2+.1,3.2-.1,o,.12,"#dfe4e6",.16);let l=(u,f,c,m,d="#a9a79f")=>i.box(u,f,o,o+.03,c,m,d,er,{b:.008}),h=(u,f,c,m,d,x,p=0,g=.3,v={})=>i.at(u,o+.03,f,0,1,M=>{let y=c/2,S=m/2;for(let b of"fbrl")M.face(b,-y,y,-S,S,(_,w)=>{let I=Math.max(2,Math.round(w/.22)),R=Math.max(1,Math.round(d/g));M.wall(_,0,w,0,d,I,R,{c:x,m:v.m||be,in:v.in||[.14,.14,.28,.16],kind:p,dp:.02,rf:v.rf})});M.parapet(-y,y,-S,S,d,.05,x,.03),d>.8&&M.hut(0,d,0,y*.8,S*.7,.18,x),M.ac(y*.55,d,S*.5,0,.9),M.ac(-y*.55,d,-S*.5,0,.9)});l(-2.2,-.75,-3,-1.2),l(.75,2.2,-3,-1.2),l(-.45,.45,-2.9,-1.2,"#7d9a55"),l(-2.2,-.6,-.9,1),l(.6,2.2,-.9,1),l(-2.2,-.4,1.3,3),l(-.1,2.2,1.3,3),h(-1.5,0,1,1.1,5.2,"#9fb4c0",0,.3,{m:Pt,in:[.04,.04,.16,.04],rf:1}),Xi(i,-1.5,0,o+5.4,.9),h(1.45,.05,1.1,1.2,3.9,"#d9c9ae"),h(-1.6,2.1,.9,1.2,2.7,"#c48f74",1),h(-.75,2.3,.5,.9,1.4,"#e4dccb",1),h(.55,2.45,.8,.8,2.2,"#8fa7a0"),h(1.6,2.2,.9,1.2,3.2,"#cfd6d9",0,.28,{m:Pt,in:[.05,.05,.2,.05],rf:.9}),h(-1.75,-2.4,.7,.8,1.5,"#e9e0d0",1),h(-1.05,-2.5,.45,.6,.9,"#c7564a",2),h(1.7,-1.6,.75,.6,1.9,"#b8a48c"),h(1.1,-1.65,.4,.5,1.1,"#e4dccb",1);for(let[u,f,c]of[[1.05,-2.6,"#b2452f"],[1.5,-2.6,"#3d5662"],[1.95,-2.6,"#7a5a3c"],[-1.75,-1.55,"#3d5662"],[-1.2,-1.6,"#b2452f"]])i.at(u,o+.03,f,0,1,m=>{for(let d of"fbrl")m.face(d,-.15,.15,-.18,.18,(x,p)=>m.wall(x,0,p,0,.24,2,1,{c:"#efe6d2",m:be,in:[.2,.2,.3,.2],kind:1,dp:.01}));m.gable(-.15,.15,-.18,.18,.24,.14,c,.04,"z","#efe6d2")});i.at(0,o+.03,-2.1,Math.PI/2,1,u=>{let d="#f0f2f2";for(let x of[-.06,.06]){for(let p=0;p<14;p++){let g=p/14*6.2832,v=(p+1)/14*6.2832;u.bar([Math.cos(g)*.62,.78+Math.sin(g)*.62,x],[Math.cos(v)*.62,.78+Math.sin(v)*.62,x],.022,d,se),p%2===0&&u.bar([0,.78,x],[Math.cos(g)*.62,.78+Math.sin(g)*.62,x],.012,d,se)}u.bar([-.34,0,x*2.2],[0,.78,x],.035,"#d9483a",se),u.bar([.34,0,x*2.2],[0,.78,x],.035,"#d9483a",se)}for(let x=0;x<14;x++){let p=x/14*6.2832;u.box(Math.cos(p)*.62-.045,Math.cos(p)*.62+.045,.78+Math.sin(p)*.62-.09,.78+Math.sin(p)*.62,-.045,.045,["#e8432e","#f0b52e","#2f8fd0","#46a85a"][x%4],se,{b:.012,under:1})}});for(let u=0;u<6;u++)i.tree(i.r(-.4,.4),o+.03,u%2?i.r(-2.85,-2.7):i.r(-1.45,-1.3),i.r(.2,.32));for(let u=0;u<5;u++)i.tree(-.5,o,-.8+u*.4,.2),i.tree(.5,o,-.8+u*.4,.2);for(let[u,f,c]of[[1.05,.95,0]])i.cyl(u,o+.03,f+.1,.09,1.7,"#d8d5cc",be,{n:10,r2:.06}),i.cyl(u,o+1.35,f+.1,.066,.12,"#d8402a",se,{n:10});for(let u=0;u<9;u++)i.at(i.pick([-.16,.12]),o+.005,-.9+u*.42,0,.45,f=>sr(f,i.pick(["#e8432e","#f2f2ee","#2f6fb8","#30343a","#f0b52e"])));for(let u=0;u<8;u++){let f=-3+u*.85;i.bar([-2.35+.16,o,f],[-2.35+.16,o+.3,f],.014,"#9aa3a8",Pt),i.ball(-2.35+.16,o+.32,f,.022,"#ffe6b0",[5,.3,6.5/8,0],{n:5,k:3}),i.bar([2.35-.16,o,f],[2.35-.16,o+.3,f],.014,"#9aa3a8",Pt),i.ball(2.35-.16,o+.32,f,.022,"#ffe6b0",[5,.3,6.5/8,0],{n:5,k:3})}return r};function sr(i,t="#e8432e"){let e=[0,.22,0,.3],n=[0,.08,0,.6],s="#15171a";i.box(-.105,.105,.035,.105,-.23,.23,t,e,{b:.016,under:1}),i.at(0,.1,.02,0,1,r=>{let a=[[-.095,0,-.1],[.095,0,-.1],[.078,.068,-.045],[-.078,.068,-.045]],o=[[-.095,0,.16],[.095,0,.16],[.078,.068,.1],[-.078,.068,.1]];r.quad(a[1],a[0],a[3],a[2],"#1b2a33",n),r.quad(o[0],o[1],o[2],o[3],"#1b2a33",n),r.quad(o[1],a[1],a[2],o[2],"#22333c",n),r.quad(a[0],o[0],o[3],a[3],"#22333c",n),r.quad(o[3],o[2],a[2],a[3],t,e)});for(let r of[-1,1])for(let a of[-.145,.145])i.cyl(r>0?.085:-.11,.04,a,.042,.025,s,[4,.9,0,0],{ax:"x",n:9,cap:1});for(let r of[-.07,.07])i.box(r-.02,r+.02,.072,.09,-.236,-.228,"#fff6dd",[5,.3,6.5/8,0]),i.box(r-.02,r+.02,.072,.09,.228,.236,"#ff3322",[5,.3,6.5/8,0])}var ee={};ee.car0=i=>sr(i,"#e6e8e8");ee.car1=i=>sr(i,"#c8362c");ee.car2=i=>sr(i,"#2f62a8");ee.car3=i=>sr(i,"#2c3036");ee.taxi=i=>{sr(i,"#e8a822"),i.box(-.03,.03,.168,.195,.01,.04,"#fff3d0",[5,.3,6.5/8,0])};ee.bus=i=>{let t=[0,.3,0,.2];i.box(-.14,.14,.04,.33,-.5,.5,"#e9ebe6",t,{b:.02,under:1}),i.box(-.143,.143,.06,.12,-.503,.503,"#2f8a5a",t);for(let e of"rl")i.face(e,-.14,.14,-.5,.5,(n,s)=>{for(let r=0;r<6;r++)i.sheet(n,.06+r*.15,.19+r*.15,.17,.28,.003,"#22333c",[0,.08,0,.6])});i.face("f",-.14,.14,-.5,.5,(e,n)=>{i.sheet(e,.02,n-.02,.15,.27,.004,"#22333c",[0,.08,0,.6]),i.sign(e,.05,n-.05,.28,.32,.004,Re("\u30D3\u30EB\u884C\u304D","#111","#ffb020",4,1),1)});for(let e of[-1,1])for(let n of[-.33,.3])i.cyl(e>0?.12:-.145,.055,n,.058,.025,"#15171a",[4,.9,0,0],{ax:"x",n:10,cap:1})};ee.truck=i=>{let t=[0,.35,0,.2];i.box(-.13,.13,.05,.28,-.44,-.22,"#3a7fc0",t,{b:.02,under:1}),i.box(-.14,.14,.08,.38,-.19,.44,"#eceae2",t,{b:.01,under:1}),i.face("f",-.13,.13,-.44,0,(e,n)=>i.sheet(e,.02,n-.02,.16,.25,.003,"#22333c",[0,.08,0,.6]));for(let e of"rl")i.face(e,-.14,.14,-.19,.44,(n,s)=>i.sign(n,.06,s-.06,.16,.32,.004,Re("\u305A\u308C\u305A\u308C\u904B\u8F38","#eceae2","#b3261e",3.4,1),.1));for(let e of[-1,1])for(let n of[-.3,.1,.28])i.cyl(e>0?.11:-.135,.05,n,.055,.025,"#15171a",[4,.9,0,0],{ax:"x",n:9,cap:1})};ee.tree=i=>i.tree(0,0,0,.75);ee.tree2=i=>i.tree(0,0,0,.95,"#4b7a3a");ee.pine=i=>{i.cyl(0,0,0,.04,.25,"#5a3f2c",[0,.95,0,0],{n:6});for(let t=0;t<4;t++)i.cyl(0,.14+t*.2,0,.3-t*.06,.28,"#2f5a3c",[8,.95,0,0],{n:9,r2:.02,cap:1})};ee.pineS=i=>{ee.pine(i);for(let t=0;t<4;t++)i.cyl(0,.22+t*.2,0,.24-t*.05,.21,"#f3f7fb",[10,.8,0,0],{n:9,r2:.015})};ee.lamp=i=>{i.cyl(0,0,0,.02,.85,"#8f979c",Pt,{n:6,r2:.012}),i.bar([0,.84,0],[0,.88,-.2],.014,"#8f979c",Pt),i.box(-.025,.025,.865,.885,-.27,-.17,"#fff0cc",[5,.3,6.5/8,0],{under:1})};ee.signal=i=>{i.cyl(0,0,0,.018,.72,"#7e868b",Pt,{n:6}),i.bar([0,.68,0],[.42,.7,0],.016,"#7e868b",Pt),i.box(.24,.44,.64,.72,-.03,.03,"#3b4045",se,{b:.008,under:1}),["#3a4a44","#4a4633","#ff3a2a"].forEach((t,e)=>i.ball(.275+e*.065,.68,-.03,.022,t,e===2?[5,.3,6/8,0]:[0,.3,0,0],{n:6,k:4}))};ee.cone=i=>{i.box(-.07,.07,0,.015,-.07,.07,"#222",se),i.cyl(0,.01,0,.05,.17,"#ee5a1c",se,{n:9,r2:.012,cap:1}),i.cyl(0,.07,0,.034,.04,"#fff",se,{n:9,r2:.026})};ee.yuki=i=>{let t=[10,.8,0,0];i.ball(0,.3,0,.36,"#f4f8fc",t,{n:14,k:10,w:.012}),i.ball(0,.78,0,.25,"#f7fafd",t,{n:14,k:9}),i.cyl(0,.98,0,.17,.18,"#c8362c",se,{n:12,r2:.12,cap:1}),i.cyl(0,.82,-.25,.03,.15,"#ee7a1c",se,{ax:"z",n:7,r2:.03}),i.at(0,0,0,0,1,e=>{e.bar([0,.8,-.24],[0,.79,-.4],.04,"#ee7a1c",se);for(let n of[-1,1])e.ball(n*.09,.85,-.225,.026,"#1c1c20",[0,.3,0,0],{n:7,k:5}),e.bar([n*.3,.42,0],[n*.62,.66,-.08],.03,"#5a4030",se)}),i.cyl(0,.59,0,.22,.07,"#2f8a5a",Al,{n:14,r2:.2})};ee.man=i=>{let t=i.pick(["#f08a1d","#f0c020"]);i.cyl(0,0,0,.045,.13,"#27406e",se,{n:7}),i.cyl(0,.12,0,.055,.13,t,se,{n:8,r2:.045,cap:1}),i.box(-.05,.05,.16,.18,-.056,.056,"#eef26a",[5,.3,6.5/8,0]),i.ball(0,.3,0,.045,"#e8b48c",se,{n:8,k:6}),i.cyl(0,.315,0,.055,.035,"#ffffff",se,{n:9,r2:.035,cap:1}),i.bar([.05,.22,0],[.13,.33,-.02],.022,t,se),i.bar([.13,.33,-.02],[.13,.47,-.02],.02,"#ff3a2a",[5,.3,6/8,0])};ee.plow=i=>{let t=[0,.35,0,.2];i.box(-.75,.75,.28,.95,-.5,.5,"#f0a81c",t,{b:.05,under:1}),i.box(-.45,.5,.95,1.3,-.34,.34,"#2a3a44",[0,.08,0,.6],{b:.03}),i.box(-.5,.55,1.3,1.36,-.4,.4,"#f0a81c",t,{b:.02});for(let e of[-1,1]){i.quad([e*1.2,.05,e*.8],[e*1.2,.05,-e*.8],[e*1,.72,-e*.8],[e*1,.72,e*.8],"#d8432e",t),i.quad([e*1.2,.05,-e*.8],[e*1.2,.05,e*.8],[e*1,.72,e*.8],[e*1,.72,-e*.8],"#a83222",t),i.bar([e*.7,.35,0],[e*1.08,.35,0],.12,"#444",Pt);for(let n of[-.5,.5])i.cyl(e*.42,.28,n>0?.42:-.6,.28,.18,"#17191c",[4,.9,0,0],{ax:"z",n:14,cap:1})}i.ball(0,1.42,0,.07,"#ff9a1e",[5,.3,6/8,0],{n:8,k:5})};var aa=(i,t,e,n,s,r)=>i.at(t,e,n,s,1,a=>{a.box(-.6,.6,0,.52,-.24,.24,r,[0,.55,0,.2],{b:.008,under:1});for(let o of"fb")a.face(o,-.6,.6,-.24,.24,(l,h)=>{for(let u=0;u<15;u++)a.slab(l,.04+u*.076,.075+u*.076,.04,.48,0,.012,r,[0,.55,0,.2])})}),Rl=["#b3392c","#2c5f8f","#2f7a56","#d08a28","#8a8f94","#6d3f74","#e2e0d8"];ee.cont=i=>{for(let t=0;t<3;t++)aa(i,0,t*.53,0,0,Rl[(t*3+1)%7])};ee.cont1=i=>aa(i,0,0,0,0,Rl[3]);ee.load=i=>{for(let t of[-.42,.42])for(let e of[-1.05,0,1.05])aa(i,e*.95,.35,t,0,i.pick(Rl));i.box(-1.7,1.7,.9,1,-.7,.7,"#e0b23a",Pt,{b:.02});for(let t of[-1,1])for(let e of[-.6,.6])i.bar([t*1.6,.95,e],[t*.5,12,e*.5],.025,"#2a2d31",Pt)};ee.boulder=i=>i.ball(0,.4,0,.62,"#4a3f3a",[6,.95,.9,0],{n:11,k:8,w:.1});ee.rock=i=>i.ball(0,.25,0,.5,"#8d8b88",[6,.95,.9,0],{n:10,k:7,w:.13,sy:.8});var Yi=i=>t=>{let{w:e,l:n,f:s,c:r,kind:a=0,m:o=be,sh:l,fh:h=.34,in:u=[.14,.14,.3,.16],rf:f}=i,c=e/2,m=n/2,d=l?.42:0,x=d+s*h;for(let p of"fbrl")t.face(p,-c,c,-m,m,(g,v)=>{let M=Math.max(2,Math.round(v/(i.cw||.42)));if(t.wall(g,0,v,d,x,M,s,{c:r,m:o,in:u,kind:a,dp:.035,sill:i.sill,rf:f}),l){let y=Math.max(1,Math.round(v/1));t.wall(g,0,v,0,d,y,1,{c:"#7a7068",in:[.06,.06,.08,.3],kind:2,dp:.02});for(let S=0;S<y;S++){let[b,_,w]=t.pick(mv);t.sign(g,v*(S+.05)/y,v*(S+.95)/y,d-.12,d+.04,.03,Re(b,_,w,5,1),.95),t.r()<.5&&t.slab(g,v*(S+.08)/y,v*(S+.92)/y,d-.15,d-.13,0,.16,_,Al)}}if(i.bal&&(p==="f"||p==="b"))for(let y=0;y<s;y++)t.slab(g,0,v,d+y*h-.015,d+y*h+.11,0,.11,i.bal,be),t.r()<.4&&Ch(t,g,.1,v-.1,d+y*h+.22,.09)});t.parapet(-c,c,-m,m,x,.1,r,.04,t.pick(["#868a84","#7c8a7e","#90887c"])),s>2&&t.hut(c*.3,x,m*.3,.5,.5,.3,r),s>4&&t.tank(c*.3,x+.32,m*.3,.7);for(let p=0;p<3;p++)t.ac(-c*.5,x,-m*.5+p*.22,Math.PI/2,1);i.bb&&$f(t,0,x,-m+.15,Math.min(1.5,e*.85),.5,Re(...i.bb)),i.ant&&Xi(t,-c*.6,m*.6,x,.6,s>5)},mv=[["\u30E9\u30FC\u30E1\u30F3 \u8C6A\u96E8","#c8281e","#fff3c8"],["\u304F\u3059\u308A\u306E\u30B2\u30F3\u30AD","#f0c020","#c8281e"],["\u55AB\u8336 \u3072\u3068\u3084\u3059\u307F","#5a3a24","#f3e2c0"],["\u53E4\u672C \u3057\u304A\u308A","#2f5f4a","#ffffff"],["\u82B1 \u3055\u304F\u3084","#e87a9a","#ffffff"],["\u30B9\u30CA\u30C3\u30AF \u591C\u660E\u3051","#5a2a78","#ffd34d"],["\u30AF\u30EA\u30FC\u30CB\u30F3\u30B0 \u767D","#e8f2fa","#1a5fa8"],["\u8089\u306E \u30E8\u30B7\u30C0\u30E4","#8f1f1a","#ffffff"],["\u30E1\u30AC\u30CD \u304F\u3063\u304D\u308A","#1f3f6f","#ffffff"],["\u3046\u3069\u3093 \u3053\u3057","#ffffff","#1f3f6f"]];ee.z1=Yi({w:2,l:2,f:4,c:"#cdbfa6",sh:1,bb:["\u5F15\u3063\u8D8A\u3057\u306F\u3001\u30D3\u30EB\u3054\u3068\u3002","#f4d42a","#1a1a1a",4.4,1],m:[7,.6,.4,0]});ee.z2=Yi({w:2.2,l:2,f:6,c:"#a9b4b8",sh:1,ant:1,in:[.05,.05,.32,.1],rf:.8});ee.z3=Yi({w:1.8,l:2.2,f:3,c:"#c98d70",sh:1,m:[7,.6,.4,0],bb:["\u3068\u306A\u308A\u3082\u3001\u7A7A\u8ECA\u3002","#1f5fa8","#ffffff",3.6,1]});ee.z4=Yi({w:2.4,l:2,f:9,c:"#ddd6c8",sh:1,ant:1,sill:"#c8bfae"});ee.z5=Yi({w:2,l:2,f:12,c:"#8fa2ac",sh:1,ant:1,m:Pt,in:[.03,.03,.2,.04],rf:1});ee.z6=Yi({w:2.6,l:2,f:5,c:"#e8dfd0",kind:1,bal:"#c9b79c"});ee.z7=Yi({w:2.2,l:2.2,f:7,c:"#b8a58f",kind:1,bal:"#e8e0d2"});ee.z8=Yi({w:1.6,l:1.8,f:2,c:"#e3d9c4",sh:1});ee.h1=i=>{for(let t of"fbrl")i.face(t,-.6,.6,-.65,.65,(e,n)=>i.wall(e,0,n,0,.75,3,2,{c:"#efe6d2",m:be,in:[.2,.2,.3,.18],kind:1,dp:.02,sill:"#fff"}));i.gable(-.6,.6,-.65,.65,.75,.4,"#3d5662",.1,"z","#efe6d2"),i.bush(-.75,.75,0,.12,-.95,-.86)};ee.h2=i=>{for(let t of"fbrl")i.face(t,-.7,.7,-.55,.55,(e,n)=>i.wall(e,0,n,0,.75,3,2,{c:"#d9b48f",m:be,in:[.2,.2,.3,.18],kind:1,dp:.02,sill:"#fff"}));i.gable(-.7,.7,-.55,.55,.75,.36,"#a5482f",.1,"x","#d9b48f"),i.tree(.75,0,-.8,.5)};ee.h3=i=>{for(let t of"fbrl")i.face(t,-.65,.65,-.6,.6,(e,n)=>i.wall(e,0,n,0,.75,3,2,{c:"#8a6a4e",m:[0,.9,0,0],in:[.2,.2,.3,.18],kind:1,dp:.02,sill:"#fff"}));i.gable(-.65,.65,-.6,.6,.75,.6,"#f2f6fa",.14,"z","#8a6a4e",be),i.box(.2,.38,1.1,1.55,.1,.28,"#8f5a48",[7,.8,.3,0])};ee.ware=i=>{for(let t of"fbrl")i.face(t,-1.6,1.6,-1.1,1.1,(e,n)=>{i.sheet(e,0,n,0,1,0,"#8f3f34",[7,.8,.25,0]);let s=Math.round(n/.8);for(let r=0;r<s;r++){let a=n*(r+.5)/s;(t==="f"||t==="b")&&i.slab(e,a-.22,a+.22,0,.55,0,.02,"#4a5a52",Pt),i.pane(e,a-.14,a+.14,.66,.84,.01,5,"#9cb0b4",.4),i.slab(e,n*r/s-.03,n*r/s+.03,0,1,0,.04,"#7a342b",[7,.8,.25,0])}t==="f"&&i.sign(e,n/2-.5,n/2+.5,.86,.98,.03,Re("\u7B2C\u4E03\u5009\u5EAB","#e8e0d0","#7a342b",5,1),.3)});i.gable(-1.6,1.6,-1.1,1.1,1,.5,"#596069",.08,"x","#8f3f34")};ee.gantry=i=>{let t="#d8402a",e=[0,.45,0,.2];for(let n of[-1.2,1.2])for(let s of[-.8,.8])i.bar([n,0,s],[n*.8,5,s*.7],.13,t,e);for(let n of[-1,1])i.bar([n*1.1,1.6,-.76],[n*1.1,1.6,.76],.1,t,e),i.bar([n*.82,4.9,-.7],[n*.82,4.9,.7],.1,t,e);i.box(-4.4,2.4,5,5.2,-.35,-.22,t,e,{under:1}),i.box(-4.4,2.4,5,5.2,.22,.35,t,e,{under:1}),i.bar([.6,5,0],[.6,6.6,0],.12,t,e),i.bar([.6,6.6,0],[-4.2,5.2,0],.04,"#e8e4dc",e),i.bar([.6,6.6,0],[2.3,5.2,0],.04,"#e8e4dc",e),i.box(-2.6,-2.2,4.6,5,-.3,.3,"#e8e4dc",e,{b:.02,under:1});for(let n of[-.2,.2])i.bar([-2.4,4.6,n],[-2.4,2.6,n],.012,"#222",Pt);aa(i,-2.4,2.1,0,Math.PI/2,"#2c5f8f"),i.ball(.6,6.68,0,.06,"#ff3020",[5,.3,6/8,0],{n:6,k:4})};ee.ship=i=>{let t=[0,.5,0,.1],e=9,n=s=>.95*Math.min(1,Math.pow(Math.min(1,(s+.02)*3.2),.6));for(let s=0;s<e;s++)for(let r of[-1,1]){let a=s/e,o=(s+1)/e,l=c=>-4+8*c,h=(c,m)=>[r*n(c)*(m>0?1:.8),m,l(c)],u=[h(o,-.6),h(a,-.6),h(a,.5),h(o,.5)];i.quad(...r>0?u:[u[1],u[0],u[3],u[2]],"#24405f",t);let f=[h(o,.5),h(a,.5),h(a,.66),h(o,.66)];i.quad(...r>0?f:[f[1],f[0],f[3],f[2]],"#e8e6de",t),r>0&&i.quad([-n(o),.5,l(o)],[n(o),.5,l(o)],[n(a),.5,l(a)],[-n(a),.5,l(a)],"#7a5a44",t)}i.quad([-.95,-.6,4],[.95,-.6,4],[.95,.66,4],[-.95,.66,4],"#24405f",t),i.box(-.7,.7,.5,1.5,2.3,3.4,"#f0eee6",t,{b:.03}),i.face("f",-.7,.7,2.3,3.4,(s,r)=>i.sheet(s,.08,r-.08,1.2,1.38,.004,"#22333c",[0,.08,0,.6])),i.cyl(0,1.5,2.95,.2,.5,"#d8402a",t,{n:12,cap:1});for(let s=0;s<4;s++)for(let r=0;r<2;r++)aa(i,-0,.5+r*.53,-2.2+s*1,0,Rl[(s*2+r)%7])};ee.dome=i=>{i.cyl(0,0,0,1.25,.3,"#d6dade",se,{n:24,r2:1.2}),i.ball(0,.3,0,1.2,"#cfe4ee",[1,.05,5/8,1],{n:20,k:12});for(let t=0;t<10;t++){let e=t/10*6.283;for(let n=0;n<6;n++){let s=n/6*1.57,r=(n+1)/6*1.57,a=o=>[Math.cos(e)*Math.cos(o)*1.21,.3+Math.sin(o)*1.21,Math.sin(e)*Math.cos(o)*1.21];i.bar(a(s),a(r),.03,"#eef1f3",Pt)}}i.box(-.3,.3,0,.45,-1.5,-1.1,"#c4cacf",Pt,{b:.03})};ee.rocket=i=>{let t=[0,.35,0,.3];i.cyl(0,.5,0,.42,3.2,"#f0f0ec",t,{n:18}),i.cyl(0,3.7,0,.42,.9,"#d8402a",t,{n:18,r2:.03}),i.cyl(0,.2,0,.3,.32,"#4a4f55",Pt,{n:14,r2:.2});for(let e=0;e<4;e++)i.at(0,0,0,e*Math.PI/2+.78,1,n=>{n.quad([.4,1.4,.02],[.95,.1,.02],[.95,0,.02],[.4,.5,.02],"#d8402a",t),n.quad([.4,.5,-.02],[.95,0,-.02],[.95,.1,-.02],[.4,1.4,-.02],"#d8402a",t)});i.ball(0,2.8,-.36,.13,"#22333c",[0,.08,0,.6],{n:10,k:6})};ee.dish=i=>{i.cyl(0,0,0,.3,.8,"#c9ced2",Pt,{n:8,r2:.16}),i.at(0,1.15,0,.5,1,t=>t.cyl(0,0,-.3,.85,.3,"#eef0f1",se,{ax:"z",n:20,r2:.2,cap:1}))};ee.volc=i=>{let n=(s,r)=>{let a=s/26*6.2832,o=r/7,l=(6.2*Math.pow(1-o,1.5)+1)*(1+.12*Math.sin(a*7+r)+.06*Math.sin(a*13));return[Math.cos(a)*l,o*6.4,-Math.sin(a)*l]};for(let s=0;s<7;s++)for(let r=0;r<26;r++)i.quad(n(r,s),n(r+1,s),n(r+1,s+1),n(r,s+1),s>5?"#5a2a1c":s>3?"#4a3a34":"#4d4a42",[6,.95,.9,0]);i.cyl(0,6.2,0,1,.02,"#ff6a1a",[5,.3,7/8,0],{n:16,cap:1});for(let s=0;s<5;s++){let r=[2,7,12,17,23][s];for(let a=7;a>7-(2+s%3);a--){let o=n(r,a),l=n(r+.4,a-1);i.bar([o[0]*1.02,o[1]+.05,o[2]*1.02],[l[0]*1.02,l[1]+.05,l[2]*1.02],.22,"#ff5a14",[5,.3,7/8,0])}}};ee.hill=i=>{let n=(s,r)=>{let a=s/18*6.2832,o=r/5,l=(5*Math.cos(o*1.57)+.01)*(1+.1*Math.sin(a*5+1));return[Math.cos(a)*l,Math.sin(o*1.57)*3.2,-Math.sin(a)*l]};for(let s=0;s<5;s++)for(let r=0;r<18;r++)i.quad(n(r,s),n(r+1,s),n(r+1,s+1),n(r,s+1),"#eef4fa",[10,.9,0,0])};var Zf=Un,Kf=ee,Jf=(i,t=7)=>{let e=new vs(t+i.length*13),n=(Un[i]||ee[i])(e);return{k:i,g:e.done(),wheels:n||null}};function jf(){let i=new vs(3),t=[4,.85,0,0],e=28,n=.17,s=[[.62,n*.7],[.86,n],[.96,n*.92],[1,n*.74]];for(let r=0;r<e;r++){let a=r/e*6.2832,o=(r+1)/e*6.2832,l=(u,f,c)=>[c,Math.cos(u)*f,Math.sin(u)*f];for(let u of[-1,1])for(let f=0;f<3;f++){let[c,m]=s[f],[d,x]=s[f+1],p=[l(a,c,u*m),l(o,c,u*m),l(o,d,u*x),l(a,d,u*x)];i.quad(...u>0?[p[0],p[3],p[2],p[1]]:p,"#1b1c1f",t)}let h=r%2?1.03:.985;for(let u of[-1,1]){let f=u>0?.01:-n*.74,c=u>0?n*.74:-.01;i.quad(l(a,h,c),l(o,h,c),l(o,h,f),l(a,h,f),r%2?"#232428":"#0f1012",t)}}for(let r of[-1,1]){i.cyl(r>0?n*.35:-n*.72,0,0,.6,n*.37,"#aeb4b9",Pt,{ax:"x",n:20,cap:1}),i.cyl(r>0?n*.7:-n*1.05,0,0,.24,n*.35,"#d6dadd",Pt,{ax:"x",n:12,cap:1});for(let a=0;a<6;a++){let o=a/6*6.2832;i.cyl(r>0?n*.7:-n*.85,Math.cos(o)*.42,Math.sin(o)*.42,.055,n*.15,"#3a3d41",Pt,{ax:"x",n:6,cap:1}),i.cyl(r>0?n*.72:-n*.73,Math.cos(o+.52)*.42,Math.sin(o+.52)*.42,.08,n*.02,"#1a1b1d",Pt,{ax:"x",n:8,cap:1})}}return i.done()}var Ce=q;var Yt={uSun:{value:new Qt},uSD:{value:new Ce(.4,.8,.4)},uSky:{value:new Qt},uGnd:{value:new Qt},uFog:{value:new Qt},uFogR:{value:new ae(0,0,22,30)},uT:{value:0},uCam:{value:new Ce},uRoom:{value:1},uLit:{value:.5},uNeon:{value:.5},uWet:{value:0},uSnow:{value:0},uFlash:{value:0},uPanic:{value:0},uS0:{value:null},uS1:{value:null},uM0:{value:new fe},uM1:{value:new fe},uShK:{value:1},uEnv:{value:null},uEC:{value:new Ce(0,2.4,4)},uEB:{value:new Ce(15,14,22)},uCrew:{value:null},uSign:{value:null},uLampT:{value:null},uLampR:{value:new ae(0,0,1,1)},uLampC:{value:new Qt},uHP:{value:new ae(0,0,0,1)},uHB:{value:new ae(1,1,0,0)}},$i=(i={})=>({...Yt,...i}),gv="float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",rr=`precision highp sampler2DShadow;
uniform vec3 uSun, uSD, uSky, uGnd, uFog, uCam, uEC, uEB, uLampC; uniform vec4 uFogR, uLampR, uHP, uHB; uniform float uT, uRoom, uLit, uNeon, uWet, uSnow, uFlash, uPanic, uShK; uniform sampler2DShadow uS0, uS1; uniform mat4 uM0, uM1; uniform samplerCube uEnv; uniform sampler2D uLampT;
${gv}
float sh1(sampler2DShadow s, mat4 M, vec3 p, float px, float b){ vec4 q = M*vec4(p,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= b; float a = 0.; a += texture(s, c+vec3(-.6,-1.1,0.)*vec3(px,px,1.)); a += texture(s, c+vec3(1.1,-.6,0.)*vec3(px,px,1.)); a += texture(s, c+vec3(.6,1.1,0.)*vec3(px,px,1.)); a += texture(s, c+vec3(-1.1,.6,0.)*vec3(px,px,1.)); return a*.25; }
float shadow(vec3 p, vec3 n){ vec3 q = p + n*.045; return mix(1., min(sh1(uS0,uM0,q,.0007,.0012), sh1(uS1,uM1,q,.0011,.0016)), uShK); }
vec3 env(vec3 p, vec3 r, float ro){ vec3 a = (sign(r)*uEB - (p-uEC))/ (abs(r)+1e-4) * sign(r); float t = min(min(abs(a.x),abs(a.y)),abs(a.z)); vec3 d = p-uEC + r*t; return textureLod(uEnv, d, ro*6.).rgb; }
vec3 lampAt(vec3 p, vec3 n){ vec2 q = (p.xz-uLampR.xy)/uLampR.zw; vec3 c = texture2D(uLampT, q).rgb*uLampC; float up = exp(-max(p.y,0.)*.75); c *= up*(.55+.45*max(n.y,0.)+.25*(1.-abs(n.y)));
  if (uHB.z > .001) { vec2 d = p.xz-uHP.xy; vec2 l = vec2(d.x*uHP.w+d.y*uHP.z, d.x*uHP.z-d.y*uHP.w); float f = l.y-uHB.y; if (f > 0.) { float w = .55+f*.34; float a = 0.; for(int i=0;i<2;i++){ float x = (l.x-(i==0?-1.:1.)*uHB.x*.7)/w; a += exp(-x*x*2.4); } a *= smoothstep(0.,1.2,f)*exp(-f*.20)*exp(-max(0.,p.y-.5-f*.10)*3.); c += vec3(1.,.93,.78)*a*uHB.z*(.35+.65*max(n.y,dot(n,normalize(vec3(-d.x,.5,-d.y))))); } float g = -l.y-uHB.y; if (g > 0.) c += vec3(1.,.06,.03)*uHB.w*exp(-g*1.1)*exp(-abs(l.x)*.7)*exp(-p.y*1.4); }
  return c; }
vec3 fog(vec3 c, vec3 p){ float d = distance(p.xz, uFogR.xy); float k = smoothstep(uFogR.z, uFogR.w, d); return mix(c, uFog, k*.94); }
vec3 lit(vec3 alb, vec3 n, vec3 p, float ao, float ro, float me){ vec3 v = normalize(uCam-p), hv = normalize(v+uSD); float nl = max(dot(n,uSD),0.), nh = max(dot(n,hv),0.), nv = max(dot(n,v),.02), vh = max(dot(v,hv),0.); float s = nl > 0. ? shadow(p,n) : 0.; float a = max(ro*ro,.004), a2 = a*a; float dd = nh*nh*(a2-1.)+1.; float D = a2/(3.14159*dd*dd); vec3 F0 = mix(vec3(.04), alb, me); vec3 F = F0+(1.-F0)*pow(1.-vh,5.); float G = .25/(mix(nl,1.,a*.5)*mix(nv,1.,a*.5)+.001);
  float h = n.y*.5+.5; vec3 amb = mix(uGnd,uSky,h*h*.5+h*.5); vec3 df = alb*(1.-me); vec3 L = lampAt(p,n); vec3 c = df*(amb*ao + uSun*nl*s + L*mix(1.,ao,.5)); c += min(D*G,30.)*F*uSun*nl*s; vec3 R = reflect(-v,n); vec3 Fr = F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.); c += env(p,R,ro)*Fr*ao*(1.-ro*.55); c += df*vec3(.7,.85,1.2)*uFlash*(.3+.7*max(n.y,0.))*ao; return c; }`,ed=`attribute vec4 nrm, col, mat, uv4; varying vec3 vP, vN, vL; varying vec4 vC, vU; flat varying vec4 vM; varying vec3 vLN;
#ifdef BEND
uniform float uH, uTw; uniform vec2 uLean;
void bend(inout vec3 p, inout vec3 n){ float t = clamp((p.y-.5)/uH,0.,1.4), a = uTw*t, s = sin(a), c = cos(a); p.xz = mat2(c,s,-s,c)*p.xz; n.xz = mat2(c,s,-s,c)*n.xz; vec2 d = uLean*uH*t*t, g = uLean*2.*t; p.xz += d; p.y -= dot(d,d)/(uH*1.3); n.y -= dot(n.xz,g); n = normalize(n); }
#endif
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vLN = n; vC = vec4(col.rgb*col.rgb, col.a); vM = mat*vec4(255.,1.,1.,1.); vU = uv4;
#ifdef BEND
bend(p,n);
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
#ifdef USE_INSTANCING_COLOR
if (mat.x*255. < .5 || mat.x*255. > 9.5) vC.rgb *= instanceColor; vU.z += instanceColor.r*77.;
#endif
vec4 w = M*vec4(p,1.); vP = w.xyz; vN = normalize(mat3(M)*n); gl_Position = projectionMatrix*viewMatrix*w; }`,xv=`${rr}
uniform sampler2D uCrew, uSign; uniform vec4 uLs; uniform vec4 uHit[6]; uniform float uAct, uEm; uniform vec2 uSl; varying vec3 vP, vN, vL, vLN; varying vec4 vC, vU; flat varying vec4 vM;
vec4 crew(float i, vec2 q){ if (q.x<.01||q.x>.99||q.y<.01||q.y>.99) return vec4(0.); vec2 c = vec2(mod(i,8.), floor(i/8.)); vec4 t = textureLod(uCrew, (c+vec2(q.x,1.-q.y))/vec2(8.,2.), .5); return vec4(t.rgb*t.rgb, t.a); }
// a room behind the pane: walls, floor, lamps in the ceiling, furniture, and whoever works there
vec3 room(vec3 p, vec3 n, vec2 q, float sd, vec2 sz, float kind, out float lamp){ float H = sz.y*1.12, W = max(sz.x*1.15, H*1.1), D = max(H*1.25,.26); vec3 rd = normalize(p-uCam), T = normalize(cross(vec3(0.,1.,0.),n)), Up = cross(n,T); vec3 d = vec3(dot(rd,T), dot(rd,Up), max(.03,-dot(rd,n))); vec3 o = vec3((q.x-.5)*sz.x+W*.5, q.y*sz.y+H*.04, 0.);
  vec3 k = vec3(d.x>0.?(W-o.x)/d.x:-o.x/min(d.x,-1e-4), d.y>0.?(H-o.y)/d.y:-o.y/min(d.y,-1e-4), D/d.z); float t = min(k.x,min(k.y,k.z)); vec3 h = o+d*t; float r1 = h1(sd), r2 = h1(sd+3.7), r3 = h1(sd+9.1); float on = step(1.-uLit, r1); 
  vec3 wall = kind<.5 ? mix(vec3(.62,.62,.58),vec3(.48,.56,.62),r2) : kind<1.5 ? mix(vec3(.72,.58,.42),mix(vec3(.75,.70,.60),vec3(.55,.62,.52),r3),r2) : kind<2.5 ? vec3(.86,.86,.82) : kind<3.5 ? vec3(.74,.70,.56) : vec3(.60,.55,.48); vec3 lc = kind<.5 ? vec3(1.,.97,.86) : kind<1.5 ? mix(vec3(1.,.72,.40),vec3(1.,.88,.66),r3) : kind<2.5 ? vec3(1.,1.,.96) : kind<3.5 ? vec3(1.,.95,.80) : vec3(1.,.82,.56); vec3 c; vec2 L = vec2(h.x/W-.5, h.z/D-.5);
  if (t==k.y) { if (d.y<0.) { c = kind<.5 ? vec3(.20,.24,.30)+.05*step(.5,fract(h.x/H*2.+floor(h.z/H*4.)*.5)) : kind<1.5 ? vec3(.42,.28,.16)*(.8+.2*step(.5,fract(h.x/H*5.))) : kind<2.5 ? vec3(.80,.82,.82) : vec3(.50,.38,.24); c *= 1.-.45*smoothstep(.2,.7,length(L)); } else { c = vec3(.75); float s = step(.30,fract(h.z/D*2.))*step(fract(h.z/D*2.),.62)*step(.12,h.x/W)*step(h.x/W,.88); c = mix(c, lc*(2.5+2.*uRoom), s*on); } } else { c = wall*(t==k.z?1.:.82); float y = h.y/H; if (t==k.z) { float x = h.x/W; if (kind>1.5 && kind<2.5) { float s = fract(y*4.5); c = mix(c, .15+.85*vec3(h1(floor(x*16.)+sd),h1(floor(x*16.)+sd+5.),h1(floor(x*16.)+floor(y*4.5)*7.)), step(.18,s)*step(.05,x)*step(x,.95)); } else if (kind>2.5&&kind<3.5) { c = mix(c, vec3(.07,.22,.15), step(.12,x)*step(x,.88)*step(.38,y)*step(y,.80)); } else if (r3>.4) { vec2 f = abs(vec2(x-.3-r2*.4,y-.62)); c = mix(c, vec3(.9)*vec3(r1,r2,.5)+.1, step(f.x,.10)*step(f.y,.12)); } } c *= .62+.38*smoothstep(0.,.35,y); }
  float dep = t*d.z/D; c *= 1.-.35*dep; float sl = dot(uSl, T.xz)*1.0; float ph = floor(uT*(5.+3.*r2)+r1*9.);
  if (kind<4.5) { for(int i=0;i<2;i++){ float z = i==0 ? D*.62 : D*.24; float tz = z/d.z; if (tz<t) { vec3 g = o+d*tz; float s = i==0?H*.95:H*.92; bool per = i==0 ? r2<.75 : r3<.55+.4*uAct; float cell; float cx = W*(.5+(h1(sd+float(i)*5.)-.5)*.5); if (i==1&&kind<.5&&r1<.5 || i==0&&!per) { cell = 12.+floor(h1(sd+2.)*4.); s = H*1.0; } else { cell = floor(h1(sd*1.3+float(i)*3.+ (uAct>.25?floor(ph*.5):0.))*12.); cx += sl*W*(.5+.3*r1) + sin(uT*(3.+r1*4.)+r2*6.)*W*.10*uAct; } vec2 u = vec2((g.x-cx)/s+.5, (g.y-(uAct>.2&&cell<12.?abs(sin(uT*8.+r1*20.))*H*.06:0.))/s+.02); if (cell<12. && h1(sd+float(i))<.5) u.x = 1.-u.x; vec4 m = crew(cell,u); if (kind>.5&&cell>11.5) m.a *= 0.; c = mix(c, m.rgb*vec3(1.5,1.32,1.18)/max(1.,uRoom*on*.8), m.a); if (cell>11.5&&m.a>.5) c += m.rgb*step(.45,u.y)*.25; } } }
  if (kind>.5&&kind<1.5) { float cu = smoothstep(.0,.03,abs(q.x-.5)-(.20+.28*r2)); vec3 cc = mix(vec3(.85,.80,.70),vec3(.45,.55,.65),r3)*(.75+.25*sin(q.x*60.)); c = mix(c, cc, cu*step(.35,r1)); } if (kind<.5 && r3<.35) { float b = step(1.-r2*.55, q.y); c = mix(c, vec3(.70,.70,.66)*(.75+.25*step(.4,fract(q.y*sz.y*70.))), b); }
  lamp = on; return c*mix(vec3(.16,.18,.22), lc*uRoom, on) + lc*on*uRoom*min(uNeon,1.2)*.16; }
void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, me = vM.w, ao = vC.a; vec3 alb = vC.rgb, em = vec3(0.); vec3 v = normalize(uCam-vP); float px = length(fwidth(vP));
  float br = 0., cr = 0.; for(int i=0;i<6;i++){ if (uHit[i].w>.01) { float d = distance(vL,uHit[i].xyz)/uHit[i].w; br = max(br, 1.-d); } }
  if (ty > .5 && ty < 1.5) { float k = pa*8.; vec2 sz = vec2(floor(vU.w/1000.), mod(vU.w,1000.))/200.; vec2 q = vU.xy; float sd = floor(vU.z+.5); float nv = max(dot(n,v),0.); float F = .05+.95*pow(1.-nv,4.4); vec3 wob = n; { vec2 g = vec2(sd*.37, sd*.71); wob = normalize(n + (vec3(h1(sd),h1(sd+1.),h1(sd+2.))-.5)*.035 + .012*sin(vec3(q.x*7.+sd,q.y*6.,q.x*5.)) ); } vec3 rf = env(vP, reflect(-v,wob), .02); float s = shadow(vP,n); float sp = pow(max(dot(reflect(-v,wob),uSD),0.), 900.)*60.; vec3 c; float on = 0.; if (k > 4.5) c = alb*(uSky*.4+uSun*.12*s); else { c = room(vP,n,q,sd,sz,k,on); c += alb*uSun*max(dot(n,uSD),0.)*s*.05; } float mir = max(F, vM.w*.30); c = c*mix(vec3(1.),alb*1.25,.30+.30*vM.w)*(1.-mir) + rf*mir + uSun*sp*s*(.3+F);
    float fr = smoothstep(.0,.02+px*.5,min(min(q.x,1.-q.x)*sz.x,min(q.y,1.-q.y)*sz.y)); c = mix(vec3(.10)*(uSky+uSun*.2), c, .35+.65*fr); if (br > 0.) { vec2 z = q*sz*22.; vec2 id = floor(z); float a = 9., b = 9.; for(int j=-1;j<2;j++) for(int i=-1;i<2;i++){ vec2 g = id+vec2(float(i),float(j)); vec2 o = g+vec2(h2(g+sd),h2(g+sd+9.))-z; float d = dot(o,o); if (d<a) { b = a; a = d; } else if (d<b) b = d; } float e = smoothstep(.10,.0,sqrt(b)-sqrt(a)); float hole = step(h2(id+sd*3.), br*1.3-.25); c = mix(c, c*.35+vec3(.02), hole*.8); c += e*(uSky*.7+uSun*.5*s)*smoothstep(0.,.3,br)*(1.-hole*.6); }
    gl_FragColor = vec4(fog(c+vec3(.6,.8,1.1)*uFlash*F*2., vP), 1.); return; }
  if (ty > 1.5 && ty < 2.5) { vec4 t = texture2D(uSign, vU.xy); alb = t.rgb; em = alb*alb*pa*uNeon*(.92+.08*sin(uT*50.+vU.x*3.)); ro = .4; }
  else if (ty > 4.5 && ty < 5.5) { float c = floor(pa*8.+.25), f = pa*8.; float a = 1.; if (c < 1.5) a = abs(uLs.x); else if (c < 2.5) a = .12+uLs.y; else if (c < 3.5) a = uLs.z*step(.5,fract(uT*2.6)); else if (c < 4.5) a = uLs.w*step(.5,fract(uT*2.6)); else if (c < 5.5) a = max(0.,-uLs.x); else if (f < 6.3) a = .3+.7*step(.5,fract(uT*.8+vL.x)); else if (f > 6.9) a = 1.3+.5*sin(uT*9.+vP.x*20.)*sin(uT*13.+vP.z); else a = clamp(uNeon,.15,1.); em = alb*(.25+a*3.2)*uEm; ro = .15; }
  else if (ty > 6.5 && ty < 7.5) { float s = max(.08,pa*.36); vec2 q = vU.xy/vec2(s,s*.42); q.x += .5*mod(floor(q.y),2.); vec2 f = fract(q); float w = fwidth(q.y); float ln = max(smoothstep(.10,.0,min(f.x,1.-f.x)*.42), smoothstep(.12,.0,min(f.y,1.-f.y))); float fd = smoothstep(.9,.25,w); alb *= 1.-ln*.30*fd; alb *= .90+.20*h2(floor(q))*fd; n = normalize(n+vec3(0.,(f.y-.5)*.22*fd,0.)); }
  else if (ty > 5.5 && ty < 6.5) { if (pa > .5) { float a = n2(vP.xz*5.+vP.y*3.)*.6+n2(vP.xy*13.+vP.z*7.)*.4; alb *= .6+.8*a; n = normalize(n+(vec3(n2(vP.yz*9.),n2(vP.xz*9.+7.),n2(vP.xy*9.+3.))-.5)*.8); } else { float s = pa; vec2 q = vU.xy/vec2(s*1.5,s); q.x += h1(floor(q.y))*.9; vec2 f = fract(q); float ln = smoothstep(.10,.02,min(min(f.x,1.-f.x)*1.4,min(f.y,1.-f.y))); alb *= (.78+.40*h2(floor(q)+floor(vU.z)))*(1.-.5*ln); n = normalize(n+vec3(f.x-.5,(f.y-.5),f.x-.5)*.14); } }
  else if (ty > 7.5 && ty < 8.5) { float a = n2(vP.xz*17.+vP.y*11.), b = n2(vP.xy*41.+vP.z*31.); alb *= .55+.55*a+.45*b; n = normalize(n+(vec3(a,b,n2(vP.zy*29.))-.5)*1.1); em = alb*uSun*.10*max(dot(-v,uSD),0.); }
  else if (ty > 9.5) { alb *= .94+.10*n2(vU.xy*9.+vP.y); float dr = smoothstep(.55,1.,n2(vec2(vU.x*9.,vU.y*.9)))*.12; alb *= 1.-dr; }
  else if (ty < .5) alb *= .97+.06*n2(vL.xy*6.+vL.z*5.);
  if (br > .0 && ty < 8.) { float a = n2(vL.xy*13.+vL.z*17.); float k = smoothstep(.35,.75,br*1.1+a*.5-.3); alb = mix(alb, vec3(.16,.13,.11)*(1.+a), k*.85); ro = mix(ro,.95,k); }
  if (uSnow > .01 && uEm < 1.5) { float k = smoothstep(.45,.8,n.y+n2(vP.xz*3.)*.25-.1)*uSnow; alb = mix(alb, vec3(.86,.91,.98), k); ro = mix(ro,.8,k); me *= 1.-k; em *= 1.-k; }
  if (uWet > .01) { alb *= 1.-.22*uWet; ro = mix(ro, ro*.55, uWet*max(0.,n.y)); }
  gl_FragColor = vec4(fog(lit(alb,n,vP,ao,ro,me)+em, vP), 1.); }`,vv=ed.replace(/varying[^;]*;|flat varying[^;]*;/g,"").replace(/void main\(\)\{[^]*$/,`void main(){ vec3 p = position, n = nrm.xyz;
#ifdef BEND
bend(p,n);
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*M*vec4(p,1.); }`),oa=(i={})=>{let t=Array.from({length:6},()=>new ae(0,0,0,0)),e={uH:{value:5},uTw:{value:0},uLean:{value:new $t},uLs:{value:new ae(1,0,0,0)},uHit:{value:t},uAct:{value:0},uSl:{value:new $t},uEm:{value:1}},n=i.bend?{BEND:1}:{},s=new Ee({defines:n,uniforms:$i(e),vertexShader:ed,fragmentShader:xv,side:i.two?He:ci});return s.dm=new Ee({defines:n,uniforms:e,vertexShader:vv,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",side:He,colorWrite:!1}),s.own=e,s},Fn={},Ih={},Qf=null,td=(i,t)=>{let e=new Xe;if(t)for(let s=0;s<i.n;s++)i.c[s*4+3]=t[s];let n=e.rects=[];for(let s=0;s<i.n;s++)i.m[s*4]===2&&n.push(s);return e.setAttribute("position",new De(i.p,3)),e.setAttribute("nrm",new De(i.nn,4,!0)),e.setAttribute("col",new De(i.c,4,!0)),e.setAttribute("mat",new De(i.m,4,!0)),e.setAttribute("uv4",new De(i.u,4)),e.setIndex(new De(i.n<65536?Uint16Array.from(i.i):i.i,1)),e.computeBoundingBox(),e.computeBoundingSphere(),e};async function nd(i,t){let e=0,n=0,s=[...Object.keys(Zf),...Object.keys(Kf)];for(let r of s){let{g:a,wheels:o}=Jf(r);Fn[r]=td(a,i?.subarray(e,e+a.n)),o&&(Ih[r]=o),e+=a.n,++n%6===0&&t&&await t(n/s.length)}Qf=td(jf()),Fn.wheel=Qf,i&&e!==i.length&&console.warn("ao size",e,i.length)}function id(){let t=document.createElement("canvas");t.width=t.height=2048;let e=t.getContext("2d"),n=0,s=0,r=0,a=[],o='"Dela","ZenB","Hiragino Sans",sans-serif',l='"ZenB","Hiragino Sans",sans-serif',h=Tl.map((f,c)=>({s:f,i:c,h:f.v?Math.min(330,58*f.h):f.clock||f.ring?150:f.sub?170:104})).sort((f,c)=>c.h-f.h);for(let{s:f,i:c,h:m}of h){let d=Math.min(1e3,Math.round(m*f.w/f.h));d=Math.max(40,d),n+d+6>2048&&(n=0,s+=r+6,r=0),r=Math.max(r,m),a[c]=[n,s,d,m],e.save(),e.translate(n,s),e.beginPath(),e.rect(0,0,d,m),e.clip(),e.fillStyle=f.bg,e.fillRect(0,0,d,m),e.fillStyle=f.fg,e.textAlign="center",e.textBaseline="middle";let x=(p,g,v,M,y,S=o)=>{let b=y;e.font=`${b}px ${S}`;let _=e.measureText(p).width;if(_>M){e.save(),e.translate(g,v);let w=M/_;e.scale(Math.max(w,.5),w<.5?w/.5:1),e.fillText(p,0,b*.04),e.restore()}else e.fillText(p,g,v+b*.04)};if(f.clock){e.beginPath(),e.arc(d/2,m/2,d*.47,0,7),e.lineWidth=5,e.strokeStyle="#222",e.stroke();for(let p=0;p<12;p++){let g=p/12*6.283;e.lineWidth=p%3?3:7,e.beginPath(),e.moveTo(d/2+Math.cos(g)*d*.42,m/2+Math.sin(g)*d*.42),e.lineTo(d/2+Math.cos(g)*d*.35,m/2+Math.sin(g)*d*.35),e.stroke()}e.lineCap="round";for(let[p,g,v]of[[-2.6,.22,9],[-1.05,.32,6]])e.lineWidth=v,e.beginPath(),e.moveTo(d/2,m/2),e.lineTo(d/2+Math.cos(p)*d*g,m/2+Math.sin(p)*d*g),e.stroke()}else if(f.ring)e.lineWidth=9,e.strokeStyle=f.fg,e.beginPath(),e.arc(d/2,m/2,d*.42,0,7),e.stroke(),x(f.t,d/2,m/2,d,m*.56);else if(f.plate){let[p,g]=f.t.split("|");e.strokeStyle=f.fg,e.lineWidth=3,e.strokeRect(3,3,d-6,m-6),x(p,d/2,m*.24,d*.7,m*.26,l),x(g,d/2,m*.66,d*.86,m*.56)}else if(f.v){let p=[...f.t],g=m/(p.length+.15);p.forEach((v,M)=>x(v==="\u3000"?"":v,d/2,g*(M+.58),d*.86,Math.min(g*.92,d*.84))),e.strokeStyle=f.fg,e.lineWidth=2,e.strokeRect(2,2,d-4,m-4)}else{let p=0,g=m,v=0;if(f.st){let M=m*.11;f.st.forEach((y,S)=>{e.fillStyle=y,e.fillRect(0,m-M*(f.st.length-S),d,M+1)}),g=m-M*f.st.length,e.fillStyle=f.fg}if(f.sub&&(x(f.sub,d/2,g*.8,d*.9,g*.2,l),g*=.72),f.face){let M=g*.36;v=M*2.6;let y=d*.5-d*.3,S=g*.5;e.fillStyle="#f08a1d",e.beginPath(),e.arc(y,S,M,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=M*.16,e.lineCap="round",e.beginPath(),e.arc(y,S,M*.55,.4,2.74),e.stroke(),e.fillStyle="#fff";for(let b of[-.3,.3])e.beginPath(),e.arc(y+b*M,S-M*.22,M*.11,0,7),e.fill();e.fillStyle=f.fg}x(f.t,d/2+v*.5,p+g*.5,d*.9-v,g*.74)}e.restore(),n+=d+6}s+r>2048&&console.warn("signs overflow",s+r);for(let f in Fn){let c=Fn[f],m=c.attributes.uv4;for(let d of c.rects){let x=a[m.getZ(d)];x&&m.setXY(d,(x[0]+1.5+m.getX(d)*(x[2]-3))/2048,(x[1]+x[3]-1.5-m.getY(d)*(x[3]-3))/2048)}m.needsUpdate=!0,c.rects=[]}let u=new ki(t);return u.colorSpace=fn,u.flipY=!1,u.anisotropy=8,Yt.uSign.value=u,t}var sd=(i,t=!1)=>new Promise((e,n)=>new Br().load(i,s=>{s.colorSpace=t?fn:yn,s.flipY=!1,s.anisotropy=4,e(s)},void 0,()=>n(new Error(i)))),Cl=class{constructor(t,e=2048,n=1024){this.r=t;let s=r=>{let a=new Ve(r,r,{depthBuffer:!0});return a.depthTexture=new Yn(r,r,An),a.depthTexture.compareFunction=Jr,a.depthTexture.magFilter=a.depthTexture.minFilter=Be,t.initRenderTarget(a),a};this.t=[s(e),s(n)],this.c=[new Ai,new Ai],Yt.uS0.value=this.t[0].depthTexture,Yt.uS1.value=this.t[1].depthTexture,this.b=new fe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.sc=new wi,this.sc.matrixWorldAutoUpdate=!1}draw(t,e,n,s,r,a=0){let o=this.c[t],l=Yt.uSD.value,h=this.r,u=r*2/this.t[t].width;n=Math.round(n/u/4)*u*4,s=Math.round(s/u/4)*u*4,o.left=o.bottom=-r,o.right=o.top=r,o.near=1,o.far=110,o.position.set(n+l.x*55,a+l.y*55,s+l.z*55),o.up.set(0,0,-1),o.lookAt(n,a,s),o.updateProjectionMatrix(),o.updateMatrixWorld(),Yt[t?"uM1":"uM0"].value.multiplyMatrices(this.b,o.projectionMatrix).multiply(o.matrixWorldInverse);let f=[];for(let d of e)!d.visible||!d.material.dm||(f.push([d,d.material,d.parent]),d.material=d.material.dm);let c=h.autoClear;h.autoClear=!0,h.setRenderTarget(this.t[t]),h.clear();let m=this.sc;m.children=f.map(d=>d[0]),h.render(m,o),m.children=[];for(let[d,x]of f)d.material=x;h.setRenderTarget(null),h.autoClear=c}};function ar(i){let t=i>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.weighted=n=>{let s=0;for(let a of n)s+=a[1];let r=e()*s;for(let a of n)if((r-=a[1])<=0)return a[0];return n[0][0]},e}var Tt=(i,t,e)=>i<t?t:i>e?e:i,te=(i,t,e)=>i+(t-i)*e,On=i=>(i=Tt(i,0,1),i*i*(3-2*i));var Je=(i,t,e,n)=>te(i,t,1-Math.exp(-e*n));var Il=Math.PI/180,_v=i=>new Ce(...i).normalize(),yv={day:{sun:[2.62,2.2,1.66],sd:[-.55,.74,.38],sky:[.52,.68,.98],gnd:[.34,.28,.22],fog:[.7,.8,.92],room:.85,lit:.55,neon:.16,wet:0,snow:0,lamp:[0,0,0],head:0,zen:[.2,.42,.86],hor:[.78,.87,.96],bloom:.3,exp:.98,sat:1.12,g:0},dusk:{sun:[2.95,1.62,.66],sd:[-.78,.42,.3],sky:[.26,.36,.66],gnd:[.21,.17,.16],fog:[.6,.45,.36],room:1.5,lit:.78,neon:.75,wet:0,snow:0,lamp:[.9,.55,.25],head:.55,zen:[.17,.2,.5],hor:[1,.55,.32],bloom:.48,exp:1.02,sat:1.12,g:1},night:{sun:[.62,.84,1.4],sd:[.5,.72,.34],sky:[.13,.18,.36],gnd:[.07,.065,.09],fog:[.045,.065,.14],room:1.45,lit:.8,neon:1.35,wet:1,snow:0,lamp:[3.4,1.9,.8],head:3.2,zen:[.012,.02,.06],hor:[.09,.09,.17],bloom:.62,exp:1.12,sat:1.1,g:1},snow:{sun:[1.3,1.1,.86],sd:[-.62,.46,.42],sky:[.27,.36,.54],gnd:[.2,.23,.3],fog:[.56,.65,.78],room:1.3,lit:.85,neon:.5,wet:0,snow:1,lamp:[.8,.48,.2],head:.5,zen:[.5,.62,.8],hor:[.86,.9,.95],bloom:.32,exp:.92,sat:1.06,g:2},storm:{sun:[.95,1,.92],sd:[.35,.8,.35],sky:[.36,.43,.48],gnd:[.16,.16,.15],fog:[.27,.32,.34],room:1.55,lit:.7,neon:.9,wet:1,snow:0,lamp:[1.2,.75,.35],head:1,zen:[.1,.12,.14],hor:[.36,.41,.41],bloom:.5,exp:1.12,sat:.98,g:1},moon:{sun:[2.45,2.38,2.25],sd:[-.72,.5,.28],sky:[.1,.13,.2],gnd:[.2,.2,.21],fog:[.03,.035,.05],room:1.7,lit:.85,neon:1.1,wet:0,snow:0,lamp:[.35,.55,.9],head:.9,zen:[.002,.003,.008],hor:[.01,.012,.02],bloom:.45,exp:1,sat:1.05,g:3}},rd="varying vec3 vP, vN; varying float vK; attribute float k; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = normal; vK = k; gl_Position = projectionMatrix*viewMatrix*w; }",Mv=`${rr} uniform sampler2D uPaint, uRef; uniform vec4 uPR, uB, uCr; uniform vec2 uRes; uniform float uG, uTop, uMir, uShake; varying vec3 vP, vN; varying float vK;
float bd(vec2 p){ vec2 c = (uB.xy+uB.zw)*.5, h = (uB.zw-uB.xy)*.5; vec2 q = abs(p-c)-h; return length(max(q,0.))+min(max(q.x,q.y),0.); }
void main(){ vec3 n = normalize(vN); vec2 p = vP.xz; float far = length(fwidth(p)); float f = 1.-smoothstep(.04,.16,far); float a = n2(p*1.3), b = n2(p*5.7+3.), c = n2(p*31.), e = n2(p*90.); vec3 alb; float ro = .88, ao = 1.; float d = vK > .5 && vK < 1.5 ? -1. : bd(p); vec3 N = n; bool top = n.y > .5;
  if (!top) { alb = vK > 2.5 ? vec3(.17,.16,.16) : vec3(.42,.41,.39); alb *= .7+.35*n2(vec2(p.x+p.y,vP.y*2.)*3.)+.15*c; if (vK > .5 && vK < 1.5) { float y = vP.y-uTop; } float s = fract((p.x+p.y+vP.y)*1.35); if (vK > 1.5 && vK < 2.5) alb = mix(vec3(.72,.50,.05), vec3(.035), step(.5,s)); ao = .85; }
  else if (uG < 1.5) { vec3 asp = vec3(.105,.108,.115); if (vK > .5) asp = vec3(.235,.23,.222); alb = asp*(.80+.30*a+.22*b+.34*(c-.5)*f+.34*(e-.5)*f); alb *= 1.-.16*smoothstep(.50,.62,n2(p*.55+9.)); { float cr = abs(n2(p*.8+vec2(b*.3))-.5); alb *= 1.-.45*smoothstep(.012,.0,cr)*f*step(vK,.5); } if (vK > .5 && vK<1.5) { vec2 q = abs(fract(p/3.2)-.5); alb *= 1.-.30*smoothstep(.492,.498,max(q.x,q.y)); }
    if (vK < .5 && d > .0) { float road = smoothstep(.9,.92,d)*smoothstep(3.52,3.5,d); vec2 q = p*3.; vec2 fq = fract(q); vec3 side = vec3(.40,.38,.35)*(.82+.25*h2(floor(q)))*(1.-.22*f*smoothstep(.06,.0,min(min(fq.x,1.-fq.x),min(fq.y,1.-fq.y)))); float al = max(smoothstep(.10,.08,abs(mod(p.x+400.,9.6)-4.8)-.9), smoothstep(.10,.08,abs(mod(p.y+400.,9.6)-4.8)-.9)); side = mix(side, asp*.95*(.8+.4*a), al*step(3.5,d)); alb = mix(side, alb, road); float ln = smoothstep(.035,.02,abs(d-2.2))*step(.45,fract((p.x-p.y)*.55)); ln = max(ln, smoothstep(.03,.018,abs(d-1.02))); ln = max(ln, smoothstep(.03,.018,abs(d-3.38))); alb = mix(alb, vec3(.72,.72,.68), ln*road*(.55+.4*b)); ao *= 1.-.30*smoothstep(.12,.0,abs(d-.9)); } }
  else if (uG < 2.5) { vec2 rp = mat2(.80,.60,-.60,.80)*p, rq = mat2(.45,.89,-.89,.45)*p; float tr = smoothstep(.36,.70,n2(rp*vec2(.62,.40))*.62+n2(rq*1.35+4.)*.30+n2(rp*3.7)*.13); vec3 ice = vec3(.20,.36,.48)*(.75+.45*a); vec3 sn = vec3(.84,.89,.96)*(.90+.12*c*f+.08*b); float sk = 0.; for(int i=0;i<3;i++){ float g = float(i); vec2 r = mat2(cos(g*1.1+.3),sin(g*1.1+.3),-sin(g*1.1+.3),cos(g*1.1+.3))*p; sk = max(sk, smoothstep(.016,.004,abs(n2(vec2(r.x*.55,g*7.))*9.+r.y*.06-3.-g))*n2(r*2.)); } float in_ = smoothstep(.2,-.4,d); float m = in_*(.35+.65*tr); alb = mix(sn, ice, m); alb += sk*.30*m*f; ro = mix(.85,.10,m); if (vK > .5) { alb = mix(alb, sn, .55); ro = .5; } N = normalize(n+vec3(b-.5,0.,a-.5)*.10*(1.-m)); if (d > .9 && d < 3.5) alb *= .80+.12*b; }
  else { float h = n2(p*.7)*.5+n2(p*2.1)*.3+n2(p*6.3)*.15; vec2 g = p*.8; float cr = 0., rim = 0.; vec3 dn = vec3(0.); for(int o=0;o<3;o++){ vec2 q = p*(o==0?.32:o==1?.9:2.6)+float(o)*5.3; vec2 id = floor(q), fq = fract(q)-.5; float r = .16+.22*h2(id); vec2 of = (vec2(h2(id+3.),h2(id+7.))-.5)*.4; vec2 z = fq-of; float l = length(z)/r; float w = (o==0?.9:o==1?.55:.35)*step(.35,h2(id+11.)); if (l < 1.35) { float s = l<1. ? -l*1.0 : (1.35-l)*3.; dn.xz += -normalize(z+1e-4)*s*w*-1.; alb = vec3(0.); } } alb = vec3(.36,.355,.345)*(.62+.62*h+.20*(c-.5)*f+.12*(e-.5)*f); N = normalize(n+dn*.55+vec3(n2(p*8.)-.5,0.,n2(p*8.+5.)-.5)*.35); if (vK > .5 && vK < 1.5) { vec2 q = abs(fract(p/1.6)-.5); alb = vec3(.40,.42,.45)*(.85+.2*a); alb *= 1.-.4*smoothstep(.485,.497,max(q.x,q.y)); N = n; ro = .5; } ro = max(ro,.6); }
  if (top) { vec2 q = (p-uPR.xy)/uPR.zw; if (q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) { vec4 t = texture2D(uPaint, q); float w = clamp(1.05-.65*smoothstep(.45,.8,n2(p*9.)*.7+n2(p*27.)*.4)*f-.15*a,0.,1.); if (uG > 1.5 && uG < 2.5) w *= .72; alb = mix(alb, t.rgb*t.rgb*(uG>1.5?.95:.60), t.a*w); ro = mix(ro,.55,t.a*.6); } }
  if (uCr.w > .5) { float z = abs(p.x-uCr.x+n2(vec2(p.y*2.,1.))*.5)-.04; }
  float pud = 0.; if (uWet > .01 && top && uG < 1.5) { pud = smoothstep(.40,.62,n2(p*.42+2.)+.16*b)*uWet; alb *= 1.-.45*uWet; ro = mix(mix(ro,.38,uWet), .03, pud); N = normalize(mix(N, vec3(0.,1.,0.), pud)+ (vec3(n2(p*9.+uT*3.),0.,n2(p*9.+7.-uT*3.))-vec3(.5,0.,.5))*.05*pud*uWet); }
  vec3 col = lit(alb,N,vP,ao,ro,0.); float mk = uMir*(top && abs(vP.y) < .05 ? 1. : 0.); if (mk > .01) { vec3 v = normalize(uCam-vP); float F = .04+.96*pow(1.-max(v.y,0.),4.); vec2 s = gl_FragCoord.xy/uRes; s.x = 1.-s.x; s += (vec2(b,c)-.5)*(uG>1.5?.010:.022*(1.-pud*.8)); float bl = uG>1.5 ? 2.2 : mix(4.2,.6,pud); vec3 r = textureLod(uRef, s, bl).rgb; float str = uG>1.5 ? smoothstep(.6,.1,ro)*.55 : mix(.42,.95,pud)*uWet; col = mix(col, r, clamp(str*(F*1.5+.16),0.,.85)); }
  gl_FragColor = vec4(fog(col, vP), 1.); }`,bv=`${rr} uniform sampler2D uRef; uniform vec2 uRes; uniform float uMir; varying vec3 vP, vN; varying float vK; void main(){ vec2 p = vP.xz; vec2 g = vec2(0.); float A = 1.; vec2 q = p*.8; for(int i=0;i<4;i++){ float f = float(i); vec2 d = vec2(cos(f*1.9+.4),sin(f*1.9+.4)); g += d*cos(dot(q,d)*1.7+uT*(1.1+f*.4)+n2(q*.7)*3.)*A; q *= 1.9; A *= .52; } vec3 n = normalize(vec3(-g.x*.085,1.,-g.y*.085)); vec3 v = normalize(uCam-vP); float F = .03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r = env(vP, reflect(-v,n), .12); vec3 c = mix(vec3(.006,.022,.034)+uSky*vec3(.05,.10,.12), r, clamp(F*1.4+.06,0.,1.)); vec3 hv = normalize(v+uSD); c += uSun*pow(max(dot(n,hv),0.),260.)*3.*shadow(vP,n); c += lampAt(vec3(vP.x,.0,vP.z)+n*.4,n)*(.10+.5*pow(max(0.,n.x*.5+.5),6.)); c += vec3(.5,.6,.7)*(uSky+uSun*.3)*smoothstep(.72,.95,n2(p*2.2+g*.6))*.10; gl_FragColor = vec4(fog(c,vP),1.); }`,Sv=`uniform vec3 uZ, uH, uSun, uSD; uniform float uT, uK, uFlash; varying vec3 vD; float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ vec3 d = normalize(vD); float y = max(d.y,0.); vec3 c = mix(uH,uZ,pow(y,.45)); float s = max(dot(d,uSD),0.); c += uSun*(pow(s,900.)*14.+pow(s,14.)*.12*step(uK,2.5)); if (d.y > .02) { vec2 q = d.xz/(d.y+.12); if (uK < 2.5) { float a = n2(q*1.4+uT*.01)*.55+n2(q*3.1)*.3+n2(q*7.)*.15; float k = uK>1.5 ? .35 : .56; c = mix(c, mix(uH,vec3(dot(uSun,vec3(.12))),.35)*1.05+uSun*.05, smoothstep(k,k+.25,a)*.75); } } if (uK > .5 && (uK < 1.5 || uK > 2.5)) { vec2 g = vec2(atan(d.z,d.x)*30., d.y*60.); vec2 f = fract(g)-.5; float r = h2(floor(g)); c += step(.93,r)*smoothstep(.16,.0,length(f))*(uK>2.5?1.6:.5)*smoothstep(0.,.3,d.y+(uK>2.5?.6:0.)); }
  if (uK > 2.5) { vec3 e = normalize(vec3(.30,.34,-.88)); float a = acos(clamp(dot(d,e),-1.,1.)); float R = .17; if (a < R) { vec3 u = normalize(cross(vec3(0.,1.,0.),e)), w = cross(e,u); vec2 q = vec2(dot(d,u),dot(d,w))/R; float z = sqrt(max(0.,1.-dot(q,q))); vec3 n = u*q.x+w*q.y-e*z; float l = max(0.,dot(n,normalize(vec3(-.7,.45,.5)))); float land = smoothstep(.50,.56,n2(q*3.+4.)*.6+n2(q*8.)*.4), cl = smoothstep(.52,.72,n2(q*vec2(4.,9.)+1.)*.6+n2(q*13.)*.4); vec3 t = mix(vec3(.03,.13,.42),mix(vec3(.10,.26,.09),vec3(.42,.34,.18),n2(q*5.)),land); t = mix(t,vec3(.95),cl); c = t*l*2.4+vec3(.10,.25,.6)*pow(1.-z,3.)*l*2.; } else c += vec3(.10,.25,.7)*exp(-(a-R)*32.)*.5; }
  c += vec3(.7,.8,1.)*uFlash*.6; gl_FragColor = vec4(c,1.); }`,Pl=class{constructor(t){this.scene=t,this.g=new Xn,t.add(this.g),this.mat=oa(),this.mat2=oa(),this.pc=document.createElement("canvas"),this.pt=new ki(this.pc),this.pt.flipY=!1,this.pt.colorSpace=yn,this.pt.anisotropy=8,this.lc=document.createElement("canvas"),this.lc.width=this.lc.height=512,this.lt=new ki(this.lc),this.lt.flipY=!1,this.lt.colorSpace=yn,Yt.uLampT.value=this.lt,this.gu={uPaint:{value:this.pt},uPR:{value:new ae},uB:{value:new ae},uCr:{value:new ae},uG:{value:0},uTop:{value:0},uRef:{value:null},uRes:{value:new $t(1,1)},uMir:{value:0},uShake:{value:0}},this.gm=new Ee({uniforms:$i(this.gu),vertexShader:rd,fragmentShader:Mv}),this.gm.dm=this.mat.dm,this.sm=new Ee({uniforms:$i(this.gu),vertexShader:rd,fragmentShader:bv}),this.gd=new Ee({vertexShader:"void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",colorWrite:!1,side:He}),this.gm.dm=this.gd,this.su={uZ:{value:new Qt},uH:{value:new Qt},uK:{value:0}},this.sky=new Te(new Or(1,32,20),new Ee({uniforms:$i(this.su),vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.); gl_Position = p.xyww; }",fragmentShader:Sv,side:rn,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.stat=[],this.cars=[]}look(t){let e=this.L=yv[t];this.lk=t;let n=(s,r)=>s.value.setRGB(...r);n(Yt.uSun,e.sun),Yt.uSD.value.copy(_v(e.sd)),n(Yt.uSky,e.sky),n(Yt.uGnd,e.gnd),n(Yt.uFog,e.fog),Yt.uRoom.value=e.room,Yt.uLit.value=e.lit,Yt.uNeon.value=e.neon,Yt.uWet.value=e.wet,Yt.uSnow.value=e.snow,n(Yt.uLampC,e.lamp),n(this.su.uZ,e.zen),n(this.su.uH,e.hor),this.su.uK.value={day:0,dusk:0,night:1,snow:2,storm:2,moon:3}[t],this.gu.uG.value=e.g}clear(){for(let t of[...this.g.children])this.g.remove(t),t.own&&t.geometry.dispose(),t.dispose?.();this.stat=[],this.cars=[]}slab(t,e=1){let n=[],s=[],r=[],a=[],o=(u,f,c,m,d)=>{let x=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],p=[m[0]-u[0],m[1]-u[1],m[2]-u[2]],g=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],v=Math.hypot(...g)||1,M=n.length/3;n.push(...u,...f,...c,...m);for(let y=0;y<4;y++)s.push(g[0]/v,g[1]/v,g[2]/v),r.push(d);a.push(M,M+1,M+2,M,M+2,M+3)};for(let[u,f,c,m,d,x,p,g,v]of t){let M=d,y=p==="x"?d:x,S=x,b=d,_=p==="x"?x:d,w={nw:p==="x"?d:x,ne:x,sw:d,se:p==="x"?x:d},I=v??e,R=.16,C=[u,w.nw,f],L=[c,w.ne,f],P=[c,w.se,m],N=[u,w.sw,m],O=(k,$)=>[k[0],k[1]-$,k[2]];o(N,P,L,C,I);let B=Math.min(R,g);for(let[k,$]of[[L,C],[C,N],[N,P],[P,L]])o(O(k,B),O($,B),$,k,I>=3?I:2),g>B&&o(O(k,g),O($,g),O($,B),O(k,B),I>=3?I:1);o(O(C,g),O(L,g),O(P,g),O(N,g),I>=3?I:1)}let l=new Xe;l.setAttribute("position",new Ne(n,3)),l.setAttribute("normal",new Ne(s,3)),l.setAttribute("k",new Ne(r,1)),l.setIndex(a);let h=new Te(l,this.gm);return h.own=1,h.frustumCulled=!1,h}set(t){this.clear();let e=t.S,n=t.i,s=t.A,r=t.mod.look||s.look,a=this.g;this.look(r);let o=ar(n*77+9),[l,h,u,f]=e.b,c=(l+u)/2,m=(h+f)/2;this.sim=t,this.gu.uB.value.set(l,h,u,f);let d=e.void,x=e.drop,p=d?x==="pit"?-9:x==="sea"?-.62:-40:0;this.yb=p;let g={},v=(F,st,H,Q=0,xt=1,zt=1,oe=p)=>(g[F]||=[]).push([st,oe,H,Q,xt,zt]),M=[],y=e.slot[0]-e.start[0],S=e.slot[1]-e.start[1],b=Math.hypot(y,S);this.yaw=Tt(Math.atan2(y,-S),-.62,.62),S>0&&(this.yaw=0);let _=[-Math.sin(this.yaw),Math.cos(this.yaw)],w=(F,st,H)=>(F-c)*_[0]+(st-m)*_[1]>H,I=(F,st)=>Math.hypot(Math.max(l-F,0,F-u),Math.max(h-st,0,st-f)),R=(F,st)=>{let H=new Te(F,st);return H.own=1,H.frustumCulled=!1,a.add(H),H},C=(F,st,H=1,Q=60)=>{let xt=new $n(Q*2,Q*2,H,H);return xt.rotateX(-Math.PI/2),xt.translate(c,F,m),xt.setAttribute("k",new Ne(new Float32Array(xt.attributes.position.count).fill(st),1)),xt};if(this.stat=[],d)x==="sea"?R(C(p,0),this.sm):x==="pit"&&R(C(p,0),this.gm);else if(e.bowl){let F=C(0,0,220,26),st=F.attributes.position;for(let H=0;H<st.count;H++)st.setY(H,t.ground(st.getX(H),st.getZ(H),99));F.computeVertexNormals(),R(F,this.gm)}else R(C(0,0),this.gm);let L=[];for(let F of e.land||[])L.push([F[0],F[1],F[2],F[3],0,0,0,x==="space"?.9:x==="sea"?1.6:8.5,x==="space"?1:e.quake?0:1]);for(let F of e.deck||[]){let st=F[6]?F[5]:F[4],H=Math.min(F[4],st);L.push([Math.min(F[0],F[2]),Math.min(F[1],F[3]),Math.max(F[0],F[2]),Math.max(F[1],F[3]),F[4],st,F[6]||0,e.bob?.5:H<.7?Math.max(.12,d?.4:H+.2):.42,1])}if(L.length){let F=this.slab(L);a.add(F),this.stat.push(F)}if(this.fer=null,e.ferry){let F=e.ferry.r;this.fer=this.slab([[F[0],F[1],F[2],F[3],0,0,0,.75,1]]),a.add(this.fer)}let P=new vs(n+3),N=["#8a8d90",[10,.9,0,0]];for(let F of e.deck||[]){let st=Math.min(F[0],F[2]),H=Math.max(F[0],F[2]),Q=Math.min(F[1],F[3]),xt=Math.max(F[1],F[3]),zt=Math.min(F[4],F[6]?F[5]:F[4]),oe=d?p:0;if(zt-oe>1&&!e.bob)for(let re=st+.5;re<H;re+=Math.max(2.5,(H-st-1)/2))for(let Se=Q+.5;Se<xt;Se+=Math.max(3,(xt-Q-1)/2))P.box(re-.22,re+.22,oe,zt-.3,Se-.22,Se+.22,"#a9a7a0",[10,.9,0,0])}if(d&&x==="pit"&&e.land?.length,e.bob)for(let F of[-7.4,7.4])for(let st of[-19,-6,5])P.cyl(F,0,st,.14,.34,"#2a2d31",[3,.5,0,.6],{n:9,cap:1});let O=(F,st,H=0)=>{let Q=Math.hypot(st[0]-F[0],st[1]-F[1]),xt=Math.max(1,Math.round(Q/1.1)),zt=Math.atan2(st[0]-F[0],st[1]-F[1]);for(let oe=0;oe<xt;oe++){let re=(oe+.5)/xt;P.at(te(F[0],st[0],re),H,te(F[1],st[1],re),zt+Math.PI/2,1,Se=>{let ie=Q/xt/2-.03;Se.box(-ie,ie,0,.1,-.12,.12,"#c9c7c0",[10,.9,0,0],{b:.01}),Se.box(-ie+.02,ie-.02,.1,.27,-.055,.055,oe%2?"#d9b21e":"#e8e6de",[0,.6,0,0],{b:.02}),oe%4===1&&(Se.cyl(0,.27,0,.012,.1,"#444",[3,.5,0,.5],{n:5}),Se.ball(0,.4,0,.035,"#ff7a1a",[5,.3,6/8,0],{n:6,k:4}))})}};d||(O([l,h-.12],[u,h-.12]),O([l,f+.12],[u,f+.12]),O([l-.12,h],[l-.12,f]),O([u+.12,h],[u+.12,f]));for(let F of e.wall||[]){let[st,H,Q,xt,zt,oe]=F;if(oe==="cont"){let re=Math.max(1,Math.round(Q/1.25)),Se=Math.max(1,Math.round(xt/1.25)),ie=xt>Q,an=Math.max(1,Math.round((ie?Q:xt)/.52)),Ge=Math.max(1,Math.round((ie?xt:Q)/1.25));for(let sn=0;sn<an;sn++)for(let on=0;on<Ge;on++){let xn=((sn+.5)/an-.5)*(ie?Q:xt),z=((on+.5)/Ge-.5)*(ie?xt:Q);v("cont",st+(ie?xn:z),H+(ie?z:xn),ie?Math.PI/2:0,1,o(),0)}}else if(oe==="rock")for(let re=0;re<9;re++)v("rock",st+(re/8-.5)*(Q-1.2),H+(o()-.5)*.4,o()*6,1.35+o()*.5,1,0);else{P.box(st-Q/2,st+Q/2,0,zt-.12,H-xt/2,H+xt/2,"#b9b4a8",[7,.85,.9,0]),P.box(st-Q/2-.06,st+Q/2+.06,zt-.12,zt,H-xt/2-.06,H+xt/2+.06,"#8f8b82",[10,.9,0,0],{b:.02});for(let re=0;re<Q/1.1;re++){let Se=st-Q/2+.4+re*1.1;for(let ie of[-1,1])P.box(Se-.28,Se+.28,.22,.38,H+ie*(xt/2+.004)-.004,H+ie*(xt/2+.004)+.004,re%2?"#e2b71c":"#1c1c1e",[0,.7,0,0])}}}let B=r==="moon"?"moon":r==="snow"?"snow":"town",k=15.5,$=["z8","h1","h2","z8","z3"],X=["z1","z3","z6","z8","z2","z7"],J=["z4","z5","z2","z7","z4","z1","z6"],ut=1,pt=x==="sea";if(B!=="moon")for(let F=-8;F<=8;F++)for(let st=-10;st<=10;st++){let H=c+F*3.2,Q=m+st*3.2,xt=I(H,Q);if(!(d&&x==="pit")&&(xt<(pt?6:4.5)||xt>k))continue;let zt=(H+400)%9.6-4.8,oe=(Q+400)%9.6-4.8;if(Math.abs(zt)<1.6||Math.abs(oe)<1.6){o()<.55&&v("lamp",H+1.1,Q+.9,o()<.5?0:Math.PI),o()<.4&&v(o()<.5?"car0":"taxi",H+.3,Q,Math.abs(zt)<1.6?0:Math.PI/2);continue}let re=w(H,Q,3),Se=!w(H,Q,-8);if(pt&&(!!w(H,Q,-10)||Q>h-4)){o()<.035&&v("ship",H,Q,o()*6,1,1,p+.1);continue}if(B==="snow"&&o()<.35){v(o()<.8?"pineS":"h3",H+(o()-.5),Q+(o()-.5),o()*6,1+o()*.7),v("pineS",H+(o()-.5)*2,Q+(o()-.5)*2,0,.9+o()*.8);continue}let ie=re?$:Se&&o()<.7?J:X,an=B==="snow"&&o()<.45?"h3":ie[o()*ie.length|0];v(an,H+(o()-.5)*.3,Q+(o()-.5)*.3,(o()*4|0)*Math.PI/2,d&&x==="pit"?1.05:.98+o()*.1,.72+o()*.45),o()<.5&&v(B==="snow"?"pineS":o()<.5?"tree":"tree2",H+1.4,Q+1.35,o()*6,.7+o()*.4,1)}if(pt){let F=h-6.5,st=this.slab([[c-40,F-30,c+40,F,0,0,0,1.4,1]]);a.add(st);for(let H=-3;H<4;H++){H%2===0&&v("gantry",c+H*5.2+1,F-1.6,Math.PI/2*3,1.1,1,0),v("ware",c+H*4.6,F-5.5,0,1.1,1,0);for(let Q=0;Q<2;Q++)v("cont",c+H*4.1+Q*1.5,F-3-o(),Q?Math.PI/2:0,1,o(),0)}v("ship",l-4.5,m-2,.1,1.25,1,p+.12),v("ship",u+4.8,m+5,Math.PI+.06,1.1,1,p+.12);for(let H=0;H<14;H++){let Q=c-22+H*3.4;v("lamp",Q,F-.5,Math.PI,1.5,1,0),M.push([Q,F-.8,3])}}let kt=(F,st,H)=>{for(let Q=l-F;Q<=u+F;Q+=st)H(Q,h-F,0),H(Q,f+F,2);for(let Q=h-F+st;Q<f+F;Q+=st)H(l-F,Q,1),H(u+F,Q,3)};if(!d&&B!=="moon"){let F=0;kt(.55,2.35,(st,H,Q)=>{F++,F%3===0?(v("lamp",st,H,[0,Math.PI/2*1,Math.PI,-Math.PI/2][Q]+Math.PI,1.55),M.push([st+[0,.5,0,-.5][Q],H+[.5,0,-.5,0][Q],3.4])):w(st,H,9)?v("cone",st,H,0,1.1):v(B==="snow"?"pineS":"tree",st,H,o()*6,.75+o()*.35)}),kt(3.7,3.4,(st,H,Q)=>{o()<.6&&v(B==="snow"?"pineS":"tree2",st,H,o()*6,.7+o()*.3)});for(let[st,H,Q]of[[l-1,h-1,0],[u+1,f+1,Math.PI]])v("signal",st,H,Q,1.5);this.ringCars(o,l,h,u,f)}if(B==="snow")for(let F=0;F<6;F++)v("hill",c+(F-2.5)*9,m-27-o()*5,o()*6,1+o()*.7);if(r==="storm"&&e.rocks&&v("volc",c-1,h-15,0,1.5),B==="moon"){for(let st=0;st<46;st++){let H=c+(o()-.5)*46,Q=m+(o()-.5)*58;I(H,Q)<1.2||d&&o()<.4||v("rock",H,Q,o()*6,.4+o()*o()*2.6,.7+o()*.4,d?-1-o()*9:-.1)}let F=[["dome",-1,-4,1.4],["rocket",5.5,-6,1.3],["dome",-6,-7,1],["dish",1.5,-7,1.6],["dome",7.5,-11,1.1],["rocket",-9,-11,1]];for(let[st,H,Q,xt]of F)v(st,c+H,h+Q,o()*6*(st==="dome"?0:1),xt,1,d?-1.6:0);for(let st of[l-3.4,u+3.4])v("dome",st,m-4+o()*4,0,.9,1,d?-1.6:0),v("dish",st,m+5,o(),1,1,d?-1.6:0);if(d)for(let st of[[c,h-9]])a.add(this.slab([[c-14,h-17,c+14,h-3,-1.6,-1.6,0,1,1]]));kt(.6,3.2,(st,H)=>{d||M.push([st,H,1.6])})}if(e.void&&L.length){for(let F of L)if(!(Math.abs(F[4]-F[5])>.1))for(let st=F[1]+1.2;st<F[3];st+=3.6)for(let H of[F[0]+.18,F[2]-.18])M.push([H,st,2.2,F[4]])}this.lampY=0;for(let[F,st,,H]of M)d&&H!==void 0&&H!==null&&P.at(F,H,st,0,1,Q=>{Q.cyl(0,0,0,.03,.22,"#8f979c",[3,.4,0,.6],{n:6}),Q.ball(0,.26,0,.055,"#ffe2a8",[5,.3,6.5/8,0],{n:7,k:5})});M.push([e.slot[0],e.slot[1],5.5],[e.start[0],e.start[1],5]);{let F=t.slot,st=Math.sin(F.h),H=Math.cos(F.h),Q=F.w/2+.35,xt=-F.l/2-.5;!e.ferry&&!e.void&&v("man",F.x+Q*H+xt*st,F.z+Q*st-xt*H,Math.PI+F.h,1.25,1,F.y)}let Z=P.done();if(Z.n){let F=new Xe;for(let[H,Q,xt,zt]of[["position",Z.p,3],["nrm",Z.nn,4,1],["col",Z.c,4,1],["mat",Z.m,4,1],["uv4",Z.u,4]])F.setAttribute(H,new De(Q,xt,!!zt));F.setIndex(new De(Z.i,1));let st=R(F,this.mat);this.stat.push(st)}let bt=new fe,it=new tn,rt=new Ce(0,1,0),j=new Qt;this.insts={};for(let F in g){let st=g[F],H=new Ei(Fn[F],this.mat,st.length);st.forEach((Q,xt)=>{bt.compose(new Ce(Q[0],Q[1],Q[2]),it.setFromAxisAngle(rt,Q[3]),new Ce(Q[4],Q[4],Q[4])),H.setMatrixAt(xt,bt);let zt=(xt*.37+n*.13)%1,oe=Q[5];F==="cont"?j.setHSL(zt,.02,te(.75,1,oe)):/^[zh]/.test(F)?j.setRGB(oe*(1+.1*Math.sin(zt*19)),oe,oe*(1+.1*Math.cos(zt*23))):j.setRGB(oe,oe,oe),H.setColorAt(xt,j)}),H.frustumCulled=!1,a.add(H),this.stat.push(H),this.insts[F]=H}this.paint(t,M),this.envDirty=1,Yt.uFogR.value.set(c,m,24,36),Yt.uEC.value.set(c,d?1:2.2,m),Yt.uEB.value.set((u-l)/2+5,16,(f-h)/2+5)}ringCars(t,e,n,s,r){let o=["car0","car1","car2","car3","taxi","bus","truck"];this.cars=[];for(let l=0;l<14;l++){let h=o[l%o.length];this.cars.push({k:h,u:l/14+t()*.03,in:l%2,v:.9+t()*.5})}this.rg=[e,n,s,r],this.ci={};for(let l of o){let h=this.cars.filter(f=>f.k===l);if(!h.length)continue;let u=new Ei(Fn[l],this.mat2,h.length);u.frustumCulled=!1,this.g.add(u),this.ci[l]=[u,h]}}drive(t,e){if(!this.cars.length)return;let[n,s,r,a]=this.rg,o=new tn,l=new Ce(0,1,0),h=new Ce(1.12,1.12,1.12),u=new Ce,f=this._m||=new fe;for(let c in this.ci){let[m,d]=this.ci[c];d.forEach((x,p)=>{let g=x.in?1.62:2.78,v=n-g,M=r+g,y=s-g,S=a+g,b=M-v,_=S-y,w=2*(b+_);x.u=(x.u+t*x.v/w*(this.halt?0:1))%1;let I=x.u*w;x.in||(I=w-I);let R,C,L;I<b?(R=v+I,C=y,L=Math.PI/2):I<b+_?(R=M,C=y+I-b,L=Math.PI):I<2*b+_?(R=M-(I-b-_),C=S,L=-Math.PI/2):(R=v,C=S-(I-2*b-_),L=0),x.in||(L+=Math.PI);let P=((L-(x.a??L)+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;x.a=(x.a??L)+P*Math.min(1,t*5),f.compose(u.set(R,0,C),o.setFromAxisAngle(l,-x.a),h),m.setMatrixAt(p,f)}),m.instanceMatrix.needsUpdate=!0}}paint(t,e){let n=t.S,[s,r,a,o]=n.b,l=a-s,h=o-r,u=Math.min(64,2048/h),f=this.pc;f.width=Math.round(l*u),f.height=Math.round(h*u);let c=f.getContext("2d");c.clearRect(0,0,f.width,f.height),this.gu.uPR.value.set(s,r,l,h),this.gu.uTop.value=0;let m=it=>(it-s)*u,d=it=>(it-r)*u,x="rgba(236,236,228,.92)",p="rgba(240,186,30,.95)",g=(it,rt,j,F)=>{c.save(),c.translate(m(it),d(rt)),c.rotate(j),c.scale(u,u),F(),c.restore()},v=(it,rt,j,F,st=0,H=x,Q=1.5,xt='"Dela","ZenB",sans-serif')=>g(rt,j,st,()=>{c.scale(F/100,F/100*Q),c.fillStyle=H,c.font=`100px ${xt}`,c.textAlign="center",c.textBaseline="middle",c.fillText(it,0,0)}),M=n.start,y=t.slot,S=(it,rt)=>t.ground(it,rt,99)>-2,b=(it,rt,j=1.6)=>S(it,rt)&&Math.hypot(it-y.x,rt-y.z)>4&&!t.boxes.some(F=>F.k!=="edge"&&Math.abs(it-F.x)<F.hw+j&&Math.abs(rt-F.z)<F.hl+j),_=t.A.k==="tsuki",w=this.bays=[],I=ar(t.i*13+5);c.strokeStyle=_?"rgba(236,236,228,.0)":"rgba(236,236,228,.62)",c.lineWidth=Math.max(1.4,.032*u);let R=["car0","car1","car2","car3","taxi","car0","car2"],C=Math.sin(M[2]*Il),L=-Math.cos(M[2]*Il),P=(it,rt)=>{let j=y.x-M[0],F=y.z-M[1],st=j*j+F*F,H=Tt(((it-M[0])*j+(rt-M[1])*F)/st,-.12,1.1),Q=Math.hypot(it-M[0]-j*H,rt-M[1]-F*H),xt=(it-M[0])*C+(rt-M[1])*L,zt=Math.abs((it-M[0])*L-(rt-M[1])*C);return Math.min(Q,xt>-3&&xt<16?zt:9)};for(let it=0;it<40;it++){let rt=s+.55+it*2.05;if(rt>a-1.2)break;for(let j=r+.8;j<o-1;j+=.4){let F=(H,Q)=>S(H,Q)&&t.ground(H,Q,99)===0&&!t.boxes.some(xt=>xt.k!=="edge"&&Math.abs(H-xt.x)<xt.hw+.7&&Math.abs(Q-xt.z)<xt.hl+.7)&&(Math.abs(H-y.x)>y.l/2+.9||Math.abs(Q-y.z)>y.l/2+1.5)&&(!n.spin||Math.hypot(H-n.spin[0],Q-n.spin[1])>n.spin[2]+.5)&&!(n.bowl||[]).some(xt=>Math.hypot(H-xt[0],Q-xt[1])<xt[2]*1.3);if(!F(rt,j)||!F(rt+.62,j)||Math.floor((j-r)/.4)%19>15)continue;c.beginPath(),c.moveTo(m(rt),d(j)),c.lineTo(m(rt+.62),d(j)),c.stroke();let st=P(rt+.3,j+.2);!_&&F(rt,j+.4)&&st>2.5+I()*1.4&&I()<.5&&w.length<150&&w.push([rt+.31,j+.2,Math.PI/2*(I()<.5?1:-1),R[I()*R.length|0]])}}let N=n.start,O=Math.atan2(y.x-N[0],-(y.z-N[1]));g(N[0],N[1],N[2]*Il,()=>{let it=t.K.w/2+.35,rt=t.K.l/2+.35;c.strokeStyle="rgba(236,236,228,.7)",c.lineWidth=.07,c.setLineDash([.5,.3]),c.strokeRect(-it,-rt,it*2,rt*2),c.setLineDash([])}),b(N[0],N[1]+t.K.l/2+1.1,.3)&&v("\u51FA\u767A",N[0],N[1]+t.K.l/2+1,.8,0,x,1);let B=n.start[2]*Il,k=(it,rt,j,F=1)=>g(it,rt,j,()=>{c.scale(F,F),c.fillStyle=x,c.beginPath(),c.moveTo(0,-1.5),c.lineTo(.55,-.5),c.lineTo(.17,-.5),c.lineTo(.17,1.4),c.lineTo(-.17,1.4),c.lineTo(-.17,-.5),c.lineTo(-.55,-.5),c.closePath(),c.fill()});for(let it of[4.6,9.2]){let rt=N[0]+Math.sin(B)*it,j=N[1]-Math.cos(B)*it;b(rt,j)&&!t.ground(rt,j,99)&&k(rt,j,B,.9)}let $=_?["\u7121\u91CD\u529B\u6CE8\u610F","\u6708\u9762","\u9178\u7D20\u3001\u5207\u3089\u3059\u306A"]:[["\u30D3\u30EB\u5C02\u7528","\u5F90\u884C","\u6B62\u307E\u308C"],["\u9AD8\u3055\u5236\u9650\u306A\u3057","\u5F90\u884C","\u524D\u9032\u99D0\u8ECA"],["\u6D77\u3001\u6CE8\u610F","\u6B62\u307E\u308C","\u8377\u3055\u3070\u304D\u5834"],["\u3059\u3079\u308B","\u51CD\u7D50","\u5F90\u884C"],["\u907F\u96E3\u7D4C\u8DEF","\u6B62\u307E\u308C","\u5F90\u884C"],[]][t.i/6|0],X=0,J=ar(t.i+3);for(let it=0;it<40&&X<$.length;it++){let rt=te(s+2.4,a-2.4,J()),j=te(r+3,o-3,J());!b(rt,j,2.2)||!S(rt-1.6,j)||!S(rt+1.6,j)||Math.abs(rt-N[0])<2.2&&j>y.z||(v($[X],rt,j,$[X].length>3?.72:1.15,0,X===1?p:x,1.7),X++)}g(y.x,y.z,y.h,()=>{let it=y.w/2,rt=y.l/2;c.save(),c.strokeStyle="rgba(240,186,30,.75)",c.lineWidth=.11,c.beginPath(),c.rect(-it-.2,rt+.25,it*2+.4,.9),c.clip();for(let j=-12;j<14;j++)c.beginPath(),c.moveTo(j*.42,rt+.2),c.lineTo(j*.42+1,rt+1.3),c.stroke();c.restore()}),v("P",y.x-Math.sin(y.h)*(y.l/2+2.3),y.z+Math.cos(y.h)*(y.l/2+2.3),(b(y.x-Math.sin(y.h)*(y.l/2+2.3),y.z+Math.cos(y.h)*(y.l/2+2.3),.1),1.5),y.h,"rgba(40,120,220,.95)",1.2),n.spin&&g(n.spin[0],n.spin[1],0,()=>{let it=n.spin[2];c.fillStyle="rgba(120,124,130,1)",c.beginPath(),c.arc(0,0,it,0,7),c.fill(),c.lineWidth=.3,c.strokeStyle=p,c.beginPath(),c.arc(0,0,it-.15,0,7),c.stroke()});for(let it of n.deck||[])if(it[6]==="z")for(let rt=Math.min(it[1],it[3])+.5;rt<Math.max(it[1],it[3]);rt+=.9){c.strokeStyle="rgba(236,236,228,.5)",c.lineWidth=.06*u;let j=(it[0]+it[2])/2;for(let F of[-1,1])c.beginPath(),c.moveTo(m(j),d(rt)),c.lineTo(m(j+F*1.2),d(rt+.6)),c.stroke()}this.pt.dispose(),this.pt.needsUpdate=!0;let ut=Math.max(l,h)/2+9,pt=this.lc.getContext("2d");pt.globalCompositeOperation="source-over",pt.fillStyle="#000",pt.fillRect(0,0,512,512),pt.globalCompositeOperation="lighter";let kt=512/(ut*2),Z=(s+a)/2,bt=(r+o)/2;for(let[it,rt,j]of e){let F=(it-Z+ut)*kt,st=(rt-bt+ut)*kt,H=pt.createRadialGradient(F,st,0,F,st,j*kt);H.addColorStop(0,"rgba(255,255,255,.80)"),H.addColorStop(.35,"rgba(255,255,255,.36)"),H.addColorStop(1,"rgba(255,255,255,0)"),pt.fillStyle=H,pt.fillRect(F-j*kt,st-j*kt,j*2*kt,j*2*kt)}this.lt.needsUpdate=!0,Yt.uLampR.value.set(Z-ut,bt-ut,ut*2,ut*2)}};var wv=Math.PI*2,de=Math.random,Ph=i=>(i.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i),Ll=class{constructor(t,e=900){this.n=e,this.L=[];let n=Ph(new fs);this.A={};for(let s of["a","b","c"])this.A[s]=new Ti(new Float32Array(e*4),4),this.A[s].setUsage(jr),n.setAttribute(s,this.A[s]);n.instanceCount=0,this.g=n,this.m=new Te(n,new Ee({uniforms:$i(),transparent:!0,depthWrite:!1,side:He,blending:Co,blendSrc:Io,blendDst:Gr,vertexShader:"attribute vec4 a, b, c; varying vec2 q; varying vec4 vC; varying float vT, vK; varying vec3 vW, vN; void main(){ q = position.xy; vC = c; vT = b.y; vK = b.w; vec3 w; float s = sin(b.x), k = cos(b.x); if (b.y > .5 && b.y < 2.5 || b.y > 3.5 && b.y < 4.5 || b.y > 7.5) { vec3 u = vec3(k, sin(b.x*1.7+b.w*9.)*.7, s), v = normalize(vec3(-s*sin(b.x*.9), cos(b.x*1.3), k)); u = normalize(u); v = normalize(v-u*dot(u,v)); vN = cross(u,v); w = a.xyz + (u*q.x*b.z + v*q.y)*a.w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); } else { vec2 p = mat2(k,s,-s,k)*q*a.w; p.y *= b.z; if (b.y > 4.5 && b.y < 5.5) { w = a.xyz+vec3(q.x,0.,q.y)*a.w; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); } else { vec4 v = viewMatrix*vec4(a.xyz,1.); v.xy += p; w = a.xyz; gl_Position = projectionMatrix*v; } vN = vec3(0.,1.,0.); } vW = w; }",fragmentShader:`${rr} varying vec2 q; varying vec4 vC; varying float vT, vK; varying vec3 vW, vN; void main(){ float r = length(q), a = 0., t = floor(vT+.5); vec3 c = vC.rgb; float add = 1.;
      if (t < .5 || t > 6.5 && t < 7.5) { float n = n2(q*2.1+vK*31.)*.6+n2(q*4.7+vK*17.)*.4; a = smoothstep(1.,.15,r+(n-.5)*.75); a *= a*(1.5-a*.5); vec3 nn = normalize(vec3(q.x,.75+q.y*.5,.35)); vec3 L = uSky*.9+uGnd*.3+uSun*(.22+.5*max(0.,dot(nn,uSD)))+lampAt(vW,vec3(0.,1.,0.))*.8; c *= L*(.72+.5*n); a *= .8; }
      else if (t < 1.5) { vec2 m = q*.5+.5; a = 1.; float ln = step(.55,fract(m.y*8.))*step(.12,m.x)*step(m.x,.55+.3*h1(floor(m.y*8.)+vK*9.))*step(.12,m.y)*step(m.y,.86); c *= 1.-ln*.55; vec3 N = normalize(vN); c *= uSky*.75+uGnd*.35+uSun*(.12+.38*abs(dot(N,uSD)))+lampAt(vW,vec3(0.,1.,0.))*.6+vec3(uRoom*.04); }
      else if (t < 2.5) { a = step(q.y,1.-abs(q.x)*2.)*.75; vec3 N = normalize(vN), v = normalize(uCam-vW); vec3 rf = env(vW, reflect(-v,N), .1); c = rf*1.1+uSun*pow(max(0.,dot(reflect(-v,N),uSD)),30.)*2.5+vec3(.05); }
      else if (t < 3.5) { a = pow(max(0.,1.-r),1.6); c *= 6.*a; add = 0.; } else if (t < 4.5) { a = step(max(abs(q.x),abs(q.y)),.8); c *= uSky*.8+uSun*(.25+.4*abs(dot(normalize(vN),uSD))); }
      else if (t < 5.5) { a = smoothstep(.22,.0,abs(r-.76))*(.6+.6*n2(q*6.+vK*9.)); c *= uSky+uSun*.4; } else if (t < 6.5) { a = pow(max(0.,1.-r),2.2); add = 0.; c *= a*2.; } else { a = 1.; c *= uSky*.7+uSun*(.2+.5*abs(dot(normalize(vN),uSD)))+.15; }
      a *= vC.a; gl_FragColor = vec4(add > .5 ? c*a : c*vC.a, a*add); }`})),this.m.frustumCulled=!1,this.m.renderOrder=10,t.add(this.m)}add(t,e,n,s,r,a={}){this.L.length>=this.n&&this.L.shift();let o={t,x:e,y:n,z:s,s:r,vx:0,vy:0,vz:0,g:0,life:1,age:0,rot:de()*wv,vr:0,sy:1,grow:0,dr:0,k:de(),c:[1,1,1],a:1,fl:-99,...a};return this.L.push(o),o}smoke(t,e,n,s={}){this.add(0,t+(de()-.5)*.2,e+.08,n+(de()-.5)*.2,.16+de()*.14,{vx:(de()-.5)*.7,vz:(de()-.5)*.7,vy:.35+de()*.5,grow:1.05+de()*.5,life:1+de()*.8,dr:1.3,vr:(de()-.5)*1.4,c:[.88,.88,.9],a:.5,...s})}paper(t,e,n,s,r,a,o=6,l=2){for(let h=0;h<o;h++)this.add(1,t,e,n,.045+de()*.02,{sy:.72,vx:s+(de()-.5)*l,vy:r+de()*1.6,vz:a+(de()-.5)*l,g:1.5,dr:1.5,flut:1,life:2.4+de()*1.6,vr:5+de()*7,c:de()<.12?[1,.78,.35]:[.95,.95,.92],fl:.02})}glass(t,e,n,s,r,a,o=14,l=4){for(let h=0;h<o;h++)this.add(2,t,e,n,.03+de()*.05,{sy:.5+de(),vx:s+(de()-.5)*l,vy:r+de()*2.6,vz:a+(de()-.5)*l,g:9,life:1.1+de()*.7,vr:9+de()*14,fl:.02})}spark(t,e,n,s,r,a=8){for(let o=0;o<a;o++)this.add(3,t,e,n,.03+de()*.03,{vx:s+(de()-.5)*5,vy:1+de()*3.5,vz:r+(de()-.5)*5,g:10,life:.3+de()*.4,c:[1,.62,.22],fl:.02})}chunk(t,e,n,s,r,a=6,o=[.62,.58,.52]){for(let l=0;l<a;l++)this.add(4,t,e,n,.03+de()*.06,{vx:s+(de()-.5)*4,vy:1.5+de()*3,vz:r+(de()-.5)*4,g:10,life:1.2+de()*.6,vr:6+de()*9,c:o,fl:.03})}step(t,e=0,n=0,s=1){let r=this.L,a=this.A.a.array,o=this.A.b.array,l=this.A.c.array,h=0;for(let u=0;u<r.length;u++){let f=r[u];if(f.age+=t,f.age>=f.life)continue;let c=Math.exp(-f.dr*t);f.vx*=c,f.vz*=c,f.dr&&(f.vy*=Math.exp(-f.dr*.5*t)),f.vy-=f.g*s*t,f.flut?(f.vx+=(Math.sin(f.age*5+f.k*20)*2.4+e)*t,f.vz+=(Math.cos(f.age*4.3+f.k*30)*2.4+n)*t,f.vy=Math.max(f.vy,-.9)):f.t===0&&(f.vx+=e*t*.6,f.vz+=n*t*.6),f.x+=f.vx*t,f.y+=f.vy*t,f.z+=f.vz*t,f.y<f.fl&&(f.y=f.fl,f.vy*=-.28,f.vx*=.55,f.vz*=.55,f.vr*=.5,f.flut&&(f.vr=0,f.rot=0)),f.rot+=f.vr*t;let m=f.age/f.life,d=f.s+f.grow*Math.sqrt(m)*(f.grow?.55:0),x=f.t===0||f.t===7?Math.min(1,m*7)*(1-m)*(1-m*.3):f.t===5||f.t===6||f.t===3?1-m:Math.min(1,(1-m)*5),p=h*4;a[p]=f.x,a[p+1]=f.y,a[p+2]=f.z,a[p+3]=d,o[p]=f.rot,o[p+1]=f.t,o[p+2]=f.sy,o[p+3]=f.k,l[p]=f.c[0],l[p+1]=f.c[1],l[p+2]=f.c[2],l[p+3]=f.a*x,r[h++]=f}r.length=h,this.g.instanceCount=h;for(let u in this.A)this.A[u].clearUpdateRanges(),this.A[u].addUpdateRange(0,h*4),this.A[u].needsUpdate=!0}},Dl=class{constructor(t,e=1500){this.n=e,this.i=0;let n=this.P=new Float32Array(e*12),s=this.A=new Float32Array(e*4),r=new Uint32Array(e*6);for(let o=0;o<e;o++)r.set([0,1,2,0,2,3].map(l=>o*4+l),o*6);let a=this.g=new Xe;a.setAttribute("position",new De(n,3).setUsage(jr)),a.setAttribute("a",new De(s,1).setUsage(jr)),a.setIndex(new De(r,1)),this.u={uC:{value:new Qt(.01,.01,.012)}},this.m=new Te(a,new Ee({uniforms:this.u,transparent:!0,depthWrite:!1,side:He,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float a; varying float v; varying vec3 w; void main(){ v = a; w = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC; varying float v; varying vec3 w; void main(){ float s = .75+.25*sin(w.x*90.)*sin(w.z*90.); gl_FragColor = vec4(uC, v*s); }"})),this.m.frustumCulled=!1,this.m.renderOrder=2,t.add(this.m),this.last={}}clear(){this.A.fill(0),this.g.attributes.a.needsUpdate=!0,this.last={},this.i=0}put(t,e,n,s,r,a,o,l){let h=this.last[t],u={x0:e-r*o,z0:s-a*o,x1:e+r*o,z1:s+a*o,y:n+.012,a:l,x:e,z:s};if(h&&Math.hypot(h.x-e,h.z-s)<.07||(this.last[t]=u,!h||Math.hypot(h.x-e,h.z-s)>1.2))return;let f=this.i++%this.n,c=this.P,m=f*12;c[m]=h.x0,c[m+1]=h.y,c[m+2]=h.z0,c[m+3]=h.x1,c[m+4]=h.y,c[m+5]=h.z1,c[m+6]=u.x1,c[m+7]=u.y,c[m+8]=u.z1,c[m+9]=u.x0,c[m+10]=u.y,c[m+11]=u.z0,this.A[f*4]=this.A[f*4+1]=h.a,this.A[f*4+2]=this.A[f*4+3]=l,this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}lift(t){delete this.last[t]}},Nl=class{constructor(t,e=40){this.n=e;let n=Ph(new fs);this.A={};for(let r of["a","b","c"])this.A[r]=new Ti(new Float32Array(e*4),4),n.setAttribute(r,this.A[r]);this.g=n;let s=r=>new Ee({uniforms:{uT:Yt.uT,uGh:{value:r}},transparent:!0,depthWrite:!1,depthTest:!r,side:He,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"attribute vec4 a, b, c; varying vec2 q, s; varying vec4 vC; varying float vT, vP; void main(){ q = position.xy; s = b.xy; vC = c; vT = floor(a.w+.001); vP = b.w; float k = cos(b.z), n = sin(b.z); vec2 p = q*b.xy; p = vec2(p.x*k - p.y*n, p.x*n + p.y*k); gl_Position = projectionMatrix*viewMatrix*vec4(a.x+p.x, a.y+.02, a.z+p.y, 1.); }",fragmentShader:`uniform float uT, uGh; varying vec2 q, s; varying vec4 vC; varying float vT, vP; float bx(vec2 p, vec2 b, float r){ vec2 d = abs(p)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
      void main(){ vec2 p = q*s; float a = 0.; vec3 c = vC.rgb; float w = fwidth(p.x)+fwidth(p.y);
        if (vT < .5) { vec2 b = s-.12; float d = bx(p,b,.06); float l = smoothstep(.055+w,.055,abs(d+.05)); float open = step(-b.y*.55,p.y)*0.+1.; float dash = 1.; a = l*dash; float cn = smoothstep(.10+w,.10,abs(d+.08))*step(b.x-.7,abs(p.x))*step(b.y-.7,abs(p.y)); a = max(a, cn); float in_ = step(d,0.); float ch = fract((p.y+abs(p.x)*.8)*.75 + uT*.9); a = max(a, in_*(.10+.16*smoothstep(.62,.66,ch)*smoothstep(1.,.96,ch)*(1.-vP))); float cr = smoothstep(.03+w,.03,min(abs(p.x)+step(.25,abs(p.y))*9.,abs(p.y)+step(.25,abs(p.x))*9.)); a = max(a, cr*.8); a = max(a, exp(-abs(d)*5.)*.30*(.7+.3*sin(uT*4.))); }
        else if (vT < 1.5) { float y = q.y*-.5+.5; float L = s.y*2.; float hd = 1.0/L*1.05; float half_ = y < 1.-hd ? .30 : .80*(1.-y)/hd; float e = half_-abs(p.x); a = smoothstep(0.,.05,e); float f = fract(y*L*.75-uT*2.6); a *= .42+.55*smoothstep(.35,.5,f)*(1.-smoothstep(.9,1.,f)); a = max(a, smoothstep(.10,.03,abs(e-.05))*step(0.,e)); a *= smoothstep(0.,.12,y); }
        else if (vT < 2.5) { float r = length(q); a = max(smoothstep(.06,.02,abs(r-.94)), smoothstep(.05,.01,abs(r-(1.-vP)*.94))); a = max(a, step(r,.94)*.22); float an = atan(q.y,q.x); a = max(a, step(.6,fract(an*2.546+uT*.4))*smoothstep(.02,.0,abs(r-.80)-.035)*.8); } else if (vT < 3.5) { float r = length(q); a = smoothstep(.18,.0,abs(r-.82)); }
        else if (vT < 4.5) { a = exp(-max(0.,bx(p,s*.62,.2))*7.)*smoothstep(1.,.8,max(abs(q.x),abs(q.y))); } else if (vT < 5.5) { float r = length(q), an = atan(q.y,q.x); a = smoothstep(1.,.2,r)*(.25+.5*smoothstep(.3,.8,fract(an*.4775+log(r+.05)*1.3+uT*1.3))); }
        else { float r = length(q), an = atan(q.x,-q.y); float k = 0.; for(int i=0;i<4;i++){ float R = .35+float(i)*.18; k = max(k, smoothstep(.055,.04,abs(r-R))*step(float(i),(1.-vP)*4.+.01)); } a = k*smoothstep(.62,.55,abs(an)); }
        a *= vC.a*(uGh > .5 ? .30 : 1.); if (uGh > .5 && (vT > 1.5 || vT < -.5)) a = 0.; gl_FragColor = vec4(c, a); }`});this.m=new Te(n,s(0)),this.m2=new Te(n,s(1));for(let r of[this.m,this.m2])r.frustumCulled=!1,t.add(r);this.m.renderOrder=3,this.m2.renderOrder=14,this.i=0}begin(){this.i=0}put(t,e,n,s,r,a,o,l,h,u=1){let f=this.i++;f>=this.n||(this.A.a.setXYZW(f,e,n,s,t),this.A.b.setXYZW(f,r,a,o,l),this.A.c.setXYZW(f,h[0],h[1],h[2],u))}end(){this.g.instanceCount=Math.min(this.n,this.i);for(let t in this.A)this.A[t].needsUpdate=!0}},Ul=class{constructor(t,e=1100){this.n=e;let n=Ph(new fs),s=new Float32Array(e*4);for(let r=0;r<e*4;r++)s[r]=de();n.setAttribute("s",new Ti(s,4)),this.g=n,this.u={uW:{value:new q(0,-14,0)},uK:{value:0},uC:{value:new ae(1,1,1,1)},uO:{value:new q},uB:{value:new q(22,13,26)}},this.m=new Te(n,new Ee({uniforms:$i(this.u),transparent:!0,depthWrite:!1,side:He,vertexShader:"attribute vec4 s; uniform vec3 uW, uO, uB, uCam; uniform float uT, uK; varying vec2 q; varying float a; void main(){ q = position.xy; float v = .8+.4*s.w; vec3 p = mod(s.xyz*uB + uW*uT*v + (uK>.5?vec3(sin(uT*1.1+s.w*20.),0.,cos(uT*.9+s.x*20.))*.35:vec3(0.)) - uO, uB) + uO - uB*vec3(.5,.0,.5); a = 1.; if (uK < .5) { vec3 d = normalize(uW), e = normalize(cross(d, normalize(uCam-p))); p += d*q.y*.42*v + e*q.x*max(.007, length(uCam-p)*.00036); } else { vec4 m = viewMatrix*vec4(p,1.); m.xy += q*(.022+.03*s.w); gl_Position = projectionMatrix*m; return; } gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform vec4 uC; uniform float uK, uFlash; varying vec2 q; varying float a; void main(){ float k = uK < .5 ? clamp(1.-q.x*q.x,0.,1.)*clamp(1.-abs(q.y),0.,1.) : smoothstep(1.,.3,length(q)); gl_FragColor = vec4(uC.rgb*(1.+uFlash*2.), k*uC.a*a); }"})),this.m.frustumCulled=!1,this.m.renderOrder=12,this.m.visible=!1,t.add(this.m)}set(t,e,n,s){this.m.visible=e>0,this.g.instanceCount=Math.round(this.n*e),this.u.uK.value=t,n&&this.u.uC.value.set(...n),s&&this.u.uW.value.set(...s)}};var Tv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Fl=(i,t)=>new Ee({vertexShader:Tv,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ol=class{constructor(t){this.r=t,this.quad=new Te(new $n(2,2),null),this.quad.frustumCulled=!1,this.scene=new wi,this.scene.add(this.quad),this.cam=new Ai(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=Fl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(1.25,2.9,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new $t}}),this.down=Fl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new $t}}),this.up=Fl(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new $t},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new ae(1,1,1,0)},tint:{value:new q(1,1,1)},lift:{value:new q(0,0,0)},center:{value:new $t(.5,.52)},exposure:{value:1.12},asp:{value:.5},spd:{value:0},tx:{value:new $t},shp:{value:.7},edge:{value:new ae(1,.2,.15,0)},dof:{value:new ae(.5,.5,.2,0)}},this.comp=Fl(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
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
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e,this.u.tx.value.set(1/t,1/e);let n={type:mn,magFilter:Be,minFilter:Be,depthBuffer:!1};this.main=new Ve(t,e,{...n,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new Ve(Math.max(2,s),Math.max(2,r),n)),a<this.levels-1&&this.p.push(new Ve(Math.max(2,s),Math.max(2,r),n)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let u of n){let f=Math.round(u.x*this.w),c=Math.round(u.y*this.h),m=Math.round(u.w*this.w),d=Math.round(u.h*this.h);r.viewport.set(f,c,m,d),r.scissor.set(f,c,m,d),r.scissorTest=!0,s.setRenderTarget(r);let x=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(u.scene,u.cam),s.shadowMap.autoUpdate=x}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let u=1;u<this.levels;u++){let f=this.d[u-1];this.down.uniforms.t.value=f.texture,this.down.uniforms.px.value.set(.75/f.width,.75/f.height),this.pass(this.down,this.d[u])}let h=this.d[this.levels-1];for(let u=this.levels-2;u>=0;u--)this.up.uniforms.t.value=h.texture,this.up.uniforms.b.value=this.d[u].texture,this.up.uniforms.px.value.set(.6/h.width,.6/h.height),this.up.uniforms.k.value=u===0?.9:1,this.pass(this.up,this.p[u]),h=this.p[u];this.u.t.value=o,this.u.b.value=h.texture,this.pass(this.comp,null),s.autoClear=a}};var la=1/60,or=4,ad=17,zl=Math.PI/180,Ki=Math.PI*2,zn=i=>(i=(i+Math.PI)%Ki,i<0?i+Math.PI:i-Math.PI),Zi=(i,t,e,n,s,r,a={})=>({x:i,z:t,h:e,hw:n/2,hl:s/2,ht:r,s:Math.sin(e),c:Math.cos(e),...a});function Ev(i,t){let e=i.x-t.x,n=i.z-t.z,s=1e9,r=0,a=0,o=-1e9,l=Math.abs(i.c*t.c+i.s*t.s),h=Math.abs(i.s*t.c-i.c*t.s);for(let u=0;u<4;u++){let f=u<2?i:t,c=u%2?f.s:f.c,m=u%2?-f.c:f.s,d=e*c+n*m,x=u<2?u%2?i.hl:i.hw:u%2?i.hl*l+i.hw*h:i.hw*l+i.hl*h,p=u>1?u%2?t.hl:t.hw:u%2?t.hl*l+t.hw*h:t.hw*l+t.hl*h,g=x+p-Math.abs(d);if(-g>o&&(o=-g),g<s){s=g;let v=d<0?-1:1;r=c*v,a=m*v}}return o>0?[-o,r,a]:[s,r,a]}var od=i=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,e])=>[i.x+i.c*i.hw*t+i.s*i.hl*e,i.z+i.s*i.hw*t-i.c*i.hl*e]),ld=(i,t,e,n=.02)=>{let s=t-i.x,r=e-i.z;return Math.abs(s*i.c+r*i.s)<i.hw+n&&Math.abs(s*i.s-r*i.c)<i.hl+n},lr=class{constructor({stage:t=0,b:e="biru",seed:n=1,mod:s={},def:r=null}={}){this.r=ar(n*7919+t*31+5),this.i=t,this.S=r||Jn[t],this.A=Mn[t/6|0],this.bk=e,this.K=Ae[e],this.mod=s,this.ev=[],this.t=0,this.rt=0;let a=this.S,o=this.K;this.mu=this.A.mu*(s.ice?.3:1),this.gr=this.A.g;let[l,h,u]=a.start;this.p={x:l,z:h,y:0,h:u*zl,vx:0,vz:0,vy:0,w:0,st:0,sp:0,slip:0,vf:0,vs:0,pitch:0,roll:0,ax:0,az:0},this.L={x:0,z:0,vx:0,vz:0,tw:0,twv:0},this.steer=0,this.brk=0,this.hold=!1,this.air=!1,this.st="aim",this.ops=0,this.shots=0,this.cost=0,this.hits=[],this.driftP=0,this.driftT=0,this.driftMax=0,this.dNow=0,this.near=9,this.still=0,this.boost=0,this.vmax=0,this.leanMax=0,this.gapT=0,this.airT=0,this.airMax=0,this.props=[];let f=a.m||1,c=o.w+.85*f+.12,m=o.l+1*f+.12;this.slot={x:a.slot[0],z:a.slot[1],h:a.slot[2]*zl,w:c,l:m,y:0},this.boxes=[],this.nbs=[];for(let d of a.nb||[]){let x=Ae[d[1]],p=this.slot,g=.28*f+.08,v=0,M=0;d[0]==="L"&&(v=-(c/2+g+x.w/2)),d[0]==="R"&&(v=c/2+g+x.w/2),d[0]==="F"&&(M=m/2+g+x.l/2),d[0]==="B"&&(M=-(m/2+g+x.l/2));let y=Math.sin(p.h),S=Math.cos(p.h),b=Zi(p.x+v*S+M*y,p.z+v*y-M*S,p.h,x.w,x.l,x.h,{k:d[1],nb:1,id:this.nbs.length,L:{x:0,z:0,vx:0,vz:0},dmg:0});this.boxes.push(b),this.nbs.push(b)}for(let d of a.wall||[])this.boxes.push(Zi(d[0],d[1],0,d[2],d[3],d[4],{k:d[5]}));if(this.mov=(a.mov||[]).map(d=>{let x=Zi(d.x,d.z,0,d.w,d.d,d.h,{k:d.k,q:d,vx:0,vz:0});return this.boxes.push(x),x}),this.decks=(a.deck||[]).map(d=>({x0:Math.min(d[0],d[2]),z0:Math.min(d[1],d[3]),x1:Math.max(d[0],d[2]),z1:Math.max(d[1],d[3]),ya:d[4],yb:d[6]?d[5]:d[4],ax:d[6],kick:d[7]})),!a.void){let[d,x,p,g]=a.b,v=(d+p)/2,M=(x+g)/2;for(let y of[[v,x-1,p-d+4,2],[v,g+1,p-d+4,2],[d-1,M,2,g-x],[p+1,M,2,g-x]])this.boxes.push(Zi(y[0],y[1],0,y[2],y[3],.5,{k:"edge"}))}for(let d of this.decks)if(!d.ax&&d.ya>.5)this.boxes.push(Zi((d.x0+d.x1)/2,(d.z0+d.z1)/2,0,d.x1-d.x0,d.z1-d.z0,d.ya,{k:"deck",deck:d}));else if(d.ax)for(let x=1;x<4;x++){let p=(x+.5)/4,g=d.ax==="z",v=te(d.ya,d.yb,p);v>.7&&this.boxes.push(g?Zi((d.x0+d.x1)/2,te(d.z1,d.z0,p),0,d.x1-d.x0,(d.z1-d.z0)/4,v,{k:"deck",ramp:d}):Zi(te(d.x0,d.x1,p),(d.z0+d.z1)/2,0,(d.x1-d.x0)/4,d.z1-d.z0,v,{k:"deck",ramp:d}))}for(let d of a.prop||[])this.props.push({k:d[0],x:d[1],z:d[2],r:.55,y:0});this.wind={x:0,z:0},this.quake={x:0,z:0,k:0},this.tw=a.twist?{x:a.twist.x,z:a.twist.z}:null,this.rocks=[],this.rockT=1.6,this.fer=a.ferry?{x:0,z:0,vx:0,vz:0}:null,this.move(0),this.slot.y=this.ground(this.slot.x,this.slot.z,99),this.p.y=this.ground(this.p.x,this.p.z,99);for(let d of this.nbs)d.y=this.ground(d.x,d.z,99);this.me=Zi(0,0,0,o.w,o.l,o.h),this.place()}emit(t,e={}){this.ev.push({...e,k:t})}place(){let t=this.me,e=this.p;return t.x=e.x,t.z=e.z,t.h=e.h,t.s=Math.sin(e.h),t.c=Math.cos(e.h),t}deckY(t,e,n){return t.ax==="z"?te(t.ya,t.yb,(t.z1-n)/(t.z1-t.z0)):t.ax==="x"?te(t.ya,t.yb,(e-t.x0)/(t.x1-t.x0)):t.ya}onDeck(t,e,n){let s=null,r=-1e9;for(let a of this.decks)if(t>=a.x0&&t<=a.x1&&e>=a.z0&&e<=a.z1){let o=this.deckY(a,t,e);o<=n+.75&&o>r&&(r=o,s=a)}return s}ground(t,e,n){let s=-1e9,r=this.S;if(r.void)for(let[l,h,u,f]of r.land||[])t>=l&&t<=u&&e>=h&&e<=f&&(s=0);else{s=0;for(let[l,h,u,f]of r.bowl||[]){let c=Math.hypot(t-l,e-h)/u;c<1.25&&(s=Math.max(-f,c<1?-f*(1-On(c))+.22*On((c-.7)/.3):.22*(1-On((c-1)/.25))))}}let a=this.S.ferry;a&&t>=a.r[0]+this.fer.x&&t<=a.r[2]+this.fer.x&&e>=a.r[1]+this.fer.z&&e<=a.r[3]+this.fer.z&&(s=0);let o=this.onDeck(t,e,n);return o&&(s=Math.max(s,this.deckY(o,t,e))),s}onFerry(t,e){let n=this.S.ferry;return n&&t>=n.r[0]+this.fer.x&&t<=n.r[2]+this.fer.x&&e>=n.r[1]+this.fer.z&&e<=n.r[3]+this.fer.z}move(t){let e=this.S,n=this.rt+=t;for(let s of this.mov){let r=s.q,a=n/r.T*Ki+(r.p||0),o=Ki/r.T,l=Math.sin(a),h=Math.cos(a);s.x=r.x+r.ax*l,s.z=r.z+r.az*l,s.vx=r.ax*h*o,s.vz=r.az*h*o}if(e.ferry){let s=e.ferry,r=Ki/s.T,a=n*r,o=s.a[0]*Math.sin(a),l=s.a[1]*Math.sin(a);this.fer={x:o,z:l,vx:s.a[0]*r*Math.cos(a),vz:s.a[1]*r*Math.cos(a)},this.slot.x=e.slot[0]+o,this.slot.z=e.slot[1]+l}if(e.wind){let[s,r,a,o]=e.wind,l=1+a*Math.sin(n*1.3)+a*.6*Math.sin(n*2.9+1),h=o?n*o:0;this.wind.x=(s*Math.cos(h)-r*Math.sin(h))*l,this.wind.z=(s*Math.sin(h)+r*Math.cos(h))*l}if(this.mod.wind&&(this.wind.x+=this.mod.wind*(1+.4*Math.sin(n*1.3))),e.quake){let s=n%4.6/4.6,r=e.quake*On(Math.min(1,Math.max(0,s<.52?Math.min(s/.06,(.52-s)/.1):0)));r>.05&&this.quake.k<=.05&&this.emit("quake"),this.quake.k=r,this.quake.x=r*(Math.sin(n*31)+Math.sin(n*19.3+2))*5.5,this.quake.z=r*(Math.sin(n*27+1)+Math.sin(n*17.1))*5.5}if(this.tw){let s=e.twist;this.tw.x=s.x+s.ax*Math.sin(n/s.T*Ki),this.tw.z=s.z+1.6*Math.sin(n/s.T*Ki*2)}}op(){this.ops++}launch(t,e,n){if(this.st!=="aim"||this.shots>=or||!(Math.abs(t+e)<9)||!(n>0))return!1;let s=this.p,r=Math.atan2(t,-e),a=zn(r-s.h),o=Math.abs(a)>Math.PI*.55;return this.gear=o?-1:1,this.aim=o?s.h+zn(a+Math.PI):s.h+a,this.pow=Tt(n,.12,1),this.boost=.42,this.st="run",this.still=0,this.shots++,this.ops++,this.near=9,this.emit("go",{pw:this.pow,back:o}),!0}tap(){this.st==="run"&&(this.brk=Math.max(this.brk,.5),this.ops++,this.emit("brake"))}step(t=la){this.move(t);let e=this.p,n=this.K,s=this.L;if(this.st==="done"||this.st==="dead"){this.after(t);return}this.st==="run"&&(this.t+=t);let r=this.onFerry(e.x,e.z)&&!this.air?this.fer:null,a=this.S.spin,o=a&&!this.air&&Math.hypot(e.x-a[0],e.z-a[1])<a[2],l=r?r.vx:0,h=r?r.vz:0,u=0;o&&(u=a[3],l=-(e.z-a[1])*u,h=(e.x-a[0])*u);let f=e.vx-l,c=e.vz-h,m=e.vx,d=e.vz,x=Math.sin(e.h),p=Math.cos(e.h),g=f*x-c*p,v=f*p+c*x,M=Math.hypot(f,c),y=this.air?0:this.mu,S=Math.max(.35,Math.sqrt(this.gr)),b=!this.air&&(this.hold||this.brk>0);if(this.brk>0&&(this.brk-=t),e.st=Je(e.st,this.st==="run"?Tt(this.steer,-1,1):0,12,t),this.boost>0){let O=Math.min(t,this.boost);this.boost-=t;let B=ad*(.1+.9*Math.pow(this.pow,1.15))/.42*O;g+=B*this.gear;let k=zn(this.aim-e.h);e.w=Tt(k*9,-5.5,5.5)}else if(!this.air){let O=Tt(g/5,-1,1),B=e.st*n.turn*O*(1-.28*Tt(M/ad,0,1));e.w=b?e.w*Math.exp(-(.55+7*On(1-M/4.5))*(.4+y)*t)+B*t*.9:te(e.w,B,1-Math.exp(-(2.2+5.2*Math.min(1,y))*t))}if(!this.air&&M>1e-4)if(b){let O=Math.min(M,14*n.grip*y*S*t),B=1-O/M;g*=B,v*=B}else{let O=(1.25+.011*M*M)*n.roll*Math.max(.38,Math.min(1,y))*te(1,1.9,Tt(Math.abs(v)/6,0,1))*(M<2.5?1.8:1)*t;g-=Math.sign(g)*Math.min(Math.abs(g),O);let B=15*n.grip*y*S*te(1,.5,On((M-5)/5)*Math.abs(e.st))*(e.slip>.3?.82:1)*t;v-=Math.sign(v)*Math.min(Math.abs(v),B)}if(!this.air&&this.st==="run"){let B=e.y,k=(this.lev(e.x+.3,e.z,B)-this.lev(e.x-.3,e.z,B))/(2*.3),$=(this.lev(e.x,e.z+.3,B)-this.lev(e.x,e.z-.3,B))/(2*.3),X=9.5*Math.max(.3,this.gr);f=g*x+v*p-k*X*t,c=-g*p+v*x-$*X*t}else f=g*x+v*p,c=-g*p+v*x;if(M=Math.hypot(f,c),this.st==="run"&&(M>.35||this.air||this.boost>0)||this.tw||this.S.hole){let O=this.st==="run"?1:0,B=O*Tt(n.h/5,.4,1.5)/Math.sqrt(n.m);if(f+=this.wind.x*B*t,c+=this.wind.z*B*t,f+=this.quake.x*t*.5*O,c+=this.quake.z*t*.5*O,this.tw&&O){let $=this.tw.x-e.x,X=this.tw.z-e.z,J=Math.hypot($,X)+.01,ut=this.S.twist;if(J<ut.r){let pt=ut.f*(1-J/ut.r)/Math.sqrt(n.m);f+=($/J*.7-X/J)*pt*t,c+=(X/J*.7+$/J)*pt*t,e.w+=1.6*pt*t*.4}}let k=this.S.hole;if(k&&O){let $=k.x-e.x,X=k.z-e.z,J=Math.hypot($,X)+.01,ut=k.f/(J*J*.5+3);if(f+=$/J*ut*t,c+=X/J*ut*t,J<k.r)return this.die("hole")}}e.vx=f+l,e.vz=c+h,e.x+=e.vx*t,e.z+=e.vz*t,e.h=zn(e.h+(e.w+u)*t);let w=this.ground(e.x,e.z,e.y);if(this.air){if(e.vy-=13*Math.max(.2,this.gr)*t,e.y+=e.vy*t,this.airT+=t,e.y<=w&&e.vy<=0){let O=-e.vy;e.y=w,e.vy=0,this.air=!1,this.airMax=Math.max(this.airMax,this.airT),this.emit("land",{v:O,t:this.airT}),O>6&&this.gr>.5&&this.bill(O*O*4,"land"),this.kick(e.vx*.1,e.vz*.1,O*.06)}}else{let O=(w-e.y)/t;w<e.y-.05-Math.max(0,-(e.pvy||0))*t*1.5||e.pvy>1.2&&O<e.pvy-13*Math.max(.2,this.gr)*t*3?(this.air=!0,this.airT=0,e.vy=Tt(e.pvy||0,-8,9),e.y+=e.vy*t,this.emit("fly"),e.pvy=0):(e.y=w,e.pvy=te(e.pvy||0,Tt(O,-9,9),.5))}if(e.y<-7)return this.die("fall");if(this.place(),this.bang(t),this.small(),this.st==="dead")return;this.S.rocks&&this.fall_(t);let I=(e.vx-m)/t+this.quake.x*.9,R=(e.vz-d)/t+this.quake.z*.9;e.ax=Je(e.ax,I,14,t),e.az=Je(e.az,R,14,t);let C=n.hz*Ki*(this.gr<.5?.72:1),L=C*C/26*n.sway,P=this.boost>0?.42:1;s.vx+=(-C*C*s.x-2*.13*C*s.vx-Tt(I,-45,45)*L*P+this.wind.x*L*.9)*t,s.vz+=(-C*C*s.z-2*.13*C*s.vz-Tt(R,-45,45)*L*P+this.wind.z*L*.9)*t,s.x+=s.vx*t,s.z+=s.vz*t,s.twv+=(-C*C*2*s.tw-2*C*.3*s.twv-(e.w-(e.pw||0))/t*.05*n.sway)*t,s.tw+=s.twv*t,e.pw=e.w;let N=Math.hypot(s.x,s.z);if(this.leanMax=Math.max(this.leanMax,N),N>.62&&!this.wob&&(this.wob=1,this.emit("sway",{a:N})),N<.3&&(this.wob=0),N>1&&this.st==="run"){if(this.lt=(this.lt||0)+t,this.lt>.16&&n.sway>.3)return this.die("topple")}else this.lt=0;for(let O of this.nbs){let B=O.L;B.vx+=(-40*B.x-1.6*B.vx)*t,B.vz+=(-40*B.z-1.6*B.vz)*t,B.x+=B.vx*t,B.z+=B.vz*t}{let O=Math.sin(e.h),B=Math.cos(e.h),k=e.vx-l,$=e.vz-h;if(e.vf=k*O-$*B,e.vs=k*B+$*O,e.sp=Math.hypot(k,$),this.vmax=Math.max(this.vmax,e.sp),e.slip=e.sp>1.2?Math.atan2(Math.abs(e.vs),Math.abs(e.vf)):Je(e.slip,0,8,t),e.lock=b,!this.air&&e.sp>2.4&&e.slip>.3&&this.boost<=0){let X=e.sp*Math.sin(e.slip)*t;this.driftP+=X,this.driftT+=t,this.dNow+=t,this.lastD=this.rt,this.driftMax=Math.max(this.driftMax,e.slip),this.dNow>.14&&!this.drifting&&(this.drifting=1,this.emit("drift"))}else this.drifting&&this.dNow>.3&&this.emit("driftEnd",{t:this.dNow}),this.dNow=0,this.drifting=0}this.st==="run"&&this.boost<=0&&!this.air&&e.sp<.28&&Math.abs(e.w)<.35&&!(this.steer&&e.sp>.15)?(this.still+=t,e.vx=te(e.vx,l,.2),e.vz=te(e.vz,h,.2),e.w*=.8,this.still>.32&&this.stopped()):this.still=0,this.t>45&&this.st==="run"&&this.die("time")}lev(t,e,n){let s=this.ground(t,e,n);return s<n-2.4?n:s}after(t){let e=this.L,n=this.K.hz*Ki;this.st==="done"?(e.vx+=(-n*n*e.x-2*.16*n*e.vx)*t,e.vz+=(-n*n*e.z-2*.16*n*e.vz)*t,e.x+=e.vx*t,e.z+=e.vz*t,this.S.ferry&&(this.p.x+=this.fer.vx*t,this.p.z+=this.fer.vz*t)):this.why==="topple"?this.top=Math.min(1,(this.top||.02)*(1+t*5.4)+t*.12):this.why==="fall"&&this.p.y>-60&&!this.down&&(this.p.vy-=13*Math.max(.2,this.gr)*t,this.p.y+=this.p.vy*t,this.p.x+=this.p.vx*t,this.p.z+=this.p.vz*t,this.S.drop==="pit"&&this.p.y<-8.6&&(this.p.y=-8.6,this.p.vx=this.p.vz=0,this.down||=this.dt_||.01)),this.dt_=(this.dt_||0)+t}kick(t,e,n){let s=this.K.sway;this.L.vx+=t*s*2,this.L.vz+=e*s*2,this.L.vz+=n*s*(this.p.vz>0?1:-1)}bill(t,e,n,s){t=Math.round(t),!(t<1)&&(this.cost+=t,this.hits.push([this.t,t,e]),this.emit("bill",{m:t,why:e,x:n??this.p.x,z:s??this.p.z}),this.cost>Vf&&this.die("broke"))}bang(){let t=this.p,e=this.K,n=this.me,s=this.onDeck(t.x,t.z,t.y);for(let r of this.boxes){if(r.deck){if(t.y>r.ht-.6||s&&s.ax&&Math.abs(Math.max(s.ya,s.yb)-r.ht)<.35)continue}else if(r.ramp){let _=r.ramp;if(t.y>r.ht-.5||(_.ax==="z"?t.x>_.x0-.4&&t.x<_.x1+.4:t.z>_.z0-.4&&t.z<_.z1+.4))continue}else if(t.y-(r.y||0)>r.ht||t.y<(r.y||0)-1.4)continue;if(Math.abs(r.x-t.x)>r.hw+r.hl+e.l||Math.abs(r.z-t.z)>r.hw+r.hl+e.l)continue;let[a,o,l]=Ev(n,r);if(a<=0){r.nb&&this.st==="run"&&(this.near=Math.min(this.near,-a),-a<.3&&t.sp>3&&this.rt-(r.nt||-9)>1.2&&(r.nt=this.rt,this.nearN=(this.nearN||0)+1,this.emit("near",{d:-a,id:r.id})));continue}t.x+=o*a,t.z+=l*a,this.place();let h=t.vx-(r.vx||0),u=t.vz-(r.vz||0),f=0,c=0,m=0;for(let[_,w]of od(n))ld(r,_,w,.12)&&(f+=_,c+=w,m++);for(let[_,w]of od(r))ld(n,_,w,.12)&&(f+=_,c+=w,m++);m||(f=t.x-o*e.w/2,c=t.z-l*e.w/2,m=1),f/=m,c/=m;let d=f-t.x,x=c-t.z,p=(h-t.w*x)*o+(u+t.w*d)*l;if(p>=0)continue;let g=(e.w*e.w+e.l*e.l)/12,v=d*l-x*o,M=r.k==="edge"?.28:.34,y=-(1+M)*p/(1+v*v/g);t.vx+=y*o,t.vz+=y*l,t.w=Tt(t.w+v*y/g*.7,-4,4),t.vx*=.93,t.vz*=.93,this.kick(o*y*.11,l*y*.11,0);let S=-p;if(S<.5)continue;r.last=this.rt;let b={nb:26,edge:5,wall:7,cont:9,deck:9,load:14,plow:12,rock:8}[r.nb?"nb":r.k]||8;r.nb&&(r.L.vx-=o*S*.55/Math.sqrt(Ae[r.k].m),r.L.vz-=l*S*.55/Math.sqrt(Ae[r.k].m),r.dmg+=S),this.emit("hit",{v:S,x:f,z:c,nx:o,nz:l,b:r.k,nb:r.nb?r.id:-1,y:t.y}),this.bill(S*S*b*Math.sqrt(e.m)+S*12,r.nb?"nb":r.k,f,c)}}small(){let t=this.p,e=this.me,n=this.K;for(let s of this.props){if(s.hit||Math.abs(t.y-s.y)>.8)continue;let r=s.x-t.x,a=s.z-t.z;if(Math.abs(r)+Math.abs(a)>n.w+n.l)continue;let o=Math.abs(r*e.c+a*e.s)-e.hw,l=Math.abs(r*e.s-a*e.c)-e.hl;Math.max(o,l)<s.r*.7&&(s.hit=this.rt+.001,s.vx=t.vx,s.vz=t.vz,s.k==="yuki"&&(t.vx*=.86,t.vz*=.86,this.kick(-t.vx*.05,-t.vz*.05,0)),this.emit("prop",{q:s,v:t.sp}),this.bill({yuki:1,car:300,tree:20,cone:1,lamp:80,bus:1800,ship:900}[s.k]||10,s.k,s.x,s.z))}}fall_(t){if(this.rockT-=t*(this.st==="run"?1:.35),this.rockT<0){let[e,n,s,r]=this.S.b,a=this.p,o=this.st==="run"&&this.r.chance(.5);this.rockT=te(.62,.34,this.r())/this.S.rocks,this.rocks.push({x:o?Tt(a.x+a.vx*1.15+this.r.range(-2,2),e,s):this.r.range(e+1,s-1),z:o?Tt(a.z+a.vz*1.15+this.r.range(-2,2),n,r):this.r.range(n+1,r-1),t:1.25,r:1.25,id:this.rt}),this.emit("rock",{q:this.rocks[this.rocks.length-1]})}for(let e=this.rocks.length-1;e>=0;e--){let n=this.rocks[e];if(n.t-=t,n.t>0)continue;this.rocks.splice(e,1);let s=this.p.x-n.x,r=this.p.z-n.z,a=Math.hypot(s,r),o=a<n.r+this.K.w*.42;if(this.emit("boom",{x:n.x,z:n.z,h:o}),o&&this.st==="run"){let l=2.6/(a+.6);this.p.vx+=s*l,this.p.vz+=r*l,this.p.w+=this.r.range(-1.4,1.4),this.kick(s*.3,r*.3,0),this.bill(900+260*this.K.m,"rock",n.x,n.z)}}}die(t){if(this.st!=="dead"){if(this.st="dead",this.why=t,t==="topple"){let e=Math.hypot(this.L.x,this.L.z)||1;this.topD=[this.L.x/e,this.L.z/e],this.top=.06}this.emit("dead",{why:t})}}where(){let t=this.p,e=this.slot,n=t.x-e.x,s=t.z-e.z,r=Math.sin(e.h),a=Math.cos(e.h),o=n*a+s*r,l=n*r-s*a,h=zn(t.h-e.h);return Math.abs(h)>Math.PI/2&&(h=zn(h+Math.PI)),(this.bk==="pyramid"||this.bk==="tower")&&Math.abs(h)>Math.PI/4&&(h-=Math.sign(h)*Math.PI/2),{u:o,v:l,a:h,d:Math.hypot(o,l),same:Math.abs(t.y-e.y)<.3}}fits(){let t=this.where(),e=this.K,n=this.slot,s=Math.abs(t.a)<1&&(this.bk==="pyramid"||this.bk==="tower"||Math.abs(zn(this.p.h-n.h))<1.1||Math.abs(zn(this.p.h-n.h+Math.PI))<1.1);return t.same&&s&&Math.abs(t.u)<(n.w-e.w)/2+.42&&Math.abs(t.v)<(n.l-e.l)/2+.52&&Math.abs(t.a)<21*zl}stopped(){let t=this.where();if(this.hold=!1,this.brk=0,this.steer=0,this.fits()){this.st="done",this.res=this.judge(t),this.emit("park",{r:this.res});return}let e=t.same&&t.d<Math.min(this.slot.w,this.slot.l)*.62;if(this.shots>=or)return this.die("tow");this.st="aim",this.emit("stop",{half:e})}judge(t){let e=this.S,n={};n.d=t.d,n.a=Math.abs(t.a)/zl,n.pos=Math.round(3e3*Math.pow(Tt(1-Math.max(0,t.d-.04)/.95,0,1),1.15)),n.ang=Math.round(3e3*Math.pow(Tt(1-Math.max(0,n.a-.6)/20,0,1),1.15)),n.drift=Math.round(Math.min(2500,this.driftP*155)),n.in=this.drifting||this.lastD&&this.rt-this.lastD<.8,n.ops=this.ops,n.op=Math.max(0,1500-Math.max(0,this.ops-e.par)*250),this.ops<=e.par-1&&(n.op+=300),n.near=this.near<.22?500:0,n.cost=this.cost,n.fee=Math.min(4e3,Math.round(this.cost*.35)),n.perfect=t.d<.16&&n.a<2.2;let s=n.perfect?1e3:0;return n.bon=s,n.q=Math.max(100,n.pos+n.ang+n.drift+n.op+n.near+s-n.fee),n.mul=this.K.mul,n.score=Math.round(n.q*n.mul),n.stars=Gf(n.q),n.t=this.t,n.lean=this.leanMax,n.dm=this.driftMax,n.dp=this.driftP,n.vmax=this.vmax,n.shots=this.shots,n.air=this.airMax,n}};var ca=Math.PI*2,ha=26,Ji=41*Math.PI/180,Et=Math.random,Av=new Ce(0,1,0),cd=.185,Bl=class{constructor(t,e){this.root=new Xn,t.add(this.root),this.mat=oa({bend:1}),this.mesh=new Te(new Xe,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.wh=new Ei(Fn.wheel,e,14),this.wh.frustumCulled=!1,this.root.add(this.wh),this.spin=0,this.sus={x:0,z:0,vx:0,vz:0},this.nh=0}set(t){this.k=t,this.K=Ae[t],this.mesh.geometry=Fn[t];let e=this.mat.own,n=Fn[t].boundingBox;this.H=n.max.y,e.uH.value=Math.max(1,this.H-.5),this.W=Ih[t],this.wh.count=this.W.length;for(let s of e.uHit.value)s.set(0,0,0,0);return this.nh=0,this.root.visible=!0,this.root.scale.setScalar(1),this}wheels(t,e,n,s=0){this.spin-=(e+s)*t/.4;let r=this._m||=new fe,a=this._q||=new tn,o=this._e||=new _n,l=new Ce,h=new Ce;this.W.forEach((u,f)=>{o.set(this.spin*.4/u.r,-n*.55*u.st,0,"YXZ"),a.setFromEuler(o),r.compose(l.set(u.x,u.r,u.z),a,h.setScalar(u.r)),this.wh.setMatrixAt(f,r)}),this.wh.instanceMatrix.needsUpdate=!0}pt(t,e,n,s=new Ce){let r=this.mat.own,a=r.uH.value,o=Tt((e-.5)/a,0,1.4),l=r.uTw.value*o,h=Math.sin(l),u=Math.cos(l),f=r.uLean.value,c=t*u+n*h,m=-t*h+n*u,d=f.x*a*o*o,x=f.y*a*o*o;return s.set(c+d,e-(d*d+x*x)/(a*1.3),m+x),this.root.localToWorld(s)}hurt(t,e,n,s){let r=this.root.worldToLocal(new Ce(t,e,n));this.mat.own.uHit.value[this.nh++%6].set(r.x,r.y,r.z,s)}},hd=(i,t,e,n)=>new Te(i,new Ee({uniforms:{uT:Yt.uT,...t},vertexShader:e,fragmentShader:n,transparent:!0,depthWrite:!1,side:He})),kl=class{constructor(t){this.cv=t;let e=this.r=new Ml({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.outputColorSpace=cs,e.toneMapping=Nn,e.info.autoReset=!1,this.scene=new wi,this.cam=new dn(ha,1,.5,220),this.mir=new dn(ha,1,.5,220),this.mir.matrixWorldAutoUpdate=!1,this.post=new Ol(e),this.scale=1,this.q=1,this.t=0,this.sh=0,this.fl=0,this.mode="title",this.c={x:0,y:1,z:0,d:50,pit:Ji,yaw:0,fov:ha},this.pull=null,this.reduce=!1,this.rec=[],this.rp=null,this.off=0,addEventListener("resize",()=>this.size())}async load(t,e){let n=()=>new Promise(l=>setTimeout(l)),s=await fetch(t+"data/ao.bin").then(l=>{if(!l.ok)throw new Error("ao");return l.arrayBuffer()});e?.(.15),await nd(new Uint8Array(s),async l=>{e?.(.15+l*.5),await n()}),Yt.uCrew.value=await sd(t+"tex/crew.webp"),await document.fonts?.ready,id(),e?.(.75),await n();let r=this.scene;this.world=new Pl(r),this.shade=new Cl(this.r),this.hero=new Bl(r,this.world.mat2),this.nb=[0,1,2].map(()=>new Bl(r,this.world.mat2)),this.skid=new Dl(r),this.decal=new Nl(r),this.fx=new Ll(r),this.fall=new Ul(r);let a=l=>new xs(l,{type:mn,generateMipmaps:!0,minFilter:hi,magFilter:Be});this.cube=a(128),this.cube0=a(4),this.cc=new Ri(.3,200,this.cube),this.cc0=new Ri(.3,200,this.cube0),r.add(this.cc),this.refl=new Ve(8,8,{type:mn,generateMipmaps:!0,minFilter:hi,magFilter:Be}),this.world.gu.uRef.value=this.refl.texture;let o=(l,h)=>{let u=new Ei(Fn[l],this.world.mat2,h);return u.frustumCulled=!1,u.count=0,r.add(u),u};this.mv={load:o("load",2),plow:o("plow",2)},this.yuki=o("yuki",8),this.bould=o("boulder",10),this.tiny={};for(let l of["car0","car1","car2","car3","taxi","bus","truck"])this.tiny[l]=o(l,40);this.folk=o("man",34),this.twist=hd(new Fr(1,1,1,40,30,!0),{uSk:Yt.uSky},"uniform float uT; varying vec2 u; varying vec3 n; void main(){ u = uv; float y = uv.y; float r = .35+pow(y,1.6)*3.4; float w = sin(y*7.+uT*2.)*.5*y+sin(y*3.-uT*1.3)*.6*y; vec3 p = vec3(position.x*r+w, y*13., position.z*r+cos(y*5.+uT*1.7)*.5*y); n = normalMatrix*normal; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }","uniform float uT; uniform vec3 uSk; varying vec2 u; varying vec3 n; float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float w = 12.; vec2 a = vec2(mod(i.x,w),i.y), b = vec2(mod(i.x+1.,w),i.y); return mix(mix(h2(a),h2(b),f.x),mix(h2(a+vec2(0,1)),h2(b+vec2(0,1)),f.x),f.y); } void main(){ float a = n2(vec2(mod(u.x*12.+uT*9.+u.y*14.,12.), u.y*16.-uT*3.))*.65+n2(vec2(mod(u.x*24.+uT*13.+u.y*20.,12.), u.y*40.))*.35; float e = pow(abs(normalize(n).z),.7); gl_FragColor = vec4((uSk*1.1+.05)*(.35+a*.9), smoothstep(.25,.7,a)*e*(.85-.5*u.y)*smoothstep(1.,.8,u.y)); }"),this.twist.renderOrder=8,r.add(this.twist),this.hole=hd(new $n(9,9),{},"varying vec2 q; void main(){ q = position.xy; vec4 m = modelViewMatrix*vec4(0.,0.,0.,1.); m.xy += position.xy; gl_Position = projectionMatrix*m; }","uniform float uT; varying vec2 q; float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); } void main(){ float r = length(q); vec3 c = vec3(0.); float a = 0.; float disc = length(q*vec2(1.,2.6)); float an = atan(q.y*2.6,q.x); float s = n2(vec2(an*2.+disc*3.-uT*3.,disc*4.))*.6+.4; float d = smoothstep(4.2,2.2,disc)*smoothstep(1.55,2.0,disc)*s; vec3 hot = mix(vec3(1.,.28,.05),vec3(1.,.85,.6),smoothstep(3.4,1.8,disc)); float ring = smoothstep(.16,.0,abs(r-1.62))*1.3+smoothstep(.7,.0,abs(r-1.7))*.25; float core = smoothstep(1.56,1.46,r); a = max(core, max(min(1.,d), min(1.,ring))); c = hot*d*3.2*(q.y<0.||r>1.5?1.:0.)+vec3(1.,.72,.42)*ring*2.2*(1.-core); gl_FragColor = vec4(c, a); }"),this.hole.renderOrder=9,r.add(this.hole),this.twist.visible=this.hole.visible=!1,this.setQ(this.wantQ??1),e?.(.85)}setQ(t,e=this.scale){this.wantQ=t,this.scale=e,this.q=t,this.refl&&(this.post.samples=t>0?4:2,this.post.levels=t>0?5:4,this.size(!0))}size(t){let e=innerWidth,n=innerHeight;if(!e||!n||!this.refl)return;let s=Math.min(devicePixelRatio||1,this.pr||[1.35,2,2.6][this.q])*this.scale;if(!t&&e===this.w&&n===this.h&&s===this.d)return;this.w=e,this.h=n,this.d=s,this.r.setPixelRatio(s),this.r.setSize(e,n,!1);let r=this.r.domElement.width,a=this.r.domElement.height;this.post.resize(r,a),this.refl.setSize(Math.max(64,r*.5|0),Math.max(64,a*.5|0)),this.world.gu.uRes.value.set(r,a)}shake(t){this.sh=Math.min(1.5,Math.max(this.sh,t*(this.reduce?.25:1)))}flash(t){this.fl=Math.max(this.fl,t*(this.reduce?.3:1))}px(t,e,n){let s=(this._v||=new Ce).set(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.w,(.5-s.y*.5)*this.h,s.z<1]}start(t,e="play"){this.sim=t,this.mode=e,this.world.set(t),this.bits(t),this.L=this.world.L,this.hero.set(t.bk),this.nb.forEach((r,a)=>{let o=t.nbs[a];r.root.visible=!!o,o&&r.set(o.k)}),this.rec=[],this.rp=null,this.fx.L=[],this.skid.clear();let n=this.world.lk;this.skid.u.uC.value.setRGB(...n==="snow"?[.3,.42,.54]:n==="moon"?[.05,.05,.055]:[.008,.008,.01]),this.twist.visible=!!t.tw,this.hole.visible=!!t.S.hole,this.yk=new Map,this.boo=[],this.c.yaw=this.world.yaw,this.snap=1,this.done=0,this.pull=null,this.pulse=0,this.smk=0,this.act=0;let s=this.fall;n==="snow"?s.set(1,.8,[.95,.97,1,.85],[.6,-1.5,.3]):n==="storm"&&!t.S.rocks?s.set(0,1,[.55,.62,.7,.34],[t.wind.x*1.4,-17,t.wind.z*1.4]):n==="storm"?s.set(1,.5,[.3,.22,.2,.8],[.5,-.9,.2]):s.set(1,0),this.env(t),this.stShade()}bits(t){this.tc=this.world.bays.map(l=>({k:l[3],x:l[0],z:l[1],h:l[2],y:0,f:0}));let e=17,n=()=>(e=e*16807%2147483647)/2147483647;this.fk=[];let[s,r,a,o]=t.S.b;if(this.world.lk!=="moon")for(let l=0;l<260&&this.fk.length<30;l++){let h=te(s,a,n()),u=te(r,o,n());t.ground(h,u,99)>-1&&!t.boxes.some(f=>Math.abs(h-f.x)<f.hw+.6&&Math.abs(u-f.z)<f.hl+.6)&&this.fk.push({x:h,z:u,h:n()*6,v:0,p:n()*9,w:n()*5})}}small(t,e){let n=t.p,s=t.me,r={},a=this._m5||=new fe,o=this._q5||=new tn,l=new Ce,h=new Ce(1.15,1.15,1.15),u=this._e5||=new _n;for(let c in this.tiny)r[c]=0;for(let c of this.tc){if(!c.f&&t.st!=="dead"&&Math.abs(n.y-c.y)<.4){let d=c.x-n.x,x=c.z-n.z,p=Math.abs(d*s.c+x*s.s)-s.hw,g=Math.abs(d*s.s-x*s.c)-s.hl;if(Math.max(p,g)<.22){c.f=1;let v=Math.hypot(d,x)||1;c.vx=n.vx*.6+d/v*3,c.vz=n.vz*.6+x/v*3,c.vy=2.5+Et()*2.5+n.sp*.15,c.rx=(Et()-.5)*9,c.rz=(Et()-.5)*9,c.a=0,c.b=0,this.fx.spark(c.x,.2,c.z,c.vx*.5,c.vz*.5,5),this.fx.glass(c.x,.3,c.z,c.vx*.4,1,c.vz*.4,6,3),this.onbump?.(c)}}if(c.f){let d=t.gr<.5?2:11;c.vy-=d*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.a+=c.rx*e,c.b+=c.rz*e;let x=t.ground(c.x,c.z,c.y+.3);if(c.y<x&&x>-3&&(c.y=x,c.vy=Math.abs(c.vy)>1?-c.vy*.35:0,c.vx*=.6,c.vz*=.6,c.rx*=.5,c.rz*=.5,c.vy||(c.a=Je(c.a,Math.round(c.a/Math.PI)*Math.PI,9,e),c.b=Je(c.b,0,9,e))),c.y<-8)continue}u.set(c.a||0,c.h,c.b||0,"YXZ"),o.setFromEuler(u);let m=Math.abs(Math.cos(c.a||0))<0?0:Math.cos(c.a||0)<0?.22:0;a.compose(l.set(c.x,c.y+m,c.z),o,h),this.tiny[c.k].setMatrixAt(r[c.k]++,a)}for(let c in r)this.tiny[c].count=r[c],this.tiny[c].instanceMatrix.needsUpdate=!0;let f=0;for(let c of this.fk){let m=c.x-n.x,d=c.z-n.z,x=Math.hypot(m,d)||1,p=Tt(x-(s.hl+.4),0,9),g=(m*n.vx+d*n.vz)/x;if(t.st==="run"&&p<1+Math.max(0,g)*.55&&n.sp>.8){let b=Math.hypot(n.vx,n.vz)||1,_=Math.sign(m*-n.vz+d*n.vx)||1;c.tx=-n.vz/b*_+m/x*.4,c.tz=n.vx/b*_+d/x*.4,c.run=1.1}c.run=Math.max(0,(c.run||0)-e),c.run>0?(c.v=Je(c.v,4.4,10,e),c.h=Math.atan2(-c.tx,-c.tz)):(c.w-=e,c.w<0&&(c.w=1+Et()*5,c.go=Et()<.6,c.h+=(Et()-.5)*2.4),c.v=Je(c.v,c.go?.45:0,4,e)),p<.12&&t.st!=="dead"&&(c.x+=m/x*e*9,c.z+=d/x*e*9);let M=c.x-Math.sin(c.h)*c.v*e,y=c.z-Math.cos(c.h)*c.v*e;t.ground(M,y,.5)>-1?(c.x=M,c.z=y):c.h+=2,c.p+=e*c.v*5;let S=t.ground(c.x,c.z,1)+Math.abs(Math.sin(c.p))*.05*Math.min(1,c.v);u.set(c.v>2?-.25:0,c.h,Math.sin(c.p)*.1*Math.min(1,c.v),"YXZ"),o.setFromEuler(u),a.compose(l.set(c.x,S,c.z),o,h.setScalar(.85)),this.folk.setMatrixAt(f++,a)}this.folk.count=f,this.folk.instanceMatrix.needsUpdate=!0}stShade(){let t=this.sim.S.b,e=Math.max(t[2]-t[0],t[3]-t[1])/2+11;this.shade.draw(0,this.world.stat,(t[0]+t[2])/2,(t[1]+t[3])/2,e)}env(){let t=this.world,e=this.r,n=[this.hero.root,...this.nb.map(o=>o.root),this.fx.m,this.skid.m,this.decal.m,this.decal.m2,this.fall.m,this.twist,this.hole,...Object.values(this.mv),this.yuki,this.bould,this.folk,...Object.values(this.tiny)],s=n.map(o=>o.visible);n.forEach(o=>o.visible=!1),t.sky.visible=!0,this.stShade(),t.gu.uMir.value=0,Yt.uShK.value=1;let r=t.g.visible;Yt.uEnv.value=null,t.g.visible=!1,this.cc0.position.copy(Yt.uEC.value);let a=e.getRenderTarget();this.scene.add(this.cc0),Yt.uEnv.value=this.cube.texture,this.cc0.update(e,this.scene),t.g.visible=r,Yt.uEnv.value=this.cube0.texture,this.cc.position.copy(Yt.uEC.value),Yt.uCam.value.copy(Yt.uEC.value),this.cc.update(e,this.scene),Yt.uEnv.value=this.cube.texture,e.setRenderTarget(a),n.forEach((o,l)=>o.visible=s[l])}event(t,e){let n=e.p,s=this.fx,r=this.hero,a=e.K,o=this.world.lk==="moon",l=(u,f=1)=>{let c=Et()<.5,m=Et()*2-1,d=Et()<.5?1:-1;return r.pt(c?d*(a.w/2+.06):m*a.w*.45,u,c?m*a.l*.45:d*(a.l/2+.06))},h=o?.17:1;if(t.k==="go"){this.shake(.2+t.pw*.3);for(let u=0;u<26;u++)this.tyre(e,1.5)}if(t.k==="hit"){let u=t.v,f=n.y+Math.min(a.h*.3,.9)+.3;this.shake(.18+u*.055),u>3&&this.flash(.05),s.spark(t.x,f,t.z,t.nx*u*.4,t.nz*u*.4,8+u*2|0),s.chunk(t.x,f,t.z,t.nx*u*.3,t.nz*u*.3,5+u|0),s.glass(t.x,f+.5,t.z,t.nx*u*.3,1,t.nz*u*.3,10+u*3|0);for(let c=0;c<5+u;c++)s.smoke(t.x,f-.4+Et(),t.z,{c:[.74,.7,.64],vx:t.nx*u*.15+(Et()-.5)*2,vz:t.nz*u*.15+(Et()-.5)*2,life:.8+Et()*.5});if(r.hurt(t.x,f,t.z,.35+u*.085),t.nb>=0){this.nb[t.nb].hurt(t.x,f,t.z,.4+u*.1);let c=e.nbs[t.nb],m=Ae[c.k];for(let d=0;d<3;d++)s.paper(c.x+(Et()-.5)*m.w,c.y+m.h*(.4+Et()*.5),c.z+(Et()-.5)*m.l,-t.nx*1.5,1,-t.nz*1.5,5)}for(let c=0;c<3+u/3;c++){let m=l(a.h*(.35+Et()*.6));s.paper(m.x,m.y,m.z,(m.x-n.x)*1.2,1,(m.z-n.z)*1.2,5)}this.act=1}if(t.k==="sway")for(let u=0;u<6;u++){let f=l(a.h*(.5+Et()*.45));s.paper(f.x,f.y,f.z,n.vx*.3+(f.x-n.x),1,n.vz*.3+(f.z-n.z),7),t.a>.8&&s.glass(f.x,f.y,f.z,0,0,0,5)}if(t.k==="prop"){let u=t.q;this.yk.set(u,{x:u.x,y:.3,z:u.z,vx:n.vx*1.1+(Et()-.5)*3,vy:3.5+t.v*.28,vz:n.vz*1.1,r:0,vr:4+Et()*6});for(let f=0;f<22;f++)s.smoke(u.x,.3+Et(),u.z,{t:7,c:[1,1,1],vx:n.vx*.4+(Et()-.5)*4,vz:n.vz*.4+(Et()-.5)*4,vy:1+Et()*3,g:6,a:.9,life:.9});s.chunk(u.x,.5,u.z,n.vx*.5,n.vz*.5,16,[.95,.97,1]),this.shake(.25)}if(t.k==="land"){this.shake(Math.min(1,.15+t.v*.06));let u=o?40:24;for(let c=0;c<u;c++){let m=c/u*ca;s.smoke(n.x+Math.cos(m)*a.w*.6,n.y,n.z+Math.sin(m)*a.l*.5,{vx:Math.cos(m)*(2+t.v*.3),vz:Math.sin(m)*(2+t.v*.3),vy:.3,c:o?[.55,.54,.52]:[.8,.78,.74],g:o?.4:0,life:o?2:1})}let f=l(a.h*.8);s.paper(f.x,f.y,f.z,0,1.5,0,10)}if(t.k==="quake"&&this.shake(.5),t.k==="boom"){this.shake(t.h?.9:.35),this.flash(t.h?.18:.03),s.chunk(t.x,.3,t.z,0,0,22,[.2,.16,.14]),s.spark(t.x,.3,t.z,0,0,22);for(let u=0;u<16;u++)s.smoke(t.x,.2,t.z,{c:[.3,.26,.24],vx:(Et()-.5)*5,vz:(Et()-.5)*5,vy:.8+Et()*1.4,life:1.3});s.add(5,t.x,.1,t.z,1,{grow:5,life:.5,rot:0,c:[1,.6,.3]})}if(t.k==="park"){this.done=this.t;let u=e.slot;if(s.add(5,u.x,u.y+.06,u.z,1.5,{grow:7,life:.8,rot:0,c:[1,1,1]}),t.r.perfect){this.flash(.35);for(let f=0;f<90;f++){let c=Et()*ca;s.add(8,n.x+Math.cos(c)*a.w,n.y+.4,n.z+Math.sin(c)*a.l,.05,{sy:.6,vx:Math.cos(c)*(1.5+Et()*3),vz:Math.sin(c)*(1.5+Et()*3),vy:5+Et()*6,g:4*h+.6,dr:.9,flut:1,life:2.6+Et(),vr:6+Et()*9,c:[[1,.82,.2],[.95,.25,.2],[.2,.55,.95],[1,1,1],[.3,.8,.4]][f%5]})}}}t.k==="dead"&&(t.why==="topple"&&(this.tp=0),t.why==="broke"&&this.shake(1))}tyre(t,e=1,n){let s=t.p,r=Math.sin(s.h),a=Math.cos(s.h),o=this.hero.W,l=o[Et()*o.length|0],h=s.x+l.x*a-l.z*r,u=s.z+l.x*r+l.z*a,f=this.world.lk,c=f==="snow",m=f==="moon",d=Yt.uWet.value,x=Et()-.5;this.fx.smoke(h,s.y,u,{vx:s.vx*.22+x,vz:s.vz*.22+(Et()-.5),vy:m?1.2:.35+Et()*.5,c:n||(c?[.96,.98,1]:m?[.52,.51,.49]:d?[.72,.78,.86]:[.9,.9,.92]),a:(c?.6:d>.5?.3:.52)*Math.min(1,e),g:m?.8:c?1.2:0,s:.2+Et()*.14})}frame(t,e,n=e){if(!t)return;this.t+=e;let s=Yt.uT.value=this.t%1e3,r=t.p,a=t.K,o=this.hero,l=this.world,h=Math.cos(r.h),u=Math.sin(r.h),f=this.L;this.world.gu.uTop.value=0,this.pose(o,t,e),this.others(t,e),this.small(t,e),l.drive(t.quake.k>.2?0:e);let c=r.lock?Tt(r.sp/7,0,1):On((r.slip-.2)/.45)*Tt(r.sp/6,0,1),m=!t.air&&t.st!=="dead";this.slide=m?c:0;let d=t.boost>0?1:0;if(m){for(this.smk+=e*(c*95+d*80+(this.pull?this.pull.k*46:0))*(this.q>0?1:.55);this.smk>1;)this.smk--,this.tyre(t,.45+c*.6);if(c>.08||d)o.W.forEach((v,M)=>{if(o.W.length>6&&v.i%2)return;let y=r.x+v.x*h-v.z*u,S=r.z+v.x*u+v.z*h,b=Math.hypot(r.vx,r.vz)||1;this.skid.put(M,y,t.ground(y,S,r.y+.3),S,-r.vz/b,r.vx/b,.075,Math.min(.85,c*.9+d*.5))});else for(let v=0;v<o.W.length;v++)this.skid.lift(v)}else for(let v=0;v<o.W.length;v++)this.skid.lift(v);let x=Math.hypot(t.L.x,t.L.z);if(this.act=Math.max(Je(this.act,0,.9,e),Tt(x*1.5+(r.sp>3?.3:0)+r.slip*.4,0,1)),o.mat.own.uAct.value=this.act,x>.3&&Et()<e*x*16){let v=Math.sign(Et()-.5),M=o.pt(Et()<.5?v*(a.w/2+.05):(Et()-.5)*a.w,a.h*(.35+Et()*.6),Et()<.5?v*(a.l/2+.05):(Et()-.5)*a.l);this.fx.paper(M.x,M.y,M.z,r.vx*.3+t.L.x,.6,r.vz*.3+t.L.z,3)}if(this.world.lk!=="moon"&&Math.hypot(t.wind.x,t.wind.z)>1.5&&Et()<e*9&&this.fx.add(1,this.c.x-t.wind.x*3+(Et()-.5)*10,.4+Et()*3,this.c.z-t.wind.z*3+(Et()-.5)*16,.05,{sy:.7,vx:t.wind.x*2.4,vz:t.wind.z*2.4,vy:.6,g:.8,dr:.2,flut:1,life:3,vr:9,c:Et()<.5?[.45,.52,.2]:[.9,.9,.86],fl:.02}),t.tw&&Et()<e*60){let v=Et()*ca,M=.5+Et()*2;this.fx.add(Et()<.3?1:4,t.tw.x+Math.cos(v)*M,.2,t.tw.z+Math.sin(v)*M,.05+Et()*.05,{vx:-Math.sin(v)*7,vz:Math.cos(v)*7,vy:4+Et()*5,life:1.2,vr:12,c:[.4,.35,.3]})}this.fx.step(e,t.wind.x*.7,t.wind.z*.7,t.gr<.5?.2:1);let p=this.decal,g=t.slot;if(p.begin(),this.mode!=="title"&&this.mode!=="garage"){let v=t.where(),M=t.fits(),y=v.d<1.4,S=M?[.25,1,.55]:y?[1,.85,.2]:[.35,.85,1],b=this.mode==="replay"?.4:1;if(p.put(0,g.x,g.y,g.z,g.w/2+.12,g.l/2+.12,g.h,t.st==="done"?1:0,t.st==="done"?[.3,1,.6]:S,b),t.st==="run"&&v.d<5&&v.d>.3&&r.sp>.2&&this.mode==="play"){let _=Math.atan2(g.x-r.x,-(g.z-r.z));p.put(6,r.x,r.y,r.z,a.l*.75+.8,a.l*.75+.8,_,Tt(v.d/5,0,1),v.d<1?[1,.2,.15]:v.d<2.5?[1,.8,.1]:[.3,1,.5],.8)}}if(p.put(4,r.x,r.y,r.z,a.w*.72,a.l*.66,r.h,0,[0,0,0],t.air?.35:.62),t.nbs.forEach(v=>p.put(4,v.x,v.y||0,v.z,Ae[v.k].w*.72,Ae[v.k].l*.66,v.h,0,[0,0,0],.62)),this.pull&&t.st==="aim"){let v=this.pull,M=Math.atan2(v.dx,-v.dz),y=1.2+v.k*7.5,S=Math.max(a.w,a.l)*.5+.15;p.put(1,r.x+Math.sin(M)*(S+y/2),r.y,r.z-Math.cos(M)*(S+y/2),.85,y/2,M,v.k,v.k>.85?[1,.28,.12]:v.k>.5?[1,.72,.12]:[.35,.9,1],.95)}for(let v of t.rocks)p.put(2,v.x,0,v.z,v.r*1.35,v.r*1.35,0,Tt(1-v.t/1.25,0,1),[1,.16,.08],.95);t.tw&&p.put(5,t.tw.x,0,t.tw.z,t.S.twist.r*.55,t.S.twist.r*.55,0,0,[.8,.8,.75],.5),t.S.hole&&p.put(5,t.S.hole.x,.05,t.S.hole.z,6.5,6.5,0,0,[1,.55,.2],.55),p.end(),this.camera(t,e,n),this.draw(t,e,n)}pose(t,e,n){let s=e.p,r=e.K,a=Math.cos(s.h),o=Math.sin(s.h),l=t.mat.own,h=e.L,u=h.x*a+h.z*o,f=-(h.x*o-h.z*a),c=s.ax*a+s.az*o,m=-(s.ax*o-s.az*a),d=t.sus,x=(C,L)=>(L-C)*160,p=Tt(3/r.h,.35,1.2)*.004,g=Math.max(1,Math.ceil(n*120)),v=n/g;for(let C=0;C<g;C++)d.vx+=((Tt(-c,-30,30)*p+u*.05-d.x)*190-d.vx*11)*v,d.vz+=((Tt(-m,-30,30)*p+f*.05-d.z)*190-d.vz*11)*v,d.x+=d.vx*v,d.z+=d.vz*v;if(l.uLean.value.set(Tt(u,-1.5,1.5)*cd*(r.sway>.3?1:1.5),Tt(f,-1.5,1.5)*cd*(r.sway>.3?1:1.5)),this.pull&&e.st==="aim"){let C=this.pull,L=C.dx*a+C.dz*o,P=-(C.dx*o-C.dz*a),N=-C.k*.055;l.uLean.value.x+=L*N,l.uLean.value.y+=P*N;let O=C.k*.004;l.uLean.value.x+=(Et()-.5)*O,l.uLean.value.y+=(Et()-.5)*O}l.uTw.value=Tt(h.tw*.35,-.4,.4),l.uSl.value.set(h.x,h.z).multiplyScalar(.9);let M=0,y=0;if(!e.air){let C=r.l*.36,L=r.w*.36,P=(N,O)=>e.lev(s.x+N,s.z+O,s.y);M=Math.atan2(P(o*C,-a*C)-P(-o*C,a*C),2*C),y=Math.atan2(P(a*L,o*L)-P(-a*L,-o*L),2*L)}t.pt_=Je(t.pt_??M,M,12,n),t.rl_=Je(t.rl_??y,y,12,n);let S=t.root,b=this._e||=new _n;if(b.set(t.pt_+d.z,-s.h,t.rl_-d.x,"YXZ"),S.quaternion.setFromEuler(b),S.position.set(s.x,s.y+Math.abs(d.x)*r.w*.32+Math.abs(d.z)*r.l*.25,s.z),S.scale.setScalar(1),(e.quake.k>.02||e.st==="run"&&s.sp>1)&&(S.position.y+=Math.sin(this.t*47)*.006*Math.min(1,s.sp/5+e.quake.k*3)),e.st==="dead"){if(e.why==="topple"){let C=Math.min(1,e.top||0),L=C*C*1.5,P=e.topD,N=r.w*.5,O=new Ce(P[1],0,-P[0]),B=new tn().setFromAxisAngle(O,L);S.quaternion.premultiply(B);let k=new Ce(s.x+P[0]*N,s.y,s.z+P[1]*N),$=new Ce(s.x,s.y,s.z).sub(k).applyQuaternion(B).add(k);if(S.position.copy($),l.uLean.value.multiplyScalar(1-C*.6),C>=1&&!this.tp){this.tp=1,this.shake(1.4),this.flash(.3);for(let X=0;X<26;X++){let J=Et()*r.h,ut=s.x+P[0]*J,pt=s.z+P[1]*J;this.fx.glass(ut,.4+Et(),pt,P[0]*2,1,P[1]*2,8,6),this.fx.paper(ut,.8,pt,(Et()-.5)*3,3,(Et()-.5)*3,5),this.fx.chunk(ut,.4,pt,0,0,3);for(let kt=0;kt<3;kt++)this.fx.smoke(ut,.1,pt,{c:[.78,.74,.68],vx:(Et()-.5)*6,vz:(Et()-.5)*6,life:2,grow:2.4})}this.ontopple?.()}}if(e.why==="hole"){let C=Tt(1-(e.dt_||0)/1.1,0,1),L=e.S.hole;S.position.x=te(L.x,s.x,C),S.position.z=te(L.z,s.z,C),S.position.y=s.y+(1-C)*1.4,S.scale.setScalar(Math.max(.001,C*C)),S.rotateY((e.dt_||0)*9)}if(e.why==="fall"){let C=Math.min(e.dt_||0,e.down||9);if(S.rotateX(-C*.75),S.rotateZ(C*.45),e.down&&!this.tp){this.tp=1,this.shake(1.2),this.flash(.25),this.ontopple?.();for(let L=0;L<70;L++){let P=Et()*ca,N=Et()*2.4;this.fx.smoke(s.x+Math.cos(P)*N,s.y+.4+Et()*2,s.z+Math.sin(P)*N,{c:[.8,.74,.66],vx:Math.cos(P)*6,vz:Math.sin(P)*6,vy:1+Et()*3,life:2.2,grow:3.2}),L<24&&(this.fx.glass(s.x,s.y+1+Et()*3,s.z,Math.cos(P)*4,4,Math.sin(P)*4,6,6),this.fx.paper(s.x,s.y+2,s.z,Math.cos(P)*3,6,Math.sin(P)*3,5),this.fx.chunk(s.x,s.y+1,s.z,0,2,4))}}else e.down||(this.tp=0);if(this.world.sim.S.drop==="sea"&&s.y<-1.2&&!this.spl){this.spl=1,this.shake(.8);for(let L=0;L<60;L++){let P=Et()*ca,N=Et()*1.6;this.fx.smoke(s.x+Math.cos(P)*N,-.5,s.z+Math.sin(P)*N,{t:7,c:[.85,.92,1],vx:Math.cos(P)*3,vz:Math.sin(P)*3,vy:5+Et()*6,g:11,life:1.3,a:.8})}}}}else this.tp=1,this.spl=0;let _=this.pull&&e.st==="aim"?this.pull.k*13*(this.pull.back?-1:1):e.boost>0?6*(e.gear||1):0;t.wheels(n,s.lock?0:s.vf,s.st,_);let w=this.L.head,I=e.st==="run"&&s.vf<-.4||this.pull?.back,R=s.lock||e.st==="done"?1:e.st==="aim"?.5:0;l.uLs.value.set(I?-Math.max(.4,w):Math.max(.35,w),R,s.st>.3||e.st==="done"?1:0,s.st<-.3||e.st==="done"?1:0),Yt.uHP.value.set(S.position.x,S.position.z,o,a),Yt.uHB.value.set(r.w/2,r.l/2,e.st==="dead"?0:w,w>0?(R*.9+.12)*.9:0)}others(t,e){t.nbs.forEach((u,f)=>{let c=this.nb[f],m=c.mat.own,d=u.c,x=u.s,p=u.L.x*d+u.L.z*x,g=-(u.L.x*x-u.L.z*d);m.uLean.value.set(Tt(p,-1,1)*.14,Tt(g,-1,1)*.14),t.quake.k>.02&&(m.uLean.value.x+=t.quake.x*.0022,m.uLean.value.y+=t.quake.z*.0022),m.uSl.value.set(u.L.x,u.L.z),m.uAct.value=Tt(Math.hypot(u.L.x,u.L.z)*5+t.quake.k*.8,0,1),c.root.position.set(u.x,u.y||0,u.z),c.root.rotation.set(0,-u.h,0),c.wheels(0,0,0),m.uLs.value.set(.35,u.last&&t.rt-u.last<3?1:0,u.last&&t.rt-u.last<5?1:0,u.last&&t.rt-u.last<5?1:0)});let n=this._m4||=new fe,s=new tn,r=new Ce,a=new Ce(1,1,1),o={load:0,plow:0};for(let u of t.mov){let f=this.mv[u.k],c=Tt(u.vx*.03,-.2,.2);s.setFromEuler(new _n(0,0,u.k==="load"?-c:0)),n.compose(r.set(u.x,0,u.z),s,a),f.setMatrixAt(o[u.k]++,n),u.k==="plow"&&Et()<e*30&&this.fx.smoke(u.x+Math.sign(u.vx||1)*1.3,.2,u.z+(Et()-.5)*1.5,{t:7,c:[1,1,1],vx:u.vx*.6,vz:(Et()-.5)*3,vy:1.6,g:4,a:.8,life:.8})}for(let u in o)this.mv[u].count=o[u],this.mv[u].instanceMatrix.needsUpdate=!0;let l=0,h=t.gr<.5?.2:1;for(let u of t.props){let f=u.hit&&this.yk.get(u);if(!(u.hit&&!f)){if(f){if(f.vy-=9*h*e,f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e,f.r+=f.vr*e,f.y<-1)continue;s.setFromEuler(new _n(f.r,f.r*.4,0)),n.compose(r.set(f.x,f.y,f.z),s,a)}else s.setFromAxisAngle(Av,Math.PI-this.c.yaw+u.x*3%1*.8),n.compose(r.set(u.x,u.y,u.z),s,a);l<8&&this.yuki.setMatrixAt(l++,n)}}this.yuki.count=l,this.yuki.instanceMatrix.needsUpdate=!0,l=0;for(let u of t.rocks)if(u.t<.62&&l<10){let f=u.t*17;s.setFromEuler(new _n(u.t*7,u.id,0)),n.compose(r.set(u.x+u.t*3,f,u.z-u.t*5),s,a),this.bould.setMatrixAt(l++,n),Et()<e*40&&this.fx.smoke(r.x,f,r.z,{c:[.34,.28,.26],life:.7}),Et()<e*60&&this.fx.spark(r.x,f,r.z,0,0,1)}this.bould.count=l,this.bould.instanceMatrix.needsUpdate=!0,t.tw&&this.twist.position.set(t.tw.x,0,t.tw.z),t.S.hole&&this.hole.position.set(t.S.hole.x,1.5,t.S.hole.z),this.world.fer&&this.world.fer.position.set(t.fer.x,Math.sin(this.t*1.1)*.03,t.fer.z)}camera(t,e,n){let s=this.c,r=t.p,a=t.K,o=t.slot,l=this.w/this.h,h=Math.tan(ha*Math.PI/360),u;if(this.mode==="title"||this.mode==="garage"){let y=this.mode==="garage",S=this.hero.H,b=y?this.t*.35+2.6:.55+Math.sin(this.t*.1)*.5,_=y?Math.max(S*1.02,a.l*1.05/l*.9,a.w*1.4/l):9.2;u={x:r.x*(y?1:.55),z:r.z*(y?1:.55),y:y?S*.5-_*.1:this.ty??1.3,d:_*(y?.74+Tt((S-3)/8,0,.62):1)/(2*h)*1.25,pit:y?.2:.3,yaw:b}}else if(this.shot){this.portrait(t);return}else if(this.rp){this.cut(t,e,n);return}else{let y=o.x-r.x,S=o.z-r.z,b=Math.hypot(y,S),_=(C,L)=>[C*Math.sin(this.world.yaw)-L*Math.cos(this.world.yaw),C*Math.cos(this.world.yaw)+L*Math.sin(this.world.yaw)],[w,I]=_(y,S),R=(C,L)=>Math.max((Math.abs(w)/2*C+L+1.2)*Math.sin(Ji)+Math.min(a.h,9)*.36,(Math.abs(I)/2*C+Math.max(a.w,2.3)*.95+.6)/l)/h;if(t.st==="aim"||this.mode==="intro"){let C=Tt(R(1,3),36,82);u={x:r.x+y*.46,z:r.z+S*.46,y:r.y+a.h*.12,d:C,pit:Ji,yaw:this.world.yaw},this.pull&&(u.d*=1+this.pull.k*.03)}else if(t.st==="run"){let C=On(1-(b-3)/9),L=Tt(r.sp/14,0,1),P=Tt(b/12,0,1);u={x:te(r.x+r.vx*.3,o.x,C*.4)+y*.12*P,z:te(r.z+r.vz*.3,o.z,C*.4)+S*.12*P,y:r.y+a.h*.14,d:te(te(34,40,L),29,C)*Tt(.8+a.h*.032+a.l*.02,.9,1.35),pit:Ji-C*.1-L*.05,yaw:this.world.yaw}}else if(t.st==="done")u={x:r.x,z:r.z,y:r.y+a.h*.3,d:24+a.h*2,pit:Ji-.32,yaw:this.world.yaw+.35+(this.t-this.done)*.06};else if(t.why==="fall"){let C=t.S.b,L=t.S.drop;u={x:Tt(r.x,C[0]-1,C[2]+1),z:Tt(r.z,C[1]-(L==="space"?5:2.5),C[3]+2.5),y:Math.max(r.y,L==="sea"?-.8:L==="space"?-3:-8.5)+a.h*.25,d:34+a.h*1.7,pit:Ji+.06,yaw:this.world.yaw}}else if(t.why==="topple"){let C=Math.min(1,t.top||0),L=a.h*.46*C;u={x:r.x+t.topD[0]*L,z:r.z+t.topD[1]*L,y:r.y+.4,d:Math.max(30+a.h*1.2,(Math.abs(t.topD[0]*Math.cos(this.world.yaw)+t.topD[1]*Math.sin(this.world.yaw))*a.h*.62+a.l*.6)/l/h),pit:Ji-.08,yaw:this.world.yaw}}else u={x:r.x,z:r.z,y:Math.max(r.y,-1.5)+a.h*.2,d:30+a.h*1.6,pit:Ji-.1,yaw:this.world.yaw}}isFinite(s.x+s.z+s.d+s.yaw)||(s.x=s.z=s.y=0,s.d=40,s.pit=1,s.yaw=0);let f=this.snap?1e3:t.why==="fall"?7:this.mode==="garage"?5:t.st==="run"?5.2:2.6;this.snap=0;for(let y of["x","z","y","d","pit"])s[y]=Je(s[y],u[y],y==="d"||y==="pit"?f*.62:f,n);s.yaw+=zn(u.yaw-s.yaw)*(1-Math.exp(-f*.6*n)),this.sh=Je(this.sh,0,6,n);let c=this.sh*.22,m=this.reduce?0:t.quake.k*.12,d=s.x+(c+m)*Math.sin(this.t*83),x=s.z+(c+m)*Math.sin(this.t*97+1),p=s.y+c*.6*Math.sin(this.t*71),g=Math.cos(s.pit)*s.d,v=this.cam;v.position.set(d-Math.sin(s.yaw)*g,p+Math.sin(s.pit)*s.d,x+Math.cos(s.yaw)*g),v.up.set(0,1,0),v.lookAt(d,p,x),v.fov=ha,v.near=Math.max(.5,s.d*.25),v.far=s.d+130;let M=this.off*this.h;v.setViewOffset(this.w,this.h,0,M,this.w,this.h),this.focus=s.d,this.fx_=[s.x,s.z]}record(t){let e=t.p;this.rec.push({t:t.rt,p:{...e},L:{...t.L},air:t.air,boost:t.boost,st:"run",nb:t.nbs.map(n=>({...n.L})),fer:t.fer&&{...t.fer},slot:[t.slot.x,t.slot.z],q:{...t.quake},tw:t.tw&&{...t.tw},near:t.where().d}),this.rec.length>2400&&this.rec.shift()}play(t,e=1){let n=this.rec,s=n.length;if(s<50)return 0;let r=(u,f,c=0,m=s)=>{let d=-1,x=c;u=Math.min(u,m-c-1);for(let p=c;p+u<m;p+=3){let g=0;for(let v=p;v<p+u;v+=4)g+=f(n[v],v);g>d&&(d=g,x=p)}return[x,x+u,d]},a=r(66,u=>u.p.sp*(.25+Math.min(1.2,u.p.slip)*2)+(u.air?6:0)),o=r(54,u=>Math.hypot(u.L.x,u.L.z)*6+u.p.sp*.1),l=[Math.max(0,s-118),s-1,1],h=[{k:"wheel",a:a[0],b:a[1],v:.42}];return t.K.h>2&&h.push({k:"window",a:o[0],b:o[1],v:.42}),h.push({k:"crane",a:l[0],b:l[1],v:.78,hold:1.25}),this.keep={st:t.st,ls:{...t.L},slot:{...t.slot}},this.rp={T:h,i:0,f:h[0].a,cut:1,side:n[a[0]].p.vs>0?1:-1,o:0},this.fx.L=[],this.mode="replay",h.reduce((u,f)=>u+(f.b-f.a)/60/f.v+(f.hold||0),0)}roll(t,e){let n=this.rp;if(!n)return!1;let s=n.T[n.i],r=s.v;if(n.o+=e,n.cut=Math.max(0,n.cut-e*6),n.f<s.b)n.f=Math.min(s.b,n.f+e*60*r);else if(n.h=(n.h||0)+e,n.h>=(s.hold||0)){if(n.h=0,n.i++,n.o=0,n.i>=n.T.length)return!1;n.f=n.T[n.i].a,n.cut=1,this.fx.L=[],this.skid.last={}}let a=Math.floor(n.f),o=this.rec[a],l=this.rec[Math.min(this.rec.length-1,a+1)],h=n.f-a;for(let u in o.p){let f=o.p[u],c=l.p[u];t.p[u]=typeof f=="number"?u==="h"?f+zn(c-f)*h:te(f,c,h):f}for(let u in o.L)t.L[u]=te(o.L[u],l.L[u],h);if(t.air=o.air,t.boost=o.boost,t.st=n.f>=s.b&&s.hold?"done":"run",t.nbs.forEach((u,f)=>{for(let c in o.nb[f])u.L[c]=te(o.nb[f][c],l.nb[f][c],h)}),o.fer){for(let u in o.fer)t.fer[u]=te(o.fer[u],l.fer[u],h);t.slot.x=o.slot[0],t.slot.z=o.slot[1]}return Object.assign(t.quake,o.q),t.tw&&Object.assign(t.tw,o.tw),this.rdt=n.f<s.b?e*r:e*.35,!0}stop(t){if(this.keep){let e=this.rec[this.rec.length-1];Object.assign(t.p,e.p),t.st=this.keep.st,Object.assign(t.L,this.keep.ls),Object.assign(t.slot,this.keep.slot),this.keep=null}this.rp=null,this.mode="play",this.snap=1,this.done=this.t}cut(t,e,n){let s=this.rp,r=s.T[s.i],a=t.p,o=t.K,l=this.cam,h=Tt((s.f-r.a)/Math.max(1,r.b-r.a),0,1),u=Math.sin(a.h),f=Math.cos(a.h),c=Math.hypot(a.vx,a.vz)||1,m=a.sp>.6?Math.atan2(a.vx,-a.vz):a.h;this.ca=s.o<.05||this.ca===void 0?m:this.ca+zn(m-this.ca)*(1-Math.exp(-3*e));let d=this.ca,x=Math.sin(d),p=-Math.cos(d),g=Math.cos(d),v=Math.sin(d),M,y,S=34;l.clearViewOffset();let b=this.w/this.h,_=Tt(.62/b,.8,1.5);this.sh=Je(this.sh,0,6,n);let w=(this.sh*.1+a.sp*.0016)*(this.reduce?.2:1),I=C=>Math.sin(this.t*C)*w;if(r.k==="wheel"){let C=(o.l*.75+7.4)*_,L=s.side,P=te(1.1,.35,h);M=[a.x+(g*L*.82+x*P*.62)*C,a.y+.42+h*.25,a.z+(v*L*.82+p*P*.62)*C],y=[a.x,a.y+Math.min(2.6,o.h*.42)+.15,a.z],S=44}else if(r.k==="window"){let C=this.hero,L=t.bk==="tower",P=L?5.2:Math.min(o.h*.72,o.h-.8),N=s.side,O=(L?2.3:o.w/2+2)+(1-h)*.5,B=C.pt(N*O,P+.28,te(-.8,.6,h)),k=C.pt(N*o.w*.45,P-.05,te(-.3,.25,h));M=[B.x,B.y,B.z],y=[k.x,k.y,k.z],S=40}else{let C=this.rec[this.rec.length-1].p,L=this.world.yaw+.9-h*1.1-(s.h||0)*.1,P=te(19,9.5,On(h))*(.55+o.h*.055+o.l*.045)*_,N=te(12,1.3,On(h*1.1));M=[C.x+Math.sin(L)*-P,C.y+N,C.z+Math.cos(L)*P],y=[te(a.x,C.x,.3),a.y+o.h*te(.25,.42,h),te(a.z,C.z,.3)],S=46}let R=t.ground(M[0],M[2],M[1]+1);M[1]=Math.max(M[1],(R>-5?R:-5)+.3),l.position.set(M[0]+I(83),M[1]+I(71),M[2]+I(97)),l.up.set(0,1,0),l.lookAt(y[0],y[1],y[2]),l.fov=S,l.near=.12,l.far=170,this.focus=l.position.distanceTo(new Ce(...y)),this.fx_=[a.x,a.z],this.c.x=a.x,this.c.z=a.z}portrait(t){let e=t.p,n=t.K,s=this.cam,r=this.w/this.h,a=r<1?58:40,o=Math.tan(a*Math.PI/360)*Math.min(1,r),l=Math.max(n.h*.68,n.l*.82,n.w)/o+n.w*.6,h=e.y+n.h*.49,u=d=>t.nbs.every(x=>{let p=x.x-e.x,g=x.z-e.z,v=-Math.sin(d),M=Math.cos(d),y=Tt(p*v+g*M,0,l);return y<n.l*.3||Math.hypot(p-v*y,g-M*y)>(x.K?Math.hypot(x.K.w,x.K.l)*.5:1.6)+.5}),f=[Math.PI-.52,Math.PI+.52,Math.PI-.15,-.3,.3].map(d=>e.h+d).find(u)??this.world.yaw-.3;s.clearViewOffset();let c=t.ground(e.x-Math.sin(f)*l,e.z+Math.cos(f)*l,e.y+1),m=Math.max(e.y+1.1+n.h*.3,(c>-5?c:-5)+.6);s.position.set(e.x-Math.sin(f)*l,m,e.z+Math.cos(f)*l),s.up.set(0,1,0),s.lookAt(e.x,h,e.z),s.fov=a,s.near=.3,s.far=180,this.focus=l,this.fx_=[e.x,e.z]}draw(t,e,n){let s=this.r,r=this.cam,a=this.world,o=this.L;r.aspect=this.w/this.h,r.updateProjectionMatrix(),r.updateMatrixWorld(),Yt.uCam.value.copy(r.position),s.info.reset();let l=this.rp||this.mode==="garage"||this.mode==="title",[h,u]=this.fx_;Yt.uFogR.value.set(h,u,l?26:22,l?44:33),this.fall.u.uO.value.set(h,l?r.position.y-6:0,u),this.scene.updateMatrixWorld(),this.fl*=Math.exp(-8*n),Yt.uFlash.value=Math.max(this.fl,this.bolt||0),a.sky.visible=l||a.lk==="moon"||a.sim.S.drop==="space";let f=[this.hero.mesh,this.hero.wh,...this.nb.filter(p=>p.root.visible).flatMap(p=>[p.mesh,p.wh]),this.mv.load,this.mv.plow,this.yuki,this.bould,this.folk,...Object.values(this.tiny)];a.fer&&f.push(a.fer);for(let p in a.ci||{})a.cars.length&&f.push(a.ci[p][0]);this.shade.draw(1,f,h,u,14);let c=(o.wet||a.lk==="snow")&&this.q>0?1:0;if(a.gu.uMir.value=c,c){let p=this.mir;p.matrixWorld.copy(r.matrixWorld),p.matrixWorldInverse.copy(r.matrixWorldInverse).multiply(this._sy||=new fe().makeScale(1,-1,1)),p.projectionMatrix.copy(r.projectionMatrix).premultiply(this._sx||=new fe().makeScale(-1,1,1)),p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),Yt.uCam.value.y*=-1;let g=[this.skid.m,this.decal.m,this.decal.m2,this.fall.m];for(let M of a.g.children)M.material!==a.mat&&M.material!==a.mat2&&g.push(M);let v=g.map(M=>M.visible);g.forEach(M=>M.visible=!1),s.setRenderTarget(this.refl),s.clear(),s.render(this.scene,p),g.forEach((M,y)=>M.visible=v[y]),Yt.uCam.value.y*=-1}this.scene.background=null,s.setClearColor(Yt.uFog.value,1);let m=this.post,d=m.u;d.time.value=this.t%100,d.bloom.value=o.bloom,d.exposure.value=o.exp,d.sat.value=Je(d.sat.value,t.st==="dead"?.4:o.sat,4,n),d.vig.value=this.rp?1.1:.75,d.ca.value=Je(d.ca.value,this.sh*.3+(this.rp?.1:0),10,n),d.blur.value=Je(d.blur.value,t.st==="run"&&!this.reduce&&!this.rp?Tt((t.p.sp-9)/10,0,.4):0,8,n);let x=this.q>0;d.dof.value.set(.5,.5,this.rp?.24:.26,x?this.rp?1:this.mode==="title"||this.mode==="garage"?.8:.34:0),d.edge.value.set(1,.3,.2,this.danger||0),d.flash.value.set(1,1,1,this.rp?this.rp.cut*.5:0),m.render(this.scene,r),s.setRenderTarget(null)}};var Hl=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(n=>this.buf[n]&&this.buf[n].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.35*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,n=this.cut.gain;n.cancelScheduledValues(e),n.setTargetAtTime(0,e,.02),n.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let n=(o=1,l)=>{let h=e.createGain();return h.gain.value=o,l&&h.connect(l),h};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=n(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=n(1,this.glue);this.duck=n(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=n(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=n(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,h,u,f]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let c=e.createConvolver();c.buffer=this.ir(l,h,u,f);let m=n(o==="bar"?.8:.95,this.glue);c.connect(m),this.rev[o]=c}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=n(.34),r=n(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,n,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let h=o.getChannelData(l),u=0,f=n*r.sampleRate|0;for(let c=f;c<a;c++){let m=(c-f)/(a-f),d=te(s,.12,m);u+=(Math.random()*2-1-u)*d,h[c]=u*Math.pow(1-m,e)}for(let c=0;c<9;c++){let m=f+((.002+Math.random()*.045)*r.sampleRate|0);h[m]+=(Math.random()<.5?-1:1)*(.7-c*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let n in this.bus)this.bus[n].gain.setTargetAtTime(this.vol[n]**2*{music:1.35,sfx:1.1,voice:1.25}[n],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let n=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(n,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),n=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<n;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<n;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let n=await this.fetchBuf(e);n.org=this.origin(n),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(n=>{n.org??=this.origin(n)})))}freeMusic(t){for(let[e,n]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of n.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let n=this.bags[t];(!n||!n.length)&&(n=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),n.length>1&&n[n.length-1]===this.lastPlay[t+"#"]&&n.unshift(n.pop()));let s=n.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:n=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:h=0,bus:u="sfx",gap:f=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let c=this.ctx,m=Math.max(c.currentTime,h);if(f&&m-(this.lastPlay[t]??-9)<f)return null;let d=this.pick(t);if(!d)return null;this.lastPlay[t]=m,this.log?.push([m,t]);let x=this.buf.sfx,p=c.createBufferSource();p.buffer=x,p.playbackRate.value=s*(1+(Math.random()*2-1)*r);let g=c.createGain();g.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let v=c.createStereoPanner();v.pan.value=Tt(n,-1,1),p.connect(g),g.connect(v),v.connect(this.bus[u]);for(let[M,y]of[["bar",a],["hall",o]])if(y){let S=c.createGain();S.gain.value=y,v.connect(S),S.connect(this.rev[M]),p.addEventListener("ended",()=>S.disconnect())}if(l){let M=c.createGain();M.gain.value=l,v.connect(M),M.connect(this.dly),p.addEventListener("ended",()=>M.disconnect())}return p.start(m,x.org+d[0],d[1]),p.onended=()=>{v.disconnect()},p}note(t,e,n={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...n,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,n=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let h=r.createBufferSource();h.buffer=this.buf.sfx,h.loop=!0,h.loopStart=this.buf.sfx.org+l[0],h.loopEnd=h.loopStart+l[1];let u=r.createGain();u.gain.value=0;let f=r.createStereoPanner();h.connect(u),u.connect(f),f.connect(this.bus.sfx);let c=r.createGain();c.gain.value=.12,f.connect(c),c.connect(this.rev.bar),h.start(0,h.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:h,g:u,p:f,x:c,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(n,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},n=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(s=>n.add(s));for(let s in this.buf)n.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let n=this.bags["v"+t];return n?.length||(n=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[n[n.length-1]][1]}say(t,{prio:e=1,chance:n=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0}={}){if(!this.ready||Math.random()>n)return!1;let h=this.meta.voice[t];if(!h||!this.buf["voice"+(h[0][3]||"")])return!1;let u=this.ctx,f=u.currentTime+l;if(this.vcur&&this.vcur.end>f&&this.vcur.prio>=e||f-(this.lastPlay["v"+t]??-99)<s)return!1;let c=this.bags["v"+t];c?.length||(c=this.bags["v"+t]=h.map((y,S)=>S).sort(()=>Math.random()-.5));let m=h[c.pop()];this.lastPlay["v"+t]=f,this.vcur&&this.vcur.end>f&&this.vcur.g.gain.setTargetAtTime(0,f,.03);let d=u.createBufferSource(),x=this.buf["voice"+(m[3]||"")];d.buffer=x,d.playbackRate.value=o;let p=u.createGain(),g=u.createStereoPanner();g.pan.value=r,d.connect(p),p.connect(g),g.connect(this.bus.voice);let v=u.createGain();v.gain.value=a||.07,g.connect(v),v.connect(a?this.rev.hall:this.rev.bar),d.start(f,x.org+m[0],m[1]),d.onended=()=>{g.disconnect(),v.disconnect()};let M=m[1]/o;return this.vcur={end:f+M,prio:e,g:p},this.duckBy(.62,M,f),this.log?.push([f,"v:"+t]),this.onSay?.(m[2],M+l),!0}duckBy(t,e,n=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(n),s.setTargetAtTime(t,n,.03),s.setTargetAtTime(1,n+e,.18)}startPart(t,e,n={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,l=[];for(let h of s.files){let u=this.buf[h];if(!u)continue;let f=h.split("_").pop(),c=this.ctx.createBufferSource(),m=this.ctx.createGain();c.buffer=u,c.loop=n.loop!==!1,c.loopStart=u.org+r.t,c.loopEnd=c.loopStart+o,m.gain.setValueAtTime(0,Math.max(0,e-.004)),m.gain.linearRampToValueAtTime(1,e+(n.fade??.004)),c.connect(m),m.connect(this.stem[f]||this.stem.full);let d=n.offset||0;c.start(e,c.loopStart+d),l.push([c,m]),this.live.add(l[l.length-1]);let x=l[l.length-1];c.addEventListener("ended",()=>{this.live.delete(x),m.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(n.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[n,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),n.stop(t+e+.02);this.cur=null}}playSong(t,e="A",n={}){if(!this.running)return;let s=this.ctx,r=n.at||s.currentTime+(n.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,n.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,n),this.state=t,n.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(n.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,n]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(n,t);this.inPinch=!1}nextBar(t=0,e=1){let n=this.ctx,s=this.cur;if(!s)return n.currentTime+t;let r=s.bar*e,a=n.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,n=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-n.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:n=0,pinch:s=!1,teeter:r=!1,open:a=1}={}){if(!this.ready||!this.cur)return;let o=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let l=Tt(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*n,o,.1),this.stem.bass.gain.setTargetAtTime(1,o,.2),this.stem.other.gain.setTargetAtTime(te(.66,1,Math.max(l,n*.5)),o,.25),this.olp.frequency.setTargetAtTime(te(1700,19e3,Math.pow(Math.max(l,n*.45),1.4)),o,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,o,.15)}this.lp.frequency.setTargetAtTime(r?420:3200*Math.pow(6.25,a),o,.12),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,o,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,o,.15),s?this.startPinch():this.pin&&(this.pin.stop(o+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],n=this.ctx.createBufferSource();n.buffer=this.buf.sfx,n.loop=!0,n.loopStart=this.buf.sfx.org+t[0],n.loopEnd=n.loopStart+t[1],n.playbackRate.value=e.bpm/150,n.connect(this.stem.pinch),n.start(this.nextBar(0,.25),n.loopStart),this.pin?.stop?.(),this.pin=n}tapeStop(t=.55){let e=this.cur,n=this.ctx.currentTime;this.pin&&(this.pin.stop(n),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(n+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(n),this.cut.gain.setTargetAtTime(1,n,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(n),s.playbackRate.setValueAtTime(1,n),s.playbackRate.exponentialRampToValueAtTime(.08,n+t),r.gain.cancelScheduledValues(n),r.gain.setValueAtTime(1,n+t*.5),r.gain.linearRampToValueAtTime(0,n+t),s.stop(n+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(n),this.lp.frequency.setValueAtTime(12e3,n),this.lp.frequency.exponentialRampToValueAtTime(500,n+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var Lh="biru-1",ud={st:{},tries:0,parks:0,one:0,perf:0,din:0,drift:0,dmax:0,near:0,clean:0,maxCost:0,cost:0,dead:{},air:0,yuki:0,cars:0,by:{},best:0,bestB:{},vmax:0,time:0,daily:{},ach:{},seenB:{biru:1},seenA:{0:1},tut:{},last:0,bk:"biru",set:{music:80,sfx:90,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,replay:!0,q:"auto"}},dt=(()=>{let i={};try{i=JSON.parse(localStorage.getItem(Lh))||{}}catch{}return{...structuredClone(ud),...i,set:{...ud.set,...i.set||{}}}})(),jn=()=>{try{localStorage.setItem(Lh,JSON.stringify(dt))}catch{}},fd=()=>{try{localStorage.removeItem(Lh)}catch{}location.reload()};var dd=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null,pd=/^[ァ-ヶー]+$/,Rv=/^[ぁ-ん]+$/,Cv=/[一-龠々]$/,Iv=/^[0-9０-９一二三四五六七八九十百千万]+$/;function Dh(i){if(!dd)return[i];let t=[];for(let{segment:e}of dd.segment(i)){let n=t[t.length-1];n!==void 0&&(/^[、。！？」』）…・-]/.test(e)||/[「『（・-]$/.test(n)||Rv.test(e)||/^出し/.test(e)&&/み$/.test(n)||pd.test(e)&&/[ァ-ヶー]$/.test(n)||/^[一-龠々]/.test(e)&&(e.length===1||Iv.test(n)||/(^|[^一-龠々])[一-龠々]$/.test(n))&&Cv.test(n)||pd.test(e)&&/[一-龠々]$/.test(n)&&e.length<=2)?t[t.length-1]+=e:t.push(e)}return t}var cr=(i,t)=>{i.textContent="";for(let e of Dh(t)){let n=document.createElement("span");n.style.display="inline-block",n.textContent=e,i.append(n)}};var at=(i,t=document)=>t.querySelector(i),hr=(i,t=document)=>t.querySelectorAll(i),md=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},_e=i=>Math.round(i).toLocaleString("en-US"),Pv=(i,t,e)=>{try{return i.animate(t,e)}catch{return null}},xd='<svg viewBox="0 0 24 24"><path d="M12 1.6l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.7l-6.4 3.6L7 14.1l-5.3-5 7.2-.9z"/></svg>',Lv='<svg viewBox="0 0 24 24"><path d="M6 10V7a6 6 0 0112 0v3h1.500v12h-15V10zm3 0h6V7a3 3 0 00-6 0z"/></svg>',gd=i=>`<span class="st3">${[0,1,2].map(t=>`<i class="${t<i?"on":""}">${xd}</i>`).join("")}</span>`,Qn=i=>i*11,Gl=i=>Dh(i).map(t=>`<span>${t}</span>`).join(""),Vl=class{constructor(t){this.cb=t,this.last={};for(let e of hr("[data-act]"))this.wire(e);this.pool=Array.from({length:10},()=>{let e=md('<div class="pp"><b></b><i></i></div>');return at("#pops").append(e),e}),this.pi=0;for(let e of hr(".sic"))e.innerHTML=xd}wire(t){let e=0,n=0;t.addEventListener("pointerdown",s=>{s.stopPropagation(),n=s.clientX,e=s.clientY,t.classList.add("dn"),this.cb.down(t)}),t.addEventListener("pointerup",s=>{s.stopPropagation(),t.classList.contains("dn")&&(t.classList.remove("dn"),Math.hypot(s.clientX-n,s.clientY-e)<16&&this.cb.act(t.dataset.act,t))});for(let s of["pointerleave","pointercancel"])t.addEventListener(s,()=>t.classList.remove("dn"))}fill(t,e){t.innerHTML=e;for(let n of hr("[data-act]",t))this.wire(n)}screen(t){document.body.dataset.scr=t;for(let e of hr(".scr"))e.classList.toggle("on",e.id==="s-"+t)}set(t,e,n){this.last[t]!==e&&(this.last[t]=e,n(e))}begin(t,e){this.last={},at("#h-no").textContent=e?"\u672C\u65E5":`${(t.i/6|0)+1}-${t.i%6+1}`,at("#h-n").textContent=t.S.n,at("#h-par").textContent=`\u76EE\u5B89 ${t.S.par}`,at("#bill").classList.remove("on","hit"),at("#dr").classList.remove("on"),at("#sens").classList.remove("on"),this.board(e?"\u672C\u65E5\u306E\u99D0\u8ECA":`${t.A.n}\u3000${(t.i/6|0)+1}-${t.i%6+1}`,t.S.n,e?e.rule:t.S.s)}board(t,e,n){let s=at("#board");at("small",s).textContent=t,cr(at("b",s),e),at("p",s).textContent=n,s.classList.remove("on"),s.offsetWidth,s.classList.add("on")}tick(t){this.set("op",t.ops,r=>{at("#h-op").textContent=r,at("#ops").dataset.o=r>t.S.par?1:0}),this.set("sh",t.shots,r=>{at("#shots").innerHTML=Array.from({length:or},(a,o)=>`<i class="${o<r?"us":""}"></i>`).join("")}),this.set("co",t.cost,r=>{let a=at("#bill");a.classList.toggle("on",r>0),at("b",a).textContent=pi(r),r&&(a.classList.remove("hit"),a.offsetWidth,a.classList.add("hit"),a.dataset.l=r>5e4?2:r>1e4?1:0)});let e=t.dNow>.14||t.lastD&&t.rt-t.lastD<.5&&t.driftP>.6;this.set("dr",e?1:0,r=>at("#dr").classList.toggle("on",!!r)),e&&(this.set("dv",Math.round(Qn(t.driftP)),r=>at("#dr b").textContent=r),this.set("da",Math.round(t.p.slip*57.3/3)*3,r=>at("#dr i").style.transform=`rotate(${r}deg)`));let n=t.where(),s=t.st==="run"&&n.d<4.5;if(this.set("sn",s?1:0,r=>at("#sens").classList.toggle("on",!!r)),s){let r=Math.abs(n.a)*57.3;this.set("sd",Qn(n.d).toFixed(n.d<1?1:0),a=>at("#s-d").textContent=a),this.set("sa",r.toFixed(0),a=>at("#s-a").textContent=a),at("#s-dot").style.transform=`translate(${Tt(n.u/2,-1,1)*21}px,${Tt(-n.v/2,-1,1)*21}px) rotate(${(n.a*57.3).toFixed(0)}deg)`,this.set("so",t.fits()?1:0,a=>at("#sens").dataset.o=a)}}goal(t,e){let n=t.slot,s=innerWidth,r=innerHeight,a=t.st==="aim"||t.st==="run",[o,l,h]=e.px(n.x,n.y,n.z),u=a&&(!h||o<12||o>s-12||l<96||l>r-20);if(this.set("go",u?1:0,v=>at("#goal").classList.toggle("on",!!v)),!u)return;let f=s/2,c=r*.5,m=Math.atan2(n.x-e.c.x,-(n.z-e.c.z))-e.c.yaw,d=Math.sin(m),x=-Math.cos(m),p=Math.min((s/2-40)/Math.abs(d||.001),(x<0?c-150:r*.5-150)/Math.abs(x||.001)),g=at("#goal");g.style.transform=`translate3d(${f+d*p}px,${c+x*p}px,0)`,g.firstElementChild.style.transform=`rotate(${m}rad)`,this.set("gd",Math.round(Qn(t.where().d)/5)*5,v=>g.lastElementChild.textContent=v+"m")}pop(t,e,n,s,r,a=900){let o=this.pool[this.pi=(this.pi+1)%this.pool.length];o.className="pp "+n,o.children[0].textContent=t,o.children[1].textContent=e||"";let l=Math.min(innerWidth/2,o.offsetWidth/2+8),h=Tt(s,l,innerWidth-l),u=Tt(r,150,innerHeight-110);o.style.left=h+"px",o.style.top=u+"px",o.an?.cancel(),o.an=Pv(o,[{opacity:0,transform:"translate(-50%,-20%) scale(1.5)"},{opacity:1,transform:"translate(-50%,-60%) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,-90%) scale(1)",offset:.72},{opacity:0,transform:"translate(-50%,-140%) scale(.96)"}],{duration:a,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"})}cap(t,e){let n=at("#cap");n.textContent=t,n.style.setProperty("--d",Math.max(1.1,e+.35)+"s"),n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}toast(t,e){let n=md(`<div class="to"><small>${t}</small><b>${e}</b></div>`);at("#toasts").append(n),setTimeout(()=>n.remove(),3200)}hint(t,e=""){let n=at("#hint");t?this.set("hint",t+e,()=>{cr(at("p",n),t),n.dataset.k=e}):this.last.hint=null,n.classList.toggle("on",!!t)}title(){let t=Pi(dt),e=Qs(t),n=Ii[e+1]?.[0],s=Ii[e][0];at("#t-rank").textContent=Ii[e][1],at("#t-star").textContent=t,at("#t-bar").style.transform=`scaleX(${n?Tt((t-s)/(n-s),0,1):1})`,at("#t-next").textContent=n?`\u3042\u3068${n-t}\u3067\u300C${Ii[e+1][1]}\u300D`:"\u3053\u308C\u3088\u308A\u4E0A\u306F\u3001\u306A\u3044";let r=dt.last;at("#t-go").textContent=`${(r/6|0)+1}-${r%6+1}\u3000${Jn[r].n}`,at("#t-b").textContent=Ae[dt.bk].n;let a=tr();at("#t-d").textContent=dt.daily[a.key]?`${_e(dt.daily[a.key])}\u70B9`:Ae[a.b].n+"\u3067",at("#t-s").textContent=`${Object.values(dt.st).filter(o=>o.s).length} / 36`,at("#s-title [data-act=garage]").classList.toggle("new",Kn.some(o=>_s(dt,o)&&!dt.seenB[o])),at("#s-title [data-act=stages]").classList.toggle("new",Mn.some((o,l)=>Cn(dt,l)&&!dt.seenA[l])),at("#s-title [data-act=daily]").classList.toggle("new",!dt.daily[a.key])}stages(t){this.ar=t,at("#a-tabs").querySelectorAll("button").forEach((s,r)=>{s.classList.toggle("on",r===t),s.classList.toggle("lk",!Cn(dt,r)),s.classList.toggle("new",Cn(dt,r)&&!dt.seenA[r])});let e=Mn[t],n=Cn(dt,t);n&&(dt.seenA[t]=1),at("#a-n").textContent=e.n,at("#a-d").textContent=n?e.d:`\u300C${Mn[t-1].n}\u300D\u3092 \u3042\u3068${4-Eh(dt,t-1)}\u304B\u6240 \u505C\u3081\u308B\u3068\u3001\u958B\u304D\u307E\u3059`,at("#s-stages").dataset.a=e.k,this.fill(at("#lot"),Jn.slice(t*6,t*6+6).map((s,r)=>{let a=t*6+r,o=dt.st[a];return`<button class="bay ${o?.s?"dn1":""} ${n?"":"lk"} ${a===dt.last&&n?"now":""}" data-act="${n?"go":"locked"}" data-i="${a}" data-snd="${n?"go":"no"}"><em>${r+1}</em>${n?`<b>${Gl(s.n)}</b><small>${o?.b?_e(o.b)+"\u70B9":Gl(s.s)}</small>${gd(o?.s||0)}`:`<span class="lkk">${Lv}</span>`}</button>`}).join(""))}garage(t){let e=Ae[t],n=_s(dt,t),s=Kn.indexOf(t);n&&(dt.seenB[t]=1),at("#g-i").textContent=`${s+1} / ${Kn.length}`,at("#g-n").textContent=e.n,cr(at("#g-d"),e.d);let r=(l,h,u)=>`<div><span>${l}</span><p><i style="width:${Math.round(Tt(h,.05,1)*100)}%"></i></p><em>${u}</em></div>`,a=e.sway>.9?5:e.sway>.7?4:e.sway>.5?3:e.sway>.2?2:1;at("#g-sp").innerHTML=r("\u9AD8\u3055",e.h/14.5,`${Math.round(e.h*11)}m`)+r("\u66F2\u304C\u308A",e.turn/3.2,e.turn.toFixed(1))+r("\u3075\u3093\u3070\u308A",e.grip/1.25,e.grip.toFixed(2))+r("\u3086\u308C",e.sway,["","\u307B\u307C\u306A\u3057","\u5C0F","\u4E2D","\u5927","\u6FC0\u3057\u3044"][a])+r("\u5F97\u70B9",e.mul/1.9,`${e.mul}\u500D`),at("#g-st").textContent=dt.by[t]?`\u99D0\u8ECA ${_e(dt.by[t])}\u56DE\u3000\u6700\u9AD8 ${_e(dt.bestB[t]||0)}\u70B9`:n?"\u307E\u3060\u3001\u505C\u3081\u3066\u3044\u306A\u3044":"";let o=at("#g-pick");o.textContent=n?dt.bk===t?"\u3053\u308C\u306B\u4E57\u3063\u3066\u3044\u308B":"\u3053\u306E\u30D3\u30EB\u306B\u3059\u308B":`\u3042\u3068 \u661F${e.st-Pi(dt)}\u3064`,o.classList.toggle("off",!n),at("#s-garage").classList.toggle("lk",!n)}daily(){let t=tr(),e=Jn[t.stage];at("#d-body").innerHTML=`<small>${+t.key.slice(5,7)}\u6708${+t.key.slice(8)}\u65E5</small><h2>\u672C\u65E5\u306E\u99D0\u8ECA</h2><p class="ru">${t.rule}</p><dl><dt>\u5834\u6240</dt><dd>${Gl(Mn[t.stage/6|0].n+"\u300C"+e.n+"\u300D")}</dd><dt>\u30D3\u30EB</dt><dd>${Ae[t.b].n}</dd><dt>\u4ECA\u65E5\u306E\u6700\u9AD8</dt><dd>${dt.daily[t.key]?_e(dt.daily[t.key])+"\u70B9":"\u307E\u3060\u505C\u3081\u3066\u3044\u306A\u3044"}</dd></dl><p class="nt">${Gl("\u4ECA\u65E5\u306F\u3001\u5168\u54E1\u304A\u306A\u3058\u6761\u4EF6\u3002\u4F55\u5EA6\u3067\u3082\u3001\u505C\u3081\u3089\u308C\u307E\u3059\u3002")}</p>`}records(t="top"){for(let r of hr("#r-tabs button"))r.classList.toggle("on",r.dataset.tab===t);let e=at("#r-body");e.scrollTop=0;let n=(r,a,o)=>`<div class="ac ${r?"ok":""}"><i>P</i><p><b>${a}</b><small>${o}</small></p></div>`,s=Pi(dt);if(t==="top"){let r=Object.entries(dt.st).filter(a=>a[1].b).sort((a,o)=>o[1].b-a[1].b).slice(0,12);e.innerHTML=`<div class="sum"><small>\u5408\u8A08\u5F97\u70B9</small><b>${_e(Object.values(dt.st).reduce((a,o)=>a+(o.b||0),0))}</b>\u70B9</div>`+(r.length?r.map(([a,o],l)=>`<div class="rk"><u>${l+1}</u><p><b>${Jn[a].n}</b><small>${(a/6|0)+1}-${a%6+1}\u3000${Ae[o.k]?.n||""}</small></p><em>${_e(o.b)}</em></div>`).join(""):'<p class="em">\u307E\u3060\u30011\u68DF\u3082\u505C\u3081\u3066\u3044\u307E\u305B\u3093\u3002</p>')}if(t==="rank"){let r=Qs(s);e.innerHTML=Ii.map((a,o)=>n(o<=r,o<=r+1?a[1]:"\uFF1F\uFF1F\uFF1F",`\u661F ${a[0]}`)).reverse().join("")}t==="ach"&&(e.innerHTML=wl.map(([r,a,o])=>n(dt.ach[r],a,o)).join("")),t==="log"&&(e.innerHTML=`<div class="tb">${[["\u96C6\u3081\u305F\u661F",`${s} / 108`],["\u767A\u8ECA\u3057\u305F\u56DE\u6570",_e(dt.tries)+"\u56DE"],["\u505C\u3081\u305F\u30D3\u30EB",_e(dt.parks)+"\u68DF"],["\u5B8C\u74A7\u306A\u99D0\u8ECA",_e(dt.perf)+"\u56DE"],["1\u56DE\u306E\u6700\u9AD8",_e(dt.best)+"\u70B9"],["\u3059\u3079\u3063\u305F\u8DDD\u96E2",_e(Qn(dt.drift))+"m"],["\u6700\u9AD8\u901F\u5EA6",Math.round(Qn(dt.vmax)*3.6/4)+"km/h"],["\u30AE\u30EA\u30AE\u30EA\u304B\u308F\u3057\u305F",_e(dt.near)+"\u56DE"],["\u306F\u3058\u3044\u305F\u8ECA",_e(dt.cars)+"\u53F0"],["\u4FEE\u7406\u8CBB\u306E\u5408\u8A08",pi(dt.cost)],["1\u56DE\u306E\u6700\u9AD8\u4FEE\u7406\u8CBB",pi(dt.maxCost)],["\u5012\u3057\u305F",_e(dt.dead.topple||0)+"\u68DF"],["\u843D\u3068\u3057\u305F",_e(dt.dead.fall||0)+"\u68DF"],["\u30EC\u30C3\u30AB\u30FC",_e(dt.dead.tow||0)+"\u56DE"]].map(([r,a])=>`<p><span>${r}</span><b>${a}</b></p>`).join("")}</div>`)}settings(){let t=dt.set;for(let e of["music","sfx","voice"])at("#v-"+e).value=t[e];for(let e of["reduce","haptic","replay"])at("#o-"+e).classList.toggle("on",t[e]);for(let e of hr("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}count(t,e,n){let s=0,r=a=>{s||=a;let o=Tt((a-s)/n,0,1);t.textContent=_e(e*(1-(1-o)**3)),o<1&&document.body.dataset.scr==="result"?requestAnimationFrame(r):t.textContent=_e(e)};requestAnimationFrame(r)}result(t){let e=at("#tick");e.classList.toggle("bad",!t.ok),at("#k-no").textContent=t.daily?"\u672C\u65E5\u306E\u99D0\u8ECA":`${Mn[t.i/6|0].n} ${(t.i/6|0)+1}-${t.i%6+1}`,cr(at("#k-n"),Jn[t.i].n),at("#k-b").textContent=Ae[t.k].n,at("#k-date").textContent=t.date;let n=at("#k-list");if(t.ok){let r=t.r,a=(o,l,h,u="")=>`<p class="${u}"><span>${o}<small>${l}</small></span><b>${h}</b></p>`;n.innerHTML=[a("\u4E2D\u592E\u304B\u3089\u306E\u8DDD\u96E2",`${Qn(r.d).toFixed(1)}m`,_e(r.pos)),a("\u89D2\u5EA6",`\u305A\u308C ${r.a.toFixed(1)}\u5EA6`,_e(r.ang)),r.drift?a(r.in?"\u30C9\u30EA\u30D5\u30C8\u99D0\u8ECA":"\u30C9\u30EA\u30D5\u30C8",`${Math.round(Qn(r.dp))}m`,"+"+_e(r.drift)):"",r.op?a("\u64CD\u4F5C\u56DE\u6570",`${r.ops}\u56DE\uFF08\u76EE\u5B89 ${Jn[t.i].par}\uFF09`,"+"+_e(r.op)):"",r.near?a("\u30AE\u30EA\u30AE\u30EA","\u3068\u306A\u308A\u306E\u30D3\u30EB","+"+_e(r.near)):"",r.bon?a("\u5B8C\u74A7","","+"+_e(r.bon),"gd"):"",r.fee?a("\u4FEE\u7406\u8CBB",pi(r.cost),"\u2212"+_e(r.fee),"ng"):"",r.mul!==1?a("\u30D3\u30EB\u306E\u500D\u7387",Ae[t.k].n,`\xD7${r.mul}`):""].filter(Boolean).map((o,l)=>o.replace("<p",`<p style="--i:${l}"`)).join(""),at("#k-st").innerHTML=gd(r.stars),this.count(at("#k-score"),r.score,900),at("#k-stamp").innerHTML=`<b>${Th[r.stars][1]}</b>`,at("#k-best").textContent=t.rec?"\u65B0\u8A18\u9332":`\u6700\u9AD8 ${_e(t.best)}\u70B9`,at("#k-best").classList.toggle("rec",!!t.rec)}else{let r=Wf[t.why];at("#k-why").textContent=r[0],cr(at("#k-wd"),r[1]),n.innerHTML=`<p style="--i:0"><span>\u8D70\u3063\u305F\u6642\u9593</span><b>${t.t.toFixed(1)}\u79D2</b></p><p style="--i:1"><span>\u4FEE\u7406\u8CBB</span><b>${pi(t.cost)}</b></p><p style="--i:2"><span>\u308F\u304F\u307E\u3067</span><b>${t.d>90?"\u570F\u5916":`\u3042\u3068 ${Math.round(Qn(t.d))}m`}</b></p>`}at("#s-result").dataset.ok=t.ok?1:0;let s=at("#s-result [data-act=next]");s.hidden=!t.ok||!!t.daily||t.i>=35||!Cn(dt,(t.i+1)/6|0),at("#s-result [data-act=share]").hidden=!t.ok,at("#s-result [data-act=again]").hidden=!t.ok||!t.tape,at("#s-result").classList.toggle("mainnext",!s.hidden),e.classList.remove("in"),e.offsetWidth,e.classList.add("in")}news(t){let e=at("#prom"),n=t[0];at("small",e).textContent=n[0],at("b",e).textContent=n[1],at("p",e).textContent=n[2]||"",e.classList.add("on")}};async function vd(i,t){let s=document.createElement("canvas");s.width=1080,s.height=1620;let r=s.getContext("2d"),a=(h,u,f,c,m,d="left",x,p="ZenB")=>{r.font=`${c}px ${p}`,r.textAlign=d,r.fillStyle=m,r.fillText(h,u,f,x)};if(r.fillStyle="#0067c0",r.fillRect(0,0,1080,1620),t){let c=t.width/t.height,m=t.width,d=t.height,x=0,p=0;c>1?(m=d*1,x=(t.width-m)/2):(d=m/1,p=Tt(t.height*.5-d/2,0,t.height-d)),r.drawImage(t,x,p,m,d,0,0,1080,1080)}r.fillStyle="rgba(0,0,0,.92)",r.fillRect(0,0,1080,60),r.fillRect(0,1020,1080,60);let o=(h,u,f,c,m,d)=>{r.fillStyle=d,r.beginPath(),r.roundRect?r.roundRect(h,u,f,c,m):r.rect(h,u,f,c),r.fill()};r.save(),r.translate(0,180);for(let h=0;h<28;h++)r.fillStyle=h%2?"#14161a":"#ffc21c",r.beginPath(),r.moveTo(h*44-30,928),r.lineTo(h*44+14,928),r.lineTo(h*44-14,960),r.lineTo(h*44-58,960),r.fill();o(40,984,1e3,420,22,"#fbf7ea"),r.fillStyle="#0067c0";for(let h=1004;h<1396;h+=28)r.beginPath(),r.arc(40,h,8,0,7),r.arc(1040,h,8,0,7),r.fill();o(76,1016,92,92,16,"#0067c0"),a("P",122,1090,82,"#fff","center",90,"Dela"),a("\u30D3\u30EB\u99D0\u8ECA\u5834",192,1058,50,"#14161a","left",420,"Dela"),a(`${Jn[i.i].n}\u3000${Ae[i.k].n}`,192,1106,34,"#4a4f57","left",560),a(_e(i.r.score),76,1268,146,"#14161a","left",600,"Dela"),a("\u70B9",92+Math.min(600,(r.font="146px Dela",r.measureText(_e(i.r.score)).width)),1264,50,"#14161a"),a(`\u4E2D\u592E\u304B\u3089 ${Qn(i.r.d).toFixed(1)}m\u3000\u305A\u308C ${i.r.a.toFixed(1)}\u5EA6\u3000\u64CD\u4F5C ${i.r.ops}\u56DE`,76,1328,34,"#4a4f57","left",640),a(`\u4FEE\u7406\u8CBB ${pi(i.cost)}\u3000${i.date.split(" ")[0]}`,76,1376,32,i.cost?"#c4231c":"#4a4f57","left",640);let l=(h,u,f,c)=>{r.save(),r.translate(h,u),r.scale(f,f),r.fillStyle=c?"#f5a800":"#ddd6c4",r.fill(new Path2D("M12 1.6l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.7l-6.4 3.6L7 14.1l-5.3-5 7.2-.9z")),r.restore()};for(let h=0;h<3;h++)l(760+h*84,1010,3.3,h<i.r.stars);return r.save(),r.translate(876,1250),r.rotate(-.16),r.strokeStyle="#d3261c",r.lineWidth=11,r.beginPath(),r.arc(0,0,118,0,7),r.stroke(),r.lineWidth=4,r.beginPath(),r.arc(0,0,102,0,7),r.stroke(),a(Th[i.r.stars][1],0,22,62,"#d3261c","center",188,"Dela"),r.restore(),r.restore(),s}var bs=new URLSearchParams(location.search),Md=bs.has("debug"),Jt=new Hl("./"),wt,Dt="gate",ht=null,_d=0,Ms=0,Li=null,Di=null;var xi=null,Zt=null,Nh=null,da="title",xa=0,Uh=1,pa=dt.bk,ji=3,dr="",Fh=0,gi=[],ql=0,bd=0,Xl=0,Dv=0,ua=0,Sd=0,je=i=>{if(dt.set.haptic)try{navigator.vibrate?.(i)}catch{}},Wt=(i,t)=>Jt.play(i,t),Ue=(i,t)=>Jt.say(i,t);Jt.onSay=(i,t)=>ne.cap(i,t);var ne=new Vl({act:(i,t)=>bn(i,t),down:i=>{Jt.init(),Wt(i.dataset.snd||"ui",{gain:.7}),je(8)}});dt.autoDay!==new Date().toDateString()&&(delete dt.autoK,delete dt.autoQ);var Nv,Uv=i=>{bs.has("q")||(Nv||=new ya({save:dt,persist:jn,post:wt.post,apply:(t,e)=>{wt.pr=t,wt.setQ(e?1:dt.set.q==="auto"?2:+dt.set.q,1)}})).set(i)};function Yl(){let i=dt.set;Jt.setVol({music:i.music/100,sfx:i.sfx/100,voice:i.voice/100}),wt.reduce=i.reduce,document.body.classList.toggle("reduce",i.reduce),bs.has("q")?wt.q!==+bs.get("q")&&wt.setQ(+bs.get("q"),1):Uv(i.q)}function Ss(i,t={}){if(!i||dr===i&&Jt.song===i&&Jt.cur||(dr=i,!Jt.ready))return;let e=()=>{if(dr!==i)return;let n=t.now||!Jt.cur?void 0:Jt.nextBar(.04,t.every??.5);Jt.playSong(i,"A",{delay:.04,xfade:.06,at:n,...t})};Jt.hasSong(i)?e():Jt.loadMusic(i).then(e).catch(()=>{})}async function Fv(i){for(let t of i)await Jt.loadMusic(t).catch(()=>{})}var Ov=()=>{let i=new Date().getHours();return i>=6&&i<16?"day":i>=16&&i<19?"dusk":"night"};function Zl(i,t=dt.bk){if(ht=new lr({stage:0,b:t,mod:{look:Ov()}}),ht.st="run",ht.p.x=0,ht.p.z=4,wt.start(ht,i),wt.ty=1+Ae[t].h*.1,wt.skid.clear(),Ms=0,Xl=0,i==="title")for(let e=0;e<40;e++)wd(1/30)}function wd(i){Xl+=i;let t=ht.p,e=ht.K,n=2.2+e.l*.35,s=5.6/n,r=Xl*s;t.x=Math.cos(r)*n,t.z=4+Math.sin(r)*n,t.vx=-Math.sin(r)*n*s,t.vz=Math.cos(r)*n*s,t.h=Math.atan2(t.vx,-t.vz)+.72,t.sp=5.6,t.slip=.72,t.vf=4.2,t.vs=-3.7,t.st=-.8;let a=.55*Math.min(1,e.sway*1.5);ht.L.x=Math.cos(r)*a+Math.sin(Xl*3.1)*.05,ht.L.z=Math.sin(r)*a,ht.L.tw=-.25,t.ax=-Math.cos(r)*12,t.az=-Math.sin(r)*12,ht.rt+=i,ht.place()}function ma(){Dt="title",Li=null,document.body.classList.remove("live"),ne.hint(null),ne.title(),ne.screen("title"),Jt.muffle(!1),Jt.stopLoops(),Ss("title",{now:1}),(wt.mode!=="title"||ht.bk!==dt.bk)&&Zl("title")}function ys(i,t=null){Jt.init(),navigator.wakeLock&&!Nh&&navigator.wakeLock.request("screen").then(r=>{Nh=r,r.addEventListener("release",()=>Nh=null)}).catch(()=>{});let e=!ht||Dt!=="result"&&Dt!=="play"&&Dt!=="pause"||ht.i!==i;Li=t;let n=t?t.b:dt.bk;ht=new lr({stage:i,b:n,seed:t?t.seed:1+Dv++%7,mod:t?t.mod:{}}),wt.start(ht,"play"),t||(dt.last=i),dt.tries++,Dt="play",Ms=0,xa=0,Uh=1,Zt=null,Di=null,xi=null,Fh=0,ql=0,bd=0,ji=2.5,wt.pull=null,ts(),ne.screen("play"),ne.begin(ht,t),document.body.classList.remove("tape"),document.body.classList.add("live");let s=i/6|0;Jt.muffle(!1),Ss(Mn[s].song,{now:1}),Jt.ready&&e&&(Jt.trim(["title",Mn[s].song,"replay","aria","result","record"]),Fv(["replay","aria","result"])),e?(Wt("chime",{gain:.7,hall:.3}),!t&&i%6===0&&i&&!dt.st[i]?.s?(Jt.bags.vn_area=[s-1],Ue("n_area",{delay:.5,prio:3})):i===24||i===26?Ue("pa_wind",{delay:.6}):i===18||i===19?Ue("pa_ice",{delay:.6}):i===30?Ue("pa_moon",{delay:.6}):Ue(Math.random()<.5?"pa_hello":"y_ready",{delay:.6})):Wt("open",{gain:.6}),pr(),jn()}var zv={0:["\u4E0B\u306B\u5F15\u3063\u3071\u3063\u3066\u3001\u306F\u306A\u3059","pull"],1:["\u5F15\u3063\u3071\u3063\u3066\u3001\u306F\u306A\u3059\u3002\u8D70\u3063\u3066\u3044\u308B\u9593\u306B \u30BF\u30C3\u30D7\u3067\u3001\u30D6\u30EC\u30FC\u30AD","pull"],2:["\u8D70\u308A\u3060\u3057\u305F\u3089\u3001\u5DE6\u53F3\u306B\u5F15\u3044\u3066 \u66F2\u304C\u308B","steer"],4:["\u4E0A\u306B\u5F15\u3063\u3071\u308B\u3068\u3001\u30D0\u30C3\u30AF\u3059\u308B","back"]};function pr(){if(Dt!=="play")return;let i=ht.i,t=zv[i];ht.st==="aim"&&t&&!Li&&!dt.st[i]?.s&&ht.shots<2?ne.hint(t[0],t[1]):ht.st==="aim"&&ht.shots>0?ne.hint(`\u3082\u3046\u4E00\u5EA6\u3001\u5F15\u3063\u3071\u308B\uFF08\u3042\u3068${or-ht.shots}\u56DE\uFF09`,""):ht.st==="run"&&i===1&&!dt.st[1]?.s&&ht.shots<2?ne.hint("\u3044\u307E\u3001\u30BF\u30C3\u30D7\u3067 \u30D6\u30EC\u30FC\u30AD","tap"):ht.st==="run"&&i===2&&!dt.st[2]?.s&&ht.shots<2?ne.hint("\u5DE6\u53F3\u306B\u5F15\u3044\u3066\u3001\u66F2\u304C\u308B","steer"):ne.hint(null)}var gr=at("#s-play"),Wl=at("#band"),Td=()=>Math.min(190,innerHeight*.23);function ts(){let i=wt.pull;if(Wl.classList.toggle("on",!!i),!i||!Zt)return;let[t,e]=wt.px(ht.p.x,ht.p.y+.4,ht.p.z),n=Zt.x-Zt.x0,s=Zt.y-Zt.y0,r=Math.hypot(n,s);Wl.style.transform=`translate3d(${Zt.x0}px,${Zt.y0}px,0) rotate(${Math.atan2(s,n)}rad)`,Wl.firstElementChild.style.width=Math.min(r,Td()*1.15)+"px",Wl.dataset.l=i.k>.85?2:i.k>.5?1:0,at("#pow").textContent=Math.round(i.k*100)+"%",at("#pow").style.transform=`rotate(${-Math.atan2(s,n)}rad)`}gr.addEventListener("pointerdown",i=>{if(Dt==="tape"){Zt={id:i.pointerId,skip:1};return}if(!(Dt!=="play"||Zt)){Zt={id:i.pointerId,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY,t:performance.now(),m:ht.st==="aim"?"aim":"run",s:0,mv:0};try{gr.setPointerCapture(i.pointerId)}catch{}}});gr.addEventListener("pointermove",i=>{if(!Zt||i.pointerId!==Zt.id||Zt.skip)return;Zt.x=i.clientX,Zt.y=i.clientY;let t=Zt.x-Zt.x0,e=Zt.y-Zt.y0,n=Math.hypot(t,e);if(n>10&&(Zt.mv=1),Zt.m==="aim"){if(ht.st!=="aim")return;let s=Tt((n-14)/(Td()-14),0,1);if(n<22){wt.pull=null,ts();return}let r=wt.c.yaw,a=Math.cos(r),o=Math.sin(r),l=-t/n*a+e/n*o,h=-t/n*o-e/n*a,u=Math.sin(ht.p.h),f=Math.cos(ht.p.h),c=l*u-h*f,m=wt.pull?.k||0;wt.pull={dx:l,dz:h,k:Math.max(.12,s),back:c<-.156},Math.floor(s*12)!==Math.floor(m*12)&&(Wt("ratchet",{gain:.25+s*.4,rate:.8+s*.6,vary:.02}),je(5)),ts()}else if(ht.st==="run"){let s=Math.min(92,innerWidth*.22),r=Tt(t/s,-1,1);Math.abs(t)>s*1.25&&(Zt.x0=Zt.x-Math.sign(t)*s*1.25),r=Math.sign(r)*Math.max(0,Math.abs(r)-.08)/.92,r&&Math.sign(r)!==Zt.s&&(Zt.s=Math.sign(r),ht.op()),ht.steer=r}});var Oh=i=>{if(!Zt||i.pointerId!==Zt.id)return;let t=Zt;if(Zt=null,t.skip){i.type==="pointerup"&&Kl();return}if(t.m==="aim"){let e=wt.pull;wt.pull=null,ts(),e&&i.type==="pointerup"&&ht.st==="aim"&&ht.launch(e.dx,e.dz,e.k)&&pr()}else ht.steer=0,t.hold?ht.hold=!1:i.type==="pointerup"&&!t.mv&&ht.st==="run"&&ht.tap()};gr.addEventListener("pointerup",Oh);gr.addEventListener("pointercancel",Oh);gr.addEventListener("lostpointercapture",i=>{Zt&&i.pointerId===Zt.id&&Oh(i)});for(let i of["touchmove","gesturestart","dblclick","contextmenu","selectstart"])document.addEventListener(i,t=>{t.target.closest?.(".sc,input,#sharev img")||t.preventDefault()},{passive:!1});var Qi={},$l=0,mr=0;addEventListener("keydown",i=>{if((i.key===" "||i.key.startsWith("Arrow"))&&i.preventDefault(),!i.repeat){if(Qi[i.key]=1,Dt==="play"&&ht.st==="run"&&((i.key==="ArrowLeft"||i.key==="ArrowRight")&&(ht.op(),ht.steer=i.key==="ArrowLeft"?-1:1),i.key===" "&&(ht.op(),ht.hold=!0,ht.emit("brake"))),Dt==="tape"&&(i.key===" "||i.key==="Enter"))return Kl();i.key==="Escape"||i.key==="p"?Dt==="play"?bn("pause"):Dt==="pause"&&bn("resume"):i.key==="r"&&(Dt==="play"||Dt==="result")?bn("retry"):i.key==="Enter"&&(Dt==="title"?bn("quick"):Dt==="result"&&bn(at("#s-result").classList.contains("mainnext")?"next":"retry"))}});addEventListener("keyup",i=>{if(Qi[i.key]=0,Dt==="play"){if(ht.st==="aim"&&i.key===" "&&mr>.1){let t=wt.c.yaw+$l,e=Qi.ArrowDown;ht.launch(Math.sin(t),-Math.cos(t),mr),wt.pull=null,mr=0,$l=0,pr()}ht.st==="run"&&(ht.steer=(Qi.ArrowRight?1:0)-(Qi.ArrowLeft?1:0),i.key===" "&&(ht.hold=!1))}});function Bv(i){if(!(ht.st!=="aim"||Zt)&&($l+=((Qi.ArrowRight?1:0)-(Qi.ArrowLeft?1:0))*i*1.4,Qi[" "])){mr=Math.min(1,mr+i*.75);let t=wt.c.yaw+$l,e=Math.sin(t),n=-Math.cos(t);wt.pull={dx:e,dz:n,k:Math.max(.12,mr),back:e*Math.sin(ht.p.h)-n*Math.cos(ht.p.h)<-.156}}}var fr=(i,t=ht.p.z)=>Tt((wt.px(i,0,t)[0]/innerWidth-.5)*1.4,-.8,.8),fa=(i,t,e=1)=>wt.px(i,e,t),ur=()=>Ae[ht.bk].fl>1&&ht.bk!=="pyramid"&&ht.bk!=="tower";function Ed(i){let t=ht,e=t.p,n=Tt(t.K.m,.4,3);switch(wt.event(i,t),i.k){case"go":Wt("launch",{gain:.55+i.pw*.4,rate:1.1-n*.08}),Wt("screech",{gain:.15+.45*i.pw,rate:.95}),je([18,20,40]),i.back?Ue("y_back",{chance:.7}):Ue(Math.random()<.5?"pa_go":"y_ready",{chance:.45,gap:9})||ur()&&Ue(Math.random()<.5?"k_go":"o_go",{chance:.5,gap:9}),pr();break;case"brake":Wt("brake",{gain:.7}),je(12),pr();break;case"drift":if(Wt("screech",{gain:.55}),ji<1.6){ji=3;let s=Math.random();Ue(s<.3?"pa_drift":s<.55?"y_drift":ur()?s<.8?"k_drift":"o_drift":"y_drift",{gap:6})}break;case"driftEnd":if(i.t>.7){let[s,r]=fa(e.x,e.z,t.K.h+e.y);ne.pop("\u30C9\u30EA\u30D5\u30C8",`${Math.round(Qn(t.driftP))}m`,"dr",s,r)}break;case"sway":if(Wt("creak",{gain:.9,hall:.2,rate:1.05-n*.06}),Wt("paper",{gain:.6}),je(20),ji<2.2){ji=3;let s=Math.random();Ue(s<.35?"pa_tilt":ur()?s<.7?"k_tilt":"o_tilt":"y_scream",{gap:5})}break;case"near":{Wt("whoosh",{gain:.8,pan:fr(t.nbs[i.id].x)});let[s,r]=fa(e.x,e.z,t.K.h*.6);ne.pop("\u30AE\u30EA\u30AE\u30EA",`${(i.d*11).toFixed(1)}m`,"nr",s,r),dt.near++,je(16);break}case"hit":{let s=Tt(i.v/9,.15,1),r={pan:fr(i.x,i.z)};Wt(i.v>4?"crash":"thud",{gain:.4+s*.7,rate:1.1-s*.2,...r}),i.v>2&&Wt("glass",{gain:.25+s*.6,...r}),i.b==="cont"&&Wt("metal",{gain:.3+s*.5,...r}),je(i.v>4?[50,30,60]:25),ji=3;let a=Math.random();i.v>1.4&&Ue(i.nb>=0?a<.4?"pa_hit":a<.7?"y_hit":ur()?"o_hit":"y_hit":ur()?a<.5?"k_hit":"o_hit":"y_scream",{gap:3,prio:2});break}case"bill":{let[s,r]=fa(i.x,i.z,1.4);ne.pop("\u2212"+pi(i.m),"","bl",s,r,1200),Wt("receipt",{gain:.5,gap:.4});break}case"prop":Wt(i.q.k==="yuki"?"snow":"thud",{gain:.9}),i.q.k==="yuki"&&dt.yuki++,je(20);break;case"fly":Wt("whoosh",{gain:.6});break;case"land":if(Wt("land",{gain:Tt(.3+i.v*.1,.3,1.1),rate:1.1-n*.08}),je([40]),i.t>.7){let[s,r]=fa(e.x,e.z,t.K.h+e.y);ne.pop(`\u6EDE\u7A7A ${i.t.toFixed(1)}\u79D2`,"","nr",s,r)}break;case"quake":Wt("quake",{gain:.9}),Ue("pa_quake",{gap:9}),je([60,40,60,40,60]);break;case"rock":Wt("fallw",{gain:.35,pan:fr(i.q.x,i.q.z)});break;case"boom":Wt("boom",{gain:i.h?1:.5,pan:fr(i.x,i.z)}),je(i.h?80:20);break;case"stop":Wt("sigh",{gain:.7}),i.half&&Ue("y_bad",{chance:.7}),pr();break;case"park":{let s=i.r;xa=s.stars>2?1.5:1.15,Wt("stop",{gain:.9}),Wt("chime",{gain:.7,hall:.3}),Jt.dip(.25),ne.hint(null);let[r,a]=fa(e.x,e.z,t.K.h*.7+e.y);ne.pop(s.perfect?"\u5B8C\u74A7":["","\u99D0\u8ECA","\u540D\u99D0\u8ECA","\u795E\u99D0\u8ECA"][s.stars],s.in?"\u30C9\u30EA\u30D5\u30C8\u99D0\u8ECA":"","pk",r,a,1500),s.perfect?(Wt("cheer",{gain:.8,hall:.3}),Ue("pa_perfect",{prio:3})):Ue(s.stars>1?Math.random()<.6?"y_good":"pa_park":"y_ok",{prio:3}),je([30,40,30,40,80]);break}case"dead":{ne.hint(null),wt.pull=null,ts(),Zt=null,xa={topple:1.75,fall:1.35,hole:1.4,broke:.9,tow:.7,time:.7}[i.why],Uh=i.why==="topple"?.8:1,Jt.stopLoops(),i.why==="topple"?(Wt("topple",{gain:1}),setTimeout(()=>ht===t&&Ue(Math.random()<.5?"pa_fall":"y_fall",{prio:4}),900)):i.why==="fall"?(Wt("fallw",{gain:.9}),t.S.drop==="sea"&&setTimeout(()=>ht===t&&Wt("splash",{gain:1}),520),Ue(Math.random()<.5?"pa_fall":"y_fall",{prio:4,delay:.5})):i.why==="hole"?Wt("hole",{gain:1}):i.why==="broke"?Wt("no",{gain:1}):(Wt("whistle",{gain:.8}),Ue("y_bad",{prio:3})),Jt.tapeStop(.7),dr="",je([80,40,120]);break}}}function Ad(){if(!wt.play(ht))return Jl();Dt="tape",bd=1,document.body.classList.add("tape"),Ss(ht.res?.perfect||ht.res?.stars>2?"aria":"replay",{now:1}),Wt("shutter",{gain:.8}),Ue("n_replay",{prio:5,delay:.35}),ne.screen("play")}function Kl(){if(Dt==="tape"){if(!Di&&wt.rp){let i=wt.rp;i.i=i.T.length-1,i.f=i.T[i.i].b,i.h=i.o=0,i.cut=0,wt.snap=1,wt.roll(ht,.016),wt.frame(ht,.016,.5),wt.frame(ht,.016,.5),Di=jl()}wt.stop(ht),document.body.classList.remove("tape"),Jl()}}function Jl(){let i=dt,t=ht,e=t.st==="done",n=t.res,s=Qs(Pi(i)),r=Kn.filter(d=>_s(i,d)),a=Mn.map((d,x)=>Cn(i,x));i.cost+=t.cost,i.maxCost=Math.max(i.maxCost,t.cost),i.drift+=t.driftP,i.dmax=Math.max(i.dmax,t.driftMax),i.air=Math.max(i.air,t.airMax),i.vmax=Math.max(i.vmax,t.vmax),i.cars+=Fh;let o=!1,l=0;if(e){if(i.parks++,i.by[t.bk]=(i.by[t.bk]||0)+1,i.bestB[t.bk]=Math.max(i.bestB[t.bk]||0,n.score),i.best=Math.max(i.best,n.score),n.ops<=1&&i.one++,n.perfect&&i.perf++,n.in&&n.drift>150&&i.din++,t.cost||i.clean++,Li)l=i.daily[Li.key]||0,o=l>0&&n.score>l,i.daily[Li.key]=Math.max(l,n.score);else{let d=i.st[t.i]||={s:0,b:0};l=d.b,o=l>0&&n.score>l,d.s=Math.max(d.s,n.stars),n.score>d.b&&(d.b=n.score,d.k=t.bk)}l=Math.max(l,n.score)}else i.dead[t.why]=(i.dead[t.why]||0)+1;let h=[];for(let[d,x,,p]of wl)!i.ach[d]&&p(i)&&(i.ach[d]=1,h.push(["\u5B9F\u7E3E",x]));gi=[];for(let d of Kn)_s(i,d)&&!r.includes(d)&&gi.push(["\u65B0\u3057\u3044\u30D3\u30EB\u304C\u3001\u5165\u8377\u3057\u307E\u3057\u305F",Ae[d].n,Ae[d].d,"b"]);Mn.forEach((d,x)=>{Cn(i,x)&&!a[x]&&gi.push(["\u65B0\u3057\u3044\u5834\u6240\u304C\u3001\u958B\u304D\u307E\u3057\u305F",d.n,d.d,"a"])});let u=Qs(Pi(i));u>s&&gi.push(["\u79F0\u53F7\u304C\u3001\u5909\u308F\u308A\u307E\u3057\u305F",Ii[u][1],"","r"]),jn();let f=new Date;if(xi={ok:e,r:n,i:t.i,k:t.bk,why:t.why,cost:t.cost,t:t.t,d:t.where().same?t.where().d:99,rec:o,best:l,daily:Li,tape:e&&wt.rec.length>50,date:`${f.getFullYear()}\u5E74${f.getMonth()+1}\u6708${f.getDate()}\u65E5 ${String(f.getHours()).padStart(2,"0")}:${String(f.getMinutes()).padStart(2,"0")}`},!Di&&e&&(Di=jl()),Dt="result",Jt.stopLoops(),ne.result(xi),ne.screen("result"),Wt("receipt",{gain:.8}),e){dr="",Ss(o?"record":"result",{now:1,...o?{then:"result"}:{}});let d=ht;setTimeout(()=>{Dt!=="result"||ht!==d||(Wt("stamp",{gain:1}),je(35),o?Ue("n_record",{prio:3,delay:.3}):ur()&&Ue(Math.random()<.5?"k_ok":"o_ok",{chance:.5,delay:.3}))},780)}let c=ht,m=e?1500:500;gi.length&&(setTimeout(()=>{Dt==="result"&&ht===c&&Rd()},m),m+=600),h.forEach((d,x)=>setTimeout(()=>{Dt==="result"&&ht===c&&(ne.toast(...d),Wt("unlock",{gain:.6,hall:.3}))},m+x*900))}function Rd(){gi.length&&(ne.news(gi),Wt("unlock",{gain:.9,hall:.4}),gi[0][3]==="b"&&Ue("pa_new",{prio:4}),je([30,30,60]))}function jl(){let i=at("#c"),t=document.createElement("canvas"),e=Math.min(1,1080/i.width);return wt.shot=1,wt.frame(ht,0,0),wt.shot=0,t.width=i.width*e,t.height=i.height*e,t.getContext("2d").drawImage(i,0,0,t.width,t.height),t}async function kv(){let i=await vd(xi,Di),t=await new Promise(n=>i.toBlob(n,"image/jpeg",.92));bn.file=new File([t],"biru.jpg",{type:"image/jpeg"}),bn.text=`${Ae[xi.k].n}\u3092\u3001\u99D0\u8ECA\u3057\u307E\u3057\u305F\u3002${_e(xi.r.score)}\u70B9\u3000\u4FEE\u7406\u8CBB ${pi(xi.cost)}\u3000#\u30D3\u30EB\u99D0\u8ECA\u5834`;let e=at("#sharev img");e.src.startsWith("blob:")&&URL.revokeObjectURL(e.src),e.src=URL.createObjectURL(t),await Promise.race([e.decode().catch(()=>{}),new Promise(n=>setTimeout(n,400))]),Dt==="result"&&at("#sharev").classList.add("on")}function yd(i){pa=i,ne.garage(i),(ht.bk!==i||wt.mode!=="garage")&&(Zl("garage",i),ht.st="aim",Object.assign(ht.p,{x:0,z:4,h:.3,vx:0,vz:0,sp:0}),ht.place()),Wt("open",{gain:.6})}function bn(i,t){if(!(Sd>performance.now())){if(at("#prom").classList.contains("on")&&i!=="prclose"&&at("#prom").classList.remove("on"),i==="quick"){let e=Cn(dt,dt.last/6|0)?dt.last:0;ys(dt.st[e]?.s&&e<35&&Cn(dt,(e+1)/6|0)&&!dt.st[e+1]?.s?e+1:e)}else if(i==="go")ys(+t.dataset.i);else if(i==="retry")ys(ht.i,Li);else if(i==="next")ys(Math.min(35,ht.i+1));else if(i==="home")ma();else if(i==="stages"){Dt="stages",Li=null,document.body.classList.remove("live"),Jt.muffle(!1),Jt.stopLoops(),Ss("title",{now:1}),wt.mode!=="title"&&Zl("title"),ua=dt.last/6|0;for(let e=0;e<6;e++)Cn(dt,e)&&!dt.seenA[e]&&(ua=e);ne.stages(ua),ne.screen("stages"),jn()}else if(i==="area")ua=+t.dataset.a,ne.stages(ua),jn();else if(i==="locked")je([20,30,20]);else if(i==="garage")Dt="garage",ne.screen("garage"),yd(dt.bk),jn();else if(i==="prev"||i==="nextb")yd(Kn[(Kn.indexOf(pa)+(i==="prev"?-1:1)+Kn.length)%Kn.length]),jn();else if(i==="pick"){if(!_s(dt,pa)){Wt("no",{gain:.8});return}dt.bk=pa,jn(),ne.garage(pa),Wt("horn",{gain:.8}),setTimeout(()=>Dt==="garage"&&ma(),260)}else if(i==="daily")Dt="daily",ne.daily(),ne.screen("daily");else if(i==="dstart"){let e=tr();ys(e.stage,e)}else if(i==="records")Dt="records",ne.records(),ne.screen("records");else if(i==="tab")ne.records(t.dataset.tab);else if(i==="settings")da=Dt==="pause"||da==="pause"&&Dt==="credits"?"pause":"title",Dt="settings",ne.settings(),ne.screen("settings");else if(i==="sback")da==="pause"?(Dt="pause",da="title",ne.screen("pause")):ma();else if(i==="credits")Dt="credits",ne.screen("credits");else if(i==="reduce"||i==="haptic"||i==="replay")dt.set[i]=!dt.set[i],i==="haptic"&&je(30);else if(i==="q")dt.set.q=t.dataset.q;else if(i==="wipe")confirm("\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3057\u307E\u3059\u304B\uFF1F")&&fd();else if(i==="pause")Dt==="play"&&ht.st!=="done"&&ht.st!=="dead"&&(Dt="pause",wt.pull=null,Zt=null,ht.steer=0,ht.hold=!1,ts(),ne.screen("pause"),Jt.muffle(!0),Jt.stopLoops());else if(i==="resume")Dt="play",Jt.muffle(!1),ne.screen("play"),Ms=0;else if(i==="prclose")at("#prom").classList.remove("on"),gi.shift(),gi.length&&setTimeout(Rd,160);else if(i==="again")xi?.tape&&(Di||=jl(),Ad());else if(i==="share")xi?.r&&kv();else if(i==="shclose")at("#sharev").classList.remove("on");else if(i==="shgo")if(navigator.canShare?.({files:[bn.file]}))navigator.share({files:[bn.file],text:bn.text}).catch(()=>{});else{let e=document.createElement("a");e.href=at("#sharev img").src,e.download="biru.jpg",e.click()}["reduce","haptic","q","replay"].includes(i)&&(jn(),Yl(),ne.settings())}}for(let i of["music","sfx","voice"]){let t=at("#v-"+i);t.addEventListener("input",()=>{dt.set[i]=+t.value,Yl()}),t.addEventListener("change",()=>{jn(),i==="sfx"&&Wt("horn"),i==="voice"&&Ue("pa_hello",{gap:75,prio:9})})}{let i=null,t=at("#s-garage");t.addEventListener("pointerdown",e=>i=e.clientX),t.addEventListener("pointerup",e=>{if(i===null)return;let n=e.clientX-i;i=null,Math.abs(n)>40?bn(n>0?"prev":"nextb"):Wt("horn",{gain:.6,gap:.4})})}function Hv(i){let t=ht,e=t.p,n=Dt==="play",s=Dt==="tape",r=Tt(t.K.m,.4,3),a=s?.75:1;if(Dt==="title"||Dt==="stages"){Jt.loop("engine",.1,.95),Jt.loop("screech",.055,.95),Jt.loop("creakl",0);return}if(!n&&!s){for(let c of["engine","screech","creakl","wind","rain","roll","rumble"])Jt.loop(c,0);return}let o=t.st==="run",l=Tt(e.sp/15,0,1),h=wt.pull&&t.st==="aim"?wt.pull.k:0,u=t.st==="dead"?0:h?.3+h*.45:o?.22+l*.4:.16;Jt.loop("engine",u,(h?.85+h*.95+Math.random()*.02:.72+l*.95)*(1.12-r*.1)*a,fr(e.x)*.5),Jt.loop("roll",o&&!t.air?l*.5:0,.7+l*.5),Jt.loop("screech",t.air||t.st==="dead"?0:Tt(wt.slide||0,0,1)*.62*(t.mu<.4?.18:1)+(t.boost>0?.3:0)+h*.22,(.86+l*.3)*a,fr(e.x)*.6);let f=Math.hypot(t.L.x,t.L.z);if(Jt.loop("creakl",t.st==="dead"?0:Tt((f-.22)*1.1,0,.85),.8+f*.3),Jt.loop("wind",Tt(Math.hypot(t.wind.x,t.wind.z)/5,0,.8)+(t.air?.4:0)+(t.tw?.55:0),1),Jt.loop("rain",wt.world.lk==="storm"&&!t.S.rocks?.32:0),Jt.loop("rumble",t.quake.k*.9+(t.S.hole?.35:0)+(t.S.rocks?.22:0)),n&&o){let c=t.where();c.d<5&&(ql-=i,ql<0&&(ql=Tt(c.d*.11,.07,.5),Wt("beep",{gain:.32,vary:0,rate:c.d<.5?1.2:1,room:0}))),c.d<3.2&&e.sp<6&&Ue(t.fits()?"y_stop":"y_near",{gap:5,chance:i*2.4})}e.vf<-.5&&o&&Wt("back",{gain:.35,gap:.9,vary:0})}function ga(i){requestAnimationFrame(ga);let t=Tt((i-_d)/1e3||0,0,.1);if(_d=i,document.hidden||!wt?.world||!ht||(ga.fix&&(t=ga.fix),Dt==="pause"||da==="pause"&&(Dt==="settings"||Dt==="credits")))return;let e=ht,n=t;if(Dt==="play"){Bv(t),Zt&&Zt.m==="run"&&!Zt.mv&&!Zt.hold&&e.st==="run"&&performance.now()-Zt.t>190&&(Zt.hold=1,Zt.mv=1,ht.hold=!0,ht.op(),ht.emit("brake")),n=t*Uh,Ms+=n;let r=Math.floor(Ms/la);for(Ms-=r*la,r>6&&(r=6,Ms=0);r-- >0;){e.step(la),e.st==="run"&&wt.record(e);let a=e.ev.splice(0);for(let o of a)Ed(o);if(ht!==e)return}(Zt?.m==="run"&&e.st==="aim"||Zt?.m==="aim"&&e.st!=="aim")&&(Zt.hold&&(e.hold=!1),e.steer=0,Zt=null,wt.pull=null,ts()),ji=Math.max(0,ji-t)}else if(Dt==="tape"){if(!wt.roll(e,t))return Kl();wt.tcut!==wt.rp.i&&(wt.tcut!==void 0&&wt.rp.i&&Wt("shutter",{gain:.6}),wt.tcut=wt.rp.i),n=wt.rdt;let r=wt.rp.T[wt.rp.i];if(r.hold&&wt.rp.f>=r.b&&wt.rp.h>.5&&!Di){wt.frame(e,n,t),Di=jl();return}}else Dt==="title"||Dt==="stages"||Dt==="daily"||Dt==="records"||Dt==="settings"||Dt==="credits"?wt.mode==="title"&&wd(t):Dt==="result"&&(e.after(t),e.move(0));if(wt.off=Dt==="title"?-.02:Dt==="garage"?.1:Dt==="result"?.16:0,wt.danger=Dt==="play"&&e.st==="run"?Tt((Math.hypot(e.L.x,e.L.z)-.6)*1.3,0,.5):0,wt.frame(e,n,t),Hv(t),Dt==="play"&&(ne.tick(e),ne.goal(e,wt),wt.pull&&ts(),xa>0&&(xa-=t)<=0)){e.st==="done"&&dt.set.replay&&wt.rec.length>50?Ad():Jl();return}let s=Math.hypot(e.L.x,e.L.z);Jt.mix(t,{combo:9,open:Dt==="play"&&e.st==="aim"?.22+(wt.pull?wt.pull.k*.35:0):1,teeter:!1,pinch:Dt==="play"&&e.st==="run"&&s>.72})}document.addEventListener("visibilitychange",()=>{document.hidden&&Dt==="play"&&bn("pause")});(async()=>{let i=n=>(at("#gate .ld i").style.transform=`scaleX(${n})`,new Promise(s=>setTimeout(s,0)));try{await i(.05),await Promise.all(["20px Dela","20px ZenB","20px Dot"].map(n=>document.fonts.load(n,"\u30D3\u30EB0").catch(()=>{}))),wt=new kl(at("#c")),wt.wantQ=2,await wt.load("./",n=>i(.08+n*.85)),Yl(),Zl("title"),wt.onbump=()=>{Fh++,Wt("bump",{gain:.35,gap:.05}),je(6)},wt.ontopple=()=>{Wt("crash",{gain:1}),Wt("glass",{gain:1,hall:.3}),Wt("boom",{gain:.8}),je([120,40,160])},wt.frame(ht,.016),await i(1)}catch(n){console.error(n),at("#sg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044";return}at("#gate").classList.add("rdy"),at("#sg").textContent="\u3055\u308F\u308B\u3068\u3001\u958B\u9928";let t=0,e=()=>{if(!t)if(t=1,Jt.init(),at("#gate").classList.add("off"),Jt.load().then(()=>{if(Yl(),dr="",Wt("chime",{gain:.8,hall:.3}),Dt==="title"){let n=Jt.nextLen("n_title");Ue("n_title",{delay:.35,prio:4,hall:.2}),Ss("title",{now:1,delay:.5+n})}else Dt==="play"&&Ss(Mn[ht.i/6|0].song,{now:1})}).catch(n=>console.error(n)),setTimeout(()=>at("#gate").remove(),400),Sd=performance.now()+250,bs.get("go")==="daily"){let n=tr();ys(n.stage,n)}else ma()};at("#gate").addEventListener("pointerup",e),addEventListener("keydown",e,{once:!0}),requestAnimationFrame(ga),Md&&(window.G={V:wt,A:Jt,ui:ne,save:dt,act:bn,start:ys,home:ma,frame:ga,Sim:lr,get sim(){return ht},get st(){return Dt},get res(){return xi},get T(){return Zt},open:e,finish:Jl,on:Ed,endTape:Kl})})();("serviceWorker"in navigator&&!Md&&location.protocol==="https:"||bs.has("sw"))&&navigator.serviceWorker?.register("sw.js").catch(()=>{});
